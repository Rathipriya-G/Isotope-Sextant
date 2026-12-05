import {WIDTH,HEIGHT} from './config.js';
export class Shoal{
 constructor(x,y,radius,phase,speed){Object.assign(this,{x,y,radius,phase,speed,baseX:x,baseY:y,angle:phase})}
 update(dt,t){this.angle+=dt*this.speed;this.x=this.baseX+Math.sin(this.angle)*42;this.y=this.baseY+Math.cos(this.angle*.7)*22}
 draw(ctx){ctx.save();ctx.translate(this.x,this.y);ctx.rotate(this.angle*.18);ctx.fillStyle='#172c36';ctx.strokeStyle='#e0788a';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<9;i++){const a=i*Math.PI*2/9,r=this.radius*(.72+(i%2)*.28);const x=Math.cos(a)*r,y=Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
}
export class Ring{
 constructor(x,y,radius,angle,required=true){Object.assign(this,{x,y,radius,angle,required,progress:0})}
 draw(ctx,locked=false){ctx.save();ctx.translate(this.x,this.y);ctx.rotate(this.angle);ctx.strokeStyle=locked?'#70f4e4':'#42616b';ctx.lineWidth=3;ctx.setLineDash([18,9]);ctx.beginPath();ctx.arc(0,0,this.radius,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle='#f4c879';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-this.radius-12,0);ctx.lineTo(-this.radius+18,0);ctx.stroke();ctx.restore()}
}
export function createShoals(level){return level.shoals.map(s=>new Shoal(s.x,s.y,s.r,s.phase,s.speed))}
