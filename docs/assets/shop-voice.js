// Gives the shop voice one site tool: connect_to_max.
// A website voice chat cannot forward a phone call, so this opens the visitor's
// dialer to Max's number and points at the Call Now button as the fallback.
(function () {
  var TEL = 'tel:+14062336598';

  function highlightCallNow() {
    var btn = document.querySelector('.header-call-now');
    if (!btn) return;
    btn.classList.add('voice-call-hint');
    setTimeout(function () { btn.classList.remove('voice-call-hint'); }, 6000);
  }

  function connectToMax() {
    highlightCallNow();
    try { window.location.href = TEL; } catch (e) { /* the Call Now button still works */ }
    return 'Opened the phone dialer for Max at 406-233-6598. If it did not open, the visitor can tap Call Now at the top of the page.';
  }

  function attach(widget) {
    widget.addEventListener('elevenlabs-convai:call', function (event) {
      var config = event.detail && event.detail.config;
      if (!config) return;
      config.clientTools = Object.assign({}, config.clientTools, { connect_to_max: connectToMax });
    });
  }

  function init() {
    var widget = document.querySelector('elevenlabs-convai');
    if (widget) attach(widget);
  }

  // The voice button is a large file from another company, so it waits: 4 seconds
  // after the page has finished loading, and never in the middle of a scroll.
  var moved = 0;
  function loadVoice() {
    var widget = document.querySelector('elevenlabs-convai');
    if (!widget) return;
    // On a phone the big bubble covered the reserve buttons: use the small one, and none over the call-back form.
    if (window.matchMedia('(max-width: 760px)').matches) {
      if (document.getElementById('callback-form')) return;
      widget.setAttribute('variant', 'compact');
    }
    var script = document.createElement('script');
    script.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed@0.20.0/dist/index.js';
    script.async = true;
    document.body.appendChild(script);
  }
  function whenStill() {
    var left = 700 - (Date.now() - moved);
    if (left <= 0) loadVoice(); else setTimeout(whenStill, left);
  }
  if (document.querySelector('elevenlabs-convai') || document.readyState === 'loading') {
    window.addEventListener('scroll', function () { moved = Date.now(); }, { passive: true });
    var later = function () { setTimeout(whenStill, 4000); };
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
