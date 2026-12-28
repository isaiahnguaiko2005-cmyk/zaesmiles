import { pageview } from "@vercel/analytics";

/**
 * Counts a click in Vercel Web Analytics.
 *
 * Named events need a paid Vercel plan, page views don't. So each click is sent
 * as a view of a made-up page, /click/<name>, and shows up in the normal page
 * list. Click rate = visitors on /click/<name> divided by visitors on /.
 */
export function countClick(name: string) {
  try {
    pageview({ route: `/click/${name}`, path: `/click/${name}` });
  } catch {
    // Counting must never get in the way of the link itself.
  }
}
