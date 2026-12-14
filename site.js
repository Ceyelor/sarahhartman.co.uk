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

/* A short silent clip that loops on the home page Videography panel (instead of a picture).
   mp4 is needed; webm (smaller) and poster (shown while it loads) are optional. Set mp4 to "" to go back to the picture. */
const HOME_VIDEO = {mp4:"Videos/Home/montage-loop.mp4", webm:"Videos/Home/montage-loop.webm", poster:"Videos/Home/montage-loop.jpg"};

/* Little decorations scattered in the empty white space around the pages.
   "marks": tiny viewfinder-style marks (dot clusters, + signs, exposure numbers). "glyphs": faint outline camera/film/vinyl icons that drift slowly.
   "" turns them off. */
const DECOR = "marks";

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

const isPhoto = PAGE === "photography";
const cls = on => on ? ' on" aria-current="page' : '';
/* Footer on every page */
$("main").insertAdjacentHTML("afterend", `<footer class="site-footer">©2026 — All rights reserved. Sarah Hartman</footer>`);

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

/* Mobile: the three-line button opens and closes the menu */
$("#siteHeader .burger").addEventListener("click", e => {
  const open = $("#siteHeader").classList.toggle("navopen");
  e.currentTarget.setAttribute("aria-expanded", open);
});

