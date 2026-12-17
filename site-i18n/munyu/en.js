window.SITE_I18N = window.SITE_I18N || {};
(window.SITE_I18N["munyu"] = window.SITE_I18N["munyu"] || {})["en"] = {
  title: "Munyu - A 3D Jumping Adventure in a Land of Sweets",
  description: "Munyu is a 3D platform game starring a white bunny in a strawberry hood. Explore five worlds made of sweets, master charged jumps and triple jumps, and win back the 15 Munyu Berries stolen by the Rock-Hard King.",
  html: `
  <header class="hero">
    <nav class="topbar wrap" aria-label="Page navigation">
      <a class="back" href="../index.html"><span aria-hidden="true">←</span> All Apps</a>
      <div class="nav-links">
        <span data-lang-slot></span>
        <a href="#features">Features</a>
        <a href="#worlds">Worlds</a>
        <a href="#enemies">Enemies</a>
        <a href="#screenshots">Screens</a>
        <a href="#support">Support</a>
      </div>
    </nav>

    <div class="hero-grid wrap">
      <div class="hero-copy">
        <div class="app-brand">
          <img class="app-icon" src="../image/icon/munyu.png" alt="Munyu app icon" width="84" height="84" />
          <div><strong>Munyu</strong><span>For iPhone and iPad</span></div>
        </div>
        <h1>Squish, <wbr />bounce, <br /><em>and save the <wbr />land of sweets!</em></h1>
        <p class="lead">Join Munyu, <wbr />a bunny in a strawberry hood, <wbr />on a bouncy 3D adventure <wbr />through worlds made of sweets. <wbr />Win back the Munyu Berries <wbr />stolen by the Rock-Hard King <wbr />and make the kingdom <wbr />soft again!</p>
        <div class="actions">
          <a class="button primary" href="https://apps.apple.com/jp/app/id1461761608" target="_blank" rel="noopener">View on the App Store</a>
          <a class="button secondary" href="#features">See Features</a>
        </div>
        <ul class="hero-note" aria-label="Highlights">
          <li>5 wide-open worlds</li>
          <li>15 berries to find</li>
          <li>Free to download</li>
        </ul>
      </div>
      <div class="hero-visual">
        <img class="hero-main" src="../image/Munyu/munyu.jpg" alt="Munyu" width="900" height="900" />
        <img class="hero-shot left" src="../image/Munyu/jump.jpg" alt="Hold to see your path, then jump" width="1434" height="660" />
        <img class="hero-shot right" src="../image/Munyu/boss.jpg" alt="Dodge the king’s charge" width="1434" height="660" />
      </div>
    </div>
  </header>

  <div class="statbar wrap" aria-label="App highlights">
    <div class="stat"><strong>5 worlds</strong><span>Meadow, falls, snow, volcano, stars</span></div>
    <div class="stat"><strong>15 berries</strong><span>Goals, full clears and hidden spots</span></div>
    <div class="stat"><strong>4 enemies</strong><span>Plus the mighty Rock-Hard King</span></div>
  </div>

  <main class="wrap">
    <section class="section" id="features">
      <div class="section-heading">
        <p class="section-label">FEATURES</p>
        <h2>Jumping just <wbr />feels good.</h2>
        <p>Move with the stick on the left and jump with the button on the right. That is all you need to start.</p>
      </div>
      <div class="features">
        <article class="feature">
          <div class="feature-icon" aria-hidden="true">🎯</div>
          <h3>Big jumps you can aim</h3>
          <p>The longer you hold the button, the higher you jump. While you hold it, a dotted line shows your path and landing spot, so you can aim for faraway platforms.</p>
        </article>
        <article class="feature">
          <div class="feature-icon" aria-hidden="true">🤸</div>
          <h3>Triple jumps and wall kicks</h3>
          <p>Tap in time with your landings while running, and the third jump becomes a huge somersault. On cake cliffs, kick off the walls to climb.</p>
        </article>
        <article class="feature">
          <div class="feature-icon" aria-hidden="true">🍮</div>
          <h3>Squishy platforms made of sweets</h3>
          <p>Jelly, pudding, macarons and foam all sink under your feet. Dive onto them with the Munyu Press to bounce back even higher.</p>
        </article>
        <article class="feature">
          <div class="feature-icon" aria-hidden="true">🍓</div>
          <h3>A story about a soft kingdom</h3>
          <p>The Rock-Hard King hates everything soft. He stole every Munyu Berry, and the kingdom lost its color. The more berries you find, the more color returns to the castle garden.</p>
        </article>
      </div>
    </section>

    <section class="section" id="worlds">
      <div class="section-heading">
        <p class="section-label">WORLDS</p>
        <h2>Five wide-open worlds, <wbr />all made of sweets.</h2>
        <p>Leap into a picture frame in the castle garden to begin. New worlds open as you collect Munyu Berries.</p>
      </div>
      <div class="areas">
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_island.jpg" alt="Droplet Island" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 1</small><h3>Droplet Island</h3><p>Explore meadows and islets for golden drops, then face the Rock-Hard King by the windmill.</p>
        </article>
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_jelly.jpg" alt="Jiggly Waterfall Climb" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 2</small><h3>Jiggly Waterfall Climb</h3><p>Cross moving jellies to the top of the falls. Hold the button on a jelly for an extra-big jump.</p>
        </article>
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_ice.jpg" alt="Frosty Giant Slalom" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 3</small><h3>Frosty Giant Slalom</h3><p>Slide down from the summit and pass through five gates.</p>
        </article>
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_chocolate.jpg" alt="Melty Chocolate Volcano" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 4</small><h3>Melty Chocolate Volcano</h3><p>Smash five seals and reach the crater. Falling into the chocolate sea costs a heart.</p>
        </article>
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_night.jpg" alt="Starry Sky Castle" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 5</small><h3>Starry Sky Castle</h3><p>Float between five moons in low gravity, then fight the final battle at the sky castle.</p>
        </article>
      </div>
    </section>

    <section class="section foe-panel" id="enemies" aria-labelledby="foe-heading">
      <div class="section-heading">
        <p class="section-label">ENEMIES</p>
        <h2 id="foe-heading">Timing your stomp <wbr />is everything.</h2>
        <p>Every enemy has its own weak point. Beat five of them to recover a heart.</p>
      </div>
      <div class="foe-grid">
        <img src="../image/Munyu/enemies.jpg" alt="Stomp on the enemies" loading="lazy" width="1434" height="660" />
        <ul class="foes">
          <li><strong>Iron Soldier</strong><span>Stomp on its golden lid from above.</span></li>
          <li><strong>Mochi</strong><span>It hops after you. Two stomps will beat it.</span></li>
          <li><strong>Konpeito</strong><span>Wait until its spikes go in and it turns gold.</span></li>
          <li><strong>Cotton Candy Ghost</strong><span>It drifts through the air. Stomp on it for a big bounce.</span></li>
        </ul>
      </div>
      <p class="foe-note">The boss is the Rock-Hard King. Watch the red arrow on the floor, dodge his charge, and stomp on his crown when he stops. Three stomps and you win.</p>
    </section>

    <section class="section" id="screenshots">
      <div class="section-heading">
        <p class="section-label">SCREENSHOTS</p>
        <h2>Munyu Screenshots</h2>
        <p>Scroll sideways to see every screen.</p>
      </div>
      <div class="gallery" aria-label="Munyu screenshots">
        <figure><img src="../image/Munyu/castle.jpg" alt="Set out from the castle garden" loading="lazy" width="1434" height="660" /><figcaption>Set out from the castle garden</figcaption></figure>
        <figure><img src="../image/Munyu/jump.jpg" alt="Hold to see your path, then jump" loading="lazy" width="1434" height="660" /><figcaption>Hold to see your path, then jump</figcaption></figure>
        <figure><img src="../image/Munyu/enemies.jpg" alt="Stomp on the enemies" loading="lazy" width="1434" height="660" /><figcaption>Stomp on the enemies</figcaption></figure>
        <figure><img src="../image/Munyu/boss.jpg" alt="Dodge the king’s charge" loading="lazy" width="1434" height="660" /><figcaption>Dodge the king’s charge</figcaption></figure>
        <figure><img src="../image/Munyu/slide.jpg" alt="Slide down the icy mountain" loading="lazy" width="1434" height="660" /><figcaption>Slide down the icy mountain</figcaption></figure>
        <figure><img src="../image/Munyu/story.jpg" alt="The story of the Munyu Kingdom" loading="lazy" width="1434" height="660" /><figcaption>The story of the Munyu Kingdom</figcaption></figure>
      </div>
    </section>

    <section class="section faq" id="faq" aria-labelledby="faq-heading">
      <div class="section-heading">
        <p class="section-label">FAQ</p>
        <h2 id="faq-heading">FAQ</h2>
      </div>
      <div class="faq-list">
        <details class="faq-item">
          <summary>Is Munyu free to play?</summary>
          <div class="faq-answer"><p>Munyu is a free download on the App Store. After a game over, you can watch a video ad to the end to continue where you left off. Watching is optional.</p></div>
        </details>
        <details class="faq-item">
          <summary>Can I play Munyu on iPad?</summary>
          <div class="faq-answer"><p>Yes. Munyu works on both iPhone and iPad and requires iOS 17.0 or later. It is played in landscape.</p></div>
        </details>
        <details class="faq-item">
          <summary>What kind of game is Munyu?</summary>
          <div class="faq-answer"><p>Munyu is a 3D platform game. You guide Munyu, a white bunny in a strawberry hood, through five worlds made of sweets, stomping on enemies and bouncing on jelly to win back the stolen Munyu Berries.</p></div>
        </details>
        <details class="faq-item">
          <summary>How many Munyu Berries are there?</summary>
          <div class="faq-answer"><p>There are 15 in all, three in each of the five worlds. You earn them by reaching the goal, beating every enemy and finding a hidden spot.</p></div>
        </details>
        <details class="faq-item">
          <summary>Is the game available in English?</summary>
          <div class="faq-answer"><p>The text in the game is in Japanese only.</p></div>
        </details>
        <details class="faq-item">
          <summary>Is this different from the old caterpillar game?</summary>
          <div class="faq-answer"><p>Yes. With version 3.0.0, Munyu changed from a caterpillar evolution game into a brand-new 3D platform game.</p></div>
        </details>
        <details class="faq-item">
          <summary>Does Munyu send my progress or other data anywhere?</summary>
          <div class="faq-answer"><p>Your progress is saved only on your device. The app uses Google AdMob to display ads. For details, please see our <a href="../privacy.html">Privacy Policy</a>.</p></div>
        </details>
        <details class="faq-item">
          <summary>How do I contact the developer or report a bug in Munyu?</summary>
          <div class="faq-answer"><p>Feedback, feature requests and bug reports are welcome via <a href="https://twitter.com/u11238123" target="_blank" rel="noopener">Twitter DM</a>.</p></div>
        </details>
      </div>
    </section>

    <section class="download-cta" aria-label="Download Munyu">
      <img class="download-icon" src="../image/icon/munyu.png" alt="" width="92" height="92" />
      <div class="download-copy"><h2>Step through <wbr />the picture frame.</h2><p>A soft and squishy kingdom is waiting for you.</p></div>
      <a class="button" href="https://apps.apple.com/jp/app/id1461761608" target="_blank" rel="noopener">View on the App Store</a>
    </section>

    <section class="support" id="support" aria-label="Support">
      <article class="support-card">
        <h2>Contact</h2>
        <p>We welcome your feedback, feature requests and bug reports.</p>
        <a class="text-link" href="https://twitter.com/u11238123" target="_blank" rel="noopener">Contact us via Twitter DM</a>
      </article>
      <article class="support-card">
        <h2>Privacy</h2>
        <p>Your progress is saved on your device. The app uses Google AdMob to display ads. For details, please see our Privacy Policy.</p>
        <a class="text-link" href="../privacy.html">Read the Privacy Policy</a>
      </article>
      <article class="support-card">
        <h2>Credits</h2>
        <p>Sound effects are provided by the free music library "Maou Damashii" (魔王魂).</p>
        <a class="text-link" href="https://maou.audio/" target="_blank" rel="noopener">Maou Damashii</a>
      </article>
    </section>
  </main>

  <footer>
    <div class="footer-row wrap">
      <span>© 2026 Harumi Sagawa — Apps</span>
      <a href="../index.html">Back to All Apps</a>
    </div>
  </footer>
`
};
