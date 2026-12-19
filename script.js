// DATOS FICTICIOS DE DEMOSTRACIÓN — editar libremente.
const AREAS=[["Derecho penal","Defensa técnica en todas las etapas del proceso penal."],["Derecho civil","Contratos, responsabilidad civil, cobros y sucesiones."],["Derecho laboral","Despidos, prestaciones y asesoría a patronos y personas trabajadoras."],["Derecho de familia","Pensiones alimentarias, divorcios, custodia y filiación."],["Derecho corporativo","Constitución de sociedades, gobierno corporativo y contratos."],["Derecho inmobiliario","Estudios registrales, compraventas y desarrollo de proyectos."],["Derecho migratorio","Residencias, permisos de trabajo y trámites ante Migración."],["Servicios notariales","Escrituras, poderes, autenticaciones y traspasos."],["Derecho administrativo","Recursos y procedimientos ante instituciones públicas."]];
const LAWYERS=[["Mariana Solano Vargas","Derecho penal","18 años","UCR; Máster en Derecho Penal","Español, inglés"],["Andrés Quirós Mora","Derecho corporativo","15 años","UCR; LL.M. Derecho Mercantil","Español, inglés, francés"],["Valeria Jiménez Rojas","Derecho de familia","12 años","UCR; Especialista en Familia","Español, inglés"],["Esteban Araya Cruz","Derecho inmobiliario","14 años","UCR; Notario Público","Español, alemán"]];
const STEPS=[["Consulta inicial","Escuchamos su situación y definimos si podemos ayudarle."],["Análisis del caso","Revisamos documentos y normativa aplicable."],["Desarrollo de la estrategia","Le presentamos opciones, plazos y costos."],["Representación legal","Actuamos en su nombre ante las instancias correspondientes."],["Seguimiento y resolución","Le informamos cada avance hasta el cierre."]];
const FAQ=[["¿Cuánto cuesta una consulta?","Valor de demostración: ₡35 000 por 45 minutos."],["¿Cómo puedo agendar una cita?","Use el formulario de reservas o escríbanos por WhatsApp."],["¿Ofrecen consultas virtuales?","Sí, por videollamada, con el mismo equipo y la misma confidencialidad."],["¿Qué documentos necesito presentar?","Cédula o pasaporte y cualquier documento relacionado con su caso."],["¿Atienden casos en todo Costa Rica?","Sí. Presencial en San José y virtual en el resto del país."],["¿Cómo protegen mi información confidencial?","Aplicamos secreto profesional y acceso restringido. No envíe detalles sensibles por formularios web."]];
const TESTI=[["Me explicaron cada paso sin tecnicismos.","Cliente de ejemplo A"],["Resolvieron mi caso laboral antes de lo previsto.","Cliente de ejemplo B"],["Atención seria y puntual en la compraventa.","Cliente de ejemplo C"]];
const STATS=[[15,"años de experiencia"],[1200,"casos atendidos"],[9,"áreas de práctica"],[96,"% de clientes satisfechos"]];

const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#yr").textContent=new Date().getFullYear();

// ---- Contenido dinámico
$("#stats").innerHTML=STATS.map(([n,l])=>`<div class="st"><p class="serif" style="font-size:3rem"><span data-n="${n}">0</span></p><p class="note">${l}</p></div>`).join("");
$("#stats").style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:2rem";
$("#areaList").innerHTML=AREAS.map((a,i)=>`<li><button data-i="${i}"><span class="t">${a[0]}</span><span class="d">${a[1]}</span><span class="m">Más información</span></button></li>`).join("");
$("#team").innerHTML=LAWYERS.map(l=>`<article><div class="ph"><span>${l[0].split(" ").slice(0,2).map(x=>x[0]).join("")}</span></div><h3>${l[0]}</h3><p class="s">${l[1]} · ${l[2]}</p><p>${l[3]}</p><p>Idiomas: ${l[4]}</p><button class="link" data-book>Agendar consulta</button></article>`).join("");
$("#steps").insertAdjacentHTML("beforeend",STEPS.map((s,i)=>`<li><h3><b>${i+1}.</b> ${s[0]}</h3><p>${s[1]}</p></li>`).join(""));
$("#faqList").innerHTML=FAQ.map(f=>`<div><h3><button aria-expanded="false">${f[0]}<span>+</span></button></h3><div class="a"><p>${f[1]}</p></div></div>`).join("");
$("#faqList").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.closest("div"),o=!d.classList.contains("open");document.querySelectorAll("#faqList>div").forEach(x=>{x.classList.remove("open");x.querySelector("button").setAttribute("aria-expanded","false");x.querySelector("span").textContent="+"});if(o){d.classList.add("open");b.setAttribute("aria-expanded","true");b.querySelector("span").textContent="−"}});
let ti=0;const q=()=>$("#quote").innerHTML=`<p>“${TESTI[ti][0]}”</p><footer>${TESTI[ti][1]} (testimonio ficticio)</footer>`;q();
$("#tPrev").onclick=()=>{ti=(ti+2)%3;q()};$("#tNext").onclick=()=>{ti=(ti+1)%3;q()};

