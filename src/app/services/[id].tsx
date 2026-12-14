import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { services } from '../../data/services';

export default function DetailService() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const service = services.find((element) => element.id === id);

  function revenir() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/services');
    }
  }

  if (!service) {
    return (
      <View style={styles.page}>
        <Text style={styles.titre}>Service introuvable</Text>
        <Text style={styles.texte}>Identifiant non reconnu : {id ?? 'absent'}</Text>
        <Pressable onPress={revenir} style={styles.bouton}>
          <Text style={styles.boutonTexte}>Retour aux services</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>{service.nom}</Text>
      <Text style={styles.texte}>Lieu : {service.lieu}</Text>
      <Text style={styles.texte}>Horaires : {service.horaires}</Text>
      <Text style={styles.texte}>{service.description}</Text>

      <Pressable onPress={revenir} style={styles.bouton}>
        <Text style={styles.boutonTexte}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 12 },
  titre: { fontSize: 23, fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 16, color: '#4C5360' },
  bouton: { backgroundColor: '#003796', padding: 14, borderRadius: 10, marginTop: 20 },
  boutonTexte: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});