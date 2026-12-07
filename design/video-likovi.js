// Galerija knjižnice `js/video-likovi.js` — samo za pregled (design/ nije u deployu).
(function () {
  var L = window.SokratLikovi, g = document.getElementById('g'), h = '';
  h += '<h2>Likovi (poza „stoji")</h2><div class="red">' + L.LIKOVI.map(function (n) { return '<div class="k lik">' + L.lik(n) + n + '</div>'; }).join('') + '</div>';
  h += '<h2>Poze (studentica)</h2><div class="red">' + L.POZE.map(function (p) { return '<div class="k lik">' + L.lik('studentica', { poza: p }) + p + '</div>'; }).join('') + '</div>';
  h += '<h2>Raspoloženja (student)</h2><div class="red">' + L.RASPOLOZENJA.map(function (r) { return '<div class="k lik">' + L.lik('student', { raspolozenje: r }) + r + '</div>'; }).join('') + '</div>';
  var nat = { vaga: 'AKTIVA|PASIVA', racun: 'RAČUN', mjenica: 'MJENICA', ugovor: 'UGOVOR', kalkulator: '480.000', zgrada: 'd.o.o.', kamion: 'ROBA' };
  h += '<h2>Predmeti</h2><div class="red">' + L.PREDMETI.map(function (p) { return '<div class="k pr">' + L.predmet(p, { natpis: nat[p] }) + p + '</div>'; }).join('') + '</div>';
  h += '<h2>Pozadine</h2><div class="red">' + L.POZADINE.map(function (p) { return '<div class="k bg">' + L.pozadina(p) + p + '</div>'; }).join('') + '</div>';
  g.innerHTML = h;
})();
