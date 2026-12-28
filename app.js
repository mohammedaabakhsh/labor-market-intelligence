'use strict';
const tabs = [...document.querySelectorAll('[data-step]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const progress = document.getElementById('progress');
let active = 0;
const arabic = ['١','٢','٣','٤'];
function showStep(index, focus=false) {
  active = Math.max(0, Math.min(tabs.length-1,index));
  tabs.forEach((tab,i) => {
    const selected = i===active;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[i].hidden = !selected;
  });
  prev.disabled = active===0;
  next.textContent = active===3 ? 'إعادة التجربة' : 'التالي';
  progress.textContent = 'المرحلة ' + arabic[active] + ' من ٤';
  if(focus) tabs[active].focus({preventScroll:true});
}
tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>showStep(i));
  tab.addEventListener('keydown',event=>{
    const keys={ArrowLeft:1,ArrowRight:-1,Home:-99,End:99};
    if(Object.hasOwn(keys,event.key)){
      event.preventDefault();
      showStep(event.key==='Home'?0:event.key==='End'?3:(active+keys[event.key]+4)%4,true);
    }
  });
});
function move(index){
  showStep(index);
  document.querySelector('.demo-title').scrollIntoView({behavior:'smooth',block:'start'});
}
prev.addEventListener('click',()=>move(active-1));
next.addEventListener('click',()=>{
  if(active===3){
    document.querySelector('input[value="unknown"]').checked=true;
    updateSimulation();
    move(0);
  }else move(active+1);
});
const scenarios={
  unknown:['تحتاج تحقق','توصية: طلب دليل المقرر ونتائج التقييم قبل تصنيف المهارة كفجوة.'],
  confirmed:['توافق مثبت في المحاكاة','إذا ثبت التدريس والإتقان بالمستوى المطلوب، تسجل المهارة كمتوافقة في هذا المثال. لا تزال الحاجة للتوسع والتحقق من بقية متطلبات السوق.'],
  gap:['فجوة في السيناريو الافتراضي','إذا تأكد غياب التدريب على المهارة من الكلية، تُراجع مع الكلية أهميتها ومدى تكرار الطلب، ثم تُقترح معالجة مناسبة وتتابع نتائجها.']
};
function updateSimulation(){
  const choice = document.querySelector('input[name="evidence"]:checked').value;
  const [heading, body] = scenarios[choice];
  const output=document.getElementById('simResult');
  output.replaceChildren();
  const h=document.createElement('strong'); h.textContent=heading;
  const p=document.createElement('div'); p.textContent=body;
  output.append(h,p);
}
document.querySelectorAll('input[name="evidence"]').forEach(el=>el.addEventListener('change',updateSimulation));
showStep(0);
updateSimulation();
