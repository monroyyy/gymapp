import React from 'react';
import Svg, { Defs, LinearGradient, Stop, Path } from 'react-native-svg';
import { theme } from '../theme';

type Props = {
  puntos: number[];
  ancho?: number;
  alto?: number;
  color?: string;
};

export function Sparkline({ puntos, ancho = 110, alto = 32, color = theme.colors.acento }: Props) {
  const min = Math.min(...puntos);
  const max = Math.max(...puntos);
  const rango = max - min || 1;
  const paso = ancho / (puntos.length - 1);

  const coords = puntos.map((p, i) => {
    const x = i * paso;
    const y = alto - ((p - min) / rango) * alto;
    return { x, y };
  });

  const linea = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const area = `${linea} L ${ancho} ${alto} L 0 ${alto} Z`;
  const gradientId = `sparkGradient-${ancho}-${alto}`;

  return (
    <Svg width={ancho} height={alto} viewBox={`0 0 ${ancho} ${alto}`}>
      <Defs>
        <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <Stop offset="100%" stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Path d={area} fill={`url(#${gradientId})`} />
      <Path d={linea} fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
