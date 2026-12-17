window.SITE_I18N = window.SITE_I18N || {};
(window.SITE_I18N["munyu"] = window.SITE_I18N["munyu"] || {})["zh-Hans"] = {
  title: "Munyu - 甜点王国的3D跳跃动作游戏",
  description: "Munyu 是一款3D跳跃动作游戏。和戴着草莓头套的小白兔一起，在五个由甜点构成的世界中冒险。用蓄力大跳和三段跳自由跳跃，夺回被硬邦邦国王抢走的15颗“Munyu果实”吧！",
  html: `
  <header class="hero">
    <nav class="topbar wrap" aria-label="页面导航">
      <a class="back" href="../index.html"><span aria-hidden="true">←</span> 应用列表</a>
      <div class="nav-links">
        <span data-lang-slot></span>
        <a href="#features">特色</a>
        <a href="#worlds">世界</a>
        <a href="#enemies">敌人</a>
        <a href="#screenshots">截图</a>
        <a href="#support">支持</a>
      </div>
    </nav>

    <div class="hero-grid wrap">
      <div class="hero-copy">
        <div class="app-brand">
          <img class="app-icon" src="../image/icon/munyu.png" alt="Munyu 的应用图标" width="84" height="84" />
          <div><strong>Munyu</strong><span>支持 iPhone 与 iPad</span></div>
        </div>
        <h1>软绵绵，<wbr />蹦蹦跳！<br /><em>甜点王国<wbr />大冒险！</em></h1>
        <p class="lead">和草莓兔“Munyu”一起，<wbr />在甜点做成的世界里<wbr />蹦蹦跳跳的<wbr />3D动作游戏。<wbr />从硬邦邦国王手中<wbr />夺回“Munyu果实”，<wbr />让软绵绵的王国<wbr />恢复原样吧！</p>
        <div class="actions">
          <a class="button primary" href="https://apps.apple.com/jp/app/id1461761608" target="_blank" rel="noopener">在 App Store 查看</a>
          <a class="button secondary" href="#features">查看特色</a>
        </div>
        <ul class="hero-note" aria-label="支持信息">
          <li>5个宽广的世界</li>
          <li>共有15颗果实</li>
          <li>免费下载</li>
        </ul>
      </div>
      <div class="hero-visual">
        <img class="hero-main" src="../image/Munyu/munyu.jpg" alt="Munyu" width="900" height="900" />
        <img class="hero-shot left" src="../image/Munyu/jump.jpg" alt="按住查看轨迹，瞄准大跳" width="1434" height="660" />
        <img class="hero-shot right" src="../image/Munyu/boss.jpg" alt="躲开硬邦邦国王的冲撞" width="1434" height="660" />
      </div>
    </div>
  </header>

  <div class="statbar wrap" aria-label="应用特色">
    <div class="stat"><strong>5个世界</strong><span>草原、瀑布、雪山、火山、星空</span></div>
    <div class="stat"><strong>15颗果实</strong><span>通关、全灭、隐藏地点</span></div>
    <div class="stat"><strong>4种敌人</strong><span>还有Boss硬邦邦国王</span></div>
  </div>

  <main class="wrap">
    <section class="section" id="features">
      <div class="section-heading">
        <p class="section-label">FEATURES</p>
        <h2>跳跃，<wbr />就是这么爽快。</h2>
        <p>左侧摇杆移动，右侧按钮跳跃。基本操作只有这些。</p>
      </div>
      <div class="features">
        <article class="feature">
          <div class="feature-icon" aria-hidden="true">🎯</div>
          <h3>能瞄准的蓄力大跳</h3>
          <p>按住按钮越久，跳得越高。按住时会显示轨迹和落点，远处的平台也能瞄准落地。</p>
        </article>
        <article class="feature">
          <div class="feature-icon" aria-hidden="true">🤸</div>
          <h3>三段跳与蹬墙跳</h3>
          <p>奔跑时配合落地节奏连按三次，第三次就会变成空翻大跳。在蛋糕悬崖上，还能蹬着墙壁往上爬。</p>
        </article>
        <article class="feature">
          <div class="feature-icon" aria-hidden="true">🍮</div>
          <h3>踩上去会下陷的甜点平台</h3>
          <p>果冻、布丁、马卡龙、泡泡，踩上去都会软软地下陷。从空中急速下坠的“Munyu冲压”能让你弹得更高。</p>
        </article>
        <article class="feature">
          <div class="feature-icon" aria-hidden="true">🍓</div>
          <h3>夺回柔软王国的故事</h3>
          <p>讨厌一切柔软之物的硬邦邦国王抢走了所有“Munyu果实”，王国因此褪去了颜色。收集的果实越多，城堡广场的色彩就越鲜艳。</p>
        </article>
      </div>
    </section>

    <section class="section" id="worlds">
      <div class="section-heading">
        <p class="section-label">WORLDS</p>
        <h2>甜点做成的<wbr />5个宽广世界。</h2>
        <p>跳进城堡广场的画框，冒险就开始了。收集的“Munyu果实”越多，开放的世界也越多。</p>
      </div>
      <div class="areas">
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_island.jpg" alt="水滴之岛" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 1</small><h3>水滴之岛</h3><p>探索草原和离岛，收集金色水滴，在风车前与硬邦邦国王对决。</p>
        </article>
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_jelly.jpg" alt="弹弹瀑布攀登" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 2</small><h3>弹弹瀑布攀登</h3><p>踩着移动的果冻登上瀑布顶端。在果冻上按住按钮可以跳得更高。</p>
        </article>
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_ice.jpg" alt="沙沙冰雪大回转" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 3</small><h3>沙沙冰雪大回转</h3><p>从山顶一口气滑下，穿过5道旗门。</p>
        </article>
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_chocolate.jpg" alt="浓浓巧克力火山" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 4</small><h3>浓浓巧克力火山</h3><p>踩碎5个封印，前往火山口。掉进巧克力海会减少一颗心。</p>
        </article>
        <article class="area">
          <div class="area-media"><img src="../image/Munyu/world_night.jpg" alt="群星环绕的天空城" loading="lazy" width="1434" height="660" /></div>
          <small>WORLD 5</small><h3>群星环绕的天空城</h3><p>在轻飘飘的星空中环游5个月亮，在天空城前展开最终决战。</p>
        </article>
      </div>
    </section>

    <section class="section foe-panel" id="enemies" aria-labelledby="foe-heading">
      <div class="section-heading">
        <p class="section-label">ENEMIES</p>
        <h2 id="foe-heading">踩踏的时机，<wbr />决定胜负。</h2>
        <p>不同的敌人有不同的打法。每打倒5个敌人，恢复1颗心。</p>
      </div>
      <div class="foe-grid">
        <img src="../image/Munyu/enemies.jpg" alt="踩倒敌人" loading="lazy" width="1434" height="660" />
        <ul class="foes">
          <li><strong>铁甲士兵</strong><span>从上方踩它金色的顶盖。</span></li>
          <li><strong>麻糬</strong><span>会蹦跳着追来，踩两次就能打倒。</span></li>
          <li><strong>金平糖</strong><span>等尖刺收回、变成金色时再踩。</span></li>
          <li><strong>棉花糖幽灵</strong><span>在空中飘来飘去，踩上去会高高弹起。</span></li>
        </ul>
      </div>
      <p class="foe-note">Boss 是硬邦邦国王。看清地面的红色箭头，躲开冲撞，趁他停下时踩他的王冠。踩中三次就能获胜。</p>
    </section>

    <section class="section" id="screenshots">
      <div class="section-heading">
        <p class="section-label">SCREENSHOTS</p>
        <h2>Munyu 截图</h2>
        <p>左右滑动即可查看所有画面。</p>
      </div>
      <div class="gallery" aria-label="Munyu 的截图">
        <figure><img src="../image/Munyu/castle.jpg" alt="从城堡广场出发冒险" loading="lazy" width="1434" height="660" /><figcaption>从城堡广场出发冒险</figcaption></figure>
        <figure><img src="../image/Munyu/jump.jpg" alt="按住查看轨迹，瞄准大跳" loading="lazy" width="1434" height="660" /><figcaption>按住查看轨迹，瞄准大跳</figcaption></figure>
        <figure><img src="../image/Munyu/enemies.jpg" alt="踩倒敌人" loading="lazy" width="1434" height="660" /><figcaption>踩倒敌人</figcaption></figure>
        <figure><img src="../image/Munyu/boss.jpg" alt="躲开硬邦邦国王的冲撞" loading="lazy" width="1434" height="660" /><figcaption>躲开硬邦邦国王的冲撞</figcaption></figure>
        <figure><img src="../image/Munyu/slide.jpg" alt="从冰雪山上滑下" loading="lazy" width="1434" height="660" /><figcaption>从冰雪山上滑下</figcaption></figure>
        <figure><img src="../image/Munyu/story.jpg" alt="Munyu 王国的故事" loading="lazy" width="1434" height="660" /><figcaption>Munyu 王国的故事</figcaption></figure>
      </div>
    </section>

    <section class="section faq" id="faq" aria-labelledby="faq-heading">
      <div class="section-heading">
        <p class="section-label">FAQ</p>
        <h2 id="faq-heading">常见问题</h2>
      </div>
      <div class="faq-list">
        <details class="faq-item">
          <summary>Munyu 可以免费玩吗？</summary>
          <div class="faq-answer"><p>Munyu 可在 App Store 免费下载。游戏结束时，看完一段视频广告就能从中断处继续。是否观看由您决定。</p></div>
        </details>
        <details class="faq-item">
          <summary>Munyu 可以在 iPad 上玩吗？</summary>
          <div class="faq-answer"><p>可以。Munyu 支持 iPhone 和 iPad，需要 iOS 17.0 或更高版本，以横屏方式游玩。</p></div>
        </details>
        <details class="faq-item">
          <summary>Munyu 是什么样的游戏？</summary>
          <div class="faq-answer"><p>这是一款3D跳跃动作游戏。操控戴着草莓头套的小白兔“Munyu”，在五个由甜点构成的世界中冒险，踩倒敌人、借果冻弹跳，夺回被抢走的“Munyu果实”。</p></div>
        </details>
        <details class="faq-item">
          <summary>“Munyu果实”一共有多少颗？</summary>
          <div class="faq-answer"><p>一共15颗，五个世界各有3颗。到达终点、打倒所有敌人、找到隐藏地点，都能获得果实。</p></div>
        </details>
        <details class="faq-item">
          <summary>游戏支持中文吗？</summary>
          <div class="faq-answer"><p>游戏内的文字目前只有日语。</p></div>
        </details>
        <details class="faq-item">
          <summary>这和以前的毛毛虫游戏不一样吗？</summary>
          <div class="faq-answer"><p>不一样。从 3.0.0 版本起，Munyu 由毛毛虫进化动作游戏全面更新为3D跳跃动作游戏。</p></div>
        </details>
        <details class="faq-item">
          <summary>Munyu 会向外部发送游戏记录等数据吗？</summary>
          <div class="faq-answer"><p>游戏记录仅保存在您的设备上。应用使用 Google AdMob 显示广告。详情请参阅<a href="../privacy.html">隐私政策</a>。</p></div>
        </details>
        <details class="faq-item">
          <summary>如何联系 Munyu 的开发者或反馈问题？</summary>
          <div class="faq-answer"><p>欢迎通过 <a href="https://twitter.com/u11238123" target="_blank" rel="noopener">Twitter 私信</a>提出意见、建议或反馈问题。</p></div>
        </details>
      </div>
    </section>

    <section class="download-cta" aria-label="下载 Munyu">
      <img class="download-icon" src="../image/icon/munyu.png" alt="" width="92" height="92" />
      <div class="download-copy"><h2>来吧，<wbr />跳进画框的另一边。</h2><p>软绵绵的王国正在等着你。</p></div>
      <a class="button" href="https://apps.apple.com/jp/app/id1461761608" target="_blank" rel="noopener">在 App Store 查看</a>
    </section>

    <section class="support" id="support" aria-label="支持信息">
      <article class="support-card">
        <h2>联系我们</h2>
        <p>欢迎提出意见、建议或反馈问题。</p>
        <a class="text-link" href="https://twitter.com/u11238123" target="_blank" rel="noopener">通过 Twitter 私信联系</a>
      </article>
      <article class="support-card">
        <h2>隐私</h2>
        <p>游戏记录保存在设备中。此外，本应用使用 Google AdMob 显示广告。详情请参阅隐私政策。</p>
        <a class="text-link" href="../privacy.html">阅读隐私政策</a>
      </article>
      <article class="support-card">
        <h2>致谢</h2>
        <p>音效使用了免费音乐素材网站“魔王魂”的素材。</p>
        <a class="text-link" href="https://maou.audio/" target="_blank" rel="noopener">魔王魂</a>
      </article>
    </section>
  </main>

  <footer>
    <div class="footer-row wrap">
      <span>© 2026 Harumi Sagawa — Apps</span>
      <a href="../index.html">返回应用列表</a>
    </div>
  </footer>
`
};
