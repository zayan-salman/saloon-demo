// ===== EDIT YOUR BUSINESS DATA HERE =====
// ===== IMAGE LINKS (replace with salon photos) =====
const images = {
  hair: 'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&q=75&w=1000',
  treatment: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=75&w=1000',
  facial: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=75&w=1000',
  makeup: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?auto=format&fit=crop&q=75&w=1000',
  nails: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=75&w=1000',
  bridal: 'https://images.unsplash.com/photo-1774660810725-fb04e002003d?auto=format&fit=crop&q=75&w=1000',
};
const gallery = [
  'https://images.unsplash.com/photo-1773904215697-e6c21fc27ac2?auto=format&fit=crop&q=75&w=1000',
  'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=75&w=1000',
  'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&q=75&w=1000',
];

const services = [
  ['Hair Styling & Cutting', 'Precise cuts and styling shaped to your face.', '#1f6b4f', 'hair'],
  ['Hair Treatment', 'Nourishing care for stronger, smoother hair.', '#8a7423', 'treatment'],
  ['Facial & Skincare', 'Cleansing and hydration for a fresh glow.', '#2f7d68', 'facial'],
  ['Makeup Services', 'Soft day looks to bold evening glam.', '#176b55', 'makeup'],
  ['Nail Art & Manicure', 'Neat shaping, care and custom nail art.', '#4c7a34', 'nails'],
  ['Bridal Makeup', 'A complete bridal look for your big day.', '#a8862a', 'bridal']
];
const branches = [1, 2].map(n => ({ name: `Branch ${n} (name)`, address: 'Complete address here', phone: 'Contact number here', map: '' }));  // map: paste Google Maps link

const $ = s => document.querySelector(s);
const add = (parent, html) => $(parent).insertAdjacentHTML('beforeend', html);

services.forEach(([title, text, , img]) => {
  add('.stage', `<article class="service"><div class="photo" style="--img:url('${images[img]}')"></div>
    <div><h3>${title}</h3><p>${text}</p><p class="price">Price: Rs. ____</p><button class="btn" data-service="${title}">Book This Service</button></div></article>`);
  add('[name=service]', `<option>${title}</option>`);
});
branches.forEach(b => {
  add('.branches', `<article class="card"><h3>${b.name}</h3><p>${b.address}</p><p>${b.phone}</p><p>Map will appear here</p>
    <a class="btn ghost" target="_blank" rel="noopener" href="${b.map || 'https://maps.google.com'}">Get Directions</a></article>`);
  add('[name=branch]', `<option>${b.name}</option>`);
});
for (let i = 1; i <= 3; i++) {
  add('.grid', `<button aria-label="Open image ${i}"><span class="photo" style="--img:url('${gallery[i - 1]}')"></span></button>`);
  add('.reviews', `<article class="card"><p class="stars" aria-label="5 star placeholder">★★★★★</p><p>Customer review text goes here.</p><h3>Customer Name</h3></article>`);
}

// Gallery preview
document.querySelectorAll('.grid button').forEach(btn => btn.onclick = () => {
  $('#lightbox .photo').style.cssText = btn.firstElementChild.style.cssText;
  $('#lightbox').showModal();
});

// Booking
document.querySelectorAll('[data-service]').forEach(btn => btn.onclick = () => {
  $('[name=service]').value = btn.dataset.service;
  $('#booking').scrollIntoView();
});
const form = $('#form');
const now = new Date();
form.elements.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

// Future backend: replace with fetch('/api/bookings', {method:'POST', ...})
async function submitBooking(data) { console.log('Demo booking request:', data); }

form.onsubmit = async e => {
  e.preventDefault();
  const fields = [...form.querySelectorAll('input,select')];
  fields.forEach(f => f.classList.toggle('bad', !f.checkValidity() || !f.value.trim()));
  const bad = form.querySelector('.bad');
  if (bad) { $('#msg').textContent = 'Please fill the highlighted fields correctly.'; bad.focus(); return; }
  const data = Object.fromEntries(new FormData(form));
  await submitBooking(data);
  $('#msg').textContent = `Thank you, ${data.name}. Demo only: your request was not sent and no appointment is confirmed.`;
  form.reset();
};

