/* Tienda de Lucas Tecno Store: una sola página con dos modalidades.
   Precios por menor: datos/minorista.js · por mayor: datos/mayorista.js · perfumes: datos/perfumes.js */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+Math.round(n).toLocaleString('es-AR');
const plano=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const guardar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const MIN=100000,MINP=5,MENV=8500; // MENV: compra mínima por menor para hacer envío

/* ---------- Secciones ---------- */
const G=[
 {k:'iphone',n:'Accesorios para iPhone',f:'msfc',s:[['silicona','Fundas de silicona','sil'],['transparentes','Fundas transparentes','n_tra'],['antigolpes','Fundas antigolpes','brr'],['magsafe','Fundas MagSafe','n_msmate'],['diseno','Fundas con brillo y diseño','n_leon'],['templados','Vidrios templados','tem'],['camara','Protectores de cámara','cub'],['cabezales','Cabezales','n_sol45'],['cargadores','Cargadores completos','car'],['inalambricos','Carga inalámbrica y baterías','msc'],['auto','Cargadores para auto','n_au45'],['cables','Cables','cabc'],['accmagsafe','Accesorios MagSafe','circ'],['correas','Correas y sogas','corr'],['soportes','Agarres y soportes','vent'],['cuidado','Protectores de cable','n_com']]},
 {k:'relojes',n:'Smartwatch',f:'w_gt5',s:[['modelos','Modelos disponibles','w_z66'],['mallas','Mallas y correas','m_corr'],['accesorios','Accesorios para smartwatch','n_ms3en1']]},
 {k:'audio',n:'Auriculares y audio',f:'p9',s:[['airpods','AirPods','pro2'],['bluetooth','Auriculares Bluetooth','p9'],['cable','Auriculares con cable','ear'],['parlantes','Parlantes','o_jbl0'],['accesorios','Otros accesorios de audio','n_silap']]},
 {k:'combos',n:'Combos y promos',f:'kftc',s:[['fundas','Combos de fundas','kftc'],['proteccion','Combos de protección','kb3'],['carga','Combos con cargador o cable','kcar'],['regalo','Combos para regalar','ksw'],['revender','Combos para revender',''],['packs','Packs de relojes y perfumes','']]},
 {k:'perfumes',n:'Perfumes',f:'pf46',s:[['arabes','Árabes originales','pf46'],['economicos','Económicos','']]},
 {k:'vapers',n:'Vapers +18',f:'',s:[['vapers','Vapers','']]}];
const KX={sil:['silicona'],cor:['silicona'],g9d:['silicona'],ven:['silicona'],n_tra:['transparentes','antigolpes'],n_tra17:['transparentes','antigolpes'],tven:['transparentes'],msp:['transparentes','magsafe'],clr:['transparentes','magsafe'],
 brr:['antigolpes','diseno'],puf:['antigolpes','diseno'],msr:['antigolpes','magsafe'],rfc:['antigolpes','magsafe'],mse:['magsafe'],msfc:['magsafe'],met:['magsafe'],sop:['magsafe'],mag:['magsafe'],bms:['magsafe','diseno'],bor:['magsafe'],m15:['magsafe'],n_glow:['magsafe','diseno'],n_natbri:['magsafe','diseno'],
 circ:['accmagsafe','soportes'],tar:['accmagsafe'],msc:['accmagsafe','inalambricos'],bat:['accmagsafe','inalambricos'],n_bp10:['inalambricos'],n_bp20:['inalambricos'],l_flexa:['inalambricos'],l_drive:['inalambricos','auto'],corr:['correas']};
const SX={'Silicone Case y MagSafe · promo':'silicona','Fundas':'diseno','Fundas MagSafe':'magsafe','Templados':'templados','Cubre cámaras':'camara','Cables':'cables','Cargadores':'cargadores','Cargadores para auto':'auto','Para tu celu':'soportes','Soportes':'soportes','Correas y sogas':'correas','Protectores':'cuidado'};
const KG={awc:['relojes/accesorios'],n_standw:['relojes/accesorios'],n_ms3en1:['iphone/accmagsafe','iphone/inalambricos','relojes/accesorios'],l_zen3:['iphone/inalambricos','relojes/accesorios'],l_zen4:['iphone/inalambricos','relojes/accesorios'],l_pines:['relojes/accesorios'],l_outd:['relojes/accesorios'],b_jackl:['audio/accesorios','audio/cable'],w_ultra3:['relojes/modelos','relojes/mallas'],w_xmax:['relojes/modelos','relojes/mallas'],n_jack:['audio/accesorios','audio/cable'],pe_splash:['perfumes/economicos'],
 kcab:['combos/carga'],kpre:['combos/carga'],kcz:['combos/carga'],kcar:['combos/carga'],k2c:['combos/carga'],kpar:['combos/regalo'],ksw:['combos/regalo'],kaur:['combos/regalo'],k3:['combos/fundas'],ksop:['combos/fundas'],ktem:['combos/proteccion'],kcub:['combos/proteccion'],kftc:['combos/proteccion'],kbri:['combos/proteccion']};
const AIR=['pro2','ap4','ap3','max','n_app3','n_app2s'];
function claves(p){
 if(KG[p.id])return KG[p.id];if(KX[p.id])return KX[p.id].map(x=>'iphone/'+x);
 if(p.cat==='s')return[p.sec==='Mallas'?'relojes/mallas':'relojes/modelos'];if(p.sec==='Cargadores')return['iphone/'+(p.n.startsWith('Cabezal')?'cabezales':'cargadores')];if(p.cat==='p')return['perfumes/arabes'];if(p.cat==='v')return['vapers/vapers'];
 if(p.cat==='c')return[p.sec==='Combos de protección'?'combos/proteccion':'combos/fundas'];
 if(p.cat==='u'){if(AIR.includes(p.id))return['audio/airpods'];if(p.sec.startsWith('Parlantes'))return['audio/parlantes'];if(p.sec==='Para tus AirPods')return['audio/accesorios'];return[p.sec==='Auriculares con cable'?'audio/cable':'audio/bluetooth']}
 return['iphone/'+(SX[p.sec]||'soportes')]}

/* ---------- Por menor ---------- */
// Combos de dos o tres perfumes, solo los que tienen todo disponible
PERF.combos.forEach((c,i)=>{const it=c.ids.map(x=>PERF.items[x]);if(it.some(x=>x.s==1))return;P.push({id:'kp'+i,cat:'c',sec:'Combos de perfumes',n:c.n+' de perfumes',p:c.pr,old:c.ind,nt:it.map(x=>x.n).join(' + '),fo:'pf'+c.ids[0]});KG['kp'+i]=['combos/regalo']});
const MN=P.filter(p=>!p.link).map(p=>{p.k=claves(p);p.fo=p.fo||p.id;return p});
const byId=id=>MN.find(p=>p.id===id);
// La foto cargada no coincide con el color o la caja del producto: se avisa
['w_s9','w_s7u'].forEach(i=>{byId(i).fr=1});
const TOP=['sil','msp','tem','car','pro2','w_i8','p_go4','n_mssoft'];

