
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  FlatList,
  Alert,
  ScrollView
} from 'react-native';

// Importação das funções do banco de dados
import {
  inicializarBanco,
  inserirContato,
  listarContatos,
  atualizarContato,
  removerContato
} from './database';

export default function App() {

  // Controle das telas
  const [tela, setTela] = useState('lista');

  // Lista de contatos
  const [contatos, setContatos] = useState([]);

  // Contato selecionado
  const [selecionado, setSelecionado] = useState(null);

  // Campos do formulário
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');

  // Controle da inicialização do banco
  const [bancoPronto, setBancoPronto] = useState(false);

  // Inicializa o banco ao abrir o aplicativo
  useEffect(() => {
    try {
      inicializarBanco();
      carregarContatos();
      setBancoPronto(true);
    } catch (erro) {
      console.error(erro);
      Alert.alert(
        'Erro',
        'Não foi possível inicializar o banco de dados.'
      );
    }
  }, []);

  // READ - Carrega os contatos do SQLite
  function carregarContatos() {
    const registros = listarContatos();
    setContatos(registros);
  }

  // CREATE - Abre a tela de cadastro
  function novoContato() {
    setSelecionado(null);
    setNome('');
    setTelefone('');
    setEmail('');
    setTela('cadastro');
  }

  // CREATE e UPDATE - Salva os dados no SQLite
  function salvarContato() {

    if (!nome.trim() || !telefone.trim() || !email.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    try {

      if (tela === 'edicao') {

        // Atualiza um contato existente
        atualizarContato(
          selecionado.id,
          nome.trim(),
          telefone.trim(),
          email.trim()
        );

      } else {

        // Insere um novo contato
        inserirContato(
          nome.trim(),
          telefone.trim(),
          email.trim()
        );
      }

      // Atualiza a listagem
      carregarContatos();
      setSelecionado(null);
      setTela('lista');

    } catch (erro) {
      console.error(erro);
      Alert.alert(
        'Erro',
        'Não foi possível salvar o contato.'
      );
    }
  }

  // READ - Visualiza os detalhes
  function visualizarContato(contato) {
    setSelecionado(contato);
    setTela('detalhes');
  }

  // UPDATE - Abre a tela de edição
  function editarContato() {
    setNome(selecionado.nome);
    setTelefone(selecionado.telefone);
    setEmail(selecionado.email);
    setTela('edicao');
  }

  // DELETE - Exclui um contato do SQLite
  function excluirContato() {

    Alert.alert(
      'Excluir contato',
      'Deseja realmente excluir este contato?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {

            try {
              removerContato(selecionado.id);
              carregarContatos();
              setSelecionado(null);
              setTela('lista');

            } catch (erro) {
              console.error(erro);
              Alert.alert(
                'Erro',
                'Não foi possível excluir o contato.'
              );
            }
          }
        }
      ]
    );
  }

  // Títulos das telas
  const titulos = {
    lista: 'Agenda de Contatos',
    cadastro: 'Novo contato',
    detalhes: 'Detalhes do contato',
    edicao: 'Editar contato'
  };

  return (
    <View style={styles.container}>

      {/* Cabeçalho */}
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>
          {titulos[tela]}
        </Text>
      </View>

      {/* Verifica a disponibilidade do banco */}
      {!bancoPronto && (
        <View style={styles.conteudo}>
          <Text style={styles.mensagem}>
            Banco de dados indisponível.
          </Text>
        </View>
      )}

      {/* TELA DE LISTAGEM */}
      {bancoPronto && tela === 'lista' && (
        <>
          <FlatList
            data={contatos}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={{ flexGrow: 1 }}
            ListEmptyComponent={
              <View style={styles.conteudo}>
                <Text style={styles.mensagem}>
                  Nenhum contato cadastrado.
                </Text>
              </View>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.contato}
                onPress={() => visualizarContato(item)}
              >
                <Text style={styles.nomeContato}>
                  {item.nome}
                </Text>
                <Text style={styles.seta}>›</Text>
              </TouchableOpacity>
            )}
          />

          <TouchableOpacity
            style={styles.botao}
            onPress={novoContato}
          >
            <Text style={styles.textoBotao}>
              + Novo contato
            </Text>
          </TouchableOpacity>
        </>
      )}

      {/* TELA DE CADASTRO E EDIÇÃO */}
      {bancoPronto &&
        (tela === 'cadastro' || tela === 'edicao') && (
        <ScrollView
          contentContainerStyle={styles.formulario}
          keyboardShouldPersistTaps="handled"
        >

          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.campo}
            value={nome}
            onChangeText={setNome}
            placeholder="Digite o nome"
          />

          <Text style={styles.label}>Telefone</Text>
          <TextInput
            style={styles.campo}
            value={telefone}
            onChangeText={setTelefone}
            placeholder="Digite o telefone"
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.campo}
            value={email}
            onChangeText={setEmail}
            placeholder="Digite o e-mail"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TouchableOpacity
            style={styles.botao}
            onPress={salvarContato}
          >
            <Text style={styles.textoBotao}>
              {tela === 'edicao'
                ? 'Salvar alterações'
                : 'Salvar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={() =>
              setTela(
                tela === 'edicao'
                  ? 'detalhes'
                  : 'lista'
              )
            }
          >
            <Text style={styles.textoCancelar}>
              Cancelar
            </Text>
          </TouchableOpacity>

        </ScrollView>
      )}

      {/* TELA DE DETALHES */}
      {bancoPronto && tela === 'detalhes' && selecionado && (
        <ScrollView
          contentContainerStyle={styles.formulario}
        >

          <Text style={styles.label}>Nome</Text>
          <Text style={styles.valor}>
            {selecionado.nome}
          </Text>

          <Text style={styles.label}>Telefone</Text>
          <Text style={styles.valor}>
            {selecionado.telefone}
          </Text>

          <Text style={styles.label}>E-mail</Text>
          <Text style={styles.valor}>
            {selecionado.email}
          </Text>

          <TouchableOpacity
            style={styles.botao}
            onPress={editarContato}
          >
            <Text style={styles.textoBotao}>
              Editar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, styles.botaoExcluir]}
            onPress={excluirContato}
          >
            <Text style={styles.textoBotao}>
              Excluir
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={() => setTela('lista')}
          >
            <Text style={styles.textoCancelar}>
              Voltar
            </Text>
          </TouchableOpacity>

        </ScrollView>
      )}

    </View>
  );
}

// Estilos das telas
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingBottom: 30
  },
  cabecalho: {
    backgroundColor: '#245C9C',
    padding: 20
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  conteudo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  mensagem: {
    fontSize: 16,
    color: '#666666'
  },
  botao: {
    backgroundColor: '#245C9C',
    padding: 16,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 8
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  formulario: {
    padding: 20
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    color: '#333333'
  },
  campo: {
    borderWidth: 1,
    borderColor: '#AAAAAA',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    marginBottom: 18,
    color: '#333333'
  },
  contato: {
    padding: 18,
    marginHorizontal: 20,
    marginTop: 10,
    backgroundColor: '#F1F5F9',
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  nomeContato: {
    fontSize: 17,
    color: '#333333',
    flex: 1
  },
  seta: {
    fontSize: 24,
    color: '#666666'
  },
  valor: {
    fontSize: 18,
    color: '#333333',
    paddingBottom: 12,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#DDDDDD'
  },
  botaoExcluir: {
    backgroundColor: '#B91C1C'
  },
  botaoCancelar: {
    padding: 12
  },
  textoCancelar: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666666'
  }
});
