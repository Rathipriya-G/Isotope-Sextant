import {WIDTH,COLORS} from './config.js';
export function drawBar(ctx,x,y,w,h,value,label,color){
 ctx.fillStyle='#142b35';ctx.fillRect(x,y,w,h);
 ctx.fillStyle=color;ctx.fillRect(x,y,w*Math.max(0,value/100),h);
 ctx.strokeStyle='#52727b';ctx.strokeRect(x,y,w,h);
 ctx.fillStyle=COLORS.muted;ctx.font='10px monospace';ctx.fillText(label,x,y-7);
}
export function drawHUD(ctx,game){
 const {level,player,elapsed,score}=game;
 ctx.save();
 ctx.fillStyle='#07141dcc';ctx.fillRect(22,18,350,82);
 ctx.fillStyle=COLORS.cyan;ctx.font='bold 13px monospace';
 ctx.fillText('SEXTANT // LEVEL '+level.id+' · '+level.name,34,39);
 ctx.fillStyle=COLORS.muted;ctx.font='10px monospace';
 ctx.fillText('RING LOCKS  '+game.completed+'/'+level.goal,34,57);
 ctx.fillText('CHRONOMETER  '+elapsed.toFixed(1)+'s   ·   TRACE '+String(score).padStart(4,'0'),34,76);
 drawBar(ctx,690,34,112,9,player.battery[0],'DASH CELL',COLORS.cyan);
 drawBar(ctx,824,34,112,9,player.battery[1],'CONTAINMENT',COLORS.gold);
 ctx.restore();
}
export function drawHint(ctx,text){
 ctx.save();ctx.fillStyle='#06111add';ctx.fillRect(150,548,660,30);
 ctx.fillStyle=COLORS.cyan;ctx.textAlign='center';ctx.font='10px monospace';
 ctx.fillText(text,WIDTH/2,567);ctx.restore();
}
