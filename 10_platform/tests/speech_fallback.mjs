import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const text = 'Guten Morgen.';
let manifest, fallback = 0, finished = 0;
const index = new Promise(resolve => {manifest = resolve;});
const speechSynthesis = {
  getVoices: () => [],
  cancel() {},
  speak(utterance) { fallback++; utterance.onend(); }
};
class Audio {
  play() {
    const onerror = this.onerror;
    queueMicrotask(onerror);
    return Promise.reject(new Error('could not decode'));
  }
  pause() {}
  removeAttribute() {}
  load() {}
}
const win = {speechSynthesis};
runInNewContext(readFileSync(new URL('../public/test/speak.js', import.meta.url), 'utf8'), {
  window:win, document:{}, location:{hostname:'dabeideutsch.com'}, Audio, SpeechSynthesisUtterance:class {}, speechSynthesis, fetch:() => index, setTimeout
});
const {DSpeak} = win;
manifest({ok:true,json:()=>[DSpeak.key('h',text)]});
await DSpeak.ready;
DSpeak.speak(text, .8, {onEnd:() => finished++});
await new Promise(resolve => setImmediate(resolve));
assert.equal(DSpeak.el.playbackRate,.8);
assert.equal(fallback,1);
assert.equal(finished,1);
DSpeak.speak(text);
DSpeak.stop();
await new Promise(resolve => setImmediate(resolve));
assert.equal(fallback,1);
console.log('PASS double media error triggers one fallback; stopped playback does not fall back');
