import { Pressable, StyleSheet, Text } from 'react-native';

interface Props {
  accessibilityLabel: string;
  onPress: () => void;
}

export default function FAB({ accessibilityLabel, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={styles.button}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>+</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: '#ff4081',
    borderRadius: 36,
    bottom: 28,
    height: 72,
    justifyContent: 'center',
    position: 'absolute',
    right: 24,
    width: 72,
  },
  buttonText: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '300',
    lineHeight: 40,
  },
});
