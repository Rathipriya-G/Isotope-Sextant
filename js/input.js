export class Input{
 constructor(canvas){this.keys=new Set();this.pointer={x:480,y:300,down:false};this.canvas=canvas;this.paused=false;
  window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();this.keys.add(k);if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();if(k==='escape')this.paused=!this.paused;});
  window.addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()));
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();this.pointer.x=(e.clientX-r.left)*canvas.width/r.width;this.pointer.y=(e.clientY-r.top)*canvas.height/r.height;});
  canvas.addEventListener('pointerdown',()=>this.pointer.down=true);window.addEventListener('pointerup',()=>this.pointer.down=false);
 }
 down(...keys){return keys.some(k=>this.keys.has(k))}
 get moveX(){return (this.down('d','arrowright')?1:0)-(this.down('a','arrowleft')?1:0)}
 get moveY(){return (this.down('s','arrowdown')?1:0)-(this.down('w','arrowup')?1:0)}
 get dash(){return this.down('shift')}
 get align(){return this.down('e')}
 get restart(){return this.down('r','enter')}
}