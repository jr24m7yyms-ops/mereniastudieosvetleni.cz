(function(){
  // Keep the unpacked files navigable when opened directly from disk.
  if(window.location.protocol==='file:'){
    document.querySelectorAll('a[href="./"], a[href^="./#"]').forEach(function(link){
      link.setAttribute('href','index.html'+link.getAttribute('href').slice(2));
    });
  }
  const nav=document.getElementById('hlavni-navigace');
  const menu=document.querySelector('.menu-toggle');
  if(nav && menu){
    const header=menu.closest('header');
    function setMenu(open,returnFocus){
      nav.classList.toggle('open',open);
      menu.setAttribute('aria-expanded',String(open));
      menu.setAttribute('aria-label',open?'Zavřít navigaci':'Otevřít navigaci');
      if(returnFocus) menu.focus();
    }
    menu.addEventListener('click',function(){setMenu(menu.getAttribute('aria-expanded')!=='true',false);});
    header.querySelectorAll('a').forEach(function(link){link.addEventListener('click',function(){setMenu(false,false);});});
    document.addEventListener('keydown',function(event){if(event.key==='Escape' && nav.classList.contains('open'))setMenu(false,true);});
    document.addEventListener('click',function(event){if(!event.target.closest('header') && nav.classList.contains('open'))setMenu(false,false);});
    document.documentElement.classList.add('menu-ready');
    document.addEventListener('focusin',function(event){
      if(nav.classList.contains('open') && !header.contains(event.target)) setMenu(false,false);
    });
    function syncHeader(){
      if(nav.classList.contains('open') && !menu.getClientRects().length) setMenu(false,false);
      const height=getComputedStyle(header).position==='sticky' ? header.offsetHeight : 0;
      document.documentElement.style.setProperty('--header-height',height+'px');
    }
    syncHeader();
    if('ResizeObserver' in window) new ResizeObserver(syncHeader).observe(header);
    window.addEventListener('resize',syncHeader);
  }
  // Expand native disclosures for printing, then restore the reader's state.
  let printDetails=[];
  window.addEventListener('beforeprint',function(){
    if(printDetails.length) return;
    printDetails=Array.from(document.querySelectorAll('details')).map(function(detail){
      const state={detail:detail,open:detail.open};detail.open=true;return state;
    });
  });
  window.addEventListener('afterprint',function(){
    printDetails.forEach(function(state){state.detail.open=state.open;});
    printDetails=[];
  });
})();
