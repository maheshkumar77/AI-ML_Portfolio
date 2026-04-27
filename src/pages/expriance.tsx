// components/ExperienceSection.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  description: string[];
  type: string;
  skills: string[];
  logo: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    company: "ProdifyInfo Tech",
    role: "Full Stack Developer Intern",
    period: "Jan 2023 - Jun 2023",
    description: [
      "Developed full-stack web applications using React, Node.js, and MongoDB",
      "Implemented responsive UI components with modern design patterns",
      "Collaborated with cross-functional teams in an agile environment",
      "Optimized application performance, reducing load times by 40%"
    ],
    type: "Internship",
    skills: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    logo: "🔄"
  },
  {
    id: 2,
    company: "TalentBird",
    role: "Backend Developer Intern",
    period: "Jul 2022 - Dec 2022",
    description: [
      "Designed and implemented RESTful APIs for a recruitment platform",
      "Worked with database optimization and query performance tuning",
      "Integrated third-party services including payment and email systems",
      "Participated in code reviews and continuous integration processes"
    ],
    type: "Internship",
    skills: ["Python", "Django", "PostgreSQL", "Docker", "AWS"],
    logo: "🐦"
  }
];

const ExperienceCard = ({ experience, index }: { experience: Experience; index: number }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={ref}
      className={`mb-12 transition-all duration-700 transform ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`flex flex-col md:flex-row p-6 rounded-2xl border border-transparent bg-gradient-to-r from-indigo-50 to-purple-50 
        shadow-lg hover:shadow-2xl transition-all duration-300
        ${isHovered ? 'scale-105 border-indigo-200' : 'scale-100'}`}>
        
        {/* Timeline indicator */}
        <div className="flex md:flex-col items-center md:items-start md:mr-6 mb-4 md:mb-0">
          <div className={`flex items-center justify-center w-16 h-16 rounded-full text-2xl 
            bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md
            transition-all duration-300 ${isHovered ? 'animate-pulse scale-110' : ''}`}>
            {experience.logo}
          </div>
          <div className="hidden md:block h-24 w-1 md:h-1 md:w-24 bg-gradient-to-r md:bg-gradient-to-t from-indigo-300 to-purple-300 mx-4 md:mx-0 md:my-4"></div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800">{experience.role}</h3>
            <span className="inline-block px-3 py-1 text-sm font-semibold text-purple-700 bg-purple-100 rounded-full mt-2 md:mt-0">
              {experience.type}
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <h4 className="text-lg md:text-xl font-semibold text-indigo-600">{experience.company}</h4>
            <span className="text-gray-500">{experience.period}</span>
          </div>
          
          <ul className="mb-4 space-y-2">
            {experience.description.map((item, i) => (
              <li key={i} className="flex items-start">
                <span className="text-green-500 mr-2">▸</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
          
          <div className="flex flex-wrap gap-2 mt-4">
            {experience.skills.map((skill, i) => (
              <span 
                key={i} 
                className="px-3 py-1 text-sm font-medium text-indigo-700 bg-indigo-100 rounded-full 
                transition-all duration-300 hover:scale-110 hover:bg-indigo-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-white to-indigo-50">
      <div className="max-w-6xl mx-auto">
        <div 
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Experience</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here&apos;s a summary of my professional journey and the experiences I&apos;ve gained along the way.
          </p>
        </div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-300 to-purple-300 hidden md:block"></div>
          
          <div className="space-y-6">
            {experiences.map((experience, index) => (
              <ExperienceCard key={experience.id} experience={experience} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;