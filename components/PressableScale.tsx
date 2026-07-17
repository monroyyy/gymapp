import React, { useRef } from 'react';
import { Animated, Pressable, ViewStyle } from 'react-native';

type Props = {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
};

// Envuelve cualquier tarjeta/botón para darle el efecto "se encoge un poco
// al tocar y rebota al soltar". El `style` (flex, minHeight, gap, etc.) va
// en el propio Pressable para que participe correctamente del layout del
// padre (ej. una fila con dos tarjetas de igual tamaño); el Animated.View
// interno solo se encarga de la animación de escala.
export function PressableScale({ children, onPress, style }: Props) {
  const escala = useRef(new Animated.Value(1)).current;

  const alPresionar = () => {
    Animated.spring(escala, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();
  };

  const alSoltar = () => {
    Animated.spring(escala, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 10,
    }).start();
  };

  return (
    <Pressable onPress={onPress} onPressIn={alPresionar} onPressOut={alSoltar} style={style}>
      <Animated.View style={{ flex: 1, transform: [{ scale: escala }] }}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
