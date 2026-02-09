import { useState } from 'react';

const Buscador = ({ alBuscar }) => {
  const [ciudad, setCiudad] = useState("");

  const enviarDatos = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    if (ciudad.trim()) {
      alBuscar(ciudad);
      setCiudad("");
    }
  };

  return (
    <form onSubmit={enviarDatos} style={{ marginBottom: '30px' }}>
      <input 
        type="text"
        placeholder="Ej: Buenos Aires, Madrid..."
        value={ciudad}
        onChange={(e) => setCiudad(e.target.value)}
        style={{ padding: '12px', borderRadius: '8px 0 0 8px', border: 'none', width: '250px' }}
      />
      <button type="submit" style={{ padding: '12px', borderRadius: '0 8px 8px 0', border: 'none', backgroundColor: '#00d2ff', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
        BUSCAR
      </button>
    </form>
  );
};

export default Buscador;