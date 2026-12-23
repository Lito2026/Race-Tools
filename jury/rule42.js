'use strict';
(() => {
 const $=id=>document.getElementById(id);
 const KEY='jury-rule42-v1', fields=['class','sail','race','leg','rule','action','note'];
 const blank=()=>Object.fromEntries(fields.map(k=>[k,'']));
 const empty=()=>({rows:[blank(),blank(),blank()],area:'',name:'',signature:''});
 const labels={
  es:{headers:['Clase / Class','Nº Vela / Sail #','Pen Nº','Prueba / Race','Tramo / Leg','Regla / Rule/s','Acción / Action','Note'],hint:'Introduce el número de vela en MAYÚSCULAS, con un espacio entre país y número (ESP 254874). Los números repetidos aparecen en rojo. Pen Nº se calcula automáticamente.',area:'Área',name:'Nombre',signature:'Firma',add:'Añadir fila',reset:'Reiniciar',print:'Imprimir',save:'Guardar en PDF',share:'Compartir PDF por WhatsApp',saved:'Anotaciones guardadas en este dispositivo.',storageError:'No se han podido guardar las anotaciones en este dispositivo. No cierres la aplicación.',reset1:'¿Quieres reiniciar todas las anotaciones y los datos del informe?',reset2:'¿Confirmas que quieres borrar definitivamente todas las anotaciones?',none:'No hay anotaciones con número de vela.',missing:'Hay filas con datos pero sin número de vela. Completa el número de vela antes de publicar.',ready:'La plantilla está cargando. Inténtalo de nuevo en unos segundos.',download:'Adjunta el PDF descargado al grupo de WhatsApp.',printFallback:'Abre el PDF descargado y selecciona Imprimir.',failed:'No se ha podido generar el informe.'},
  en:{headers:['Class','Sail #','Pen Nº','Race','Leg','Rule/s','Action','Note'],hint:'Enter sail numbers in UPPERCASE, with a space between the country and number (ENG 253489). Repeated numbers are highlighted in red. Pen Nº is calculated automatically.',area:'Area',name:'Name',signature:'Signature',add:'Add row',reset:'Reset',print:'Print',save:'Save as PDF',share:'Share PDF via WhatsApp',saved:'Annotations saved on this device.',storageError:'Annotations could not be saved on this device. Do not close the app.',reset1:'Reset all annotations and report details?',reset2:'Confirm permanent deletion of all annotations?',none:'There are no annotations with a sail number.',missing:'Some rows contain data but no sail number. Complete the sail number before publishing.',ready:'The template is loading. Try again in a few seconds.',download:'Attach the downloaded PDF to your WhatsApp group.',printFallback:'Open the downloaded PDF and choose Print.',failed:'The report could not be generated.'}
 };
 const lang=()=>document.documentElement.lang==='en'?'en':'es';
 const t=k=>labels[lang()][k];
 let model=empty(),storageOK=true;
 try { const raw=localStorage.getItem(KEY); if(raw){const parsed=JSON.parse(raw); if(Array.isArray(parsed.rows)&&parsed.rows.length){model={...empty(),...parsed,rows:parsed.rows.map(r=>Object.fromEntries(fields.map(k=>[k,String(r[k]??'')])))};}} } catch {storageOK=false;}
 const uppercase=v=>String(v??'').toUpperCase();
 const upperFields=['area','name','signature'];
 // Preserve the V4 storage key and normalize previously saved entries.
 if(storageOK){
  let changed=false;
  for(const k of upperFields){const val=uppercase(model[k]);if(val!==model[k]){model[k]=val;changed=true;}}
  for(const row of model.rows)for(const k of ['class','sail']){const val=uppercase(row[k]);if(val!==row[k]){row[k]=val;changed=true;}}
  if(changed)try{localStorage.setItem(KEY,JSON.stringify(model));}catch{storageOK=false;}
 }
 function uppercaseInput(node){
  const before=node.value, start=node.selectionStart, end=node.selectionEnd;
  const after=uppercase(before);
  if(before!==after){node.value=after;try{if(start!==null&&end!==null)node.setSelectionRange(uppercase(before.slice(0,start)).length,uppercase(before.slice(0,end)).length);}catch{}}
  return node.value;
 }
 const norm=v=>String(v||'').trim().replace(/\s+/g,' ').toUpperCase();
 function countRows(rows) {
  const count=new Map(),total=new Map();
  for(const row of rows){const key=norm(row.sail);if(key)total.set(key,(total.get(key)||0)+1);}
  return rows.map(row=>{const key=norm(row.sail);if(!key)return {...row,pen:0,duplicate:false};const n=(count.get(key)||0)+1;count.set(key,n);return {...row,sail:key,pen:n,duplicate:total.get(key)>1};});
 }
 function persist(){try{localStorage.setItem(KEY,JSON.stringify(model));storageOK=true;}catch{storageOK=false;}status();}
 function status(){$('r42-status').textContent=t(storageOK?'saved':'storageError');$('r42-status').classList.toggle('r42-error',!storageOK);}
 function updateCounts(){
  const calculated=countRows(model.rows);
  $('r42-body').querySelectorAll('tr').forEach((tr,i)=>{
   const p=calculated[i];tr.querySelector('.r42-pen').textContent=p.pen||'';
   tr.querySelector('[data-field="sail"]').classList.toggle('duplicate',p.duplicate);
  });
 }
 function render(){
  const l=lang(), opts=window.R42_OPTIONS[l], names=t('headers');
  $('r42-hint').textContent=t('hint');
  for(const k of ['area','name','signature']){$('r42-'+k+'-label').textContent=t(k);$('r42-'+k).value=model[k]||'';}
  for(const k of ['add','reset','print','save','share'])$('r42-'+k).textContent=t(k);
  const head=document.createElement('tr');
  for(const name of names){const th=document.createElement('th');th.scope='col';th.textContent=name;head.append(th);}
  $('r42-head').replaceChildren(head);const tbody=$('r42-body');tbody.replaceChildren();
  const order=['class','sail','pen','race','leg','rule','action','note'];
  model.rows.forEach((row,i)=>{
   const tr=document.createElement('tr');
   order.forEach((key,j)=>{
    const td=document.createElement('td');td.dataset.label=names[j];
    if(key==='pen'){const n=document.createElement('output');n.className='r42-pen';td.append(n);}
    else {
     const node=document.createElement(opts[key]?'select':'input');node.dataset.field=key;node.setAttribute('aria-label',names[j]+' '+(i+1));
     if(opts[key]){const opt=document.createElement('option');opt.value='';opt.textContent='—';node.append(opt);
      const values=opts[key].includes(row[key])||!row[key]?opts[key]:[...opts[key],row[key]];
      values.forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;node.append(o);});}
     else {node.type='text';node.maxLength=key==='sail'?32:60;if(key==='class'||key==='sail'){node.autocapitalize='characters';node.spellcheck=false;}}
     node.value=row[key];const changed=()=>{if(key==='class'||key==='sail')uppercaseInput(node); row[key]=node.value;persist();updateCounts();};node.addEventListener('input',changed);if(opts[key])node.addEventListener('change',changed);
     if(key==='sail')node.addEventListener('blur',()=>{node.value=norm(node.value);row[key]=node.value;persist();updateCounts();});
     td.append(node);
    }
    tr.append(td);
   });
   tbody.append(tr);
  });updateCounts();status();
 }
 for(const k of upperFields){const node=$('r42-'+k);node.autocapitalize='characters';node.spellcheck=false;node.addEventListener('input',()=>{model[k]=uppercaseInput(node);persist();});}
 $('r42-add').onclick=()=>{model.rows.push(blank());persist();render();const list=$('r42-body').querySelectorAll('tr');list[list.length-1].querySelector('input').focus();};
 $('r42-reset').onclick=()=>{if(confirm(t('reset1'))&&confirm(t('reset2'))){model=empty();persist();render();}};
 const backgrounds={};
 for(const l of ['es','en']){const image=new Image();image.src=window.R42_TEMPLATES[l];backgrounds[l]=image;}
 const W=841.89,H=595.304,RES=2.7;
 const columns=[[81.6,145.5],[153.5,191.5],[191.5,266],[274,464.5],[486.5,535.5],[535.5,592],[592,640.7],[640.7,684.3],[684.3,732.8],[732.8,781.5]];
 function wrap(g,text,width){
  const result=[];
  for(const paragraph of String(text||'').split('\n')){
   if(!paragraph){result.push('');continue;}let line='';
   for(let word of paragraph.split(/\s+/)){
    if(line&&g.measureText(line+' '+word).width<=width){line+=' '+word;continue;}
    if(line){result.push(line);line='';}
    while(g.measureText(word).width>width&&word.length>1){let i=1;while(i<word.length&&g.measureText(word.slice(0,i+1)).width<=width)i++;result.push(word.slice(0,i));word=word.slice(i);}
    line=word;
   }result.push(line);
  }return result;
 }
 function rowCells(row,overflow){
  const a=[row.class,row.race,row.sail,row.leg,'','','','','',''];
  const index=overflow?8:4+(row.pen-1)*2;
  a[index]=[row.action,row.note].filter(Boolean).join('\n');a[index+1]=row.rule;return a;
 }
 function pagination(rows,g){
  const buckets=new Map([[0,[]]]);
  for(const row of rows){const k=row.pen<=3?0:row.pen;if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(row);}
  const pages=[];g.font='8.5px Arial';
  for(const [overflow,list] of buckets){if(!list.length)continue;
   let current=[],height=0;
   for(const r of list){const lines=rowCells(r,overflow).map((text,j)=>{
     const width=columns[j][1]-columns[j][0]-5;
     let size=8.5;
     // Keep whole words where possible in the narrow interpretation cells.
     for(;size>6.5;size-=.25){g.font=size+'px Arial';if(String(text).split(/\s+/).every(word=>g.measureText(word).width<=width))break;}
     g.font=size+'px Arial';return {words:wrap(g,text,width),size};
    });
    const h=Math.max(22.65,Math.max(...lines.map(a=>a.words.length))*10.3+6);
    if(current.length&&height+h>311){pages.push({overflow,rows:current});current=[];height=0;}
    current.push({lines,height:h});height+=h;
   }if(current.length)pages.push({overflow,rows:current});
  }return pages;
 }
 function drawReport(now=new Date()){
  const l=lang();const background=backgrounds[l];if(!background.complete||!background.naturalWidth)throw Error(t('ready'));
  if(model.rows.some(r=>!norm(r.sail)&&fields.some(k=>k!=='sail'&&r[k].trim())))throw Error(t('missing'));
  const all=countRows(model.rows).filter(r=>r.pen);if(!all.length)throw Error(t('none'));
  const measure=document.createElement('canvas').getContext('2d');const sheets=pagination(all,measure);
  const delta=l==='en'?2.7:0;
  const dd=String(now.getDate()).padStart(2,'0'),mm=String(now.getMonth()+1).padStart(2,'0'),year=String(now.getFullYear());
  const hh=String(now.getHours()).padStart(2,'0'),min=String(now.getMinutes()).padStart(2,'0');
  return sheets.map((sheet,i)=>{
   const c=document.createElement('canvas');c.width=Math.round(W*RES);c.height=Math.round(H*RES);const g=c.getContext('2d');g.scale(c.width/W,c.height/H);g.fillStyle='white';g.fillRect(0,0,W,H);g.drawImage(background,0,0,W,H);
   g.fillStyle='#111';g.font='10px Arial';g.textAlign='left';
   g.fillText(dd,108,102+delta,40);g.fillText(mm,157,102+delta,37);g.fillText(year,200,102+delta,27);
   g.fillText(model.area,263,102+delta,87);g.fillText(String(i+1)+(sheets.length>1?' / '+sheets.length:''),468,102+delta,137);
   g.fillText(hh,106,522+delta,40);g.fillText(min,153,522+delta,39);
   g.fillText(model.name,214,522+delta,324);g.fillText(model.signature,561,513+delta,184);
   const top=155.3+delta,bottom=468.4+delta;
   // Retain original template header/footer; redraw only table body to give long notes sufficient space.
   g.fillStyle='white';g.fillRect(79,top-.9,704,bottom-top+1.5);
   if(sheet.overflow){g.fillRect(685,138+delta,47,17);g.fillStyle='#111';g.font='8px Arial';g.fillText(l==='es'?sheet.overflow+'º':sheet.overflow+'th',688,147+delta);}
   g.lineWidth=.55;g.strokeStyle='#111';g.fillStyle='#111';g.font='8.5px Arial';
   let y=top;
   function drawRow(lines,h){for(let j=0;j<columns.length;j++){const [x,x2]=columns[j];g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-3.5);g.lineTo(x2,y+h-3.5);g.stroke();if(lines){g.font=lines[j].size+'px Arial';for(let k=0;k<lines[j].words.length;k++)g.fillText(lines[j].words[k],x+2.5,y+9.3+k*10.3);}}y+=h;}
   for(const row of sheet.rows)drawRow(row.lines,row.height);
   while(y+22.65<=bottom+.5)drawRow(null,22.65);
   return c;
  });
 }
 function makePDF(canvases){
  const enc=new TextEncoder(),chunks=[],offsets=[0];let pos=0;const put=s=>{const b=typeof s==='string'?enc.encode(s):s;chunks.push(b);pos+=b.length;};const obj=(i,s)=>{offsets[i]=pos;put(i+' 0 obj\n'+s+'\nendobj\n');};
  put('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Count '+canvases.length+' /Kids ['+canvases.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
  canvases.forEach((c,i)=>{const n=3+i*3;obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /XObject << /Im0 '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>');
   const bytes=Uint8Array.from(atob(c.toDataURL('image/jpeg',.98).split(',')[1]),x=>x.charCodeAt(0));
   offsets[n+1]=pos;put((n+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+c.width+' /Height '+c.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n');put(bytes);put('\nendstream\nendobj\n');
   const s='q '+W+' 0 0 '+H+' 0 0 cm /Im0 Do Q\n';obj(n+2,'<< /Length '+s.length+' >>\nstream\n'+s+'endstream');
  });const x=pos;put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');offsets.slice(1).forEach(o=>put(String(o).padStart(10,'0')+' 00000 n \n'));put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF');
  const d=new Date();const date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  return new File(chunks,(lang()==='es'?'Informe-RRV-42-':'RRS-42-Report-')+date+'.pdf',{type:'application/pdf'});
 }
 function download(f){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);}
 function handoff(f,print=false){const fallback=()=>{download(f);alert(t(print?'printFallback':'download'));};if(navigator.canShare?.({files:[f]})){try{navigator.share({files:[f]}).catch(e=>{if(e.name!=='AbortError')fallback();});}catch{fallback();}}else fallback();}
 const mobile=()=>/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 function print(canvases){
  if(mobile()){handoff(makePDF(canvases),true);return;}
  const area=$('r42-print-area');area.replaceChildren(...canvases);
  const style=document.createElement('style');style.id='r42-print-style';style.textContent='@media print {@page { size:A4 landscape; margin:0 }}';document.head.append(style);
  document.body.classList.add('r42-printing');
  window.print();
 }
 window.addEventListener('afterprint',()=>{document.body.classList.remove('r42-printing');$('r42-print-style')?.remove();$('r42-print-area').replaceChildren();});
 function run(kind){try{const pages=drawReport();if(kind==='print')print(pages);else {const file=makePDF(pages);kind==='save'?download(file):handoff(file);}}catch(e){alert(e.message||t('failed'));}}
 $('r42-print').onclick=()=>run('print');$('r42-save').onclick=()=>run('save');$('r42-share').onclick=()=>run('share');
 window.Rule42={render,countRows,rowCells,pagination,drawReport,makePDF};
})();
