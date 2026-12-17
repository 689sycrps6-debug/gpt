(()=>{
 const modal=$('#booking'),form=$('#appointment'),fields=form.elements;
 const visit=$('#visit'),contact=$('#contact-info'),title=$('#book-title'),next=$('#advance'),back=$('#back'),error=$('#book-error');
 fields.service.innerHTML=f.elements.service.innerHTML;
 const pacific=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Los_Angeles',dateStyle:'short',timeStyle:'short',hourCycle:'h23'}).format(new Date());
 let step=0,busy=false,id;
 const when=()=>new Date(fields.day.value+'T'+fields.time.value+'Z').toLocaleString('en-US',{timeZone:'UTC',dateStyle:'medium',timeStyle:'short'})+' PT';
 function review(){
   const summary=$('#review dl');
   summary.replaceChildren();
   for(const [key,value] of [['Service',fields.service.value],['Vehicle',fields.vehicle.value],['Requested',when()],['Area',fields.location.value],['Name',fields.name.value],['Phone',fields.phone.value],['Notes',fields.notes.value.trim()]]){
     if(!value)continue;
     const label=document.createElement('dt'),item=document.createElement('dd');
     label.textContent=key;item.textContent=value;
     summary.append(label,item);
   }
 }
 function show(n){
   step=n;
   title.textContent=['Request a detail','Contact details','Review request','Preview complete'][n];
   $('#progress').textContent=n===3?'DaytonDetails':'Step '+(n+1)+' of 3';
   visit.hidden=visit.disabled=n!==0;
   contact.hidden=contact.disabled=n!==1;
   $('#review').hidden=n!==2;
   back.hidden=n===0;
   error.hidden=true;
   next.textContent=['Continue','Review request','Preview receipt'][n]||'';
   form.hidden=n===3;$('#saved').hidden=n!==3;
   if(n===2)review();
   title.focus({preventScroll:true});modal.scrollTop=0;
 }
 all('[data-book]').forEach(button=>button.onclick=()=>{
   if(step===3){form.reset();step=0;}
   fields.day.min=pacific().slice(0,10);
   modal.showModal();show(step);
 });
 form.oninput=e=>{e.target.setCustomValidity('');id=null;error.hidden=true};
 back.onclick=()=>show(step-1);
 $('#done').onclick=()=>modal.close();
 modal.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
 modal.addEventListener('click',e=>{if(busy)e.stopImmediatePropagation()},true);
 form.onsubmit=async e=>{
   e.preventDefault();
   if(busy)return;
   if(step===0){
     if(fields.day.value+' '+fields.time.value<=pacific()){
       fields.time.setCustomValidity('Choose a future date and time in Pacific time.');fields.time.reportValidity();return;
     }
     show(1);return;
   }
   if(step===1){
     if(!/^[+\d(). \-]+$/.test(fields.phone.value.trim())||!/^1?\d{10}$/.test(fields.phone.value.replace(/\D/g,''))){
       fields.phone.setCustomValidity('Enter a 10-digit phone number.');fields.phone.reportValidity();return;
     }
     show(2);return;
   }
   id??=crypto.randomUUID();
     $('#service-summary').textContent=fields.service.value;
     $('#time-summary').textContent=when();
     $('#ref-summary').textContent=id.slice(0,8).toUpperCase();
     
     show(3);form.reset();id=null;
 };
 fields.day.addEventListener('input',()=>fields.time.setCustomValidity(''));
})();
