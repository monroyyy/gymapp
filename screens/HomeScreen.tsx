import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard } from '../components/GlassCard';
import { AthleteOrb } from '../components/AthleteOrb';
import { Sparkline } from '../components/Sparkline';
import { BottomNav } from '../components/BottomNav';
import { AmbientGlow } from '../components/AmbientGlow';
import { theme } from '../theme';

const datosEjemplo = {
  nombre: 'Jorge',
  fecha: 'Miércoles, 15 de mayo',
  racha: 12,
  notificaciones: 2,
  mensaje: 'El esfuerzo de hoy construye la fuerza de mañana.',
  nivel: 24,
  fuerzaPorcentaje: '+18%',
  volumenKg: '12.540',
  entrenamientoHoy: 'Push Day',
  ejerciciosHoy: 6,
  progresoSemanal: '+8.4%',
  progresoSerie: [8, 10, 9, 12, 11, 14, 13, 17, 16, 20, 22, 26],
  pesoActual: '78,4',
  pesoSerie: [80, 79.7, 80.1, 79.5, 79.8, 79.2, 79.5, 79, 79.3, 78.8, 78.6, 78.4],
  ultimoPR: { ejercicio: 'Press Banca', valor: '102,5' },
  recomendacionCoach: 'Posible fatiga acumulada detectada',
};

