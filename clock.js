/**
 * Live 24-hour zero-padded digital clock (HH:MM:SS).
 * Mirrors <digital-clock pad-hour="true" twentyfour-hour="true" value="{hour}:{minute}:{second}">
 * Easy to port to a Next.js 'use client' component later.
 */
(function initDigitalClock() {
  const clockEl = document.getElementById("digital-clock");
  if (!clockEl) return;

  const pad = (value) => String(value).padStart(2, "0");

  function renderTime() {
    const now = new Date();
    const hours = pad(now.getHours());
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());
    const formatted = `${hours}:${minutes}:${seconds}`;

    clockEl.textContent = formatted;
    clockEl.setAttribute("datetime", now.toISOString());
  }

  renderTime();

  // Align tick to the start of the next second to avoid drift
  const msUntilNextSecond = 1000 - new Date().getMilliseconds();
  window.setTimeout(() => {
    renderTime();
    window.setInterval(renderTime, 1000);
  }, msUntilNextSecond);
})();
