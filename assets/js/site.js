(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var menuButton = document.querySelector('.menu-btn');
  var siteNav = document.querySelector('nav.links');
  if (menuButton && siteNav) {
    var closeMenu = function () {
      siteNav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = 'MENU';
    };
    menuButton.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? 'CLOSE' : 'MENU';
    });
    siteNav.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', closeMenu); });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) closeMenu(); });
  }

  // Fade sections in as they scroll into view
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form: opens the visitor's email app with the message filled in
  var form = document.querySelector('.cform');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var d = new FormData(form);
      var get = function (k) { return String(d.get(k) || '').trim(); };
      var subject = 'Website inquiry from ' + get('name') + (get('topic') ? ' — ' + get('topic') : '');
      var body = [
        'Name: ' + get('name'),
        'Organization: ' + (get('org') || 'Not provided'),
        'Email: ' + get('email'),
        'Area of interest: ' + (get('topic') || 'Not specified'),
        '',
        'Message:',
        get('message') || 'No message provided'
      ].join('\n');
      window.location.href = 'mailto:attsolutions02@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
