import { useState, useEffect } from "react";
import { getFundsAPI, mapFundDto } from "../config/api";
import { SAMPLE_FUNDS } from "../data/fundsData";

function normalizeList(raw) {
  const map = (arr) =>
    arr.map(mapFundDto).filter((f) => f && f.id);
  if (Array.isArray(raw)) return map(raw);
  if (raw?.funds && Array.isArray(raw.funds)) return map(raw.funds);
  if (raw?.content && Array.isArray(raw.content)) return map(raw.content);
  return [];
}


export function useFunds(options = {}) {
  const { slice, fallbackOnError = true } = options;
  const [funds, setFunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const raw = await getFundsAPI();
        let next = normalizeList(raw);
        if (!next.length && fallbackOnError) next = [...SAMPLE_FUNDS];
        if (typeof slice === "number") next = next.slice(0, slice);
        if (!cancelled) {
          setFunds(next);
          setError(null);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e.message || "Failed to load funds");
          if (fallbackOnError) {
            let next = [...SAMPLE_FUNDS];
            if (typeof slice === "number") next = next.slice(0, slice);
            setFunds(next);
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slice, fallbackOnError]);

  return { funds, loading, error, setFunds };
}
