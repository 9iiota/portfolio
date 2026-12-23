import Image from 'next/image';
import LeadTimeChart from '@/components/LeadTimeChart';
import portrait from '@/images/portrait.webp';
import prayerTimes from '@/images/prayer-times-popup.webp';
import prayerSettings from '@/images/prayer-times-settings.webp';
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

const smallerProjects = [
  {
    name: 'Taxi demand forecast',
    text: 'Predicts how many green-taxi trips New York will see, using four years of trip records and the weather. Team project in Python, 2025.',
  },
  {
    name: 'Fit+',
    text: 'Admin system for a gym, with separate roles, encrypted records and a log that picks up suspicious sign-ins. Python and SQLite, 2023.',
  },
  {
    name: 'CinemaSharp',
    text: 'Cinema booking in the terminal: pick a film, a seat and your snacks. C#, 2022.',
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
      <div className="hero">
        <header className="wrap top">
          <span className="name">Burak Kiliç</span>
          <nav aria-label="Contact and CV">
            <a href={`mailto:${email}`}>Email</a>
            <a href={github}>GitHub</a>
            <a href={linkedin}>LinkedIn</a>
            <a href="/resume.pdf">CV</a>
          </nav>
        </header>

        <div className="wrap intro">
          <h1>I started coding to understand sneaker bots and ended up studying it full-time.</h1>
          <p>
            I’m Burak, a software developer in Rotterdam. I’m open to internships and full-time
            jobs.
          </p>
          <p>
            In high school I resold sneakers and kept losing drops to bots, so I got curious about
            how they worked. That led me to Python, then to a small proxy business, a candy shop
            that ran on my own software, and the computer science degree I’m doing now.
          </p>
        </div>

        <Image
          className="portrait"
          src={portrait}
          alt="Burak smiling, with dark curly hair, a beard and a black shirt"
          sizes="(max-width: 760px) 90vw, 40vw"
          priority
        />
      </div>

      <main>
        <h2 className="hidden">Projects</h2>

        <article className="project plum">
          <div className="wrap wide">
            <h3>Qur’an video maker</h3>
            <div className="about">
              <p>
                A desktop app that turns a recitation into a vertical video, with the Arabic, a
                translation and the verse number timed to the reciter’s voice. It holds the text
                and timing of more than 200 recitations.
              </p>
              <p>
                I use it for the TikTok accounts I run. It began as a script in 2023 and grew into
                an app with a line editor, a render queue and a test suite.
              </p>
              <p className="made">Python, Flask, MoviePy, 2023 to now</p>
              <p>
                <a href="https://github.com/9iiota/quran-tiktok-generator">Source code</a>
              </p>
            </div>
            <Image
              className="screen"
              src={videoApp}
              alt="The app’s library: a list of recitations on the left, and one surah opened on the right with each line’s start time, Arabic text, English and Dutch translation"
              sizes="(max-width: 760px) 800px, (max-width: 1216px) 100vw, 1136px"
            />
          </div>
        </article>

        <article className="project">
          <div className="wrap wide">
            <h3>Predicting delirium in intensive care</h3>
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
              <p className="made">Python, PyTorch, XGBoost, scikit-learn, 2026</p>
              <p>
                <a href="https://github.com/Hadyalt/AI_In_Healthcare_Capstone_Project">
                  Source code and results
                </a>
              </p>
            </div>
            <LeadTimeChart />
          </div>
        </article>

        <article className="project mint">
          <div className="wrap beside">
            <div className="about">
              <h3>Prayer Times</h3>
              <p>
                A Chrome extension with the day’s prayer times for your city. Its icon counts down
                to the next one, and it can notify you beforehand.
              </p>
              <p>
                Times come from Diyanet. If that site is down, the extension moves on to a second
                source, then a third.
              </p>
              <p className="made">JavaScript, 2025</p>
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
          </div>
        </article>

        <article className="project candy">
          <div className="wrap beside">
            <div className="about">
              <h3>Back office for a candy shop</h3>
              <p>
                Every order in my shop also had to reach the books, a shipping label and the stock
                list. I wrote a command-line tool that took orders from Shopify, made the invoice
                and payment in Moneybird, created the DPD label and updated the stock in Google
                Sheets and Shopify.
              </p>
              <p>It saved me hours every week.</p>
              <p className="made">Python, pytest, 2024. The code is private.</p>
            </div>
            <pre className="terminal">{shopMenu}</pre>
          </div>
        </article>

        <section className="wrap plain" aria-labelledby="smaller">
          <h2 id="smaller">Smaller university projects</h2>
          <ul>
            {smallerProjects.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap plain" aria-labelledby="history">
          <h2 id="history">Work and school</h2>
          <ol>
            {history.map((h) => (
              <li key={h.title}>
                <h3>{h.link ? <a href={h.link}>{h.title}</a> : h.title}</h3>
                <p className="years">{h.years}</p>
                <p>{h.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap plain" aria-labelledby="me">
          <h2 id="me">The rest of me</h2>
          <ul>
            <li>
              <h3>Tools I know</h3>
              <p>
                Mostly Python and JavaScript. Also HTML and CSS, Mendix, SQL, REST APIs, web
                scraping, Git, Java and some C#.
              </p>
            </li>
            <li>
              <h3>Languages I speak</h3>
              <p>
                Dutch and English every day, Turkish well enough for a conversation, and beginner’s
                Japanese.
              </p>
            </li>
            <li>
              <h3>Away from the keyboard</h3>
              <p>I lift, read, watch anime and study Japanese.</p>
            </li>
          </ul>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <h2>Want to work together?</h2>
          <p className="email">
            <a href={`mailto:${email}`}>{email}</a>
          </p>
          <p className="links">
            <a href="/resume.pdf">CV in English (PDF)</a>
            <a href="/resume-nl.pdf" hrefLang="nl">
              CV in Dutch (PDF)
            </a>
            <a href={github}>GitHub</a>
            <a href={linkedin}>LinkedIn</a>
          </p>
        </div>
      </footer>
    </>
  );
}
