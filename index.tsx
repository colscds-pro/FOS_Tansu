import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Register PWA Service Worker for Add to Homescreen & static asset caching
registerSW({
  immediate: true,
  onRegisteredSW(swUrl) {
    console.log('PWA Service Worker registered:', swUrl);
  },
  onRegisterError(error) {
    console.error('PWA Service Worker registration failed:', error);
  },
});
