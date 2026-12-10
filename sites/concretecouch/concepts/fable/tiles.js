/*
  Cuts each [data-tiles] line into letter tiles so every letter can sit slightly
  askew, the way hand-set tiles do, and be pressed into place on scroll (see styles.css).
  The real words stay in a visually hidden span for screen readers.
  Without this script the lines still read fine as plain display type.
  data-tiles may list one color name per word: "cream cream pink".
*/
(function () {
  var seed = 1100; // 1100 S. Royer St. Seeded, so the wall looks the same on every visit.
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  var lines = document.querySelectorAll('[data-tiles]');
  for (var n = 0; n < lines.length; n++) {
    var el = lines[n];
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    var colors = (el.getAttribute('data-tiles') || '').split(' ').filter(Boolean);
    var words = text.split(' ');
    var html = '<span class="vh">' + esc(text) + '</span><span aria-hidden="true">';
    var i = 0;
    for (var w = 0; w < words.length; w++) {
      var color = colors[w] ? ';color:var(--' + colors[w] + ')' : '';
      if (w) html += ' ';
      html += '<span class="w">';
      for (var c = 0; c < words[w].length; c++) {
        var rest = (rnd() * 5 - 2.5).toFixed(2); // resting tilt, degrees
        var drop = (rnd() * 0.07 - 0.035).toFixed(3); // resting nudge, em
        var loose = (rnd() * 44 - 22).toFixed(1); // tilt while still loose
        var lx = (rnd() * 0.5 - 0.25).toFixed(2);
        var ly = (-0.25 - rnd() * 0.45).toFixed(2);
        var wait = (rnd() * 9).toFixed(1); // stagger, percent of the scroll range
        html += '<span class="t" style="--r:' + rest + 'deg;--y:' + drop + 'em;--r0:' + loose +
          'deg;--x0:' + lx + 'em;--y0:' + ly + 'em;--d:' + wait + '%' + color + '">' + esc(words[w][c]) + '</span>';
        i++;
      }
      html += '</span>';
    }
    el.innerHTML = html + '</span>';
  }
})();
