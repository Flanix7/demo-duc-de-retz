(function(){
  var d=document, root=d.documentElement;
  root.classList.add('js');

  /* header shadow + mobile menu */
  var hdr=d.querySelector('.site-header'), nav=d.getElementById('nav'), burger=d.getElementById('burger');
  function onScroll(){hdr.classList.toggle('scrolled',window.scrollY>10)}
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  function closeMenu(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Ouvrir le menu')}
  burger.addEventListener('click',function(){
    var o=nav.classList.toggle('open');
    burger.setAttribute('aria-expanded',o?'true':'false');
    burger.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');
  });
  nav.addEventListener('click',function(e){if(e.target.closest('a'))closeMenu()});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});

  /* reveal on scroll */
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add('in')});

  /* open / closed status, Europe/Paris */
  var H={0:[8.5,16],1:null,2:[8,20],3:[8,20],4:[8,20],5:[8,20],6:[8,20]};
  var names=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
  function fmt(h){var hh=Math.floor(h),mm=Math.round((h-hh)*60);return hh+'h'+(mm?(''+mm).padStart(2,'0'):'')}
  function parisNow(){
    try{
      var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
      var o={};p.forEach(function(x){o[x.type]=x.value});
      var wd={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday];
      return {d:wd,t:(+o.hour%24)+(+o.minute)/60};
    }catch(e){var n=new Date();return {d:n.getDay(),t:n.getHours()+n.getMinutes()/60}}
  }
  function nextOpen(n){
    for(var i=0;i<8;i++){
      var day=(n.d+i)%7,h=H[day]; if(!h)continue;
      if(i===0&&n.t>=h[0]) continue;
      if(i===0) return 'ouvre à '+fmt(h[0]);
      if(i===1) return 'ouvre demain à '+fmt(h[0]);
      return 'ouvre '+names[day]+' à '+fmt(h[0]);
    }
    return '';
  }
  var n=parisNow(), h=H[n.d], st=d.getElementById('status'), stt=d.getElementById('status-text');
  if(st&&stt){
    if(h&&n.t>=h[0]&&n.t<h[1]){stt.textContent='Ouvert maintenant · jusqu’à '+fmt(h[1]);}
    else{st.classList.add('closed');var no=nextOpen(n);stt.textContent='Fermé actuellement'+(no?' · '+no:'');}
    st.hidden=false;
  }
  var li=d.querySelector('#hours-list li[data-d="'+n.d+'"]'); if(li)li.classList.add('today');

  /* interactive map */
  var mb=d.getElementById('map-live'), map=d.getElementById('map');
  if(mb&&map){mb.addEventListener('click',function(){
    var f=d.createElement('iframe');
    f.title='Carte OpenStreetMap — Le Duc de Retz, 7 rue du Marché, Machecoul-Saint-Même';
    f.loading='lazy';
    f.src='https://www.openstreetmap.org/export/embed.html?bbox=-1.8240%2C46.9900%2C-1.8160%2C46.9947&layer=mapnik&marker=46.992364%2C-1.81992';
    map.classList.add('live');map.appendChild(f);
  })}

  /* lightbox */
  var items=[
    {src:'img/facade-detail.webp',cap:'La façade — « Café des Voyageurs » gravé dans la pierre',alt:'L’inscription « Café des Voyageurs » gravée dans la pierre de la façade'},
    {src:'img/comptoir.webp',cap:'Le comptoir tabac & presse',alt:'Le comptoir tabac et presse'},
    {src:'img/salle.webp',cap:'La salle de la brasserie',alt:'La salle de la brasserie, avec ses banquettes et ses arches'},
    {src:'img/vape.webp',cap:'Boissons fraîches & vape',alt:'Le coin boissons fraîches et l’espace vape'},
    {src:'img/salle-verriere.webp',cap:'Sous la verrière',alt:'La salle sous sa verrière, vue vers les arches'}
  ];
  var lb=d.getElementById('lb'), li_=d.getElementById('lb-img'), lc=d.getElementById('lb-cap'), cur=0, opener=null;
  function show(i){cur=(i+items.length)%items.length;li_.src=items[cur].src;li_.alt=items[cur].alt;lc.textContent=items[cur].cap}
  function open(i,btn){opener=btn;show(i);if(lb.showModal){lb.showModal()}else{lb.setAttribute('open','')}}
  function close(){if(lb.close){lb.close()}else{lb.removeAttribute('open')}if(opener)opener.focus()}
  d.querySelectorAll('.mosaic button').forEach(function(b){b.addEventListener('click',function(){open(+b.dataset.i,b)})});
  lb.querySelector('.lb-x').addEventListener('click',close);
  lb.querySelector('.lb-p').addEventListener('click',function(){show(cur-1)});
  lb.querySelector('.lb-n').addEventListener('click',function(){show(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  var sx=null;
  lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1));sx=null});
})();
