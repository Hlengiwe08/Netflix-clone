import axios from 'axios';
import type { RecommendationsResponse } from '../types';

const RECOMMENDATIONS_API_URL =
  import.meta.env.VITE_RECOMMENDATIONS_API_URL || 'http://localhost:5160/api';

export const getRecommendations = async (userId: string): Promise<RecommendationsResponse> => {
  const response = await axios.get<RecommendationsResponse>(
    `${RECOMMENDATIONS_API_URL}/recommendations/${userId}`
  );
  return response.data;
};