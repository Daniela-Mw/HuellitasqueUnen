
const CARPETA_FOTOS='imagenes/mascotas/';

/* foto y video de cada rescatista: pon la ruta de la imagen y el enlace del video (YouTube o .mp4) */
const rescatistas=[
 {id:1,foto:'',video:'imagenes/videos/presentacion-tatiana.mp4',nombre:'Tatiana Moreno',zona:'Teusaquillo',especialidad:'Rescate de gatos',disponible:true,cuenta:{banco:'Bancolombia',numero:'00000123456',titular:'Tatiana Moreno Torres'}},
 {id:2,foto:'',video:'',nombre:'Julián Rojas',zona:'Kennedy',especialidad:'Perros de gran tamaño',disponible:true,cuenta:{banco:'Davivienda',numero:'00000234567',titular:'Julián David Rojas'}},
 {id:3,foto:'',video:'',nombre:'Paola Vargas',zona:'Suba',especialidad:'Cachorros y madres lactantes',disponible:false,cuenta:{banco:'Banco de Bogotá',numero:'00000345678',titular:'Paola Andrea Vargas'}},
 {id:4,foto:'',video:'',nombre:'Camilo Herrera',zona:'Chapinero',especialidad:'',disponible:true,cuenta:{banco:'Bancolombia',numero:'00000456789',titular:'Camilo Herrera Díaz'}},
 {id:5,foto:'',video:'',nombre:'Andrea Salgado',zona:'Usaquén',especialidad:'Perros pequeños y de compañía',disponible:true,cuenta:{banco:'Davivienda',numero:'00000567890',titular:'Andrea Salgado Cruz'}}
];
/* mascotas sin adoptar (tabla mascota + publicacion): [id_masc, nombre, especie, edad, masc_estado_salud, id_resc, descripción] */
const quitarTildes=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const fotoDe=n=>{const k=quitarTildes(n); return (window.FOTOS_INCRUSTADAS&&window.FOTOS_INCRUSTADAS[k])||CARPETA_FOTOS+k+'.jpg';};
const mascotas=[
 [2,'Max','Perro','4 años','Sano',2,'Muy sociable y obediente. Le encanta nadar y jugar a buscar la pelota.'],
 [3,'Nala','Perro','8 meses','Sano',1,'Joven, inteligente y llena de energía. Necesita paseos largos todos los días.'],
 [4,'Rocky','Perro','3 años','En tratamiento',2,'Tranquilo y mimoso. Está en tratamiento por una alergia en la piel.'],
 [6,'Toby','Perro','5 meses','Sano',2,'Cachorro curioso que sigue el olfato a todas partes.'],
 [7,'Bruno','Perro','7 años','Enfermo',4,'Perro mayor, noble y tranquilo. Requiere cuidados veterinarios constantes.'],
 [8,'Kira','Perro','1 año','Sano',3,'Muy activa. Necesita espacio, ejercicio y una familia con experiencia.'],
 [10,'Simba','Gato','1 año','Sano',1,'Gato naranja, juguetón y muy cariñoso con los niños.'],
 [11,'Mía','Gato','4 meses','Sano',2,'Gatita conversadora y sociable, busca un hogar con compañía.'],
 [13,'Cleo','Gato','5 años','Sano',4,'Gata de pelo largo, muy tranquila. Requiere cepillado frecuente.'],
 [14,'Gala','Gato','10 meses','Sano',1,'Gatita grande y juguetona de pelaje abundante.'],
 [15,'Félix','Gato','6 años','En tratamiento',2,'Gato sociable. Recibe tratamiento para una infección respiratoria leve.'],
 [18,'Pelusa','Gato','45 días','Sano',1,'Gatita rescatada que ya come sola. Necesita una familia paciente.'],
 [22,'Coco','Perro','4 meses','Sano',3,'Cachorro esponjoso y juguetón, ya come concentrado.'],
 [25,'Nico','Perro','6 meses','Sano',5,'Cachorro atento con mucho bigote, aprende rápido.'],
 [26,'Chispa','Perro','2 años','Sano',2,'Alegre y activa, le encanta correr en el parque.'],
 [29,'Tigre','Gato','8 meses','Sano',4,'Gato rayado y juguetón, se lleva bien con otros gatos.'],
 [30,'Perla','Gato','4 años','Sano',5,'Gata muy dócil que se deja cargar, perfecta para compañía.'],
 [32,'Greta','Gato','5 años','Sano',1,'Gata de orejas dobladas, tranquila y amorosa.']
].map(a=>({id:a[0],nombre:a[1],especie:a[2],edad:a[3],salud:a[4],resc:a[5],desc:a[6],foto:fotoDe(a[1])}));

