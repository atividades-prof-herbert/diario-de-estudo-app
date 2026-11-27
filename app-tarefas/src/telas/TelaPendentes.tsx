import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import Cabecalho from '../componentes/Cabecalho';
import CartaoTarefa from '../componentes/CartaoTarefa';
import { listarListasPorUsuario } from '../services/ListaService';
import { getUsuarioLogado } from '../services/SessaoService';
import { listarTarefasPorLista, listarTarefasPorListas } from '../services/TarefaService';
import { Lista } from '../types/Lista';
import { Tarefa } from '../types/Tarefa';

export default function TelaPendentes() {
  const [listas, setListas] = useState<Lista[]>([]);
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [listaId, setListaId] = useState('');

  // Executado uma vez, na montagem: carrega só as listas do usuário logado,
  // que alimentam o Picker e servem de base para o "join" logo abaixo.
  useEffect(() => {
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
  }, []);

  // Executado quando muda a lista escolhida no Picker ou quando as listas
  // do usuário terminam de carregar. Com "Todas as listas" (listaId vazio),
  // buscamos as tarefas de todas as listas do usuário de uma vez.
  useEffect(() => {
    async function carregarTarefas() {
      const tarefasCarregadas = listaId === ''
        ? await listarTarefasPorListas(listas.map((l) => l.id))
        : await listarTarefasPorLista(listaId);
      setTarefas(tarefasCarregadas.filter((t) => !t.concluida));
    }

    carregarTarefas();
  }, [listaId, listas]);

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Cabecalho titulo="Pendentes" subtitulo="Tarefas ainda não concluídas" />

      <View style={estilos.picker}>
        <Picker selectedValue={listaId} onValueChange={setListaId}>
          <Picker.Item label="Todas as listas" value="" />
          {listas.map((l) => (
            <Picker.Item key={l.id} label={l.nome} value={l.id} />
          ))}
        </Picker>
      </View>

      {tarefas.length === 0 ? (
        <Text style={estilos.vazio}>Nenhuma tarefa pendente.</Text>
      ) : (
        tarefas.map((tarefa) => (
          <CartaoTarefa
            key={tarefa.id}
            titulo={tarefa.titulo}
            listaVinculada={listas.find((l) => l.id === tarefa.listaId)?.nome ?? 'Desconhecida'}
            concluida={tarefa.concluida}
          />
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
  picker: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    marginVertical: 16,
  },
  vazio: {
    fontSize: 14,
    color: '#777',
    fontStyle: 'italic',
    marginTop: 12,
  },
});
