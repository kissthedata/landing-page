// DOM 요소들
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const analysisResults = document.getElementById('analysisResults');
const aiSummary = document.getElementById('aiSummary');
const quizSection = document.getElementById('quizSection');
const mindmapSection = document.getElementById('mindmapSection');
const sampleImage = document.querySelector('.sample-image');

// 샘플 데이터
const sampleData = {
  sample: {
    keyConcepts: ['주요 개념 1', '주요 개념 2', '주요 개념 3', '주요 개념 4'],
    mainContent: '업로드된 노트의 핵심 내용을 AI가 자동으로 분석하여 이해하기 쉽게 요약해드립니다. 복잡한 내용도 주요 포인트만 간추려서 효율적인 학습이 가능합니다.',
    quizzes: {
      keyword: [
        { q: '키워드 기반 문제 예시입니다', a: '정답 예시입니다' },
        { q: '또 다른 키워드 문제입니다', a: '또 다른 정답입니다' }
      ],
      note: [
        { q: '백지노트 기반 문제 예시입니다', a: '상세한 정답 설명입니다' },
        { q: '응용 문제 예시입니다', a: '단계별 풀이입니다' }
      ]
    }
  }
};

// 드래그앤드롭 이벤트 설정
function setupDragAndDrop() {
  // 샘플 이미지 드래그 설정
  if (sampleImage) {
    sampleImage.addEventListener('dragstart', handleDragStart);
  }

  // 업로드 영역 드롭 설정
  uploadArea.addEventListener('dragover', handleDragOver);
  uploadArea.addEventListener('drop', handleDrop);
  uploadArea.addEventListener('dragleave', handleDragLeave);
  uploadArea.addEventListener('click', () => fileInput.click());

  // 파일 입력 설정
  fileInput.addEventListener('change', handleFileSelect);
}

let dragElement = null;

function handleDragStart(e) {
  e.dataTransfer.setData('text/plain', e.target.dataset.sample);
  e.target.style.opacity = '0.5';

  // 드래그 중인 요소 저장
  dragElement = e.target;

  // 커스텀 드래그 이미지 생성
  const dragImage = e.target.cloneNode(true);
  dragImage.style.width = '150px';
  dragImage.style.height = '180px';
  dragImage.style.opacity = '0.8';
  dragImage.style.transform = 'rotate(-5deg)';
  dragImage.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)';
  dragImage.style.borderRadius = '12px';

  // 임시로 DOM에 추가해서 드래그 이미지로 사용
  document.body.appendChild(dragImage);
  dragImage.style.position = 'absolute';
  dragImage.style.left = '-1000px';

  e.dataTransfer.setDragImage(dragImage, 75, 90);

  // 잠시 후 제거
  setTimeout(() => {
    if (document.body.contains(dragImage)) {
      document.body.removeChild(dragImage);
    }
  }, 0);
}

let magneticEffect = false;

function handleDragOver(e) {
  e.preventDefault();

  // 자석 효과 계산
  const rect = uploadArea.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const distance = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));

  // 자석 효과 범위 (100px)
  if (distance < 100) {
    if (!magneticEffect) {
      magneticEffect = true;
      uploadArea.classList.add('magnetic');
    }
  } else {
    if (magneticEffect) {
      magneticEffect = false;
      uploadArea.classList.remove('magnetic');
    }
  }

  uploadArea.classList.add('dragover');
}

function handleDragLeave(e) {
  e.preventDefault();
  // 업로드 영역을 완전히 벗어났을 때만 제거
  const rect = uploadArea.getBoundingClientRect();
  if (e.clientX < rect.left || e.clientX > rect.right ||
      e.clientY < rect.top || e.clientY > rect.bottom) {
    uploadArea.classList.remove('dragover', 'magnetic');
    magneticEffect = false;
  }
}

function handleDrop(e) {
  e.preventDefault();
  uploadArea.classList.remove('dragover', 'magnetic');
  magneticEffect = false;

  const sampleType = e.dataTransfer.getData('text/plain');
  if (sampleType) {
    // 드롭 애니메이션 효과
    uploadArea.classList.add('dropped');
    setTimeout(() => {
      uploadArea.classList.remove('dropped');
      processImage(sampleType);
    }, 300);
  }
}

