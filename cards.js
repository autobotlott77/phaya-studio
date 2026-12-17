window.chosen=-1
const names=['นอยพิ','นอย','นอยวี','ล.พัฒนา','ลาว 4 ตัว'],drafts=names.map(()=>({})),imgs=[],sizeLabel=document.querySelector('.top small')
function classicMode(){
 window.chosen=-1;$('classic').hidden=false;$('fields').hidden=true
 for(let b of $('extra').children)b.classList.remove('active')
 p.width=p.height=1080;sizeLabel.textContent='PNG · 1080 × 1080 px'
}
function selectCard(k){
 window.chosen=k
 document.querySelectorAll('#themes button,#extra button').forEach(b=>b.classList.toggle('active',b===$('extra').children[k]))
 $('classic').hidden=true;let f=$('fields');f.hidden=false;f.replaceChildren()
 function group(name,id,count,len,ph){
 let l=document.createElement('label');l.textContent=name;f.append(l)
 let r
 for(let j=0;j<count;j++){
 if(j%3===0){r=document.createElement('div');r.className='row';f.append(r)}
 let i=document.createElement('input'),key=id+j;i.setAttribute('aria-label',name+' '+(j+1));i.maxLength=len;i.placeholder=ph;i.value=drafts[k][key]||''
 if(id!='d')i.inputMode='numeric'
 i.oninput=()=>{if(id!='d')i.value=i.value.replace(/[^0-9]/g,'');drafts[k][key]=i.value;refresh()};r.append(i)
 }}
 group('วันที่','d',1,14,k==4?'วัน.เดือน.ปี ค.ศ.':'วัน/เดือน/ปี พ.ศ.')
 if(k==4)group('เลข 4 ตัว','n',1,4,'0000')
 else{group('เลขเน้น','f',2,1,'–');group('เลข 2 ตัว','n',6,2,'––');group('เลข 3 ตัว','t',2,3,'–––');if(k==3)group('เบิ้ล','b',2,2,'––')}
 let clear=document.createElement('button');clear.textContent='ล้างช่องกรอกแบบนี้';clear.onclick=()=>{drafts[k]={};selectCard(k)};f.append(clear)
 if(k==4)f.insertAdjacentHTML('beforeend','<p>ภาพนี้มีข้อความ “ภาพตัวอย่าง • ไม่ใช่ผลทางการ” กำกับเสมอ</p>')
 refresh()
}
function paint(cv,k,v){
 let im=imgs[k];cv.width=im.naturalWidth;cv.height=im.naturalHeight
 let c=cv.getContext('2d');c.drawImage(im,0,0)
 function patch(x,y,w,h,type){
 let g=c.createLinearGradient(0,y-h/2,0,y+h/2)
 let colors={red:['#d30606','#910000','#590000','#a90000'],brown:['#973800','#542000','#371101','#742700'],white:['#fff1ac','#fffbd5','#ffe788','#ffc43a'],blue:['#032465','#000c3c','#092470'],navy:['#00164b','#043483','#001646'],wine:['#770000','#b00000','#590000'],amber:['#602300','#8b4506','#552300']}[type]
 colors.forEach((a,j)=>g.addColorStop(j/(colors.length-1),a));c.fillStyle=g;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,['navy','wine','amber'].includes(type)&&h>100?20:h*.46);c.fill()
 }
 function num(key,x,y,h,w,color){
 let t=v[key];if(!t)return
 c.save();c.translate(x,y);c.font='italic bold 100px Georgia,"Times New Roman",serif';let m=c.measureText(t),a=m.actualBoundingBoxAscent,b=m.actualBoundingBoxDescent
 c.scale(Math.min(w/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h/(a+b)*1.38),h/(a+b))
 let xx=(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,yy=(a-b)/2
 let g=c.createLinearGradient(0,-34,0,34);['#fffde0','#ffdb26','#ff9600','#ffff76','#ffb300'].forEach((co,j)=>g.addColorStop(j/4,co))
 c.fillStyle=color||g;c.strokeStyle=color?'#fff9ca':'#fff2b1';c.lineWidth=1.6;c.shadowColor='#250600';c.shadowBlur=color?0:5;c.shadowOffsetY=color?0:4;c.strokeText(t,xx,yy);c.fillText(t,xx,yy);c.restore()
 }
 if(k<3){
 let xs=[[626,844,1062],[622,842,1062],[611,838,1064]][k],tone=k==2?'brown':'red'
 ;[[670,1005],[660,1000],[641,1004]][k].forEach((x,j)=>{patch(x,513,210,176,['navy','wine','amber'][k]);num('f'+j,x,509,148,150)})
 xs.forEach((x,j)=>[0,1].forEach(r=>{let y=[683,680,678][k]+113*r;patch(x,y,[182,188,198][k],82,tone);num('n'+(r*3+j),x,y,60,122)}))
 patch(839,962,[536,550,580][k],100,tone);[702,977].forEach((x,j)=>num('t'+j,x,962,69,204))
 let y=[1141,1139,1145][k];patch(255,y,282,67,['blue','wine','brown'][k]);num('d0',255,y,40,259)
 }else if(k==3){
 patch(586,311,410,77,'white');num('d0',586,311,56,381,'#910000')
 ;[590,736].forEach((x,j)=>{patch(x,437,119,114,'red');num('f'+j,x,437,82,85)})
 ;[297,584,872].forEach((x,j)=>[0,1].forEach(r=>{let y=566+r*133;patch(x,y,239,112,'white');num('n'+(r*3+j),x,y,85,178,'black')}))
 ;[397,794].forEach((x,j)=>{patch(x,839,349,110,'white');num('t'+j,x,839,91,288,'black')})
 ;[405,758].forEach((x,j)=>{patch(x,1044,246,110,'white');num('b'+j,x,1044,89,181,'black')})
 }else{
 c.fillStyle='white';c.fillRect(440,416,495,82);c.fillRect(90,503,926,227)
 num('d0',636,459,48,365,'black');num('n0',551,613,171,765,'black')
 c.fillStyle='#9d1421';c.textAlign='center';c.font='bold 32px sans-serif';c.fillText('ภาพตัวอย่าง • ไม่ใช่ผลทางการ',551,1382)
 }
}
function customRender(){
 let k=window.chosen;$('save').removeAttribute('href')
 if(!imgs[k].naturalWidth){s.textContent='กำลังโหลดภาพ';return false}
 paint(p,k,drafts[k]);sizeLabel.textContent='PNG · '+p.width+' × '+p.height+' px';s.textContent='ตัวอย่างอัปเดตอัตโนมัติ';return true
}
names.forEach((name,k)=>{
 let b=document.createElement('button'),cv=document.createElement('canvas'),im=imgs[k]=new Image
 b.append(cv,name);$('extra').append(b);b.onclick=()=>selectCard(k)
 im.onload=()=>{paint(cv,k,{});if(window.chosen===k)refresh()}
 im.onerror=()=>{b.disabled=true;b.textContent='โหลดภาพไม่สำเร็จ'}
 im.src=k+(k==4?'.png':'.jpg')
})
selectCard(0)
$('save').onclick=()=>{
 if(!build())return
 const name=$('save').download.replaceAll('/','-')
 p.toBlob(blob=>{
 if(!blob){s.textContent='สร้างไฟล์ไม่สำเร็จ';return}
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 },'image/png')
}
