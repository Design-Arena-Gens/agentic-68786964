import Image from "next/image";

const projects = [
  {
    title: "Atlas Finance Dashboard",
    description:
      "A data-rich command center for finance teams to track health metrics in real time.",
    year: "2024"
  },
  {
    title: "Northwind Travel App",
    description:
      "An end-to-end travel planner with collaborative itinerary editing and smart recommendations.",
    year: "2023"
  },
  {
    title: "Hearth Smart Home",
    description:
      "A modular interface that unifies lighting, energy, and security experiences into one system.",
    year: "2022"
  }
];

const skills = [
  "Product Strategy",
  "Design Systems",
  "User Research",
  "Prototyping",
  "Design Engineering",
  "Interface Design"
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">Digital Product Designer</p>
          <h1>
            I shape thoughtful experiences for products that balance craft with
            impact.
          </h1>
          <p className="lead">
            I’m Jordan Smith–a designer, developer, and perpetual tinkerer. For
            the past decade I’ve helped startups and global brands alike launch
            ambitious ideas with clarity and care.
          </p>
          <div className="hero__cta">
            <a className="button" href="#work">
              View Selected Work
            </a>
            <a className="button button--ghost" href="#contact">
              Let’s collaborate
            </a>
          </div>
        </div>
        <div className="hero__image">
          <Image
            src="/portrait.svg"
            alt="Portrait of Jordan Smith"
            width={420}
            height={520}
            priority
          />
        </div>
      </section>
      <section className="about" id="about">
        <div>
          <h2>Bringing clarity to complex systems</h2>
          <p>
            I uncover insight through research, orchestrate cross-functional
            teams, and prototype relentlessly. My process pairs narrative-driven
            storytelling with systems thinking to deliver products people trust.
          </p>
          <p>
            Outside of work, you’ll find me exploring analog photography,
            mentoring emerging designers, or experimenting with creative coding
            installations.
          </p>
        </div>
        <div className="about__timeline">
          <h3>Latest roles</h3>
          <ul>
            <li>
              <span>2022 — Present</span>
              <div>
                <strong>Principal Product Designer</strong>
                <p>Helios Labs · Climate tech</p>
              </div>
            </li>
            <li>
              <span>2019 — 2022</span>
              <div>
                <strong>Lead Designer</strong>
                <p>Northwind · Travel & hospitality</p>
              </div>
            </li>
            <li>
              <span>2015 — 2019</span>
              <div>
                <strong>Product Designer</strong>
                <p>Freelance · SaaS and consumer</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section className="work" id="work">
        <div className="section-heading">
          <h2>Selected Work</h2>
          <p>
            A few snapshots from recent engagements that highlight the breadth
            of my product design craft.
          </p>
        </div>
        <div className="work__grid">
          {projects.map((project) => (
            <article key={project.title}>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <span>{project.year}</span>
            </article>
          ))}
        </div>
      </section>
      <section className="skills" id="skills">
        <div className="section-heading">
          <h2>Expertise</h2>
          <p>
            A blend of strategic thinking and hands-on craft across the product
            lifecycle.
          </p>
        </div>
        <ul className="skills__grid">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
      <section className="contact" id="contact">
        <div>
          <h2>Let’s build what’s next</h2>
          <p>
            I’m always excited to collaborate with curious people. Tell me about
            your project, team, or wild idea—let’s explore it together.
          </p>
        </div>
        <div className="contact__cta">
          <a className="button" href="mailto:jordan@example.com">
            jordan@example.com
          </a>
          <a className="button button--ghost" href="https://cal.com">
            Schedule a chat
          </a>
        </div>
      </section>
    </>
  );
}
