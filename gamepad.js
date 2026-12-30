(function() {
  const DZ = 0.18, SPEED = 20, pressed = {};
  let slot = 1, locked = null;
  Element.prototype.requestPointerLock = function() { locked = this; document.dispatchEvent(new Event('pointerlockchange')); };
  document.exitPointerLock = function() { locked = null; document.dispatchEvent(new Event('pointerlockchange')); };
  Object.defineProperty(document, 'pointerLockElement', { get: () => locked });

  function key(c, k, kc, down) {
    if (pressed[c] === down) return;
    pressed[c] = down;
    const ev = new KeyboardEvent(down ? 'keydown' : 'keyup', { code: c, key: k, keyCode: kc, which: kc, bubbles: true, cancelable: true });
    window.dispatchEvent(ev); document.dispatchEvent(ev);
  }
  function mbtn(btn, down) {
    if (pressed['m'+btn] === down) return;
    pressed['m'+btn] = down;
    (document.querySelector('canvas') || document.body).dispatchEvent(new MouseEvent(down ? 'mousedown' : 'mouseup', { button: btn, buttons: down ? (btn===0?1:2) : 0, bubbles: true }));
  }
  window.addEventListener('keydown', e => { if (e.keyCode === 461) { e.preventDefault(); key('Escape','Escape',27,true); setTimeout(()=>key('Escape','Escape',27,false),60); } });

  function loop() {
    const gp = (navigator.getGamepads ? navigator.getGamepads() : [])[0];
    if (gp) {
      const t = document.querySelector('canvas') || document.body;
      if (!locked && t) locked = t;
      const lx = gp.axes[0]||0, ly = gp.axes[1]||0, rx = gp.axes[2]||0, ry = gp.axes[3]||0, b = gp.buttons;
      key('KeyA','a',65,lx<-DZ); key('KeyD','d',68,lx>DZ); key('KeyW','w',87,ly<-DZ); key('KeyS','s',83,ly>DZ);
      if (Math.abs(rx)>DZ || Math.abs(ry)>DZ) {
        t.dispatchEvent(new MouseEvent('mousemove', { movementX: Math.round(Math.sign(rx)*Math.pow(Math.abs(rx),1.4)*SPEED), movementY: Math.round(Math.sign(ry)*Math.pow(Math.abs(ry),1.4)*SPEED), bubbles: true }));
      }
      key('Space',' ',32,!!b[0]?.pressed); key('ShiftLeft','Shift',16,!!b[1]?.pressed);
      key('KeyE','e',69,!!b[2]?.pressed); key('KeyQ','q',81,!!b[3]?.pressed); key('Escape','Escape',27,!!b[9]?.pressed);
      key('ArrowUp','ArrowUp',38,!!b[12]?.pressed); key('ArrowDown','ArrowDown',40,!!b[13]?.pressed);
      key('ArrowLeft','ArrowLeft',37,!!b[14]?.pressed); key('ArrowRight','ArrowRight',39,!!b[15]?.pressed);
      if (b[4]?.pressed && !pressed.L1) { pressed.L1=1; slot=slot<=1?9:slot-1; key('Digit'+slot,''+slot,48+slot,true); setTimeout(()=>key('Digit'+slot,''+slot,48+slot,false),50); } else if(!b[4]?.pressed) pressed.L1=0;
      if (b[5]?.pressed && !pressed.R1) { pressed.R1=1; slot=slot>=9?1:slot+1; key('Digit'+slot,''+slot,48+slot,true); setTimeout(()=>key('Digit'+slot,''+slot,48+slot,false),50); } else if(!b[5]?.pressed) pressed.R1=0;
      mbtn(0, !!(b[7]?.pressed || b[7]?.value>0.4)); mbtn(2, !!(b[6]?.pressed || b[6]?.value>0.4));
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