// ---- Modal de áreas
const modal=$("#modal");let modalArea="";
$("#areaList").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=AREAS[b.dataset.i];modalArea=a[0];$("#mTitle").textContent=a[0];$("#mText").textContent=a[1]+" Revisamos su caso, le explicamos las opciones y definimos una ruta clara. (Texto de demostración.)";modal.hidden=false;$("#mBook").focus()});
const closeM=()=>modal.hidden=true;$("#mClose").onclick=closeM;modal.onclick=e=>{if(e.target===modal)closeM()};addEventListener("keydown",e=>e.key==="Escape"&&closeM());
$("#mBook").onclick=()=>{closeM();d.area=modalArea;go(0);document.getElementById("reservas").scrollIntoView({behavior:"smooth"})};
document.addEventListener("click",e=>{if(e.target.closest("[data-book]"))document.getElementById("reservas").scrollIntoView({behavior:"smooth"})});

// ---- Reservas (6 pasos)
const HOURS=["09:00","10:30","14:00","15:30","17:00"];let s=0;const d={area:"",lawyer:"",date:"",time:"",mode:"",name:"",email:"",phone:""};
const days=[];for(let i=1;days.length<14;i++){const x=new Date();x.setDate(x.getDate()+i);if(x.getDay()%6)days.push(x)}
const opts=(k,items)=>`<div class="opts">${items.map(i=>`<button type="button" class="opt" data-k="${k}" data-v="${esc(i)}" aria-pressed="${d[k]===i}">${esc(i)}</button>`).join("")}</div>`;
function go(n){s=n;$("#bkErr").textContent="";$("#bkStep").textContent=`Paso ${s+1} de 6`;$("#bkBar").style.width=(s+1)/6*100+"%";$("#bkBack").disabled=!s;$("#bkNext").textContent=s==5?"Solicitar cita":"Continuar";
 $("#bkBody").innerHTML=[
 ()=>opts("area",AREAS.map(a=>a[0])),
 ()=>opts("lawyer",LAWYERS.map(l=>l[0])),
 ()=>`<div class="days">${days.map(x=>{const v=x.toISOString().slice(0,10);return `<button type="button" class="opt" data-k="date" data-v="${v}" aria-pressed="${d.date===v}">${x.toLocaleDateString("es-CR",{weekday:"short",day:"numeric",month:"short"})}</button>`}).join("")}</div>`+opts("time",HOURS),
 ()=>opts("mode",["Presencial","Virtual"]),
 ()=>[["name","Nombre completo","text"],["email","Correo electrónico","email"],["phone","Teléfono","tel"]].map(([k,l,t])=>`<label class="f">${l}<input type="${t}" data-f="${k}" value="${esc(d[k])}"></label>`).join("")+`<p class="note">No incluya detalles jurídicos sensibles en este formulario.</p>`,
 ()=>`<dl class="sum">${[["Área",d.area],["Abogado",d.lawyer],["Fecha",d.date+" "+d.time],["Modalidad",d.mode],["Contacto",`${d.name} · ${d.email} · ${d.phone}`]].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>`][s]()}
$("#bkBody").addEventListener("click",e=>{const b=e.target.closest(".opt");if(!b)return;d[b.dataset.k]=b.dataset.v;b.parentNode.querySelectorAll(".opt").forEach(x=>x.setAttribute("aria-pressed",x===b));$("#bkErr").textContent=""});
$("#bkBody").addEventListener("input",e=>{if(e.target.dataset.f)d[e.target.dataset.f]=e.target.value});
$("#bkBack").onclick=()=>go(s-1);
$("#bkNext").onclick=()=>{const v=[d.area,d.lawyer,d.date&&d.time,d.mode,d.name.trim().length>2&&/^\S+@\S+\.\S+$/.test(d.email)&&/^[+\d\s-]{8,}$/.test(d.phone)];
 if(s<5&&!v[s]){$("#bkErr").textContent=["Elija un área jurídica.","Elija un abogado.","Elija fecha y hora.","Elija presencial o virtual.","Revise nombre, correo y teléfono."][s];return}
 if(s<5)return go(s+1);
 $("#bk").hidden=true;$("#bkDone").hidden=false;$("#bkMsg").textContent=`Gracias, ${d.name}. Le confirmaremos por correo. (Demostración: conecte el envío real, ver README.)`};
$("#bk").addEventListener("submit",e=>e.preventDefault());go(0);

