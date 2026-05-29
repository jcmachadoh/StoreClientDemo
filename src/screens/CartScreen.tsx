/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator, Linking, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';
import Icon from 'react-native-vector-icons/Ionicons';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Toast from 'react-native-toast-message'; // <-- IMPORTAMOS TOAST

import { useAppStore } from '../store/useAppStore';
import { useUIStore } from '../store/useUIStore';
import { startEnzonaCheckout } from '../services/enzonaService';
import { shareOrderWithScreenshot } from '../services/whatsappService';
import { styles } from './CartScreen.styles';

export default function CartScreen({ navigation }: any) {
  const { cart, removeFromCart, getTotalPrice, getTotalItems, company, clearCart, setLastOrder } = useAppStore();
  const { theme } = useUIStore();
  const insets = useSafeAreaInsets();
  const isDark = theme === 'dark';

  const [isProcessing, setIsProcessing] = useState(false);
  const [showPaymentInfo, setShowPaymentInfo] = useState(false);
  const [customerName, setCustomerName] = useState('');

  // --- MANEJADORES DE ACCIÓN ---
  const handleEnzonaPayment = async () => {
    if (!customerName.trim()) {
      return Toast.show({ type: 'error', text1: 'Atención', text2: 'Por favor, dinos tu nombre para la orden.' });
    }
    
    setIsProcessing(true);
    try {
      setLastOrder(getTotalItems(), getTotalPrice());
      const url = await startEnzonaCheckout(cart, getTotalPrice(), customerName);
      if (url) await Linking.openURL(url);
    } catch (error: any) {
      navigation.navigate('PaymentCancel');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleManualWhatsApp = async () => {
    if (!customerName.trim()) {
      return Toast.show({ type: 'error', text1: 'Atención', text2: 'Por favor, dinos tu nombre.' });
    }
    if (!company?.whatsapp) {
      return Toast.show({ type: 'error', text1: 'Error', text2: 'El comercio no tiene WhatsApp configurado.' });
    }

    try {
      const sent = await shareOrderWithScreenshot(cart, getTotalPrice(), customerName, company.whatsapp);
      if (sent) {
        setTimeout(() => { clearCart(); navigation.navigate('Inicio'); }, 500);
      }
    } catch (e) { 
      console.log("Envío cancelado"); 
    }
  };

  const copy = (text: string, label: string) => {
    Clipboard.setString(text);
    Toast.show({
      type: 'success',
      text1: '¡Copiado!',
      text2: `${label} copiado al portapapeles.`,
      position: 'top'
    });
  };

  // --- DESCARGA DE IMAGEN A LA GALERÍA ---
  const downloadQR = (url: string) => {
    const { dirs } = ReactNativeBlobUtil.fs;
    ReactNativeBlobUtil.config({
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true, 
        notification: true,       
        mediaScannable: true,     
        title: 'QR_Enzona_Tienda.jpg',
        path: `${dirs.PictureDir}/QR_Enzona_Tienda.jpg`, 
      }
    })
    .fetch('GET', url)
    .then((res) => {
      Toast.show({
        type: 'success',
        text1: '¡Descarga Completa!',
        text2: 'El QR se guardó en tu galería.',
      });
    })
    .catch((err) => {
      Toast.show({ type: 'error', text1: 'Error', text2: 'No se pudo descargar la imagen.' });
      console.error(err);
    });
  };

  // --- RENDERIZADO DEL ENCABEZADO ---
  const renderHeader = () => (
    <View style={styles.headerPadding}>
      <View style={[styles.card, isDark && styles.darkCard]}>
        <Text style={[styles.label, isDark && styles.whiteText]}>¿A nombre de quién va la compra?</Text>
        <TextInput
          style={[styles.input, isDark && styles.darkInput]}
          placeholder="Tu nombre completo..."
          placeholderTextColor="#9ca3af"
          value={customerName}
          onChangeText={setCustomerName}
        />
      </View>

      <View style={[styles.accordionContainer, isDark && styles.darkCard]}>
        <TouchableOpacity style={styles.accordionHeader} onPress={() => setShowPaymentInfo(!showPaymentInfo)} activeOpacity={0.7}>
          <View style={styles.row}>
            <Icon name="wallet-outline" size={22} color="#2563eb" />
            <Text style={[styles.accordionTitle, isDark && styles.whiteText]}>Datos de Pago Manual</Text>
          </View>
          <Icon name={showPaymentInfo ? "chevron-up" : "chevron-down"} size={20} color="#9ca3af" />
        </TouchableOpacity>

        {showPaymentInfo && (
          <View style={[styles.paymentDetails, isDark && styles.darkBorder]}>
            {company?.accountNumber && (
              <View style={styles.infoBox}>
                <Text style={styles.infoLabel}>Tarjeta/Cuenta:</Text>
                <View style={styles.rowBetween}>
                  <Text style={[styles.infoVal, isDark && styles.whiteText]}>{company.accountNumber}</Text>
                  <TouchableOpacity onPress={() => copy(company.accountNumber!, "Número de tarjeta")}>
                    <Icon name="copy-outline" size={24} color="#2563eb" />
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {company?.enzonaPhone && (
              <View style={styles.infoBox}>
                <Text style={styles.infoLabel}>Teléfono para Enzona:</Text>
                <View style={styles.rowBetween}>
                  <Text style={[styles.infoVal, isDark && styles.whiteText]}>{company.enzonaPhone}</Text>
                  <TouchableOpacity onPress={() => copy(company.enzonaPhone!, "Teléfono")}>
                    <Icon name="copy-outline" size={24} color="#2563eb" />
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {company?.enzonaQR && (
              <View style={styles.qrSection}>
                <Text style={styles.infoLabel}>Código QR de Pago:</Text>
                <Image source={{ uri: company.enzonaQR }} style={styles.qr} />
                
                <TouchableOpacity style={styles.downloadBtn} onPress={() => downloadQR(company.enzonaQR!)}>
                  <Icon name="download-outline" size={20} color="#fff" />
                  <Text style={styles.downloadText}>Guardar en Galería</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      </View>

      <Text style={[styles.sectionTitle, isDark && styles.whiteText]}>Resumen de Productos</Text>
    </View>
  );

  return (
    <View style={[styles.container, isDark && styles.darkContainer]}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader()}
        ListEmptyComponent={<Text style={styles.empty}>Carrito vacío</Text>}
        renderItem={({ item }) => (
          <View style={[styles.itemRow, isDark && styles.darkItem]}>
            <Image source={{ uri: item.images[0] }} style={styles.thumb} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.itemName, isDark && styles.whiteText]}>{item.name}</Text>
              <Text style={styles.itemPrice}>{item.cartQuantity} x ${item.price.toFixed(2)}</Text>
            </View>
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Icon name="trash-outline" size={22} color="#ef4444" />
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 180 }}
      />
      
      {cart.length > 0 && (
        <View style={[styles.footer, isDark && styles.darkFooter, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <Text style={[styles.totalText, isDark && styles.whiteText]}>Total: ${getTotalPrice().toFixed(2)} CUP</Text>
          
          <TouchableOpacity style={styles.enzonaBtn} onPress={handleEnzonaPayment} disabled={isProcessing}>
            {isProcessing ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Pagar con Bulevar Enzona</Text>}
          </TouchableOpacity>

          <TouchableOpacity style={styles.waBtn} onPress={handleManualWhatsApp}>
            <Text style={styles.btnText}>Adjuntar captura a WhatsApp</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
