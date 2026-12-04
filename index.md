---
title: Home
redirect_from: /about/
description: "About Senthen Velmurugan"
---

{% comment %} Banner: jumping spider photo, a purchased stock license. Credit is in README.md under "Credits". {% endcomment %}
<figure class="banner-fig">
  <img class="banner" src="{{ '/assets/img/jumping-spider.webp' | relative_url }}" alt="A jumping spider on a green leaf, one leg raised">
  <figcaption class="banner-caption">To cultivate a sense of <span class="for-green">curiosity</span><span class="for-red">delight</span></figcaption>
</figure>

<div class="intro">
  <div class="intro-side">
  <canvas class="dot-coin" role="img" aria-label="A coin with a dot on one face, spinning faster until the dot seems always there"></canvas>
  <script src="{{ '/assets/js/dot-coin.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
  <time class="clock" data-zone="UTC"></time>
  <canvas class="helix" role="img" aria-label="Two springs, one above the other, each two mirrored double helixes whose points touch; pressed in, they become two magnets with iron filings along their field, the tile's two halves counting 00, 01, 10, 11 a cycle at a time, a 0 half green with its magnet the right way up, a 1 half red with its magnet turned over, so they pull, push, push, pull"></canvas>
  <script src="{{ '/assets/js/helix.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
  <time class="clock clock-below" data-zone="TAI"></time>
  <p class="tile-caption">Time</p>
  <script src="{{ '/assets/js/clock.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
  <figure class="cake">
    {% include cake.html %}
  </figure>
  <p class="tile-caption tile-serif">Tiramisù</p>
  <script src="{{ '/assets/js/cake.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
  <canvas class="fractal" role="img" aria-label="The Sierpinski triangle drawn as a tree of forks, three arms at each, folding up into a fractal tree that grows into three dimensions and turns, green at the trunk and red at the tips, then folds back into the triangle"></canvas>
  <p class="tile-caption">Sierpiński</p>
  <script src="{{ '/assets/js/fractal.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
  </div>
  <div class="intro-text">
  <p class="infinity-arrow" aria-label="From zero to one"><canvas class="ripples" data-view="top"></canvas></p>
  <p class="infinity-arrow" aria-hidden="true"><canvas class="ripples" data-view="side"></canvas></p>
  <script src="{{ '/assets/js/ripples.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
  <div class="duality">
    <section>
      <p class="label">Who I am</p>
      <p class="iam">I'm</p>
      <p class="name-rows">
        <span lang="ta">சேந்தன்</span>
        <span>Senthen</span>
      </p>
    </section>
    <section>
      <p class="label">Who am I</p>
      <p>A computer scientist by trade</p>
      <p>Aiming to be someone who uses technology to improve locally <s>and globally</s> the <a href="{{ '/quality-of-life/' | relative_url }}">Quality of Life</a>.</p>
      <p class="iam">Learning&hellip;</p>
      <ul class="iam-list">
        <li>Systems Engineering &amp; Cybernetics</li>
        <li>Linguistics &amp; Mathematics</li>
        <li><span class="blank-box" tabindex="0" aria-label="A blank"></span></li>   {% comment %} lights up, leads nowhere {% endcomment %}
      </ul>
      <p class="iam">I love&hellip;</p>
      <ul class="iam-list">
        <li>good food</li>
        <li>great dialogue</li>
        <li><a href="{{ '/stuff/' | relative_url }}" class="quiet-link" title="A few of my favo(u)rite things">&amp;</a></li>
        <li>well crafted products and services</li>
      </ul>
    </section>
  </div>
  <p class="small open-to">Open to tech roles · Texas preferred, open to relocation anywhere in the US</p>
  <p class="muted small retired">Retired circa 2000</p>
  {% comment %} The Lion Capital: a light model (lion-capital-lite.glb, about 0.5 MB) that turns on its own; a click or tap
     loads the full scan (lion-capital.glb, about 9.1 MB), which can be dragged and zoomed. See lion.js. {% endcomment %}
  <figure class="lion-fig">
  <model-viewer class="lion" src="{{ '/assets/models/lion-capital-lite.glb' | relative_url }}" data-full="{{ '/assets/models/lion-capital.glb' | relative_url }}" alt="The Lion Capital of Ashoka, a 3D scan, turning; click or tap it to load the full scan, then drag it to spin it any way"
    camera-orbit="0deg 90deg 115%" min-camera-orbit="auto auto 0%" max-camera-orbit="auto auto 400%" interaction-prompt="none" shadow-intensity="0" loading="lazy">
    <span class="lion-hint">Click to play · 9 MB</span>
  </model-viewer>
  <figcaption class="tile-caption tile-serif">Lion Capital</figcaption>
  </figure>
  <script src="{{ '/assets/js/lion.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
  </div>
</div>
