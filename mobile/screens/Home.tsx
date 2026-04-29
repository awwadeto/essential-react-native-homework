import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import FAB from '../components/FAB';
import LotteryList from '../components/LotteryList';
import SearchInput from '../components/SearchInput';
import useLotteries from '../hooks/useLotteries';
import type { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [filter, setFilter] = useState('');
  const { data: lotteries, loading, error, fetchLotteries } = useLotteries();
  const hasFocused = useRef(false);

  useFocusEffect(
    useCallback(() => {
      if (hasFocused.current) {
        void fetchLotteries();
      } else {
        hasFocused.current = true;
      }
    }, [fetchLotteries]),
  );

  return (
    <View style={styles.screen}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Lotteries</Text>
        <MaterialIcons name="casino" size={36} color="black" />
      </View>

      <SearchInput value={filter} onChangeText={setFilter} />
      <LotteryList
        error={error}
        filter={filter}
        loading={loading}
        lotteries={lotteries}
      />

      <FAB
        accessibilityLabel="Add lottery"
        onPress={() => navigation.navigate('AddLottery')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 82,
  },
  title: {
    color: '#111',
    fontSize: 38,
    fontWeight: '400',
  },
});
