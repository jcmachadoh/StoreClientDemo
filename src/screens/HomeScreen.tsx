/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */

import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, Image, TouchableOpacity, ActivityIndicator, FlatList, useWindowDimensions } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { useUIStore } from '../store/useUIStore';
import { PromoCarousel, StoreMap } from '../components/HomeWidgets';
import QuantityModal from '../components/QuantityModal';
import { styles } from './HomeScreen.styles';

export default function HomeScreen({ navigation }: { navigation: any }) {
  const { promotions, company, products, loading, fetchData, addToCart } = useAppStore();
  const { texts, theme } = useUIStore();
  const { width } = useWindowDimensions(); // Detectamos el ancho de la pantalla
  const isDark = theme === 'dark';

  // --- ESTADOS PARA EL MODAL ---
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // --- ESTADO PARA SCROLL INFINITO (Simulado con los datos locales) ---
  const [displayedProducts, setDisplayedProducts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  // Lógica para cargar productos iniciales cuando los datos lleguen
  useEffect(() => {
    if (products.length > 0) {
      setDisplayedProducts(products.slice(0, itemsPerPage));
    }
  }, [products]);

  // Función para cargar más productos (Scroll Infinito)
  const loadMoreProducts = () => {
    if (displayedProducts.length >= products.length) return;
    
    const nextBatch = products.slice(page * itemsPerPage, (page + 1) * itemsPerPage);
    setDisplayedProducts([...displayedProducts, ...nextBatch]);
    setPage(page + 1);
  };

  // --- LÓGICA RESPONSIVE ---
  // Si el ancho es mayor a 600px (Tablet), usamos 2 columnas. Si no, 1.
  const numColumns = width > 600 ? 2 : 1;

  const openQtyModal = (prod: any) => {
    setSelectedProduct(prod);
    setModalVisible(true);
  };

  // Componente para la cabecera de la lista (Carrusel y Mapa)
  const renderHeader = () => (
    <View>
      <PromoCarousel promotions={promotions} />
      {company?.location && (
        <StoreMap location={company.location} address={company.address} />
      )}
      <Text style={[styles.categoryTitle, isDark && { color: '#f3f4f6', borderBottomColor: '#374151' }]}>
        Nuestros Productos
      </Text>
    </View>
  );

  if (loading || !company) {
    return (
      <View style={[styles.center, isDark && { backgroundColor: '#111827' }]}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <View style={[styles.container, isDark && { backgroundColor: '#111827' }]}>
      <FlatList
        key={numColumns} // Forzamos el re-render al cambiar columnas
        data={displayedProducts}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        onEndReached={loadMoreProducts} // Scroll infinito
        onEndReachedThreshold={0.5}
        contentContainerStyle={styles.listPadding}
        renderItem={({ item }) => (
          <View style={[
            styles.responsiveCard, 
            { width: width / numColumns - 20 }, // Ajuste exacto al ancho
            isDark && { backgroundColor: '#1f2937' }
          ]}>
            <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
              <Image source={{ uri: item.images[0] }} style={styles.responsiveImage} />
              <View style={styles.infoBox}>
                <Text style={[styles.productName, isDark && { color: '#f3f4f6' }]} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, item.quantity === 0 && styles.buttonDisabled]}
              disabled={item.quantity === 0}
              onPress={() => openQtyModal(item)}
            >
              <Text style={styles.buttonText}>
                {item.quantity > 0 ? 'Añadir' : 'Agotado'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <QuantityModal 
        visible={modalVisible}
        product={selectedProduct}
        isDark={isDark}
        onClose={() => setModalVisible(false)}
        onConfirm={(prod: any, qty: number) => addToCart(prod, qty)}
      />
    </View>
  );
}