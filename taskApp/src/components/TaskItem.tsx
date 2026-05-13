import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type TaskItemProps = {
  titulo: string;
  concluida: boolean;
  onConcluir: () => void;
  onExcluir: () => void;
  onEditar: () => void;
};

export default function TaskItem({
  titulo,
  concluida,
  onConcluir,
  onExcluir,
  onEditar,
}: TaskItemProps) {
  return (
    <View style={[styles.card, concluida && styles.cardConcluido]}>
      <Text style={[styles.titulo, concluida && styles.textoConcluido]}>
        {titulo}
      </Text>

      <View style={styles.containerAcoes}>
        <TouchableOpacity style={styles.botaoSecundario} onPress={onEditar}>
          <Text style={styles.textoBotaoSecundario}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botaoPrimario, concluida && styles.botaoAtivo]} 
          onPress={onConcluir}
        >
          <Text style={styles.textoBotaoPrimario}>
            {concluida ? 'Desfazer' : 'Concluir'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoPerigo} onPress={onExcluir}>
          <Text style={styles.textoBotaoPerigo}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1A1A1A', // Preto profundo
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333',
    // Sombra leve para profundidade
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  cardConcluido: {
    borderColor: '#00FF94', // Borda neon quando ativo
    opacity: 0.8,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  textoConcluido: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
  containerAcoes: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  // Botões Personalizados
  botaoPrimario: {
    backgroundColor: '#00FF94', // Verde Neon ativador
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  botaoAtivo: {
    backgroundColor: '#333',
  },
  textoBotaoPrimario: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  botaoSecundario: {
    borderWidth: 1,
    borderColor: '#555',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  textoBotaoSecundario: {
    color: '#BBB',
    fontSize: 12,
  },
  botaoPerigo: {
    backgroundColor: '#FF3B30',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  textoBotaoPerigo: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
});