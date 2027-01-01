/**
 * Tells the browser where the Convex backend is.
 *
 * The address is committed here rather than read from host settings, so it
 * travels with the code and lands correctly on every deploy — no dashboard
 * step, nothing to configure per environment.
 */
const CONVEX_URL = "https://acrobatic-poodle-562.convex.cloud";

export function GET() {
  return Response.json({ url: CONVEX_URL });
}
