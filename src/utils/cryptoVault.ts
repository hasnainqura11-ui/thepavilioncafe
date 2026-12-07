const VAULT_KEY_STORAGE = 'pavilion_vault_key_v1';

async function getOrCreateAesKey(): Promise<CryptoKey | null> {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    return null;
  }

  try {
    const existing = localStorage.getItem(VAULT_KEY_STORAGE);
    if (existing) {
      const raw = Uint8Array.from(atob(existing), (c) => c.charCodeAt(0));
      return await window.crypto.subtle.importKey(
        'raw',
        raw,
        { name: 'AES-GCM' },
        false,
        ['encrypt', 'decrypt']
      );
    }

    const key = await window.crypto.subtle.generateKey(
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt']
    );
    const exported = await window.crypto.subtle.exportKey('raw', key);
    const b64 = btoa(String.fromCharCode(...new Uint8Array(exported)));
    localStorage.setItem(VAULT_KEY_STORAGE, b64);
    return key;
  } catch {
    return null;
  }
}

export async function saveEncryptedItem<T>(storageKey: string, payload: T): Promise<void> {
  const json = JSON.stringify(payload);
  const key = await getOrCreateAesKey();

  if (!key) {
    localStorage.setItem(storageKey, json);
    return;
  }

  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(json);
  const cipherBuffer = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoded
  );

  const envelope = {
    alg: 'AES-GCM-256',
    iv: btoa(String.fromCharCode(...iv)),
    ct: btoa(String.fromCharCode(...new Uint8Array(cipherBuffer))),
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(storageKey, JSON.stringify(envelope));
}

export async function loadEncryptedItem<T>(storageKey: string, fallback: T): Promise<T> {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return fallback;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.ct || !parsed.iv) {
      return parsed as T;
    }

    const key = await getOrCreateAesKey();
    if (!key) return fallback;

    const iv = Uint8Array.from(atob(parsed.iv), (c) => c.charCodeAt(0));
    const ct = Uint8Array.from(atob(parsed.ct), (c) => c.charCodeAt(0));

    const decrypted = await window.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      ct
    );

    const decoded = new TextDecoder().decode(decrypted);
    return JSON.parse(decoded) as T;
  } catch {
    return fallback;
  }
}

export function getRawEncryptedPreview(storageKey: string): string | null {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.ct) {
      return `${parsed.alg} · IV:${parsed.iv.slice(0, 12)}… · CT:${parsed.ct.slice(0, 28)}…`;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearAllEncryptedVault(keys: string[]) {
  keys.forEach((k) => localStorage.removeItem(k));
}