/* resena_calificacion donde res_rol_evaluado='Rescatista': [id_resc, res_puntuacion, res_comentario, mascota adoptada, res_fecha] */
const calificaciones=[
 [1,5,'Tatiana respondió todas mis dudas y nos acompañó en la adaptación de Luna.','Luna','2026-04-02'],
 [1,5,'Frida llegó muy bien cuidada. Gracias por la paciencia y el apoyo.','Frida','2026-08-24'],
 [2,5,'Segunda adopción con Julián y de nuevo una experiencia excelente.','Zafiro','2026-10-20'],
 [3,5,'Proceso claro y muy humano. Canela llegó sana y con su historial al día.','Canela','2026-04-20'],
 [3,5,'Excelente comunicación antes y después de la adopción de Oliver.','Oliver','2026-07-08'],
 [3,4,'Todo claro, solo faltó más información sobre la dieta inicial de Misu.','Misu','2026-09-14'],
 [4,4,'Buena atención, aunque la entrega se demoró un poco por los horarios.','Maya','2026-06-01'],
 [4,5,'Camilo fue muy atento y Thor llegó con todo en orden.','Thor','2026-09-05'],
 [5,4,null,'Bella','2026-05-12'],
 [5,5,'Andrea fue muy cercana y nos orientó con los cuidados de Lola.','Lola','2026-07-18']
].map(a=>({resc:a[0],pts:a[1],txt:a[2],masc:a[3],fecha:a[4]}));

/* producto (+ proveedor y precio; prov:null = lo lleva el donante) */
const productos={
 1:{n:'Concentrado para perro adulto',tipo:'Concentrado',pres:'bulto de 10 kg',prov:'AgroPets',precio:135000},
 2:{n:'Concentrado para gatito',tipo:'Concentrado',pres:'bolsa de 2 kg',prov:'AgroPets',precio:38000},
 3:{n:'Arena sanitaria para gatos',tipo:'Higiene',pres:'bolsa de 5 kg',prov:'AgroPets',precio:24000},
 4:{n:'Comida húmeda para gatos',tipo:'Alimento húmedo',pres:'sobre de 85 g',prov:'AgroPets',precio:3800},
 5:{n:'Antipulgas en pipeta',tipo:'Salud',pres:'pipeta',prov:'VetPharma',precio:32000},
 6:{n:'Cobijas',tipo:'Accesorios',pres:'unidad',prov:null,precio:null},
 7:{n:'Collares y correas',tipo:'Accesorios',pres:'juego',prov:'AgroPets',precio:25000},
 8:{n:'Transportadoras',tipo:'Accesorios',pres:'unidad',prov:'AgroPets',precio:90000},
 9:{n:'Concentrado para cachorro',tipo:'Concentrado',pres:'bulto de 8 kg',prov:'AgroPets',precio:110000},
 10:{n:'Juguetes mordedores',tipo:'Accesorios',pres:'unidad',prov:null,precio:null},
 11:{n:'Shampoo antipulgas',tipo:'Higiene',pres:'frasco de 250 ml',prov:'AgroPets',precio:21000},
 12:{n:'Camas para mascotas',tipo:'Accesorios',pres:'unidad',prov:'AgroPets',precio:65000},
 13:{n:'Desparasitante en tabletas',tipo:'Salud',pres:'tableta',prov:'VetPharma',precio:9000}
};

