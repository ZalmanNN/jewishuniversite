// pages.jsx — Inner pages (About, Applicants, Students, Science, News, Contact, etc)

const { useState: useStatePg } = React;

// ============================================================
// PAGE HEAD
// ============================================================
function PageHead({ crumbs, eyebrow, title, lead, children }) {
  return (
    <section className="page-head">
      <div className="shell-wide">
        {crumbs && (
          <nav className="crumbs">
            {crumbs.map((c, i) => (
              <React.Fragment key={i}>
                {c.route ? <Link to={c.route}>{c.label}</Link> : <span>{c.label}</span>}
                {i < crumbs.length - 1 && <span style={{ margin: '0 10px', opacity: .5 }}>/</span>}
              </React.Fragment>
            ))}
          </nav>
        )}
        {eyebrow && <div className="eyebrow gold" style={{ marginTop: 18 }}>{eyebrow}</div>}
        <h1 className="display-1" style={{ marginTop: 16, fontSize: 'clamp(40px, 5vw, 76px)', maxWidth: '20ch' }}>{title}</h1>
        {lead && <p className="lead" style={{ marginTop: 24 }}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}

// ============================================================
// SIDEBAR — section nav for inner pages
// ============================================================
function SectionNav({ items, current }) {
  return (
    <aside style={{ position: 'sticky', top: 130, alignSelf: 'start' }}>
      <div className="eyebrow" style={{ marginBottom: 16, color: 'var(--c-ink-3)' }}>В разделе</div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map((it, i) => {
          const isActive = it.route === current;
          return (
            <li key={i}>
              <Link to={it.route} style={{
                display: 'block',
                padding: '11px 14px',
                fontSize: 13.5,
                color: isActive ? 'var(--c-ink)' : 'var(--c-ink-2)',
                fontWeight: isActive ? 600 : 400,
                background: isActive ? 'var(--c-bg-elev)' : 'transparent',
                borderRadius: 'var(--r-btn)',
                borderLeft: isActive ? '2px solid var(--c-gold)' : '2px solid transparent',
                transition: 'all .15s ease',
              }}>{it.label}</Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

// ============================================================
// ABOUT PAGE + subroutes (rendered under one shell)
// ============================================================
const ABOUT_ITEMS = NAV.find((n) => n.route === '/about').children;

function AboutPage({ route }) {
  const sectionItems = [{ label: 'О Университете', route: '/about' }, ...ABOUT_ITEMS];
  const current = sectionItems.find((s) => s.route === route) || sectionItems[0];
  return (
    <main id="main">
      <PageHead
        crumbs={[{ label: 'Главная', route: '/' }, { label: 'Об университете' }]}
        eyebrow="С 2003 года"
        title="Об университете"
        lead="Единственный в России и странах СНГ вуз с еврейским этнокультурным компонентом. Готовим специалистов в наиболее востребованных областях."
      />
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="shell-wide" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 80, alignItems: 'flex-start' }}>
          <SectionNav items={sectionItems} current={current.route} />
          <div>
            {route === '/about' && <AboutMain />}
            {route === '/about/board-of-trustees' && <SimpleContent title="Попечительский совет" lead="Орган стратегического управления, объединяющий лидеров науки, бизнеса и общественной жизни." />}
            {route === '/about/academic-council' && <SimpleContent title="Академический совет" lead="Высший коллегиальный орган управления учебно-научной деятельностью университета." />}
            {route === '/about/partners' && <PartnersContent />}
            {route === '/about/departments' && <DeptContent />}
            {route === '/about/faculties' && <FacultiesContent />}
            {route === '/about/rektorat' && <SimpleContent title="Ректорат" lead="Ректор и проректоры. Текущее оперативное управление университетом." />}
            {route === '/about/aup' && <SimpleContent title="Административно-управленческие подразделения" lead="Структура поддержки учебного, научного и хозяйственного процесса." />}
            {route === '/about/founders' && <SimpleContent title="Основатели" lead="Люди, стоявшие у истоков Еврейского университета в 2002–2003 годах." />}
          </div>
        </div>
      </section>
    </main>
  );
}

function AboutMain() {
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 24, maxWidth: '20ch' }}>Подготавливаем специалистов с&nbsp;2003 года</h2>
      <p className="body-lg">
        Еврейский университет занимается подготовкой специалистов с 2003 года. За годы успешной деятельности
        университет подготовил большое количество специалистов в различных областях рекламы и связей с общественностью,
        теологии, экономики и юриспруденции.
      </p>
      <p className="body-lg" style={{ marginTop: 18 }}>
        Кроме того, университет является единственным вузом в России и странах СНГ с еврейским этнокультурным
        компонентом: наряду с общеобразовательными и профильными предметами студенты также изучают иудаику и иврит.
      </p>

      <div className="grid grid-3" style={{ marginTop: 56, gap: 0, borderTop: '1px solid var(--c-line)' }}>
        {[
          { num: '23', label: 'года истории' },
          { num: '5', label: 'направлений бакалавриата' },
          { num: '2', label: 'кампуса в Москве' },
        ].map((f, i) => (
          <div key={i} style={{ padding: '32px 0', borderRight: i < 2 ? '1px solid var(--c-line)' : 'none', paddingLeft: i > 0 ? 32 : 0 }}>
            <div className="fig-num" style={{ fontSize: 60 }}>{f.num}</div>
            <div className="body-sm" style={{ marginTop: 8 }}>{f.label}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 64 }}>
        <h3 className="display-3" style={{ fontSize: 28, marginBottom: 24 }}>Кампусы</h3>
        <div className="grid grid-2" style={{ gap: 24 }}>
          <Link to="/prog/otradnoe" className="card">
            <div className="imgph" style={{ aspectRatio: '16/10', marginBottom: 20 }}>
              <span className="ph-label">Кампус Отрадное</span>
            </div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 26, margin: '0 0 8px', fontWeight: 500 }}>Кампус «Отрадное»</h4>
            <div className="body-sm">Основной кампус. Учебные корпуса, библиотека, актовый зал.</div>
          </Link>
          <Link to="/prog/mahon" className="card">
            <div className="imgph" style={{ aspectRatio: '16/10', marginBottom: 20 }}>
              <span className="ph-label">Кампус Махон ХаМеШ</span>
            </div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 26, margin: '0 0 8px', fontWeight: 500 }}>Кампус «Махон ХаМеШ»</h4>
            <div className="body-sm">Программа с углублённым изучением иудаики и иврита.</div>
          </Link>
        </div>
      </div>

      <div style={{ marginTop: 56 }}>
        <h3 className="display-3" style={{ fontSize: 28, marginBottom: 24 }}>Структура</h3>
        <div className="grid grid-2" style={{ gap: 16 }}>
          {ABOUT_ITEMS.map((it) => (
            <Link key={it.route} to={it.route} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px' }}>
              <span className="body" style={{ color: 'var(--c-ink)', fontWeight: 500 }}>{it.label}</span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function PartnersContent() {
  const partners = [
    'Яндекс', 'ВТБ', 'РЭШ', 'Российский еврейский конгресс', 'Сохнут', 'ФЕОР', 'Министерство образования РФ',
    'ВШЭ', 'РГГУ', 'Институт стран Азии и Африки', 'Joint', 'Limmud FSU',
  ];
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Наши партнёры</h2>
      <p className="body-lg" style={{ marginBottom: 40 }}>
        Университет сотрудничает с ведущими научными, образовательными и общественными организациями России и зарубежья.
      </p>
      <div className="grid grid-4" style={{ gap: 0 }}>
        {partners.map((p, i) => (
          <div key={i} style={{
            aspectRatio: '4/3',
            border: '1px solid var(--c-line)',
            margin: '-1px 0 0 -1px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            textAlign: 'center',
            fontFamily: 'var(--font-display)',
            fontSize: 18,
            color: 'var(--c-ink-2)',
          }}>{p}</div>
        ))}
      </div>
    </div>
  );
}

function DeptContent() {
  const depts = [
    'Кафедра прикладной информатики',
    'Кафедра рекламы и связей с общественностью',
    'Кафедра теологии и иудаики',
    'Кафедра экономики и финансов',
    'Кафедра юриспруденции',
    'Кафедра гуманитарных дисциплин',
  ];
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Кафедры</h2>
      <p className="body-lg" style={{ marginBottom: 40 }}>Шесть кафедр, обеспечивающих учебный процесс по всем направлениям подготовки.</p>
      <div style={{ borderTop: '1px solid var(--c-line)' }}>
        {depts.map((d, i) => (
          <Link key={i} to="/about/departments" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 0', borderBottom: '1px solid var(--c-line)', textDecoration: 'none', color: 'inherit' }}>
            <div>
              <div className="eyebrow gold">{String(i + 1).padStart(2, '0')}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginTop: 6, fontWeight: 500, color: 'var(--c-ink)' }}>{d}</div>
            </div>
            <ArrowUpRight size={18} />
          </Link>
        ))}
      </div>
    </div>
  );
}

