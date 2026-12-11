(function () {
  "use strict";
  var notice = document.getElementById("privacy-notice");
  var button = document.getElementById("privacy-notice-ok");
  var key = "batareya-nsk-privacy-notice-dismissed";
  if (!notice || !button) return;
  try {
    if (window.localStorage.getItem(key) === "1") return;
  } catch (error) {
    // The notice remains usable when browser storage is unavailable.
  }
  notice.hidden = false;
  button.addEventListener("click", function () {
    notice.hidden = true;
    try {
      window.localStorage.setItem(key, "1");
    } catch (error) {
      // Dismiss for this page even when the choice cannot be saved.
    }
  });
}());
