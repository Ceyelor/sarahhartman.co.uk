/* ============ EDIT THIS SECTION ============ */
const SITE = {
  name: "Sarah Hartman",
  email: "hello@yourname.com",
  instagram: "https://www.instagram.com/sarahhartman.creates/",
  youtube: "https://www.youtube.com/@SarahHartman767"
};

/* Your videos, newest first (they appear in this order).
   src: a YouTube link (any form: youtu.be/..., youtube.com/watch?v=...) or a path to a video file (.mp4 works best).
   poster: preview image for a video file (optional; YouTube videos use their own thumbnail).
   meta: the small line under the title (optional). desc: a short description (optional). */
const VIDEOS = [
  {title:"Vinyl Setup (Test) - In My Life", meta:"", desc:"Another test video this time as an excuse to show off my newly completed vinyl player setup.", src:"https://youtu.be/UvyrIFbfmkY", poster:""},
  {title:"Hartlepool Headland - Short Film", meta:"", desc:"Short film I made of the Hartlepool headland to test out my new camera (Sony A7 IV)", src:"https://youtu.be/9yWJjDO4HnI", poster:""}
];

/* Your portrait for the About page (path or URL; "" shows a placeholder). */
const ABOUT_PHOTO = "Photos/About/About Pic.jpg";

/* Pictures for the three panels on the home page (path or URL).
   Leave one as "" to use: your newest digital photo (Photography), your newest video's
   YouTube thumbnail (Videography) or your About photo (About). */
const HOME_PANELS = {photography:"", videography:"", about:""};

/* The home page About panel: these photos (2400px; a 1200px copy named "-1200" sits beside each) fill the panel and,
   the first time it comes into view, slide up onto each other like a little flipbook. Leave the list empty to use the About photo instead. */
const ABOUT_STACK = ["Photos/About/Stack/DSC02681.jpg", "Photos/About/Stack/DSC02685.jpg", "Photos/About/Stack/DSC02686.jpg"];

/* A short silent clip that loops on the home page Videography panel (instead of a picture).
   mp4 is needed; webm (smaller), phone (a 3:4 cut for phones) and poster (shown while it loads) are optional. Set mp4 to "" to go back to the picture. */
const HOME_VIDEO = {mp4:"Videos/Home/montage-loop.mp4", webm:"Videos/Home/montage-loop.webm", phone:"Videos/Home/montage-loop-phone.mp4", poster:"Videos/Home/montage-loop.jpg"};

/* Your Tidal playlist, played from the music button in the top left corner (the address from Tidal's embed code; "" hides the button). */
const TIDAL_PLAYLIST = "https://embed.tidal.com/playlists/2f291b97-1e67-47ef-9314-73d0214b318a";

/* ============ END EDIT SECTION ============ */

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* Turns "Photos/x.jpg" into "/Photos/x.jpg" so it works from any page */
const url = s => /^(https?:)?\//.test(s) ? s : "/" + s;
const PAGE = document.body.dataset.page;   /* home | about | photography | videography */

/* Old #hash links on the home page (e.g. /#film) now go to the clean pages */
const OLD = {digital:"/photography/", film:"/photography/#film", videography:"/videography/", about:"/about/"};
const oldHash = location.hash.slice(1);
if(PAGE === "home" && OLD[oldHash]) location.replace(OLD[oldHash]);

/* ---------- Header (same on every page) ---------- */
/* Social icons drawn on a 16px grid with 1px lines on whole/half pixels, so they stay sharp on every screen */
const icons = {
  instagram:'<svg viewBox="0 0 16 16"><rect x="1.5" y="1.5" width="13" height="13" rx="3.5"/><circle cx="8" cy="8" r="3"/><circle cx="11.75" cy="4.25" r=".5" fill="currentColor"/></svg>',
  youtube:'<svg viewBox="0 0 16 16"><rect x="1.5" y="3.5" width="13" height="9" rx="2.5"/><path d="M6.75 6.25v3.5l3-1.75z" fill="currentColor"/></svg>',
  email:'<svg viewBox="0 0 16 16"><rect x="1.5" y="3.5" width="13" height="9" rx="1.5"/><path d="M2 4.5l6 4 6-4"/></svg>'
};
const socials = [
  ["Email", "mailto:" + SITE.email, icons.email, false],
  ["Instagram", SITE.instagram, icons.instagram, true],
  ["YouTube", SITE.youtube, icons.youtube, true]
].map(([l,h,i,ext]) => `<a href="${esc(h)}" aria-label="${l}" title="${l}"${ext?' target="_blank" rel="noopener"':''}>${i}</a>`).join("");
/* The same links with their names, for the social links box in the top left corner */
const socialLinks = [
  ["Email", "mailto:" + SITE.email, icons.email, false],
  ["Instagram", SITE.instagram, icons.instagram, true],
  ["YouTube", SITE.youtube, icons.youtube, true]
].map(([l,h,i,ext]) => `<a href="${esc(h)}"${ext?' target="_blank" rel="noopener"':''}>${i}<span>${l}</span></a>`).join("");

const isPhoto = PAGE === "photography";
const cls = on => on ? ' on" aria-current="page' : '';
/* Footer on every page */
$("main").insertAdjacentHTML("afterend", `<footer class="site-footer"><div class="footer-social" aria-label="Social links">${socials}</div>©2026 — All rights reserved. Sarah Hartman</footer>`);

$("#siteHeader").innerHTML = `
  <div class="brand">
    <div class="namerow">
      <h1 class="name"><a href="/">${esc(SITE.name)}</a></h1>
    </div>
  </div>
  <div class="right">
    <button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="siteNav"><span></span><span></span><span></span></button>
    <nav class="tabs" id="siteNav" aria-label="Portfolio sections">
      <a class="tab${cls(isPhoto)}" href="/photography/">Photography</a>
      <a class="tab${cls(PAGE === "videography")}" href="/videography/">Videography</a>
      <a class="tab${cls(PAGE === "about")}" href="/about/">About</a>
    </nav>
  </div>`;
/* Frosted rounded-square buttons floating in the corners, level with the top bar (they hide and return with it):
   top left = Tidal playlist and social links (each opens a small frosted box underneath), top right = light/dark */
$("#siteHeader").insertAdjacentHTML("afterend", `
  <div class="corner corner-l">
    ${TIDAL_PLAYLIST ? `<button class="cbtn" type="button" aria-label="Playlist" aria-expanded="false" aria-controls="playlist">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>
    </button>` : ""}
    <button class="cbtn" type="button" aria-label="Social links" aria-expanded="false" aria-controls="sociallinks">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.6 1.6"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.6-1.6"/></svg>
    </button>
    ${TIDAL_PLAYLIST ? `<div class="pop playlist" id="playlist" hidden></div>` : ""}
    <div class="pop links" id="sociallinks" hidden>${socialLinks}</div>
  </div>
  <div class="corner corner-r">
    <button class="cbtn snowbtn" type="button" aria-label="Falling snow" aria-pressed="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5M9.5 4l2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5M4.1 10.6l3.4-.9-.9-3.4M19.9 13.4l-3.4.9.9 3.4M4.1 13.4l3.4.9-.9 3.4M19.9 10.6l-3.4-.9.9-3.4"/></svg>
    </button>
    <button class="cbtn theme" type="button" aria-label="Switch dark mode on or off">
      <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>
      <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>
    </button>
  </div>`);

