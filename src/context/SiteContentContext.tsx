import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_SITE_CONTENT,
  type StudioSiteContent,
} from '../data/studioData';

const STORAGE_KEY = 'barkot-studio-cms-v1';
const PASSCODE_STORAGE_KEY = 'barkot-studio-admin-passcode-v1';

interface SiteContentContextValue {
  content: StudioSiteContent;
  storageError: string | null;
  lastSavedAt: string | null;
  passcodeConfigured: boolean;
  updateContent: (updater: (prev: StudioSiteContent) => StudioSiteContent) => boolean;
  replaceAllContent: (next: StudioSiteContent) => boolean;
  resetToDefaults: () => void;
  clearStorageError: () => void;
  verifyPasscode: (candidate: string) => boolean;
  setAdminPasscode: (newPasscode: string | null) => void;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

function mergeWithDefaults(raw: unknown): StudioSiteContent {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_SITE_CONTENT);
  }
  const obj = raw as Partial<StudioSiteContent>;
  return {
    hero: {
      ...DEFAULT_SITE_CONTENT.hero,
      ...(obj.hero ?? {}),
      clientMarks: Array.isArray(obj.hero?.clientMarks)
        ? obj.hero.clientMarks
        : DEFAULT_SITE_CONTENT.hero.clientMarks,
    },
    philosophy: {
      ...DEFAULT_SITE_CONTENT.philosophy,
      ...(obj.philosophy ?? {}),
      cards: Array.isArray(obj.philosophy?.cards)
        ? obj.philosophy.cards
        : DEFAULT_SITE_CONTENT.philosophy.cards,
    },
    process: {
      ...DEFAULT_SITE_CONTENT.process,
      ...(obj.process ?? {}),
      steps: Array.isArray(obj.process?.steps)
        ? obj.process.steps
        : DEFAULT_SITE_CONTENT.process.steps,
    },
    services: {
      ...DEFAULT_SITE_CONTENT.services,
      ...(obj.services ?? {}),
      items: Array.isArray(obj.services?.items)
        ? obj.services.items
        : DEFAULT_SITE_CONTENT.services.items,
    },
    portfolio: {
      ...DEFAULT_SITE_CONTENT.portfolio,
      ...(obj.portfolio ?? {}),
      projects: Array.isArray(obj.portfolio?.projects)
        ? obj.portfolio.projects
        : DEFAULT_SITE_CONTENT.portfolio.projects,
    },
    faq: {
      ...DEFAULT_SITE_CONTENT.faq,
      ...(obj.faq ?? {}),
      items: Array.isArray(obj.faq?.items)
        ? obj.faq.items
        : DEFAULT_SITE_CONTENT.faq.items,
    },
    settings: {
      ...DEFAULT_SITE_CONTENT.settings,
      ...(obj.settings ?? {}),
    },
  };
}

function readStoredContent(): StudioSiteContent {
  if (typeof window === 'undefined') {
    return structuredClone(DEFAULT_SITE_CONTENT);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_SITE_CONTENT);
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_SITE_CONTENT);
  }
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<StudioSiteContent>(() => readStoredContent());
  const [storageError, setStorageError] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [passcode, setPasscodeState] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = window.localStorage.getItem(PASSCODE_STORAGE_KEY);
      return saved && saved.trim() ? saved : null;
    } catch {
      return null;
    }
  });

  // Sync edits across browser tabs immediately
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setContent(readStoredContent());
      }
      if (e.key === PASSCODE_STORAGE_KEY) {
        setPasscodeState(e.newValue && e.newValue.trim() ? e.newValue : null);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const persistContent = useCallback((next: StudioSiteContent): boolean => {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      setStorageError(null);
      setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      return true;
    } catch (err) {
      const message =
        err instanceof DOMException && err.name === 'QuotaExceededError'
          ? 'Browser storage limit reached. Try smaller compressed images or export a JSON backup.'
          : 'Unable to save changes to browser storage.';
      setStorageError(message);
      return false;
    }
  }, []);

  const updateContent = useCallback(
    (updater: (prev: StudioSiteContent) => StudioSiteContent): boolean => {
      let saved = false;
      setContent((prev) => {
        const next = updater(prev);
        saved = persistContent(next);
        return saved ? next : prev;
      });
      return saved;
    },
    [persistContent]
  );

  const replaceAllContent = useCallback(
    (next: StudioSiteContent): boolean => {
      const normalized = mergeWithDefaults(next);
      const saved = persistContent(normalized);
      if (saved) {
        setContent(normalized);
      }
      return saved;
    },
    [persistContent]
  );

  const resetToDefaults = useCallback(() => {
    const fresh = structuredClone(DEFAULT_SITE_CONTENT);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setStorageError(null);
      setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    } catch {
      // Ignore storage removal errors
    }
    setContent(fresh);
  }, []);

  const verifyPasscode = useCallback(
    (candidate: string) => {
      if (!passcode) return true;
      return candidate.trim() === passcode;
    },
    [passcode]
  );

  const setAdminPasscode = useCallback((newPasscode: string | null) => {
    try {
      if (!newPasscode || !newPasscode.trim()) {
        window.localStorage.removeItem(PASSCODE_STORAGE_KEY);
        setPasscodeState(null);
      } else {
        const clean = newPasscode.trim();
        window.localStorage.setItem(PASSCODE_STORAGE_KEY, clean);
        setPasscodeState(clean);
      }
    } catch {
      setStorageError('Unable to update passcode in browser storage.');
    }
  }, []);

  return (
    <SiteContentContext.Provider
      value={{
        content,
        storageError,
        lastSavedAt,
        passcodeConfigured: Boolean(passcode),
        updateContent,
        replaceAllContent,
        resetToDefaults,
        clearStorageError: () => setStorageError(null),
        verifyPasscode,
        setAdminPasscode,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside a SiteContentProvider');
  }
  return ctx;
}
