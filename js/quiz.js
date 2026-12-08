const FALLBACK_QUIZ_DATA = [
  {
    qAr: 'أي كوكب في النظام الشمسي يومه أطول من سنته المدارية؟',
    qEn: 'Which planet has a day that is longer than its orbital year?',
    optsAr: ['عطارد', 'الزهرة', 'المريخ', 'نبتون'],
    optsEn: ['Mercury', 'Venus', 'Mars', 'Neptune'],
    ans: 1,
    expAr: 'يدور كوكب الزهرة ببطء شديد حول محوره في 243 يومًا أرضيًا، بينما سنته 225 يومًا.',
    expEn: 'Venus takes 243 Earth days to rotate on its axis, but orbits the Sun in 225 days.'
  },
  {
    qAr: 'ما اسم الحد الفاصل للثقب الأسود الذي لا يمكن للضوء الهروب منه؟',
    qEn: 'What is the boundary of a black hole from which light cannot escape?',
    optsAr: ['المفردة الجاذبية', 'أفق الحدث', 'قرص التنامي', 'حزام كايبر'],
    optsEn: ['Singularity', 'Event Horizon', 'Accretion Disk', 'Kuiper Belt'],
    ans: 1,
    expAr: 'أفق الحدث هو نقطة اللاعودة حيث تفوق سرعة الإفلات سرعة الضوء.',
    expEn: 'The Event Horizon is the point of no return where escape speed exceeds light speed.'
  },
  {
    qAr: 'كم تبلغ النسبة التقريبية لكتلة الشمس من مجموعتنا الشمسية؟',
    qEn: 'Approximately what percentage of the Solar System mass is in the Sun?',
    optsAr: ['50%', '75%', '90%', '99.8%'],
    optsEn: ['50%', '75%', '90%', '99.8%'],
    ans: 3,
    expAr: 'تحتوي الشمس وحدها على نحو 99.86% من إجمالي كتلة النظام الشمسي.',
    expEn: 'The Sun accounts for approximately 99.86% of the solar system mass.'
  },
  {
    qAr: 'أي كوكب يمتلك أكبر عدد من الأقمار المؤكدة حاليًا؟',
    qEn: 'Which planet currently has the most confirmed moons?',
    optsAr: ['المشتري', 'زحل', 'أورانوس', 'الأرض'],
    optsEn: ['Jupiter', 'Saturn', 'Uranus', 'Earth'],
    ans: 1,
    expAr: 'يتصدر زحل القائمة بـ 146 قمرًا معتمدًا رسميًا، يليه المشتري بـ 95 قمرًا.',
    expEn: 'Saturn leads with 146 confirmed moons, followed by Jupiter with 95.'
  },
  {
    qAr: 'ما هو أعلى بركان معروف في المجموعة الشمسية؟',
    qEn: 'What is the tallest known volcano in the Solar System?',
    optsAr: ['بركان فيزوف', 'أوليمبوس مونس (المريخ)', 'بركان مونا كيا', 'بركان إيونا'],
    optsEn: ['Mount Vesuvius', 'Olympus Mons (Mars)', 'Mauna Kea', 'Iona Mons'],
    ans: 1,
    expAr: 'بركان أوليمبوس مونس على المريخ يرتفع نحو 22 كم (3 أضعاف قمة إيفرست).',
    expEn: 'Olympus Mons on Mars stands about 22 km tall (3 times Mount Everest).'
  },
  {
    qAr: 'ما اسم أول مروحية نجحت في الطيران في الغلاف الجوي للمريخ؟',
    qEn: 'What is the name of the first helicopter to fly on Mars?',
    optsAr: ['كيوريوسيتي', 'سبيريت', 'إنجينويتي', 'أبولو'],
    optsEn: ['Curiosity', 'Spirit', 'Ingenuity', 'Apollo'],
    ans: 2,
    expAr: 'مروحية إنجينويتي أثبتت نجاح الطيران بمحرك في الغلاف الجوي الرقيق للمريخ.',
    expEn: 'Ingenuity proved powered, controlled flight in the thin Martian atmosphere.'
  },
  {
    qAr: 'أي قمر للمشتري يمتلك محيطًا مائيًا سائلًا تحت جليده؟',
    qEn: 'Which of Jupiter moons has a liquid ocean under its ice crust?',
    optsAr: ['آيو', 'أوروبا', 'كاليستو', 'تيتان'],
    optsEn: ['Io', 'Europa', 'Callisto', 'Titan'],
    ans: 1,
    expAr: 'يخفي قمر أوروبا محيطًا مائيًا شاسعًا تحت قشرته الجليدية قد يدعم الحياة.',
    expEn: 'Europa harbors a subsurface liquid water ocean that may support life.'
  },
  {
    qAr: 'كم يستغرق ضوء الشمس تقريبًا ليصل إلى كوكب الأرض؟',
    qEn: 'Roughly how long does sunlight take to reach Earth?',
    optsAr: ['8 ثوانٍ', '8 دقائق و20 ثانية', '80 دقيقة', 'ساعة كاملة'],
    optsEn: ['8 seconds', '8 minutes and 20 seconds', '80 minutes', '1 hour'],
    ans: 1,
    expAr: 'يقطع ضوء الشمس مسافة 150 مليون كم في حوالي 8 دقائق و20 ثانية.',
    expEn: 'Sunlight travels ~150 million km in roughly 8 minutes and 20 seconds.'
  },
  {
    qAr: 'ما الكوكب الوحيد في المجموعة الشمسية الأقل كثافة من الماء؟',
    qEn: 'Which planet is the only one less dense than water?',
    optsAr: ['أورانوس', 'المشتري', 'زحل', 'نبتون'],
    optsEn: ['Uranus', 'Jupiter', 'Saturn', 'Neptune'],
    ans: 2,
    expAr: 'كثافة زحل تبلغ نحو 0.69 غ/سم³، وهي أقل من كثافة الماء (1 غ/سم³).',
    expEn: 'Saturn has a density of ~0.69 g/cm³, noticeably less than water.'
  },
  {
    qAr: 'في أي عام هبط أول إنسان على سطح القمر في مهمة أبولو 11؟',
    qEn: 'In which year did humans first land on the Moon during Apollo 11?',
    optsAr: ['1959', '1965', '1969', '1972'],
    optsEn: ['1959', '1965', '1969', '1972'],
    ans: 2,
    expAr: 'في 20 يوليو 1969، وطأت أقدام نيل أرمسترونغ وباز ألدرين سطح القمر.',
    expEn: 'On July 20, 1969, Neil Armstrong and Buzz Aldrin walked on the Moon.'
  }
];

