// DOM 요소들
const uploadArea = document.getElementById('uploadArea');
const analysisResults = document.getElementById('analysisResults');
const aiSummary = document.getElementById('aiSummary');
const quizSection = document.getElementById('quizSection');
const mindmapSection = document.getElementById('mindmapSection');
const sampleImage = document.querySelector('.sample-image');

// 샘플 데이터
const sampleData = {
  sample: {
    keyConcepts: ['가정법 현재', '가정법 과거', '가정법 과거완료'],
    mainContent: '가정법 현재는 If + 주어 + 현재 동사, 주어 + will/can/may + 동사원형의 형태로 미래의 조건을 나타냅니다.\n\n가정법 현재를 강조하고 싶을 때는 If + 주어 + should + 동사원형 구문을 사용할 수 있습니다.\n\n가정법 과거는 현재 사실과 반대되는 상황을 가정하며, If + 주어 + 과거 동사, 주어 + would/should/could/might + 동사원형의 구조를 가집니다.\n\n가정법 과거완료는 과거에 대한 후회나 아쉬움을 표현하며, If + 주어 + had p.p., 주어 + would/should/could/might + have p.p. 형태로 사용됩니다.\n\nIf가 생략되면 주어와 동사의 위치가 바뀌는 도치가 일어나, Had + 주어 + p.p.와 같은 형태로 문장이 시작될 수 있습니다.',
    quizzes: {
      keyword: [
        {
          type: '가정법 현재',
          questions: [
            {
              q: '다음 빈칸에 들어갈 말로 가장 적절한 것은?\n\nIf you ____ hard, you will pass the exam.',
              options: ['study', 'studied', 'had studied', 'should study'],
              a: 'study'
            },
            {
              q: '다음 문장의 의미를 가장 잘 설명한 것은?\n\nIf the sun rises in the west, I will change my mind.',
              options: ['마음을 바꿀 가능성이 높다.', '마음을 바꿀지 고민 중이다.', '마음을 절대로 바꾸지 않겠다.', '상황을 보고 마음을 바꿀 것이다.'],
              a: '마음을 절대로 바꾸지 않겠다.'
            },
            {
              q: '다음 중 문법적으로 어색한 문장은?',
              options: ['If it rains tomorrow, the game will be canceled.', 'If I am late, please start without me.', 'If he will call me, I will be happy.', 'If you see him, tell him to come here.'],
              a: 'If he will call me, I will be happy.'
            }
          ]
        },
        {
          type: '가정법 과거',
          questions: [
            {
              q: '다음 문장의 빈칸에 들어갈 가장 알맞은 말은?\n\nIf I ____ a bird, I could fly to you.',
              options: ['am', 'was', 'were', 'had been'],
              a: 'were'
            },
            {
              q: '\'내가 돈이 더 있다면, 저 차를 살 텐데.\'를 영어로 가장 잘 표현한 것은?',
              options: ['If I have more money, I will buy that car.', 'If I had more money, I would buy that car.', 'If I had had more money, I would have bought that car.', 'If I have more money, I would buy that car.'],
              a: 'If I had more money, I would buy that car.'
            },
            {
              q: '다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은?\n\nA: What would you do if you won the lottery?\nB: I ____ around the world.',
              options: ['will travel', 'traveled', 'would travel', 'would have traveled'],
              a: 'would travel'
            }
          ]
        },
        {
          type: '가정법 과거완료',
          questions: [
            {
              q: '다음 문장의 빈칸에 들어갈 가장 알맞은 말은?\n\nIf she had studied harder, she ____ the exam.',
              options: ['would pass', 'will pass', 'would have passed', 'passed'],
              a: 'would have passed'
            },
            {
              q: '\'Had I known the truth, I would have acted differently.\'와 의미가 같은 문장은?',
              options: ['If I knew the truth, I would act differently.', 'If I had known the truth, I would have acted differently.', 'When I knew the truth, I acted differently.', 'If I know the truth, I will act differently.'],
              a: 'If I had known the truth, I would have acted differently.'
            },
            {
              q: '다음 대화의 빈칸에 가장 적절한 응답은?\n\nA: I\'m sorry I missed your party yesterday.\nB: It\'s okay. If you had come, you ____ a great time.',
              options: ['would have', 'would have had', 'would have been', 'would had'],
              a: 'would have had'
            }
          ]
        }
      ],
      note: [
        {
          q: '다음 중 문법적으로 올바른 문장은 무엇인가요?',
          options: ['If I was you, I would accept the offer.', 'If I were you, I would accept the offer.', 'If I am you, I would accept the offer.', 'If I had been you, I would accept the offer.'],
          a: 'If I were you, I would accept the offer.'
        },
        {
          q: '다음 문장의 빈칸에 들어갈 가장 알맞은 말은 무엇인가요?\n\nIf it ____ yesterday, we would have gone for a picnic.',
          options: ['had not rained', 'did not rain', 'were not raining', 'does not rain'],
          a: 'had not rained'
        },
        {
          q: '다음 문장을 If를 사용하여 다시 썼을 때 가장 올바른 것은 무엇인가요?\n\nShould you need any help, please do not hesitate to contact me.',
          options: ['If you needed any help, please do not hesitate to contact me.', 'If you had needed any help, please do not hesitate to contact me.', 'If you need any help, please do not hesitate to contact me.', 'If you should need any help, please do not hesitate to contact me.'],
          a: 'If you should need any help, please do not hesitate to contact me.'
        }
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


// 이미지 처리 및 분석 시뮬레이션
function processImage(sampleType) {
  // 드래그 영역만 애니메이션으로 제거 (샘플 이미지는 유지)
  const uploadAreaCenter = document.getElementById('uploadArea');

  if (uploadAreaCenter) {
    // 슬라이드 아웃 애니메이션 클래스 추가
    uploadAreaCenter.classList.add('slide-out-right');

    // 애니메이션 완료 후 드래그 영역만 숨기기
    setTimeout(() => {
      uploadAreaCenter.style.display = 'none';

      // OCR 섹션을 중앙에 표시
      const ocrSection = document.querySelector('.ocr-section');
      if (ocrSection) {
        ocrSection.classList.add('ocr-center');
        analysisResults.style.display = 'block';
        analysisResults.classList.add('fade-in-up');

        // 스크롤 이동
        analysisResults.scrollIntoView({ behavior: 'smooth' });
      }
    }, 600);
  }

  // OCR 진행률 애니메이션
  setTimeout(() => {
    showAIAnalysis(sampleType);
  }, 3600); // 애니메이션 시간 고려하여 조정
}

function showAIAnalysis(sampleType) {
  const data = sampleData[sampleType];

  // OCR 섹션 숨기기 (텍스트와 로딩 스피너)
  const ocrSection = document.querySelector('.ocr-section');
  if (ocrSection) {
    ocrSection.style.display = 'none';
  }

  // 다운로드 버튼 표시
  const downloadBtn = document.getElementById('downloadBtn');
  if (downloadBtn) {
    downloadBtn.style.display = 'inline-flex';
    downloadBtn.classList.add('fade-in-up');
  }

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
    // 마인드맵 초기화
    if (window.initializeMindmap) {
      setTimeout(window.initializeMindmap, 100);
    }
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
      let quiz, title;

      if (quizType === 'keyword') {
        // 키워드별 퀴즈 - 첫 번째 타입의 첫 번째 문제
        quiz = quizzes.keyword[0].questions[0];
        title = `${quizzes.keyword[0].type} 퀴즈`;
      } else if (quizType === 'note') {
        // 종합 퀴즈 - 첫 번째 문제
        quiz = quizzes.note[0];
        title = '종합 퀴즈';
      }

      let optionsHtml = '';
      if (quiz.options) {
        optionsHtml = quiz.options.map((option, index) =>
          `<div class="quiz-option">${index + 1}. ${option}</div>`
        ).join('');
      }

      quizPreview.innerHTML = `
        <div class="quiz-item">
          <h5>${title}</h5>
          <div class="quiz-question">
            <p><strong>Q:</strong> ${quiz.q.replace(/\n/g, '<br>')}</p>
            ${optionsHtml}
            <div class="quiz-answer" style="margin-top: 1rem; padding: 1rem; background: var(--gray-50); border-radius: 8px;">
              <p><strong>정답:</strong> ${quiz.a}</p>
            </div>
          </div>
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

  // CTA 섹션 순차 애니메이션 함수
  function animateCTASection() {
    const ctaElements = document.querySelectorAll('.cta-section .scroll-animate');

    ctaElements.forEach((element, index) => {
      setTimeout(() => {
        element.classList.add('animate');
      }, index * 600); // 각 요소마다 200ms 간격으로 순차 실행
    });
  }

  // CTA 섹션을 위한 별도 관찰자
  const ctaSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCTASection();
        ctaSectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  // CTA 섹션 관찰
  const ctaSection = document.querySelector('.cta-section');
  if (ctaSection) {
    ctaSectionObserver.observe(ctaSection);
  }

  // 모든 scroll-animate 요소들을 관찰 (CTA 섹션 제외)
  document.querySelectorAll('.scroll-animate').forEach(el => {
    // CTA 섹션의 요소들은 제외
    if (!el.closest('.cta-section')) {
      observer.observe(el);
    }
  });
}

// 인터랙티브 마인드맵 설정
function setupInteractiveMindmap() {
  const mindmapData = {
    nodes: [
      { id: 'center', text: '핵심 주제', x: 400, y: 300, type: 'center' },
      { id: 'concept1', text: '주요 개념 1', x: 200, y: 150, type: 'branch' },
      { id: 'concept2', text: '주요 개념 2', x: 600, y: 150, type: 'branch' },
      { id: 'concept3', text: '주요 개념 3', x: 200, y: 450, type: 'branch' },
      { id: 'concept4', text: '주요 개념 4', x: 600, y: 450, type: 'branch' }
    ],
    connections: [
      { from: 'center', to: 'concept1' },
      { from: 'center', to: 'concept2' },
      { from: 'center', to: 'concept3' },
      { from: 'center', to: 'concept4' }
    ]
  };

  let isDragging = false;
  let draggedNode = null;
  let offsetX = 0;
  let offsetY = 0;

  function createMindmap() {
    const svg = document.getElementById('mindmapSvg');
    const connectionsGroup = document.getElementById('connections');
    const nodesGroup = document.getElementById('nodes');

    if (!svg) return;

    // 연결선 그리기
    function drawConnections() {
      connectionsGroup.innerHTML = '';
      mindmapData.connections.forEach(conn => {
        const fromNode = mindmapData.nodes.find(n => n.id === conn.from);
        const toNode = mindmapData.nodes.find(n => n.id === conn.to);

        if (fromNode && toNode) {
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', fromNode.x);
          line.setAttribute('y1', fromNode.y);
          line.setAttribute('x2', toNode.x);
          line.setAttribute('y2', toNode.y);
          line.setAttribute('class', 'mindmap-connection');
          connectionsGroup.appendChild(line);
        }
      });
    }

    // 노드 그리기
    function drawNodes() {
      nodesGroup.innerHTML = '';
      mindmapData.nodes.forEach(node => {
        // 노드 그룹 생성
        const nodeGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        nodeGroup.setAttribute('class', `mindmap-node ${node.type}`);
        nodeGroup.setAttribute('data-id', node.id);
        nodeGroup.style.cursor = 'move';

        // 원 또는 타원
        const shape = document.createElementNS('http://www.w3.org/2000/svg',
          node.type === 'center' ? 'circle' : 'ellipse');

        if (node.type === 'center') {
          shape.setAttribute('cx', node.x);
          shape.setAttribute('cy', node.y);
          shape.setAttribute('r', 50);
        } else {
          shape.setAttribute('cx', node.x);
          shape.setAttribute('cy', node.y);
          shape.setAttribute('rx', 80);
          shape.setAttribute('ry', 30);
        }
        shape.setAttribute('class', 'node-shape');

        // 텍스트
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', node.x);
        text.setAttribute('y', node.y);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'central');
        text.setAttribute('class', 'node-text');
        text.textContent = node.text;

        nodeGroup.appendChild(shape);
        nodeGroup.appendChild(text);
        nodesGroup.appendChild(nodeGroup);

        // 드래그 이벤트 추가
        nodeGroup.addEventListener('mousedown', (e) => startDrag(e, node));
      });
    }

    function startDrag(e, node) {
      isDragging = true;
      draggedNode = node;
      const rect = svg.getBoundingClientRect();
      offsetX = e.clientX - rect.left - node.x;
      offsetY = e.clientY - rect.top - node.y;

      document.addEventListener('mousemove', drag);
      document.addEventListener('mouseup', stopDrag);
      e.preventDefault();
    }

    function drag(e) {
      if (!isDragging || !draggedNode) return;

      const rect = svg.getBoundingClientRect();
      const newX = e.clientX - rect.left - offsetX;
      const newY = e.clientY - rect.top - offsetY;

      // SVG 영역 내로 제한
      draggedNode.x = Math.max(50, Math.min(750, newX));
      draggedNode.y = Math.max(50, Math.min(550, newY));

      drawConnections();
      drawNodes();
    }

    function stopDrag() {
      isDragging = false;
      draggedNode = null;
      document.removeEventListener('mousemove', drag);
      document.removeEventListener('mouseup', stopDrag);
    }

    // 초기 그리기
    drawConnections();
    drawNodes();

    // 리셋 버튼 이벤트
    const resetBtn = document.getElementById('mindmapResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        // 원래 위치로 리셋
        mindmapData.nodes = [
          { id: 'center', text: '핵심 주제', x: 400, y: 300, type: 'center' },
          { id: 'concept1', text: '주요 개념 1', x: 200, y: 150, type: 'branch' },
          { id: 'concept2', text: '주요 개념 2', x: 600, y: 150, type: 'branch' },
          { id: 'concept3', text: '주요 개념 3', x: 200, y: 450, type: 'branch' },
          { id: 'concept4', text: '주요 개념 4', x: 600, y: 450, type: 'branch' }
        ];
        drawConnections();
        drawNodes();
      });
    }
  }

  // 마인드맵 섹션이 표시될 때 초기화
  window.initializeMindmap = createMindmap;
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
    const windowTriggerPoint = window.innerHeight / 8; // 화면의 1/8 지점 (더 위쪽)

    // "룩노트만의 특별한 기능" 제목이 화면 상단 근처에 위치할 때만 슬라이드 조작 허용
    const titleCenter = titleRect.top + (titleRect.height / 2);
    const distanceFromTrigger = Math.abs(titleCenter - windowTriggerPoint);

    // 제목이 화면 상단 트리거 지점에서 150px 이내에 있을 때만 스크롤 제어 활성화
    if (distanceFromTrigger < 150) {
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
      line-height: 1.6;
    }

    .quiz-question {
      margin-bottom: 1rem;
    }

    .quiz-option {
      padding: 0.5rem 0;
      color: var(--gray-700);
      border-bottom: 1px solid var(--gray-100);
    }

    .quiz-option:last-child {
      border-bottom: none;
    }

    .quiz-answer {
      background: var(--primary-blue-light) !important;
      border: 1px solid var(--primary-blue);
    }

    .quiz-answer p {
      color: var(--primary-blue-dark);
      font-weight: 600;
      margin: 0;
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

// 샘플 이미지 다운로드 기능
function setupDownloadButton() {
  const downloadBtn = document.getElementById('downloadBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      // 샘플 이미지를 다운로드
      const link = document.createElement('a');
      link.href = '.claude/images/sample.jpg';
      link.download = '룩노트_샘플_노트.jpg';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // 다운로드 피드백
      const originalText = downloadBtn.innerHTML;
      downloadBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        다운로드 완료!
      `;
      downloadBtn.style.background = '#10B981';

      setTimeout(() => {
        downloadBtn.innerHTML = originalText;
        downloadBtn.style.background = '';
      }, 2000);
    });
  }
}

// 페이지 새로고침 시 맨 위로 스크롤
window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});

