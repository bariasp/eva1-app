import { StyleSheet, Text, View } from 'react-native';
import { useUser } from '../../context/UserContext';

export default function PerfilScreen() {
  const { email } = useUser();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Email ingresado:</Text>
      <Text style={styles.email}>{email || 'No disponible'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  label: { fontSize: 18, marginBottom: 10, color: '#000' },
  email: { fontSize: 20, fontWeight: 'bold', color: '#000' },
});