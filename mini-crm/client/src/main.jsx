import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1d27',
            color: '#e8eaf2',
            border: '1px solid #2e3347',
            fontSize: '0.88rem',
            borderRadius: '10px',
          },
          success: { iconTheme: { primary: '#4caf7d', secondary: '#1a1d27' } },
          error:   { iconTheme: { primary: '#e05c5c', secondary: '#1a1d27' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
