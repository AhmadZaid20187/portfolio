import SectionHeader from './SectionHeader';
import { skillGroups } from '../data/skills';

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <SectionHeader num="04" label="SKILLS" status="SYSTEM LOADOUT" />

      <div className="section-head reveal-on-scroll">
        <h2 className="section-heading" id="skills-heading">
          THE<br /><span className="text-accent">ARSENAL</span>
        </h2>
        <p className="section-sub">
          Technologies I actively use, and the ones I&apos;m currently upgrading.
        </p>
      </div>

      <div className="skills-grid" role="list" aria-label="Skills by category">
        {skillGroups.map((group) => (
          <div key={group.key} className="skill-col" role="listitem">
            <div className="skill-col-head">
              <span className="sq" aria-hidden="true" />
              {group.label}
            </div>
            {group.skills.map((skill) => (
              <div key={skill.name} className="skill-row">
                <span>{skill.name}</span>
                <span className={`skill-status ${skill.status}`}>
                  {skill.status === 'active' ? 'ACTIVE' : 'LEARNING'}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
