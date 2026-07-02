import React from 'react';

function EquipoCard({ equipo }) {
  const badgeStyle = {
    padding: '4px 8px', 
    borderRadius: '4px', 
    fontSize: '12px', 
    fontWeight: 'bold',
    backgroundColor: equipo.estado === 'Al día' ? '#d4efdf' : '#fadbd8', 
    color: equipo.estado === 'Al día' ? '#1e8449' : '#c0392b'
  };

  return (
    <div style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
      <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{equipo.nombre}</span>
      <br />
      <small>Capitán: {equipo.capitan} | </small>
      <span style={badgeStyle}>{equipo.estado}</span>
    </div>
  );
}

export default EquipoCard;