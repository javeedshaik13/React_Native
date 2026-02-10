import { StyleSheet, Text, View, Image } from 'react-native';
import { Link } from 'expo-router';

//themedview components
import { ThemedView } from '../components/ThemedView';
import { Spacer } from '../components/Spacer';
import { ThemedCard } from '../components/ThemedCard';
import { ThemedText } from '../components/ThemedText';


export default function Home() {
  return (
    <ThemedView style={styles.container}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1517849845537-4d257902454a' }}
        style={styles.image}
      />
      <Spacer />
      <ThemedText style={styles.title} title={true}>Home Screen</ThemedText>

      <ThemedText style={{ marginTop: 10, marginBottom: 30 }}>
        This is the main Home Screen of the React Native Application.
      </ThemedText>
      <ThemedCard style={styles.card}>
        <ThemedText style={{ color: 'red' }}>Submit</ThemedText>
      </ThemedCard>

      <Link href="/about" style={styles.link}>
        <ThemedText>About Page</ThemedText>
      </Link>
      <Spacer />
      <Link href="/contact" style={styles.link}>
        <ThemedText>Contact Page</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  image: { width: 200, height: 200, borderRadius: 10, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  card: { backgroundColor: '#f0f0f0', padding: 20, borderRadius: 10 },
  link: { marginTop: 20, color: 'blue' },
});
