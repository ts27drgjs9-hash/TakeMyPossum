(function(){
var d=document,root=d.documentElement;root.classList.add('js');
var mb=d.getElementById('menuBtn'),nl=d.getElementById('navLinks');
if(mb&&nl){mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',String(o))});
nl.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nl.classList.remove('open');mb.setAttribute('aria-expanded','false')})})}
// scroll reveal
var els=[].slice.call(d.querySelectorAll('.rv'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
// lightbox
var lb=d.createElement('div');lb.className='lb';lb.innerHTML='<button class="rb" aria-label="Close photo" type="button"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><img alt=""><p></p>';d.body.appendChild(lb);
var li=lb.querySelector('img'),lp=lb.querySelector('p');
function close(){lb.classList.remove('open')}
lb.addEventListener('click',close);d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
d.querySelectorAll('.gal figure').forEach(function(f){f.addEventListener('click',function(){var im=f.querySelector('img'),c=f.querySelector('figcaption');li.src=im.currentSrc||im.src;li.alt=im.alt;lp.textContent=c?c.textContent:'';lb.classList.add('open')})});
// quote form -> email draft
var form=d.getElementById('quoteForm');
if(form){form.addEventListener('submit',function(e){e.preventDefault();if(!form.checkValidity()){form.reportValidity();return}
function v(id){var x=d.getElementById(id);return x?x.value.trim():''}
var body='What do you need: '+v('svc')+'\nSuburb: '+v('suburb')+'\nName: '+v('name')+'\nPhone: '+v('phone')+'\nEmail: '+v('email')+'\n\nWhat have you noticed?\n'+v('notes');
var to=form.getAttribute('data-to');
var st=d.getElementById('formStatus');if(st)st.textContent='Your email app should open with your enquiry ready. Press send there to complete it. If nothing opens, email '+to+' or call 0489 202 200.';
window.location.href='mailto:'+to+'?subject='+encodeURIComponent('Quote request from TakeMyPossum website')+'&body='+encodeURIComponent(body)})}
var y=d.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
