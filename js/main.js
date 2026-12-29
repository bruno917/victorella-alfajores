/* ===== COMPLETAR ACÁ ===== */
const DATOS = {
  whatsapp: "",   // con código de país, solo números: 598XXXXXXXX
  instagram: "",  // enlace completo del perfil
  facebook: "",   // enlace completo de la página
  fotos: { hero:"fotos/hero.jpg", clasicos:"fotos/clasicos.jpg", box:"fotos/box.jpg", bandeja:"fotos/bandeja.jpg", boxRegalo:"fotos/boxRegalo.jpg", boxAbierta:"fotos/boxAbierta.jpg", g1:"fotos/g1.jpg", g2:"fotos/g2.jpg", g3:"fotos/g3.jpg", g4:"fotos/g4.jpg", g5:"fotos/g5.jpg" }
};
document.documentElement.classList.add('js');
function externo(a,url){a.href=url;a.target="_blank";a.rel="noopener"}
document.querySelectorAll('[data-wa]').forEach(a=>externo(a,`https://wa.me/${DATOS.whatsapp}?text=${encodeURIComponent(a.dataset.wa)}`));
const aviso=document.getElementById('aviso');
document.querySelectorAll('[data-red]').forEach(a=>{
  const url=DATOS[a.dataset.red];
  if(url) return externo(a,url);
  a.href="#contacto";
  a.onclick=()=>{aviso.textContent=`Falta agregar el enlace de ${a.textContent}.`;aviso.hidden=false;setTimeout(()=>aviso.hidden=true,3000)};
});
document.querySelectorAll('.ph').forEach(p=>{
  const src=DATOS.fotos[p.dataset.foto];
  if(src){const i=new Image();i.src=src;i.alt=p.textContent+" - Victorella Alfajores";i.loading=p.dataset.foto==="hero"?"eager":"lazy";p.replaceChildren(i)}
  else p.insertAdjacentHTML('afterbegin','<div class="alf" aria-hidden="true"><i></i><b></b><i></i></div>');
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
