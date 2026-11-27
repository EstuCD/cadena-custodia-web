import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { CustodiaProvider, useCustodia } from './context/CustodiaContext';

function ListaEvidencias() {
  const { evidencias, cargando, error } = useCustodia();
  if (cargando) return <p>Consultando registros criptográficos...</p>;
  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;

  return (
    <section>
      <h2>Inventario de Evidencias Digitales</h2>
      {evidencias.map((ev) => (
        <article key={ev.id} style={{ border: '1px solid #cbd5e1', padding: '12px', marginBottom: '10px', borderRadius: '6px' }}>
          <strong>{ev.id} - Caso {ev.caso}</strong> ({ev.estado})
          <p>{ev.descripcion}</p>
          <small>SHA-256: <code>{ev.sha256}</code> | Custodio: {ev.custodioActual}</small>
        </article>
      ))}
    </section>
  );
}

function FormularioEvidencia() {
  const { registrarEvidencia } = useCustodia();
  const navigate = useNavigate();
  const [form, setForm] = useState({ caso: '', descripcion: '', sha256: '', custodioActual: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await registrarEvidencia(form);
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', maxWidth: '520px' }}>
      <h2>Registrar Nueva Evidencia</h2>
      <input
        placeholder="Radicado del caso (ej. RAD-2026-901)"
        value={form.caso}
        onChange={(e) => setForm({ ...form, caso: e.target.value })}
        required
      />
      <input
        placeholder="Descripción técnica del elemento"
        value={form.descripcion}
        onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
        required
      />
      <input
        placeholder="Hash SHA-256 (64 caracteres)"
        value={form.sha256}
        onChange={(e) => setForm({ ...form, sha256: e.target.value })}
        required
      />
      <input
        placeholder="Perito custodio"
        value={form.custodioActual}
        onChange={(e) => setForm({ ...form, custodioActual: e.target.value })}
        required
      />
      <button type="submit">Guardar en Cadena de Custodia</button>
    </form>
  );
}

export default function App() {
  return (
    <CustodiaProvider>
      <BrowserRouter>
        <div style={{ fontFamily: 'sans-serif', maxWidth: '860px', margin: '0 auto', padding: '20px' }}>
          <nav style={{ display: 'flex', gap: '16px', marginBottom: '20px', borderBottom: '1px solid #e2e8f0', paddingBottom: '10px' }}>
            <Link to="/">Inventario de Custodia</Link>
            <Link to="/nueva">Registrar Evidencia</Link>
          </nav>
          <Routes>
            <Route path="/" element={<ListaEvidencias />} />
            <Route path="/nueva" element={<FormularioEvidencia />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CustodiaProvider>
  );
}