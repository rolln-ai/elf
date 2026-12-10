// The dated preview is useful for one week. Leave the live calendar link
// visible either way, and show regular programs once the snapshot is past.
const datedEvents = document.querySelector('#dated-events');
if (datedEvents && Date.now() >= Date.parse(datedEvents.dataset.expires)) {
  datedEvents.hidden = true;
  document.querySelector('#recurring-events').hidden = false;
  document.querySelector('#calendar-note').textContent = 'Regular programs';
}
