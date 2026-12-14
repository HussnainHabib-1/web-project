import { useEffect, useState } from "react";

export function useHashRoute() {
  const initial = location.hash.replace("#", "") || "landing";
  const [page, setPage] = useState(initial);

  const go = (nextPage) => {
    setPage(nextPage);
    location.hash = nextPage;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleHashChange = () => {
      setPage(location.hash.replace("#", "") || "landing");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return { page, go };
}
