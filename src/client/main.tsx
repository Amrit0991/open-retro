/// <reference types="vite/client" />
import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import { App } from './App';
import './styles.css';

const root = createRoot(document.getElementById('root')!);
if (import.meta.env.DEV && location.pathname === '/dog') {
  const Playground = lazy(() => import('./dog/Playground').then((m) => ({ default: m.Playground })));
  root.render(<Suspense><Playground /></Suspense>);
} else {
  root.render(<App />);
}
