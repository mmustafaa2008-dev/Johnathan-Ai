import https from 'https';

const options = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  }
};

let data = '';
https.get('https://getpropainting.com/', options, (res) => {
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Extract all image src URLs
    const srcMatches = data.match(/src=["']([^"']*\.(jpg|jpeg|png|gif|webp|svg)[^"']*)/gi) || [];
    const srcUrls = srcMatches.map(m => m.replace(/src=["']/i, '').split('"')[0].split("'")[0]);

    // Extract srcset URLs
    const srcsetMatches = data.match(/srcset=["']([^"']+)/gi) || [];
    const srcsetUrls = [];
    srcsetMatches.forEach(m => {
      const val = m.replace(/srcset=["']/i, '');
      val.split(',').forEach(part => {
        const url = part.trim().split(' ')[0];
        if (url) srcsetUrls.push(url);
      });
    });

    // Extract background-image URLs
    const bgMatches = data.match(/url\(["']?([^"')]+\.(jpg|jpeg|png|gif|webp)[^"')]*)/gi) || [];
    const bgUrls = bgMatches.map(m => m.replace(/url\(["']?/i, ''));

    const allUrls = [...new Set([...srcUrls, ...srcsetUrls, ...bgUrls])].filter(u => u.startsWith('http'));
    
    console.log('=== ALL IMAGE URLS FOUND ===');
    allUrls.forEach((url, i) => console.log(`${i + 1}. ${url}`));
    console.log(`\nTotal: ${allUrls.length} unique image URLs`);
  });
}).on('error', e => console.error('Error:', e.message));