/* ---------- Por mayor ---------- */
const MM=MAY.map(p=>{const r=p.r&&byId(p.r);return{...p,d:p.d||(r&&r.d)||'',fo:p.f,k:p.k?[p.k]:r.k,gr:p.c==='relojes'?'rel':''}});
PERF.items.forEach(x=>{if(x.s!=1)MM.push({id:'pf'+x.id,c:'perfumes',n:(byId('pf'+x.id)||x).n,d:[x.b,x.ml?x.ml+' ml':''].filter(Boolean).join(' · '),t:[[5,x.p5],[10,x.p10]],gr:'perf',k:['perfumes/arabes'],fo:'pf'+x.id,cs:x.s==2})});
MM.forEach(p=>{if(!p.t.length)p.cons=1;const r=p.r&&byId(p.r);if(r&&(r.ap||r.lv))p.ap=1});
MAYV.forEach(([id,n,pr,so])=>MM.push({id:id.startsWith('v_')?id:'v_'+id,c:'vapers',n,t:[[1,pr]],so,k:['vapers/vapers'],fo:id,d:'Sin garantía (uso personal). Consultá sabores.'}));
PERF.packs.forEach((p,i)=>{const it=p.ids.map(x=>PERF.items[x]);MM.push({id:'pkp'+i,c:'combos',n:p.n+' perfumes ('+p.q+' originales)',d:p.d,t:[[1,p.pr]],k:['combos/packs'],it:it.map(x=>[1,x.n]),pf:p.q,so:it.some(x=>x.s==1)?1:0,fo:'pf'+p.ids[0]})});
const mId=id=>MM.find(p=>p.id===id);
const PW=PACKW.map(([n,d,it],i)=>({id:'pkw'+i,n,d,w:it,k:['combos/packs'],u:Object.values(it).reduce((a,b)=>a+b,0)}));

/* ---------- Estado ---------- */
let E={m:'min',v:'home',g:'',s:'',q:'',or:'',mf:'',lim:24},prod='';
let cart=leer('lt-cart',[]),may=leer('lt-may-fundas',{}),lastMod='';try{lastMod=localStorage.getItem('lt-mod')||''}catch(e){}
let mayor18=false;try{mayor18=sessionStorage.getItem('lt-18')==='1'}catch(e){}
const esMay=()=>E.m==='may';

/* ---------- Dibujos ---------- */
const foto=(p,g,lz=true)=>FOTO.has(p.fo)?`<img src="fotos/${p.fo}${g?'':'-s'}.webp" alt="${esc(p.n)}" width="${g?1000:460}" height="${g?1000:460}"${lz?' loading="lazy"':''} decoding="async">`:`<div class="nf">${esc(p.n)}<small>Pedime la foto por WhatsApp</small></div>`;
const tag=p=>p.so?'<span class="tg k">Sin stock</span>':p.cs?'<span class="tg k">Consultá stock</span>':p.ap||p.lv?'<span class="tg k">A pedido</span>':p.tag?`<span class="tg">${esc(p.tag)}</span>`:'';
const card=p=>`<button type="button" class="c${p.so?' so':''}" data-p="${p.id}"><div class="ph">${foto(p)}${tag(p)}</div><h3>${esc(p.n)}</h3>${p.nt?`<p class="n">${esc(p.nt)}</p>`:''}<div class="pr">${p.p?`<b>${money(p.p)}</b>${p.old?`<s>${money(p.old)}</s>`:''}`:`<em>${p.so?'Avisame cuando entre':'Consultar precio'}</em>`}</div></button>`;
const unidG=g=>MM.filter(x=>x.gr===g).reduce((a,x)=>a+(may[x.id]||0),0)+(g==='perf'?MM.filter(x=>x.pf).reduce((a,x)=>a+(may[x.id]||0)*x.pf,0):0);
const cuenta=p=>p.gr?unidG(p.gr):(may[p.id]||0);
const unit=p=>{if(p.cons)return 0;const q=cuenta(p);let u=p.t[0][1];for(const [d,v] of p.t)if(q>=d)u=v;return u};
const esca=p=>{const q=may[p.id]?cuenta(p):0;return p.t.map((t,i)=>{const nx=p.t[i+1],on=q>0&&(q>=t[0]||i===0)&&(!nx||q<nx[0]);return`<span class="${on?'ac':''}">${p.t.length===1&&t[0]===1?'Por unidad':nx?(t[0]===nx[0]-1?t[0]+' u.':`${t[0]} a ${nx[0]-1} u.`):`Desde ${t[0]} u.`}<b>${money(t[1])}</b></span>`}).join('')};
const ask=p=>`<a class="b full" target="_blank" rel="noopener" href="${wa('Hola Lucas! Quiero el precio por mayor de: '+p.n)}">Consultar precio</a>`;
const paso=p=>p.cons?ask(p):p.so?'<span class="mn">Sin stock por ahora</span>':`<div class="q"><button type="button" data-mq="-1" data-id="${p.id}" aria-label="Quitar uno de ${esc(p.n)}">−</button><input inputmode="numeric" data-mi="${p.id}" value="${may[p.id]||0}" aria-label="Cantidad de ${esc(p.n)}"><button type="button" data-mq="1" data-id="${p.id}" aria-label="Sumar uno de ${esc(p.n)}">+</button></div>`;
const aviso=p=>[p.m?`Mínimo ${p.m} unidades`:'',p.gr==='perf'?'Desde 5 perfumes, surtidos':p.gr==='rel'&&p.t.length>1?'Podés surtir modelos para llegar a 10':'',p.mx?`Quedan ${p.mx} unidades`:'',p.cs?'Consultá stock':'',p.ap?'A pedido':'',['sw_s9','sw_s7u'].includes(p.id)?'Foto de referencia':''].filter(Boolean).join(' · ');
function cardM(p){
 const q=may[p.id]||0;
 if(p.it){const fac=p.it[0][3]?p.it.reduce((a,x)=>a+x[0]*x[3],0):0;
  return`<article class="m cb${q?' on':''}${p.so?' so':''}" data-m-id="${p.id}"><div class="ph">${foto(p)}${tag(p)}</div><div><h3>${esc(p.n)}</h3><p class="n">${esc(p.d)}</p><div class="px">${money(p.t[0][1])}${p.old?` <s>${money(p.old)}</s>`:''}</div>
  <details class="ver"><summary>Ver qué trae</summary><ul class="inc">${p.it.map(x=>x[2]?`<li><b>${x[0]} × ${esc(x[1])}</b><span>${money(x[2])} c/u<br>por menor ${money(x[3])}</span></li>`:`<li><b>${esc(x[1])}</b></li>`).join('')}</ul></details>${fac?`<div class="gan">Vendiendo todo a precio por menor facturás ${money(fac)}.<br><b>Ganancia estimada: ${money(fac-p.t[0][1])}</b></div>`:''}</div><div class="pie">${paso(p)}<div class="st">Subtotal<b>${money(q*p.t[0][1])}</b></div></div></article>`}
 return`<article class="m${q?' on':''}${p.so?' so':''}" data-m-id="${p.id}"><button type="button" class="ph" data-p="${p.id}" aria-label="Ver ${esc(p.n)}">${foto(p)}</button><div><h3>${esc(p.n)}</h3>${p.d?`<p class="n">${esc(p.d)}</p>`:''}<div class="es">${esca(p)}</div>${aviso(p)?`<div class="mn">${aviso(p)}</div>`:''}</div><div class="pie">${paso(p)}${p.cons?'':`<div class="st">Subtotal<b>${money(q*unit(p))}</b></div>`}</div></article>`}
const cardW=p=>{const its=Object.entries(p.w).map(([k,n])=>[n,mId('sw_'+k)]),tot=its.reduce((a,[n,x])=>a+n*x.t[x.t.length-1][1],0);return`<article class="m cb"><div><h3>${esc(p.n)}</h3><p class="n">${esc(p.d)}</p><div class="px">${money(tot)}</div><ul class="inc">${its.map(([n,x])=>`<li><b>${n} × ${esc(x.n.replace('Smartwatch ',''))}</b><span>${money(x.t[x.t.length-1][1])} c/u</span></li>`).join('')}</ul></div><div class="pie"><button type="button" class="b full" data-pkw="${p.id}">Agregar los ${p.u} relojes</button></div></article>`};

