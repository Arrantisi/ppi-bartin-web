import { NewsEventsClient } from "@/components/sections/news-events-illustration/news-events-client";
import { getPublicUpcomingEvents } from "@/server/data/events";
import { getPublicRecentNews } from "@/server/data/news";

export const NewsEventsSection = async () => {
  const [recentNews, upcomingEvents] = await Promise.all([
    getPublicRecentNews(3).catch(() => []),
    getPublicUpcomingEvents(3).catch(() => []),
  ]);

  return (
    <NewsEventsClient
      recentNews={recentNews}
      upcomingEvents={upcomingEvents}
    />
  );
};
