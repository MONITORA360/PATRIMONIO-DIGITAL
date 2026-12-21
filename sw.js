// OneSignal: recibe y muestra las notificaciones (debe ir de primero)
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');

self.addEventListener('install', () => {
  self.skipWaiting();
});

// Solo intervenimos la navegación; imágenes y scripts los maneja el navegador
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request));
  }
});