// Letters for the intro
$('.brand').innerHTML = 'SMART SALON 33'.split(' ').map(w =>
  `<span class="word" aria-hidden="true">${[...w].map(c => `<span class="char">${c}</span>`).join('')}</span>`).join(' ');

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = matchMedia('(max-width: 800px), (max-height: 600px)').matches;

// ===== Three.js: gold particles + 3D ring =====
if (window.THREE) try {
  const renderer = new THREE.WebGLRenderer({ canvas: $('#bg'), alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, .1, 100);
  camera.position.z = 12;
  const pos = new Float32Array((small ? 250 : 800) * 3).map(() => (Math.random() - .5) * 30);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dots = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xd4af37, size: .06 }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(5, .03, 8, 100), new THREE.MeshBasicMaterial({ color: 0xd4af37, transparent: true, opacity: .35 }));
  scene.add(dots);
  if (!small) scene.add(ring);
  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  addEventListener('resize', resize);
  resize();
  if (!calm) renderer.setAnimationLoop(t => {
    dots.rotation.y = t * .00003 + scrollY * .0001;
    ring.rotation.set(scrollY * .001, t * .0002, 0);
    renderer.render(scene, camera);
  });
} catch (err) { console.warn('3D disabled', err); }

// ===== GSAP scroll animations =====
if (window.gsap && window.ScrollTrigger && !calm) {
  gsap.registerPlugin(ScrollTrigger);

  // 1. Intro: brand forms as you scroll
  gsap.timeline({ scrollTrigger: { trigger: '#intro', start: 'top top', end: '+=180%', scrub: 1, pin: true } })
    .to('.hint', { opacity: 0, duration: .2 })
    .to('.beam', { left: '130vw', duration: 2 }, 0)
    .from('.char', { opacity: 0, z: -600, rotationY: 90, filter: 'blur(12px)', stagger: .09 }, .2)
    .to({}, { duration: .4 });

  // 2. Hero parallax
  const par = (el, from, to, trigger) => gsap.fromTo(el, { yPercent: from }, { yPercent: to, ease: 'none', scrollTrigger: { trigger, scrub: true } });
  par('.hero-bg', -8, 8, '#hero');
  par('.hero-model', 10, -3, '#hero');
  par('.hero-text', 6, -4, '#hero');

  // 3. Pinned services (desktop); normal list on small screens
  if (!small) {
    const stage = $('.stage');
    const distance = () => Math.max(0, stage.scrollWidth - innerWidth);
    gsap.to(stage, {
      x: () => -distance(), ease: 'none', scrollTrigger: {
        trigger: '#services', start: 'top top', end: () => '+=' + distance(), scrub: 1, pin: true, invalidateOnRefresh: true,
        onUpdate: s => $('#services').style.setProperty('--hue', services[Math.round(s.progress * 5)][2])
      }
    });
  } else document.body.classList.add('static');

  // 4. Gallery, text and card reveals
  gsap.utils.toArray('.grid span').forEach(el => par(el, -16, 0, el.parentElement));
  gsap.utils.toArray('.grid button, .reveal, .card, .tall, #final h2').forEach(el =>
    gsap.from(el, { opacity: 0, y: 70, rotationX: -25, scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 65%', scrub: true } }));
  par('.tall', -6, 6, '#about');
} else document.body.classList.add('static');

// Mobile menu, active link, floating button
const nav = $('nav'), menu = $('#menu');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
const spy = new IntersectionObserver(list => list.forEach(en => {
  const link = nav.querySelector(`a[href="#${en.target.id}"]`);
  if (link) link.classList.toggle('on', en.isIntersecting);
  if (en.target.id === 'booking') $('#float').classList.toggle('hide', en.isIntersecting);
}), { rootMargin: '-40% 0px -40% 0px' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));
