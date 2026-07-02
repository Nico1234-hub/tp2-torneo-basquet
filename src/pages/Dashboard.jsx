import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import db from '../data/db.json';

function Dashboard() {
  const navigate = useNavigate();

  const [equipos, setEquipos] = useState(() => {
    const equiposGuardados = localStorage.getItem('equiposBasket');
    return equiposGuardados ? JSON.parse(equiposGuardados) : db.equipos;
  });

  const [partidos, setPartidos] = useState(() => {
    const partidosGuardados = localStorage.getItem('partidosBasket');
    return partidosGuardados ? JSON.parse(partidosGuardados) : db.partidos;
  });
  
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevoCapitan, setNuevoCapitan] = useState('');
  const [nuevoEstado, setNuevoEstado] = useState('Al día'); 

  useEffect(() => {
    localStorage.setItem('equiposBasket', JSON.stringify(equipos));
    localStorage.setItem('partidosBasket', JSON.stringify(partidos));
  }, [equipos, partidos]);

  const handleLogout = () => navigate('/');

  const agregarEquipo = (e) => {
    e.preventDefault();
    
    const nuevoEquipo = {
      id: equipos.length + 1,
      nombre: nuevoNombre,
      capitan: nuevoCapitan,
      estado: nuevoEstado 
    };

    const nuevoPartido = {
      id: partidos.length + 1,
      equipoLocal: nuevoNombre,
      equipoVisitante: "A Confirmar",
      fecha: "Próximamente",
      hora: "TBD",
      resultado: "Pendiente"
    };

    setEquipos([...equipos, nuevoEquipo]); 
    setPartidos([...partidos, nuevoPartido]);

    setNuevoNombre(''); 
    setNuevoCapitan('');
    setNuevoEstado('Al día');
  };

  const styles = {
    container: { padding: '30px', fontFamily: 'Arial, sans-serif', backgroundColor: '#fdf2e9', minHeight: '100vh' },
    header: { display: 'flex', justifyContent: 'space-between', backgroundColor: '#2c3e50', color: 'white', padding: '15px 25px', borderRadius: '10px' },
    card: { backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', marginBottom: '20px' },
    input: { padding: '10px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc', width: '200px' },
    btnPrimary: { padding: '10px 20px', backgroundColor: '#e67e22', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
    btnDanger: { backgroundColor: '#c0392b', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' },
    badge: (estado) => ({
      padding: '4px 8px', 
      borderRadius: '4px', 
      fontSize: '12px', 
      fontWeight: 'bold',
      backgroundColor: estado === 'Al día' ? '#d4efdf' : '#fadbd8', 
      color: estado === 'Al día' ? '#1e8449' : '#c0392b'
    })
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={{ margin: 0 }}>🏀 BasketManager Pro</h1>
        <button onClick={handleLogout} style={styles.btnDanger}>Cerrar Sesión</button>
      </header>

      <div style={{ ...styles.card, marginTop: '30px' }}>
        <h3 style={{ color: '#e67e22', marginTop: 0 }}>➕ Inscribir Nuevo Equipo</h3>
        <form onSubmit={agregarEquipo} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <input 
            style={styles.input}
            type="text" 
            placeholder="Nombre del Equipo" 
            value={nuevoNombre}
            onChange={(e) => setNuevoNombre(e.target.value)}
            required
          />
          <input 
            style={styles.input}
            type="text" 
            placeholder="Nombre del Capitán" 
            value={nuevoCapitan}
            onChange={(e) => setNuevoCapitan(e.target.value)}
            required
          />
          
          <select 
            style={{ ...styles.input, width: '150px' }} 
            value={nuevoEstado} 
            onChange={(e) => setNuevoEstado(e.target.value)}
          >
            <option value="Al día">Al día</option>
            <option value="Debe seña">Debe seña</option>
            <option value="Falta pago">Falta pago</option>
          </select>

          <button type="submit" style={styles.btnPrimary}>Registrar Equipo</button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <section style={styles.card}>
          <h3 style={{ borderBottom: '2px solid #e67e22', paddingBottom: '10px' }}>Equipos Inscriptos</h3>
          {equipos.map(equipo => (
            <div key={equipo.id} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{equipo.nombre}</span>
              <br />
              <small>Capitán: {equipo.capitan} | </small>
              <span style={styles.badge(equipo.estado)}>{equipo.estado}</span>
            </div>
          ))}
        </section>

        <section style={styles.card}>
          <h3 style={{ borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>Próximos Encuentros</h3>
          {partidos.map(partido => (
            <div key={partido.id} style={{ padding: '10px', backgroundColor: '#ebf5fb', borderRadius: '8px', marginBottom: '10px' }}>
              <div style={{ color: '#2980b9', fontWeight: 'bold' }}>{partido.fecha} - {partido.hora}hs</div>
              <div>{partido.equipoLocal} 🆚 {partido.equipoVisitante}</div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;