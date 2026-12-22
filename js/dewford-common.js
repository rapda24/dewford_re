/* Shared markup for index.html and the new DEWFORD subpages.
 * Edit header, footer or floating here; every page uses the same source.
 * Loaded before dewford-ui.js and the template scripts. No fetch/build required.
 */
(() => {
  'use strict';
  const components = {
    inquiry: `<form id="dewford-inquiry-form" class="dewford-about-form">
                    <h3>입학·교육 상담 신청</h3>
                    <div class="dewford-about-fields">
                      <label>Parent/Guardian Name <span aria-hidden="true">*</span><input name="name" autocomplete="name" maxlength="80" required></label>
                      <label>Phone Number <span aria-hidden="true">*</span><input name="phone" type="tel" autocomplete="tel" maxlength="30" required placeholder="010-0000-0000"></label>
                      <label>Email Address<input name="email" type="email" autocomplete="email" maxlength="254"></label>
                      <label>Program of Interest <span aria-hidden="true">*</span><select name="program" required>
                          <option value="">Select an option</option>
                          <option>International Early Learning Program</option>
                          <option>Early English Path Program</option>
                          <option>International Primary Program</option>
                          <option>Other Consultations</option>
                        </select></label>
                      <label class="form-wide">Your Message<textarea name="message" rows="3" maxlength="3000" placeholder="아이의 연령과 궁금하신 내용을 남겨주세요."></textarea></label>
                    </div>
                    <div hidden aria-hidden="true">
                      <label>Website<input name="website" tabindex="-1" autocomplete="off"></label>
                    </div>
                    <label class="form-consent">
                      <input name="consent" type="checkbox" required>
                      <span>상담 답변을 위한 성함, 연락처, 이메일 및 상담 내용의 수집·이용에 동의합니다. 정보는 상담 목적으로 저장되며 ADMIN@DEWFORD.COM으로 삭제를 요청할 수 있습니다.</span>
                    </label>
                    <button class="theme-btn btn-style-two" type="submit">
                      <span class="btn-title">상담 신청하기</span>
                      <i class="icon fa-light fa-arrow-right" aria-hidden="true"></i>
                    </button>
                    <p class="dewford-form-status" role="status" aria-live="polite"></p>
                  </form>`,
    header: `<header class="dewford-header">
<a class="dewford-brand dewford-logo" href="index.html" aria-label="DEWFORD INTERNATIONAL COLLEGE 홈"><img class="dewford-logo-symbol" src="images/common/symbol_2.png" width="311" height="311" alt=""><img class="dewford-logo-text" src="images/common/logo-text.svg" width="224" height="51" alt=""></a>
<nav class="dewford-desktop-nav" aria-label="주 메뉴"><ul id="dewford-menu" class="dewford-navigation">
                            <li class="menu-item menu-item-has-children"><a lang="en" href="why-dewford.html"><span
                                  class="pxl-menu-item-text">ABOUT DEWFORD</span></a>
                              <ul class="sub-menu">
                                <li class="menu-item"><a href="why-dewford.html"><span>Why DEWFORD</span></a></li>
                                <li class="menu-item"><a href="educational-philosophy.html"><span>Vision &amp;
                                      Mission</span></a></li>
                              </ul>
                            </li>
                            <li class="menu-item menu-item-has-children"><a lang="en"
                                href="rolling-enrollment.html"><span class="pxl-menu-item-text">ADMISSIONS</span></a>
                              <ul class="sub-menu">
                                <li class="menu-item"><a href="rolling-enrollment.html"><span>Rolling
                                      Admissions</span></a></li>
                                <li class="menu-item"><a href="admissions-inquiry.html"><span>Apply Now</span></a></li>
                              </ul>
                            </li>
                            <li class="menu-item menu-item-has-children"><a lang="en"
                                href="international-preschool.html"><span class="pxl-menu-item-text">PROGRAMS</span></a>
                              <ul class="sub-menu">
                                <li class="menu-item"><a href="international-preschool.html"><span>International Early
                                      Learning Program</span></a></li>
                                <li class="menu-item"><a href="elementary-international.html"><span>International
                                      Primary Program</span></a></li>
                                <li class="menu-item"><a href="elementary-esl.html"><span>Primary ESL Program</span></a>
                                </li>
                              </ul>
                            </li>
                            <li class="menu-item menu-item-has-children"><a lang="en"
                                href="preschool-calendar.html"><span class="pxl-menu-item-text">CALENDAR</span></a>
                              <ul class="sub-menu">
                                <li class="menu-item"><a href="preschool-calendar.html"><span>International Early
                                      Learning Calendar</span></a></li>
                                <li class="menu-item"><a href="elementary-calendar.html"><span>Primary Learning Calander</span></a></li>
                                <li class="menu-item"><a href="event.html"><span>Events</span></a></li>
                              </ul>
                            </li>
                            <li class="menu-item"><a lang="en" href="contact.html"><span
                                  class="pxl-menu-item-text">CONTACT</span></a></li>
                          </ul></nav>
<div class="dewford-header-actions"><a class="dewford-email" href="mailto:ADMIN@DEWFORD.COM"><svg class="dewford-contact-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg><span>ADMIN@DEWFORD.COM</span></a><button class="dewford-menu-toggle" type="button" aria-label="전체 메뉴 열기" aria-expanded="false" aria-controls="dewford-drawer"><span class="dewford-menu-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></button><a class="dewford-header-talk" href="admissions-inquiry.html"><span aria-hidden="true">+</span>LET’S TALK</a></div>
</header>
<dialog id="dewford-drawer" class="dewford-drawer" aria-label="전체 메뉴">
<button class="dewford-menu-close" type="button" aria-label="전체 메뉴 닫기"><span>Close</span><span class="dewford-menu-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></button>
<div class="dewford-dialog-layout">
  <div class="dewford-dialog-story"><h2>영어로 생각하고 표현하는 아이로.<br>DEWFORD에서<span class="dewford-dialog-story-space"> </span><br class="dewford-dialog-story-break">배움의 가능성을 넓혀갑니다.</h2><img class="dewford-dialog-photo" src="images/common/menu-learning.webp" width="1920" height="1183" alt="함께 책을 읽는 아버지와 아이"></div>
  <div class="dewford-dialog-navigation">
    <div class="dewford-dialog-crest" aria-hidden="true"><svg viewBox="0 0 160 160"><defs><path id="dewford-crest-circle" d="M80,80 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0"/></defs><text><textPath href="#dewford-crest-circle" textLength="410">DEWFORD · LEARN · THINK · EXPRESS · </textPath></text></svg><img src="images/common/symbol_4.png" width="311" height="311" alt=""></div>
    <nav aria-label="전체 메뉴"><ul class="dewford-dialog-links"><li><div class="dewford-dialog-row"><button class="dewford-dialog-parent" type="button" aria-expanded="false" aria-controls="dewford-dialog-sub-0">ABOUT DEWFORD</button><button class="dewford-submenu-toggle" type="button" aria-expanded="false" aria-controls="dewford-dialog-sub-0" aria-label="ABOUT DEWFORD 하위 메뉴"><span aria-hidden="true">+</span></button></div><ul id="dewford-dialog-sub-0" class="dewford-dialog-submenu" hidden><li><a href="why-dewford.html">Why DEWFORD</a></li><li><a href="educational-philosophy.html">Vision &amp; Mission</a></li></ul></li><li><div class="dewford-dialog-row"><button class="dewford-dialog-parent" type="button" aria-expanded="false" aria-controls="dewford-dialog-sub-1">ADMISSIONS</button><button class="dewford-submenu-toggle" type="button" aria-expanded="false" aria-controls="dewford-dialog-sub-1" aria-label="ADMISSIONS 하위 메뉴"><span aria-hidden="true">+</span></button></div><ul id="dewford-dialog-sub-1" class="dewford-dialog-submenu" hidden><li><a href="rolling-enrollment.html">Rolling Admissions</a></li><li><a href="admissions-inquiry.html">Apply Now</a></li></ul></li><li><div class="dewford-dialog-row"><button class="dewford-dialog-parent" type="button" aria-expanded="false" aria-controls="dewford-dialog-sub-2">PROGRAMS</button><button class="dewford-submenu-toggle" type="button" aria-expanded="false" aria-controls="dewford-dialog-sub-2" aria-label="PROGRAMS 하위 메뉴"><span aria-hidden="true">+</span></button></div><ul id="dewford-dialog-sub-2" class="dewford-dialog-submenu" hidden><li><a href="international-preschool.html">International Early Learning Program</a></li><li><a href="elementary-international.html">International Primary Program</a></li><li><a href="elementary-esl.html">Primary ESL Program</a></li></ul></li><li><div class="dewford-dialog-row"><button class="dewford-dialog-parent" type="button" aria-expanded="false" aria-controls="dewford-dialog-sub-3">CALENDAR</button><button class="dewford-submenu-toggle" type="button" aria-expanded="false" aria-controls="dewford-dialog-sub-3" aria-label="CALENDAR 하위 메뉴"><span aria-hidden="true">+</span></button></div><ul id="dewford-dialog-sub-3" class="dewford-dialog-submenu" hidden><li><a href="preschool-calendar.html">International Early Learning Calendar</a></li><li><a href="elementary-calendar.html">Primary Learning Calander</a></li><li><a href="event.html">Events</a></li></ul></li><li><div class="dewford-dialog-row"><a href="contact.html">CONTACT</a></div></li></ul></nav>
  </div>
</div>
</dialog>`,
    footer: `<footer class="main-footer footer-style-home-two dewford-footer">
 <div class="widgets-section"><div class="auto-container"><div class="row">
  <div class="upper-box col-lg-12"><div class="footer-logo"><a class="dewford-logo" href="index.html" aria-label="DEWFORD INTERNATIONAL COLLEGE 홈"><img class="dewford-logo-symbol" src="images/common/symbol_2.png" width="311" height="311" alt=""><img class="dewford-logo-text" src="images/common/logo-text.svg" width="224" height="51" alt=""></a></div><div class="text">영어를 통해 세상을 이해하고, 스스로 질문하며<span class="dewford-footer-intro-space"> </span><br class="dewford-footer-intro-break">자신의 생각과 논리를 표현하는 아이로 성장합니다.</div><div class="dewford-footer-socials" role="group" aria-label="DEWFORD 소셜 채널"><a class="dewford-footer-social dewford-social-kakao"
                              href="http://pf.kakao.com/_vHKlxj/chat" target="_blank" rel="noopener noreferrer" aria-label="카카오톡 채팅 상담 (새 창)" title="카카오톡"><svg
                                aria-hidden="true" width="28" height="28" viewBox="0 0 32 32">
                                <path fill="currentColor"
                                  d="M16 5C8.8 5 3 9.4 3 14.8c0 3.5 2.4 6.5 6 8.2l-1.5 5.2 6-3.7c.8.1 1.7.2 2.5.2 7.2 0 13-4.4 13-9.9S23.2 5 16 5Z" />
                                <text x="16" y="18" text-anchor="middle" fill="#fee500" font-family="Arial,sans-serif"
                                  font-size="7.5" font-weight="700">TALK</text>
                              </svg></a><a class="dewford-footer-social dewford-social-naver" href="https://talk.naver.com/profile/wqvj07x" target="_blank" rel="noopener noreferrer" aria-label="네이버 톡톡 상담 (새 창)" title="네이버 톡톡 상담"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M3 3h6l6 9V3h6v18h-6l-6-9v9H3z"/></svg></a><a class="dewford-footer-social dewford-social-blog" href="https://blog.naver.com/dewford_college" target="_blank" rel="noopener noreferrer" aria-label="네이버 블로그 (새 창)" title="네이버 블로그"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 32 32"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M7 5h18a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3h-7l-5 4v-4H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"/><text x="16" y="16" text-anchor="middle" fill="currentColor" font-family="Arial,sans-serif" font-size="9" font-weight="700">blog</text></svg></a><a class="dewford-footer-social dewford-social-instagram" href="https://www.instagram.com/dewfordcoltd/" target="_blank" rel="noopener noreferrer"
                              aria-label="인스타그램" title="인스타그램"><svg aria-hidden="true" width="22" height="22"
                                viewBox="0 0 24 24">
                                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor"
                                  stroke-width="1.8" />
                                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8" />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                              </svg></a><a class="dewford-footer-social dewford-social-facebook" href="https://www.facebook.com/profile.php?id=61595122751751" target="_blank" rel="noopener noreferrer"
                              aria-label="페이스북" title="페이스북"><svg aria-hidden="true" width="22" height="22"
                                viewBox="0 0 24 24">
                                <path fill="currentColor"
                                  d="M14 22v-9h3l.5-4H14V7c0-1.1.3-2 2-2h2V1.4A25 25 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v9Z" />
                              </svg></a><a class="dewford-footer-social dewford-social-youtube" href="#none"
                              aria-label="유튜브" title="유튜브"><svg aria-hidden="true" width="22" height="22"
                                viewBox="0 0 24 24">
                                <path fill="currentColor"
                                  d="M21.6 6.3a2.7 2.7 0 0 0-1.9-1.9C18 4 12 4 12 4s-6 0-7.7.4a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 5.7 2.7 2.7 0 0 0 1.9 1.9C6 20 12 20 12 20s6 0 7.7-.4a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-5.7Z" />
                                <path class="dewford-youtube-play" fill="#f00" d="m10 8 6 4-6 4Z" />
                              </svg></a></div></div>
  <div class="footer-column col-xl-5"><div class="about-widget">
   <h2 class="footer-title">Think in English. Express with Confidence.</h2>
   <div class="footer-text">Every child’s learning journey is unique. <br />Let’s find the right path for your child at Dewford.</div>
   <a class="theme-btn btn-style-two" href="admissions-inquiry.html"><span class="btn-title">Admissions Inquiry</span><i class="icon fa-light fa-arrow-right" aria-hidden="true"></i></a>
  </div></div>
  <div class="dewford-footer-menu-grid col-xl-7">  <nav class="footer-column " aria-label="ABOUT DEWFORD"><div class="footer-widget"><h4 class="widget-title"><span class="dewford-footer-desktop-label">ABOUT DEWFORD</span><a class="dewford-footer-mobile-link" href="why-dewford.html">ABOUT DEWFORD</a></h4><ul class="user-links"><li><a href="why-dewford.html">Why DEWFORD</a></li><li><a href="educational-philosophy.html">Vision &amp; Mission</a></li><li><a href="rolling-enrollment.html">Admissions</a></li></ul></div></nav><nav class="footer-column " aria-label="PROGRAMS"><div class="footer-widget"><h4 class="widget-title"><span class="dewford-footer-desktop-label">PROGRAMS</span><a class="dewford-footer-mobile-link" href="international-preschool.html">PROGRAMS</a></h4><ul class="user-links"><li><a href="international-preschool.html">International Early Learning</a></li><li><a href="elementary-international.html">International Primary</a></li><li><a href="elementary-esl.html">Primary ESL</a></li></ul></div></nav><nav class="footer-column " aria-label="QUICK LINKS"><div class="footer-widget"><h4 class="widget-title"><span class="dewford-footer-desktop-label">QUICK LINKS</span><a class="dewford-footer-mobile-link" href="contact.html">QUICK LINKS</a></h4><ul class="user-links"><li><a href="preschool-calendar.html">Calendar</a></li><li><a href="admissions-inquiry.html">Admissions Inquiry</a></li><li><a href="contact.html">Contact</a></li></ul></div></nav></div>
  <div class="footer-column col-xl-7 offset-xl-5 dewford-footer-contact-row"><div class="row clearfix">
   <div class="info-box col-md-5"><div class="info">
    <a class="dewford-footer-contact-value" href="tel:0264011012"><svg class="dewford-footer-info-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z"/></svg><span class="dewford-contact-desktop-label">PHONE</span><span class="dewford-contact-value-text">02-6401-1012</span></a>
    <a class="dewford-footer-contact-value" href="mailto:ADMIN@DEWFORD.COM"><svg class="dewford-footer-info-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg><span class="dewford-contact-desktop-label">EMAIL</span><span class="dewford-contact-value-text">ADMIN@DEWFORD.COM</span></a>
   </div></div>
   <div class="info-box col-md-7"><div class="info">
    <a class="dewford-footer-contact-value" href="contact.html"><svg class="dewford-footer-info-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><span class="dewford-contact-desktop-label">ADDRESS</span><span class="dewford-contact-value-text">(04392) 서울시 용산구 장문로27, <br>청화아파트 상가 1층 #101호</span></a>
   </div></div>
  </div></div>
 </div><div class="footer-bottom"><div class="copyright"><span>© 2026 DEWFORD INTERNATIONAL COLLEGE. All rights reserved.</span><a class="dewford-footer-login" href="/admin-login.html" aria-label="관리자 로그인" title="관리자 로그인"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5M4 12h11m-4-4 4 4-4 4"/></svg></a></div><div class="dewford-footer-registration"><span>듀포드인터내셔널컬리지어학원</span><span>학원등록번호 제3355호</span></div></div></div></div>
</footer>`,
    floating: `  <nav class="dewford-floating-links" aria-label="빠른 안내">
    <ul>
      <li><a href="admissions-inquiry.html"><span>Admissions Inquiry</span><svg aria-hidden="true" width="20"
            height="20" viewBox="0 0 24 24" fill="none">
            <path d="M4 12h16M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.5" />
          </svg></a></li>
      <li><a href="international-preschool.html"><span>Programs</span><svg aria-hidden="true" width="20" height="20"
            viewBox="0 0 24 24" fill="none">
            <path d="M4 12h16M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.5" />
          </svg></a></li>
      <li><a href="preschool-calendar.html"><span>Calendar</span><svg aria-hidden="true" width="20" height="20"
            viewBox="0 0 24 24" fill="none">
            <path d="M4 12h16M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.5" />
          </svg></a></li>
      <li><a href="contact.html"><span>Visit Us</span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
            fill="none">
            <path d="M4 12h16M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.5" />
          </svg></a></li>
    </ul>
  </nav>
  <a class="dewford-kakao-floating" href="http://pf.kakao.com/_vHKlxj/chat" target="_blank" rel="noopener noreferrer" aria-label="카카오톡 채팅 상담 (새 창)" title="카카오톡 채팅 상담"><img src="images/common/kakao-talk.svg" width="28" height="28" alt=""></a>
  <a class="dewford-naver-floating" href="https://talk.naver.com/profile/wqvj07x" target="_blank" rel="noopener noreferrer" aria-label="네이버 톡톡 상담 (새 창)" title="네이버 톡톡 상담"><img src="images/common/naver-logo.svg" width="24" height="24" alt=""></a>
  <button class="dewford-scroll-top pxl-scroll-top" type="button" aria-label="맨 위로" title="맨 위로" hidden>
    <svg class="dewford-scroll-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <svg class="pxl-scroll-progress-circle" viewBox="-1 -1 102 102" aria-hidden="true"><path pathLength="100" d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"/></svg>
  </button>`,
  };
  // English copy is independent; keep program values compatible with the API.
   const inquiryEnglish = `<form id="dewford-inquiry-form" class="dewford-about-form" lang="en">
    <h3>Admissions &amp; Education Inquiry</h3>
    <div class="dewford-about-fields">
      <label>Parent/Guardian Name <span aria-hidden="true">*</span><input name="name" autocomplete="name" maxlength="80" required></label>
      <label>Phone Number <span aria-hidden="true">*</span><input name="phone" type="tel" autocomplete="tel" maxlength="30" required placeholder="010-0000-0000"></label>
      <label>Email<input name="email" type="email" autocomplete="email" maxlength="254"></label>
      <label>Program of Interest <span aria-hidden="true">*</span><select name="program" required>
        <option value="">Please select</option>
        <option value="국제 유치부">International Preschool</option>
        <option value="유치 방과후">Preschool After-School Program</option>
        <option value="초등 방과후">Elementary After-School Program</option>
        <option value="기타 상담">Other Inquiries</option>
      </select></label>
      <label class="form-wide">Your Message<textarea name="message" rows="3" maxlength="3000" placeholder="Please tell us your child's age and any questions you have."></textarea></label>
    </div>
    <div hidden aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
    <label class="form-consent">
      <input name="consent" type="checkbox" required>
      <span>I agree to the collection and use of my name, phone number, email address, and message to respond to my inquiry. This information will be stored for consultation purposes. I may request its deletion by emailing ADMIN@DEWFORD.COM.</span>
    </label>
    <button class="theme-btn btn-style-two" type="submit"><span class="btn-title">Submit Inquiry</span><i class="icon fa-light fa-arrow-right" aria-hidden="true"></i></button>
    <p class="dewford-form-status" role="status" aria-live="polite"></p>
  </form>`;
  // Edit English footer content here, independently of components.footer (Korean).
  const footerEnglish = `<footer lang="en" class="main-footer footer-style-home-two dewford-footer">
 <div class="widgets-section"><div class="auto-container"><div class="row">
  <div class="upper-box col-lg-12"><div class="footer-logo"><a class="dewford-logo" href="index.html" aria-label="DEWFORD INTERNATIONAL COLLEGE home"><img class="dewford-logo-symbol" src="images/common/symbol_2.png" width="311" height="311" alt=""><img class="dewford-logo-text" src="images/common/logo-text.svg" width="224" height="51" alt=""></a></div><div class="text">Through English, children explore the world, ask their own questions,<span class="dewford-footer-intro-space"> </span><br class="dewford-footer-intro-break">and learn to express their ideas and reasoning.</div><div class="dewford-footer-socials" role="group" aria-label="DEWFORD social channels"><a class="dewford-footer-social dewford-social-kakao"
                              href="http://pf.kakao.com/_vHKlxj/chat" target="_blank" rel="noopener noreferrer" aria-label="KakaoTalk chat (opens in a new tab)" title="KakaoTalk"><svg
                                aria-hidden="true" width="28" height="28" viewBox="0 0 32 32">
                                <path fill="currentColor"
                                  d="M16 5C8.8 5 3 9.4 3 14.8c0 3.5 2.4 6.5 6 8.2l-1.5 5.2 6-3.7c.8.1 1.7.2 2.5.2 7.2 0 13-4.4 13-9.9S23.2 5 16 5Z" />
                                <text x="16" y="18" text-anchor="middle" fill="#fee500" font-family="Arial,sans-serif"
                                  font-size="7.5" font-weight="700">TALK</text>
                              </svg></a><a class="dewford-footer-social dewford-social-naver" href="https://talk.naver.com/profile/wqvj07x" target="_blank" rel="noopener noreferrer" aria-label="Naver TalkTalk chat (opens in a new tab)" title="Naver TalkTalk chat"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M3 3h6l6 9V3h6v18h-6l-6-9v9H3z"/></svg></a><a class="dewford-footer-social dewford-social-blog" href="https://blog.naver.com/dewford_college" target="_blank" rel="noopener noreferrer" aria-label="Naver Blog (opens in a new tab)" title="Naver Blog"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 32 32"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M7 5h18a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3h-7l-5 4v-4H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"/><text x="16" y="16" text-anchor="middle" fill="currentColor" font-family="Arial,sans-serif" font-size="9" font-weight="700">blog</text></svg></a><a class="dewford-footer-social dewford-social-instagram" href="https://www.instagram.com/dewfordcoltd/" target="_blank" rel="noopener noreferrer"
                              aria-label="Instagram" title="Instagram"><svg aria-hidden="true" width="22" height="22"
                                viewBox="0 0 24 24">
                                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor"
                                  stroke-width="1.8" />
                                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8" />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                              </svg></a><a class="dewford-footer-social dewford-social-facebook" href="https://www.facebook.com/profile.php?id=61595122751751" target="_blank" rel="noopener noreferrer"
                              aria-label="Facebook" title="Facebook"><svg aria-hidden="true" width="22" height="22"
                                viewBox="0 0 24 24">
                                <path fill="currentColor"
                                  d="M14 22v-9h3l.5-4H14V7c0-1.1.3-2 2-2h2V1.4A25 25 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v9Z" />
                              </svg></a><a class="dewford-footer-social dewford-social-youtube" href="#none"
                              aria-label="YouTube" title="YouTube"><svg aria-hidden="true" width="22" height="22"
                                viewBox="0 0 24 24">
                                <path fill="currentColor"
                                  d="M21.6 6.3a2.7 2.7 0 0 0-1.9-1.9C18 4 12 4 12 4s-6 0-7.7.4a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 5.7 2.7 2.7 0 0 0 1.9 1.9C6 20 12 20 12 20s6 0 7.7-.4a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-5.7Z" />
                                <path class="dewford-youtube-play" fill="#f00" d="m10 8 6 4-6 4Z" />
                              </svg></a></div></div>
  <div class="footer-column col-xl-5"><div class="about-widget">
   <h2 class="footer-title">Learning to <strong>think and express<br>ideas in English</strong></h2>
   <div class="footer-text">Every child’s learning journey is unique. Let’s find the right path for your child at Dewford</div>
   <a class="theme-btn btn-style-two" href="admissions-inquiry.html"><span class="btn-title">Admissions &amp; Education Inquiry</span><i class="icon fa-light fa-arrow-right" aria-hidden="true"></i></a>
  </div></div>
  <div class="dewford-footer-menu-grid col-xl-7">  <nav class="footer-column " aria-label="ABOUT DEWFORD"><div class="footer-widget"><h4 class="widget-title"><span class="dewford-footer-desktop-label">ABOUT DEWFORD</span><a class="dewford-footer-mobile-link" href="why-dewford.html">ABOUT DEWFORD</a></h4><ul class="user-links"><li><a href="why-dewford.html">Why DEWFORD</a></li><li><a href="educational-philosophy.html">Vision &amp; Mission</a></li><li><a href="rolling-enrollment.html">Admissions</a></li></ul></div></nav><nav class="footer-column " aria-label="PROGRAMS"><div class="footer-widget"><h4 class="widget-title"><span class="dewford-footer-desktop-label">PROGRAMS</span><a class="dewford-footer-mobile-link" href="international-preschool.html">PROGRAMS</a></h4><ul class="user-links"><li><a href="international-preschool.html">International Early Learning</a></li><li><a href="elementary-international.html">International Primary</a></li><li><a href="elementary-esl.html">Primary ESL</a></li></ul></div></nav><nav class="footer-column " aria-label="QUICK LINKS"><div class="footer-widget"><h4 class="widget-title"><span class="dewford-footer-desktop-label">QUICK LINKS</span><a class="dewford-footer-mobile-link" href="contact.html">QUICK LINKS</a></h4><ul class="user-links"><li><a href="preschool-calendar.html">Calendar</a></li><li><a href="admissions-inquiry.html">Admissions Inquiry</a></li><li><a href="contact.html">Contact</a></li></ul></div></nav></div>
  <div class="footer-column col-xl-7 offset-xl-5 dewford-footer-contact-row"><div class="row clearfix">
   <div class="info-box col-md-5"><div class="info">
    <a class="dewford-footer-contact-value" href="tel:0264011012"><svg class="dewford-footer-info-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z"/></svg><span class="dewford-contact-desktop-label">PHONE</span><span class="dewford-contact-value-text">02-6401-1012</span></a>
    <a class="dewford-footer-contact-value" href="mailto:ADMIN@DEWFORD.COM"><svg class="dewford-footer-info-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg><span class="dewford-contact-desktop-label">EMAIL</span><span class="dewford-contact-value-text">ADMIN@DEWFORD.COM</span></a>
   </div></div>
   <div class="info-box col-md-7"><div class="info">
    <a class="dewford-footer-contact-value" href="contact.html"><svg class="dewford-footer-info-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><span class="dewford-contact-desktop-label">ADDRESS</span><span class="dewford-contact-value-text" data-dewford-info="address">Suite 101, 1F, Cheonghwa Apartment Shopping Center,<br>27 Jangmun-ro, Yongsan-gu, Seoul 04392</span></a>
   </div></div>
  </div></div>
 </div><div class="footer-bottom"><div class="copyright"><span>© 2026 DEWFORD INTERNATIONAL COLLEGE. All rights reserved.</span><a class="dewford-footer-login" href="/admin-login.html" aria-label="Admin login" title="Admin login"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5M4 12h11m-4-4 4 4-4 4"/></svg></a></div><div class="dewford-footer-registration"><span data-dewford-info="academyName">DEWFORD INTERNATIONAL COLLEGE</span><span data-dewford-info="registration">Academy Registration No. 3355</span></div></div></div></div>
</footer>`;
  // Shared navigation and floating controls have English copy on English pages.
  if (location.pathname.startsWith('/en/')) {
    const translations = {
    "DEWFORD INTERNATIONAL COLLEGE 홈": "DEWFORD INTERNATIONAL COLLEGE home",
    "주 메뉴": "Main navigation",
    "전체 메뉴 열기": "Open menu",
    "전체 메뉴 닫기": "Close menu",
    "전체 메뉴": "Main menu",
    "하위 메뉴": "submenu",
    "영어로 생각하고 표현하는 아이로.": "Learning to think and express ideas in English.",
    "DEWFORD에서": "At DEWFORD,",
    "배움의 가능성을 넓혀갑니다.": "we open up new possibilities for learning.",
    "함께 책을 읽는 아버지와 아이": "A father and child reading together",
    "빠른 안내": "Quick links",
    "카카오톡 채팅 상담 (새 창)": "KakaoTalk chat (opens in a new tab)",
    "카카오톡 채팅 상담": "KakaoTalk chat",
    "네이버 톡톡 상담 (새 창)": "Naver TalkTalk chat (opens in a new tab)",
    "네이버 톡톡 상담": "Naver TalkTalk chat",
    "맨 위로": "Back to top",
    "Calander": "Calendar"
};
    for (const component of ['header', 'floating']) {
      for (const [source, translation] of Object.entries(translations)) {
        components[component] = components[component].replaceAll(source, translation);
      }
    }
  }
  document.querySelectorAll('[data-dewford-component]').forEach(placeholder => {
    const component = placeholder.dataset.dewfordComponent;
    const markup = component === 'inquiry' && location.pathname.startsWith('/en/')
      ? inquiryEnglish
      : component === 'footer' && location.pathname.startsWith('/en/')
        ? footerEnglish : components[component];
    if (!markup) return;
    const template = document.createElement('template');
    template.innerHTML = markup;
    placeholder.replaceWith(template.content.cloneNode(true));
  });
  // English remains in preparation: expose language navigation only there.
  if (location.pathname.startsWith('/en/')) {
    const switcher = document.createElement('nav');
    switcher.className = 'dewford-language-switch';
    switcher.setAttribute('aria-label', 'Website language');
    for (const [language,label,path] of [
      ['ko','KOR',location.pathname.slice(3)],
      ['en','ENG',location.pathname]
    ]) {
      const link = document.createElement('a');
      link.textContent = label;
      link.lang = language;
      link.hreflang = language;
      link.href = path + location.search + location.hash;
      link.setAttribute('aria-label', language === 'ko' ? 'Korean website' : 'English website');
      if (language === 'en') link.setAttribute('aria-current', 'page');
      switcher.append(link);
    }
    document.querySelector('.dewford-header-actions')?.prepend(switcher);
  }
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.dewford-navigation a').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
  });
  // Bind before typography splits Korean text into separate spans.
  // These elements keep a stable field identity regardless of their current value.
  const addressPattern=/(?:\(04392\)\s*)?서울(?:시|특별시) 용산구 장문로\s*27[,]?\s*청화아파트 상가 1층 #101호/;
  const addressNodes=[...document.querySelectorAll('span,a,address')].filter(el=>addressPattern.test(el.textContent));
  addressNodes.filter(el=>!addressNodes.some(child=>child!==el&&el.contains(child))).forEach(el=>{
    // Contact icons and labels are outside the address text in these containers.
    el.dataset.dewfordInfo='address';
  });
  const fieldPattern=/듀포드인터내셔널컬리지어학원|02-6401-1012|ADMIN@DEWFORD\.COM|제3355호/gi;
  const fields={'듀포드인터내셔널컬리지어학원':'academyName','02-6401-1012':'phone','admin@dewford.com':'email','제3355호':'registration'};
  const fieldWalker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const fieldNodes=[];
  while(fieldWalker.nextNode()){
    const node=fieldWalker.currentNode;
    if(node.parentElement&&!node.parentElement.closest('script,style,[data-dewford-info]'))fieldNodes.push(node);
  }
  fieldNodes.forEach(node=>{
    const text=node.nodeValue;const matches=[...text.matchAll(fieldPattern)];if(!matches.length)return;
    const fragment=document.createDocumentFragment();let offset=0;
    for(const match of matches){
      fragment.append(text.slice(offset,match.index));
      const span=document.createElement('span');span.dataset.dewfordInfo=fields[match[0].toLowerCase()];span.textContent=match[0];fragment.append(span);offset=match.index+match[0].length;
    }
    fragment.append(text.slice(offset));node.replaceWith(fragment);
  });
  document.querySelectorAll('a[href^="tel:"]').forEach(link=>{if(link.getAttribute('href').replace(/[^0-9]/g,'')==='0264011012')link.dataset.dewfordInfoLink='phone';});
  document.querySelectorAll('a[href^="mailto:"]').forEach(link=>{if(/admin@dewford\.com/i.test(link.getAttribute('href')))link.dataset.dewfordInfoLink='email';});
  let infoRequest;
  async function applySiteInfo(){
    if(infoRequest)return infoRequest;
    infoRequest=(async()=>{try{
      const {data:info}=await window.DewfordAPI.content('site-info');
      window.DewfordSiteInfo=Object.freeze(info);
      document.querySelectorAll('[data-dewford-info]').forEach(el=>{
        const value=info[el.dataset.dewfordInfo];
        if(typeof value==='string')el.textContent=value;
      });
      document.querySelectorAll('a[href^="tel:"]').forEach(link=>{if(link.dataset.dewfordInfoLink==='phone')link.href='tel:'+info.phone.replace(/[^+0-9]/g,'');});
      document.querySelectorAll('a[href^="mailto:"]').forEach(link=>{if(link.dataset.dewfordInfoLink==='email')link.href='mailto:'+info.email;});
      document.querySelectorAll('a[href*="map.kakao.com"]').forEach(link=>link.href='https://map.kakao.com/?q='+encodeURIComponent(info.address));
      document.querySelectorAll('iframe[src*="maps.google.com/maps"]').forEach(frame=>{const url=new URL(frame.src);url.searchParams.set('q',info.address);frame.src=url.href;});
      for(const [name,domain] of [['kakao','kakao.com'],['naver','naver.com'],['instagram','instagram.com'],['facebook','facebook.com']]){
        const url=new URL(info[name]);
        if(!['http:','https:'].includes(url.protocol)||url.username||url.password||!(url.hostname===domain||url.hostname.endsWith('.'+domain)))continue;
        document.querySelectorAll(name==='instagram'||name==='facebook'?'[data-dewford-social="'+name+'"],.dewford-social-'+name:name==='kakao'?'a[href*="pf.kakao.com"],a[href*="open.kakao.com"]':'a[href*="talk.naver.com"]').forEach(link=>link.href=url.href);
      }
    }catch(error){console.warn('공통 정보를 불러오지 못했습니다.',error);}
    finally{infoRequest=null;}})();
    return infoRequest;
  }
  applySiteInfo();
  window.addEventListener('pageshow',event=>{if(event.persisted)applySiteInfo();});
  window.addEventListener('focus',applySiteInfo);
})();

(() => {
  if (!/^https?:$/.test(location.protocol) || /\/admin[^/]*$/.test(location.pathname)) return;
  const send = () => {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', send);
    try {
      const day=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
      let saved;try{saved=JSON.parse(localStorage.getItem('dewford-visit') || 'null');}catch{}
      if (!saved || saved.day!==day || !/^[a-f0-9]{32}$/.test(saved.id)) {
        saved={day,id:Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')};
        try{localStorage.setItem('dewford-visit',JSON.stringify(saved));}catch{}
      }
      fetch('/api/analytics/visit',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,
        body:JSON.stringify({path:location.pathname==='/'?'/index.html':location.pathname,visitor:saved.id,device:/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'mobile':'desktop'})}).catch(()=>{});
    } catch {}
  };
  if(document.visibilityState==='visible')send();else document.addEventListener('visibilitychange',send);
})();
