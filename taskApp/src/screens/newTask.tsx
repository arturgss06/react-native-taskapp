import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@taskapp:tarefas';

export default function NewTask({ route, navigation }: any) {
  const tarefa = route.params?.tarefa;
  const [titulo, setTitulo] = useState('');

  useEffect(() => {
    if (tarefa) {
      setTitulo(tarefa.titulo);
    }
  }, [tarefa]);

  const salvarTarefa = async () => {
    if (titulo.trim() === '') {
      Alert.alert('Atenção', 'Digite o título da tarefa para prosseguir.');
      return;
    }

    try {
      const dadosSalvos = await AsyncStorage.getItem(STORAGE_KEY);
      const tarefas = dadosSalvos ? JSON.parse(dadosSalvos) : [];
      let tarefasAtualizadas = [];

      if (tarefa) {
        tarefasAtualizadas = tarefas.map((item: any) =>
          item.id === tarefa.id ? { ...item, titulo: titulo } : item
        );
      } else {
        const novaTarefa = {
          id: Date.now().toString(),
          titulo: titulo,
          concluida: false,
        };
        tarefasAtualizadas = [...tarefas, novaTarefa];
      }

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tarefasAtualizadas));
      setTitulo('');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erro', 'Houve uma falha no sistema ao salvar.');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.inner}>
        <Text style={styles.label}>NOME DA MISSÃO</Text>
        <Text style={styles.title}>
          {tarefa ? 'EDITAR TAREFA' : 'NOVA TAREFA'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="O que precisa ser feito?"
          placeholderTextColor="#555"
          value={titulo}
          onChangeText={setTitulo}
          autoFocus
        />

        <TouchableOpacity 
          style={styles.mainButton} 
          onPress={salvarTarefa}
          activeOpacity={0.7}
        >
          <Text style={styles.mainButtonText}>
            {tarefa ? 'ATUALIZAR STATUS' : 'ATIVAR TAREFA'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.cancelButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>CANCELAR</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A', // Fundo ultra dark
  },
  inner: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  label: {
    color: '#00FF94',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 32,
  },
  input: {
    backgroundColor: '#151515',
    borderWidth: 1,
    borderColor: '#333',
    padding: 18,
    fontSize: 18,
    color: '#00FF94', // Texto digitado em verde neon
    borderRadius: 12,
    marginBottom: 24,
  },
  mainButton: {
    backgroundColor: '#00FF94',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#00FF94',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  mainButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  cancelButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#555',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
});