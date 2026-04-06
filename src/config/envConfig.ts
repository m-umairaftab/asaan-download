export const envConfig = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api',
  imageBaseUrl: process.env.EXPO_PUBLIC_IMAGE_BASE_URL || 'http://localhost:3000/images',
  appEnv: process.env.EXPO_PUBLIC_APP_ENV || 'development',
  isDevelopment: process.env.EXPO_PUBLIC_APP_ENV !== 'production',
};

export default envConfig;
