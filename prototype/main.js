// THROWAWAY: three structurally different landing pages; state is in the URL only.
const root = document.querySelector('#prototype-root');
const portrait = root.dataset.portrait;
const variants = ['A', 'B', 'C'];
const copy = {
  ru: {
    name: 'Ратибор Шугаев', role: 'Senior AI Engineer, ex-Team Lead',
    skip: 'К содержанию', nav: ['С чем помогу', 'Опыт', 'Связаться'],
    language: 'Язык сайта', hero: 'Расти в карьере.\nСоздавать сильные продукты.',
    intro: 'Помогаю инженерам сделать следующий шаг, а командам — разобраться со сложными задачами. Через практику, честную обратную связь и понятный план действий.',
    introShort: 'Инженерия, лидерство и AI. Практический опыт для вашего следующего шага.',
    cta: 'Обсудить задачу', servicesTitle: 'В какой точке вы сейчас?',
    servicesIntro: 'Личная карьера или задача целой команды — начнём с того, что важно вам.',
    people: 'Для инженеров', business: 'Для команд и бизнеса',
    peopleLead: 'Следующий шаг\nв вашей карьере.', businessLead: 'Ясность в решениях.\nДвижение в продукте.',
    peopleText: 'Когда хочется больше ответственности, новых возможностей и уверенности в своём решении.',
    businessText: 'Когда нужен взгляд со стороны на продукт, инженерные процессы или внедрение AI.',
    peopleItems: ['Рост до Senior и Team Lead', 'Подготовка к интервью и system design', 'Выход на международный рынок', 'Менторство будущих руководителей'],
    businessItems: ['Архитектура и запуск MVP', 'Процессы и управление командой', 'AI-инструменты и LLM-интеграции', 'Разбор инженерных решений'],
    peopleCta: 'Обсудить карьерный запрос', businessCta: 'Обсудить задачу команды',
    experienceLabel: 'Опыт, на который можно опереться',
    aboutTitle: 'Продолжаю писать код.\nПомогаю видеть шире.',
    about: 'Прошёл путь от разработчика до тимлида в корпорации и стартапе. Руководил командами в X5 Group, Scale Final и «Актион-МЦФЭР». Сейчас работаю Senior AI Engineer.',
    aboutMore: 'Запускал продукты, нанимал инженеров, выстраивал процессы. Поэтому на встречах обсуждаем вашу реальную ситуацию и решения, которые можно применить в ней.',
    years: 'лет в разработке', leads: 'года в лидерских ролях',
    formatsTitle: 'Формат под вашу задачу.', formatsIntro: 'От одного конкретного вопроса до последовательной работы вместе.',
    formats: [
      ['Консультация', 'Разберём ситуацию, обозначим варианты и следующие шаги.', '60 минут', 'По договорённости'],
      ['Мок-собеседование', 'Интервью на русском или английском, разбор ответов и обратная связь.', 'Практика интервью', 'price'],
      ['Менторство и консалтинг', 'Работа над карьерной целью, продуктом или процессами команды.', 'Формат обсудим', 'По договорённости'],
    ],
    processTitle: 'Сначала — ваша задача.', process: [
      ['Расскажите о ситуации', 'С чем пришли, что уже пробовали и к какому результату хотите прийти.'],
      ['Согласуем формат', 'Обсудим, могу ли я помочь, сколько времени потребуется и стоимость.'],
      ['Перейдём к работе', 'Разберём задачу и определим, что делать дальше.'],
    ],
    faqTitle: 'До первой встречи', faq: [
      ['Не знаю, какой формат выбрать. Что делать?', 'Коротко опишите свою ситуацию в заявке. Вместе определим, подходит ли разовая консультация, менторство или работа с командой.'],
      ['Можно обратиться с задачей бизнеса?', 'Да. Работаю с архитектурой и запуском MVP, инженерными процессами, управлением командами и AI-интеграциями. Объём и формат согласуем под задачу.'],
      ['Вы обучаете программированию с нуля?', 'Мои форматы рассчитаны на действующих инженеров и команды. Основной фокус — карьерные решения, лидерство, продукты и применение AI.'],
    ],
    contactTitle: 'Важный шаг проще\nсделать вместе.', contactText: 'Расскажите, что хотите изменить. Начнём с вашего запроса и подберём подходящий формат.',
    eliquence: 'Записаться через Eliquence', getmentor: 'Оставить заявку на GetMentor',
    footer: 'Менторство и инженерный консалтинг', prototype: 'Прототип',
    names: ['Светлый фокус', 'Редакционный', 'Тёмная студия'], prev: 'Предыдущий вариант', next: 'Следующий вариант',
    biography: 'Об эксперте', work: 'Направления работы',
  },
  en: {
    name: 'Ratibor Shugaev', role: 'Senior AI Engineer, former Team Lead',
    skip: 'Skip to content', nav: ['How I help', 'Experience', 'Get in touch'],
    language: 'Website language', hero: 'Grow your career.\nBuild stronger products.',
    intro: 'I help engineers take their next step and teams work through complex challenges. With practical experience, honest feedback and a clear plan of action.',
    introShort: 'Engineering, leadership and AI. Practical experience for your next step.',
    cta: 'Discuss your challenge', servicesTitle: 'Where are you right now?',
    servicesIntro: 'Your own career or a challenge for your whole team — we start with what matters to you.',
    people: 'For engineers', business: 'For teams and businesses',
    peopleLead: 'The next step\nin your career.', businessLead: 'Clearer decisions.\nStronger products.',
    peopleText: 'For more responsibility, new opportunities and confidence in your next move.',
    businessText: 'For an outside perspective on your product, engineering processes or adoption of AI.',
    peopleItems: ['Growth towards Senior and Team Lead roles', 'Interview and system design preparation', 'Moving into the international job market', 'Mentoring for future engineering leaders'],
    businessItems: ['Architecture and MVP launches', 'Engineering processes and team leadership', 'AI tools and LLM integrations', 'Reviewing engineering decisions'],
    peopleCta: 'Discuss your career goals', businessCta: 'Discuss your team’s challenge',
    experienceLabel: 'Experience you can build on',
    aboutTitle: 'Still writing code.\nHelping you see further.',
    about: 'I grew from developer to team lead in both corporate and startup environments, leading teams at X5 Group, Scale Final and Aktion-MCFER. Today, I work as a Senior AI Engineer.',
    aboutMore: 'I have launched products, hired engineers and built team processes. Our conversations focus on your actual situation and decisions you can put into practice.',
    years: 'years in engineering', leads: 'years in leadership roles',
    formatsTitle: 'A format that fits your challenge.', formatsIntro: 'From one focused question to working together over time.',
    formats: [
      ['Consultation', 'Explore your situation, weigh your options and define next steps.', '60 minutes', 'By agreement'],
      ['Mock interview', 'An interview in English or Russian, followed by feedback and a review of your answers.', 'Interview practice', 'price'],
      ['Mentoring and consulting', 'Work on a career goal, a product or your team’s processes.', 'Tailored format', 'By agreement'],
    ],
    processTitle: 'Your challenge comes first.', process: [
      ['Tell me about your situation', 'What you are facing, what you have tried and what you want to achieve.'],
      ['Agree on a format', 'We discuss whether I can help, the time involved and the fee.'],
      ['Start working together', 'We work through the challenge and decide what comes next.'],
    ],
    faqTitle: 'Before we meet', faq: [
      ['Not sure which format to choose?', 'Briefly describe your situation in your request. Together, we can decide whether a consultation, mentoring or work with your team is the right fit.'],
      ['Can I bring a business challenge?', 'Yes. I work with architecture and MVP launches, engineering processes, team leadership and AI integrations. We agree on the scope and format around your challenge.'],
      ['Do you teach programming from scratch?', 'My work is for practising engineers and teams. The focus is on career decisions, leadership, products and applying AI.'],
    ],
    contactTitle: 'Take your next step\nwith a fresh perspective.', contactText: 'Tell me what you want to change. We’ll start with your challenge and find a format that fits.',
    eliquence: 'Book through Eliquence', getmentor: 'Send a request on GetMentor',
    footer: 'Mentoring and engineering consulting', prototype: 'Prototype',
    names: ['Clear focus', 'Editorial', 'Dark studio'], prev: 'Previous design', next: 'Next design',
    biography: 'About', work: 'How we can work together',
  },
};

