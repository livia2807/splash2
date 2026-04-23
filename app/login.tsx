import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Image, Button, GestureResponderEvent } from 'react-native';
import styles from './css/style';
import { Link } from 'expo-router';

export default function Login() {
  function onPressLearnMore(event: GestureResponderEvent): void {
    throw new Error('Function not implemented.');
  }

  return (
    <View style={styles.container}>
      <Image  style={styles.sesi} source={require('../assets/image.png')} />
      <Text  style={styles.palavra}>LOGIN:</Text>
      <TextInput placeholder="Insira seu CPF" style={styles.input} />
      <Text  style={styles.palavra}>SENHA:</Text>
      <TextInput placeholder="Insira sua senha" style={styles.input} />
      <Link  style={styles.link} href={'/cadastro'}>Cadastrar</Link>
      <Link  style={styles.link} href={'/esqueciSenha'}>Esqueci a senha</Link>

     <View style={styles.bt}>
      <View style={styles.btn}>
        <Button
          onPress={onPressLearnMore}
          title="enviar"
          color="#0931ab"
          accessibilityLabel="Learn more about this purple button"
        />
      </View>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}
