/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { LocalStorageAdapter } from '../infrastructure/storage/LocalStorageAdapter';
import { GitHubDispatchAdapter } from '../infrastructure/api/GitHubDispatchAdapter';
import { GitHubApiAdapter } from '../infrastructure/api/GitHubApiAdapter'; // El de lectura normal

interface AuthState {
  clienteActivo: any | null;
  cargando: boolean;
  
  inicializarSesion: () => void;
  iniciarSesion: (telefono: string, hashPass: string) => Promise<{ exito: boolean; mensaje: string }>;
  solicitarRegistro: (datosCliente: any) => Promise<{ exito: boolean; mensaje: string }>;
  cerrarSesion: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  clienteActivo: null,
  cargando: true,

  inicializarSesion: () => {
    const localDb = new LocalStorageAdapter();
    // NOTA: Debes agregar obtenerClienteActivo() a tu LocalStorageAdapter
    const cliente = localDb.obtenerClienteActivo(); 
    set({ clienteActivo: cliente, cargando: false });
  },

  iniciarSesion: async (telefono, hashPass) => {
    set({ cargando: true });
    try {
      const githubApi = new GitHubApiAdapter('TU_TOKEN_DE_SOLO_LECTURA_DE_GITHUB');
      const { data } = await githubApi.getFile<any>(`clientes/cliente_${telefono}.json`);
      
      // Verificamos si existe y la contraseña coincide
      if (data && data.hash_password === hashPass) {
        const localDb = new LocalStorageAdapter();
        localDb.guardarClienteActivo(data);
        set({ clienteActivo: data, cargando: false });
        return { exito: true, mensaje: 'Bienvenido de nuevo' };
      }
      
      set({ cargando: false });
      return { exito: false, mensaje: 'Teléfono o contraseña incorrectos' };
    } catch (error) {
      set({ cargando: false });
      return { exito: false, mensaje: 'Usuario no encontrado o sin conexión' };
    }
  },

  solicitarRegistro: async (datosCliente) => {
    // Aquí es donde usamos el dispatch para solicitar el PIN por correo
    const dispatch = new GitHubDispatchAdapter();
    
    // Le decimos a GitHub: "Inicia el flujo de registro_cliente con estos datos"
    const exito = await dispatch.dispararEvento('solicitud_registro', datosCliente);
    
    if (exito) {
      return { exito: true, mensaje: 'Te hemos enviado un PIN al correo para verificar tu cuenta.' };
    } else {
      return { exito: false, mensaje: 'Error al procesar la solicitud. Revisa tu conexión.' };
    }
  },

  cerrarSesion: () => {
    const localDb = new LocalStorageAdapter();
    localDb.limpiarClienteActivo(); // Agregar este método al LocalStorageAdapter
    set({ clienteActivo: null });
  }
}));