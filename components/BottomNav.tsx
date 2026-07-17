import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { PressableScale } from './PressableScale';
import { theme } from '../theme';

const items = [
  { key: 'inicio', label: 'Inicio', icon: 'home' as const, activo: true },
  { key: 'entrenamientos', label: 'Entrenamientos', icon: 'barbell' as const, activo: false },
  { key: 'progreso', label: 'Progreso', icon: 'bar-chart' as const, activo: false },
  { key: 'coach', label: 'Coach', icon: 'sparkles' as const, activo: false },
  { key: 'perfil', label: 'Perfil', icon: 'person' as const, activo: false },
];

// NOTA: solo visual por ahora. Cuando agreguemos React Navigation,
// el onPress de cada ítem cambia la pantalla activa.
export function BottomNav() {
  return (
    <View style={styles.envoltorio}>
      <View style={styles.contenedor}>
        <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
        <View style={[StyleSheet.absoluteFill, styles.overlay]} />
        {items.map((item) => (
          <PressableScale key={item.key} style={styles.item}>
            <Ionicons
              name={item.icon}
              size={22}
              color={item.activo ? theme.colors.acento : theme.colors.textoMuted}
            />
            <Text style={[styles.label, item.activo && { color: theme.colors.acento }]}>
              {item.label}
            </Text>
          </PressableScale>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  envoltorio: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 20,
  },
  contenedor: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: theme.colors.tarjetaBorde,
    paddingVertical: 14,
    overflow: 'hidden',
  },
  overlay: {
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  item: { alignItems: 'center', gap: 5, paddingHorizontal: 4 },
  label: { fontSize: 10, color: theme.colors.textoMuted },
});
