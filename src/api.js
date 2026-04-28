const API_URL = "https://interim-assesment-niiaks.onrender.com/api";

export async function register(name, email, password) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  return { ok: res.ok, data: await res.json() };
}

export async function getProfile() {
  const res = await fetch(`${API_URL}/auth/profile`, {
    credentials: "include",
  });
  return { ok: res.ok, data: await res.json() };
}

export async function getAllCryptos() {
  const res = await fetch(`${API_URL}/crypto`);
  const data = await res.json();
  return data.cryptos || [];
}

export async function getTopGainers() {
  const res = await fetch(`${API_URL}/crypto/gainers`);
  const data = await res.json();
  return data.cryptos || [];
}

export async function getNewListings() {
  const res = await fetch(`${API_URL}/crypto/new`);
  const data = await res.json();
  return data.cryptos || [];
}

export async function addCrypto(cryptoData) {
  const res = await fetch(`${API_URL}/crypto`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cryptoData),
  });
  return { ok: res.ok, data: await res.json() };
}
