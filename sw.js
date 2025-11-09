// A simple service worker for PWA functionality

const CACHE_NAME = 'educonecta-cache-v2'; // Bumped cache version
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx',
  '/App.tsx',
  '/types.ts',
  '/context/AuthContext.ts',
  '/services/api.ts',
  '/services/geminiService.ts',
  '/services/mockData.ts',
  '/components/Dashboard.tsx',
  '/components/LoginPage.tsx',
  '/components/LandingPage.tsx',
  '/components/dashboard/Announcements.tsx',
  '/components/dashboard/Assignments.tsx',
  '/components/dashboard/Attendance.tsx',
  '/components/dashboard/Reports.tsx',
  '/components/dashboard/Schedule.tsx',
  '/components/ui/Icons.tsx'
];

// Install a service worker
self.addEventListener('install', event => {
  // Perform install steps
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and caching all assets');
        return cache.addAll(urlsToCache);
      })
  );
});

// Cache and return requests
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        // Not in cache - fetch from network
        return fetch(event.request);
      }
    )
  );
});

// Update a service worker
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});