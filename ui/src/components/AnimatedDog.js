import React, { useEffect, useState } from 'react';

const AnimatedDog = () => {
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [direction, setDirection] = useState('right');

  useEffect(() => {
    const paths = [
      { x: 20, y: 20 },
      { x: 80, y: 30 },
      { x: 70, y: 70 },
      { x: 30, y: 80 },
      { x: 10, y: 50 },
    ];
    
    let currentPathIndex = 0;
    
    const moveDog = () => {
      const nextPoint = paths[(currentPathIndex + 1) % paths.length];
      const currentPoint = paths[currentPathIndex];
      
      // Determine direction based on movement
      if (nextPoint.x > currentPoint.x) {
        setDirection('right');
      } else if (nextPoint.x < currentPoint.x) {
        setDirection('left');
      }
      
      setPosition(nextPoint);
      currentPathIndex = (currentPathIndex + 1) % paths.length;
    };

    const interval = setInterval(moveDog, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed z-50 pointer-events-none transition-all duration-[4000ms] ease-in-out"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: direction === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
      }}
    >
      {/* Dog character */}
      <div className="relative animate-bounce-slow">
        {/* Dog body */}
        <div className="relative">
          <svg
            width="80"
            height="80"
            viewBox="0 0 100 100"
            className="drop-shadow-2xl"
          >
            {/* Shadow */}
            <ellipse cx="50" cy="90" rx="30" ry="8" fill="rgba(0,0,0,0.2)" />
            
            {/* Tail */}
            <path
              d="M 70 50 Q 85 40 90 30"
              stroke="#8B4513"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              className="animate-wag"
            />
            
            {/* Body */}
            <ellipse cx="50" cy="55" rx="25" ry="20" fill="#D2691E" />
            
            {/* Legs */}
            <rect x="38" y="65" width="6" height="18" rx="3" fill="#8B4513" />
            <rect x="56" y="65" width="6" height="18" rx="3" fill="#8B4513" />
            
            {/* Head */}
            <circle cx="50" cy="40" r="18" fill="#D2691E" />
            
            {/* Ears */}
            <ellipse cx="38" cy="32" rx="8" ry="12" fill="#A0522D" className="animate-ear-left" />
            <ellipse cx="62" cy="32" rx="8" ry="12" fill="#A0522D" className="animate-ear-right" />
            
            {/* Snout */}
            <ellipse cx="50" cy="48" rx="10" ry="8" fill="#CD853F" />
            
            {/* Nose */}
            <circle cx="50" cy="46" r="4" fill="#000" />
            
            {/* Eyes */}
            <circle cx="44" cy="38" r="3" fill="#000" />
            <circle cx="56" cy="38" r="3" fill="#000" />
            <circle cx="45" cy="37" r="1.5" fill="#fff" />
            <circle cx="57" cy="37" r="1.5" fill="#fff" />
            
            {/* Mouth */}
            <path
              d="M 50 48 Q 46 52 42 50"
              stroke="#000"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 50 48 Q 54 52 58 50"
              stroke="#000"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            
            {/* Collar */}
            <ellipse cx="50" cy="55" rx="15" ry="4" fill="#FF0000" />
            <circle cx="50" cy="55" r="3" fill="#FFD700" />
          </svg>
        </div>
        
        {/* Paw prints trail */}
        <div className="absolute -bottom-6 left-0 opacity-30 animate-fade-out">
          <span className="text-2xl">🐾</span>
        </div>
      </div>
    </div>
  );
};

export default AnimatedDog;