function FacultiesContent() {
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Факультеты</h2>
      <p className="body-lg" style={{ marginBottom: 40 }}>Структура подготовки специалистов по 5 направлениям бакалавриата.</p>
      <div className="grid grid-2" style={{ gap: 24 }}>
        {AREAS.map((a, i) => (
          <div key={i} className="card">
            <div className="eyebrow gold">{a.code}</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 26, margin: '10px 0 12px', fontWeight: 500 }}>{a.title}</h3>
            <div className="body-sm">{a.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SimpleContent({ title, lead }) {
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>{title}</h2>
      <p className="body-lg" style={{ marginBottom: 32 }}>{lead}</p>
      <div className="imgph" style={{ aspectRatio: '16/9', marginBottom: 32 }}>
        <span className="ph-label">материалы раздела</span>
      </div>
      <p className="body">
        Полная информация раздела перенесена с действующего сайта без изменений. В новой версии добавлена
        чёткая навигация, типографическая иерархия и удобные точки входа для разных аудиторий.
      </p>
    </div>
  );
}

// ============================================================
// APPLICANTS PAGE
// ============================================================
const APPLICANTS_ITEMS = NAV.find((n) => n.route === '/applicants').children;

function ApplicantsPage({ route }) {
  const sectionItems = [{ label: 'Главная абитуриентам', route: '/applicants' }, ...APPLICANTS_ITEMS];
  const current = sectionItems.find((s) => s.route === route) || sectionItems[0];
  return (
    <main id="main">
      <PageHead
        crumbs={[{ label: 'Главная', route: '/' }, { label: 'Абитуриентам' }]}
        eyebrow="Приёмная кампания 2026/27"
        title="Поступай в Еврейский университет"
        lead="Пять направлений бакалавриата, магистратура, целевое обучение и программы ДПО. Дни открытых дверей в обоих кампусах."
      >
        <div style={{ display: 'flex', gap: 14, marginTop: 32, flexWrap: 'wrap' }}>
          <Link to="/applicants/admission" className="btn btn-primary btn-arrow">Документы для подачи</Link>
          <Link to="/applicants/open-doors" className="btn btn-outline btn-arrow">Записаться на день открытых дверей</Link>
        </div>
      </PageHead>
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="shell-wide" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 80, alignItems: 'flex-start' }}>
          <SectionNav items={sectionItems} current={current.route} />
          <div>
            {route === '/applicants' && <ApplicantsMain />}
            {route === '/applicants/areas' && <AreasContent />}
            {route === '/applicants/admission' && <AdmissionContent />}
            {route === '/applicants/open-doors' && <OpenDoorsContent />}
            {route === '/applicants/target' && <SimpleContent title="Целевое обучение" lead="Поступление и обучение по направлению от работодателя или образовательной организации." />}
            {route === '/applicants/docs' && <SimpleContent title="Документация" lead="Локальные нормативные акты приёмной комиссии и образцы документов." />}
            {route === '/applicants/enrollment' && <SimpleContent title="Зачисление" lead="Процедура и сроки зачисления абитуриентов в 2026/27 учебном году." />}
            {route === '/applicants/choice' && <SimpleContent title="Выбор направления подготовки" lead="Подробное описание каждого направления и помощь в выборе." />}
            {route === '/applicants/results' && <SimpleContent title="Результаты тестирования" lead="Результаты внутренних вступительных испытаний." />}
            {route === '/applicants/lists' && <SimpleContent title="Списки абитуриентов" lead="Актуальные списки подавших документы и рекомендованных к зачислению." />}
            {route === '/applicants/extra' && <SimpleContent title="Дополнительное образование" lead="Программы ДПО для школьников, студентов и взрослых." />}
          </div>
        </div>
      </section>
    </main>
  );
}

