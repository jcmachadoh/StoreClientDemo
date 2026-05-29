/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useRef, useState } from 'react';
import { View, Text, ScrollView, Image, Dimensions, StyleSheet, FlatList, TouchableOpacity, useWindowDimensions } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { WebView } from 'react-native-webview';
import { Promotion } from '../interfaces/types';

const { width } = Dimensions.get('window');

export const PromoCarousel = ({ promotions }: { promotions: Promotion[] }) => {
  const { width } = useWindowDimensions();
  const flatListRef = useRef<FlatList>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Ancho del carrusel (ajustado con márgenes)
  const carouselWidth = width;

  // Función para mover a una diapositiva específica
  const scrollTo = (index: number) => {
    if (index < 0 || index >= promotions.length) return;
    flatListRef.current?.scrollToIndex({ index, animated: true });
    setActiveIndex(index);
  };

  // Detectar en qué diapositiva estamos al hacer scroll manual
  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  return (
    <View style={styles.container}>
      {/* Carrusel Principal */}
      <FlatList
        ref={flatListRef}
        data={promotions}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={{ width: carouselWidth }}>
            <Image source={{ uri: item.image }} style={styles.promoImage} />
            {item.title && (
               <View style={styles.textOverlay}>
                  <Text style={styles.promoTitle}>{item.title}</Text>
               </View>
            )}
          </View>
        )}
      />

      {/* Flecha Izquierda */}
      {activeIndex > 0 && (
        <TouchableOpacity 
          style={[styles.arrowBtn, styles.leftArrow]} 
          onPress={() => scrollTo(activeIndex - 1)}
        >
          <Icon name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>
      )}

      {/* Flecha Derecha */}
      {activeIndex < promotions.length - 1 && (
        <TouchableOpacity 
          style={[styles.arrowBtn, styles.rightArrow]} 
          onPress={() => scrollTo(activeIndex + 1)}
        >
          <Icon name="chevron-forward" size={28} color="#fff" />
        </TouchableOpacity>
      )}

      {/* Indicadores (Dots) */}
      <View style={styles.pagination}>
        {promotions.map((_, index) => (
          <View 
            key={index} 
            style={[
              styles.dot, 
              activeIndex === index ? styles.activeDot : styles.inactiveDot
            ]} 
          />
        ))}
      </View>
    </View>
  );
};

export const StoreMap = ({ location, address }: any) => {
  // Código HTML que carga OpenStreetMap usando Leaflet
  const mapHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <style>
          body { padding: 0; margin: 0; }
          html, body, #map { height: 100%; width: 100%; }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script>
          var map = L.map('map').setView([${location.lat}, ${location.lng}], 15);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
          }).addTo(map);
          var marker = L.marker([${location.lat}, ${location.lng}]).addTo(map);
          marker.bindPopup("<b>MultiStore</b><br>${address}").openPopup();
        </script>
      </body>
    </html>
  `;

  return (
    <View style={styles.mapContainer}>
      <Text style={styles.mapTitle}>Nuestra Ubicación</Text>
      <View style={styles.mapWrapper}>
        <WebView 
          source={{ html: mapHtml }} 
          style={styles.map}
          scrollEnabled={false}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { position: 'relative', backgroundColor: '#fff' },
  carousel: { height: 200 },
  slide: { width, height: 200, position: 'relative' },
  promoImg: { width: '100%', height: '100%' },
  promoImage: { width: '100%', height: 220, resizeMode: 'cover' },
  textOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 15
  },
  promoTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  // Estilos de Flechas
  arrowBtn: {
    position: 'absolute',
    top: '40%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10
  },
  leftArrow: { left: 10 },
  rightArrow: { right: 10 },

  // Estilos de Paginación (Dots)
  pagination: {
    position: 'absolute',
    bottom: 15,
    flexDirection: 'row',
    alignSelf: 'center',
    gap: 8,
    zIndex: 10
  },
  dot: { height: 8, borderRadius: 4 },
  activeDot: { width: 20, backgroundColor: '#2563eb' },
  inactiveDot: { width: 8, backgroundColor: 'rgba(255,255,255,0.6)' },

  mapContainer: { padding: 15, height: 300 },
  mapTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#1f2937' },
  mapWrapper: { flex: 1, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#e5e7eb' },
  map: { flex: 1 }
});