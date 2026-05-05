import React from 'react';
import SectionWrapper from '../hoc';
import { 
  frontendTechnologies, 
  backendTechnologies, 
  aiTechnologies, 
  devopsTechnologies, 
  languageTechnologies 
} from '../constants/constants';

const TechGroup = ({ title, techs }) => (
  <div className='flex flex-col items-center gap-10 w-full mb-24'>
    <div className='flex flex-col items-center'>
      <h3 className='text-white text-[20px] sm:text-[24px] font-bold uppercase tracking-[0.5em] text-center mb-2'>{title}</h3>
      <div className='h-1 w-20 bg-[#915eff] rounded-full opacity-50' />
    </div>
    
    <div className='flex flex-row flex-wrap justify-center gap-6 sm:gap-10'>
      {techs.map((tech) => (
        <div 
          className='w-28 h-28 sm:w-32 sm:h-32 flex flex-col items-center justify-center bg-tertiary/40 backdrop-blur-md rounded-[24px] border border-white/5 hover:border-[#915eff]/50 hover:bg-tertiary/60 transition-all duration-500 cursor-pointer group shadow-2xl relative overflow-hidden' 
          key={tech.name}
        >
          {/* Subtle Glow Effect on Hover */}
          <div className='absolute -inset-1 bg-gradient-to-r from-[#915eff] to-[#804dee] rounded-full blur opacity-0 group-hover:opacity-20 transition duration-500' />
          
          <img 
            src={tech.icon} 
            alt={tech.name} 
            className='w-12 h-12 sm:w-16 sm:h-16 object-contain group-hover:scale-110 transition-transform duration-500 relative z-10' 
          />
          <span className='mt-3 text-[10px] sm:text-[12px] text-white font-bold uppercase tracking-widest text-center px-2 relative z-10 opacity-60 group-hover:opacity-100 transition-opacity'>
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const Tech = () => {
  return (
    <div className='flex flex-col items-center mt-10'>
      <TechGroup title="Frontend Ecosystem" techs={frontendTechnologies} />
      <TechGroup title="Backend & Cloud" techs={backendTechnologies} />
      <TechGroup title="AI & Automation" techs={aiTechnologies} />
      <TechGroup title="DevOps & Tooling" techs={devopsTechnologies} />
      <TechGroup title="Programming Languages" techs={languageTechnologies} />
    </div>
  );
};

export default SectionWrapper(Tech, "tech");