function ApplicantsMain() {
  const steps = [
    { num: '01', title: 'Подайте документы', text: 'Лично, по почте или через личный кабинет абитуриента.' },
    { num: '02', title: 'Пройдите испытания', text: 'Вступительные испытания университета или результаты ЕГЭ.' },
    { num: '03', title: 'Получите рекомендацию', text: 'Списки рекомендованных публикуются в установленные сроки.' },
    { num: '04', title: 'Подпишите согласие', text: 'Подача согласия на зачисление в установленный срок.' },
    { num: '05', title: 'Учитесь', text: 'Зачисление приказом ректора и начало обучения 1 сентября.' },
  ];
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Пять шагов к зачислению</h2>
      <p className="body-lg" style={{ marginBottom: 48 }}>
        Современное высшее учебное заведение, осуществляющее подготовку по пяти направлениям. Занятия проводятся
        в двух современных кампусах. Государственная аккредитация.
      </p>
      <div style={{ borderTop: '1px solid var(--c-line)' }}>
        {steps.map((s, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 2fr', gap: 32, padding: '28px 0', borderBottom: '1px solid var(--c-line)', alignItems: 'baseline' }}>
            <div className="eyebrow gold">{s.num}</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, margin: 0, fontWeight: 500 }}>{s.title}</h3>
            <div className="body">{s.text}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 56, padding: 36, background: 'var(--c-bg-deep)', color: '#fff', borderRadius: 'var(--r-card)' }}>
        <div className="eyebrow" style={{ color: 'var(--brand-gold)' }}>Приёмная комиссия</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 16 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: '#fff', fontWeight: 500 }}>+7 (495) 660-07-70</div>
            <div className="body-sm" style={{ color: 'rgba(255,255,255,.6)', marginTop: 6 }}>Пн–Пт, 10:00 — 18:00</div>
          </div>
          <div>
            <div className="body-sm" style={{ color: 'rgba(255,255,255,.85)' }}>Москва, ул. Олений вал, д. 3 стр. 1</div>
            <div className="body-sm" style={{ color: 'rgba(255,255,255,.6)', marginTop: 6 }}>Кампус «Отрадное»</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AreasContent() {
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Направления подготовки</h2>
      <p className="body-lg" style={{ marginBottom: 48 }}>Пять направлений бакалавриата с государственной аккредитацией.</p>
      <div className="grid grid-2" style={{ gap: 16 }}>
        {AREAS.map((a, i) => (
          <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="eyebrow gold">{a.code}</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 26, margin: 0, fontWeight: 500, letterSpacing: '-0.01em' }}>{a.title}</h3>
            <p className="body-sm">{a.desc}</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 'auto', flexWrap: 'wrap' }}>
              <span className="chip">Бакалавриат</span>
              <span className="chip">Очно</span>
              <span className="chip">4 года</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdmissionContent() {
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Приёмная кампания 2026/27</h2>
      <p className="body-lg" style={{ marginBottom: 32 }}>
        Подача документов открыта. Ниже — ключевые даты и контакты приёмной комиссии.
      </p>
      <div className="grid grid-2" style={{ gap: 16, marginBottom: 32 }}>
        {[
          { date: '20 июня', label: 'Начало приёма документов' },
          { date: '25 июля', label: 'Завершение вступительных испытаний' },
          { date: '03 августа', label: 'Списки рекомендованных к зачислению' },
          { date: '09 августа', label: 'Подача согласия на зачисление' },
        ].map((d, i) => (
          <div key={i} style={{ padding: 24, border: '1px solid var(--c-line)', borderRadius: 'var(--r-card)' }}>
            <div className="eyebrow gold">{d.date}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginTop: 8, fontWeight: 500 }}>{d.label}</div>
          </div>
        ))}
      </div>
      <Link to="/applicants/docs" className="btn btn-primary btn-arrow">Документы для подачи</Link>
    </div>
  );
}

