/* ─────────────  reveal safety net  ─────────────
   The reveal classes sit at opacity:0 while .js is set, so anything that stops
   the observer from firing would leave sections blank as the visitor scrolls
   past them. A one-shot timer is not enough — it only rescues what happens to
   be on screen at that moment. This is a standing scroll fallback that reveals
   any element which is in view but still hidden, whatever the reason. */
function revealAll(){
  var all=document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-s');
  for(var i=0;i<all.length;i++) all[i].classList.add('in');
}
function rescueInView(){
  var stuck=document.querySelectorAll('.rv:not(.in),.rv-l:not(.in),.rv-r:not(.in),.rv-s:not(.in)');
  if(!stuck.length) return true;                       /* nothing left to do */
  var vh=window.innerHeight||document.documentElement.clientHeight;
  for(var i=0;i<stuck.length;i++){
    var r=stuck[i].getBoundingClientRect();
    /* anything at or above the fold line, including what the visitor has
       already scrolled past — requiring bottom>0 would strand every
       section jumped over by a deep link or a fast scroll */
    if(r.top < vh*0.92) stuck[i].classList.add('in');
  }
  return false;
}
if(!('IntersectionObserver' in window)){
  revealAll();
}else{
  var rescueTick=0, rescueTimer=null;
  var scheduleRescue=function(){
    if(rescueTimer) return;
    rescueTimer=setTimeout(function(){
      rescueTimer=null;
      if(rescueInView() || ++rescueTick>400)
        window.removeEventListener('scroll',scheduleRescue);
    },250);
  };
  window.addEventListener('scroll',scheduleRescue,{passive:true});
  window.addEventListener('resize',scheduleRescue,{passive:true});
  setTimeout(rescueInView,3000);   /* also catch anything above the fold */
}
/* TrustLayerr - chrome shared by every page:
   scroll reveal, sticky header tone, read progress, phone menu.
   Page-specific behaviour stays inline on the page that needs it. */

/* ─────────────  scroll reveal  ───────────── */
const io = new IntersectionObserver((es)=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
},{threshold:.14,rootMargin:'0px 0px -60px 0px'});
document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-s').forEach(el=>io.observe(el));

/* ─────────────  header + progress  ───────────── */
const hdr=document.getElementById('hdr'), prog=document.getElementById('prog');

/* the nav sits over whatever scrolls beneath it — sample the band it occupies
   and swap to light ink whenever that band is over a dark-backed section */
const darkZones=[...document.querySelectorAll('.dark,.cta')];
function navTone(){
  const y=hdr.offsetHeight*.55;
  const dark=darkZones.some(el=>{
    const r=el.getBoundingClientRect();
    return r.top<=y && r.bottom>=y;
  });
  hdr.classList.toggle('on-dark', dark);
  prog.classList.toggle('on-dark', dark);
}

addEventListener('scroll',()=>{
  hdr.classList.toggle('stuck', scrollY>10);
  navTone();
  const h=document.body.scrollHeight-innerHeight;
  prog.style.width=(h>0?scrollY/h*100:0)+'%';
},{passive:true});
addEventListener('resize',navTone,{passive:true});
navTone();

/* ─────────────  phone menu  ───────────── */
(function(){
  const burger=document.getElementById('burger'), sheet=document.getElementById('navSheet');
  if(!burger||!sheet) return;
  const setOpen=on=>{
    hdr.classList.toggle('open',on);
    burger.setAttribute('aria-expanded',on);
  };
  burger.addEventListener('click',()=>setOpen(!hdr.classList.contains('open')));
  /* tapping a link jumps in-page, so close behind it */
  sheet.addEventListener('click',e=>{ if(e.target.closest('a')) setOpen(false); });
  addEventListener('keydown',e=>{ if(e.key==='Escape') setOpen(false); });
  /* the sheet is anchored to the header, not the page — never leave it open
     hanging over content once the user scrolls, or past the desktop breakpoint */
  addEventListener('scroll',()=>{ if(hdr.classList.contains('open')) setOpen(false); },{passive:true});
  matchMedia('(min-width:900px)').addEventListener('change',e=>{ if(e.matches) setOpen(false); });
})();


/* ─────────────  conversion tracking  ─────────────
   The things worth measuring on this site are all outbound: a WhatsApp chat, a
   phone call, an email, a demo opening. None of them are page views, so none of
   them show up in analytics by default — which is why "how many enquiries did
   the site produce" was previously unanswerable.

   Vendor-neutral on purpose. It forwards to GA4, GTM or Plausible if any of them
   is present, and does nothing at all if none is. Install a vendor later and the
   events start flowing with no change here. */
(function(){
  function send(name, params){
    try{
      if(typeof gtag === 'function') gtag('event', name, params);
      if(Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({event:name}, params));
      if(typeof window.plausible === 'function') window.plausible(name, {props:params});
    }catch(e){/* analytics must never break the page */}
  }

  /* classify a link by what it actually does for the business */
  function classify(a){
    const h=(a.getAttribute('href')||'');
    if(/^https?:\/\/wa\.me\//.test(h))                    return ['contact_whatsapp', 'whatsapp'];
    if(/^tel:/.test(h))                                   return ['contact_call', 'phone'];
    if(/^mailto:/.test(h))                                return ['contact_email', 'email'];
    if(/(restaurantpos|retailpos|cateringpos)\.trustlayerr\.in/.test(h))
                                                          return ['demo_open', h.split('//')[1].split('.')[0]];
    if(/instagram\.com|facebook\.com/.test(h))             return ['social_click', /insta/.test(h)?'instagram':'facebook'];
    return null;
  }

  document.addEventListener('click', function(e){
    const a = e.target.closest && e.target.closest('a[href]');
    if(!a) return;
    const hit = classify(a);
    if(!hit) return;
    send(hit[0], {
      method: hit[1],
      link_url: a.getAttribute('href'),
      link_text: (a.textContent||'').trim().slice(0,60),
      page_path: location.pathname
    });
  }, {passive:true});

  /* did anyone actually reach the FAQ, and which question did they open? */
  document.addEventListener('toggle', function(e){
    const d = e.target;
    if(d && d.matches && d.matches('.faq-item') && d.open){
      send('faq_open', {
        question: (d.querySelector('summary')||{}).textContent?.trim().slice(0,80),
        page_path: location.pathname
      });
    }
  }, true);
})();

/* ─────────────  language switcher  ─────────────
   Plain links to real translated URLs; this only opens and closes the menu. */
(function(){
  const wrap=document.querySelector('.lang-switch');
  if(!wrap) return;
  const btn=wrap.querySelector('.lang-btn');
  const menu=wrap.querySelector('.lang-menu');

  const setOpen=on=>{
    wrap.classList.toggle('open',on);
    btn.setAttribute('aria-expanded',on?'true':'false');
  };
  btn.addEventListener('click',e=>{
    e.stopPropagation();
    setOpen(!wrap.classList.contains('open'));
  });
  document.addEventListener('click',e=>{ if(!wrap.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && wrap.classList.contains('open')){ setOpen(false); btn.focus(); }
  });
  /* arrow keys through the list, so it is usable without a mouse */
  menu.addEventListener('keydown',e=>{
    const links=[...menu.querySelectorAll('a')];
    const i=links.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){ e.preventDefault(); links[(i+1)%links.length].focus(); }
    if(e.key==='ArrowUp'){ e.preventDefault(); links[(i-1+links.length)%links.length].focus(); }
  });
  btn.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){ e.preventDefault(); setOpen(true); menu.querySelector('a').focus(); }
  });
})();
