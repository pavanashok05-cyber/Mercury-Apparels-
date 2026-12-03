import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getSiteContent, resetSiteContent, saveSiteContent } from "@/lib/api";
import { defaultContent } from "@/lib/content";
import type { SiteContent } from "@/lib/types";

interface SiteContentContextValue {
  content: SiteContent;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  updateContent: (next: SiteContent) => Promise<void>;
  reset: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setContent(await getSiteContent());
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Could not load site content.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const updateContent = useCallback(async (next: SiteContent) => {
    await saveSiteContent(next);
    setContent(next);
  }, []);

  const reset = useCallback(async () => {
    const next = await resetSiteContent();
    setContent(next);
  }, []);

  const value = useMemo(
    () => ({ content, loading, error, refresh: load, updateContent, reset }),
    [content, loading, error, load, updateContent, reset],
  );

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error("useSiteContent must be used inside SiteContentProvider");
  }
  return context;
}
