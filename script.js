// // Mobile menu
// const burger=document.querySelector('.burger'),menu=document.getElementById('menu');
// burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
// menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}));

// // FAQ accordion (ek time pe ek open)
// document.querySelectorAll('.qa button').forEach(b=>b.addEventListener('click',()=>{
//   const item=b.parentElement,was=item.classList.contains('open');
//   document.querySelectorAll('.qa').forEach(q=>{q.classList.remove('open');q.firstElementChild.setAttribute('aria-expanded',false)});
//   if(!was){item.classList.add('open');b.setAttribute('aria-expanded',true)}
// }));

// // Testimonial slider: dots + autoplay
// const slider=document.getElementById('slider'),dots=document.getElementById('dots'),cards=[...slider.children];
// cards.forEach((_,i)=>{const d=document.createElement('button');d.setAttribute('aria-label','Review '+(i+1));d.onclick=()=>go(i);dots.appendChild(d)});
// const go=i=>slider.scrollTo({left:cards[i].offsetLeft-slider.offsetLeft,behavior:'smooth'});
// const sync=()=>{const i=Math.round(slider.scrollLeft/(cards[0].offsetWidth+18));[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i))};
// slider.addEventListener('scroll',sync);sync();
// let cur=0,timer=setInterval(()=>{cur=(cur+1)%cards.length;go(cur)},4500);
// slider.addEventListener('pointerdown',()=>clearInterval(timer));

// // Lead form: validation + submit
// const form=document.getElementById('leadForm'),ferr=document.getElementById('ferr');
// form.addEventListener('submit',async e=>{
//   e.preventDefault();
//   const f=form.elements,emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim());
//   [f.firstName,f.lastName,f.email].forEach(i=>i.classList.toggle('bad',!i.value.trim()));
//   if(!f.firstName.value.trim()||!f.lastName.value.trim()||!f.email.value.trim()){ferr.textContent='Please fill all required fields.';return}
//   if(!emailOk){f.email.classList.add('bad');ferr.textContent='Please enter a valid email address.';return}
//   ferr.textContent='';
//   const btn=form.querySelector('.fbtn');btn.disabled=true;btn.textContent='Please wait...';
//   const data={firstName:f.firstName.value.trim(),lastName:f.lastName.value.trim(),email:f.email.value.trim()};
//   try{
//     // TODO: apna backend / API endpoint yahan lagao
//     // await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
//     console.log('Lead:',data);
//     form.innerHTML='<div class="fok"><h2>You\'re in! 🎉</h2><p>Thanks '+data.firstName+', your registration is received. Check your email for the webinar access details.</p></div>';
//   }catch(err){btn.disabled=false;btn.textContent='Register Now';ferr.textContent='Something went wrong. Please try again.'}
// });

// // Sticky bottom CTA: scroll pe dikhao, form/footer area me chhupao
// const sticky=document.getElementById('stickyCta'),formEl=document.getElementById('register');
// let formVisible=true;
// const toggleSticky=()=>{
//   const show=window.scrollY>400&&!formVisible;
//   sticky.classList.toggle('show',show);
//   sticky.setAttribute('aria-hidden',!show);
//   sticky.querySelector('a').tabIndex=show?0:-1;
// };
// new IntersectionObserver(([en])=>{formVisible=en.isIntersecting;toggleSticky()},{threshold:.15}).observe(formEl);
// window.addEventListener('scroll',toggleSticky,{passive:true});
// toggleSticky();


// Mobile menu
// Mobile menu
const burger = document.querySelector('.burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const o = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', o);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
}));

// FAQ accordion (ek time pe ek open)
document.querySelectorAll('.qa button').forEach(b => b.addEventListener('click', () => {
  const item = b.parentElement, was = item.classList.contains('open');
  document.querySelectorAll('.qa').forEach(q => {
    q.classList.remove('open');
    q.firstElementChild.setAttribute('aria-expanded', false);
  });
  if (!was) { item.classList.add('open'); b.setAttribute('aria-expanded', true); }
}));

