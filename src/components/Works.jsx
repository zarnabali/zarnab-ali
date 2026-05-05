import React, { useState, useMemo } from 'react';
import { Tilt } from 'react-tilt';
import { motion } from 'framer-motion';

import { styles } from '../styles';
import { github } from '../assets';
import SectionWrapper from '../hoc';
import { projects } from '../constants/constants';
import { fadeIn, textVariant } from '../utils/motion';

const ProjectCard = ({ index, name, description, tags, image, source_code_link, github_links, deploy_link }) => {
  return (
    <motion.div 
      variants={fadeIn('up', 'spring', index * 0.5, 0.75)}
      initial="show" // Set to show by default to avoid reload issues
      animate="show"
      className="h-full"
    >
      <Tilt
        options={{
          max: 15,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary/80 backdrop-blur-sm border border-white/10 p-5 rounded-2xl w-full h-full flex flex-col shadow-xl hover:shadow-2xl transition-all duration-300"
      >
        <div className="relative w-full h-[200px] flex-shrink-0">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover rounded-2xl"
          />

          <div className="absolute inset-0 flex justify-end m-3 gap-2 items-start card-img_hover flex-wrap">
            {source_code_link && !github_links && (
              <div
                onClick={() => window.open(source_code_link, '_blank')}
                className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer shadow-lg hover:scale-110 transition-all duration-300"
                title="GitHub Repository"
              >
                <img
                  src={github}
                  alt="github"
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            )}
            
            {github_links?.map((link, i) => (
              <div
                key={`${name}-github-${i}`}
                onClick={() => window.open(link.link, '_blank')}
                className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer shadow-lg hover:scale-110 transition-all duration-300"
                title={link.name || "GitHub Repository"}
              >
                <div className="flex flex-col items-center">
                  <img
                    src={github}
                    alt="github"
                    className="w-1/2 h-1/2 object-contain"
                  />
                  {link.name && <span className="text-[6px] text-white uppercase font-bold">{link.name.substring(0, 4)}</span>}
                </div>
              </div>
            ))}

            {deploy_link && (
              <div
                onClick={() => window.open(deploy_link, '_blank')}
                className="bg-tertiary/90 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full flex justify-center items-center cursor-pointer shadow-xl hover:scale-105 hover:bg-[#915eff] transition-all duration-300 gap-2 group"
                title="Live Demo"
              >
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </div>
                <div className="text-white text-[12px] font-bold tracking-widest group-hover:text-white transition-colors">LIVE</div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex-grow flex flex-col">
          <h3 className="text-white font-medium tracking-wide text-[20px]">{name}</h3>
          <p className="mt-2 text-secondary text-[14px] font-light leading-relaxed line-clamp-4">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p
              key={tag.name}
              className={`text-[12px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'AI Engineering' },
    { id: 'fullstack', label: 'Full Stack & Mobile' }
  ];

  const aiProjects = useMemo(() => projects.filter((p) => p.category.includes('ai')), []);
  const fullStackProjects = useMemo(() => projects.filter((p) => p.category.includes('fullstack')), []);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <div className="w-full flex flex-col">
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className="mt-3 text-secondary text-[17px] leading-[30px] font-light max-w-3xl"
        >
          Selected projects demonstrating expertise in AI Engineering and Full-Stack Development.
        </motion.p>

        <div className="mt-10 flex flex-wrap gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id 
                  ? 'bg-[#915eff] text-white shadow-lg' 
                  : 'bg-tertiary text-secondary hover:text-white border border-white/5'
              } px-6 py-2 rounded-full text-[14px] font-medium transition-all duration-300`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10">
        {activeTab === 'all' && (
          <div key="all-view">
            <div className="flex items-center gap-5 mb-10 mt-10">
              <h3 className="text-white font-medium text-[24px] whitespace-nowrap">AI Engineering</h3>
              <div className="w-full h-[1px] bg-white/10" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
              {aiProjects.map((project, index) => (
                <ProjectCard key={`ai-${project.name}`} index={index} {...project} />
              ))}
            </div>

            <div className="flex items-center gap-5 mb-10 mt-20">
              <h3 className="text-white font-medium text-[24px] whitespace-nowrap">Full Stack & Mobile</h3>
              <div className="w-full h-[1px] bg-white/10" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
              {fullStackProjects.map((project, index) => (
                <ProjectCard key={`fs-${project.name}`} index={index} {...project} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div key="ai-view" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch mt-10">
            {aiProjects.map((project, index) => (
              <ProjectCard key={`ai-only-${project.name}`} index={index} {...project} />
            ))}
          </div>
        )}

        {activeTab === 'fullstack' && (
          <div key="fs-view" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch mt-10">
            {fullStackProjects.map((project, index) => (
              <ProjectCard key={`fs-only-${project.name}`} index={index} {...project} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default SectionWrapper(Works, 'work');