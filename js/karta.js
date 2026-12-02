(function(){
  var D=window.TRG,el=document.getElementById('karta');
  if(!D||!el||!window.L)return;
  document.getElementById('karta-ne').style.display='none';
  var map=L.map(el,{scrollWheelZoom:false,zoomControl:true,attributionControl:true}).setView([44.2,16.0],7);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{
    maxZoom:18,subdomains:'abcd',
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).addTo(map);
  /* kotačić miša zoomira tek nakon klika na kartu, da stranica ne zapne pri skrolanju */
  map.on('click',function(){map.scrollWheelZoom.enable()});
  map.on('mouseout',function(){map.scrollWheelZoom.disable()});
  var markers={},reg='sve';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function gm(q){return 'https://www.google.com/maps/search/'+encodeURIComponent(q)}
  Object.keys(D.places).forEach(function(k){
    var p=D.places[k],n=p.s.length;
    var ic=L.divIcon({className:'pin-okvir',iconSize:[40,48],iconAnchor:[20,46],popupAnchor:[0,-42],
      html:'<span class="pin"><b>'+n+'</b></span>'});
    var html='<div class="skok"><h4>'+esc(p.n)+'</h4><ul>'+p.s.map(function(s){
      var li='<li><b>'+esc(s.n)+'</b>';
      if(s.a.length){li+='<ul>'+s.a.map(function(a){return '<li><a href="'+gm(a+', '+p.n)+'" target="_blank" rel="noopener">'+esc(a)+'</a></li>'}).join('')+'</ul>'}
      else li+=' <a href="'+gm(s.n+' '+p.n)+'" target="_blank" rel="noopener">upute</a>';
      return li+'</li>'}).join('')+'</ul></div>';
    var m=L.marker([p.lat,p.lng],{icon:ic,title:p.n+' ('+n+')',keyboard:true}).bindPopup(html,{maxWidth:300,autoPanPadding:[24,24]});
    m.addTo(map);markers[k]={m:m,r:p.r};
  });
  function fit(){
    var pts=[];Object.keys(markers).forEach(function(k){if(reg==='sve'||markers[k].r===reg)pts.push(markers[k].m.getLatLng())});
    if(!pts.length)return;
    if(pts.length===1)map.setView(pts[0],11);else map.fitBounds(L.latLngBounds(pts),{padding:[40,40],maxZoom:11});
  }
  function setReg(r){
    reg=r;
    document.querySelectorAll('#chipovi .cip').forEach(function(b){var on=b.dataset.reg===r;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
    Object.keys(markers).forEach(function(k){var show=r==='sve'||markers[k].r===r;
      if(show){if(!map.hasLayer(markers[k].m))markers[k].m.addTo(map)}else map.removeLayer(markers[k].m)});
    document.querySelectorAll('.prodavac').forEach(function(c){c.hidden=!(r==='sve'||c.dataset.reg.split(' ').indexOf(r)>-1)});
    fit();
  }
  document.getElementById('chipovi').addEventListener('click',function(e){var b=e.target.closest('.cip');if(b)setReg(b.dataset.reg)});
  document.getElementById('prodavci').addEventListener('click',function(e){
    var b=e.target.closest('.mjesto');if(!b)return;var k=b.dataset.p;
    if(!markers[k])return;
    if(!map.hasLayer(markers[k].m))setReg('sve');
    document.querySelector('.karta-okvir').scrollIntoView({behavior:'smooth',block:'center'});
    map.flyTo(markers[k].m.getLatLng(),12,{duration:.8});
    setTimeout(function(){markers[k].m.openPopup()},700);
  });
  fit();
  /* mobitel: kartu učitaj ispravno nakon rasporeda */
  setTimeout(function(){map.invalidateSize();fit()},250);
})();
