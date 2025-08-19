import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image } from 'react-native';

export default function App() {
  return (
    <View style={estilo.container}>
      <View>
        <Text style={estilo.titulo}>Personagens de South Park</Text>
      </View>
      <FlatList
        data={Southpark}
        renderItem={({item})=>
          <View>
            <Text style={estilo.nome}>Nome:{item.nome}</Text>
            <Text style={estilo.idade}>Idade: {item.idade}</Text>
            <Image style={estilo.img} source={item.img}/>
          </View>
        }
      />
      <StatusBar style="auto"/>
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo:{
    marginTop: 40,
    fontSize: 30,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  img:{
    width: 250,
    height: 300,
    resizeMode: 'cover',
    borderRadius: 4
  },
  idade:{
    fontWeight: 'bold',
    marginBottom: 10
  },
  nome:{
    fontWeight: 'bold',
    marginTop: 15,
  }
});

const Southpark = [
  {
    uid: 1,
    nome: 'Stan',
    idade: '10',
    img: require('./assets/stan.webp')
  },
  {
    uid: 2,
    nome: 'Kyle',
    idade: '10',
    img: require('./assets/Kyle.webp')
  },
  {
    uid: 3,
    nome: 'Kenny',
    idade: '10',
    img: require('./assets/kenny.jpg')
  },
  {
    uid: 4,
    nome: 'Eric',
    idade: '10',
    img: require('./assets/eric.png')
  },
  {
    uid: 5,
    nome: 'Toalhinha',
    idade: '17',
    img: require('./assets/toalhinha.webp')
  }
];
