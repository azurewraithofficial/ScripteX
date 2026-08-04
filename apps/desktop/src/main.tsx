import React from 'react';
import ReactDOM from 'react-dom/client';

import { BrowserRouter } from 'react-router-dom';

import App from './App';

import { AppProviders } from './providers/AppProviders';

import './styles/index.css';

async function bootstrap(): Promise<void> {
  const root = document.getElementById('root');

  if (!root) {
    throw new Error('Root element "#root" was not found.');
  }

  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <BrowserRouter>
        <AppProviders>
          <App />
        </AppProviders>
      </BrowserRouter>
    </React.StrictMode>,
  );
}

bootstrap().catch((error) => {
  console.error('[ScripteX] Failed to start application.', error);
});