import React from 'react';
import { createRoot } from 'react-dom/client';
import galleryInterior from './assets/gallery-cafe.png';
import './styles.css';

const images = {
  hero: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2200&q=85',
  story: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85',
  espresso: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=82',
  filter: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=82',
  matcha: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1000&q=82',
  pastry: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=82',
  interior: galleryInterior,
  pour: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=1000&q=82',
  cake: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=82',
};

const navigation = [
  ['Home', '#home'],
  ['Our Story', '#story'],
  ['Menu', '#menu'],
  ['Gallery', '#gallery'],
  ['Contact', '#contact'],
];

const menuGroups = [
  { title: 'Espresso', subtitle: 'The familiar, done with care', items: ['Espresso', 'Macchiato', 'Cappuccino', 'Flat white'] },
  { title: 'Filter Coffee', subtitle: 'A slower kind of cup', items: ['Batch brew', 'Pour over', 'Seasonal single origin'] },
  { title: 'Matcha & Tea', subtitle: 'A softer pause', items: ['Matcha latte', 'Ceremonial matcha', 'Loose leaf tea'] },
  { title: 'Desserts', subtitle: 'A little something alongside', items: ['Butter pastry', 'Seasonal cake', 'Something sweet'] },
];

function Arrow({ diagonal = false }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function Wordmark({ footer = false }) {
  return <a className={footer ? 'wordmark wordmark-footer' : 'wordmark'} href="#home" aria-label="Cuproom Café home">
    <span className="wordmark-main">CUPROOM</span><span className="wordmark-sub">COFFEE · VILNIUS</span>
  </a>;
}

function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return <header className="site-header">
    <Wordmark />
    <button className="nav-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
      <span></span><span></span>
    </button>
    <nav id="main-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
      {navigation.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
      <a className="nav-cta" href="#story" onClick={closeMenu}>Discover More <Arrow diagonal /></a>
    </nav>
  </header>;
}

function Eyebrow({ index, children }) {
  return <div className="eyebrow"><span>{index}</span><span className="eyebrow-rule"></span><span>{children}</span></div>;
}

function Hero() {
  return <section className="hero" id="home">
    <img className="hero-photo" src={images.hero} alt="Espresso being poured in a warm, softly lit café" fetchPriority="high" />
    <div className="hero-overlay"></div>
    <div className="hero-content">
      <div className="hero-kicker"><span className="status-dot"></span> A VILNIUS COFFEE MOMENT</div>
      <h1>Coffee,<br /><em>made personal.</em></h1>
      <p>A little pause in the middle<br className="desktop-break" /> of the city.</p>
      <div className="hero-actions">
        <a className="button button-light" href="#menu">Explore the Menu <Arrow /></a>
        <a className="hero-story-link" href="#story">Our Story <span>↓</span></a>
      </div>
    </div>
    <div className="hero-footnote"><span>TRAKŲ STREET · VILNIUS</span><span>A LITTLE PAUSE IN THE CITY</span></div>
    <span className="hero-side-note">A PLACE TO TAKE YOUR TIME</span>
  </section>;
}

function Story() {
  return <section className="story section-wrap" id="story">
    <div className="story-image reveal">
      <img src={images.story} alt="Sunlit tables and warm timber inside a neighborhood café" loading="lazy" />
      <span className="image-index">FIG. 01 — THE EVERYDAY RITUAL</span>
      <div className="story-stamp" aria-hidden="true"><span>GOOD</span><span>THINGS</span><span>TAKE TIME</span></div>
    </div>
    <div className="story-copy reveal">
      <Eyebrow index="01">A LITTLE INTRODUCTION</Eyebrow>
      <h2>More than just<br />a cup of <em>coffee.</em></h2>
      <p className="story-lead">A good coffee is a reason to pause. To look up, settle in, and let the day find its own rhythm.</p>
      <p className="body-copy">This independent concept is a small celebration of café culture in Vilnius: thoughtful details, an easy welcome, and the everyday pleasure of sharing a table.</p>
      <a className="under-link" href="#gallery">A closer look <Arrow /></a>
    </div>
  </section>;
}

function Menu() {
  return <section className="menu-section" id="menu">
    <div className="menu-heading section-wrap">
      <div className="reveal">
        <Eyebrow index="02">SOMETHING FOR THE MOMENT</Eyebrow>
        <h2>A menu for<br /><em>taking it slow.</em></h2>
      </div>
      <div className="menu-note reveal"><span className="concept-label">CONCEPT MENU · SAMPLE ITEMS</span><p>Illustrative selections and price placeholders for this portfolio concept. Please check with the café for its current menu.</p></div>
    </div>
    <div className="menu-body section-wrap">
      <div className="menu-photo reveal"><img src={images.espresso} alt="A carefully prepared espresso on a café counter" loading="lazy"/><span>THE DAILY POUR</span></div>
      <div className="menu-list">
        {menuGroups.map((group, index) => <article className="menu-category reveal" key={group.title}>
          <div className="menu-category-heading"><div><span className="category-number">0{index + 1}</span><h3>{group.title}</h3></div><span className="category-note">{group.subtitle}</span></div>
          <ul>{group.items.map((item) => <li key={item}><span className="menu-item-name">{item}</span><span className="menu-price" aria-label="Price to be confirmed">€ —</span></li>)}</ul>
        </article>)}
      </div>
    </div>
  </section>;
}

const galleryPhotos = [
  { src: images.interior, alt: 'A bright café interior with warm wood and leafy greenery', caption: 'A room to settle into', type: 'THE SPACE', className: 'gallery-tall' },
  { src: images.pour, alt: 'Fresh coffee prepared by hand', caption: 'Made in the moment', type: 'BEHIND THE BAR', className: '' },
  { src: images.pastry, alt: 'Golden pastries arranged for the morning', caption: 'A softer start', type: 'FROM THE COUNTER', className: '' },
  { src: images.filter, alt: 'A cup of freshly brewed coffee in soft morning light', caption: 'First, a coffee', type: 'THE EVERYDAY', className: '' },
  { src: images.cake, alt: 'A layered cake ready to share', caption: 'One more small thing', type: 'SOMETHING SWEET', className: 'gallery-wide' },
  { src: images.matcha, alt: 'A cup of green matcha tea', caption: 'A moment in green', type: 'MATCHA & TEA', className: '' },
];

function Gallery() {
  return <section className="gallery-section section-wrap" id="gallery">
    <div className="gallery-heading reveal">
      <div><Eyebrow index="03">LITTLE SCENES, SLOWER DAYS</Eyebrow><h2>Come on <em>in.</em></h2></div>
      <p>Details from the kind of day<br />you wish would last a little longer.</p>
    </div>
    <div className="gallery-grid">
      {galleryPhotos.map((photo, index) => <figure className={`gallery-card ${photo.className} reveal`} key={photo.alt}>
        <img src={photo.src} alt={photo.alt} loading="lazy" />
        <figcaption><span>{photo.type}</span><strong>{photo.caption}</strong></figcaption>
        <span className="gallery-index">0{index + 1}</span>
      </figure>)}
    </div>
  </section>;
}

function Contact() {
  const mapUrl = 'https://maps.google.com/?q=Trak%C5%B3+g.+6%2C+Vilnius';
  return <section className="contact-section" id="contact">
    <div className="contact-inner section-wrap">
      <div className="contact-copy reveal"><Eyebrow index="04">A PLACE IN THE CITY</Eyebrow><h2>Find your<br /><em>little pause.</em></h2><p>On Trakų Street, Vilnius.</p></div>
      <div className="address-card reveal">
        <span className="address-label">COME BY</span>
        <h3>Cuproom Café</h3>
        <address>Trakų g. 6<br />Vilnius, Lithuania</address>
        <a className="button button-dark" href={mapUrl} target="_blank" rel="noreferrer">Find the location <Arrow diagonal /></a>
        <div className="address-rule"></div>
        <span className="social-pending">SOCIAL PROFILE LINK TO BE VERIFIED</span>
      </div>
    </div>
    <a className="map-banner" href={mapUrl} target="_blank" rel="noreferrer" aria-label="Open Trakų Street 6 in Google Maps">
      <div className="map-lines" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
      <div className="map-place"><span className="map-pin"></span><span>TRAKŲ G. 6 · VILNIUS</span></div>
      <span className="map-hint">OPEN MAP <Arrow diagonal /></span>
    </a>
  </section>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-top"><Wordmark footer /><nav aria-label="Footer navigation">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav><span className="footer-social">SOCIAL LINK · PENDING VERIFICATION</span></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} CUPROOM CAFÉ CONCEPT</span><span>Unofficial concept website — designed by AVENTIQ.</span><a href="#home">BACK TO TOP ↑</a></div>
  </footer>;
}

function useReveal() {
  React.useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function App() {
  useReveal();
  return <><Header /><main><Hero /><Story /><Menu /><Gallery /><Contact /></main><Footer /></>;
}

class ErrorBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error('Cuproom concept render error:', error, info.componentStack); }
  render() {
    if (this.state.error) return <main className="runtime-error" role="alert"><span>AVENTIQ · CUPROOM CONCEPT</span><h1>This page could not be displayed.</h1><p>{this.state.error.message || 'An unexpected rendering error occurred.'}</p></main>;
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('React mount element #root is missing from index.html.');
createRoot(rootElement).render(<React.StrictMode><ErrorBoundary><App /></ErrorBoundary></React.StrictMode>);
