import CompanyPanel from '@/components/CompanyPanel';
import RiskChart from '@/components/RiskChart';
import Shots from '@/components/Shots';
import { AgroLinkArt, EcoArt } from '@/components/Art';
import TopBar from '@/components/TopBar';
import { links, person } from '@/data/site';

const ffcAnswers = [
  ['Is it growing?', 'Revenue was PKR 432 billion in 2025. That is 16% more than in 2024, and almost four times 2022.'],
  ['Does it keep what it earns?', 'It kept 17.0% of its revenue as profit in 2025, down from 18.6% in 2023.'],
  ['Is it winning customers?', 'Its share of the DAP market went from 39.9% to 62.4% in one year. Its urea share fell from 44.7% to 42.9%.'],
  ['What should you be careful about?', 'A merger made the company bigger, so not all of this growth comes from its old business.'],
];

const skills = [
  { name: 'Power BI', level: 'Advanced', can: 'Data models, DAX measures and KPI pages.', used: 'Fauji Fertilizer, chip companies' },
  { name: 'Excel', level: 'Advanced', can: 'Pivot tables, Power Query, lookups and dashboards.', used: 'Chip companies' },
  { name: 'SQL', level: 'Intermediate', can: 'Table design, joins, views, stored procedures and window functions, in PostgreSQL and SQL Server.', used: 'All projects with a database' },
  { name: 'Python', level: 'Intermediate', can: 'Collecting and cleaning data with pandas, and loading it into a database.', used: 'Fauji Fertilizer, chip companies' },
  { name: 'C#', level: 'Intermediate', can: 'Desktop apps on top of a database.', used: 'RetailIQ, AgroLink' },
];

