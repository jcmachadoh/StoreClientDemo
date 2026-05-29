// src/screens/ProductDetailScreen.styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  darkContainer: { backgroundColor: '#111827' },
  mainImage: { width: '100%', height: 350, resizeMode: 'cover' },
  infoSection: { padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#1f2937', marginBottom: 10 },
  price: { fontSize: 24, fontWeight: 'bold', color: '#2563eb', marginBottom: 20 },
  divider: { height: 1, backgroundColor: '#eee', marginBottom: 20 },
  descriptionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  description: { fontSize: 16, color: '#4b5563', lineHeight: 24, marginBottom: 20 },
  whiteText: { color: '#fff' },
  grayText: { color: '#9ca3af' },
  stockBadge: { backgroundColor: '#f3f4f6', padding: 8, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 30 },
  stockText: { fontWeight: '600', color: '#6b7280' },
  buyButton: { backgroundColor: '#2563eb', padding: 18, borderRadius: 12, alignItems: 'center' },
  disabled: { backgroundColor: '#d1d5db' },
  buyButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
