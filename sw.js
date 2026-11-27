// Service worker بسيط: بيخلّي المتصفح يعتبر الصفحة تطبيق قابل للتثبيت
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () { /* بيسيب الطلبات تعدّي عادي */ });