export default function HomeScreen() {
  const d = datosEjemplo;

  return (
    <View style={styles.pantalla}>
      <AmbientGlow />

      <ScrollView contentContainerStyle={styles.contenido}>
        {/* Encabezado */}
        <View style={styles.encabezado}>
          <View>
            <Text style={styles.saludo}>Hola, {d.nombre} 👋</Text>
            <Text style={styles.fecha}>{d.fecha}</Text>
          </View>
          <View style={styles.filaAcciones}>
            <View style={styles.rachaPill}>
              <Ionicons name="flame" size={13} color={theme.colors.acento} />
              <Text style={styles.rachaTexto}>{d.racha}</Text>
              <Text style={styles.rachaEtiqueta}>racha</Text>
            </View>
            <View style={styles.botonNotif}>
              <Ionicons name="notifications-outline" size={16} color={theme.colors.texto} />
              {d.notificaciones > 0 && (
                <View style={styles.badgeNotif}>
                  <Text style={styles.badgeNotifTexto}>{d.notificaciones}</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Mensaje motivacional */}
        <Text style={styles.mensaje}>{d.mensaje}</Text>

        {/* Tarjeta del atleta — versión "glass-strong" (blur más intenso) */}
        <GlassCard fuerte style={styles.tarjetaAtleta}>
          <View style={styles.filaAtletaHeader}>
            <View>
              <Text style={styles.etiquetaChica}>TU ATLETA</Text>
              <Text style={styles.nivelTexto}>Nivel {d.nivel}</Text>
            </View>
            <View style={styles.pillActivo}>
              <View style={styles.dotActivo} />
              <Text style={styles.pillActivoTexto}>ACTIVO</Text>
            </View>
          </View>

          <AthleteOrb size={139} />

          <View style={styles.filaStats}>
            <View>
              <Text style={styles.etiquetaChica}>FUERZA</Text>
              <Text style={[styles.statValor, { color: theme.colors.acento }]}>{d.fuerzaPorcentaje}</Text>
              <Text style={styles.statSub}>este mes</Text>
            </View>
            <View>
              <Text style={styles.etiquetaChica}>VOLUMEN</Text>
              <Text style={styles.statValor}>
                {d.volumenKg} <Text style={styles.statUnidad}>kg</Text>
              </Text>
              <Text style={styles.statSub}>este mes</Text>
            </View>
          </View>

          <View style={styles.filaDots}>
            {[0, 1, 2, 3].map((i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i === 0 ? { width: 18, backgroundColor: theme.colors.acento } : { width: 4, backgroundColor: theme.colors.dotInactivo },
                ]}
              />
            ))}
          </View>
        </GlassCard>

        {/* Fila: entrenamiento de hoy + progreso general */}
        <View style={styles.filaDosCards}>
          <GlassCard onPress={() => {}} style={{ flex: 1, minHeight: 128, justifyContent: 'space-between' }}>
            <View style={styles.filaIconoHeader}>
              <View>
                <Text style={styles.etiquetaChica}>ENTRENAMIENTO</Text>
                <Text style={styles.subTitulo}>de hoy</Text>
              </View>
              <View style={styles.iconoCirculo}>
                <Ionicons name="barbell" size={15} color={theme.colors.acento} />
              </View>
            </View>
            <View>
              <Text style={styles.tituloCard}>{d.entrenamientoHoy}</Text>
              <Text style={styles.subCard}>{d.ejerciciosHoy} ejercicios</Text>
            </View>
          </GlassCard>

          <GlassCard onPress={() => {}} style={{ flex: 1, minHeight: 128, justifyContent: 'space-between' }}>
            <Text style={styles.etiquetaChica}>PROGRESO GENERAL</Text>
            <Sparkline puntos={d.progresoSerie} color={theme.colors.acento} />
            <View style={styles.filaBase}>
              <Text style={[styles.tituloCard, { color: theme.colors.acento }]}>{d.progresoSemanal}</Text>
              <Text style={styles.statSub}>esta semana</Text>
            </View>
          </GlassCard>
        </View>

        {/* Fila: peso actual + último PR */}
        <View style={styles.filaDosCards}>
          <GlassCard onPress={() => {}} style={{ flex: 1, minHeight: 96, justifyContent: 'center', gap: 8 }}>
            <Text style={styles.etiquetaChica}>PESO ACTUAL</Text>
            <View style={styles.filaBase}>
              <Text style={styles.tituloCard}>
                {d.pesoActual} <Text style={styles.statUnidad}>kg</Text>
              </Text>
              <Sparkline puntos={d.pesoSerie} ancho={70} color={theme.colors.textoSecundario} />
            </View>
          </GlassCard>

          <GlassCard onPress={() => {}} style={{ flex: 1, minHeight: 96, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View>
              <Text style={styles.etiquetaChica}>ÚLTIMO PR</Text>
              <Text style={styles.subCard}>{d.ultimoPR.ejercicio}</Text>
              <Text style={styles.tituloCard}>
                {d.ultimoPR.valor} <Text style={styles.statUnidad}>kg</Text>
              </Text>
            </View>
            <View style={styles.iconoTrofeo}>
              <Ionicons name="trophy" size={16} color={theme.colors.oro} />
            </View>
          </GlassCard>
        </View>

        {/* Recomendación del coach */}
        <GlassCard onPress={() => {}} style={styles.filaCoach}>
          <View style={styles.iconoCirculo}>
            <Ionicons name="sparkles" size={15} color={theme.colors.acento} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.etiquetaChica}>RECOMENDACIÓN DEL COACH</Text>
            <Text style={styles.subCard}>{d.recomendacionCoach}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={theme.colors.textoMuted} />
        </GlassCard>
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: theme.colors.fondo },
  contenido: { padding: theme.espaciado.md, paddingBottom: 110, gap: theme.espaciado.md },
  encabezado: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  saludo: { color: theme.colors.texto, fontSize: 22, fontWeight: '600' },
  fecha: { color: theme.colors.textoSecundario, fontSize: 13, marginTop: 4 },
  filaAcciones: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rachaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: theme.colors.tarjeta,
    borderRadius: theme.radios.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: theme.colors.tarjetaBorde,
  },
  rachaTexto: { color: theme.colors.texto, fontSize: 13, fontWeight: '600' },
  rachaEtiqueta: { color: theme.colors.textoMuted, fontSize: 10 },
  botonNotif: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.tarjeta,
    borderWidth: 1,
    borderColor: theme.colors.tarjetaBorde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeNotif: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: theme.colors.acentoOscuro,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeNotifTexto: { color: theme.colors.texto, fontSize: 9, fontWeight: '700' },
  mensaje: { color: theme.colors.textoSecundario, fontSize: 14, lineHeight: 20 },
  tarjetaAtleta: { gap: theme.espaciado.sm },
  filaAtletaHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  etiquetaChica: { color: theme.colors.textoMuted, fontSize: 11, letterSpacing: 0.8 },
  nivelTexto: { color: theme.colors.acento, fontSize: 22, fontWeight: '600', marginTop: 2 },
  pillActivo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: theme.colors.tarjeta,
    borderRadius: theme.radios.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  dotActivo: { width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.acento },
  pillActivoTexto: { color: theme.colors.textoMuted, fontSize: 10, letterSpacing: 0.5 },
  filaStats: { flexDirection: 'row', justifyContent: 'space-between', marginTop: theme.espaciado.sm },
  statValor: { color: theme.colors.texto, fontSize: 20, fontWeight: '600', marginTop: 4 },
  statUnidad: { color: theme.colors.textoSecundario, fontSize: 13 },
  statSub: { color: theme.colors.textoMuted, fontSize: 11, marginTop: 2 },
  filaDots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: theme.espaciado.md },
  dot: { height: 4, borderRadius: 2 },
  filaDosCards: { flexDirection: 'row', gap: theme.espaciado.sm },
  filaIconoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  iconoCirculo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.acentoSuave,
    borderWidth: 1,
    borderColor: theme.colors.acentoBorde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconoTrofeo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.oroSuave,
    borderWidth: 1,
    borderColor: theme.colors.oroBorde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subTitulo: { color: theme.colors.texto, fontSize: 13, fontWeight: '600', marginTop: 2 },
  tituloCard: { color: theme.colors.texto, fontSize: 18, fontWeight: '600' },
  subCard: { color: theme.colors.textoSecundario, fontSize: 12, marginTop: 2 },
  filaBase: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 },
  filaCoach: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
