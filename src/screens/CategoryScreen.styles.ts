// src/screens/CategoryScreen.styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  darkContainer: { backgroundColor: '#111827' },
  whiteText: { color: '#fff' },
  grayText: { color: '#9ca3af' },
  catCard: { backgroundColor: '#fff', borderRadius: 20, marginBottom: 25, overflow: 'hidden', elevation: 4 },
  darkCatCard: { backgroundColor: '#1f2937' },
  imageContainer: { width: '100%', height: 220 },
  catImage: { width: '100%', height: '100%' },
  noImageBox: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#e5e7eb' },
  infoContainer: { padding: 20, alignItems: 'center' },
  catName: { fontSize: 26, fontWeight: 'bold', color: '#1f2937', textAlign: 'center' },
  catCount: { fontSize: 14, color: '#6b7280', marginTop: 6, fontWeight: '500' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  productCard: { width: '47%', backgroundColor: '#fff', margin: '1.5%', padding: 10, borderRadius: 12, elevation: 2 },
  darkProductCard: { backgroundColor: '#1f2937' },
  productImage: { width: '100%', height: 130, borderRadius: 8 },
  productName: { fontSize: 14, fontWeight: '600', marginVertical: 6 },
  productPrice: { fontSize: 16, fontWeight: 'bold', color: '#2563eb' },
  addButton: { backgroundColor: '#2563eb', padding: 10, borderRadius: 8, marginTop: 10, alignItems: 'center' },
  disabledButton: { backgroundColor: '#d1d5db' },
  addButtonText: { color: '#fff', fontWeight: 'bold' }
});
