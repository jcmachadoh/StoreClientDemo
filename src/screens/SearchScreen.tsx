// src/screens/SearchScreen.tsx
import React, { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { useUIStore } from '../store/useUIStore';
import QuantityModal from '../components/QuantityModal';
import Icon from 'react-native-vector-icons/Ionicons';
import { styles } from './SearchScreen.styles';

export default function SearchScreen({ route, navigation }: any) {
  const { query } = route.params; // Recibimos lo que el usuario escribió
  const { products, addToCart } = useAppStore();
  const { theme } = useUIStore();
  const { width } = useWindowDimensions();
  const isDark = theme === 'dark';

  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Filtramos ignorando mayúsculas y minúsculas
  const searchTerms = query.toLowerCase().trim();
  const filteredProducts = products.filter(p => 
    p.active && 
    (p.name.toLowerCase().includes(searchTerms) || p.description.toLowerCase().includes(searchTerms))
  );

  const numColumns = width > 600 ? 2 : 1;

  const openQtyModal = (prod: any) => {
    setSelectedProduct(prod);
    setModalVisible(true);
  };

  return (
    <View style={[styles.container, isDark && styles.darkContainer]}>
      <View style={styles.header}>
        <Text style={[styles.title, isDark && styles.whiteText]}>
          Resultados para: "{query}"
        </Text>
        <Text style={styles.subtitle}>
          {filteredProducts.length} {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
        </Text>
      </View>

      <FlatList
        key={numColumns}
        data={filteredProducts}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listPadding}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Icon name="search-outline" size={60} color={isDark ? '#4b5563' : '#d1d5db'} />
            <Text style={[styles.emptyText, isDark && styles.grayText]}>No encontramos nada con esa palabra.</Text>
            <Text style={styles.emptySub}>Intenta buscar con otros términos.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.responsiveCard, { width: width / numColumns - 20 }, isDark && styles.darkCard]}>
            <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
              <Image source={{ uri: item.images[0] }} style={styles.responsiveImage} />
              <View style={styles.infoBox}>
                <Text style={[styles.productName, isDark && styles.whiteText]} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, item.quantity === 0 && styles.buttonDisabled]}
              disabled={item.quantity === 0}
              onPress={() => openQtyModal(item)}
            >
              <Text style={styles.buttonText}>{item.quantity > 0 ? 'Añadir' : 'Agotado'}</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <QuantityModal 
        visible={modalVisible} product={selectedProduct} isDark={isDark}
        onClose={() => setModalVisible(false)}
        onConfirm={(prod: any, qty: number) => addToCart(prod, qty)}
      />
    </View>
  );
}
