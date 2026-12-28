import { skillGroups } from '../../data/skills';

function SkillsList() {
  return (
    <section id="skills" className="band" aria-labelledby="skills-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="skills-title">Skills</h2>
        </header>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-group">
              <h3>{group.title}</h3>
              <ul className="tag-list">
                {group.items.map((item) => <li key={item} className="tag">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsList;
