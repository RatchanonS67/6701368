// ===== Place Data =====
const defaultPlaces = [
  {
    id:1, name:"วัดพระแก้ว", location:"กรุงเทพมหานคร", category:"temple",
    image:"https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600&h=400&fit=crop",
    rating:4.9, desc:"วัดพระศรีรัตนศาสดาราม หรือ วัดพระแก้ว เป็นวัดที่สำคัญที่สุดของประเทศไทย ตั้งอยู่ในเขตพระบรมมหาราชวัง",
    tags:["วัด","ประวัติศาสตร์","กรุงเทพ"],
    reviews:[
      {author:"สมชาย",rating:5,text:"สวยงามมาก ต้องมาเห็นด้วยตาตัวเอง สถาปัตยกรรมงดงามมาก",date:"2026-04-15"},
      {author:"มานี",rating:5,text:"บรรยากาศดี เหมาะกับการมาไหว้พระทำบุญ แนะนำมาตอนเช้า",date:"2026-04-10"}
    ]
  },
  {
    id:2, name:"หาดราไวย์", location:"ภูเก็ต", category:"beach",
    image:"https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&h=400&fit=crop",
    rating:4.5, desc:"หาดราไวย์เป็นหาดที่เงียบสงบ เหมาะกับการพักผ่อน มีร้านอาหารทะเลสดๆ ริมหาดมากมาย",
    tags:["ทะเล","ภูเก็ต","พักผ่อน"],
    reviews:[
      {author:"วิภา",rating:5,text:"ทะเลสวย น้ำใส อาหารทะเลสดมาก ราคาไม่แพง",date:"2026-03-20"},
      {author:"ธนา",rating:4,text:"เงียบสงบดี ไม่พลุกพล่านเหมือนหาดอื่นๆ ในภูเก็ต",date:"2026-03-15"}
    ]
  },
  {
    id:3, name:"ดอยอินทนนท์", location:"เชียงใหม่", category:"mountain",
    image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop",
    rating:4.8, desc:"จุดสูงสุดของประเทศไทย อากาศเย็นสบายตลอดปี มีเส้นทางเดินศึกษาธรรมชาติหลายเส้นทาง",
    tags:["ภูเขา","ธรรมชาติ","เชียงใหม่"],
    reviews:[
      {author:"ปิยะ",rating:5,text:"วิวสวยมากๆ อากาศเย็นสบาย ต้องมาช่วงหน้าหนาว",date:"2026-02-20"},
      {author:"นภา",rating:5,text:"พระมหาธาตุนภเมทนีดลสวยมาก ทะเลหมอกยามเช้าอลังการ",date:"2026-01-10"}
    ]
  },
  {
    id:4, name:"ตลาดน้ำดำเนินสะดวก", location:"ราชบุรี", category:"market",
    image:"https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&h=400&fit=crop",
    rating:4.3, desc:"ตลาดน้ำที่มีชื่อเสียงที่สุดในประเทศไทย บรรยากาศดี มีของกินอร่อยๆ เยอะ",
    tags:["ตลาด","วัฒนธรรม","ราชบุรี"],
    reviews:[
      {author:"กัลยา",rating:4,text:"บรรยากาศดี แต่ค่อนข้างแออัดช่วงเสาร์อาทิตย์",date:"2026-04-01"}
    ]
  },
  {
    id:5, name:"อุทยานแห่งชาติเขาใหญ่", location:"นครราชสีมา", category:"park",
    image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop",
    rating:4.7, desc:"อุทยานแห่งชาติที่ได้รับการขึ้นทะเบียนเป็นมรดกโลก มีน้ำตกสวยงามมากมาย",
    tags:["ธรรมชาติ","สัตว์ป่า","โคราช"],
    reviews:[
      {author:"สมศักดิ์",rating:5,text:"เดินป่าสนุกมาก เห็นช้างป่าด้วย ธรรมชาติสมบูรณ์",date:"2026-03-25"},
      {author:"รัตนา",rating:4,text:"น้ำตกเหวสุวัตสวยมาก แต่ต้องเดินเยอะหน่อย",date:"2026-03-10"}
    ]
  },
  {
    id:6, name:"วัดร่องขุ่น", location:"เชียงราย", category:"temple",
    image:"https://images.unsplash.com/photo-1583267746897-2cf415887172?w=600&h=400&fit=crop",
    rating:4.6, desc:"วัดที่สวยที่สุดแห่งหนึ่งของไทย ออกแบบโดยอาจารย์เฉลิมชัย โฆษิตพิพัฒน์",
    tags:["วัด","ศิลปะ","เชียงราย"],
    reviews:[
      {author:"ศิริ",rating:5,text:"สวยจนอึ้ง งานศิลปะละเอียดมากๆ ควรค่าแก่การมาชม",date:"2026-04-05"}
    ]
  },
  {
    id:7, name:"เกาะพีพี", location:"กระบี่", category:"beach",
    image:"https://images.unsplash.com/photo-1537956965359-7573183d1f57?w=600&h=400&fit=crop",
    rating:4.7, desc:"เกาะสวรรค์กลางทะเลอันดามัน น้ำทะเลใสราวกระจก เหมาะทั้งดำน้ำและพักผ่อน",
    tags:["เกาะ","ดำน้ำ","กระบี่"],
    reviews:[
      {author:"พิมพ์",rating:5,text:"สวยที่สุดที่เคยไปมา น้ำใสมาก ดำน้ำเห็นปลาเยอะ",date:"2026-03-28"}
    ]
  },
  {
    id:8, name:"สวนลุมพินี", location:"กรุงเทพมหานคร", category:"park",
    image:"https://images.unsplash.com/photo-1585938389612-a552a28c6571?w=600&h=400&fit=crop",
    rating:4.4, desc:"สวนสาธารณะใจกลางกรุงเทพ เหมาะสำหรับออกกำลังกาย พักผ่อนหย่อนใจ",
    tags:["สวน","ออกกำลังกาย","กรุงเทพ"],
    reviews:[
      {author:"อรุณ",rating:4,text:"ร่มรื่นดี เหมาะมาวิ่งตอนเช้าหรือเย็น มีตัวเงินตัวทองด้วย",date:"2026-04-12"}
    ]
  },
  {
    id:9, name:"ตลาดจตุจักร", location:"กรุงเทพมหานคร", category:"market",
    image:"https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600&h=400&fit=crop",
    rating:4.2, desc:"ตลาดนัดที่ใหญ่ที่สุดในประเทศไทย มีสินค้าหลากหลายทุกประเภท",
    tags:["ตลาด","ช้อปปิ้ง","กรุงเทพ"],
    reviews:[
      {author:"จิรา",rating:4,text:"ของเยอะมาก หลากหลาย แต่ร้อนมากๆ ควรมาตอนเช้า",date:"2026-04-08"}
    ]
  },
  {
    id:10, name:"วัดอรุณราชวราราม", location:"กรุงเทพมหานคร", category:"temple",
    image:"https://images.unsplash.com/photo-1528181304800-259b08848526?w=600&h=400&fit=crop",
    rating:4.8, desc:"วัดโบราณริมแม่น้ำเจ้าพระยา พระปรางค์งดงามตระการตา โดยเฉพาะยามพระอาทิตย์ตก",
    tags:["วัด","ริมน้ำ","กรุงเทพ"],
    reviews:[
      {author:"กมล",rating:5,text:"พระปรางค์สวยมากโดยเฉพาะตอนค่ำ ไฟส่องสวยงามมาก",date:"2026-04-18"}
    ]
  },
  {
    id:11, name:"หาดไร่เลย์", location:"กระบี่", category:"beach",
    image:"https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?w=600&h=400&fit=crop",
    rating:4.6, desc:"หาดที่ล้อมรอบด้วยหน้าผาหินปูน เข้าถึงได้ทางเรือเท่านั้น สวยงามเหมือนสวรรค์",
    tags:["ทะเล","ปีนผา","กระบี่"],
    reviews:[
      {author:"ณัฐ",rating:5,text:"บรรยากาศดีมาก เหมาะกับคนชอบปีนผาและเล่นน้ำ",date:"2026-03-30"}
    ]
  },
  {
    id:12, name:"ดอยสุเทพ", location:"เชียงใหม่", category:"mountain",
    image:"https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=600&h=400&fit=crop",
    rating:4.5, desc:"วัดพระธาตุดอยสุเทพ สถานที่ศักดิ์สิทธิ์คู่เมืองเชียงใหม่ วิวเมืองสวยงามจากยอดดอย",
    tags:["ภูเขา","วัด","เชียงใหม่"],
    reviews:[
      {author:"สุดา",rating:5,text:"วิวเมืองเชียงใหม่จากข้างบนสวยมาก ต้องมาให้ได้",date:"2026-02-14"}
    ]
  }
];

