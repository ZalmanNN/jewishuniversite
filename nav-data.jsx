// nav-data.jsx — full navigation tree from j-univer.ru
const NAV = [
  {
    label: 'Об университете',
    route: '/about',
    children: [
      { label: 'Попечительский совет', route: '/about/board-of-trustees' },
      { label: 'Академический совет', route: '/about/academic-council' },
      { label: 'Наши партнеры', route: '/about/partners' },
      { label: 'Кафедры', route: '/about/departments' },
      { label: 'Факультеты', route: '/about/faculties' },
      { label: 'Ректорат', route: '/about/rektorat' },
      { label: 'Административно-управленческие подразделения', route: '/about/aup' },
      { label: 'Основатели', route: '/about/founders' },
    ],
  },
  {
    label: 'Абитуриентам',
    route: '/applicants',
    children: [
      { label: 'Регистрация на семинар открытых дверей', route: '/applicants/open-doors' },
      { label: 'Направления подготовки', route: '/applicants/areas' },
      { label: 'Приёмная кампания 2026/27 учебный год', route: '/applicants/admission' },
      { label: 'Целевое обучение', route: '/applicants/target' },
      { label: 'Документация', route: '/applicants/docs' },
      { label: 'Зачисление', route: '/applicants/enrollment' },
      { label: 'Выбор направления подготовки', route: '/applicants/choice' },
      { label: 'Результаты тестирования', route: '/applicants/results' },
      { label: 'Списки абитуриентов', route: '/applicants/lists' },
      { label: 'Дополнительное образование', route: '/applicants/extra' },
    ],
  },
  {
    label: 'Студентам',
    route: '/students',
    children: [
      { label: 'Библиотека', route: '/students/library' },
      { label: 'Ресурсы', route: '/students/resources' },
      { label: 'Расписание', route: '/students/schedule' },
      { label: 'Студенческий совет', route: '/students/council' },
      { label: 'Карьера', route: '/students/career' },
      { label: 'Каталог ВКР', route: '/students/catalog' },
      { label: 'Личный кабинет студента', route: '/students/login-student', external: true },
      { label: 'Личный кабинет преподавателя', route: '/students/login-teacher', external: true },
      { label: 'Воспитательная работа', route: '/students/vospitanie' },
    ],
  },
  {
    label: 'Наука',
    route: '/science',
    children: [
      { label: 'Научная деятельность', route: '/science/activity' },
      { label: 'Требования к публикациям', route: '/science/public' },
      { label: 'Ученый совет', route: '/science/council' },
      { label: 'Конкурс научно-педагогических работников', route: '/science/contest' },
    ],
  },
  { label: 'Блог', route: '/blog' },
  {
    label: 'Новости',
    route: '/news',
    children: [
      { label: 'Все новости', route: '/news' },
      { label: 'Еженедельная газета', route: '/news/newspaper' },
    ],
  },
  { label: 'Сведения', route: '/sveden' },
  { label: 'Контакты', route: '/contact' },
];

// Programs/directions
const AREAS = [
  { code: '09.03.03', title: 'Прикладная информатика', desc: 'Прикладная информатика в экономике и управлении.' },
  { code: '42.03.01', title: 'Реклама и связи с общественностью', desc: 'Современные коммуникации и медиа.' },
  { code: '48.03.01', title: 'Теология', desc: 'Иудаика, философия, история религии.' },
  { code: '38.03.01', title: 'Экономика', desc: 'Финансы, аналитика, цифровая экономика.' },
  { code: '40.03.01', title: 'Юриспруденция', desc: 'Гражданское, корпоративное, международное право.' },
];

const PROGRAMS = [
  { title: 'Искусственный интеллект и анализ данных', meta: ['Набор 2025/2026', 'Бакалавриат', 'Очно'], route: '/prog/ai' },
  { title: 'Бизнес-школа', meta: ['ДПО', 'Очно / Онлайн'], route: '/prog/business' },
  { title: 'Магистратура', meta: ['2 года', 'Очно'], route: '/prog/master' },
  { title: 'Кампус Махон ХаМеШ', meta: ['Программа', 'Иудаика + светское'], route: '/prog/mahon' },
  { title: 'Кампус Отрадное', meta: ['Программа', 'Очно'], route: '/prog/otradnoe' },
];

const NEWS = [
  {
    date: '17 марта 2026',
    cat: 'Наука',
    title: 'Межвузовская студенческая научная конференция состоялась 17 марта 2026 года',
    excerpt: 'ОЧУ ВО «Еврейский университет» провел Межвузовскую студенческую научную конференцию. Председатель оргкомитета — ректор университета.',
  },
  {
    date: '16 сентября 2025',
    cat: 'Лекция',
    title: 'Анастасия Шепель о карьере и личностном росте',
    excerpt: '16 сентября 2025 года в стенах нашего университета состоялась уникальная лекция, которая, несомненно, оставила глубокий след.',
  },
  {
    date: '26 марта 2025',
    cat: 'Конференция',
    title: 'Международная научно-практическая конференция «Новое в науке и образовании»',
    excerpt: '26 марта Еврейский университет провел Международную научно-практическую конференцию. Традиционно, на конференции выступили признанные специалисты.',
  },
  {
    date: '20 марта 2025',
    cat: 'Образование',
    title: 'Продолжается набор слушателей курса по ИИ',
    excerpt: 'Уже в это воскресенье, 23 марта, в кампусе «Отрадное» начинается курс «Использование искусственного интеллекта в практической деятельности».',
  },
  {
    date: '11 марта 2025',
    cat: 'Конференция',
    title: 'Десятая ежегодная межвузовская студенческая конференция',
    excerpt: '11 марта 2025 года в кампусе «Отрадное» Еврейского университета состоялась десятая ежегодная межвузовская студенческая конференция.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Даниил Рудель',
    role: 'Абитуриент, 2024',
    text: 'Мне понравились экскурсии по Москве, сам университет. После посещения этого учебного заведения у меня возникла идея поступления на юридический факультет.',
  },
  {
    name: 'Илья Касумов',
    role: 'Абитуриент, 2024',
    text: 'Посещение Еврейского университета внесло ясность — очень подробный рассказ о факультетах, общение с преподавателями, даже посещение «открытого заседания» суда, где все роли брали на себя студенты.',
  },
];

const FIGURES = [
  { num: '23', label: 'года подготовки специалистов с 2003 года' },
  { num: '5', label: 'направлений подготовки бакалавриата' },
  { num: '2', label: 'современных кампуса в Москве' },
  { num: '100%', label: 'выпускников трудоустроены — данные мониторинга' },
];

Object.assign(window, { NAV, AREAS, PROGRAMS, NEWS, TESTIMONIALS, FIGURES });