let quizData = [];
let currentIdx = 0;
let score = 0;
let answered = false;

document.addEventListener('DOMContentLoaded', async () => {
  try {
    if (window.location.protocol !== 'file:') {
      const response = await fetch('js/quiz-data.json');
      if (response.ok) {
        const parsed = await response.json();
        if (Array.isArray(parsed) && parsed.length > 0) {
          quizData = parsed;
        }
      }
    }
  } catch (error) {
    console.warn('Falling back to embedded quiz data:', error);
  }

  if (!quizData.length) {
    quizData = FALLBACK_QUIZ_DATA;
  }

  document.getElementById('next-btn').addEventListener('click', () => {
    if (!answered) return;
    currentIdx++;
    if (currentIdx < quizData.length) loadQuestion();
    else showResults();
  });

  document.getElementById('restart-btn').addEventListener('click', () => {
    currentIdx = 0;
    score = 0;
    document.getElementById('quiz-body').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    loadQuestion();
  });

  window.addEventListener('langChanged', () => {
    if (currentIdx < quizData.length && !answered) {
      loadQuestion();
    } else if (currentIdx >= quizData.length) {
      showResults();
    }
  });

  loadQuestion();
});

function loadQuestion() {
  answered = false;
  const isAr = document.documentElement.lang !== 'en';
  const q = quizData[currentIdx];

  document.getElementById('q-counter').textContent = isAr
    ? `السؤال ${currentIdx + 1} من ${quizData.length}`
    : `Question ${currentIdx + 1} of ${quizData.length}`;
  document.getElementById('q-score').textContent = isAr ? `النقاط: ${score}` : `Score: ${score}`;
  document.getElementById('progress-fill').style.width = `${((currentIdx + 1) / quizData.length) * 100}%`;
  document.getElementById('question-text').textContent = isAr ? q.qAr : q.qEn;

  const optContainer = document.getElementById('options-list');
  optContainer.innerHTML = '';
  (isAr ? q.optsAr : q.optsEn).forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
    btn.addEventListener('click', () => selectAnswer(i));
    optContainer.appendChild(btn);
  });

  const feedback = document.getElementById('quiz-feedback');
  feedback.className = 'quiz-fb';
  feedback.style.display = 'none';

  const nextBtn = document.getElementById('next-btn');
  nextBtn.disabled = true;
  nextBtn.textContent = currentIdx === quizData.length - 1
    ? (isAr ? 'عرض النتيجة' : 'View Results')
    : (isAr ? 'السؤال التالي' : 'Next Question');
}

function selectAnswer(chosen) {
  if (answered) return;
  answered = true;

  const isAr = document.documentElement.lang !== 'en';
  const q = quizData[currentIdx];
  const isCorrect = chosen === q.ans;
  if (isCorrect) score += 10;
  document.getElementById('q-score').textContent = isAr ? `النقاط: ${score}` : `Score: ${score}`;

  document.querySelectorAll('.opt-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.ans) btn.classList.add('correct');
    else if (i === chosen) btn.classList.add('wrong');
  });

  const feedback = document.getElementById('quiz-feedback');
  feedback.className = `quiz-fb ${isCorrect ? 'correct' : 'wrong'}`;
  feedback.textContent = (isCorrect ? (isAr ? 'إجابة صحيحة! ' : 'Correct! ') : (isAr ? 'إجابة خاطئة! ' : 'Wrong! ')) + (isAr ? q.expAr : q.expEn);
  feedback.style.display = 'block';
  document.getElementById('next-btn').disabled = false;
}

function showResults() {
  document.getElementById('quiz-body').style.display = 'none';
  document.getElementById('quiz-result').style.display = 'block';

  const isAr = document.documentElement.lang !== 'en';
  document.getElementById('result-score').textContent = `${score} / 100`;

  let rank = '';
  if (score >= 90) rank = isAr ? 'رائد فضاء أسطوري 🚀' : 'Astronaut Commander 🚀';
  else if (score >= 70) rank = isAr ? 'عالم فلك متقدم 🔭' : 'Senior Astronomer 🔭';
  else if (score >= 50) rank = isAr ? 'مستكشف كواكب 🪐' : 'Planetary Explorer 🪐';
  else rank = isAr ? 'متدرب فضاء صاعد 🛸' : 'Space Cadet 🛸';

  document.getElementById('result-rank').textContent = rank;
}
