import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerPrivado, logout } from '../services/auth';

function Inicio() {
  const [mensaje, setMensaje] = useState('Cargando...');
  const navigate = useNavigate();

  useEffect(() => {
    obtenerPrivado()
      .then((data) => setMensaje(data.mensaje))
      .catch(() => {
        logout();
        navigate('/login');
      });
  }, [navigate]);

  const cerrarSesion = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '80px' }}>
      <h1>Página privada</h1>
      <p>Respuesta del backend: {mensaje}</p>
      <button onClick={cerrarSesion} style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default Inicio;