/* necesidad_mascota: [id_masc, id_prod, cantidad_requerida, cantidad_cubierta] */
const necesidades=[[4,11,2,0],[4,5,3,1],[7,1,3,1],[7,13,2,0],[7,6,2,1],[7,12,1,0],[15,4,12,4],[15,3,2,0],[15,6,1,0]]
 .map(a=>({masc:a[0],prod:a[1],req:a[2],cub:a[3]}));

const $=id=>document.getElementById(id);
const pesos=n=>'$'+Number(n).toLocaleString('es-CO');
const icono=e=>e==='Gato'?'🐱':'🐶';
const enTrat=m=>m.salud!=='Sano';
const telefonos={1:'3234971394',2:'3115550106',3:'3125550107',4:'3135550108',5:'3255550120'}; /* persona.pers_telefono */
const direcciones={1:'Calle 45 A # 62 Sur, Localidad Kennedy',2:'Carrera 78 # 38-45 Sur, Localidad Kennedy',3:'Calle 147 # 91-20, Localidad Suba',4:'Carrera 7 # 60-18, Localidad Chapinero',5:'Calle 116 # 15-20, Localidad Usaquén'}; /* persona.pers_direccion */
const modo=()=>document.querySelector('input[name="modo"]:checked').value;
const para=x=>x.m?'para '+x.m.nombre:'para el rescatista';
const porProv=x=>modo()==='proveedor'&&x.p.prov&&x.p.precio;
const delResc=id=>mascotas.filter(m=>m.resc===id);
let actual=null, cart={}, abiertas=new Set(), monto=0;

function mostrar(v){['inicio','perfil','ficha','gracias'].forEach(x=>$('vista-'+x).classList.toggle('oculto',x!==v));window.scrollTo(0,0)}
function fotoHTML(m){return `<div class="foto foto--${m.especie==='Gato'?'gato':'perro'}" role="img" aria-label="Foto de ${m.nombre}"><img src="${m.foto}" alt=""></div>`}
function ajustarFotos(c){c.querySelectorAll('.foto img').forEach(i=>i.addEventListener('error',()=>i.remove()))}

/* ---------- Inicio ---------- */
function dibujarRescatistas(){
  const q=$('buscar').value.trim().toLowerCase(), z=$('zona').value;
  const lista=rescatistas.filter(r=>(!z||r.zona===z)&&(!q||(r.nombre+' '+r.zona+' '+r.especialidad).toLowerCase().includes(q)));
  const c=$('lista-refugios'); c.innerHTML=lista.length?'':'<p>No encontramos resultados. Prueba con otro nombre o zona.</p>';
  lista.forEach(r=>{
    const n=delResc(r.id).filter(enTrat).length;
    const f=document.createElement('div'); f.className='fila';
    f.innerHTML=`${r.foto?`<img class="fila__foto" src="${r.foto}" alt="Foto de ${r.nombre}">`:''}
      <div class="fila__datos"><b>${r.nombre}</b><small>Rescatista · ${r.zona}${r.especialidad?' · '+r.especialidad:''}</small>
      ${n?`<span class="etiqueta">${n} en tratamiento</span>`:''}${r.disponible?'':'<span class="etiqueta etiqueta--gris">No disponible</span>'}</div>
      <div class="acciones"><button class="boton" type="button">Colaborar</button></div>`;
    f.querySelectorAll('button').forEach(b=>b.onclick=()=>abrirPerfil(r.id));
    c.appendChild(f);
  });
}