/* ---------- Páginas ---------- */
const lista=()=>esMay()?[...MM,...PW]:MN;
const en=(g,s)=>lista().filter(p=>p.k.some(k=>s?k===g+'/'+s:k.startsWith(g+'/')));
const ruta=(g,s,m=E.m)=>(m==='may'?'mayorista/':'')+(g?'c/'+g+(s?'/'+s:''):'');
const pint=l=>esMay()?`<div class="gm">${l.map(p=>p.w?cardW(p):cardM(p)).join('')}</div>`:`<div class="gd">${l.map(card).join('')}</div>`;
const sec=(t,sub,btn,h)=>`<section class="s w"><div class="t"><div><h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div>${btn||''}</div>${h}</section>`;
const conf=()=>`<section class="s w"><div class="yo"><div><div class="l"><img src="fotos/lucas.webp" alt="Lucas Hidalgo" loading="lazy" width="200" height="200"><div><h2>Te atiende Lucas</h2><p style="color:var(--mut)">De principio a fin, desde Tucumán</p></div></div>
 <ul style="margin-top:14px"><li>Tu pedido lo armo y lo despacho yo.</li><li>Te confirmo stock antes de que pagues.</li><li>Más de 150 revendedores en mi grupo mayorista.</li><li>Pago por transferencia al alias <b>lucastecno.25</b>, a nombre de Lucas Santiago Hidalgo.</li></ul></div>
 <div class="ref">${[['Pedido mayorista confirmado','ref-1'],['Cliente mayorista que vuelve a comprar','ref-2'],['Clienta recibiendo su pedido','ref-3']].map(r=>`<figure><img src="fotos/${r[1]}.webp" alt="${r[0]}" loading="lazy"><figcaption>${r[0]}</figcaption></figure>`).join('')}</div></div></section>`;
const como=()=>sec('Cómo comprar','','',`<div class="cm">${esMay()?`
 <div><h3>Mínimos</h3><ul><li>Compra desde <b>${money(MIN)}</b>, surtida.</li><li>Silicone Case, MagSafe transparente, fundas transparentes y templados: <b>10 unidades</b>.</li><li>Perfumes: <b>5 surtidos</b>.</li><li>Los combos para revender se compran solos, sin llegar al mínimo.</li></ul></div>
 <div><h3>Fundas</h3><ul><li>Elegís los modelos; los colores van surtidos.</li><li>Si mandás un listado, respeto colores según stock.</li><li>Si un modelo no hay, pasa al siguiente.</li></ul></div>
 <div><h3>Pago</h3><ul><li>Seña del <b>50 %</b> para confirmar.</li><li>En stock: saldo antes del envío.</li><li>Sin stock: pago completo por adelantado.</li><li>Tarjeta por Mercado Pago: tiene recargo, consultame.</li></ul></div>`:`
 <div><h3>1. Armá tu pedido</h3><ul><li>Elegí modelo, color y cantidad.</li><li>Los descuentos se calculan solos.</li></ul></div>
 <div><h3>2. Mandalo por WhatsApp</h3><ul><li>Me llega el detalle armado.</li><li>Te confirmo stock y total.</li></ul></div>
 <div><h3>3. Pagá</h3><ul><li>Por transferencia, al alias <b>lucastecno.25</b>.</li></ul></div>`}
 <div><h3>${esMay()?'Envío':'4. Recibilo'}</h3><ul>${esMay()?'':`<li><b>Mínimo para envíos:</b> ${money(MENV)} de compra.</li>`}<li><b>Tucumán Capital:</b> Uber Flash, en el día.</li><li><b>Todo el país:</b> Andreani o Vía Cargo, 2 a 5 días hábiles.</li><li><b>Retiro:</b> Plazoleta Mitre, con pedido confirmado.</li></ul></div></div>`);
