import { StatusBar } from 'expo-status-bar';
import { Text, View, StyleSheet, Linking, TouchableOpacity } from 'react-native';

export default function App() {
  const abrirWhatsApp = () => {
    Linking.openURL('https://wa.me/5575988096789'); 
  };

  return (
    <View style={styles.container}>

      <View style={styles.card}>
        
        <Text style={styles.nome}>Emilly Figueiredo</Text>

        <Text style={styles.linguagem}>
          Linguagem favorita: JavaScript
        </Text>

        <TouchableOpacity style={styles.botao} onPress={abrirWhatsApp}>
          <Text style={styles.textoBotao}>
            Fale comigo no WhatsApp
          </Text>
        </TouchableOpacity>

      </View>

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center'
  },

  card: {
    backgroundColor: '#fff',
    padding: 23,
    borderRadius: 35,
    alignItems: 'center',

    // sombra
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5
  },

  nome: {
    fontSize: 24,
    fontWeight: 'bold'
  },

  linguagem: {
    fontSize: 18,
    marginTop: 10,
    textAlign: 'center'
  },

  botao: {
    marginTop: 20,
    backgroundColor: '#25D366',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  }
});