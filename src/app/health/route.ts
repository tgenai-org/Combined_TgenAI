// Used by the host's deploy health check. Deliberately does not query the
// database, so a sleeping or slow database cannot fail a release.
export function GET() {
  return new Response("ok");
}
