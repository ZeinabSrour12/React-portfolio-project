import { useMemo, useState } from 'react';

const skillData = [
  { label: 'Cyber Security', value: 95 },
  { label: 'BackEnd Development', value: 95 },
  { label: 'Data Science', value: 80 },
  { label: 'FrontEnd Development', value: 90 },
  { label: 'React', value: 88 },
];

export default function Skills() {
  const [start, setStart] = useState(0);

  const visibleSkills = useMemo(() => {
    return Array.from({ length: 3 }, (_, offset) => skillData[(start + offset) % skillData.length]);
  }, [start]);

  const move = (direction) => {
    setStart((current) => (current + direction + skillData.length) % skillData.length);
  };

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="skills-card">
          <h2>Skills</h2>
          <p>You Can See My Skills Here Yasta</p>

          <div className="skill-carousel">
            <button type="button" className="carousel-arrow" onClick={() => move(-1)} aria-label="Previous skills">‹</button>
            <div className="skill-grid">
              {visibleSkills.map((skill) => (
                <article className="skill" key={`${skill.label}-${start}`}>
                  <div className="progress-ring" style={{ '--progress': `${skill.value * 3.6}deg` }}>
                    <div className="progress-ring__inner">{skill.value}%</div>
                  </div>
                  <h3>{skill.label}</h3>
                </article>
              ))}
            </div>
            <button type="button" className="carousel-arrow" onClick={() => move(1)} aria-label="Next skills">›</button>
          </div>
        </div>
      </div>
    </section>
  );
}
