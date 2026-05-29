/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { CartItem, Category, Product, Promotion, Sucursal } from '../interfaces/types';
import { LocalStorageAdapter } from '../infrastructure/storage/LocalStorageAdapter';
import { GitHubApiAdapter } from '../infrastructure/api/GitHubApiAdapter'; // Asegúrate de haberlo copiado de la AdminApp

// ⚠️ Este token debe tener permisos ÚNICAMENTE de lectura sobre el repositorio
const GITHUB_READ_TOKEN = 'TU_TOKEN_DE_SOLO_LECTURA_DE_GITHUB';

interface StoreState {
  sucursales: Sucursal[];
  sucursalActiva: Sucursal | null;
  categories: Category[];
  products: Product[];
  promotions: Promotion[];
  cart: CartItem[];
  loading: boolean;
  
  setSucursalActiva: (sucursal: Sucursal) => void;
  fetchData: () => Promise<void>;
  addToCart: (product: Product, quantity: number) => void;
  getTotalItems: () => number;
  removeFromCart: (productSku: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  
  lastOrder: { totalItems: number; totalPrice: number } | null;
  setLastOrder: (items: number, total: number) => void;
}

export const useAppStore = create<StoreState>((set, get) => ({
  sucursales: [],
  sucursalActiva: null,
  categories: [],
  products: [],
  promotions: [],
  cart: [],
  loading: true,
  lastOrder: null,

  setSucursalActiva: (sucursal) => {
    const localDb = new LocalStorageAdapter();
    localDb.guardarSucursalActiva(sucursal.id);
    set({ sucursalActiva: sucursal });
    get().fetchData(); // Recargamos para traer el stock de esa nueva sucursal
  },

  fetchData: async () => {
    set({ loading: true });
    const localDb = new LocalStorageAdapter();
    const githubApi = new GitHubApiAdapter(GITHUB_READ_TOKEN);
    
    // 1. Cargamos rápido de la caché local (Offline-First)
    const cache = localDb.obtenerCatalogoCompleto();
    if (cache) {
      set({ ...cache, loading: false });
    }

    try {
      // 2. Intentamos traer datos frescos en paralelo
      const [sucRes, catRes, prodRes, promoRes] = await Promise.all([
        githubApi.getFile<any>('registro_sucursales.json').catch(() => ({ data: { sucursales: [] } })),
        githubApi.getFile<any>('categorias.json').catch(() => ({ data: { categorias: [] } })),
        githubApi.getFile<any>('productos.json').catch(() => ({ data: { productos: [] } })),
        githubApi.getFile<any>('banners.json').catch(() => ({ data: { banners: [] } }))
      ]);

      const sucursales = sucRes.data.sucursales || [];
      
      // Determinamos la sucursal activa
      let activaId = localDb.obtenerSucursalActiva();
      if (!activaId && sucursales.length > 0) activaId = sucursales[0].id;
      const sucursalActiva = sucursales.find((s: any) => s.id === activaId) || sucursales[0];

      // Descargamos el stock específico de la sucursal activa
      let stockSucursal: any[] = [];
      if (sucursalActiva) {
        const sufijo = sucursalActiva.id.replace('suc-', '').replace(/-/g, '_');
        const stockRes = await githubApi.getFile<any>(`sucursal_${sufijo}/stock_${sufijo}.json`).catch(() => ({ data: { stock: [] } }));
        stockSucursal = stockRes.data.stock || [];
      }

      // 3. FUSIÓN: Mapeamos los productos de GitHub a la interfaz visual y les inyectamos su stock real
      const productosMapeados: Product[] = (prodRes.data.productos || []).map((p: any) => {
        const stockReal = stockSucursal.find((s: any) => s.sku === p.sku)?.cantidad || 0;
        return {
          sku: p.sku,
          categoryId: p.categoria_id,
          name: p.nombre, // Mapeo a tu UI
          price: p.precio,
          quantity: stockReal, // ¡Inyectamos el stock de la sucursal!
          images: p.imagen ? [p.imagen] : [], // Mapeo a array para no romper tu UI
          description: p.descripcion,
          active: p.activo
        };
      });

      const nuevosDatos = {
        sucursales,
        sucursalActiva,
        categories: catRes.data.categorias || [],
        products: productosMapeados,
        promotions: promoRes.data.banners || []
      };

      // 4. Guardamos en caché y actualizamos pantalla
      localDb.guardarCatalogoCompleto(nuevosDatos);
      set({ ...nuevosDatos, loading: false });

    } catch (error) {
      console.log("Modo Offline: No se pudo contactar con GitHub. Usando caché local.");
      set({ loading: false });
    }
  },

  addToCart: (product, quantity = 1) => {
    const { cart } = get();
    // ⚠️ Importante: Buscamos por SKU ahora
    const existing = cart.find(item => item.sku === product.sku);

    if (existing) {
      set({
        cart: cart.map(item => item.sku === product.sku ? { ...item, cartQuantity: item.cartQuantity + quantity } : item)
      });
    } else {
      set({ cart: [...cart, { ...product, cartQuantity: quantity }] });
    }
  },

  getTotalItems: () => get().cart.reduce((total, item) => total + item.cartQuantity, 0),
  
  removeFromCart: (productSku: string) => {
    const { cart } = get();
    set({ cart: cart.filter(item => item.sku !== productSku) });
  },

  clearCart: () => set({ cart: [] }),
  
  getTotalPrice: () => get().cart.reduce((total, item) => total + (item.price * item.cartQuantity), 0),
  
  setLastOrder: (items, total) => set({ lastOrder: { totalItems: items, totalPrice: total } }),
}));