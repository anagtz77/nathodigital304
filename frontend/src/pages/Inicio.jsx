// =========================================================
// Inicio.jsx — Página principal de Ñätho Digital
// Orden de las secciones:
//   1. Banner con 3 imágenes de Las Moras   (HeroBanner)
//   2. Conoce Las Moras: ubicación e historia ──┐
//   3. Imágenes de la comunidad                 ├─ EQUIPO 1
//   4. ¿Por qué visitar Las Moras?            ──┘
//   5. Explora la plataforma (accesos a los módulos)
//
// EQUIPO 1: NO programen en este archivo. Su código va en
// src/components/home/equipo1/ (un archivo por sección).
// =========================================================
import HeroBanner from '../components/home/HeroBanner'
import ExploraPlataforma from '../components/home/ExploraPlataforma'
 
// Secciones del EQUIPO 1
import ConoceLasMoras from '../components/home/equipo1/ConoceLasMoras'
import GaleriaComunidad from '../components/home/equipo1/GaleriaComunidad'
import PorQueVisitar from '../components/home/equipo1/PorQueVisitar'
 
export default function Inicio() {
  return (
    <>
      {/* 1. Banner */}
      <HeroBanner />
 
      {/* 2, 3 y 4. Secciones del EQUIPO 1 */}
      <ConoceLasMoras />
      <GaleriaComunidad />
      <PorQueVisitar />
 
      {/* 5. Explora la plataforma */}
      <ExploraPlataforma />
    </>
  )
}
