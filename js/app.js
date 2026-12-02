(function(){
  /* hero galerija */
  var sl=document.getElementById('slajder');
  if(sl){
    var mini=document.getElementById('mini'),br=document.getElementById('brojac'),n=sl.children.length,tr=0;
    var tipke=mini?mini.querySelectorAll('button'):[];
    function ide(i){i=(i+n)%n;sl.scrollTo({left:i*sl.clientWidth,behavior:'smooth'})}
    function oznaci(){
      tr=Math.round(sl.scrollLeft/sl.clientWidth);
      if(br)br.textContent=(tr+1)+' / '+n;
      [].forEach.call(tipke,function(b,i){
        var on=i===tr; b.setAttribute('aria-current',on?'true':'false');
        if(on&&mini){var l=b.offsetLeft-(mini.clientWidth-b.offsetWidth)/2;mini.scrollTo({left:l,behavior:'smooth'})}
      });
    }
    [].forEach.call(tipke,function(b,i){b.addEventListener('click',function(){ide(i)})});
    sl.addEventListener('scroll',function(){window.clearTimeout(sl._t);sl._t=window.setTimeout(oznaci,60)});
    var p=document.getElementById('sPrije'),q=document.getElementById('sPoslije');
    if(p)p.onclick=function(){ide(tr-1)}; if(q)q.onclick=function(){ide(tr+1)};
    sl.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')ide(tr-1);if(e.key==='ArrowRight')ide(tr+1)});
    oznaci();
  }

  /* trgovine */
  var grad=document.getElementById('grad'),tz=document.getElementById('trazi-gumb'),ft=document.getElementById('forma-trazi');
  if(grad&&tz&&ft){
    var url=function(){tz.href='https://www.google.com/maps/search/'+encodeURIComponent('Spar '+grad.value.trim())};
    grad.addEventListener('input',url);
    ft.addEventListener('submit',function(e){e.preventDefault();url();window.open(tz.href,'_blank')});
  }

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
