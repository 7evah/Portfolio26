import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const isInteractive = (el) =>
  el.tagName.toLowerCase() === 'a' ||
  el.tagName.toLowerCase() === 'button' ||
  el.closest('.magnetic-btn') ||
  el.closest('.project-row');

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    document.documentElement.classList.add('custom-cursor-active');

    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (isInteractive(e.target)) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e) => {
      const related = e.relatedTarget;
      if (!related || !isInteractive(related)) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      isMounted.current = false;
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      <motion.div
        className="custom-cursor-dot"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
      />
      <motion.div
        className={`custom-cursor-outline ${isHovering ? 'hovering' : ''}`}
        animate={{
          x: mousePosition.x - (isHovering ? 40 : 20),
          y: mousePosition.y - (isHovering ? 40 : 20),
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.15 }}
      />
    </>
  );
};

export default CustomCursor;
