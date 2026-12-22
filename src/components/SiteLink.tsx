import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * A link to one of our pages that does not fetch the page ahead of time. Use it
 * instead of next/link (ESLint enforces this).
 *
 * By default next/link fetches the data of every page it points to as soon as
 * the link scrolls into view. Each fetch is a request to the Worker, and the
 * free plan allows 100,000 of those a day: the homepage fetched 45 pages ahead,
 * the map 132 (one per category link), so the site ran out at a few thousand
 * visits. Pages are prerendered, so fetching on click is still quick, and the
 * move stays a client-side navigation. Pass prefetch to opt a link back in.
 */
export default function SiteLink({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
