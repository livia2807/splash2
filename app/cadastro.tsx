import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Image, Button } from 'react-native';
import styles from './css/style';
import { Link } from 'expo-router';

export default function Cadastro() {

  function handleCadastro() {
    console.log("Cadastrar usuário");
  }

  return (
    <View style={styles.container}>
      <Image style={styles.sesi} source={require('../assets/image.png')} />

      <Text style={styles.palavra}>CADASTRO:</Text>

      <TextInput placeholder="Nome completo" style={styles.input} />
      <TextInput placeholder="CPF" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Senha" style={styles.input} secureTextEntry />
      <TextInput placeholder="Confirmar senha" style={styles.input} secureTextEntry />

      <Link style={styles.link} href={'/'}>Voltar para login</Link>

      <View style={styles.bt}>
        <View style={styles.btn}>
          <Button
            onPress={handleCadastro}
            title="Cadastrar"
            color="#0931ab"
          />
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}