const rubros=()=>`<div class="gr">${G.map((g,i)=>{const l=en(g.k).filter(p=>!p.so),f={fo:g.f,n:''};return l.length?`<button type="button" class="g${i===0?' xl':''}" data-ir="${ruta(g.k)}">${FOTO.has(g.f)?`<img src="fotos/${g.f}.webp" alt="" loading="lazy">`:'<div class="nf" style="position:absolute;inset:0;z-index:-2"></div>'}<span><b>${g.n}</b><small>${l.length} productos</small></span></button>`:''}).join('')}<button type="button" class="g" style="background:var(--v)" data-modo="${esMay()?'min':'may'}"><span><b>${esMay()?'Comprar por menor':'Comprar por mayor'}</b><small style="color:#fff">${esMay()?'Precios por unidad':'Precios para revender'}</small></span></button></div>`;
const RAP=[['iphone','silicona'],['iphone','magsafe'],['iphone','transparentes'],['iphone','antigolpes'],['iphone','templados'],['iphone','camara'],['iphone','cabezales'],['iphone','cargadores'],['iphone','cables'],['relojes','modelos'],['audio','airpods'],['audio','bluetooth'],['audio','parlantes'],['perfumes','arabes']];
const COR={silicona:'Silicona',magsafe:'MagSafe',transparentes:'Transparentes',antigolpes:'Antigolpes',templados:'Templados',camara:'Cámara',cabezales:'Cabezales',cargadores:'Cargadores',cables:'Cables',modelos:'Smartwatch',airpods:'AirPods',bluetooth:'Auriculares',parlantes:'Parlantes',arabes:'Perfumes'};
const rapidos=()=>`<div class="rap w">${RAP.map(([g,s])=>{const x=G.find(z=>z.k===g).s.find(z=>z[0]===s);return`<button type="button" data-ir="${ruta(g,s)}"><img src="fotos/${x[2]}-s.webp" alt="" width="78" height="78">${COR[s]}</button>`}).join('')}</div>`;
const mas=(g,s,n)=>`<button type="button" class="mas" data-ir="${ruta(g,s)}">Ver ${n?'los '+n:'todo'}</button>`;
function home(){
 if(esMay()){
  const c=en('combos','revender').slice(0,3);
  return`<div class="hero may w"><div class="tx"><h1>Precios <em>por mayor</em> para revender</h1><p>Ponés las cantidades, el precio baja solo según la escala y me mandás el pedido armado por WhatsApp.</p><div class="cta"><button type="button" class="b" data-ir="${ruta('combos','revender')}">Combos para empezar</button><a class="b o" target="_blank" rel="noopener" href="${wa('Hola Lucas! Quiero comprar por mayor y tengo una consulta')}">Consultar</a></div></div>
  <div class="datos"><div><b>${money(MIN)}</b><span>compra mínima, surtida</span></div><div><b>50 %</b><span>de seña para confirmar</span></div><div><b>50 % menos</b><span>en Andreani con mi código</span></div><div><b>2 a 5 días</b><span>hábiles a todo el país</span></div></div></div>${rapidos()}`
  +sec('Combos para revender','Desde $56.000. Ya vienen armados con lo que más sale.',mas('combos','revender',en('combos','revender').length),pint(c))
  +sec('Elegí por rubro','','',rubros())
  +sec('Lo que más piden','',mas('iphone',''),pint(['sil','msc','tem','ccl','msco','cl20'].map(mId)))
  +como()+conf()}
 const fila=(t,g,s,ids)=>{const l=en(g,s).filter(p=>!p.so&&p.p);return sec(t,'',mas(g,s,en(g,s).length),`<div class="fila">${(ids?ids.map(byId):(s==='modelos'?[...l].sort((a,b)=>!!a.ap-!!b.ap):l).filter(p=>FOTO.has(p.fo)).slice(0,8)).map(card).join('')}</div>`)};
 return`<div class="hero w"><div class="tx"><h1>Tu iPhone, <em>bien equipado</em></h1><p>Fundas, cargadores, auriculares y relojes al mejor precio de Tucumán. Armás el pedido y te atiendo yo por WhatsApp.</p><div class="cta"><button type="button" class="b" data-ir="c/iphone">Ver accesorios</button><a class="b o" href="probador/">Probar fundas en mi iPhone</a></div></div><div class="im"><img src="fotos/msfc.webp" alt="Fundas MagSafe de colores para iPhone" width="1000" height="1000" fetchpriority="high"></div></div>${rapidos()}`
 +sec('Promos','','',`<div class="pm"><button type="button" class="p1" data-p="sil"><strong>3 x $12.000</strong><p>Silicone Case y MagSafe transparente, del X al 16 Pro Max. Mezclá modelos y colores.</p></button><button type="button" class="p2" data-p="sil"><strong>3 x $16.000</strong><p>La misma promo para la línea 17.</p></button><button type="button" class="p3" data-ir="c/iphone"><strong>Hasta 10 %</strong><p>En fundas y accesorios sueltos: 5 % llevando 3, 8 % llevando 6 y 10 % llevando 10.</p></button><a class="p3" href="probador/"><strong>Probalas antes</strong><p>Elegí tu modelo y mirá cómo queda cada funda en tu iPhone.</p></a></div>`)
 +sec('Lo más pedido','','',`<div class="gd">${TOP.map(byId).map(card).join('')}</div>`)
 +sec('Elegí por rubro','','',rubros())
 +fila('Fundas MagSafe','iphone','magsafe')+fila('Cargadores','iphone','cargadores')+fila('Smartwatch','relojes','modelos')+fila('Auriculares y audio','audio','',['pro2','p9','n_inpods','max','p9g','p_go4','bull','gam'])+fila('Combos','combos','',['kftc','kb2','kb4','ktem','kcar','ksw','kpar','kcub'])+fila('Perfumes árabes originales','perfumes','arabes')
 +sec('Mirá cómo funcionan','','',`<div class="vd">${VIDS.map(v=>`<figure><video controls playsinline preload="none" poster="video/${v[0]}.jpg" src="video/${v[0]}.mp4"></video><figcaption><b>${esc(v[1])}</b><button type="button" data-p="${v[3]}">Ver producto</button></figcaption></figure>`).join('')}</div>`)
 +como()+conf();
}
const filtra=(l,q)=>{const w=plano(q).trim().split(/\s+/).filter(Boolean);return l.filter(p=>{const t=plano([p.n,p.nt,p.d,p.sec,...p.k.map(k=>{const[a,b]=k.split('/'),g=G.find(x=>x.k===a);return g.n+' '+(g.s.find(x=>x[0]===b)||[])[1]}),...(p.m&&p.m.map?p.m.map(m=>'iphone '+m):[])].join(' '));return w.every(x=>t.includes(x))})};
const edad=()=>`<div class="vac"><h2>Solo para mayores de 18 años</h2><p>Los vapers contienen nicotina, que es adictiva. No tienen garantía.</p><button type="button" class="b" data-18>Soy mayor de 18</button></div>`;
function listado(){
 const g=G.find(x=>x.k===E.g),s=g&&g.s.find(x=>x[0]===E.s),bus=E.v==='buscar';let l=bus?filtra(lista(),E.q):en(E.g,E.s);
 const ocultos=bus&&!mayor18&&l.some(p=>p.k[0]==='vapers/vapers');if(!mayor18&&E.g!=='vapers')l=l.filter(p=>p.k[0]!=='vapers/vapers');
 const conMod=!esMay()&&(bus||E.g==='iphone'||E.g==='combos')&&l.some(p=>p.m);
 if(conMod&&E.mf)l=l.filter(p=>!p.m||p.m.includes(E.mf));
 const pv=p=>p.w?9e9:esMay()?(p.cons?9e9:p.t[p.t.length-1][1]):p.p||9e9;
 const sp=p=>esMay()?!!p.cons:!p.p;l=[...l].sort((a,b)=>!!a.so-!!b.so||sp(a)-sp(b)||(E.or==='min'?pv(a)-pv(b):E.or==='max'?(pv(b)>=9e9?-1:pv(b))-(pv(a)>=9e9?-1:pv(a)):0));
 const ven=l.length>E.lim+6?l.slice(0,E.lim):l,tit=bus?(E.q?`“${esc(E.q)}”`:'Buscar'):s?s[1]:g.n;
 let h=`<div class="w cab">${bus?'':`<button type="button" class="volver" data-ir="${s?ruta(g.k):ruta()}">‹ ${s?g.n:'Inicio'}</button>`}<h1>${tit}</h1>${esMay()&&!bus?'<p>Precios por mayor.</p>':''}`;
 if(!bus){const subs=g.s.filter(x=>en(g.k,x[0]).length||x[0]==='mallas');if(subs.length>1)h+=`<div class="sub"><button type="button" data-ir="${ruta(g.k)}" aria-pressed="${!s}">Todo</button>${subs.map(x=>`<button type="button" data-ir="${ruta(g.k,x[0])}" aria-pressed="${E.s===x[0]}">${x[1]}</button>`).join('')}</div>`;else h+='<div style="height:16px"></div>'}else h+='<div style="height:14px"></div>';
 if(E.g==='vapers'&&!mayor18)return h+edad()+'</div>';
 h+=`<div class="fl">${conMod?`<select id="mf" aria-label="Filtrar por modelo de iPhone"><option value="">Todos los modelos</option>${[...ALL,...L18].map(m=>`<option value="${m}"${m===E.mf?' selected':''}>iPhone ${m}</option>`).join('')}</select>`:''}<select id="or" aria-label="Ordenar"><option value="">Ordenar</option><option value="min"${E.or==='min'?' selected':''}>Menor precio</option><option value="max"${E.or==='max'?' selected':''}>Mayor precio</option></select></div><p class="cu">${l.length} ${l.length===1?'producto':'productos'}</p>`;
 if(!l.length)h+=`<div class="vac"><p>${ocultos?'Eso está en la sección de vapers, solo para mayores de 18.':'No encontré productos con ese filtro.'}</p>${ocultos?`<button type="button" class="b" data-ir="${ruta('vapers')}">Ir a vapers</button>`:`<a class="b g" target="_blank" rel="noopener" href="${wa('Hola Lucas! Busco: '+(E.q||E.mf||tit))}">Preguntame por WhatsApp</a>`}</div>`;
 else if(!bus&&!s&&!E.or&&!E.mf&&g.s.length>2){const ya=new Set;for(const x of g.s){const it=l.filter(p=>p.k.includes(g.k+'/'+x[0])&&!ya.has(p.id));if(!it.length)continue;const tot=l.filter(p=>p.k.includes(g.k+'/'+x[0])).length,v=it.slice(0,4);v.forEach(p=>ya.add(p.id));h+=`<section class="s" style="padding-top:20px"><div class="t"><h2 style="font-size:25px">${x[1]}</h2>${tot>v.length?mas(g.k,x[0],tot):''}</div>${pint(v)}</section>`}}
 else{h+=pint(ven);if(ven.length<l.length)h+=`<button type="button" class="b l full" style="margin-top:20px" data-mas>Ver ${l.length-ven.length} más</button>`}
 if(E.s==='mallas')h+=`<div class="nota">Las mallas sueltas las traigo a pedido. Si no sabés la medida de tu reloj, <a target="_blank" rel="noopener" href="${wa('Hola Lucas! Busco una malla para mi smartwatch. El modelo es: ')}">mandame el modelo</a>.</div>`;
 if(E.g==='audio')h+='<div class="nota">Los AirPods y los parlantes estilo JBL son importados, no originales de Apple ni de JBL. Los parlantes originales están marcados como Original.</div>';
 if(E.g==='perfumes')h+=`<div class="nota">Los consigo a pedido: consultá disponibilidad antes de pagar. ${esMay()?'Los packs también suman para llegar al precio de 10 o más.':'Llevando 3 o más originales baja el precio: <a href="perfumes/">mirá la página de perfumes</a>.'}</div>`;
 if(E.g==='vapers')h+='<div class="nota">Solo para mayores de 18. Sin garantía, por ser de uso personal.</div>';
 return h+'</div>'}