/* Top-left buttons: each opens its box (one at a time); a click elsewhere or Esc closes it.
   The Tidal player loads the first time it's opened and keeps playing when its box is closed. */
{
  const btns = [...document.querySelectorAll(".corner-l .cbtn")];
  const shut = except => btns.forEach(b => { if(b === except) return; $("#" + b.getAttribute("aria-controls")).hidden = true; b.setAttribute("aria-expanded", false); b.classList.remove("on"); });
  btns.forEach(b => b.addEventListener("click", () => {
    const box = $("#" + b.getAttribute("aria-controls"));
    if(box.id === "playlist" && !box.innerHTML) box.innerHTML = `<iframe src="${esc(TIDAL_PLAYLIST)}" allow="encrypted-media; fullscreen; clipboard-write https://embed.tidal.com; web-share" sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" title="Tidal playlist"></iframe>`;
    shut(b);
    const open = box.hidden;
    box.hidden = !open; b.setAttribute("aria-expanded", open); b.classList.toggle("on", open);
  }));
  document.addEventListener("click", e => { if(!e.target.closest(".corner-l")) shut(); });
  document.addEventListener("keydown", e => { if(e.key === "Escape") shut(); });
}

/* Winter snow: the snowflake button turns gently falling snow on or off (on by default; remembered between visits) */
{
  const btn = $(".snowbtn");
  let canvas = null, flakes = [], raf = 0, last = 0;
  /* Phones draw at normal resolution (the flakes are soft dots, so sharper pixels aren't worth the extra work) */
  const phone = matchMedia("(max-width:560px), (pointer:coarse)").matches;
  const size = () => { const d = phone ? 1 : Math.min(devicePixelRatio || 1, 2); canvas.width = innerWidth * d; canvas.height = innerHeight * d; canvas.getContext("2d").setTransform(d, 0, 0, d, 0, 0); };
  const flake = top => ({x: Math.random() * innerWidth, y: top ? -10 : Math.random() * innerHeight, r: 1 + Math.random() * 2.4,
    vy: 25 + Math.random() * 45, sway: Math.random() * Math.PI * 2, swaySpeed: .5 + Math.random(), a: [.55, .75, .95][Math.floor(Math.random() * 3)]});   /* three brightness levels, so all flakes draw in three batches */
  const draw = t => {
    const dt = Math.min((t - last) / 1000 || 0, .05); last = t;
    const ctx = canvas.getContext("2d"), dark = document.documentElement.dataset.theme === "dark";
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    /* white flakes in dark mode; on the white page they're a soft blue-grey with a faint edge so they show */
    ctx.fillStyle = dark ? "#fff" : "#c9d6e3";
    for(const f of flakes){
      f.y += f.vy * dt; f.sway += f.swaySpeed * dt; f.x += Math.sin(f.sway) * 12 * dt;
      if(f.y > innerHeight + 10){ Object.assign(f, flake(true)); }
    }
    for(const a of [.55, .75, .95]){
      ctx.globalAlpha = a; ctx.beginPath();
      for(const f of flakes) if(f.a === a){ ctx.moveTo(f.x + f.r, f.y); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); }
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };
  const set = on => {
    btn.setAttribute("aria-pressed", on); btn.classList.toggle("on", on);
    if(on && !canvas){
      canvas = document.createElement("canvas"); canvas.className = "snow"; canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas); size(); addEventListener("resize", size);
      const n = Math.round(Math.min(160, innerWidth * innerHeight / 9000));
      flakes = Array.from({length: n}, () => flake(false));
      last = performance.now(); raf = requestAnimationFrame(draw);
    } else if(!on && canvas){
      cancelAnimationFrame(raf); removeEventListener("resize", size); canvas.remove(); canvas = null;
    }
  };
  let saved = null; try { saved = localStorage.getItem("snow"); } catch(e){}
  set(saved !== "off");   /* on by default; a visitor who turns it off stays off */
  btn.addEventListener("click", () => { const on = !canvas; set(on); try { localStorage.setItem("snow", on ? "on" : "off"); } catch(e){} });
}

/* Light / dark mode: the button flips it and remembers the choice; until then the site follows the system setting */
(() => {
  const root = document.documentElement, btn = $(".corner .theme");
  const sys = matchMedia("(prefers-color-scheme: dark)");
  const set = (t, smooth) => {
    if(smooth){ root.classList.add("theming"); setTimeout(() => root.classList.remove("theming"), 350); }
    root.dataset.theme = t;
    btn.setAttribute("aria-pressed", t === "dark");
  };
  let saved = null; try { saved = localStorage.getItem("theme"); } catch(e){}
  set(saved || (sys.matches ? "dark" : "light"));
  btn.addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    set(t, true);
    try { localStorage.setItem("theme", t); } catch(e){}
  });
  sys.addEventListener("change", e => { let s = null; try { s = localStorage.getItem("theme"); } catch(_){} if(!s) set(e.matches ? "dark" : "light", true); });
})();

