// src/screens/PaymentSuccessScreen.styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f9fafb' },
  darkContainer: { backgroundColor: '#111827' },
  title: { fontSize: 28, fontWeight: 'bold', marginTop: 20, color: '#1f2937' },
  message: { fontSize: 16, textAlign: 'center', marginTop: 10, marginBottom: 40, color: '#4b5563' },
  whiteText: { color: '#fff' },
  grayText: { color: '#9ca3af' },
  
  actionContainer: { width: '100%', paddingHorizontal: 20, gap: 15 },
  
  notifyBtn: { backgroundColor: '#25D366', paddingVertical: 16, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  btnIcon: { marginRight: 10 },
  notifyBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  
  homeBtn: { backgroundColor: '#2563eb', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  homeBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
