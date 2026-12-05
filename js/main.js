import {WIDTH,HEIGHT} from './config.js';import {Input} from './input.js';import {AudioFX} from './audio.js';import {Renderer} from './renderer.js';import {Game} from './game.js';
const canvas=document.querySelector('#game');const ctx=canvas.getContext('2d');const input=new Input(canvas);const audio=new AudioFX();const renderer=new Renderer(ctx);const game=new Game(input,renderer,audio);
let last=performance.now();function frame(now){const dt=Math.min((now-last)/1000,.033);last=now;game.update(dt);game.render();input.endFrame();requestAnimationFrame(frame)}requestAnimationFrame(frame);
canvas.addEventListener('pointerdown',()=>audio.init(),{once:true});