/* ---------- Perfil del rescatista ---------- */
function abrirPerfil(id,pestana='tratamiento'){
  actual=rescatistas.find(r=>r.id===id); cart={}; abiertas=new Set(); monto=0; $('monto-libre').value='';
  const ms=delResc(id), t=ms.filter(enTrat);
  $('p-nombre').textContent=actual.nombre;
  const av=$('p-icono'); av.hidden=!actual.foto; av.innerHTML=actual.foto?`<img src="${actual.foto}" alt="Foto de ${actual.nombre}">`:'';
  $('p-ubicacion').textContent='Rescatista · '+actual.zona+(actual.disponible?'':' · No disponible por ahora');
  $('p-descripcion').textContent=actual.especialidad?'Especialidad: '+actual.especialidad+'.':'Rescata perros y gatos en '+actual.zona+'.';
  $('p-total').textContent=ms.length; $('p-trat').textContent=t.length; $('p-adop').textContent=ms.length-t.length;
  $('c-banco').textContent=actual.cuenta.banco; $('c-cuenta').textContent=actual.cuenta.numero; $('c-titular').textContent=actual.cuenta.titular;
  const tel=telefonos[actual.id];
  const dir=direcciones[actual.id];
  $('c-tel').textContent=tel.replace(/(\d{3})(\d{3})(\d{4})/,'$1 $2 $3'); $('c-zona').textContent=actual.zona; $('c-dir').textContent=dir;
  $('c-disp').textContent=actual.disponible?'Disponible':'No disponible por ahora'; $('c-disp').className='etiqueta '+(actual.disponible?'etiqueta--ok':'etiqueta--gris');
  $('c-mapa').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(dir+', Bogotá');
  $('c-llamar').href='tel:+57'+tel; $('c-wsp').href='https://wa.me/57'+tel;
  dibujarTratamiento(); dibujarGeneral(); dibujarMontos(); elegirPestana(pestana); mostrar('perfil');
}

function dibujarTratamiento(){
  const c=$('lista-trat'), t=delResc(actual.id).filter(enTrat);
  c.innerHTML=t.length?'':'<p>Por ahora no hay mascotas en tratamiento con este rescatista. ¡Buenas noticias!</p>';
  t.forEach(m=>{
    const ns=necesidades.filter(n=>n.masc===m.id), req=ns.reduce((s,n)=>s+n.req,0), cub=ns.reduce((s,n)=>s+n.cub,0);
    const pct=req?Math.round(cub/req*100):0, abierta=abiertas.has(m.id);
    const d=document.createElement('article'); d.className='trat';
    d.innerHTML=`${fotoHTML(m)}
      <div class="trat__datos"><b>${m.nombre}</b> <span class="etiqueta">${m.salud}</span><small>${m.especie} · ${m.edad}</small>
      <p>${m.desc}</p>
      <div class="barra" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${pct}%"></div></div>
      <small>${pct}% de lo que necesita está cubierto</small><br>
      <button class="boton boton--borde ver" type="button" aria-expanded="${abierta}" style="margin-top:8px">${abierta?'Ocultar insumos':'Ver qué necesita'}</button></div>
      <div class="necs ${abierta?'':'oculto'}"></div>`;
    d.querySelector('.ver').onclick=()=>{abierta?abiertas.delete(m.id):abiertas.add(m.id); dibujarTratamiento();};
    const nc=d.querySelector('.necs');
    ns.forEach(n=>{
      const p=productos[n.prod], falta=n.req-n.cub, k=m.id+':'+n.prod, q=cart[k]||0;
      const f=document.createElement('div'); f.className='insumo';
      f.innerHTML=falta<=0?`<div><b>${p.n}</b><br><small>Ya está cubierto ✓</small></div>`:
       `<div class="insumo__arriba"><div><b>${p.n}</b>${p.prov?'<span class="proveedor">Proveedor aliado</span>':''}<br>
        <small>Faltan ${falta} (${p.pres})${p.precio?' · '+pesos(p.precio)+' c/u':' · lo llevas tú'}</small></div>
        <div class="contador"><button type="button" aria-label="Quitar uno">−</button><output>${q}</output><button type="button" aria-label="Agregar uno">+</button></div></div>`;
      const b=f.querySelectorAll('button');
      if(b.length){
        b[0].onclick=()=>{cart[k]=Math.max(q-1,0); dibujarTratamiento();};
        b[1].onclick=()=>{cart[k]=Math.min(q+1,falta); dibujarTratamiento();};
      }
      nc.appendChild(f);
    });
    c.appendChild(d);
  });
  ajustarFotos(c); dibujarCarrito();
}
function lineas(){
  return Object.entries(cart).filter(([,q])=>q>0).map(([k,q])=>{
    const [mi,pi]=k.split(':').map(Number); return {m:mascotas.find(x=>x.id===mi),p:productos[pi],q};
  });
}
function dibujarCarrito(){
  const l=lineas(), prov=l.filter(porProv), mano=l.filter(x=>!porProv(x));
  const total=prov.reduce((s,x)=>s+x.q*x.p.precio,0);
  $('carrito').innerHTML=l.length?
   (prov.length?`<b>Se piden al proveedor y llegan al rescatista</b>`+prov.map(x=>`<div><span>${x.q} × ${x.p.n} (${para(x)})</span><span>${pesos(x.q*x.p.precio)}</span></div>`).join('')+`<div style="margin-top:4px"><b>Total a pagar</b><b>${pesos(total)}</b></div>`:'')+
   (mano.length?`<div style="display:block;margin-top:${prov.length?10:0}px"><b>Los llevas tú al rescatista</b>`+mano.map(x=>`<div><span>${x.q} × ${x.p.n} (${para(x)})</span></div>`).join('')+'</div>':'')
   :'Agrega insumos con el botón + en «En tratamiento» o en «Para el rescatista».';
}

