// src/components/AppHeader.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAppStore } from '../store/useAppStore';
import { useUIStore } from '../store/useUIStore';

export default function AppHeader({ navigation }: any) {
  // Ya no traemos getTotalItems ni categories porque están en los tabs
  const { company } = useAppStore();
  const { language, setLanguage, theme, toggleTheme } = useUIStore();
  
  const [searchVisible, setSearchVisible] = useState(false);
  const [langModalVisible, setLangModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState(''); // <-- NUEVO ESTADO

  const isDark = theme === 'dark';
  const iconColor = isDark ? '#ffffff' : '#1f2937';

  const handleSearchSubmit = () => {
    if (searchQuery.trim().length > 0) {
      setSearchVisible(false); // Ocultamos la barra
      navigation.navigate('Search', { query: searchQuery.trim() }); // Navegamos a resultados
      setSearchQuery(''); // Limpiamos la barra para la próxima
    }
  };

  // Si la búsqueda está activa, mostramos solo la barra de búsqueda
  if (searchVisible) {
    return (
      <SafeAreaView style={[styles.safeArea, isDark && styles.darkBg]} edges={['top']}>
        <View style={styles.headerRow}>
          <TextInput 
            autoFocus
            placeholder="¿Qué buscas?"
            style={[styles.searchInput, isDark && styles.darkInput]}
            placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearchSubmit} // <-- Se ejecuta al darle Enter en el teclado
            returnKeyType="search" // <-- Pone el icono de Lupa/Buscar en el teclado
          />
          <TouchableOpacity onPress={() => {
            setSearchVisible(false);
            setSearchQuery(''); // Limpia si cancela
          }}>
            <Icon name="close" size={26} color={iconColor} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, isDark && styles.darkBg]} edges={['top']}>
      <View style={styles.headerRow}>
        
        {/* IZQUIERDA: Flecha de atrás (si aplica) y Nombre de la Tienda */}
        <View style={styles.leftSection}>
          {navigation.canGoBack() && (
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-back" size={24} color={iconColor} />
            </TouchableOpacity>
          )}
          <Text style={[styles.brandName, isDark && styles.whiteText]} numberOfLines={1}>
            {company?.name || 'Tienda'}
          </Text>
        </View>

        {/* DERECHA: Iconos (Búsqueda, Idioma, Tema) */}
        <View style={styles.rightSection}>
          <TouchableOpacity onPress={() => setSearchVisible(true)}>
            <Icon name="search-outline" size={24} color={iconColor} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.selectTrigger} onPress={() => setLangModalVisible(true)}>
            <Text style={[styles.langText, isDark && styles.whiteText]}>{language.toUpperCase()}</Text>
            <Icon name="chevron-down" size={12} color={isDark ? '#9ca3af' : '#6b7280'} />
          </TouchableOpacity>

          <TouchableOpacity onPress={toggleTheme}>
            <Icon name={isDark ? "sunny-outline" : "moon-outline"} size={24} color={iconColor} />
          </TouchableOpacity>
        </View>
      </View>

      {/* MODAL SELECTOR DE IDIOMA */}
      <Modal visible={langModalVisible} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setLangModalVisible(false)}>
          <View style={[styles.selectMenu, isDark && styles.darkMenu]}>
            <TouchableOpacity style={styles.option} onPress={() => { setLanguage('es'); setLangModalVisible(false); }}>
              <Text style={[styles.optionText, isDark && styles.whiteText]}>Español (ES)</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.option} onPress={() => { setLanguage('en'); setLangModalVisible(false); }}>
              <Text style={[styles.optionText, isDark && styles.whiteText]}>English (EN)</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#eee' },
  darkBg: { backgroundColor: '#111827', borderColor: '#374151' },
  headerRow: { flexDirection: 'row', height: 60, alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
  
  // Layout principal
  leftSection: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  rightSection: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  
  // Textos y botones
  backButton: { marginRight: 10, padding: 2 },
  brandName: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', flexShrink: 1 },
  whiteText: { color: '#fff' },
  
  // Selector de Idioma
  selectTrigger: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  langText: { fontSize: 14, fontWeight: 'bold' },
  
  // Búsqueda
  searchInput: { flex: 1, height: 40, backgroundColor: '#f3f4f6', borderRadius: 8, paddingHorizontal: 12, marginRight: 10 },
  darkInput: { backgroundColor: '#374151', color: '#fff' },
  
  // Estilos del Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  selectMenu: { backgroundColor: '#fff', borderRadius: 12, width: 200, padding: 10, elevation: 5 },
  darkMenu: { backgroundColor: '#1f2937' },
  option: { paddingVertical: 15, borderBottomWidth: 0.5, borderColor: '#e5e7eb' },
  optionText: { fontSize: 16, fontWeight: '500' }
});