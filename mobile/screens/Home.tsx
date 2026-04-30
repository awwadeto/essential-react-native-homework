import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useToast } from 'react-native-toast-notifications';
import { MaterialIcons } from '@expo/vector-icons';
import FAB from '../components/FAB';
import LotteryList from '../components/LotteryList';
import RegisterModal from '../components/RegisterModal';
import SearchInput from '../components/SearchInput';
import useAsyncStorage from '../hooks/useAsyncStorage';
import useLotteries from '../hooks/useLotteries';
import type { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const REGISTERED_LOTTERY_IDS_STORAGE_KEY = 'registeredLotteryIds';

export default function HomeScreen({ navigation }: Props) {
  const [filter, setFilter] = useState('');
  const [selectedLotteryIds, setSelectedLotteryIds] = useState<Array<string>>(
    [],
  );
  const [registerModalVisible, setRegisterModalVisible] = useState(false);
  const { data: lotteries, loading, error, fetchLotteries } = useLotteries();
  const {
    value: registeredLotteryIds,
    loading: registeredLotteryIdsLoading,
    error: registeredLotteryIdsError,
    setValue: setRegisteredLotteryIds,
  } = useAsyncStorage<Array<string>>(REGISTERED_LOTTERY_IDS_STORAGE_KEY, []);
  const hasFocused = useRef(false);
  const toast = useToast();

  useFocusEffect(
    useCallback(() => {
      if (hasFocused.current) {
        void fetchLotteries();
      } else {
        hasFocused.current = true;
      }
    }, [fetchLotteries]),
  );

  useEffect(() => {
    setSelectedLotteryIds((currentSelectedLotteryIds) =>
      currentSelectedLotteryIds.filter(
        (lotteryId) => !registeredLotteryIds.includes(lotteryId),
      ),
    );
  }, [registeredLotteryIds]);

  const handleToggleLottery = useCallback(
    (lotteryId: string) => {
      if (registeredLotteryIds.includes(lotteryId)) {
        return;
      }

      setSelectedLotteryIds((currentSelectedLotteryIds) =>
        currentSelectedLotteryIds.includes(lotteryId)
          ? currentSelectedLotteryIds.filter((id) => id !== lotteryId)
          : [...currentSelectedLotteryIds, lotteryId],
      );
    },
    [registeredLotteryIds],
  );

  const handleRegister = async () => {
    const nextRegisteredLotteryIds = Array.from(
      new Set([...registeredLotteryIds, ...selectedLotteryIds]),
    );

    await setRegisteredLotteryIds(nextRegisteredLotteryIds);
    setSelectedLotteryIds([]);
    setRegisterModalVisible(false);
    toast.show('Registered successfully!', {
      type: 'success',
    });
  };

  const registerButtonDisabled =
    selectedLotteryIds.length === 0 || registeredLotteryIdsLoading;

  return (
    <View style={styles.screen}>
      <Pressable
        accessibilityRole="button"
        disabled={registerButtonDisabled}
        onPress={() => setRegisterModalVisible(true)}
        style={[
          styles.registerButton,
          registerButtonDisabled && styles.registerButtonDisabled,
        ]}
      >
        <Text style={styles.registerButtonText}>Register</Text>
      </Pressable>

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
        onToggleLottery={handleToggleLottery}
        registeredLotteryIds={registeredLotteryIds}
        selectedLotteryIds={selectedLotteryIds}
      />

      <RegisterModal
        error={registeredLotteryIdsError}
        onClose={() => setRegisterModalVisible(false)}
        onSubmit={handleRegister}
        selectedCount={selectedLotteryIds.length}
        visible={registerModalVisible}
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
  registerButton: {
    alignItems: 'center',
    backgroundColor: '#ff4081',
    borderRadius: 4,
    height: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
    position: 'absolute',
    right: 16,
    top: 16,
    zIndex: 1,
  },
  registerButtonDisabled: {
    backgroundColor: '#d4d4d4',
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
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