const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const linebreaks = (text) => text.replaceAll('\n', '<br>');
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
let { variant, lang } = readState();

function readState() {
  const params = new URLSearchParams(location.search);
  return {
    variant: variants.includes(params.get('variant')) ? params.get('variant') : 'A',
    lang: ['ru', 'en'].includes(params.get('lang')) ? params.get('lang') : (navigator.language.startsWith('ru') ? 'ru' : 'en'),
  };
}

function header(t) {
  return `<header class="site-header shell">
    <a class="brand" href="#main"><span class="brand-mark" aria-hidden="true">rs</span><span>${t.name}</span></a>
    <nav aria-label="${t.work}"><a href="#services">${t.nav[0]}</a><a href="#about">${t.nav[1]}</a><a href="#contact">${t.nav[2]}</a></nav>
    <div class="language" role="group" aria-label="${t.language}">
      ${['ru', 'en'].map((language) => `<button type="button" data-lang="${language}" aria-pressed="${language === lang}" lang="${language}" aria-label="${language === 'ru' ? 'Русская версия' : 'English version'}">${language.toUpperCase()}</button>`).join('')}
    </div>
  </header>`;
}

function portraitImage(extra = '') {
  return `<img class="portrait ${extra}" src="${portrait}" alt="${copy[lang].name}" width="1265" height="1244" fetchpriority="high">`;
}

