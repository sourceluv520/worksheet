const $=id=>document.getElementById(id),F='"DFKai-SB","BiauKai","Kaiti TC","STKaiti",serif';
const KEYS=['words','order','m2','pic','q','m5','wrong','rows','cols','free'];
const PICS={上:'🐱',山:'⛰️',水:'💧',火:'🔥',木:'🌳',日:'☀️',月:'🌙',雨:'🌧️',人:'🧍',口:'👄',手:'✋',目:'👁️',耳:'👂',魚:'🐟',鳥:'🐦',馬:'🐴',牛:'🐄',羊:'🐑',花:'🌸',車:'🚗',門:'🚪',書:'📖'};
Object.entries(PICS).forEach(([k,v])=>pic.add(new Option(v+' '+k,v)));
let store={};try{store=JSON.parse(localStorage.ws||'{}')}catch(e){}
const def={words:'',order:'',m2:'auto',pic:'🐱',q:'',m5:'circle',wrong:'下土工',rows:3,cols:4,free:''};
const cfg=c=>({...def,...store[c]});
const save=()=>{try{localStorage.ws=JSON.stringify(store)}catch(e){msg.textContent='儲存空間已滿，設定只保留至關閉頁面。'}};
const list=()=>[...new Set($('chars').value.match(/\p{Script=Han}/gu)||[])];
const data={};
async function strokes(c){if(!data[c]){const local=c==='上'?'data/上.json':`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(c)}.json`;const r=await fetch(local);if(!r.ok)throw Error();data[c]=await r.json()}return data[c]}
function cv(h,w=1200){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#000';x.strokeStyle='#555';x.lineWidth=2;x.textAlign='center';x.textBaseline='middle';return[c,x]}
function text(x,t,a,b,s,max){x.font=s+'px '+F;x.fillText(t,a,b,max)}
function box(x,a,b,s){x.strokeRect(a,b,s,s);x.save();x.setLineDash([5,6]);x.strokeStyle='#aaa';x.beginPath();x.moveTo(a+s/2,b);x.lineTo(a+s/2,b+s);x.moveTo(a,b+s/2);x.lineTo(a+s,b+s/2);x.stroke();x.restore()}
const img=src=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
function shuffle(a,seed){for(let i=a.length-1;i>0;i--){seed=(seed*9301+49297)%233280;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const HEAD=['看一看','圖解字','筆順小教室','寫一寫','圈一圈','作句小天地'];
async function sections(c){
 const o=cfg(c),words=o.words.split(/\s+/).filter(Boolean),out=[],heads=[...HEAD];
 let [a,x]=cv(180);text(x,c,600,95,160);out.push(a);
 [a,x]=cv(220);let q=o.q||(c==='上'?'小貓在哪裏？':'看一看，想一想。');
 if(o.m2==='up'&&o.img){const i=await img(o.img);if(i){const k=Math.min(700/i.width,160/i.height);x.drawImage(i,600-i.width*k/2,0,i.width*k,i.height*k)}}
 else if(o.m2!=='text'){const e=o.m2==='lib'?o.pic:PICS[c];
  if(c==='上'&&o.m2==='auto'){text(x,'🐱',600,50,90);x.strokeRect(500,100,200,60)}
  else if(e)text(x,e,600,85,130);else x.strokeRect(350,5,500,160)}
 text(x,q+(words.length?'　'+words.join('、'):''),600,195,36,1150);out.push(a);
 [a,x]=cv(200);
 try{const d=await strokes(c),n=d.strokes.length;let ord=o.order.split(/[,，\s]+/).map(v=>v-1);
  if(new Set(ord).size!==n||ord.some(v=>!(v>=0&&v<n)))ord=[...Array(n).keys()];
  const per=n>8?Math.ceil(n/2):n,s=Math.min(1160/per,n>per?98:190);
  ord.forEach((_,k)=>{const px=600-per*s/2+(k%per)*s,py=Math.floor(k/per)*s;box(x,px,py,s);x.save();x.translate(px,py);x.scale(s/1024,-s/1024);x.translate(0,-900);
   ord.slice(0,k+1).forEach((j,t)=>{x.fillStyle=t===k?'#000':'#999';x.fill(new Path2D(d.strokes[j]))});
   const[m,l]=d.medians[ord[k]][0];x.fillStyle='#d22';x.beginPath();x.arc(m,l,35,0,7);x.fill();x.restore()})
 }catch(e){text(x,'未能載入筆順（請連線一次，或檢查此字）',600,100,32)}
 out.push(a);
 [a,x]=cv(240);for(let r=0;r<2;r++)for(let i=0;i<8;i++){const px=120+i*120,py=r*120;box(x,px,py,120);if(i<3){x.fillStyle=['#777','#aaa','#ccc'][i];text(x,c,px+60,py+65,100)}}out.push(a);
 [a,x]=cv(200);const m=o.m5;
 if(m==='free'||m==='blank'){heads[4]=m==='free'?'練一練':'填一填';
  const lines=m==='free'?o.free.split('\n').filter(Boolean):words.filter(w=>w.includes(c)).map(w=>w.replaceAll(c,'（　　）'));
  if(!lines.length)lines.push(m==='free'?'請輸入自訂題目':'請先輸入含有此字的詞語');
  lines.slice(0,4).forEach((t,i)=>text(x,t,600,25+i*50,38,1150))}
 else{heads[4]={circle:'圈一圈',color:'填色',tick:'加剔'}[m];
  const R=Math.min(4,Math.max(1,+o.rows||3)),C=Math.min(8,Math.max(3,+o.cols||4)),h=170/R;
  const w=[...o.wrong].filter(v=>v.trim()&&v!==c),N=R*C;
  const cells=shuffle(Array.from({length:N},(_,i)=>i<Math.ceil(N/2)||!w.length?c:w[i%w.length]),c.codePointAt(0));
  text(x,{circle:`請圈出「${c}」字。`,color:`請把「${c}」字的圓圈填色。`,tick:`請在「${c}」字旁的方格加 ✓。`}[m],600,14,28);
  cells.forEach((t,i)=>{const px=600+(i%C-(C-1)/2)*130,py=30+h*(Math.floor(i/C)+.5);text(x,t,px,py,Math.min(52,h*.85));
   if(m==='color'){x.beginPath();x.arc(px,py,h*.48,0,7);x.stroke()}
   if(m==='tick')x.strokeRect(px+32,py-12,24,24)})}
 out.push(a);
 [a,x]=cv(130);text(x,`用「${c}」字寫一句短句。`,600,20,30);[75,125].forEach(y=>{x.beginPath();x.moveTo(40,y);x.lineTo(1160,y);x.stroke()});out.push(a);
 return{imgs:out,heads}}
const NAME='姓名：________________　日期：________________';
async function page(c){const s=await sections(c),[a,x]=cv(1754,1240);text(x,`認識「${c}」`,620,60,56);text(x,NAME,620,125,32);
 let y=165;s.imgs.forEach((im,i)=>{x.textAlign='left';text(x,`${i+1}　${s.heads[i]}`,40,y+22,34);x.fillRect(20,y+44,1200,2);x.drawImage(im,20,y+52);y+=im.height+64});return a}
let turn=0;
async function preview(){const t=++turn,c=cur.value;if(!c){view.textContent='請輸入至少一個中文字。';return}const p=await page(c);if(t===turn)view.replaceChildren(p)}
$('all').onclick=async()=>{const t=++turn,cs=list();if(!cs.length)return;msg.textContent='正在產生預覽…';view.replaceChildren();
 for(let i=0;i<cs.length;i++){const p=await page(cs[i]);if(t!==turn){msg.textContent='';return}view.append(p);if(!i)view.scrollIntoView()}
 msg.textContent=`共 ${cs.length} 頁。`};
function load(){const o=cfg(cur.value);KEYS.forEach(k=>$(k).value=o[k]);preview()}
function chars_(){const keep=cur.value;cur.replaceChildren(...list().map(c=>new Option(c)));if(list().includes(keep))cur.value=keep;load()}
$('chars').oninput=chars_;cur.onchange=load;
KEYS.forEach(k=>$(k).oninput=()=>{(store[cur.value]??={})[k]=$(k).value;save();preview()});
file.onchange=async()=>{const f=file.files[0],c=cur.value;if(!f||!c)return;const u=URL.createObjectURL(f),i=await img(u);URL.revokeObjectURL(u);if(!i){msg.textContent='未能讀取圖片，請改用 JPG 或 PNG。';return}
 const k=Math.min(1,800/i.width),[a]=cv(i.height*k,i.width*k);a.getContext('2d').drawImage(i,0,0,a.width,a.height);
 Object.assign(store[c]??={},{img:a.toDataURL('image/jpeg',.85),m2:'up'});save();load()};
function down(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
$('pdf').onclick=async()=>{const cs=list();if(!cs.length)return;msg.textContent='正在製作 PDF…';
 const enc=new TextEncoder,parts=[],off=[];let len=0;
 const put=v=>{const b=typeof v==='string'?enc.encode(v):v;parts.push(b);len+=b.length};
 const obj=(n,head,stream)=>{off[n]=len;put(`${n} 0 obj\n${head}\n`);if(stream){put('stream\n');put(stream);put('\nendstream\n')}put('endobj\n')};
 put('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');
 obj(2,`<</Type/Pages/Count ${cs.length}/Kids[${cs.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`);
 for(let i=0;i<cs.length;i++){const n=3+i*3,p=await page(cs[i]),j=Uint8Array.from(atob(p.toDataURL('image/jpeg',.92).split(',')[1]),v=>v.charCodeAt(0)),d='q 595 0 0 842 0 0 cm /I Do Q';
  obj(n,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${n+2} 0 R>>>>/Contents ${n+1} 0 R>>`);
  obj(n+1,`<</Length ${d.length}>>`,d);
  obj(n+2,`<</Type/XObject/Subtype/Image/Width 1240/Height 1754/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>`,j)}
 const start=len,N=off.length;put(`xref\n0 ${N}\n0000000000 65535 f \n`);for(let i=1;i<N;i++)put(String(off[i]).padStart(10,'0')+' 00000 n \n');
 put(`trailer\n<</Size ${N}/Root 1 0 R>>\nstartxref\n${start}\n%%EOF`);
 down(new Blob(parts,{type:'application/pdf'}),'認字工作紙.pdf');msg.textContent='PDF 已匯出。'};
$('docx').onclick=async()=>{const cs=list();if(!cs.length)return;msg.textContent='正在製作 Word…';
 const z=new JSZip;let body='',rels='',n=0;
 const P=(t,sz,extra='')=>`<w:p><w:pPr>${extra}<w:spacing w:after="40"/></w:pPr><w:r><w:rPr><w:rFonts w:eastAsia="DFKai-SB"/><w:sz w:val="${sz}"/></w:rPr><w:t>${t}</w:t></w:r></w:p>`;
 for(let k=0;k<cs.length;k++){const s=await sections(cs[k]);body+=P(`認識「${cs[k]}」`,36,(k?'<w:pageBreakBefore/>':'')+'')+P(NAME,22);
  s.imgs.forEach((im,i)=>{n++;const cx=6300000,cy=im.height*5250;z.file(`word/media/${n}.png`,im.toDataURL().split(',')[1],{base64:true});
   rels+=`<Relationship Id="r${n}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${n}.png"/>`;
   body+=P(`${i+1}　${s.heads[i]}`,26)+`<w:p><w:pPr><w:spacing w:after="0"/></w:pPr><w:r><w:drawing><wp:inline><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="s${n}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${n}" name="s${n}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="r${n}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"/></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`})}
 const X='<?xml version="1.0" encoding="UTF-8"?>';
 z.file('[Content_Types].xml',X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
 z.file('_rels/.rels',X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="d" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
 z.file('word/_rels/document.xml.rels',X+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels}</Relationships>`);
 z.file('word/document.xml',X+`<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="567" w:right="720" w:bottom="567" w:left="720"/></w:sectPr></w:body></w:document>`);
 down(await z.generateAsync({type:'blob'}),'認字工作紙.docx');msg.textContent='Word 已匯出。'};
$('off').onclick=async()=>{const bad=[];for(const c of list())try{delete data[c];await strokes(c)}catch(e){bad.push(c)}msg.textContent=bad.length?'未能下載：'+bad.join(''):'已下載。'};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).catch(()=>{});
chars_();
