const main = document.querySelector('#main');
const digits = new Intl.NumberFormat('ar-JO-u-nu-arab');
const format = number => digits.format(number);

function home() {
  return `
    <div class="hero">
      <div>
        <p class="meta">الصف السادس · التربية الإسلامية</p>
        <h1 tabindex="-1">مراجعة امتحان الدين</h1>
        <p class="sub">راجعي أهمّ أفكار كل درس، ثم اختبري فهمك قبل الامتحان الشامل.</p>
        <div class="actions">
          <a class="btn" href="#lesson-1">ابدئي المراجعة</a>
          <a class="btn alt" href="#exam">الامتحان الشامل</a>
        </div>
      </div>
      <div class="art" aria-hidden="true"><span>✧</span><span>✦</span><span>✧</span><span>✦</span><span>✺</span><span>✦</span><span>✧</span><span>✦</span><span>✧</span></div>
    </div>
    <section aria-labelledby="lessons">
      <h2 id="lessons">دروس الامتحان</h2>
      <div class="grid">${lessons.map((lesson, index) => `
        <a class="card" href="#lesson-${index + 1}">
          <span class="symbol" aria-hidden="true">${lesson.icon}</span>
          <h3>${lesson.title}</h3>
          <p class="meta">صفحات ${lesson.pages}</p>
        </a>`).join('')}</div>
    </section>`;
}

function lessonPage(lesson, index) {
  return `<div class="reading">
    <a class="breadcrumb" href="#home">العودة إلى الدروس</a>
    <p class="meta">صفحات ${lesson.pages}</p>
    <h1 tabindex="-1">${lesson.title}</h1>
    <section aria-labelledby="notes"><h2 id="notes">أهمّ النقاط</h2>
      ${lesson.notes.map(([heading, copy]) => `<article class="panel"><h3>${heading}</h3><p>${copy}</p></article>`).join('')}
    </section>
    <div class="actions"><a class="btn" href="#quiz-${index + 1}">ابدئي الاختبار القصير</a></div>
  </div>`;
}

function quizPage(title, questions, back, next) {
  main.innerHTML = `<div class="reading">
    <a class="breadcrumb" href="${back}">${back === '#home' ? 'العودة إلى الدروس' : 'العودة إلى الملخّص'}</a>
    <h1 tabindex="-1">${title}</h1>
    <p class="sub">اختاري إجابة واحدة لكل سؤال. تظهر العلامة والتصحيح بعد التسليم.</p>
    <form>
      ${questions.map(([prompt, options], index) => `
        <fieldset>
          <legend>${format(index + 1)}. ${prompt}</legend>
          ${options.map((option, value) => `<label class="choice">
            <input type="radio" name="question-${index}" value="${value}" required>
            <span>${option}</span></label>`).join('')}
          <p class="feedback" hidden></p>
        </fieldset>`).join('')}
      <div class="actions"><button class="btn" type="submit">سلّمي الإجابات</button></div>
    </form>
    <section class="panel result" hidden tabindex="-1" aria-labelledby="score">
      <h2 id="score"></h2>
      <p>راجعي التصحيح تحت كل سؤال.</p>
      <div class="actions">
        <button class="btn alt" id="retry" type="button">أعيدي الاختبار</button>
        <a class="btn" href="${next.href}">${next.label}</a>
      </div>
    </section>
  </div>`;
  const form = main.querySelector('form');
  const result = main.querySelector('.result');

  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(form);
    let score = 0;
    form.querySelectorAll('fieldset').forEach((field, index) => {
      const [, options, correct, explanation] = questions[index];
      const right = answers.get(`question-${index}`) === String(correct);
      if (right) score += 1;
      field.disabled = true;
      const feedback = field.querySelector('.feedback');
      feedback.className = `feedback ${right ? 'correct' : 'incorrect'}`;
      feedback.textContent = right
        ? `إجابة صحيحة. ${explanation}`
        : `الإجابة الصحيحة: ${options[correct]}. ${explanation}`;
      feedback.hidden = false;
    });
    form.querySelector('button').hidden = true;
    result.querySelector('h2').textContent = `النتيجة: ${format(score)} من ${format(questions.length)}`;
    result.hidden = false;
    result.focus();
  });

  result.querySelector('#retry').addEventListener('click', render);
}

function render() {
  const route = location.hash.slice(1);
  const match = /^(lesson|quiz)-([1-5])$/.exec(route);
  if (route === 'exam') {
    quizPage('الامتحان الشامل', lessons.flatMap(lesson => lesson.exam), '#home', { href: '#home', label: 'العودة إلى الدروس' });
  } else if (match) {
    const index = Number(match[2]) - 1;
    const lesson = lessons[index];
    if (match[1] === 'lesson') {
      main.innerHTML = lessonPage(lesson, index);
    } else {
      const next = lessons[index + 1]
        ? { href: `#lesson-${index + 2}`, label: 'الدرس التالي' }
        : { href: '#exam', label: 'الامتحان الشامل' };
      quizPage(`اختبار قصير · ${lesson.title}`, lesson.quiz, `#lesson-${index + 1}`, next);
    }
  } else {
    main.innerHTML = home();
  }

  window.scrollTo(0, 0);
  main.querySelector('h1').focus({ preventScroll: true });
}

window.addEventListener('hashchange', render);
render();
