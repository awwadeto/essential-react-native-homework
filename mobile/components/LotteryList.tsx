import { MaterialIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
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
  selectedLotteryIds: Array<string>;
  registeredLotteryIds: Array<string>;
  onToggleLottery: (lotteryId: string) => void;
}

export default function LotteryList({
  lotteries,
  loading,
  error,
  filter,
  selectedLotteryIds,
  registeredLotteryIds,
  onToggleLottery,
}: Props) {
  const filteredLotteries = useMemo(
    () => lotteries.filter((lottery) => lottery.name.includes(filter)),
    [filter, lotteries],
  );

  const showNoSearchResults =
    lotteries.length !== 0 && filteredLotteries.length === 0 && filter !== '';

  const keyExtractor = (lottery: Lottery) => lottery.id;

  const renderItem = ({ item }: { item: Lottery }) => (
    <LotteryCard
      lottery={item}
      onPress={() => onToggleLottery(item.id)}
      registered={registeredLotteryIds.includes(item.id)}
      selected={selectedLotteryIds.includes(item.id)}
    />
  );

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
      keyExtractor={keyExtractor}
      renderItem={renderItem}
    />
  );
}

function LotteryCard({
  lottery,
  onPress,
  registered,
  selected,
}: {
  lottery: Lottery;
  onPress: () => void;
  registered: boolean;
  selected: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: registered, selected }}
      disabled={registered}
      onPress={onPress}
      style={[
        styles.card,
        selected && styles.selectedCard,
        registered && styles.registeredCard,
      ]}
    >
      <Text style={[styles.cardTitle, registered && styles.registeredText]}>
        {lottery.name}
      </Text>
      <Text style={[styles.cardText, registered && styles.registeredText]}>
        {lottery.prize}
      </Text>
      <Text style={[styles.cardText, registered && styles.registeredText]}>
        {lottery.id}
      </Text>
      <MaterialIcons
        name={lottery.status === 'finished' ? 'done' : 'sync'}
        size={32}
        color={registered ? '#8a8a8a' : 'black'}
        style={styles.cardIcon}
      />
    </Pressable>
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
  selectedCard: {
    borderColor: '#4285f4',
  },
  registeredCard: {
    backgroundColor: '#d0d0d0',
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
  registeredText: {
    color: '#555',
  },
  cardIcon: {
    position: 'absolute',
    right: 20,
    top: 20,
  },
});
