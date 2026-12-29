import {useEffect, useRef, useState} from 'react';

const empty = {tasks:[], units:[]};
const cacheKey = 'exam-shared-v1';
const blank = () => ({tasks:{}, units:{}});
const hasChanges = edits => Object.keys(edits.tasks).length + Object.keys(edits.units).length;

function apply(base, edits) {
  const result = {};
  for (const field of ['tasks','units']) {
    const ids = new Set(base[field]);
    for (const [id, checked] of Object.entries(edits[field])) {
      if (checked) ids.add(id);
      else ids.delete(id);
    }
    result[field] = [...ids];
  }
  return result;
}

export function useProgress() {
  const [p,setP] = useState(empty);
  const [ready,setReady] = useState(false);
  const [status,setStatus] = useState('Loading…');
  const latest = useRef(empty);
  const pending = useRef(blank());
  const running = useRef(false);

  function save(value) {
    latest.current = value;
    setP(value);
    try {
      localStorage.setItem(cacheKey, JSON.stringify({value, edits:pending.current}));
      return true;
    } catch { return false; }
  }

  async function sync() {
    if (running.current) return;
    running.current = true;
    try {
      do {
        const edits = pending.current;
        const writing = hasChanges(edits);
        if (writing) setStatus('Saving…');
        const response = await fetch('/api/progress', {
          cache:'no-store', signal:AbortSignal.timeout(15000),
          ...(writing ? {method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(edits)} : {})
        });
        if (!response.ok) throw Error();
        const {progress} = await response.json();
        // Keep edits made while this request was in flight.
        for (const field of ['tasks','units']) {
          for (const [id, checked] of Object.entries(edits[field])) {
            if (pending.current[field][id] === checked) delete pending.current[field][id];
          }
        }
        save(apply(progress,pending.current));
        setStatus('Shared · synced');
      } while (hasChanges(pending.current));
    } catch {
      setStatus(hasChanges(pending.current)
        ? (save(latest.current) ? 'Saved locally · sync pending' : 'Unsaved · retry sync')
        : 'Offline · local view');
    } finally {
      running.current = false;
      setReady(true);
    }
  }

  useEffect(() => {
    try {
      const cache = JSON.parse(localStorage.getItem(cacheKey));
      if (cache) {
        pending.current = cache.edits;
        save(cache.value);
      } else {
        const old = JSON.parse(localStorage.getItem('exam-progress'));
        if (old && localStorage.getItem('exam-dirty') === '1') {
          for (const field of ['tasks','units']) {
            for (const id of old[field]) pending.current[field][id] = true;
          }
          save(old);
        }
      }
    } catch { /* Cloud sync also works without browser storage. */ }
    sync();
    const refresh = () => { if (!document.hidden) sync(); };
    const timer = setInterval(refresh, 5000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('online', refresh);
    };
  }, []);

  function update(next) {
    const edits = blank();
    for (const field of ['tasks','units']) {
      const before = latest.current[field];
      edits[field] = {...pending.current[field]};
      for (const id of new Set([...before,...next[field]])) {
        if (before.includes(id) !== next[field].includes(id)) edits[field][id] = next[field].includes(id);
      }
    }
    pending.current = edits;
    save(next);
    sync();
  }
  return {p,ready,status,latest,update,sync};
}
