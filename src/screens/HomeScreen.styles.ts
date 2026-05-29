// src/screens/HomeScreen.styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  listPadding: { paddingBottom: 20 },
  categoryTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    padding: 20,
    color: '#1f2937',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 10
  },
  responsiveCard: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  responsiveImage: {
    width: '100%',
    height: 200, // En tablets se verá más cuadrado, en teléfonos más rectangular
    resizeMode: 'cover',
  },
  infoBox: {
    padding: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#2563eb',
    margin: 12,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#9ca3af',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});