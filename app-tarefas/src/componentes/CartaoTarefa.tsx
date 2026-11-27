import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type CartaoTarefaProps = {
  titulo: string;
  listaVinculada?: string;
  concluida: boolean;
  onAlternar?: () => void;
  onExcluir?: () => void;
};

export default function CartaoTarefa({ titulo, listaVinculada, concluida, onAlternar, onExcluir }: CartaoTarefaProps) {
  return (
    <View style={estilos.cartao}>
      <TouchableOpacity style={estilos.info} onPress={onAlternar} disabled={!onAlternar}>
        <Text style={[estilos.titulo, concluida && estilos.tituloConcluido]}>
          {concluida ? '☑' : '☐'} {titulo}
        </Text>
        {listaVinculada && <Text style={estilos.lista}>{listaVinculada}</Text>}
      </TouchableOpacity>

      {onExcluir && (
        <TouchableOpacity style={estilos.botaoExcluir} onPress={onExcluir}>
          <Text style={estilos.botaoTexto}>Excluir</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    width: '100%',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  info: {
    flex: 1,
  },
  titulo: {
    fontSize: 15,
    color: '#222',
  },
  tituloConcluido: {
    color: '#999',
    textDecorationLine: 'line-through',
  },
  lista: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
  botaoExcluir: {
    backgroundColor: '#E05C5C',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  botaoTexto: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