function dibujarMontos(){
  const c=$('montos'); c.innerHTML='';
  [10000,20000,50000,100000,200000,500000].forEach(v=>{
    const b=document.createElement('button'); b.type='button'; b.className='monto'; b.textContent=pesos(v); b.setAttribute('aria-pressed',monto===v);
    b.onclick=()=>{monto=v; $('monto-libre').value=''; dibujarMontos();}; c.appendChild(b);
  });
}
function elegirPestana(p){
  document.querySelectorAll('.pestana').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===p));
  ['tratamiento','general','dinero'].forEach(x=>$('panel-'+x).classList.toggle('oculto',x!==p));
  $('bloque-carrito').classList.toggle('oculto',p!=='tratamiento'&&p!=='general');
}
/* Ver perfil: página aparte del rescatista (foto, video, calificaciones y mascotas publicadas) */
function videoHTML(r){
  const M=window.MEDIA_INCRUSTADA||{}, v=r.video, nom=r.nombre.split(' ')[0];
  if(!v) return `<div class="video__vacio"><span aria-hidden="true">▶</span><p>Aquí irá el video de presentación de ${nom}.</p></div>`;
  const yt=v.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  if(yt) return `<iframe src="https://www.youtube.com/embed/${yt[1]}" title="Video de ${r.nombre}" allowfullscreen loading="lazy"></iframe>`;
  if(/\.(mp4|webm|ogg)(\?|$)/i.test(v)){const poster=M[v+'|poster']||v.replace(/\.\w+$/,'.jpg'); return `<video src="${M[v]||v}" poster="${poster}" controls playsinline preload="metadata" aria-label="Video de presentación de ${nom}"></video>`;}
  return `<p style="padding:16px"><a href="${v}" target="_blank" rel="noopener">Ver el video de ${nom}</a></p>`;
}
function abrirFicha(){
  const r=actual, cal=califs(r.id), f=$('f-foto');
  f.innerHTML=r.foto?`<img src="${r.foto}" alt="Foto de ${r.nombre}">`:`<span aria-hidden="true">${r.nombre.split(' ').map(x=>x[0]).slice(0,2).join('')}</span>`;
  $('f-nombre').textContent=r.nombre; $('f-nombre2').textContent=r.nombre.split(' ')[0];
  $('f-datos').textContent=`Rescatista · ${r.zona}${r.especialidad?' · '+r.especialidad:''}${r.disponible?'':' · No disponible por ahora'}`;
  $('f-puntaje').textContent=cal.n?`★ ${cal.prom.toFixed(1)} · ${cal.n} calificaci${cal.n===1?'ón':'ones'}`:'Aún sin calificaciones';
  $('f-video').innerHTML=videoHTML(r);
  dibujarCalif(); dibujarPublicadas(); mostrar('ficha');
}
/* Mascotas publicadas del rescatista */
function dibujarPublicadas(){
  const c=$('f-publicadas'), ms=delResc(actual.id);
  c.innerHTML=ms.length?'':'<p>Todavía no tiene mascotas publicadas.</p>';
  ms.forEach(m=>{
    const d=document.createElement('article'); d.className='publicada';
    d.innerHTML=`${fotoHTML(m)}<div class="publicada__cuerpo"><b>${m.nombre}</b> <span class="etiqueta ${enTrat(m)?'':'etiqueta--ok'}">${enTrat(m)?m.salud:'Disponible'}</span>
      <small>${m.especie} · ${m.edad}</small><p>${m.desc}</p></div>`;
    c.appendChild(d);
  });
  ajustarFotos(c);
}
/* Calificaciones del rescatista */
function califs(id){const l=calificaciones.filter(c=>c.resc===id).sort((a,b)=>b.fecha.localeCompare(a.fecha)); return {l,n:l.length,prom:l.length?l.reduce((s,c)=>s+c.pts,0)/l.length:0};}
const estrellas=n=>'★'.repeat(n)+'☆'.repeat(5-n);
function dibujarCalif(){
  const {l,n,prom}=califs(actual.id), p=$('f-calif');
  if(!n){p.innerHTML='<p style="margin-top:12px">Aún no tiene calificaciones.</p>'; return;}
  const dist=[5,4,3,2,1].map(k=>{const c=l.filter(x=>x.pts===k).length; return `<div><span>${k}★</span><div class="barra"><div style="width:${Math.round(c/n*100)}%"></div></div><span>${c}</span></div>`}).join('');
  p.innerHTML=`<div class="resumen-calif"><div class="resumen-calif__nota"><b>${prom.toFixed(1)}</b><span class="estrellas" aria-hidden="true">${estrellas(Math.round(prom))}</span><small>${n} calificaci${n===1?'ón':'ones'}</small></div><div class="distribucion">${dist}</div></div>`+
   l.map(c=>`<div class="resena"><span class="estrellas" role="img" aria-label="${c.pts} de 5">${estrellas(c.pts)}</span> <small>Adopción de ${c.masc} · ${new Date(c.fecha+'T12:00:00').toLocaleDateString('es-CO',{day:'numeric',month:'long',year:'numeric'})}</small><p>${c.txt||'Sin comentario.'}</p></div>`).join('');
}
function dibujarGeneral(){
  const c=$('lista-general'); c.innerHTML='';
  $('g-intro').textContent=`${actual.nombre} cuida ${delResc(actual.id).length} mascotas. Puedes donar alimento, higiene o accesorios para su día a día.`;
  Object.entries(productos).forEach(([id,p])=>{
    const k='0:'+id, q=cart[k]||0, f=document.createElement('div'); f.className='insumo';
    f.innerHTML=`<div class="insumo__arriba"><div><b>${p.n}</b>${p.prov?'<span class="proveedor">Proveedor aliado</span>':''}<br>
      <small>${p.tipo} · ${p.pres}${p.precio?' · '+pesos(p.precio)+' c/u':' · lo llevas tú'}</small></div>
      <div class="contador"><button type="button" aria-label="Quitar uno">−</button><output>${q}</output><button type="button" aria-label="Agregar uno">+</button></div></div>`;
    const b=f.querySelectorAll('button');
    b[0].onclick=()=>{cart[k]=Math.max(q-1,0); dibujarGeneral();};
    b[1].onclick=()=>{cart[k]=Math.min(q+1,50); dibujarGeneral();};
    c.appendChild(f);
  });
  dibujarCarrito();
}
function gracias(t,l){$('g-texto').textContent=t; $('g-lista').innerHTML=l.map(x=>`<li>${x}</li>`).join(''); mostrar('gracias');}

