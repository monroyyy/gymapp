import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';

// Réplica del "top ambient light" del diseño original: un resplandor
// verde muy difuso en la parte superior de la pantalla, detrás de todo.
export function AmbientGlow() {
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      width="100%"
      height="340"
      viewBox="0 0 400 340"
      pointerEvents="none"
    >
      <Defs>
        <RadialGradient id="ambientGlow" cx="50%" cy="0%" r="75%">
          <Stop offset="0%" stopColor="#3ED598" stopOpacity={0.28} />
          <Stop offset="60%" stopColor="#3ED598" stopOpacity={0.06} />
          <Stop offset="100%" stopColor="#3ED598" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect x={0} y={0} width={400} height={340} fill="url(#ambientGlow)" />
    </Svg>
  );
}
