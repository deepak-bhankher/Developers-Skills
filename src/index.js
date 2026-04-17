
import ReactDOM from 'react-dom/client';
import './index.css';  // Tailwind css import yeh hi se ho raha hoga
import App from './App';

import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
