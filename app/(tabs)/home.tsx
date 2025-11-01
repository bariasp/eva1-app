import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bienvenido a la Biblioteca 📚</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', // ← fondo blanco para evitar pantalla negra en modo oscuro
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000', // ← texto visible en todos los modos
  },
});