import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { PressableScale } from './PressableScale';
import { theme } from '../theme';

type Props = {
  children: React.ReactNode;
  fuerte?: boolean; // versión "glass-strong" — más opaca, para la tarjeta del atleta
  onPress?: () => void; // si se pasa, la tarjeta se vuelve tocable con efecto de rebote
  style?: ViewStyle;
};

function Contenido({ fuerte, children }: { fuerte?: boolean; children: React.ReactNode }) {
  return (
    <View style={[styles.base, fuerte && styles.baseFuerte, { flex: 1 }]}>
      <BlurView
        intensity={fuerte ? 50 : 28}
        tint="dark"
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          StyleSheet.absoluteFill,
          fuerte ? styles.overlayFuerte : styles.overlayNormal,
        ]}
      />
      {/* Brillo direccional más marcado — reflejo de luz sobre el vidrio */}
      <LinearGradient
        colors={['rgba(255,255,255,0.22)', 'rgba(255,255,255,0.04)', 'rgba(255,255,255,0)']}
        locations={[0, 0.35, 0.75]}
        start={{ x: 0.05, y: 0 }}
        end={{ x: 0.7, y: 0.8 }}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      {/* Línea de reflejo fina justo en el borde superior */}
      <LinearGradient
        colors={['rgba(255,255,255,0.35)', 'rgba(255,255,255,0)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.reflejoSuperior}
        pointerEvents="none"
      />
      {children}
    </View>
  );
}

export function GlassCard({ children, fuerte, onPress, style }: Props) {
  if (onPress) {
    // El `style` (flex, minHeight, gap...) va en PressableScale/Pressable,
    // que es el elemento que realmente participa del layout del padre.
    return (
      <PressableScale onPress={onPress} style={style}>
        <Contenido fuerte={fuerte}>{children}</Contenido>
      </PressableScale>
    );
  }
  return (
    <View style={style}>
      <Contenido fuerte={fuerte}>{children}</Contenido>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radios.tarjeta,
    borderWidth: 1,
    borderColor: theme.colors.tarjetaBorde,
    padding: theme.espaciado.md,
    overflow: 'hidden',
  },
  baseFuerte: {
    borderRadius: theme.radios.tarjetaGrande,
  },
  overlayNormal: {
    backgroundColor: 'rgba(255,255,255,0.015)',
  },
  overlayFuerte: {
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  reflejoSuperior: {
    position: 'absolute',
    top: 0,
    left: '8%',
    right: '8%',
    height: 1.5,
  },
});
