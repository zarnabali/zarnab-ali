import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import SectionWrapper from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { awards } from "../constants/constants";
import { TrophyCanvas } from "./canvas";

const Loader = () => (
  <div className="flex flex-col items-center gap-4">
    <div className="w-12 h-12 border-4 border-[#915eff] border-t-transparent rounded-full animate-spin" />
    <p className="text-secondary text-[12px] uppercase tracking-[0.4em] font-bold">Unlocking Achievements...</p>
  </div>
);

const Awards = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.5 } // Higher threshold to ensure it only loads when clearly visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} className="mt-32 relative">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#915eff]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="flex flex-col lg:flex-row gap-20 items-start justify-between">
        
        {/* Left Side: Trophy Showcase - Sticky for continuous visual presence */}
        <motion.div 
          variants={fadeIn("right", "tween", 0.2, 1)}
          className="flex-1 w-full lg:sticky lg:top-24 h-[500px] sm:h-[750px] flex items-center justify-center bg-tertiary/10 backdrop-blur-xl rounded-[60px] border border-white/5 shadow-3xl overflow-hidden group"
        >
          {isInView ? (
            <div className="w-full h-full relative">
              <TrophyCanvas />
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                 <p className="text-secondary font-bold tracking-[0.5em] uppercase text-[10px] whitespace-nowrap bg-black/40 px-4 py-2 rounded-full backdrop-blur-md">Rotate to inspect award</p>
              </div>
            </div>
          ) : (
            <Loader />
          )}
        </motion.div>

        {/* Right Side: Achievements Content List */}
        <div className="flex-1 flex flex-col gap-20 py-10">
          <motion.div variants={textVariant()} className="mb-10">
            <p className={styles.sectionSubText}>My accomplishments</p>
            <h2 className={styles.sectionHeadText}>Victory Gallery.</h2>
            <div className="h-1 w-20 bg-[#915eff] mt-4 rounded-full" />
          </motion.div>

          <div className="flex flex-col gap-24">
            {awards.map((award, index) => (
              <motion.div 
                key={award.title}
                variants={fadeIn("up", "spring", index * 0.5, 1)}
                className="relative pl-12 border-l border-white/10 hover:border-[#915eff]/50 transition-all duration-500 group"
              >
                {/* Timeline Marker */}
                <div className="absolute -left-[6px] top-0 w-3 h-3 rounded-full bg-primary border-2 border-[#915eff] group-hover:scale-150 group-hover:bg-[#915eff] transition-all duration-500 shadow-[0_0_15px_rgba(145,94,255,0.5)]" />

                <div className="flex items-center gap-6 mb-6">
                  <span className="text-[40px] sm:text-[50px] filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] transform group-hover:scale-110 transition-transform duration-500">{award.icon}</span>
                  <div>
                    <h3 className="text-white text-[24px] sm:text-[36px] font-bold tracking-tight leading-tight group-hover:text-[#915eff] transition-colors duration-500">{award.title}</h3>
                    <p className="text-secondary font-bold tracking-[0.3em] uppercase text-[12px] sm:text-[14px] mt-2">{award.date}</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {award.points.map((point, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ x: 10 }}
                      className="flex gap-4 items-start"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#915eff] mt-2.5 flex-shrink-0 shadow-[0_0_10px_rgba(145,94,255,0.8)]" />
                      <p className="text-white-100 text-[16px] sm:text-[19px] leading-relaxed font-light opacity-70 group-hover:opacity-100 transition-all duration-500">
                        {point}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default SectionWrapper(Awards, "awards");
