import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { supabase } from './utils/supabase';
import type { Session, AuthChangeEvent } from '@supabase/supabase-js';

// Importamos tu pantalla premium y el sistema de diseño
import HomeScreen from './screens/HomeScreen';
import { theme } from './theme';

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

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event: AuthChangeEvent, session: Session | null) => {
        setSession(session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const manejarSubmit = async () => {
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
      setPassword('');
    }
  };

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
  };

  // 1. ESTADO: CARGANDO
  if (checkingSession) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.fondo }]}>
        <ActivityIndicator size="large" color={theme.colors.acento} />
      </View>
    );
  }

  // 2. ESTADO: AUTENTICADO (Muestra tu diseño premium)
  if (session) {
    return (
      <SafeAreaView style={styles.contenedorPrincipal}>
        <StatusBar style="light" />
        
        {/* Botón temporal sutil para no perder la función de cerrar sesión */}
        <View style={styles.headerOculto}>
          <TouchableOpacity onPress={cerrarSesion}>
            <Text style={styles.textoCerrar}>Cerrar sesión ({session.user.email})</Text>
          </TouchableOpacity>
        </View>

        {/* ¡Aquí entra tu obra de arte! */}
        <HomeScreen />
      </SafeAreaView>
    );
  }

  // 3. ESTADO: NO AUTENTICADO (Login con diseño oscuro premium)
  return (
    <SafeAreaView style={styles.contenedorPrincipal}>
      <StatusBar style="light" />
      <View style={styles.authContainer}>
        
        <View style={styles.headerAuth}>
          <Text style={styles.titulo}>{modoRegistro ? 'Crear cuenta' : 'Bienvenido de vuelta'}</Text>
          <Text style={styles.subtitulo}>
            {modoRegistro ? 'Regístrate para empezar a progresar' : 'Inicia sesión para continuar tu entrenamiento'}
          </Text>
        </View>

        <View style={styles.formulario}>
          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            placeholderTextColor={theme.colors.textoMuted}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            placeholderTextColor={theme.colors.textoMuted}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.boton} onPress={manejarSubmit} disabled={cargando}>
            {cargando ? (
              <ActivityIndicator color="#000" />
            ) : (
              <Text style={styles.botonTexto}>{modoRegistro ? 'Registrarme' : 'Iniciar sesión'}</Text>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.enlaceContainer} onPress={() => setModoRegistro(!modoRegistro)}>
          <Text style={styles.enlace}>
            {modoRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
          </Text>
        </TouchableOpacity>
        
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: { 
    flex: 1, 
    backgroundColor: theme.colors.fondo 
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  headerAuth: {
    marginBottom: 40,
  },
  titulo: { 
    fontSize: 28, 
    fontWeight: '700', 
    color: theme.colors.texto,
    marginBottom: 8,
  },
  subtitulo: { 
    fontSize: 15, 
    color: theme.colors.textoSecundario,
  },
  formulario: {
    gap: 16,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)', // Efecto cristal oscuro
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.radios.tarjeta, // <--- CAMBIO AQUÍ    padding: 16,
    fontSize: 16,
    color: theme.colors.texto,
  },
  boton: {
    backgroundColor: theme.colors.acento,
    borderRadius: theme.radios.tarjeta, // <--- CAMBIO AQUÍ    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  botonTexto: { 
    color: '#000', // Texto negro sobre el acento verde da un toque muy premium
    fontWeight: '700', 
    fontSize: 16 
  },
  enlaceContainer: {
    marginTop: 32,
    alignItems: 'center',
  },
  enlace: { 
    color: theme.colors.acento, 
    fontSize: 14,
    fontWeight: '500'
  },
  // Estilos temporales para cerrar sesión desde el Home
  headerOculto: {
    paddingHorizontal: 20,
    paddingTop: 10,
    alignItems: 'flex-end',
    zIndex: 10, // Para asegurar que se pueda clickear por encima del Home
  },
  textoCerrar: {
    color: theme.colors.textoMuted,
    fontSize: 12,
    textDecorationLine: 'underline',
  }
});