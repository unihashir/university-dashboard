const AUTH_URL = "/api/auth";
const TOKEN_KEY = "ivu_token";
const USER_KEY = "ivu_user";

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function storeSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${AUTH_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
  } catch {
    const error = new Error(
      "The university server could not be reached. Wait a moment and try again."
    );
    error.errors = {};
    error.status = 0;
    throw error;
  }

  const text = await response.text();
  let data = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      const error = new Error(
        "The university server sent an unexpected response. Refresh the page and try again."
      );
      error.errors = {};
      error.status = response.status;
      throw error;
    }
  }

  if (!response.ok) {
    const error = new Error(data.message || "Request failed.");
    error.errors = data.errors || {};
    error.status = response.status;
    throw error;
  }

  return data;
}

export async function signup(payload) {
  return request("/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function login(payload) {
  return request("/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getCurrentUser(token) {
  const data = await request("/me", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "X-Auth-Token": token,
    },
    body: JSON.stringify({ token }),
  });
  return data.user;
}
