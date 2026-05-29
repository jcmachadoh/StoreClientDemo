import { MMKV } from 'react-native-mmkv';

// Instanciamos la base de datos una sola vez para toda la app (Singleton)
const storage = new MMKV();

export class LocalStorageAdapter {
  
  // --- MEMORIA DEL CATÁLOGO ---
  guardarCatalogoCompleto(datos: any): void {
    storage.set('catalogo_cliente', JSON.stringify(datos));
  }

  obtenerCatalogoCompleto(): any {
    const res = storage.getString('catalogo_cliente');
    return res ? JSON.parse(res) : null;
  }

  // --- SUCURSAL SELECCIONADA ---
  guardarSucursalActiva(sucursalId: string): void {
    storage.set('sucursal_activa', sucursalId);
  }

  obtenerSucursalActiva(): string | null {
    return storage.getString('sucursal_activa') || null;
  }

  // --- GESTIÓN DE SESIÓN DEL CLIENTE (NUEVO) ---
  guardarClienteActivo(cliente: any): void {
    storage.set('cliente_activo_sesion', JSON.stringify(cliente));
  }

  obtenerClienteActivo(): any | null {
    const res = storage.getString('cliente_activo_sesion');
    return res ? JSON.parse(res) : null;
  }

  limpiarClienteActivo(): void {
    storage.delete('cliente_activo_sesion');
  }
}