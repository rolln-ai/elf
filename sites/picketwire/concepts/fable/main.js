// The one dated event on the page: the Annual Meeting & Mickie Awards,
// January 30, 2027 at 6:00 PM in La Junta. Once the evening is over, take the line away.
(function () {
  var row = document.getElementById('next-date');
  if (row && Date.now() > Date.parse('2027-01-31T06:00:00Z')) {
    row.hidden = true;
  }
})();
