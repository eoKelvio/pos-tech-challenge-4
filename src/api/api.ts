import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// Com "adb reverse tcp:3000 tcp:3000" o emulador Android acessa localhost:3000
// diretamente (redireciona para o host). Rode esse comando sempre que iniciar
// o emulador:
//   %LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe reverse tcp:3000 tcp:3000
const API_URL = __DEV__
  ? 'http://localhost:3000'
  : 'https://sua-api-producao.com';

export const TOKEN_KEY = 'blog-jwt';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
