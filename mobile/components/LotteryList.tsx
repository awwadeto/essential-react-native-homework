import { MaterialIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Lottery } from '../types';

interface Props {
  lotteries: Array<Lottery>;
  loading: boolean;
  error?: string;
  filter: string;
}

export default function LotteryList({
  lotteries,
  loading,
  error,
  filter,
}: Props) {
  const filteredLotteries = useMemo(
    () => lotteries.filter((lottery) => lottery.name.includes(filter)),
    [filter, lotteries],
  );

  const showNoSearchResults =
    lotteries.length !== 0 && filteredLotteries.length === 0 && filter !== '';

  if (loading) {
    return (
      <View style={styles.feedbackContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <Text style={styles.feedbackText}>Failed to load lotteries: {error}</Text>
    );
  }

  if (lotteries.length === 0) {
    return (
      <Text style={styles.feedbackText}>There are no lotteries currently</Text>
    );
  }

  if (showNoSearchResults) {
    return (
      <Text style={styles.feedbackText}>No search results for `{filter}`</Text>
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.listContent}
      data={filteredLotteries}
      keyExtractor={(lottery) => lottery.id}
      renderItem={({ item }) => <LotteryCard lottery={item} />}
    />
  );
}

function LotteryCard({ lottery }: { lottery: Lottery }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{lottery.name}</Text>
      <Text style={styles.cardText}>{lottery.prize}</Text>
      <Text style={styles.cardText}>{lottery.id}</Text>
      <MaterialIcons
        name={lottery.status === 'finished' ? 'done' : 'sync'}
        size={32}
        color="black"
        style={styles.cardIcon}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  feedbackContainer: {
    alignItems: 'center',
    marginTop: 64,
  },
  feedbackText: {
    alignSelf: 'center',
    color: '#111',
    fontSize: 24,
    marginTop: 64,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 120,
    paddingHorizontal: 16,
    paddingTop: 32,
  },
  card: {
    borderColor: '#d9d9d9',
    borderRadius: 4,
    borderWidth: 1,
    marginBottom: 18,
    padding: 24,
    position: 'relative',
  },
  cardTitle: {
    color: '#111',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  cardText: {
    color: '#111',
    fontSize: 18,
    marginBottom: 10,
  },
  cardIcon: {
    position: 'absolute',
    right: 20,
    top: 20,
  },
});
