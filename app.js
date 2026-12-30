
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const dateAfter=n=>{const d=new Date();d.setDate(d.getDate()+n);return dateKey(d)};
const days=s=>Math.round((Date.parse(s)-Date.parse(dateAfter(0)))/86400000);
const action=(name,i,label)=>'<button class="secondary" data-act="'+name+'" data-i="'+i+'">'+label+'</button>';
const banner=(name,value)=>'<div class="banner">'+name+'<strong>'+value+'</strong></div>';
const item=(text,tools='')=>'<div class="row item">'+text+tools+'</div>';
const say=s=>$('msg').textContent=s;
const show=s=>$('view').innerHTML=s;
const key=document.title.split(' ')[0]+':v1';
let data;
function save(){
  try{localStorage.setItem(key,JSON.stringify(data))}
  catch{$('warning').textContent='التخزين غير متاح. التغييرات مؤقتة.'}
  render();
}
function start(){
  try{data=JSON.parse(localStorage.getItem(key))}catch{$('warning').textContent='تعذر قراءة التخزين المحلي.'}
  data??=example();
  $('demo').onclick=()=>{if(confirm('استبدال البيانات الحالية بالمثال؟')){data=example();say('');save()}};
  $('clear').onclick=()=>{if(confirm('حذف بيانات هذه الأداة من هذا المتصفح؟')){data=empty();say('');save()}};
  $('print').onclick=()=>window.print();
  $('view').onclick=e=>{const b=e.target.closest('[data-act]');if(b){say('');handle(b.dataset.act,Number(b.dataset.i))}};
  const form=$('form');
  if(form)form.onsubmit=e=>{e.preventDefault();say('');add()};
  render();
}

const empty=()=>({source:'',font:27,theme:'paper',mode:'one',page:0});
const example=()=>({...empty(),source:'قبل المحاضرة، اقرأ العناوين واكتب سؤالاً واحداً تتمنى أن تجد إجابته.\nبعد المحاضرة، أغلق الدفتر واشرح الفكرة بأسلوبك.\nراجع الجزء الذي صعب عليك شرحه، وجرب مثالاً جديداً.'});
for(const id of ['source','font','theme','mode'])$(id).oninput=()=>{
  data[id]=id==='font'?+$(id).value:$(id).value;
  if(id==='source')data.page=0;
  save();
};
function render(){
  for(const id of ['source','font','theme','mode'])if($(id).value!==String(data[id]))$(id).value=data[id];
  $('size').textContent=data.font+' px';
  const parts=data.source.split(/\n+/).map(x=>x.trim()).filter(Boolean),i=data.page;
  const [bg,fg]={paper:['#fcf6e7','#302b22'],night:['#14212e','#fcf4e4'],high:['#000','#ffff00']}[data.theme];
  const single=data.mode==='one';
  show(!parts.length?'الصق النص حتى تبدأ القراءة.':'<div class="row"><h2>'+(single?'فقرة '+(i+1)+' من '+parts.length:'النص الكامل')+'</h2><small>'+data.source.trim().split(/\s+/).length+' كلمة</small></div>'+
    '<div style="border-radius:15px;padding:20px;line-height:1.95;overflow-wrap:anywhere;background:'+bg+';color:'+fg+';font-size:'+data.font+'px">'+
    (single?[parts[i]]:parts).map(x=>'<div dir="auto">'+esc(x)+'</div>').join('<hr>')+'</div>'+
    (single?'<progress aria-label="تقدم القراءة" value="'+(i+1)+'" max="'+parts.length+'"></progress><div class="row">'+(i?action('prev',i,'السابق'):'<span></span>')+(i+1<parts.length?action('next',i,'التالي'):'')+'</div>':''));
}
function handle(a,i){data.page=i+(a==='next'?1:-1);save()}

start();
