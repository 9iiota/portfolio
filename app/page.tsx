import Image from 'next/image';
import Clockwork from '@/components/Clockwork';
import Dial, { radii } from '@/components/Dial';
import Drop from '@/components/Drop';
import LeadTimeChart from '@/components/LeadTimeChart';
import { RotterdamTime, Verse } from '@/components/Live';
import prayerSettings from '@/images/prayer-times-settings.webp';
import prayerTimes from '@/images/prayer-times-popup.webp';
import videoApp from '@/images/quran-video-app.webp';

const email = 'burakkilicnl@gmail.com';
const github = 'https://github.com/9iiota';
const linkedin = 'https://www.linkedin.com/in/burak-kilic-nl/';

const rings = [
  { id: 'bots', turn: '1 second', what: 'Sneaker bots, where it started', colour: 'peach' },
  { id: 'video', turn: '45 seconds', what: 'Qur’an video maker', colour: 'orange' },
  { id: 'prayer', turn: '1 day', what: 'Prayer Times extension', colour: 'navy' },
  { id: 'delirium', turn: '5 days', what: 'Predicting delirium', colour: 'green' },
  { id: 'candy', turn: '1 week', what: 'Candy shop back office', colour: 'stripes' },
  { id: 'history', turn: '8 years', what: 'Work, school and the rest', colour: 'red' },
];

// The real menu of the candy shop tool.
const shopMenu = `1. Register orders
2. Create DPD shipping labels
3. Update Google Spreadsheet inventory
4. Update Shopify inventory
5. Update attachments file names
0. Exit
`;

const history: { years: string; title: string; text: string; link?: string }[] = [
  {
    years: '2020–now',
    title: 'Computer science at Rotterdam University of Applied Sciences',
    text: 'Courses in algorithms, operating systems, concurrency, software quality and functional programming.',
  },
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
];

