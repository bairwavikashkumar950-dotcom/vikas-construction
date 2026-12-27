const $=s=>document.querySelector(s), nav=$('nav'), menu=$('#menu');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.querySelectorAll('[data-type]').forEach(a=>a.onclick=()=>$('select').value=a.dataset.type);
const box=$('#box');
document.querySelectorAll('figure').forEach(f=>{
  const open=()=>{const i=f.querySelector('img');box.querySelector('img').src=i.src;box.querySelector('img').alt=i.alt;box.showModal()};
  f.onclick=open;f.onkeydown=e=>{if(e.key==='Enter')open()};
});
box.querySelector('button').onclick=()=>box.close();
$('#form').onsubmit=e=>{
  e.preventDefault();
  const d=new FormData(e.target);
  const msg=`New enquiry\nName: ${d.get('n')}\nMobile: ${d.get('m')}\nLocation: ${d.get('l')}\nType: ${d.get('t')}\nMessage: ${d.get('x')}`;
  location.href='https://wa.me/919785160842?text='+encodeURIComponent(msg);
};
