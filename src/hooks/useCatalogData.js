import { useState, useEffect } from "react";
import { parseJsonForShelf } from "../services/parsers";
import { buildShelves } from "../services/shelfService";
import { loadFile } from "../services/dataLoader";

export default function useCatalogData(url) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await loadFile(url);
        const parsed = parseJsonForShelf(data);
        const shelves = buildShelves(parsed);
        setItems(shelves);
      } catch (err) {
        setError("Failed to load data");
      }
    };

    load();
  }, [url]);

  return { items, error };
}