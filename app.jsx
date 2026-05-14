// app.jsx — main App: routing + Tweaks + theme

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction": "classic",
  "primaryColor": "#1d2664",
  "goldAccent": "#c9a961",
  "showStats": true,
  "showTestimonials": true
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, go] = useRoute();

  // Allow direction override via URL ?dir=modern (for screenshotting / sharing)
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const d = params.get('dir');
    if (d && ['classic', 'modern', 'editorial'].includes(d) && d !== t.direction) {
      setTweak('direction', d);
    }
  }, []);

  // Apply direction to document root
  React.useEffect(() => {
    document.documentElement.dataset.direction = t.direction;
  }, [t.direction]);

  // Expose helpers for inspection / screenshotting
  React.useEffect(() => {
    window.__setDirection = (d) => setTweak('direction', d);
    window.__goto = (path) => { window.location.hash = path; };
  }, [setTweak]);

  // Apply custom CSS variables for primary/gold overrides
  React.useEffect(() => {
    document.documentElement.style.setProperty('--c-accent', t.primaryColor);
    document.documentElement.style.setProperty('--c-bg-deep', t.primaryColor);
    document.documentElement.style.setProperty('--c-gold', t.goldAccent);
    document.documentElement.style.setProperty('--brand-gold', t.goldAccent);
  }, [t.primaryColor, t.goldAccent]);

  // Route screen labels for comment context
  const screenLabel = React.useMemo(() => {
    const map = {
      '/': '01 Главная',
      '/about': '02 Об университете',
      '/applicants': '03 Абитуриентам',
      '/students': '04 Студентам',
      '/science': '05 Наука',
      '/blog': '06 Блог',
      '/news': '07 Новости',
      '/news/newspaper': '08 Газета',
      '/sveden': '09 Сведения',
      '/contact': '10 Контакты',
    };
    return map[route] || (route.startsWith('/applicants/') ? '03 Абитуриентам · подраздел'
      : route.startsWith('/about/') ? '02 Об университете · подраздел'
      : route.startsWith('/students/') ? '04 Студентам · подраздел'
      : route.startsWith('/science/') ? '05 Наука · подраздел'
      : route.startsWith('/prog/') ? '11 Программа'
      : '— Страница');
  }, [route]);

  let page;
  if (route === '/') page = <HomePage direction={t.direction} />;
  else if (route === '/about' || route.startsWith('/about/')) page = <AboutPage route={route} />;
  else if (route === '/applicants' || route.startsWith('/applicants/')) page = <ApplicantsPage route={route} />;
  else if (route === '/students' || route.startsWith('/students/')) page = <StudentsPage route={route} />;
  else if (route === '/science' || route.startsWith('/science/')) page = <SciencePage route={route} />;
  else if (route === '/blog') page = <BlogPage />;
  else if (route === '/news' || route.startsWith('/news/')) page = <NewsPage route={route} />;
  else if (route === '/sveden') page = <SvedenPage />;
  else if (route === '/contact') page = <ContactPage />;
  else if (route.startsWith('/prog/')) page = <ProgramPage route={route} />;
  else page = <NotFoundPage />;

  return (
    <div data-screen-label={screenLabel}>
      <TopBar />
      <Header route={route} />
      {page}
      <Footer />
      <TweaksPanel title="Tweaks · Направления">
        <TweakSection label="Направление дизайна" />
        <TweakRadio
          label=""
          value={t.direction}
          options={['classic', 'modern', 'editorial']}
          onChange={(v) => setTweak('direction', v)}
        />
        <div style={{ fontSize: 11, color: 'rgba(41,38,27,.55)', lineHeight: 1.4, padding: '4px 2px 8px' }}>
          {t.direction === 'classic' && 'Академическая солидность — серифная гарнитура, элегантные пропорции, классический стиль ведущих университетов.'}
          {t.direction === 'modern' && 'Современный технологичный — геометрический санс, карточки, динамика, акцент на абитуриентах нового поколения.'}
          {t.direction === 'editorial' && 'Редакционный — журнальная вёрстка, асимметрия, крупные цифры, мягкий бумажный фон.'}
        </div>

        <TweakSection label="Цвета" />
        <TweakColor
          label="Основной цвет"
          value={t.primaryColor}
          options={['#1d2664', '#141a4a', '#1b3a6b', '#2e3a85', '#0c1140']}
          onChange={(v) => setTweak('primaryColor', v)}
        />
        <TweakColor
          label="Акцент (золото)"
          value={t.goldAccent}
          options={['#c9a961', '#a8862e', '#b8923f', '#d4b870', '#5fb4dc']}
          onChange={(v) => setTweak('goldAccent', v)}
        />

        <TweakSection label="Блоки на главной" />
        <TweakToggle label="Цифры/статистика" value={t.showStats} onChange={(v) => setTweak('showStats', v)} />
        <TweakToggle label="Отзывы абитуриентов" value={t.showTestimonials} onChange={(v) => setTweak('showTestimonials', v)} />

        <TweakSection label="Навигация" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          {[
            ['/', 'Главная'], ['/about', 'Об ун-те'],
            ['/applicants', 'Абитур.'], ['/students', 'Студент.'],
            ['/science', 'Наука'], ['/news', 'Новости'],
            ['/contact', 'Контакты'], ['/sveden', 'Сведения'],
          ].map(([r, l]) => (
            <button key={r}
              onClick={() => go(r)}
              style={{
                appearance: 'none', border: '1px solid rgba(0,0,0,.1)', background: route === r ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.5)',
                color: '#29261b', fontSize: 11, padding: '6px 8px', borderRadius: 6, textAlign: 'left',
                fontWeight: route === r ? 600 : 400, cursor: 'default',
              }}>{l}</button>
          ))}
        </div>
      </TweaksPanel>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
