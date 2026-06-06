// script.js — Interactividad para Hostal Mariela
// Uso de Vanilla JS: menú móvil, cambio de header al hacer scroll y botones de reserva a WhatsApp

document.addEventListener('DOMContentLoaded', function () {
  // Insertar año en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // NAV TOGGLE (mobile)
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-navigation');

  function closeNav() {
    primaryNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  function openNav() {
    primaryNav.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
  }

  navToggle.addEventListener('click', function () {
    const isOpen = primaryNav.classList.contains('open');
    if (isOpen) closeNav(); else openNav();
  });

  // Close nav when a nav link is clicked (mobile)
  primaryNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      closeNav();
    });
  });

  // Close nav on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  // Header style change on scroll
  const header = document.getElementById('site-header');
  function onScroll() {
    const offset = window.scrollY || document.documentElement.scrollTop;
    if (offset > 10) header.classList.add('header--scrolled'); else header.classList.remove('header--scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // WhatsApp booking buttons
  const WA_NUMBER = '50587352661';
  const waBase = 'https://wa.me/' + WA_NUMBER + '?text=';

  function handleBookingClick(e) {
    const btn = e.currentTarget;
    const room = btn.getAttribute('data-room') || btn.innerText || 'Reserva';
    // Template message (user can edit before sending in WhatsApp)
    const message = `Hola Hostal Mariela, me interesa ${room}. ¿Hay disponibilidad? Me gustaría reservar para estas fechas: [indica fechas]. Gracias.`;
    const url = waBase + encodeURIComponent(message);
    // Open in new tab/window to WhatsApp Web or app
    window.open(url, '_blank');
  }

  document.querySelectorAll('.btn-book').forEach(function (btn) {
    btn.addEventListener('click', handleBookingClick);
  });

  // Improve keyboard navigation for cards: allow Enter on card buttons
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        const btn = card.querySelector('.btn-book');
        if (btn) btn.click();
      }
    });
  });
});
