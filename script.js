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
              a: 'study',
              explanation: '가정법 현재는 If + 주어 + 현재동사, 주어 + will + 동사원형 구조를 사용합니다. 미래에 실현 가능한 조건을 나타낼 때 조건절에서는 현재형을 사용합니다.'
            },
            {
              q: '다음 문장의 의미를 가장 잘 설명한 것은?\n\nIf the sun rises in the west, I will change my mind.',
              options: ['마음을 바꿀 가능성이 높다.', '마음을 바꿀지 고민 중이다.', '마음을 절대로 바꾸지 않겠다.', '상황을 보고 마음을 바꿀 것이다.'],
              a: '마음을 절대로 바꾸지 않겠다.',
              explanation: '해가 서쪽에서 뜬다는 것은 절대로 불가능한 일입니다. 따라서 이 문장은 "절대로 마음을 바꾸지 않겠다"는 강한 의지를 나타내는 표현입니다.'
            },
            {
              q: '다음 중 문법적으로 어색한 문장은?',
              options: ['If it rains tomorrow, the game will be canceled.', 'If I am late, please start without me.', 'If he will call me, I will be happy.', 'If you see him, tell him to come here.'],
              a: 'If he will call me, I will be happy.',
              explanation: '가정법 현재에서 조건절(If절)에는 will을 사용하지 않고 현재형을 사용합니다. 올바른 문장은 "If he calls me, I will be happy."입니다.'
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
          a: 'If I were you, I would accept the offer.',
          explanation: '가정법 과거에서 be동사는 주어가 무엇이든 상관없이 were을 사용합니다. "If I were you"는 현재 사실과 반대되는 가정을 나타내는 표현입니다.'
        },
        {
          q: '다음 문장의 빈칸에 들어갈 가장 알맞은 말은 무엇인가요?\n\nIf it ____ yesterday, we would have gone for a picnic.',
          options: ['had not rained', 'did not rain', 'were not raining', 'does not rain'],
          a: 'had not rained',
          explanation: '가정법 과거완료는 과거의 사실과 반대되는 가정을 나타냅니다. 조건절에서는 "had + 과거분사" 형태를 사용하고, 주절에서는 "would have + 과거분사"를 사용합니다.'
        },
        {
          q: '다음 문장을 If를 사용하여 다시 썼을 때 가장 올바른 것은 무엇인가요?\n\nShould you need any help, please do not hesitate to contact me.',
          options: ['If you needed any help, please do not hesitate to contact me.', 'If you had needed any help, please do not hesitate to contact me.', 'If you need any help, please do not hesitate to contact me.', 'If you should need any help, please do not hesitate to contact me.'],
          a: 'If you should need any help, please do not hesitate to contact me.',
          explanation: 'Should가 문장 앞에 오는 도치 구문은 가정법 현재를 강조하는 표현입니다. 이를 If절로 바꿀 때는 "If you should + 동사원형" 형태로 쓸 수 있습니다.'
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

        // OCR 중에는 스크롤 이동하지 않음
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

  // 분석 완료 후 스크롤 이동
  setTimeout(() => {
    analysisResults.scrollIntoView({ behavior: 'smooth' });
  }, 500);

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
          `<div class="quiz-option clickable" data-answer="${option}" data-correct="${option === quiz.a}">${index + 1}. ${option}</div>`
        ).join('');
      }

      quizPreview.innerHTML = `
        <div class="quiz-item">
          <h5>${title}</h5>
          <div class="quiz-question">
            <p><strong>Q:</strong> ${quiz.q.replace(/\n/g, '<br>')}</p>
            ${optionsHtml}
            <div class="quiz-feedback" id="quizFeedback" style="display: none; margin-top: 1rem; padding: 1rem; border-radius: 8px;">
              <p id="feedbackText"></p>
            </div>
          </div>
        </div>
      `;

      // 퀴즈 옵션 클릭 이벤트 추가
      const quizOptions = quizPreview.querySelectorAll('.quiz-option.clickable');
      quizOptions.forEach(option => {
        option.addEventListener('click', () => handleQuizAnswer(option, quiz.a, quizOptions, quiz.explanation));
      });
    });
  });
}

