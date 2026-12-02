(globalThis["webpackChunk_canva_web"] = globalThis["webpackChunk_canva_web"] || []).push([[77828],{

/***/ 385379:
function(_, __, __webpack_require__) {__webpack_require__.n_x = __webpack_require__.n;const __web_req__ = __webpack_require__;__web_req__(905716);globalThis._5f74ec40302898c5a55451c9fbd04240 = globalThis._5f74ec40302898c5a55451c9fbd04240 || {};(function(__c) {var BPc=async function(a,b,c){const d=APc()();try{const e=__c.y(a.Fj.context),f=d.r(await d.s(a.fetch(b.url,{signal:c})));if(!f.ok)throw Error(`Audio file fetch failed with ${f.status}`);const g=d.r(await d.s(f.arrayBuffer()));return e.decodeAudioData(g)}finally{d.s()}},DPc=function(a,b,c,d){if(d){var e=a.cache.get(b);e||(e={buffer:c,O_:new Set},c.catch(CPc.wrap(()=>{a.cache.delete(b)})),a.cache.set(b,e));e.O_.add(d);d.addEventListener("abort",()=>{e?.O_.delete(d);e&&e.O_.size===0&&a.cache.delete(b);
e=void 0},{once:!0})}},CPc=__webpack_require__(815703).F;var APc=__webpack_require__(929846)._;var EPc,FPc;EPc=(...a)=>fetch(...a);
FPc=class{async vc(a,b,c){const d=APc()();try{__c.w(b.ba>=0&&b.K>=0);const m=__c.es(this.fk,a);if(m){var e=this.cache.get(a)?.buffer||BPc(this,m,c);DPc(this,a,e,c);var f=d.r(await d.s(e)),g=b.K-f.duration*1E6;if(b.ba===0&&(g>=0||Math.abs(g)<=100))return f;var h=b.K/1E6*f.sampleRate;if(h<=0)return f;var k=new AudioBuffer({length:h,numberOfChannels:f.numberOfChannels,sampleRate:f.sampleRate}),l=Math.floor(f.sampleRate*b.ba/1E6);for(a=0;a<f.numberOfChannels;a++){const n=f.getChannelData(a).subarray(l,
l+h);k.copyToChannel(n,a)}return k}}finally{d.s()}}constructor(a,b,c=EPc){this.Fj=a;this.fk=b;this.fetch=c;this.cache=new Map}};__c.ZCa={};__c.ZCa.$ub=FPc;
}).call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240);}

}])
//# sourceMappingURL=sourcemaps/361a5f0665c474ba.js.map