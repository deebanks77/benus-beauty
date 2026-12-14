import React, { useEffect, useState } from 'react';

const shop = 'https://benusbeauty.com';
const whatsapp = 'https://wa.me/254799555408';

const heroSlides = [
  {
    kicker: 'Delivered across Kenya',
    headline: <>Your everyday,<br /><em>made beautiful.</em></>,
    copy: 'Skincare, body care, hair care and K-Beauty from the brands you trust. Thoughtfully picked, then brought right to your door.',
    image: 'https://benusbeauty.com/wp-content/uploads/2026/09/benus-hero-skincare-desk.jpg',
    alt: 'A woman enjoying a gentle skincare moment',
    link: `${shop}/shop-1/`,
    linkLabel: 'Shop all products',
  },
  {
    kicker: 'A routine, made easy',
    headline: <>The good stuff,<br /><em>all together.</em></>,
    copy: 'Meet our ready-to-love bundles: thoughtful routines from the brands we stock, with a little saving built in.',
    image: 'https://benusbeauty.com/wp-content/uploads/2026/09/benus-hero-routine-desk-2048x1366.jpg',
    alt: 'A woman with curly hair applying an under-eye patch',
    link: `${shop}/bundles/`,
    linkLabel: 'Shop the bundles',
  },
  {
    kicker: 'The K-Beauty edit',
    headline: <>A little glow,<br /><em>from Seoul.</em></>,
    copy: 'ANUA, COSRX, Beauty of Joseon, SKIN1004 and more. Find your new favourites, in stock in Nairobi and ready to ship.',
    image: 'https://benusbeauty.com/wp-content/uploads/2026/09/benus-hero-glow-desk-2048x1366.jpg',
    alt: 'A woman with a towel wrap and glowing skin',
    link: `${shop}/product-category/kbeauty/`,
    linkLabel: 'Explore K-Beauty',
  },
  {
    kicker: 'Free advice, no pressure',
    headline: <>Let’s find what<br /><em>feels like you.</em></>,
    copy: 'Tell us your skin type and budget. Our team will help you put together a routine that feels right for you.',
    image: 'https://benusbeauty.com/wp-content/uploads/2026/09/benus-hero-advice-desk-2048x1366.jpg',
    alt: 'A woman with natural hair in profile',
    link: whatsapp,
    linkLabel: 'Chat with our team',
  },
];

const departments = [
  {
    image: 'https://benusbeauty.com/wp-content/uploads/2026/10/benus-hero-skincare.webp',
    alt: 'Skincare essentials from trusted brands',
    number: '01 / THE DAILY GLOW',
    title: 'Skincare',
    note: 'Little rituals, lovely results.',
    link: `${shop}/skincare-products-kenya/`,
  },
  {
    image: 'https://benusbeauty.com/wp-content/uploads/2026/10/benus-hero-body.webp',
    alt: 'Body care for soft, glowing skin',
    number: '02 / SOFT SKIN DAYS',
    title: 'Body care',
    note: 'Your feel-good, head-to-toe.',
    link: `${shop}/body-care-products-kenya/`,
  },
  {
    image: 'https://benusbeauty.com/wp-content/uploads/2026/10/benus-hero-hair.webp',
    alt: 'Hair care for healthy curls and coils',
    number: '03 / LOVE YOUR ROOTS',
    title: 'Hair care',
    note: 'Good hair days start here.',
    link: `${shop}/hair-care-products-kenya/`,
  },
];

const products = [
  { tag: 'A GENTLE START', brand: 'COSRX', name: 'Salicylic Acid Daily Gentle Cleanser', image: 'https://benusbeauty.com/wp-content/uploads/2026/10/bbx-cutout-8045-v2.webp', alt: 'COSRX Salicylic Acid Daily Gentle Cleanser', link: 'Meet your cleanser' },
  { tag: 'THE CULT FAVOURITE', brand: 'COSRX', name: 'Advanced Snail 96 Mucin Power Essence', image: 'https://benusbeauty.com/wp-content/uploads/2026/10/bbx-cutout-7471-v2.webp', alt: 'COSRX Advanced Snail 96 Mucin Power Essence', link: 'Meet your next step' },
  { tag: 'A LITTLE CALM', brand: 'ANUA', name: 'Heartleaf 77% Soothing Toner', image: 'https://benusbeauty.com/wp-content/uploads/2026/10/bbx-cutout-7475-v2.webp', alt: 'Anua Heartleaf 77% Soothing Toner', link: 'Meet your toner' },
  { tag: 'SUN, BUT MAKE IT FUN', brand: 'BEAUTY OF JOSEON', name: 'Relief Sun Rice + Probiotics SPF50+', image: 'https://benusbeauty.com/wp-content/uploads/2026/09/bbx-cutout-8070.webp', alt: 'Beauty of Joseon Relief Sun SPF50+', link: 'Meet your SPF' },
];

