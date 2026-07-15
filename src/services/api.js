import { normalizeProduct } from '../utils/productHelpers';

const EXTRA_PRODUCTS_URL = 'https://6a564744b17de7bebbde14ec.mockapi.io/kampus_products';
const PRODUCTS_URL = 'https://dummyjson.com/products';
const LOGIN_URL = 'https://dummyjson.com/auth/login';

async function parseResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    const message = data?.message || 'Terjadi kesalahan pada server.';
    throw new Error(message);
  }

  return data;
}

export async function fetchProducts() {
  const [mainResponse, extraResponse] = await Promise.all([
    fetch(PRODUCTS_URL),
    fetch(EXTRA_PRODUCTS_URL),
  ]);

  const mainData = await parseResponse(mainResponse);
  const extraData = await parseResponse(extraResponse);

  const mainProducts = Array.isArray(mainData.products) ? mainData.products : [];
  const extraProducts = Array.isArray(extraData) ? extraData : [];

  return [...mainProducts, ...extraProducts].map(normalizeProduct);
}

export async function loginWithDummyJson(email, password) {
  const username = email.includes('@') ? email.split('@')[0] : email;
  const response = await fetch(LOGIN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username: username.trim(),
      password,
      expiresInMins: 60,
    }),
  });

  return parseResponse(response);
}
