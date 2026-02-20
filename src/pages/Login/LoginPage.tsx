import { LinearGradient } from 'expo-linear-gradient';
import { AlertCircle, BookOpen, Eye, EyeOff, GraduationCap, Lock, Mail } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';

type Mode = 'professor' | 'aluno';

export default function LoginPage() {
  const { login, enterAsGuest } = useAuth();
  const [mode, setMode] = useState<Mode>('aluno');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Preencha todos os campos.');
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      await login(email.trim(), password);
    } catch (err: any) {
      if (err.response?.status === 401) {
        setError('E-mail ou senha incorretos.');
      } else if (!err.response) {
        setError('Sem conexão com o servidor.');
      } else {
        setError('Erro ao entrar. Tente novamente.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setError(null);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={['#0A0A0A', '#0D1F1B', '#0A0A0A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconWrapper}>
            <BookOpen size={36} color="#1DD1B0" />
          </View>
          <Text style={styles.title}>Blog Educacional</Text>
          <Text style={styles.subtitle}>Plataforma de conteúdo educacional</Text>
        </View>

        {/* Tab selector */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, mode === 'aluno' && styles.tabActive]}
            onPress={() => switchMode('aluno')}
          >
            <BookOpen size={18} color={mode === 'aluno' ? '#0A0A0A' : '#1DD1B0'} />
            <Text style={[styles.tabText, mode === 'aluno' && styles.tabTextActive]}>
              Aluno
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, mode === 'professor' && styles.tabActive]}
            onPress={() => switchMode('professor')}
          >
            <GraduationCap size={18} color={mode === 'professor' ? '#0A0A0A' : '#1DD1B0'} />
            <Text style={[styles.tabText, mode === 'professor' && styles.tabTextActive]}>
              Professor
            </Text>
          </TouchableOpacity>
        </View>

        {/* Aluno panel */}
        {mode === 'aluno' && (
          <View>
            <View style={styles.infoBox}>
              <Text style={styles.infoTitle}>Acesso como Visitante</Text>
              <Text style={styles.infoText}>
                Veja todos os posts públicos sem precisar de uma conta. Nenhum cadastro necessário.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={enterAsGuest}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Entrar como Aluno</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Professor panel */}
        {mode === 'professor' && (
          <View>
            {error && (
              <View style={styles.errorBox}>
                <AlertCircle size={15} color="#EF4444" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <Text style={styles.inputLabel}>E-mail</Text>
            <View style={styles.inputRow}>
              <Mail size={17} color="#1DD1B0" />
              <TextInput
                style={styles.textInput}
                value={email}
                onChangeText={(t) => { setEmail(t); setError(null); }}
                placeholder="professor@escola.com"
                placeholderTextColor="#4A4A4A"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                editable={!isLoading}
              />
            </View>

            <Text style={styles.inputLabel}>Senha</Text>
            <View style={styles.inputRow}>
              <Lock size={17} color="#1DD1B0" />
              <TextInput
                style={styles.textInput}
                value={password}
                onChangeText={(t) => { setPassword(t); setError(null); }}
                placeholder="••••••••"
                placeholderTextColor="#4A4A4A"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                editable={!isLoading}
                onSubmitEditing={handleLogin}
                returnKeyType="done"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <Eye size={17} color="#808080" />
                ) : (
                  <EyeOff size={17} color="#808080" />
                )}
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.primaryBtn, isLoading && { opacity: 0.7 }]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.85}
            >
              {isLoading ? (
                <ActivityIndicator color="#0A0A0A" />
              ) : (
                <Text style={styles.primaryBtnText}>Entrar como Professor</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 90,
    paddingBottom: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: '#0F2621',
    borderWidth: 1,
    borderColor: 'rgba(29,209,176,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#808080',
    textAlign: 'center',
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 4,
    marginBottom: 28,
    gap: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 12,
    gap: 8,
  },
  tabActive: { backgroundColor: '#1DD1B0' },
  tabText: { fontSize: 14, fontWeight: '700', color: '#1DD1B0' },
  tabTextActive: { color: '#0A0A0A' },
  infoBox: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#262626',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#808080',
    lineHeight: 20,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239,68,68,0.1)',
    borderWidth: 1,
    borderColor: '#EF4444',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  errorText: { color: '#EF4444', fontSize: 13, flex: 1 },
  inputLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#808080',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    paddingHorizontal: 14,
    height: 50,
    marginBottom: 16,
    gap: 10,
  },
  textInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },
  primaryBtn: {
    backgroundColor: '#1DD1B0',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnText: {
    color: '#0A0A0A',
    fontSize: 15,
    fontWeight: '800',
  },
});
