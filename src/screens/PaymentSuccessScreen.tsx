import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAppStore } from '../store/useAppStore';
import { useUIStore } from '../store/useUIStore';
import { styles } from './PaymentSuccessScreen.styles';

export default function PaymentSuccessScreen({ navigation }: any) {
  const { clearCart, lastOrder, company } = useAppStore();
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  useEffect(() => {
    // Vaciamos el carrito real, pero los datos del resumen quedaron en lastOrder
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNotifyStore = () => {
    if (!company?.whatsapp) return Alert.alert("Error", "El comercio no tiene WhatsApp configurado.");

    const items = lastOrder?.totalItems || 0;
    const total = lastOrder?.totalPrice?.toFixed(2) || '0.00';

    const message = `✅ *PAGO AUTOMÁTICO REALIZADO*\n\n¡Hola! Acabo de realizar un pago exitoso mediante el Bulevar Enzona.\n\n• *Productos comprados:* ${items}\n• *Monto total pagado:* $${total} CUP\n\nQuedo a la espera de mi orden. ¡Gracias!`;

    const url = `whatsapp://send?phone=53${company.whatsapp}&text=${encodeURIComponent(message)}`;
    
    Linking.openURL(url).catch(() => 
      Alert.alert("Error", "Asegúrate de tener WhatsApp instalado en este dispositivo.")
    );
  };

  return (
    <View style={[styles.container, isDark && styles.darkContainer]}>
      <Icon name="checkmark-circle" size={100} color="#25D366" />
      <Text style={[styles.title, isDark && styles.whiteText]}>¡Pago Exitoso!</Text>
      <Text style={[styles.message, isDark && styles.grayText]}>
        Tu orden ha sido procesada correctamente por Enzona.
      </Text>
      
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.notifyBtn} onPress={handleNotifyStore}>
          <Icon name="logo-whatsapp" size={24} color="#fff" style={styles.btnIcon} />
          <Text style={styles.notifyBtnText}>Notificar a la Tienda</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.homeBtnText}>Volver al Inicio</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
