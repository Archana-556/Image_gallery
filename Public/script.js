async function searchImages() {
  const query = document.getElementById('searchInput').value.trim();
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';

  if (!query) return;

  const response = await fetch('/api/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query })
  });

  const data = await response.json();

  if (data.images && data.images.length) {
    data.images.forEach(url => {
      const img = document.createElement('img');
      img.src = url;
      gallery.appendChild(img);
    });
  } else {
    gallery.innerHTML = '<p>No images found.</p>';
  }
}
