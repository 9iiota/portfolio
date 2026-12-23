import Image from 'next/image';
import Box from '@/components/Box';
import LeadTimeChart from '@/components/LeadTimeChart';
import portrait from '@/images/portrait.webp';
import prayerSettings from '@/images/prayer-times-settings.webp';
import prayerTimes from '@/images/prayer-times-popup.webp';
import videoApp from '@/images/quran-video-app.webp';

const email = 'burakkilicnl@gmail.com';
const github = 'https://github.com/9iiota';
const linkedin = 'https://www.linkedin.com/in/burak-kilic-nl/';

// The real menu of the candy shop tool.
const shopMenu = `1. Register orders
2. Create DPD shipping labels
3. Update Google Spreadsheet inventory
4. Update Shopify inventory
5. Update attachments file names
0. Exit
`;

const smallBoxes = [
  {
    name: 'Taxi forecast',
    text: 'Predicts how many green-taxi trips New York will see, from four years of trip records and the weather. Made with a team.',
    facts: ['2025', 'Python', 'Prophet'],
  },
  {
    name: 'Fit+',
    text: 'Admin system for a gym, with separate roles, encrypted records and a log that picks up suspicious sign-ins.',
    facts: ['2023', 'Python', 'SQLite'],
  },
  {
    name: 'CinemaSharp',
    text: 'Cinema booking in the terminal: pick a film, a seat and your snacks.',
    facts: ['2022', 'C#', '.NET'],
  },
];

const history: { years: string; title: string; text: string; link?: string }[] = [
  {
    years: '2023–2024',
    title: 'Junior Mendix developer at Thorix',
    link: 'https://thorix.nl',
    text: 'Built business apps for leave requests, expense claims, project tracking, time registration and QR-code reservations. I wrote the microflows, connected REST APIs and made custom interface components.',
  },
  {
    years: '2023–2024',
    title: 'Founder of CandyVillage',
    text: 'An online shop for halal-certified candy. I did the buying, the bookkeeping and the software.',
  },
  {
    years: '2020',
    title: 'Founder of ikoProxies',
    text: 'Sold proxies to sneaker resellers and ran the Linux servers behind them. My first paying customers.',
  },
  {
    years: '2020–now',
    title: 'Computer science at Rotterdam University of Applied Sciences',
    text: 'Courses in algorithms, operating systems, concurrency, software quality and functional programming.',
  },
];

