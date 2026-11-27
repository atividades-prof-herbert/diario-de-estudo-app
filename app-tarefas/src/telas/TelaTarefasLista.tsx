import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import Cabecalho from '../componentes/Cabecalho';
import CartaoTarefa from '../componentes/CartaoTarefa';
import { buscarListaPorId } from '../services/ListaService';
import { getUsuarioLogado } from '../services/SessaoService';
import { adicionarTarefa, listarTarefasPorLista, marcarConcluida, removerTarefa } from '../services/TarefaService';
import { confirmarAlerta, mostrarAlerta } from '../utils/alerta';
import { Lista } from '../types/Lista';
import { Tarefa } from '../types/Tarefa';

export default function TelaTarefasLista() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [lista, setLista] = useState<Lista | undefined>(undefined);
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [titulo, setTitulo] = useState('');

  useEffect(() => {
    if (!getUsuarioLogado()) {
      router.replace('/');
      return;
    }
    if (!id) return;

    async function carregarLista() {
      const listaEncontrada = await buscarListaPorId(id);
      setLista(listaEncontrada);
      if (listaEncontrada) {
        const tarefasCarregadas = await listarTarefasPorLista(listaEncontrada.id);
        setTarefas(tarefasCarregadas);
      }
    }

    carregarLista();
  }, [id]);

  async function adicionar() {
    if (!titulo.trim()) {
      mostrarAlerta('Campo obrigatório', 'Informe o título da tarefa.');
      return;
    }

    // adicionarTarefa já devolve a tarefa com o id gerado pelo Firestore,
    // então basta acrescentá-la ao estado, sem buscar a lista inteira de novo.
    const nova = await adicionarTarefa({ titulo, listaId: id, concluida: false });
    setTarefas([...tarefas, nova]);
    setTitulo('');
  }

  // Primeiro grava no Firestore; depois cria um NOVO array com a tarefa
  // alterada. Passar para setTarefas um array novo (e não o mesmo array
  // modificado) é o que faz o React perceber a mudança e redesenhar a tela.
  async function alternar(tarefa: Tarefa) {
    await marcarConcluida(tarefa.id, !tarefa.concluida);
    setTarefas(tarefas.map((t) => (t.id === tarefa.id ? { ...t, concluida: !t.concluida } : t)));
  }

  function excluir(tarefa: Tarefa) {
    confirmarAlerta(
      'Excluir tarefa',
      `Deseja excluir "${tarefa.titulo}"?`,
      async () => {
        await removerTarefa(tarefa.id);
        setTarefas(tarefas.filter((t) => t.id !== tarefa.id));
      }
    );
  }

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Cabecalho titulo={lista?.nome ?? 'Tarefas'} subtitulo="Toque numa tarefa para marcar ou desmarcar" />

      <View style={estilos.linhaEntrada}>
        <TextInput
          style={estilos.input}
          placeholder="Nova tarefa"
          value={titulo}
          onChangeText={setTitulo}
        />
        <TouchableOpacity style={estilos.botao} onPress={adicionar}>
          <Text style={estilos.botaoTexto}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      {tarefas.length === 0 ? (
        <Text style={estilos.vazio}>Nenhuma tarefa nesta lista.</Text>
      ) : (
        tarefas.map((tarefa) => (
          <CartaoTarefa
            key={tarefa.id}
            titulo={tarefa.titulo}
            concluida={tarefa.concluida}
            onAlternar={() => alternar(tarefa)}
            onExcluir={() => excluir(tarefa)}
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
  linhaEntrada: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#222',
  },
  botao: {
    backgroundColor: '#2ECC71',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  botaoTexto: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  vazio: {
    fontSize: 14,
    color: '#777',
    fontStyle: 'italic',
    marginTop: 12,
  },
});
