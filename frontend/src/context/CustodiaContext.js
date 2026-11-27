import { createContext, useContext, useReducer, useEffect } from 'react';
import apiClient from '../services/api';

const CustodiaContext = createContext();

const initialState = {
  evidencias: [],
  cargando: false,
  error: null
};

function custodiaReducer(state, action) {
  switch (action.type) {
    case 'CARGANDO':
      return { ...state, cargando: true, error: null };
    case 'CARGA_EXITOSA':
      return { ...state, cargando: false, evidencias: action.payload };
    case 'AGREGAR_EVIDENCIA':
      return { ...state, evidencias: [action.payload, ...state.evidencias] };
    case 'ERROR':
      return { ...state, cargando: false, error: action.payload };
    default:
      return state;
  }
}

export function CustodiaProvider({ children }) {
  const [state, dispatch] = useReducer(custodiaReducer, initialState);

  const cargarEvidencias = async () => {
    dispatch({ type: 'CARGANDO' });
    try {
      const { data } = await apiClient.get('/evidencias');
      dispatch({ type: 'CARGA_EXITOSA', payload: data });
    } catch (err) {
      dispatch({ type: 'ERROR', payload: 'Error al sincronizar con la API REST.' });
    }
  };

  const registrarEvidencia = async (nuevaEvidencia) => {
    const { data } = await apiClient.post('/evidencias', nuevaEvidencia);
    dispatch({ type: 'AGREGAR_EVIDENCIA', payload: data });
  };

  useEffect(() => {
    cargarEvidencias();
  }, []);

  return (
    <CustodiaContext.Provider value={{ ...state, registrarEvidencia }}>
      {children}
    </CustodiaContext.Provider>
  );
}

export const useCustodia = () => useContext(CustodiaContext);