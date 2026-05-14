// home.jsx — Home page composed for all 3 directions

const { useState: useStateH } = React;

// ===================== HERO VARIANTS =====================

function HeroClassic() {
  return (
    <section className="section" style={{ paddingTop: 80, paddingBottom: 100, position: 'relative', overflow: 'hidden' }}>
      <div className="shell-wide">
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 80, alignItems: 'center' }}>
          <div>
            <div className="eyebrow gold" style={{ marginBottom: 28 }}>
              Est. <span style={{ fontVariantNumeric: 'tabular-nums' }}>2003</span> — Москва
            </div>
            <h1 className="display-1" style={{ fontStyle: 'normal' }}>
              Классическое образование,<br />
              <em style={{ color: 'var(--c-gold)', fontWeight: 400 }}>еврейская традиция,</em><br />
              современная наука.
            </h1>
            <p className="lead" style={{ marginTop: 32, maxWidth: '52ch' }}>
              Единственный в России и странах СНГ вуз с еврейским этнокультурным компонентом.
              Государственная аккредитация, диплом государственного образца.
            </p>
            <div style={{ display: 'flex', gap: 16, marginTop: 44, flexWrap: 'wrap' }}>
              <Link to="/applicants/admission" className="btn btn-primary btn-arrow">Приёмная кампания 2026/27</Link>
              <Link to="/applicants/open-doors" className="btn btn-outline btn-arrow">Семинар открытых дверей</Link>
            </div>
            <div style={{ display: 'flex', gap: 32, marginTop: 56, paddingTop: 32, borderTop: '1px solid var(--c-line)' }}>
              <div>
                <div className="display-3" style={{ fontSize: 40 }}>23</div>
                <div className="body-sm">года подготовки специалистов</div>
              </div>
              <div>
                <div className="display-3" style={{ fontSize: 40 }}>5</div>
                <div className="body-sm">направлений бакалавриата</div>
              </div>
              <div>
                <div className="display-3" style={{ fontSize: 40 }}>100<span style={{ fontSize: 24 }}>%</span></div>
                <div className="body-sm">выпускников трудоустроены</div>
              </div>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="imgph" style={{ aspectRatio: '4/5', borderRadius: 4, boxShadow: '0 24px 60px -20px rgba(20, 26, 74, .25)' }}>
              <span className="ph-label">фото кампуса</span>
            </div>
            {/* Decorative frame ornament */}
            <div aria-hidden="true" style={{
              position: 'absolute', inset: -16,
              border: '1px solid var(--c-line-2)',
              pointerEvents: 'none',
              zIndex: -1,
            }}></div>
            <div aria-hidden="true" style={{
              position: 'absolute', top: -16, left: -16, width: 32, height: 32,
              borderTop: '2px solid var(--c-gold)', borderLeft: '2px solid var(--c-gold)',
            }}></div>
            <div aria-hidden="true" style={{
              position: 'absolute', bottom: -16, right: -16, width: 32, height: 32,
              borderBottom: '2px solid var(--c-gold)', borderRight: '2px solid var(--c-gold)',
            }}></div>
            <div style={{ position: 'absolute', bottom: -36, left: -36, width: 220, padding: 24, background: 'var(--c-bg-deep)', color: '#fff', borderRadius: 4 }}>
              <div className="eyebrow" style={{ color: 'var(--brand-gold)', marginBottom: 10 }}>Аккредитация</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.15, fontWeight: 500 }}>
                Диплом государственного образца
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroModern() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--c-bg-elev)', padding: '60px 0 0' }}>
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage:
          'radial-gradient(800px 400px at 85% 10%, rgba(95, 180, 220, .22), transparent 60%),' +
          'radial-gradient(600px 500px at 10% 90%, rgba(29, 38, 100, .12), transparent 65%),' +
          'radial-gradient(500px 300px at 50% 50%, rgba(201, 169, 97, .08), transparent 70%)',
      }}></div>
      <div className="shell-wide" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
          <span className="chip accent">
            <span style={{ width: 6, height: 6, background: 'var(--brand-cyan)', borderRadius: '50%', display: 'inline-block', animation: 'pulse 2s ease infinite' }}></span>
            Приём 2026/27 открыт
          </span>
          <span className="chip outline">Бакалавриат · Магистратура · ДПО</span>
          <span className="chip outline">2 кампуса в Москве</span>
        </div>
        <h1 className="display-1" style={{ maxWidth: '18ch' }}>
          Учись там, где знание встречает{' '}
          <span style={{ background: 'linear-gradient(95deg, var(--brand-navy), var(--brand-cyan))', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' }}>традицию</span>.
        </h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, marginTop: 40, alignItems: 'flex-end' }}>
          <p className="lead" style={{ fontSize: 20 }}>
            Еврейский университет — единственный в России вуз с еврейским этнокультурным компонентом.
            Прикладная информатика, экономика, юриспруденция, реклама и теология — наряду с иудаикой и ивритом.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/applicants/admission" className="btn btn-primary btn-arrow">Подать документы</Link>
            <Link to="/applicants/open-doors" className="btn btn-outline btn-arrow">День открытых дверей</Link>
          </div>
        </div>
        <div style={{ marginTop: 64, padding: '32px 0', borderTop: '1px solid var(--c-line)', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
          {FIGURES.map((f, i) => (
            <div key={i} className="fig">
              <div className="fig-num">{f.num}</div>
              <div className="fig-label">{f.label}</div>
            </div>
          ))}
        </div>
        <div className="imgph" style={{ aspectRatio: '24/9', marginTop: 0, borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0 }}>
          <span className="ph-label">видео-обращение ректора + панорама кампусов</span>
        </div>
      </div>
    </section>
  );
}

