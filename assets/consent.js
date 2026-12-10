/* Cookie notice used on every Forte Web Solutions site.
   We don't use analytics or advertising cookies (Rybbit is cookie-less), so this is a notice, not a consent switch.
   It only remembers that the visitor has seen it. */
(function () {
  var KEY = 'cookie-notice-seen';
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}

  function show() {
    if (document.getElementById('cookie-notice')) return;
    var policy = location.pathname.indexOf('/privacy-policy/') === 0 || document.querySelector('a[href="/cookie-policy/"]') ? '/cookie-policy/' : '/cookie-policy';
    var box = document.createElement('div');
    box.id = 'cookie-notice';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie notice');
    box.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;' +
      'background:#111827;color:#f9fafb;border-radius:14px;padding:16px 18px;box-shadow:0 10px 30px rgba(0,0,0,.25);' +
      'font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;gap:14px;align-items:center;flex-wrap:wrap';
    box.innerHTML =
      '<p style="margin:0;flex:1 1 300px">We don\'t use advertising or tracking cookies, and our visitor stats are cookie-free. ' +
      'Our contact form and reviews panel may set a few cookies so they work. ' +
      '<a href="' + policy + '" style="color:inherit;text-decoration:underline">Cookie policy</a></p>' +
      '<button type="button" style="flex:0 0 auto;border:0;border-radius:999px;padding:9px 20px;background:#f9fafb;color:#111827;' +
      'font:600 14px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer">OK</button>';
    box.querySelector('button').addEventListener('click', function () {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      box.remove();
    });
    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  else show();
})();