/* Hide the header while scrolling down, show it again as soon as you scroll up.
   On the home page, scrolled to the top, the bar is wide (spans the panels) and shrinks as you scroll. */
{
  const header = $("#siteHeader");
  let lastY = scrollY, ticking = false;
  const wideNow = () => PAGE === "home" && scrollY < 10;
  /* Moving between pages: start the bar at the width it had on the last page, then let it ease to this page's width,
     so going from the home page to Photography (or back) shrinks or grows smoothly instead of snapping */
  let before = null;
  try { before = sessionStorage.getItem("barWide"); } catch(e){}
  if(before !== null && (before === "1") !== wideNow()){
    header.style.transition = "none";   /* jump straight to the starting width... */
    header.classList.toggle("wide", before === "1");
    void header.offsetWidth;
    header.style.transition = "";        /* ...then animate from there */
    requestAnimationFrame(() => requestAnimationFrame(() => header.classList.toggle("wide", wideNow())));
  } else header.classList.toggle("wide", wideNow());
  const remember = () => { try { sessionStorage.setItem("barWide", header.classList.contains("wide") ? "1" : "0"); } catch(e){} };
  addEventListener("pagehide", remember);
  document.addEventListener("click", e => { if(e.target.closest("a[href^='/']")) remember(); });
  addEventListener("scroll", () => {
    if(ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = Math.max(0, scrollY), dy = y - lastY;
      header.classList.toggle("wide", PAGE === "home" && y < 10);
      /* On the home page wait a little longer before hiding, so the shrink can be seen */
      if(y < (PAGE === "home" ? 240 : header.offsetHeight) || header.classList.contains("navopen")) header.classList.remove("hide");
      else if(dy > 6) header.classList.add("hide");
      else if(dy < -6) header.classList.remove("hide");
      if(Math.abs(dy) > 6 || y < header.offsetHeight) lastY = y;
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

  /* Phones: tapping anywhere on a panel opens it, not just the arrow */
  document.querySelectorAll(".panel").forEach(el => el.addEventListener("click", e => {
    const a = el.querySelector(".pill");
    if(a && !e.target.closest("a") && matchMedia("(max-width:560px)").matches) location.href = a.href;
  }));

  /* Photography panel: a slideshow of the landscape photos on the Digital and 35mm Film pages, in random order,
     unless one fixed picture is set above */
  if(!HOME_PANELS.photography){
    fetch("/photos.json?v=" + Date.now(), {cache:"no-store"}).then(r => r.json()).then(d => {
      /* Landscape photos only: portrait and square ones crop badly in the wide panel */
      const box = $("#panel-photography .panel-img");
      const panel = box.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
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
      let n = 0;
      setInterval(() => {
        if(document.hidden) return;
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
    v.innerHTML = (HOME_VIDEO.webm ? `<source src="${esc(url(encodeURI(HOME_VIDEO.webm)))}" type="video/webm">` : "") +
                  `<source src="${esc(url(encodeURI(HOME_VIDEO.mp4)))}" type="video/mp4">`;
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

/* ---------- Decorations in the empty space ---------- */
function initDecor(style){
  if(!style) return;
  const layer = document.createElement("div");
  layer.className = "decor decor-" + style;
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Thin outline icons on a 24px grid */
  const G = {
    camera:'<rect x="3.5" y="7.5" width="17" height="11" rx="2"/><path d="M8.5 7.5l1.5-2.5h4l1.5 2.5"/><circle cx="12" cy="13" r="3.25"/><circle cx="17.25" cy="10" r=".4" fill="currentColor"/>',
    aperture:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5l3 7M20.1 9.4l-7.4.9M17.3 18.6l-4.4-6M6.7 18.6l2.9-6.8M3.9 9.4l6.6 3.6"/>',
    vinyl:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="12" r=".5" fill="currentColor"/>',
    film:'<rect x="6.5" y="2.5" width="11" height="19"/><path d="M9.5 6.5h5v11h-5z"/><path d="M8 4.5v0M8 8.5v0M8 12.5v0M8 16.5v0M8 20v0M16 4.5v0M16 8.5v0M16 12.5v0M16 16.5v0M16 20v0" stroke-linecap="round" stroke-width="1.4"/>',
    canister:'<rect x="6.5" y="6.5" width="10" height="13" rx="1.5"/><path d="M9.5 6.5v-2h4v2M16.5 10.5h4v5h-4"/>',
    play:'<circle cx="12" cy="12" r="8.5"/><path d="M10.25 8.75v6.5l5-3.25z"/>',
    spark:'<path d="M12 4v16M4 12h16M7 7l10 10M17 7L7 17" stroke-width=".8"/>'
  };
  const LABELS = ["f/1.8","1/250","ISO 400","35MM","24×36","f/8","1/60","ISO 100","No. 12","24A →","f/2.8","1/1000","200","1/125"];
  /* A random number generator that gives the same scatter every visit to the same page */
  let seed = [...(PAGE + style)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7);
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];

  function makeItem(){
    if(style === "glyphs"){
      const k = pick(Object.keys(G)), size = Math.round(26 + rnd() * 12);
      const spin = !still && (k === "vinyl" || k === "aperture") ? ` spin` : "";
      return {w:size, h:size, html:`<span class="dg${spin}" style="--d:${(-rnd()*12).toFixed(1)}s;--t:${(9+rnd()*7).toFixed(1)}s;--r:${Math.round(rnd()*30-15)}deg"><svg viewBox="0 0 24 24" width="${size}" height="${size}">${G[k]}</svg></span>`};
    }
    const r = rnd();
    if(r < .35){ const c = 3 + Math.floor(rnd()*4), rows = 2 + Math.floor(rnd()*3);
      return {w:c*8, h:rows*8, html:`<span class="dm-dots" style="width:${c*8}px;height:${rows*8}px"></span>`}; }
    if(r < .65) return {w:13, h:13, html:`<span class="dm-plus"></span>`};
    const t = pick(LABELS); return {w:t.length*7+4, h:12, html:`<span class="dm-label">${t}</span>`};
  }

  function layout(){
    const W = document.documentElement.clientWidth, H = document.documentElement.scrollHeight;
    const phone = W <= 560, pad = phone ? 14 : 28;
    /* Keep clear of everything on the page */
    const avoid = [...document.querySelectorAll(".page-title,.switch,.photos,.about-head,.about-text p,.about-links,.vmedia,.vinfo,.panel,.site-footer")]
      .map(el => el.getBoundingClientRect()).filter(r => r.width && r.height)
      .map(r => ({l:r.left - pad, t:r.top + scrollY - pad, r:r.right + pad, b:r.bottom + scrollY + pad}));
    avoid.push({l:0, t:0, r:W, b:84});   /* the top bar */
    const foot = document.querySelector(".site-footer");
    const bottom = foot ? foot.getBoundingClientRect().bottom + scrollY : H;   /* nothing below the footer */
    const placed = [], spacing = phone ? 70 : 130, out = [];
    const want = Math.min(phone ? 14 : 40, Math.round(W * bottom / (phone ? 30000 : 60000)));
    for(let tries = 0; tries < 900 && out.length < want; tries++){
      const it = makeItem();
      const x = 8 + rnd() * (W - it.w - 16), y = 90 + rnd() * (bottom - it.h - 100);
      const box = {l:x, t:y, r:x + it.w, b:y + it.h};
      if(avoid.some(a => box.l < a.r && box.r > a.l && box.t < a.b && box.b > a.t)) continue;
      if(placed.some(p => Math.hypot(p.x - x, p.y - y) < spacing)) continue;
      placed.push({x, y});
      out.push(`<i style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px">${it.html}</i>`);
    }
    layer.style.height = H + "px";
    layer.innerHTML = out.join("");
  }
  let timer, lastKey = "";
  const relayout = () => { clearTimeout(timer); timer = setTimeout(() => {
    const key = document.documentElement.clientWidth + "x" + document.documentElement.scrollHeight;
    if(key !== lastKey){ lastKey = key; seed = [...(PAGE + style)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7); layer.style.height = "0"; layout(); lastKey = document.documentElement.clientWidth + "x" + document.documentElement.scrollHeight; }
  }, 200); };
  new ResizeObserver(relayout).observe(document.body);
  addEventListener("load", relayout);
  relayout();
}

if(PAGE === "home") initHome();
else if(isPhoto) initGallery();
else if(PAGE === "videography") initVideos();
else if(PAGE === "about") initAbout();
initDecor(new URLSearchParams(location.search).get("decor") ?? DECOR);
