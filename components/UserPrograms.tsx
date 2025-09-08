"use client"

import Link from "next/link";
import { USER_PROGRAMS } from "@/constants";
import { useEffect, useState } from "react";

interface UserProgramsProps {
  scrollY: number;
}

const UserPrograms = ({ scrollY }: UserProgramsProps) => {
  const [windowHeight, setWindowHeight] = useState(0);
  
  useEffect(() => {
    setWindowHeight(window.innerHeight);
    const handleResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate animation progress - start much earlier and slower
  const progressStart = windowHeight * 0.3; // Start animation when 30% down first screen
  const sectionProgress = windowHeight > 0 ? Math.max(0, Math.min(1, (scrollY - progressStart) / (windowHeight * 0.7))) : 0;
  
  // Calculate individual card animations (staggered) - responsive to scroll
  const getCardAnimation = (index: number) => {
    if (windowHeight === 0) return { transform: 'translateY(80px)', opacity: 0, transition: 'none' };
    
    const cardStart = 0.1 + (index * 0.15); // Increased stagger delay
    const cardProgress = Math.max(0, Math.min(1, (sectionProgress - cardStart) / 0.4)); // Slower individual animation
    
    return {
      transform: `translateY(${(1 - cardProgress) * 80}px)`,
      opacity: cardProgress,
      transition: 'none' // Direct response to scroll for smoothness
    };
  };

  return (
    <div className="w-full bg-black">
      <div className="max-w-6xl mx-auto px-8 sm:px-12 lg:px-16 py-12">
        
        {/* Header Section */}
        <div 
          className="text-center mb-12"
          style={{
            transform: `translateY(${windowHeight > 0 ? (1 - Math.max(0, Math.min(1, sectionProgress / 0.1))) * 30 : 30}px)`,
            opacity: windowHeight > 0 ? Math.max(0, Math.min(1, sectionProgress / 0.1)) : 0,
            transition: 'none' // Direct scroll response
          }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-wider text-white mb-8">
            AI-GENERATED PROGRAMS
          </h2>
          <p className="text-lg font-light text-gray-400 max-w-2xl mx-auto leading-relaxed tracking-wide">
            Explore personalized fitness plans our AI assistant has created for other users
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {USER_PROGRAMS.map((program, index) => (
            <div
              key={program.id}
              className="border border-white/20 hover:border-white/40 transition-colors duration-300 flex flex-col"
              style={getCardAnimation(index)}
            >
              
              {/* Card Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/20">
                <div className="text-sm font-light text-white tracking-widest uppercase">
                  USER.{program.id.toString().padStart(3, '0')}
                </div>
                <div className="text-sm font-light text-gray-400 tracking-widest uppercase">
                  {program.fitness_level}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-6 flex-grow">
                
                {/* User Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 border border-white/20 overflow-hidden">
                    <img
                      src={program.profilePic}
                      alt={program.first_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-lg font-light text-white tracking-wide">
                      {program.first_name.toUpperCase()}
                    </div>
                    <div className="text-sm font-light text-gray-400 tracking-wide">
                      {program.age}Y • {program.workout_days}D/WEEK
                    </div>
                  </div>
                </div>

                {/* Goal */}
                <div className="border border-white/20 px-4 py-2 text-center">
                  <div className="text-sm font-light text-white tracking-widest uppercase">
                    {program.fitness_goal}
                  </div>
                </div>

                {/* Program Details */}
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-light text-white tracking-wide uppercase mb-1">
                      Workout Plan
                    </div>
                    <div className="text-sm font-light text-gray-400">
                      {program.workout_plan.title}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-light text-white tracking-wide uppercase mb-1">
                      Equipment
                    </div>
                    <div className="text-sm font-light text-gray-400">
                      {program.equipment_access}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-light text-white tracking-wide uppercase mb-1">
                      Diet Plan
                    </div>
                    <div className="text-sm font-light text-gray-400">
                      {program.diet_plan.title}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="border-t border-white/20 p-6 mt-auto">
                <Link href={`/programs/${program.id}`}>
                  <button className="w-full border border-white text-white hover:bg-white hover:text-black transition-colors duration-300 py-3 px-6">
                    <span className="text-sm font-light tracking-widest uppercase">
                      View Program
                    </span>
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div 
          className="text-center border-t border-white pt-12"
          style={{
            transform: `translateY(${(1 - Math.max(0, Math.min(1, (sectionProgress - 0.6) / 0.1))) * 30}px)`,
            opacity: Math.max(0, Math.min(1, (sectionProgress - 0.6) / 0.1)),
            transition: 'none'
          }}
        >
          <Link href="/generate-program">
            <button className="bg-white text-black px-16 py-4 font-medium text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors duration-300 mb-4">
              Generate Your Program
            </button>
          </Link>
          <p className="text-sm font-light text-gray-400 tracking-wide">
            Join 500+ users with AI-customized fitness programs
          </p>
        </div>
        
      </div>
    </div>
  );
};

export default UserPrograms;
