import { Lottery } from '../types';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function createNewLottery({
  name,
  prize,
}: {
  name: string;
  prize: string;
}): Promise<Lottery> {
  if (!API_URL) {
    throw new Error('Missing EXPO_PUBLIC_API_URL');
  }

  const response = await fetch(`${API_URL}/lotteries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      type: 'simple',
      name,
      prize,
    }),
  });

  if (!response.ok) {
    throw new Error(response.statusText || 'Failed to create lottery');
  }

  return (await response.json()) as Lottery;
}
