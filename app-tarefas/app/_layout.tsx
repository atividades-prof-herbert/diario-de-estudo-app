import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { observarSessao } from '../src/services/SessaoService';

export default function Layout() {
  const [carregandoSessao, setCarregandoSessao] = useState(true);

  useEffect(() => {
    const cancelarObservador = observarSessao(() => setCarregandoSessao(false));
    return cancelarObservador;
  }, []);

  // Enquanto o Firebase Auth não responde se existe uma sessão persistida,
  // nenhuma tela é montada, para que getUsuarioLogado() não devolva null
  // por engano e mande o usuário para o login antes da hora.
  if (carregandoSessao) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Login' }} />
      <Stack.Screen name="cadastro" options={{ title: 'Cadastro' }} />
      <Stack.Screen name="inicio" options={{ title: 'Início' }} />
      <Stack.Screen name="nova-lista" options={{ title: 'Nova Lista' }} />
      <Stack.Screen name="pendentes" options={{ title: 'Pendentes' }} />
      <Stack.Screen name="tarefas-lista/[id]" options={{ title: 'Tarefas' }} />
    </Stack>
  );
}
