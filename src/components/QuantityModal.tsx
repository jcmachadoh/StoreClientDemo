// src/components/QuantityModal.tsx
import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function QuantityModal({ visible, onClose, onConfirm, product, isDark }: any) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleConfirm = () => {
    onConfirm(product, quantity);
    setQuantity(1);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.modal, isDark && styles.darkModal]}>
          <Text style={[styles.title, isDark && styles.whiteText]}>¿Cuántos deseas añadir?</Text>
          <Text style={styles.subtitle}>{product.name}</Text>
          
          <View style={styles.counterRow}>
            <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))} style={styles.stepBtn}>
              <Icon name="remove" size={24} color="#fff" />
            </TouchableOpacity>
            
            <TextInput 
              style={[styles.input, isDark && styles.whiteText]}
              keyboardType="numeric"
              value={String(quantity)}
              onChangeText={(val) => setQuantity(Number(val) || 1)}
            />

            <TouchableOpacity onPress={() => setQuantity(quantity + 1)} style={styles.stepBtn}>
              <Icon name="add" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleConfirm} style={styles.confirmBtn}>
              <Text style={styles.confirmText}>Añadir</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modal: { backgroundColor: '#fff', width: '80%', padding: 25, borderRadius: 20, alignItems: 'center' },
  darkModal: { backgroundColor: '#1f2937' },
  whiteText: { color: '#fff' },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  subtitle: { fontSize: 14, color: '#6b7280', marginBottom: 20 },
  counterRow: { flexDirection: 'row', alignItems: 'center', gap: 20, marginBottom: 30 },
  stepBtn: { backgroundColor: '#2563eb', width: 45, height: 45, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  input: { fontSize: 24, fontWeight: 'bold', width: 60, textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 15, width: '100%' },
  cancelBtn: { flex: 1, padding: 15, alignItems: 'center' },
  cancelText: { color: '#9ca3af', fontWeight: 'bold' },
  confirmBtn: { flex: 1, backgroundColor: '#2563eb', padding: 15, borderRadius: 12, alignItems: 'center' },
  confirmText: { color: '#fff', fontWeight: 'bold' }
});