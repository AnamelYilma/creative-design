const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const NAMES = ["C", "C sharp", "D", "D sharp", "E", "F", "F sharp", "G", "G sharp", "A", "A sharp", "B"];
const BLACK = new Set([1, 3, 6, 8, 10]);
const isBlack = (midi) => BLACK.has(midi % 12);

/* Sound */
let audio, wave, out;
function wakeAudio() {
  if (!audio) {
    audio = new AudioContext();
    out = new DynamicsCompressorNode(audio);
    out.connect(audio.destination);
    wave = audio.createPeriodicWave(new Float32Array(8), Float32Array.of(0, 1, 0.5, 0.26, 0.16, 0.09, 0.05, 0.03));
  }
  audio.resume();
}
// A note is two strings. `gap` is how many hertz the second one is off, which is what makes a sour note beat.
function sound(hz, gap = 0, length = 1.8, pure = false) {
  if (!audio) return;
  const t = audio.currentTime;
  const amp = new GainNode(audio, { gain: 0 });
  amp.gain.linearRampToValueAtTime(0.2, t + 0.006);
  amp.gain.exponentialRampToValueAtTime(0.0008, t + length);
  amp.connect(out);
  for (const f of [hz, hz + gap]) {
    const o = new OscillatorNode(audio, { frequency: f });
    if (!pure) o.setPeriodicWave(wave);
    o.connect(amp); o.start(t); o.stop(t + length);
  }
}
const hertz = (midi) => 440 * 2 ** ((midi - 69) / 12);

/* 1. The piano. Each sour note bends one letter of the headline. */
const sour = new Map([[60, { gap: 8, letter: 2 }], [64, { gap: -7, letter: 7 }], [67, { gap: 9, letter: 10 }]]);
const title = $("title"), letters = [];
for (const word of ["I", "tune", "pianos"]) {
  const w = document.createElement("span");
  w.className = "word"; w.setAttribute("aria-hidden", "true");
  for (const c of word) { const s = document.createElement("span"); s.textContent = c; w.append(s); letters.push(s); }
  title.append(w, " ");
}
const bendLetter = ({ gap, letter }) => { letters[letter].style.transform = gap ? `translateY(${Math.abs(gap) * 0.012}em) rotate(${gap * 2.4}deg)` : ""; };
sour.forEach(bendLetter);

const strings = new Map();
let current = null, left = sour.size;

