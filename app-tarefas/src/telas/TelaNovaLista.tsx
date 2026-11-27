import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';

import Cabecalho from '../componentes/Cabecalho';
import CartaoLista from '../componentes/CartaoLista';
import { adicionarLista, atualizarLista, listarListasPorUsuario, removerLista } from '../services/ListaService';
import { getUsuarioLogado } from '../services/SessaoService';
import { confirmarAlerta, mostrarAlerta } from '../utils/alerta';
import { Lista } from '../types/Lista';

export default function TelaNovaLista() {
  const [nome, setNome] = useState('');
  const [corDestaque, setCorDestaque] = useState('');
  const [editandoId, setEditandoId] = useState<string | null>(null);

  const [listas, setListas] = useState<Lista[]>([]);

  useEffect(() => {
    if (!getUsuarioLogado()) {
      router.replace('/');
      return;
    }
    recarregar();
  }, []);

  async function recarregar() {
    const usuarioLogado = getUsuarioLogado();
    if (!usuarioLogado) return;
    const listasCarregadas = await listarListasPorUsuario(usuarioLogado.id);
    setListas(listasCarregadas);
  }

  function limparFormulario() {
    setNome('');
    setCorDestaque('');
    setEditandoId(null);
  }

  async function salvar() {
    if (!nome.trim()) {
      mostrarAlerta('Campo obrigatório', 'Informe o nome da lista.');
      return;
    }

    const usuarioLogado = getUsuarioLogado();
    if (!usuarioLogado) {
      mostrarAlerta('Sessão encerrada', 'Faça login novamente.');
      router.replace('/');
      return;
    }

    if (editandoId !== null) {
      await atualizarLista(editandoId, { nome, corDestaque: corDestaque || undefined });
    } else {
      await adicionarLista({ nome, corDestaque: corDestaque || undefined, usuarioId: usuarioLogado.id });
    }

    limparFormulario();
    recarregar();
  }

  function editar(lista: Lista) {
    setNome(lista.nome);
    setCorDestaque(lista.corDestaque ?? '');
    setEditandoId(lista.id);
  }

  function excluir(id: string, nomeDaLista: string) {
    confirmarAlerta(
      'Excluir lista',
      `Deseja excluir "${nomeDaLista}"?`,
      async () => {
        await removerLista(id);
        recarregar();
      }
    );
  }

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Cabecalho titulo={editandoId !== null ? 'Editar lista' : 'Nova lista'} />

      <Text style={estilos.label}>Nome *</Text>
      <TextInput
        style={estilos.input}
        placeholder="Ex.: Mercado"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={estilos.label}>Cor de destaque</Text>
      <TextInput
        style={estilos.input}
        placeholder="Ex.: #4A90D9"
        value={corDestaque}
        onChangeText={setCorDestaque}
      />

      <TouchableOpacity style={estilos.botao} onPress={salvar}>
        <Text style={estilos.botaoTexto}>
          {editandoId !== null ? 'Salvar alterações' : 'Salvar lista'}
        </Text>
      </TouchableOpacity>

      {editandoId !== null && (
        <TouchableOpacity style={estilos.botaoCancelar} onPress={limparFormulario}>
          <Text style={estilos.botaoCancelarTexto}>Cancelar edição</Text>
        </TouchableOpacity>
      )}

      <Text style={estilos.secaoTitulo}>Listas cadastradas</Text>

      {listas.length === 0 ? (
        <Text style={estilos.vazio}>Nenhuma lista cadastrada.</Text>
      ) : (
        listas.map((l) => (
          <CartaoLista
            key={l.id}
            nome={l.nome}
            corDestaque={l.corDestaque}
            onEditar={() => editar(l)}
            onExcluir={() => excluir(l.id, l.nome)}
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
  label: {
    fontSize: 14,
    color: '#333',
    marginTop: 16,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#222',
  },
  botao: {
    backgroundColor: '#4A90D9',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoTexto: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoCancelar: {
    borderWidth: 1,
    borderColor: '#4A90D9',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  botaoCancelarTexto: {
    color: '#4A90D9',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secaoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 32,
    marginBottom: 8,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 16,
  },
  vazio: {
    fontSize: 14,
    color: '#777',
    fontStyle: 'italic',
    marginTop: 8,
  },
});
