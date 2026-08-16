import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Page from './pages/Page.jsx';
import './styles.css';

const routes = [
  ['/', 'index'],
  ['/veterinary', 'veterinary'],
  ['/grooming', 'grooming'],
  ['/gallery', 'gallery'],
  ['/events', 'events'],
];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map(([path, page]) => (
          <Route key={path} path={path} element={<Page page={page} />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
