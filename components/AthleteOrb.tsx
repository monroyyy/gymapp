import React from 'react';
import { View } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';

// NOTA: esta esfera es un marcador temporal.
// Aquí es donde eventualmente irá el atleta 2.5D animado (fase futura, en backlog).
export function AthleteOrb({ size = 220 }: { size?: number }) {
  const r = size / 2;
  return (
    <View style={{ width: size, height: size, alignSelf: 'center' }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          <RadialGradient
            id="orbGradient"
            cx="35%"
            cy="30%"
            r="65%"
          >
            <Stop offset="0%" stopColor="#8CF0C6" stopOpacity={0.95} />
            <Stop offset="35%" stopColor="#3ED598" stopOpacity={0.9} />
            <Stop offset="100%" stopColor="#0F5A3E" stopOpacity={0.95} />
          </RadialGradient>
        </Defs>
        <Circle cx={r} cy={r} r={r} fill="url(#orbGradient)" />
      </Svg>
    </View>
  );
}
