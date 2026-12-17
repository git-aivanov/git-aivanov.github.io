document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav-menu');
  if (!burger || !nav) return;

  burger.addEventListener('click', function () {
    nav.classList.toggle('active');
  });

  // Close menu on link click
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('active');
    });
  });
});
