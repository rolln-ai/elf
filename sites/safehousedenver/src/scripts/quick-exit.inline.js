(function(){var d=document,h=d.documentElement,esc=0,et=0,sh=0,st=0,gone=false;
function url(){var a=d.querySelector('[data-quick-exit]');return a?a.href:'https://www.weather.gov/bou/';}
function go(e){if(e&&e.preventDefault)e.preventDefault();if(gone)return;gone=true;h.className+=' exiting';try{d.title='Weather';}catch(_){}try{sessionStorage.clear();}catch(_){}window.location.replace(url());}
d.addEventListener('click',function(e){var t=e.target;var a=t&&t.closest?t.closest('[data-quick-exit]'):null;if(a)go(e);},true);
window.addEventListener('keydown',function(e){if(e.repeat)return;var n=Date.now();
if(e.key==='Escape'||e.key==='Esc'){esc=(n-et<1000)?esc+1:1;et=n;sh=0;if(esc>=2)go();return;}
if(e.key==='Shift'){var t=e.target,g=t&&t.tagName;if(g==='INPUT'||g==='TEXTAREA'||g==='SELECT'||(t&&t.isContentEditable)){sh=0;return;}sh=(n-st<1000)?sh+1:1;st=n;if(sh>=3)go();return;}
sh=0;esc=0;},true);
window.addEventListener('pageshow',function(e){if(e.persisted&&gone)window.location.replace(url());});
})();