/* ---------- Eventos ---------- */
[...new Set(rescatistas.map(r=>r.zona))].forEach(z=>$('zona').insertAdjacentHTML('beforeend',`<option>${z}</option>`));
document.querySelectorAll('.pestana').forEach(b=>b.onclick=()=>elegirPestana(b.dataset.p));
$('buscar').oninput=dibujarRescatistas; $('zona').onchange=dibujarRescatistas;
$('volver').onclick=()=>mostrar('inicio'); $('otra').onclick=()=>mostrar('inicio');
$('monto-libre').oninput=()=>{monto=0; dibujarMontos();};
$('copiar').onclick=async e=>{const t=e.target; try{await navigator.clipboard.writeText(actual.cuenta.numero); t.textContent='¡Copiado!';}catch(_){t.textContent='Copia el número manualmente';} setTimeout(()=>t.textContent='Copiar número de cuenta',2000);};
$('confirmar-insumos').onclick=()=>{
  const l=lineas();
  if(!l.length){$('error-insumos').textContent='Agrega al menos un insumo con el botón +.'; return;}
  $('error-insumos').textContent='';
  const total=l.filter(porProv).reduce((s,x)=>s+x.q*x.p.precio,0);
  const t=l.map(x=>`${x.q} × ${x.p.n} ${para(x)} — ${porProv(x)?'pedido a '+x.p.prov:'lo llevas tú'}`);
  if(total) t.push(`<b>Total a pagar al proveedor: ${pesos(total)}</b>`);
  gracias(l.some(porProv)?`${actual.nombre} recibirá tu ayuda. Te avisaremos cuando llegue.`:`Coordina la entrega con ${actual.nombre} (tel. ${telefonos[actual.id]}) antes de ir.`,t);
};
$('confirmar-dinero').onclick=()=>{
  const v=monto||Number($('monto-libre').value);
  if(!v||v<1000){$('error-dinero').textContent='Elige un monto o escribe uno de mínimo $1.000.'; return;}
  $('error-dinero').textContent='';
  const t=[`Monto: <b>${pesos(v)}</b>`,`Para: ${actual.nombre}`];
  gracias('Tu donación se confirmará cuando el rescatista verifique la transferencia.',t);
};
document.querySelectorAll('input[name="modo"]').forEach(r=>r.onchange=dibujarCarrito);
$('c-lista').onclick=async e=>{
  const b=e.target, lin=[];
  delResc(actual.id).filter(enTrat).forEach(m=>necesidades.filter(n=>n.masc===m.id&&n.req>n.cub).forEach(n=>
    lin.push(`- ${m.nombre}: ${n.req-n.cub} × ${productos[n.prod].n} (${productos[n.prod].pres})`)));
  const txt=`Lo que necesitan las mascotas de ${actual.nombre} (${actual.zona}):\n`+(lin.join('\n')||'Por ahora nada pendiente.');
  try{await navigator.clipboard.writeText(txt); b.textContent='¡Lista copiada!';}catch(_){b.textContent='No se pudo copiar';}
  setTimeout(()=>b.textContent='Copiar lista de necesidades',2000);
};
$('ver-perfil').onclick=abrirFicha;
$('ficha-volver').onclick=()=>mostrar('perfil');
$('ficha-colaborar').onclick=()=>mostrar('perfil');
dibujarRescatistas();
