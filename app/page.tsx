const phoneHref = 'tel:+18025246135';
const emailHref = 'mailto:info@jeffsmaineseafood.com';
const mapsHref = 'https://www.google.com/maps/search/?api=1&query=Jeff%27s+Maine+Seafood+65+North+Main+Street+Saint+Albans+VT+05478';

const menuGroups = [
  { index: '01', name: 'Lunch', note: 'Seafood favorites, salads, sandwiches, pasta, and midday specials.' },
  { index: '02', name: 'Dinner', note: 'Fresh catch, steaks, chicken, pasta, and thoughtfully prepared entrées.' },
  { index: '03', name: 'Dessert', note: 'A sweet finish, from familiar classics to house selections.' },
  { index: '04', name: 'Drinks', note: 'Cocktails, local brews, and relaxed pours in the Lounge at Jeff’s.' },
  { index: '05', name: 'Wine', note: 'Bottles and glasses selected to meet seafood, steak, and the moment.' },
  { index: '06', name: 'Kids & platters', note: 'Choices for younger guests and seafood platters made for sharing.' },
];

const awards = [
  {
    title: 'Best Restaurant for Business Lunch',
    years: ['2017', '2018', '2019', '2020', '2022', '2024', '2025'],
    sourceLabel: 'View 2025 winners',
    href: 'https://vermontbiz.com/news/2025/may/26/2025-bob-awards-best-business',
  },
  {
    title: 'Best Restaurant for Business Dinner',
    years: ['2018', '2019', '2021', '2023', '2024', '2026'],
    sourceLabel: 'View 2026 winners',
    href: 'https://vermontbiz.com/news/2026/may/18/2026-best-business-vermont-recipients-announced',
  },
  {
    title: 'Best Small/Medium Venue for Meetings & Events',
    years: ['2025'],
    sourceLabel: 'View 2025 winners',
    href: 'https://vermontbiz.com/news/2025/may/26/2025-bob-awards-best-business',
  },
];

