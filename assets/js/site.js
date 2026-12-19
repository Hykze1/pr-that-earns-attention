document.addEventListener('DOMContentLoaded', function () {
  var menuBtn = document.querySelector('.menu-btn');
  var mobileNav = document.querySelector('.mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuBtn.textContent = isOpen ? 'Close' : 'Menu';
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        menuBtn.textContent = 'Menu';
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var form = document.querySelector('form.enquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      // Form posts to Formspree (see form action). This handler only
      // improves the on-page status message; it does not fake success
      // if the network request has not actually been configured.
      var status = form.querySelector('.form-status');
      var endpoint = form.getAttribute('action') || '';
      if (endpoint.indexOf('YOUR_FORM_ID') !== -1) {
        e.preventDefault();
        if (status) {
          status.textContent = 'Form backend not yet connected. Replace the Formspree endpoint in contact.html, or email info@thebitgazette.com directly.';
          status.classList.remove('success');
          status.classList.add('error');
          status.style.display = 'block';
        }
        return;
      }
      if (status) {
        status.textContent = 'Sending your enquiry…';
        status.classList.remove('error');
        status.style.display = 'block';
      }
    });
  }

  document.querySelectorAll('.read-more-toggle').forEach(function(btn){
    btn.addEventListener('click', function(){
      var group = btn.closest('.bio-group');
      var expanded = group.classList.toggle('expanded');
      btn.textContent = expanded ? 'Read less' : 'Read more';
    });
  });
});