function OpenDoorsContent() {
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Семинар открытых дверей</h2>
      <p className="body-lg" style={{ marginBottom: 32 }}>
        Приглашаем будущих студентов и родителей познакомиться с университетом, факультетами и преподавателями.
      </p>
      <div className="grid grid-2" style={{ gap: 24, marginBottom: 32 }}>
        <div className="card">
          <div className="eyebrow gold">Кампус Отрадное</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, margin: '12px 0 8px', fontWeight: 500 }}>День открытых дверей</h3>
          <div className="body-sm">Экскурсия по корпусам, встреча с приёмной комиссией, ответы на вопросы.</div>
          <button className="btn btn-outline btn-arrow" style={{ marginTop: 20 }}>Записаться</button>
        </div>
        <div className="card">
          <div className="eyebrow gold">Кампус Махон ХаМеШ</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, margin: '12px 0 8px', fontWeight: 500 }}>Семинар открытых дверей</h3>
          <div className="body-sm">Программа с углублённым изучением иудаики, встречи с преподавателями.</div>
          <button className="btn btn-outline btn-arrow" style={{ marginTop: 20 }}>Записаться</button>
        </div>
      </div>
      <form style={{ marginTop: 40, padding: 36, background: 'var(--c-bg-elev)', borderRadius: 'var(--r-card)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} onSubmit={(e) => e.preventDefault()}>
        <h3 style={{ gridColumn: '1 / -1', fontFamily: 'var(--font-display)', fontSize: 24, margin: 0, fontWeight: 500 }}>Регистрация</h3>
        <input className="form-input" placeholder="Фамилия Имя" />
        <input className="form-input" placeholder="Телефон" />
        <input className="form-input" placeholder="Email" style={{ gridColumn: '1 / -1' }} />
        <select className="form-input" style={{ gridColumn: '1 / -1' }}>
          <option>Выберите кампус</option>
          <option>Отрадное</option>
          <option>Махон ХаМеШ</option>
        </select>
        <button className="btn btn-primary btn-arrow" style={{ gridColumn: '1 / -1', justifyContent: 'center' }}>Отправить заявку</button>
      </form>
    </div>
  );
}

// ============================================================
// STUDENTS PAGE
// ============================================================
const STUDENTS_ITEMS = NAV.find((n) => n.route === '/students').children;