function handleFileSelect(e) {
  const file = e.target.files[0];
  if (file && file.type.startsWith('image/')) {
    // 실제 파일 업로드시에는 샘플 데이터로 처리
    processImage('sample');
  }
}

// 이미지 처리 및 분석 시뮬레이션
function processImage(sampleType) {
  // 분석 결과 영역 표시
  analysisResults.style.display = 'block';
  analysisResults.classList.add('fade-in-up');

  // 스크롤 이동
  analysisResults.scrollIntoView({ behavior: 'smooth' });

  // OCR 진행률 애니메이션
  setTimeout(() => {
    showAIAnalysis(sampleType);
  }, 3000);
}

function showAIAnalysis(sampleType) {
  const data = sampleData[sampleType];

  // AI 요약 표시
  aiSummary.style.display = 'block';
  aiSummary.classList.add('fade-in-up');

  // 키 개념 채우기
  const keyConceptsList = document.getElementById('keyConcepts');
  keyConceptsList.innerHTML = '';
  data.keyConcepts.forEach(concept => {
    const li = document.createElement('li');
    li.textContent = concept;
    keyConceptsList.appendChild(li);
  });

  // 주요 내용 채우기
  document.getElementById('mainContent').textContent = data.mainContent;

  // 퀴즈 섹션 표시
  setTimeout(() => {
    quizSection.style.display = 'block';
    quizSection.classList.add('fade-in-up');
    setupQuizButtons(data.quizzes);
  }, 1500);

  // 마인드맵 섹션 표시
  setTimeout(() => {
    mindmapSection.style.display = 'block';
    mindmapSection.classList.add('fade-in-up');
  }, 2000);
}

function setupQuizButtons(quizzes) {
  const quizButtons = document.querySelectorAll('.quiz-btn');
  const quizPreview = document.getElementById('quizPreview');

  quizButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // 활성 버튼 표시
      quizButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // 퀴즈 미리보기 표시
      const quizType = btn.dataset.type;
      const quiz = quizzes[quizType][0]; // 첫 번째 퀴즈만 표시

      quizPreview.innerHTML = `
        <div class="quiz-item">
          <h5>샘플 퀴즈</h5>
          <p><strong>Q:</strong> ${quiz.q}</p>
          <p><strong>A:</strong> ${quiz.a}</p>
          <button class="quiz-start-btn" onclick="alert('실제 서비스에서는 퀴즈가 시작됩니다!')">퀴즈 시작하기</button>
        </div>
      `;
    });
  });
}

// 스무스 스크롤 (자석 효과 제거)
function setupSmoothScroll() {
  // 앵커 링크 스무스 스크롤만 유지
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// 스크롤 애니메이션
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  };

  // 기능 섹션 진입 감지를 위한 별도 관찰자
  const featureSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 기능 섹션에 진입할 때 슬라이드 상태 복원
        if (window.restoreFeatureSlide) {
          window.restoreFeatureSlide();
        }
      }
    });
  }, { threshold: 0.3 });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;

        // 기능 섹션의 경우 특별 처리
        if (target.closest('.features')) {
          // 기능 섹션 첫 진입 시에만 초기화
          if (typeof window.initializeFeatureSlider === 'function') {
            window.initializeFeatureSlider();
          }
        }

        // 지연 시간 적용
        const delay = target.classList.contains('animate-delay-100') ? 100 :
                     target.classList.contains('animate-delay-200') ? 200 :
                     target.classList.contains('animate-delay-300') ? 300 :
                     target.classList.contains('animate-delay-400') ? 400 :
                     target.classList.contains('animate-delay-500') ? 500 : 0;

        setTimeout(() => {
          target.classList.add('animate');
        }, delay);

        // 관찰 중지
        observer.unobserve(target);
      }
    });
  }, observerOptions);

  // 기능 섹션 관찰
  const featuresSection = document.querySelector('.features');
  if (featuresSection) {
    featureSectionObserver.observe(featuresSection);
  }

  // 모든 scroll-animate 요소들을 관찰 (히어로 섹션 포함)
  document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el);
  });
}