// 페이지 로드 시에도 맨 위로 스크롤 보장
if (history.scrollRestoration) {
  history.scrollRestoration = 'manual';
}

// 공감 섹션 슬라이더 설정
function setupEmpathySlider() {
  const cards = document.querySelectorAll('.empathy-card');
  const indicators = document.querySelectorAll('.empathy-indicators .indicator');
  let currentCard = 0;
  let autoSlideInterval;

  function showCard(index) {
    // 모든 카드 비활성화
    cards.forEach((card, i) => {
      card.classList.remove('active', 'prev');
      if (i < index) {
        card.classList.add('prev');
      } else if (i === index) {
        card.classList.add('active');
      }
    });

    // 인디케이터 업데이트
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === index);
    });

    currentCard = index;
  }

  function nextCard() {
    const nextIndex = (currentCard + 1) % cards.length;
    showCard(nextIndex);
  }

  // 자동 슬라이드 시작
  function startAutoSlide() {
    autoSlideInterval = setInterval(nextCard, 3000); // 3초마다 변경
  }

  // 자동 슬라이드 정지
  function stopAutoSlide() {
    if (autoSlideInterval) {
      clearInterval(autoSlideInterval);
    }
  }

  // 인디케이터 클릭 이벤트
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      stopAutoSlide();
      showCard(index);
      setTimeout(startAutoSlide, 5000); // 5초 후 자동 슬라이드 재시작
    });
  });

  // 섹션 진입 시 자동 슬라이드 시작
  const empathySection = document.querySelector('.empathy-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startAutoSlide();
      } else {
        stopAutoSlide();
      }
    });
  }, { threshold: 0.5 });

  if (empathySection) {
    observer.observe(empathySection);
  }

  // 초기 설정
  showCard(0);
}

// 초기화
document.addEventListener('DOMContentLoaded', () => {
  // 페이지 로드 완료 후 맨 위로 스크롤
  window.scrollTo(0, 0);

  setupDragAndDrop();
  setupSmoothScroll();
  setupScrollAnimations();
  setupEmpathySlider();
  setupInteractiveMindmap();
  setupFeatureSlider();
  setupDownloadButton();
  addDynamicStyles();

  // 샘플 이미지 드래그 종료 이벤트
  if (sampleImage) {
    sampleImage.addEventListener('dragend', () => {
      sampleImage.style.opacity = '1';
    });
  }

  console.log('룩노트 랜딩 페이지가 로드되었습니다! 🚀');
});