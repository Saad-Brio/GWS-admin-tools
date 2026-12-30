import '@fontsource/inter/400.css'; import '@fontsource/inter/500.css'; import '@fontsource/inter/600.css'; import '@fontsource/inter/700.css'; import {Guide} from './Guide'; import {About} from './About';
import React from 'react';
import { Contact } from './Contact';
import { createRoot } from 'react-dom/client';
import App from './App';
import { currentPagePath } from './site-path';
import './styles.css';
import './refinement.css';
import './features.css';
const pagePath = currentPagePath();
const isTest = /^\/test\/?$/.test(pagePath);
const TestHome = React.lazy(() => import('./TestHome'));
const page = isTest ? <React.Suspense fallback={null}><TestHome /></React.Suspense>
  : /^\/contact(?:-us)?\/?$/.test(pagePath) ? <Contact />
  : pagePath.startsWith('/features') ? <Guide />
  : pagePath.startsWith('/about') ? <About /> : <App />;
createRoot(document.getElementById('root')!).render(<React.StrictMode>{page}</React.StrictMode>);

