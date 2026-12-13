/* ============ EDIT THIS SECTION ============ */
const SITE = {
  name: "Sarah Hartman",
  email: "hello@yourname.com",
  instagram: "https://instagram.com/yourhandle",
  youtube: "https://youtube.com/@yourchannel"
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

/* Pictures for the three boxes on the home page (path or URL).
   Leave one as "" and the home page uses your newest photo from that section. */
const HOME_COVERS = {digital:"", film:"", videography:""};
/* ============ END EDIT SECTION ============ */

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* Turns "Photos/x.jpg" into "/Photos/x.jpg" so it works from any page */
const url = s => /^(https?:)?\//.test(s) ? s : "/" + s;
const PAGE = document.body.dataset.page;   /* home | digital | film | videography | about */

/* Old #hash links (e.g. /#film) now go to the clean pages */
const OLD = {digital:"/digital/", film:"/film/", videography:"/videography/", about:"/about/"};
const oldHash = location.hash.slice(1);
if(OLD[oldHash] && OLD[oldHash] !== location.pathname) location.replace(OLD[oldHash]);

/* ---------- Header (same on every page) ---------- */
const icons = {
  instagram:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
  youtube:'<svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/></svg>',
  email:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>'
};
const socials = [
  ["Email", "mailto:" + SITE.email, icons.email, false],
  ["Instagram", SITE.instagram, icons.instagram, true],
  ["YouTube", SITE.youtube, icons.youtube, true]
].map(([l,h,i,ext]) => `<a href="${esc(h)}" aria-label="${l}" title="${l}"${ext?' target="_blank" rel="noopener"':''}>${i}</a>`).join("");

const isPhoto = PAGE === "digital" || PAGE === "film";
const cls = on => on ? ' on" aria-current="page' : '';
$("#siteHeader").innerHTML = `
  <div class="brand">
    <div class="namerow">
      <h1 class="name"><a href="/">${esc(SITE.name)}</a></h1>
      <div class="social" aria-label="Social links">${socials}</div>
    </div>
  </div>
  <div class="right">
    <button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="siteNav"><span></span><span></span><span></span></button>
    <nav class="tabs" id="siteNav" aria-label="Portfolio sections">
      <a class="tab${cls(PAGE === "home")}" href="/">Home</a>
      <div class="dd${isPhoto ? " open" : ""}">
        <a class="tab${cls(isPhoto)}" href="/digital/">Photography</a>
        <div class="menu">
          <a class="${PAGE === "digital" ? "on" : ""}" href="/digital/">Digital</a>
          <a class="${PAGE === "film" ? "on" : ""}" href="/film/">35mm Film</a>
        </div>
      </div>
      <a class="tab${cls(PAGE === "videography")}" href="/videography/">Videography</a>
      <a class="tab${cls(PAGE === "about")}" href="/about/">About</a>
    </nav>
  </div>`;

/* Mobile: the three-line button opens and closes the menu */
$("#siteHeader .burger").addEventListener("click", e => {
  const open = $("#siteHeader").classList.toggle("navopen");
  e.currentTarget.setAttribute("aria-expanded", open);
});

/* Hide the header while scrolling down, show it again as soon as you scroll up */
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
      ticking = false;
    });
  }, {passive:true});
}

/* Placeholder tint for tiles without an image */
const tint = i => `linear-gradient(135deg, hsl(${(i*47)%360} 12% 78%), hsl(${(i*47+30)%360} 14% 66%))`;