const stories = [
  { image: 'https://benusbeauty.com/wp-content/uploads/2026/11/benus-tile-back-real-768x574.jpg', alt: 'Everyday essentials picked for your routine', meta: 'THE ROUTINE EDIT · 3 MIN READ', title: 'Build a routine that feels like you.', link: `${shop}/bundles/`, action: 'Read the edit' },
  { image: 'https://benusbeauty.com/wp-content/uploads/2026/09/benus-hero-routine-desk-2048x1366.jpg', alt: 'A closer look at easy skincare rituals', meta: 'K-BEAUTY · YOUR QUICK GUIDE', title: 'Curious about K-Beauty? Start here.', link: `${shop}/product-category/kbeauty/`, action: 'Explore the guide' },
  { image: 'https://benusbeauty.com/wp-content/uploads/2026/09/benus-hero-advice-desk-2048x1366.jpg', alt: 'A friendly, personal beauty consultation', meta: 'A REAL HUMAN, ALWAYS', title: 'Questions? We’re just a message away.', link: whatsapp, action: 'Say hello on WhatsApp', external: true },
];

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href="#top" aria-label="Benus Beauty home">
      <span className="brand__mark" aria-hidden="true"><img src="https://benusbeauty.com/wp-content/uploads/2025/06/ChatGPT-Image-Jun-7-2025-12_40_51-AM-300x300.png" alt="" /></span>
      <span className="brand__wordmark"><span>Benus</span><em>beauty</em></span>
    </a>
  );
}

function Eyebrow({ children, dark = false, className = '' }) {
  return <p className={`eyebrow${dark ? ' eyebrow--dark' : ''}${className ? ` ${className}` : ''}`}><span />{children}</p>;
}

