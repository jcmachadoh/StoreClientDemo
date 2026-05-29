import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useUIStore } from '../store/useUIStore';
import { styles } from './PaymentCancelScreen.styles';

export default function PaymentCancelScreen({ navigation }: any) {
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  return (
    <View style={[styles.container, isDark && styles.darkContainer]}>
      <Icon name="close-circle" size={100} color="#ef4444" />
      <Text style={[styles.title, isDark && styles.whiteText]}>Pago Cancelado</Text>
      <Text style={[styles.message, isDark && styles.grayText]}>
        Has cancelado la transacción o hubo un error con Enzona. Tus productos siguen en el carrito.
      </Text>
      
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Cart')}>
        <Text style={styles.buttonText}>Volver al Carrito</Text>
      </TouchableOpacity>
    </View>
  );
}
