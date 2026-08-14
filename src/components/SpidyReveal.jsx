import React, { useState, useEffect, useRef } from 'react';

const SpidyReveal = ({ maskImage, portraitImage }) => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const containerRef = useRef(null);
  const requestRef = useRef(null);
  const targetPosition = useRef({ x: 50, y: 50 });
  
  // Is it touched or hovered?
  const [isRevealed, setIsRevealed] = useState(false);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    targetPosition.current = { x, y };
    setIsRevealed(true);
  };

  const handleMouseLeave = () => {
    setIsRevealed(false);
  };

  const handleTouch = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    const y = ((touch.clientY - rect.top) / rect.height) * 100;
    
    targetPosition.current = { x, y };
    setIsRevealed(true);
  };

  const updateMousePosition = () => {
    setMousePosition((prev) => {
      // Lerp for smooth cursor tracking
      const nextX = prev.x + (targetPosition.current.x - prev.x) * 0.12;
      const nextY = prev.y + (targetPosition.current.y - prev.y) * 0.12;
      return { x: nextX, y: nextY };
    });
    requestRef.current = requestAnimationFrame(updateMousePosition);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateMousePosition);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[500px] md:h-[600px] overflow-hidden rounded-xl spidy-hover-area"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouch}
      onTouchStart={handleTouch}
      onTouchEnd={handleMouseLeave}
      style={{
        '--mouse-x': `${mousePosition.x}%`,
        '--mouse-y': `${mousePosition.y}%`,
      }}
    >
      {/* Background Layer: Real Portrait */}
      <img 
        src={portraitImage} 
        alt="Dheeraj Portrait" 
        className="absolute inset-0 w-full h-full object-cover rounded-xl"
      />
      
      {/* Foreground Layer: Spider-Man Mask */}
      <div 
        className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-out ${
          isRevealed ? 'opacity-100' : 'opacity-100'
        }`}
      >
        <img 
          src={maskImage} 
          alt="Spider-Man Mask" 
          className="absolute inset-0 w-full h-full object-cover rounded-xl reveal-mask transition-all duration-300"
          style={{
             // When NOT revealed, the mask should NOT hide the spidy image, it should hide the portrait.
             // Wait, the logic is: Spidy mask is top layer. We want to cut a hole in it to show the portrait underneath.
             // CSS mask-image: black shows the element, transparent hides the element.
             // radial-gradient(circle at X Y, transparent 0%, black 70%) -> creates a hole at X Y.
             maskImage: isRevealed 
               ? 'radial-gradient(circle 120px at var(--mouse-x) var(--mouse-y), transparent 0%, transparent 40%, rgba(0,0,0,0.8) 70%, black 100%)'
               : 'none',
             WebkitMaskImage: isRevealed 
               ? 'radial-gradient(circle 120px at var(--mouse-x) var(--mouse-y), transparent 0%, transparent 40%, rgba(0,0,0,0.8) 70%, black 100%)'
               : 'none'
          }}
        />
      </div>
      
      {/* Overlay web pattern for extra effect */}
      <div className="absolute inset-0 bg-web-pattern pointer-events-none mix-blend-overlay opacity-30"></div>
    </div>
  );
};

export default SpidyReveal;
