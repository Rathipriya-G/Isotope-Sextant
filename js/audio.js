export class AudioFX{
 constructor(){this.ctx=null;this.enabled=true}
 init(){if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(C)this.ctx=new C()}if(this.ctx?.state==='suspended')this.ctx.resume()}
 tone(freq=220,duration=.12,type='sine',volume=.035){if(!this.enabled)return;this.init();if(!this.ctx)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,this.ctx.currentTime);g.gain.setValueAtTime(volume,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);o.connect(g).connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+duration)}
 align(){this.tone(520,.16,'triangle',.025)} hit(){this.tone(90,.3,'sawtooth',.05)} dash(){this.tone(180,.1,'square',.02)} win(){this.tone(660,.4,'sine',.04)}
}