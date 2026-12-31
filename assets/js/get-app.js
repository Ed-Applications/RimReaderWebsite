// "Get the app" page: send a phone straight to its own store.
// Android goes to Google Play. iPhone and iPad go to the App Store once
// facts.json has an "appstore-url"; until then they stay on this page.
(function () {
  var el = document.getElementById("get-app");
  if (!el) return;
  var play = el.getAttribute("data-play");
  var ios = el.getAttribute("data-ios");
  // A short link such as /yt opened on a computer lands here with its source in
  // the address. Keep that source on the Google Play button and link.
  var src = /[?&]utm_source=([\w.-]+)/.exec(location.search);
  var med = /[?&]utm_medium=([\w.-]+)/.exec(location.search);
  if (src && med && play) {
    var tagged = play.replace(/([?&]referrer=).*$/, "$1utm_source%3D" + src[1] + "%26utm_medium%3D" + med[1]);
    var links = document.querySelectorAll('#main a[href^="https://play.google.com/"]');
    for (var i = 0; i < links.length; i++) links[i].href = tagged;
    play = tagged;
  }
  var ua = navigator.userAgent || "";
  var isAndroid = /Android/i.test(ua);
  var isIOS = /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isAndroid && play) {
    location.replace(play);
  } else if (isIOS && ios) {
    location.replace(ios);
  }
})();
