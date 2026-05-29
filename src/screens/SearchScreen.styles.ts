// src/screens/SearchScreen.styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  darkContainer: { backgroundColor: '#111827' },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1f2937' },
  subtitle: { fontSize: 14, color: '#6b7280', marginTop: 5 },
  listPadding: { paddingBottom: 20, paddingTop: 10 },
  responsiveCard: { backgroundColor: '#fff', margin: 10, borderRadius: 15, overflow: 'hidden', elevation: 3 },
  darkCard: { backgroundColor: '#1f2937' },
  responsiveImage: { width: '100%', height: 200, resizeMode: 'cover' },
  infoBox: { padding: 12 },
  productName: { fontSize: 16, fontWeight: '600', color: '#374151' },
  productPrice: { fontSize: 18, fontWeight: 'bold', color: '#2563eb', marginTop: 4 },
  button: { backgroundColor: '#2563eb', margin: 12, padding: 12, borderRadius: 10, alignItems: 'center' },
  buttonDisabled: { backgroundColor: '#9ca3af' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  whiteText: { color: '#fff' },
  grayText: { color: '#9ca3af' },
  emptyBox: { alignItems: 'center', marginTop: 80, padding: 20 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#4b5563', marginTop: 15, textAlign: 'center' },
  emptySub: { fontSize: 14, color: '#9ca3af', marginTop: 8, textAlign: 'center' }
});
