import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

interface RegisterValues {
  name: string;
}

interface Props {
  error?: string;
  selectedCount: number;
  visible: boolean;
  onClose: () => void;
  onSubmit: (values: RegisterValues) => Promise<void>;
}

const initialValues: RegisterValues = {
  name: '',
};

const registerSchema = Yup.object({
  name: Yup.string().trim().min(4).required(),
});

export default function RegisterModal({
  error,
  selectedCount,
  visible,
  onClose,
  onSubmit,
}: Props) {
  const formik = useFormik({
    initialValues,
    onSubmit: async (values, formikHelpers) => {
      await onSubmit({
        name: values.name.trim(),
      });
      formikHelpers.resetForm();
    },
    validateOnChange: true,
    validateOnMount: true,
    validationSchema: registerSchema,
  });

  const handleClose = () => {
    formik.resetForm();
    onClose();
  };

  return (
    <Modal
      animationType="slide"
      onRequestClose={handleClose}
      transparent
      visible={visible}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.title}>Register to lotteries</Text>
          <Text style={styles.subtitle}>
            {selectedCount} {selectedCount === 1 ? 'lottery' : 'lotteries'}{' '}
            selected
          </Text>

          <TextInput
            autoCapitalize="words"
            editable={!formik.isSubmitting}
            onBlur={formik.handleBlur('name')}
            onChangeText={formik.handleChange('name')}
            placeholder="Enter your name"
            placeholderTextColor="#c9c9c9"
            style={styles.input}
            value={formik.values.name}
          />
          <Text style={styles.error}>
            {formik.touched.name ? (formik.errors.name ?? '') : ''}
          </Text>

          {error ? <Text style={styles.serverError}>{error}</Text> : null}

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              disabled={formik.isSubmitting}
              onPress={handleClose}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              disabled={!formik.isValid || formik.isSubmitting}
              onPress={() => formik.handleSubmit()}
              style={[
                styles.submitButton,
                (!formik.isValid || formik.isSubmitting) &&
                  styles.submitButtonDisabled,
              ]}
            >
              <Text style={styles.submitButtonText}>Register</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 24,
    width: '100%',
  },
  title: {
    color: '#111',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#555',
    fontSize: 16,
    marginBottom: 32,
    textAlign: 'center',
  },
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
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  cancelButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    marginRight: 12,
    paddingHorizontal: 16,
  },
  cancelButtonText: {
    color: '#4285f4',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    alignItems: 'center',
    backgroundColor: '#ff4081',
    borderRadius: 4,
    height: 44,
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  submitButtonDisabled: {
    backgroundColor: '#d4d4d4',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
