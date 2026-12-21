// Send the indexing directive on the redirect itself, including deeply nested legacy URLs.
export function GET() {
  return new Response(null, {
    status: 308,
    headers: { Location: '/work', 'X-Robots-Tag': 'noindex' },
  });
}
