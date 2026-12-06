import skills from '../data/skills.js'

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Technical Skills</h2>

      <div className="skills-grid">
        {skills.map(skill => (
          <article className="skill-card" key={skill.id}>
            <h3>{skill.name}</h3>
            <p>{skill.level}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills