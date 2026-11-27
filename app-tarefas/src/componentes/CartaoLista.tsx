import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type CartaoListaProps = {
  nome: string;
  corDestaque?: string;
  onEditar?: () => void;
  onExcluir?: () => void;
};

export default function CartaoLista({ nome, corDestaque = '#4A90D9', onEditar, onExcluir }: CartaoListaProps) {
  return (
    <View style={[estilos.cartao, { borderLeftColor: corDestaque }]}>
      <Text style={[estilos.nome, { color: corDestaque }]}>{nome}</Text>

      {(onEditar || onExcluir) && (
        <View style={estilos.acoes}>
          {onEditar && (
            <TouchableOpacity style={[estilos.botao, estilos.botaoEditar]} onPress={onEditar}>
              <Text style={estilos.botaoTexto}>Editar</Text>
            </TouchableOpacity>
          )}
          {onExcluir && (
            <TouchableOpacity style={[estilos.botao, estilos.botaoExcluir]} onPress={onExcluir}>
              <Text style={estilos.botaoTexto}>Excluir</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    width: '100%',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    borderLeftWidth: 4,
    padding: 12,
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  nome: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
  },
  acoes: {
    flexDirection: 'row',
    gap: 6,
  },
  botao: {
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  botaoEditar: {
    backgroundColor: '#4A90D9',
  },
  botaoExcluir: {
    backgroundColor: '#E05C5C',
  },
  botaoTexto: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
