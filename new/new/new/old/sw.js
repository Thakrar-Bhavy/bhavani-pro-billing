/* Bhavani Khata notification worker. No third-party push service is used. */
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const id = event.notification.data && event.notification.data.reminderId;
  const target = new URL('./', self.registration.scope);
  if (id) target.hash = 'reminder=' + encodeURIComponent(id);
  event.waitUntil((async () => {
    const windows = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if ('focus' in client) {
        await client.focus();
        if (id) client.postMessage({ type: 'OPEN_REMINDER', id });
        return;
      }
    }
    if (clients.openWindow) await clients.openWindow(target.href);
  })());
});