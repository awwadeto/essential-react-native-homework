import { useState } from 'react';
import { Lottery } from '../types';
import * as LotteryService from '../services/lottery';

export function useNewLottery() {
  const [lottery, setLottery] = useState<Lottery>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const createNewLottery = async (lotteryData: {
    name: string;
    prize: string;
  }) => {
    setError(undefined);
    setLoading(true);

    try {
      const lottery = await LotteryService.createNewLottery(lotteryData);

      setLottery(lottery);
    } catch (e) {
      const error = e as Error;

      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    data: lottery,
    loading,
    error,
    createNewLottery,
  };
}
