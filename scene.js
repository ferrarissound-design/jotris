// Draw the skyline only when the viewport changes. Seeded lights stay put on resize.
function paintSky() {
  const canvas = document.getElementById('sky');
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  let seed = 713;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const horizon = h * .69;
  const gradient = ctx.createLinearGradient(0, 0, 0, horizon);
  ['#050624','#161249','#452082','#cb438e','#ff905b'].forEach((c,i) =>
    gradient.addColorStop([0,.4,.69,.88,1][i], c));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 1300; i++) {
    const x = random()*w, y = random()*h*.54;
    ctx.fillStyle = 'rgba(207,240,255,' + (.22 + random()*.78) + ')';
    ctx.fillRect(x,y,1.5,1.5);
    if (random() < .07) {
      ctx.fillRect(x-3,y,7,1);
      ctx.fillRect(x,y-3,1,7);
    }
  }

  const radius = Math.min(h*.21, w*.32);
  ctx.save();
  ctx.translate(w/2, horizon - radius*.83);
  ctx.scale(radius,radius);
  const glow = ctx.createRadialGradient(0,0,.8,0,0,2);
  glow.addColorStop(0,'#ff6266bb');
  glow.addColorStop(1,'#ff396000');
  ctx.fillStyle = glow;
  ctx.fillRect(-2,-2,4,4);
  ctx.beginPath();
  ctx.arc(0,0,1,0,Math.PI*2);
  ctx.clip();
  const sun = ctx.createLinearGradient(0,-1,0,1);
  sun.addColorStop(0,'#fff593');
  sun.addColorStop(.45,'#ff9551');
  sun.addColorStop(1,'#ff268c');
  ctx.fillStyle = sun;
  ctx.fillRect(-1,-1,2,.65);
  for (let i=0; i<11; i++) ctx.fillRect(-1,-.33+i*.13,2,.11-i*.008);
  ctx.restore();

  // Three layers of towers flank the sunset.
  const unit = Math.min(w/420,h/740,1.6);
  ['#713477','#341968','#0b0b30'].forEach((tone,layer) => {
    for (let x=0; x<w;) {
      const width = Math.ceil((10+random()*21+layer*5)*unit);
      const edge = Math.min(1, Math.abs(x+width/2-w/2)/(radius*1.6));
      const height = (13+random()*42 + edge*(35+random()*115))*unit*(.74+layer*.13);
      const y = horizon-height;
      ctx.fillStyle = tone;
      ctx.fillRect(x,y,width,height+1);
      ctx.fillRect(x+width*.22,y-5,width*.5,6);
      if (random()<.3) {
        ctx.fillRect(x+width/2,y-21,1,20);
        ctx.fillStyle = '#ff6cab';
        ctx.fillRect(x+width/2-1,y-22,3,2);
      }
      if (layer>0) {
        ctx.fillStyle = ['#46cfff','#ff69b9','#916bff'][Math.floor(random()*3)];
        ctx.globalAlpha = .54;
        for (let a=4; a<width-3; a+=5)
          for (let b=4; b<height; b+=7)
            if (random()<.26) ctx.fillRect(x+a,y+b,2,3);
        ctx.globalAlpha = 1;
      }
      x+=width;
    }
  });
  const floor = ctx.createLinearGradient(0,horizon,0,h);
  floor.addColorStop(0,'#371265');
  floor.addColorStop(1,'#06061b');
  ctx.fillStyle = floor;
  ctx.fillRect(0,horizon,w,h);
  ctx.strokeStyle = '#a262ff77';
  ctx.beginPath();
  for (let i=-26; i<=26; i++) {
    ctx.moveTo(w/2+i*w/52,horizon);
    ctx.lineTo(w/2+i*w/9,h);
  }
  for (let d=3; d<h-horizon; d*=1.48) {
    ctx.moveTo(0,horizon+d);
    ctx.lineTo(w,horizon+d);
  }
  ctx.stroke();
  ctx.fillStyle = '#ff70d8';
  ctx.shadowColor = '#ff45be';
  ctx.shadowBlur = 10;
  ctx.fillRect(0,horizon,w,2);
}
new ResizeObserver(paintSky).observe(document.getElementById('sky'));
