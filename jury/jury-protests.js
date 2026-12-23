'use strict';
(() => {
 const $=id=>document.getElementById(id);
 const lang=()=>document.documentElement.lang==='en'?'en':'es';
 const kinds=['hearing','decision'];
 const captions={
  es:{date:'Fecha',posting:'Hora de publicación',sheet:'Hoja nº',nr:'Nº',panel:'Sala',time:'Hora',class:'Clase',race:'Prueba',from:'De',against:'Contra',witnesses:'Testigos',rules:'Reglas',decision:'Resolución',add:'Añadir fila',reset:'Reiniciar',saved:'Datos guardados en este dispositivo.',storageError:'No se han podido guardar los datos en este dispositivo. No cierres la aplicación.',reset1:'¿Quieres reiniciar este formulario y borrar todos sus datos?',reset2:'¿Confirmas que quieres borrar definitivamente los datos de este formulario?',none:'Introduce al menos una anotación.',loading:'La plantilla está cargando. Inténtalo de nuevo.',attach:'Adjunta el PDF descargado al grupo de WhatsApp.',print:'Abre el PDF descargado y selecciona Imprimir.',failed:'No se ha podido generar el documento.'},
  en:{date:'Date',posting:'Posting Time',sheet:'Sheet Nr',nr:'Nr',panel:'Panel',time:'Time',class:'Class',race:'Race',from:'From',against:'Against',witnesses:'Witnesses',rules:'Rules',decision:'Decision',add:'Add row',reset:'Reset',saved:'Data saved on this device.',storageError:'Data could not be saved on this device. Do not close the app.',reset1:'Reset this form and delete all its data?',reset2:'Confirm permanent deletion of the data in this form?',none:'Enter at least one entry.',loading:'The template is loading. Try again.',attach:'Attach the downloaded PDF to your WhatsApp group.',print:'Open the downloaded PDF and choose Print.',failed:'The document could not be generated.'}
 };
 const label=k=>captions[lang()][k];
 const fields={hearing:['nr','panel','time','class','race','from','against','witnesses','rules'],decision:['nr','class','race','from','against','decision','posting']};
 const timeNow=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
 const dateNow=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
 const blank=kind=>Object.fromEntries(fields[kind].map(k=>[k,'']));
 const make=kind=>({date:dateNow(),posting:timeNow(),sheet:'1',rows:Array.from({length:3},()=>blank(kind))});
 const keys={hearing:'jury-hearing-v1',decision:'jury-decisions-v1'};
 const storageOK={hearing:true,decision:true};
 function restore(kind){
  const fresh=make(kind);
  try{
   const raw=localStorage.getItem(keys[kind]);if(!raw)return fresh;
   const data=JSON.parse(raw);
   if(!data||!Array.isArray(data.rows)||!data.rows.length)throw Error('Invalid stored data');
   for(const k of ['date','posting','sheet'])if(typeof data[k]==='string')fresh[k]=data[k];
   fresh.rows=data.rows.map(r=>Object.fromEntries(fields[kind].map(k=>[k,String(r?.[k]??'')])));
   return fresh;
  }catch{storageOK[kind]=false;return fresh;}
 }
 const model={hearing:restore('hearing'),decision:restore('decision')};
 function storageStatus(kind){const node=$(kind+'-status');node.textContent=label(storageOK[kind]?'saved':'storageError');node.classList.toggle('r42-error',!storageOK[kind]);}
 function persist(kind){try{localStorage.setItem(keys[kind],JSON.stringify(model[kind]));storageOK[kind]=true;}catch{storageOK[kind]=false;}storageStatus(kind);}

 const bg={};
 for(const k of kinds){bg[k]={};for(const l of ['es','en']){const i=new Image();i.src=window.JURY_PROTEST_TEMPLATES[k][l];bg[k][l]=i;}}
 function renderKind(kind){
  const m=model[kind],meta=$(kind+'-meta');meta.replaceChildren();
  for(const key of kind==='hearing'?['date','posting','sheet']:['date','sheet']){
   const lab=document.createElement('label'),span=document.createElement('span'),input=document.createElement('input');
   span.textContent=label(key);input.type=key==='date'?'date':key==='posting'?'time':'number';if(key==='sheet'){input.min='1';input.step='1';}
   input.value=m[key];input.addEventListener('input',()=>{m[key]=input.value;persist(kind);});input.addEventListener('change',()=>{m[key]=input.value;persist(kind);});lab.append(span,input);meta.append(lab);
  }
  const table=$(kind+'-table'),head=table.querySelector('thead'),body=table.querySelector('tbody'),hr=document.createElement('tr');
  for(const k of fields[kind]){const th=document.createElement('th');th.textContent=label(k);th.scope='col';th.dataset.field=k;hr.append(th);}
  head.replaceChildren(hr);body.replaceChildren();
  m.rows.forEach((r,i)=>{
   const tr=document.createElement('tr');
   for(const k of fields[kind]){
    const td=document.createElement('td');td.dataset.label=label(k);td.dataset.field=k;
    const input=document.createElement(['decision','from','against','witnesses','rules'].includes(k)?'textarea':'input');
    if(input.tagName==='TEXTAREA')input.rows=2;else input.type=['time','posting'].includes(k)?'time':'text';
    input.setAttribute('aria-label',label(k)+' '+(i+1));input.value=r[k];input.addEventListener('input',()=>{r[k]=input.value;persist(kind);});input.addEventListener('change',()=>{r[k]=input.value;persist(kind);});
    td.append(input);tr.append(td);
   }body.append(tr);
  });$(kind+'-add').textContent=label('add');$(kind+'-reset').textContent=label('reset');storageStatus(kind);
 }
 function render(){kinds.forEach(renderKind);}
 for(const kind of kinds){
  $(kind+'-add').onclick=()=>{model[kind].rows.push(blank(kind));persist(kind);renderKind(kind);const tr=$(kind+'-table').querySelector('tbody').lastElementChild;tr?.querySelector('input')?.focus();};
  $(kind+'-reset').onclick=()=>{if(confirm(label('reset1'))&&confirm(label('reset2'))){model[kind]=make(kind);persist(kind);renderKind(kind);}};
  for(const action of ['print','save','share'])$(kind+'-'+action).onclick=()=>run(kind,action);
 }
 const W=841.89,H=595.304;
 const layout={
  hearing:{columns:[[53,78],[86,113],[120.7,162.2],[170.4,248.1],[256,276.4],[284.4,411.1],[419.4,538.5],[547.4,666.7],[676,803]],es:{top:191.7,bottom:569.7,dateY:137,sheetX:684,postingX:265},en:{top:160.6,bottom:539.0,dateY:114,sheetX:684,postingX:265}},
  decision:{columns:[[53,78],[86,161.5],[170,190],[198.5,298.5],[306.5,417],[425,715],[723,779]],es:{top:195.2,bottom:537.2,dateY:136,sheetX:670},en:{top:159.5,bottom:501.5,dateY:110.5,sheetX:670}}
 };
 function wrap(g,text,width){
  const lines=[];
  for(const para of String(text??'').split('\n')){
   let line='';
   for(let word of para.split(/\s+/)){
    if(line&&g.measureText(line+' '+word).width<=width){line+=' '+word;continue;}
    if(line){lines.push(line);line='';}
    while(g.measureText(word).width>width&&word.length>1){let i=1;while(i<word.length&&g.measureText(word.slice(0,i+1)).width<=width)i++;lines.push(word.slice(0,i));word=word.slice(i);}
    line=word;
   }lines.push(line);
  }return lines;
 }
 function rowLayout(kind,r,g){
  const columns=layout[kind].columns, cells=fields[kind].map((k,i)=>{
   const [x,x2]=columns[i],width=x2-x-5;
   if(k==='time'||k==='posting')return {parts:r[k].split(':'),lines:[],size:10};
   let size=10.5;for(;size>7.5;size-=.25){g.font=size+'px Arial';if(String(r[k]).split(/\s+/).every(w=>g.measureText(w).width<=width))break;}
   g.font=size+'px Arial';return {lines:wrap(g,r[k],width),size};
  });
  return {cells,height:Math.max(20.3,Math.max(...cells.map(c=>c.lines.length))*12.3+6)};
 }
 function paginate(kind,rows,g,l){
  const p=layout[kind][l],capacity=p.bottom-p.top,pages=[];let current=[],height=0;
  for(const r of rows){
   const item=rowLayout(kind,r,g);
   if(item.height>capacity){
    // Split very long text over consecutive rows, retaining each column's data.
    const max=Math.floor((capacity-6)/12.3);
    const n=Math.max(...item.cells.map(c=>Math.ceil(c.lines.length/max)),1);
    for(let i=0;i<n;i++){
     if(current.length){pages.push(current);current=[];height=0;}
     const cells=item.cells.map(c=>({...c,parts:i?[]:c.parts,lines:c.lines.slice(i*max,(i+1)*max)}));
     pages.push([{cells,height:Math.max(20.3,Math.max(...cells.map(c=>c.lines.length))*12.3+6)}]);
    }continue;
   }
   if(current.length&&height+item.height>capacity){pages.push(current);current=[];height=0;}
   current.push(item);height+=item.height;
  }if(current.length)pages.push(current);return pages;
 }
 function drawReport(kind){
  const l=lang(),m=model[kind],image=bg[kind][l],p=layout[kind][l],columns=layout[kind].columns;
  if(!image.complete||!image.naturalWidth)throw Error(label('loading'));
  const rows=m.rows.filter(r=>fields[kind].some(k=>r[k].trim()));if(!rows.length)throw Error(label('none'));
  const g=document.createElement('canvas').getContext('2d'),pages=paginate(kind,rows,g,l);
  const start=Math.max(1,Math.floor(Number(m.sheet)||1));
  return pages.map((rows,i)=>{
   const c=document.createElement('canvas');c.width=Math.round(W*2.7);c.height=Math.round(H*2.7);
   const g=c.getContext('2d');g.scale(c.width/W,c.height/H);g.fillStyle='white';g.fillRect(0,0,W,H);g.drawImage(image,0,0,W,H);
   // Exact original titles, labels and heading lines; replace the body including the example row.
   g.fillStyle='white';g.fillRect(51,p.top-.6,755,H-p.top+.6);
   g.fillStyle='#111';g.font='12px Arial';
   const [year='',month='',day='']=m.date.split('-');
   g.fillText(day,61,p.dateY,43);g.fillText(month,110,p.dateY,35);g.fillText(year,153,p.dateY,40);
   g.fillText(String(start+i),p.sheetX,p.dateY,108);
   if(kind==='hearing')g.fillText(m.posting,p.postingX,p.dateY,99);
   let y=p.top;g.strokeStyle='#111';g.lineWidth=.55;
   const draw=(row,h)=>{
    for(let j=0;j<columns.length;j++){
     const [a,b]=columns[j],key=fields[kind][j];
     g.beginPath();g.moveTo(a,y);g.lineTo(a,y+h-3.5);g.lineTo(b,y+h-3.5);g.stroke();
     if(key==='time'||key==='posting'){
      const mid=(a+b)/2;g.beginPath();g.moveTo(mid,y);g.lineTo(mid,y+h-3.5);g.stroke();
      if(row){g.font='10px Arial';g.fillText(row.cells[j].parts?.[0]||'',a+2,y+11,mid-a-4);g.fillText(row.cells[j].parts?.[1]||'',mid+2,y+11,b-mid-4);}
     }else if(row){const cell=row.cells[j];g.font=cell.size+'px Arial';cell.lines.forEach((text,k)=>g.fillText(text,a+2.5,y+11+12.3*k));}
    }y+=h;
   };
   for(const row of rows)draw(row,row.height);while(y+20.3<=p.bottom+.5)draw(null,20.3);
   return c;
  });
 }
 function file(kind,pages){const source=window.Rule42.makePDF(pages);return new File([source],(kind==='hearing'?(lang()==='es'?'Programa-Audiencias':'Hearing-Schedule'):(lang()==='es'?'Resoluciones':'Decisions'))+'-'+(model[kind].date||dateNow())+'.pdf',{type:'application/pdf'});}
 function download(f){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);}
 function handoff(f,print){const fallback=()=>{download(f);alert(label(print?'print':'attach'));};if(navigator.canShare?.({files:[f]})){try{navigator.share({files:[f]}).catch(e=>{if(e.name!=='AbortError')fallback();});}catch{fallback();}}else fallback();}
 const mobile=()=>/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 function run(kind,action){try{const pages=drawReport(kind);
  if(action==='print'&&!mobile()){
   $('r42-print-area').replaceChildren(...pages);const style=document.createElement('style');style.id='r42-print-style';style.textContent='@media print {@page { size:A4 landscape; margin:0 }}';document.head.append(style);document.body.classList.add('r42-printing');window.print();
  }else{const f=file(kind,pages);action==='save'?download(f):handoff(f,action==='print');}
 }catch(e){alert(e.message||label('failed'));}}
 window.JuryProtests={render,drawReport,file,model,fields,paginate};
})();
