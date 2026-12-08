/**
 * Explore the Space - Window to Space (NASA APOD Showcase)
 * Fetches and displays the daily NASA space image via Fetch API,
 * with a secondary NASA endpoint and local NASA JWST fallback.
 */

const NASA_APOD_ENDPOINTS = [
  'https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=1',
  'https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY'
];

const LOCAL_NASA_FALLBACK = {
  title: 'Cosmic Cliffs in the Carina Nebula (NASA JWST)',
  date: 'NASA Webb Archive',
  media_type: 'image',
  hdurl: 'assets/images/bg-universe.jpg',
  permalink: 'https://science.nasa.gov/mission/webb/'
};

document.addEventListener('DOMContentLoaded', () => {
  const retryBtn = document.getElementById('data-retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => fetchNasaSpaceImage());
  }

  fetchNasaSpaceImage();
});

async function fetchWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetch astronomy picture from NASA API via Fetch API
 */
async function fetchNasaSpaceImage() {
  const loadingEl = document.getElementById('data-loading');
  const errorEl = document.getElementById('data-error');
  const contentEl = document.getElementById('data-content');

  if (loadingEl) loadingEl.style.display = 'block';
  if (errorEl) errorEl.style.display = 'none';
  if (contentEl) contentEl.style.display = 'none';

  let apodItem = null;

  for (const endpoint of NASA_APOD_ENDPOINTS) {
    try {
      const rawData = await fetchWithTimeout(endpoint);
      const item = Array.isArray(rawData) ? rawData[0] : rawData;
      if (item && (item.hdurl || item.url || item.permalink)) {
        apodItem = item;
        break;
      }
    } catch (err) {
      console.warn(`NASA endpoint failed (${endpoint}):`, err);
    }
  }

  if (!apodItem) {
    apodItem = LOCAL_NASA_FALLBACK;
  }

  renderSpaceImage(apodItem);

  if (loadingEl) loadingEl.style.display = 'none';
  if (contentEl) contentEl.style.display = 'block';
}

/**
 * Render parsed NASA APOD item into DOM
 * @param {Object} data - NASA APOD item
 */
function renderSpaceImage(data) {
  const titleEl = document.getElementById('apod-title');
  const dateEl = document.getElementById('apod-date');
  const imgWrap = document.getElementById('apod-media-wrap');
  const hdLink = document.getElementById('apod-hd-link');

  const title = data.title || 'Astronomy Picture of the Day';
  const date = data.date || '';
  const pageUrl = data.permalink || data.url || '';
  const isImageUrl = (u) => typeof u === 'string' && /\.(jpe?g|png|webp|gif)(\?|$)/i.test(u);
  const imgUrl = data.hdurl || (isImageUrl(data.url) ? data.url : '');
  const mediaType = data.media_type || 'image';

  if (titleEl) titleEl.textContent = title;
  if (dateEl) dateEl.textContent = date;

  if (imgWrap) {
    imgWrap.replaceChildren();

    if (mediaType === 'image' && imgUrl) {
      const imageLink = document.createElement('a');
      imageLink.href = imgUrl;
      imageLink.target = '_blank';
      imageLink.rel = 'noopener noreferrer';
      imageLink.className = 'showcase-img-link';
      imageLink.title = title;

      const image = document.createElement('img');
      image.id = 'apod-img';
      image.src = imgUrl;
      image.alt = title;
      image.className = 'showcase-img';
      image.loading = 'eager';
      image.addEventListener('error', () => {
        if (image.src !== LOCAL_NASA_FALLBACK.hdurl) {
          image.src = LOCAL_NASA_FALLBACK.hdurl;
          imageLink.href = LOCAL_NASA_FALLBACK.permalink;
        }
      });
      imageLink.appendChild(image);
      imgWrap.appendChild(imageLink);
    } else if (pageUrl) {
      const pageLink = document.createElement('a');
      pageLink.href = pageUrl;
      pageLink.target = '_blank';
      pageLink.rel = 'noopener noreferrer';
      pageLink.className = 'nasa-link-btn';
      pageLink.textContent = document.documentElement.lang === 'en'
        ? 'View this APOD on NASA'
        : 'عرض هذا المحتوى على موقع NASA';
      imgWrap.appendChild(pageLink);
    }
  }

  if (hdLink) {
    const destination = imgUrl || pageUrl;
    if (destination) {
      hdLink.href = destination;
      hdLink.style.display = 'inline-flex';
    } else {
      hdLink.style.display = 'none';
    }
  }
}
