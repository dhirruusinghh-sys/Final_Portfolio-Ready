import React from 'react';
import { skills } from '../data/skills';
import spidyCharacter from '../assets/spidy-character.png';

const SkillRow = ({ name, category, level }) => (
  <div className="flex items-center justify-between py-4 border-b border-gray-200 group hover:bg-white transition-colors px-4 -mx-4 rounded-md">
    <div className="flex items-center gap-4">
      <div className="w-2 h-2 rounded-full bg-spidy-red group-hover:scale-150 transition-transform"></div>
      <div>
        <h4 className="font-bold text-lg">{name}</h4>
        <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">{category}</span>
      </div>
    </div>
    <span className="text-xs font-bold tracking-widest px-3 py-1 bg-gray-100 rounded-full text-primary-black">
      {level}
    </span>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative bg-gray-50/50">
      
      <div className="mb-16">
        <p className="text-sm font-semibold tracking-widest text-spidy-red mb-2">SKILLS & EXPERTISE</p>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">TECHNICAL SKILLS.</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {/* Column 1 */}
        <div>
          <h3 className="text-2xl font-serif italic mb-6 border-b-2 border-black pb-2">Frontend</h3>
          <div className="flex flex-col">
            {skills.frontend.map(skill => (
              <SkillRow key={skill.name} name={skill.name} category="Frontend" level={skill.level} />
            ))}
          </div>

          <h3 className="text-2xl font-serif italic mb-6 mt-12 border-b-2 border-black pb-2">Backend & Database</h3>
          <div className="flex flex-col">
            {skills.backend.map(skill => (
              <SkillRow key={skill.name} name={skill.name} category="Backend" level={skill.level} />
            ))}
            {skills.database.map(skill => (
              <SkillRow key={skill.name} name={skill.name} category="Database" level={skill.level} />
            ))}
          </div>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-2xl font-serif italic mb-6 border-b-2 border-black pb-2">Programming & Core</h3>
          <div className="flex flex-col">
            {skills.programming.map(skill => (
              <SkillRow key={skill.name} name={skill.name} category="Language" level={skill.level} />
            ))}
            {skills.core.map(skill => (
              <SkillRow key={skill.name} name={skill.name} category="Core" level={skill.level} />
            ))}
          </div>

          <h3 className="text-2xl font-serif italic mb-6 mt-12 border-b-2 border-black pb-2">Tools & IDEs</h3>
          <div className="flex flex-col">
            {skills.tools.map(skill => (
              <SkillRow key={skill.name} name={skill.name} category="Tool" level={skill.level} />
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative Hanging Spidy Element */}
      <div className="absolute right-0 bottom-0 translate-y-1/4 translate-x-1/4 opacity-20 pointer-events-none hidden lg:block">
        <img src={spidyCharacter} alt="Spider-Man Decoration" className="w-64 h-auto transform rotate-180 mix-blend-multiply" />
      </div>
    </section>
  );
};

export default Skills;
