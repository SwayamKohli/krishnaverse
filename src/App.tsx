import { Routes, Route } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import Session    from './pages/Session';

export default function App() {
  return (
    <Routes>
      <Route path="/"        element={<Onboarding />} />
      <Route path="/session" element={<Session />}    />
    </Routes>
  );
}