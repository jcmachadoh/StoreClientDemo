import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { useUIStore } from '../store/useUIStore';
import QuantityModal from '../components/QuantityModal'; // IMPORTAMOS EL MODAL
import { styles } from './CategoryScreen.styles';

// --- COMPONENTE DE LA TARJETA DINÁMICA ---
const CategoryCard = ({ category, products, onPress, isDark }: any) => {
  const categoryProducts = products.filter((p: any) => p.categoryId === category.id && p.active);
  const images = categoryProducts.flatMap((p: any) => p.images);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <TouchableOpacity style={[styles.catCard, isDark && styles.darkCatCard]} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        {images.length > 0 ? (
          <Image source={{ uri: images[currentImageIndex] }} style={styles.catImage} resizeMode="cover" />
        ) : (
          <View style={styles.noImageBox}><Text style={isDark ? styles.whiteText : styles.grayText}>Sin productos</Text></View>
        )}
      </View>
      <View style={styles.infoContainer}>
        <Text style={[styles.catName, isDark && styles.whiteText]}>{category.name}</Text>
        <Text style={styles.catCount}>{categoryProducts.length} productos disponibles</Text>
      </View>
    </TouchableOpacity>
  );
};

export default function CategoryScreen({ route, navigation }: any) {
  const { categoryId, categoryName } = route.params || { categoryId: 'all', categoryName: 'Categorías' };
  const { products, categories, addToCart } = useAppStore();
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  // --- ESTADOS PARA EL MODAL ---
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  if (categoryId === 'all') {
    return (
      <View style={[styles.container, isDark && styles.darkContainer]}>
        <FlatList
          data={categories.filter(c => c.active)}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 15 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <CategoryCard 
              category={item} products={products} isDark={isDark}
              onPress={() => navigation.navigate('CategoryDetail', { categoryId: item.id, categoryName: item.name })}
            />
          )}
        />
      </View>
    );
  }

  const filteredProducts = products.filter(p => p.categoryId === categoryId && p.active);

  // --- FUNCIÓN PARA ABRIR MODAL ---
  const openQtyModal = (prod: any) => {
    setSelectedProduct(prod);
    setModalVisible(true);
  };

  return (
    <View style={[styles.container, isDark && styles.darkContainer]}>
      <Text style={[styles.headerTitle, isDark && styles.whiteText]}>{categoryName}</Text>
      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.productCard, isDark && styles.darkProductCard]}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
          >
            <Image source={{ uri: item.images[0] }} style={styles.productImage} />
            <Text style={[styles.productName, isDark && styles.whiteText]} numberOfLines={2}>{item.name}</Text>
            <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
            
            <TouchableOpacity
              style={[styles.addButton, item.quantity === 0 && styles.disabledButton]}
              disabled={item.quantity === 0}
              onPress={() => openQtyModal(item)} // CAMBIO AQUÍ
            >
              <Text style={styles.addButtonText}>{item.quantity > 0 ? 'Añadir' : 'Agotado'}</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      {/* --- EL MODAL --- */}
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
