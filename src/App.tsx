import { useEffect, useState } from 'react';
import { LINKS } from './config';
import { avikCrystalLogo, dhunloLogo, nxoffChat, nxoffReady } from './assets';
import { appPath, apps, findApp, type ShowcaseApp } from './apps';

type Route = string;

function currentRoute(): Route {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function Header({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="AVIK Apps home">
        <img className="brand-logo" src={avikCrystalLogo} alt="AVIK Crystal A logo" />
        <span>AVIK <small>APPS</small></span>
      </a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
        {open ? 'Close' : 'Menu'}
      </button>
      <nav className={open ? 'nav open' : 'nav'}>
        <a className={route === '/' ? 'active' : ''} href="/#apps">All Apps</a>
        <a href={LINKS.portfolio} target="_blank" rel="noreferrer">Portfolio</a>
        <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </nav>
    </header>
  );
}

function BackHome() {
  return (
    <a className="back-home" href="/" aria-label="Back to home">
      <span aria-hidden="true">←</span> Back to home
    </a>
  );
}

function Footer() {
  return (
    <footer>
      <div>
        <strong>AVIK</strong>
      </div>
      <div className="footer-links">
        <a href={LINKS.portfolio} target="_blank" rel="noreferrer">Portfolio</a>
        <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
      <p className="copyright">© 2026 Aviral Chaudhary</p>
    </footer>
  );
}

function Phone({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

function Feature({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <article className="feature reveal">
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function AppCard({ app }: { app: ShowcaseApp }) {
  return (
    <a className={`app-card accent-${app.accent} reveal`} href={appPath(app)}>
      <div className="card-copy">
        <span className="pill">{app.category}</span>
        <h2>{app.name}</h2>
        <p>{app.summary}</p>
        <span className="card-status">{app.status}</span>
        <strong>Explore {app.name} →</strong>
      </div>
      {app.image && app.imageStyle === 'phone' && <Phone src={app.image} alt={app.imageAlt || app.name} className="card-phone" />}
      {app.image && app.imageStyle !== 'phone' && <img className={app.imageStyle === 'wide' ? 'card-wide-image' : 'dhunlo-logo-card'} src={app.image} alt={app.imageAlt || app.name} loading="lazy" decoding="async" />}
      {!app.image && <div className="card-monogram" aria-hidden="true">{app.name.slice(0, 1)}</div>}
    </a>
  );
}

function Home() {
  useReveal();
  return (
    <main>
      <section className="home-hero">
        <p className="eyebrow">Applications by Aviral Chaudhary</p>
        <h1>Built by AVIK.<br /><em>Ready to explore.</em></h1>
        <p className="lead">Not aesthetic for sure...</p>
        <div className="actions centered">
          <a className="button gradient-button" href="#apps">Explore all apps</a>
          <a className="button ghost" href={LINKS.portfolio} target="_blank" rel="noreferrer">View portfolio</a>
        </div>
      </section>

      <section className="apps-section" id="apps" aria-label="All applications">
        <div className="section-heading reveal">
          <p className="eyebrow violet">The collection</p>
          <h2>{apps.length} apps. One builder.</h2>
          <p>New applications can be added from one data file, and their card and detail page appear automatically.</p>
        </div>
        <div className="app-grid">
          {apps.map((app) => <AppCard key={app.slug} app={app} />)}
        </div>
      </section>
    </main>
  );
}

function GenericApp({ app }: { app: ShowcaseApp }) {
  useReveal();
  const [galleryIndex, setGalleryIndex] = useState(0);
  const gallery = app.gallery?.length ? app.gallery : app.image ? [{ src: app.image, alt: app.imageAlt || app.name }] : [];
  const activeImage = gallery[galleryIndex];

  return (
    <main className={`product generic-page accent-${app.accent}`}>
      <BackHome />
      <section className="product-hero">
        <div className="hero-copy reveal visible">
          <p className="eyebrow violet">{app.category} · {app.status}</p>
          <h1>{app.name}<br /><em>{app.tagline}</em></h1>
          <p className="lead">{app.description}</p>
          <div className="actions">
            {app.links.map((link) => (
              <a key={link.href} className={`button ${link.primary ? 'gradient-button' : 'ghost'}`} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
            ))}
          </div>
          <div className="stats">
            {app.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
        </div>

        <div className="generic-visual reveal visible">
          {activeImage && app.imageStyle === 'phone' && <Phone src={activeImage.src} alt={activeImage.alt} className="hero-phone" />}
          {activeImage && app.imageStyle !== 'phone' && <img className={app.slug === 'twiggy-genie' && galleryIndex === 0 ? 'twiggy-logo-image' : 'generic-wide-image'} src={activeImage.src} alt={activeImage.alt} />}
          {!activeImage && <div className="generic-monogram" aria-hidden="true">{app.name.slice(0, 1)}</div>}
          {gallery.length > 1 && (
            <div className="screen-switch generic-switch" role="tablist" aria-label={`${app.name} screenshots`}>
              {gallery.map((item, index) => (
                <button key={item.src.slice(0, 40)} className={galleryIndex === index ? 'selected' : ''} onClick={() => setGalleryIndex(index)}>
                  {app.slug === 'tracci' ? (index === 0 ? 'Goal Tree' : 'Home') : index === 0 ? 'Logo' : `Food ${index}`}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <p className="eyebrow violet">Why it matters</p>
        <h2>Built around one clear idea.</h2>
        <div className="feature-grid">
          {app.highlights.map((item, index) => (
            <Feature key={item.title} number={String(index + 1).padStart(2, '0')} title={item.title} text={item.text} />
          ))}
        </div>
      </section>

      <section className="split-section reveal">
        <div>
          <p className="eyebrow violet">Under the hood</p>
          <h2>Technology behind {app.name}.</h2>
          <p>{app.note || app.summary}</p>
          <div className="actions compact">
            {app.links.map((link) => <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noreferrer">{link.label} →</a>)}
          </div>
        </div>
        <ul className="tech-list">
          {app.tech.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="cta reveal">
        <h2>Explore the next build.</h2>
        <p>Every AVIK application lives in the same showcase.</p>
        <div className="actions centered">
          <a className="button gradient-button" href="/#apps">View all apps</a>
          <a className="button ghost" href="/">← Back to home</a>
        </div>
      </section>
    </main>
  );
}

function NxOff() {
  useReveal();
  const [screen, setScreen] = useState<'ready' | 'chat'>('ready');
  return (
    <main className="product nxoff-page">
      <BackHome />
      <section className="product-hero">
        <div className="hero-copy reveal visible">
          <p className="eyebrow mint">NxOff v1.0.0 · Android</p>
          <h1>AI that stays<br /><em>on your phone.</em></h1>
          <p className="lead">NxOff runs a local language model directly on Android. No account, no cloud chat, and no internet needed after the model is ready.</p>
          <div className="actions">
            <a className="button mint-button" href={LINKS.nxoffDownload}>Download official APK</a>
            <a className="button ghost" href={LINKS.nxoffSource} target="_blank" rel="noreferrer">View GitHub</a>
            <a className="button ghost" href="#how">How it works</a>
          </div>
          <p className="download-note">NxOff v1.0.0 · Android arm64 · 19.96 MB · Model downloads separately inside the app.</p>
          <div className="stats">
            <div><strong>100%</strong><span>On-device chat</span></div>
            <div><strong>19/19</strong><span>Unit tests passing</span></div>
            <div><strong>SHA-256</strong><span>Model verification</span></div>
          </div>
        </div>

        <div className="phone-stage reveal visible">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <Phone
            src={screen === 'ready' ? nxoffReady : nxoffChat}
            alt={screen === 'ready' ? 'NxOff ready offline screen' : 'NxOff offline chat screen'}
            className="hero-phone"
          />
          <div className="screen-switch" role="tablist" aria-label="NxOff screenshots">
            <button className={screen === 'ready' ? 'selected' : ''} onClick={() => setScreen('ready')}>Ready offline</button>
            <button className={screen === 'chat' ? 'selected' : ''} onClick={() => setScreen('chat')}>Chat</button>
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <p className="eyebrow mint">Private by design</p>
        <h2>Your question never needs a server.</h2>
        <div className="feature-grid">
          <Feature number="01" title="Runs on-device" text="The model runs through llama.cpp with a Kotlin, JNI and C++ bridge built for Android." />
          <Feature number="02" title="Works offline" text="Once a model is downloaded and loaded, conversations can continue without a network connection." />
          <Feature number="03" title="Verified downloads" text="Model files are checked with SHA-256 so a damaged or changed download is caught before use." />
          <Feature number="04" title="Memory-aware" text="Model loading is designed around the phone's available memory instead of assuming flagship hardware." />
        </div>
      </section>

      <section className="split-section reveal">
        <div>
          <p className="eyebrow mint">Under the hood</p>
          <h2>React Native outside.<br />Native AI inside.</h2>
          <p>NxOff combines a React Native and TypeScript interface with native Android and C++ inference. The result is a familiar mobile experience without sending every prompt to a cloud API.</p>
        </div>
        <ul className="tech-list">
          <li>React Native + Expo</li>
          <li>TypeScript</li>
          <li>Kotlin + JNI + C++</li>
          <li>llama.cpp</li>
          <li>On-device LLM inference</li>
          <li>SHA-256 model checks</li>
        </ul>
      </section>

      <section className="cta reveal">
        <h2>Ready when the network is not.</h2>
        <p>NxOff is built for private, offline conversations on Android.</p>
        <div className="actions centered">
          <a className="button mint-button" href={LINKS.nxoffDownload}>Download NxOff APK</a>
          <a className="button ghost" href={LINKS.nxoffRelease} target="_blank" rel="noreferrer">Release notes</a>
          <a className="button ghost" href="/">← Back to home</a>
        </div>
      </section>
    </main>
  );
}

function Dhunlo() {
  useReveal();
  const [open, setOpen] = useState(0);
  const faqs = [
    ['Which version is this?', 'The current Android release shown here is Dhunlo v1.0.2, version code 158.'],
    ['How do I install it?', 'Download the APK, allow installation from your browser or file manager if Android asks, then open the file and tap Install or Update.'],
    ['Is Dhunlo open source?', 'Yes. Dhunlo is distributed under GPL-3.0. It is an enhanced and rebranded fork based on Metrolist v14.0.1, with upstream attribution preserved.'],
    ['Where is the source code?', 'The corresponding v1.0.2 source snapshot is linked from this page and from the Dhunlo GitHub repository.'],
  ];

  return (
    <main className="product dhunlo-page">
      <BackHome />
      <section className="product-hero">
        <div className="hero-copy reveal visible">
          <p className="eyebrow violet">Dhunlo v1.0.2 · Android</p>
          <h1>Pure Audio<br /><em>Experience.</em></h1>
          <p className="lead">A Liquid Glass music player with background playback, playlists, lyrics and a calmer way to listen.</p>
          <div className="actions">
            <a className="button gradient-button" href={LINKS.dhunloDownload}>Download APK</a>
            <a className="button ghost" href={LINKS.dhunloRepo} target="_blank" rel="noreferrer">View GitHub</a>
          </div>
          <div className="stats">
            <div><strong>v1.0.2</strong><span>Current release</span></div>
            <div><strong>15.08 MB</strong><span>APK size</span></div>
            <div><strong>GPL-3.0</strong><span>Open-source licence</span></div>
          </div>
        </div>

        <div className="logo-stage reveal visible">
          <div className="glow glow-violet" />
          <div className="glow glow-cyan" />
          <img src={dhunloLogo} alt="Dhunlo Liquid Glass app logo" />
          <div className="now-playing" aria-hidden="true">
            <span className="equalizer"><i /><i /><i /><i /></span>
            <div><strong>Now playing</strong><small>Liquid Glass player</small></div>
            <span className="play-symbol">▶</span>
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow violet">Designed to feel fluid</p>
        <h2>Music first. Interface second.</h2>
        <div className="feature-grid">
          <Feature number="01" title="Liquid Glass player" text="Transparent, blurred surfaces and smooth motion give playback a lighter, more tactile feel." />
          <Feature number="02" title="Background playback" text="Keep listening while the screen is off or while you move through other apps." />
          <Feature number="03" title="Playlists & lyrics" text="Organise the music you return to and follow lyrics without leaving the player." />
          <Feature number="04" title="Stability updates" text="Version 1.0.2 improves screen-off playback, network recovery, track transitions and scrolling." />
        </div>
      </section>

      <section className="split-section reveal">
        <div>
          <p className="eyebrow violet">Open and honest</p>
          <h2>Enhanced, rebranded,<br />and properly credited.</h2>
          <p>Dhunlo is based on the open-source Metrolist project. The Dhunlo release adds its own branding and Liquid Glass player redesign while preserving the upstream licence and attribution.</p>
          <div className="actions compact">
            <a className="text-link" href={LINKS.dhunloSource} target="_blank" rel="noreferrer">Corresponding source →</a>
            <a className="text-link" href={`${LINKS.dhunloRepo}/blob/main/NOTICE.md`} target="_blank" rel="noreferrer">Licence notice →</a>
          </div>
        </div>
        <div className="release-card">
          <span>Latest Android release</span>
          <strong>DHUNLO-v1.0.2-release.apk</strong>
          <dl>
            <div><dt>Version code</dt><dd>158</dd></div>
            <div><dt>Package</dt><dd>com.metrolist.music</dd></div>
            <div><dt>Size</dt><dd>15.08 MB</dd></div>
          </dl>
          <a className="button gradient-button full" href={LINKS.dhunloDownload}>Download for Android</a>
        </div>
      </section>

      <section className="section faq-section">
        <p className="eyebrow violet">Questions</p>
        <h2>Before you install</h2>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <div className="faq" key={question}>
              <button onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
                {question}<span>{open === index ? '−' : '+'}</span>
              </button>
              {open === index && <p>{answer}</p>}
            </div>
          ))}
        </div>
        <div className="actions centered page-end-actions">
          <a className="button ghost" href="/">← Back to home</a>
          <a className="button ghost" href="/nxoff">Explore NxOff →</a>
        </div>
      </section>
    </main>
  );
}

function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404</p>
      <h1>This page went offline.</h1>
      <p>Choose one of the apps instead.</p>
      <div className="actions centered">
        <a className="button gradient-button" href="/#apps">View all apps</a>
        <a className="button ghost" href="/">Back to home</a>
      </div>
    </main>
  );
}

export default function App() {
  const route = currentRoute();
  const genericSlug = route.startsWith('/apps/') ? route.slice('/apps/'.length) : '';
  const genericApp = genericSlug ? findApp(genericSlug) : undefined;
  const isKnownRoute = route === '/' || route === '/nxoff' || route === '/dhunlo' || Boolean(genericApp);

  useEffect(() => {
    document.title =
      route === '/nxoff'
        ? 'NxOff — Offline AI for Android'
        : route === '/dhunlo'
          ? 'DHUNLO — Pure Audio Experience'
          : genericApp
            ? `${genericApp.name} — ${genericApp.tagline}`
            : 'AVIK Apps — Application Showcase';
  }, [route, genericApp]);

  return (
    <div className={`app route-${route === '/' ? 'home' : route.replaceAll('/', '-')}`}>
      <Header route={route} />
      {route === '/' && <Home />}
      {route === '/nxoff' && <NxOff />}
      {route === '/dhunlo' && <Dhunlo />}
      {genericApp && <GenericApp app={genericApp} />}
      {!isKnownRoute && <NotFound />}
      <Footer />
    </div>
  );
}
