import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { View, StyleSheet, Text } from 'react-native';
import { useToast } from 'react-native-toast-notifications';
import Form from '../components/Form';
import { useNewLottery } from '../hooks/useNewLottery';
import type { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'AddLottery'>;

export default function AddLotteryScreen({ navigation }: Props) {
  const { loading, error, createNewLottery } = useNewLottery();
  const toast = useToast();

  const handleSubmit = async (values: { name: string; prize: string }) => {
    try {
      await createNewLottery(values);
      navigation.goBack();
      toast.show('New lottery added successfully!', {
        type: 'success',
      });
    } catch {
      // The hook exposes the error state for rendering in the form.
    }
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Add new lottery</Text>
      <Form error={error} loading={loading} onSubmit={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#fff',
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 286,
  },
  title: {
    color: '#111',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 32,
  },
});
