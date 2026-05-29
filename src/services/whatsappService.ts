import Share, { Social } from 'react-native-share';
import { launchImageLibrary } from 'react-native-image-picker';
import { CartItem } from '../interfaces/types';

export const shareOrderWithScreenshot = async (cart: CartItem[], total: number, name: string, phone: string) => {
  const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.8 });
  
  if (result.didCancel || !result.assets) return false;

  let msg = `👤 *CLIENTE:* ${name}\n`;
  msg += `📝 *ORDEN:* (Transferencia Manual)\n\n`;
  cart.forEach(item => {
    msg += `• ${item.cartQuantity}x ${item.name} - $${(item.price * item.cartQuantity).toFixed(2)}\n`;
  });
  msg += `\n💰 *TOTAL: $${total.toFixed(2)} CUP*\n\nAdjunto comprobante de pago.`;

  await Share.shareSingle({
    message: msg,
    url: result.assets[0].uri,
    social: Social.Whatsapp,
    whatsAppNumber: `53${phone}`
  } as any);

  return true;
};