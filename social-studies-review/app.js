const main = document.querySelector('#main');

function home() {
  return `<div class="hero"><div class="eyebrow">Grade 6</div>
    <h1 tabindex="-1">Social Studies Review</h1>
    <p>Review each lesson, test your understanding, then take the full practice exam.</p>
    <div class="actions"><a class="button light" href="#lesson-1">Start reviewing</a>
    <a class="button light" href="#exam">Take the practice exam</a></div></div>
    ${groups.map((group, unit) => `<section class="block"><h2>${group}</h2><div class="cards">
      ${lessons.map((lesson, i) => lesson.unit === unit ? `<a class="card" href="#lesson-${i + 1}">
        <span>Pages ${lesson.pages}</span><strong>${lesson.title}</strong></a>` : '').join('')}
    </div></section>`).join('')}`;
}

function lessonView(lesson, number) {
  return `<div class="reading"><a href="#home">All lessons</a>
    <p class="muted">${groups[lesson.unit]} · Pages ${lesson.pages}</p>
    <h1 tabindex="-1">${lesson.title}</h1>
    <section class="panel"><h2>Key points</h2>
    <ul class="notes">${lesson.notes.map(note => `<li>${note}</li>`).join('')}</ul></section>
    <div class="actions"><a href="#quiz-${number}" class="button">Start the quick quiz</a></div></div>`;
}

function assessment(title, sections, points, back, next) {
  const questions = sections.flatMap(section => section.questions);
  let index = 0;
  main.innerHTML = `<div class="reading"><a href="${back}">← Back</a>
    <h1 tabindex="-1">${title}</h1>
    <p class="muted">${questions.length} questions · ${questions.length * points} marks. Choose one answer per question.</p>
    <form>${sections.map(section => `<section aria-label="${section.title}">
      <h2>${section.title}</h2>${section.questions.map(([question, choices]) => {
        const id = index++;
        return `<fieldset><legend>${id + 1}. ${question}</legend>
          ${choices.map((choice, value) => `<label><input type="radio" name="q${id}" value="${value}" required>
            <span>${choice}</span></label>`).join('')}
          <p class="feedback" hidden></p></fieldset>`;
      }).join('')}</section>`).join('')}
      <button type="submit" class="button">Submit answers</button>
    </form>
    <section class="panel result" tabindex="-1" hidden>
      <h2></h2><p>Read the feedback below each question.</p>
      <div class="actions"><button type="button" class="button" id="retry">Try again</button>
      <a class="button" href="${next.href}">${next.label}</a></div>
    </section></div>`;

  const form = main.querySelector('form');
  const result = main.querySelector('.result');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!result.hidden) return;
    const answers = new FormData(form);
    let score = 0;
    form.querySelectorAll('fieldset').forEach((field, i) => {
      const [, choices, correct, explanation] = questions[i];
      const right = answers.get(`q${i}`) === String(correct);
      if (right) score += points;
      field.disabled = true;
      const feedback = field.querySelector('.feedback');
      feedback.classList.add(right ? 'correct' : 'incorrect');
      feedback.textContent = right ? `Correct. ${explanation}` : `Correct answer: ${choices[correct]}. ${explanation}`;
      feedback.hidden = false;
    });
    form.querySelector('button').hidden = true;
    result.querySelector('h2').textContent = `Score: ${score} / ${questions.length * points}`;
    result.hidden = false;
    result.focus();
  });
  main.querySelector('#retry').addEventListener('click', render);
}

function render() {
  const route = location.hash.slice(1);
  const match = /^(lesson|quiz)-([1-9])$/.exec(route);
  if (route === 'exam') {
    const sections = groups.map((title, unit) => ({
      title, questions: lessons.filter(lesson => lesson.unit === unit).flatMap(lesson => lesson.exam)
    }));
    assessment('Full practice exam', sections, 2, '#home', { href: '#home', label: 'All lessons' });
  } else if (match) {
    const number = Number(match[2]);
    const lesson = lessons[number - 1];
    if (match[1] === 'lesson') {
      main.innerHTML = lessonView(lesson, number);
    } else {
      const next = number === lessons.length
        ? { href: '#exam', label: 'Practice exam' }
        : { href: `#lesson-${number + 1}`, label: 'Next lesson' };
      assessment('Quick quiz', [{ title: lesson.title, questions: lesson.quiz }], 1, `#lesson-${number}`, next);
    }
  } else {
    main.innerHTML = home();
  }
  window.scrollTo(0, 0);
  main.querySelector('h1').focus({ preventScroll: true });
}

window.addEventListener('hashchange', render);
render();
