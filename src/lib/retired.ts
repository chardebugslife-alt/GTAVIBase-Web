/**
 * Pages folded into stronger ones. A retired slug is hidden from its list,
 * sitemap and static params, and 301s to the page that now covers the topic.
 * The content stays in the data files, so a page can be restored by deleting
 * its line here.
 */
export const retiredNews: Record<string, string> = {
  "gta-6-the-album-now-available": "/community/gta-6-soundtrack-songs-and-album",
  "gta-6-gta-plus-member-benefits": "/faq",
  "gta-6-30fps-ps5-pro-pre-load-now-live": "/community/gta-6-30fps-and-ps5-pro",
  "gta-vi-the-festival-miami-november-21": "/community/miami-heat-night-in-vice-city",
  "pre-load-november-10-launch-gallery-justice-score": "/platforms",
  "grand-theft-auto-vi-collection-rockstar-store": "/editions",
  "extended-look-netflix-premiere": "/trailers",
  "trailer-2-released": "/trailers",
  "protagonists-lucia-and-jason": "/characters",
};

export const retiredCommunity: Record<string, string> = {
  "will-it-delay-again": "/release-date",
  "where-the-community-lives": "/community",
  "gta-6-pc-and-xbox-cloud-streaming": "/platforms",
  "gta-6-preload-and-physical-copies": "/platforms",
  "gta-6-pre-order-sales-sensor-tower": "/news/gta-6-now-available",
  "miami-heat-night-in-vice-city": "/community",
  "gta-6-esrb-mature-rating-explained": "/faq",
  "how-big-is-the-map": "/map",
  // Pre-launch speculation retired after launch (Dec 2026): each question now
  // has a confirmed answer on the pillar page it redirects to.
  "gta-6-30fps-and-ps5-pro": "/platforms",
  "is-gta6-a-100-dollar-game": "/editions",
  "lucia-and-jason-ending-theories": "/characters",
};

export const retiredBlog: Record<string, string> = {
  "gta-6-launch-week-countdown": "/release-date",
  "gta-6-preload-storage-editions": "/platforms",
};
