// 1. MOBILE MENU TOGGLE
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 2. INITIALIZE SWIPERS

// Gallery Slider
var gallerySwiper = new Swiper(".gallery-swiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 20,
    loop: true,
    navigation: {
        nextEl: ".next-gallery",
        prevEl: ".prev-gallery",
    },
});

// Products Slider
var productsSwiper = new Swiper(".products-swiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    navigation: {
        nextEl: ".next-product",
        prevEl: ".prev-product",
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});

// RESTRICT DATE PICKER TO TODAY AND FUTURE
const dateInput = document.getElementById('date');
const today = new Date();
// Format today's date as YYYY-MM-DD for the HTML input
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, '0');
const dd = String(today.getDate()).padStart(2, '0');
const todayString = `${yyyy}-${mm}-${dd}`;

// Set the minimum allowed date
dateInput.setAttribute('min', todayString);

// 3. BOOKING FORM - HOME SERVICE TOGGLE
const serviceSelect = document.getElementById('service');
const locationGroup = document.getElementById('location-group');
const locationInput = document.getElementById('location');

serviceSelect.addEventListener('change', function() {
    if (this.value === 'Home Service') {
        locationGroup.classList.remove('hidden');
        locationInput.setAttribute('required', 'required');
    } else {
        locationGroup.classList.add('hidden');
        locationInput.removeAttribute('required');
        locationInput.value = '';
    }
});

// 4. FORM SUBMISSION
const bookingForm = document.getElementById('bookingForm');
const scriptURL = 'https://script.google.com/macros/s/AKfycbwmE3LzgM4vD9j51o-xq6HJOGUwhgu8Wn8bIhpGxaJ5fDUl9JfA1giCZ4z9irWvPtw9/exec';

bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const location = locationInput.value.trim();
    const specialRequests = document.getElementById('specialRequests').value.trim();

    // Build WhatsApp message lines (clean, encoding-safe)
    const lines = [
        `*NEW BOOKING - NANA K'AY*`,
        ``,
        `*Name:* ${name}`,
        `*Service:* ${service}`,
        `*Date:* ${date}`,
        `*Time:* ${time}`,
    ];
    if (service === 'Home Service') lines.push(`*Location:* ${location}`);
    if (specialRequests) lines.push(`*Special Requests:* ${specialRequests}`);

    const phone = '233543258881';
    // encodeURIComponent handles apostrophes, &, #, newlines correctly
    const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;

    // Send to Google Sheet (FormData automatically includes specialRequests
    // because the textarea has name="specialRequests")
    fetch(scriptURL, {
        method: 'POST',
        body: new FormData(bookingForm)
    })
    .then(response => console.log('Saved to Google Sheet'))
    .catch(error => console.error('Sheet submission error:', error));

    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');

    // Reset form
    bookingForm.reset();
    locationGroup.classList.add('hidden');
});