// src/config/api.js

// Define base URLs for different environments
const BASE_URLS = {
  local: "http://localhost:5500",
  staging: "https://educontech.tejasbendkule.com",
  production: "https://educontech.addonsi.com"
};

// Pick the environment manually here 👇
// Change this value when switching environment
const ENV = "production"; // "local" | "staging" | "production"

const BASE_URL = BASE_URLS[ENV];

// Define all API routes in one place
export const API_ROUTES = {
  LOGIN: `${BASE_URL}/auth/login`,
  REGISTER: `${BASE_URL}/auth/register`,
  USERS: `${BASE_URL}/users`,
  POSTS: `${BASE_URL}/posts`,
  PROFILE: `${BASE_URL}/profile`,
  EVENT_REGISTER: `${BASE_URL}/register`,
  VERIFY_PAYMENT: `${BASE_URL}/verify-payment`,
  PAYMENT_CALLBACK: `${BASE_URL}/payment-success`,
  NOMINATE: `${BASE_URL}/nominate`
};

export default BASE_URL;