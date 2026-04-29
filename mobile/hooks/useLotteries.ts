import { useCallback, useEffect, useState } from 'react';
import { Lottery } from '../types';
import * as LotteryService from '../services/lottery';

export default function useLotteries() {
  const [lotteries, setLotteries] = useState<Array<Lottery>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const fetchLotteries = useCallback(async () => {
    setLoading(true);
    setError(undefined);

    try {
      const lotteries = await LotteryService.getLottieries();

      setLotteries(lotteries);
    } catch (e) {
      const error = e as Error;

      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchLotteries();
  }, [fetchLotteries]);

  return {
    data: lotteries,
    loading,
    error,
    fetchLotteries,
  };
}