function experience(t) {
  return `<div class="experience shell"><p>${t.experienceLabel}</p><div class="company-list"><span translate="no">X5 Group</span><span translate="no">Scale Final</span><span>${lang === 'ru' ? 'Актион-МЦФЭР' : 'Aktion-MCFER'}</span></div></div>`;
}

function service(t, type) {
  const person = type === 'people';
  return `<article class="service service-${type}" id="${type}">
    <div class="service-heading"><span class="service-symbol" aria-hidden="true">${person ? '↗' : '✳'}</span><p>${person ? t.people : t.business}</p></div>
    <h3>${linebreaks(person ? t.peopleLead : t.businessLead)}</h3>
    <p class="service-description">${person ? t.peopleText : t.businessText}</p>
    ${list(person ? t.peopleItems : t.businessItems)}
    <a class="service-link" href="#contact">${person ? t.peopleCta : t.businessCta}${arrow}</a>
  </article>`;
}

function services(t) {
  return `<section class="services shell section" id="services" aria-labelledby="services-title">
    <div class="section-intro"><h2 id="services-title">${t.servicesTitle}</h2><p>${t.servicesIntro}</p></div>
    <div class="service-pair">${service(t, 'people')}${service(t, 'business')}</div>
  </section>`;
}

function lowerPage(t) {
  const price = new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-GB', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(8500);
  return `<section class="about shell section" id="about" aria-labelledby="about-title">
      <div><p class="section-label">${t.biography}</p><h2 id="about-title">${linebreaks(t.aboutTitle)}</h2></div>
      <div class="about-copy"><p>${t.about}</p><p>${t.aboutMore}</p><div class="facts"><p><strong>7+</strong><span>${t.years}</span></p><p><strong>4+</strong><span>${t.leads}</span></p></div></div>
    </section>
    <section class="formats shell section" aria-labelledby="formats-title"><div class="section-intro"><h2 id="formats-title">${t.formatsTitle}</h2><p>${t.formatsIntro}</p></div><div class="format-list">
      ${t.formats.map(([name, description, duration, fee]) => `<article class="format"><h3>${name}</h3><p>${description}</p><div class="format-meta"><span>${duration}</span><strong>${fee === 'price' ? price : fee}</strong></div></article>`).join('')}
    </div></section>
    <section class="process shell section" aria-labelledby="process-title"><h2 id="process-title">${t.processTitle}</h2><ol>${t.process.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol></section>
    <section class="faq shell section" aria-labelledby="faq-title"><h2 id="faq-title">${t.faqTitle}</h2><div>${t.faq.map(([question, answer]) => `<details><summary>${question}<span aria-hidden="true">+</span></summary><p>${answer}</p></details>`).join('')}</div></section>
    <section class="contact shell section" id="contact" aria-labelledby="contact-title"><div><h2 id="contact-title">${linebreaks(t.contactTitle)}</h2><p>${t.contactText}</p></div><div class="contact-links"><a class="button" href="https://eliquence.ru/specialist/ratibor-shugaev">${t.eliquence}${arrow}</a><a class="text-link" href="https://getmentor.dev/mentor/ratibor-shugaev-4821">${t.getmentor}${arrow}</a></div></section>`;
}

function VariantA(t) {
  return `<div class="site variant-a">${header(t)}<main id="main">
    <section class="hero hero-a shell"><div class="hero-copy"><p class="role">${t.role}</p><h1>${linebreaks(t.hero)}</h1><p class="intro">${t.intro}</p><div class="hero-actions"><a class="button" href="#contact">${t.cta}${arrow}</a><a class="quiet-link" href="#services">${t.nav[0]}<span aria-hidden="true">↓</span></a></div></div><figure class="hero-portrait">${portraitImage()}<figcaption><span>${t.name}</span><span translate="no">Engineering & Leadership</span></figcaption></figure></section>
    ${experience(t)}${services(t)}${lowerPage(t)}
  </main>${footer(t)}</div>`;
}

