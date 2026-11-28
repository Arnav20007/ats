const siteUrl = 'https://atscheck.tech';
const rssUrl = 'https://atscheck.tech/rss.xml';

console.log('Broadcasting ATSCheck across public zero-login search hubs...');

// 1. Google WebSub (PubSubHubbub) Ping (Zero login, official Google hub)
try {
  const params = new URLSearchParams();
  params.append('hub.mode', 'publish');
  params.append('hub.url', rssUrl);

  const res = await fetch('https://pubsubhubbub.appspot.com/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString()
  });

  console.log(`[Google WebSub Hub] Status: ${res.status} (204 = Instant Success)`);
} catch (err) {
  console.log('[Google WebSub Hub] Error:', err.message);
}

// 2. Google Sitemap Ping (Public search bot notification)
try {
  const res = await fetch(`https://www.google.com/ping?sitemap=${encodeURIComponent(siteUrl + '/sitemap.xml')}`);
  console.log(`[Google Sitemap Ping] Status: ${res.status}`);
} catch (err) {
  console.log('[Google Sitemap Ping] Error:', err.message);
}

// 3. Bing Sitemap Ping
try {
  const res = await fetch(`https://www.bing.com/ping?sitemap=${encodeURIComponent(siteUrl + '/sitemap.xml')}`);
  console.log(`[Bing Sitemap Ping] Status: ${res.status}`);
} catch (err) {
  console.log('[Bing Sitemap Ping] Error:', err.message);
}

console.log('All zero-login search crawler broadcasts completed!');
