// Gaja Boheme Vortex Compass. Colors, size and speed are in the first block of CSS below.
// Use: GBHerbalCompass.mount(element, 'Nourish')
(function () {
const CSS = `#gb-herbal-compass{
  /* ===================== EDIT ME ===================== */
  --gbx-size: 560px;          /* how wide the compass is */
  --gbx-ink: #3A332F;         /* outer rings, N S E W */
  --gbx-gold: #BB9E51;        /* gold lines and symbols */
  --gbx-name: #601010;        /* CONNECT, SHINE, NOURISH... */
  --gbx-tagline: #2F4A38;     /* small italic lines */
  --gbx-medallion: transparent; /* fill inside each symbol circle */
  --gbx-lit: #601010;         /* color of the lit direction's circle */
  --gbx-lit-symbol: #F5F1EA;  /* symbol color on the lit circle */
  --gbx-heading-font: 'Cormorant Garamond', Georgia, serif;
  --gbx-label-font: 'Jost', Arial, sans-serif;
  --gbx-turn-seconds: 120;    /* outer ring: seconds per full turn (bigger = slower) */
  --gbx-breathe-seconds: 6;   /* gentle glow pulse on the symbols */
  /* =================================================== */
  width:100%; max-width:var(--gbx-size); margin:0 auto; background:transparent; line-height:0;
}
#gb-herbal-compass .ln{fill:none;stroke:var(--gbx-ink);stroke-width:1.6}
#gb-herbal-compass .ln2{fill:none;stroke:var(--gbx-ink);stroke-width:.8}
#gb-herbal-compass .tk{fill:none;stroke:var(--gbx-ink);stroke-width:10;stroke-dasharray:1.2 37.63}
#gb-herbal-compass .tk2{fill:none;stroke:var(--gbx-ink);stroke-width:5;stroke-dasharray:.8 18.62}
#gb-herbal-compass .gd{fill:none;stroke:var(--gbx-gold);stroke-width:4.5;stroke-linecap:round;stroke-dasharray:0 168.86}
#gb-herbal-compass .dt{fill:none;stroke:var(--gbx-ink);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:0 7}
#gb-herbal-compass .dtg{fill:none;stroke:var(--gbx-gold);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:0 6}
#gb-herbal-compass .ga{fill:none;stroke:var(--gbx-gold);stroke-width:1.3}
#gb-herbal-compass .ray{fill:none;stroke:var(--gbx-gold);stroke-width:20;stroke-dasharray:1 8}
#gb-herbal-compass .gf{fill:var(--gbx-gold)}
#gb-herbal-compass .inkf{fill:var(--gbx-ink)}
#gb-herbal-compass .med{fill:var(--gbx-medallion);stroke:var(--gbx-gold);stroke-width:1.4}
#gb-herbal-compass .sym-g{fill:none;stroke:var(--gbx-gold);stroke-width:3.4}
#gb-herbal-compass .sym-r{fill:none;stroke:var(--gbx-gold);stroke-width:3.4}
#gb-herbal-compass .spiral{fill:none;stroke:var(--gbx-gold);stroke-width:2.8;stroke-linecap:round}
#gb-herbal-compass .t-lbl{font-family:var(--gbx-heading-font);font-weight:600;font-size:42px;letter-spacing:5px;text-anchor:middle}
#gb-herbal-compass .t-big{font-size:42px;letter-spacing:5px}
#gb-herbal-compass .lab{fill:var(--gbx-name)}
#gb-herbal-compass .t-sub{font-family:var(--gbx-heading-font);font-style:italic;font-weight:500;font-size:24px;fill:var(--gbx-tagline);text-anchor:middle}
#gb-herbal-compass .t-dir{font-family:var(--gbx-label-font);font-weight:500;font-size:24px;letter-spacing:3px;fill:var(--gbx-ink);text-anchor:middle;dominant-baseline:central}


#gb-herbal-compass .halo{fill:none;stroke:var(--gbx-lit);stroke-width:2;stroke-dasharray:2 7;stroke-linecap:round;opacity:0;transition:opacity .8s ease}
#gb-herbal-compass .efill{fill:var(--gbx-lit);opacity:0;transition:opacity .8s ease}
#gb-herbal-compass .d{transition:opacity .9s ease}
#gb-herbal-compass .med{transition:fill .8s ease}
#gb-herbal-compass .sym-g,#gb-herbal-compass .sym-r{transition:stroke .8s ease}
/* gentle breathing glow on the symbol rings */
#gb-herbal-compass .dtg{animation:gbxBreathe calc(var(--gbx-breathe-seconds) * 1s) ease-in-out infinite}
@keyframes gbxBreathe{0%,100%{opacity:.55}50%{opacity:1}}
/* entrance */
#gb-herbal-compass svg{transform-origin:50% 50%;transition:transform 2.4s cubic-bezier(.2,.7,.2,1),opacity 1.6s ease}
#gb-herbal-compass.pre svg{transform:rotate(-24deg) scale(.92);opacity:0}
#gb-herbal-compass.pre .d{opacity:0}
#gb-herbal-compass .d-expand{transition-delay:.7s} #gb-herbal-compass .d-connect{transition-delay:1s}
#gb-herbal-compass .d-shine{transition-delay:1.3s} #gb-herbal-compass .d-nourish{transition-delay:1.6s}
#gb-herbal-compass .d-release{transition-delay:1.9s}
#gb-herbal-compass.ready .d{transition-delay:0s}
/* one direction lit */
#gb-herbal-compass[data-on] .d{opacity:.28}
#gb-herbal-compass[data-on="connect"] .d-connect,#gb-herbal-compass[data-on="shine"] .d-shine,#gb-herbal-compass[data-on="nourish"] .d-nourish,
#gb-herbal-compass[data-on="release"] .d-release,#gb-herbal-compass[data-on="expand"] .d-expand{opacity:1}
#gb-herbal-compass[data-on="connect"] .d-connect .halo,#gb-herbal-compass[data-on="shine"] .d-shine .halo,#gb-herbal-compass[data-on="nourish"] .d-nourish .halo,
#gb-herbal-compass[data-on="release"] .d-release .halo,#gb-herbal-compass[data-on="expand"] .d-expand .halo{opacity:1}
#gb-herbal-compass[data-on="expand"] .efill{opacity:.08}
#gb-herbal-compass[data-on="connect"] .d-connect .med,#gb-herbal-compass[data-on="shine"] .d-shine .med,#gb-herbal-compass[data-on="nourish"] .d-nourish .med,#gb-herbal-compass[data-on="release"] .d-release .med{fill:var(--gbx-lit)}
#gb-herbal-compass[data-on="connect"] .d-connect .sym-g,#gb-herbal-compass[data-on="shine"] .d-shine .sym-r,#gb-herbal-compass[data-on="nourish"] .d-nourish .sym-g,#gb-herbal-compass[data-on="release"] .d-release .sym-g{stroke:var(--gbx-lit-symbol)}
@media (prefers-reduced-motion:reduce){#gb-herbal-compass *{transition:none!important;animation:none!important}}
@media(max-width:560px){#gb-herbal-compass .t-sub{display:none}}`;
const MARKUP = `<div id="gb-herbal-compass" class="pre" data-lit="" data-tour="false">
<svg viewBox="-40 -40 1080 1080" role="img" aria-label="Vortex Somatic Compass" style="display:block;width:100%;height:auto;overflow:visible">
<rect class="bg" style="fill:none" x="-40" y="-40" width="1080" height="1080"></rect>
<circle class="ln" cx="500" cy="500" r="470"></circle>
<circle class="ln2" cx="500" cy="500" r="460"></circle>
<g class="orn ring-turn">
<circle class="tk" cx="500" cy="500" r="445"></circle>
<circle class="gd" cx="500" cy="500" r="430" transform="rotate(11.25 500 500)"></circle>
</g>
<circle class="dt" cx="500" cy="500" r="415"></circle>
<path class="ga" d="M646 187 A345 345 0 0 1 813 354"></path>
<path class="ga" d="M354 187 A345 345 0 0 0 187 354"></path>
<path class="ga" d="M813 646 A345 345 0 0 1 646 813"></path>
<path class="ga" d="M187 646 A345 345 0 0 0 354 813"></path>
<g class="orn">
<line class="dt" x1="359" y1="359" x2="210" y2="210"></line>
<line class="dt" x1="641" y1="359" x2="790" y2="210"></line>
<line class="dt" x1="641" y1="641" x2="790" y2="790"></line>
<line class="dt" x1="359" y1="641" x2="210" y2="790"></line>
<path class="gf" transform="translate(288 288) scale(11)" d="M0 -1L0.16 -0.16L1 0L0.16 0.16L0 1L-0.16 0.16L-1 0L-0.16 -0.16Z"></path>
<path class="gf" transform="translate(712 288) scale(11)" d="M0 -1L0.16 -0.16L1 0L0.16 0.16L0 1L-0.16 0.16L-1 0L-0.16 -0.16Z"></path>
<path class="gf" transform="translate(712 712) scale(11)" d="M0 -1L0.16 -0.16L1 0L0.16 0.16L0 1L-0.16 0.16L-1 0L-0.16 -0.16Z"></path>
<path class="gf" transform="translate(288 712) scale(11)" d="M0 -1L0.16 -0.16L1 0L0.16 0.16L0 1L-0.16 0.16L-1 0L-0.16 -0.16Z"></path>
<path class="gf" transform="rotate(45 359 359)" d="M359 351 A8 8 0 0 0 359 367 A10 10 0 0 1 359 351Z"></path>
<path class="gf" transform="rotate(135 641 359)" d="M641 351 A8 8 0 0 0 641 367 A10 10 0 0 1 641 351Z"></path>
<path class="gf" transform="rotate(225 641 641)" d="M641 633 A8 8 0 0 0 641 649 A10 10 0 0 1 641 633Z"></path>
<path class="gf" transform="rotate(315 359 641)" d="M359 633 A8 8 0 0 0 359 649 A10 10 0 0 1 359 633Z"></path>
<path class="ray" d="M361 420 A160 160 0 0 1 639 420"></path>
<path class="ray" d="M420 639 A160 160 0 0 0 580 639"></path>
</g>
<g class="d d-expand"><circle class="efill" cx="500" cy="500" r="172"></circle><circle class="halo" cx="500" cy="500" r="192"></circle>
<circle class="dt" cx="500" cy="500" r="175"></circle>
<path class="spiral" id="gbc-spiral" d="M500 430 a4.5 4.5 0 0 1 9 0 a9 9 0 0 1 -18 0 a13.5 13.5 0 0 1 27 0 a18 18 0 0 1 -36 0 a22.5 22.5 0 0 1 45 0 a27 27 0 0 1 -54 0"></path>
<text class="t-lbl t-big lab" x="502" y="512">EXPAND</text>
<line class="ga" x1="440" y1="530" x2="560" y2="530"></line>
<path class="gf" transform="translate(500 530) scale(7)" d="M0 -1L0.16 -0.16L1 0L0.16 0.16L0 1L-0.16 0.16L-1 0L-0.16 -0.16Z"></path>
<text class="t-sub" x="500" y="566">Come back to yourself,</text>
<text class="t-sub" x="500" y="594">not backwards.</text>
</g>
<g class="d d-connect"><circle class="halo" cx="500" cy="140" r="74"></circle>
<circle class="dtg" cx="500" cy="140" r="60"></circle>
<circle class="med" cx="500" cy="140" r="48"></circle>
<polygon class="sym-g" points="500,114 526,160 474,160"></polygon>
<line class="sym-g" x1="474" y1="144" x2="526" y2="144"></line>
<text class="t-lbl lab" x="502" y="237">CONNECT</text>
<text class="t-sub" x="500" y="275">You were never meant</text>
<text class="t-sub" x="500" y="303">to carry everything alone.</text>
</g>
<g class="d d-release"><circle class="halo" cx="200" cy="430" r="74"></circle>
<circle class="dtg" cx="200" cy="430" r="60"></circle>
<circle class="med" cx="200" cy="430" r="48"></circle>
<polygon class="sym-g" points="174,410 226,410 200,456"></polygon>
<line class="sym-g" x1="174" y1="426" x2="226" y2="426"></line>
<text class="t-lbl lab" x="202" y="527">RELEASE</text>
<text class="t-sub" x="200" y="565">What composts,</text>
<text class="t-sub" x="200" y="593">becomes.</text>
</g>
<g class="d d-shine"><circle class="halo" cx="800" cy="430" r="74"></circle>
<circle class="dtg" cx="800" cy="430" r="60"></circle>
<circle class="med" cx="800" cy="430" r="48"></circle>
<polygon class="sym-r" points="800,404 826,450 774,450"></polygon>
<text class="t-lbl lab" x="802" y="527">SHINE</text>
<text class="t-sub" x="800" y="565">Your light does not</text>
<text class="t-sub" x="800" y="593">need permission.</text>
</g>
<g class="d d-nourish"><circle class="halo" cx="500" cy="735" r="74"></circle>
<circle class="dtg" cx="500" cy="735" r="60"></circle>
<circle class="med" cx="500" cy="735" r="48"></circle>
<polygon class="sym-g" points="474,715 526,715 500,761"></polygon>
<text class="t-lbl lab" x="502" y="832">NOURISH</text>
<text class="t-sub" x="500" y="870">You cannot keep pouring</text>
<text class="t-sub" x="500" y="898">from an empty cup.</text>
</g>
<path class="inkf" transform="translate(500 30) scale(26)" d="M0 -1L0.16 -0.16L1 0L0.16 0.16L0 1L-0.16 0.16L-1 0L-0.16 -0.16Z"></path>
<path class="inkf" transform="translate(500 970) scale(26)" d="M0 -1L0.16 -0.16L1 0L0.16 0.16L0 1L-0.16 0.16L-1 0L-0.16 -0.16Z"></path>
<path class="inkf" transform="translate(30 500) scale(26)" d="M0 -1L0.16 -0.16L1 0L0.16 0.16L0 1L-0.16 0.16L-1 0L-0.16 -0.16Z"></path>
<path class="inkf" transform="translate(970 500) scale(26)" d="M0 -1L0.16 -0.16L1 0L0.16 0.16L0 1L-0.16 0.16L-1 0L-0.16 -0.16Z"></path>
<text class="t-dir" x="500" y="-14">N</text>
<text class="t-dir" x="500" y="1014">S</text>
<text class="t-dir" x="-14" y="500">W</text>
<text class="t-dir" x="1014" y="500">E</text>
</svg>
</div>`;
const style = document.createElement('style');
style.textContent = CSS;
document.head.appendChild(style);

function mount(slot, direction) {
  slot.innerHTML = MARKUP;
  const root = slot.firstElementChild;
  const ring = root.querySelector('.ring-turn');
  const spiral = root.querySelector('#gbc-spiral');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lit = String(direction || '').toLowerCase();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.classList.remove('pre');
    setTimeout(() => { root.classList.add('ready'); if (lit) root.setAttribute('data-on', lit); }, still ? 0 : 2600);
  }));
  let angle = 0, last = 0;
  requestAnimationFrame(function loop(t) {
    if (!root.isConnected) return;
    if (!still && last) {
      const seconds = parseFloat(getComputedStyle(root).getPropertyValue('--gbx-turn-seconds')) || 120;
      angle += (t - last) / 1000 * 360 / seconds;
      ring.setAttribute('transform', `rotate(${angle.toFixed(2)} 500 500)`);
      spiral.setAttribute('transform', `rotate(${(-angle * 3).toFixed(2)} 495 430)`);
    }
    last = t;
    requestAnimationFrame(loop);
  });
}
window.GBHerbalCompass = { mount };
})();
