import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import FAB from '../components/FAB';
import type { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.screen}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Lotteries</Text>
        <MaterialIcons name="casino" size={36} color="black" />
      </View>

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
