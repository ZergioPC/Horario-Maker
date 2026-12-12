import { useEffect, useRef, useState } from 'react';
import './App.css';

import { HorarioHeader } from './components/HorarioHeader';
import { HorarioTabs } from './components/HorarioTabs';
import { HorarioAside } from './components/HorarioAside';
import { HorarioBtnNewMat } from './components/HorarioBtnNewMat';
import { HorarioList } from './components/HorarioList';
import { HorarioMain } from './components/HorarioMain';
import { HorarioTable } from './components/HorarioTable';
import { HorarioModal } from './components/HorarioModal';
import { HorarioFormMat } from './components/HorarioFormMat';
import { HorarioModalNuevoTab } from './components/HorarioModalNuevoTab';
import { HorarioAbout } from './components/HorarioAbout';
import { HorarioAjustes } from './components/HorarioAjustes';
import { HorarioImportar } from './components/HorarioImportar';
import { HorarioInicio } from './components/HorarioInicio';
import { HorarioCreditos } from './components/HorarioCreditos';
import { HorarioNovedades } from './components/HorarioNovedades';

import { useHorariosTabs } from './hooks/useHorariosTabs';
import { useNovedades } from './hooks/useNovedades';
import { useLocalStorageState } from './hooks/useLocalStorageState';
import { THEME_STORAGE_KEY, aplicarTema } from './constants/themes';
import { FORMATO_HORA_STORAGE_KEY } from './constants/horarios';
import { exportarHorarioComoImagen } from './utils/exportarHorario';

function App() {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modalNuevoTab, setModalNuevoTab] = useState(false);
  const [modalAbout, setModalAbout] = useState(false);
  const [modalAjustes, setModalAjustes] = useState(false);
  const [modalImportar, setModalImportar] = useState(false);
  const [asideAbierto, setAsideAbierto] = useState(false);
  const [descargando, setDescargando] = useState(false);
  const [tema, setTema] = useLocalStorageState(THEME_STORAGE_KEY, null);
  const [formato12, setFormato12] = useLocalStorageState(FORMATO_HORA_STORAGE_KEY, true);
  const [inicioVisible, setInicioVisible] = useState(()=>!tema);
  const { novedadesAbiertas, abrirNovedades, cerrarNovedades } = useNovedades();
  const tablaRef = useRef(null);

  useEffect(() => {
    aplicarTema(tema);
  }, [tema]);

  const {
    materias,
    tabs,
    tabActivoId,
    conflictos,
    creditosTotales,
    crearTab,
    cerrarTab,
    activarTab,
    crearMateria,
    editarMateria,
    importarMaterias,
    eliminarMateria,
    toggleEnTablero,
    quitarDelTablero,
  } = useHorariosTabs();

  const tabActivo = tabs.find((tab) => tab.id === tabActivoId) ?? tabs[0];

  // En móvil el aside es una hoja inferior: al añadir o quitar una materia se
  // cierra solo para dejar ver el horario. En escritorio el panel siempre está
  // visible, así que cambiar el estado no tiene efecto visual.
  const handleToggleMateria = (id) => {
    toggleEnTablero(id);
    setAsideAbierto(false);
  };

  const handleDescargarHorario = async () => {
    console.log("descargando");
    
    if (descargando || !tablaRef.current) return;
    console.log(tablaRef.current);
    

    setDescargando(true);
    try {
      await exportarHorarioComoImagen({
        nodo: tablaRef.current,
        nombreTab: tabActivo?.nombre,
        nombreApp: 'Horario Maker',
      });
    } catch (error) {
      console.error('Error al exportar el horario:', error);
      alert('No se pudo descargar el horario como imagen.');
    } finally {
      setDescargando(false);
    }
  };

  const handleComenzar = () => {
    if (!tema) setTema('default');
    setInicioVisible(false);
  };

  if (inicioVisible) {
    return (
      <HorarioInicio
        tema={tema}
        onCambiarTema={setTema}
        onComenzar={handleComenzar}
        onImportarMaterias={importarMaterias}
      />
    );
  }

  return (
    <>
      <HorarioHeader
        onAbout={()=>setModalAbout(true)}
        onAjustes={()=>setModalAjustes(true)}
        onDescargar={handleDescargarHorario}
        descargando={descargando}
      />

      <HorarioAside
        abierto={asideAbierto}
        onAbrir={()=>setAsideAbierto(true)}
        onCerrar={()=>setAsideAbierto(false)}
        creditos={creditosTotales}
      >
        <div className="aside-acciones">
          <HorarioBtnNewMat onClick={()=>setModalAbierto(true)}/>
          <HorarioCreditos creditos={creditosTotales} />
        </div>
        <HorarioList
          materias={materias}
          idsEnTablero={tabActivo?.idsEnTablero ?? []}
          onToggle={handleToggleMateria}
          onEditar={editarMateria}
          onEliminar={eliminarMateria}
        />
      </HorarioAside>
      <HorarioMain>
        <HorarioTabs
          tabs={tabs}
          activoId={tabActivoId}
          onActivar={activarTab}
          onCerrar={cerrarTab}
          onCrear={()=>setModalNuevoTab(true)}
        />
        <HorarioTable
          ref={tablaRef}
          conflictos={conflictos}
          onQuitar={quitarDelTablero}
          formato12={formato12}
        />
      </HorarioMain>

      <HorarioModal
        abierto={modalAbierto}
        onCerrar={()=>setModalAbierto(false)}
      >
        <HorarioFormMat
          onCrearMateria={(data)=>{
            crearMateria(data);
            setModalAbierto(false);
          }}
        />
      </HorarioModal>

      <HorarioModalNuevoTab
        abierto={modalNuevoTab}
        onCerrar={()=>setModalNuevoTab(false)}
        onCreate={(nombre)=>{
          crearTab(nombre);
          setModalNuevoTab(false);
        }}
      />

      <HorarioAbout
        abierto={modalAbout}
        onCerrar={()=>setModalAbout(false)}
        onVerNovedades={()=>{
          setModalAbout(false);
          abrirNovedades();
        }}
      />

      <HorarioNovedades
        abierto={novedadesAbiertas}
        onCerrar={cerrarNovedades}
      />

      <HorarioAjustes
        abierto={modalAjustes}
        onCerrar={()=>setModalAjustes(false)}
        tema={tema}
        onCambiarTema={setTema}
        formato12={formato12}
        onCambiarFormato12={setFormato12}
        onImportar={()=>{
          setModalAjustes(false);
          setModalImportar(true);
        }}
      />

      <HorarioModal
        abierto={modalImportar}
        onCerrar={()=>setModalImportar(false)}
        titulo="Importar materias"
      >
        <HorarioImportar onImportar={importarMaterias}/>
      </HorarioModal>
    </>
  )
}

export default App
