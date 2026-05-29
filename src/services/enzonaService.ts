import { encode } from 'base-64';
import { CartItem } from '../interfaces/types';

const ENZONA_KEY = 'TU_CONSUMER_KEY_DE_PRUEBA';
const ENZONA_SECRET = 'TU_CONSUMER_SECRET_DE_PRUEBA';
const API_URL = 'https://apisandbox.enzona.net'; 

export const startEnzonaCheckout = async (cart: CartItem[], total: number, customerName: string) => {
  const credentials = encode(`${ENZONA_KEY}:${ENZONA_SECRET}`);
  
  // 1. Obtener Token
  const tokenRes = await fetch(`${API_URL}/token`, {
    method: 'POST',
    headers: { 'Authorization': `Basic ${credentials}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials'
  });
  
  if (!tokenRes.ok) throw new Error("Error de autenticación con Enzona");
  const { access_token } = await tokenRes.json();

  // 2. Crear el Pago
  const paymentRes = await fetch(`${API_URL}/payment/v1.0.0/payments`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${access_token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      description: `Pedido de ${customerName}`,
      currency: "CUP",
      amount: { total: total.toFixed(2) },
      items: cart.map(i => ({
        name: i.name,
        quantity: i.cartQuantity,
        price: i.price.toFixed(2),
        description: "Producto MultiStore"
      })),
      return_url: "multistore://pago-exitoso", 
      cancel_url: "multistore://pago-cancelado"
    })
  });

  if (!paymentRes.ok) throw new Error("No se pudo crear el ticket de pago");
  const data = await paymentRes.json();
  
  return data.links.find((l: any) => l.rel === 'confirm')?.href;
};