import { useEffect, useState } from 'react';

// Pass a stable function and its single argument. Ignore a late response
// when the user has changed screens or asked for another attempt.
export default function useRequest(load, input, enabled = true) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ loading: enabled });

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    setState({ loading: true });

    async function run() {
      try {
        const data = await load(input);
        if (active) setState({ loading: false, data });
      } catch (error) {
        const message = error.response?.status === 429
          ? 'Too many requests. Give it a minute and try again.'
          : 'Check your connection and try again.';
        if (active) setState({ loading: false, error: message });
      }
    }

    run();
    return () => { active = false; };
  }, [load, input, enabled, attempt]);

  return { ...state, retry: () => setAttempt(value => value + 1) };
}