// ===== State =====
let places = JSON.parse(localStorage.getItem('placehub_places')) || null;
if (!places) { places = defaultPlaces; savePlaces(); }
let currentCategory = 'all';
let searchQuery = '';
let selectedRating = 0;

function savePlaces() { localStorage.setItem('placehub_places', JSON.stringify(places)); }

// ===== DOM =====
const placesGrid = document.getElementById('places-grid');
const noResults = document.getElementById('no-results');
const searchInput = document.getElementById('search-input');
const reviewModal = document.getElementById('review-modal');
const detailModal = document.getElementById('detail-modal');
const reviewForm = document.getElementById('review-form');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');
const navbar = document.getElementById('navbar');

// ===== Render Places =====
function getFilteredPlaces() {
  let filtered = places;
  if (currentCategory !== 'all') filtered = filtered.filter(p => p.category === currentCategory);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.desc.toLowerCase().includes(q)
    );
  }
  return filtered;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function calcAvgRating(place) {
  if (!place.reviews.length) return place.rating;
  const sum = place.reviews.reduce((a, r) => a + r.rating, 0);
  return Math.round((sum / place.reviews.length) * 10) / 10;
}

function renderPlaces() {
  const filtered = getFilteredPlaces();
  if (filtered.length === 0) {
    placesGrid.style.display = 'none';
    noResults.style.display = 'block';
    return;
  }
  placesGrid.style.display = 'grid';
  noResults.style.display = 'none';

  placesGrid.innerHTML = filtered.map((p, i) => {
    const avg = calcAvgRating(p);
    return `
    <div class="place-card" style="animation-delay:${i * 0.08}s" data-id="${p.id}">
      <div class="place-card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="place-card-badge">${getCategoryLabel(p.category)}</span>
        <button class="place-card-fav" onclick="event.stopPropagation()">♡</button>
      </div>
      <div class="place-card-body">
        <h3 class="place-card-title">${p.name}</h3>
        <div class="place-card-location">📍 ${p.location}</div>
        <div class="place-card-rating">
          <span class="stars">${renderStars(avg)}</span>
          <span class="rating-value">${avg}</span>
          <span class="review-count">(${p.reviews.length} รีวิว)</span>
        </div>
        <p class="place-card-desc">${p.desc}</p>
        <div class="place-card-footer">
          <div class="place-card-tags">${p.tags.slice(0,2).map(t => `<span class="tag">#${t}</span>`).join('')}</div>
          <button class="btn-review" onclick="event.stopPropagation();openReviewModal(${p.id})">เขียนรีวิว →</button>
        </div>
      </div>
    </div>`;
  }).join('');

  // Card click => detail
  placesGrid.querySelectorAll('.place-card').forEach(card => {
    card.addEventListener('click', () => openDetailModal(Number(card.dataset.id)));
  });
}

function getCategoryLabel(cat) {
  const map = { temple:'🛕 วัด', beach:'🏖️ ทะเล', mountain:'⛰️ ภูเขา', market:'🏬 ตลาด', park:'🌿 สวน' };
  return map[cat] || cat;
}

// ===== Top Rated =====
function renderTopRated() {
  const sorted = [...places].sort((a, b) => calcAvgRating(b) - calcAvgRating(a)).slice(0, 3);
  const rankClass = ['gold', 'silver', 'bronze'];
  const medals = ['🥇', '🥈', '🥉'];
  document.getElementById('top-rated-list').innerHTML = sorted.map((p, i) => {
    const avg = calcAvgRating(p);
    return `
    <div class="top-card" onclick="openDetailModal(${p.id})">
      <div class="top-rank ${rankClass[i]}">${medals[i]}</div>
      <div class="top-card-img"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
      <div class="top-card-info">
        <div class="top-card-name">${p.name}</div>
        <div class="top-card-loc">📍 ${p.location}</div>
      </div>
      <div class="top-card-rating">
        <div class="top-card-stars">${renderStars(avg)}</div>
        <div class="top-card-score">${avg}</div>
      </div>
    </div>`;
  }).join('');
}

// ===== Modals =====
function openReviewModal(placeId) {
  const p = places.find(x => x.id === placeId);
  if (!p) return;
  document.getElementById('modal-title').textContent = 'เขียนรีวิว';
  document.getElementById('modal-subtitle').textContent = p.name;
  document.getElementById('review-place-id').value = placeId;
  selectedRating = 0;
  document.querySelectorAll('#star-rating .star').forEach(s => s.classList.remove('active'));
  document.getElementById('rating-text').textContent = 'เลือกคะแนน';
  reviewForm.reset();
  reviewModal.classList.add('active');
}

function openDetailModal(placeId) {
  const p = places.find(x => x.id === placeId);
  if (!p) return;
  const avg = calcAvgRating(p);
  const content = document.getElementById('detail-content');
  content.innerHTML = `
    <img class="detail-hero-img" src="${p.image}" alt="${p.name}">
    <h2 class="detail-title">${p.name}</h2>
    <div class="detail-loc">📍 ${p.location}</div>
    <div class="detail-rating-row">
      <span class="stars" style="font-size:1.1rem">${renderStars(avg)}</span>
      <span class="rating-value" style="font-size:1.2rem">${avg}</span>
      <span class="review-count">(${p.reviews.length} รีวิว)</span>
    </div>
    <p class="detail-desc">${p.desc}</p>
    <div class="place-card-tags" style="margin-bottom:24px">${p.tags.map(t => `<span class="tag">#${t}</span>`).join('')}</div>
    <div class="detail-reviews-title">
      <span>รีวิวทั้งหมด (${p.reviews.length})</span>
      <button class="btn-review" onclick="closeModal(detailModal);openReviewModal(${p.id})">+ เขียนรีวิว</button>
    </div>
    ${p.reviews.length === 0 ? '<p style="color:var(--text-muted);text-align:center;padding:20px">ยังไม่มีรีวิว — เป็นคนแรกที่รีวิวสถานที่นี้!</p>' :
      p.reviews.map(r => `
      <div class="review-item">
        <div class="review-header">
          <span class="review-author">👤 ${r.author}</span>
          <span class="review-date">${r.date}</span>
        </div>
        <div class="review-stars">${renderStars(r.rating)}</div>
        <p class="review-body">${r.text}</p>
      </div>`).join('')}
  `;
  detailModal.classList.add('active');
}

function closeModal(modal) { modal.classList.remove('active'); }

// ===== Events =====
// Navbar scroll
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Categories
document.querySelectorAll('.category-card').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.category-card').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    renderPlaces();
  });
});

// Search
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderPlaces();
});
document.getElementById('search-btn').addEventListener('click', () => {
  document.getElementById('places').scrollIntoView({ behavior: 'smooth' });
});

// Star rating
document.querySelectorAll('#star-rating .star').forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = Number(star.dataset.rating);
    document.querySelectorAll('#star-rating .star').forEach((s, i) => {
      s.classList.toggle('active', i < selectedRating);
    });
    const labels = ['', 'แย่มาก', 'แย่', 'พอใช้', 'ดี', 'ดีมาก'];
    document.getElementById('rating-text').textContent = labels[selectedRating];
  });
});

// Submit review
reviewForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (selectedRating === 0) { showToast('กรุณาเลือกคะแนน', false); return; }
  const placeId = Number(document.getElementById('review-place-id').value);
  const name = document.getElementById('reviewer-name').value.trim();
  const text = document.getElementById('review-text').value.trim();
  if (!name || !text) return;
  const place = places.find(p => p.id === placeId);
  if (!place) return;
  place.reviews.unshift({
    author: name,
    rating: selectedRating,
    text: text,
    date: new Date().toISOString().split('T')[0]
  });
  savePlaces();
  closeModal(reviewModal);
  renderPlaces();
  renderTopRated();
  showToast('ส่งรีวิวสำเร็จ! ขอบคุณครับ 🎉');
});

// Modal close
document.getElementById('modal-close').addEventListener('click', () => closeModal(reviewModal));
document.getElementById('detail-close').addEventListener('click', () => closeModal(detailModal));
reviewModal.addEventListener('click', (e) => { if (e.target === reviewModal) closeModal(reviewModal); });
detailModal.addEventListener('click', (e) => { if (e.target === detailModal) closeModal(detailModal); });

// Add review from nav
document.getElementById('btn-add-place').addEventListener('click', () => {
  if (places.length > 0) openReviewModal(places[0].id);
});

// Toast
function showToast(msg, success = true) {
  toastText.textContent = msg;
  document.querySelector('.toast-icon').textContent = success ? '✅' : '⚠️';
  toast.style.background = success ? 'var(--success)' : 'var(--danger)';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== Animated Stats =====
function animateStats() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = Number(el.dataset.target);
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = current.toLocaleString();
    }, 25);
  });
}

// ===== Hero Particles =====
function createParticles() {
  const container = document.getElementById('hero-particles');
  for (let i = 0; i < 20; i++) {
    const span = document.createElement('span');
    span.style.left = Math.random() * 100 + '%';
    span.style.animationDelay = Math.random() * 6 + 's';
    span.style.animationDuration = (4 + Math.random() * 4) + 's';
    container.appendChild(span);
  }
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderPlaces();
  renderTopRated();
  animateStats();
  createParticles();
});
