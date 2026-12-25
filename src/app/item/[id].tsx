import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { useItems } from '@/context/ItemsContext';

export default function ItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { items } = useItems();
  const item = items.find((candidate) => candidate.id === id);

  if (!item) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>This item does not exist (anymore).</Text>
        <Link href="/" style={styles.link}>
          Back to the list
        </Link>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: item.title }} />

      <Text>📍</Text>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.place}>   {item.place}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  place: {
    fontSize: 16,
    color: '#6b7280',
  },
  link: {
    color: '#2563eb',
    fontSize: 16,
  },
});