function build() {
  const { clientWidth: W, clientHeight: H } = $("stage");
  const count = Math.max(8, Math.min(24, Math.round(W / 62))), first = count >= 15 ? 48 : 60, kw = W / count;
  strings.clear();
  let x = 0, front = "", keys = "";
  const list = [];
  for (let midi = first, n = 0; n < count || isBlack(midi) && n < count; midi++) {
    if (isBlack(midi)) list.push([midi, x]);
    else { list.push([midi, x + kw / 2]); x += kw; n++; }
  }
  const strike = H - 14;
  list.forEach(([midi, at], i) => {
    const bass = midi < 60, bad = sour.get(midi)?.gap, black = isBlack(midi);
    const s = { midi, x1: at + (bass ? W * 0.34 : -W * 0.035), y1: (bass ? 16 : 48) + (i % 2) * 16, x0: at, y0: strike, amp: 0, at: 0 };
    strings.set(midi, s);
    front += `<path class="string${bass ? " bass" : ""}${bad ? " sour" : ""}" id="s${midi}"/>`
      + `<g transform="translate(${s.x1} ${s.y1})"><rect class="pin-head${bad ? " sour-pin" : ""}" id="p${midi}" x="-6" y="-6" width="12" height="12" transform="rotate(${(bad || i * 23 % 30 / 10) * 9})"/></g>`
      + `<g id="h${midi}"><path class="shank" d="M${at} ${H + 40}V${H - 24}"/><path class="hammer" d="M${at - 9} ${H - 22}V${H - 40}Q${at} ${H - 60} ${at + 9} ${H - 40}V${H - 22}Z"/><path class="hammer-core" d="M${at - 4} ${H - 22}V${H - 36}Q${at} ${H - 44} ${at + 4} ${H - 36}V${H - 22}Z"/></g>`;
    const name = `${NAMES[midi % 12]} ${Math.floor(midi / 12) - 1}`;
    keys += `<button type="button" class="key ${black ? "black" : "white"}" data-midi="${midi}" tabindex="${midi === 60 ? 0 : -1}" aria-label="${name}" style="left:${black ? at - kw * 0.3 : at - kw / 2}px;width:${black ? kw * 0.6 : kw}px"></button>`;
  });
  const edge = `M0 ${H * 0.86}C${W * 0.2} ${H * 0.86} ${W * 0.3} ${H * 0.7} ${W * 0.52} ${H * 0.72}S${W * 0.85} ${H * 0.82} ${W} ${H * 0.62}`;
  let grain = "", holes = "";
  for (let i = -6; i < 40; i++) grain += `M${i * W / 24} ${H}L${(i + 8) * W / 24} ${H * 0.4}`;
  const steps = Math.max(5, Math.round(W / 110));
  $("back").innerHTML = `<path class="grain" d="${grain}"/><path class="bridge" d="M${-20} ${H * 0.97}C${W * 0.3} ${H * 0.97} ${W * 0.4} ${H * 0.8} ${W * 0.62} ${H * 0.86}S${W * 0.9} ${H * 0.92} ${W + 20} ${H * 0.76}"/><path class="plate" d="${edge}V0H0Z"/><path class="plate-edge" id="edge" d="${edge}"/>`;
  const curve = $("edge"), len = curve.getTotalLength();
  for (let i = 0; i < steps; i++) { const p = curve.getPointAtLength(len * (i + 0.5) / steps); holes += `<circle class="hole" cx="${p.x}" cy="${p.y - 30}" r="11"/>`; }
  $("back").innerHTML += holes;
  $("front").innerHTML = `<rect class="felt-strip" y="${H - 72}" width="${W}" height="9"/>` + front;
  $("keys").innerHTML = keys;
  strings.forEach((s) => { s.path = $(`s${s.midi}`); s.hammer = $(`h${s.midi}`); shape(s, 0); });
}
// A slack string sags sideways even at rest, so the sour ones can be seen before they are heard.
function shape(s, swing) {
  const slack = (sour.get(s.midi)?.gap || 0) * 3.2;
  s.path.setAttribute("d", `M${s.x1} ${s.y1}Q${(s.x0 + s.x1) / 2 + slack * 2 + swing} ${(s.y0 + s.y1) / 2} ${s.x0} ${s.y0}`);
}
let frame = 0;
function animate(now) {
  frame = 0;
  strings.forEach((s) => {
    if (!s.amp) return;
    const age = (now - s.at) / 1000;
    const live = s.amp * Math.exp(-age * 3.2);
    s.hammer.setAttribute("transform", s.struck && age < 0.16 ? `translate(0 ${-26 * Math.sin(age / 0.16 * Math.PI)})` : "");
    if (live < 0.4) { s.amp = 0; s.hammer.removeAttribute("transform"); return shape(s, 0); }
    shape(s, live * Math.cos(now / 9));
    frame ||= requestAnimationFrame(animate);
  });
}
function shake(s, amp, struck) {
  if (calm.matches || !s) return;
  Object.assign(s, { amp, struck, at: performance.now() });
  frame ||= requestAnimationFrame(animate);
}
function strike(midi, gap = sour.get(midi)?.gap || 0) {
  sound(hertz(midi), gap);
  shake(strings.get(midi), 30, true);
  const key = $("keys").querySelector(`[data-midi="${midi}"]`);
  key?.classList.add("down");
  setTimeout(() => key?.classList.remove("down"), 170);
}

