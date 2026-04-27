import { useEffect, useRef, useState } from 'react';

interface Skill {
  name: string;
  icon: string;
  percentage: number;
  color: string;
}

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skills: Skill[] = [
    { name: 'Java', icon: 'fab fa-java', percentage: 85, color: 'bg-red-500' },
    { name: 'Python', icon: 'fab fa-python', percentage: 90, color: 'bg-blue-500' },
    { name: 'C', icon: 'fas fa-c', percentage: 80, color: 'bg-purple-500' },
    { name: 'JavaScript', icon: 'fab fa-js-square', percentage: 88, color: 'bg-yellow-400' },
    { name: 'HTML', icon: 'fab fa-html5', percentage: 95, color: 'bg-orange-500' },
    { name: 'CSS', icon: 'fab fa-css3-alt', percentage: 90, color: 'bg-blue-400' },
    { name: 'Tailwind CSS', icon: 'fas fa-palette', percentage: 92, color: 'bg-cyan-400' },
    { name: 'Next.js', icon: 'fas fa-bold', percentage: 85, color: 'bg-white' },
    { name: 'React', icon: 'fab fa-react', percentage: 87, color: 'bg-cyan-400' },
    { name: 'Express.js', icon: 'fas fa-server', percentage: 82, color: 'bg-gray-400' },
    { name: 'MongoDB', icon: 'fas fa-database', percentage: 78, color: 'bg-green-600' },
    { name: 'SQL', icon: 'fas fa-database', percentage: 83, color: 'bg-blue-600' },
    { name: 'PostgreSQL', icon: 'fas fa-database', percentage: 80, color: 'bg-blue-700' },
    { name: 'Hibernate', icon: 'fas fa-layer-group', percentage: 75, color: 'bg-orange-600' },
    { name: 'Django', icon: 'fab fa-python', percentage: 82, color: 'bg-green-700' },
    { name: 'Flask', icon: 'fas fa-flask', percentage: 78, color: 'bg-gray-300' },
    { name: 'CI/CD', icon: 'fas fa-sync-alt', percentage: 80, color: 'bg-purple-600' },
    { name: 'GitHub', icon: 'fab fa-github', percentage: 88, color: 'bg-purple-500' },
    { name: 'AI', icon: 'fas fa-brain', percentage: 75, color: 'bg-pink-500' },
    { name: 'AWS', icon: 'fab fa-aws', percentage: 70, color: 'bg-yellow-600' },
    { name: 'Redux', icon: 'fas fa-code-branch', percentage: 85, color: 'bg-purple-400' },
    { name: 'TypeScript', icon: 'fas fa-code', percentage: 80, color: 'bg-blue-600' },
    { name: 'API', icon: 'fas fa-network-wired', percentage: 88, color: 'bg-green-500' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        }
      },
      { threshold: 0.2 }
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
    <section ref={sectionRef} className="min-h-screen py-16 px-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
            My Skills
          </h2>
          <p className="text-xl max-w-2xl mx-auto text-slate-300">
            Here are the technologies and tools I work with. Hover over each card to see my proficiency level.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface SkillCardProps {
  skill: Skill;
  index: number;
  isVisible: boolean;
}

const SkillCard = ({ skill, index, isVisible }: SkillCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isHovered) {
      setProgress(0);
      const timer = setTimeout(() => {
        setProgress(skill.percentage);
      }, 50);
      return () => clearTimeout(timer);
    } else {
      setProgress(0);
    }
  }, [isHovered, skill.percentage]);

  return (
    <div
      className={`skill-card bg-slate-800 rounded-xl p-5 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl ${
        isVisible ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      style={{ animationDelay: isVisible ? `${index * 0.1}s` : '0s' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center mb-4">
        <div className="skill-icon text-3xl mr-3" style={{ color: skill.color.replace('bg-', 'text-') }}>
          <i className={skill.icon}></i>
        </div>
        <h3 className="text-xl font-semibold">{skill.name}</h3>
      </div>
      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          ref={progressRef}
          className={`progress-bar h-full rounded-full transition-all duration-1000 ease-out ${skill.color}`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="flex justify-between items-center mt-2">
        <span className="text-sm text-slate-400">Proficiency</span>
        <span className="text-sm font-semibold">{progress}%</span>
      </div>
    </div>
  );
};

export default SkillsSection;