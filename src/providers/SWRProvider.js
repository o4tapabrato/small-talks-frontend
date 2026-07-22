"use client";

import { SWRConfig } from "swr";

export default function SWRProvider({ children }) {
  return (
    <SWRConfig
      value={{
        revalidateOnFocus: false,
        fetcher: async (url) => {
          const res = await fetch(url);
          if (!res.ok) throw new Error("Failed to fetch");
          return res.json();
        },
      }}
    >
      {children}
    </SWRConfig>
  );
}
