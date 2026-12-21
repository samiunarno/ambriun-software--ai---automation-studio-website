export const events = ['demo_start', 'demo_complete', 'calculator_use', 'cta_book_click', 'form_submit', 'whatsapp_click'] as const;
export type EventName = typeof events[number];

export function track(name: EventName) {
  if (navigator.doNotTrack === '1') return;
  void fetch('/api/events', {
    method: 'POST', credentials: 'omit', keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, path: location.pathname }),
  }).catch(() => {});
}
