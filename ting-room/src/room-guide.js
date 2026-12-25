import './room-guide.css';
import greeting from './ting-greeting.webp?inline';

const invitation = document.querySelector('.room-invitation');
const companion = document.createElement('div');
companion.className = 'invitation-companion';
invitation.append(companion);

const still = '/portfolio/assets/guide/ting-presenter-still.webp';
const fullAnimation = '/portfolio/assets/guide/ting-presenter-mobile.webp';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
const apple = /iPad|iPhone|iPod/.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  || (/Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Edg|Android/.test(navigator.userAgent));
// 288 × 512 covers the 140 × 255 desktop slot at up to 2× pixel density.
const source = apple ? '/portfolio/assets/guide/ting-presenter-safari.mov'
  : touch || devicePixelRatio <= 2 ? '/portfolio/assets/guide/ting-presenter-mobile.webm'
  : '/portfolio/assets/guide/ting-presenter.webm';

const picture = new Image(144, 256);
picture.alt = 'Ting 黑长直动态形象';
picture.className = 'invitation-person';
const video = document.createElement('video');
video.className = 'invitation-person';
video.setAttribute('aria-label', picture.alt);
video.muted = video.defaultMuted = video.loop = video.playsInline = true;
video.style.opacity = '0';
companion.append(video, picture);

const optIn = document.createElement('button');
optIn.type = 'button';
optIn.className = 'invitation-play';
optIn.textContent = '播放动画';
companion.append(optIn);

let enabled = !reduced.matches;
let active = false;
let pending = false;
let fallback = false;
let fallbackReady = false;
let videoURL;
let watchdog;
let session = 0;
let lastTime = -1;
let checkedAlpha = false;

function showPicture() {
  const src = !enabled ? still : fallbackReady ? fullAnimation : greeting;
  if (picture.getAttribute('src') !== src) picture.src = src;
  picture.hidden = false;
  video.style.opacity = '0';
}

// Keep the embedded moving clip on screen even if both network requests fail.
function useAnimation() {
  if (fallback) return;
  fallback = true;
  clearTimeout(watchdog);
  showPicture();
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (videoURL) URL.revokeObjectURL(videoURL);
  const image = new Image();
  image.onload = () => {
    fallbackReady = true;
    if (active) showPicture();
  };
  image.src = fullAnimation;
}

function armWatchdog() {
  clearTimeout(watchdog);
  watchdog = setTimeout(() => {
    if (active && !document.hidden) useAnimation();
  }, 2500);
}

function onFrame() {
  if (!active || fallback || video.paused || video.readyState < 2 ||
      video.currentTime <= 0 || video.currentTime === lastTime) return;
  if (!checkedAlpha) {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 16;
      const ctx = canvas.getContext('2d', {willReadFrequently: true});
      ctx.drawImage(video, 0, 0, 16, 16);
      // An opaque corner means that the decoder discarded the alpha channel.
      if (ctx.getImageData(0, 0, 1, 1).data[3] > 8) return useAnimation();
      if (!ctx.getImageData(8, 8, 1, 1).data[3]) return;
      checkedAlpha = true;
    } catch { return useAnimation(); }
  }
  lastTime = video.currentTime;
  if (!picture.hidden) {
    video.style.opacity = '1';
    picture.hidden = true;
  }
  armWatchdog();
}
video.addEventListener('timeupdate', onFrame);
video.addEventListener('playing', onFrame);
video.addEventListener('error', useAnimation);

function play() {
  if (!active || fallback || !videoURL) return;
  const attempt = ++session;
  lastTime = video.currentTime;
  armWatchdog();
  video.play().catch(() => {
    if (active && session === attempt) useAnimation();
  });
}

// Fetch the entire small clip once while the room loads. Looping a local blob
// avoids another network round trip on a seek or a return from a background tab.
async function prepareVideo() {
  if (pending || videoURL || fallback || !enabled) return;
  pending = true;
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(source, {signal: controller.signal, priority: 'low'});
    if (!response.ok) throw new Error('Presenter unavailable');
    const blob = await response.blob();
    if (!blob.size) throw new Error('Empty presenter');
    videoURL = URL.createObjectURL(blob);
    video.src = videoURL;
    play();
  } catch { useAnimation(); }
  finally { clearTimeout(deadline); pending = false; }
}

function sync() {
  const panel = document.body.dataset.roomPanel;
  const visible = !document.hidden && document.body.classList.contains('room-ready')
    && (!panel || panel === 'home') && !invitation.classList.contains('collapsed');
  optIn.hidden = enabled || !visible;
  if (enabled && !document.hidden) prepareVideo();
  const next = enabled && visible;
  if (next === active) return;
  active = next;
  if (active) {
    showPicture();
    play();
  } else {
    ++session;
    clearTimeout(watchdog);
    video.pause();
    picture.removeAttribute('src');
    if (!enabled) showPicture();
  }
}

optIn.addEventListener('click', () => { enabled = true; sync(); });
reduced.addEventListener('change', () => {
  enabled = !reduced.matches;
  if (!enabled) showPicture();
  sync();
});
document.addEventListener('visibilitychange', sync);
window.addEventListener('pageshow', () => {
  sync();
  if (active && video.paused) play();
});
new MutationObserver(sync).observe(invitation, {attributes: true, attributeFilter: ['class']});
new MutationObserver(sync).observe(document.body, {attributes: true, attributeFilter: ['class', 'data-room-panel']});
if (!enabled) showPicture();
sync();
