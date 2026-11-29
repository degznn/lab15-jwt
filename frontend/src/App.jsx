import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<h2>Inicio (temporal)</h2>} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;