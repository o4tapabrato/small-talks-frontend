"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import "./FeedSection.css";
import MessageCard from "./message_card/MessageCard";
import AnonymousPollCard from "./poll_card/AnonymousPollCard";
import PopupMessage from "./notification_box/PopupMessage";
import useSWRInfinite from "swr/infinite";
import { fetcher } from "@/lib/fetcher";
import SWRProvider from "@/providers/SWRProvider";

export default function FeedSection() {
  const [popup, setPopup] = useState(null);
  const observerRef = useRef(null);

  const showPopup = useCallback((message, type = "info") => {
    setPopup({ message, type });
    setTimeout(() => setPopup(null), 3000);
  }, []);

  // const url = cursor ? `http://localhost:8080/public/feed?cursor=${cursor}&limit=10` : "http://localhost:8080/public/feed?limit=10";

  // ✅ SWR Infinite for pagination
const {
  data,
  error,
  size,
  setSize,
  isValidating,
} = useSWRInfinite(
  (index, previousPageData) => {
    if (previousPageData && !previousPageData.hasMore) return null; // no more pages
    if (index === 0) return "http://localhost:8080/public/feed?limit=10";
    const nextCursor = previousPageData?.nextCursor;
    return `http://localhost:8080/public/feed?limit=10&cursor=${nextCursor}`;
  },
  fetcher
);


  const activities = data ? data.flatMap((page) => page.activities) : [];
  const hasMore = data?.[data.length - 1]?.hasMore ?? true;

  // ✅ Infinite Scroll Intersection Observer
  const lastCardRef = useCallback(
    (node) => {
      if (isValidating || !hasMore) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setSize((prev) => prev + 1);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [isValidating, hasMore, setSize]
  );

  // ✅ Unified renderer
  const renderActivity = (activity) => {
    if (activity.type === "anonymous_poll") {
      return <AnonymousPollCard key={activity.id} poll={activity} onStatus={showPopup} />;
    } else if (activity.type === "anonymous_message") {
      return <MessageCard key={activity.id} activity={activity} onStatus={showPopup} />;
    }
    return null;
  };

  return (
    <SWRProvider>
      <section className="feed-section">
        <h2 className="feed-heading">🔥 Trending Anonymous Activities</h2>

        {popup && (
          <PopupMessage
            message={popup.message}
            type={popup.type}
            onClose={() => setPopup(null)}
          />
        )}

        <div className="feed-list">
          {activities.map((activity, index) => {
            if (index === activities.length - 1) {
              return (
                <div ref={lastCardRef} key={activity.id}>
                  {renderActivity(activity)}
                </div>
              );
            }
            return renderActivity(activity);
          })}
        </div>

        {isValidating && <p className="loading">Loading...</p>}
        {!hasMore && <p className="end-text">🎉 You’re all caught up!</p>}
        {error && <p className="error">⚠️ Failed to load feed!</p>}
      </section>
    </SWRProvider>
  );
}




/*
✅ 3️⃣ Feature Highlights Section

Small Talks isn’t just another social app — tell the difference:

Example blocks:

🎭 Anonymous Confessions

📊 Fun & Viral Polls

🔥 Reactions & Discussions

Keep it graphical + short.

✅ 4️⃣ Call-to-Action Section (Repeat CTA)

Example:
“Join the fun. Share secrets with friends.”
→ Buttons: Create Account / Explore Feed

This pushes them again to take action.

✅ 5️⃣ Footer

Minimal now:

Logo

About link

Contact link (future)

Terms & Privacy links (add later)
*/