// ---- Estatua 3D (procedural)
function statue(){
 const el=$("#statue"),mobile=innerWidth<768;
 const r=new THREE.WebGLRenderer({antialias:!mobile,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:2));el.appendChild(r.domElement);
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,50);
 sc.add(new THREE.AmbientLight(0xffffff,.6));
 const k=new THREE.PointLight(0xffe2a8,60,30);k.position.set(3,3,5);sc.add(k);
 const rim=new THREE.PointLight(0x4a6fd8,30,30);rim.position.set(-4,1,-3);sc.add(rim);
 const marble=new THREE.MeshStandardMaterial({color:0xf2efe8,roughness:.35,metalness:.05}),gold=new THREE.MeshStandardMaterial({color:0xc5a059,roughness:.22,metalness:1});
 const g=new THREE.Group();sc.add(g);
 const add=(geo,m,x,y,z,p=g)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
 add(new THREE.BoxGeometry(1.6,.3,1.6),marble,0,-2.1,0);
 add(new THREE.CylinderGeometry(.35,.75,2.6,32),marble,0,-.65,0);
 add(new THREE.SphereGeometry(.42,32,32),marble,0,.95,0);
 add(new THREE.TorusGeometry(.4,.04,12,48),gold,0,1.05,0).rotation.x=Math.PI/2;
 const beam=new THREE.Group();beam.position.set(-.75,.55,.2);g.add(beam);
 add(new THREE.BoxGeometry(1.6,.05,.05),gold,0,0,0,beam);[-.8,.8].forEach(x=>add(new THREE.CylinderGeometry(.32,.05,.1,32),gold,x,-.55,0,beam));
 add(new THREE.BoxGeometry(.07,2.4,.03),gold,.85,-.3,.2);add(new THREE.BoxGeometry(.4,.06,.06),gold,.85,-1.45,.2);
 const n=mobile?60:180,pos=new Float32Array(n*3).map(()=>(Math.random()-.5)*10),pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
 const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xc5a059,size:.03,transparent:true,opacity:.8}));sc.add(pts);
 const size=()=>{r.setSize(el.clientWidth,el.clientHeight);cam.aspect=el.clientWidth/el.clientHeight;cam.updateProjectionMatrix()};size();addEventListener("resize",size);
 const m={x:0,y:0,p:0};addEventListener("pointermove",e=>{m.x=e.clientX/innerWidth-.5;m.y=e.clientY/innerHeight-.5});
 ScrollTrigger.create({trigger:"#cine",start:"top bottom",end:"bottom bottom",scrub:true,onUpdate:t=>m.p=t.progress});
 let t=0;(function loop(){requestAnimationFrame(loop);t+=.016;
  if(!reduce){g.rotation.y+=(m.x*.8+m.p*Math.PI*1.5-g.rotation.y)*.05;g.rotation.x+=(m.y*.2-g.rotation.x)*.05;beam.rotation.z=Math.sin(t*1.2)*.12*(1-m.p);pts.rotation.y=t*.03}
  cam.position.set(0,m.p*1.4,9-m.p*4.2);cam.lookAt(0,m.p*1.2,0);r.render(sc,cam)})();
}

// ---- Animaciones
gsap.registerPlugin(ScrollTrigger);
let lenis;if(!reduce){lenis=new Lenis();lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
statue();
const L=reduce?.05:1;
gsap.to(".lg",{strokeDashoffset:0,duration:1*L,ease:"power2.inOut"});
gsap.to(".ld-name",{opacity:1,delay:.7*L,duration:.5*L});
gsap.to("#loader",{yPercent:-100,delay:1.7*L,duration:.3*L,ease:"power3.in",onComplete:()=>$("#loader").style.display="none"});
gsap.from(".ht",{yPercent:100,opacity:0,stagger:.12,delay:2*L,duration:.9*L,ease:"power3.out"});
gsap.timeline({scrollTrigger:{trigger:"#cine",start:"60% bottom",end:"bottom 30%",scrub:true}}).to(":root",{"--bg":"#F8F6F0","--fg":"#121212"});
document.querySelectorAll(".words span").forEach((w,i)=>gsap.fromTo(w,{opacity:0,y:40},{opacity:1,y:0,scrollTrigger:{trigger:"#cine",start:`${15+i*14}% top`,end:`${25+i*14}% top`,scrub:true}}));
gsap.to("#tl",{scaleY:1,ease:"none",scrollTrigger:{trigger:"#proceso",start:"top 60%",end:"bottom 70%",scrub:true}});
document.querySelectorAll("[data-n]").forEach(n=>{const o={v:0};ScrollTrigger.create({trigger:n,start:"top 90%",once:true,onEnter:()=>gsap.to(o,{v:+n.dataset.n,duration:1.6,onUpdate:()=>n.textContent=Math.round(o.v).toLocaleString("es-CR")})})});
addEventListener("scroll",()=>$("#nav").classList.toggle("solid",scrollY>60),{passive:true});
// cursor y botones magnéticos (solo escritorio)
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduce){
 document.body.classList.add("cursor-on");const c=$("#cursor");
 addEventListener("pointermove",e=>gsap.to(c,{x:e.clientX,y:e.clientY,duration:.15}));
 document.querySelectorAll(".mag").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.25,duration:.3})});b.addEventListener("pointerleave",()=>gsap.to(b,{x:0,y:0,duration:.4}))})}