function StudentsPage({ route }) {
  const sectionItems = [{ label: 'Студентам — главная', route: '/students' }, ...STUDENTS_ITEMS];
  const current = sectionItems.find((s) => s.route === route) || sectionItems[0];
  return (
    <main id="main">
      <PageHead
        crumbs={[{ label: 'Главная', route: '/' }, { label: 'Студентам' }]}
        eyebrow="Жизнь студента"
        title="Всё, что нужно действующему студенту"
        lead="Расписание, ресурсы, библиотека, карьерный центр, личный кабинет — единая точка входа."
      />
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="shell-wide" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 80, alignItems: 'flex-start' }}>
          <SectionNav items={sectionItems} current={current.route} />
          <div>
            {route === '/students' && <StudentsMain />}
            {route === '/students/library' && <SimpleContent title="Библиотека" lead="Электронные и печатные ресурсы, доступ к научным базам." />}
            {route === '/students/resources' && <SimpleContent title="Ресурсы" lead="Платформы дистанционного обучения, учебные материалы, методические пособия." />}
            {route === '/students/schedule' && <ScheduleContent />}
            {route === '/students/council' && <SimpleContent title="Студенческий совет" lead="Орган студенческого самоуправления." />}
            {route === '/students/career' && <SimpleContent title="Карьера" lead="Карьерный центр, стажировки, мастер-классы, выпускники в Яндексе и ВТБ." />}
            {route === '/students/catalog' && <SimpleContent title="Каталог ВКР" lead="База выпускных квалификационных работ университета." />}
            {route === '/students/vospitanie' && <SimpleContent title="Воспитательная работа" lead="Программа воспитательной работы и культурные мероприятия." />}
            {route === '/students/login-student' && <LoginContent role="студента" />}
            {route === '/students/login-teacher' && <LoginContent role="преподавателя" />}
          </div>
        </div>
      </section>
    </main>
  );
}

