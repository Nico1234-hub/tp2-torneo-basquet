import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import db from '../data/db.json';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); 
    
    const usuarioEncontrado = db.usuarios.find(
      (user) => user.username === username && user.password === password
    );

    if (usuarioEncontrado) {
      setError('');
      navigate('/dashboard');
    } else {
      setError('Usuario o contraseña incorrectos');
    }
  };

  
  const styles = {
    container: { 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh', 
      backgroundColor: '#fdf2e9', 
      fontFamily: 'Arial, sans-serif' 
    },
    card: { 
      backgroundColor: 'white', 
      padding: '40px', 
      borderRadius: '12px', 
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)', 
      width: '100%', 
      maxWidth: '400px', 
      textAlign: 'center' 
    },
    title: { color: '#2c3e50', marginBottom: '5px', fontSize: '26px' },
    subtitle: { color: '#e67e22', marginBottom: '30px', fontSize: '14px', fontWeight: 'bold', letterSpacing: '1px' },
    formGroup: { marginBottom: '20px', textAlign: 'left' },
    label: { display: 'block', marginBottom: '8px', color: '#555', fontWeight: 'bold', fontSize: '14px' },
    input: { 
      width: '100%', 
      padding: '12px', 
      borderRadius: '5px', 
      border: '1px solid #ccc', 
      boxSizing: 'border-box', 
      fontSize: '16px' 
    },
    button: { 
      width: '100%', 
      padding: '14px', 
      backgroundColor: '#e67e22', 
      color: 'white', 
      border: 'none', 
      borderRadius: '5px', 
      cursor: 'pointer', 
      fontSize: '16px', 
      fontWeight: 'bold', 
      marginTop: '10px' 
    },
    errorBox: { 
      color: '#c0392b', 
      fontWeight: 'bold', 
      marginTop: '20px', 
      backgroundColor: '#fadbd8', 
      padding: '10px', 
      borderRadius: '5px',
      fontSize: '14px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🏀 BasketManager Pro</h2>
        <div style={styles.subtitle}>INICIAR SESIÓN</div>
        
        <form onSubmit={handleLogin}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Usuario</label>
            <input 
              style={styles.input}
              type="text" 
              placeholder="Ej: admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Contraseña</label>
            <input 
              style={styles.input}
              type="password" 
              placeholder="******"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" style={styles.button}>
            Entrar a la Cancha
          </button>

         
          {error && <div style={styles.errorBox}>{error}</div>}
        </form>
      </div>
    </div>
  );
}

export default Login;