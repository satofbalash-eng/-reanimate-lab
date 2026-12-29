(() => {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d", { alpha: true });
  const toggle = document.getElementById("toggle");
  const burstButton = document.getElementById("burst");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0, height = 0, running = !reduced, frame = 0;
  const particles = [];
  const rand = (a,b) => Math.random()*(b-a)+a;
  function resize(){
    const dpr=Math.min(window.devicePixelRatio||1,1.7);
    width=innerWidth;height=innerHeight;
    canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function add(x=rand(0,width),y=rand(0,height)){
    particles.push({x,y,r:rand(.5,2.1),vx:rand(-.22,.22),vy:rand(-.42,-.06),phase:rand(0,6.28),life:Infinity,age:0,alpha:rand(.22,.8)});
    if(particles.length>170)particles.shift();
  }
  for(let i=0;i<105;i++)add();
  function burst(){
    const cx=width/2,cy=height*.48;
    for(let i=0;i<42;i++){
      const a=rand(0,6.28),s=rand(.5,2.5);
      particles.push({x:cx,y:cy,r:rand(.8,2.5),vx:Math.cos(a)*s,vy:Math.sin(a)*s,phase:rand(0,6),life:rand(45,95),age:0,alpha:rand(.4,.95)});
    }
    while(particles.length>190)particles.shift();
  }
  function draw(){
    ctx.clearRect(0,0,width,height);
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i];p.age++;p.phase+=.012;p.x+=p.vx+Math.sin(p.phase)*.12;p.y+=p.vy;
      const fade=Number.isFinite(p.life)?Math.max(0,1-p.age/p.life):1;
      ctx.beginPath();ctx.fillStyle=`rgba(222,185,99,${p.alpha*fade})`;ctx.shadowBlur=9;ctx.shadowColor="rgba(218,180,92,.7)";
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
      if(p.age>=p.life||p.y<-10){if(Number.isFinite(p.life))particles.splice(i,1);else{p.x=rand(0,width);p.y=height+8;}}
    }
    ctx.shadowBlur=0;if(running)frame=requestAnimationFrame(draw);
  }
  function start(){if(running)return;running=true;toggle.textContent="إيقاف الحركة";draw();}
  function stop(){running=false;cancelAnimationFrame(frame);toggle.textContent="تشغيل الحركة";}
  toggle.addEventListener("click",()=>running?stop():start());
  burstButton.addEventListener("click",()=>{burst();if(!running)start();});
  addEventListener("resize",resize,{passive:true});resize();
  if(running)draw();else toggle.textContent="تشغيل الحركة";
})();
