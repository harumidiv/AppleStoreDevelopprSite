window.SITE_I18N = window.SITE_I18N || {};
(window.SITE_I18N["SwitchCapture"] = window.SITE_I18N["SwitchCapture"] || {})["ko"] = {
  title: "CapMoni - 지원",
  description: "CapMoni는 Nintendo Switch를 iPad에 연결해 게임 화면을 iPad에서 바로 볼 수 있게 해 주는 앱입니다.",
  html: `

  <header>

    <div data-lang-slot style="display:flex;justify-content:flex-end;margin:-40px -4px 20px;"></div>
    <h1>CapMoni</h1>
    <p>Switch 화면을 iPad에 띄우는 iPad 전용 앱</p>
  </header>

  <main class="container">

    <section class="section">
      <h2>앱 소개</h2>
      <div class="media-card">
        <img src="../image/icon/switch-svc-icon-deleteAlpha.png" alt="앱 아이콘" />
        <div>
          <p>‘CapMoni’는 Nintendo Switch™를 iPad에 연결해 게임 화면을 표시할 수 있는 앱입니다.</p>
          <p>연결하기만 하면 바로 캡처가 시작됩니다. 소리가 나오지 않는 경우에는 Nintendo Switch™를 iPad에 연결한 상태에서 앱을 한 번 강제 종료해 캐시를 지운 뒤 다시 열어 주세요.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <h2>앱 기능</h2>
      <p>간단한 조작만으로 Switch 캡처 화면을 바로 iPad에 표시할 수 있습니다.</p>
      <h3>주요 기능</h3>
      <ul class="feature-list">
        <li>HDMI 기기의 영상을 iPad 화면에 표시</li>
        <li>게임 등의 소리도 iPad 스피커로 재생</li>
        <li>처음이어도 헤매지 않는 연결 방법 튜토리얼 제공</li>
      </ul>
      <div class="screenshots-group">
        <img src="../image/SwitchCapture/01_start.jpg" alt="설정 없이 바로 사용" class="screenshot" />
        <img src="../image/SwitchCapture/02_permission.jpg" alt="권한 두 개만 허용하면 준비 완료" class="screenshot" />
        <img src="../image/SwitchCapture/03_game.jpg" alt="iPad가 게임 모니터로 변신" class="screenshot" />
      </div>
    </section>

    <section class="section">
      <h2>사용 방법(연결 순서)</h2>
      <p>어려운 설정은 필요 없습니다. 캡처 보드를 연결하고 버튼만 누르면 바로 영상과 소리를 표시할 수 있습니다.</p>
      <ol class="step-list">
        <li>게임기 등 HDMI 출력을 지원하는 기기에 HDMI 케이블을 연결합니다</li>
        <li>HDMI 케이블을 UVC 지원 캡처 보드에 연결합니다</li>
        <li>캡처 보드를 iPad의 USB-C 단자에 연결합니다</li>
        <li>앱을 실행하고 카메라와 마이크 접근을 허용합니다</li>
        <li>'캡처 시작' 버튼을 누르면 연결한 기기의 영상이 표시됩니다</li>
      </ol>
    </section>

    <section class="section">
      <h2>사용 환경 및 이용 안내</h2>
      <ul class="feature-list">
        <li>USB-C 단자가 있는 iPadOS 17.0 이상의 iPad</li>
        <li>UVC(USB Video Class) 지원 캡처 보드</li>
        <li>Nintendo Switch™ 등 HDMI 출력을 지원하는 기기</li>
      </ul>
      <p class="note">※UVC 지원이란 드라이버 없이 USB에 꽂기만 하면 영상을 가져올 수 있는 규격입니다. 제품 사양에 'UVC 지원'이라고 적힌 제품을 사용해 주세요.</p>
      <p class="note">※카메라 권한은 영상 표시에만, 마이크 권한은 소리 재생에만 사용합니다.</p>
    </section>

    <section class="section faq" id="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading">자주 묻는 질문</h2>
      <div class="faq-list">
        <details class="faq-item">
          <summary>CapMoni는 무료인가요?</summary>
          <div class="faq-answer"><p>CapMoni는 App Store에서 무료로 다운로드할 수 있습니다.</p></div>
        </details>
        <details class="faq-item">
          <summary>CapMoni는 iPhone에서도 쓸 수 있나요?</summary>
          <div class="faq-answer"><p>CapMoni의 지원 기기는 iPad입니다. USB-C 단자가 있는 iPadOS 17.0 이상의 iPad에서 사용해 주세요.</p></div>
        </details>
        <details class="faq-item">
          <summary>CapMoni에는 어떤 캡처 보드를 쓸 수 있나요?</summary>
          <div class="faq-answer"><p>UVC(USB Video Class)를 지원하는 캡처 보드를 쓸 수 있습니다. 제품 사양에 'UVC 지원'이라고 적힌 제품을 사용해 주세요.</p></div>
        </details>
        <details class="faq-item">
          <summary>Nintendo Switch™ 외의 게임기도 연결할 수 있나요?</summary>
          <div class="faq-answer"><p>네. HDMI 출력을 지원하는 기기라면 Nintendo Switch™ 외의 게임기 등도 iPad에 표시할 수 있습니다.</p></div>
        </details>
        <details class="faq-item">
          <summary>CapMoni에서 소리가 나오지 않을 때는?</summary>
          <div class="faq-answer"><p>Nintendo Switch™를 iPad에 연결한 상태에서 앱을 한 번 강제 종료해 캐시를 지운 뒤 다시 열어 주세요. 소리를 재생하려면 마이크 접근 허용이 필요합니다.</p></div>
        </details>
        <details class="faq-item">
          <summary>카메라와 마이크 권한은 어디에 쓰이나요?</summary>
          <div class="faq-answer"><p>카메라 권한은 영상 표시에만, 마이크 권한은 소리 재생에만 사용합니다. 이 정보는 기기 안에서만 처리하며 외부로 전송하지 않습니다.</p></div>
        </details>
        <details class="faq-item">
          <summary>CapMoni 문의는 어디로 하나요?</summary>
          <div class="faq-answer"><p>의견, 요청 사항, 버그 제보는 개발자의 Twitter(<a href="https://twitter.com/u11238123" target="_blank" rel="noopener">@u11238123</a>)에서 받고 있습니다.</p></div>
        </details>
      </div>
    </section>

    <section class="section">
      <h2>문의하기</h2>
      <p>앱에 관한 의견, 요청 사항, 버그 신고 등 무엇이든 편하게 문의해 주세요.</p>
      <div class="btn-group">
        <a href="https://twitter.com/u11238123" target="_blank" rel="noopener" class="btn">Twitter로 문의하기</a>
      </div>
    </section>

    <section class="section">
      <h2>개인정보 처리방침</h2>
      <p>‘CapMoni’는 사용자의 개인정보를 존중합니다.</p>
      <p>이 앱은 개인을 식별할 수 있는 정보를 일절 수집하지 않습니다. 자세한 내용은 아래에서 확인해 주세요.</p>
      <div class="btn-group">
        <a href="../privacy.html" class="btn">개인정보 처리방침 읽기</a>
      </div>
    </section>

  </main>

  <footer>
    <p>Harumi Sagawa — Apps</p>
    <p>
        <a href="../index.html">홈으로 돌아가기</a>
    </p>
  </footer>

`
};
