let currentPage = 1;
const imagesPerPage = 30;
let allImages = [];
const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Fetch initial images (default query: 'all')
async function fetchImages(query = 'all') {
  try {
    const response = await fetch('/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query })
    });
    const data = await response.json();
    allImages = data.images || [];
    currentPage = 1;
    renderPage();
  } catch (err) {
    gallery.innerHTML = '<p class="text-red-500">Failed to load images.</p>';
    console.error(err);
  }
}

// Render gallery page
function renderPage() {
  gallery.innerHTML = '';
  const start = (currentPage - 1) * imagesPerPage;
  const end = start + imagesPerPage;
  const pageImages = allImages.slice(start, end);

  pageImages.forEach(url => {
    const img = document.createElement('img');
    img.src = url;
    img.className = "w-full h-40 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform";
    img.onclick = () => openModal(url);
    gallery.appendChild(img);
  });

  renderPagination();
}

// Pagination
function renderPagination() {
  const div = document.getElementById('pagination');
  div.innerHTML = '';
  const totalPages = Math.ceil(allImages.length / imagesPerPage);
  if (totalPages <= 1) return;

  if (currentPage > 1) {
    const prevBtn = document.createElement('button');
    prevBtn.textContent = 'Prev';
    prevBtn.className = "px-4 py-2 bg-gray-300 rounded hover:bg-gray-400";
    prevBtn.onclick = () => { currentPage--; renderPage(); };
    div.appendChild(prevBtn);
  }

  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement('button');
    pageBtn.textContent = i;
    pageBtn.className = `px-3 py-1 rounded ${i===currentPage?'bg-blue-600 text-white':'bg-gray-300 hover:bg-gray-400'}`;
    pageBtn.onclick = () => { currentPage=i; renderPage(); };
    div.appendChild(pageBtn);
  }

  if (currentPage < totalPages) {
    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    nextBtn.className = "px-4 py-2 bg-gray-300 rounded hover:bg-gray-400";
    nextBtn.onclick = () => { currentPage++; renderPage(); };
    div.appendChild(nextBtn);
  }
}

// Modal
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalImg = document.getElementById('modalImg');
const downloadBtn = document.getElementById('downloadBtn');

function openModal(url) {
  modal.classList.remove('hidden');
  modalImg.src = url;
  downloadBtn.href = url;
  downloadBtn.download = `image_${Date.now()}.jpg`;

  setTimeout(() => {
    modalContent.classList.remove('scale-90','opacity-0');
    modalContent.classList.add('scale-100','opacity-100');
  }, 10);
}

function closeModal() {
  modalContent.classList.add('scale-90','opacity-0');
  setTimeout(() => modal.classList.add('hidden'), 200);
}

// Close modal by clicking outside image
modal.addEventListener('click', (e) => {
  if(e.target === modal) closeModal();
});

// Search functionality
searchBtn.addEventListener('click', () => fetchImages(searchInput.value));
searchInput.addEventListener('keypress', (e) => {
  if(e.key === 'Enter') fetchImages(searchInput.value);
});

// Initial load
fetchImages();
