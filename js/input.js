export class Input{
 constructor(canvas){
  this.keys=new Set();this.virtualKeys=new Set();this.pointer={x:480,y:300,down:false};this.canvas=canvas;this.paused=false;this.tap=false;
  window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();this.keys.add(k);if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();if(k==='escape')this.paused=!this.paused;});
  window.addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()));
  const point=e=>{const r=canvas.getBoundingClientRect();this.pointer.x=(e.clientX-r.left)*canvas.width/r.width;this.pointer.y=(e.clientY-r.top)*canvas.height/r.height};
  canvas.addEventListener('pointermove',point);
  canvas.addEventListener('pointerdown',e=>{point(e);this.pointer.down=true;this.tap=true;});
  window.addEventListener('pointerup',()=>this.pointer.down=false);
  window.addEventListener('pointercancel',()=>this.pointer.down=false);
  document.querySelectorAll('[data-key]').forEach(button=>{
   const key=button.dataset.key;
   const press=e=>{e.preventDefault();this.virtualKeys.add(key);button.classList.add('pressed');if(key==='enter')this.tap=true};
   const release=e=>{e.preventDefault();this.virtualKeys.delete(key);button.classList.remove('pressed')};
   button.addEventListener('pointerdown',e=>{button.setPointerCapture?.(e.pointerId);press(e)});
   button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('lostpointercapture',release);
  });
  document.querySelector('[data-action="pause"]')?.addEventListener('click',()=>this.paused=!this.paused);
  document.querySelector('[data-action="start"]')?.addEventListener('click',()=>{this.tap=true});
 }
 down(...keys){return keys.some(k=>this.keys.has(k)||this.virtualKeys.has(k))}
 get moveX(){return (this.down('d','arrowright')?1:0)-(this.down('a','arrowleft')?1:0)}
 get moveY(){return (this.down('s','arrowdown')?1:0)-(this.down('w','arrowup')?1:0)}
 get dash(){return this.down('shift')}
 get align(){return this.down('e')}
 get restart(){return this.down('r','enter')||this.tap}
 endFrame(){this.tap=false}
}
