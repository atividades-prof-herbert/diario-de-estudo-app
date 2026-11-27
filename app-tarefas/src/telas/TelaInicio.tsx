import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Cabecalho from '../componentes/Cabecalho';
import CartaoLista from '../componentes/CartaoLista';
import { listarListasPorUsuario } from '../services/ListaService';
import { deslogar, getUsuarioLogado } from '../services/SessaoService';
import { Lista } from '../types/Lista';

export default function TelaInicio() {
  const [listas, setListas] = useState<Lista[]>([]);

  async function sair() {
    await deslogar();
    router.replace('/');
  }

  useFocusEffect(
    useCallback(() => {
      const usuarioLogado = getUsuarioLogado();
      if (!usuarioLogado) {
        router.replace('/');
        return;
      }

      async function carregarListas() {
        const listasCarregadas = await listarListasPorUsuario(usuarioLogado!.id);
        setListas(listasCarregadas);
      }

      carregarListas();
    }, [])
  );

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Cabecalho titulo="Lista de Tarefas" subtitulo="Suas listas" />

      <View style={estilos.navContainer}>
        <TouchableOpacity style={estilos.botao} onPress={() => router.push('/pendentes')}>
          <Text style={estilos.botaoTexto}>Pendentes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[estilos.botao, estilos.botaoDestaque]} onPress={() => router.push('/nova-lista')}>
          <Text style={estilos.botaoTexto}>+ Nova Lista</Text>
        </TouchableOpacity>
        <TouchableOpacity style={estilos.botao} onPress={sair}>
          <Text style={estilos.botaoTexto}>Sair</Text>
        </TouchableOpacity>
      </View>

      {listas.length === 0 ? (
        <Text style={estilos.vazio}>Nenhuma lista cadastrada.</Text>
      ) : (
        listas.map((item) => (
          <TouchableOpacity key={item.id} onPress={() => router.push('/tarefas-lista/' + item.id)}>
            <CartaoLista nome={item.nome} corDestaque={item.corDestaque} />
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  vazio: {
    fontSize: 14,
    color: '#777',
    fontStyle: 'italic',
    marginTop: 12,
  },
  navContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginVertical: 20,
  },
  botao: {
    backgroundColor: '#4A90D9',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  botaoDestaque: {
    backgroundColor: '#2ECC71',
  },
  botaoTexto: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
