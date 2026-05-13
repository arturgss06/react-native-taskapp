import React, { useState, useCallback } from 'react';
import { FlatList, Text, View, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import TaskItem from '../components/TaskItem';

const STORAGE_KEY = '@taskapp:tarefas';

export type Tarefa = {
  id: string;
  titulo: string;
  concluida: boolean;
};

export default function HomeScreen({ navigation }: any) {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  const carregarTarefas = async () => {
    try {
      const dadosSalvos = await AsyncStorage.getItem(STORAGE_KEY);
      if (dadosSalvos) {
        setTarefas(JSON.parse(dadosSalvos));
      } else {
        const listaInicial: Tarefa[] = [
          { id: '1', titulo: 'Dominar o ecossistema React', concluida: false },
          { id: '2', titulo: 'Finalizar interface Dark', concluida: true },
        ];
        setTarefas(listaInicial);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(listaInicial));
      }
    } catch (error) {
      console.log('Erro ao carregar tarefas:', error);
    }
  };

  const salvarTarefas = async (novaLista: Tarefa[]) => {
    try {
      setTarefas(novaLista);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
    } catch (error) {
      console.log('Erro ao salvar tarefas:', error);
    }
  };

  const concluirTarefa = async (id: string) => {
    const novaLista = tarefas.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    );
    await salvarTarefas(novaLista);
  };

  const excluirTarefa = async (id: string) => {
    const novaLista = tarefas.filter((tarefa) => tarefa.id !== id);
    await salvarTarefas(novaLista);
  };

  const editarTarefa = (tarefa: Tarefa) => {
    navigation.navigate('NewTask', { tarefa });
  };

  useFocusEffect(
    useCallback(() => {
      carregarTarefas();
    }, [])
  );

  const tarefasPendentes = tarefas.filter(t => !t.concluida).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>TASK@PP</Text>
          <Text style={styles.title}>MINHAS TAREFAS</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{tarefasPendentes} ATIVAS</Text>
        </View>
      </View>

      <FlatList
        data={tarefas}
        renderItem={({ item }) => (
          <TaskItem
            titulo={item.titulo}
            concluida={item.concluida}
            onConcluir={() => concluirTarefa(item.id)}
            onExcluir={() => excluirTarefa(item.id)}
            onEditar={() => editarTarefa(item)}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma tarefa encontrada.</Text>
        }
      />

      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => navigation.navigate('NewTask')}
        activeOpacity={0.8}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 60,
    marginBottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: '#00FF94',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  badge: {
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#00FF94',
  },
  badgeText: {
    color: '#00FF94',
    fontSize: 10,
    fontWeight: 'bold',
  },
  list: {
    paddingBottom: 100, // Espaço para o FAB não cobrir a última tarefa
  },
  emptyText: {
    color: '#555',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    fontStyle: 'italic',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#00FF94',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#00FF94',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  fabIcon: {
    fontSize: 32,
    color: '#000',
    fontWeight: 'bold',
  },
});