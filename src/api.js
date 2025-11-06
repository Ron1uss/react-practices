import axios from 'axios';

// Создаём экземпляр axios с базовым URL и ключом авторизации
const unsplash = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    // Ключ авторизации для работы с Unsplash API
    'Authorization': `Client-ID yFpK8Kc7CSWoVLsHtXCOm-1yXHVrGc_czLFnWKK-hcs`
  }
});

export default unsplash;