function Turn({ id, radius, turn, name, children }: {
  id: string;
  radius: number;
  turn: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-radius={radius} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>
        <span className="turn">{turn}</span> <span className="project">{name}</span>
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header>
        <span className="name">Burak Kiliç</span>
        <nav aria-label="Contact and CV">
          <a href={`mailto:${email}`}>Email</a>
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href="/resume.pdf">CV</a>
        </nav>
      </header>

      <main>
        <div className="story">
          <div className="hero" data-radius={radii.years}>
            <div id="intro">
              <h1>I build things that have to be on time.</h1>
              <p>
                I’m Burak, a software developer and computer science student in Rotterdam. I’m
                looking for an internship or a full-time job.
              </p>
            </div>
            <p>
              The dial is six clocks in one. Each goes round at the pace of something I’ve worked
              on, all in real time.
            </p>
            <ul className="legend">
              {rings.map((r) => (
                <li key={r.id}>
                  <a href={`#${r.id}`}>
                    <span className={`dot ${r.colour}`} />
                    <span className="turn">{r.turn}</span>
                    <span className="what">{r.what}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Turn id="bots" radius={radii.second} turn="One second" name="Sneaker bots, where it started">
            <p>
              In high school I resold sneakers and kept losing drops to bots, so I got curious about
              how they worked. That led me to Python, then to a small proxy business, and then to
              everything below.
            </p>
            <p>This is what I was up against. The bot is one line of code, running on this page:</p>
            <pre className="code">new MutationObserver(buy).observe(drop, {'{ attributes: true }'});</pre>
            <Drop />
          </Turn>

          <Turn id="video" radius={radii.recitation} turn="45 seconds" name="Qur’an video maker">
            <p>
              A desktop app that turns a recitation into a vertical video, with the Arabic, a
              translation and the verse number on screen at the moment they’re recited.
            </p>
            <p>
              The ring is one recitation of Surah Al-Ma’un, split where the app starts each of its
              seven verses. This is the one under the hand:
            </p>
            <Verse />
            <p>
              The app holds the text and timing of more than 200 recitations, and I use it for the
              TikTok accounts I run. It began as a script in 2023 and now has a line editor, a
              render queue and a test suite.
            </p>
            <p className="facts">Python, Flask and MoviePy, 2023 to now</p>
            <p className="links">
              <a href="https://github.com/9iiota/quran-tiktok-generator">Source code</a>
            </p>
            <Image
              className="screen"
              src={videoApp}
              alt="The app’s library: a list of recitations on the left, and one surah opened on the right with each line’s start time, Arabic text, English and Dutch translation"
              sizes="(max-width: 900px) 95vw, 620px"
            />
          </Turn>

          <Turn id="prayer" radius={radii.day} turn="One day" name="Prayer Times">
            <p>
              A Chrome extension with the day’s six times for your city. The icon counts down to the
              next one, and it can notify you beforehand.
            </p>
            <p>
              The marks on the ring are Rotterdam’s times in late December.
              <RotterdamTime />
            </p>
            <p>
              Times come from Diyanet. If that site is down, the extension moves on to a second
              source, then a third.
            </p>
            <p className="facts">JavaScript, 2025</p>
            <p className="links">
              <a href="https://chromewebstore.google.com/detail/prayer-times-namaz-vakitl/oimnhapeodnoooifimgnjcbnjoedbiln">
                Chrome Web Store
              </a>
              <a href="https://github.com/9iiota/prayer-times-namaz-vakitleri-extension">Source code</a>
            </p>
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
          </Turn>

          <Turn id="delirium" radius={radii.days} turn="Five days" name="Predicting delirium">
            <p>
              Delirium is common in intensive care and easy to miss between bedside checks. For our
              capstone, three other students and I trained and tested models on the records of
              57,054 stays to catch it sooner.
            </p>
            <p>
              Of the delirium cases our model caught, just over half were flagged before the first
              positive check, by a median of 14.7 hours. It scored an AUROC of 0.84. The ring is
              this chart, bent into a circle.
            </p>
            <LeadTimeChart />
            <p className="facts">Python, PyTorch, XGBoost and scikit-learn, 2026</p>
            <p className="links">
              <a href="https://github.com/Hadyalt/AI_In_Healthcare_Capstone_Project">
                Source code and results
              </a>
            </p>
          </Turn>

          <Turn id="candy" radius={radii.week} turn="One week" name="Candy shop back office">
            <p>
              I ran an online candy shop, and every order also had to reach the books, a shipping
              label and the stock list. This command-line tool took orders from Shopify, made the
              invoice and payment in Moneybird, created the DPD label and updated the stock in
              Google Sheets and Shopify.
            </p>
            <p>It saved me hours every week. The code is private, but this is its menu:</p>
            <pre className="terminal">{shopMenu}</pre>
            <p className="facts">Python and pytest, 2024</p>
          </Turn>

          <Turn id="history" radius={radii.years} turn="Eight years" name="Work and school">
            <ol className="history">
              {history.map((h) => (
                <li key={h.title}>
                  <h3>{h.link ? <a href={h.link}>{h.title}</a> : h.title}</h3>
                  <p className="facts">{h.years}</p>
                  <p>{h.text}</p>
                </li>
              ))}
            </ol>

            <h3 className="part">Smaller university projects</h3>
            <dl>
              <dt>Taxi forecast</dt>
              <dd>
                Predicts how many green-taxi trips New York will see, from four years of trip
                records and the weather. Team project in Python, 2025.
              </dd>
              <dt>Fit+</dt>
              <dd>
                Admin system for a gym, with separate roles, encrypted records and a log that picks
                up suspicious sign-ins. Python and SQLite, 2023.
              </dd>
              <dt>CinemaSharp</dt>
              <dd>Cinema booking in the terminal: pick a film, a seat and your snacks. C#, 2022.</dd>
            </dl>

            <h3 className="part">The rest of me</h3>
            <dl>
              <dt>Tools I know</dt>
              <dd>
                Mostly Python and JavaScript. Also HTML and CSS, Mendix, SQL, REST APIs, web
                scraping, Git, Java and some C#.
              </dd>
              <dt>Languages I speak</dt>
              <dd>
                Dutch and English every day, Turkish well enough for a conversation, and beginner’s
                Japanese.
              </dd>
              <dt>Away from the keyboard</dt>
              <dd>I lift, read, watch anime and study Japanese.</dd>
            </dl>
          </Turn>

          <section id="contact" aria-labelledby="contact-title">
            <h2 id="contact-title" className="turn">
              2027 is still open
            </h2>
            <p>
              It’s the one empty piece on the outer ring. I’d like to fill it with an internship or
              a full-time job, so if you have something in mind, email me.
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
          </section>
        </div>

        <Dial />
      </main>
      <Clockwork />
    </>
  );
}