function pintar(arriba){
 document.documentElement.dataset.m=E.m;$$('.sw [data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===E.m));
 $('#vista').innerHTML=E.v==='home'?home():listado();
 if(document.activeElement!==$('#busca'))$('#busca').value=E.v==='buscar'?E.q:'';
 $('#busca').placeholder=esMay()?'Buscar en precios por mayor…':'Buscar funda, cargador, reloj…';
 $('#wab').href=wa(esMay()?'Hola Lucas! Quiero comprar por mayor y tengo una consulta':'Hola Lucas! Tengo una consulta');
 const a=$('.sub [aria-pressed=true]');if(a)a.parentElement.scrollLeft=a.offsetLeft-a.parentElement.clientWidth/2+a.offsetWidth/2;
 barra();if(arriba)scrollTo(0,0)}

/* ---------- Rutas: el botón "atrás" del celular funciona ---------- */
const VIEJAS={fundas:'c/iphone',combos:'c/combos',proteccion:'c/iphone/templados',cargadores:'c/iphone/cargadores',accesorios:'c/iphone/correas',auriculares:'c/audio',parlantes:'c/audio/parlantes',smartwatch:'c/relojes',perfumes:'c/perfumes',vapers:'c/vapers',mayor:'mayorista',mayoristas:'mayorista',minorista:'',minoristas:''};
let actual=null;
function ir(h){if(h===actual){cerrar();scrollTo(0,0);return}hist(h);rutear(true)}
function hist(h,rep){try{history[rep?'replaceState':'pushState']({t:1},'',h?'#'+h:location.pathname+location.search)}catch(e){location.hash=h}}
function rutear(arriba){
 let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}if(VIEJAS[h]!==undefined)h=VIEJAS[h];
 if(h===actual)return;const a=h.split('/'),m=a[0]==='mayorista'?'may':'min';if(m==='may')a.shift();
 const suelto=m==='min'&&a.length===1&&byId(a[0]),idp=a[0]==='p'?a[1]:suelto?a[0]:'';
 if(idp&&(m==='may'?mId(idp):byId(idp))){const antes=actual;actual=h;if(antes===null||E.m!==m){E={...E,m,v:'home',g:'',s:'',q:''};pintar(true)}abrir(idp);return}
 const hoja=!!prod;prod='';ocultar();const k=[m,a.join('/')].join('|');actual=h;
 const g=a[0]==='c'&&G.find(x=>x.k===a[1]),N=g?{v:'cat',g:g.k,s:g.s.some(x=>x[0]===a[2])?a[2]:'',q:''}:a[0]==='buscar'?{v:'buscar',g:'',s:'',q:a.slice(1).join('/')}:{v:'home',g:'',s:'',q:''};
 if(hoja&&E.m===m&&E.v===N.v&&E.g===N.g&&E.s===N.s&&E.q===N.q)return;
 E={m,or:'',mf:g&&g.k===E.g?E.mf:'',lim:24,...N};pintar(arriba)}
addEventListener('popstate',()=>rutear(false));addEventListener('hashchange',()=>rutear(false));

/* ---------- Hojas ---------- */
let foco=null;
function mostrar(h,ancha){if(!$('#sh').classList.contains('on'))foco=document.activeElement;$('#pn').className='pn'+(ancha?' an':'');$('#pn').innerHTML=h;$('#pn').scrollTop=0;$('#sh').classList.add('on');document.body.classList.add('lock');const x=$('#pn .x');if(x)x.focus({preventScroll:true})}
function ocultar(){if(!$('#sh').classList.contains('on'))return;$('#sh').classList.remove('on');document.body.classList.remove('lock');$('#pn').innerHTML='';if(foco&&foco.isConnected)foco.focus({preventScroll:true});foco=null}
function cerrar(){if(prod){prod='';const b=(E.m==='may'?'mayorista/':'')+(E.v==='cat'?'c/'+E.g+(E.s?'/'+E.s:''):E.v==='buscar'?'buscar/'+E.q:'');ocultar();if(history.state&&history.state.t)history.back();else{hist(b,true);actual=b}}else ocultar()}
const cabeza=t=>`<div class="hd"><h2 id="st">${t}</h2><button type="button" class="x" data-x aria-label="Cerrar">×</button></div>`;
function aviso2(t){const o=$('#ok');o.textContent=t;o.classList.add('on');clearTimeout(aviso2.t);aviso2.t=setTimeout(()=>o.classList.remove('on'),1800)}
function arbol(){mostrar(cabeza('Categorías')+`<div class="ar">${G.map(g=>{const ss=g.s.map(x=>[x,en(g.k,x[0]).length]).filter(x=>x[1]||x[0][0]==='mallas');return ss.length?`<h3>${g.n}</h3>${ss.map(([x,n])=>`<button type="button" data-ir="${ruta(g.k,x[0])}"><span>${x[1]}</span><small>${n||''}</small></button>`).join('')}`:''}).join('')}</div>`)}

