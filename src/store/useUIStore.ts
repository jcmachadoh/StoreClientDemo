import { create } from 'zustand';
import { useAppStore } from './useAppStore'; // Importamos tu store de datos

interface UITexts {
  products: string;
  lang: string;
  theme: string;
  stock: string;
  loading: string;
  cartBtn: string;
}

const uiTexts: Record<'es' | 'en', UITexts> = {
  es: { products: 'Nuestros Productos', lang: 'Idioma', theme: 'Tema', stock: 'Stock', loading: 'Cargando Tienda...', cartBtn: 'Ir al Carrito' },
  en: { products: 'Our Products', lang: 'Language', theme: 'Theme', stock: 'Stock', loading: 'Loading Store...', cartBtn: 'Go to Cart' },
};

interface UIStoreState {
  language: 'es' | 'en';
  theme: 'light' | 'dark';
  texts: UITexts;
  setLanguage: (lang: 'es' | 'en') => void;
  toggleTheme: () => void;
}

export const useUIStore = create<UIStoreState>((set, get) => ({
  language: 'es',
  theme: 'light',
  texts: uiTexts.es,

  setLanguage: (lang) => {
    set({ language: lang, texts: uiTexts[lang] });
    // Cuando cambiamos el idioma, mandamos a buscar el JSON correspondiente
    useAppStore.getState().fetchData(lang);
  },

  toggleTheme: () => {
    const newTheme = get().theme === 'light' ? 'dark' : 'light';
    set({ theme: newTheme });
  },
}));