function choose(midi) {
  const s = sour.get(midi);
  current = s?.gap ? midi : null;
  $("tuner").hidden = current === null;
  $("say").hidden = current !== null && innerWidth <= 860;
  if (current === null) return;
  const name = NAMES[midi % 12];
  $("say").textContent = `${name} is sour. Hear it wobble?`;
  $("pin-label").textContent = `Turn the ${name} pin`;
  $("pin").value = s.gap;
  $("pin").style.setProperty("--turn", `${s.gap * 9}deg`);
  $("pin").setAttribute("aria-valuetext", s.gap > 0 ? "too high" : "too low");
}
let heard = 0;
$("pin").addEventListener("input", () => {
  if (current === null) return;
  const s = sour.get(current), midi = current;
  s.gap = Number($("pin").value);
  $("pin").style.setProperty("--turn", `${s.gap * 9}deg`);
  $("pin").setAttribute("aria-valuetext", s.gap ? (s.gap > 0 ? "too high" : "too low") : "in tune");
  $(`p${midi}`)?.setAttribute("transform", `rotate(${s.gap * 9})`);
  bendLetter(s);
  if (strings.has(midi)) shape(strings.get(midi), 0);
  if (performance.now() - heard > 220 || !s.gap) { heard = performance.now(); strike(midi); }
  if (s.gap) return;
  left--;
  $(`s${midi}`)?.classList.remove("sour");
  $(`p${midi}`)?.classList.remove("sour-pin");
  const key = $("keys").querySelector(`[data-midi="${midi}"]`);
  key?.focus({ preventScroll: true });
  choose(midi);
  $("say").textContent = left ? `Clean. ${left} sour ${left === 1 ? "note" : "notes"} left.` : "In tune. Now play the tune again.";
});

const roam = (key) => { $("keys").querySelector('[tabindex="0"]').tabIndex = -1; key.tabIndex = 0; };
function press(key) { wakeAudio(); stopTune(); const midi = Number(key.dataset.midi); roam(key); strike(midi); choose(midi); if (!sour.get(midi)?.gap && left) $("say").textContent = `${NAMES[midi % 12]} is fine. ${left} sour ${left === 1 ? "note" : "notes"} to find.`; }
$("keys").addEventListener("click", (e) => { const key = e.target.closest(".key"); if (key) press(key); });
$("keys").addEventListener("keydown", (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  const next = step && $("keys").querySelector(`[data-midi="${Number(document.activeElement.dataset.midi) + step}"]`);
  if (next) { e.preventDefault(); roam(next); next.focus(); }
});

// Ode to Joy: [note, beats]. It uses all three sour notes.
const TUNE = [[64, 1], [64, 1], [65, 1], [67, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 1], [60, 1], [62, 1], [64, 1], [62, 1.5], [60, 0.5], [60, 2]];
let timers = [];
function stopTune() { timers.forEach(clearTimeout); timers = []; $("tune").textContent = "Play a tune"; }
$("tune").addEventListener("click", () => {
  if (timers.length) return stopTune();
  wakeAudio();
  $("tune").textContent = "Stop";
  let t = 0;
  for (const [midi, beats] of TUNE) { timers.push(setTimeout(() => strike(midi), t)); t += beats * 380; }
  timers.push(setTimeout(() => { stopTune(); $("say").textContent = left ? "Ouch. Find the sour notes and tune them." : "That is what I do, for all 230 strings."; }, t));
});

// Strum: strings the pointer crosses move. They sound while the button is held.
let lastX = null;
$("stage").addEventListener("pointerdown", wakeAudio);
$("stage").addEventListener("pointerleave", () => { lastX = null; });
$("stage").addEventListener("pointermove", (e) => {
  const box = $("stage").getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
  if (lastX !== null) strings.forEach((s) => {
    const at = s.x1 + (s.x0 - s.x1) * (y - s.y1) / (s.y0 - s.y1);
    if ((at - lastX) * (at - x) > 0 || x === lastX) return;
    shake(s, 14, false);
    if (e.buttons) sound(hertz(s.midi), sour.get(s.midi)?.gap || 0, 1.2);
  });
  lastX = x;
});