// 퀴즈 답변 처리 함수
function handleQuizAnswer(selectedOption, correctAnswer, allOptions, explanation) {
  const feedback = document.getElementById('quizFeedback');
  const feedbackText = document.getElementById('feedbackText');
  const userAnswer = selectedOption.dataset.answer;
  const isCorrect = userAnswer === correctAnswer;

  // 모든 옵션 비활성화
  allOptions.forEach(option => {
    option.classList.remove('selected', 'correct', 'incorrect');
    option.style.pointerEvents = 'none';
    option.style.opacity = '0.6';
  });

  // 선택한 옵션 표시
  selectedOption.classList.add('selected');
  selectedOption.style.opacity = '1';

  // 정답 옵션 표시
  allOptions.forEach(option => {
    if (option.dataset.answer === correctAnswer) {
      option.classList.add('correct');
      option.style.opacity = '1';
    }
  });

  // 틀린 경우 선택한 옵션을 틀린 것으로 표시
  if (!isCorrect) {
    selectedOption.classList.add('incorrect');
  }

  // 피드백 표시
  feedback.style.display = 'block';

  if (isCorrect) {
    feedback.style.background = 'rgba(34, 197, 94, 0.1)';
    feedback.style.border = '2px solid #22c55e';
    feedback.style.color = '#15803d';
    feedbackText.innerHTML = `<strong>🎉 정답입니다!</strong><br><br><strong>해설:</strong><br>${explanation}`;
  } else {
    feedback.style.background = 'rgba(239, 68, 68, 0.1)';
    feedback.style.border = '2px solid #ef4444';
    feedback.style.color = '#dc2626';
    feedbackText.innerHTML = `<strong>❌ 틀렸습니다!</strong><br>정답: ${correctAnswer}<br><br><strong>해설:</strong><br>${explanation}`;
  }

  // 피드백 애니메이션
  feedback.style.transform = 'translateY(10px)';
  feedback.style.opacity = '0';

  setTimeout(() => {
    feedback.style.transition = 'all 0.3s ease';
    feedback.style.transform = 'translateY(0)';
    feedback.style.opacity = '1';
  }, 50);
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

  // 타임라인 애니메이션을 위한 별도 관찰자
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        if (target.classList.contains('timeline-animate')) {
          // 타임라인 아이템들을 순차적으로 애니메이션
          const timelineItems = document.querySelectorAll('.timeline-item');
          timelineItems.forEach((item, index) => {
            setTimeout(() => {
              item.classList.add('animate');
            }, index * 400); // 400ms씩 지연
          });
          timelineObserver.unobserve(target);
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

        // 타임라인 애니메이션은 별도 관찰자에서 처리
        if (target.classList.contains('timeline-animate')) {
          return;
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

  // 타임라인 아이템들을 타임라인 관찰자에 등록
  document.querySelectorAll('.timeline-animate').forEach(el => {
    timelineObserver.observe(el);
  });

  // 모든 scroll-animate 요소들을 관찰 (CTA 섹션과 타임라인 제외)
  document.querySelectorAll('.scroll-animate').forEach(el => {
    // CTA 섹션과 타임라인의 요소들은 제외
    if (!el.closest('.cta-section') && !el.classList.contains('timeline-animate')) {
      observer.observe(el);
    }
  });
}

// 인터랙티브 마인드맵 설정
function setupInteractiveMindmap() {
  const mindmapData = {
    nodes: [
      { id: 'center', text: 'TOEIC', x: 400, y: 300, type: 'center' },
      { id: 'concept1', text: '가정법 현재', x: 250, y: 200, type: 'branch' },
      { id: 'concept2', text: '가정법 과거', x: 550, y: 200, type: 'branch' },
      { id: 'concept3', text: '가정법 과거완료', x: 400, y: 450, type: 'branch' }
    ],
    connections: [
      { from: 'center', to: 'concept1' },
      { from: 'center', to: 'concept2' },
      { from: 'center', to: 'concept3' }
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

        // 모든 노드를 원으로 만들기
        const shape = document.createElementNS('http://www.w3.org/2000/svg', 'circle');

        shape.setAttribute('cx', node.x);
        shape.setAttribute('cy', node.y);

        if (node.type === 'center') {
          shape.setAttribute('r', 60); // 중앙 노드는 더 크게
        } else {
          shape.setAttribute('r', 50); // 브랜치 노드도 원으로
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

      // 마우스 포인터와 노드 중심 사이의 거리 계산
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      offsetX = mouseX - node.x;
      offsetY = mouseY - node.y;

      document.addEventListener('mousemove', drag);
      document.addEventListener('mouseup', stopDrag);
      e.preventDefault();
    }

    function drag(e) {
      if (!isDragging || !draggedNode) return;

      const rect = svg.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // 노드의 새 위치 = 마우스 위치 - 오프셋
      const newX = mouseX - offsetX;
      const newY = mouseY - offsetY;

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
          { id: 'center', text: 'TOEIC', x: 400, y: 300, type: 'center' },
          { id: 'concept1', text: '가정법 현재', x: 250, y: 200, type: 'branch' },
          { id: 'concept2', text: '가정법 과거', x: 550, y: 200, type: 'branch' },
          { id: 'concept3', text: '가정법 과거완료', x: 400, y: 450, type: 'branch' }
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

    .quiz-option.clickable {
      cursor: pointer;
      transition: all 0.3s ease;
      border-radius: 8px;
      padding: 0.75rem;
      margin: 0.5rem 0;
      background: var(--white);
      border: 2px solid var(--gray-200);
    }

    .quiz-option.clickable:hover {
      background: var(--gray-50);
      border-color: var(--primary-blue);
      transform: translateX(5px);
    }

    .quiz-option.correct {
      background: rgba(34, 197, 94, 0.1) !important;
      border-color: #22c55e !important;
      color: #15803d !important;
      font-weight: 600;
    }

    .quiz-option.incorrect {
      background: rgba(239, 68, 68, 0.1) !important;
      border-color: #ef4444 !important;
      color: #dc2626 !important;
    }

    .quiz-option.selected {
      font-weight: 600;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .sample-item.dragging {
      opacity: 0.5;
      transform: rotate(5deg);
    }

    /* Image Modal Styles */
    .image-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .modal-backdrop {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      cursor: pointer;
    }

    .modal-content {
      position: relative;
      max-width: 90vw;
      max-height: 90vh;
      z-index: 10000;
    }

    .modal-content img {
      width: 100%;
      height: 100%;
      max-width: 800px;
      max-height: 1000px;
      object-fit: contain;
      border-radius: 12px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }

    .modal-close {
      position: absolute;
      top: -40px;
      right: -40px;
      width: 40px;
      height: 40px;
      background: var(--white);
      border: none;
      border-radius: 50%;
      font-size: 24px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      transition: all 0.2s;
    }

    .modal-close:hover {
      background: var(--gray-100);
      transform: scale(1.1);
    }

    /* Drag Guide Overlay Styles */
    .drag-guide-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 8888;
      background: rgba(0, 0, 0, 0.7);
      pointer-events: none;
    }

    .drag-guide-content {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: var(--white);
      font-size: 1.5rem;
      font-weight: 600;
      text-align: center;
      z-index: 8889;
    }

    /* Upload area highlight during drag */
    .drag-guide-overlay.active ~ * .upload-area-center,
    .drag-guide-overlay.active ~ * #uploadArea {
      background: var(--white) !important;
      box-shadow: 0 0 0 4px var(--primary-blue), 0 0 30px rgba(49, 130, 246, 0.5) !important;
      z-index: 8890 !important;
      position: relative !important;
    }
  `;
  document.head.appendChild(style);
}

// 이미지 모달 기능
function setupImageModal() {
  const sampleImage = document.querySelector('.sample-image');
  const imageModal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.querySelector('.modal-backdrop');

  if (!sampleImage || !imageModal) return;

  // 이미지 클릭으로 모달 열기
  sampleImage.addEventListener('click', (e) => {
    e.stopPropagation();
    modalImage.src = sampleImage.src;
    imageModal.style.display = 'flex';
    imageModal.style.opacity = '0';

    setTimeout(() => {
      imageModal.style.transition = 'opacity 0.3s ease';
      imageModal.style.opacity = '1';
    }, 10);
  });

  // 모달 닫기 함수
  function closeModal() {
    imageModal.style.opacity = '0';
    setTimeout(() => {
      imageModal.style.display = 'none';
    }, 300);
  }

  // X 버튼 클릭으로 모달 닫기
  modalClose.addEventListener('click', closeModal);

  // 백드롭 클릭으로 모달 닫기
  modalBackdrop.addEventListener('click', closeModal);

  // ESC 키로 모달 닫기
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && imageModal.style.display === 'flex') {
      closeModal();
    }
  });
}

// 드래그 가이드 오버레이 기능
function setupDragGuideOverlay() {
  const sampleImage = document.querySelector('.sample-image');
  const dragGuideOverlay = document.getElementById('dragGuideOverlay');
  const uploadArea = document.getElementById('uploadArea');

  if (!sampleImage || !dragGuideOverlay) return;

  let dragStartTimer = null;
  let isDragGuideActive = false;

  // 마우스 다운 시 타이머 시작
  sampleImage.addEventListener('mousedown', (e) => {
    dragStartTimer = setTimeout(() => {
      if (!isDragGuideActive) {
        showDragGuide();
      }
    }, 300); // 300ms 후 가이드 표시
  });

  // 마우스 업 또는 떠날 때 타이머 취소
  sampleImage.addEventListener('mouseup', () => {
    if (dragStartTimer) {
      clearTimeout(dragStartTimer);
      dragStartTimer = null;
    }
  });

  sampleImage.addEventListener('mouseleave', () => {
    if (dragStartTimer) {
      clearTimeout(dragStartTimer);
      dragStartTimer = null;
    }
  });

  // 드래그 가이드 표시 함수
  function showDragGuide() {
    isDragGuideActive = true;
    dragGuideOverlay.style.display = 'block';
    dragGuideOverlay.classList.add('active');

    // 업로드 영역 하이라이트
    if (uploadArea) {
      uploadArea.style.background = 'var(--white)';
      uploadArea.style.boxShadow = '0 0 0 4px var(--primary-blue), 0 0 30px rgba(49, 130, 246, 0.5)';
      uploadArea.style.zIndex = '8890';
      uploadArea.style.position = 'relative';
    }
  }

  // 드래그 가이드 숨기기 함수
  function hideDragGuide() {
    isDragGuideActive = false;
    dragGuideOverlay.style.display = 'none';
    dragGuideOverlay.classList.remove('active');

    // 업로드 영역 원래대로 복원
    if (uploadArea) {
      uploadArea.style.background = '';
      uploadArea.style.boxShadow = '';
      uploadArea.style.zIndex = '';
      uploadArea.style.position = '';
    }
  }

  // 드래그 종료 시 가이드 숨기기
  sampleImage.addEventListener('dragend', hideDragGuide);

  // 드롭 시 가이드 숨기기
  uploadArea.addEventListener('drop', hideDragGuide);
}

// 비디오 슬라이더 기능
function setupVideoSlider() {
  const videoSlides = document.querySelectorAll('.video-slide');
  const prevBtn = document.getElementById('videoPrevBtn');
  const nextBtn = document.getElementById('videoNextBtn');
  const indicators = document.querySelectorAll('.video-indicator');

  let currentSlide = 0;
  let isTransitioning = false;

  if (!videoSlides.length) return;

  // 슬라이드 변경 함수
  function changeSlide(newSlide, direction = 'next') {
    if (isTransitioning || newSlide === currentSlide) return;

    isTransitioning = true;

    const currentSlideEl = videoSlides[currentSlide];
    const newSlideEl = videoSlides[newSlide];

    // 모든 슬라이드를 화면 밖 오른쪽에 배치 (새로 들어올 슬라이드 제외)
    videoSlides.forEach((slide, index) => {
      if (index !== currentSlide && index !== newSlide) {
        slide.classList.remove('active');
        slide.style.transform = 'translateX(100%)';
        slide.style.opacity = '0';
      }
    });

    // 새 슬라이드를 시작 위치에 배치
    newSlideEl.style.transition = 'none';
    newSlideEl.style.transform = direction === 'next' ? 'translateX(100%)' : 'translateX(-100%)';
    newSlideEl.style.opacity = '1';
    newSlideEl.classList.remove('active');

    // 인디케이터 업데이트
    indicators[currentSlide].classList.remove('active');
    indicators[newSlide].classList.add('active');

    // 강제 리플로우 후 애니메이션 시작
    newSlideEl.offsetHeight; // 강제 리플로우

    // 트랜지션 다시 활성화하고 동시에 슬라이드 이동
    setTimeout(() => {
      currentSlideEl.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease';
      newSlideEl.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease';

      // 현재 슬라이드 내보내기
      currentSlideEl.style.transform = direction === 'next' ? 'translateX(-100%)' : 'translateX(100%)';
      currentSlideEl.style.opacity = '0';
      currentSlideEl.classList.remove('active');

      // 새 슬라이드 들여보내기
      newSlideEl.style.transform = 'translateX(0)';
      newSlideEl.style.opacity = '1';
      newSlideEl.classList.add('active');

      currentSlide = newSlide;

      // 애니메이션 완료 후 정리
      setTimeout(() => {
        isTransitioning = false;

        // 트랜지션 초기화
        videoSlides.forEach(slide => {
          slide.style.transition = '';
        });
      }, 500);
    }, 50);
  }

  // 다음 슬라이드
  function nextSlide() {
    const next = currentSlide === videoSlides.length - 1 ? 0 : currentSlide + 1;
    changeSlide(next, 'next');
  }

  // 이전 슬라이드
  function prevSlide() {
    const prev = currentSlide === 0 ? videoSlides.length - 1 : currentSlide - 1;
    changeSlide(prev, 'prev');
  }

  // 이벤트 리스너
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  // 인디케이터 클릭
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      changeSlide(index);
    });
  });

  // 키보드 네비게이션
  document.addEventListener('keydown', (e) => {
    const videoSection = document.querySelector('.memory-section');
    if (!videoSection) return;

    const rect = videoSection.getBoundingClientRect();
    const isInView = rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2;

    if (isInView && !isTransitioning) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    }
  });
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
  setupImageModal();
  setupDragGuideOverlay();
  setupVideoSlider();
  addDynamicStyles();

  // 샘플 이미지 드래그 종료 이벤트
  if (sampleImage) {
    sampleImage.addEventListener('dragend', () => {
      sampleImage.style.opacity = '1';
    });
  }

  console.log('룩노트 랜딩 페이지가 로드되었습니다! 🚀');
});