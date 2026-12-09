(function(){
  var side=document.getElementById('side'),burger=document.getElementById('burger');
  function toggle(open){side.classList.toggle('open',open);burger.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);document.body.style.overflow=open?'hidden':''}
  burger.addEventListener('click',function(){toggle(!side.classList.contains('open'))});
  side.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){toggle(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});

  // menu tabs
  var tabs=document.querySelectorAll('.tabs button'),panels=document.querySelectorAll('.panel');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(b){var on=b===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
    panels.forEach(function(p){var on=p.id===t.dataset.tab;p.classList.toggle('on',on);p.hidden=!on});
  })});

  // gallery arrows
  var rail=document.getElementById('rail');
  function step(d){rail.scrollBy({left:d*Math.min(rail.clientWidth*.8,480),behavior:'smooth'})}
  document.getElementById('prev').addEventListener('click',function(){step(-1)});
  document.getElementById('next').addEventListener('click',function(){step(1)});

  // scroll reveal
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
    // sidebar scroll-spy
    var spy=document.querySelectorAll('[data-spy]');
    var so=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){spy.forEach(function(a){a.classList.toggle('on',a.dataset.spy===e.target.id)})}
    })},{rootMargin:'-40% 0px -55% 0px'});
    ['about','menu','gallery','visit'].forEach(function(id){so.observe(document.getElementById(id))});
  }else els.forEach(function(el){el.classList.add('in')});

  // live open/closed status (Portland time)
  var HOURS={3:[16,19],4:[12,19],5:[12,19],6:[12,19]};
  var DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  function fmt(h){return (h>12?h-12:h)+' PM'}
  function update(){
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var o={};p.forEach(function(x){o[x.type]=x.value});
    var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday),mins=(+o.hour%24)*60+(+o.minute);
    var t=HOURS[d],txt,state;
    if(t&&mins>=t[0]*60&&mins<t[1]*60){state='open';txt='Open now · until '+fmt(t[1])}
    else{
      state='closed';txt='Closed';
      for(var i=0;i<=7;i++){
        var nd=(d+i)%7,h=HOURS[nd];
        if(h&&(i>0||mins<h[0]*60)){txt='Closed · opens '+(i===0?'today':i===1?'tomorrow':DAYS[nd])+' at '+fmt(h[0]);break}
      }
    }
    ['status','status2'].forEach(function(id,k){
      var el=document.getElementById(id);el.classList.remove('open','closed');el.classList.add(state);
      document.getElementById(k?'statusText2':'statusText').textContent=txt;
    });
    document.querySelectorAll('.hours tr').forEach(function(r){r.classList.toggle('today',+r.dataset.d===d)});
  }
  update();setInterval(update,60000);
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