function StudentsMain() {
  const tiles = [
    { title: 'Расписание', route: '/students/schedule', icon: '◷' },
    { title: 'Личный кабинет', route: '/students/login-student', icon: '◐' },
    { title: 'Библиотека', route: '/students/library', icon: '⌘' },
    { title: 'Ресурсы', route: '/students/resources', icon: '◇' },
    { title: 'Карьера', route: '/students/career', icon: '↗' },
    { title: 'Каталог ВКР', route: '/students/catalog', icon: '☰' },
  ];
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 32 }}>Сервисы для студентов</h2>
      <div className="grid grid-3" style={{ gap: 16 }}>
        {tiles.map((t, i) => (
          <Link to={t.route} key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16, minHeight: 160 }}>
            <div style={{ fontSize: 32, color: 'var(--c-gold)' }}>{t.icon}</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, margin: 0, fontWeight: 500 }}>{t.title}</h3>
            <span className="btn-ghost" style={{ alignSelf: 'flex-start', padding: '4px 0', fontSize: 13, marginTop: 'auto' }}>Открыть →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ScheduleContent() {
  const week = [
    { day: 'Понедельник', items: [{ t: '09:00 – 10:30', n: 'Теория вероятностей', r: '301' }, { t: '10:45 – 12:15', n: 'Иврит — продвинутый', r: '218' }] },
    { day: 'Вторник', items: [{ t: '09:00 – 10:30', n: 'Программирование на Python', r: 'Лаб. 4' }, { t: '12:30 – 14:00', n: 'История философии', r: '305' }] },
    { day: 'Среда', items: [{ t: '10:45 – 12:15', n: 'Микроэкономика', r: '402' }, { t: '14:15 – 15:45', n: 'Иудаика — основной курс', r: '210' }] },
  ];
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Расписание занятий</h2>
      <p className="body-lg" style={{ marginBottom: 40 }}>Текущая учебная неделя. Полное расписание доступно в личном кабинете студента.</p>
      <div style={{ borderTop: '1px solid var(--c-line)' }}>
        {week.map((w, i) => (
          <div key={i} style={{ padding: '24px 0', borderBottom: '1px solid var(--c-line)', display: 'grid', gridTemplateColumns: '180px 1fr', gap: 32 }}>
            <div className="eyebrow gold" style={{ paddingTop: 4 }}>{w.day}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {w.items.map((it, j) => (
                <div key={j} style={{ display: 'grid', gridTemplateColumns: '160px 1fr 100px', gap: 16, padding: '12px 0', borderBottom: j < w.items.length - 1 ? '1px dashed var(--c-line)' : 'none' }}>
                  <span className="body-sm" style={{ fontFamily: 'var(--font-mono)' }}>{it.t}</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 500 }}>{it.n}</span>
                  <span className="body-sm" style={{ textAlign: 'right' }}>{it.r}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LoginContent({ role }) {
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Личный кабинет {role}</h2>
      <p className="body-lg" style={{ marginBottom: 32 }}>Вход в систему университета — оценки, материалы, домашние задания.</p>
      <form style={{ maxWidth: 420, padding: 36, background: 'var(--c-bg-elev)', borderRadius: 'var(--r-card)', display: 'flex', flexDirection: 'column', gap: 14 }} onSubmit={(e) => e.preventDefault()}>
        <input className="form-input" placeholder="Логин" />
        <input className="form-input" type="password" placeholder="Пароль" />
        <button className="btn btn-primary" style={{ justifyContent: 'center' }}>Войти</button>
        <a href="#" onClick={(e) => e.preventDefault()} className="body-sm" style={{ textAlign: 'center', color: 'var(--c-ink-2)' }}>Забыли пароль?</a>
      </form>
    </div>
  );
}

// ============================================================
// SCIENCE PAGE
// ============================================================
const SCIENCE_ITEMS = NAV.find((n) => n.route === '/science').children;

function SciencePage({ route }) {
  const sectionItems = [{ label: 'Наука — главная', route: '/science' }, ...SCIENCE_ITEMS];
  const current = sectionItems.find((s) => s.route === route) || sectionItems[0];
  return (
    <main id="main">
      <PageHead
        crumbs={[{ label: 'Главная', route: '/' }, { label: 'Наука' }]}
        eyebrow="Научная жизнь"
        title="Конференции, публикации, ученый совет"
        lead="Преподавательский состав и студенты активно включены в научно-исследовательскую работу. Ежегодные конференции и научные публикации."
      />
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="shell-wide" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 80, alignItems: 'flex-start' }}>
          <SectionNav items={sectionItems} current={current.route} />
          <div>
            {route === '/science' && <ScienceMain />}
            {route === '/science/activity' && <SimpleContent title="Научная деятельность" lead="Ключевые направления исследований и научные школы университета." />}
            {route === '/science/public' && <SimpleContent title="Требования к публикациям" lead="Стандарты оформления и подачи научных публикаций." />}
            {route === '/science/council' && <SimpleContent title="Ученый совет" lead="Высший научный коллегиальный орган университета." />}
            {route === '/science/contest' && <SimpleContent title="Конкурс научно-педагогических работников" lead="Открытые вакансии и порядок конкурсного отбора." />}
          </div>
        </div>
      </section>
    </main>
  );
}

function ScienceMain() {
  const guests = ['Н.И. Берзон', 'Е.Я. Сатановский', 'А.Б. Ковельман', 'П. Авен', 'Ф.Т. Алескеров'];
  return (
    <div>
      <h2 className="display-3" style={{ marginBottom: 16 }}>Учёные, с которыми работаем</h2>
      <p className="body-lg" style={{ marginBottom: 40 }}>
        В мероприятиях Еврейского университета принимают участие известные учёные, такие как:
      </p>
      <div className="grid grid-3" style={{ gap: 16, marginBottom: 56 }}>
        {guests.map((g, i) => (
          <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--c-bg)', border: '1px solid var(--c-line)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--c-ink-2)' }}>
              {g.split(' ').slice(-1)[0][0]}
            </div>
            <div>
              <div style={{ fontWeight: 500, fontFamily: 'var(--font-display)', fontSize: 20 }}>{g}</div>
              <div className="body-sm">Приглашённый учёный</div>
            </div>
          </div>
        ))}
      </div>
      <h3 className="display-3" style={{ fontSize: 28, marginBottom: 24 }}>Ближайшие конференции</h3>
      <div style={{ borderTop: '1px solid var(--c-line)' }}>
        {[
          { date: '17 марта 2026', t: 'Межвузовская студенческая научная конференция' },
          { date: '26 марта 2026', t: 'Международная научно-практическая конференция «Новое в науке и образовании»' },
        ].map((c, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '180px 1fr 60px', gap: 24, padding: '24px 0', borderBottom: '1px solid var(--c-line)', alignItems: 'center' }}>
            <div className="eyebrow gold">{c.date}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500 }}>{c.t}</div>
            <ArrowUpRight size={18} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// BLOG PAGE
// ============================================================
function BlogPage() {
  return (
    <main id="main">
      <PageHead
        crumbs={[{ label: 'Главная', route: '/' }, { label: 'Блог' }]}
        eyebrow="Блог"
        title="Размышления и материалы преподавателей"
        lead="Лекции, заметки, обзоры, образовательные материалы от преподавательского состава и приглашённых экспертов."
      />
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="shell-wide">
          <div className="grid grid-3" style={{ gap: 36 }}>
            {NEWS.map((n, i) => (
              <Link to="/blog" key={i} className="news-item">
                <div className="imgph"><span className="ph-label">{n.cat}</span></div>
                <div className="news-meta"><span>{n.date}</span><span>·</span><span style={{ color: 'var(--c-gold)' }}>{n.cat}</span></div>
                <h3 className="news-title">{n.title}</h3>
                <p className="news-excerpt">{n.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// NEWS PAGE
// ============================================================
function NewsPage({ route }) {
  const isNewspaper = route === '/news/newspaper';
  return (
    <main id="main">
      <PageHead
        crumbs={[{ label: 'Главная', route: '/' }, isNewspaper ? { label: 'Новости', route: '/news' } : { label: 'Новости' }, isNewspaper && { label: 'Газета' }].filter(Boolean)}
        eyebrow={isNewspaper ? 'Еженедельная газета' : 'Новости'}
        title={isNewspaper ? 'Газета Еврейского университета' : 'Что происходит у нас'}
        lead={isNewspaper
          ? 'Еженедельная газета ОЧУ ВО «Еврейский университет» — главные события недели, объявления, лица.'
          : 'Свежие новости университета — конференции, лекции, открытые двери и студенческая жизнь.'}
      />
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="shell-wide">
          {isNewspaper ? (
            <div className="grid grid-3" style={{ gap: 24 }}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="card">
                  <div className="imgph" style={{ aspectRatio: '3/4', marginBottom: 16 }}>
                    <span className="ph-label">Выпуск № {i}</span>
                  </div>
                  <div className="eyebrow gold">Выпуск № {String(i).padStart(2, '0')}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '8px 0', fontWeight: 500 }}>Газета — март 2026</h3>
                  <div className="body-sm">PDF · 12 стр.</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              {NEWS.concat(NEWS).map((n, i) => (
                <Link to="/news" key={i} style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 32, textDecoration: 'none', color: 'inherit', padding: '24px 0', borderBottom: '1px solid var(--c-line)' }}>
                  <div className="imgph" style={{ aspectRatio: '16/10' }}><span className="ph-label">{n.cat}</span></div>
                  <div>
                    <div className="news-meta" style={{ marginBottom: 12 }}>
                      <span>{n.date}</span><span>·</span><span style={{ color: 'var(--c-gold)' }}>{n.cat}</span>
                    </div>
                    <h3 className="news-title">{n.title}</h3>
                    <p className="news-excerpt" style={{ marginTop: 12 }}>{n.excerpt}</p>
                    <span className="btn-ghost" style={{ marginTop: 16, display: 'inline-block', padding: '6px 0', fontSize: 13.5 }}>Читать →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

// ============================================================
// SVEDEN PAGE
// ============================================================
function SvedenPage() {
  const items = [
    'Основные сведения', 'Структура и органы управления', 'Документы', 'Образование',
    'Образовательные стандарты', 'Руководство. Педагогический состав', 'Материально-техническое обеспечение',
    'Стипендии и иные виды материальной поддержки', 'Платные образовательные услуги',
    'Финансово-хозяйственная деятельность', 'Вакантные места для приёма (перевода)',
    'Доступная среда', 'Международное сотрудничество', 'Организация питания',
  ];
  return (
    <main id="main">
      <PageHead
        crumbs={[{ label: 'Главная', route: '/' }, { label: 'Сведения' }]}
        eyebrow="В соответствии с приказом Рособрнадзора"
        title="Сведения об образовательной организации"
        lead="Раскрытие информации в установленных законом разделах."
      />
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="shell-wide">
          <div className="grid grid-3" style={{ gap: 12 }}>
            {items.map((it, i) => (
              <Link key={i} to="/sveden" className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px' }}>
                <span className="body" style={{ color: 'var(--c-ink)' }}>{it}</span>
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// CONTACT PAGE
// ============================================================
function ContactPage() {
  return (
    <main id="main">
      <PageHead
        crumbs={[{ label: 'Главная', route: '/' }, { label: 'Контакты' }]}
        eyebrow="Контакты"
        title="Свяжитесь с нами"
        lead="Приёмная комиссия, ректорат, кампусы — все способы добраться до Университета."
      />
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="shell-wide" style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 64 }}>
          <div>
            <h2 className="display-3" style={{ marginBottom: 32 }}>Главный кампус — «Отрадное»</h2>
            <div style={{ display: 'grid', gap: 24 }}>
              <div>
                <div className="eyebrow gold">Адрес</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginTop: 6, fontWeight: 500 }}>Москва, ул. Олений вал, д. 3 стр. 1</div>
              </div>
              <div>
                <div className="eyebrow gold">Телефон приёмной</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginTop: 6, fontWeight: 500 }}>+7 (495) 660-07-70</div>
              </div>
              <div>
                <div className="eyebrow gold">Email</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginTop: 6, fontWeight: 500 }}>info@j-univer.ru</div>
              </div>
              <div>
                <div className="eyebrow gold">Часы работы</div>
                <div className="body-lg" style={{ marginTop: 6 }}>Пн–Чт 10:00 — 18:00<br />Пт 10:00 — 15:00<br />Сб — Шаббат, Вс — выходной</div>
              </div>
            </div>
            <div style={{ marginTop: 56, padding: 32, background: 'var(--c-bg-deep)', color: '#fff', borderRadius: 'var(--r-card)' }}>
              <div className="eyebrow" style={{ color: 'var(--brand-gold)' }}>Социальные сети</div>
              <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                <a href="#" onClick={(e) => e.preventDefault()} className="btn btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.25)' }}>VK</a>
                <a href="#" onClick={(e) => e.preventDefault()} className="btn btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.25)' }}>Telegram</a>
                <a href="#" onClick={(e) => e.preventDefault()} className="btn btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.25)' }}>YouTube</a>
              </div>
            </div>
          </div>
          <div>
            <div className="imgph" style={{ aspectRatio: '4/5' }}>
              <span className="ph-label">карта · кампусы</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// PROGRAM PAGES (AI, business, master, mahon, otradnoe)
// ============================================================
const PROG_INFO = {
  '/prog/ai': { title: 'Искусственный интеллект и анализ данных', desc: 'Набор 2025/2026. Прикладной курс по машинному обучению, нейросетям и обработке данных в практической деятельности.', meta: ['ДПО', 'Очно', 'Кампус Отрадное'] },
  '/prog/business': { title: 'Бизнес-школа', desc: 'Программы для руководителей и предпринимателей. Современный менеджмент, финансы, лидерство.', meta: ['ДПО', 'Очно / Онлайн'] },
  '/prog/master': { title: 'Магистратура', desc: 'Углубленная подготовка по основным направлениям университета. Два года обучения.', meta: ['Магистратура', '2 года', 'Очно'] },
  '/prog/mahon': { title: 'Кампус «Махон ХаМеШ»', desc: 'Программа с углубленным изучением иудаики и иврита наряду с общеобразовательными предметами.', meta: ['Программа', 'Иудаика + светское'] },
  '/prog/otradnoe': { title: 'Кампус «Отрадное»', desc: 'Основной кампус Еврейского университета. Все направления бакалавриата.', meta: ['Кампус', 'Очно'] },
};

function ProgramPage({ route }) {
  const p = PROG_INFO[route] || { title: 'Программа', desc: 'Описание программы.', meta: [] };
  return (
    <main id="main">
      <PageHead
        crumbs={[{ label: 'Главная', route: '/' }, { label: 'Программы' }]}
        eyebrow="Образовательная программа"
        title={p.title}
        lead={p.desc}
      >
        <div style={{ display: 'flex', gap: 8, marginTop: 24, flexWrap: 'wrap' }}>
          {p.meta.map((m, i) => <span key={i} className="chip">{m}</span>)}
        </div>
      </PageHead>
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="shell-wide" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64 }}>
          <div>
            <h2 className="display-3" style={{ marginBottom: 16 }}>Что вы изучите</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 14 }}>
              {['Фундаментальные основы дисциплины', 'Современные практические инструменты', 'Кейсы из реальной практики', 'Подготовку выпускной работы', 'Soft skills и презентация результатов'].map((it, i) => (
                <li key={i} style={{ display: 'flex', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--c-line)' }}>
                  <span className="eyebrow gold" style={{ minWidth: 40 }}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="body">{it}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, margin: 0, fontWeight: 500 }}>Записаться на программу</h3>
            <p className="body-sm" style={{ marginTop: 12 }}>Оставьте заявку — мы свяжемся с вами в течение 1 рабочего дня.</p>
            <form style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }} onSubmit={(e) => e.preventDefault()}>
              <input className="form-input" placeholder="Ваше имя" />
              <input className="form-input" placeholder="Телефон" />
              <input className="form-input" placeholder="Email" />
              <button className="btn btn-primary" style={{ justifyContent: 'center' }}>Записаться</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// 404
// ============================================================
function NotFoundPage() {
  return (
    <main id="main">
      <section className="section" style={{ padding: '160px 0', textAlign: 'center' }}>
        <div className="shell">
          <div className="eyebrow gold">404</div>
          <h1 className="display-1" style={{ marginTop: 16 }}>Страница не найдена</h1>
          <p className="lead" style={{ margin: '24px auto 0' }}>Возможно, она была перенесена или удалена. Вернитесь на главную и выберите нужный раздел.</p>
          <Link to="/" className="btn btn-primary btn-arrow" style={{ marginTop: 32 }}>На главную</Link>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, {
  AboutPage, ApplicantsPage, StudentsPage, SciencePage,
  BlogPage, NewsPage, SvedenPage, ContactPage, ProgramPage, NotFoundPage,
});