// 마인드맵 버튼 이벤트
function setupMindmapButton() {
  const mindmapBtn = document.querySelector('.mindmap-btn');
  if (mindmapBtn) {
    mindmapBtn.addEventListener('click', () => {
      alert('실제 서비스에서는 마인드맵 관리 페이지로 이동합니다!');
    });
  }
}

// 기능 슬라이더 설정
function setupFeatureSlider() {
  const featureSection = document.querySelector('.features');
  const slides = document.querySelectorAll('.feature-slide');
  const indicators = document.querySelectorAll('.indicator');
  let currentSlide = 0;
  let isScrolling = false;
  let hasBeenInitialized = false;

  // 슬라이드 전환 함수
  function changeSlide(newSlide) {
    if (newSlide === currentSlide || isScrolling) return;

    isScrolling = true;

    // 현재 슬라이드 비활성화
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');

    // 슬라이드 방향에 따라 클래스 추가
    if (newSlide > currentSlide) {
      slides[currentSlide].classList.add('prev');
    } else {
      slides[newSlide].classList.remove('prev');
    }

    // 새 슬라이드 활성화
    setTimeout(() => {
      slides[newSlide].classList.add('active');
      indicators[newSlide].classList.add('active');
      currentSlide = newSlide;

      // 스크롤 잠금 해제
      setTimeout(() => {
        isScrolling = false;
      }, 300);
    }, 50);
  }

  // 기능 섹션 첫 진입 시 초기화 함수
  function initializeSlider() {
    if (!hasBeenInitialized) {
      // 처음 진입할 때만 첫 번째 슬라이드로 설정
      currentSlide = 0;
      changeSlide(0);
      hasBeenInitialized = true;
    }
  }

  // 외부에서 접근 가능한 함수들
  window.initializeFeatureSlider = initializeSlider;
  window.restoreFeatureSlide = function() {
    // 현재 슬라이드 상태를 유지하면서 UI만 업데이트
    slides.forEach((slide, index) => {
      slide.classList.remove('active');
      indicators[index].classList.remove('active');
    });

    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  };

  // 인디케이터 클릭 이벤트
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      changeSlide(index);
    });
  });

  // 스크롤 이벤트 감지 (기능 섹션 내에서만)
  let lastScrollTime = 0;
  let scrollDirection = 0;

  function handleFeatureScroll(e) {
    const now = Date.now();
    const rect = featureSection.getBoundingClientRect();

    // 기능 섹션 제목 요소를 기준으로 스크롤 제어 여부 결정
    const featuresTitle = featureSection.querySelector('h3');
    if (!featuresTitle) return;

    const titleRect = featuresTitle.getBoundingClientRect();
    const windowCenter = window.innerHeight / 4;

    // "룩노트만의 특별한 기능" 제목이 화면 중앙 근처에 위치할 때만 슬라이드 조작 허용
    const titleCenter = titleRect.top + (titleRect.height / 4);
    const distanceFromCenter = Math.abs(titleCenter - windowCenter);

    // 제목이 화면 중앙에서 150px 이내에 있을 때만 스크롤 제어 활성화
    if (distanceFromCenter < 250) {
      // 슬라이드 영역에서만 기본 스크롤 차단
      e.preventDefault();
      e.stopPropagation();

      if (now - lastScrollTime > 600 && !isScrolling) { // 스크롤 딜레이 증가
        const delta = e.deltaY || e.detail || e.wheelDelta;

        if (delta > 0) {
          // 아래로 스크롤
          if (currentSlide < slides.length - 1) {
            // 다음 슬라이드로 이동 (페이지 스크롤 없음)
            changeSlide(currentSlide + 1);
            lastScrollTime = now;
          } else {
            // 마지막 슬라이드에서 아래로 스크롤 시에만 다음 섹션으로 이동
            const nextSection = document.querySelector('.cta-section');
            if (nextSection) {
              setTimeout(() => {
                nextSection.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
              }, 300);
            }
            lastScrollTime = now;
          }
        } else if (delta < 0) {
          // 위로 스크롤
          if (currentSlide > 0) {
            // 이전 슬라이드로 이동 (페이지 스크롤 없음)
            changeSlide(currentSlide - 1);
            lastScrollTime = now;
          } else {
            // 첫 번째 슬라이드에서 위로 스크롤 시에만 이전 섹션으로 이동
            const prevSection = document.querySelector('.demo-section');
            if (prevSection) {
              setTimeout(() => {
                prevSection.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
              }, 300);
            }
            lastScrollTime = now;
          }
        }
      }
    } else {
      // 제목이 화면 중앙에 정확하게 위치하지 않으면 일반 스크롤 허용
      // 기본 스크롤 동작 허용
    }
  }

  // 다양한 스크롤 이벤트 리스너 추가
  window.addEventListener('wheel', handleFeatureScroll, { passive: false });
  window.addEventListener('DOMMouseScroll', handleFeatureScroll, { passive: false });

  // 키보드 이벤트 (화살표 키)
  document.addEventListener('keydown', (e) => {
    const rect = featureSection.getBoundingClientRect();

    if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (currentSlide < slides.length - 1) {
          changeSlide(currentSlide + 1);
        } else {
          // 마지막 슬라이드에서 오른쪽 키 → 다음 섹션
          const nextSection = document.querySelector('.cta-section');
          if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentSlide > 0) {
          changeSlide(currentSlide - 1);
        } else {
          // 첫 번째 슬라이드에서 왼쪽 키 → 이전 섹션
          const prevSection = document.querySelector('.demo-section');
          if (prevSection) {
            prevSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    }
  });

  // 터치 이벤트 (모바일)
  let touchStartX = 0;
  let touchEndX = 0;

  featureSection.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  featureSection.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleTouchGesture();
  }, { passive: true });

  function handleTouchGesture() {
    if (touchEndX < touchStartX - 50) {
      // 왼쪽으로 스와이프
      if (currentSlide < slides.length - 1) {
        // 다음 슬라이드
        changeSlide(currentSlide + 1);
      } else {
        // 마지막 슬라이드에서 왼쪽 스와이프 시 다음 섹션으로 이동
        const nextSection = document.querySelector('.cta-section');
        if (nextSection) {
          setTimeout(() => {
            nextSection.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }, 300);
        }
      }
    } else if (touchEndX > touchStartX + 50) {
      // 오른쪽으로 스와이프
      if (currentSlide > 0) {
        // 이전 슬라이드
        changeSlide(currentSlide - 1);
      } else {
        // 첫 번째 슬라이드에서 오른쪽 스와이프 시 이전 섹션으로 이동
        const prevSection = document.querySelector('.demo-section');
        if (prevSection) {
          setTimeout(() => {
            prevSection.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }, 300);
        }
      }
    }
  }
}

// CSS 스타일 추가
function addDynamicStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .quiz-item {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      border: 1px solid var(--gray-200);
    }

    .quiz-item h5 {
      margin-bottom: 1rem;
      color: var(--gray-800);
      font-weight: 600;
    }

    .quiz-item p {
      margin-bottom: 0.75rem;
      color: var(--gray-600);
    }

    .quiz-start-btn {
      background: var(--primary-blue);
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      margin-top: 1rem;
    }

    .quiz-start-btn:hover {
      background: var(--primary-blue-dark);
      transform: translateY(-1px);
    }

    .sample-item.dragging {
      opacity: 0.5;
      transform: rotate(5deg);
    }
  `;
  document.head.appendChild(style);
}

// 초기화
document.addEventListener('DOMContentLoaded', () => {
  setupDragAndDrop();
  setupSmoothScroll();
  setupScrollAnimations();
  setupMindmapButton();
  setupFeatureSlider();
  addDynamicStyles();

  // 샘플 이미지 드래그 종료 이벤트
  if (sampleImage) {
    sampleImage.addEventListener('dragend', () => {
      sampleImage.style.opacity = '1';
    });
  }

  console.log('룩노트 랜딩 페이지가 로드되었습니다! 🚀');
});