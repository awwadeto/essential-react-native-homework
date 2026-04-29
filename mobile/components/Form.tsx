import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

interface FormValues {
  name: string;
  prize: string;
}

interface Props {
  error?: string;
  loading: boolean;
  onSubmit: (values: FormValues) => Promise<void>;
}

const initialValues: FormValues = {
  name: '',
  prize: '',
};

const lotterySchema = Yup.object({
  name: Yup.string().min(4).required(),
  prize: Yup.string().min(4).required(),
});

export default function Form({ error, loading, onSubmit }: Props) {
  const formik = useFormik({
    initialValues,
    onSubmit: (values) =>
      onSubmit({
        name: values.name.trim(),
        prize: values.prize.trim(),
      }),
    validateOnChange: true,
    validateOnMount: true,
    validationSchema: lotterySchema,
  });

  return (
    <View>
      <TextInput
        autoCapitalize="words"
        editable={!loading}
        onBlur={formik.handleBlur('name')}
        onChangeText={formik.handleChange('name')}
        placeholder="Lottery Name"
        placeholderTextColor="#c9c9c9"
        style={styles.input}
        value={formik.values.name}
      />
      <Text style={styles.error}>
        {formik.touched.name ? (formik.errors.name ?? '') : ''}
      </Text>

      <TextInput
        editable={!loading}
        onBlur={formik.handleBlur('prize')}
        onChangeText={formik.handleChange('prize')}
        placeholder="Lottery Prize"
        placeholderTextColor="#c9c9c9"
        style={styles.input}
        value={formik.values.prize}
      />
      <Text style={styles.error}>
        {formik.touched.prize ? (formik.errors.prize ?? '') : ''}
      </Text>

      {error ? <Text style={styles.serverError}>{error}</Text> : null}

      <Pressable
        accessibilityRole="button"
        disabled={!formik.isValid || loading}
        onPress={() => formik.handleSubmit()}
        style={[
          styles.submitButton,
          (!formik.isValid || loading) && styles.submitButtonDisabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitButtonText}>ADD</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderBottomColor: '#d0d0d0',
    borderBottomWidth: 1,
    color: '#111',
    fontSize: 18,
    height: 44,
    paddingHorizontal: 12,
  },
  error: {
    color: '#c62828',
    fontSize: 12,
    height: 36,
    paddingHorizontal: 4,
    paddingTop: 8,
  },
  serverError: {
    color: '#c62828',
    fontSize: 14,
    marginBottom: 16,
  },
  submitButton: {
    alignItems: 'center',
    backgroundColor: '#ff4081',
    borderRadius: 4,
    height: 52,
    justifyContent: 'center',
    width: 78,
  },
  submitButtonDisabled: {
    backgroundColor: '#d4d4d4',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