function VariantB(t) {
  return `<div class="site variant-b">${header(t)}<main id="main">
    <section class="hero hero-b shell"><div class="editorial-byline">${portraitImage()}<p>${t.name}<span>${t.role}</span></p></div><h1>${linebreaks(t.hero)}</h1><div class="editorial-intro"><p class="intro">${t.intro}</p><a class="circle-link" href="#services" aria-label="${t.nav[0]}"><span aria-hidden="true">↓</span></a></div></section>
    <section class="editorial-services shell" id="services" aria-label="${t.work}"><div class="service-pair">${service(t, 'people')}${service(t, 'business')}</div></section>
    ${experience(t)}${lowerPage(t)}
  </main>${footer(t)}</div>`;
}

function VariantC(t) {
  return `<div class="site variant-c">${header(t)}<div class="studio-layout shell"><aside class="studio-profile" aria-label="${t.biography}"><figure>${portraitImage()}<figcaption><strong>${t.name}</strong><span>${t.role}</span></figcaption></figure><p>${t.introShort}</p><a class="button" href="#contact">${t.cta}${arrow}</a><div class="studio-companies"><span translate="no">X5 Group</span><span translate="no">Scale Final</span><span>${lang === 'ru' ? 'Актион-МЦФЭР' : 'Aktion-MCFER'}</span></div></aside>
    <main id="main" class="studio-main"><section class="hero hero-c"><p class="role">${t.footer}</p><h1>${linebreaks(t.hero)}</h1><p class="intro">${t.intro}</p></section>
    <section class="studio-services" id="services" aria-label="${t.work}">${service(t, 'people')}${service(t, 'business')}</section>
    ${lowerPage(t)}</main></div>${footer(t)}</div>`;
}

function footer(t) {
  return `<footer class="site-footer shell"><span>${t.name}</span><span>${t.footer}</span><a href="#main">${lang === 'ru' ? 'Наверх' : 'Back to top'} ↑</a></footer>`;
}

function PrototypeSwitcher(t) {
  return `<aside class="prototype-switcher" aria-label="${t.prototype}"><button type="button" data-cycle="-1" aria-label="${t.prev}"><span class="previous">${arrow}</span></button><output id="prototype-state" aria-live="polite">${t.prototype} <strong>${variant} — ${t.names[variants.indexOf(variant)]}</strong><span>${lang.toUpperCase()}</span></output><button type="button" data-cycle="1" aria-label="${t.next}">${arrow}</button></aside>`;
}

function render() {
  const t = copy[lang];
  document.documentElement.lang = lang;
  document.documentElement.style.colorScheme = variant === 'C' ? 'dark' : 'light';
  document.title = `${t.name} — ${t.prototype} ${variant}`;
  document.querySelector('meta[name="theme-color"]').content = variant === 'C' ? '#172438' : '#f6f8fc';
  root.innerHTML = `<a href="#main" class="skip-link">${t.skip}</a>${({ A: VariantA, B: VariantB, C: VariantC })[variant](t)}${PrototypeSwitcher(t)}`;
}

function setState(next, focusSelector) {
  variant = next.variant ?? variant;
  lang = next.lang ?? lang;
  const url = new URL(location.href);
  url.searchParams.set('variant', variant);
  url.searchParams.set('lang', lang);
  if (next.variant) url.hash = '';
  history.replaceState(null, '', url);
  render();
  if (next.variant) window.scrollTo({ top: 0, behavior: 'instant' });
  if (focusSelector) root.querySelector(focusSelector)?.focus({ preventScroll: true });
}

function cycle(delta, focusSelector) {
  const index = (variants.indexOf(variant) + delta + variants.length) % variants.length;
  setState({ variant: variants[index] }, focusSelector);
}

root.addEventListener('click', (event) => {
  const languageButton = event.target.closest('[data-lang]');
  if (languageButton) setState({ lang: languageButton.dataset.lang }, `[data-lang="${languageButton.dataset.lang}"]`);
  const cycleButton = event.target.closest('[data-cycle]');
  if (cycleButton) cycle(Number(cycleButton.dataset.cycle), `[data-cycle="${cycleButton.dataset.cycle}"]`);
});

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest('input, textarea, select, [contenteditable]')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    cycle(event.key === 'ArrowRight' ? 1 : -1);
  }
});

window.addEventListener('popstate', () => {
  ({ variant, lang } = readState());
  render();
});

render();