// Testimonial slider: dots + autoplay
const slider = document.getElementById('slider'), dots = document.getElementById('dots'), cards = [...slider.children];
cards.forEach((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Review ' + (i + 1));
  d.onclick = () => go(i);
  dots.appendChild(d);
});
const go = i => slider.scrollTo({ left: cards[i].offsetLeft - slider.offsetLeft, behavior: 'smooth' });
const sync = () => {
  const i = Math.round(slider.scrollLeft / (cards[0].offsetWidth + 18));
  [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
};
slider.addEventListener('scroll', sync); sync();
let cur = 0, timer = setInterval(() => { cur = (cur + 1) % cards.length; go(cur); }, 4500);
slider.addEventListener('pointerdown', () => clearInterval(timer));

// Lead forms (hero + popup): validation + Google Sheet submit
function bindLead(form) {
  const original = form.innerHTML;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const q = n => form.querySelector('[name="' + n + '"]');
    const nameI = q('firstName'), phoneI = q('phone'), emailI = q('email');
    const ferr = form.querySelector('.ferr');
    const name = nameI.value.trim(), phone = phoneI.value.trim(), email = emailI.value.trim();
    const phoneOk = /^\d{10}$/.test(phone);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    nameI.classList.toggle('bad', !name);
    phoneI.classList.toggle('bad', !phoneOk);
    emailI.classList.toggle('bad', !emailOk);

    if (!name || !phone || !email) { ferr.textContent = 'Please fill all required fields.'; return; }
    if (!phoneOk) { ferr.textContent = 'Please enter a valid 10-digit mobile number.'; return; }
    if (!emailOk) { ferr.textContent = 'Please enter a valid email address.'; return; }
    ferr.textContent = '';

    const btn = form.querySelector('.fbtn');
    btn.disabled = true; btn.textContent = 'Please wait...';
    const data = { name, phone, email };

    try {
      await sendToSheet(data);   // leads.js me defined hai
      form.innerHTML = '<div class="fok"><h2>You\'re in! 🎉</h2><p>Thanks ' +
        name.replace(/</g, '&lt;') +
        ', your registration is received. Check your email for the webinar access details.</p></div>';
      form.dataset.done = '1';
    } catch (err) {
      console.error('Lead error:', err);
      btn.disabled = false; btn.textContent = 'Register Now';
      ferr.textContent = 'Something went wrong. Please try again.';
    }
  });

  // popup band hone ke baad form ko fresh karne ke liye
  form.resetState = () => {
    if (form.dataset.done) { form.innerHTML = original; delete form.dataset.done; }
    else form.reset();
    form.querySelectorAll('.bad').forEach(i => i.classList.remove('bad'));
  };
}

bindLead(document.getElementById('leadForm'));
const popupForm = document.getElementById('popupForm');
bindLead(popupForm);

// Popup open/close
const modal = document.getElementById('leadModal');
const openModal = () => {
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
  setTimeout(() => { const i = popupForm.querySelector('input'); if (i) i.focus(); }, 150);
};
const closePopup = () => {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lock');
  setTimeout(() => popupForm.resetState(), 300);
};

// Har CTA button (a.btn) pe popup
document.addEventListener('click', e => {
  const b = e.target.closest('a.btn');
  if (b && !b.closest('.modal')) { e.preventDefault(); openModal(); }
});
modal.addEventListener('click', e => {
  if (e.target === modal || e.target.closest('.modal-x')) closePopup();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('show')) closePopup();
});

// Sticky bottom CTA: scroll pe dikhao, form area me chhupao
const sticky = document.getElementById('stickyCta'), formEl = document.getElementById('register');
let formVisible = true;
const toggleSticky = () => {
  const show = window.scrollY > 400 && !formVisible;
  sticky.classList.toggle('show', show);
  sticky.setAttribute('aria-hidden', !show);
  sticky.querySelector('a').tabIndex = show ? 0 : -1;
};
new IntersectionObserver(([en]) => { formVisible = en.isIntersecting; toggleSticky(); }, { threshold: .15 }).observe(formEl);
window.addEventListener('scroll', toggleSticky, { passive: true });
toggleSticky();

// Header: outside click, Esc, aur desktop resize pe menu band
const closeMenu = () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); };
document.addEventListener('click', e => { if (!e.target.closest('.nav')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
window.addEventListener('resize', () => { if (innerWidth > 820) closeMenu(); });