import { View, Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';


export default function HomeScreen() {
  const abrirWhatsApp = () => {
    Linking.openURL('https://wa.me/55719458299999999');
  };


  return (
    <View style={styles.container}>


      {/* CONTEÚDO CENTRAL */}
      <View style={styles.content}>
        <Text style={styles.nome}>Juliane Nunes</Text>
       


        <View style={styles.linha} />


        <Text style={styles.info}>
          Desenvolvedora em formação
        </Text>


        {/* NOVO: linguagem */}
       <View style={styles.bloco}>
  <Text style={styles.pergunta}>
    Linguagem que mais gosta
  </Text>


  <Text style={styles.valor}>
    JavaScript
  </Text>
</View>
      </View>


      {/* BOTÃO */}
      <TouchableOpacity style={styles.botao} onPress={abrirWhatsApp}>
        <Text style={styles.textoBotao}>
          Entrar em contato
        </Text>
      </TouchableOpacity>


    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'space-between',
    paddingVertical: 60,
    paddingHorizontal: 25,
  },


  content: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  paddingBottom: 80, // espaço pro botão
},


  nome: {
    fontSize: 28,
    fontWeight: 'bold',
  },
linha: {
  width: 40,
  height: 2,
  backgroundColor: '#000',
  marginVertical: 10,
},


  info: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },


  pergunta: {
    fontSize: 13,
    color: '#999',
  },


  tech: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 5,
  },
botao: {
  backgroundColor: '#000',
  paddingVertical: 16,
  borderRadius: 12,
  alignItems: 'center',
  marginHorizontal: 20,
  marginBottom: 20,
},
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bloco: {
  marginTop: 20,
  alignItems: 'center',
},
valor: {
  fontSize: 22,
  fontWeight: 'bold',
  marginTop: 5,
},


});
