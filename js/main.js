(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  // Mobile menu
  var mb=$('.menu-btn'),ul=$('nav ul');
  mb.addEventListener('click',function(){var o=ul.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  $('#year').textContent=new Date().getFullYear();
  // Back to top
  var tt=$('.totop');
  window.addEventListener('scroll',function(){tt.hidden=window.scrollY<500},{passive:true});
  tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  // Count-up numbers
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;io.unobserve(e.target);
      var el=e.target,n=+el.dataset.count,t0=null;
      (function step(t){t0=t0||t;var p=Math.min((t-t0)/1100,1);el.textContent=Math.round(n*p);if(p<1)requestAnimationFrame(step)})(performance.now());
    })},{threshold:.6});
    $$('[data-count]').forEach(function(el){el.textContent='0';io.observe(el)});
  }
  // Services filter (also works with #grinding / #lathe links)
  var tabs=$$('.tab');
  if(tabs.length){
    var cards=$$('#svc-grid .card');
    var apply=function(f){
      tabs.forEach(function(t){t.classList.toggle('on',t.dataset.f===f)});
      cards.forEach(function(c){c.hidden=!(f==='all'||c.dataset.cat===f)});
    };
    tabs.forEach(function(t){t.addEventListener('click',function(){apply(t.dataset.f)})});
    var h=location.hash.slice(1);apply(h==='grinding'||h==='lathe'?h:'all');
  }
  // Gallery lightbox
  var zs=$$('.zoom');
  if(zs.length){
    var lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
    lb.innerHTML='<button class="x" aria-label="Close">&times;</button><button class="pv" aria-label="Previous">&#8249;</button><img alt=""><p></p><button class="nx" aria-label="Next">&#8250;</button>';
    document.body.appendChild(lb);
    var im=$('img',lb),cp=$('p',lb),i=0,last=null;
    var show=function(n){i=(n+zs.length)%zs.length;im.src=zs[i].dataset.full;im.alt=zs[i].dataset.cap;cp.textContent=zs[i].dataset.cap};
    var open=function(n){last=document.activeElement;show(n);lb.classList.add('open');$('.x',lb).focus()};
    var close=function(){lb.classList.remove('open');if(last)last.focus()};
    zs.forEach(function(z,n){z.addEventListener('click',function(){open(n)})});
    $('.x',lb).onclick=close;$('.pv',lb).onclick=function(){show(i-1)};$('.nx',lb).onclick=function(){show(i+1)};
    lb.addEventListener('click',function(e){if(e.target===lb)close()});
    document.addEventListener('keydown',function(e){
      if(!lb.classList.contains('open'))return;
      if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);
    });
  }
})();