const onlineConnections = [
  {
    name: 'Tripadvisor',
    note: 'Read traveler reviews',
    href: 'https://www.tripadvisor.com/Restaurant_Review-g57385-d1968473-Reviews-Jeff_s_Maine_Seafood-Saint_Albans_Vermont.html',
  },
  {
    name: 'Facebook',
    note: 'News & restaurant updates',
    href: 'https://www.facebook.com/jeffsmaineseafood',
  },
  {
    name: 'VermontBiz',
    note: 'See the 2025 winners',
    href: 'https://vermontbiz.com/news/2025/may/26/2025-bob-awards-best-business',
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <a className="skip-link" href="#welcome">Skip to content</a>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true">
          <img src="/media/sesame-tuna.jpg" alt="" />
          <div className="hero-veil" />
        </div>

        <header className="site-header">
          <a className="wordmark" href="#main-content" aria-label="Jeff's Maine Seafood home">
            <span>Jeff&apos;s</span>
            <small>Maine Seafood</small>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#menus">Menus</a>
            <a href="#story">Our story</a>
            <a href="#spaces">The restaurant</a>
            <a href="#visit">Visit</a>
          </nav>

          <a className="header-cta" href={phoneHref}>Reserve by phone</a>

          <details className="mobile-menu">
            <summary>Menu</summary>
            <nav aria-label="Mobile navigation">
              <a href="#menus"><span>01</span> Menus</a>
              <a href="#story"><span>02</span> Our story</a>
              <a href="#spaces"><span>03</span> The restaurant</a>
              <a href="#visit"><span>04</span> Visit</a>
              <a href={phoneHref}><span>05</span> Reserve by phone</a>
            </nav>
          </details>
        </header>

        <p className="hero-location">65 North Main · Saint Albans, Vermont</p>

        <div className="hero-copy">
          <p className="eyebrow eyebrow-light">From the coast to Taylor Park</p>
          <h1 id="hero-title">Ocean fresh.<br />Vermont rooted.</h1>
          <p className="hero-intro">
            Fresh seafood, steaks, pasta, and local ingredients—served in the heart of historic downtown Saint Albans.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#menus">Explore the menus</a>
            <a className="text-link text-link-light" href={phoneHref}>Call (802) 524-6135 <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="hero-hours" aria-label="Restaurant hours">
          <span>Tuesday—Saturday</span>
          <strong>11:00 AM—8:30 PM</strong>
        </div>
        <a className="hero-scroll" href="#welcome" aria-label="Scroll to restaurant introduction">Scroll <span aria-hidden="true">↓</span></a>
      </section>

      <section className="welcome section-pad" id="welcome">
        <div>
          <p className="eyebrow">A Saint Albans institution</p>
          <h2>A welcoming table,<br />set for every palate.</h2>
        </div>
        <div className="welcome-copy">
          <p>What began as a roadside seafood truck grew into a downtown gathering place known for fresh catch, warm service, and an easygoing dining room beside Taylor Park.</p>
          <a className="text-link" href="#story">Meet Jeff&apos;s <span aria-hidden="true">↘</span></a>
        </div>
        <div className="welcome-proof" aria-label="Restaurant facts">
          <div><strong>1979</strong><span>The story begins</span></div>
          <div><strong>Local</strong><span>Farms & vendors</span></div>
          <div><strong>Lunch</strong><span>Through dinner</span></div>
        </div>
      </section>

      <section className="menu-section section-pad" id="menus">
        <div className="section-heading section-heading-light">
          <div>
            <p className="eyebrow eyebrow-light">Lunch, dinner & the lounge</p>
            <h2>Come hungry.<br />Choose slowly.</h2>
          </div>
          <div className="section-heading-copy">
            <p>Seafood may lead the menu, but it is only the beginning. Jeff&apos;s serves steaks, chicken, pasta, salads, and nightly specials, with local ingredients whenever possible.</p>
            <p className="menu-note">Selections and prices change with season and availability. Call for today&apos;s menu and nightly specials.</p>
          </div>
        </div>

        <div className="menu-layout">
          <div className="menu-ledger">
            {menuGroups.map((item) => (
              <article className="menu-row" key={item.name}>
                <span className="menu-row-index">{item.index}</span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.note}</p>
                </div>
                <span className="menu-row-mark" aria-hidden="true">✦</span>
              </article>
            ))}
          </div>

          <aside className="menu-media">
            <img src="/media/shrimp-scampi.jpg" alt="Shrimp scampi served over pasta at Jeff's Maine Seafood." />
            <div className="menu-media-caption">
              <span>From the kitchen</span>
              <p>Fresh seafood and familiar favorites, prepared to order.</p>
            </div>
            <a className="button button-coral" href={phoneHref}>Ask about today&apos;s menu</a>
          </aside>
        </div>
      </section>

      <section className="story-section section-pad" id="story">
        <div className="story-media">
          <img src="/media/restaurant-exterior.jpg" alt="Jeff's restaurant storefront on North Main Street in downtown Saint Albans." />
          <span className="story-stamp">Downtown<br />Saint Albans</span>
        </div>

        <div className="story-copy">
          <p className="eyebrow">Since the first fresh catch</p>
          <h2>From a roadside truck to a downtown landmark.</h2>
          <p className="story-lede">Jeff&apos;s began in 1979 as a seafood truck selling fresh catch three times a week. Demand led to a market and deli, then to the restaurant at 65 North Main Street in 1989.</p>
          <p>James and Kelli Jehle, who joined the Jeff&apos;s team in 2018, purchased the restaurant in 2025. They carry its next chapter forward after Katie Walsh&apos;s decade of ownership, keeping the focus on thoughtful food and warm local service.</p>

          <div className="history-line" aria-label="Jeff's Maine Seafood timeline">
            <div><strong>1979</strong><span>Roadside seafood truck</span></div>
            <div><strong>1989</strong><span>Restaurant opens here</span></div>
            <div><strong>2015</strong><span>Katie takes the helm</span></div>
            <div><strong>2025</strong><span>James & Kelli take the helm</span></div>
          </div>
        </div>
      </section>

      <section className="private-section" aria-labelledby="private-title">
        <img src="/media/lounge.jpg" alt="The brick-walled Lounge at Jeff's with its bar and gathering tables." />
        <div className="private-veil" />
        <div className="private-copy">
          <p className="eyebrow eyebrow-light">Gather at Jeff&apos;s</p>
          <h2 id="private-title">Dinner for two.<br />A room for fourteen.<br />Or the whole affair.</h2>
          <p>The Lounge, group dining, and full-service catering give every kind of gathering a place at the table—from a simple luncheon to a special celebration.</p>
          <a className="button button-light" href={phoneHref}>Plan it with us</a>
        </div>
      </section>

      <section className="spaces-section section-pad" id="spaces">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Inside Jeff&apos;s</p>
            <h2>A room for the<br />way you&apos;re dining.</h2>
          </div>
          <div className="section-heading-copy">
            <p>Lunch near the windows. Dinner beneath warm lights. A cocktail against old brick. Jeff&apos;s can feel easygoing or occasion-worthy—often at the same table.</p>
          </div>
        </div>

        <div className="space-grid">
          <figure className="space-card space-card-wide">
            <img src="/media/dining-room.jpg" alt="The warm main dining room with wooden booths and tables." />
            <figcaption><span>01</span>Main dining room</figcaption>
          </figure>
          <figure className="space-card space-card-food">
            <img src="/media/sesame-tuna.jpg" alt="Sesame-crusted tuna with broccoli and lemon." />
            <figcaption><span>02</span>From the kitchen</figcaption>
          </figure>
          <figure className="space-card space-card-lounge">
            <img src="/media/lounge.jpg" alt="The Lounge at Jeff's, framed by historic brick walls." />
            <figcaption><span>03</span>The Lounge</figcaption>
          </figure>
        </div>
      </section>

      <section className="recognition-section section-pad" id="recognition" aria-labelledby="recognition-title">
        <div className="recognition-intro">
          <h2 id="recognition-title">Recognized in Vermont. Recommended by travelers.</h2>
          <p>VermontBiz readers have recognized Jeff&apos;s for business lunches, dinners, and gatherings across Franklin, Grand Isle, and Addison counties.</p>
        </div>

        <div className="award-ledger" aria-label="VermontBiz Best of Business awards">
          <div className="award-ledger-header" aria-hidden="true">
            <span>VermontBiz Best of Business</span>
            <span>Winning years</span>
            <span>Results</span>
          </div>
          {awards.map((award) => (
            <a className="award-row" href={award.href} target="_blank" rel="noreferrer" key={award.title}>
              <strong>{award.title}</strong>
              <span className="award-years">{award.years.join(' · ')}</span>
              <span className="award-source">{award.sourceLabel}</span>
            </a>
          ))}
        </div>

        <nav className="recognition-connections" aria-label="Find Jeff's Maine Seafood online">
          <p>Stay connected</p>
          {onlineConnections.map((connection) => (
            <a href={connection.href} target="_blank" rel="noreferrer" key={connection.name}>
              <strong>{connection.name}</strong>
              <span>{connection.note}</span>
            </a>
          ))}
        </nav>
      </section>

      <section className="visit-section section-pad" id="visit">
        <div className="visit-heading">
          <p className="eyebrow eyebrow-light">Come to the green</p>
          <h2>Your table<br />is waiting.</h2>
        </div>

        <div className="visit-grid">
          <div>
            <p className="visit-label">Reservations</p>
            <a className="visit-primary" href={phoneHref}>(802) 524-6135</a>
            <p>Please call the restaurant to reserve. Reservation requests are not accepted by email.</p>
          </div>
          <div>
            <p className="visit-label">Hours</p>
            <p><strong>Tuesday—Saturday</strong><br />11:00 AM—8:30 PM<br /><span>Limited menu 3:00—4:00 PM</span><br /><span>Lounge 4:00 PM—close</span></p>
            <p><strong>Sunday & Monday</strong><br />Closed</p>
          </div>
          <div>
            <p className="visit-label">Find us</p>
            <address>65 North Main Street<br />Saint Albans, Vermont 05478<br />Beside Taylor Park</address>
            <a className="text-link text-link-light" href={mapsHref} target="_blank" rel="noreferrer">Open directions <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="visit-actions">
          <a className="button button-light" href={phoneHref}>Reserve by phone</a>
          <a className="button button-outline" href={emailHref}>Email the restaurant</a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <img src="/brand/jeffs-logo.png" alt="Jeff's Maine Seafood" />
          <p>Fresh catch, local care, and a place at the table in historic downtown Saint Albans.</p>
        </div>

        <div className="footer-links">
          <div>
            <p className="visit-label">Explore</p>
            <a href="#menus">Menus</a>
            <a href="#story">Our story</a>
            <a href="#spaces">The restaurant</a>
            <a href="#visit">Visit</a>
          </div>
          <div>
            <p className="visit-label">Connect</p>
            <a href={phoneHref}>(802) 524-6135</a>
            <a href={emailHref}>Email us</a>
            <a href="https://www.facebook.com/jeffsmaineseafood" target="_blank" rel="noreferrer">Facebook ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Jeff&apos;s Maine Seafood</span>
          <span>Saint Albans, Vermont</span>
          <span>Gift cards available by phone or in person</span>
        </div>
      </footer>

      <nav className="mobile-actions" aria-label="Quick actions">
        <a href={phoneHref}>Call & reserve</a>
        <a href={mapsHref} target="_blank" rel="noreferrer">Directions</a>
      </nav>
    </main>
  );
}
