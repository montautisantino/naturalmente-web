/* Landing del Pack 5 libros digitales (los 5 libros en PDF de Dietéticas Naturalmente), pedida por Santi el 8/12/2026.
   Va en su ficha, arriba de la descripción original, que se oculta (queda guardada igual en Tiendanube: no se cambió
   nada del producto). Misma línea que la landing del Botiquín (módulo 65).
   - Qué trae cada libro: de su ficha en la tienda (Fitoterapia Estacional: 47 páginas y 32 plantas; Fermentos Caseros:
     39 páginas y 8 fermentos; Adaptógenos y la guía keto no dicen cuántas páginas tienen) y del PDF del Botiquín
     (146 páginas, 44 molestias, más de 90 plantas, más de 230 fichas). "+230 páginas" = 146 + 47 + 39.
   - Precios: nada escrito a mano. El del pack y el "antes" salen de la ficha; el de cada libro, de la categoría Libros
     (/educativo/, el mismo dato y la misma memoria de la visita que usa el módulo 32). Con eso se arman el ahorro, el %
     y "cada libro te sale". "Es como pagar 4 y llevarte el Botiquín gratis" solo aparece si el ahorro llega al precio
     del Botiquín (hoy: por separado $50.900, pack $34.900, ahorro $16.000 = precio del Botiquín).
   - Entrega (lo dice la descripción del pack): después de confirmar el pago los mandan por mail o WhatsApp.
   - +6.000 personas tienen el Botiquín (dato de Santi). Del pack no hay número: no se inventa. Sin testimonios.
   - Muestra por dentro: páginas reales del Botiquín (img/botiquin/, las mismas de su landing).
   - Botones: el COMPRAR AHORA de la ficha (#dn-buy); si no está, agregar al carrito. Sin degradés. Sin promesas de
     salud: son libros informativos. En la franja de confianza, el envío pasa a "5 libros en PDF" y se oculta el aviso
     de despacho (no se despacha nada). Para probar suelto: window.__dnPKBase con la base del commit. */
