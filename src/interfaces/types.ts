export interface Coordinates { lat: number; lng: number; }

export interface Sucursal {
  id: string;
  nombre: string;
  direccion: string;
  horario: string;
  coordenadas: Coordinates;
}

export interface Category { 
  id: string; 
  nombre: string; 
  slug: string; 
  active?: boolean; 
}

export interface Promotion { 
  id: string; 
  imagen: string; 
  titulo: string; 
  descripcion: string; 
  enlace?: string; 
}

export interface Product { 
  sku: string; // <-- Cambiado de 'id' a 'sku' (RF27)
  categoria_id: string; 
  name: string; // Lo mantenemos en inglés si tu UI ya lo usa, o mapeamos
  price: number; 
  quantity: number; // Este valor vendrá de cruzarlo con el stock de la sucursal
  images: string[]; // Mapearemos 'imagen' de GitHub a este array para no romper tu UI
  description: string; 
  active: boolean; 
}

export interface CartItem extends Product {
  cartQuantity: number;
}