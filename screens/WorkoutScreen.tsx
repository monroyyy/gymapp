import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { GlassCard } from '../components/GlassCard';
import { theme } from '../theme';

type Serie = { peso: string; reps: string; hecha: boolean };
type EjercicioSesion = {
  nombre: string;
  equipoMusculo: string;
  series: Serie[];
};

// NOTA: datos de ejemplo — en la próxima sesión esto se llena
// leyendo routine_exercises de la rutina activa, y cada serie
// se guarda en la tabla `sets` de Supabase al marcarla como hecha.
const ejerciciosEjemplo: EjercicioSesion[] = [
  {
    nombre: 'Press banca',
    equipoMusculo: 'Barra · Pecho',
    series: [
      { peso: '80', reps: '8', hecha: true },
      { peso: '82.5', reps: '8', hecha: true },
      { peso: '85', reps: '6', hecha: true },
      { peso: '', reps: '6', hecha: false },
    ],
  },
  {
    nombre: 'Press militar',
    equipoMusculo: 'Mancuernas · Hombros',
    series: [
      { peso: '22', reps: '10', hecha: true },
      { peso: '22', reps: '10', hecha: true },
      { peso: '', reps: '10', hecha: false },
    ],
  },
];

export default function WorkoutScreen() {
  const [ejercicios, setEjercicios] = useState(ejerciciosEjemplo);
  const [segundos, setSegundos] = useState(83); // 1:23

  const totalSeries = ejercicios.reduce((acc, e) => acc + e.series.length, 0);
  const seriesHechas = ejercicios.reduce((acc, e) => acc + e.series.filter((s) => s.hecha).length, 0);

  const marcarSerie = (iEjercicio: number, iSerie: number) => {
    setEjercicios((prev) => {
      const copia = [...prev];
      copia[iEjercicio] = {
        ...copia[iEjercicio],
        series: copia[iEjercicio].series.map((s, i) =>
          i === iSerie ? { ...s, hecha: !s.hecha } : s
        ),
      };
      return copia;
      // Aquí, en la versión conectada, además de actualizar el estado local
      // se hace un insert/update en la tabla `sets` con session_id, exercise_id,
      // peso, repeticiones y numero_serie.
    });
  };

  const agregarSerie = (iEjercicio: number) => {
    setEjercicios((prev) => {
      const copia = [...prev];
      copia[iEjercicio] = {
        ...copia[iEjercicio],
        series: [...copia[iEjercicio].series, { peso: '', reps: '', hecha: false }],
      };
      return copia;
    });
  };

  const formatoTiempo = (s: number) => {
    const m = Math.floor(s / 60);
    const seg = s % 60;
    return `${m}:${seg.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.contenedor}>
      {/* Encabezado */}
      <View style={styles.encabezado}>
        <View>
          <Text style={styles.etiquetaChica}>EN CURSO</Text>
          <Text style={styles.tituloSesion}>Push Day</Text>
        </View>
        <TouchableOpacity style={styles.botonTerminar}>
          <Text style={styles.botonTerminarTexto}>✕ Terminar</Text>
        </TouchableOpacity>
      </View>

      {/* Barra de progreso + timer */}
      <GlassCard style={styles.filaProgreso}>
        <View style={{ flex: 1 }}>
          <View style={styles.filaProgresoTexto}>
            <Text style={styles.progresoEtiqueta}>PROGRESO</Text>
            <Text style={styles.progresoEtiqueta}>{seriesHechas}/{totalSeries} series</Text>
          </View>
          <View style={styles.barraFondo}>
            <View style={[styles.barraRelleno, { width: `${(seriesHechas / totalSeries) * 100}%` }]} />
          </View>
        </View>
        <View style={styles.timerPill}>
          <Text style={styles.timerTexto}>⏱ {formatoTiempo(segundos)}</Text>
        </View>
      </GlassCard>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {ejercicios.map((ejercicio, iEjercicio) => (
          <GlassCard key={ejercicio.nombre} style={{ marginTop: theme.espaciado.md }}>
            <View style={styles.filaEjercicioHeader}>
              <View>
                <Text style={styles.nombreEjercicio}>{ejercicio.nombre}</Text>
                <Text style={styles.subCard}>{ejercicio.equipoMusculo}</Text>
              </View>
              <View style={styles.contadorPill}>
                <Text style={styles.contadorTexto}>
                  {ejercicio.series.filter((s) => s.hecha).length}/{ejercicio.series.length}
                </Text>
              </View>
            </View>

            <View style={styles.filaEncabezadoTabla}>
              <Text style={[styles.colHeader, { width: 24 }]}>SET</Text>
              <Text style={[styles.colHeader, { flex: 1 }]}>PESO · KG</Text>
              <Text style={[styles.colHeader, { flex: 1 }]}>REPS</Text>
              <Text style={[styles.colHeader, { width: 32 }]}>OK</Text>
            </View>

            {ejercicio.series.map((serie, iSerie) => (
              <View key={iSerie} style={styles.filaSerie}>
                <Text style={[styles.numeroSerie, { width: 24 }]}>{iSerie + 1}</Text>
                <TextInput
                  style={[styles.inputSerie, { flex: 1 }]}
                  value={serie.peso}
                  placeholder="—"
                  placeholderTextColor={theme.colors.textoMuted}
                  keyboardType="numeric"
                />
                <TextInput
                  style={[styles.inputSerie, { flex: 1 }]}
                  value={serie.reps}
                  placeholder="—"
                  placeholderTextColor={theme.colors.textoMuted}
                  keyboardType="numeric"
                />
                <TouchableOpacity
                  onPress={() => marcarSerie(iEjercicio, iSerie)}
                  style={[styles.checkCirculo, serie.hecha && styles.checkCirculoActivo]}
                >
                  <Text style={{ color: serie.hecha ? theme.colors.fondo : theme.colors.textoMuted }}>
                    {serie.hecha ? '✓' : ''}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}

            <TouchableOpacity style={styles.botonAgregarSerie} onPress={() => agregarSerie(iEjercicio)}>
              <Text style={styles.botonAgregarSerieTexto}>+ Agregar serie</Text>
            </TouchableOpacity>
          </GlassCard>
        ))}

        <TouchableOpacity style={styles.botonAgregarEjercicio}>
          <Text style={styles.botonAgregarEjercicioTexto}>+ Agregar ejercicio</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: theme.colors.fondo, padding: theme.espaciado.md },
  encabezado: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.espaciado.md },
  etiquetaChica: { color: theme.colors.textoMuted, fontSize: 11, letterSpacing: 0.5 },
  tituloSesion: { color: theme.colors.texto, fontSize: 20, fontWeight: '700', marginTop: 2 },
  botonTerminar: { backgroundColor: theme.colors.tarjeta, borderRadius: theme.radios.pill, paddingHorizontal: 14, paddingVertical: 8 },
  botonTerminarTexto: { color: theme.colors.textoSecundario, fontSize: 13 },
  filaProgreso: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  filaProgresoTexto: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progresoEtiqueta: { color: theme.colors.textoMuted, fontSize: 11 },
  barraFondo: { height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' },
  barraRelleno: { height: 6, borderRadius: 3, backgroundColor: theme.colors.acento },
  timerPill: { backgroundColor: theme.colors.acentoSuave, borderRadius: theme.radios.pill, paddingHorizontal: 12, paddingVertical: 8 },
  timerTexto: { color: theme.colors.acento, fontSize: 13, fontWeight: '600' },
  filaEjercicioHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.espaciado.sm },
  nombreEjercicio: { color: theme.colors.texto, fontSize: 16, fontWeight: '600' },
  subCard: { color: theme.colors.textoSecundario, fontSize: 12, marginTop: 2 },
  contadorPill: { backgroundColor: theme.colors.acentoSuave, borderRadius: theme.radios.pill, paddingHorizontal: 10, paddingVertical: 4 },
  contadorTexto: { color: theme.colors.acento, fontSize: 11, fontWeight: '600' },
  filaEncabezadoTabla: { flexDirection: 'row', gap: 8, marginBottom: 6 },
  colHeader: { color: theme.colors.textoMuted, fontSize: 10 },
  filaSerie: { flexDirection: 'row', gap: 8, alignItems: 'center', marginBottom: 8 },
  numeroSerie: { color: theme.colors.textoSecundario, fontSize: 13 },
  inputSerie: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 10,
    paddingVertical: 8,
    textAlign: 'center',
    color: theme.colors.texto,
    fontSize: 14,
  },
  checkCirculo: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.tarjetaBorde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCirculoActivo: { backgroundColor: theme.colors.acento, borderColor: theme.colors.acento },
  botonAgregarSerie: { marginTop: 4, paddingVertical: 10, alignItems: 'center' },
  botonAgregarSerieTexto: { color: theme.colors.textoSecundario, fontSize: 13 },
  botonAgregarEjercicio: {
    marginTop: theme.espaciado.md,
    paddingVertical: 14,
    borderRadius: theme.radios.boton,
    borderWidth: 1,
    borderColor: theme.colors.tarjetaBorde,
    alignItems: 'center',
  },
  botonAgregarEjercicioTexto: { color: theme.colors.textoSecundario, fontSize: 14 },
});
