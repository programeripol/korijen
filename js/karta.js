(function(){
  var D=window.TRG,el=document.getElementById('karta');
  if(!D||!el||!window.L)return;
  document.getElementById('karta-ne').style.display='none';
  var map=L.map(el,{scrollWheelZoom:false}).setView([44.2,16.0],7);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{
    maxZoom:18,subdomains:'abcd',
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).addTo(map);
  map.on('click',function(){map.scrollWheelZoom.enable()});
  map.on('mouseout',function(){map.scrollWheelZoom.disable()});
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function gm(q){return 'https://www.google.com/maps/search/'+encodeURIComponent(q)}
  var grupa=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:42,spiderfyOnMaxZoom:true,zoomToBoundsOnClick:true,
    iconCreateFunction:function(c){return L.divIcon({className:'klaster-okvir',iconSize:[44,44],html:'<span class="klaster">'+c.getChildCount()+'</span>'})}});
  var icon=L.divIcon({className:'pin-okvir',iconSize:[34,42],iconAnchor:[17,40],popupAnchor:[0,-36],html:'<span class="pin"><i></i></span>'});
  var markers=D.map(function(p,i){
    var q=p.a?p.a:(p.s+' '+p.m);
    var html='<div class="skok"><h4>'+esc(p.s)+'</h4><p>'+esc(p.a?p.m:p.m)+(p.a?'<br><small>'+esc(p.a)+'</small>':'')+'</p><a href="'+gm(p.s+' '+(p.a||p.m))+'" target="_blank" rel="noopener">Upute u kartama</a></div>';
    var m=L.marker([p.lat,p.lng],{icon:icon,title:p.s+', '+p.m,keyboard:true}).bindPopup(html,{maxWidth:280,autoPanPadding:[24,24]});
    m._r=p.r;return m});
  map.addLayer(grupa);
  var fg=document.getElementById('f-grad'),ft=document.getElementById('f-trg'),fr=document.getElementById('f-reset');
  function ok(i){var p=D[i];return (!fg.value||p.g===fg.value)&&(!ft.value||p.s===ft.value)}
  function show(){
    grupa.clearLayers();
    var vis=markers.filter(function(m,i){return ok(i)});
    grupa.addLayers(vis);
    var f=!!(fg.value||ft.value);fr.hidden=!f;
    document.getElementById('nema').hidden=vis.length>0;
    document.querySelectorAll('.pr-red').forEach(function(c){
      var any=false;
      c.querySelectorAll('.mjesto').forEach(function(b){var o=ok(+b.dataset.i);var host=b.closest('li')||b;host.hidden=!o;if(o)any=true});
      c.hidden=!any;
    });
    if(!vis.length)return;
    var bb=L.latLngBounds(vis.map(function(m){return m.getLatLng()}));
    if(vis.length===1||bb.getSouthWest().equals(bb.getNorthEast()))map.setView(bb.getCenter(),f?12:11);else map.fitBounds(bb,{padding:[40,40],maxZoom:12});
  }
  [fg,ft].forEach(function(s){s.addEventListener('change',show)});
  fr.addEventListener('click',function(){fg.value='';ft.value='';show()});
  document.getElementById('prodavci').addEventListener('click',function(e){
    var b=e.target.closest('.mjesto');if(!b)return;var m=markers[+b.dataset.i];if(!m)return;
    if(!ok(+b.dataset.i)){fg.value='';ft.value='';show()}
    document.querySelector('.karta-okvir').scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(function(){grupa.zoomToShowLayer(m,function(){m.openPopup()})},350);
  });
  show();
  setTimeout(function(){map.invalidateSize();show()},250);
})();