!function(){var d=document,W=window,B=d.body;if(W.__dnPK||!B.classList.contains('template-product'))return;
var hd=(location.pathname.match(/\/productos\/([^\/?#]+)/)||[])[1],fi=d.querySelector('#product_form [name="add_to_cart"]');
if(hd!=='pack-5-libros-digitales-15ow9'&&!(fi&&fi.value==='375706291'))return;
var SP=d.getElementById('single-product');if(!SP)return;
var sc=d.querySelector('script[src*="/dist/dn-producto.min.js"]'),BASE=W.__dnPKBase||(sc?sc.src.replace(/dist\/dn-producto\.min\.js.*$/,''):'');if(!BASE)return;
var pd=d.getElementById('dn-pd'),uc=SP.querySelector('.user-content'),h5=uc&&uc.previousElementSibling,at=pd||(uc?(h5&&/^H5$/.test(h5.tagName)?h5:uc):null);if(!at||!at.parentNode)return;W.__dnPK=1;
var I=BASE+'img/botiquin/',IM='https://acdn-us.mitiendanube.com/stores/003/435/959/products/',WA='https://wa.me/5491141816107?text='+encodeURIComponent('Hola! Tengo una consulta sobre el Pack 5 libros digitales '+location.origin+location.pathname);
var SV=function(p,w){return'<svg viewBox="0 0 24 24" width="'+(w||20)+'" height="'+(w||20)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'};
var IC={ok:SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>',16),hoja:SV('<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19l7-7"/>'),
pdf:SV('<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9.5 13.5l2.5 2.5 2.5-2.5M12 10v6"/>'),lupa:SV('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',15),flecha:SV('<path d="M5 12h14M13 6l6 6-6 6"/>',18)};
var E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(x){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]})};
var num=function(s){return parseFloat(String(s||'').replace(/\./g,'').replace(',','.').replace(/[^\d.]/g,''))||0};
var $=function(n){return'$'+Math.round(n).toLocaleString('es-AR')};
/* los 5 libros (datos de cada ficha; el Botiquín, contado en su PDF) */
var L=[
{k:'boti',s:'botiquin-herbal-libro-digital',id:238527993,t:'Botiquín Herbal',i:'1eee6220-843d-4c75-ac14-06c425925d1a-eeee8844bbc38f0af617833244533954',tg:'Hierbas · 146 páginas a color',bd:'El más vendido',
h:'La guía de fitoterapia de Diego Montauti: qué planta usar, cómo prepararla y cuándo no.',ch:['44 molestias','+90 plantas','+230 fichas'],
li:['Qué es la fitoterapia y 5 formas de preparar las plantas (infusión, decocción, maceración, compresas y tinturas), con temperaturas y tiempos.','44 molestias frecuentes: qué es cada una, las plantas que se usan y los hábitos que la acompañan.','Más de 230 fichas de plantas con nombre científico, cómo se usa, cuántas veces al día y cuándo no conviene.','6 plantas estrella en capítulos propios, glosario y bibliografía.']},
{k:'esta',s:'fitoterapia-estacional-kapyc',id:364336891,t:'Fitoterapia Estacional',i:'29fbbcd9-99ad-480e-901f-3931f0afa35d-59390b4ce1a91972f217881791655342',tg:'Plantas por estación · 47 páginas',
h:'32 plantas ordenadas como cambia el año: 8 para cada estación.',ch:['32 plantas','4 estaciones','Ilustraciones propias'],
li:['Cada planta con su ficha: para qué se usa, cómo se prepara (infusión, decocción o maceración) con cantidades y tiempos exactos, cómo tomarla, un tip casero y sus precauciones.','Guía de métodos de preparación: infusión, decocción, maceración y tintura.','Ilustraciones botánicas originales, estilo lámina de herbario, dibujadas para este libro.','Índice temático y alfabético para encontrar rápido cada planta.']},
{k:'ferm',s:'fermentos-caseros-1136l',id:364341204,t:'Fermentos Caseros',i:'74f610f2-3d78-4508-a14b-60bd58896805-e98e1a4ba1aa88165a17881815828610',tg:'Fermentación · 39 páginas',
h:'8 fermentos paso a paso para hacer en casa sin miedo: de la kombucha a la masa madre.',ch:['8 fermentos','Gramos exactos','Día a día'],
li:['Chucrut, kimchi, pickles, kombucha, kéfir de agua, kéfir de leche, masa madre y vinagre de sidra.','Cada fermento en 3 páginas: por qué funciona, el paso a paso con los ingredientes en gramos y qué esperar día a día, con las señales de que salió bien y de cuándo tirarlo.','Lo básico antes de empezar: frascos, sal, agua, temperatura y cómo distinguir el moho peligroso.','Ilustraciones originales dibujadas a mano e índices para encontrar todo rápido.']},
{k:'adap',s:'adaptogenos-guia-visual-y-practica-84g6i',id:368305220,t:'Adaptógenos',i:'4c7f1d58-c85b-45fa-85da-8df0bd092c60-761a72d12c1e1fe9a517897366981763',tg:'Hongos y plantas · Guía visual',
h:'Hongos funcionales y plantas adaptógenas: qué son, cómo se consumen y qué tener en cuenta.',ch:['Melena de león','Reishi','Ashwagandha','Maca'],
li:['Melena de león, reishi, cordyceps, chaga, ashwagandha, rodiola, ginseng, maca y muchas más.','De cada una: usos tradicionales, qué dice la evidencia, formas de consumo, combinaciones y precauciones.','Qué mirar para elegir un producto de calidad.','Explicada de forma clara y visual, fácil de llevar a la práctica.']},
{k:'keto',s:'mini-guia-keto-hierbas',id:283268907,t:'Mini guía keto + hierbas',i:'1840a308-0650-4d71-a513-99a60b7e1e18-9637bdc39da5bf9a8417833248599917',tg:'Keto · Guía corta',
h:'Lo básico para empezar con keto, acompañado de hierbas.',ch:['Macronutrientes','Grasas buenas','Hierbas'],
li:['Qué son los macronutrientes y cómo se reparten en la alimentación keto.','Cómo distinguir las grasas buenas de las malas.','Cómo planificar comidas equilibradas.','Qué hierbas sumar para acompañarla y qué suplementos se suelen usar.']}];
var BK={};L.forEach(function(b){BK[b.k]=b});var cv=function(b){return IM+b.i+'-480-0.webp'};
var st=d.createElement('style');st.id='dn-pk-css';st.textContent=
/* la ficha: los libros no se despachan */
'#single-product .dn-ship,#dn-pd{display:none!important}'+
'.dn-pk{margin:8px 0 26px;color:#16261b;font-size:16px;line-height:1.55;text-transform:none}.dn-pk *{box-sizing:border-box}'+
'.dn-pk h2{font:900 26px/1.12 Archivo,"Arial Black",Arial,sans-serif!important;letter-spacing:-.015em!important;color:#1d4a2a;margin:0 0 10px!important;text-transform:none!important;text-align:left!important}.dn-pk h2:before,.dn-pk h2:after,.dn-pk h3:before,.dn-pk h3:after{display:none!important}'+
'.dn-pk h3{font:800 18px/1.2 Archivo,Arial,sans-serif!important;color:#1d4a2a;margin:0 0 4px!important;text-transform:none!important;text-align:left!important}.dn-pk p{margin:0 0 10px}'+
'.dn-pk .sec{background:#fff;border:1px solid #e4e1d7;border-radius:18px;padding:22px 18px;margin:0 0 16px}'+
'.dn-lp.dn-pk .kk{display:block;font:800 12px/1.2 Archivo,Arial,sans-serif!important;letter-spacing:.12em;text-transform:uppercase;color:#a8641a;margin:0 0 7px}'+
'.dn-pk.nosv [data-sv]{display:none!important}'+
/* portada: abanico con las 5 tapas */
'.dn-pk .hero{background:#1d4a2a;color:#fff;border-radius:22px;padding:24px 18px 22px;margin:0 0 16px;overflow:hidden}.dn-lp.dn-pk .hero .kk{color:#f0c04f}.dn-pk .hero h2{color:#fff;font-size:30px!important;line-height:1.08!important}.dn-pk .hero h2 b{color:#f0c04f;font-weight:900}'+
'.dn-pk .hero p{color:#d5e4cc;font-size:16.5px}'+
'.dn-pk .fan{position:relative;height:206px;margin:10px auto 4px;max-width:320px}'+
'.dn-pk .fan img{position:absolute;left:50%;top:22px;width:96px;height:144px;margin-left:-48px;object-fit:cover;border-radius:9px;border:3px solid #fff;background:#efe2c4;box-shadow:0 12px 24px rgba(0,0,0,.35);transform-origin:50% 260%;transition:transform .9s cubic-bezier(.2,.8,.2,1)}'+
'.dn-pk .fan img:nth-child(1),.dn-pk .fan img:nth-child(5){z-index:1}.dn-pk .fan img:nth-child(2),.dn-pk .fan img:nth-child(4){z-index:2}.dn-pk .fan img:nth-child(3){z-index:3;transform:scale(1.07)}'+
'.dn-pk .fan img:nth-child(1){transform:rotate(-3deg)}.dn-pk .fan img:nth-child(2){transform:rotate(-1.5deg)}.dn-pk .fan img:nth-child(4){transform:rotate(1.5deg)}.dn-pk .fan img:nth-child(5){transform:rotate(3deg)}'+
'.dn-pk .fan.on img:nth-child(1){transform:rotate(-15deg)}.dn-pk .fan.on img:nth-child(2){transform:rotate(-7.5deg)}.dn-pk .fan.on img:nth-child(4){transform:rotate(7.5deg)}.dn-pk .fan.on img:nth-child(5){transform:rotate(15deg)}'+
'.dn-pk .stk{position:absolute;right:-6px;bottom:8px;z-index:5;width:84px;height:84px;border-radius:50%;background:#f0c04f;color:#10281a;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transform:rotate(-8deg);box-shadow:0 8px 18px rgba(0,0,0,.3)}'+
'.dn-pk .stk em{font:800 11px/1 Archivo,Arial,sans-serif;font-style:normal;letter-spacing:.08em;text-transform:uppercase}.dn-pk .stk i{margin-top:4px;font:900 18px/1 Archivo,Arial,sans-serif;font-style:normal}'+
'.dn-pk .sts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:4px 0 18px}.dn-pk .sts>b{display:block;padding:10px 2px 9px;border-radius:12px;background:#24563a;border:1px solid rgba(255,255,255,.16);text-align:center;font:900 19px/1 Archivo,Arial,sans-serif;color:#fff}'+
'.dn-pk .sts i{font-style:normal}.dn-pk .sts small{display:block;margin-top:5px;font:700 11px/1.2 Figtree,Arial,sans-serif;color:#cfe0c6}.dn-pk .so{display:flex;align-items:center;justify-content:center;gap:7px;margin:12px 0 0;font-size:14px;font-weight:700;color:#d5e4cc;text-align:center}.dn-pk .so i{flex:0 0 auto;color:#f0c04f;display:inline-flex}'+
/* botón de compra (igual que COMPRAR AHORA de la ficha, sin degradé) */
'.dn-pk .cta{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:56px;margin:0;padding:0 16px;border:0;border-radius:12px;background:#f0c04f;color:#10281a!important;font:900 16px/1 Figtree,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none!important;cursor:pointer;transition:transform .15s,background-color .2s}'+
'.dn-pk .cta:active{transform:scale(.985)}.dn-pk .cta i{display:inline-flex}.dn-pk .cta.wk{opacity:.75;pointer-events:none}.dn-pk .sec .cta{margin-top:16px}'+
/* la cuenta: por separado vs. en el pack */
'.dn-pk .tk h2 b{color:#a8641a;white-space:nowrap}.dn-pk .tk h2 em{font-style:normal;white-space:nowrap}.dn-pk .tic{margin:14px 0 0;padding:4px 16px;border-radius:14px;background:#fbf8f1;border:1px solid #e4e1d7}'+
'.dn-pk .tic .r{display:flex;align-items:center;gap:11px;margin:0;padding:9px 0;border-top:1px dashed #d9d3c2;font-size:15px;line-height:1.25}.dn-pk .tic .r:first-child{border-top:0}'+
'.dn-pk .tic .r img{flex:0 0 30px;width:30px;height:45px;object-fit:cover;border-radius:4px;border:1px solid #e4e1d7;background:#efe2c4}.dn-pk .tic .r span{flex:1;min-width:0;font-weight:700;color:#2b3a2e}'+
'.dn-pk .tic b{font:800 15px/1 Archivo,Arial,sans-serif;color:#16261b;white-space:nowrap}.dn-pk .tic b:empty:before{content:"";display:inline-block;width:58px;height:12px;border-radius:6px;background:#ece6d6}'+
'.dn-pk .tic .t{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0;padding:12px 0 10px;border-top:2px solid #16261b;font-weight:800}.dn-pk .tic .t+.t{border-top:1px dashed #d9d3c2}.dn-pk .tic .t s{color:#8a978a}.dn-pk .tic .t.pk b{font-size:22px;color:#1d4a2a}'+
'.dn-pk .sv{display:flex;align-items:center;justify-content:space-between;gap:4px 12px;flex-wrap:wrap;margin:12px 0 0;padding:14px 16px;border-radius:14px;background:#1d4a2a;color:#fff}.dn-pk .sv>b{font:900 20px/1.1 Archivo,Arial,sans-serif;color:#fff}.dn-pk .sv>b i{font-style:normal;color:#f0c04f}.dn-pk .sv small i{font-style:normal}.dn-pk .sv small{font-size:14px;font-weight:700;color:#d5e4cc}'+
'.dn-pk .gf{display:flex;gap:9px;align-items:center;margin:12px 0 0;padding:12px 14px;border-radius:12px;background:#edf3e6;color:#1d4a2a;font-weight:700;font-size:15px;line-height:1.35}.dn-pk .gf i{flex:0 0 auto;display:inline-flex;color:#3f7d3a}'+
/* los 5 libros */
'.dn-pk .bks{display:grid;gap:14px;margin-top:10px}.dn-pk .bk{position:relative;display:grid;grid-template-columns:86px minmax(0,1fr);gap:0 14px;padding:16px 14px 14px;border-radius:16px;background:#edf3e6}'+
'.dn-pk .bk .cv{width:86px;height:129px;object-fit:cover;border-radius:8px;border:2px solid #fff;background:#efe2c4;box-shadow:0 6px 14px rgba(16,40,26,.18)}'+
'.dn-pk .bk em{display:block;margin:1px 0 5px;font:800 11.5px/1.25 Archivo,Arial,sans-serif;font-style:normal;letter-spacing:.07em;text-transform:uppercase;color:#a8641a}.dn-pk .bk p{margin:0;font-size:14.5px;line-height:1.42;color:#2b3a2e}'+
'.dn-pk .ch{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.dn-pk .ch i{font-style:normal;padding:5px 9px;border-radius:999px;background:#fff;color:#1d4a2a;font-size:12.5px;font-weight:700;line-height:1.15}'+
'.dn-pk .bk .bd{position:absolute;right:12px;top:-10px;padding:5px 10px;border-radius:999px;background:#f0c04f;color:#10281a;font:800 11px/1 Archivo,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase}'+
'.dn-pk .bk details{grid-column:1/-1;margin-top:12px;border-top:1px solid #d3e0c8}.dn-pk .bk summary{padding:12px 36px 0 0;font-size:15px}.dn-pk .bk summary:after{top:9px;background:#fff}'+
'.dn-pk .bk ul{margin:8px 0 0;padding:0;list-style:none}.dn-pk .bk li{position:relative;margin:0;padding:5px 0 5px 20px;font-size:14.5px;line-height:1.42;color:#2b3a2e}.dn-pk .bk li:before{content:"";position:absolute;left:3px;top:12px;width:7px;height:7px;border-radius:50%;background:#3f7d3a}'+
/* para quién */
'.dn-pk .ck{list-style:none;margin:6px 0 0;padding:0}.dn-pk .ck li{position:relative;margin:0;padding:9px 0 9px 36px;border-top:1px solid #edf0e8;font-size:15.5px;line-height:1.45}.dn-pk .ck li:first-child{border-top:0}.dn-pk .ck li>i{position:absolute;left:0;top:9px;width:24px;height:24px;border-radius:50%;background:#1d4a2a;color:#fff;display:flex;align-items:center;justify-content:center}'+
/* muestra: páginas reales del Botiquín */
'.dn-pk .pg{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:4px -18px 0;padding:4px 18px 8px;scroll-padding:0 18px;scrollbar-width:none}.dn-pk .pg::-webkit-scrollbar{display:none}'+
'.dn-pk .pg button{flex:0 0 64%;max-width:240px;scroll-snap-align:start;margin:0;padding:0;border:0;background:none;text-align:left;cursor:zoom-in;color:inherit}.dn-pk .pg em{position:relative;display:block;border-radius:12px;overflow:hidden;border:1px solid #e4e1d7;background:#fbf8f1;aspect-ratio:560/786;font-style:normal}'+
'.dn-pk .pg img{display:block;width:100%;height:100%;object-fit:cover}.dn-pk .pg em>i{position:absolute;right:8px;bottom:8px;width:30px;height:30px;border-radius:50%;background:rgba(16,40,26,.82);color:#fff;display:flex;align-items:center;justify-content:center}.dn-pk .pg b{display:block;margin-top:8px;font-size:14px;line-height:1.3;color:#1d4a2a}'+
/* desplegables (se vuelven a cerrar) */
'.dn-pk details{border-top:1px solid #edf0e8}.dn-pk .sec>details:first-of-type{border-top:0}.dn-pk summary{list-style:none;cursor:pointer;position:relative;padding:14px 38px 14px 0;font-weight:800;font-size:16px;color:#16261b}.dn-pk summary::-webkit-details-marker{display:none}'+
'.dn-pk summary:after{content:"+";position:absolute;right:0;top:11px;width:26px;height:26px;border-radius:50%;background:#edf3e6;color:#3f7d3a;font:900 18px/26px Archivo,Arial,sans-serif;text-align:center}.dn-pk details[open] summary:after{content:"–";background:#1d4a2a;color:#fff}'+
'.dn-pk .sec>details p{margin:0;padding:0 0 14px;font-size:15px;color:#2b3a2e}.dn-pk details p a{color:#1d4a2a!important;font-weight:800}'+
/* quién los hace */
'.dn-pk .au{display:flex;gap:14px;align-items:center;margin:4px 0 14px}.dn-pk .au img{flex:0 0 88px;width:88px;height:88px;border-radius:50%;object-fit:cover;object-position:50% 22%;border:3px solid #edf3e6}.dn-pk .au b{display:block;font:900 20px/1.15 Archivo,Arial,sans-serif;color:#1d4a2a}.dn-pk .au small{display:block;margin-top:3px;font-size:13.5px;color:#53624f;font-weight:700}'+
'.dn-lp.dn-pk .qt{margin:14px 0 0;padding:14px 16px;border-radius:14px;background:#fbf8f1;border:1px solid #e4e1d7;font:700 25px/1.15 Caveat,"Segoe Script",cursive!important;color:#1d4a2a}.dn-pk .qt small{display:block;margin-top:6px;font:700 13px/1.3 Figtree,Arial,sans-serif;color:#8a978a}'+
/* cuántos tienen el Botiquín */
'.dn-pk .sp{margin:0 0 16px;padding:22px 18px;border-radius:18px;background:#fbf0d4;text-align:center}.dn-pk .sp>b{display:block;font:900 44px/1 Archivo,Arial,sans-serif;color:#1d4a2a;letter-spacing:-.02em}.dn-lp.dn-pk .sp>strong{display:block;margin:6px 0 4px;font:800 18px/1.2 Archivo,Arial,sans-serif!important;color:#10281a}.dn-pk .sp p{margin:0;color:#4a3d18;font-size:14.5px}'+
/* así de simple */
'.dn-pk .pso{display:grid;gap:9px;margin:16px 0 0;padding:14px 16px;border-radius:14px;background:#fbf8f1;border:1px solid #e4e1d7}.dn-pk .pso>b{font:800 15px/1.2 Archivo,Arial,sans-serif;color:#1d4a2a}.dn-pk .pso>p{display:flex;gap:10px;align-items:center;margin:0;font-size:14.5px;line-height:1.35;color:#2b3a2e}'+
'.dn-pk .pso>p>i{flex:0 0 26px;width:26px;height:26px;border-radius:50%;background:#1d4a2a;color:#fff;font:900 13px/26px Archivo,Arial,sans-serif;text-align:center;font-style:normal}'+
/* cierre */
'.dn-pk .fin{background:#1d4a2a;color:#fff;border-radius:22px;padding:24px 18px;margin:0 0 6px;text-align:center}.dn-pk .fin h2{color:#fff;text-align:center!important}.dn-pk .fin p{color:#d5e4cc}.dn-pk .fin .lg{margin:12px 0 0;font-size:13px;color:#b8cbb0}'+
'.dn-pk .fin a.wa{display:inline-block;margin:14px 0 0;color:#fff!important;font-weight:800;font-size:14.5px;text-decoration:underline!important;text-underline-offset:3px}'+
/* ampliar página */
'.pk-lb{position:fixed;left:0;top:0;right:0;bottom:0;z-index:100000;background:rgba(10,20,14,.92);display:flex;align-items:center;justify-content:center;padding:66px 12px 80px}.pk-lb img{max-width:100%;max-height:100%;border-radius:8px;background:#fff;box-shadow:0 20px 50px rgba(0,0,0,.5)}'+
'.pk-lb button{position:absolute;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#10281a;font:900 20px/44px Arial,sans-serif;text-align:center;cursor:pointer;padding:0}.pk-lb .x{right:14px;top:10px;background:#fff}.pk-lb .pv{left:50%;bottom:18px;margin-left:-62px}.pk-lb .nx{left:50%;bottom:18px;margin-left:18px}'+
'.pk-lb .ct{position:absolute;left:60px;right:60px;top:22px;color:#fff;font:700 13.5px/1.3 Figtree,Arial,sans-serif;text-align:center}'+
'@media(min-width:768px){.dn-pk .sec{padding:28px 30px}.dn-pk .hero,.dn-pk .fin{padding:32px 30px}.dn-pk .hero .gr{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:24px;align-items:center}.dn-pk .fan{margin:0;height:236px}.dn-pk .fan img{width:108px;height:162px;margin-left:-54px}.dn-pk .hero h2{font-size:36px!important}'+
'.dn-pk .tk .gr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);grid-template-rows:auto auto 1fr;grid-template-areas:"h t" "s t" "g t";gap:0 28px;align-items:start}.dn-pk .tk .hd{grid-area:h}.dn-pk .tk .tic{grid-area:t;margin-top:0}.dn-pk .tk .sv{grid-area:s;margin-top:4px}.dn-pk .tk .gf{grid-area:g}'+
'.dn-pk .bks{grid-template-columns:1fr 1fr}.dn-pk .bk:first-child{grid-column:1/-1;grid-template-columns:110px minmax(0,1fr)}.dn-pk .bk:first-child .cv{width:110px;height:165px}'+
'.dn-pk .two{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}.dn-pk .pg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));overflow:visible;margin:4px 0 0;padding:4px 0 8px}.dn-pk .pg button{max-width:none}.dn-pk .pg button:hover em{border-color:#3f7d3a}'+
'.dn-pk .cta.w{max-width:380px;margin-left:auto;margin-right:auto}}'+
'@media(prefers-reduced-motion:reduce){.dn-pk .fan img{transition:none}}';
d.head.appendChild(st);
/* franja de confianza: el envío pasa a ser "5 libros en PDF" */
var pt=d.getElementById('dn-pt');if(pt)[].some.call(pt.children,function(r){var b=r.querySelector('b');if(!b||!/env[ií]os/i.test(b.textContent))return false;var i=r.querySelector('i');if(i)i.innerHTML=IC.pdf;b.textContent='5 libros digitales en PDF';var s=r.querySelector('small');if(s)s.textContent='Te los enviamos por mail o WhatsApp al confirmar el pago.';return true});
var P=num((d.getElementById('price_display')||{}).textContent),C=num((d.getElementById('compare_price_display')||{}).textContent),PS=P?$(P):'';
var CT=function(w,t){return'<button type="button" class="cta'+(w?' w':'')+'" data-pk="buy"><span>'+(t||'Comprar ahora'+(PS?' · '+PS:''))+'</span><i>'+IC.flecha+'</i></button>'};
var PG=[['indice','El índice completo'],['preparacion','Las formas de preparación'],['capitulo','Cada molestia, explicada'],['plantas','Cada planta, con uso y precaución']];
var FQ=[['¿Cómo los recibo?','Son libros digitales en PDF. Después de confirmar el pago te enviamos los 5 por mail o WhatsApp. Si tenés alguna duda, <a href="'+E(WA)+'" target="_blank" rel="noopener">escribinos por WhatsApp</a>.'],
['¿Llega algo por correo?','No: son digitales, así que no hay envío ni costo de envío.'],
['¿Dónde los puedo leer?','En el celular, la compu o la tablet. Como son PDF, también los podés imprimir.'],
['¿Necesito saber del tema?','No. Están explicados en simple: el Botiquín arranca contando qué es la fitoterapia y cómo preparar cada hierba, y Fermentos Caseros, qué es fermentar y por qué funciona.'],
['¿Puedo comprar un solo libro?','Sí, cada uno se vende por separado. Los 5 juntos suman <b data-pk="sum"></b>; en el pack te salen <b data-pk="p"></b>. <a href="/educativo/">Ver los libros por separado →</a>'],
['¿Sirve para regalar?','Sí, es un regalo distinto para alguien que ama lo natural. Si tenés dudas sobre cómo hacérselo llegar, <a href="'+E(WA)+'" target="_blank" rel="noopener">escribinos por WhatsApp</a>.'],
['¿Reemplazan la consulta médica?','No. Son libros informativos para conocer y usar mejor las plantas y los alimentos. Si estás embarazada o en lactancia, tomás medicación o un síntoma sigue, consultá con tu médico.'],
['¿Cómo pago?','Con los medios de pago de la tienda: los ves al finalizar la compra.']];
var FAN=['keto','esta','boti','ferm','adap'];
var h=
/* 1. portada */
'<div class="hero"><div class="gr"><div><span class="kk">Pack digital · 5 libros en PDF</span><h2>Los 5 libros de Naturalmente, <b>en un solo pack</b></h2>'+
'<p>Qué hierba usar y cómo prepararla, plantas para cada estación, fermentos caseros, hongos y plantas adaptógenas, y keto con hierbas. En PDF, para tener siempre a mano en el celular.</p></div>'+
'<div class="fan" aria-hidden="true">'+FAN.map(function(k){return'<img src="'+cv(BK[k])+'" alt="" width="480" height="720" loading="lazy">'}).join('')+'<b class="stk" data-sv><em>Ahorrás</em><i data-pk="ah"></i></b></div></div>'+
'<div class="sts"><b>5<small>libros</small></b><b>+230<small>páginas</small></b><b data-sv><i data-pk="pct"></i><small>de ahorro</small></b><b>PDF<small>en tu celular</small></b></div>'+CT(1)+
'<p class="so"><i>'+IC.hoja+'</i>Incluye el Botiquín Herbal, que ya tienen más de 6.000 personas</p></div>'+
/* 2. para quién */
'<div class="sec"><span class="kk">Para quién es</span><h2>Para los que eligen lo natural</h2><p>Si te interesan las plantas, la fitoterapia y lo casero, este pack te ordena todo en un solo lugar.</p><ul class="ck">'+
['Te interesan las hierbas y querés saber cuál usar, cómo prepararla y cuándo no.','Querés tener a mano qué plantas se usan en cada estación del año.','Te dan ganas de hacer tus propios fermentos, sin miedo a que salgan mal.','Ves hongos y adaptógenos por todos lados y querés entender qué son antes de comprarlos.','Querés empezar keto con lo básico bien claro.','Buscás un regalo distinto para alguien que ama lo natural.'].map(function(t){return'<li><i>'+IC.ok+'</i>'+E(t)+'</li>'}).join('')+'</ul></div>'+
/* 3. los 5 libros */
'<div class="sec"><span class="kk">Qué trae cada libro</span><h2>Los 5 libros, uno por uno</h2><p>Cada uno con su tema, explicado en simple y con lo justo para llevarlo a la práctica.</p><div class="bks">'+
L.map(function(b){return'<article class="bk">'+(b.bd?'<b class="bd">'+E(b.bd)+'</b>':'')+'<img class="cv" src="'+cv(b)+'" alt="'+E(b.t)+', libro digital" width="480" height="720" loading="lazy"><div><em>'+E(b.tg)+'</em><h3>'+E(b.t)+'</h3><p>'+E(b.h)+'</p></div><div class="ch">'+b.ch.map(function(c){return'<i>'+E(c)+'</i>'}).join('')+'</div>'+
'<details><summary>Ver qué trae</summary><ul>'+b.li.map(function(x){return'<li>'+E(x)+'</li>'}).join('')+'</ul></details></article>'}).join('')+'</div></div>'+
/* 4. muestra por dentro */
'<div class="sec"><span class="kk">Una muestra</span><h2>Mirá cómo es por dentro</h2><p>Páginas reales del Botiquín Herbal, el más vendido del pack. Tocá una para verla en grande.</p><div class="pg">'+
PG.map(function(x){return'<button type="button" data-pk="pg" data-f="'+x[0]+'"><em><img src="'+I+x[0]+'-s.webp" alt="Página del Botiquín Herbal: '+E(x[1])+'" width="560" height="786" loading="lazy"><i>'+IC.lupa+'</i></em><b>'+E(x[1])+'</b></button>'}).join('')+'</div>'+CT(1)+'</div>'+
/* 5. quién los hace */
'<div class="sec"><span class="kk">Quién los hace</span><div class="au"><img src="'+I+'diego.webp" alt="Diego Montauti" width="400" height="486" loading="lazy"><div><b>Diego Montauti</b><small>Fundador de Dietéticas Naturalmente · autor del Botiquín Herbal</small></div></div>'+
'<p>Los 5 libros son de Dietéticas Naturalmente, que hoy tiene varias sucursales, hace miles de envíos a todo el país por mes y reúne una comunidad de más de un millón de seguidores.</p>'+
'<p>El Botiquín Herbal lo escribió Diego con lo que aprendió en años respondiendo consultas en nuestras sucursales y en las redes. Fitoterapia Estacional y Fermentos Caseros tienen ilustraciones originales, dibujadas especialmente para cada libro.</p>'+
'<div class="qt">«No pretendemos dar recetas mágicas, sino abrir caminos.»<small>Del Botiquín Herbal</small></div></div>'+
/* 6. cuántos tienen el Botiquín */
'<div class="sp"><b>+6.000</b><strong>personas ya tienen el Botiquín Herbal</strong><p>El libro más vendido del pack, entre la web, nuestras sucursales y WhatsApp.</p></div>'+
/* 7. la cuenta (oferta): precio de cada libro en la tienda contra el pack */
'<div class="sec tk" id="dn-pk-of"><div class="gr" data-sv><div class="hd"><span class="kk">Hacé la cuenta</span><h2>Por separado suman <em data-pk="sum"></em>. En el pack, <b data-pk="p"></b>.</h2><p>Los mismos 5 libros, con el precio de cada uno en la tienda.</p></div>'+
'<div class="tic">'+L.map(function(b){return'<p class="r"><img src="'+cv(b)+'" alt="" width="480" height="720" loading="lazy"><span>'+E(b.t)+'</span><b data-pkb="'+b.k+'"></b></p>'}).join('')+
'<p class="t"><span>Por separado</span><b><s data-pk="sum"></s></b></p><p class="t pk"><span>Pack 5 libros</span><b data-pk="p"></b></p></div>'+
'<div class="sv"><b>Ahorrás <i data-pk="ah"></i></b><small>Cada libro te sale <i data-pk="per"></i></small></div>'+
'<p class="gf" style="display:none"><i>'+IC.hoja+'</i>Es como pagar los otros 4 y llevarte el Botiquín Herbal gratis.</p></div>'+CT(1)+
'<div class="pso"><b>Así de simple</b><p><i>1</i>Comprás acá, con los medios de pago de la tienda.</p><p><i>2</i>Te enviamos los 5 libros en PDF por mail o WhatsApp.</p><p><i>3</i>Los leés en el celular, la compu o la tablet.</p></div></div>'+
/* 8. preguntas */
'<div class="sec"><span class="kk">Antes de comprar</span><h2>Preguntas frecuentes</h2>'+FQ.map(function(q){return'<details><summary>'+E(q[0])+'</summary><p>'+q[1]+'</p></details>'}).join('')+'</div>'+
/* 9. cierre */
'<div class="fin"><h2>Los 5 libros, siempre a mano</h2><p>5 libros · más de 230 páginas · PDF</p>'+CT(1)+'<a class="wa" href="'+E(WA)+'" target="_blank" rel="noopener">¿Tenés dudas? Escribinos por WhatsApp</a><p class="lg">Libros informativos: no reemplazan la consulta médica.</p></div>';
var lp=d.createElement('div');lp.className='dn-lp dn-pk';lp.id='dn-pk';lp.innerHTML=h;at.parentNode.insertBefore(lp,at);
/* precios: pack y "antes" de la ficha; cada libro, de la categoría Libros (misma memoria de la visita que el módulo 32) */
var BP={},K='dnLibP',rd=function(){try{return JSON.parse(sessionStorage.getItem(K))||{}}catch(e){return{}}};
var set=function(k,v){[].forEach.call(lp.querySelectorAll('[data-pk="'+k+'"]'),function(e){e.textContent=v})};
var upd=function(){var n=0,t=0;L.forEach(function(b){if(BP[b.k]){t+=BP[b.k];n++}});var s=n===L.length?t:C,ah=s-P,ok=P>0&&ah>0;lp.classList.toggle('nosv',!ok);
set('p',PS);set('sum',s?$(s):'');set('ah',ok?$(ah):'');set('pct',ok?Math.round(ah/s*100)+'%':'');set('per',P?$(P/L.length):'');
L.forEach(function(b){[].forEach.call(lp.querySelectorAll('[data-pkb="'+b.k+'"]'),function(e){e.textContent=BP[b.k]?$(BP[b.k]):''})});
var g=lp.querySelector('.gf');if(g)g.style.display=ok&&BP.boti&&ah>=BP.boti?'':'none'};
var PC=rd(),miss=0;L.forEach(function(b){var o=PC[b.s];if(o&&o.p)BP[b.k]=num(o.p);else miss=1});upd();
if(miss)(W.__dnIdle||function(f){setTimeout(f,1500)})(function(){(W.__dnGet?W.__dnGet('/educativo/'):fetch('/educativo/').then(function(r){return r.text()})).then(function(t){var M={},f=function(p){return p?String(p).replace(/,00$/,''):''};
[].forEach.call(new DOMParser().parseFromString(t,'text/html').querySelectorAll('[data-variants]'),function(e){try{var a=JSON.parse(e.getAttribute('data-variants'))[0];if(a&&a.product_id&&a.price_short&&!M[a.product_id])M[a.product_id]=a}catch(x){}});
var C2=rd();L.forEach(function(b){var a=M[b.id];if(!a)return;BP[b.k]=a.price_number||num(a.price_short);C2[b.s]={p:f(a.price_short),c:a.compare_at_price_number>a.price_number?f(a.compare_at_price_short):'',a:a.available!==false}});
try{sessionStorage.setItem(K,JSON.stringify(C2))}catch(x){}upd()}).catch(function(){})});
/* el abanico de tapas se abre cuando aparece en pantalla */
var fan=lp.querySelector('.fan'),op=function(){fan.classList.add('on')};if(W.IntersectionObserver){var fo=new IntersectionObserver(function(es){if(es[0].isIntersecting){fo.disconnect();setTimeout(op,120)}},{threshold:.35});fo.observe(fan)}else op();setTimeout(op,9000);
/* comprar: el mismo COMPRAR AHORA de la ficha (si no está, agregar al carrito) */
var busy=null,BB=d.getElementById('dn-buy');
if(BB&&W.MutationObserver)new MutationObserver(function(){if(busy&&!BB.disabled){busy.classList.remove('wk');busy.firstChild.textContent=busy.getAttribute('data-t');busy=null}}).observe(BB,{attributes:true,attributeFilter:['disabled']});
/* ampliar una página del Botiquín: con flechas (y deslizando) para pasar a la siguiente */
var LB=null,CUR=0,shut=function(){if(!LB)return;LB.style.display='none';d.documentElement.style.overflow=''};
var show=function(i){CUR=(i+PG.length)%PG.length;var im=LB.querySelector('img');im.src=I+PG[CUR][0]+'.webp';im.alt='Página del Botiquín Herbal: '+PG[CUR][1];LB.querySelector('.ct').textContent=(CUR+1)+' de '+PG.length+' · '+PG[CUR][1]};
var open=function(i){if(!LB){LB=d.createElement('div');LB.className='pk-lb';LB.setAttribute('role','dialog');LB.setAttribute('aria-modal','true');
LB.innerHTML='<span class="ct"></span><button type="button" class="x" aria-label="Cerrar">✕</button><button type="button" class="pv" aria-label="Página anterior">‹</button><img alt=""><button type="button" class="nx" aria-label="Página siguiente">›</button>';
LB.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.classList.contains('pv'))return show(CUR-1);if(b&&b.classList.contains('nx'))return show(CUR+1);if(e.target===LB||b)shut()});
d.addEventListener('keydown',function(e){if(!LB||LB.style.display==='none')return;if(e.key==='Escape')shut();else if(e.key==='ArrowLeft')show(CUR-1);else if(e.key==='ArrowRight')show(CUR+1)});
var x0=null;LB.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});LB.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>45)show(CUR+(dx<0?1:-1))},{passive:true});d.body.appendChild(LB)}
show(i);LB.style.display='flex';d.documentElement.style.overflow='hidden';LB.querySelector('.x').focus()};
lp.addEventListener('click',function(e){var b=e.target.closest('[data-pk="pg"],[data-pk="buy"]');if(!b)return;var k=b.getAttribute('data-pk');
if(k==='pg'){var f=b.getAttribute('data-f'),n=0;PG.forEach(function(x,j){if(x[0]===f)n=j});open(n);return}
e.preventDefault();if(busy)return;var s=b.firstChild;if(!b.getAttribute('data-t'))b.setAttribute('data-t',s.textContent);
if(BB&&!BB.disabled){busy=b;b.classList.add('wk');s.textContent='Procesando…';BB.click();setTimeout(function(){if(busy===b&&!BB.disabled){b.classList.remove('wk');s.textContent=b.getAttribute('data-t');busy=null}},8000);return}
var a=SP.querySelector('.js-addtocart:not(.js-addtocart-placeholder)');if(a)a.click()});
/* las páginas de muestra se piden apenas la fila aparece (las tapadas a la derecha no se verían al deslizar) */
var row=lp.querySelector('.pg');if(row&&W.IntersectionObserver){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){[].forEach.call(row.querySelectorAll('img'),function(i){i.loading='eager'});io.disconnect()}},{rootMargin:'400px 0px'});io.observe(row)}
}();
