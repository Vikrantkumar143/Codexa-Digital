
/* ═══ CURSOR ═══ */
const cur = document.getElementById('cursor');
const cDot = cur.querySelector('.cur-dot');
const cRing = cur.querySelector('.cur-ring');
const cGlow = cur.querySelector('.cur-glow');
let mx=0,my=0,rx=0,ry=0,gx=0,gy=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cDot.style.left=mx+'px';cDot.style.top=my+'px';});
(function animCur(){
  rx+=(mx-rx)*.11; ry+=(my-ry)*.11;
  gx+=(mx-gx)*.06; gy+=(my-gy)*.06;
  cRing.style.left=rx+'px'; cRing.style.top=ry+'px';
  cGlow.style.left=gx+'px'; cGlow.style.top=gy+'px';
  requestAnimationFrame(animCur);
})();
document.querySelectorAll('a,button,.svc,.pc2,.vc,.tc,.tcard,.pfb,.nvl,.nv-btn').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('hovered'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('hovered'));
});

/* ═══ PARTICLES ═══ */
const cv=document.getElementById('pts'),ctx=cv.getContext('2d');
let pts=[];
function resCV(){cv.width=innerWidth;cv.height=innerHeight;}
resCV(); window.addEventListener('resize',resCV);
class Pt{constructor(){this.reset();}reset(){this.x=Math.random()*cv.width;this.y=Math.random()*cv.height;this.vx=(Math.random()-.5)*.22;this.vy=(Math.random()-.5)*.22;this.sz=Math.random()*1.2+.4;this.op=Math.random()*.3+.05;this.col=Math.random()>.5?'0,217,255':'111,255,58';}update(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>cv.width||this.y<0||this.y>cv.height)this.reset();}draw(){ctx.beginPath();ctx.arc(this.x,this.y,this.sz,0,Math.PI*2);ctx.fillStyle=`rgba(${this.col},${this.op})`;ctx.fill();}}
for(let i=0;i<65;i++)pts.push(new Pt());
(function aPts(){ctx.clearRect(0,0,cv.width,cv.height);pts.forEach(p=>{p.update();p.draw();});pts.forEach((a,i)=>pts.slice(i+1).forEach(b=>{const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(0,217,255,${.04*(1-d/120)})`;ctx.lineWidth=.5;ctx.stroke();}}));requestAnimationFrame(aPts);})();

/* ═══ LOADER ═══ */
window.addEventListener('load',()=>setTimeout(()=>{document.getElementById('loader').classList.add('out');initReveal();animCounters();},2400));

/* ═══ NAV ═══ */
let mOpen=false;
function togMenu(){mOpen=!mOpen;const m=document.getElementById('mobMenu'),h=document.getElementById('ham').querySelectorAll('span');m.classList.toggle('open',mOpen);h[0].style.cssText=mOpen?'transform:rotate(45deg) translate(4px,5px)':'';h[1].style.cssText=mOpen?'opacity:0;transform:scaleX(0)':'';h[2].style.cssText=mOpen?'transform:rotate(-45deg) translate(4px,-5px)':'';}

/* ═══ ROUTING ═══ */
function goPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nvl,.mbl').forEach(a=>a.classList.remove('on'));
  const pg=document.getElementById('pg-'+name);
  if(pg){pg.classList.add('active');pg.scrollTop=0;}
  document.querySelectorAll(`[data-p="${name}"]`).forEach(a=>a.classList.add('on'));
  setTimeout(()=>initReveal(),80);
  if(name==='home')animCounters();
}

/* ═══ REVEAL ═══ */
const ro=new IntersectionObserver(entries=>{entries.forEach((e,i)=>{if(e.isIntersecting)setTimeout(()=>e.target.classList.add('in'),i*55);});},{threshold:.1});
function initReveal(){document.querySelectorAll('.rev:not(.in)').forEach(el=>ro.observe(el));}
initReveal();

/* ═══ COUNTERS ═══ */
function animCounters(){
  document.querySelectorAll('[data-cnt]').forEach(el=>{
    let c=0;const t=+el.dataset.cnt;
    const iv=setInterval(()=>{c=Math.min(c+Math.ceil(t/50),t);el.textContent=c;if(c>=t)clearInterval(iv);},25);
  });
  document.querySelectorAll('[data-cnt2]').forEach(el=>{
    let c=0;const t=+el.dataset.cnt2;const suf=el.textContent.replace(/\d/g,'');
    const iv=setInterval(()=>{c=Math.min(c+Math.ceil(t/50),t);el.textContent=c+suf;if(c>=t)clearInterval(iv);},25);
  });
}
/* ═══ METRICS TICKER ═══ */
const mTick=[{v1:'340%',v2:'12K',v3:'₹2.4M'},{v1:'280%',v2:'8.5K',v3:'₹1.8M'},{v1:'410%',v2:'15K',v3:'₹3.1M'}];
let mIdx=0;
setInterval(()=>{mIdx=(mIdx+1)%mTick.length;const d=mTick[mIdx];['mv1','mv2','mv3'].forEach((id,i)=>{const el=document.getElementById(id);if(!el)return;el.style.transform='translateY(-12px)';el.style.opacity='0';setTimeout(()=>{el.textContent=d['v'+(i+1)];el.style.transition='transform .4s,opacity .4s';el.style.transform='translateY(0)';el.style.opacity='1';},300);});},3500);

/* ═══ 3D TILT ═══ */
document.querySelectorAll('.svc,.pc2,.vc,.tc,.tcard').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`translateY(-7px) perspective(700px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`;});
  c.addEventListener('mouseleave',()=>c.style.transform='');
});

/* ═══ PORTFOLIO FILTER ═══ */
function pfFilter(cat,btn){
  document.querySelectorAll('.pfb').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
  document.querySelectorAll('.pc2').forEach(c=>{c.style.display=(cat==='all'||c.dataset.cat===cat)?'block':'none';});
}

/* ═══ FORM ═══ */
function sendForm(){
  const sb=document.querySelector('.fsub');
  sb.innerHTML='<i class="fas fa-spinner fa-spin"></i> Sending...';sb.disabled=true;sb.style.opacity='.7';
  setTimeout(()=>{document.getElementById('cfInner').style.display='none';document.getElementById('fOk').style.display='block';toast('Message sent! We\'ll reply within 24hrs 🚀');},1800);
}
function toast(msg){const t=document.getElementById('toast');document.getElementById('tMsg').textContent=msg;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),3800);}


// conatact form js 

function sendForm() {
  const form = document.getElementById('cfInner');
  const firstName = form.querySelector('[name="first_name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const phone = form.querySelector('[name="phone"]').value.trim();

  // Mandatory fields check
  if (!firstName || !email || !phone) {
    alert("Please fill in First Name, Email, and Phone.");
    return;
  }

  const templateParams = {
    first_name: firstName,
    last_name: form.querySelector('[name="last_name"]').value,
    email: email,
    phone: phone,
    service: form.querySelector('[name="service"]').value,
    budget: form.querySelector('[name="budget"]').value,
    project_details: form.querySelector('[name="project_details"]').value
  };

  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
    .then(function(response) {
      console.log('SUCCESS!', response.status, response.text);
      // Show success message
      document.getElementById('cfInner').style.display = 'none';
      document.getElementById('fOk').style.display = 'block';
    }, function(error) {
      console.log('FAILED...', error);
      alert("Something went wrong, please try again.");
    });
}
