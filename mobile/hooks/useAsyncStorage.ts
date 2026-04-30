import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

export default function useAsyncStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();

  useEffect(() => {
    let isMounted = true;

    const loadValue = async () => {
      setLoading(true);
      setError(undefined);

      try {
        const storedValue = await AsyncStorage.getItem(key);

        if (storedValue !== null && isMounted) {
          setValue(JSON.parse(storedValue) as T);
        }
      } catch (e) {
        const error = e as Error;

        if (isMounted) {
          setError(error.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void loadValue();

    return () => {
      isMounted = false;
    };
  }, [key]);

  const saveValue = useCallback(
    async (nextValue: T) => {
      setError(undefined);

      try {
        await AsyncStorage.setItem(key, JSON.stringify(nextValue));
        setValue(nextValue);
      } catch (e) {
        const error = e as Error;

        setError(error.message);
        throw error;
      }
    },
    [key],
  );

  return {
    value,
    loading,
    error,
    setValue: saveValue,
  };
}