/* 2. The year: 52 strings, one a week. Damp summers lift the pitch, winter heating drops it. */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const lift = (w) => -Math.cos((w - 5) / 52 * 2 * Math.PI);
let weeks = [];
function buildYear() {
  const { clientWidth: W, clientHeight: H } = $("harp"), top = H * 0.36, gap = W / 52;
  let html = `<rect class="rail" y="${top - 9}" width="${W}" height="18"/>`;
  for (let w = 0; w < 52; w++) {
    const x = gap * (w + 0.5), y = H * 0.63 - lift(w) * H * 0.15;
    html += `<g><path class="wk" d="M${x} ${top}V${y}"/><rect class="wk-weight" x="${x - gap * 0.32}" y="${y}" width="${gap * 0.64}" height="${Math.max(18, H * 0.045)}" rx="3"/><circle class="wk-pin" cx="${x}" cy="${top}" r="${Math.min(7, gap * 0.35)}"/></g>`;
  }
  $("harp").innerHTML = html;
  weeks = [...$("harp").querySelectorAll("g")];
  showWeek();
}
function showWeek() {
  const w = Number($("week").value), month = MONTHS[Math.min(11, Math.floor(w / 52 * 12))], high = lift(w);
  weeks.forEach((g, i) => { g.children[0].classList.toggle("on", i === w); g.children[1].classList.toggle("on", i === w); });
  $("month").textContent = month;
  $("month").style.setProperty("--len", month.length);
  $("week").setAttribute("aria-valuetext", month);
  $("year-text").textContent = high > 0.55 ? "Damp air swells the wooden soundboard. It pushes up, and the pitch climbs."
    : high < -0.55 ? "The heating dries the soundboard. It sinks, and the pitch falls with it."
    : w < 26 ? "The heating goes off and the wood starts to swell. Wait a few weeks, then call me."
    : "The heating comes on and the wood starts to shrink. Wait a few weeks, then call me.";
}
$("week").addEventListener("input", showWeek);
document.querySelector(".year").addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || e.target.closest(".scrub")) return;
  const w = String(Math.max(0, Math.min(51, Math.floor(e.clientX / $("harp").clientWidth * 52))));
  if (w !== $("week").value) { $("week").value = w; showWeek(); }
});

/* 3. The fork */
let ring;
$("fork").addEventListener("click", () => {
  wakeAudio(); sound(440, 0, 3.2, true);
  $("fork").classList.add("ringing");
  clearTimeout(ring); ring = setTimeout(() => $("fork").classList.remove("ringing"), 2600);
});

/* 4. Booking: a week is an octave, so each day is a white key. */
const SCALE = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83];
for (let i = 0; i < 14; i++) {
  const d = new Date(); d.setDate(d.getDate() + i + 1);
  const label = document.createElement("label");
  label.className = `day${[2, 6].includes(i % 7) ? "" : " sharp"}`;
  label.style.zIndex = 14 - i; // each black key overlaps the next day
  const input = Object.assign(document.createElement("input"), { type: "checkbox", name: "day", value: d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) });
  input.setAttribute("aria-label", input.value);
  const num = document.createElement("b"); num.textContent = d.getDate();
  label.append(input, d.toLocaleDateString("en-GB", { weekday: "short" }), num);
  input.addEventListener("change", () => { wakeAudio(); if (input.checked) sound(hertz(SCALE[i])); $("days-error").textContent = ""; });
  $("days").append(label);
}
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target, days = [...f.querySelectorAll('[name="day"]:checked')].map((d) => d.value), place = $("place").value.trim();
  $("days-error").textContent = days.length ? "" : "Press at least one day.";
  $("place-error").textContent = place ? "" : "Tell me the town or area.";
  $("place").setAttribute("aria-invalid", !place);
  $("sent").textContent = "";
  if (!days.length) return $("days").querySelector("input").focus();
  if (!place) return $("place").focus();
  const body = `Piano: ${f.kind.value}\nPlace: ${place}\nDays: ${days.join(", ")}`;
  location.href = `mailto:tuner@example.com?subject=${encodeURIComponent("Piano tuning")}&body=${encodeURIComponent(body)}`;
  $("sent").textContent = "Your email app should open with the request. Nothing is sent until you press send there.";
});

let width = 0, height = 0;
new ResizeObserver(() => {
  const { clientWidth: w, clientHeight: h } = $("stage");
  if (w === width && h === height) return;
  width = w; height = h;
  build(); buildYear();
}).observe($("stage"));
