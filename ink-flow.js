/* ============================================================
   ink-flow.js — generative canvas background for hero
   Particles follow a smooth pseudo-noise flow field, leaving
   thin "ink" trails. Slowly evolving, calm, cinematic.
   ============================================================ */
(function(){
  var canvas = document.getElementById('ink');
  if(!canvas) return;
  var ctx = canvas.getContext('2d');

  var W=0, H=0, DPR = Math.min(window.devicePixelRatio || 1, 2);
  var particles = [];
  var COUNT = 0;
  var t = 0;
  var pointer = { x: 0.5, y: 0.5, active:false };

  function resize(){
    var rect = canvas.getBoundingClientRect();
    W = Math.max(320, rect.width|0);
    H = Math.max(320, rect.height|0);
    canvas.width  = (W * DPR)|0;
    canvas.height = (H * DPR)|0;
    ctx.setTransform(DPR,0,0,DPR,0,0);

    // black wash so trails start clean
    ctx.fillStyle = '#000';
    ctx.fillRect(0,0,W,H);

    // particle count scales with area
    COUNT = Math.min(420, Math.max(160, Math.floor((W*H)/4200)));
    particles = [];
    for(var i=0;i<COUNT;i++) particles.push(spawn());
  }

  function spawn(){
    return {
      x: Math.random()*W,
      y: Math.random()*H,
      age: 0,
      life: 180 + (Math.random()*420)|0,
      hue: Math.random(),
      w: 0.4 + Math.random()*0.9
    };
  }

  // smooth pseudo-noise field, returns angle
  function field(x, y, time){
    var s = 0.0019;
    var a =
      Math.sin( x*s*1.10 + time*0.45 ) +
      Math.cos( y*s*1.35 - time*0.32 ) +
      Math.sin( (x+y)*s*0.70 + time*0.62 ) +
      Math.cos( (x-y)*s*0.95 - time*0.18 );
    return a * Math.PI * 0.6;
  }

  function step(){
    // fade previous frame slightly — produces the smoky trails
    ctx.fillStyle = 'rgba(0,0,0,0.045)';
    ctx.fillRect(0,0,W,H);

    var time = t * 0.0028;
    var i, p, ang, dx, dy, nx, ny;

    // attractor near pointer when hovered
    var px = pointer.x * W, py = pointer.y * H;

    for(i=0;i<particles.length;i++){
      p = particles[i];
      ang = field(p.x, p.y, time);

      // mild pointer attraction (subtle, only when active)
      if(pointer.active){
        var ddx = px - p.x, ddy = py - p.y;
        var d2 = ddx*ddx + ddy*ddy;
        if(d2 < 200*200){
          var pull = (1 - Math.sqrt(d2)/200) * 0.6;
          ang = ang + Math.atan2(ddy, ddx)*pull;
        }
      }

      dx = Math.cos(ang) * 1.15;
      dy = Math.sin(ang) * 1.15;
      nx = p.x + dx;
      ny = p.y + dy;

      // color: mostly bone, occasionally oxblood tint
      var alpha = 0.16 + Math.sin(p.age*0.04 + p.hue*6.28)*0.06;
      if(p.hue > 0.86){
        ctx.strokeStyle = 'rgba(139, 50, 50,' + (alpha*0.9).toFixed(3) + ')';
      } else if (p.hue > 0.7) {
        ctx.strokeStyle = 'rgba(139, 100, 70,' + (alpha*0.6).toFixed(3) + ')';
      } else {
        ctx.strokeStyle = 'rgba(244, 239, 230,' + alpha.toFixed(3) + ')';
      }
      ctx.lineWidth = p.w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      p.x = nx; p.y = ny; p.age++;

      // respawn off-screen or too old
      if(p.age > p.life || p.x < -10 || p.x > W+10 || p.y < -10 || p.y > H+10){
        particles[i] = spawn();
      }
    }

    t++;
    requestAnimationFrame(step);
  }

  // pointer interaction (subtle ink magnet)
  var hero = canvas.parentElement;
  hero.addEventListener('mousemove', function(e){
    var rect = hero.getBoundingClientRect();
    pointer.x = (e.clientX - rect.left) / rect.width;
    pointer.y = (e.clientY - rect.top) / rect.height;
    pointer.active = true;
  });
  hero.addEventListener('mouseleave', function(){ pointer.active = false });

  // init
  window.addEventListener('resize', function(){
    clearTimeout(window.__inkResize);
    window.__inkResize = setTimeout(resize, 150);
  });
  resize();
  step();
})();
