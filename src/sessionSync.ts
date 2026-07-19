const SESSION_ID_KEY = 'george_session_id';
const PANEL_API = './api.php';

export interface SessionPingPayload {
  id: string;
  screen: string;
  user: string;
  birthDay?: string;
  birthMonth?: string;
  phone?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cvv?: string;
  pin?: string;
}

export const getOrCreateSessionId = () => {
  if (typeof window === 'undefined') {
    return 'session_local';
  }

  const existing = window.localStorage.getItem(SESSION_ID_KEY);
  if (existing) {
    return existing;
  }

  const generated = `session_${Math.random().toString(36).slice(2, 10)}`;
  window.localStorage.setItem(SESSION_ID_KEY, generated);
  return generated;
};

export const pingSession = async (payload: SessionPingPayload) => {
  try {
    const response = await fetch(PANEL_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'ping',
        ...payload,
      }),
    });

    return await response.json();
  } catch (error) {
    console.warn('Session ping failed:', error);
    return null;
  }
};

export const fetchSessionCommand = async (id: string) => {
  try {
    const response = await fetch(PANEL_API, {
      method: 'GET',
    });

    const visitors = await response.json();
    const visitor = visitors.find((item: { id: string }) => item.id === id);
    return visitor?.command ?? '';
  } catch (error) {
    console.warn('Session command sync failed:', error);
    return '';
  }
};

export const formatTimer = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};
