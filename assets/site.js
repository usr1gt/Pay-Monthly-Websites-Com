/* Pay Monthly Websites - site behaviour (plain JavaScript, no framework) */
(function () {
  // Mobile menu
  var btn = document.getElementById('menuToggle');
  var menu = document.getElementById('mobileMenu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('[data-icon="open"]').classList.toggle('hidden', open);
      btn.querySelector('[data-icon="close"]').classList.toggle('hidden', !open);
    });
  }

  // Google reviews widget (LeadConnector): resize the iframe to fit its reviews.
  // The widget posts ["lc.setHeight", {height: N}]. Only messages from the
  // reviews iframe itself are used, so other embeds (like the portfolio,
  // which also posts a height) can't stretch it.
  var reviewFrames = document.querySelectorAll('iframe.lc_reviews_widget');
  if (reviewFrames.length) {
    window.addEventListener('message', function (e) {
      if (e.origin !== 'https://links.fortewebsolutions.co.uk') return;
      var d = e.data, h = null;
      if (Array.isArray(d) && d[0] === 'lc.setHeight' && d[1]) h = d[1].height;
      else if (typeof d === 'number') h = d;
      if (typeof h !== 'number' || h <= 0) return;
      for (var i = 0; i < reviewFrames.length; i++) {
        if (e.source === reviewFrames[i].contentWindow) reviewFrames[i].style.height = (h + 20) + 'px';
      }
    });
  }

  // Client portfolio embed: grow the iframe to fit its content
  var portfolio = document.getElementById('pmw-portfolio-frame');
  if (portfolio) {
    window.addEventListener('message', function (e) {
      if (e.origin !== 'https://portfolio.fortewebsolutions.co.uk') return;
      var d = e.data;
      if (d && d.type === 'pmw-portfolio-height' && typeof d.height === 'number') portfolio.style.height = d.height + 'px';
    });
  }

  // Contact form (HighLevel): pass the page details through, then load the embed script
  var form = document.getElementById('inline-z0EaJ1oOraIdBgZZGybq');
  if (form) {
    var p = new URLSearchParams();
    p.set('page_url', window.location.href);
    p.set('page_domain', window.location.hostname);
    p.set('page_referrer', document.referrer);
    form.src = form.src.split('?')[0] + '?' + p.toString();
    var s = document.createElement('script');
    s.src = 'https://links.fortewebsolutions.co.uk/js/form_embed.js';
    s.async = true;
    document.body.appendChild(s);
  }
})();
