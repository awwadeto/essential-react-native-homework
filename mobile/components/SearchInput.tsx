import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';

interface Props {
  value: string;
  onChangeText: (value: string) => void;
}

export default function SearchInput({ value, onChangeText }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        accessibilityLabel="Filter lotteries"
        placeholder="Filter lotteries"
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
      />
      <MaterialIcons
        name="search"
        size={24}
        color="#9e9e9e"
        style={styles.icon}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    borderColor: '#d3d3d3',
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: 'row',
    height: 50,
    marginTop: 32,
    paddingHorizontal: 16,
    width: '78%',
  },
  input: {
    color: '#111',
    flex: 1,
    fontSize: 18,
  },
  icon: {
    alignSelf: 'center',
  },
});