/* Phones: the corner buttons are hidden and the same four appear as a row of icons at the bottom of the menu.
   Snow and light/dark just press their corner button. Music and links open their box inside the menu, under the
   icons (one at a time), and the menu stays open. Tapping anywhere outside the menu closes it and its box. */
{
  const tools = document.createElement("div");
  tools.className = "menu-tools";
  const header = $("#siteHeader"), burger = $("#siteHeader .burger");
  const boxes = [];   /* [button, box] pairs for music and links */
  const closeBoxes = () => boxes.forEach(([b, box]) => { box.hidden = true; b.classList.remove("on"); b.setAttribute("aria-expanded", "false"); });
  const closeMenu = () => { header.classList.remove("navopen"); burger.setAttribute("aria-expanded", false); closeBoxes(); };
  document.querySelectorAll(".corner .cbtn").forEach(real => {
    const b = document.createElement("button");
    b.type = "button"; b.innerHTML = real.innerHTML; b.setAttribute("aria-label", real.getAttribute("aria-label"));
    if(real.classList.contains("theme")) b.classList.add("theme");
    const which = real.getAttribute("aria-controls");
    if(which){
      const box = document.createElement("div");
      box.className = "menu-box menu-" + (which === "sociallinks" ? "links" : "player"); box.hidden = true;
      if(which === "sociallinks") box.innerHTML = socialLinks;
      boxes.push([b, box]);
      b.setAttribute("aria-expanded", "false");
      b.addEventListener("click", e => {
        e.stopPropagation();
        const open = box.hidden;
        closeBoxes();
        if(open){
          if(which === "playlist" && !box.innerHTML) box.innerHTML = `<iframe src="${esc(TIDAL_PLAYLIST)}" allow="encrypted-media; fullscreen; clipboard-write https://embed.tidal.com; web-share" sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" title="Tidal playlist"></iframe>`;
          box.hidden = false; b.classList.add("on"); b.setAttribute("aria-expanded", "true");
        }
      });
      tools.appendChild(b);
      return;
    }
    const sync = () => b.classList.toggle("on", real.classList.contains("on"));
    b.addEventListener("click", e => { e.stopPropagation(); real.click(); sync(); });
    new MutationObserver(sync).observe(real, {attributes:true, attributeFilter:["class"]});
    sync();
    tools.appendChild(b);
  });
  $("#siteNav").append(tools, ...boxes.map(([, box]) => box));
  /* The three-line button opens and closes the menu */
  burger.addEventListener("click", () => {
    if(header.classList.contains("navopen")) closeMenu();
    else { header.classList.add("navopen"); burger.setAttribute("aria-expanded", true); }
  });
  /* Tap anywhere outside the menu: close it (and whatever box was open in it) */
  document.addEventListener("click", e => { if(header.classList.contains("navopen") && !e.target.closest("#siteHeader")) closeMenu(); });
}

/* Hide the header while scrolling down, show it again as soon as you scroll up. */
{
  const header = $("#siteHeader");
  let lastY = scrollY, ticking = false;
  addEventListener("scroll", () => {
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = Math.max(0, scrollY), dy = y - lastY;
      if(y < header.offsetHeight || header.classList.contains("navopen")) header.classList.remove("hide");
      else if(dy > 6) header.classList.add("hide");
      else if(dy < -6) header.classList.remove("hide");
      if(Math.abs(dy) > 6 || y < header.offsetHeight) lastY = y;
      document.querySelectorAll(".corner").forEach(c => c.classList.toggle("hide", header.classList.contains("hide") && !c.querySelector(".pop:not([hidden])")));   /* the corner buttons hide and return with the bar */
      ticking = false;
    });
  }, {passive:true});
}

/* Placeholder tint for tiles without an image */
const tint = i => `linear-gradient(135deg, hsl(${(i*47)%360} 12% 78%), hsl(${(i*47+30)%360} 14% 66%))`;

