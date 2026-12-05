import React, { useEffect, useRef } from 'react';
import '../styles/Scroll.css'
type Props = {
    children?: React.ReactNode
  };

const ScrollReveal: React.FC<Props> = ({ children }) => {
  const elementRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.add('visible');
        observer.unobserve(element);
      },
      { rootMargin: '-80px 0px -80px 0px', threshold: 0 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={elementRef} className="hidden">
      {children}
    </div>
  );
};

export default ScrollReveal;
