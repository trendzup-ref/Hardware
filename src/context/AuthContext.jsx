import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './authContextValue';

const API_URL = import.meta.env.PROD
  ? (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')
  : '';

async function authRequest(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}/api/auth${path}`, {
      credentials: 'include',
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Can’t reach the server. Check your connection and try again.');
  }

  if (response.status === 204) return { success: true, data: null };

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Something went wrong. Please try again.');
  }
  return data;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    authRequest('/me')
      .then(({ data }) => {
        if (active) setUser(data);
      })
      .catch((error) => {
        if (active && error.message !== 'Not authorized') {
          console.error('Unable to restore the current session:', error);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (formData) => {
    const { data } = await authRequest('/login', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    setUser(data);
    return data;
  }, []);

  const register = useCallback(async (formData) => {
    const { data } = await authRequest('/register', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    setUser(data);
    return data;
  }, []);

  const logout = useCallback(async () => {
    await authRequest('/logout', { method: 'POST' });
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading, login, register, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
