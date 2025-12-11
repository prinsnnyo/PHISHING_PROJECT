import React, { useEffect, useState } from 'react';

const AnimatedCat = () => {
  const [position, setPosition] = useState({ x: 60, y: 40 });
  const [direction, setDirection] = useState('right');

  useEffect(() => {
    const paths = [
      { x: 60, y: 40 },
      { x: 85, y: 60 },
      { x: 75, y: 85 },
      { x: 40, y: 75 },
      { x: 25, y: 45 },
    ];
    
    let currentPathIndex = 0;
    
    const moveCat = () => {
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

    const interval = setInterval(moveCat, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed z-50 pointer-events-none transition-all duration-[5000ms] ease-in-out"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: direction === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
      }}
    >
      <div className="relative animate-bounce-slow">
        <svg
          width="70"
          height="70"
          viewBox="0 0 100 100"
          className="drop-shadow-2xl"
        >
          {/* Shadow */}
          <ellipse cx="50" cy="88" rx="28" ry="6" fill="rgba(0,0,0,0.2)" />
          
          {/* Tail */}
          <path
            d="M 68 55 Q 80 50 85 40 Q 88 30 82 25"
            stroke="#FF8C00"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            className="animate-wag"
          />
          
          {/* Body */}
          <ellipse cx="50" cy="58" rx="22" ry="18" fill="#FF8C00" />
          
          {/* Legs */}
          <rect x="40" y="68" width="5" height="15" rx="2.5" fill="#E67300" />
          <rect x="55" y="68" width="5" height="15" rx="2.5" fill="#E67300" />
          
          {/* Head */}
          <circle cx="50" cy="42" r="16" fill="#FF8C00" />
          
          {/* Ears - Pointed triangular */}
          <path d="M 38 32 L 34 20 L 42 28 Z" fill="#FF8C00" className="animate-ear-left" />
          <path d="M 62 32 L 66 20 L 58 28 Z" fill="#FF8C00" className="animate-ear-right" />
          
          {/* Inner ears */}
          <path d="M 38 30 L 36 24 L 40 28 Z" fill="#FFB347" />
          <path d="M 62 30 L 64 24 L 60 28 Z" fill="#FFB347" />
          
          {/* Snout */}
          <ellipse cx="50" cy="48" rx="8" ry="6" fill="#FFB347" />
          
          {/* Nose - Triangle */}
          <path d="M 50 46 L 48 50 L 52 50 Z" fill="#FF1493" />
          
          {/* Eyes */}
          <ellipse cx="44" cy="40" rx="3" ry="4" fill="#32CD32" />
          <ellipse cx="56" cy="40" rx="3" ry="4" fill="#32CD32" />
          <ellipse cx="44" cy="41" rx="1.5" ry="2.5" fill="#000" />
          <ellipse cx="56" cy="41" rx="1.5" ry="2.5" fill="#000" />
          <circle cx="44.5" cy="40" r="0.8" fill="#fff" />
          <circle cx="56.5" cy="40" r="0.8" fill="#fff" />
          
          {/* Whiskers */}
          <line x1="30" y1="46" x2="42" y2="46" stroke="#000" strokeWidth="1" />
          <line x1="30" y1="50" x2="42" y2="49" stroke="#000" strokeWidth="1" />
          <line x1="70" y1="46" x2="58" y2="46" stroke="#000" strokeWidth="1" />
          <line x1="70" y1="50" x2="58" y2="49" stroke="#000" strokeWidth="1" />
          
          {/* Mouth */}
          <path d="M 50 50 L 50 52" stroke="#000" strokeWidth="1" />
          <path d="M 50 52 Q 46 54 44 52" stroke="#000" strokeWidth="1" fill="none" />
          <path d="M 50 52 Q 54 54 56 52" stroke="#000" strokeWidth="1" fill="none" />
        </svg>
      </div>
      
      {/* Paw prints trail */}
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
            <svg width="15" height="15" viewBox="0 0 20 20">
              <circle cx="10" cy="8" r="3" fill="rgba(255, 140, 0, 0.3)" />
              <circle cx="6" cy="12" r="2" fill="rgba(255, 140, 0, 0.3)" />
              <circle cx="10" cy="14" r="2" fill="rgba(255, 140, 0, 0.3)" />
              <circle cx="14" cy="12" r="2" fill="rgba(255, 140, 0, 0.3)" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedCat;
