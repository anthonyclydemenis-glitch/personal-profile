export default function About() {
  const about_skills = [
    'HTML, CSS, JavaScript (ES6+)',
    'React (hooks, components, props, state)',
    'Responsive Design',
    'Basic Node.js & npm',
    'Programming Languages (Java, Android, C#)',
  ]

  return (
    <section>
      <h2>About Me</h2>
      <p>
       Hello!, I’m a BSIT student on a mission to turn complex problems into clean, functional code. Having explored various programming languages, I’ve developed a passion for the logic and creativity behind software. I treat every project as an opportunity for self-improvement, always pushing myself to learn a new framework or optimize my workflow. For me, tech isn't just a degree—it’s a constant journey of growth."

      </p>

      <h3>Skills</h3>

      {/* Skills as cards */}
      <div className="skills-grid">
        {about_skills.map((s) => (
          <div className="skill-card" key={s}>
            <div className="skill-badge" aria-hidden>★</div>
            <div className="skill-text">{s}</div>
          </div>
        ))}
      </div>
    </section>
  )
}