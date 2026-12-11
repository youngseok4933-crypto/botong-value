// 보통의가치.com 방문 지표 → 보가LAB '홈페이지 유입'(2026-12-11). 페이지마다 1번 보냅니다.
// 보내는 것: 이 탭에서만 쓰는 임의 방문 번호(sessionStorage, 탭을 닫으면 사라짐), 페이지 경로,
//           첫 페이지의 유입 정보(광고 표시 값, 들어온 사이트 주소에서 검색어 등을 뺀 부분).
// 쿠키·영구 식별자는 쓰지 않고, 이름·연락처는 보내지 않습니다. 서버는 IP 주소·브라우저 원문을 저장하지 않습니다.
// 받는 곳: 보가LAB 서버의 공개 접수 경로(순자국밥 도메인에 열려 있음). 다른 도메인이라 사전 확인 요청이 생기지 않게 text/plain 으로 보냅니다.
// 새 페이지를 만들면 </body> 앞에 <script src="/visit.js" defer></script> 한 줄을 넣으세요. 미리보기(/preview/)는 세지 않습니다.
(function () {
  try {
    if (!/(^|\.)xn--o39am53a9yh3ih6oe\.com$/.test(location.hostname)) return; // 실제 주소에서만(내 PC·github.io 미리보기 제외)
    if (/^\/preview(\/|$)/.test(location.pathname)) return;
    var ok = function (v) { return /^[a-f0-9]{16,32}$/.test(v || ''); }, sid = '', src = null;
    try { sid = sessionStorage.getItem('bv_sid'); src = JSON.parse(sessionStorage.getItem('bv_src') || 'null'); } catch (e) {}
    if (!ok(sid)) {
      var a = crypto.getRandomValues(new Uint8Array(12)); sid = '';
      for (var i = 0; i < a.length; i++) sid += ('0' + a[i].toString(16)).slice(-2);
      try { sessionStorage.setItem('bv_sid', sid); } catch (e) {}
    }
    if (!src || typeof src !== 'object') {
      var q = {}, sp = new URLSearchParams(location.search);
      var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'NaPm', 'n_media', 'n_query', 'n_keyword', 'n_ad', 'n_ad_group', 'n_campaign', 'gclid', 'fbclid'];
      for (var k = 0; k < keys.length; k++) { var v = sp.get(keys[k]); if (v) q[keys[k]] = keys[k] === 'gclid' || keys[k] === 'fbclid' ? '1' : v.slice(0, 120); }
      var ref = ''; try { if (document.referrer) { var r = new URL(document.referrer); ref = (r.origin + r.pathname).slice(0, 300); } } catch (e) {}
      src = { ref: ref, q: q }; try { sessionStorage.setItem('bv_src', JSON.stringify(src)); } catch (e) {}
    }
    if (!ok(sid)) return;
    fetch('https://www.xn--3e0b42z3oet8f.com/api/public/visits', { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ sid: sid, page: location.pathname, src: src }) }).catch(function () {});
  } catch (e) {}
})();
