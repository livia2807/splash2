import { StatusBar } from 'expo-status-bar';
import { Text, TextInput, View, Image, Button } from 'react-native';
import styles from './css/style';
import { Link } from 'expo-router';

export default function EsqueciSenha() {

  function handleRecuperar() {
    console.log("Recuperar senha");
  }

  return (
    <View style={styles.container}>
      <Image style={styles.sesi} source={require('../assets/image.png')} />

      <Text style={styles.palavra}>RECUPERAR SENHA:</Text>

      <TextInput placeholder="Digite seu CPF ou Email" style={styles.input} />

      <Link style={styles.link} href={'/'}>Voltar para login</Link>

      <View style={styles.bt}>
        <View style={styles.btn}>
          <Button
            onPress={handleRecuperar}
            title="Enviar"
            color="#0931ab"
          />
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}