// src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// ✅ Styles
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './index.css';

// ✅ Wrap with SSRProvider for react-bootstrap compatibility
import { SSRProvider } from 'react-bootstrap';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <SSRProvider>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </SSRProvider>
);