export default function Home() {
  return (
    <>
      <noscript>
        <style>{'.inside{grid-template-rows:1fr!important;visibility:visible!important}'}</style>
      </noscript>

      <header className="wrap top">
        <span className="name">Burak Kiliç</span>
        <nav aria-label="Contact and CV">
          <a href={`mailto:${email}`}>Email</a>
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href="/resume.pdf">CV</a>
        </nav>
      </header>

      <main>
        <div className="wrap hero">
          <div className="intro">
            <h1>I started coding to understand sneaker bots.</h1>
            <p>
              I’m Burak, a software developer in Rotterdam. In high school I resold sneakers and
              kept losing drops to bots, so I got curious about how they worked. No sneakers in
              these boxes, just what I’ve built since.
            </p>
            <p>
              I’m studying computer science and looking for an internship or a full-time job.
            </p>
          </div>
          <Image
            className="portrait"
            src={portrait}
            alt="Burak smiling from behind a stack of shoeboxes"
            sizes="(max-width: 760px) 75vw, 500px"
            priority
          />
        </div>

        <section className="wrap" aria-labelledby="projects">
          <h2 id="projects" className="hidden">
            Projects
          </h2>
          <ul className="stack">
            <Box
              look="plum"
              name="Qur’an video maker"
              summary="Turns a recitation into a vertical video, timed to the reciter’s voice."
              facts={['2023–now', 'Python', 'Flask', 'MoviePy']}
              code="VIDEO-23"
              startOpen
            >
              <div className="about">
                <p>
                  A desktop app that puts the Arabic, a translation and the verse number on screen
                  at the moment they’re recited. It holds the text and timing of more than 200
                  recitations.
                </p>
                <p>
                  I use it for the TikTok accounts I run. It began as a script in 2023 and grew
                  into an app with a line editor, a render queue and a test suite.
                </p>
                <p>
                  <a href="https://github.com/9iiota/quran-tiktok-generator">Source code</a>
                </p>
              </div>
              <Image
                className="screen"
                src={videoApp}
                alt="The app’s library: a list of recitations on the left, and one surah opened on the right with each line’s start time, Arabic text, English and Dutch translation"
                sizes="(max-width: 900px) 95vw, 760px"
              />
            </Box>

            <Box
              look="clinic"
              name="Predicting delirium"
              summary="Tries to spot delirium in intensive care before the bedside check does."
              facts={['2026', 'Python', 'PyTorch', 'XGBoost']}
              code="ICU-26"
            >
              <div className="about">
                <p>
                  Delirium is common in intensive care and easy to miss between bedside checks. For
                  our capstone, three other students and I trained and tested models on the records
                  of 57,054 stays to catch it sooner.
                </p>
                <p>
                  Of the delirium cases our model caught, just over half were flagged before the
                  first positive check, by a median of 14.7 hours. It scored an AUROC of 0.84.
                </p>
                <p>
                  <a href="https://github.com/Hadyalt/AI_In_Healthcare_Capstone_Project">
                    Source code and results
                  </a>
                </p>
              </div>
              <LeadTimeChart />
            </Box>

            <Box
              look="mint"
              name="Prayer Times"
              summary="Chrome extension that counts down to the next prayer in your city."
              facts={['2025', 'JavaScript', 'Chrome']}
              code="PRAY-25"
            >
              <div className="about">
                <p>
                  The popup has the day’s six times, the icon counts down to the next one, and it
                  can notify you beforehand.
                </p>
                <p>
                  Times come from Diyanet. If that site is down, the extension moves on to a second
                  source, then a third.
                </p>
                <p>
                  <a href="https://chromewebstore.google.com/detail/prayer-times-namaz-vakitl/oimnhapeodnoooifimgnjcbnjoedbiln">
                    Chrome Web Store
                  </a>
                  <a href="https://github.com/9iiota/prayer-times-namaz-vakitleri-extension">
                    Source code
                  </a>
                </p>
              </div>
              <div className="popups">
                <Image
                  src={prayerTimes}
                  alt="The extension’s popup with six times for Rotterdam. The current prayer, Dhuhr at 12:45, is highlighted in blue"
                  sizes="300px"
                />
                <Image
                  src={prayerSettings}
                  alt="The extension’s settings: city, calculation method, Asr method, notification 15 minutes before, and display style"
                  sizes="300px"
                />
              </div>
            </Box>

            <Box
              look="candy"
              name="Candy shop back office"
              summary="Did the admin for every order in my own online candy shop."
              facts={['2024', 'Python', 'Shopify', 'Moneybird']}
              code="CANDY-24"
            >
              <div className="about">
                <p>
                  Every order also had to reach the books, a shipping label and the stock list. This
                  command-line tool took orders from Shopify, made the invoice and payment in
                  Moneybird, created the DPD label and updated the stock in Google Sheets and
                  Shopify.
                </p>
                <p>It saved me hours every week. The code is private, but this is its menu.</p>
              </div>
              <pre className="terminal">{shopMenu}</pre>
            </Box>

            <li>
              <ul className="small-boxes">
                {smallBoxes.map((b) => (
                  <li key={b.name} className="box kraft">
                    <div className="lid" />
                    <div className="front">
                      <h3 className="print">{b.name}</h3>
                      <p>{b.text}</p>
                      <ul className="facts">
                        {b.facts.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </section>

        <div className="floor">
          <div className="wrap columns">
            <section aria-labelledby="history">
              <h2 id="history">Work and school</h2>
              <ol className="history">
                {history.map((h) => (
                  <li key={h.title}>
                    <span className="years">{h.years}</span>
                    <div>
                      <h3>{h.link ? <a href={h.link}>{h.title}</a> : h.title}</h3>
                      <p>{h.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="me">
              <h2 id="me">The rest of me</h2>
              <dl>
                <dt>Tools I know</dt>
                <dd>
                  Mostly Python and JavaScript. Also HTML and CSS, Mendix, SQL, REST APIs, web
                  scraping, Git, Java and some C#.
                </dd>
                <dt>Languages I speak</dt>
                <dd>
                  Dutch and English every day, Turkish well enough for a conversation, and
                  beginner’s Japanese.
                </dd>
                <dt>Away from the keyboard</dt>
                <dd>I lift, read, watch anime and study Japanese.</dd>
              </dl>
            </section>
          </div>

          <section className="wrap" aria-labelledby="contact">
            <div className="box empty">
              <div className="lid" />
              <div className="hole" />
              <div className="front">
                <h2 id="contact" className="print">
                  This one’s still empty
                </h2>
                <div className="offer">
                  <p>
                    I’d like to fill it with an internship or a full-time job. If you have
                    something in mind, email me.
                  </p>
                  <p className="email">
                    <a href={`mailto:${email}`}>{email}</a>
                  </p>
                  <p className="links">
                    <a href="/resume.pdf">CV in English</a>
                    <a href="/resume-nl.pdf" hrefLang="nl">
                      CV in Dutch
                    </a>
                    <a href={github}>GitHub</a>
                    <a href={linkedin}>LinkedIn</a>
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
