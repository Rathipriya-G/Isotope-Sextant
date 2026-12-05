import {GAME} from './config.js';
export class ParticleField{
 constructor(){this.items=[];this.trails=[]}
 burst(x,y,color='#70f4e4',count=12){for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,s=25+Math.random()*150;this.items.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.35+Math.random()*.6,max:1,color,size:1+Math.random()*2})}}
 trail(x,y,angle){this.trails.push({x,y,angle,life:GAME.trailLife,max:GAME.trailLife})}
 update(dt){for(const p of this.items){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;p.vx*=.98;p.vy*=.98}this.items=this.items.filter(p=>p.life>0);for(const t of this.trails)t.life-=dt;this.trails=this.trails.filter(t=>t.life>0)}
 draw(ctx){for(const t of this.trails){ctx.save();ctx.globalAlpha=t.life/t.max*.55;ctx.translate(t.x,t.y);ctx.rotate(t.angle);ctx.fillStyle='#b78aff';ctx.fillRect(-19,-2,38,4);ctx.restore()}for(const p of this.items){ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.size,p.size)}ctx.globalAlpha=1}
}