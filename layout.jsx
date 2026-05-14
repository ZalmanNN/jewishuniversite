// layout.jsx — TopBar, Header, Footer, Router primitives

const { useState, useEffect, useCallback, useMemo } = React;

// ---------- ROUTER (hash-based) ----------
function useRoute() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || '/');
  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash.slice(1) || '/');
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const go = useCallback((path) => {
    window.location.hash = path;
  }, []);
  return [route, go];
}

function Link({ to, children, className, style, onClick }) {
  const handle = (e) => {
    if (onClick) onClick(e);
    if (to && to.startsWith('/')) {
      e.preventDefault();
      window.location.hash = to;
    }
  };
  return (
    <a href={to && to.startsWith('/') ? `#${to}` : to}
       className={className} style={style} onClick={handle}>
      {children}
    </a>
  );
}

// ---------- TOP BAR ----------
function TopBar() {
  return (
    <div className="topbar">
      <div className="shell-wide">
        <div className="left">Образовательное частное учреждение высшего образования</div>
        <div className="right">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <PhoneIcon size={12} /> +7 (495) 660-07-70
          </span>
          <div className="vline"></div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <PinIcon size={12} /> Москва, ул. Олений вал, д. 3 стр. 1
          </span>
          <div className="vline"></div>
          <Link to="/students/login-student" style={{ color: 'inherit' }}>Личный кабинет</Link>
          <div className="vline"></div>
          <a href="#a11y" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'inherit' }} onClick={(e) => e.preventDefault()}>
            <AccessibilityIcon size={13} /> Версия для слабовидящих
          </a>
        </div>
      </div>
    </div>
  );
}

// ---------- HEADER ----------
function Header({ route }) {
  const [mobOpen, setMobOpen] = useState(false);
  // Close on route change
  useEffect(() => { setMobOpen(false); }, [route]);
  const topLevelMatch = (item) => {
    if (item.route === '/') return route === '/';
    return route === item.route || route.startsWith(item.route + '/');
  };
  return (
    <div className="header-wrap">
      <div className="shell-wide">
        <div className="header">
          <Link to="/" className="brand" aria-label="Еврейский университет">
            <img src="assets/logo.png" alt="Еврейский университет" />
          </Link>
          <nav className="nav" aria-label="Главное меню">
            {NAV.map((item) => (
              <div key={item.route} className="nav-item">
                <Link to={item.route} className={`nav-link ${topLevelMatch(item) ? 'active' : ''}`}>
                  {item.label}
                  {item.children && <span className="nav-caret"><Caret size={8} /></span>}
                </Link>
                {item.children && (
                  <div className="megamenu" role="menu">
                    {item.children.map((c) => (
                      <Link key={c.route} to={c.route}>{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="header-cta">
            <button className="icon-btn" aria-label="Поиск"><SearchIcon /></button>
            <Link to="/applicants/admission" className="btn btn-primary btn-arrow" style={{ padding: '12px 18px', fontSize: 13.5 }}>
              Подать документы
            </Link>
            <button className="mobile-toggle" aria-label="Меню" onClick={() => setMobOpen(true)}>
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>
      <div className={`mobile-overlay ${mobOpen ? 'open' : ''}`}>
        <div className="mh">
          <img src="assets/logo.png" alt="Еврейский университет" />
          <button className="icon-btn" aria-label="Закрыть" onClick={() => setMobOpen(false)} style={{ fontSize: 18 }}>✕</button>
        </div>
        <div className="ml">
          {NAV.map((item) => (
            <div key={item.route}>
              <Link to={item.route} className="top">{item.label}</Link>
              {item.children && item.children.slice(0, 5).map((c) => (
                <Link key={c.route} to={c.route} className="sub">{c.label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div className="mf">
          <Link to="/applicants/admission" className="btn btn-primary btn-arrow" style={{ justifyContent: 'center' }}>Подать документы</Link>
          <Link to="/applicants/open-doors" className="btn btn-outline btn-arrow" style={{ justifyContent: 'center' }}>День открытых дверей</Link>
          <div className="body-sm" style={{ marginTop: 8 }}>+7 (495) 660-07-70 · info@j-univer.ru</div>
        </div>
      </div>
    </div>
  );
}

// ---------- FOOTER ----------
function Footer() {
  return (
    <footer className="footer">
      <div className="shell-wide">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="assets/logo.png" alt="Еврейский университет" />
            <div className="body-sm" style={{ color: 'rgba(255,255,255,.6)', maxWidth: 280 }}>
              Образовательное частное учреждение высшего образования. Лицензия и государственная аккредитация.
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              <a href="#vk" onClick={(e) => e.preventDefault()} className="icon-btn" style={{ borderColor: 'rgba(255,255,255,.18)', color: 'rgba(255,255,255,.7)' }}>VK</a>
              <a href="#tg" onClick={(e) => e.preventDefault()} className="icon-btn" style={{ borderColor: 'rgba(255,255,255,.18)', color: 'rgba(255,255,255,.7)' }}>TG</a>
              <a href="#yt" onClick={(e) => e.preventDefault()} className="icon-btn" style={{ borderColor: 'rgba(255,255,255,.18)', color: 'rgba(255,255,255,.7)' }}>YT</a>
            </div>
          </div>
          <div>
            <h4>Об университете</h4>
            <ul>
              <li><Link to="/sveden">Сведения об образовательной организации</Link></li>
              <li><Link to="/science/contest">Конкурс НПР</Link></li>
              <li><Link to="/about/faculties">Факультеты</Link></li>
              <li><Link to="/students/council">Студенческий совет</Link></li>
              <li><Link to="/about/founders">Основатели</Link></li>
            </ul>
          </div>
          <div>
            <h4>Абитуриентам</h4>
            <ul>
              <li><Link to="/applicants/admission">Приёмная кампания 2026/27</Link></li>
              <li><Link to="/applicants/enrollment">Зачисление</Link></li>
              <li><Link to="/applicants/results">Результаты тестирования</Link></li>
              <li><Link to="/applicants/lists">Списки абитуриентов</Link></li>
              <li><Link to="/applicants/target">Целевое обучение</Link></li>
            </ul>
          </div>
          <div>
            <h4>Студентам</h4>
            <ul>
              <li><Link to="/students/schedule">Расписание</Link></li>
              <li><Link to="/students/resources">Ресурсы</Link></li>
              <li><Link to="/students/library">Библиотека</Link></li>
              <li><Link to="/students/career">Карьера</Link></li>
              <li><Link to="/prog/ai">ИИ и анализ данных</Link></li>
            </ul>
          </div>
          <div>
            <h4>Контакты</h4>
            <ul>
              <li><span style={{ color: 'rgba(255,255,255,.95)', fontWeight: 500 }}>+7 (495) 660-07-70</span></li>
              <li>Москва, ул. Олений вал,<br />д. 3 стр. 1</li>
              <li><Link to="/contact">Все контакты</Link></li>
              <li><a href="mailto:info@j-univer.ru">info@j-univer.ru</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2002–2026 Еврейский университет. Все права защищены.</div>
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="#privacy" onClick={(e) => e.preventDefault()}>Политика обработки данных</a>
            <a href="#sitemap" onClick={(e) => e.preventDefault()}>Карта сайта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { useRoute, Link, TopBar, Header, Footer });