/* ---------- Photography pages (Digital and 35mm Film) ---------- */
function initGallery(){
  let cur = -1;
  let PHOTOS = [];
  const PLACEHOLDER = n => Array.from({length:n}, (_,i) => ({src:"", alt:"Photo " + (i+1), ratio:[3/2,2/3,1,4/5][i%4]}));

  /* Smaller copies made at deploy time (see make_photos_json.py); falls back to the original */
  const big = p => url(p.large || p.src);
  const srcset = p => ["small","medium","large"].filter(k => p[k] && p[k + "W"])
    .map(k => `${url(p[k])} ${p[k + "W"]}w`).join(", ");

  function renderPhotos(){
    $("#photoGrid").innerHTML = PHOTOS.map((p,i) => `
    <button class="photo" type="button" data-i="${i}" data-r="${p.ratio || 1.5}" aria-label="Open ${esc(p.alt)}">
      ${p.src ? `<img src="${esc(url(p.medium || p.src))}"${srcset(p) ? ` srcset="${esc(srcset(p))}" sizes="(max-width:600px) 50vw, 33vw"` : ""} alt="${esc(p.alt)}" loading="${i < 6 ? "eager" : "lazy"}" decoding="async">`
              : `<span class="ph" style="aspect-ratio:${p.ratio};background:${tint(i)}"></span>`}
    </button>`).join("");
    layoutPhotos();
  }
  function showPhoto(i){
    const opening = cur < 0;
    cur = (i + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[cur];
    const stage = $("#vStage");
    /* While the next photo loads, keep the stage its current height so the page doesn't jump */
    if(!opening) stage.style.minHeight = stage.offsetHeight + "px";
    stage.innerHTML = p.src
      ? `<img src="${esc(big(p))}" alt="${esc(p.alt)}">`
      : `<div role="img" aria-label="${esc(p.alt)}" style="aspect-ratio:${p.ratio};height:min(calc(100vh - 220px),calc((100vw - 160px) / ${p.ratio}));background:${tint(cur)}"></div>`;
    $("#photoGrid").hidden = true;
    $("#viewer").hidden = false;
    const img = stage.querySelector("img");
    const settle = () => { stage.style.minHeight = ""; };
    if(img && !img.complete){ img.addEventListener("load", settle, {once:true}); img.addEventListener("error", settle, {once:true}); }
    else settle();
    /* Only jump to the top when the viewer first opens; moving between photos keeps your scroll position */
    if(opening) window.scrollTo(0,0);
    /* Fetch the photos either side so next/previous show straight away */
    [cur + 1, cur - 1].forEach(j => {
      const n = PHOTOS[(j + PHOTOS.length) % PHOTOS.length];
      if(n && n.src) new Image().src = big(n);
    });
  }
  function closeViewer(){
    if(cur < 0) return;
    const i = cur; cur = -1;
    $("#viewer").hidden = true;
    $("#photoGrid").hidden = false;
    const t = document.querySelector('.photo[data-i="' + i + '"]');
    if(t) t.scrollIntoView({block:"center"});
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
    else if(e.key === "Escape") closeViewer();
  });

  /* Lay photos out in even rows (at most 3 per row), newest first, left to right */
  function layoutPhotos(){
    const grid = $("#photoGrid");
    const W = grid.clientWidth;
    if(grid.hidden || !W) return;
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
    const target = W < 600 ? 130 : Math.min(320, Math.max(180, window.innerWidth * 0.22));
    let row = [], sum = 0;
    const flush = last => {
      let h = (W - gap * (row.length - 1)) / sum;
      if(last && h > target) h = target;
      row.forEach(el => {
        const r = +el.dataset.r;
        el.style.height = h + "px";
        el.style.width = Math.floor(r * h) + "px";
        const img = el.querySelector("img[srcset]");
        if(img) img.sizes = Math.ceil(r * h) + "px";   /* lets the browser pick the right-sized copy */
      });
      row = []; sum = 0;
    };
    [...grid.children].forEach(el => {
      row.push(el); sum += +el.dataset.r;
      if(row.length === 3 || (W - gap * (row.length - 1)) / sum <= target) flush(false);
    });
    if(row.length) flush(true);
  }
  new ResizeObserver(layoutPhotos).observe($("#photoGrid"));

  /* Drag (mouse) or swipe (touch) the photo to move between photos */
  const stage = $("#vStage");
  stage.style.touchAction = "pan-y";
  stage.style.cursor = "grab";
  stage.addEventListener("dragstart", e => e.preventDefault());
  let sx = 0, dx = 0, dragging = false, pid = null;
  const slide = (x, op, ms) => {
    stage.style.transition = ms ? `transform ${ms}ms ease, opacity ${ms}ms ease` : "none";
    stage.style.transform = x ? `translateX(${x}px)` : "";
    stage.style.opacity = op;
  };
  stage.addEventListener("pointerdown", e => {
    if(cur < 0 || (e.pointerType === "mouse" && e.button !== 0)) return;
    dragging = true; pid = e.pointerId; sx = e.clientX; dx = 0;
    stage.setPointerCapture(pid);
    stage.style.cursor = "grabbing";
    slide(0, 1, 0);
  });
  stage.addEventListener("pointermove", e => {
    if(!dragging || e.pointerId !== pid) return;
    dx = e.clientX - sx;
    slide(dx, 1, 0);
  });
  const release = e => {
    if(!dragging || e.pointerId !== pid) return;
    dragging = false;
    stage.style.cursor = "grab";
    const far = Math.abs(dx) > Math.min(100, stage.clientWidth * 0.15);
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
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);

  /* Load the photo list built from Photos/Digital and Photos/Film (see make_photos_json.py) */
  fetch("/photos.json?v=" + Date.now(), {cache: "no-store"})
    .then(r => { if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => { PHOTOS = data[PAGE] || []; })
    .catch(() => { PHOTOS = PLACEHOLDER(PAGE === "film" ? 2 : 12); })   /* grey boxes if the list can't be found */
    .then(renderPhotos);
}

/* ---------- Videography page ---------- */
/* Pulls the video id out of a YouTube link, or returns "" if it isn't one */
const youtubeId = s => {
  const m = String(s).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : "";
};
const videoPoster = v => v.poster ? encodeURI(v.poster) : (youtubeId(v.src) ? `https://i.ytimg.com/vi/${youtubeId(v.src)}/hqdefault.jpg` : "");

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

/* ---------- Home page ---------- */
function initHome(){
  const SECTIONS = [
    {key:"digital", label:"Digital", href:"/digital/"},
    {key:"film", label:"35mm Film", href:"/film/"},
    {key:"videography", label:"Videography", href:"/videography/"}
  ];
  const draw = covers => {
    $("#homeGrid").innerHTML = SECTIONS.map((c,i) => `
      <a class="card" href="${c.href}">
        <span class="cover" style="${covers[c.key] ? "" : "background:" + tint(i+2)}">${covers[c.key] ? `<img src="${esc(url(covers[c.key]))}" alt="">` : ""}</span>
        <h2>${c.label}</h2>
      </a>`).join("");
  };
  const chosen = {};
  for(const k in HOME_COVERS) if(HOME_COVERS[k]) chosen[k] = encodeURI(HOME_COVERS[k]);
  const poster = VIDEOS.map(videoPoster).find(Boolean);
  const fromVideos = poster ? {videography: poster} : {};
  fetch("/photos.json?v=" + Date.now(), {cache: "no-store"})
    .then(r => { if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => {
      const first = k => d[k] && d[k][0] && (d[k][0].medium || d[k][0].src);
      return {digital: first("digital"), film: first("film")};
    })
    .catch(() => ({}))
    .then(auto => draw({...fromVideos, ...auto, ...chosen}));
}

/* ---------- About page ---------- */
function initAbout(){
  $("#aboutPhoto").innerHTML = ABOUT_PHOTO
    ? `<img src="${esc(url(encodeURI(ABOUT_PHOTO)))}" alt="Portrait of ${esc(SITE.name)}">`
    : "Your photo here";
}

if(isPhoto) initGallery();
else if(PAGE === "videography") initVideos();
else if(PAGE === "about") initAbout();
else if(PAGE === "home") initHome();
