import React from 'react';
import { Tilt } from 'react-tilt';
import { motion } from 'framer-motion';

import { styles } from '../styles';
import { services } from '../constants/constants';
import { fadeIn, textVariant } from '../utils/motion';
import SectionWrapper from '../hoc'; // Import as default export

const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt className="xs:w-[250px] w-full">
      <motion.div
        variants={fadeIn('right', 'spring', 0.5, index * 0.75)}
        className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
      >
        <div
          options={{ max: 45, scale: 1, speed: 450 }}
          className="bg-tertiary/80 backdrop-blur-sm border border-white/10 rounded-[20px] py-5 px-12 min-h-[250px] flex justify-evenly items-center flex-col shadow-xl hover:shadow-2xl hover:bg-tertiary/90 transition-all duration-300"
        >
          <img src={icon} alt={title} className="w-16 h-16 object-contain drop-shadow-md" />
          <h3 className="text-white text-[20px] font-medium tracking-wide text-center">{title}</h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  return (
    <>
      <motion.div>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p variants={fadeIn('', '', 0.1, 0.1)} className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px] font-light">
        Dedicated AI Engineer and Software Developer specializing in intelligent, scalable solutions and immersive digital experiences.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, 'about'); // Use SectionWrapper as a function