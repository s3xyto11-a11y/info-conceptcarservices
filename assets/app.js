/* Concept Car Services – kleine Interaktionen der Startseite */
(function () {
  'use strict';
  var EMAIL = 'info@conceptcarservices.com';
  var root = document.getElementById('top');
  var lang = 'de';
  var topic = 'shooting';

  /* ---- Sprache DE / EN / BG ---- */
  function setLang(next) {
    lang = ['de', 'en', 'bg'].indexOf(next) !== -1 ? next : 'de';
    if (root) {
      root.classList.toggle('is-en', lang === 'en');
      root.classList.toggle('is-de', lang === 'de');
      root.classList.toggle('is-bg', lang === 'bg');
    }
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem('ccs-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  var saved = null;
  try { saved = localStorage.getItem('ccs-lang'); } catch (e) {}
  var fromUrl = /[?&]lang=(de|en|bg)\b/.exec(location.search);
  var browserLang = (navigator.language || 'de').slice(0, 2);
  setLang(fromUrl ? fromUrl[1] : (saved || (browserLang === 'de' || browserLang === 'bg' ? browserLang : 'en')));

  /* ---- Logo-Animation erneut abspielen ---- */
  document.querySelectorAll('[data-replay]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (!el.getAnimations) { return; }
      el.getAnimations({ subtree: true }).forEach(function (a) {
        if (a.animationName === 'ccsSpin') { return; }
        try { a.cancel(); a.play(); } catch (e) {}
      });
    });
  });

  /* ---- Lichtkegel folgt der Maus ---- */
  document.querySelectorAll('[data-stage]').forEach(function (el) {
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) { return; }
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width).toFixed(3));
      el.style.setProperty('--my', ((e.clientY - r.top) / r.height).toFixed(3));
      el.style.setProperty('--on', '1');
    });
    el.addEventListener('mouseleave', function () {
      el.style.setProperty('--on', '0');
      el.style.setProperty('--mx', '.5');
      el.style.setProperty('--my', '.5');
    });
  });

  /* ---- Art des Einsatzes ---- */
  var chips = document.querySelectorAll('[data-topic]');
  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      topic = b.getAttribute('data-topic');
      chips.forEach(function (c) {
        var on = c === b;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
  });

  /* ---- Anfrageformular: öffnet das E-Mail-Programm ---- */
  var form = document.getElementById('anfrage');
  var formWrap = document.getElementById('form-wrap');
  var sentWrap = document.getElementById('sent-wrap');
  function val(name) {
    var f = form && form.elements[name];
    return f ? String(f.value || '').trim() : '';
  }
  function topicLabel() {
    var b = document.querySelector('[data-topic="' + topic + '"] .l-' + lang);
    return b ? b.textContent.trim() : topic;
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var en = lang === 'en';
      var bg = lang === 'bg';
      var lines = [
        (bg ? 'Име: ' : 'Name: ') + val('name'),
        (bg ? 'Компания: ' : en ? 'Company: ' : 'Unternehmen: ') + val('firma'),
        (bg ? 'Имейл: ' : en ? 'Email: ' : 'E-Mail: ') + val('email'),
        (bg ? 'Вид услуга: ' : en ? 'Type of assignment: ' : 'Art des Einsatzes: ') + topicLabel(),
        (bg ? 'Място и период: ' : en ? 'Location and dates: ' : 'Ort und Zeitraum: ') + val('ort'),
        '',
        val('nachricht')
      ];
      var subject = (bg ? 'Запитване: ' : en ? 'Enquiry: ' : 'Anfrage: ') + topicLabel() + (val('firma') ? ' – ' + val('firma') : '');
      window.location.href = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      if (formWrap && sentWrap) { formWrap.hidden = true; sentWrap.hidden = false; }
    });
  }
  document.querySelectorAll('[data-reset]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (form) { form.reset(); }
      if (formWrap && sentWrap) { formWrap.hidden = false; sentWrap.hidden = true; }
    });
  });
})();
