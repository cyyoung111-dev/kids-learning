const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('games.js','utf8'),start=s.indexOf('const pianoKeys85='),end=s.indexOf('// v0.119:',start);
const nodes={'piano-instrument149':{value:'piano'},'piano-feedback85':{textContent:''}};
const waves=[],oscillators=[],gains=[];
class MockAudio {
 constructor(){this.currentTime=10;this.state='running';this.destination={}}
 createPeriodicWave(real,imag){const wave={real:[...real],imag:[...imag]};waves.push(wave);return wave}
 createOscillator(){const o={frequency:{},connect(){},disconnect(){},start(t){this.started=t},stop(t){this.stopped=t??0},setPeriodicWave(w){this.wave=w;this.type='custom'}};oscillators.push(o);return o}
 createGain(){const values=[];const gain={gain:{setValueAtTime:(...a)=>values.push(a),exponentialRampToValueAtTime:(...a)=>values.push(a),cancelScheduledValues(){},setTargetAtTime:(...a)=>values.push(a)},connect(){},disconnect(){},values};gains.push(gain);return gain}
}
const ctx=vm.createContext({$:x=>nodes[x],window:{AudioContext:MockAudio},document:{querySelector:()=>null},clearTimeout(){},setTimeout(){return 1},parentMode:false});
vm.runInContext(s.slice(start,end),ctx);
const run=code=>vm.runInContext(code,ctx);
const keys=JSON.parse(run('JSON.stringify(Object.keys(pianoInstruments149))'));assert.equal(keys.length,10);
for(const id of keys){run(`pianoSelectInstrument149(${JSON.stringify(id)});if(!pianoTone85(9))throw Error("note")`);const tone=oscillators.at(-1),env=gains.at(-1).values;assert.equal(tone.frequency.value,440);assert.equal(tone.type,'custom');assert(env.every(([amp,t])=>amp>0&&amp<=.075&&t>=10));assert(env.every((v,i)=>i===0||v[1]>=env[i-1][1]));}
assert.equal(waves.length,10);assert.equal(new Set(waves.map(w=>JSON.stringify(w.imag))).size,10);
run('pianoTone85(0,0,101);pianoTone85(4,0,102);pianoExercise85=4;pianoStep85=2');assert.equal(run('pianoHeld86.size'),2);
run('pianoSelectInstrument149("organ")');assert.equal(run('pianoHeld86.size'),0);assert.equal(run('pianoPlaying85.length'),0);assert.equal(run('pianoExercise85'),4);assert.equal(run('pianoStep85'),2);assert.match(nodes['piano-feedback85'].textContent,/오르간/);
run('pianoSelectInstrument149("toString");pianoSelectInstrument149("unrecognized")');assert.equal(run('pianoInstrument149'),'organ');
const before=waves.length;run('pianoTone85(12);pianoTone85(24)');assert.equal(waves.length,before);assert.equal(oscillators.at(-1).frequency.value,1046.502);
run('for(let i=0;i<25;i++)pianoTone85(i)');assert(run('pianoPlaying85.length<=16'));
run('pianoStop85()');assert.equal(run('pianoPlaying85.length'),0);
console.log('PIANO149 instruments 10/10, distinct waveforms, shared pitch and bounded polyphony, selection stops held notes and retains score progression, cached waveforms, no storage.');
