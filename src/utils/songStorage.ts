// IndexedDB persistence for user-uploaded MP4 / M4A / MP3 wedding songs

const DB_NAME = 'utsav_wedding_media_v1';
const STORE_NAME = 'songs';
const SONG_KEY = 'custom_song';

export interface StoredSong {
  name: string;
  mimeType: string;
  blob: Blob;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveUploadedSong(file: File): Promise<StoredSong> {
  const db = await openDb();
  const payload: StoredSong = {
    name: file.name,
    mimeType: file.type || 'video/mp4',
    blob: file,
  };
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(payload, SONG_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  return payload;
}

export async function loadUploadedSong(): Promise<StoredSong | null> {
  try {
    const db = await openDb();
    return await new Promise<StoredSong | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(SONG_KEY);
      req.onsuccess = () => resolve((req.result as StoredSong | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function clearUploadedSong(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(SONG_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore storage errors
  }
}