function HeroEditorial() {
  return (
    <section style={{ background: 'var(--c-bg-elev)', borderBottom: '1px solid var(--c-line-2)' }}>
      <div className="shell-wide" style={{ padding: '60px 32px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid var(--c-line-2)', paddingBottom: 18, marginBottom: 56 }}>
          <div className="eyebrow">Том XXIII · Выпуск № 01 · 2026</div>
          <div className="eyebrow">5784 — 5786 / כ״ז סיון</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1fr', gap: 56, alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 96, lineHeight: .85, color: 'var(--c-gold)', fontWeight: 400 }}>
              23
            </div>
            <div className="body-sm" style={{ marginTop: 16, maxWidth: '22ch' }}>
              года готовим специалистов, чтящих науку и традицию. С 2003.
            </div>
            <div className="ornament" style={{ margin: '36px 0' }}></div>
            <div className="eyebrow" style={{ marginBottom: 10 }}>Аккредитация</div>
            <div className="body">Лицензия и государственная аккредитация. Диплом государственного образца.</div>
          </div>
          <div>
            <div className="eyebrow gold" style={{ marginBottom: 24 }}>От редакции — приёмная кампания</div>
            <h1 className="display-1" style={{ fontSize: 'clamp(56px, 7vw, 108px)' }}>
              Где Тора учится у науки,<br />
              а наука — <em style={{ fontStyle: 'italic', fontWeight: 400 }}>у Торы</em>.
            </h1>
            <p className="lead" style={{ marginTop: 28 }}>
              Единственный в России и странах СНГ вуз с еврейским этнокультурным компонентом.
              Наряду с общеобразовательными предметами — иудаика и иврит.
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 32, flexWrap: 'wrap' }}>
              <Link to="/applicants/admission" className="btn btn-primary btn-arrow">Приёмная кампания</Link>
              <Link to="/applicants/open-doors" className="btn btn-outline btn-arrow">Открытые двери</Link>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="imgph" style={{ aspectRatio: '3/4' }}>
              <span className="ph-label">портрет студента</span>
            </div>
            <div className="body-sm" style={{ marginTop: 14, fontStyle: 'italic' }}>
              «Суббота — всегда праздник. Шаббат шалом.» <br />— из устава университета
            </div>
          </div>
        </div>
        <div className="marquee" style={{ marginTop: 80, padding: '20px 0', borderTop: '1px solid var(--c-line-2)' }}>
          <div className="marquee-track">
            {['Прикладная информатика', 'Реклама и связи с общественностью', 'Теология', 'Экономика', 'Юриспруденция', 'Магистратура', 'Бизнес-школа', 'ИИ и анализ данных'].concat([
              'Прикладная информатика', 'Реклама и связи с общественностью', 'Теология', 'Экономика', 'Юриспруденция', 'Магистратура', 'Бизнес-школа', 'ИИ и анализ данных'
            ]).map((x, i) => (
              <span key={i} className="marquee-item">{x}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Hero({ direction }) {
  if (direction === 'modern') return <HeroModern />;
  if (direction === 'editorial') return <HeroEditorial />;
  return <HeroClassic />;
}

// ===================== PROGRAMS SECTION =====================

function ProgramsSection({ direction }) {
  return (
    <section className="section" style={{ paddingTop: 80, paddingBottom: 0 }}>
      <div className="shell-wide">
        <div className="section-head">
          <div>
            <div className="eyebrow gold">Образовательные программы</div>
            <h2 className="display-2" style={{ marginTop: 16 }}>
              {direction === 'editorial' ? 'Что предлагает Университет' : 'Программы и направления'}
            </h2>
          </div>
          <Link to="/applicants/areas" className="btn-ghost">Все направления →</Link>
        </div>
        <div className={direction === 'editorial' ? 'grid grid-3' : 'grid grid-3'} style={{ gap: direction === 'editorial' ? 0 : 24 }}>
          {PROGRAMS.map((p, i) => (
            <Link to={p.route} key={i} className="prog" style={direction === 'editorial' ? { borderRadius: 0, border: 'none', borderTop: '1px solid var(--c-line-2)', borderRight: (i + 1) % 3 !== 0 ? '1px solid var(--c-line-2)' : 'none', background: 'transparent', padding: '32px 28px' } : {}}>
              <div className="prog-num">{String(i + 1).padStart(2, '0')} / {String(PROGRAMS.length).padStart(2, '0')}</div>
              <h3 className="prog-title">{p.title}</h3>
              <div className="prog-meta">
                {p.meta.map((m, j) => (
                  <span key={j} className="chip">{m}</span>
                ))}
              </div>
              <span className="prog-arrow"><ArrowUpRight size={18} /></span>
            </Link>
          ))}
          {direction === 'editorial' && (
            <div className="prog" style={{ borderRadius: 0, border: 'none', borderTop: '1px solid var(--c-line-2)', background: 'transparent', padding: '32px 28px', justifyContent: 'space-between' }}>
              <div className="prog-num">06 / 06</div>
              <h3 className="prog-title" style={{ color: 'var(--c-gold)' }}>Целевое<br />обучение</h3>
              <div className="body-sm">Поступление по направлению от работодателя</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ===================== TABS SECTION =====================

const TAB_CONTENT = [
  {
    key: 'about', label: 'Об университете',
    title: 'Подготавливаем специалистов с 2003 года',
    text: 'Еврейский университет занимается подготовкой специалистов с 2003 года. За годы успешной деятельности университет подготовил большое количество специалистов в различных областях рекламы и связей с общественностью, теологии, экономики и юриспруденции. Кроме того, университет является единственным вузом в России и странах СНГ с еврейским этнокультурным компонентом: наряду с общеобразовательными и профильными предметами студенты также изучают иудаику и иврит.',
    cta: { to: '/about', label: 'Об университете' },
    bullets: ['Лицензия Минобрнауки', 'Государственная аккредитация', 'Диплом государственного образца'],
  },
  {
    key: 'applicants', label: 'Абитуриентам и родителям',
    title: 'Современное высшее заведение, 5 направлений',
    text: 'Еврейский университет представляет собой современное высшее учебное заведение, осуществляющее подготовку по следующим направлениям: Прикладная информатика, Реклама и связи с общественностью, Теология, Экономика, Юриспруденция. Занятия проводятся в двух современных кампусах. Университет имеет государственную аккредитацию.',
    cta: { to: '/applicants', label: 'Абитуриентам' },
    bullets: ['Занятия в группах 5–10 студентов', 'Новые здания, современное оборудование', 'Переход от теории к практике на одном занятии'],
  },
  {
    key: 'science', label: 'Научная жизнь',
    title: 'Конференции, публикации, ведущие учёные',
    text: 'Преподавательский состав и студенты активно включены в научно-исследовательскую работу. В университете ежегодно проходит ряд научных конференций с участием признанных специалистов в различных областях. В мероприятиях Еврейского университета принимают участие такие известные учёные, как Н.И. Берзон, Е.Я. Сатановский, А.Б. Ковельман и многие другие.',
    cta: { to: '/science', label: 'Наука' },
    bullets: ['Ежегодные международные конференции', 'Регулярные научные публикации', 'Ученый совет и НПР'],
  },
  {
    key: 'career', label: 'Карьера',
    title: 'Выпускники — в Яндексе, ВТБ и собственном бизнесе',
    text: 'Выпускники Еврейского университета работают в самых различных областях современного бизнеса. Часть выпускников выбирает работу в крупных российских организациях, таких как «Яндекс» и «ВТБ», но многие отдают предпочтение созданию собственного бизнеса. В университете регулярно проходят мастер-классы признанных специалистов (П. Авен, Ф.Т. Алескеров и др.).',
    cta: { to: '/students/career', label: 'Карьера' },
    bullets: ['Мастер-классы от лидеров отрасли', 'Сильное сообщество выпускников', 'Помощь со стажировками и трудоустройством'],
  },
];

function TabsSection() {
  const [active, setActive] = useStateH('about');
  const cur = TAB_CONTENT.find((t) => t.key === active);
  return (
    <section className="section elev">
      <div className="shell-wide">
        <div className="section-head" style={{ marginBottom: 36 }}>
          <div>
            <div className="eyebrow gold">Университет в четырёх главах</div>
            <h2 className="display-2" style={{ marginTop: 16 }}>Что важно знать о нас</h2>
          </div>
        </div>
        <div className="tabs">
          {TAB_CONTENT.map((t) => (
            <button key={t.key} className={`tab ${active === t.key ? 'active' : ''}`} onClick={() => setActive(t.key)}>
              {t.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 64, alignItems: 'center' }}>
          <div>
            <h3 className="display-3" style={{ maxWidth: '20ch' }}>{cur.title}</h3>
            <p className="body-lg" style={{ marginTop: 22, color: 'var(--c-ink-2)', maxWidth: '58ch' }}>{cur.text}</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '28px 0 32px', display: 'grid', gap: 12 }}>
              {cur.bullets.map((b, i) => (
                <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span style={{ display: 'inline-block', minWidth: 6, width: 6, height: 6, background: 'var(--c-gold)', borderRadius: '50%', marginTop: 8 }}></span>
                  <span className="body">{b}</span>
                </li>
              ))}
            </ul>
            <Link to={cur.cta.to} className="btn btn-outline btn-arrow">{cur.cta.label}</Link>
          </div>
          <div className="imgph" style={{ aspectRatio: '4/3' }}>
            <span className="ph-label">{cur.label}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== ADVANTAGES / FEATURE =====================

const ADVANTAGES = [
  { num: '01', title: 'Малые группы', text: 'Занятия в группах 5–10 студентов. Переход от теории к практике возможен в рамках одного занятия.' },
  { num: '02', title: 'Современные кампусы', text: 'Новые здания, современное оборудование, два кампуса в Москве: «Отрадное» и «Махон ХаМеШ».' },
  { num: '03', title: 'Диплом гособразца', text: 'Лицензия Минобрнауки и государственная аккредитация. Диплом государственного образца.' },
  { num: '04', title: 'Шаббат шалом', text: 'Суббота — всегда праздник. Уважение к традиции встроено в учебный процесс.' },
];

function Advantages({ direction }) {
  return (
    <section className="section dark">
      <div className="shell-wide">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64, alignItems: 'flex-start' }}>
          <div>
            <div className="eyebrow">Почему мы</div>
            <h2 className="display-2" style={{ marginTop: 16, color: '#fff' }}>
              Качество, которое начинается с уважения
            </h2>
            <p className="lead" style={{ marginTop: 22, color: 'rgba(255,255,255,.7)' }}>
              Наш университет имеет лицензию на право ведения образовательной деятельности и свидетельство о государственной аккредитации, позволяющее выдавать дипломы государственного образца.
            </p>
          </div>
          <div className="grid grid-2" style={{ gap: 0 }}>
            {ADVANTAGES.map((a, i) => (
              <div key={i} style={{
                padding: 28,
                borderTop: '1px solid rgba(255,255,255,.12)',
                borderLeft: i % 2 === 1 ? '1px solid rgba(255,255,255,.12)' : 'none',
              }}>
                <div className="eyebrow" style={{ color: 'var(--brand-gold)', fontSize: 11 }}>{a.num}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1.15, color: '#fff', margin: '14px 0 12px', fontWeight: 500 }}>{a.title}</h3>
                <div className="body-sm" style={{ color: 'rgba(255,255,255,.65)' }}>{a.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== NEWS =====================

function NewsSection({ direction }) {
  return (
    <section className="section">
      <div className="shell-wide">
        <div className="section-head">
          <div>
            <div className="eyebrow gold">Новости и блог</div>
            <h2 className="display-2" style={{ marginTop: 16 }}>Что происходит в Университете</h2>
          </div>
          <Link to="/news" className="btn-ghost">Все записи →</Link>
        </div>
        <div className="grid grid-3" style={{ gap: 36 }}>
          {NEWS.slice(0, 3).map((n, i) => (
            <Link to="/news" key={i} className="news-item">
              <div className="imgph">
                <span className="ph-label">{n.cat}</span>
              </div>
              <div className="news-meta">
                <span>{n.date}</span>
                <span>·</span>
                <span style={{ color: 'var(--c-gold)' }}>{n.cat}</span>
              </div>
              <h3 className="news-title">{n.title}</h3>
              <p className="news-excerpt">{n.excerpt}</p>
              <span className="btn-ghost" style={{ alignSelf: 'flex-start', padding: '8px 0', fontSize: 13.5 }}>Подробнее →</span>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--c-line)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          {NEWS.slice(3, 5).map((n, i) => (
            <Link to="/news" key={i} style={{ display: 'flex', gap: 20, textDecoration: 'none', color: 'inherit' }}>
              <div className="imgph" style={{ width: 140, minWidth: 140, height: 100 }}>
                <span style={{ fontSize: 9, color: 'var(--c-ink-3)' }}>{n.cat}</span>
              </div>
              <div>
                <div className="news-meta" style={{ marginBottom: 8 }}>{n.date}</div>
                <h4 className="news-title" style={{ fontSize: 17 }}>{n.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== DIRECTIONS LIST =====================

function DirectionsList({ direction }) {
  return (
    <section className="section elev">
      <div className="shell-wide">
        <div className="section-head">
          <div>
            <div className="eyebrow gold">Направления подготовки</div>
            <h2 className="display-2" style={{ marginTop: 16 }}>Бакалавриат — 5 направлений</h2>
          </div>
          <Link to="/applicants/areas" className="btn-ghost">Все направления →</Link>
        </div>
        <div style={{ borderTop: '1px solid var(--c-line-2)' }}>
          {AREAS.map((a, i) => (
            <Link to="/applicants/areas" key={i} style={{
              display: 'grid',
              gridTemplateColumns: '120px 1.4fr 2fr 60px',
              gap: 32,
              alignItems: 'center',
              padding: '32px 0',
              borderBottom: '1px solid var(--c-line-2)',
              textDecoration: 'none',
              color: 'inherit',
              transition: 'all .2s ease',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(29,38,100,.03)'; e.currentTarget.style.paddingLeft = '24px'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.paddingLeft = '0'; }}
            >
              <div className="eyebrow" style={{ color: 'var(--c-gold)' }}>{a.code}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1.1, margin: 0, fontWeight: 500, letterSpacing: '-0.01em', color: 'var(--c-ink)' }}>
                {a.title}
              </h3>
              <div className="body" style={{ color: 'var(--c-ink-2)' }}>{a.desc}</div>
              <div style={{ textAlign: 'right', color: 'var(--c-ink-3)' }}><ArrowUpRight size={20} /></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== ABOUT BLURB =====================

function AboutBlurb({ direction }) {
  return (
    <section className="section">
      <div className="shell-wide">
        <div style={{ display: 'grid', gridTemplateColumns: '.4fr 1fr', gap: 80 }}>
          <div>
            <div className="eyebrow gold">Кто мы</div>
          </div>
          <div>
            <p className={direction === 'classic' ? 'dropcap' : ''} style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 2.6vw, 38px)',
              lineHeight: 1.3,
              letterSpacing: '-0.005em',
              color: 'var(--c-ink)',
              fontWeight: 400,
              margin: 0,
              maxWidth: '36ch',
            }}>
              Еврейский университет — единственное высшее учебное заведение России, дающее возможность получить качественное образование в наиболее востребованных областях — экономика, прикладная информатика, юриспруденция, реклама и связи с общественностью, теология — <em style={{ color: 'var(--c-gold)' }}>соблюдая еврейскую традицию</em>.
            </p>
            <p className="body-lg" style={{ marginTop: 32, maxWidth: '60ch' }}>
              Университет ставит своей целью не только дать студентам высокий уровень образования,
              но и способствовать воспитанию молодого поколения евреев, которые гордятся своей причастностью
              к великому народу и чтят традиции своих предков.
            </p>
            <div style={{ marginTop: 36, padding: 28, background: 'var(--c-bg-elev)', borderLeft: '3px solid var(--c-gold)', borderRadius: direction === 'editorial' ? 0 : 'var(--r-card)' }}>
              <div className="body" style={{ fontStyle: 'italic', color: 'var(--c-ink-2)' }}>
                Мониторинг 2015 года показал, что 100% выпускников устроены на работу только у 9 вузов России —
                и среди этих вузов наш. Министерство образования и науки РФ определило это на основании
                собственного обращения в государственные органы.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== TESTIMONIALS =====================

function Testimonials({ direction }) {
  return (
    <section className="section">
      <div className="shell-wide">
        <div className="section-head">
          <div>
            <div className="eyebrow gold">Отзывы абитуриентов</div>
            <h2 className="display-2" style={{ marginTop: 16 }}>Что говорят те, кто уже приходил</h2>
          </div>
        </div>
        <div className="grid grid-2" style={{ gap: 32 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="quote">
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 64, lineHeight: 1, color: 'var(--c-gold)', height: 36 }}>“</div>
              <p className="quote-text">{t.text}</p>
              <div className="quote-author">
                <div className="av">{t.name.split(' ').map((s) => s[0]).join('')}</div>
                <div>
                  <div style={{ fontWeight: 500, color: 'var(--c-ink)' }}>{t.name}</div>
                  <div className="body-sm">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== CTA =====================

function CTABand({ direction }) {
  return (
    <section style={{ background: 'var(--c-bg-deep)', color: '#fff', padding: '96px 0' }}>
      <div className="shell-wide">
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--brand-gold)' }}>Приёмная кампания · 2026/27</div>
            <h2 className="display-2" style={{ marginTop: 20, color: '#fff' }}>
              Подайте документы — мы вернёмся к вам в течение&nbsp;1 рабочего дня
            </h2>
            <p className="lead" style={{ marginTop: 22, color: 'rgba(255,255,255,.75)' }}>
              Бакалавриат, магистратура, целевое обучение и программы ДПО.
              Бесплатные консультации приёмной комиссии.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Link to="/applicants/admission" className="btn btn-gold btn-arrow" style={{ justifyContent: 'space-between' }}>
              Подать документы
            </Link>
            <Link to="/applicants/open-doors" className="btn btn-outline btn-arrow" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.25)', justifyContent: 'space-between' }}>
              Записаться на день открытых дверей
            </Link>
            <div style={{ display: 'flex', gap: 16, marginTop: 12, color: 'rgba(255,255,255,.65)', fontSize: 13.5 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><PhoneIcon size={13} /> +7 (495) 660-07-70</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><ClockIcon size={13} /> Пн–Пт, 10:00 — 18:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== PAGE EXPORT =====================

function HomePage({ direction }) {
  return (
    <main id="main">
      <Hero direction={direction} />
      <ProgramsSection direction={direction} />
      <DirectionsList direction={direction} />
      <TabsSection />
      <Advantages direction={direction} />
      <AboutBlurb direction={direction} />
      <NewsSection direction={direction} />
      <Testimonials direction={direction} />
      <CTABand direction={direction} />
    </main>
  );
}

Object.assign(window, { HomePage });
