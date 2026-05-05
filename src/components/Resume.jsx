import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import SectionWrapper from '../hoc';
import { fadeIn, textVariant } from '../utils/motion';
import resumePDF from '../assets/CV/Zarnab_Ali_Resume.pdf';

const Resume = () => {
  return (
    <>
      <motion.div variants={textVariant()} className="text-center">
        <p className={styles.sectionSubText}>My credentials</p>
        <h2 className={styles.sectionHeadText}>Resume.</h2>
      </motion.div>

      <div className="mt-10 flex flex-col items-center">
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className="text-secondary text-[17px] leading-[30px] font-light max-w-3xl mb-10 text-center"
        >
          View or download my full professional resume to explore my detailed technical background, accomplishments, and academic history.
        </motion.p>

        <motion.div 
          variants={fadeIn('up', 'spring', 0.5, 0.75)}
          className="w-full max-w-5xl h-[800px] bg-tertiary/20 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative group"
        >
          {/* Action Bar */}
          <div className="absolute top-0 left-0 w-full p-4 bg-tertiary/80 backdrop-blur-lg border-b border-white/10 flex justify-between items-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-white font-medium ml-4">Zarnab_Ali_Resume.pdf</p>
            <button 
              onClick={() => window.open(resumePDF, '_blank')}
              className="bg-[#915eff] hover:bg-[#804dee] text-white px-6 py-2 rounded-full font-bold shadow-lg transition-all flex items-center gap-2 mr-4"
            >
              <span>Open in New Tab</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"/>
                <path fillRule="evenodd" d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"/>
              </svg>
            </button>
          </div>
          
          <iframe 
            src={`${resumePDF}#view=FitH&toolbar=0`} 
            title="Resume Viewer"
            className="w-full h-full border-none pt-0 sm:pt-0"
            style={{ backgroundColor: 'white' }}
          />

          {/* Mobile Overlay Hint */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center sm:hidden bg-black/20">
            <p className="text-white text-[12px] bg-black/60 px-4 py-2 rounded-full">Scroll to view resume</p>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Resume, 'resume');