/* ---------- Photography pages (Digital and 35mm Film) ---------- */
function initGallery(){
  let cur = -1;
  let PHOTOS = [], DATA = {};
  const SETS = {digital:"Digital Photography", film:"35mm Film"};
  const PLACEHOLDER = n => Array.from({length:n}, (_,i) => ({src:"", alt:"Photo " + (i+1), ratio:[3/2,2/3,1,4/5][i%4]}));

  /* Smaller copies made at deploy time (see make_photos_json.py); falls back to the original */
  const big = p => url(p.large || p.src);
  const srcset = p => ["small","medium","large"].filter(k => p[k] && p[k + "W"])
    .map(k => `${url(p[k])} ${p[k + "W"]}w`).join(", ");

  function renderPhotos(){
    const tile = (p,i) => `
    <button class="photo" type="button" data-i="${i}" style="aspect-ratio:${p.ratio || 1.5}" aria-label="Open ${esc(p.alt)}">
      ${p.src ? `<img src="${esc(url(p.medium || p.src))}"${srcset(p) ? ` srcset="${esc(srcset(p))}" sizes="(max-width:560px) 50vw, 34vw"` : ""} alt="${esc(p.alt)}" loading="${i < 6 ? "eager" : "lazy"}" decoding="async">`
              : `<span class="ph" style="aspect-ratio:${p.ratio};background:${tint(i)}"></span>`}
    </button>`;
    /* Masonry: columns of photos at their own shape (nothing cropped). Each photo, newest first,
       goes into whichever column is shortest so far, so the order still reads left to right,
       top to bottom. Three columns, two on phones. */
    const cols = innerWidth <= 560 ? 2 : 3;
    const heights = Array(cols).fill(0), buckets = Array.from({length: cols}, () => []);
    PHOTOS.forEach((p, i) => {
      const c = heights.indexOf(Math.min(...heights));
      buckets[c].push(tile(p, i));
      heights[c] += 1 / (p.ratio || 1.5);
    });
    $("#photoGrid").innerHTML = buckets.map(b => `<div class="pcol">${b.join("")}</div>`).join("");
    $("#photoGrid").dataset.cols = cols;
  }
  function showPhoto(i){
    const opening = cur < 0;
    if(!opening) resetZoom();
    cur = (i + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[cur];
    const stage = $("#vStage");
    /* While the next photo loads, keep the stage its current height so the page doesn't jump */
    if(!opening) stage.style.minHeight = stage.offsetHeight + "px";
    stage.innerHTML = p.src
      ? `<img src="${esc(big(p))}" alt="${esc(p.alt)}">`
      : `<div role="img" aria-label="${esc(p.alt)}" style="aspect-ratio:${p.ratio};height:min(calc(100vh - 120px),calc((100vw - 160px) / ${p.ratio}));background:${tint(cur)}"></div>`;
    $("#viewer").hidden = false;
    document.body.classList.add("viewing");
    const img = stage.querySelector("img");
    const settle = () => { stage.style.minHeight = ""; };
    if(img && !img.complete){ img.addEventListener("load", settle, {once:true}); img.addEventListener("error", settle, {once:true}); }
    else settle();
    /* Fetch the photos either side so next/previous show straight away */
    [cur + 1, cur - 1].forEach(j => {
      const n = PHOTOS[(j + PHOTOS.length) % PHOTOS.length];
      if(n && n.src) new Image().src = big(n);
    });
  }
  function closeViewer(){
    if(cur < 0) return;
    resetZoom();
    const i = cur; cur = -1;
    $("#viewer").hidden = true;
    document.body.classList.remove("viewing");
    /* Leave the page where the photo you were last looking at is */
    const t = document.querySelector('.photo[data-i="' + i + '"]');
    if(t){ const r = t.getBoundingClientRect(); if(r.bottom < 0 || r.top > innerHeight) t.scrollIntoView({block:"center"}); }
  }
  $("#photoGrid").addEventListener("click", e => {
    const b = e.target.closest(".photo"); if(b) showPhoto(+b.dataset.i);
  });
  $("#vPrev").addEventListener("click", () => showPhoto(cur - 1));
  $("#vNext").addEventListener("click", () => showPhoto(cur + 1));
  $("#vClose").addEventListener("click", closeViewer);
  document.addEventListener("keydown", e => {
    if(cur < 0) return;
    if(e.key === "ArrowLeft") showPhoto(cur - 1);
    else if(e.key === "ArrowRight") showPhoto(cur + 1);
    else if(e.key === "Escape"){ if(zoomed()) resetZoom(); else closeViewer(); }
  });


  /* Moving between photos, zooming and closing:
     - Drag (mouse) or swipe (touch) sideways anywhere on the page to move between photos.
     - Click or tap the photo to zoom in there; click again to zoom out. Pinch, or
       Ctrl/trackpad-pinch scroll, to zoom by any amount. While zoomed, drag to look around.
     - A click or tap that isn't on the photo (or a button or link) closes the viewer. */
  const stage = $("#vStage");
  stage.addEventListener("dragstart", e => e.preventDefault());
  let sx = 0, sy = 0, st = 0, dx = 0, moved = false, dragging = false, pid = null, startOn = null;
  const slide = (x, op, ms) => {
    stage.style.transition = ms ? `transform ${ms}ms ease, opacity ${ms}ms ease` : "none";
    stage.style.transform = x ? `translateX(${x}px)` : "";
    stage.style.opacity = op;
  };

  /* ----- Zoom ----- */
  const MAX_ZOOM = 4, TAP_ZOOM = 2.5;
  let z = 1, tx = 0, ty = 0;
  const zImg = () => stage.querySelector("img");
  const zoomed = () => z > 1.01;
  function applyZoom(ms){
    const img = zImg(); if(!img) return;
    /* Keep the photo covering its space: no panning past its edges */
    const w = img.offsetWidth, h = img.offsetHeight;
    const mx = Math.max(0, (w * z - Math.max(w, stage.clientWidth)) / 2), my = Math.max(0, (h * z - h) / 2);
    tx = Math.min(mx, Math.max(-mx, tx)); ty = Math.min(my, Math.max(-my, ty));
    img.style.transition = ms ? `transform ${ms}ms ease` : "none";
    img.style.transform = zoomed() ? `translate(${tx}px,${ty}px) scale(${z})` : "";
    document.body.classList.toggle("zoomed", zoomed());
    /* Swap in the full-size original once zoomed, for extra detail */
    const p = PHOTOS[cur];
    if(zoomed() && p && p.src && img.dataset.full !== "1"){
      img.dataset.full = "1";
      const full = new Image();
      full.onload = () => { if(zImg() === img) img.src = full.src; };
      full.src = url(p.src);
    }
  }
  /* Zoom to z2, keeping the point (px,py) on screen still */
  function zoomAt(z2, px, py, ms){
    const img = zImg(); if(!img) return;
    const r = stage.getBoundingClientRect();   /* the photo sits in the middle of the stage */
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const ux = (px - cx - tx) / z, uy = (py - cy - ty) / z;
    z = Math.min(MAX_ZOOM, Math.max(1, z2));
    tx = px - cx - ux * z; ty = py - cy - uy * z;
    if(!zoomed()){ z = 1; tx = ty = 0; }
    applyZoom(ms);
  }
  function resetZoom(){ z = 1; tx = ty = 0; applyZoom(0); }
  document.addEventListener("wheel", e => {
    if(cur < 0 || !e.ctrlKey || !zImg()) return;   /* Ctrl + scroll, or a trackpad pinch */
    e.preventDefault();
    zoomAt(z * Math.exp(-e.deltaY / 300), e.clientX, e.clientY, 0);
  }, {passive:false});

  /* ----- Pointers: swipe, pan and pinch ----- */
  const pts = new Map();
  let pinch = null, panFrom = null;
  const mid = () => { const [a, b] = [...pts.values()]; return {x:(a.x + b.x) / 2, y:(a.y + b.y) / 2, d:Math.hypot(a.x - b.x, a.y - b.y) || 1}; };
  document.addEventListener("pointerdown", e => {
    if(cur < 0 || (e.pointerType === "mouse" && e.button !== 0)) return;
    if(e.target.closest("button, a, input, #siteHeader")) return;   /* let buttons and links work as normal */
    pts.set(e.pointerId, {x:e.clientX, y:e.clientY});
    if(pts.size === 2 && zImg()){
      /* Second finger down: pinch to zoom instead of swiping */
      if(dragging) slide(0, 1, 0);
      dragging = false; moved = true; panFrom = null;
      const m = mid(); pinch = {z, d:m.d, x:m.x, y:m.y, tx, ty};
      return;
    }
    if(pts.size > 1) return;
    dragging = true; moved = false; pid = e.pointerId; sx = e.clientX; sy = e.clientY; dx = 0; st = performance.now(); startOn = e.target;
    panFrom = zoomed() ? {tx, ty} : null;
    document.body.classList.add("grabbing");
    if(!panFrom) slide(0, 1, 0);
  });
  document.addEventListener("pointermove", e => {
    if(!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, {x:e.clientX, y:e.clientY});
    if(pinch && pts.size === 2){
      const m = mid();
      /* Zoom about where the pinch started, and follow the fingers as they move */
      z = pinch.z; tx = pinch.tx; ty = pinch.ty;
      zoomAt(pinch.z * m.d / pinch.d, pinch.x, pinch.y, 0);
      tx += m.x - pinch.x; ty += m.y - pinch.y; applyZoom(0);
      return;
    }
    if(!dragging || e.pointerId !== pid) return;
    dx = e.clientX - sx;
    if(Math.abs(dx) > 8 || Math.abs(e.clientY - sy) > 8) moved = true;
    if(!moved) return;
    if(panFrom){ tx = panFrom.tx + dx; ty = panFrom.ty + (e.clientY - sy); applyZoom(0); }
    else slide(dx, 1, 0);
  });
  const release = e => {
    if(!pts.delete(e.pointerId)) return;
    if(pinch){
      if(pts.size < 2) pinch = null;
      if(!pts.size && !zoomed()) resetZoom();
      return;
    }
    if(!dragging || e.pointerId !== pid) return;
    dragging = false;
    document.body.classList.remove("grabbing");
    if(panFrom){ panFrom = null; return; }
    if(!moved){ slide(0, 1, 0); return; }   /* a plain click: handled below */
    /* A short drag, or a quick flick, is enough to change photo */
    const fast = Math.abs(dx) > 20 && Math.abs(dx) / Math.max(1, performance.now() - st) > 0.3;
    const far = fast || Math.abs(dx) > Math.min(60, stage.clientWidth * 0.1);
    if(e.type !== "pointerup" || !far || PHOTOS.length < 2){ slide(0, 1, 180); return; }
    const dir = dx < 0 ? 1 : -1;   /* drag left = next photo, drag right = previous */
    slide(-dir * stage.clientWidth * 0.6, 0, 160);
    setTimeout(() => {
      showPhoto(cur + dir);
      slide(dir * 60, 0, 0);
      void stage.offsetWidth;
      slide(0, 1, 180);
    }, 160);
  };
  document.addEventListener("pointerup", release);
  document.addEventListener("pointercancel", release);
  document.addEventListener("click", e => {
    if(cur < 0 || e.target.closest("button, a, input, #siteHeader")) return;
    if(moved){ moved = false; e.preventDefault(); return; }   /* the end of a drag or pinch isn't a click */
    e.preventDefault();
    if(startOn && startOn.closest("#vStage img")){
      /* Clicking the photo zooms in on that spot, or back out */
      if(zoomed()) zoomAt(1, e.clientX, e.clientY, 250);
      else zoomAt(TAP_ZOOM, e.clientX, e.clientY, 250);
      return;
    }
    closeViewer();
  }, true);
  window.addEventListener("resize", () => { if(cur >= 0) applyZoom(0); });
  /* Re-sort into 2 or 3 columns when the window crosses the phone width */
  matchMedia("(max-width:560px)").addEventListener("change", () => { if(PHOTOS.length) renderPhotos(); });

  /* Load the photo list built from Photos/Digital and Photos/Film (see make_photos_json.py) */
  fetch("/photos.json?v=" + Date.now(), {cache: "no-store"})
    .then(r => { if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => { DATA = data; })
    .catch(() => { DATA = {digital:PLACEHOLDER(12), film:PLACEHOLDER(2)}; })   /* grey boxes if the list can't be found */
    .then(() => showSet(setFromHash(), false));

  /* Digital and 35mm Film share one page: the switch under the title flips between them in place */
  function setFromHash(){ return location.hash === "#film" ? "film" : "digital"; }
  function showSet(set, animate){
    if(cur >= 0) closeViewer();
    const name = SETS[set];
    $(".page-title").textContent = name;
    document.title = name + " – " + SITE.name;
    document.querySelectorAll(".switch a").forEach(a => {
      const on = a.dataset.set === set;
      a.classList.toggle("on", on);
      if(on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const grid = $("#photoGrid");
    const swap = () => { PHOTOS = DATA[set] || []; renderPhotos(); grid.classList.remove("fading"); };
    if(animate && grid.innerHTML){ grid.classList.add("fading"); setTimeout(swap, 250); }
    else swap();
  }
  document.querySelectorAll(".switch a").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    const set = a.dataset.set;
    if(set === setFromHash() && $("#photoGrid").innerHTML) return;
    history.replaceState(null, "", set === "film" ? "#film" : location.pathname);
    showSet(set, true);
  }));
  /* Back/forward or a #film link while already on this page */
  addEventListener("hashchange", () => showSet(setFromHash(), true));

}

/* ---------- Videography page ---------- */
/* Pulls the video id out of a YouTube link, or returns "" if it isn't one */
const youtubeId = s => {
  const m = String(s).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : "";
};
const videoPoster = v => v.poster ? encodeURI(v.poster) : (youtubeId(v.src) ? `https://i.ytimg.com/vi/${youtubeId(v.src)}/hqdefault.jpg` : "");

/* Arrow icon used on the black buttons */
const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function initVideos(){
  $("#videoGrid").innerHTML = VIDEOS.map((v,i) => `
    <article class="vitem">
      ${youtubeId(v.src)
        ? `<div class="vmedia"><iframe src="https://www.youtube-nocookie.com/embed/${youtubeId(v.src)}?rel=0" title="${esc(v.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`
        : v.src
        ? `<div class="vmedia"><video controls preload="metadata" playsinline${v.poster ? ` poster="${esc(url(encodeURI(v.poster)))}"` : ""} src="${esc(url(encodeURI(v.src)))}"></video></div>`
        : `<div class="vmedia empty" style="background:${tint(i+5)}">Your video here</div>`}
      <div class="vinfo">
        <h2 class="vtitle">${esc(v.title)}</h2>
        ${v.meta ? `<p class="vmeta">${esc(v.meta)}</p>` : ""}
        ${v.desc ? `<p class="vdesc">${esc(v.desc)}</p>` : ""}
      </div>
    </article>`).join("");
  /* Only one video plays at a time */
  $("#videoGrid").addEventListener("play", e => {
    document.querySelectorAll("#videoGrid video").forEach(v => { if(v !== e.target) v.pause(); });
  }, true);
}

/* ---------- About page ---------- */
function initAbout(){
  $("#aboutPhoto").innerHTML = ABOUT_PHOTO
    ? `<img src="${esc(url(encodeURI(ABOUT_PHOTO)))}" alt="Portrait of ${esc(SITE.name)}">`
    : "Your photo here";
  /* Social links (email, Instagram, YouTube) under the name in the tile */
  $(".about-intro").insertAdjacentHTML("beforeend", `<div class="about-social" aria-label="Social links">${socials}</div>`);
}

/* ---------- Home page: three panels ---------- */
function initHome(){
  const panel = (key, title, line, href, button, img) => `
    <section class="panel" id="panel-${key}">
      <div class="panel-img"${img ? "" : ` style="background:${tint(key.length)}"`}>${img ? `<img src="${esc(img)}" alt="" loading="eager" decoding="async">` : ""}</div>
      <div class="panel-text">
        <h2>${title}</h2>
        <p>${line}</p>
        ${button}
      </div>
    </section>`;
  const vid = VIDEOS[0] && youtubeId(VIDEOS[0].src);
  const videoImg = HOME_PANELS.videography ? url(encodeURI(HOME_PANELS.videography))
    : HOME_VIDEO.mp4 && HOME_VIDEO.poster ? url(encodeURI(HOME_VIDEO.poster))
    : vid ? `https://i.ytimg.com/vi/${vid}/maxresdefault.jpg`
    : VIDEOS[0] && VIDEOS[0].poster ? url(encodeURI(VIDEOS[0].poster)) : "";
  const aboutImg = HOME_PANELS.about || ABOUT_PHOTO;

  $("#homePanels").innerHTML =
    panel("photography", "Photography", "Digital &amp; 35mm Film", "/photography/", `<a class="pill" href="/photography/">Explore ${arrow}</a>`,
          HOME_PANELS.photography ? url(encodeURI(HOME_PANELS.photography)) : "") +
    panel("videography", "Videography", "Short films and video projects.", "/videography/",
          `<a class="pill" href="/videography/">Explore ${arrow}</a>`, videoImg) +
    panel("about", "About", "Photographer and filmmaker from the North East.", "/about/",
          `<a class="pill" href="/about/">Explore ${arrow}</a>`, aboutImg ? url(encodeURI(aboutImg)) : "");

  /* About panel photo stack: the photos fill the panel like the other panels' pictures. When at least half the
     panel is on screen the next two pop in one after another. */
  if(ABOUT_STACK.length){
    const p = $("#panel-about");
    const small = s => s.replace(/(\.[a-z]+)$/i, "-1200$1");
    p.classList.add("stack");
    p.querySelector(".panel-img").innerHTML = ABOUT_STACK.map((s, i) =>
      `<img src="${esc(url(encodeURI(small(s))))}" srcset="${esc(url(encodeURI(small(s))))} 1200w, ${esc(url(encodeURI(s)))} 2400w" sizes="(max-width:560px) 1200px, 100vw" alt=`   /* phones (smaller panel): the 1200px copy is sharp enough */ +
      `"${i ? "" : "Sarah on a pier by the sea, with a dog running towards the camera with a stick"}" decoding="async">`).join("");
    if("IntersectionObserver" in window){
      /* It plays again every time you come back to the panel, resetting once the panel is fully off screen. */
      const io = new IntersectionObserver(es => es.forEach(e => {
        if(e.intersectionRatio >= .5){ p.classList.add("played"); }
        else if(!e.isIntersecting) p.classList.remove("played");
      }), {threshold:[0, .5]});
      io.observe(p);
    } else p.classList.add("played");
    /* Keep Sarah and the dog in the middle of the panel whatever the screen shape: the photos are square and
       lined up with each other, and the pair sit about 60% of the way down them. */
    const centre = () => {
      const w = p.clientWidth, h = p.clientHeight;
      const y = w > h ? Math.min(100, Math.max(0, (.6 * w - h / 2) / (w - h) * 100)) : 50;
      p.querySelectorAll(".panel-img img").forEach(i => i.style.objectPosition = `50% ${y.toFixed(1)}%`);
    };
    centre(); addEventListener("resize", centre);
  }

  /* Cards fade and slide in once the spot where the card sits (not just the top of its panel) has scrolled into view,
     and reset once it has left the screen so it plays again next time. An invisible marker covers the card's area,
     because the card itself is moved aside while hidden. */
  if("IntersectionObserver" in window){
    $("#homePanels").classList.add("anim");
    const io = new IntersectionObserver(es => es.forEach(e => {
      const panel = e.target.parentNode;
      if(e.isIntersecting && e.intersectionRatio >= .75) panel.classList.add("in");
      else if(!e.isIntersecting) panel.classList.remove("in");
    }), {threshold:[0, .75]});
    const marks = [...document.querySelectorAll(".panel")].map(el => {
      const m = document.createElement("div");
      m.className = "card-mark"; m.setAttribute("aria-hidden", "true");
      el.appendChild(m); io.observe(m);
      return m;
    });
    /* Size each marker to run from the top of its card to the bottom of the panel (offsetTop ignores the slide) */
    const fit = () => marks.forEach(m => { const c = m.parentNode.querySelector(".panel-text"); m.style.height = (m.parentNode.clientHeight - c.offsetTop) + "px"; });
    fit(); addEventListener("resize", fit);
  }

  /* The panels sit side by side and you swipe between them, round and round: after About comes Photography again
     (and before Photography, About). To make that seamless the current panel is always kept in the middle of the row:
     once the panels settle, the one at the far end is quietly moved round to the other side, out of sight.
     The panels are slid with CSS transforms, which the browser animates by itself, so a slide stays smooth to the end
     even while the page is busy (e.g. decoding the About photos). Little dots show which one you're on. */
  {
    const row = $("#homePanels"), panels = [...row.querySelectorAll(".panel")];   /* panels: in their proper order */
    panels.forEach((p, i) => p.classList.toggle("card-right", i % 2 === 1));   /* cards alternate left, right, left whatever the order on screen */
    const dom = () => [...row.children].filter(el => el.classList.contains("panel"));   /* panels: in their current order on screen */
    const W = () => row.clientWidth || 1;
    const mid = Math.floor(panels.length / 2);
    row.insertAdjacentHTML("afterend", `<div class="panel-dots" aria-label="Panels">${panels.map(p =>
      `<button type="button" class="dot" aria-label="${esc(p.querySelector("h2").textContent)}"></button>`).join("")}</div>`);
    const dots = [...document.querySelectorAll(".panel-dots .dot")];
    /* Left and right arrow buttons, halfway down the left and right edges of the screen */
    $(".panel-dots").insertAdjacentHTML("afterend", `<button type="button" class="parrow" data-step="-1" aria-label="Previous panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>`);
    $(".panel-dots").insertAdjacentHTML("afterend", `<button type="button" class="parrow" data-step="1" aria-label="Next panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`);

    /* Where the row is: pos = how far it's slid left, in panels (1 = the second panel fills the screen) */
    let pos = mid, moving = false, watch = 0, done = 0;
    /* Where it is on screen right now, mid-slide included */
    const shown = () => {
      if(!moving) return pos;
      const m = new DOMMatrixReadOnly(getComputedStyle(dom()[0]).transform);
      return -m.m41 / W();
    };
    /* The dark bar over the current dot. Between two neighbouring panels its front edge runs ahead to the next dot during
       the first half of the swipe (the two dots merge into one long bar) and its back edge follows in the second half.
       Going round from the last panel to the first, it shrinks away on the last dot and grows back on the first. */
    const bar = document.createElement("span");
    bar.className = "dot-bar"; $(".panel-dots").appendChild(bar);
    const paint = () => {
      const order = dom(), f = Math.max(0, Math.min(order.length - 1, shown()));
      const k = Math.min(Math.floor(f), order.length - 2), q = f - k;
      const a = panels.indexOf(order[k]), b = panels.indexOf(order[k + 1]);
      const cell = dots[0].offsetWidth, x0 = dots[0].offsetLeft + 2, full = cell - 4;   /* the bar sits 2px in from each side of its dot's cell */
      let left, width;
      if(Math.abs(a - b) === 1){
        const lo = Math.min(a, b), t = b > a ? q : 1 - q;
        left = x0 + cell * (lo + Math.max(0, 2 * t - 1));
        width = x0 + cell * (lo + Math.min(1, 2 * t)) + full - left;
        bar.style.opacity = 1;
      } else {
        const i = q < .5 ? a : b, s = q < .5 ? 1 - 2 * q : 2 * q - 1, w = Math.max(8, full * s);
        left = x0 + cell * i + (full - w) / 2; width = w;
        bar.style.opacity = Math.min(1, s * 2 + .2);
      }
      bar.style.left = left + "px"; bar.style.width = width + "px";
      const cur = panels.indexOf(order[Math.round(f)]);
      dots.forEach((d, n) => { if(n === cur) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    };
    /* Put the panels at p, either at once (following a finger) or sliding there */
    const place = (p, slide) => {
      pos = p;
      if(moving !== !!slide){ moving = !!slide; row.classList.toggle("moving", moving); }
      const x = `translate3d(${-p * W()}px,0,0)`;
      dom().forEach(el => { el.style.transform = x; });
      cancelAnimationFrame(watch); clearTimeout(done);
      if(slide){
        const loop = () => { paint(); watch = requestAnimationFrame(loop); };   /* the dots follow the slide */
        watch = requestAnimationFrame(loop);
        done = setTimeout(settle, 600);   /* the slide takes .55s */
      } else paint();
    };
    /* Stop where the panels are on screen right now (when a swipe starts mid-slide) */
    const freeze = () => { if(moving) place(shown(), false); };
    /* Keep the current panel in the middle: move panels round from one end to the other (off screen) and shift the
       position by the same amount, so nothing visibly moves */
    const recentre = () => {
      const k = Math.round(pos);
      if(k === mid) return;
      for(let i = k; i > mid; i--){ row.appendChild(dom()[0]); pos--; }
      for(let i = k; i < mid; i++){ const o = dom(); row.insertBefore(o[o.length - 1], o[0]); pos++; }
      place(pos, false);
    };
    const settle = () => {
      if(!moving) return;
      if(Math.abs(shown() - pos) > .001){ done = setTimeout(settle, 100); return; }   /* the page was busy and the slide started late: let it finish */
      cancelAnimationFrame(watch);
      moving = false; row.classList.remove("moving");
      paint();
      if(!drag) recentre();
    };
    row.addEventListener("transitionend", e => { if(e.target.parentNode === row && e.propertyName === "transform" && Math.abs(shown() - pos) < .001) settle(); });

    /* Start on Photography, with About waiting just before it */
    { const o = dom(); row.insertBefore(o[o.length - 1], o[0]); }
    place(mid, false);
    addEventListener("resize", () => { freeze(); place(Math.round(pos), false); recentre(); });
    let held = 0;
    const hold = () => { held = Date.now(); };
    /* Slide to panel n on screen (n may be past either end: the panels are moved round first) */
    const slideTo = n => {
      hold();
      if(n < 0 || n > dom().length - 1){ freeze(); const p = pos; recentre(); n += pos - p; }
      place(Math.max(0, Math.min(dom().length - 1, n)), true);
    };
    const step = n => { if(!drag) slideTo(Math.round(pos) + n); };   /* from where it's heading, so quick clicks add up */
    const go = el => {
      if(drag) return;
      freeze(); recentre();
      const n = dom().indexOf(el);
      if(n !== Math.round(pos)) slideTo(n);
    };
    dots.forEach((d, i) => d.addEventListener("click", () => go(panels[i])));
    let lastDrag = 0;
    document.querySelectorAll(".parrow").forEach(b => b.addEventListener("click", () => {
      if(Date.now() - lastDrag < 400) return;   /* the end of a swipe that started on the strip isn't a tap */
      step(+b.dataset.step);
    }));
    /* Left and right arrow keys move between panels too */
    addEventListener("keydown", e => {
      if((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.target.closest("input,textarea,iframe")) return;
      step(e.key === "ArrowRight" ? 1 : -1);
    });
    /* Swiping (finger), dragging (mouse) or a sideways trackpad swipe: the panels follow your finger or mouse, and on
       release slide on to the next or previous panel if you moved about a fifth of the screen or flicked quickly,
       otherwise slide back. */
    let drag = null, dragged = false;
    const start = (x, id) => {
      freeze(); recentre();
      drag = {x, last: x, from: pos, id, pts: [[x, performance.now()]]};
      dragged = false; hold();
    };
    const follow = x => {
      const dx = x - drag.x;
      drag.last = x;
      drag.pts.push([x, performance.now()]); if(drag.pts.length > 6) drag.pts.shift();
      if(!dragged && Math.abs(dx) < 10) return;
      if(!dragged){ dragged = true; row.classList.add("dragging"); }
      place(Math.max(0, Math.min(dom().length - 1, drag.from - dx / W())), false);
      hold();
    };
    const letGo = x => {
      const d = drag; drag = null;
      row.classList.remove("dragging");
      if(!dragged){ recentre(); return; }
      lastDrag = Date.now();
      const dx = x - d.x;
      /* How fast it was moving just before you let go (pixels per millisecond) */
      const [p0] = d.pts, v = (x - p0[0]) / Math.max(1, performance.now() - p0[1]);
      const far = Math.abs(dx) > W() * .2 || (Math.abs(v) > .45 && Math.abs(dx) > 30 && Math.sign(v) === Math.sign(dx));
      const k = Math.round(d.from);
      slideTo(Math.max(0, Math.min(dom().length - 1, k + (far ? (dx < 0 ? 1 : -1) : 0))));
    };
    /* Mouse */
    row.addEventListener("pointerdown", e => {
      if(e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("a,button")) return;
      start(e.clientX, e.pointerId);
    });
    addEventListener("pointermove", e => { if(drag && e.pointerId === drag.id) follow(e.clientX); });
    addEventListener("pointerup", e => { if(drag && e.pointerId === drag.id) letGo(e.clientX); });
    /* If the browser interrupts the drag (it starts dragging a picture or text, the mouse is let go outside the
       window, or the window loses focus), finish it from where the mouse last was, so the panels never get stuck
       partway */
    addEventListener("pointercancel", e => { if(drag && e.pointerId === drag.id) letGo(drag.last); });
    addEventListener("blur", () => { if(drag && drag.id !== "touch") letGo(drag.last); });
    row.addEventListener("dragstart", e => e.preventDefault());
    /* Trackpad: a sideways two-finger swipe works like a drag. It ends once the swipe stops; the trackpad's own
       coasting afterwards is ignored, so one swipe moves one panel. */
    let wx = 0, wEnd = 0, wQuiet = 0;
    row.addEventListener("wheel", e => {
      if(Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();   /* no browser back/forward swipe either */
      const now = Date.now();
      if(!drag && now - wQuiet < 250){ wQuiet = now; return; }   /* coasting after a swipe */
      if(!drag){ start(0, "wheel"); wx = 0; }
      if(drag.id !== "wheel") return;
      wx -= e.deltaX * (e.deltaMode === 1 ? 16 : 1);
      follow(wx);
      clearTimeout(wEnd);
      wEnd = setTimeout(() => { if(drag && drag.id === "wheel"){ letGo(drag.last); wQuiet = Date.now(); } }, 120);
      /* far enough: move on now rather than waiting for the swipe to stop */
      if(Math.abs(wx) > W() * .2){ clearTimeout(wEnd); letGo(wx); wQuiet = now; }
    }, {passive:false});
    /* Finger: each swipe picks one direction as soon as it starts moving and keeps it to the end. Mostly sideways
       slides the panels and stops the page scrolling; mostly up or down scrolls the page and leaves the panels alone. */
    let axis = "", t0 = null;
    const swipeAreas = [row, ...document.querySelectorAll(".parrow")];   /* a swipe can start on the edge strips too */
    swipeAreas.forEach(el => el.addEventListener("touchstart", e => {
      if(e.touches.length !== 1 || e.target.closest(".dot")){ axis = "skip"; return; }
      t0 = {x: e.touches[0].clientX, y: e.touches[0].clientY}; axis = "";
    }, {passive:true}));
    swipeAreas.forEach(el => el.addEventListener("touchmove", e => {
      if(axis === "skip" || axis === "y" || !t0) return;
      const t = e.touches[0], dx = t.clientX - t0.x, dy = t.clientY - t0.y;
      if(!axis){
        if(Math.hypot(dx, dy) < 6) return;   /* wait for a few pixels of movement to tell which way */
        axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if(axis === "y") return;
        start(t0.x, "touch");
      }
      if(e.cancelable) e.preventDefault();   /* sliding: the page doesn't scroll up or down at the same time */
      follow(t.clientX);
    }, {passive:false}));
    const touchEnd = e => {
      if(axis === "x" && drag && drag.id === "touch") letGo(e.type === "touchcancel" ? drag.last : e.changedTouches[0].clientX);
      axis = ""; t0 = null;
    };
    swipeAreas.forEach(el => { el.addEventListener("touchend", touchEnd); el.addEventListener("touchcancel", touchEnd); });
    /* A drag isn't a click: don't open anything when the mouse is let go after dragging */
    row.addEventListener("click", e => { if(dragged){ e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
    /* They also move on to the next panel by themselves every 6 seconds, round and round.
       Touching or dragging them pauses that for a while, so it never fights your swipe. */
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
      let seen = true;
      ["touchstart", "wheel"].forEach(t => row.addEventListener(t, hold, {passive:true}));
      dots.forEach(d => d.addEventListener("click", hold));
      if("IntersectionObserver" in window) new IntersectionObserver(([e]) => { seen = e.intersectionRatio > .6; }, {threshold:[0, .6, 1]}).observe(row);
      setInterval(() => {
        if(document.hidden || !seen || drag || Date.now() - held < 10000) return;
        step(1); held = 0;
      }, 6000);
    }
  }

  /* Photography panel: a slideshow of the landscape photos on the Digital and 35mm Film pages, in random order,
     unless one fixed picture is set above */
  if(!HOME_PANELS.photography){
    fetch("/photos.json?v=" + Date.now(), {cache:"no-store"}).then(r => r.json()).then(d => {
      /* Landscape photos only: portrait and square ones crop badly in the wide panel */
      const box = $("#panel-photography .panel-img");
      const panel = box.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, matchMedia("(max-width:560px)").matches ? 1.5 : 2);   /* phones: the lighter 2000px copies are plenty */
      /* How many of the photo's own pixels land on each pixel of the panel once it fills it */
      const sharpness = p => {
        const w = p.w || p.largeW || 2000, h = p.h || w / (p.ratio || 1.5);
        return Math.min(w / panel.width, h / panel.height);
      };
      /* Landscape photos only (portrait and square ones crop badly), no panoramas (most of them would be cut off),
         and only photos with enough pixels to fill the panel without looking soft or pixelated */
      const landscape = [...(d.digital || []), ...(d.film || [])].filter(p => (p.ratio || 0) >= 1.2 && p.ratio <= 2.4);
      let list = landscape.filter(p => sharpness(p) >= dpr * .75);
      if(list.length < 3) list = landscape.sort((a, b) => sharpness(b) - sharpness(a)).slice(0, 5);   /* very big screen: use the sharpest few */
      /* Shuffle into a new random order on every visit */
      for(let i = list.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
      if(!list.length) return;
      box.style.background = "";
      /* The 2000px copy when it's enough for this screen, otherwise the full-size original */
      const bigEnough = p => p.large && Math.min((p.largeW || 0) / panel.width, (p.largeW || 0) / (p.ratio || 1.5) / panel.height) >= dpr;
      const src = p => esc(url(bigEnough(p) ? p.large : p.src));
      box.innerHTML = list.map((p,i) => `<img class="slide" ${i ? "data-src" : "src"}="${src(p)}" alt="" decoding="async">`).join("");
      const slides = [...box.querySelectorAll(".slide")];
      const load = img => { if(img && img.dataset.src){ img.src = img.dataset.src; delete img.dataset.src; } };
      load(slides[1]);
      slides[0].classList.add("on");
      if(slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let n = 0, seen = true;
      /* Only change photo while the panel is on screen (no decoding big photos while you're looking elsewhere) */
      if("IntersectionObserver" in window) new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(box);
      setInterval(() => {
        if(document.hidden || !seen) return;
        const next = slides[(n + 1) % slides.length];
        if(!next.complete || !next.naturalWidth) return;   /* wait until the next photo has loaded */
        slides[n].classList.remove("on");
        n = (n + 1) % slides.length;
        next.classList.add("on");
        load(slides[(n + 1) % slides.length]);   /* fetch the one after while this one shows */
      }, 10000);   /* each photo shows for about 10 seconds */
    }).catch(() => {});
  }
  /* Videography panel: a silent looping clip. People who ask for less motion get its still poster instead. */
  if(HOME_VIDEO.mp4 && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    const box = $("#panel-videography .panel-img");
    const poster = HOME_VIDEO.poster ? url(encodeURI(HOME_VIDEO.poster)) : "";
    const v = document.createElement("video");
    v.muted = v.defaultMuted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
    v.preload = "auto"; if(poster) v.poster = poster;
    /* mp4 first: phones decode it in hardware (Safari would otherwise pick the webm and decode it the slow way).
       Phones get a portrait (3:4) cut of the clip to suit their tall panel. */
    const phoneClip = HOME_VIDEO.phone && matchMedia("(max-width:560px)").matches;
    v.innerHTML = `<source src="${esc(url(encodeURI(phoneClip ? HOME_VIDEO.phone : HOME_VIDEO.mp4)))}" type="video/mp4">` +
                  (HOME_VIDEO.webm && !phoneClip ? `<source src="${esc(url(encodeURI(HOME_VIDEO.webm)))}" type="video/webm">` : "");
    /* Keep the picture underneath until the clip is actually playing, so a blocked or failed video still shows something */
    v.addEventListener("playing", () => v.classList.add("on"), {once:true});
    box.style.background = "";
    box.appendChild(v);
    /* Only play while the panel is on screen */
    new IntersectionObserver(([e]) => { if(e.isIntersecting) v.play().catch(() => {}); else v.pause(); }).observe(box);
  }
  /* YouTube has no large thumbnail for some videos: fall back to the standard one */
  const vimg = $("#panel-videography img");
  if(vimg && vid) vimg.addEventListener("error", () => { vimg.src = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`; }, {once:true});
}

if(PAGE === "home") initHome();
else if(isPhoto) initGallery();
else if(PAGE === "videography") initVideos();
else if(PAGE === "about") initAbout();
