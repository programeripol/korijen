(function(){
  /* hero galerija */
  var sl=document.getElementById('slajder');
  if(sl){
    var seg=document.getElementById('segmenti'),n=sl.children.length,tr=0;
    var tipke=seg?seg.querySelectorAll('button'):[];
    function ide(i){i=(i+n)%n;sl.scrollTo({left:i*sl.clientWidth,behavior:'smooth'})}
    function oznaci(){
      tr=Math.round(sl.scrollLeft/sl.clientWidth);
      [].forEach.call(tipke,function(b,i){b.setAttribute('aria-current',i===tr?'true':'false')});
    }
    [].forEach.call(tipke,function(b,i){b.addEventListener('click',function(){ide(i)})});
    sl.addEventListener('scroll',function(){window.clearTimeout(sl._t);sl._t=window.setTimeout(oznaci,60)});
    var p=document.getElementById('sPrije'),q=document.getElementById('sPoslije');
    if(p)p.onclick=function(){ide(tr-1)}; if(q)q.onclick=function(){ide(tr+1)};
    sl.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')ide(tr-1);if(e.key==='ArrowRight')ide(tr+1)});
    oznaci();
  }

  /* gumb na vrh: pojavi se kad se footer pokaže */
  var nv=document.getElementById('na-vrh'),ft0=document.querySelector('.podnozje');
  if(nv&&ft0&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){
      var vid=es[0].isIntersecting;
      if(vid){nv.hidden=false;requestAnimationFrame(function(){nv.classList.add('vidi')})}
      else{nv.classList.remove('vidi');setTimeout(function(){if(!nv.classList.contains('vidi'))nv.hidden=true},250)}
    }).observe(ft0);
    nv.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  }

  /* hamburger izbornik */
  var hb=document.getElementById('hamb'),mn=document.getElementById('meni');
  if(hb&&mn){
    var otv=function(o){
      mn.hidden=false;
      requestAnimationFrame(function(){mn.classList.toggle('otvoren',o)});
      hb.setAttribute('aria-expanded',o);hb.setAttribute('aria-label',o?'Zatvori izbornik':'Otvori izbornik');
      document.documentElement.classList.toggle('meni-otv',o);
      if(o){var f=mn.querySelector('.meni-linkovi a');f&&f.focus()}else{setTimeout(function(){if(!mn.classList.contains('otvoren'))mn.hidden=true},300);hb.focus()}
    };
    hb.addEventListener('click',function(){otv(!mn.classList.contains('otvoren'))});
    mn.addEventListener('click',function(e){if(e.target.closest('[data-zatvori]')||e.target.closest('.meni-linkovi a'))otv(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('otvoren'))otv(false)});
  }

  /* trgovine */
  var grad=document.getElementById('grad'),tz=document.getElementById('trazi-gumb'),ft=document.getElementById('forma-trazi');
  if(grad&&tz&&ft){
    var url=function(){tz.href='https://www.google.com/maps/search/'+encodeURIComponent('Spar '+grad.value.trim())};
    grad.addEventListener('input',url);
    ft.addEventListener('submit',function(e){e.preventDefault();url();window.open(tz.href,'_blank')});
  }

  var lok=document.getElementById('lokacija'),lj=document.getElementById('lok-javi');
  if(lok){lok.addEventListener('click',function(){
    if(!navigator.geolocation){lj.textContent='Preglednik ne daje lokaciju. Upiši grad pa pritisni Traži.';return}
    lj.textContent='Tražim tvoju lokaciju…';
    navigator.geolocation.getCurrentPosition(function(p){
      lj.textContent='';
      window.open('https://www.google.com/maps/search/Spar/@'+p.coords.latitude.toFixed(5)+','+p.coords.longitude.toFixed(5)+',14z','_blank');
    },function(){lj.textContent='Nismo dobili lokaciju. Upiši grad pa pritisni Traži.'},{timeout:8000})})}

  /* kontakt */
  var forma=document.getElementById('forma'),adr='korijenzdravlja@gmail.com';
  var kop=document.getElementById('kopiraj');
  if(kop)kop.onclick=function(){
    var b=this;
    try{navigator.clipboard.writeText(adr).then(function(){b.textContent='Kopirano'},function(){b.textContent=adr})}catch(e){b.textContent=adr}
  };
  if(forma)forma.addEventListener('submit',function(e){
    e.preventDefault();
    var javi=document.getElementById('javi');
    var ime=document.getElementById('ime').value.trim(),mail=document.getElementById('mail').value.trim(),por=document.getElementById('poruka').value.trim();
    if(!por){javi.textContent='Napiši poruku pa pritisni Pošalji.';return}
    var tijelo=por+'\n\n'+(ime?ime:'')+(mail?'\n'+mail:'');
    var a=document.createElement('a');
    a.href='mailto:'+adr+'?subject='+encodeURIComponent('Poruka s weba Korijen')+'&body='+encodeURIComponent(tijelo);
    document.body.appendChild(a);a.click();a.remove();
    javi.textContent='Otvorili smo tvoju e-poštu s pripremljenom porukom. Pritisni Pošalji u njoj. Ako se ništa ne otvori, kopiraj adresu i piši nam izravno.';
  });
})();