export default function HomePage() {
  return (
    <>
      <TopBar />

      <main id="main-content">
        <section className="hero" aria-label="Introduction">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="open"><span aria-hidden="true">✓</span>Open to internships and freelance work</p>
              <h1>Hi, I’m <span>Zain Hassan</span></h1>
              <p className="role">Aspiring financial analyst</p>
              <p className="lead">I turn company numbers into answers. I study Business Data Analytics at UET Lahore, and I build reports with Power BI, SQL, Python and Excel.</p>
              <div className="actions">
                <a className="button white" href="#projects">See my projects</a>
                <a className="button line" href={person.cv} download>Download my CV</a>
              </div>
            </div>
            <CompanyPanel />
          </div>
          <svg className="wave" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30C360 -6 760 8 1080 26C1240 34 1360 28 1440 12V48H0Z" /></svg>
        </section>

        <section id="projects" className="band pale" aria-labelledby="projects-title">
          <div className="wrap heading">
            <h2 id="projects-title">My <em>Projects</em></h2>
            <p>Each project starts with a question about a company or a shop.</p>
          </div>
          <article className="wrap card" aria-labelledby="ffc">
            <div className="split">
              <div>
                <h3 id="ffc"><span>Fauji Fertilizer.</span> Is it growing, or just getting bigger?</h3>
                <dl className="answers">
                  {ffcAnswers.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}
                </dl>
              </div>
              <div>
                <Shots
                  shots={[
                    { src: '/work/ffc-operations.webp', width: 1732, height: 1080, name: 'Fertilizer sales', alt: 'Power BI page with Fauji Fertilizer urea and DAP sales, growth by product and market share for 2024 and 2025.' },
                    { src: '/work/ffc-financial.webp', width: 872, height: 412, name: 'Revenue and profit', alt: 'Power BI page with revenue of PKR 432.41 billion, net profit of 73.56 billion, net margin of 17.01% and EPS of 51.69 for 2025.' },
                  ]}
                />
                <p className="how">I cleaned the company’s published results in Python, stored them in PostgreSQL, and built four Power BI pages.</p>
                <p className="links"><a href={links.ffc}>See the project on GitHub</a><a href={links.ffcData}>See the data and its sources</a></p>
              </div>
            </div>
          </article>

          <article className="wrap card dark" aria-labelledby="chips">
            <div className="split chart-first">
              <RiskChart />
              <div>
                <h3 id="chips"><span>Five chip companies.</span> Same risk, very different reward</h3>
                <p>NVIDIA and AMD prices moved about the same amount, with volatility near 52%. NVIDIA returned 70% a year and AMD returned 18%.</p>
                <p>Broadcom moved less than both, and still returned 56% a year.</p>
                <p className="how">I collected 6,275 daily prices and five years of company results, wrote the return and risk calculations in SQL, and compared the companies in Power BI.</p>
                <p className="links"><a href={links.chips}>See the project on GitHub</a><a href={links.chipsSql}>See the SQL</a></p>
              </div>
            </div>
          </article>

          <article className="wrap card" aria-labelledby="retailiq">
            <div className="split">
              <div>
                <h3 id="retailiq"><span>RetailIQ.</span> What should a small shop order next?</h3>
                <p>A Windows app that I built with three classmates in our third semester. It makes the bills, watches the stock, and forecasts sales for the next 14 days.</p>
                <p>Give it a budget, and it finds the order with the best expected profit.</p>
                <p className="how">Built with C#, .NET and PostgreSQL.</p>
                <p className="links"><a href={links.retailiq}>Open the website and download the app</a></p>
              </div>
              <Shots
                note="The screens show demo data."
                shots={[
                  { src: '/work/retailiq-forecast.webp', width: 1600, height: 852, name: 'Forecast', alt: 'RetailIQ screen with a sales forecast for the next 14 days.' },
                  { src: '/work/retailiq-budget.webp', width: 1600, height: 852, name: 'Budget', alt: 'RetailIQ screen that suggests what to buy with a budget of Rs. 20,000.' },
                  { src: '/work/retailiq-dashboard.webp', width: 1600, height: 852, name: 'Dashboard', alt: 'RetailIQ dashboard with sales, profit, sales trend and sales by category.' },
                  { src: '/work/retailiq-billing.webp', width: 1600, height: 852, name: 'Billing', alt: 'RetailIQ billing screen with three products in the cart.' },
                ]}
              />
            </div>
          </article>

          <article className="wrap card" aria-labelledby="sql">
            <div className="split code-first">
              <figure className="code">
                <figcaption>One query from the hotel booking project</figcaption>
                <pre tabIndex={0}><code>{`SELECT
  b.booking_id,
  b.market_segment,
  b.adr,
  RANK() OVER (
    PARTITION BY b.market_segment
    ORDER BY b.adr DESC
  ) AS adr_rank_within_segment
FROM bookings b
ORDER BY b.market_segment,
  b.adr DESC;`}</code></pre>
              </figure>
              <div>
                <h3 id="sql"><span>SQL challenge.</span> Ten databases from zero</h3>
                <p>Six are finished: online store, library, payroll, hospital, hotel booking and social media.</p>
                <p>Each one starts with empty tables and ends with subqueries, joins and window functions.</p>
                <p className="links"><a href={links.sql}>Read the queries on GitHub</a></p>
              </div>
            </div>
          </article>

          <div className="wrap pair">
            <article className="small-card"><AgroLinkArt /><div><h3>AgroLink</h3><p>A desktop app that connects farmers directly with buyers. Second semester, with C# and SQL Server.</p></div></article>
            <article className="small-card"><EcoArt /><div><h3>Eco Packaging Hub</h3><p>A website for eco-friendly packaging products. First semester, with HTML, CSS, JavaScript and Python.</p></div></article>
          </div>
        </section>

        <section id="skills" className="band white" aria-labelledby="skills-title">
          <div className="wrap">
            <div className="heading"><h2 id="skills-title">My <em>Skills</em></h2><p>The tools I use, and the projects where I used them.</p></div>
            <ul className="skills">
              {skills.map(s => (
                <li key={s.name}>
                  <h3>{s.name}<span>{s.level}</span></h3>
                  <p>{s.can}</p>
                  <p className="used">Used in: {s.used}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="band pale" aria-labelledby="about-title">
          <div className="wrap heading">
            <h2 id="about-title">About <em>Me</em></h2>
          </div>
          <div className="wrap about">
            <div className="profile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/zain-hassan.jpg" width="716" height="716" alt="Zain Hassan" loading="lazy" />
              <p className="profile-name">Zain Hassan</p>
              <p>I analyze company results and market data to show how a business is growing, what it earns and where the risks are. I take each project from raw data to a clear report.</p>
              <a className="button blue" href={person.cv} download>Download my CV</a>
            </div>
            <div className="history">
              <h3>Experience</h3>
              <div className="entry">
                <p><b>Computer Science Instructor</b><span>2023 to 2025</span></p>
                <p>Unique Academy of Science &amp; Arts, Mailsi. I taught programming basics, MS Office and problem solving to Grade 9 and 10, in a class of more than 30 students.</p>
              </div>
              <h3>Education</h3>
              <div className="entry">
                <p><b>BS Business Data Analytics</b><span>2025 to 2029</span></p>
                <p>University of Engineering and Technology (UET), Lahore. CGPA 3.48 out of 4.00.</p>
              </div>
              <div className="entry">
                <p><b>Intermediate in Computer Science (ICS)</b><span>2023 to 2025</span></p>
                <p>BISE Multan. 1000 out of 1200 marks.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="band white" aria-labelledby="contact-title">
          <div className="wrap heading">
            <h2 id="contact-title">Let’s Work <em>Together</em></h2>
            <p>Have numbers that need an answer? Write to me about an internship, a job or a freelance project.</p>
          </div>
          <div className="wrap split contact">
            <div>
              <h3>I can help with</h3>
              <ul className="help">
                <li>A Power BI or Excel report with the numbers you choose</li>
                <li>Messy data cleaned, with a list of the problems I found</li>
                <li>A database with tables, queries and checks</li>
              </ul>
              <address>
                <a href={`mailto:${person.email}`}>{person.email}</a>
                <a href={person.whatsapp}>WhatsApp</a>
                <a href={person.linkedin}>LinkedIn</a>
                <a href={person.github}>GitHub</a>
              </address>
            </div>
            <form action={`https://formsubmit.co/${person.email}`} method="POST">
              <input type="hidden" name="_subject" value="New message from the portfolio" />
              <input type="hidden" name="_template" value="table" />
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="honey" aria-hidden="true" />
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" autoComplete="name" maxLength={100} required />
              <label htmlFor="contact-email">Your email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={5} minLength={10} maxLength={5000} required />
              <button type="submit" className="button blue">Send message</button>
              <p className="note">The form sends your message to my inbox through FormSubmit, which may ask you to pass a spam check.</p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap"><p>© 2026 Zain Hassan</p><p>My projects are for learning. They are not investment advice.</p></div>
      </footer>
    </>
  );
}
