import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
// CORRECCIÓN: Ruta relativa en lugar de ruta absoluta de tu disco duro
import { supabase } from './utils/supabase'; 
import type { Session } from '@supabase/supabase-js';

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modoRegistro, setModoRegistro] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setCheckingSession(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const manejarSubmit = async () => {
    // CORRECCIÓN: Evitar espacios accidentales generados por el teclado del móvil
    const emailLimpio = email.trim();

    if (!emailLimpio || !password) {
      Alert.alert('Faltan datos', 'Ingresa correo y contraseña.');
      return;
    }
    setCargando(true);

    const { error } = modoRegistro
      ? await supabase.auth.signUp({ email: emailLimpio, password })
      : await supabase.auth.signInWithPassword({ email: emailLimpio, password });

    setCargando(false);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    if (modoRegistro) {
      Alert.alert('Cuenta creada', 'Revisa tu correo para confirmar la cuenta (si aplica), luego inicia sesión.');
      setModoRegistro(false);
      setPassword(''); // CORRECCIÓN: Limpiar la contraseña por seguridad y mejor UX
    }
  };

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
  };

  if (checkingSession) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0F6E56" />
      </View>
    );
  }

  if (session) {
    return (
      <View style={styles.center}>
        <Text style={styles.titulo}>¡Sesión iniciada!</Text>
        <Text style={styles.subtitulo}>{session.user.email}</Text>
        <TouchableOpacity style={styles.boton} onPress={cerrarSesion}>
          <Text style={styles.botonTexto}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>{modoRegistro ? 'Crear cuenta' : 'Bienvenido de vuelta'}</Text>
      <Text style={styles.subtitulo}>
        {modoRegistro ? 'Regístrate para empezar' : 'Inicia sesión para continuar tu progreso'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.boton} onPress={manejarSubmit} disabled={cargando}>
        {cargando ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.botonTexto}>{modoRegistro ? 'Registrarme' : 'Iniciar sesión'}</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setModoRegistro(!modoRegistro)}>
        <Text style={styles.enlace}>
          {modoRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  titulo: { fontSize: 22, fontWeight: '600', marginBottom: 4, textAlign: 'center' },
  subtitulo: { fontSize: 14, color: '#666', marginBottom: 24, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    fontSize: 15,
  },
  boton: {
    backgroundColor: '#0F6E56',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  botonTexto: { color: '#fff', fontWeight: '600', fontSize: 15 },
  enlace: { color: '#0F6E56', textAlign: 'center', marginTop: 16, fontSize: 13 },
});