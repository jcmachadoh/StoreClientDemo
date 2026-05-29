import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { useUIStore } from '../store/useUIStore';
import QuantityModal from '../components/QuantityModal'; // IMPORTAMOS EL MODAL
import { styles } from './ProductDetailScreen.styles';

export default function ProductDetailScreen({ route, navigation }: any) {
  const { productId } = route.params;
  const { products, addToCart } = useAppStore();
  const { theme, texts } = useUIStore();
  const isDark = theme === 'dark';

  // --- ESTADO PARA EL MODAL (Solo necesitamos saber si está visible) ---
  const [modalVisible, setModalVisible] = useState(false);

  const product = products.find(p => p.id === productId);

  if (!product) return <Text style={{ padding: 20, textAlign: 'center' }}>Producto no encontrado</Text>;

  return (
    <>
      <ScrollView style={[styles.container, isDark && styles.darkContainer]}>
        <Image source={{ uri: product.images[0] }} style={styles.mainImage} />
        
        <View style={styles.infoSection}>
          <Text style={[styles.title, isDark && styles.whiteText]}>{product.name}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          
          <View style={styles.divider} />
          
          <Text style={[styles.descriptionTitle, isDark && styles.whiteText]}>Descripción</Text>
          <Text style={[styles.description, isDark && styles.grayText]}>{product.description}</Text>
          
          <View style={[styles.stockBadge, isDark && { backgroundColor: '#374151' }]}>
            <Text style={[styles.stockText, isDark && styles.whiteText]}>{texts.stock}: {product.quantity}</Text>
          </View>

          <TouchableOpacity 
            style={[styles.buyButton, product.quantity === 0 && styles.disabled]}
            disabled={product.quantity === 0}
            onPress={() => setModalVisible(true)} // CAMBIO AQUÍ PARA ABRIR MODAL
          >
            <Text style={styles.buyButtonText}>
              {product.quantity > 0 ? 'Añadir al Carrito' : 'Agotado'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* --- EL MODAL (Renderizado fuera del ScrollView) --- */}
      <QuantityModal 
        visible={modalVisible}
        product={product}
        isDark={isDark}
        onClose={() => setModalVisible(false)}
        onConfirm={(prod: any, qty: number) => {
          addToCart(prod, qty);
          // Opcional: Navegar al carrito después de añadir
          navigation.navigate('Carrito'); 
        }}
      />
    </>
  );
}
