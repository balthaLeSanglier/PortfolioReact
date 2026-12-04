import React, { useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import Home from './pages/Home';

const App: React.FC = () => {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let frame = 0;
    const updateGlow = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollRange = Math.max(root.scrollHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(window.scrollY / scrollRange, 0), 1);
        const cycle = progress * Math.PI * 2;
        const x = 50 + Math.sin(cycle - Math.PI / 2) * 34;
        const y = 50 + Math.sin(cycle * 2 - Math.PI / 2) * 28;
        const width = 28 + (Math.sin(cycle) + 1) * 11;
        const height = 26 + (Math.cos(cycle) + 1) * 9;

        root.style.setProperty('--red-glow-x', `${x.toFixed(1)}%`);
        root.style.setProperty('--red-glow-y', `${y.toFixed(1)}%`);
        root.style.setProperty('--red-glow-width', `${width.toFixed(1)}%`);
        root.style.setProperty('--red-glow-height', `${height.toFixed(1)}%`);
      });
    };

    updateGlow();
    window.addEventListener('scroll', updateGlow, { passive: true });
    window.addEventListener('resize', updateGlow);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateGlow);
      window.removeEventListener('resize', updateGlow);
      root.style.removeProperty('--red-glow-x');
      root.style.removeProperty('--red-glow-y');
      root.style.removeProperty('--red-glow-width');
      root.style.removeProperty('--red-glow-height');
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Home />
    </ThemeProvider>
  );
};

export default App;
