import { fetchBaseQuery } from '@reduxjs/toolkit/query';
import { handleApiError } from './handleApiError';

export const customFetchBaseQuery = () => {
  const baseUrl = import.meta.env.VITE_PUBLIC_LIVE_URL || 'https://glowingify.com/api';

  const baseQuery = fetchBaseQuery({
    baseUrl,
  });

  return async (arg: any, api: any, extraOptions: any) => {
    const result = await baseQuery(arg, api, extraOptions);

    if (result.error) {
      // Optional: log or handle errors globally
      const message = handleApiError(result.error);
      console.error('API Error:', message);
    }

    return result;
  };
};