function ArrowLink({ href, children, light = false }) {
  return <a className={`text-link${light ? ' text-link--light' : ''}`} href={href}>{children} <span aria-hidden="true">↗</span></a>;
}

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState('By joining, you agree to receive thoughtful notes from Benus Beauty.');
  const currentSlide = heroSlides[activeSlide];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [activeSlide]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);

  function changeSlide(direction) {
    setActiveSlide((current) => (current + direction + heroSlides.length) % heroSlides.length);
  }

  function handleNewsletterSubmit(event) {
    event.preventDefault();
    setNewsletterMessage('Thanks for your interest — this preview form is not connected to a mailing list yet.');
    event.currentTarget.reset();
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="announcement">
        <span className="announcement__gift">A little something for your routine</span>
        <span className="announcement__divider" aria-hidden="true">·</span>
        <span>Free delivery from KSh 3,000 within 10 km of our shop</span>
        <span className="announcement__divider" aria-hidden="true">·</span>
        <span>Order by 5pm for same-day dispatch</span>
        <a href={whatsapp} target="_blank" rel="noreferrer">Talk to us <span aria-hidden="true">↗</span></a>
      </div>

      <header className="site-header">
        <Brand />
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} id="main-nav" aria-label="Main navigation">
          <a href={`${shop}/skincare-products-kenya/`} onClick={() => setMenuOpen(false)}>Skincare</a>
          <a href={`${shop}/body-care-products-kenya/`} onClick={() => setMenuOpen(false)}>Body</a>
          <a href={`${shop}/hair-care-products-kenya/`} onClick={() => setMenuOpen(false)}>Hair</a>
          <a href={`${shop}/product-category/kbeauty/`} onClick={() => setMenuOpen(false)}>K-Beauty</a>
          <a href={`${shop}/bundles/`} onClick={() => setMenuOpen(false)}>Bundles</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-toggle" type="button" aria-label={searchOpen ? 'Close search' : 'Open search'} aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          </button>
          <a className="header-shop" href={`${shop}/shop-1/`}>Shop all <span aria-hidden="true">↗</span></a>
          <button className="icon-button menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
        </div>
      </header>

      {searchOpen && (
        <form className="search-panel" role="search" action={`${shop}/`} method="get">
          <label htmlFor="site-search">What are you looking for?</label>
          <div className="search-panel__field"><input id="site-search" name="s" type="search" placeholder="Try sunscreen, CeraVe, hair oil…" autoFocus /><button type="submit" aria-label="Search">Search <span aria-hidden="true">↗</span></button></div>
          <p>Popular: <a href={`${shop}/sunscreen-kenya/`}>sunscreen</a><a href={`${shop}/product-category/kbeauty/`}>K-Beauty</a><a href={`${shop}/hair-care-products-kenya/`}>hair care</a></p>
        </form>
      )}

      <main id="main">
        <section className="hero" id="top" aria-label="Benus Beauty highlights">
          <img className="hero__image" src={currentSlide.image} alt={currentSlide.alt} fetchPriority="high" />
          <div className="hero__shade" />
          <div className="hero__content">
            <Eyebrow className="hero__eyebrow">{currentSlide.kicker}</Eyebrow>
            <h1>{currentSlide.headline}</h1>
            <p className="hero__copy">{currentSlide.copy}</p>
            <div className="hero__actions">
              <a className="button button--light" href={currentSlide.link}>{currentSlide.linkLabel} <span aria-hidden="true">↗</span></a>
              <a className="text-link text-link--light" href={`${shop}/skin-quiz/`}>Find your routine <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="hero__bottom">
            <div className="hero-tabs" role="tablist" aria-label="Explore Benus Beauty">
              {['Skincare', 'Bundles', 'K-Beauty', 'Free advice'].map((label, index) => (
                <button className={`hero-tab${activeSlide === index ? ' is-active' : ''}`} type="button" role="tab" aria-selected={activeSlide === index} key={label} onClick={() => setActiveSlide(index)}><span>{String(index + 1).padStart(2, '0')}</span> {label}</button>
              ))}
            </div>
            <div className="hero-arrows"><button className="hero-arrow" type="button" onClick={() => changeSlide(-1)} aria-label="Previous highlight">←</button><button className="hero-arrow" type="button" onClick={() => changeSlide(1)} aria-label="Next highlight">→</button></div>
          </div>
          <div className="hero-count"><span>{String(activeSlide + 1).padStart(2, '0')}</span><span className="hero-count__line" /><span>04</span></div>
        </section>

        <section className="promise-bar" aria-label="Shopping benefits">
          <article className="promise"><span className="promise__icon" aria-hidden="true">◎</span><div><h2>Pay on delivery</h2><p>M-Pesa or cash in Nairobi</p></div></article>
          <article className="promise"><span className="promise__icon" aria-hidden="true">✳</span><div><h2>Free delivery</h2><p>From KSh 3,000 nearby</p></div></article>
          <article className="promise"><span className="promise__icon" aria-hidden="true">↗</span><div><h2>Same-day dispatch</h2><p>Order before 5pm</p></div></article>
          <article className="promise"><span className="promise__icon" aria-hidden="true">♡</span><div><h2>Real advice</h2><p>Ask us before you buy</p></div></article>
        </section>

        <section className="departments section-wrap" id="departments">
          <div className="section-heading">
            <div><Eyebrow dark>A good place to start</Eyebrow><h2>What does your<br /><em>routine need?</em></h2></div>
            <ArrowLink href={`${shop}/shop-1/`}>Explore everything</ArrowLink>
          </div>
          <div className="department-grid">
            {departments.map((department) => (
              <a className="department-card" href={department.link} key={department.title}>
                <img src={department.image} alt={department.alt} loading="lazy" />
                <span className="department-card__number">{department.number}</span><span className="department-card__content"><span>{department.title}</span><small>{department.note}</small></span><span className="round-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="edit-section">
          <div className="edit-image"><img src="https://benusbeauty.com/wp-content/uploads/2026/09/benus-hero-glow-desk-2048x1366.jpg" alt="A moment of calm in a skincare routine" loading="lazy" /><span className="image-note">A little time for you.</span></div>
          <div className="edit-copy"><Eyebrow dark>The Benus edit</Eyebrow><h2>Good skin days<br />start with <em>good advice.</em></h2><p>Not sure where to begin? Tell us what your skin is like, what you love, and what you want to spend. We’ll help you find a routine that feels like you.</p><a className="button button--dark" href={`${shop}/skin-quiz/`}>Take the 1-minute skin quiz <span aria-hidden="true">↗</span></a><span className="edit-copy__note">No pressure. Just real advice from real people.</span></div>
        </section>

        <section className="kbeauty section-wrap">
          <div className="section-heading section-heading--compact">
            <div><Eyebrow dark>K-Beauty, closer to home</Eyebrow><h2>Your new <em>favourites.</em></h2><p className="section-intro">The glow-getters everyone’s talking about, ready to meet your routine.</p></div>
            <ArrowLink href={`${shop}/product-category/kbeauty/`}>Explore K-Beauty</ArrowLink>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <a className="product-card" href={`${shop}/product-category/kbeauty/`} key={product.name}>
                <span className="product-card__tag">{product.tag}</span><span className="product-card__image"><img src={product.image} alt={product.alt} loading="lazy" /></span><span className="product-card__brand">{product.brand}</span><span className="product-card__name">{product.name}</span><span className="product-card__link">{product.link} <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        </section>

        <section className="dispatch-banner">
          <div className="dispatch-banner__content"><Eyebrow>Nairobi, we’ve got you</Eyebrow><h2>Good things,<br /><em>on their way.</em></h2><p>Pay with M-Pesa or cash on delivery. Order before 5pm and we’ll get your beauty favourites moving the same day.</p><a className="button button--light" href={`${shop}/shop-1/`}>Find your favourites <span aria-hidden="true">↗</span></a></div>
          <div className="dispatch-banner__image"><img src="https://benusbeauty.com/wp-content/uploads/2026/11/benus-tile-new-real.jpg" alt="A gift box filled with beauty favourites" loading="lazy" /><span>Picked with care, packed with love.</span></div>
        </section>

        <section className="stories section-wrap">
          <div className="section-heading section-heading--compact"><div><Eyebrow dark>A little inspiration</Eyebrow><h2>Beauty, <em>your way.</em></h2></div><ArrowLink href={`${shop}/journal/`}>Visit the journal</ArrowLink></div>
          <div className="story-grid">
            {stories.map((story) => (
              <a className="story-card" href={story.link} target={story.external ? '_blank' : undefined} rel={story.external ? 'noreferrer' : undefined} key={story.title}>
                <img src={story.image} alt={story.alt} loading="lazy" /><span className="story-card__meta">{story.meta}</span><strong>{story.title}</strong><span className="story-card__arrow">{story.action} <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        </section>

        <section className="newsletter">
          <div><Eyebrow>Notes from Benus</Eyebrow><h2>A little glow<br /><em>in your inbox.</em></h2><p>New finds, kind advice and the occasional treat. No noise, promise.</p></div>
          <form className="newsletter-form" onSubmit={handleNewsletterSubmit}><label htmlFor="email">Your email address</label><div className="newsletter-form__field"><input id="email" name="email" type="email" placeholder="you@example.com" required /><button type="submit" aria-label="Join the list">Join us <span aria-hidden="true">↗</span></button></div><p className="newsletter-form__message" aria-live="polite">{newsletterMessage}</p></form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand"><Brand footer /><p>Beauty that feels like you.<br />Delivered with care across Kenya.</p><a className="footer-whatsapp" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp us <span aria-hidden="true">↗</span></a></div>
          <div className="footer-col"><h2>Explore</h2><a href={`${shop}/skincare-products-kenya/`}>Skincare</a><a href={`${shop}/body-care-products-kenya/`}>Body care</a><a href={`${shop}/hair-care-products-kenya/`}>Hair care</a><a href={`${shop}/product-category/kbeauty/`}>K-Beauty</a><a href={`${shop}/bundles/`}>Bundles</a></div>
          <div className="footer-col"><h2>We're here</h2><a href={`${shop}/beauty-shop-nairobi/`}>Visit our Nairobi shop</a><a href={`${shop}/skin-quiz/`}>Take the skin quiz</a><a href={`${shop}/journal/`}>The journal</a><a href={whatsapp} target="_blank" rel="noreferrer">Ask us a question</a></div>
          <div className="footer-address"><span className="footer-address__label">COME SAY HI</span><p>Moon Palace, Shop B8<br />Eastleigh, Nairobi</p><span className="footer-address__label">DELIVERY, YOUR WAY</span><p>M-Pesa or cash on delivery<br />Same-day dispatch before 5pm</p></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Benus Beauty. Made with care.</span><span>Original beauty, closer to home.</span><a href="#top">Back to top ↑</a></div>
      </footer>

    </>
  );
}

export default App;
