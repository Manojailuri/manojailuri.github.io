(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{title:`BWJ`,description:`Interactive BWJ playable ad built in HTML5.`,html:`./playables/BWJ_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_cc.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Capitals 60s`,description:`Interactive BWJ Capitals 60s playable ad built in HTML5.`,html:`./playables/BWJ_Capitals_60s_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_countries.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Christmas`,description:`Interactive BWJ Christmas playable ad built in HTML5.`,html:`./playables/BWJ_Christmas_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/christmas_snake.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Color Sand Updated`,description:`Interactive BWJ Color Sand Updated playable ad built in HTML5.`,html:`./playables/BWJ_Color_Sand_Updated_applovin_____.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_sand.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Cube`,description:`Interactive BWJ Cube playable ad built in HTML5.`,html:`./playables/BWJ_Cube_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_cube.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Frocksort`,description:`Interactive BWJ Frocksort playable ad built in HTML5.`,html:`./playables/BWJ_FrockSort_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/princess.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Galaxy`,description:`Interactive BWJ Galaxy playable ad built in HTML5.`,html:`./playables/BWJ_Galaxy_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_sphere.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Intro`,description:`Interactive BWJ Intro playable ad built in HTML5.`,html:`./playables/BWJ_Intro_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_intro_pink.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Newyearround`,description:`Interactive BWJ Newyearround playable ad built in HTML5.`,html:`./playables/BWJ_NewYearRound_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_round.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Sidematching`,description:`Interactive BWJ Sidematching playable ad built in HTML5.`,html:`./playables/BWJ_SideMatching_applovin_Updated.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_matching.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ Swap Synonyms`,description:`Interactive BWJ Swap Synonyms playable ad built in HTML5.`,html:`./playables/BWJ_Swap_Synonyms_applovin_Tutorial_Update__.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_synonyms.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ USA Bubbles`,description:`Interactive BWJ USA Bubbles playable ad built in HTML5.`,html:`./playables/BWJ_USA_Bubbles_applovin_____.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_usa.webp`,tags:[`Playable`,`HTML5`]},{title:`BWJ USA Nightbg`,description:`Interactive BWJ USA Nightbg playable ad built in HTML5.`,html:`./playables/BWJ_USA_NightBG_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/bubbles_usa_Nightbg.webp`,tags:[`Playable`,`HTML5`]},{title:`Categorysort Findcriminal`,description:`Interactive Categorysort Findcriminal playable ad built in HTML5.`,html:`./playables/CategorySort_FindCriminal_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/cts_original.webp`,tags:[`Playable`,`HTML5`]},{title:`Categorysort Findthekiller3`,description:`Interactive Categorysort Findthekiller3 playable ad built in HTML5.`,html:`./playables/CategorySort_FindTheKiller3_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/cts_findKiller3.webp`,tags:[`Playable`,`HTML5`]},{title:`HXS`,description:`Interactive HXS playable ad built in HTML5.`,html:`./playables/HXS_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/hxs.webp`,tags:[`Playable`,`HTML5`]},{title:`MSP`,description:`Interactive MSP playable ad built in HTML5.`,html:`./playables/MSP_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/msp.webp`,tags:[`Playable`,`HTML5`]},{title:`Pointout`,description:`Interactive Pointout playable ad built in HTML5.`,html:`./playables/PointOut_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/point_Out.webp`,tags:[`Playable`,`HTML5`]},{title:`Wordle Dark`,description:`Interactive Wordle Dark playable ad built in HTML5.`,html:`./playables/Wordle_Dark_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/wrd_longw.webp`,tags:[`Playable`,`HTML5`]},{title:`Wordle Shortwords`,description:`Interactive Wordle Shortwords playable ad built in HTML5.`,html:`./playables/Wordle_ShortWords_applovin.html`,thumbnail:`./previews/thumbnails_portfolio/wrd_shortw.webp`,tags:[`Playable`,`HTML5`]}],t=document.querySelector(`#app`),n=e.length,r=`${n} playable${n===1?``:`s`}`;function i(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}function a(e,t){let n=i(e.title),r=e.description?`<p class="card-desc">${i(e.description)}</p>`:``,a=(e.tags||[]).filter(Boolean).map(e=>`<span class="tag">${i(e)}</span>`).join(``),o=e.thumbnail||e.gif,s=o?`<img class="card-thumb" src="${i(o)}" alt="" loading="lazy" decoding="async" />`:``;return`
    <a
      class="card"
      style="--i:${t}"
      data-has-thumb="${o?`true`:`false`}"
      href="${i(e.html)}"
      aria-label="Open ${n}"
    >
      <div class="thumb">
        <div class="placeholder" aria-hidden="true">
          <span class="play-ring">
            <svg class="play-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5L8 5.5z"/>
            </svg>
          </span>
          <span class="placeholder-hint"><span class="hint-desktop">Click to open</span><span class="hint-touch">Tap to open</span></span>
        </div>
        ${s}
        <div class="thumb-top">
          <span class="badge">
            <span class="badge-dot" aria-hidden="true"></span>
            Playable
          </span>
        </div>
        <div class="thumb-overlay" aria-hidden="true">
          <span class="overlay-cta">
            <svg class="play-icon play-icon-sm" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13l11-6.5L8 5.5z"/>
            </svg>
            Play ad
          </span>
        </div>
      </div>
      <div class="meta">
        <div class="meta-top">
          <h3 class="card-title">${n}</h3>
          <span class="meta-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M7 17 17 7M7 7h10v10"/>
            </svg>
          </span>
        </div>
        ${r}
        ${a?`<div class="tags">${a}</div>`:``}
      </div>
    </a>`}t.innerHTML=`
  <div class="page-bg" aria-hidden="true">
    <div class="parallax-layer layer-wash" data-depth="0.03"></div>
    <div class="parallax-layer layer-grid" data-depth="0.06"></div>
    <div class="parallax-layer layer-orbs" data-depth="0.1">
      <span class="orb orb-a"></span>
      <span class="orb orb-b"></span>
      <span class="orb orb-c"></span>
    </div>
    <div class="parallax-layer layer-shapes" data-depth="0.16">
      <span class="shape shape-ring"></span>
      <span class="shape shape-ring shape-ring-sm"></span>
      <span class="shape shape-pill"></span>
      <span class="shape shape-diamond"></span>
      <span class="shape shape-dot shape-dot-a"></span>
      <span class="shape shape-dot shape-dot-b"></span>
      <span class="shape shape-dot shape-dot-c"></span>
    </div>
    <div class="parallax-layer layer-sparkles" data-depth="0.24">
      <span class="sparkle sparkle-a"></span>
      <span class="sparkle sparkle-b"></span>
      <span class="sparkle sparkle-c"></span>
      <span class="sparkle sparkle-d"></span>
    </div>
    <div class="parallax-layer layer-noise" data-depth="0.01"></div>
  </div>

  <header class="site-header">
    <a class="brand" href="./" aria-label="Playable Ads home">
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5L8 5.5z"/></svg>
      </span>
      <span class="brand-name">Playable Ads</span>
    </a>
    <p class="eyebrow">Interactive HTML5 Portfolio</p>
    <h1 class="hero-title">Playables that <span class="hero-accent">feel real.</span></h1>
    <p class="hero-lead">A curated collection of HTML5 playable ads. Browse the thumbnails, then tap or click a card to open the playable.</p>
    <div class="hero-stats">
      <div class="stat">
        <span class="stat-value">${n}</span>
        <span class="stat-label">${n===1?`Playable`:`Playables`}</span>
      </div>
      <div class="stat-divider" aria-hidden="true"></div>
      <div class="stat">
        <span class="stat-value">HTML5</span>
      </div>
      <div class="stat-divider" aria-hidden="true"></div>
      <div class="stat">
        <span class="stat-value">
          <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
          </svg>
        </span>
        <span class="stat-label">Click to open</span>
      </div>
    </div>
  </header>

  <main class="site-main">
    <div class="section-head">
      <div>
        <p class="section-eyebrow">Selected work</p>
        <h2 class="section-title">All playables</h2>
      </div>
      <p class="section-count">${r}</p>
    </div>

    ${e.length?`<section class="grid" aria-label="Playable ads">${e.map(a).join(``)}</section>`:`<div class="empty">
             <div class="empty-icon" aria-hidden="true">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
             </div>
             <h2>No playables yet</h2>
             <p>Add your first playable in <code>src/projects.js</code>.</p>
           </div>`}
  </main>

  <footer class="site-footer">
    <p class="footer-left">
      <span class="brand-mark brand-mark-sm" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5L8 5.5z"/></svg>
      </span>
      <span>Playable Ads Portfolio</span>
    </p>
    <p class="footer-right">${r} · edit <code>src/projects.js</code> to add more</p>
  </footer>
`;var o=Array.from(document.querySelectorAll(`.parallax-layer[data-depth]`)),s=window.matchMedia(`(prefers-reduced-motion: reduce)`);function c(){let e=window.scrollY||0;for(let t of o){let n=Number(t.dataset.depth||0);t.style.transform=`translate3d(0, ${(e*n).toFixed(2)}px, 0)`}}if(o.length&&!s.matches){c();let e=!1;window.addEventListener(`scroll`,()=>{e||(e=!0,requestAnimationFrame(()=>{c(),e=!1}))},{passive:!0})}