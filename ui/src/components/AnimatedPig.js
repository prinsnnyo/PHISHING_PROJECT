import React, { useEffect, useState } from 'react';

const AnimatedPig = () => {
  const [position, setPosition] = useState({ x: 15, y: 60 });
  const [direction, setDirection] = useState('right');

  useEffect(() => {
    const paths = [
      { x: 15, y: 60 },
      { x: 45, y: 25 },
      { x: 75, y: 50 },
      { x: 65, y: 80 },
      { x: 35, y: 70 },
    ];
    
    let currentPathIndex = 0;
    
    const movePig = () => {
      const nextPoint = paths[(currentPathIndex + 1) % paths.length];
      const currentPoint = paths[currentPathIndex];
      
      if (nextPoint.x > currentPoint.x) {
        setDirection('right');
      } else if (nextPoint.x < currentPoint.x) {
        setDirection('left');
      }
      
      setPosition(nextPoint);
      currentPathIndex = (currentPathIndex + 1) % paths.length;
    };

    const interval = setInterval(movePig, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed z-50 pointer-events-none transition-all duration-[4500ms] ease-in-out"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: direction === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
      }}
    >
      <div className="relative animate-bounce-slow">
        <svg
          width="75"
          height="75"
          viewBox="0 0 100 100"
          className="drop-shadow-2xl"
        >
          {/* Shadow */}
          <ellipse cx="50" cy="90" rx="32" ry="7" fill="rgba(0,0,0,0.2)" />
          
          {/* Tail - Curly */}
          <path
            d="M 72 54 Q 78 50 80 46 Q 82 42 80 40 Q 78 38 76 40"
            stroke="#FFB6C1"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            className="animate-wag"
          />
          
          {/* Body */}
          <ellipse cx="50" cy="56" rx="26" ry="20" fill="#FFB6C1" />
          
          {/* Legs */}
          <rect x="36" y="68" width="6" height="16" rx="3" fill="#FFC0CB" />
          <rect x="46" y="68" width="6" height="16" rx="3" fill="#FFC0CB" />
          <rect x="56" y="68" width="6" height="16" rx="3" fill="#FFC0CB" />
          
          {/* Hooves */}
          <rect x="36" y="82" width="6" height="4" fill="#8B4513" />
          <rect x="46" y="82" width="6" height="4" fill="#8B4513" />
          <rect x="56" y="82" width="6" height="4" fill="#8B4513" />
          
          {/* Head */}
          <ellipse cx="50" cy="38" rx="18" ry="16" fill="#FFB6C1" />
          
          {/* Ears */}
          <path d="M 36 28 L 32 22 L 38 26 Z" fill="#FFC0CB" className="animate-ear-left" />
          <path d="M 64 28 L 68 22 L 62 26 Z" fill="#FFC0CB" className="animate-ear-right" />
          
          {/* Snout */}
          <ellipse cx="50" cy="44" rx="12" ry="10" fill="#FFC0CB" />
          
          {/* Nostrils */}
          <ellipse cx="46" cy="45" rx="3" ry="4" fill="#FF69B4" />
          <ellipse cx="54" cy="45" rx="3" ry="4" fill="#FF69B4" />
          <ellipse cx="46" cy="46" rx="1.5" ry="2" fill="#000" />
          <ellipse cx="54" cy="46" rx="1.5" ry="2" fill="#000" />
          
          {/* Eyes */}
          <circle cx="42" cy="36" r="3" fill="#000" />
          <circle cx="58" cy="36" r="3" fill="#000" />
          <circle cx="43" cy="35" r="1.2" fill="#fff" />
          <circle cx="59" cy="35" r="1.2" fill="#fff" />
          
          {/* Smile */}
          <path
            d="M 44 50 Q 50 53 56 50"
            stroke="#000"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
          
          {/* Cheeks */}
          <circle cx="34" cy="40" r="4" fill="#FF69B4" opacity="0.4" />
          <circle cx="66" cy="40" r="4" fill="#FF69B4" opacity="0.4" />
        </svg>
      </div>
      
      {/* Hoof prints trail */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-fade-out"
            style={{
              left: `${-15 * (i + 1)}px`,
              top: `${10 + i * 8}px`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 20 20">
              <rect x="6" y="8" width="4" height="6" rx="1" fill="rgba(255, 182, 193, 0.3)" />
              <rect x="10" y="8" width="4" height="6" rx="1" fill="rgba(255, 182, 193, 0.3)" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedPig;
