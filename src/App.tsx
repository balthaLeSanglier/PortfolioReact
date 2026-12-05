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
        const greenX = 58 + Math.sin(cycle * 0.75 + 1.1) * 18;
        const greenY = 63 + Math.cos(cycle * 1.1 - 0.6) * 15;
        const yellowX = 86 + Math.sin(cycle * 0.52 + 0.7) * 10;
        const yellowY = 14 + Math.cos(cycle * 0.82 + 0.4) * 9;
        const portraitProgress = Math.min(
          Math.max(window.scrollY / Math.max(window.innerHeight * 0.85, 1), 0),
          1
        );
        const portraitCycle = portraitProgress * Math.PI * 2;
        const portraitPlateX = Math.sin(portraitCycle * 0.65) * 24;
        const portraitPlateY = (1 - Math.cos(portraitCycle * 0.75)) * 9;
        const portraitPlateRotation = Math.sin(portraitCycle * 0.7) * 4.5;

        root.style.setProperty('--red-glow-x', `${x.toFixed(1)}%`);
        root.style.setProperty('--red-glow-y', `${y.toFixed(1)}%`);
        root.style.setProperty('--red-glow-width', `${width.toFixed(1)}%`);
        root.style.setProperty('--red-glow-height', `${height.toFixed(1)}%`);
        root.style.setProperty('--green-glow-x', `${greenX.toFixed(1)}%`);
        root.style.setProperty('--green-glow-y', `${greenY.toFixed(1)}%`);
        root.style.setProperty('--yellow-glow-x', `${yellowX.toFixed(1)}%`);
        root.style.setProperty('--yellow-glow-y', `${yellowY.toFixed(1)}%`);
        root.style.setProperty('--portrait-plate-x', `${portraitPlateX.toFixed(1)}px`);
        root.style.setProperty('--portrait-plate-y', `${portraitPlateY.toFixed(1)}px`);
        root.style.setProperty('--portrait-plate-rotation', `${portraitPlateRotation.toFixed(2)}deg`);

        const viewportHeight = Math.max(window.innerHeight, 1);
        const parallaxUpdates: Array<{ element: HTMLElement; offset: number }> = [];
        document.querySelectorAll<HTMLElement>('.projectImage, .journeyNode').forEach((element) => {
          const isProjectImage = element.classList.contains('projectImage');
          const container = element.closest<HTMLElement>(isProjectImage ? '.Project' : '.journeyEntry');
          if (!container) return;

          const bounds = container.getBoundingClientRect();
          if (bounds.bottom < -80 || bounds.top > viewportHeight + 80) return;

          const centerOffset = bounds.top + bounds.height / 2 - viewportHeight / 2;
          const range = (viewportHeight + bounds.height) / 2;
          const position = Math.max(-1, Math.min(1, centerOffset / range));
          const amplitude = isProjectImage ? 12 : 4;
          parallaxUpdates.push({ element, offset: -position * amplitude });
        });

        parallaxUpdates.forEach(({ element, offset }) => {
          element.style.setProperty('--local-parallax-y', `${offset.toFixed(1)}px`);
        });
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
      root.style.removeProperty('--green-glow-x');
      root.style.removeProperty('--green-glow-y');
      root.style.removeProperty('--yellow-glow-x');
      root.style.removeProperty('--yellow-glow-y');
      root.style.removeProperty('--portrait-plate-x');
      root.style.removeProperty('--portrait-plate-y');
      root.style.removeProperty('--portrait-plate-rotation');
      document.querySelectorAll<HTMLElement>('.projectImage, .journeyNode').forEach((element) => {
        element.style.removeProperty('--local-parallax-y');
      });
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
