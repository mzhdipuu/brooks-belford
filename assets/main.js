// Brooks Belford Counselling — shared scripts
(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('nav.main');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? '✕' : '☰';
    });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  // Back to top
  var top = document.querySelector('.to-top');
  if (top) {
    window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 600); });
    top.addEventListener('click', function () { window.scrollTo({ top: 0 }); });
  }

  // Map tabs (Map / Satellite / Street View / 360°)
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var tabs = group.querySelectorAll('[role=tab]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
        tab.setAttribute('aria-selected', 'true');
        group.querySelectorAll('.map-panel').forEach(function (p) { p.classList.remove('active'); });
        var panel = document.getElementById(tab.getAttribute('aria-controls'));
        panel.classList.add('active');
        // lazy-load iframe the first time a tab is opened
        var f = panel.querySelector('iframe[data-src]');
        if (f) { f.src = f.getAttribute('data-src'); f.removeAttribute('data-src'); }
      });
    });
  });

  // Contact form: opens the visitor's SMS app (mobile) or email client with the message prefilled
  var form = document.querySelector('form.contact');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body = 'Hi Brooks, my name is ' + d.get('name') + '.\n' +
        'Preferred contact: ' + d.get('phone') + ' / ' + d.get('email') + '\n' +
        'Enquiry about: ' + d.get('topic') + '\n' +
        'Session preference: ' + d.get('mode') + '\n\n' + d.get('message');
      var msg = document.querySelector('.form-msg');
      var isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (isMobile) {
        window.location.href = 'sms:+64273352022?&body=' + encodeURIComponent(body);
        msg.innerHTML = 'Your text message app should now be open with your message ready to send to <strong>027 335 2022</strong>.';
      } else {
        var mail = form.getAttribute('data-email');
        if (mail) {
          window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('Counselling enquiry – ' + d.get('name')) + '&body=' + encodeURIComponent(body);
          msg.innerHTML = 'Your email app should now be open with your message ready to send.';
        } else {
          msg.innerHTML = 'Thank you, ' + d.get('name') + '. To reach Brooks directly, please call or text <a href="tel:+64273352022"><strong>027 335 2022</strong></a> and mention your enquiry.';
        }
      }
      msg.classList.add('show');
    });
  }

  // Year in footer
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