function priceOf(p,vi,mod){const n17=L17.includes(mod)||L18.includes(mod);return vi>=0?p.v[vi][1]:(p.p17&&n17?p.p17:p.p)}
function abrir(id){
 prod=id;if(esMay())return abrirM(id);
 const p=byId(id),n=p.units||1;
 if(p.cat==='v'&&!mayor18){mostrar(cabeza('Vapers')+edad());return}
 let d='';if(p.nt)d+=`<p class="ds">${esc(p.nt)}</p>`;if(p.d)d+=`<p class="ds">${esc(p.d)}</p>`;
 const vd=VIDS.find(v=>v[3]===id);if(vd)d+=`<details class="ver"><summary>Mirar el video</summary><video controls playsinline preload="none" poster="video/${vd[0]}.jpg" src="video/${vd[0]}.mp4" style="width:100%;max-width:280px;border-radius:16px"></video></details>`;
 if(p.fr)d+='<p class="ds">Foto de referencia: pedime la del reloj que te llevás.</p>';if(p.cs)d+='<div class="esc">Puede que no quede stock: te lo confirmo por WhatsApp antes de que pagues.</div>';
 if(p.so)d+=`<div class="f"><a class="b g full" target="_blank" rel="noopener" href="${wa('Hola Lucas! Avisame cuando tengas: '+p.n)}">Avisame cuando entre</a></div>`;
 else if(!p.p)d+=`<div class="f"><a class="b g full" target="_blank" rel="noopener" href="${wa('Hola Lucas! Quiero consultar precio y stock de: '+p.n)}">Consultar precio por WhatsApp</a></div>`;
 else{
  d+=`<div class="pr"><b id="pp">${money(p.p)}</b>${p.old?`<s>${money(p.old)}</s>`:''}</div>`;
  if(p.line)d+=`<div class="esc">${Object.entries(LINES).filter(([k])=>k==='c'?p.id==='sil':1).map(([k,l])=>k==='c'?`<b>Línea 18:</b> ${money(l.p[0])} c/u`:`<b>${k==='b'&&p.id!=='msp'?'Línea 17':l.n}:</b> ${money(l.p[0])} c/u · 2 x ${money(l.p[1])} · 3 x ${money(l.p[2])}`).join('<br>')}</div>`;
  if(p.v)d+=`<div class="f"><label for="pv">Opción</label><select id="pv">${p.v.map((v,i)=>`<option value="${i}">${esc(v[0])} · ${money(v[1])}</option>`).join('')}</select></div>`;
  for(let i=0;i<n;i++){
   if(p.m)d+=`<div class="f"><label for="pm${i}">Modelo de iPhone${n>1?' (funda '+(i+1)+')':''}</label><select id="pm${i}"><option value="">Elegí tu modelo</option>${p.m.map(m=>`<option value="${m}">iPhone ${m}</option>`).join('')}</select></div>`;
   d+=`<div class="f"><label for="pc${i}">${p.cat==='v'?'Sabor':p.cat==='p'?'Comentario':p.m?'Color o diseño':'Color'}${n>1?' (funda '+(i+1)+')':''} <span style="font-weight:400;color:var(--mut)">opcional</span></label>${p.co?`<div class="op" data-para="pc${i}">${p.co.map(c=>`<button type="button" data-co="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}<input id="pc${i}" placeholder="${p.co?'O escribí otro color':p.cat==='p'?'Ej: es para regalo':p.cat==='v'?'Ej: frutilla, menta, el que tengas':'Ej: rosa, negro, el que tengas'}"></div>`}
  if(n===1)d+=`<div class="f"><span class="lb">Cantidad</span><div class="q" style="width:max-content"><button type="button" data-q="-1" aria-label="Menos">−</button><output id="pq">1</output><button type="button" data-q="1" aria-label="Más">+</button></div></div>`;
  d+='<p class="er" id="er"></p><button type="button" class="b full" id="add">Agregar al pedido</button>'}
 d+=`<button type="button" class="b l full" style="margin-top:10px" data-comp="${id}">Compartir</button>`;
 const al=(p.alt||[]).filter(a=>FOTO.has('x-'+a)),rel=MN.filter(x=>x.id!==id&&x.k[0]===p.k[0]&&x.p&&!x.so&&FOTO.has(x.fo)).sort((x,y)=>Math.abs(x.p-p.p)-Math.abs(y.p-p.p)).slice(0,6);
 mostrar(cabeza(esc(p.n))+`<div class="pz"><div><div class="ph" id="gr">${foto(p,1,false)}${tag(p)}</div>${al.length?`<div class="al">${['',...al].map((a,i)=>`<button type="button" data-al="${a?'x-'+a:p.fo}" aria-label="Foto ${i+1}" aria-pressed="${!i}"><img src="fotos/${a?'x-'+a:p.fo}-s.webp" alt=""></button>`).join('')}</div>`:''}</div><div>${d}</div></div>${rel.length>1?`<h3 style="margin:28px 0 12px;font-size:20px">También te puede gustar</h3><div class="fila" style="margin:0;padding:0">${rel.map(card).join('')}</div>`:''}`,1);
 const pv=$('#pv');for(let i=0;i<n;i++){const s=$('#pm'+i);if(s&&p.m.includes(lastMod))s.value=lastMod}
 const act=()=>{const s=$('#pm0'),m=s?s.value:'';if($('#pp'))$('#pp').textContent=money(p.line&&n===1?LINES[lineOf(m,p.id)].p[0]:p.line?LINES[lineOf(m,p.as)].p[2]:priceOf(p,pv?+pv.value:-1,m))};
 [pv,$('#pm0')].forEach(e=>e&&e.addEventListener('change',act));act();
 if($('#add'))$('#add').onclick=()=>{
  const det=[],mods=[];for(let i=0;i<n;i++){const m=p.m?$('#pm'+i).value:'';if(p.m&&!m){$('#er').textContent='Elegí el modelo de iPhone'+(n>1?' de cada funda':'');$('#pm'+i).focus();return}if(m){lastMod=m;try{localStorage.setItem('lt-mod',m)}catch(e){}}mods.push(m);det.push([m?'iPhone '+m:'',$('#pc'+i).value.trim()].filter(Boolean).join(' · '))}
  const q=n===1?+$('#pq').textContent:1;
  if(p.line){const pid=p.as||p.id;det.forEach((d,i)=>{const ln=lineOf(mods[i],pid),key=pid+'||'+d,x=cart.find(c=>c.key===key);if(x)x.q+=q;else cart.push({key,id:pid,opt:'',det:d,q,price:LINES[ln].p[0],ln,mod:mods[i]})})}
  else{const vi=pv?+pv.value:-1,opt=vi>=0?p.v[vi][0]:'',key=p.id+'|'+opt+'|'+det.join('/'),x=cart.find(c=>c.key===key);if(x)x.q+=q;else cart.push({key,id:p.id,opt,det:det.join(' / '),q,price:priceOf(p,vi,mods[0]),vi,mod:mods[0]})}
  guardar('lt-cart',cart);barra();despues(p,mods[0])}}
const UPS=[['tem',0,'Templado clásico'],['tem',1,'Templado antiespía'],['cub',-1,'Cubre cámaras'],['corr',-1,'Correa con brillos']];
function despues(p,mod){
 if(!(p.cat==='f'||p.as)||!mod){cerrar();aviso2('Agregado a tu pedido');return}
 mostrar(cabeza('Agregado a tu pedido')+`<p style="color:var(--mut)">Para tu iPhone ${esc(mod)} también tengo:</p>${UPS.map(([id,vi,lb],i)=>{const q=byId(id);if(q.m&&!q.m.includes(mod))return'';return`<div class="li" style="align-items:center"><div class="ph">${foto(q)}</div><b>${lb}</b><button type="button" class="b" style="min-height:44px;padding:0 14px" data-up="${i}" data-mod="${esc(mod)}">+ ${money(priceOf(q,vi,mod))}</button></div>`}).join('')}<button type="button" class="b full" style="margin-top:16px" data-pedido>Ver mi pedido</button><button type="button" class="b l full" style="margin-top:10px" data-x>Seguir comprando</button>`)}
function abrirM(id){const p=mId(id);if(p.c==='vapers'&&!mayor18){mostrar(cabeza('Vapers')+edad());return}
 mostrar(cabeza(esc(p.n))+`<div class="pz"><div class="ph">${foto(p,1,false)}${tag(p)}</div><div data-m-id="${id}">${p.d?`<p class="ds">${esc(p.d)}</p>`:''}<div class="es">${esca(p)}</div>${aviso(p)?`<div class="mn">${aviso(p)}</div>`:''}<div class="f pie">${paso(p)}${p.cons?'':`<div class="st">Subtotal<b>${money((may[id]||0)*unit(p))}</b></div>`}</div><a class="b l full"${p.cons?' hidden':''} style="margin-top:14px" target="_blank" rel="noopener" href="${wa('Hola Lucas! Quiero consultar por mayor: '+p.n)}">Consultar por este producto</a><button type="button" class="b full" style="margin-top:10px" data-x>Listo</button></div></div>`,1)}

/* ---------- Pedido por menor ---------- */
// Al abrir se vuelven a calcular los precios guardados, por si cambiaron
cart=(Array.isArray(cart)?cart:[]).filter(c=>c&&c.q>0&&byId(c.id)&&!byId(c.id).so&&byId(c.id).p&&!(byId(c.id).line&&!c.ln));
cart.forEach(c=>{const p=byId(c.id),mod=c.mod!==undefined?c.mod:((c.det||'').match(/^iPhone ([^·]+?)(?: ·|$)/)||[])[1]||'';if(c.ln){c.ln=lineOf(mod,c.id);c.price=LINES[c.ln].p[0]}else{const vi=p.v?p.v.findIndex(v=>v[0]===c.opt):-1;if(!p.v||vi>=0)c.price=priceOf(p,vi,mod)}});
function calc(){
 let combos=0,loose=0,fa=0,faU=0;const lu={};
 for(const c of cart){const p=byId(c.id);if(c.ln)lu[c.ln]=(lu[c.ln]||0)+c.q;else if(p.cat==='c')combos+=c.price*c.q;else{loose+=c.price*c.q;if(p.cat==='f'||p.cat==='a'){fa+=c.price*c.q;faU+=c.q}}}
 const lt={};let sil=0;for(const k in lu){const u=lu[k],P3=LINES[k].p,r=u%3;lt[k]=Math.floor(u/3)*P3[2]+(r===2?P3[1]:r===1?P3[0]:0);sil+=lt[k]}
 const tier=[...TIERS].reverse().find(t=>faU>=t.min),off=tier?Math.round(fa*tier.off/100):0,next=TIERS.find(t=>faU<t.min),full=cart.reduce((a,c)=>a+c.price*c.q,0),total=sil+combos+loose-off;
 return{lu,lt,combos,loose,faU,off,tier,next,total,full,count:cart.reduce((a,c)=>a+c.q*(byId(c.id).units||1),0)}}
const LN={a:'Fundas X al 16 Pro Max',b:'Fundas línea 17',c:'Silicone línea 18'};
/* ---------- Pedido por mayor ---------- */
for(const k in may){const p=mId(k);if(!p||p.so||p.cons)delete may[k];else if(p.mx)may[k]=Math.min(may[k],p.mx)}
const calcM=()=>{const L=MM.filter(p=>may[p.id]>0).map(p=>({p,q:may[p.id],u:unit(p),s:unit(p)*may[p.id]})),tot=L.reduce((a,l)=>a+l.s,0),solo=L.length&&L.every(l=>l.p.it),w=[];
 if(L.length&&tot<MIN&&!solo)w.push(`La compra por mayor es desde ${money(MIN)}: te faltan ${money(MIN-tot)}.`);L.forEach(l=>{if(l.p.m&&l.q<l.p.m)w.push(`${l.p.n}: mínimo ${l.p.m} unidades.`)});const pf=unidG('perf');if(pf&&pf<MINP)w.push(`Perfumes: mínimo ${MINP} surtidos, llevás ${pf}.`);
 return{L,tot,u:L.reduce((a,l)=>a+l.q*(l.p.pf||1),0),w,solo}};
function barra(){
 let n,t;if(esMay()){const k=calcM();n=k.u;t=k.tot}else{const k=calc();n=k.count;t=k.total}
 $('#pdm').classList.toggle('on',n>0);$('#pdm').innerHTML=n?`<b>${money(t)}</b>Ver pedido (${n})`:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>Mi pedido`;$('#pdd').textContent=n?`Mi pedido · ${money(t)}`:'Mi pedido'}
function ponerM(id,q){const p=mId(id),a=may[id]||0;q=Math.max(0,Math.min(9999,parseInt(q)||0));if(p.so)return;if(p.mx&&q>p.mx){q=p.mx;aviso2('Quedan '+p.mx+' unidades')}if(p.m&&q>0&&q<p.m)q=a>=p.m&&q<a?0:p.m;if(q)may[id]=q;else delete may[id];guardar('lt-may-fundas',may);refrescar()}
function refrescar(){$$('[data-m-id]').forEach(el=>{const p=mId(el.dataset.mId),q=may[p.id]||0;if(el.classList.contains('m'))el.classList.toggle('on',q>0);const i=el.querySelector('[data-mi]');if(i)i.value=q;const e=el.querySelector('.es');if(e)e.innerHTML=esca(p);const s=el.querySelector('.st b');if(s)s.textContent=money(q*unit(p))});barra();if($('#pn [data-hoja=may]'))pedidoM(true)}
const campo=(id,l,o='')=>`<div class="f"><label for="${id}">${l}</label><input id="${id}" ${o} value="${esc(DAT[id]||'')}"></div>`;
const DAT=leer('lt-datos',{});
const ENT=[['Envío Uber Flash (Tucumán Capital)','Uber Flash en Tucumán Capital','En el día. El viaje lo paga el cliente'],['Envío a otra ciudad (Andreani / Vía Cargo)','Envío a todo el país','Andreani o Vía Cargo, 2 a 5 días hábiles'],['Retiro en zona Plazoleta Mitre','Retiro en Plazoleta Mitre','Coordinamos día y hora por WhatsApp']];
const entrega=()=>`<div class="f ra"><span class="lb">¿Cómo lo recibís?</span>${ENT.map((e,i)=>`<label><input type="radio" name="en" value="${e[0]}"${(DAT.en||ENT[0][0])===e[0]?' checked':''}><span><b>${e[1]}</b><small>${e[2]}</small></span></label>`).join('')}</div>`;
function pedido(){prod&&(prod='',hist(actual=volverA(),true));esMay()?pedidoM():pedidoN()}
const volverA=()=>(E.m==='may'?'mayorista/':'')+(E.v==='cat'?'c/'+E.g+(E.s?'/'+E.s:''):E.v==='buscar'?'buscar/'+E.q:'');
const vacio=t=>mostrar(cabeza('Mi pedido')+`<div class="vac"><p>${t}</p><button type="button" class="b" data-x>Seguir mirando</button></div>`);
function pedidoN(mant){
 const k=calc(),sc=mant?$('#pn').scrollTop:0;if(!cart.length)return vacio('Todavía no agregaste productos.');
 let h=cabeza('Mi pedido')+cart.map((c,i)=>{const p=byId(c.id);return`<div class="li"><div class="ph">${foto(p)}</div><div><b>${esc(p.n)}</b><small>${esc([c.opt,c.det].filter(Boolean).join(' · '))}</small><div class="q"><button type="button" data-cq="${i}" data-d="-1" aria-label="Uno menos">−</button><output>${c.q}</output><button type="button" data-cq="${i}" data-d="1" aria-label="Uno más">+</button></div></div><b>${c.ln?'':money(c.price*c.q)}</b></div>`}).join('');
 h+='<div class="tt">';for(const l in k.lu)h+=`<div><span>${LN[l]} × ${k.lu[l]}</span><span>${money(k.lt[l])}</span></div>`;
 if(k.combos)h+=`<div><span>Combos</span><span>${money(k.combos)}</span></div>`;if(k.loose)h+=`<div><span>Productos sueltos</span><span>${money(k.loose)}</span></div>`;if(k.off)h+=`<div class="dd"><span>Descuento ${k.tier.off} % por cantidad</span><span>−${money(k.off)}</span></div>`;
 h+=`<div class="gg"><span>Total</span><span>${money(k.total)}</span></div>${k.full>k.total?`<div class="dd"><span>Estás ahorrando</span><span>${money(k.full-k.total)}</span></div>`:''}</div>`;
 const av=[];if(k.total<MENV)av.push(`Los envíos son desde ${money(MENV)}: te faltan ${money(MENV-k.total)}. Si retirás, no hay mínimo.`);if(k.next&&k.faU)av.push(`Con ${k.next.min-k.faU} ${k.next.min-k.faU===1?'funda o accesorio':'fundas o accesorios'} más tenés ${k.next.off} % de descuento.`);if(av.length)h+=`<div class="me">${av.join('<br>')}</div>`;
 h+=campo('cn','Tu nombre','autocomplete="name"')+entrega()+campo('cd','Dirección o ciudad, si es envío','autocomplete="street-address"')+`<div class="f"><label for="co">Comentario <span style="font-weight:400;color:var(--mut)">opcional</span></label><textarea id="co">${esc(DAT.co||'')}</textarea></div><p style="color:var(--mut);font-size:15px;margin-top:12px">Te confirmo stock antes de que pagues. Pago por transferencia al alias <b>lucastecno.25</b>.</p><p class="er" id="er"></p><a class="b g full" id="env" href="${wa('Hola Lucas!')}" target="_blank" rel="noopener">Enviar pedido por WhatsApp</a>`;
 mostrar(h);$('#pn').scrollTop=sc;
 $('#env').onclick=e=>{const nm=$('#cn').value.trim(),en=$('input[name=en]:checked').value,dir=$('#cd').value.trim(),falta=(t,i)=>{e.preventDefault();$('#er').textContent=t;$(i).focus()};
  if(!nm)return falta('Poné tu nombre','#cn');if(!en.startsWith('Retiro')&&k.total<MENV)return falta(`El envío es desde ${money(MENV)}. Te faltan ${money(MENV-k.total)}, o elegí retirar.`,'input[name=en]:checked');if(!en.startsWith('Retiro')&&!dir)return falta('Poné tu dirección o ciudad para el envío','#cd');
  let t=`Hola Lucas! Soy ${nm}. Te hago este pedido POR MENOR desde la web:\n\n`+cart.map(c=>{const p=byId(c.id);return`• ${c.q>1?c.q+' x ':''}${p.n}${c.opt?' ('+c.opt+')':''}${c.det?'\n   '+c.det:''}`}).join('\n')+'\n\n';
  for(const l in k.lu)t+=`${LN[l]} x${k.lu[l]}: ${money(k.lt[l])}\n`;if(k.combos)t+=`Combos: ${money(k.combos)}\n`;if(k.loose)t+=`Productos sueltos: ${money(k.loose)}\n`;if(k.off)t+=`Descuento ${k.tier.off}%: -${money(k.off)}\n`;
  t+=`*TOTAL: ${money(k.total)}*\n\nEntrega: ${en}${dir?'\nDirección: '+dir:''}`;const co=$('#co').value.trim();if(co)t+=`\nComentario: ${co}`;e.currentTarget.href=wa(t)}}
function pedidoM(mant){
 const k=calcM(),sc=mant?$('#pn').scrollTop:0;if(!k.L.length)return vacio('Todavía no sumaste productos por mayor.');
 const ok=!k.w.length;let h=`<div data-hoja="may">${cabeza('Pedido por mayor')}<div class="me" style="--p:${k.solo?100:Math.min(100,k.tot/MIN*100)}%">${ok?'Listo para enviar.':k.w.map(esc).join('<br>')}<i></i></div>`
 +k.L.map(l=>`<div class="li"><div class="ph">${foto(l.p)}</div><div><b>${esc(l.p.n)}</b><small>${money(l.u)} c/u</small>${paso(l.p)}</div><b>${money(l.s)}</b></div>`).join('')
 +`<div class="tt"><div class="gg"><span>Total</span><span>${money(k.tot)}</span></div><div><span>${k.u} unidades</span><span>Seña 50 %: ${money(k.tot/2)}</span></div></div>`
 +campo('cn','Tu nombre','autocomplete="name"')+campo('ci','Ciudad y provincia')+`<div class="f"><label for="de">Modelos y colores</label><textarea id="de" placeholder="Ej: 5 Silicone 15 Pro negro, 5 surtidas 13">${esc(DAT.de||'')}</textarea></div><p style="color:var(--mut);font-size:15px;margin-top:12px">Te confirmo stock, modelos y envío. Después pagás por transferencia al alias <b>lucastecno.25</b>.</p><p class="er" id="er"></p><a class="b g full" id="env" aria-disabled="${!ok}" href="${wa('Hola Lucas!')}" target="_blank" rel="noopener">Enviar pedido por WhatsApp</a><button type="button" class="b l full" style="margin-top:10px" data-vaciar>Vaciar pedido</button></div>`;
 mostrar(h);$('#pn').scrollTop=sc;
 $('#env').onclick=e=>{const g=i=>$(i).value.trim();if(!ok){e.preventDefault();$('#er').textContent=k.w[0];return}if(!g('#cn')){e.preventDefault();$('#er').textContent='Poné tu nombre';$('#cn').focus();return}
  e.currentTarget.href=wa(`Hola Lucas! Quiero hacer este pedido MAYORISTA:\n\n`+k.L.map(l=>`• ${l.q} x ${l.p.n} (${money(l.u)} c/u) = ${money(l.s)}`).join('\n')+`\n\n*TOTAL: ${money(k.tot)}* (${k.u} unidades)`+(g('#de')?`\n\nModelos y colores: ${g('#de')}`:'')+`\nNombre: ${g('#cn')}`+(g('#ci')?`\nCiudad: ${g('#ci')}`:''))}}

/* ---------- Toques ---------- */
document.addEventListener('click',e=>{const t=e.target,c=s=>t.closest(s);let b;
 if(t.id==='sh'||c('[data-x]'))return cerrar();
 if(b=c('[data-modo]')){const m=b.dataset.modo;if(m===E.m&&b.closest('.sw')&&E.v==='home')return;const hay=E.v==='cat';return ir(hay&&b.closest('.sw')?(()=>{const y=E.m;E.m=m;const ok=en(E.g,E.s).length?ruta(E.g,E.s,m):en(E.g).length?ruta(E.g,'',m):ruta('','',m);E.m=y;return ok.replace(/\/$/,'')})():m==='may'?'mayorista':'')}
 if(b=c('[data-ir]')){let h=b.dataset.ir;if(!h&&esMay())h='mayorista';return ir(h.replace(/\/$/,''))}
 if(c('[data-arbol]'))return arbol();if(c('[data-pedido]'))return pedido();
 if(c('[data-18]')){mayor18=true;try{sessionStorage.setItem('lt-18','1')}catch(_){}const id=prod;if(id)return abrir(id);return pintar()}
 if(c('[data-mas]')){E.lim+=48;const y=scrollY;pintar();return scrollTo(0,y)}
 if(b=c('[data-comp]')){const p=byId(b.dataset.comp),u=location.origin+location.pathname+'#'+p.id,x=p.n+(p.p?' · '+money(p.p):'');(navigator.share?navigator.share({title:p.n,text:x,url:u}):navigator.clipboard.writeText(x+'\n'+u).then(()=>aviso2('Link copiado'))).catch(()=>{});return}
 if(b=c('[data-up]')){const[id,vi]=UPS[+b.dataset.up],q=byId(id),mod=b.dataset.mod,det='iPhone '+mod,opt=vi>=0?q.v[vi][0]:'',key=id+'|'+opt+'|'+det,x=cart.find(z=>z.key===key);if(x)x.q++;else cart.push({key,id,opt,det,q:1,price:priceOf(q,vi,mod),vi,mod});guardar('lt-cart',cart);barra();b.textContent='Agregado';b.disabled=true;return}
 if(b=c('[data-al]')){$('#gr img').src=`fotos/${b.dataset.al}.webp`;$$('.al button').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
 if(b=c('[data-q]')){const o=$('#pq');o.textContent=Math.max(1,+o.textContent+ +b.dataset.q);return}
 if(b=c('[data-co]')){const x=b.parentElement;x.querySelectorAll('button').forEach(z=>z.setAttribute('aria-pressed',z===b));$('#'+x.dataset.para).value=b.dataset.co;return}
 if(b=c('[data-cq]')){const i=+b.dataset.cq;cart[i].q+=+b.dataset.d;if(cart[i].q<1)cart.splice(i,1);guardar('lt-cart',cart);barra();return pedidoN(true)}
 if(b=c('[data-mq]')){const id=b.dataset.id;return ponerM(id,(may[id]||0)+ +b.dataset.mq)}
 if(b=c('[data-pkw]')){const p=PW.find(x=>x.id===b.dataset.pkw);for(const k in p.w)may['sw_'+k]=(may['sw_'+k]||0)+p.w[k];guardar('lt-may-fundas',may);refrescar();return aviso2(p.u+' relojes agregados')}
 if(c('[data-vaciar]')){may={};guardar('lt-may-fundas',may);refrescar();return}
 if(b=c('[data-p]')){const id=b.dataset.p;return ir(esMay()?'mayorista/p/'+id:id)}
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.mi)return ponerM(t.dataset.mi,t.value);if(t.id==='mf'||t.id==='or'){E[t.id]=t.value;E.lim=24;pintar()}});
document.addEventListener('input',e=>{const t=e.target;if(['cn','cd','co','ci','de'].includes(t.id)||t.name==='en'){DAT[t.name==='en'?'en':t.id]=t.value;guardar('lt-datos',DAT)}});
let tb;$('#busca').addEventListener('input',e=>{clearTimeout(tb);tb=setTimeout(()=>{const q=e.target.value.trim(),pre=esMay()?'mayorista/':'',era=E.v==='buscar';if(!q&&!era)return;const h=q?pre+'buscar/'+q:pre.replace('/','');hist(h,era);rutear(true)},180)});
$('#busca').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sh').classList.contains('on'))cerrar();if(e.key==='Tab'&&$('#sh').classList.contains('on')){const f=[...$('#pn').querySelectorAll('button,a,input,select,textarea,summary')].filter(x=>x.offsetParent);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});
if('scrollRestoration'in history)history.scrollRestoration='auto';
rutear(true);
window.LT={MN,MM,PW,G,en,calc,calcM};
}
