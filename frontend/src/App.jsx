import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Inicio from './pages/Inicio';
import EnConstruccion from './components/ui/EnConstruccion';
import Lecciones from './pages/lecciones/Lecciones';
import Cuento from './pages/lecciones/Cuento';
import Practica from './pages/lecciones/Practica';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/lecciones" element={<Lecciones />} />
        <Route path="/lecciones/cuentos/:clave" element={<Cuento />} />
        <Route path="/lecciones/practica/:clave" element={<Practica />} />
        <Route path="*" element={<EnConstruccion />} />
      </Route>
    </Routes>
  );
}