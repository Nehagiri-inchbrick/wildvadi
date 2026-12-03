/* =========================================================
   WILDVADI HOMEPAGE INTERACTIVITY
   ========================================================= */

(() => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Fullscreen hero image slider
  const fsTrack = document.getElementById('fsTrack');
  const fsPrev = document.getElementById('fsPrev');
  const fsNext = document.getElementById('fsNext');
  const fsDots = document.getElementById('fsDots');
  const fsAuto = document.getElementById('fsAuto');
  const heroBanner = document.getElementById('heroBanner');

  if (fsTrack) {
    const slides = Array.from(fsTrack.querySelectorAll('.fs-slide'));
    let current = 0;
    let timer = null;
    let leavingTimer = null;
    let leavingSlide = null;
    let playing = true;
    const DURATION = 6600;

    slides.forEach((slide, index) => {
      const img = slide.querySelector('img');
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Show banner ${index + 1}: ${img.alt}`);
      dot.setAttribute('aria-selected', index === current ? 'true' : 'false');
      dot.addEventListener('click', () => goTo(index));
      fsDots.appendChild(dot);
    });

    function render(next) {
      if (next === current) return;
      window.clearTimeout(leavingTimer);
      if (leavingSlide) leavingSlide.classList.remove('is-leaving');
      leavingSlide = slides[current];
      leavingSlide.classList.remove('is-active');
      leavingSlide.classList.add('is-leaving');

      current = (next + slides.length) % slides.length;
      slides.forEach((slide, index) => {
        slide.classList.toggle('is-active', index === current);
        slide.setAttribute('aria-hidden', index === current ? 'false' : 'true');
      });

      fsDots.querySelectorAll('button').forEach((dot, index) => {
        dot.classList.toggle('is-active', index === current);
        dot.setAttribute('aria-selected', index === current ? 'true' : 'false');
      });

      leavingTimer = window.setTimeout(() => {
        leavingSlide.classList.remove('is-leaving');
        leavingSlide = null;
      }, 1300);
    }

    function goTo(index) {
      render(index);
      queue();
    }

    function queue() {
      window.clearTimeout(timer);
      if (!playing) return;
      timer = window.setTimeout(() => {
        render((current + 1) % slides.length);
        queue();
      }, DURATION);
    }

    fsPrev.addEventListener('click', () => goTo(current - 1));
    fsNext.addEventListener('click', () => goTo(current + 1));

    fsAuto.addEventListener('click', () => {
      playing = !playing;
      fsAuto.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
      fsAuto.setAttribute('aria-pressed', String(playing));
      fsAuto.classList.toggle('is-paused', !playing);
      if (playing) {
        queue();
      } else {
        window.clearTimeout(timer);
      }
    });

    let touchX = 0;
    heroBanner.addEventListener('touchstart', (event) => {
      touchX = event.changedTouches[0].clientX;
    }, { passive: true });
    heroBanner.addEventListener('touchend', (event) => {
      const delta = event.changedTouches[0].clientX - touchX;
      if (Math.abs(delta) < 48) return;
      goTo(delta < 0 ? current + 1 : current - 1);
    }, { passive: true });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      const rect = heroBanner.getBoundingClientRect();
      if (rect.bottom < 120 || rect.top > window.innerHeight * 0.45) return;
      if (event.key === 'ArrowRight') goTo(current + 1);
      if (event.key === 'ArrowLeft') goTo(current - 1);
    });

    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === current);
      slide.setAttribute('aria-hidden', index === current ? 'false' : 'true');
    });
    fsDots.querySelector('button').classList.add('is-active');
    queue();
  }

  // 3. Popular Attractions 4-Card Carousel (Exact WildVadi Copy)
  const attractions = [
    {
      title: 'DO OR DYE',
      desc: 'Dodge, aim, and splatter your way to victory in a colorful battle!',
      img: 'https://www.wildvadi.com/assets/images/opt/paingtball.webp',
      url: 'https://www.wildvadi.com/zone/do-or-dye'
    },
    {
      title: 'SKY CYCLING',
      desc: 'Pedal through the clouds on an adventure like no other!',
      img: 'https://www.wildvadi.com/assets/images/opt/sky-cycle.webp',
      url: 'https://www.wildvadi.com/zone/catch-the-sky'
    },
    {
      title: 'SKY ROLLER',
      desc: 'Walk, roll, and balance your way through the sky!',
      img: 'https://www.wildvadi.com/assets/images/opt/sky-rolling.webp',
      url: 'https://www.wildvadi.com/zone/catch-the-sky'
    },
    {
      title: 'ZIPLINING',
      desc: 'Zoom across the sky in an adrenaline-packed ride!',
      img: 'https://www.wildvadi.com/assets/images/opt/Ziplining.webp',
      url: 'https://www.wildvadi.com/zone/catch-the-sky'
    },
    {
      title: 'FLYING FOX',
      desc: 'Glide through the air and feel the rush of the wild!',
      img: 'https://www.wildvadi.com/assets/images/opt/flyingfox.jpeg',
      url: 'https://www.wildvadi.com/zone/catch-the-sky'
    },
    {
      title: 'JUNGLE SAFARI',
      desc: 'Wander through nature and meet exotic birds by the fish & duck pond!',
      img: 'https://www.wildvadi.com/assets/images/opt/final-mini-safari-2.webp',
      url: 'https://www.wildvadi.com/zone/jungle-safari'
    },
    {
      title: 'TRAILBLAZER',
      desc: 'Rev up and conquer rugged terrains on an ATV thrill ride!',
      img: 'https://www.wildvadi.com/assets/images/opt/tripp.webp',
      url: 'https://www.wildvadi.com/zone/trailblazer'
    },
    {
      title: 'WICKET BOX',
      desc: 'Step onto the pitch, grab your bat, and hit those sixers!',
      img: 'https://www.wildvadi.com/assets/images/cricket.jpg',
      url: 'https://www.wildvadi.com/zone/wicket-box'
    },
    {
      title: 'SPLASH ZONE',
      desc: 'Poolside fun & rain dance beats make this the ultimate water party!',
      img: 'https://www.wildvadi.com/assets/images/final-splash-zone.jpg',
      url: 'https://www.wildvadi.com/zones'
    }
  ];

  const attractionGrid = document.getElementById('attractionGrid');
  const attrPrev = document.getElementById('attrPrev');
  const attrNext = document.getElementById('attrNext');
  const attrDots = document.getElementById('attrDots');

  let startIndex = 0;
  let featuredSlot = 1;

  function renderAttractions() {
    if (!attractionGrid) return;
    attractionGrid.innerHTML = '';

    for (let slot = 0; slot < 4; slot++) {
      const idx = (startIndex + slot) % attractions.length;
      const item = attractions[idx];

      const card = document.createElement('article');
      card.className = 'attraction-card' + (slot === featuredSlot ? ' is-featured' : '');
      card.innerHTML = `
        <div class="card-thumb">
          <img src="${item.img}" alt="${item.title}" loading="lazy" />
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      `;

      card.addEventListener('click', () => {
        if (slot === featuredSlot) {
          window.open(item.url, '_blank', 'noopener,noreferrer');
        } else {
          featuredSlot = slot;
          renderAttractions();
        }
      });

      attractionGrid.appendChild(card);
    }

    if (attrDots) {
      attrDots.innerHTML = '';
      attractions.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Go to attraction ${idx + 1}`);
        if (idx === (startIndex + featuredSlot) % attractions.length) {
          dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
          startIndex = (idx - featuredSlot + attractions.length) % attractions.length;
          renderAttractions();
        });
        attrDots.appendChild(dot);
      });
    }
  }

  if (attrPrev && attrNext) {
    attrPrev.addEventListener('click', () => {
      startIndex = (startIndex - 1 + attractions.length) % attractions.length;
      renderAttractions();
    });

    attrNext.addEventListener('click', () => {
      startIndex = (startIndex + 1) % attractions.length;
      renderAttractions();
    });
  }

  renderAttractions();

  // 3. Polaroid Photo Gallery Slider
  const galleryItems = [
    {
      src: 'https://www.wildvadi.com/assets/images/gallery/1.jpeg',
      caption: 'Sky-High Thrills & Park Views'
    },
    {
      src: 'https://www.wildvadi.com/assets/images/gallery/2.jpeg',
      caption: 'Unforgettable Family Adventures'
    },
    {
      src: 'https://www.wildvadi.com/assets/images/gallery/3.jpeg',
      caption: 'Outdoor Challenges & Team Fun'
    },
    {
      src: 'https://www.wildvadi.com/assets/images/gallery/4.jpeg',
      caption: 'School Picnics & Outdoor Learning'
    },
    {
      src: 'https://www.wildvadi.com/assets/images/gallery/5.jpeg',
      caption: 'Corporate Outings & Bonding'
    },
    {
      src: 'https://www.wildvadi.com/assets/images/gallery/6.jpeg',
      caption: 'Splash Zone & Rain Dance Party'
    }
  ];

  const galleryImg = document.getElementById('galleryImg');
  const galleryCaption = document.getElementById('galleryCaption');
  const galPrev = document.getElementById('galPrev');
  const galNext = document.getElementById('galNext');
  let galIndex = 0;

  function updateGallery(step) {
    galIndex = (galIndex + step + galleryItems.length) % galleryItems.length;
    if (galleryImg && galleryCaption) {
      galleryImg.src = galleryItems[galIndex].src;
      galleryCaption.textContent = galleryItems[galIndex].caption;
    }
  }

  if (galPrev && galNext) {
    galPrev.addEventListener('click', () => updateGallery(-1));
    galNext.addEventListener('click', () => updateGallery(1));
  }

  // 4. Exact Google & TripAdvisor Reviews from wildvadi.com in Creative Cloud Design
  const reviewsData = [
    {
      platform: 'google',
      name: 'Dharmendra Kumar',
      date: '2 weeks ago',
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjWc4zdEIhZUuUK0Ad1h4wh_1mDqFjaCmGvCFg-xzXXptDQdXHex3w=w90-h90-p-rp-mo-br100',
      headline: '',
      text: "Let the little ones run free in a jungle-themed play area filled with slides, sand pits, and painting activities. It's the ultimate playground for your young adventurers!"
    },
    {
      platform: 'google',
      name: 'Kiran Dagar',
      date: '5 months ago',
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjVsL6C-qCgUGDbdi38DY-bZPCq3-KRpM3QNVM0A2PCtLNf_VmyMOQ=w90-h90-p-rp-mo-br100',
      headline: '',
      text: 'Today I visit wildvaid theme park on Gurgaon sec59 ..My experience was so good , today is a fantastic day with lots of fun filled adventures 😜Me nd my hubby enjoyed very much … full paisa vasool 🤘🏻 nd one more thing ..food was ver delicious,🤤 i love it 😍 You go with you family friends and kids also everyone can have fun there I high recommend to go🤘🏻'
    },
    {
      platform: 'google',
      name: 'Vikash Goswami',
      date: '4 months ago',
      avatar: 'https://lh3.googleusercontent.com/a/ACg8ocKCRzYaRqa_1CBHpG6gzS0nacOOSJj1bF0qJbsXTX-mjRduJNP0=w90-h90-p-rp-mo-br100',
      headline: '',
      text: 'My experience was to much good , And I really thankful for the staff members who guide us very excellently. There are lots of activities I have ever seen , Like Zip lines , hanuman zip line , cycle , rolling , and my favourite one colour ball fight and many more ❤️. And the quality of food 😍 I really love it . I suggest the all of that must have to visit in this adventure park ( wildvadi park ) and share your experience.'
    },
    {
      platform: 'google',
      name: 'Shruti Agarwal',
      date: '5 months ago',
      avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIjfZtlZx1OL0ZQdGxx9oq50FKDi0hx-vKgEbj3Td2HSJolZA=w90-h90-p-rp-mo-br100',
      headline: '',
      text: 'Wildvadi Theme Park, Gurugram, is a perfect adventure getaway! The zip-lining, rock climbing, and rope courses were thrilling and tested our endurance. The ATV rides and archery added an extra dose of excitement. Swimming pool and rain dance is amazing and has my heart. The park is well-maintained, with friendly staff and great food options. A must-visit for adventure lovers looking for a fun-filled day!'
    },
    {
      platform: 'tripadvisor',
      name: 'Cruiser10888635552',
      date: 'Jul 2025',
      avatar: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/ea/b2/default-avatar-2020-69.jpg?w=300&h=-1&s=1',
      headline: 'This place is amazing for a school picnic in Delhi NCR.',
      text: "This place is amazing for a school picnic in Delhi NCR. As a teacher, I appreciated how clean, safe, and engaging the park was. The puppet shows, splash zone, and jungle safari were the kids' favorites!"
    },
    {
      platform: 'tripadvisor',
      name: 'Journey39667174163',
      date: 'Jul 2025',
      avatar: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e3/1f/default-avatar-2020-46.jpg?w=300&h=-1&s=1',
      headline: 'I love it ❤️',
      text: "A hidden gem for adventure lovers! If you're looking for an adventure park near Gurgaon or Delhi NCR, Wildvadi offers an unbeatable mix of fun, thrill, and nature. Don't miss the sky roller -it's a must-try!"
    },
    {
      platform: 'tripadvisor',
      name: 'Sumit C',
      date: 'Jul 2025',
      avatar: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/f2/7a/default-avatar-2020-25.jpg?w=300&h=-1&s=1',
      headline: 'Nice',
      text: 'The best adventure park in Gurgaon where we can visit with family and enjoy the best place family for best enjoy and life and we can enjoy so many adventures park'
    }
  ];

  const reviewsGrid = document.getElementById('reviewsGrid');
  const platformTabs = document.querySelectorAll('.platform-tab');
  const writeReviewBtn = document.getElementById('writeReviewBtn');
  const viewAllReviewsBtn = document.getElementById('viewAllReviewsBtn');

  const GOOGLE_REVIEW_URL = 'https://shorturl.at/1l2ru';
  const TRIPADVISOR_REVIEW_URL = 'https://www.tripadvisor.in/Attraction_Review-g297615-d33256722-Reviews-Wildvadi_Theme_Park-Gurugram_Gurgaon_Gurgaon_District_Haryana.html';

  function renderReviews(filter) {
    if (!reviewsGrid) return;
    const filtered = filter === 'all'
      ? reviewsData
      : reviewsData.filter((r) => r.platform === filter);

    reviewsGrid.innerHTML = '';

    filtered.forEach((rev, index) => {
      const card = document.createElement('article');
      card.className = 'cloud-review-card';

      const initial = rev.name.trim().charAt(0).toUpperCase();
      const platformBadgeHtml = rev.platform === 'google'
        ? '<img src="https://www.wildvadi.com/assets/images/google/posted-on-google.png" alt="Posted on Google" />'
        : '<span class="trip-pill">&#9733; Verified on Tripadvisor</span>';

      card.innerHTML = `
        <div class="reviewer-avatar-wrap">
          ${index === 0 ? '<div class="sun-burst-behind" aria-hidden="true"></div>' : ''}
          <div class="reviewer-avatar" data-initial="${initial}">
            <img src="${rev.avatar}" alt="${rev.name}" referrerpolicy="no-referrer" loading="lazy" />
          </div>
        </div>
        <div class="cloud-card-body">
          <span class="quote-mark" aria-hidden="true">&ldquo;</span>
          <h4>${rev.name.toUpperCase()}</h4>
          <div class="review-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="review-meta">${rev.date}</p>
          ${rev.headline ? `<p class="review-headline">${rev.headline}</p>` : ''}
          <p class="review-text">${rev.text}</p>
          <div class="review-platform-badge">${platformBadgeHtml}</div>
        </div>
      `;

      // Graceful monogram fallback if an external avatar URL is blocked by browser privacy extensions
      const img = card.querySelector('.reviewer-avatar img');
      const avatarBox = card.querySelector('.reviewer-avatar');
      if (img && avatarBox) {
        img.addEventListener('error', () => {
          img.remove();
          avatarBox.textContent = initial;
        });
      }

      reviewsGrid.appendChild(card);
    });

    if (writeReviewBtn && viewAllReviewsBtn) {
      const targetUrl = filter === 'tripadvisor' ? TRIPADVISOR_REVIEW_URL : GOOGLE_REVIEW_URL;
      writeReviewBtn.href = targetUrl;
      viewAllReviewsBtn.href = targetUrl;
    }
  }

  platformTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      platformTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderReviews(tab.dataset.filter || 'google');
    });
  });

  renderReviews('google');

  // 5. YouTube Social Reels Lightbox Modal
  const videoModal = document.getElementById('videoModal');
  const videoFrame = document.getElementById('videoFrame');
  const videoClose = document.getElementById('videoModalClose');
  const videoBackdrop = document.getElementById('videoModalBackdrop');

  function closeVideoModal() {
    if (!videoModal || !videoFrame) return;
    videoModal.hidden = true;
    videoFrame.src = '';
  }

  document.querySelectorAll('.reel-card[data-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const vid = btn.getAttribute('data-video');
      if (videoModal && videoFrame && vid) {
        videoFrame.src = `https://www.youtube.com/embed/${vid}?autoplay=1&playsinline=1`;
        videoModal.hidden = false;
      }
    });
  });

  if (videoClose) videoClose.addEventListener('click', closeVideoModal);
  if (videoBackdrop) videoBackdrop.addEventListener('click', closeVideoModal);

  // 6. Big 3D Activity Gallery Slider + All Images Grid + Photo Lightbox
  const bigGalleryPhotos = [
    { src: 'https://www.wildvadi.com/assets/images/gallery/1.jpeg', tag: 'Activity Gallery', title: 'Sky-High Thrills at WildVadi' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/2.jpeg', tag: 'Family Fun', title: 'Joyful Moments Together' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/3.jpeg', tag: 'Action Zone', title: 'Outdoor Challenges & Team Spirit' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/4.jpeg', tag: 'School Outing', title: 'Outdoor Learning & Play' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/5.jpeg', tag: 'Corporate Day', title: 'Bonding Beyond the Office' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/6.jpeg', tag: 'Splash Zone', title: 'Poolside & Rain Dance Party' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/7.jpeg', tag: 'Catch the Sky', title: 'Aerial Adventure Courses' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/8.jpeg', tag: 'Park Highlights', title: 'Non-Stop Excitement Across Zones' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/9.jpeg', tag: 'Tiny Tots', title: 'Kids Play & Adventure Kingdom' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/10.jpeg', tag: 'Group Celebrations', title: 'Memories That Last a Lifetime' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/11.jpeg', tag: 'Challenge Zone', title: 'Test Your Strength & Balance' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/12.jpeg', tag: 'Nature Trail', title: 'Where Adventure Meets Nature' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/13.jpeg', tag: 'Fun Under the Sun', title: 'Classic Outdoor Park Games' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/14.jpeg', tag: 'Weekend Vibes', title: 'Sun-Soaked Thrills in Gurugram' },
    { src: 'https://www.wildvadi.com/assets/images/gallery/15.jpeg', tag: 'WildVadi Park', title: 'NCR’s Ultimate Theme Park' },
    { src: 'https://www.wildvadi.com/assets/images/opt/Ziplining.webp', tag: 'Ziplining', title: 'Zoom Across the Sky' },
    { src: 'https://www.wildvadi.com/assets/images/opt/paingtball.webp', tag: 'Do or Dye', title: 'Colorful Paintball Battle' },
    { src: 'https://www.wildvadi.com/assets/images/opt/sky-cycle.webp', tag: 'Sky Cycling', title: 'Pedal Through the Clouds' },
    { src: 'https://www.wildvadi.com/assets/images/opt/tripp.webp', tag: 'Trailblazer', title: 'Rugged ATV Thrill Ride' },
    { src: 'https://www.wildvadi.com/assets/images/final-splash-zone.jpg', tag: 'Splash Zone', title: 'Ultimate DJ Rain Dance & Pool' }
  ];

  const stageMainImg = document.getElementById('stageMainImg');
  const stageTitle = document.getElementById('stageTitle');
  const stageTag = document.getElementById('stageTag');
  const stageCounter = document.getElementById('stageCounter');
  const peekPrevImg = document.getElementById('peekPrevImg');
  const peekNextImg = document.getElementById('peekNextImg');
  const peekPrevBtn = document.getElementById('peekPrevBtn');
  const peekNextBtn = document.getElementById('peekNextBtn');
  const bigGalPrev = document.getElementById('bigGalPrev');
  const bigGalNext = document.getElementById('bigGalNext');
  const galAutoBtn = document.getElementById('galAutoBtn');
  const galZoomBtn = document.getElementById('galZoomBtn');
  const allGalleryGrid = document.getElementById('allGalleryGrid');

  const photoModal = document.getElementById('photoModal');
  const photoModalImg = document.getElementById('photoModalImg');
  const photoModalCaption = document.getElementById('photoModalCaption');
  const photoModalClose = document.getElementById('photoModalClose');
  const photoModalBackdrop = document.getElementById('photoModalBackdrop');
  const photoModalPrev = document.getElementById('photoModalPrev');
  const photoModalNext = document.getElementById('photoModalNext');

  let bigIndex = 0;
  let autoPlayEnabled = true;
  let autoTimer = null;

  function formatSlideNumber(num) {
    return String(num).padStart(2, '0');
  }

  function renderBigGallery(newIndex) {
    bigIndex = (newIndex + bigGalleryPhotos.length) % bigGalleryPhotos.length;
    const prevIdx = (bigIndex - 1 + bigGalleryPhotos.length) % bigGalleryPhotos.length;
    const nextIdx = (bigIndex + 1) % bigGalleryPhotos.length;
    const current = bigGalleryPhotos[bigIndex];

    if (stageMainImg) {
      stageMainImg.src = current.src;
      stageMainImg.alt = current.title;
    }
    if (stageTitle) stageTitle.textContent = current.title;
    if (stageTag) stageTag.textContent = current.tag;
    if (stageCounter) {
      stageCounter.textContent = `${formatSlideNumber(bigIndex + 1)} / ${formatSlideNumber(bigGalleryPhotos.length)}`;
    }
    if (peekPrevImg) peekPrevImg.src = bigGalleryPhotos[prevIdx].src;
    if (peekNextImg) peekNextImg.src = bigGalleryPhotos[nextIdx].src;

    if (allGalleryGrid) {
      allGalleryGrid.querySelectorAll('.gallery-tile').forEach((tile, idx) => {
        tile.classList.toggle('is-active', idx === bigIndex);
      });
    }

    if (photoModal && !photoModal.hidden && photoModalImg && photoModalCaption) {
      photoModalImg.src = current.src;
      photoModalCaption.textContent = `${current.tag} — ${current.title}`;
    }
  }

  function buildAllGalleryGrid() {
    if (!allGalleryGrid) return;
    allGalleryGrid.innerHTML = '';

    bigGalleryPhotos.forEach((item, idx) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'gallery-tile' + (idx === bigIndex ? ' is-active' : '');
      tile.setAttribute('aria-label', `View ${item.title}`);
      tile.innerHTML = `
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
        <span class="tile-label">${item.tag}</span>
      `;

      tile.addEventListener('click', () => {
        renderBigGallery(idx);
        restartAutoPlay();
      });

      tile.addEventListener('dblclick', () => openPhotoModal(idx));
      allGalleryGrid.appendChild(tile);
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (!autoPlayEnabled) return;
    autoTimer = setInterval(() => renderBigGallery(bigIndex + 1), 3800);
  }

  function stopAutoPlay() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartAutoPlay() {
    if (autoPlayEnabled) startAutoPlay();
  }

  function openPhotoModal(idx = bigIndex) {
    renderBigGallery(idx);
    if (photoModal && photoModalImg && photoModalCaption) {
      const current = bigGalleryPhotos[bigIndex];
      photoModalImg.src = current.src;
      photoModalCaption.textContent = `${current.tag} — ${current.title}`;
      photoModal.hidden = false;
      stopAutoPlay();
    }
  }

  function closePhotoModal() {
    if (photoModal) {
      photoModal.hidden = true;
      restartAutoPlay();
    }
  }

  if (bigGalPrev) {
    bigGalPrev.addEventListener('click', () => {
      renderBigGallery(bigIndex - 1);
      restartAutoPlay();
    });
  }

  if (bigGalNext) {
    bigGalNext.addEventListener('click', () => {
      renderBigGallery(bigIndex + 1);
      restartAutoPlay();
    });
  }

  if (peekPrevBtn) {
    peekPrevBtn.addEventListener('click', () => {
      renderBigGallery(bigIndex - 1);
      restartAutoPlay();
    });
  }

  if (peekNextBtn) {
    peekNextBtn.addEventListener('click', () => {
      renderBigGallery(bigIndex + 1);
      restartAutoPlay();
    });
  }

  if (galAutoBtn) {
    galAutoBtn.addEventListener('click', () => {
      autoPlayEnabled = !autoPlayEnabled;
      galAutoBtn.setAttribute('aria-pressed', String(autoPlayEnabled));
      galAutoBtn.innerHTML = autoPlayEnabled ? '&#10074;&#10074; Auto' : '&#9654; Play';
      if (autoPlayEnabled) startAutoPlay();
      else stopAutoPlay();
    });
  }

  if (galZoomBtn) galZoomBtn.addEventListener('click', () => openPhotoModal(bigIndex));
  if (stageMainImg) stageMainImg.addEventListener('click', () => openPhotoModal(bigIndex));
  if (photoModalClose) photoModalClose.addEventListener('click', closePhotoModal);
  if (photoModalBackdrop) photoModalBackdrop.addEventListener('click', closePhotoModal);
  if (photoModalPrev) photoModalPrev.addEventListener('click', () => renderBigGallery(bigIndex - 1));
  if (photoModalNext) photoModalNext.addEventListener('click', () => renderBigGallery(bigIndex + 1));

  buildAllGalleryGrid();
  renderBigGallery(0);
  startAutoPlay();

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeVideoModal();
      closePhotoModal();
    } else if (photoModal && !photoModal.hidden && e.key === 'ArrowLeft') {
      renderBigGallery(bigIndex - 1);
    } else if (photoModal && !photoModal.hidden && e.key === 'ArrowRight') {
      renderBigGallery(bigIndex + 1);
    }
  });
})();
