(()=>{function Ld(){let i,e,t,n,s,r,o,a=!0,l=.8,c=[],h={},u,f,d=new Set;function p(v,y=0){let _=i.createGain();return _.gain.value=y,_.connect(v),_}function x(v,y){let _=p(e),w=i.createBiquadFilter();return w.type="bandpass",w.frequency.value=v,w.Q.value=y,o.connect(w).connect(_),_}function g(){let v=window.AudioContext||window.webkitAudioContext;i=new v;let y=i.createDynamicsCompressor();y.threshold.value=-13,y.ratio.value=5,y.attack.value=.004,y.release.value=.16;let _=i.createWaveShaper();_.curve=Float32Array.from({length:4097},(A,I)=>{let M=I/2048-1;return Math.abs(M)<.72?M:Math.sign(M)*(.72+.25*Math.tanh((Math.abs(M)-.72)/.25))}),y.connect(_).connect(i.destination),e=p(y,l),t=p(e);for(let[A,I]of Object.entries(globalThis.carSounds)){let M=new Int16Array(Uint8Array.from(atob(I),N=>N.charCodeAt(0)).buffer),S=i.createBuffer(1,M.length,24e3);S.copyToChannel(Float32Array.from(M,N=>N/32768),0),h[A]=S}u=i.createBufferSource(),u.buffer=h.rev,u.loop=!0,f=p(e),u.connect(f),u.start(),n=i.createBiquadFilter(),n.type="lowpass",n.connect(t);for(let[A,I]of[["triangle",.64],["sawtooth",.31],["triangle",.32],["sawtooth",.16]]){let M=i.createOscillator();M.type=A,M.connect(p(n,I)),M.start(),c.push(M)}let w=i.createBuffer(1,i.sampleRate*2,i.sampleRate),b=w.getChannelData(0);for(let A=0;A<b.length;A++)b[A]=2*Math.random()-1;o=i.createBufferSource(),o.buffer=w,o.loop=!0,o.start(),s=x(540,.64),r=x(1790,4)}function m(v,y,_=.045){v.setTargetAtTime(y,i.currentTime,_)}return{start(){if(a)try{i||g(),i.state!=="running"&&i.resume().catch(console.warn)}catch(v){console.warn(v)}},configure(v,y){a=v,l=y,e&&m(e.gain,v?l:0,.012)},update(v){if(!e)return;let y=a&&v.state==="running"&&!v.driver.outside&&!v.driver.transition;if(v.state!=="running")for(let M of d)M.stop();let _=Math.abs(v.car.speed),w=Math.min(1,Math.max(0,v.car.acceleration/7)),b=v.vehicleId==="furia"?3:v.vehicle.height>1.7?1.65:2,A=v.rpm*b/60;[1,2.005,3,5.01].forEach((M,S)=>m(c[S].frequency,A*M)),m(u.playbackRate,Math.max(.21,A/120),.07),m(f.gain,y?.15+.55*w:0),m(n.frequency,440+w*970+v.rpm*.17),m(t.gain,y?.29+.21*w+.09*Math.min(1,_/30):0),m(s.gain,y?Math.min(.22,_*.004):0);let I=Math.abs(v.car.slip)+(v.braking?_*.14:0);m(r.gain,y?Math.min(.48,Math.max(0,I-1.6)*.12):0)},cue(v){if(!a||!e||!v)return;if(h[v]){let w=i.createBufferSource();w.buffer=h[v],w.connect(e),d.add(w),w.onended=()=>d.delete(w),w.start();return}let y=v==="crash";(y?[165]:v==="complete"?[523,659,784]:[523,659]).forEach((w,b)=>{let A=i.currentTime+b*.1,I=i.createOscillator(),M=p(e);if(I.frequency.value=w,y){I.type="triangle",I.frequency.exponentialRampToValueAtTime(44,A+.24);let S=i.createBufferSource();S.buffer=o.buffer,S.connect(p(M,.48)),S.start(A,0,.18)}M.gain.setValueAtTime(0,A),M.gain.linearRampToValueAtTime(y?.87:.16,A+.009),M.gain.exponentialRampToValueAtTime(1e-4,A+.48),I.connect(M),I.start(A),I.stop(A+.5)})}}}function Dd(i){let e=null,t=0,n=0,s,r,o=125;function a(){i.style.setProperty("--turn",n+"deg"),i.setAttribute("aria-valuenow",Math.round(n/o*100))}function l(){e=null,n=0,i.classList.remove("held"),a()}i.onpointerdown=c=>{if(e!==null)return;c.preventDefault();let h=i.getBoundingClientRect();s=h.left+h.width/2,r=h.top+h.height/2,!(Math.hypot(c.clientX-s,c.clientY-r)<h.width*.13)&&(e=c.pointerId,i.setPointerCapture(e),i.classList.add("held"),t=Math.atan2(c.clientY-r,c.clientX-s))},i.onpointermove=c=>{if(e!==c.pointerId||Math.hypot(c.clientX-s,c.clientY-r)<12)return;let h=Math.atan2(c.clientY-r,c.clientX-s),u=h-t;n=Math.max(-o,Math.min(o,n+Math.atan2(Math.sin(u),Math.cos(u))*180/Math.PI)),t=h,a()};for(let c of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(c,h=>{e===h.pointerId&&l()});return{reset:l,value:()=>n/o}}var Sf=0,Oh=1,wf=2;var oa=1,Ef=2,bi=3,zn=0,En=1,Xt=2,zi=0,Ss=1,Bh=2,zh=3,Hh=4,Tf=5,ji=100,Af=101,Rf=102,Cf=103,If=104,Pf=200,Lf=201,Df=202,Nf=203,ic=204,sc=205,Uf=206,Ff=207,Of=208,Bf=209,zf=210,Hf=211,kf=212,Vf=213,Gf=214,Tc=0,Ac=1,Rc=2,ws=3,Cc=4,Ic=5,Pc=6,Lc=7,Dc=0,Wf=1,Xf=2,Hi=0,qf=1,Zf=2,Yf=3,Nc=4,Kf=5,Jf=6,$f=7,Th="attached",jf="detached",kh=300,Hs=301,ks=302,ts=303,Uc=304,aa=306,$n=1e3,Kn=1001,vr=1002,hn=1003,Fc=1004;var Vs=1005;var un=1006,Br=1007;var kn=1008;var Vn=1009,Vh=1010,Gh=1011,zr=1012,Oc=1013,ns=1014,jn=1015,is=1016,Bc=1017,zc=1018,Hr=1020,Wh=35902,Xh=35899,qh=1021,Zh=1022,Gn=1023,Mr=1026,kr=1027,Hc=1028,kc=1029,Yh=1030,Vc=1031;var Gc=1033,ca=33776,la=33777,ha=33778,ua=33779,Wc=35840,Xc=35841,qc=35842,Zc=35843,Yc=36196,Kc=37492,Jc=37496,$c=37808,jc=37809,Qc=37810,el=37811,tl=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,cl=37819,ll=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,gl=36285,xl=36286,Qf=2200,ep=2201,tp=2202,Es=2300,Ts=2301,nc=2302,vs=2400,Ms=2401,yo=2402,_l=2500,np=2501,Kh=0,da=1,Vr=2,ip=3200,sp=3201;var yl=0,rp=1,ki="",kt="srgb",dn="srgb-linear",vo="linear",Ot="srgb";var ys=7680;var Ah=519,op=512,ap=513,cp=514,Jh=515,lp=516,hp=517,up=518,dp=519,rc=35044;var $h="300 es",oi=2e3,Mo=2001;var mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,mo=Math.PI/180,As=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function jh(i,e){return(i%e+e)%e}function am(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cm(i,e,t){return i!==e?(t-i)/(e-i):0}function go(i,e,t){return(1-t)*i+t*e}function lm(i,e,t,n){return go(i,e,1-Math.exp(-t*n))}function hm(i,e=1){return e-Math.abs(jh(i,e*2)-e)}function um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pm(i,e){return i+Math.random()*(e-i)}function mm(i){return i*(.5-Math.random())}function gm(i){i!==void 0&&(Nd=i);let e=Nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xm(i){return i*mo}function _m(i){return i*As}function ym(i){return(i&i-1)===0&&i!==0}function vm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vn={DEG2RAD:mo,RAD2DEG:As,generateUUID:Jn,clamp:vt,euclideanModulo:jh,mapLinear:am,inverseLerp:cm,lerp:go,damp:lm,pingpong:hm,smoothstep:um,smootherstep:dm,randInt:fm,randFloat:pm,randFloatSpread:mm,seededRandom:gm,degToRad:xm,radToDeg:_m,isPowerOfTwo:ym,ceilPowerOfTwo:vm,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:bm,normalize:Ft,denormalize:ri},Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let w=Math.sqrt(y),b=Math.atan2(w,m*v);g=Math.sin(g*b)/w,a=Math.sin(a*b)/w}let _=a*v;if(l=l*g+f*_,c=c*g+d*_,h=h*g+p*_,u=u*g+x*_,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new P,Ud=new Kt,gt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],y=s[4],_=s[7],w=s[2],b=s[5],A=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*g+a*y+l*b,r[6]=o*m+a*_+l*A,r[1]=c*x+h*v+u*w,r[4]=c*g+h*y+u*b,r[7]=c*m+h*_+u*A,r[2]=f*x+d*v+p*w,r[5]=f*g+d*y+p*b,r[8]=f*m+d*_+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new gt;function Qh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=br("canvas");return i.style.display="block",i}var Fd={};function Sr(i){i in Fd||(Fd[i]=!0,console.warn(i))}function pp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Od=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let i={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dn]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var At=Sm();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=br("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($l(s[o].image)):r.push($l(s[o]))}else r=$l(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Em=0,jl=new P,tn=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=un,o=kn,a=Gn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Jn(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=kh;tn.DEFAULT_ANISOTROPY=1;var Dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,w=(m+1)/2,b=(h+f)/4,A=(u+x)/4,I=(p+g)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=A/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=I/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new tn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends ac{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),Aa.subVectors(this.max,no),nr.subVectors(e.a,no),ir.subVectors(e.b,no),sr.subVectors(e.c,no),qi.subVectors(ir,nr),Zi.subVectors(sr,ir),ms.subVectors(nr,sr);let t=[0,-qi.z,qi.y,0,-Zi.z,Zi.y,0,-ms.z,ms.y,qi.z,0,-qi.x,Zi.z,0,-Zi.x,ms.z,0,-ms.x,-qi.y,qi.x,0,-Zi.y,Zi.x,0,-ms.y,ms.x,0];return!Ql(t,nr,ir,sr,Aa)||(t=[1,0,0,0,1,0,0,0,1],!Ql(t,nr,ir,sr,Aa))?!1:(Ra.crossVectors(qi,Zi),t=[Ra.x,Ra.y,Ra.z],Ql(t,nr,ir,sr,Aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new P,new P,new P,new P,new P,new P,new P,new P],ni=new P,Ta=new wn,nr=new P,ir=new P,sr=new P,qi=new P,Zi=new P,ms=new P,no=new P,Aa=new P,Ra=new P,gs=new P;function Ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tm=new wn,io=new P,eh=new P,Cn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(eh)),this.expandByPoint(io.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new P,th=new P,Ca=new P,Yi=new P,nh=new P,Ia=new P,ih=new P,Rs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){th.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(th);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ca),a=Yi.dot(this.direction),l=-Yi.dot(Ca),c=Yi.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(th).addScaledVector(Ca,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){nh.subVectors(t,e),Ia.subVectors(n,e),ih.crossVectors(nh,Ia);let o=this.direction.dot(ih),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,e);let l=a*this.direction.dot(Ia.crossVectors(Yi,Ia));if(l<0)return null;let c=a*this.direction.dot(nh.cross(Yi));if(c<0||l+c>o)return null;let h=-a*Yi.dot(ih);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Rm)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Ki.crossVectors(n,On),Ki.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ki.crossVectors(n,On)),Ki.normalize(),Pa.crossVectors(On,Ki),s[0]=Ki.x,s[4]=Pa.x,s[8]=On.x,s[1]=Ki.y,s[5]=Pa.y,s[9]=On.y,s[2]=Ki.z,s[6]=Pa.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],y=n[7],_=n[11],w=n[15],b=s[0],A=s[4],I=s[8],M=s[12],S=s[1],N=s[5],U=s[9],H=s[13],Y=s[2],$=s[6],ee=s[10],pe=s[14],J=s[3],ve=s[7],Ie=s[11],De=s[15];return r[0]=o*b+a*S+l*Y+c*J,r[4]=o*A+a*N+l*$+c*ve,r[8]=o*I+a*U+l*ee+c*Ie,r[12]=o*M+a*H+l*pe+c*De,r[1]=h*b+u*S+f*Y+d*J,r[5]=h*A+u*N+f*$+d*ve,r[9]=h*I+u*U+f*ee+d*Ie,r[13]=h*M+u*H+f*pe+d*De,r[2]=p*b+x*S+g*Y+m*J,r[6]=p*A+x*N+g*$+m*ve,r[10]=p*I+x*U+g*ee+m*Ie,r[14]=p*M+x*H+g*pe+m*De,r[3]=v*b+y*S+_*Y+w*J,r[7]=v*A+y*N+_*$+w*ve,r[11]=v*I+y*U+_*ee+w*Ie,r[15]=v*M+y*H+_*pe+w*De,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,y=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,_=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,w=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,b=t*v+n*y+s*_+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=v*A,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*m-n*f*m)*A,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=y*A,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*A,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=_*A,e[9]=(p*u*r-h*x*r-p*n*d+t*x*d+h*n*m-t*u*m)*A,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=w*A,e[13]=(h*x*s-p*u*s+p*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(p*a*s-o*x*s-p*n*l+t*x*l+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=l*c,y=l*h,_=l*u,w=n.x,b=n.y,A=n.z;return s[0]=(1-(x+m))*w,s[1]=(d+_)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(f+m))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(p+y)*A,s[9]=(g-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let c=1/r,h=1/o,u=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===oi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Mo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===oi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Mo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new P,ii=new Qe,Am=new P(0,0,0),Rm=new P(1,1,1),Ki=new P,Pa=new P,On=new P,zd=new Qe,Hd=new Kt,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cm=0,kd=new P,or=new Kt,Ri=new Qe,La=new P,so=new P,Im=new P,Pm=new Kt,Vd=new P(1,0,0),Gd=new P(0,1,0),Wd=new P(0,0,1),Xd={type:"added"},Lm={type:"removed"},ar={type:"childadded",child:null},sh={type:"childremoved",child:null},Bt=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new In,n=new Kt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new gt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Gd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Gd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?La.copy(e):La.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(so,La,this.up):Ri.lookAt(La,so,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Ri),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),ar.child=e,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lm),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new P(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new P,Ci=new P,rh=new P,Ii=new P,cr=new P,lr=new P,qd=new P,oh=new P,ah=new P,ch=new P,lh=new Dt,hh=new Dt,uh=new Dt,Li=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ci.subVectors(n,t),rh.subVectors(e,t);let o=si.dot(si),a=si.dot(Ci),l=si.dot(rh),c=Ci.dot(Ci),h=Ci.dot(rh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return lh.setScalar(0),hh.setScalar(0),uh.setScalar(0),lh.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,n),uh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lh,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(uh,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ci.subVectors(e,t),si.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),lr.subVectors(r,n),oh.subVectors(e,n);let l=cr.dot(oh),c=lr.dot(oh);if(l<=0&&c<=0)return t.copy(n);ah.subVectors(e,s);let h=cr.dot(ah),u=lr.dot(ah);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(cr,o);ch.subVectors(e,r);let d=cr.dot(ch),p=lr.dot(ch);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(lr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return qd.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(qd,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(cr,o).addScaledVector(lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Da={h:0,s:0,l:0};function dh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=jh(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dh(o,r,e+1/3),this.g=dh(o,r,e),this.b=dh(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=mp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return At.workingToColorSpace(xn.copy(this),e),Math.round(vt(xn.r*255,0,255))*65536+Math.round(vt(xn.g*255,0,255))*256+Math.round(vt(xn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=kt){At.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Da);let n=go(Ji.h,Da.h,t),s=go(Ji.s,Da.s,t),r=go(Ji.l,Da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ct;ct.NAMES=mp;var Dm=0,_n=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ss,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},en=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new P,Na=new Te,Nm=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var Cs=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Is=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Um=0,Yn=new Qe,fh=new Bt,hr=new P,Bn=new wn,ro=new wn,cn=new P,Lt=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qh(e)?Is:Cs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return fh.lookAt(e),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Bn.min,ro.min),Bn.expandByPoint(cn),cn.addVectors(Bn.max,ro.max),Bn.expandByPoint(cn)):(Bn.expandByPoint(ro.min),Bn.expandByPoint(ro.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(hr.fromBufferAttribute(e,c),cn.add(hr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new P,l[I]=new P;let c=new P,h=new P,u=new P,f=new Te,d=new Te,p=new Te,x=new P,g=new P;function m(I,M,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let N=1/(d.x*p.y-p.x*d.y);isFinite(N)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(N),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(N),a[I].add(x),a[M].add(x),a[S].add(x),l[I].add(g),l[M].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,M=v.length;I<M;++I){let S=v[I],N=S.start,U=S.count;for(let H=N,Y=N+U;H<Y;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let y=new P,_=new P,w=new P,b=new P;function A(I){w.fromBufferAttribute(s,I),b.copy(w);let M=a[I];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(b,M);let N=_.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,N)}for(let I=0,M=v.length;I<M;++I){let S=v[I],N=S.start,U=S.count;for(let H=N,Y=N+U;H<Y;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zd=new Qe,xs=new Rs,Ua=new Cn,Yd=new P,Fa=new P,Oa=new P,Ba=new P,ph=new P,za=new P,Kd=new P,Ha=new P,wt=class extends Bt{constructor(e=new Lt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ph.fromBufferAttribute(u,e),o?za.addScaledVector(ph,h):za.addScaledVector(ph.sub(t),h))}t.add(za)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(Ua.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ua,Yd)===null||xs.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&(Zd.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Zd),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=y;_<w;_+=3){let b=a.getX(_),A=a.getX(_+1),I=a.getX(_+2);s=ka(this,m,e,n,c,h,u,b,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=ka(this,o,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=y;_<w;_+=3){let b=_,A=_+1,I=_+2;s=ka(this,m,e,n,c,h,u,b,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,y=g+1,_=g+2;s=ka(this,o,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Fm(i,e,t,n,s,r,o,a){let l;if(e.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zn,a),l===null)return null;Ha.copy(a),Ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:i}}function ka(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Fa),i.getVertexPosition(l,Oa),i.getVertexPosition(c,Ba);let h=Fm(i,e,t,n,Fa,Oa,Ba,Kd);if(h){let u=new P;Li.getBarycoord(Kd,Fa,Oa,Ba,u),s&&(h.uv=Li.getInterpolatedAttribute(s,a,l,c,u,new Te)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,u,new Te)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Li.getNormal(Fa,Oa,Ba,f.normal),h.face=f,h.barycoord=u}return h}var Jt=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function p(x,g,m,v,y,_,w,b,A,I,M){let S=_/A,N=w/I,U=_/2,H=w/2,Y=b/2,$=A+1,ee=I+1,pe=0,J=0,ve=new P;for(let Ie=0;Ie<ee;Ie++){let De=Ie*N-H;for(let qe=0;qe<$;qe++){let q=qe*S-U;ve[x]=q*v,ve[g]=De*y,ve[m]=Y,c.push(ve.x,ve.y,ve.z),ve[x]=0,ve[g]=0,ve[m]=b>0?1:-1,h.push(ve.x,ve.y,ve.z),u.push(qe/A),u.push(1-Ie/I),pe+=1}}for(let Ie=0;Ie<I;Ie++)for(let De=0;De<A;De++){let qe=f+De+$*Ie,q=f+De+$*(Ie+1),et=f+(De+1)+$*(Ie+1),pt=f+(De+1)+$*Ie;l.push(qe,q,pt),l.push(q,et,pt),J+=6}a.addGroup(d,J,M),d+=J,f+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function Om(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var gp={clone:Gs,merge:Mn},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=Om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wo=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new P,Jd=new Te,$d=new Te,Qt=class extends wo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,$d),t.subVectors($d,Jd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ur=-90,dr=1,Er=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(ur,dr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(ur,dr,e,t);r.layers=this.layers,this.add(r);let o=new Qt(ur,dr,e,t);o.layers=this.layers,this.add(o);let a=new Qt(ur,dr,e,t);a.layers=this.layers,this.add(a);let l=new Qt(ur,dr,e,t);l.layers=this.layers,this.add(l);let c=new Qt(ur,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eo=class extends tn{constructor(e=[],t=Hs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Jt(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:zi});r.uniforms.tEquirect.value=t;let o=new wt(s,r),a=t.minFilter;return t.minFilter===kn&&(t.minFilter=un),new Er(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_t=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var To=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ao=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new P,Qi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rr=class extends _n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fr,oo=new P,pr=new P,mr=new P,gr=new Te,ao=new Te,xp=new Qe,Va=new P,co=new P,Ga=new P,jd=new Te,mh=new Te,Qd=new Te,Ro=class extends Bt{constructor(e=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ps(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Qi(n,3,0,!1)),fr.setAttribute("uv",new Qi(n,2,3,!1))}this.geometry=fr,this.material=e,this.center=new Te(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),xp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Wa(Va.set(-.5,-.5,0),mr,o,pr,s,r),Wa(co.set(.5,-.5,0),mr,o,pr,s,r),Wa(Ga.set(.5,.5,0),mr,o,pr,s,r),jd.set(0,0),mh.set(1,0),Qd.set(1,1);let a=e.ray.intersectTriangle(Va,co,Ga,!1,oo);if(a===null&&(Wa(co.set(-.5,.5,0),mr,o,pr,s,r),mh.set(0,1),a=e.ray.intersectTriangle(Va,Ga,co,!1,oo),a===null))return;let l=e.ray.origin.distanceTo(oo);l<e.near||l>e.far||t.push({distance:l,point:oo.clone(),uv:Li.getInterpolation(oo,Va,co,Ga,jd,mh,Qd,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Wa(i,e,t,n,s,r){gr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ao.x=r*gr.x-s*gr.y,ao.y=s*gr.x+r*gr.y):ao.copy(gr),i.copy(e),i.x+=ao.x,i.y+=ao.y,i.applyMatrix4(xp)}var ef=new P,tf=new Dt,nf=new Dt,km=new P,sf=new Qe,Xa=new P,gh=new Cn,rf=new Qe,xh=new Rs,Co=class extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Th,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gh.copy(this.boundingSphere),gh.applyMatrix4(s),e.ray.intersectsSphere(gh)!==!1&&(rf.copy(s).invert(),xh.copy(e.ray).applyMatrix4(rf),!(this.boundingBox!==null&&xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;tf.fromBufferAttribute(s.attributes.skinIndex,e),nf.fromBufferAttribute(s.attributes.skinWeight,e),ef.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=nf.getComponent(r);if(o!==0){let a=tf.getComponent(r);sf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(km.copy(ef).applyMatrix4(sf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ls=class extends tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=hn,h=hn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},of=new Qe,Vm=new Qe,Io=class i{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Vm;of.multiplyMatrices(a,t[r]),of.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ls(t,e,e,Gn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Cr),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},es=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new Qe,af=new Qe,qa=[],cf=new wn,Gm=new Qe,lo=new wt,ho=new Cn,Ni=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),cf.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(cf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),ho.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),af.multiplyMatrices(n,xr),lo.matrixWorld=af,lo.raycast(e,qa);for(let o=0,a=qa.length;o<a;o++){let l=qa[o];l.instanceId=r,l.object=this,t.push(l)}qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(s*this.count),s,this.count,Hc,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_h=new P,Wm=new P,Xm=new gt,fi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_h.subVectors(n,t).cross(Wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_h),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xm.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Cn,qm=new Te(.5,.5),Za=new P,Ir=class{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,m-p,w-v).normalize(),s[1].setComponents(c+o,d+h,m+p,w+v).normalize(),s[2].setComponents(c+a,d+u,m+x,w+y).normalize(),s[3].setComponents(c-a,d-u,m-x,w-y).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,m-g,w-_).normalize();else if(s[4].setComponents(c-l,d-f,m-g,w-_).normalize(),t===oi)s[5].setComponents(c+l,d+f,m+g,w+_).normalize();else if(t===Mo)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=qm.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new P,hc=new P,lf=new Qe,uo=new Rs,Ya=new Cn,yh=new P,hf=new P,Ds=class extends Bt{constructor(e=new Lt,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)lc.fromBufferAttribute(t,s-1),hc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lc.distanceTo(hc);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;lf.copy(s).invert(),uo.copy(e.ray).applyMatrix4(lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),y=Ka(this,e,uo,l,m,v,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Ka(this,e,uo,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=Ka(this,e,uo,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ka(this,e,uo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ka(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(lc.fromBufferAttribute(a,s),hc.fromBufferAttribute(a,r),t.distanceSqToSegment(lc,hc,yh,hf)>n)return;yh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yh);if(!(c<e.near||c>e.far))return{distance:c,point:hf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var uf=new P,df=new P,Po=class extends Ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),df.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uf.distanceTo(df);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lo=class extends Ds{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Lr=class extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ff=new Qe,Rh=new Rs,Ja=new Cn,$a=new P,Do=class extends Bt{constructor(e=new Lt,t=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;ff.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);$a.fromBufferAttribute(u,g),pf($a,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)$a.fromBufferAttribute(u,p),pf($a,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pf(i,e,t,n,s,r,o){let a=Rh.distanceSqToPoint(i);if(a<t){let l=new P;Rh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Pn=class extends tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},No=class extends tn{constructor(e,t,n=ns,s,r,o,a=hn,l=hn,c,h=Mr,u=1){if(h!==Mr&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uo=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fo=class i extends Lt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,g=new P,m=new P;for(let v=0;v<=p;v++){let y=0,_=0,w=0,b=0;if(v<=n){let M=v/n,S=M*Math.PI/2;_=-h-e*Math.cos(S),w=e*Math.sin(S),b=-e*Math.cos(S),y=M*u}else if(v<=n+r){let M=(v-n)/r;_=-h+M*t,w=e,b=0,y=u+M*f}else{let M=(v-n-r)/n,S=M*Math.PI/2;_=h+e*Math.sin(S),w=e*Math.cos(S),b=e*Math.sin(S),y=u+f+M*u}let A=Math.max(0,Math.min(1,y/d)),I=0;v===0?I=.5/s:v===p&&(I=-.5/s);for(let M=0;M<=s;M++){let S=M/s,N=S*Math.PI*2,U=Math.sin(N),H=Math.cos(N);m.x=-w*H,m.y=_,m.z=w*U,a.push(m.x,m.y,m.z),g.set(-w*H,b,w*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(S+I,A)}if(v>0){let M=(v-1)*x;for(let S=0;S<s;S++){let N=M+S,U=M+S+1,H=v*x+S,Y=v*x+S+1;o.push(N,U,H),o.push(U,Y,H)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xi=class i extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ln=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function v(){let _=new P,w=new P,b=0,A=(t-e)/n;for(let I=0;I<=r;I++){let M=[],S=I/r,N=S*(t-e)+e;for(let U=0;U<=s;U++){let H=U/s,Y=H*l+a,$=Math.sin(Y),ee=Math.cos(Y);w.x=N*$,w.y=-S*n+g,w.z=N*ee,u.push(w.x,w.y,w.z),_.set($,A,ee).normalize(),f.push(_.x,_.y,_.z),d.push(H,1-S),M.push(p++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let S=x[M][I],N=x[M+1][I],U=x[M+1][I+1],H=x[M][I+1];(e>0||M!==0)&&(h.push(S,N,H),b+=3),(t>0||M!==r-1)&&(h.push(N,U,H),b+=3)}c.addGroup(m,b,0),m+=b}function y(_){let w=p,b=new Te,A=new P,I=0,M=_===!0?e:t,S=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),p++;let N=p;for(let U=0;U<=s;U++){let Y=U/s*l+a,$=Math.cos(Y),ee=Math.sin(Y);A.x=M*ee,A.y=g*S,A.z=M*$,u.push(A.x,A.y,A.z),f.push(0,S,0),b.x=$*.5+.5,b.y=ee*.5*S+.5,d.push(b.x,b.y),p++}for(let U=0;U<s;U++){let H=w+U,Y=N+U;_===!0?h.push(Y,Y+1,H):h.push(Y+1,Y,H),I+=3}c.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new Qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dr=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends Dr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ja=new P,vh=new tu,Mh=new tu,bh=new tu,Nr=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ja.subVectors(s[0],s[1]).add(s[0]),c=ja);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ja.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ja),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),vh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Mh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),bh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Mh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),bh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(vh.calc(l),Mh.calc(l),bh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Zm(i,e){let t=1-i;return t*t*e}function Ym(i,e){return 2*(1-i)*i*e}function Km(i,e){return i*i*e}function xo(i,e,t,n){return Zm(i,e)+Ym(i,t)+Km(i,n)}function Jm(i,e){let t=1-i;return t*t*t*e}function $m(i,e){let t=1-i;return 3*t*t*i*e}function jm(i,e){return 3*(1-i)*i*i*e}function Qm(i,e){return i*i*i*e}function _o(i,e,t,n,s){return Jm(i,e)+$m(i,t)+jm(i,n)+Qm(i,s)}var Oo=class extends Hn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(e,s.x,r.x,o.x,a.x),_o(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dc=class extends Hn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(e,s.x,r.x,o.x,a.x),_o(e,s.y,r.y,o.y,a.y),_o(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends Hn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends Hn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Hn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Hn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y),xo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(mf(a,l.x,c.x,h.x,u.x),mf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},pc=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:Nr,CubicBezierCurve:Oo,CubicBezierCurve3:dc,EllipseCurve:Dr,LineCurve:Bo,LineCurve3:fc,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Ho,SplineCurve:ko}),mc=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new pc[s.type]().fromJSON(s))}return this}},Vo=class extends mc{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new zo(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Oo(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Dr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ur=class extends Vo{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vo().fromJSON(s))}return this}};function eg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_p(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=rg(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Go(r,o,t,a,l,c,0),o}function _p(i,e,t,n,s){let r;if(s===gg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=gf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=gf(o/n|0,i[o],i[o+1],r);return r&&Fr(r,r.next)&&(Xo(r),r=r.next),r}function Ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Go(i,e,t,n,s,r,o){if(!i)return;!o&&r&&hg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ng(i,n,s,r):tg(i)){e.push(l.i,i.i,c.i),Xo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ig(Ns(i),e),Go(i,e,t,n,s,r,2)):o===2&&sg(i,e,t,n,s,r):Go(Ns(i),e,t,n,s,r,1);break}}}function tg(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&po(s,a,r,l,o,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ng(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=Ch(d,p,e,t,n),v=Ch(x,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&po(a,h,l,u,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&po(a,h,l,u,c,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&po(a,h,l,u,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&po(a,h,l,u,c,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ig(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Fr(n,s)&&vp(n,t,t.next,s)&&Wo(n,s)&&Wo(s,n)&&(e.push(n.i,t.i,s.i),Xo(t),Xo(t.next),t=i=s),t=t.next}while(t!==i);return Ns(t)}function sg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fg(o,a)){let l=Mp(o,a);o=Ns(o,o.next),l=Ns(l,l.next),Go(o,e,t,n,s,r,0),Go(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function rg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=_p(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dg(c))}s.sort(og);for(let r=0;r<s.length;r++)t=ag(s[r],t);return t}function og(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ag(i,e){let t=cg(i,e);if(!t)return e;let n=Mp(t,i);return Ns(n,n.next),Ns(t,t.next)}function cg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Fr(i,t))return t;do{if(Fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&yp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Wo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&lg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function lg(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function hg(i,e,t,n){let s=i;do s.z===0&&(s.z=Ch(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ug(s)}function ug(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ch(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function po(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&yp(i,e,t,n,s,r,o,a)}function fg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pg(i,e)&&(Wo(i,e)&&Wo(e,i)&&mg(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||Fr(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fr(i,e){return i.x===e.x&&i.y===e.y}function vp(i,e,t,n){let s=ec(Zt(i,e,t)),r=ec(Zt(i,e,n)),o=ec(Zt(t,n,i)),a=ec(Zt(t,n,e));return!!(s!==r&&o!==a||s===0&&Qa(i,t,e)||r===0&&Qa(i,n,e)||o===0&&Qa(t,i,n)||a===0&&Qa(t,e,n))}function Qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ec(i){return i>0?1:i<0?-1:0}function pg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wo(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function mg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mp(i,e){let t=Ih(i.i,i.x,i.y),n=Ih(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gf(i,e,t,n){let s=Ih(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ih(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ph=class{static triangulate(e,t,n=2){return eg(e,t,n)}},bs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xf(e),_f(n,e);let o=e.length;t.forEach(xf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,_f(n,t[l]);let a=Ph.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _f(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qo=class i extends Lt{constructor(e=new Ur([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:xg,y,_=!1,w,b,A,I;m&&(y=m.getSpacedPoints(h),_=!0,f=!1,w=m.computeFrenetFrames(h,!1),b=new P,A=new P,I=new P),f||(g=0,d=0,p=0,x=0);let M=a.extractPoints(c),S=M.shape,N=M.holes;if(!bs.isClockWise(S)){S=S.reverse();for(let fe=0,ne=N.length;fe<ne;fe++){let ce=N[fe];bs.isClockWise(ce)&&(N[fe]=ce.reverse())}}function H(fe){let ce=10000000000000001e-36,re=fe[0];for(let Se=1;Se<=fe.length;Se++){let Me=Se%fe.length,xe=fe[Me],Xe=xe.x-re.x,We=xe.y-re.y,C=Xe*Xe+We*We,E=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(re.x),Math.abs(re.y)),j=ce*E*E;if(C<=j){fe.splice(Me,1),Se--;continue}re=xe}}H(S),N.forEach(H);let Y=N.length,$=S;for(let fe=0;fe<Y;fe++){let ne=N[fe];S=S.concat(ne)}function ee(fe,ne,ce){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(ne,ce)}let pe=S.length;function J(fe,ne,ce){let re,Se,Me,xe=fe.x-ne.x,Xe=fe.y-ne.y,We=ce.x-fe.x,C=ce.y-fe.y,E=xe*xe+Xe*Xe,j=xe*C-Xe*We;if(Math.abs(j)>Number.EPSILON){let le=Math.sqrt(E),de=Math.sqrt(We*We+C*C),ae=ne.x-Xe/le,Je=ne.y+xe/le,Ne=ce.x-C/de,He=ce.y+We/de,Be=((Ne-ae)*C-(He-Je)*We)/(xe*C-Xe*We);re=ae+xe*Be-fe.x,Se=Je+Xe*Be-fe.y;let we=re*re+Se*Se;if(we<=2)return new Te(re,Se);Me=Math.sqrt(we/2)}else{let le=!1;xe>Number.EPSILON?We>Number.EPSILON&&(le=!0):xe<-Number.EPSILON?We<-Number.EPSILON&&(le=!0):Math.sign(Xe)===Math.sign(C)&&(le=!0),le?(re=-Xe,Se=xe,Me=Math.sqrt(E)):(re=xe,Se=Xe,Me=Math.sqrt(E/2))}return new Te(re/Me,Se/Me)}let ve=[];for(let fe=0,ne=$.length,ce=ne-1,re=fe+1;fe<ne;fe++,ce++,re++)ce===ne&&(ce=0),re===ne&&(re=0),ve[fe]=J($[fe],$[ce],$[re]);let Ie=[],De,qe=ve.concat();for(let fe=0,ne=Y;fe<ne;fe++){let ce=N[fe];De=[];for(let re=0,Se=ce.length,Me=Se-1,xe=re+1;re<Se;re++,Me++,xe++)Me===Se&&(Me=0),xe===Se&&(xe=0),De[re]=J(ce[re],ce[Me],ce[xe]);Ie.push(De),qe=qe.concat(De)}let q;if(g===0)q=bs.triangulateShape($,N);else{let fe=[],ne=[];for(let ce=0;ce<g;ce++){let re=ce/g,Se=d*Math.cos(re*Math.PI/2),Me=p*Math.sin(re*Math.PI/2)+x;for(let xe=0,Xe=$.length;xe<Xe;xe++){let We=ee($[xe],ve[xe],Me);Fe(We.x,We.y,-Se),re===0&&fe.push(We)}for(let xe=0,Xe=Y;xe<Xe;xe++){let We=N[xe];De=Ie[xe];let C=[];for(let E=0,j=We.length;E<j;E++){let le=ee(We[E],De[E],Me);Fe(le.x,le.y,-Se),re===0&&C.push(le)}re===0&&ne.push(C)}}q=bs.triangulateShape(fe,ne)}let et=q.length,pt=p+x;for(let fe=0;fe<pe;fe++){let ne=f?ee(S[fe],qe[fe],pt):S[fe];_?(A.copy(w.normals[0]).multiplyScalar(ne.x),b.copy(w.binormals[0]).multiplyScalar(ne.y),I.copy(y[0]).add(A).add(b),Fe(I.x,I.y,I.z)):Fe(ne.x,ne.y,0)}for(let fe=1;fe<=h;fe++)for(let ne=0;ne<pe;ne++){let ce=f?ee(S[ne],qe[ne],pt):S[ne];_?(A.copy(w.normals[fe]).multiplyScalar(ce.x),b.copy(w.binormals[fe]).multiplyScalar(ce.y),I.copy(y[fe]).add(A).add(b),Fe(I.x,I.y,I.z)):Fe(ce.x,ce.y,u/h*fe)}for(let fe=g-1;fe>=0;fe--){let ne=fe/g,ce=d*Math.cos(ne*Math.PI/2),re=p*Math.sin(ne*Math.PI/2)+x;for(let Se=0,Me=$.length;Se<Me;Se++){let xe=ee($[Se],ve[Se],re);Fe(xe.x,xe.y,u+ce)}for(let Se=0,Me=N.length;Se<Me;Se++){let xe=N[Se];De=Ie[Se];for(let Xe=0,We=xe.length;Xe<We;Xe++){let C=ee(xe[Xe],De[Xe],re);_?Fe(C.x,C.y+y[h-1].y,y[h-1].x+ce):Fe(C.x,C.y,u+ce)}}}Z(),ge();function Z(){let fe=s.length/3;if(f){let ne=0,ce=pe*ne;for(let re=0;re<et;re++){let Se=q[re];Ge(Se[2]+ce,Se[1]+ce,Se[0]+ce)}ne=h+g*2,ce=pe*ne;for(let re=0;re<et;re++){let Se=q[re];Ge(Se[0]+ce,Se[1]+ce,Se[2]+ce)}}else{for(let ne=0;ne<et;ne++){let ce=q[ne];Ge(ce[2],ce[1],ce[0])}for(let ne=0;ne<et;ne++){let ce=q[ne];Ge(ce[0]+pe*h,ce[1]+pe*h,ce[2]+pe*h)}}n.addGroup(fe,s.length/3-fe,0)}function ge(){let fe=s.length/3,ne=0;Ue($,ne),ne+=$.length;for(let ce=0,re=N.length;ce<re;ce++){let Se=N[ce];Ue(Se,ne),ne+=Se.length}n.addGroup(fe,s.length/3-fe,1)}function Ue(fe,ne){let ce=fe.length;for(;--ce>=0;){let re=ce,Se=ce-1;Se<0&&(Se=fe.length-1);for(let Me=0,xe=h+g*2;Me<xe;Me++){let Xe=pe*Me,We=pe*(Me+1),C=ne+re+Xe,E=ne+Se+Xe,j=ne+Se+We,le=ne+re+We;at(C,E,j,le)}}}function Fe(fe,ne,ce){l.push(fe),l.push(ne),l.push(ce)}function Ge(fe,ne,ce){ze(fe),ze(ne),ze(ce);let re=s.length/3,Se=v.generateTopUV(n,s,re-3,re-2,re-1);D(Se[0]),D(Se[1]),D(Se[2])}function at(fe,ne,ce,re){ze(fe),ze(ne),ze(re),ze(ne),ze(ce),ze(re);let Se=s.length/3,Me=v.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);D(Me[0]),D(Me[1]),D(Me[3]),D(Me[1]),D(Me[2]),D(Me[3])}function ze(fe){s.push(l[fe*3+0]),s.push(l[fe*3+1]),s.push(l[fe*3+2])}function D(fe){r.push(fe.x),r.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _g(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pc[s.type]().fromJSON(s)),new i(n,e.options)}},xg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,o),new Te(a,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-u),new Te(f,1-p),new Te(x,1-m)]:[new Te(a,1-l),new Te(h,1-u),new Te(d,1-p),new Te(g,1-m)]}};function _g(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zo=class i extends Lt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,f=new Te,d=new P,p=new P,x=new P,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let y=n+v*h*s,_=Math.sin(y),w=Math.cos(y);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*_,u.y=e[b].y,u.z=e[b].x*w,o.push(u.x,u.y,u.z),f.x=v/t,f.y=b/(e.length-1),a.push(f.x,f.y);let A=l[3*b+0]*_,I=l[3*b+1],M=l[3*b+0]*w;c.push(A,I,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,w=_,b=_+e.length,A=_+e.length+1,I=_+1;r.push(w,b,I),r.push(A,I,b)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Yt=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let y=0;y<c;y++){let _=y*u-r;p.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let y=v+c*m,_=v+c*(m+1),w=v+1+c*(m+1),b=v+1+c*m;d.push(y,_,b),d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Yo=class i extends Lt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new P,p=new Te;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let v=m+g,y=v,_=v+n+1,w=v+n+2,b=v+1;a.push(y,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ko=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],y=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let b=w/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(b+_,1-y),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let y=h[m][v+1],_=h[m][v],w=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&d.push(y,_,b),(m!==n-1||l<Math.PI)&&d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ci=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Jo=class i extends Lt{constructor(e=new Ho(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new Te,h=new P,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),m()}function g(y){h=e.getPointAt(y/t,h);let _=o.normals[y],w=o.binormals[y];for(let b=0;b<=s;b++){let A=b/s*Math.PI*2,I=Math.sin(A),M=-Math.cos(A);l.x=M*_.x+I*w.x,l.y=M*_.y+I*w.y,l.z=M*_.z+I*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let w=(s+1)*(y-1)+(_-1),b=(s+1)*y+(_-1),A=(s+1)*y+_,I=(s+1)*(y-1)+_;p.push(w,b,I),p.push(b,A,I)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new pc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bt=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $o=class extends _n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gc=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xc=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function yf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function bp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vs,endingEnd:vs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ms:r=e,a=2*t-n;break;case yo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ms:o=e,l=2*n-t;break;case yo:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+v*o[c+w]+y*o[l+w]+_*o[u+w];return r}},jo=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},yc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tc(t,this.TimeBufferType),this.values=tc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tc(e.times,Array),values:tc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&yg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ts;var Fi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Es;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Qo.prototype.ValueTypeName="color";var _i=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="number";var vc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Kt.slerpFlat(r,0,o,c-a,o,c,l);return r}},yi=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Es;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};vi.prototype.ValueTypeName="vector";var Us=class{constructor(e="",t=-1,n=[],s=_l){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(bg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=vg(l);l=yf(l,1,h),c=yf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new _i(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];bp(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let v=0;v!==f[p].morphTargets.length;++v){let y=f[p];g.push(y.time),m.push(y.morphTarget===x?1:0)}s.push(new _i(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(vi,d+".position",f,"pos",s),n(yi,d+".quaternion",f,"rot",s),n(vi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Mg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return vi;case"color":return Qo;case"quaternion":return yi;case"bool":case"boolean":return Fi;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Mg(i.type);if(i.times===void 0){let t=[],n=[];bp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Mc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sp=new Mc,Mi=class{constructor(e){this.manager=e!==void 0?e:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Lh=class extends Error{constructor(e,t){super(e),this.response=t}},Or=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Pi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:y,value:_})=>{if(y)m.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let b=0,A=h.length;b<A;b++){let I=h[b];I.onProgress&&I.onProgress(w)}m.enqueue(_),v()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Lh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{pi.add(`file:${e}`,c);let h=Pi[e];delete Pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Pi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _r=new WeakMap,bc=class extends Mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=_r.get(o);u===void 0&&(u=[],_r.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=br("img");function l(){h(),t&&t(this);let u=_r.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}_r.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),pi.remove(`image:${e}`);let f=_r.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}_r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Fs=class extends Mi{constructor(e){super(e)}load(e,t,n,s){let r=new tn,o=new bc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Os=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ea=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sh=new Qe,vf=new P,Mf=new P,ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),Mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mf),t.updateMatrixWorld(),Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dh=class extends ta{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},na=class extends Os{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bf=new Qe,fo=new P,wh=new P,Nh=class extends ta{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(fo),wh.copy(n.position),wh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wh),n.updateMatrixWorld(),s.makeTranslation(-fo.x,-fo.y,-fo.z),bf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bf,n.coordinateSystem,n.reversedDepth)}},ia=class extends Os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bs=class extends wo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends ta{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Eh=new WeakMap,sa=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Eh.has(o)===!0)s&&s(Eh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Eh.set(l,c),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sc=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Kt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Kt.multiplyQuaternionsFlat(e,o,e,t,e,n),Kt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},nu="\\[\\]\\.:\\/",Sg=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",wg="[^"+nu.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",iu),Tg=/(WCOD+)?/.source.replace("WCOD",wg),Ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Cg=new RegExp("^"+Eg+Tg+Ag+Rg+"$"),Ig=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ig.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Fh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ec=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:vs,endingEnd:vs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ep,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case np:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case _l:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===tp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Qf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ms,s.endingEnd=Ms):(e?s.endingStart=this.zeroSlopeAtStart?Ms:vs:s.endingStart=yo,t?s.endingEnd=this.zeroSlopeAtEnd?Ms:vs:s.endingEnd=yo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Pg=new Float32Array(1),ra=class extends mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new wc(Ht.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new jo(new Float32Array(2),new Float32Array(2),1,Pg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Us.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=_l),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Ec(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Us.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function su(i,e,t,n){let s=Lg(n);switch(t){case qh:return i*e;case Hc:return i*e/s.components*s.byteLength;case kc:return i*e/s.components*s.byteLength;case Yh:return i*e*2/s.components*s.byteLength;case Vc:return i*e*2/s.components*s.byteLength;case Zh:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Gc:return i*e*4/s.components*s.byteLength;case ca:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:case Zc:return Math.max(i,16)*Math.max(e,8)/4;case Wc:case qc:return Math.max(i,8)*Math.max(e,8)/2;case Yc:case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case dl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lg(i){switch(i){case Vn:case Vh:return{byteLength:1,components:1};case zr:case Gh:case is:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case ns:case Oc:case jn:return{byteLength:4,components:1};case Wh:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ng(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ox=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ax=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,s_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,h_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,y_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,b_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,w_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,R_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,D_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,k_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,V_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,G_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,K_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Q_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ty=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ny=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ry=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ay=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xt={alphahash_fragment:Ug,alphahash_pars_fragment:Fg,alphamap_fragment:Og,alphamap_pars_fragment:Bg,alphatest_fragment:zg,alphatest_pars_fragment:Hg,aomap_fragment:kg,aomap_pars_fragment:Vg,batching_pars_vertex:Gg,batching_vertex:Wg,begin_vertex:Xg,beginnormal_vertex:qg,bsdfs:Zg,iridescence_fragment:Yg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Qg,color_fragment:ex,color_pars_fragment:tx,color_pars_vertex:nx,color_vertex:ix,common:sx,cube_uv_reflection_fragment:rx,defaultnormal_vertex:ox,displacementmap_pars_vertex:ax,displacementmap_vertex:cx,emissivemap_fragment:lx,emissivemap_pars_fragment:hx,colorspace_fragment:ux,colorspace_pars_fragment:dx,envmap_fragment:fx,envmap_common_pars_fragment:px,envmap_pars_fragment:mx,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Ax,envmap_vertex:xx,fog_vertex:_x,fog_pars_vertex:yx,fog_fragment:vx,fog_pars_fragment:Mx,gradientmap_pars_fragment:bx,lightmap_pars_fragment:Sx,lights_lambert_fragment:wx,lights_lambert_pars_fragment:Ex,lights_pars_begin:Tx,lights_toon_fragment:Rx,lights_toon_pars_fragment:Cx,lights_phong_fragment:Ix,lights_phong_pars_fragment:Px,lights_physical_fragment:Lx,lights_physical_pars_fragment:Dx,lights_fragment_begin:Nx,lights_fragment_maps:Ux,lights_fragment_end:Fx,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:Bx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:Hx,map_fragment:kx,map_pars_fragment:Vx,map_particle_fragment:Gx,map_particle_pars_fragment:Wx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Zx,morphcolor_vertex:Yx,morphnormal_vertex:Kx,morphtarget_pars_vertex:Jx,morphtarget_vertex:$x,normal_fragment_begin:jx,normal_fragment_maps:Qx,normal_pars_fragment:e_,normal_pars_vertex:t_,normal_vertex:n_,normalmap_pars_fragment:i_,clearcoat_normal_fragment_begin:s_,clearcoat_normal_fragment_maps:r_,clearcoat_pars_fragment:o_,iridescence_pars_fragment:a_,opaque_fragment:c_,packing:l_,premultiplied_alpha_fragment:h_,project_vertex:u_,dithering_fragment:d_,dithering_pars_fragment:f_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:m_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:x_,shadowmap_vertex:__,shadowmask_pars_fragment:y_,skinbase_vertex:v_,skinning_pars_vertex:M_,skinning_vertex:b_,skinnormal_vertex:S_,specularmap_fragment:w_,specularmap_pars_fragment:E_,tonemapping_fragment:T_,tonemapping_pars_fragment:A_,transmission_fragment:R_,transmission_pars_fragment:C_,uv_pars_fragment:I_,uv_pars_vertex:P_,uv_vertex:L_,worldpos_vertex:D_,background_vert:N_,background_frag:U_,backgroundCube_vert:F_,backgroundCube_frag:O_,cube_vert:B_,cube_frag:z_,depth_vert:H_,depth_frag:k_,distanceRGBA_vert:V_,distanceRGBA_frag:G_,equirect_vert:W_,equirect_frag:X_,linedashed_vert:q_,linedashed_frag:Z_,meshbasic_vert:Y_,meshbasic_frag:K_,meshlambert_vert:J_,meshlambert_frag:$_,meshmatcap_vert:j_,meshmatcap_frag:Q_,meshnormal_vert:ey,meshnormal_frag:ty,meshphong_vert:ny,meshphong_frag:iy,meshphysical_vert:sy,meshphysical_frag:ry,meshtoon_vert:oy,meshtoon_frag:ay,points_vert:cy,points_frag:ly,shadow_vert:hy,shadow_frag:uy,sprite_vert:dy,sprite_frag:fy},Ze={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Si={basic:{uniforms:Mn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Mn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Mn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Mn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Mn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Mn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Mn([Ze.points,Ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Mn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Mn([Ze.common,Ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Mn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Mn([Ze.sprite,Ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Mn([Ze.common,Ze.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Mn([Ze.lights,Ze.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Si.physical={uniforms:Mn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var vl={r:0,b:0,g:0},Ws=new In,py=new Qe;function my(i,e,t,n,s,r,o){let a=new ct(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,w=p(y);w===null?m(a,l):w&&w.isColor&&(m(w,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let w=p(_);w&&(w.isCubeTexture||w.mapping===aa)?(h===void 0&&(h=new wt(new Jt(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Gs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ws.copy(_.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(py.makeRotationFromEuler(Ws)),h.material.toneMapped=At.getTransfer(w.colorSpace)!==Ot,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new wt(new Yt(2,2),new ai({name:"BackgroundMaterial",uniforms:Gs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=At.getTransfer(w.colorSpace)!==Ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(vl,eu(i)),n.buffers.color.setClear(vl.r,vl.g,vl.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g,dispose:v}}function gy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,N,U,H,Y){let $=!1,ee=u(H,U,N);r!==ee&&(r=ee,c(r.object)),$=d(S,H,U,Y),$&&p(S,H,U,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(S,N,U,H),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,N,U){let H=U.wireframe===!0,Y=n[S.id];Y===void 0&&(Y={},n[S.id]=Y);let $=Y[N.id];$===void 0&&($={},Y[N.id]=$);let ee=$[H];return ee===void 0&&(ee=f(l()),$[H]=ee),ee}function f(S){let N=[],U=[],H=[];for(let Y=0;Y<t;Y++)N[Y]=0,U[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:H,object:S,attributes:{},index:null}}function d(S,N,U,H){let Y=r.attributes,$=N.attributes,ee=0,pe=U.getAttributes();for(let J in pe)if(pe[J].location>=0){let Ie=Y[J],De=$[J];if(De===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(De=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(De=S.instanceColor)),Ie===void 0||Ie.attribute!==De||De&&Ie.data!==De.data)return!0;ee++}return r.attributesNum!==ee||r.index!==H}function p(S,N,U,H){let Y={},$=N.attributes,ee=0,pe=U.getAttributes();for(let J in pe)if(pe[J].location>=0){let Ie=$[J];Ie===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(Ie=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(Ie=S.instanceColor));let De={};De.attribute=Ie,Ie&&Ie.data&&(De.data=Ie.data),Y[J]=De,ee++}r.attributes=Y,r.attributesNum=ee,r.index=H}function x(){let S=r.newAttributes;for(let N=0,U=S.length;N<U;N++)S[N]=0}function g(S){m(S,0)}function m(S,N){let U=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;U[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),Y[S]!==N&&(i.vertexAttribDivisor(S,N),Y[S]=N)}function v(){let S=r.newAttributes,N=r.enabledAttributes;for(let U=0,H=N.length;U<H;U++)N[U]!==S[U]&&(i.disableVertexAttribArray(U),N[U]=0)}function y(S,N,U,H,Y,$,ee){ee===!0?i.vertexAttribIPointer(S,N,U,Y,$):i.vertexAttribPointer(S,N,U,H,Y,$)}function _(S,N,U,H){x();let Y=H.attributes,$=U.getAttributes(),ee=N.defaultAttributeValues;for(let pe in $){let J=$[pe];if(J.location>=0){let ve=Y[pe];if(ve===void 0&&(pe==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),pe==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor)),ve!==void 0){let Ie=ve.normalized,De=ve.itemSize,qe=e.get(ve);if(qe===void 0)continue;let q=qe.buffer,et=qe.type,pt=qe.bytesPerElement,Z=et===i.INT||et===i.UNSIGNED_INT||ve.gpuType===Oc;if(ve.isInterleavedBufferAttribute){let ge=ve.data,Ue=ge.stride,Fe=ve.offset;if(ge.isInstancedInterleavedBuffer){for(let Ge=0;Ge<J.locationSize;Ge++)m(J.location+Ge,ge.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ge=0;Ge<J.locationSize;Ge++)g(J.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ge=0;Ge<J.locationSize;Ge++)y(J.location+Ge,De/J.locationSize,et,Ie,Ue*pt,(Fe+De/J.locationSize*Ge)*pt,Z)}else{if(ve.isInstancedBufferAttribute){for(let ge=0;ge<J.locationSize;ge++)m(J.location+ge,ve.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ge=0;ge<J.locationSize;ge++)g(J.location+ge);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ge=0;ge<J.locationSize;ge++)y(J.location+ge,De/J.locationSize,et,Ie,De*pt,De/J.locationSize*ge*pt,Z)}}else if(ee!==void 0){let Ie=ee[pe];if(Ie!==void 0)switch(Ie.length){case 2:i.vertexAttrib2fv(J.location,Ie);break;case 3:i.vertexAttrib3fv(J.location,Ie);break;case 4:i.vertexAttrib4fv(J.location,Ie);break;default:i.vertexAttrib1fv(J.location,Ie)}}}}v()}function w(){I();for(let S in n){let N=n[S];for(let U in N){let H=N[U];for(let Y in H)h(H[Y].object),delete H[Y];delete N[U]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let N=n[S.id];for(let U in N){let H=N[U];for(let Y in H)h(H[Y].object),delete H[Y];delete N[U]}delete n[S.id]}function A(S){for(let N in n){let U=n[N];if(U[S.id]===void 0)continue;let H=U[S.id];for(let Y in H)h(H[Y].object),delete H[Y];delete U[S.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function xy(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _y(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==jn&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:b}}function yy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new fi,a=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,_=m.clippingState||null;l.value=_,_=h(p,f,y,d);for(let w=0;w!==y;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function vy(i){let e=new WeakMap;function t(o,a){return a===ts?o.mapping=Hs:a===Uc&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ts||a===Uc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Tr(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Wr=4,wp=[.125,.215,.35,.446,.526,.582],Zs=20,ru=new Bs,Ep=new ct,ou=null,au=0,cu=0,lu=!1,qs=(1+Math.sqrt(5))/2,Gr=1/qs,Tp=[new P(-qs,Gr,0),new P(qs,Gr,0),new P(-Gr,0,qs),new P(Gr,0,qs),new P(0,qs,-Gr),new P(0,qs,Gr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],My=new P,Sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=My}=r;ou=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ou,au,cu),this._renderer.xr.enabled=lu,e.scissorTest=!1,Ml(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ou=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:is,format:Gn,colorSpace:dn,depthBuffer:!1},s=Ap(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ap(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=by(r)),this._blurMaterial=Sy(r,e,t)}return s}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,ru)}_sceneToCubeUV(e,t,n,s,r){let l=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ep),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new en({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),g=new wt(new Jt,x),m=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,m=!0):(x.color.copy(Ep),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;Ml(s,_*w,y>2?w:0,w,w),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hs||e.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ml(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ru)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tp[(s-r-1)%Tp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new wt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zs-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Zs;g>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zs}`);let m=[],v=0;for(let A=0;A<Zs;++A){let I=A/x,M=Math.exp(-I*I/2);m.push(M),A===0?v+=M:A<g&&(v+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;let _=this._sizeLods[s],w=3*_*(s>y-Wr?s-y+Wr:0),b=4*(this._cubeSize-_);Ml(t,w,b,3*_,2*_),l.setRenderTarget(t),l.render(u,ru)}};function by(i){let e=[],t=[],n=[],s=i,r=i-Wr+1+wp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Wr?l=wp[o-i+Wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),y=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let b=0;b<d;b++){let A=b%3*2/3-1,I=b>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];v.set(M,x*p*b),y.set(f,g*p*b);let S=[b,b,b,b,b,b];_.set(S,m*p*b)}let w=new Lt;w.setAttribute("position",new Wt(v,x)),w.setAttribute("uv",new Wt(y,g)),w.setAttribute("faceIndex",new Wt(_,m)),e.push(w),s>Wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ap(i,e,t){let n=new gi(i,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ml(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sy(i,e,t){let n=new Float32Array(Zs),s=new P(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Rp(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Cp(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function yu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function wy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ts||l===Uc,h=l===Hs||l===ks;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Sl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Sl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ey(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ty(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let w=v[y+0],b=v[y+1],A=v[y+2];f.push(w,b,b,A,A,w)}}else if(p!==void 0){let v=p.array;x=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let w=y+0,b=y+1,A=y+2;f.push(w,b,b,A,A,w)}}else return;let g=new(Qh(f)?Is:Cs)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ay(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ry(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cy(i,e,t){let n=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*w*4*u),A=new bo(b,_,w,u);A.type=jn,A.needsUpdate=!0;let I=y*4;for(let S=0;S<u;S++){let N=g[S],U=m[S],H=v[S],Y=_*w*4*S;for(let $=0;$<N.count;$++){let ee=$*I;d===!0&&(s.fromBufferAttribute(N,$),b[Y+ee+0]=s.x,b[Y+ee+1]=s.y,b[Y+ee+2]=s.z,b[Y+ee+3]=0),p===!0&&(s.fromBufferAttribute(U,$),b[Y+ee+4]=s.x,b[Y+ee+5]=s.y,b[Y+ee+6]=s.z,b[Y+ee+7]=0),x===!0&&(s.fromBufferAttribute(H,$),b[Y+ee+8]=s.x,b[Y+ee+9]=s.y,b[Y+ee+10]=s.z,b[Y+ee+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Te(_,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Iy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Yp=new tn,Ip=new No(1,1),Kp=new bo,Jp=new cc,$p=new Eo,Pp=[],Lp=[],Dp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function El(i,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Up.set(n),i.uniformMatrix2fv(this.addr,!1,Up),sn(t,n)}}function Fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Np.set(n),i.uniformMatrix3fv(this.addr,!1,Np),sn(t,n)}}function Oy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Dp.set(n),i.uniformMatrix4fv(this.addr,!1,Dp),sn(t,n)}}function By(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function Vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function qy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ip.compareFunction=Jh,r=Ip):r=Yp,t.setTexture2D(e||r,s)}function Zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jp,s)}function Yy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$p,s)}function Ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kp,s)}function Jy(i){switch(i){case 5126:return Py;case 35664:return Ly;case 35665:return Dy;case 35666:return Ny;case 35674:return Uy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return zy;case 35668:case 35672:return Hy;case 35669:case 35673:return ky;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return Ky}}function $y(i,e){i.uniform1fv(this.addr,e)}function jy(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Qy(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function e1(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function t1(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n1(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i1(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function s1(i,e){i.uniform1iv(this.addr,e)}function r1(i,e){i.uniform2iv(this.addr,e)}function o1(i,e){i.uniform3iv(this.addr,e)}function a1(i,e){i.uniform4iv(this.addr,e)}function c1(i,e){i.uniform1uiv(this.addr,e)}function l1(i,e){i.uniform2uiv(this.addr,e)}function h1(i,e){i.uniform3uiv(this.addr,e)}function u1(i,e){i.uniform4uiv(this.addr,e)}function d1(i,e,t){let n=this.cache,s=e.length,r=El(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Yp,r[o])}function f1(i,e,t){let n=this.cache,s=e.length,r=El(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jp,r[o])}function p1(i,e,t){let n=this.cache,s=e.length,r=El(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||$p,r[o])}function m1(i,e,t){let n=this.cache,s=e.length,r=El(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Kp,r[o])}function g1(i){switch(i){case 5126:return $y;case 35664:return jy;case 35665:return Qy;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return c1;case 36294:return l1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jy(t.type)}},du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g1(t.type)}},fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Fp(i,e){i.seq.push(e),i.map[e.id]=e}function x1(i,e,t){let n=i.name,s=n.length;for(hu.lastIndex=0;;){let r=hu.exec(n),o=hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fp(t,c===void 0?new uu(a,i,e):new du(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new fu(a),Fp(t,u)),t=u}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);x1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _1=37297,y1=0;function v1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bp=new gt;function M1(i){At._getMatrix(Bp,At.workingColorSpace,i);let e=`mat3( ${Bp.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case vo:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v1(i.getShaderSource(e),a)}else return r}function b1(i,e){let t=M1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function S1(i,e){let t;switch(e){case qf:t="Linear";break;case Zf:t="Reinhard";break;case Yf:t="Cineon";break;case Nc:t="ACESFilmic";break;case Jf:t="AgX";break;case $f:t="Neutral";break;case Kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new P;function w1(){At.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function T1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function fa(i){return i!==""}function Hp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(R1,I1)}var C1=new Map;function I1(i,e){let t=xt[e];if(t===void 0){let n=C1.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pu(t)}var P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(i){return i.replace(P1,L1)}function L1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function N1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case ks:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ks&&(e="ENVMAP_MODE_REFRACTION"),e}function F1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dc:e="ENVMAP_BLENDING_MULTIPLY";break;case Wf:e="ENVMAP_BLENDING_MIX";break;case Xf:e="ENVMAP_BLENDING_ADD";break}return e}function O1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function B1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D1(t),c=N1(t),h=U1(t),u=F1(t),f=O1(t),d=E1(t),p=T1(r),x=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(g=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?S1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,b1("linearToOutputTexel",t.outputColorSpace),w1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),o=pu(o),o=Hp(o,t),o=kp(o,t),a=pu(a),a=Hp(a,t),a=kp(a,t),o=Vp(o),a=Vp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+g+o,_=v+m+a,w=Op(s,s.VERTEX_SHADER,y),b=Op(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(N){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(w)||"",Y=s.getShaderInfoLog(b)||"",$=U.trim(),ee=H.trim(),pe=Y.trim(),J=!0,ve=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,b);else{let Ie=zp(s,w,"vertex"),De=zp(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+$+`
`+Ie+`
`+De)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(ee===""||pe==="")&&(ve=!1);ve&&(N.diagnostics={runnable:J,programLog:$,vertexShader:{log:ee,prefix:g},fragmentShader:{log:pe,prefix:m}})}s.deleteShader(w),s.deleteShader(b),I=new Xr(s,x),M=A1(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,_1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var z1=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=z1++,this.code=e,this.usedTimes=0}};function H1(i,e,t,n,s,r,o){let a=new So,l=new mu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,N,U,H){let Y=U.fog,$=H.geometry,ee=M.isMeshStandardMaterial?U.environment:null,pe=(M.isMeshStandardMaterial?t:e).get(M.envMap||ee),J=pe&&pe.mapping===aa?pe.image.height:null,ve=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let Ie=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,De=Ie!==void 0?Ie.length:0,qe=0;$.morphAttributes.position!==void 0&&(qe=1),$.morphAttributes.normal!==void 0&&(qe=2),$.morphAttributes.color!==void 0&&(qe=3);let q,et,pt,Z;if(ve){let it=Si[ve];q=it.vertexShader,et=it.fragmentShader}else q=M.vertexShader,et=M.fragmentShader,l.update(M),pt=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let ge=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),Fe=H.isInstancedMesh===!0,Ge=H.isBatchedMesh===!0,at=!!M.map,ze=!!M.matcap,D=!!pe,fe=!!M.aoMap,ne=!!M.lightMap,ce=!!M.bumpMap,re=!!M.normalMap,Se=!!M.displacementMap,Me=!!M.emissiveMap,xe=!!M.metalnessMap,Xe=!!M.roughnessMap,We=M.anisotropy>0,C=M.clearcoat>0,E=M.dispersion>0,j=M.iridescence>0,le=M.sheen>0,de=M.transmission>0,ae=We&&!!M.anisotropyMap,Je=C&&!!M.clearcoatMap,Ne=C&&!!M.clearcoatNormalMap,He=C&&!!M.clearcoatRoughnessMap,Be=j&&!!M.iridescenceMap,we=j&&!!M.iridescenceThicknessMap,Oe=le&&!!M.sheenColorMap,k=le&&!!M.sheenRoughnessMap,se=!!M.specularMap,me=!!M.specularColorMap,be=!!M.specularIntensityMap,B=de&&!!M.transmissionMap,R=de&&!!M.thicknessMap,F=!!M.gradientMap,W=!!M.alphaMap,z=M.alphaTest>0,V=!!M.alphaHash,ie=!!M.extensions,_e=Hi;M.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(_e=i.toneMapping);let ot={shaderID:ve,shaderType:M.type,shaderName:M.name,vertexShader:q,fragmentShader:et,defines:M.defines,customVertexShaderID:pt,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ge,batchingColor:Ge&&H._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&H.instanceColor!==null,instancingMorph:Fe&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:dn,alphaToCoverage:!!M.alphaToCoverage,map:at,matcap:ze,envMap:D,envMapMode:D&&pe.mapping,envMapCubeUVHeight:J,aoMap:fe,lightMap:ne,bumpMap:ce,normalMap:re,displacementMap:f&&Se,emissiveMap:Me,normalMapObjectSpace:re&&M.normalMapType===rp,normalMapTangentSpace:re&&M.normalMapType===yl,metalnessMap:xe,roughnessMap:Xe,anisotropy:We,anisotropyMap:ae,clearcoat:C,clearcoatMap:Je,clearcoatNormalMap:Ne,clearcoatRoughnessMap:He,dispersion:E,iridescence:j,iridescenceMap:Be,iridescenceThicknessMap:we,sheen:le,sheenColorMap:Oe,sheenRoughnessMap:k,specularMap:se,specularColorMap:me,specularIntensityMap:be,transmission:de,transmissionMap:B,thicknessMap:R,gradientMap:F,opaque:M.transparent===!1&&M.blending===Ss&&M.alphaToCoverage===!1,alphaMap:W,alphaTest:z,alphaHash:V,combine:M.combine,mapUv:at&&x(M.map.channel),aoMapUv:fe&&x(M.aoMap.channel),lightMapUv:ne&&x(M.lightMap.channel),bumpMapUv:ce&&x(M.bumpMap.channel),normalMapUv:re&&x(M.normalMap.channel),displacementMapUv:Se&&x(M.displacementMap.channel),emissiveMapUv:Me&&x(M.emissiveMap.channel),metalnessMapUv:xe&&x(M.metalnessMap.channel),roughnessMapUv:Xe&&x(M.roughnessMap.channel),anisotropyMapUv:ae&&x(M.anisotropyMap.channel),clearcoatMapUv:Je&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:we&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:k&&x(M.sheenRoughnessMap.channel),specularMapUv:se&&x(M.specularMap.channel),specularColorMapUv:me&&x(M.specularColorMap.channel),specularIntensityMapUv:be&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:R&&x(M.thicknessMap.channel),alphaMapUv:W&&x(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(re||We),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(at||W),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ue,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:qe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:at&&M.map.isVideoTexture===!0&&At.getTransfer(M.map.colorSpace)===Ot,decodeVideoTextureEmissive:Me&&M.emissiveMap.isVideoTexture===!0&&At.getTransfer(M.emissiveMap.colorSpace)===Ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xt,flipSided:M.side===En,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ie&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&M.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function m(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)S.push(N),S.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let S=p[M.type],N;if(S){let U=Si[S];N=gp.clone(U.uniforms)}else N=M.uniforms;return N}function w(M,S){let N;for(let U=0,H=h.length;U<H;U++){let Y=h[U];if(Y.cacheKey===S){N=Y,++N.usedTimes;break}}return N===void 0&&(N=new B1(i,S,M,r),h.push(N)),N}function b(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:I}}function k1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,x,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||V1),n.length>1&&n.sort(f||Wp),s.length>1&&s.sort(f||Wp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function G1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Xp,i.set(n,[o])):s>=r.length?(o=new Xp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function W1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ct};break;case"SpotLight":t={position:new P,direction:new P,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function X1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q1=0;function Z1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Y1(i){let e=new W1,t=X1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Qe,o=new Qe;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,y=0,_=0,w=0,b=0,A=0;c.sort(Z1);for(let M=0,S=c.length;M<S;M++){let N=c[M],U=N.color,H=N.intensity,Y=N.distance,$=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=U.r*H,u+=U.g*H,f+=U.b*H;else if(N.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(N.sh.coefficients[ee],H);A++}else if(N.isDirectionalLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let pe=N.shadow,J=t.get(N);J.shadowIntensity=pe.intensity,J.shadowBias=pe.bias,J.shadowNormalBias=pe.normalBias,J.shadowRadius=pe.radius,J.shadowMapSize=pe.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=N.shadow.matrix,v++}n.directional[d]=ee,d++}else if(N.isSpotLight){let ee=e.get(N);ee.position.setFromMatrixPosition(N.matrixWorld),ee.color.copy(U).multiplyScalar(H),ee.distance=Y,ee.coneCos=Math.cos(N.angle),ee.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ee.decay=N.decay,n.spot[x]=ee;let pe=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,pe.updateMatrices(N),N.castShadow&&b++),n.spotLightMatrix[x]=pe.matrix,N.castShadow){let J=t.get(N);J.shadowIntensity=pe.intensity,J.shadowBias=pe.bias,J.shadowNormalBias=pe.normalBias,J.shadowRadius=pe.radius,J.shadowMapSize=pe.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=$,_++}x++}else if(N.isRectAreaLight){let ee=e.get(N);ee.color.copy(U).multiplyScalar(H),ee.halfWidth.set(N.width*.5,0,0),ee.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=ee,g++}else if(N.isPointLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),ee.distance=N.distance,ee.decay=N.decay,N.castShadow){let pe=N.shadow,J=t.get(N);J.shadowIntensity=pe.intensity,J.shadowBias=pe.bias,J.shadowNormalBias=pe.normalBias,J.shadowRadius=pe.radius,J.shadowMapSize=pe.mapSize,J.shadowCameraNear=pe.camera.near,J.shadowCameraFar=pe.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=N.shadow.matrix,y++}n.point[p]=ee,p++}else if(N.isHemisphereLight){let ee=e.get(N);ee.skyColor.copy(N.color).multiplyScalar(H),ee.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[m]=ee,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,I.directionalLength=d,I.pointLength=p,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=A,n.version=q1++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let y=c[m];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function qp(i){let e=new Y1(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function K1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new qp(i),e.set(s,[a])):r>=o.length?(a=new qp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function j1(i,e,t){let n=new Ir,s=new Te,r=new Te,o=new Dt,a=new gc({depthPacking:sp}),l=new xc,c={},h=t.maxTextureSize,u={[zn]:En,[En]:zn,[Xt]:Xt},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:J1,fragmentShader:$1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let m=this.type;this.render=function(b,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(zi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=m!==bi&&this.type===bi,Y=m===bi&&this.type!==bi;for(let $=0,ee=b.length;$<ee;$++){let pe=b[$],J=pe.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ve=J.getFrameExtents();if(s.multiply(ve),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ve.x),s.x=r.x*ve.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ve.y),s.y=r.y*ve.y,J.mapSize.y=r.y)),J.map===null||H===!0||Y===!0){let De=this.type!==bi?{minFilter:hn,magFilter:hn}:{};J.map!==null&&J.map.dispose(),J.map=new gi(s.x,s.y,De),J.map.texture.name=pe.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let Ie=J.getViewportCount();for(let De=0;De<Ie;De++){let qe=J.getViewport(De);o.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),U.viewport(o),J.updateMatrices(pe,De),n=J.getFrustum(),_(A,I,J.camera,pe,this.type)}J.isPointLightShadow!==!0&&this.type===bi&&v(J,I),J.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,S,N)};function v(b,A){let I=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gi(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,I,d,x,null)}function y(b,A,I,M){let S=null,N=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)S=N;else if(S=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=S.uuid,H=A.uuid,Y=c[U];Y===void 0&&(Y={},c[U]=Y);let $=Y[H];$===void 0&&($=S.clone(),Y[H]=$,A.addEventListener("dispose",w)),S=$}if(S.visible=A.visible,S.wireframe=A.wireframe,M===bi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=I}return S}function _(b,A,I,M,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===bi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let H=e.update(b),Y=b.material;if(Array.isArray(Y)){let $=H.groups;for(let ee=0,pe=$.length;ee<pe;ee++){let J=$[ee],ve=Y[J.materialIndex];if(ve&&ve.visible){let Ie=y(b,ve,M,S);b.onBeforeShadow(i,b,A,I,H,Ie,J),i.renderBufferDirect(I,null,H,Ie,b,J),b.onAfterShadow(i,b,A,I,H,Ie,J)}}}else if(Y.visible){let $=y(b,Y,M,S);b.onBeforeShadow(i,b,A,I,H,$,null),i.renderBufferDirect(I,null,H,$,b,null),b.onAfterShadow(i,b,A,I,H,$,null)}}let U=b.children;for(let H=0,Y=U.length;H<Y;H++)_(U[H],A,I,M,S)}function w(b){b.target.removeEventListener("dispose",w);for(let I in c){let M=c[I],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Q1={[Tc]:Ac,[Rc]:Pc,[Cc]:Lc,[ws]:Ic,[Ac]:Tc,[Pc]:Rc,[Lc]:Cc,[Ic]:ws};function ev(i,e){function t(){let B=!1,R=new Dt,F=null,W=new Dt(0,0,0,0);return{setMask:function(z){F!==z&&!B&&(i.colorMask(z,z,z,z),F=z)},setLocked:function(z){B=z},setClear:function(z,V,ie,_e,ot){ot===!0&&(z*=_e,V*=_e,ie*=_e),R.set(z,V,ie,_e),W.equals(R)===!1&&(i.clearColor(z,V,ie,_e),W.copy(R))},reset:function(){B=!1,F=null,W.set(-1,0,0,0)}}}function n(){let B=!1,R=!1,F=null,W=null,z=null;return{setReversed:function(V){if(R!==V){let ie=e.get("EXT_clip_control");V?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),R=V;let _e=z;z=null,this.setClear(_e)}},getReversed:function(){return R},setTest:function(V){V?ge(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(V){F!==V&&!B&&(i.depthMask(V),F=V)},setFunc:function(V){if(R&&(V=Q1[V]),W!==V){switch(V){case Tc:i.depthFunc(i.NEVER);break;case Ac:i.depthFunc(i.ALWAYS);break;case Rc:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Ic:i.depthFunc(i.GEQUAL);break;case Pc:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=V}},setLocked:function(V){B=V},setClear:function(V){z!==V&&(R&&(V=1-V),i.clearDepth(V),z=V)},reset:function(){B=!1,F=null,W=null,z=null,R=!1}}}function s(){let B=!1,R=null,F=null,W=null,z=null,V=null,ie=null,_e=null,ot=null;return{setTest:function(it){B||(it?ge(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(it){R!==it&&!B&&(i.stencilMask(it),R=it)},setFunc:function(it,Rt,Ct){(F!==it||W!==Rt||z!==Ct)&&(i.stencilFunc(it,Rt,Ct),F=it,W=Rt,z=Ct)},setOp:function(it,Rt,Ct){(V!==it||ie!==Rt||_e!==Ct)&&(i.stencilOp(it,Rt,Ct),V=it,ie=Rt,_e=Ct)},setLocked:function(it){B=it},setClear:function(it){ot!==it&&(i.clearStencil(it),ot=it)},reset:function(){B=!1,R=null,F=null,W=null,z=null,V=null,ie=null,_e=null,ot=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,y=null,_=null,w=null,b=null,A=new ct(0,0,0),I=0,M=!1,S=null,N=null,U=null,H=null,Y=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,pe=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(J)[1]),ee=pe>=1):J.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),ee=pe>=2);let ve=null,Ie={},De=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),q=new Dt().fromArray(De),et=new Dt().fromArray(qe);function pt(B,R,F,W){let z=new Uint8Array(4),V=i.createTexture();i.bindTexture(B,V),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<F;ie++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(R,0,i.RGBA,1,1,W,0,i.RGBA,i.UNSIGNED_BYTE,z):i.texImage2D(R+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,z);return V}let Z={};Z[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(ws),ce(!1),re(Oh),ge(i.CULL_FACE),fe(zi);function ge(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ue(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Fe(B,R){return u[B]!==R?(i.bindFramebuffer(B,R),u[B]=R,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=R),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=R),!0):!1}function Ge(B,R){let F=d,W=!1;if(B){F=f.get(R),F===void 0&&(F=[],f.set(R,F));let z=B.textures;if(F.length!==z.length||F[0]!==i.COLOR_ATTACHMENT0){for(let V=0,ie=z.length;V<ie;V++)F[V]=i.COLOR_ATTACHMENT0+V;F.length=z.length,W=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,W=!0);W&&i.drawBuffers(F)}function at(B){return p!==B?(i.useProgram(B),p=B,!0):!1}let ze={[ji]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};ze[Cf]=i.MIN,ze[If]=i.MAX;let D={[Pf]:i.ZERO,[Lf]:i.ONE,[Df]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Of]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(B,R,F,W,z,V,ie,_e,ot,it){if(B===zi){x===!0&&(Ue(i.BLEND),x=!1);return}if(x===!1&&(ge(i.BLEND),x=!0),B!==Tf){if(B!==g||it!==M){if((m!==ji||_!==ji)&&(i.blendEquation(i.FUNC_ADD),m=ji,_=ji),it)switch(B){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bh:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,w=null,b=null,A.set(0,0,0),I=0,g=B,M=it}return}z=z||R,V=V||F,ie=ie||W,(R!==m||z!==_)&&(i.blendEquationSeparate(ze[R],ze[z]),m=R,_=z),(F!==v||W!==y||V!==w||ie!==b)&&(i.blendFuncSeparate(D[F],D[W],D[V],D[ie]),v=F,y=W,w=V,b=ie),(_e.equals(A)===!1||ot!==I)&&(i.blendColor(_e.r,_e.g,_e.b,ot),A.copy(_e),I=ot),g=B,M=!1}function ne(B,R){B.side===Xt?Ue(i.CULL_FACE):ge(i.CULL_FACE);let F=B.side===En;R&&(F=!F),ce(F),B.blending===Ss&&B.transparent===!1?fe(zi):fe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let W=B.stencilWrite;a.setTest(W),W&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Me(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(B){S!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),S=B)}function re(B){B!==Sf?(ge(i.CULL_FACE),B!==N&&(B===Oh?i.cullFace(i.BACK):B===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),N=B}function Se(B){B!==U&&(ee&&i.lineWidth(B),U=B)}function Me(B,R,F){B?(ge(i.POLYGON_OFFSET_FILL),(H!==R||Y!==F)&&(i.polygonOffset(R,F),H=R,Y=F)):Ue(i.POLYGON_OFFSET_FILL)}function xe(B){B?ge(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function Xe(B){B===void 0&&(B=i.TEXTURE0+$-1),ve!==B&&(i.activeTexture(B),ve=B)}function We(B,R,F){F===void 0&&(ve===null?F=i.TEXTURE0+$-1:F=ve);let W=Ie[F];W===void 0&&(W={type:void 0,texture:void 0},Ie[F]=W),(W.type!==B||W.texture!==R)&&(ve!==F&&(i.activeTexture(F),ve=F),i.bindTexture(B,R||Z[B]),W.type=B,W.texture=R)}function C(){let B=Ie[ve];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function He(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(B){q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),q.copy(B))}function k(B){et.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),et.copy(B))}function se(B,R){let F=c.get(R);F===void 0&&(F=new WeakMap,c.set(R,F));let W=F.get(B);W===void 0&&(W=i.getUniformBlockIndex(R,B.name),F.set(B,W))}function me(B,R){let W=c.get(R).get(B);l.get(R)!==W&&(i.uniformBlockBinding(R,W,B.__bindingPointIndex),l.set(R,W))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ve=null,Ie={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,y=null,_=null,w=null,b=null,A=new ct(0,0,0),I=0,M=!1,S=null,N=null,U=null,H=null,Y=null,q.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Ue,bindFramebuffer:Fe,drawBuffers:Ge,useProgram:at,setBlending:fe,setMaterial:ne,setFlipSided:ce,setCullFace:re,setLineWidth:Se,setPolygonOffset:Me,setScissorTest:xe,activeTexture:Xe,bindTexture:We,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:j,texImage2D:Be,texImage3D:we,updateUBOMapping:se,uniformBlockBinding:me,texStorage2D:Ne,texStorage3D:He,texSubImage2D:le,texSubImage3D:de,compressedTexSubImage2D:ae,compressedTexSubImage3D:Je,scissor:Oe,viewport:k,reset:be}}function tv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,E){return d?new OffscreenCanvas(C,E):br("canvas")}function x(C,E,j){let le=1,de=We(C);if((de.width>j||de.height>j)&&(le=j/Math.max(de.width,de.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ae=Math.floor(le*de.width),Je=Math.floor(le*de.height);u===void 0&&(u=p(ae,Je));let Ne=E?p(ae,Je):u;return Ne.width=ae,Ne.height=Je,Ne.getContext("2d").drawImage(C,0,0,ae,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ae+"x"+Je+")."),Ne}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,E,j,le,de=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae=E;if(E===i.RED&&(j===i.FLOAT&&(ae=i.R32F),j===i.HALF_FLOAT&&(ae=i.R16F),j===i.UNSIGNED_BYTE&&(ae=i.R8)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ae=i.R8UI),j===i.UNSIGNED_SHORT&&(ae=i.R16UI),j===i.UNSIGNED_INT&&(ae=i.R32UI),j===i.BYTE&&(ae=i.R8I),j===i.SHORT&&(ae=i.R16I),j===i.INT&&(ae=i.R32I)),E===i.RG&&(j===i.FLOAT&&(ae=i.RG32F),j===i.HALF_FLOAT&&(ae=i.RG16F),j===i.UNSIGNED_BYTE&&(ae=i.RG8)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ae=i.RG8UI),j===i.UNSIGNED_SHORT&&(ae=i.RG16UI),j===i.UNSIGNED_INT&&(ae=i.RG32UI),j===i.BYTE&&(ae=i.RG8I),j===i.SHORT&&(ae=i.RG16I),j===i.INT&&(ae=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),j===i.UNSIGNED_INT&&(ae=i.RGB32UI),j===i.BYTE&&(ae=i.RGB8I),j===i.SHORT&&(ae=i.RGB16I),j===i.INT&&(ae=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),j===i.UNSIGNED_INT&&(ae=i.RGBA32UI),j===i.BYTE&&(ae=i.RGBA8I),j===i.SHORT&&(ae=i.RGBA16I),j===i.INT&&(ae=i.RGBA32I)),E===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),E===i.RGBA){let Je=de?vo:At.getTransfer(le);j===i.FLOAT&&(ae=i.RGBA32F),j===i.HALF_FLOAT&&(ae=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ae=Je===Ot?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(C,E){let j;return C?E===null||E===ns||E===Hr?j=i.DEPTH24_STENCIL8:E===jn?j=i.DEPTH32F_STENCIL8:E===zr&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ns||E===Hr?j=i.DEPTH_COMPONENT24:E===jn?j=i.DEPTH_COMPONENT32F:E===zr&&(j=i.DEPTH_COMPONENT16),j}function w(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==un?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function b(C){let E=C.target;E.removeEventListener("dispose",b),I(E),E.isVideoTexture&&h.delete(E)}function A(C){let E=C.target;E.removeEventListener("dispose",A),S(E)}function I(C){let E=n.get(C);if(E.__webglInit===void 0)return;let j=C.source,le=f.get(j);if(le){let de=le[E.__cacheKey];de.usedTimes--,de.usedTimes===0&&M(C),Object.keys(le).length===0&&f.delete(j)}n.remove(C)}function M(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let j=C.source,le=f.get(j);delete le[E.__cacheKey],o.memory.textures--}function S(C){let E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let de=0;de<E.__webglFramebuffer[le].length;de++)i.deleteFramebuffer(E.__webglFramebuffer[le][de]);else i.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)i.deleteFramebuffer(E.__webglFramebuffer[le]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let j=C.textures;for(let le=0,de=j.length;le<de;le++){let ae=n.get(j[le]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(j[le])}n.remove(C)}let N=0;function U(){N=0}function H(){let C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function Y(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function $(C,E){let j=n.get(C);if(C.isVideoTexture&&xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let le=C.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(j,C,E);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}function ee(C,E){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){Z(j,C,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}function pe(C,E){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){Z(j,C,E);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}function J(C,E){let j=n.get(C);if(C.version>0&&j.__version!==C.version){ge(j,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}let ve={[$n]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[vr]:i.MIRRORED_REPEAT},Ie={[hn]:i.NEAREST,[Fc]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},De={[op]:i.NEVER,[dp]:i.ALWAYS,[ap]:i.LESS,[Jh]:i.LEQUAL,[cp]:i.EQUAL,[up]:i.GEQUAL,[lp]:i.GREATER,[hp]:i.NOTEQUAL};function qe(C,E){if(E.type===jn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===un||E.magFilter===Br||E.magFilter===Vs||E.magFilter===kn||E.minFilter===un||E.minFilter===Br||E.minFilter===Vs||E.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ve[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ve[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ve[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ie[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ie[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hn||E.minFilter!==Vs&&E.minFilter!==kn||E.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function q(C,E){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",b));let le=E.source,de=f.get(le);de===void 0&&(de={},f.set(le,de));let ae=Y(E);if(ae!==C.__cacheKey){de[ae]===void 0&&(de[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),de[ae].usedTimes++;let Je=de[C.__cacheKey];Je!==void 0&&(de[C.__cacheKey].usedTimes--,Je.usedTimes===0&&M(E)),C.__cacheKey=ae,C.__webglTexture=de[ae].texture}return j}function et(C,E,j){return Math.floor(Math.floor(C/j)/E)}function pt(C,E,j,le){let ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,j,le,E.data);else{ae.sort((we,Oe)=>we.start-Oe.start);let Je=0;for(let we=1;we<ae.length;we++){let Oe=ae[Je],k=ae[we],se=Oe.start+Oe.count,me=et(k.start,E.width,4),be=et(Oe.start,E.width,4);k.start<=se+1&&me===be&&et(k.start+k.count-1,E.width,4)===me?Oe.count=Math.max(Oe.count,k.start+k.count-Oe.start):(++Je,ae[Je]=k)}ae.length=Je+1;let Ne=i.getParameter(i.UNPACK_ROW_LENGTH),He=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let we=0,Oe=ae.length;we<Oe;we++){let k=ae[we],se=Math.floor(k.start/4),me=Math.ceil(k.count/4),be=se%E.width,B=Math.floor(se/E.width),R=me,F=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,be,B,R,F,j,le,E.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function Z(C,E,j){let le=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=i.TEXTURE_3D);let de=q(C,E),ae=E.source;t.bindTexture(le,C.__webglTexture,i.TEXTURE0+j);let Je=n.get(ae);if(ae.version!==Je.__version||de===!0){t.activeTexture(i.TEXTURE0+j);let Ne=At.getPrimaries(At.workingColorSpace),He=E.colorSpace===ki?null:At.getPrimaries(E.colorSpace),Be=E.colorSpace===ki||Ne===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let we=x(E.image,!1,s.maxTextureSize);we=Xe(E,we);let Oe=r.convert(E.format,E.colorSpace),k=r.convert(E.type),se=y(E.internalFormat,Oe,k,E.colorSpace,E.isVideoTexture);qe(le,E);let me,be=E.mipmaps,B=E.isVideoTexture!==!0,R=Je.__version===void 0||de===!0,F=ae.dataReady,W=w(E,we);if(E.isDepthTexture)se=_(E.format===kr,E.type),R&&(B?t.texStorage2D(i.TEXTURE_2D,1,se,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,se,we.width,we.height,0,Oe,k,null));else if(E.isDataTexture)if(be.length>0){B&&R&&t.texStorage2D(i.TEXTURE_2D,W,se,be[0].width,be[0].height);for(let z=0,V=be.length;z<V;z++)me=be[z],B?F&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,me.width,me.height,Oe,k,me.data):t.texImage2D(i.TEXTURE_2D,z,se,me.width,me.height,0,Oe,k,me.data);E.generateMipmaps=!1}else B?(R&&t.texStorage2D(i.TEXTURE_2D,W,se,we.width,we.height),F&&pt(E,we,Oe,k)):t.texImage2D(i.TEXTURE_2D,0,se,we.width,we.height,0,Oe,k,we.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&R&&t.texStorage3D(i.TEXTURE_2D_ARRAY,W,se,be[0].width,be[0].height,we.depth);for(let z=0,V=be.length;z<V;z++)if(me=be[z],E.format!==Gn)if(Oe!==null)if(B){if(F)if(E.layerUpdates.size>0){let ie=su(me.width,me.height,E.format,E.type);for(let _e of E.layerUpdates){let ot=me.data.subarray(_e*ie/me.data.BYTES_PER_ELEMENT,(_e+1)*ie/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,_e,me.width,me.height,1,Oe,ot)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,me.width,me.height,we.depth,Oe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,se,me.width,me.height,we.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,me.width,me.height,we.depth,Oe,k,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,z,se,me.width,me.height,we.depth,0,Oe,k,me.data)}else{B&&R&&t.texStorage2D(i.TEXTURE_2D,W,se,be[0].width,be[0].height);for(let z=0,V=be.length;z<V;z++)me=be[z],E.format!==Gn?Oe!==null?B?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,me.width,me.height,Oe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,z,se,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?F&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,me.width,me.height,Oe,k,me.data):t.texImage2D(i.TEXTURE_2D,z,se,me.width,me.height,0,Oe,k,me.data)}else if(E.isDataArrayTexture)if(B){if(R&&t.texStorage3D(i.TEXTURE_2D_ARRAY,W,se,we.width,we.height,we.depth),F)if(E.layerUpdates.size>0){let z=su(we.width,we.height,E.format,E.type);for(let V of E.layerUpdates){let ie=we.data.subarray(V*z/we.data.BYTES_PER_ELEMENT,(V+1)*z/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,V,we.width,we.height,1,Oe,k,ie)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Oe,k,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,we.width,we.height,we.depth,0,Oe,k,we.data);else if(E.isData3DTexture)B?(R&&t.texStorage3D(i.TEXTURE_3D,W,se,we.width,we.height,we.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Oe,k,we.data)):t.texImage3D(i.TEXTURE_3D,0,se,we.width,we.height,we.depth,0,Oe,k,we.data);else if(E.isFramebufferTexture){if(R)if(B)t.texStorage2D(i.TEXTURE_2D,W,se,we.width,we.height);else{let z=we.width,V=we.height;for(let ie=0;ie<W;ie++)t.texImage2D(i.TEXTURE_2D,ie,se,z,V,0,Oe,k,null),z>>=1,V>>=1}}else if(be.length>0){if(B&&R){let z=We(be[0]);t.texStorage2D(i.TEXTURE_2D,W,se,z.width,z.height)}for(let z=0,V=be.length;z<V;z++)me=be[z],B?F&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,Oe,k,me):t.texImage2D(i.TEXTURE_2D,z,se,Oe,k,me);E.generateMipmaps=!1}else if(B){if(R){let z=We(we);t.texStorage2D(i.TEXTURE_2D,W,se,z.width,z.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,k,we)}else t.texImage2D(i.TEXTURE_2D,0,se,Oe,k,we);g(E)&&m(le),Je.__version=ae.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ge(C,E,j){if(E.image.length!==6)return;let le=q(C,E),de=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+j);let ae=n.get(de);if(de.version!==ae.__version||le===!0){t.activeTexture(i.TEXTURE0+j);let Je=At.getPrimaries(At.workingColorSpace),Ne=E.colorSpace===ki?null:At.getPrimaries(E.colorSpace),He=E.colorSpace===ki||Je===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Be=E.isCompressedTexture||E.image[0].isCompressedTexture,we=E.image[0]&&E.image[0].isDataTexture,Oe=[];for(let V=0;V<6;V++)!Be&&!we?Oe[V]=x(E.image[V],!0,s.maxCubemapSize):Oe[V]=we?E.image[V].image:E.image[V],Oe[V]=Xe(E,Oe[V]);let k=Oe[0],se=r.convert(E.format,E.colorSpace),me=r.convert(E.type),be=y(E.internalFormat,se,me,E.colorSpace),B=E.isVideoTexture!==!0,R=ae.__version===void 0||le===!0,F=de.dataReady,W=w(E,k);qe(i.TEXTURE_CUBE_MAP,E);let z;if(Be){B&&R&&t.texStorage2D(i.TEXTURE_CUBE_MAP,W,be,k.width,k.height);for(let V=0;V<6;V++){z=Oe[V].mipmaps;for(let ie=0;ie<z.length;ie++){let _e=z[ie];E.format!==Gn?se!==null?B?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie,0,0,_e.width,_e.height,se,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie,be,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie,0,0,_e.width,_e.height,se,me,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie,be,_e.width,_e.height,0,se,me,_e.data)}}}else{if(z=E.mipmaps,B&&R){z.length>0&&W++;let V=We(Oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,W,be,V.width,V.height)}for(let V=0;V<6;V++)if(we){B?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Oe[V].width,Oe[V].height,se,me,Oe[V].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,be,Oe[V].width,Oe[V].height,0,se,me,Oe[V].data);for(let ie=0;ie<z.length;ie++){let ot=z[ie].image[V].image;B?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie+1,0,0,ot.width,ot.height,se,me,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie+1,be,ot.width,ot.height,0,se,me,ot.data)}}else{B?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,se,me,Oe[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,be,se,me,Oe[V]);for(let ie=0;ie<z.length;ie++){let _e=z[ie];B?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie+1,0,0,se,me,_e.image[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie+1,be,se,me,_e.image[V])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),ae.__version=de.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ue(C,E,j,le,de,ae){let Je=r.convert(j.format,j.colorSpace),Ne=r.convert(j.type),He=y(j.internalFormat,Je,Ne,j.colorSpace),Be=n.get(E),we=n.get(j);if(we.__renderTarget=E,!Be.__hasExternalTextures){let Oe=Math.max(1,E.width>>ae),k=Math.max(1,E.height>>ae);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,ae,He,Oe,k,E.depth,0,Je,Ne,null):t.texImage2D(de,ae,He,Oe,k,0,Je,Ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,de,we.__webglTexture,0,Se(E)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,de,we.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(C,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let le=E.depthTexture,de=le&&le.isDepthTexture?le.type:null,ae=_(E.stencilBuffer,de),Je=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=Se(E);Me(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,ae,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ae,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Je,i.RENDERBUFFER,C)}else{let le=E.textures;for(let de=0;de<le.length;de++){let ae=le[de],Je=r.convert(ae.format,ae.colorSpace),Ne=r.convert(ae.type),He=y(ae.internalFormat,Je,Ne,ae.colorSpace),Be=Se(E);j&&Me(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,He,E.width,E.height):Me(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,He,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,He,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(E.depthTexture);le.__renderTarget=E,(!le.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),$(E.depthTexture,0);let de=le.__webglTexture,ae=Se(E);if(E.depthTexture.format===Mr)Me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(E.depthTexture.format===kr)Me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function at(C){let E=n.get(C),j=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){let de=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",de)};le.addEventListener("dispose",de),E.__depthDisposeCallback=de}E.__boundDepthTexture=le}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let le=C.texture.mipmaps;le&&le.length>0?Ge(E.__webglFramebuffer[0],C):Ge(E.__webglFramebuffer,C)}else if(j){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=i.createRenderbuffer(),Fe(E.__webglDepthbuffer[le],C,!1);else{let de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ae)}}else{let le=C.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Fe(E.__webglDepthbuffer,C,!1);else{let de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(C,E,j){let le=n.get(C);E!==void 0&&Ue(le.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&at(C)}function D(C){let E=C.texture,j=n.get(C),le=n.get(E);C.addEventListener("dispose",A);let de=C.textures,ae=C.isWebGLCubeRenderTarget===!0,Je=de.length>1;if(Je||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=E.version,o.memory.textures++),ae){j.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[Ne]=[];for(let He=0;He<E.mipmaps.length;He++)j.__webglFramebuffer[Ne][He]=i.createFramebuffer()}else j.__webglFramebuffer[Ne]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let Ne=0;Ne<E.mipmaps.length;Ne++)j.__webglFramebuffer[Ne]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Je)for(let Ne=0,He=de.length;Ne<He;Ne++){let Be=n.get(de[Ne]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Me(C)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Ne=0;Ne<de.length;Ne++){let He=de[Ne];j.__webglColorRenderbuffer[Ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Ne]);let Be=r.convert(He.format,He.colorSpace),we=r.convert(He.type),Oe=y(He.internalFormat,Be,we,He.colorSpace,C.isXRRenderTarget===!0),k=Se(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,Oe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,j.__webglColorRenderbuffer[Ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(j.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),qe(i.TEXTURE_CUBE_MAP,E);for(let Ne=0;Ne<6;Ne++)if(E.mipmaps&&E.mipmaps.length>0)for(let He=0;He<E.mipmaps.length;He++)Ue(j.__webglFramebuffer[Ne][He],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,He);else Ue(j.__webglFramebuffer[Ne],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);g(E)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Ne=0,He=de.length;Ne<He;Ne++){let Be=de[Ne],we=n.get(Be),Oe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Oe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Oe,we.__webglTexture),qe(Oe,Be),Ue(j.__webglFramebuffer,C,Be,i.COLOR_ATTACHMENT0+Ne,Oe,0),g(Be)&&m(Oe)}t.unbindTexture()}else{let Ne=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,le.__webglTexture),qe(Ne,E),E.mipmaps&&E.mipmaps.length>0)for(let He=0;He<E.mipmaps.length;He++)Ue(j.__webglFramebuffer[He],C,E,i.COLOR_ATTACHMENT0,Ne,He);else Ue(j.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,Ne,0);g(E)&&m(Ne),t.unbindTexture()}C.depthBuffer&&at(C)}function fe(C){let E=C.textures;for(let j=0,le=E.length;j<le;j++){let de=E[j];if(g(de)){let ae=v(C),Je=n.get(de).__webglTexture;t.bindTexture(ae,Je),m(ae),t.unbindTexture()}}}let ne=[],ce=[];function re(C){if(C.samples>0){if(Me(C)===!1){let E=C.textures,j=C.width,le=C.height,de=i.COLOR_BUFFER_BIT,ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=n.get(C),Ne=E.length>1;if(Ne)for(let Be=0;Be<E.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer);let He=C.texture.mipmaps;He&&He.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Be=0;Be<E.length;Be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Je.__webglColorRenderbuffer[Be]);let we=n.get(E[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,j,le,0,0,j,le,de,i.NEAREST),l===!0&&(ne.length=0,ce.length=0,ne.push(i.COLOR_ATTACHMENT0+Be),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ne.push(ae),ce.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ne)for(let Be=0;Be<E.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Je.__webglColorRenderbuffer[Be]);let we=n.get(E[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Se(C){return Math.min(s.maxSamples,C.samples)}function Me(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xe(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Xe(C,E){let j=C.colorSpace,le=C.format,de=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==dn&&j!==ki&&(At.getTransfer(j)===Ot?(le!==Gn||de!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=ee,this.setTexture3D=pe,this.setTextureCube=J,this.rebindTextures=ze,this.setupRenderTarget=D,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Me}function nv(i,e){function t(n,s=ki){let r,o=At.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===is)return i.HALF_FLOAT;if(n===qh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===Gn)return i.RGBA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===kc)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===ca||n===la||n===ha||n===ua)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===Kc||n===Jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===Kc)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===dl||n===fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new xu,m={},v=t.getContextAttributes(),y=null,_=null,w=[],b=[],A=new Te,I=null,M=new Qt;M.viewport=new Dt;let S=new Qt;S.viewport=new Dt;let N=[M,S],U=new Sc,H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=w[Z];return ge===void 0&&(ge=new Ar,w[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=w[Z];return ge===void 0&&(ge=new Ar,w[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=w[Z];return ge===void 0&&(ge=new Ar,w[Z]=ge),ge.getHandSpace()};function $(Z){let ge=b.indexOf(Z.inputSource);if(ge===-1)return;let Ue=w[ge];Ue!==void 0&&(Ue.update(Z.inputSource,Z.frame,c||o),Ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ee(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",pe);for(let Z=0;Z<w.length;Z++){let ge=b[Z];ge!==null&&(b[Z]=null,w[Z].disconnect(ge))}H=null,Y=null,g.reset();for(let Z in m)delete m[Z];e.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,pt.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",pe),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Fe=null,Ge=null;v.depth&&(Ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=v.stencil?kr:Mr,Fe=v.stencil?Hr:ns);let at={colorFormat:t.RGBA8,depthFormat:Ge,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(at),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new gi(f.textureWidth,f.textureHeight,{format:Gn,type:Vn,depthTexture:new No(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gi(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pe(Z){for(let ge=0;ge<Z.removed.length;ge++){let Ue=Z.removed[ge],Fe=b.indexOf(Ue);Fe>=0&&(b[Fe]=null,w[Fe].disconnect(Ue))}for(let ge=0;ge<Z.added.length;ge++){let Ue=Z.added[ge],Fe=b.indexOf(Ue);if(Fe===-1){for(let at=0;at<w.length;at++)if(at>=b.length){b.push(Ue),Fe=at;break}else if(b[at]===null){b[at]=Ue,Fe=at;break}if(Fe===-1)break}let Ge=w[Fe];Ge&&Ge.connect(Ue)}}let J=new P,ve=new P;function Ie(Z,ge,Ue){J.setFromMatrixPosition(ge.matrixWorld),ve.setFromMatrixPosition(Ue.matrixWorld);let Fe=J.distanceTo(ve),Ge=ge.projectionMatrix.elements,at=Ue.projectionMatrix.elements,ze=Ge[14]/(Ge[10]-1),D=Ge[14]/(Ge[10]+1),fe=(Ge[9]+1)/Ge[5],ne=(Ge[9]-1)/Ge[5],ce=(Ge[8]-1)/Ge[0],re=(at[8]+1)/at[0],Se=ze*ce,Me=ze*re,xe=Fe/(-ce+re),Xe=xe*-ce;if(ge.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Xe),Z.translateZ(xe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ge[10]===-1)Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let We=ze+xe,C=D+xe,E=Se-Xe,j=Me+(Fe-Xe),le=fe*D/C*We,de=ne*D/C*We;Z.projectionMatrix.makePerspective(E,j,le,de,We,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function De(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ge=Z.near,Ue=Z.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(Ue=g.depthFar)),U.near=S.near=M.near=ge,U.far=S.far=M.far=Ue,(H!==U.near||Y!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,Y=U.far),U.layers.mask=Z.layers.mask|6,M.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let Fe=Z.parent,Ge=U.cameras;De(U,Fe);for(let at=0;at<Ge.length;at++)De(Ge[at],Fe);Ge.length===2?Ie(U,M,S):U.projectionMatrix.copy(M.projectionMatrix),qe(Z,U,Fe)};function qe(Z,ge,Ue){Ue===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(Ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=As*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Z){return m[Z]};let q=null;function et(Z,ge){if(h=ge.getViewerPose(c||o),p=ge,h!==null){let Ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Fe=!1;Ue.length!==U.cameras.length&&(U.cameras.length=0,Fe=!0);for(let D=0;D<Ue.length;D++){let fe=Ue[D],ne=null;if(d!==null)ne=d.getViewport(fe);else{let re=u.getViewSubImage(f,fe);ne=re.viewport,D===0&&(e.setRenderTargetTextures(_,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(_))}let ce=N[D];ce===void 0&&(ce=new Qt,ce.layers.enable(D),ce.viewport=new Dt,N[D]=ce),ce.matrix.fromArray(fe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(fe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ne.x,ne.y,ne.width,ne.height),D===0&&(U.matrix.copy(ce.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Fe===!0&&U.cameras.push(ce)}let Ge=s.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(Ue[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Ge&&Ge.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Ue.length;D++){let fe=Ue[D].camera;if(fe){let ne=m[fe];ne||(ne=new Uo,m[fe]=ne);let ce=u.getCameraImage(fe);ne.sourceTexture=ce}}}}for(let Ue=0;Ue<w.length;Ue++){let Fe=b[Ue],Ge=w[Ue];Fe!==null&&Ge!==void 0&&Ge.update(Fe,ge,c||o)}q&&q(Z,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}let pt=new Zp;pt.setAnimationLoop(et),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},Xs=new In,rv=new Qe;function ov(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,eu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===En&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===En&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,Xs.copy(_),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),g.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(Xs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function av(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(p(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),w=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,A=_.length;b<A;b++){let I=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,S=I.length;M<S;M++){let N=I[M];if(d(N,b,M,w)===!0){let U=N.__offset,H=Array.isArray(N.value)?N.value:[N.value],Y=0;for(let $=0;$<H.length;$++){let ee=H[$],pe=x(ee);typeof ee=="number"||typeof ee=="boolean"?(N.__data[0]=ee,i.bufferSubData(i.UNIFORM_BUFFER,U+Y,N.__data)):ee.isMatrix3?(N.__data[0]=ee.elements[0],N.__data[1]=ee.elements[1],N.__data[2]=ee.elements[2],N.__data[3]=0,N.__data[4]=ee.elements[3],N.__data[5]=ee.elements[4],N.__data[6]=ee.elements[5],N.__data[7]=0,N.__data[8]=ee.elements[6],N.__data[9]=ee.elements[7],N.__data[10]=ee.elements[8],N.__data[11]=0):(ee.toArray(N.__data,Y),Y+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,w){let b=v.value,A=y+"_"+_;if(w[A]===void 0)return typeof b=="number"||typeof b=="boolean"?w[A]=b:w[A]=b.clone(),!0;{let I=w[A];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return w[A]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function p(v){let y=v.uniforms,_=0,w=16;for(let A=0,I=y.length;A<I;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,N=M.length;S<N;S++){let U=M[S],H=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,$=H.length;Y<$;Y++){let ee=H[Y],pe=x(ee),J=_%w,ve=J%pe.boundary,Ie=J+ve;_+=ve,Ie!==0&&w-Ie<pe.storage&&(_+=w-Ie),U.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=pe.storage}}}let b=_%w;return b>0&&(_+=w-b),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var wl=class{constructor(e={}){let{canvas:t=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=kt;let b=0,A=0,I=null,M=-1,S=null,N=new Dt,U=new Dt,H=null,Y=new ct(0),$=0,ee=t.width,pe=t.height,J=1,ve=null,Ie=null,De=new Dt(0,0,ee,pe),qe=new Dt(0,0,ee,pe),q=!1,et=new Ir,pt=!1,Z=!1,ge=new Qe,Ue=new P,Fe=new Dt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ze(){return I===null?J:1}let D=n;function fe(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",F,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",z,!1),D===null){let O="webgl2";if(D=fe(O,T),D===null)throw fe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ne,ce,re,Se,Me,xe,Xe,We,C,E,j,le,de,ae,Je,Ne,He,Be,we,Oe,k,se,me,be;function B(){ne=new Ey(D),ne.init(),se=new nv(D,ne),ce=new _y(D,ne,e,se),re=new ev(D,ne),ce.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),Se=new Ry(D),Me=new k1,xe=new tv(D,ne,re,Me,ce,se,Se),Xe=new vy(_),We=new wy(_),C=new Ng(D),me=new gy(D,C),E=new Ty(D,C,Se,me),j=new Iy(D,E,C,Se),we=new Cy(D,ce,xe),Ne=new yy(Me),le=new H1(_,Xe,We,ne,ce,me,Ne),de=new ov(_,Me),ae=new G1,Je=new K1(ne),Be=new my(_,Xe,We,re,j,d,l),He=new j1(_,j,ce),be=new av(D,Se,ce,re),Oe=new xy(D,ne,Se),k=new Ay(D,ne,Se),Se.programs=le.programs,_.capabilities=ce,_.extensions=ne,_.properties=Me,_.renderLists=ae,_.shadowMap=He,_.state=re,_.info=Se}B();let R=new _u(_,D);this.xr=R,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(ee,pe,!1))},this.getSize=function(T){return T.set(ee,pe)},this.setSize=function(T,O,K=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=T,pe=O,t.width=Math.floor(T*J),t.height=Math.floor(O*J),K===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(ee*J,pe*J).floor()},this.setDrawingBufferSize=function(T,O,K){ee=T,pe=O,J=K,t.width=Math.floor(T*K),t.height=Math.floor(O*K),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,O,K,Q){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,O,K,Q),re.viewport(N.copy(De).multiplyScalar(J).round())},this.getScissor=function(T){return T.copy(qe)},this.setScissor=function(T,O,K,Q){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,O,K,Q),re.scissor(U.copy(qe).multiplyScalar(J).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(T){re.setScissorTest(q=T)},this.setOpaqueSort=function(T){ve=T},this.setTransparentSort=function(T){Ie=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,K=!0){let Q=0;if(T){let X=!1;if(I!==null){let ue=I.texture.format;X=ue===Gc||ue===Vc||ue===kc}if(X){let ue=I.texture.type,he=ue===Vn||ue===ns||ue===zr||ue===Hr||ue===Bc||ue===zc,Re=Be.getClearColor(),ye=Be.getClearAlpha(),Ve=Re.r,tt=Re.g,st=Re.b;he?(p[0]=Ve,p[1]=tt,p[2]=st,p[3]=ye,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Ve,x[1]=tt,x[2]=st,x[3]=ye,D.clearBufferiv(D.COLOR,0,x))}else Q|=D.COLOR_BUFFER_BIT}O&&(Q|=D.DEPTH_BUFFER_BIT),K&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",F,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",z,!1),Be.dispose(),ae.dispose(),Je.dispose(),Me.dispose(),Xe.dispose(),We.dispose(),j.dispose(),me.dispose(),be.dispose(),le.dispose(),R.dispose(),R.removeEventListener("sessionstart",Ct),R.removeEventListener("sessionend",mt),Tt.stop()};function F(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=Se.autoReset,O=He.enabled,K=He.autoUpdate,Q=He.needsUpdate,X=He.type;B(),Se.autoReset=T,He.enabled=O,He.autoUpdate=K,He.needsUpdate=Q,He.type=X}function z(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function V(T){let O=T.target;O.removeEventListener("dispose",V),ie(O)}function ie(T){_e(T),Me.remove(T)}function _e(T){let O=Me.get(T).programs;O!==void 0&&(O.forEach(function(K){le.releaseProgram(K)}),T.isShaderMaterial&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,K,Q,X,ue){O===null&&(O=Ge);let he=X.isMesh&&X.matrixWorld.determinant()<0,Re=lt(T,O,K,Q,X);re.setMaterial(Q,he);let ye=K.index,Ve=1;if(Q.wireframe===!0){if(ye=E.getWireframeAttribute(K),ye===void 0)return;Ve=2}let tt=K.drawRange,st=K.attributes.position,yt=tt.start*Ve,St=(tt.start+tt.count)*Ve;ue!==null&&(yt=Math.max(yt,ue.start*Ve),St=Math.min(St,(ue.start+ue.count)*Ve)),ye!==null?(yt=Math.max(yt,0),St=Math.min(St,ye.count)):st!=null&&(yt=Math.max(yt,0),St=Math.min(St,st.count));let zt=St-yt;if(zt<0||zt===1/0)return;me.setup(X,Q,Re,K,ye);let Pt,Ut=Oe;if(ye!==null&&(Pt=C.get(ye),Ut=k,Ut.setIndex(Pt)),X.isMesh)Q.wireframe===!0?(re.setLineWidth(Q.wireframeLinewidth*ze()),Ut.setMode(D.LINES)):Ut.setMode(D.TRIANGLES);else if(X.isLine){let dt=Q.linewidth;dt===void 0&&(dt=1),re.setLineWidth(dt*ze()),X.isLineSegments?Ut.setMode(D.LINES):X.isLineLoop?Ut.setMode(D.LINE_LOOP):Ut.setMode(D.LINE_STRIP)}else X.isPoints?Ut.setMode(D.POINTS):X.isSprite&&Ut.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let dt=X._multiDrawStarts,Gt=X._multiDrawCounts,It=X._multiDrawCount,$t=ye?C.get(ye).bytesPerElement:1,di=Me.get(Q).currentProgram.getUniforms();for(let Fn=0;Fn<It;Fn++)di.setValue(D,"_gl_DrawID",Fn),Ut.render(dt[Fn]/$t,Gt[Fn])}else if(X.isInstancedMesh)Ut.renderInstances(yt,zt,X.count);else if(K.isInstancedBufferGeometry){let dt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Gt=Math.min(K.instanceCount,dt);Ut.renderInstances(yt,zt,Gt)}else Ut.render(yt,zt)};function ot(T,O,K){T.transparent===!0&&T.side===Xt&&T.forceSinglePass===!1?(T.side=En,T.needsUpdate=!0,Ce(T,O,K),T.side=zn,T.needsUpdate=!0,Ce(T,O,K),T.side=Xt):Ce(T,O,K)}this.compile=function(T,O,K=null){K===null&&(K=T),m=Je.get(K),m.init(O),y.push(m),K.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),T!==K&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let Q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ue=X.material;if(ue)if(Array.isArray(ue))for(let he=0;he<ue.length;he++){let Re=ue[he];ot(Re,K,X),Q.add(Re)}else ot(ue,K,X),Q.add(ue)}),m=y.pop(),Q},this.compileAsync=function(T,O,K=null){let Q=this.compile(T,O,K);return new Promise(X=>{function ue(){if(Q.forEach(function(he){Me.get(he).currentProgram.isReady()&&Q.delete(he)}),Q.size===0){X(T);return}setTimeout(ue,10)}ne.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let it=null;function Rt(T){it&&it(T)}function Ct(){Tt.stop()}function mt(){Tt.start()}let Tt=new Zp;Tt.setAnimationLoop(Rt),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(T){it=T,R.setAnimationLoop(T),T===null?Tt.stop():Tt.start()},R.addEventListener("sessionstart",Ct),R.addEventListener("sessionend",mt),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(R.cameraAutoUpdate===!0&&R.updateCamera(O),O=R.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,O,I),m=Je.get(T,y.length),m.init(O),y.push(m),ge.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),et.setFromProjectionMatrix(ge,oi,O.reversedDepth),Z=this.localClippingEnabled,pt=Ne.init(this.clippingPlanes,Z),g=ae.get(T,v.length),g.init(),v.push(g),R.enabled===!0&&R.isPresenting===!0){let ue=_.xr.getDepthSensingMesh();ue!==null&&L(ue,O,-1/0,_.sortObjects)}L(T,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ve,Ie),at=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,at&&Be.addToRenderList(g,T),this.info.render.frame++,pt===!0&&Ne.beginShadows();let K=m.state.shadowsArray;He.render(K,T,O),pt===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,X=g.transmissive;if(m.setupLights(),O.isArrayCamera){let ue=O.cameras;if(X.length>0)for(let he=0,Re=ue.length;he<Re;he++){let ye=ue[he];te(Q,X,T,ye)}at&&Be.render(T);for(let he=0,Re=ue.length;he<Re;he++){let ye=ue[he];G(g,T,ye,ye.viewport)}}else X.length>0&&te(Q,X,T,O),at&&Be.render(T),G(g,T,O);I!==null&&A===0&&(xe.updateMultisampleRenderTarget(I),xe.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,O),me.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],pt===!0&&Ne.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function L(T,O,K,Q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||et.intersectsSprite(T)){Q&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);let he=j.update(T),Re=T.material;Re.visible&&g.push(T,he,Re,K,Fe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||et.intersectsObject(T))){let he=j.update(T),Re=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Fe.copy(he.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(Re)){let ye=he.groups;for(let Ve=0,tt=ye.length;Ve<tt;Ve++){let st=ye[Ve],yt=Re[st.materialIndex];yt&&yt.visible&&g.push(T,he,yt,K,Fe.z,st)}}else Re.visible&&g.push(T,he,Re,K,Fe.z,null)}}let ue=T.children;for(let he=0,Re=ue.length;he<Re;he++)L(ue[he],O,K,Q)}function G(T,O,K,Q){let X=T.opaque,ue=T.transmissive,he=T.transparent;m.setupLightsView(K),pt===!0&&Ne.setGlobalState(_.clippingPlanes,K),Q&&re.viewport(N.copy(Q)),X.length>0&&Ee(X,O,K),ue.length>0&&Ee(ue,O,K),he.length>0&&Ee(he,O,K),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function te(T,O,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new gi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?is:Vn,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let ue=m.state.transmissionRenderTarget[Q.id],he=Q.viewport||N;ue.setSize(he.z*_.transmissionResolutionScale,he.w*_.transmissionResolutionScale);let Re=_.getRenderTarget(),ye=_.getActiveCubeFace(),Ve=_.getActiveMipmapLevel();_.setRenderTarget(ue),_.getClearColor(Y),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),at&&Be.render(K);let tt=_.toneMapping;_.toneMapping=Hi;let st=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),pt===!0&&Ne.setGlobalState(_.clippingPlanes,Q),Ee(T,K,Q),xe.updateMultisampleRenderTarget(ue),xe.updateRenderTargetMipmap(ue),ne.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let St=0,zt=O.length;St<zt;St++){let Pt=O[St],Ut=Pt.object,dt=Pt.geometry,Gt=Pt.material,It=Pt.group;if(Gt.side===Xt&&Ut.layers.test(Q.layers)){let $t=Gt.side;Gt.side=En,Gt.needsUpdate=!0,Pe(Ut,K,Q,dt,Gt,It),Gt.side=$t,Gt.needsUpdate=!0,yt=!0}}yt===!0&&(xe.updateMultisampleRenderTarget(ue),xe.updateRenderTargetMipmap(ue))}_.setRenderTarget(Re,ye,Ve),_.setClearColor(Y,$),st!==void 0&&(Q.viewport=st),_.toneMapping=tt}function Ee(T,O,K){let Q=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ue=T.length;X<ue;X++){let he=T[X],Re=he.object,ye=he.geometry,Ve=he.group,tt=he.material;tt.allowOverride===!0&&Q!==null&&(tt=Q),Re.layers.test(K.layers)&&Pe(Re,O,K,ye,tt,Ve)}}function Pe(T,O,K,Q,X,ue){T.onBeforeRender(_,O,K,Q,X,ue),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(_,O,K,Q,T,ue),X.transparent===!0&&X.side===Xt&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,_.renderBufferDirect(K,O,Q,X,T,ue),X.side=zn,X.needsUpdate=!0,_.renderBufferDirect(K,O,Q,X,T,ue),X.side=Xt):_.renderBufferDirect(K,O,Q,X,T,ue),T.onAfterRender(_,O,K,Q,X,ue)}function Ce(T,O,K){O.isScene!==!0&&(O=Ge);let Q=Me.get(T),X=m.state.lights,ue=m.state.shadowsArray,he=X.state.version,Re=le.getParameters(T,X.state,ue,O,K),ye=le.getProgramCacheKey(Re),Ve=Q.programs;Q.environment=T.isMeshStandardMaterial?O.environment:null,Q.fog=O.fog,Q.envMap=(T.isMeshStandardMaterial?We:Xe).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",V),Ve=new Map,Q.programs=Ve);let tt=Ve.get(ye);if(tt!==void 0){if(Q.currentProgram===tt&&Q.lightsStateVersion===he)return $e(T,Re),tt}else Re.uniforms=le.getUniforms(T),T.onBeforeCompile(Re,_),tt=le.acquireProgram(Re,ye),Ve.set(ye,tt),Q.uniforms=Re.uniforms;let st=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(st.clippingPlanes=Ne.uniform),$e(T,Re),Q.needsLights=Ye(T),Q.lightsStateVersion=he,Q.needsLights&&(st.ambientLightColor.value=X.state.ambient,st.lightProbe.value=X.state.probe,st.directionalLights.value=X.state.directional,st.directionalLightShadows.value=X.state.directionalShadow,st.spotLights.value=X.state.spot,st.spotLightShadows.value=X.state.spotShadow,st.rectAreaLights.value=X.state.rectArea,st.ltc_1.value=X.state.rectAreaLTC1,st.ltc_2.value=X.state.rectAreaLTC2,st.pointLights.value=X.state.point,st.pointLightShadows.value=X.state.pointShadow,st.hemisphereLights.value=X.state.hemi,st.directionalShadowMap.value=X.state.directionalShadowMap,st.directionalShadowMatrix.value=X.state.directionalShadowMatrix,st.spotShadowMap.value=X.state.spotShadowMap,st.spotLightMatrix.value=X.state.spotLightMatrix,st.spotLightMap.value=X.state.spotLightMap,st.pointShadowMap.value=X.state.pointShadowMap,st.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=tt,Q.uniformsList=null,tt}function ke(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Xr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function $e(T,O){let K=Me.get(T);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function lt(T,O,K,Q,X){O.isScene!==!0&&(O=Ge),xe.resetTextureUnits();let ue=O.fog,he=Q.isMeshStandardMaterial?O.environment:null,Re=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:dn,ye=(Q.isMeshStandardMaterial?We:Xe).get(Q.envMap||he),Ve=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,tt=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),st=!!K.morphAttributes.position,yt=!!K.morphAttributes.normal,St=!!K.morphAttributes.color,zt=Hi;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(zt=_.toneMapping);let Pt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ut=Pt!==void 0?Pt.length:0,dt=Me.get(Q),Gt=m.state.lights;if(pt===!0&&(Z===!0||T!==S)){let bn=T===S&&Q.id===M;Ne.setState(Q,T,bn)}let It=!1;Q.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Gt.state.version||dt.outputColorSpace!==Re||X.isBatchedMesh&&dt.batching===!1||!X.isBatchedMesh&&dt.batching===!0||X.isBatchedMesh&&dt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&dt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&dt.instancing===!1||!X.isInstancedMesh&&dt.instancing===!0||X.isSkinnedMesh&&dt.skinning===!1||!X.isSkinnedMesh&&dt.skinning===!0||X.isInstancedMesh&&dt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&dt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&dt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&dt.instancingMorph===!1&&X.morphTexture!==null||dt.envMap!==ye||Q.fog===!0&&dt.fog!==ue||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==Ne.numPlanes||dt.numIntersection!==Ne.numIntersection)||dt.vertexAlphas!==Ve||dt.vertexTangents!==tt||dt.morphTargets!==st||dt.morphNormals!==yt||dt.morphColors!==St||dt.toneMapping!==zt||dt.morphTargetsCount!==Ut)&&(It=!0):(It=!0,dt.__version=Q.version);let $t=dt.currentProgram;It===!0&&($t=Ce(Q,O,X));let di=!1,Fn=!1,to=!1,qt=$t.getUniforms(),qn=dt.uniforms;if(re.useProgram($t.program)&&(di=!0,Fn=!0,to=!0),Q.id!==M&&(M=Q.id,Fn=!0),di||S!==T){re.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),qt.setValue(D,"projectionMatrix",T.projectionMatrix),qt.setValue(D,"viewMatrix",T.matrixWorldInverse);let Rn=qt.map.cameraPosition;Rn!==void 0&&Rn.setValue(D,Ue.setFromMatrixPosition(T.matrixWorld)),ce.logarithmicDepthBuffer&&qt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&qt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Fn=!0,to=!0)}if(X.isSkinnedMesh){qt.setOptional(D,X,"bindMatrix"),qt.setOptional(D,X,"bindMatrixInverse");let bn=X.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),qt.setValue(D,"boneTexture",bn.boneTexture,xe))}X.isBatchedMesh&&(qt.setOptional(D,X,"batchingTexture"),qt.setValue(D,"batchingTexture",X._matricesTexture,xe),qt.setOptional(D,X,"batchingIdTexture"),qt.setValue(D,"batchingIdTexture",X._indirectTexture,xe),qt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&qt.setValue(D,"batchingColorTexture",X._colorsTexture,xe));let Zn=K.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&we.update(X,K,$t),(Fn||dt.receiveShadow!==X.receiveShadow)&&(dt.receiveShadow=X.receiveShadow,qt.setValue(D,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(qn.envMap.value=ye,qn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&O.environment!==null&&(qn.envMapIntensity.value=O.environmentIntensity),Fn&&(qt.setValue(D,"toneMappingExposure",_.toneMappingExposure),dt.needsLights&&Mt(qn,to),ue&&Q.fog===!0&&de.refreshFogUniforms(qn,ue),de.refreshMaterialUniforms(qn,Q,J,pe,m.state.transmissionRenderTarget[T.id]),Xr.upload(D,ke(dt),qn,xe)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Xr.upload(D,ke(dt),qn,xe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&qt.setValue(D,"center",X.center),qt.setValue(D,"modelViewMatrix",X.modelViewMatrix),qt.setValue(D,"normalMatrix",X.normalMatrix),qt.setValue(D,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let bn=Q.uniformsGroups;for(let Rn=0,Yl=bn.length;Rn<Yl;Rn++){let ps=bn[Rn];be.update(ps,$t),be.bind(ps,$t)}}return $t}function Mt(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ye(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,O,K){let Q=Me.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Me.get(T.texture).__webglTexture=O,Me.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:K,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let K=Me.get(T);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0};let Le=D.createFramebuffer();this.setRenderTarget=function(T,O=0,K=0){I=T,b=O,A=K;let Q=!0,X=null,ue=!1,he=!1;if(T){let ye=Me.get(T);if(ye.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(D.FRAMEBUFFER,null),Q=!1;else if(ye.__webglFramebuffer===void 0)xe.setupRenderTarget(T);else if(ye.__hasExternalTextures)xe.rebindTextures(T,Me.get(T.texture).__webglTexture,Me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let st=T.depthTexture;if(ye.__boundDepthTexture!==st){if(st!==null&&Me.has(st)&&(T.width!==st.image.width||T.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(he=!0);let tt=Me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[O])?X=tt[O][K]:X=tt[O],ue=!0):T.samples>0&&xe.useMultisampledRTT(T)===!1?X=Me.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?X=tt[K]:X=tt,N.copy(T.viewport),U.copy(T.scissor),H=T.scissorTest}else N.copy(De).multiplyScalar(J).floor(),U.copy(qe).multiplyScalar(J).floor(),H=q;if(K!==0&&(X=Le),re.bindFramebuffer(D.FRAMEBUFFER,X)&&Q&&re.drawBuffers(T,X),re.viewport(N),re.scissor(U),re.setScissorTest(H),ue){let ye=Me.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,ye.__webglTexture,K)}else if(he){let ye=O;for(let Ve=0;Ve<T.textures.length;Ve++){let tt=Me.get(T.textures[Ve]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ve,tt.__webglTexture,K,ye)}}else if(T!==null&&K!==0){let ye=Me.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ye.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(T,O,K,Q,X,ue,he,Re=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye){re.bindFramebuffer(D.FRAMEBUFFER,ye);try{let Ve=T.textures[Re],tt=Ve.format,st=Ve.type;if(!ce.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Q&&K>=0&&K<=T.height-X&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re),D.readPixels(O,K,Q,X,se.convert(tt),se.convert(st),ue))}finally{let Ve=I!==null?Me.get(I).__webglFramebuffer:null;re.bindFramebuffer(D.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,O,K,Q,X,ue,he,Re=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye)if(O>=0&&O<=T.width-Q&&K>=0&&K<=T.height-X){re.bindFramebuffer(D.FRAMEBUFFER,ye);let Ve=T.textures[Re],tt=Ve.format,st=Ve.type;if(!ce.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,yt),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re),D.readPixels(O,K,Q,X,se.convert(tt),se.convert(st),0);let St=I!==null?Me.get(I).__webglFramebuffer:null;re.bindFramebuffer(D.FRAMEBUFFER,St);let zt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await pp(D,zt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,yt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.deleteBuffer(yt),D.deleteSync(zt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,K=0){let Q=Math.pow(2,-K),X=Math.floor(T.image.width*Q),ue=Math.floor(T.image.height*Q),he=O!==null?O.x:0,Re=O!==null?O.y:0;xe.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,he,Re,X,ue),re.unbindTexture()};let je=D.createFramebuffer(),nt=D.createFramebuffer();this.copyTextureToTexture=function(T,O,K=null,Q=null,X=0,ue=null){ue===null&&(X!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=X,X=0):ue=0);let he,Re,ye,Ve,tt,st,yt,St,zt,Pt=T.isCompressedTexture?T.mipmaps[ue]:T.image;if(K!==null)he=K.max.x-K.min.x,Re=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,tt=K.min.y,st=K.isBox3?K.min.z:0;else{let Zn=Math.pow(2,-X);he=Math.floor(Pt.width*Zn),Re=Math.floor(Pt.height*Zn),T.isDataArrayTexture?ye=Pt.depth:T.isData3DTexture?ye=Math.floor(Pt.depth*Zn):ye=1,Ve=0,tt=0,st=0}Q!==null?(yt=Q.x,St=Q.y,zt=Q.z):(yt=0,St=0,zt=0);let Ut=se.convert(O.format),dt=se.convert(O.type),Gt;O.isData3DTexture?(xe.setTexture3D(O,0),Gt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(xe.setTexture2DArray(O,0),Gt=D.TEXTURE_2D_ARRAY):(xe.setTexture2D(O,0),Gt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let It=D.getParameter(D.UNPACK_ROW_LENGTH),$t=D.getParameter(D.UNPACK_IMAGE_HEIGHT),di=D.getParameter(D.UNPACK_SKIP_PIXELS),Fn=D.getParameter(D.UNPACK_SKIP_ROWS),to=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,tt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,st);let qt=T.isDataArrayTexture||T.isData3DTexture,qn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Zn=Me.get(T),bn=Me.get(O),Rn=Me.get(Zn.__renderTarget),Yl=Me.get(bn.__renderTarget);re.bindFramebuffer(D.READ_FRAMEBUFFER,Rn.__webglFramebuffer),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,Yl.__webglFramebuffer);for(let ps=0;ps<ye;ps++)qt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.get(T).__webglTexture,X,st+ps),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.get(O).__webglTexture,ue,zt+ps)),D.blitFramebuffer(Ve,tt,he,Re,yt,St,he,Re,D.DEPTH_BUFFER_BIT,D.NEAREST);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Me.has(T)){let Zn=Me.get(T),bn=Me.get(O);re.bindFramebuffer(D.READ_FRAMEBUFFER,je),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,nt);for(let Rn=0;Rn<ye;Rn++)qt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zn.__webglTexture,X,st+Rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zn.__webglTexture,X),qn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bn.__webglTexture,ue,zt+Rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bn.__webglTexture,ue),X!==0?D.blitFramebuffer(Ve,tt,he,Re,yt,St,he,Re,D.COLOR_BUFFER_BIT,D.NEAREST):qn?D.copyTexSubImage3D(Gt,ue,yt,St,zt+Rn,Ve,tt,he,Re):D.copyTexSubImage2D(Gt,ue,yt,St,Ve,tt,he,Re);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Gt,ue,yt,St,zt,he,Re,ye,Ut,dt,Pt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Gt,ue,yt,St,zt,he,Re,ye,Ut,Pt.data):D.texSubImage3D(Gt,ue,yt,St,zt,he,Re,ye,Ut,dt,Pt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,yt,St,he,Re,Ut,dt,Pt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,yt,St,Pt.width,Pt.height,Ut,Pt.data):D.texSubImage2D(D.TEXTURE_2D,ue,yt,St,he,Re,Ut,dt,Pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,It),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$t),D.pixelStorei(D.UNPACK_SKIP_PIXELS,di),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,to),ue===0&&O.generateMipmaps&&D.generateMipmap(Gt),re.unbindTexture()},this.initRenderTarget=function(T){Me.get(T).__webglFramebuffer===void 0&&xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?xe.setTextureCube(T,0):T.isData3DTexture?xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?xe.setTexture2DArray(T,0):xe.setTexture2D(T,0),re.unbindTexture()},this.resetState=function(){b=0,A=0,I=null,re.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};function vu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Lt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=jp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=jp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function jp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Mu(i,e){if(e===Kh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Vr||e===da){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Vr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var rs=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Vu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Bi.extractUrlBase(e);o=Bi.resolveURL(c,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Or(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===i0){try{o[Et.KHR_BINARY_GLTF]=new Gu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ju(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Et.KHR_MATERIALS_UNLIT:o[u]=new Tu;break;case Et.KHR_DRACO_MESH_COMPRESSION:o[u]=new Wu(r,this.dracoLoader);break;case Et.KHR_TEXTURE_TRANSFORM:o[u]=new Xu;break;case Et.KHR_MESH_QUANTIZATION:o[u]=new qu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function cv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(e){this.parser=e,this.name=Et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ct(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ia(h),c.distance=u;break;case"spot":c=new na(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Tu=class{constructor(){this.name=Et.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){let s=[];e.color=new ct(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ru=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Iu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ct(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,kt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ct().setRGB(a[0],a[1],a[2],dn),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ct().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,kt)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=Et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=Et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},zu=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Hu=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ku=class{constructor(e){this.name=Et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Vu=class{constructor(e){this.name=Et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new Qe,g=new P,m=new Kt,v=new P(1,1,1),y=new Ni(p.geometry,p.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(g,m,v));for(let _ in l)if(_==="_COLOR_0"){let w=l[_];y.instanceColor=new es(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);Bt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},i0="glTF",pa=12,Qp={JSON:1313821514,BIN:5130562},Gu=class{constructor(e){this.name=Et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==i0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-pa,r=new DataView(e,pa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Qp.JSON){let c=new Uint8Array(e,pa+o,a);this.content=n.decode(c)}else if(l===Qp.BIN){let c=pa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Yu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Yu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Zr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},a,c,dn,f)})})}},Xu=class{constructor(){this.name=Et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qu=class{constructor(){this.name=Et.KHR_MESH_QUANTIZATION}},Tl=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,v=1-g,y=m-f+u;for(let _=0;_!==a;_++){let w=o[x+_+a],b=o[x+_+l]*h,A=o[p+_+a],I=o[p+_]*h;r[_]=v*w+y*b+g*A+m*I}return r}},lv=new Kt,Zu=class extends Tl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return lv.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},e0={9728:hn,9729:un,9984:Fc,9985:Br,9986:Vs,9987:kn},t0={33071:Kn,33648:vr,10497:$n},bu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hv={CUBICSPLINE:void 0,LINEAR:Ts,STEP:Es},Su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),i.DefaultMaterial}function Ys(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function fv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pv(i){let e,t=i.extensions&&i.extensions[Et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wu(t.attributes):e=i.indices+":"+wu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wu(i.targets[n]);return e}function wu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ku(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gv=new Qe,Ju=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Fs(this.options.manager):this.textureLoader=new sa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ys(r,a,s),wi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=bu[s.type],a=Zr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Wt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=bu[s.type],c=Zr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(v);y||(x=new c(a,m*d,s.count*d/h),y=new Ps(x,d/h),t.cache.add(v,y)),g=new Qi(y,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new Wt(x,l,p);if(s.sparse!==void 0){let m=bu.SCALAR,v=Zr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new v(o[1],y,s.sparse.count*m),b=new c(o[2],_,s.sparse.count*l);a!==null&&(g=new Wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,I=w.length;A<I;A++){let M=w[A];if(g.setX(M,b[A*l]),l>=2&&g.setY(M,b[A*l+1]),l>=3&&g.setZ(M,b[A*l+2]),l>=4&&g.setW(M,b[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=e0[f.magFilter]||un,h.minFilter=e0[f.minFilter]||kn,h.wrapS=t0[f.wrapS]||$n,h.wrapT=t0[f.wrapT]||$n,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hn&&h.minFilter!==un,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new tn(x);g.needsUpdate=!0,f(g)}),t.load(Bi.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),wi(u,o),u.userData.mimeType=o.mimeType||mv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Lr,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Pr,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Et.KHR_MATERIALS_UNLIT]){let u=s[Et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ct(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],dn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,kt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Xt);let h=r.alphaMode||Su.OPAQUE;if(h===Su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Su.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==en&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==en&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==en){let u=r.emissiveFactor;a.emissive=new ct().setRGB(u[0],u[1],u[2],dn)}return r.emissiveTexture!==void 0&&o!==en&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ys(s,u,r),u})}createUniqueName(e){let t=Ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return n0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=pv(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=n0(new Lt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?uv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,v=c[d];if(g.mode===Qn.TRIANGLES||g.mode===Qn.TRIANGLE_STRIP||g.mode===Qn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Co(x,v):new wt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Qn.TRIANGLE_STRIP?m.geometry=Mu(m.geometry,da):g.mode===Qn.TRIANGLE_FAN&&(m.geometry=Mu(m.geometry,Vr));else if(g.mode===Qn.LINES)m=new Po(x,v);else if(g.mode===Qn.LINE_STRIP)m=new Ds(x,v);else if(g.mode===Qn.LINE_LOOP)m=new Lo(x,v);else if(g.mode===Qn.POINTS)m=new Do(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&fv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),wi(m,r),g.extensions&&Ys(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ys(s,u[0],r),u[0];let f=new _t;r.extensions&&Ys(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(vn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Bs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Io(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let y=0,_=f.length;y<_;y++){let w=f[y],b=d[y],A=p[y],I=x[y],M=g[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let S=n._createAnimationTracks(w,b,A,I,M);if(S)for(let N=0;N<S.length;N++)m.push(S[N])}let v=new Us(r,void 0,m);return wi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,gv)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Cr:c.length>1?h=new _t:c.length===1?h=c[0]:h=new Bt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),wi(h,r),r.extensions&&Ys(n,h,r),r.matrix!==void 0){let u=new Qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new _t;n.name&&(r.name=s.createUniqueName(n.name)),wi(r,n),n.extensions&&Ys(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof _n||f instanceof tn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ss[r.path]===ss.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ss[r.path]){case ss.weights:c=_i;break;case ss.rotation:c=yi;break;case ss.translation:case ss.scale:c=vi;break;default:n.itemSize===1?c=_i:c=vi;break}let h=s.interpolation!==void 0?hv[s.interpolation]:Ts,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+ss[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ku(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof yi?Zu:Tl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xv(i,e,t){let n=e.attributes,s=new wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=Ku(Zr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Ku(Zr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Cn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function n0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Yu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return At.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),wi(i,e),xv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?dv(i,e.targets,t):i})}var $u={style:"sedan",L:4.8,W:1.85,H:1.45,wb:2.85,fo:.93,wr:.335,tw:.235,yb:.17,noseH:.8,cowlZ:1,cowlH:.95,beltRear:.985,wsTopZ:.27,peakZ:-.2,roofEndZ:-1,rwBaseZ:-1.74,tailH:.955,crownHood:.075,crownDeck:.045,crownRoof:.05,tumble:.37,barrel:.035,tipF:.72,tipR:.76,noseR:.45,tailR:.4,noseRoll:.62,noseDrop:.7,noseBulge:.1,tailBulge:.05,bPillarZ:-.03,sideGlassRear:-1.34,doors:4,rim:"alloy",spokes:10,mass:1550},s0={sedan:$u,taxi:{...$u,style:"taxi",rim:"steelcap",fixedColor:12},cruiser:{...$u,style:"cruiser",H:1.46,rim:"steel",fixedColor:13,police:!0,mass:1750},hatch:{style:"hatch",L:4.25,W:1.8,H:1.47,wb:2.62,fo:.87,wr:.325,tw:.225,yb:.165,noseH:.79,cowlZ:.86,cowlH:.95,beltRear:1.03,wsTopZ:.14,peakZ:-.3,roofEndZ:-1.5,rwBaseZ:-1.99,tailH:1,crownHood:.07,crownDeck:.02,crownRoof:.05,tumble:.36,barrel:.035,tipF:.72,tipR:.78,noseR:.44,tailR:.34,noseRoll:.58,noseDrop:.72,noseBulge:.09,tailBulge:.04,bPillarZ:-.12,sideGlassRear:-1.52,doors:4,rim:"alloy",spokes:5,mass:1320},suv:{style:"suv",L:4.78,W:1.93,H:1.72,wb:2.8,fo:.9,wr:.385,tw:.26,yb:.235,noseH:.93,cowlZ:.98,cowlH:1.115,beltRear:1.17,wsTopZ:.3,peakZ:-.4,roofEndZ:-1.86,rwBaseZ:-2.26,tailH:1.14,crownHood:.065,crownDeck:.02,crownRoof:.05,tumble:.3,barrel:.03,tipF:.7,tipR:.8,noseR:.46,tailR:.3,noseRoll:.46,noseDrop:.8,noseBulge:.075,tailBulge:.035,bPillarZ:-.05,sideGlassRear:-1.8,doors:4,rim:"alloy",spokes:6,cladding:!0,rails:!0,mass:1950},pickup:{style:"pickup",L:5.45,W:1.96,H:1.83,wb:3.45,fo:.95,wr:.4,tw:.27,yb:.27,noseH:1.03,cowlZ:1.22,cowlH:1.2,beltRear:1.23,wsTopZ:.6,peakZ:.05,roofEndZ:-.56,rwBaseZ:-.74,tailH:1.22,crownHood:.06,crownDeck:0,crownRoof:.045,tumble:.26,barrel:.02,tipF:.74,tipR:.86,noseR:.4,tailR:.16,noseRoll:.4,noseDrop:.85,noseBulge:.06,bPillarZ:.28,sideGlassRear:-.52,doorRearZ:-.66,doors:4,rim:"alloy",spokes:6,cladding:!0,bed:!0,mass:2300}};function ei(i,e,t,n,s,r={}){let o={...s0[e],...r,type:e};return{name:i,body:o,color:t,top:n,power:s,length:o.L,width:o.W,height:o.H,wheelbase:o.wb,grip:10.5-(o.H-1.4)*4,agility:2.75/o.wb}}var Vi={cab:ei("Civic Cab","taxi",16759313,175,.95),sport:ei("Vega GT","sedan",11605027,265,1.42,{H:1.32,roofEndZ:-.69,rwBaseZ:-1.92,doors:2,spokes:8}),trail:ei("Trail 4x4","suv",2512962,180,.96,{H:1.91,wr:.415,yb:.28}),pico:ei("Pico Mini","hatch",4369617,155,.92,{L:3.84,wb:2.34,fo:.76,W:1.69,roofEndZ:-1.25,rwBaseZ:-1.77}),tour:ei("Grand Tour","suv",12432545,220,1.17,{H:1.53,wr:.34,yb:.17,rails:!1,roofEndZ:-1.65}),hauler:ei("Atlas Truck","pickup",2578056,190,1.03),patrol:ei("Night Patrol","cruiser",2370876,230,1.25),lift:ei("Arrow Liftback","hatch",14633759,215,1.21,{H:1.39,roofEndZ:-.92,rwBaseZ:-1.91,doors:2}),saloon:ei("Regent LX","sedan",6497604,240,1.16,{L:5.18,wb:3.14,W:1.97,roofEndZ:-1.28,rwBaseZ:-1.93}),van:ei("Summit Van","suv",15591898,165,.85,{H:2.01,L:5.12,wb:3.08,roofEndZ:-2.14,rwBaseZ:-2.48,wsTopZ:.65,rails:!1}),ranch:ei("Ranch Sport","pickup",13140287,205,1.18,{L:5.01,wb:3.07,H:1.71,wr:.37,cladding:!1}),comet:ei("Comet RS","hatch",10075973,225,1.27,{W:1.93,H:1.4,wr:.35,spokes:9,cladding:!0})};var ju={type:"Feature",properties:{name:"Samruddhi Mahamarg",reference:"ME-2",source:"https://www.openstreetmap.org/way/842503434",attribution:"\xA9 OpenStreetMap contributors",license:"https://opendatacommons.org/licenses/odbl/1-0/"},geometry:{type:"LineString",coordinates:[[76.1401975,19.990991],[76.1406637,19.9911214],[76.146599,19.9925303],[76.1832435,20.0016677],[76.1871864,20.0026092],[76.1888827,20.0030434],[76.19202,20.0038553],[76.1936205,20.004243],[76.200788,20.006001],[76.2048982,20.0069175],[76.2071011,20.0073797],[76.2092222,20.0077927],[76.2128627,20.0084012],[76.2232839,20.0099406],[76.2283039,20.0106329],[76.2322766,20.0111742],[76.2403786,20.0122976],[76.2448812,20.0129191],[76.2477151,20.0133078],[76.2521359,20.0139165],[76.2534443,20.014102]]}};var[yv,l0]=ju.geometry.coordinates[0],vv=111320*Math.cos(l0*Math.PI/180),Mv=110574,r0=.148,h0=ju.geometry.coordinates.map(([i,e])=>[(i-yv)*vv,(e-l0)*Mv]),[u0,d0]=h0.at(-1),f0=Math.hypot(u0,d0),o0=u0/f0,a0=d0/f0,c0=h0.map(([i,e])=>({x:(i*a0-e*o0)*r0,z:(-i*o0-e*a0)*r0})),ed=0,td=c0.slice(1).map((i,e)=>{let t=c0[e],n=i.x-t.x,s=i.z-t.z,r=Math.hypot(n,s),o={...t,dx:n,dz:s,size:r,enter:ed};return ed+=r,o});function Qu(i){let e=td.find(n=>i<=n.enter+n.size)??td.at(-1),t=(i-e.enter)/e.size;return{x:e.x+e.dx*t,z:e.z+e.dz*t}}function Nn(i,e=0){let{x:t,z:n}=Qu(i),s=Qu(i-7),r=Qu(i+7),o=Math.atan2(r.x-s.x,s.z-r.z);return{x:t+Math.cos(o)*e,z:n+Math.sin(o)*e,angle:o}}function os(i,e){let t,n=1/0;for(let s of td){let r=i-s.x,o=e-s.z,a=Math.max(0,Math.min(1,(s.dx*r+s.dz*o)/s.size**2)),l=r-s.dx*a,c=o-s.dz*a,h=l**2+c**2;h>=n||(n=h,t={distance:s.enter+s.size*a,offset:(-s.dz*l+s.dx*c)/s.size})}return t}var fn=ed,as=13.15,Ks=1.1;var Vt=58,Js=6.8,pn={hatch:{top:165,grip:9,name:"Metro Hatch",color:2778454,length:4.09,width:2.01,wheelbase:2.62,power:1,agility:1,height:1.52},sedan:{top:245,grip:10.5,name:"Apex Sedan",color:9845289,length:4.65,width:2.02,wheelbase:2.84,power:1.13,agility:1.04,height:1.36},suv:{top:195,grip:7.8,name:"Ridge SUV",color:5663624,length:4.62,width:2.14,wheelbase:2.79,power:.86,agility:.91,height:1.83},...Vi,furia:{name:"Orsini Furia",top:310,grip:12,color:16736281,length:4.8,width:2.04,wheelbase:2.78,power:1.65,agility:1.08,height:1.13}},Gi={downtown:{bounds:{left:-238,right:238,top:-586,bottom:238},west:-232,north:-580,south:232,lastStreet:232,start:{x:2.55,z:27,angle:0},sun:[-.67,.62,-.37],sunColor:16771533,haze:12045012,zenith:3437994,horizon:13031905,fogNear:65,fogFar:225},harbor:{bounds:{left:-122,right:8.8,top:-238,bottom:122},west:-116,north:-232,south:116,lastStreet:0,coastline:11.2,start:{x:2.55,z:27,angle:0},sun:[.64,.41,-.65],sunColor:16766116,haze:13753564,zenith:4751023,horizon:15130574,fogNear:84,fogFar:258},samruddhi:{expressway:!0,start:Nn(119,-6.65),sun:[-.76,.48,-.36],sunColor:16768945,haze:13685437,zenith:5015475,horizon:14999248,fogNear:125,fogFar:320}};Gi.willow={...Gi.downtown,residential:!0,sun:[.54,.57,-.77],sunColor:16768954};var Wn=(i,e,t="z",n="")=>({x:i,z:e,axis:t,instruction:n}),cs=(i,e=-6.65,t=5.13,n="")=>({...Nn(i,e),spread:t,instruction:n}),Al=(i,e=!1)=>({x:5.08,z:i,width:2.92,length:8.8,reverse:e}),Rl=(i,e,t=0)=>({x:i,z:e,angle:t}),p0=i=>[Wn(0,-58,"z","Turn left at this junction"),Wn(-45,-58,"x","Turn right at the next junction"),Wn(-58,i)],bv={downtown:{checkpoint:{name:"Checkpoint run",desc:"Clear both checkpoints and watch for cross traffic.",gates:[Wn(0,-58),Wn(0,-148)]},delivery:{name:"Cross-town delivery",desc:"Use the junction directions and minimap to clear three gates.",gates:p0(-108)},sprint:{name:"Timed avenue run",desc:"Clear three checkpoints before the clock runs out.",limit:25,gates:[Wn(0,-42),Wn(0,-107),Wn(0,-179)]},park:{name:"Precision parking",desc:"Pull into the marked bay. Straighten up and come to a full stop.",bay:Al(-36),spawn:Rl(2.55,-17)},reverse:{name:"Reverse into the bay",desc:"Hold Brake or S to reverse into the bay behind you. Stop fully inside the lines.",bay:Al(-72,!0),spawn:Rl(5.08,-82)}},harbor:{checkpoint:{name:"Waterfront run",desc:"Stay on the shoreline road and clear both checkpoints.",gates:[Wn(0,-54),Wn(0,-143)]},delivery:{name:"Warehouse delivery",desc:"Use the junction directions to reach the warehouses through three gates.",gates:p0(-129)},sprint:{name:"Timed harbor run",desc:"Clear three waterfront checkpoints before the clock runs out.",limit:24,gates:[Wn(0,-29),Wn(0,-93),Wn(0,-169)]},park:{name:"Quayside parking",desc:"Pull into the marked bay by the promenade and come to a full stop.",bay:Al(-39),spawn:Rl(2.55,-17)},reverse:{name:"Reverse at the marina",desc:"Reverse into the marked bay behind you. Hold still once you\u2019re inside.",bay:Al(-82,!0),spawn:Rl(5.08,-92)}},samruddhi:{checkpoint:{name:"Expressway checkpoints",desc:"Drive on the left carriageway and clear two gates on ME-2.",gates:[cs(265),cs(441)]},delivery:{name:"Lane change drill",desc:"Follow the lane-specific gates. Check for passing traffic before you move over.",gates:[cs(231,-10.2,1.5,"Move to the lane nearest the median"),cs(368,-3.05,1.5,"Return to the middle lane"),cs(528,-6.65,1.5)]},sprint:{name:"Expressway time trial",desc:"Clear three gates before the clock runs out. Stay on the left carriageway.",limit:26,gates:[cs(207),cs(327),cs(477)]}}},Cl={drive:["checkpoint","delivery","sprint"],park:["park","reverse"],free:["free"]};function nd(i,e){return!Gi[i].expressway||e!=="park"}var Sv={drive:{ready:"Ready to drive",action:"Start drive",route:"Checkpoints"},park:{ready:"Ready to park",action:"Start parking",route:"Parking bay"},free:{ready:"Ready to explore",action:"Start exploring",route:"Distance driven"}},wv={name:"Free roam",desc:"Walk up to the car. Press F or tap Enter car. Click to look around or swipe on touch."};function Il(i,e,t){let n=Gi[i],s=e==="free"?wv:bv[i==="willow"?"downtown":i][t];return{spawn:n.start,...Sv[e],...s}}var rn=(i,e,t)=>Math.min(t,Math.max(e,i)),ma=(i,e,t)=>i+(e-i)*t,id=(i,e)=>Math.min(Math.abs(i-Math.round(i/Vt)*Vt),Math.abs(e-Math.round(e/Vt)*Vt));function ls(i,e,t){return i.expressway?0:i.coastline&&e>Js?.205:id(e,t)>Js?.18:0}function m0(i,e){let t,n,s,r,o=0,a=!1,l=0,c=Uint8Array.from(atob(globalThis.driverGLB),u=>u.charCodeAt(0));delete globalThis.driverGLB,new rs().parse(c.buffer,"",u=>{t=u.scene,t.visible=!1,t.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.frustumCulled=!1,d.material.side=zn)}),n=new ra(t);let f=d=>n.clipAction(u.animations.find(p=>p.name===d)).play();s=f("idle"),r=f("walk").setEffectiveWeight(0),i.add(t),e()},console.error);function h(u,f,d){let p=t.getObjectByName(u),x=t.getObjectByName(f),g=p.parent.getWorldQuaternion(new Kt).invert(),m=x.getWorldPosition(new P).sub(p.getWorldPosition(new P)).normalize(),v=new P(...d).normalize();p.quaternion.premultiply(new Kt().setFromUnitVectors(m.applyQuaternion(g),v.applyQuaternion(g)))}return(u,f)=>{if(!t)return;let d=u.driver,p=Math.min(.1,Math.max(0,u.seconds-o));if(o=u.seconds,t.visible=!0,!d.outside){if(!a||t.parent!==f){t.removeFromParent(),t.rotation.set(0,0,0),t.scale.setScalar(.86),t.position.set(0,0,0),r.setEffectiveWeight(0),s.setEffectiveWeight(1),n.setTime(0);for(let m of["L","R"])h("thigh_"+m,"calf_"+m,[0,.11,1]),h("calf_"+m,"foot_"+m,[0,-1,.42]),h("upperarm_"+m,"forearm_"+m,[0,-.65,1]),h("forearm_"+m,"hand_"+m,[0,.38,1]);f.add(t),t.rotation.y=Math.PI,t.position.set(-.36,u.vehicle.height-1.62,-(u.vehicle.body?.bPillarZ??0)+.08),a=!0}return}(a||t.parent!==i)&&(i.add(t),t.scale.setScalar(1),s.reset().play(),n.update(0),l=d.facing,a=!1);let x=d.facing-l;l+=Math.atan2(Math.sin(x),Math.cos(x))*(1-Math.exp(-p*16));let g=vn.damp(r.weight,d.transition||d.moving?1:0,15,p);r.setEffectiveWeight(g).setEffectiveTimeScale(d.running?1.58:1),s.setEffectiveWeight(1-g),n.update(p),t.rotation.set(0,Math.PI-l,0),t.position.set(d.x,ls(u.world,d.x,d.z)+.012,d.z)}}function sd(i){let e=new Map,t=new Map,n=i.clone();return g0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function g0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)g0(i.children[n],e.children[n],t)}function Ev(i){let e=sd(i);for(let o of["L","R"])e.getObjectByName("thigh"+o).rotation.x=-1.42,e.getObjectByName("shin"+o).rotation.x=1.14,e.getObjectByName("upperarm"+o).rotation.x=-.87,e.getObjectByName("forearm"+o).rotation.x=-.83;e.updateMatrixWorld(!0);let t;e.traverse(o=>{o.isSkinnedMesh&&(t=o)});let n=t.geometry.clone(),s=n.attributes.position,r=new P;for(let o=0;o<s.count;o++)t.getVertexPosition(o,r),s.setXYZ(o,r.x,r.y-.98,r.z);return n.computeVertexNormals(),n.computeBoundingSphere(),new wt(n,t.material)}function Tv({model:i,bones:e},t,n,s,r,o){i.visible=!0,i.position.set(t,o+.036*r*r,n),i.rotation.y=s;for(let a of["L","R"]){let l=a==="L"?r:-r;e["thigh"+a].rotation.x=l*.39,e["shin"+a].rotation.x=Math.max(0,l)*.36,e["upperarm"+a].rotation.x=-l*.32,e["forearm"+a].rotation.x=-.26}}function x0(i,e,t){let n=new rs,s=[],r=[],o=m0(i,t),a=new WeakMap;function l(p,x,g){if(!r.length||a.has(p))return;let m=pn[x],v=r[g%r.length].clone();v.rotation.y=Math.PI,v.scale.setScalar(.87),v.position.set(-.36,m.height-.84,-(m.body?.bPillarZ??0)+.09),p.add(v),a.set(p,v)}for(let p of Object.values(globalThis.roadcraftWalkers)){let x=Uint8Array.from(atob(p),g=>g.charCodeAt(0));n.parse(x.buffer,"",({scene:g})=>{r.push(Ev(g));for(let m=0;m<5;m++){let v=sd(g),y={};v.traverse(_=>{_.isBone&&(y[_.name]=_),_.isMesh&&(_.castShadow=!0)}),v.visible=!1,i.add(v),s.push({model:v,bones:y,slot:m})}s.sort((m,v)=>m.slot-v.slot),t()},console.warn)}delete globalThis.roadcraftWalkers;let c=new Jt(1.95,.25,.12),h=new bt({map:e.weathered_brown_planksColor}),u=new bt({color:16735507}),f=[];function d(){let p=new _t;for(let x=0;x<6;x++){let g=new wt(c,x===2?u:h);g.castShadow=!0,p.add(g)}return i.add(p),p}return(p,x,g)=>{o(p,x.group),x.openDoor?.(p.driver.door,p.driver.side),g.forEach(({group:_},w)=>{_.visible&&l(_,p.traffic[w].id,w)});let{car:m,seconds:v}=p,y=p.nearby.slice(0,s.length);for(let _ of s)y.includes(_.person)||(_.person=null,_.model.visible=!1);for(let _ of y){let w=s.find(A=>A.person===_)??s.find(A=>!A.person);w.person=_,Tv(w,_.x,_.z,_.heading,_.stride,_.y+(_.lift||0));let b=_.fall||0;w.model.rotation.order="YXZ",w.model.rotation.x=b*1.51,w.model.position.y+=b*.22,w.bones.upperarmL.rotation.z=b*1.18,w.bones.upperarmR.rotation.z=-b*1.18,w.bones.shinL.rotation.x+=b*.6,w.bones.thighR.rotation.x-=b*.4}for(let _=0;_<Math.max(f.length,p.barriers.length);_++){let w=f[_]??(f[_]=d()),b=p.barriers[_];if(w.visible=!!b&&v-b.hit<2&&Math.hypot(b.x-m.x,b.z-m.z)<110,!w.visible)continue;w.position.set(b.x,0,b.z);let A=Math.max(0,v-b.hit);w.children.forEach((I,M)=>{let S=M>=4,N=S?.56:.22+M*.25;I.scale.x=S?.58:1,I.position.set((S?M===4?-.76:.76:0)+(M-2.5)*A,Math.max(.13,N+A*(3+M*.72-6*A)),(S?.14:0)+b.push*A*(1+M*.13)),I.rotation.set(A*(M+2),A*(M-2),(S?Math.PI/2:0)+A*(4-M))})}}}function Pl(){let i=[],e=[],t=new P(0,1,0);function n(s,r,o,a){let l=r.clone().sub(s),c=new ln(a,o,l.length(),6);c.applyQuaternion(new Kt().setFromUnitVectors(t,l.normalize())),c.translate(...s.clone().lerp(r,.5).toArray()),i.push(c)}n(new P,new P(.07,4.45,0),.18,.039);for(let s=0;s<16;s++){let r=s*2.4,o=1.65-.072*s,a=new P(.04,1.55+s*.17,0),l=new P(Math.cos(r)*o,a.y+.81+.28*Math.sin(3*s),Math.sin(r)*o);n(a,l,.073-s*.002,.02);for(let c=0;c<5;c++){let h=r+(c-2)*.91,u=new Yt(1.68,1.78);u.translate(0,.79,0),u.rotateX(.48+.82*((c+s)%4)/3),u.rotateY(Math.PI/2-h),u.translate(...a.clone().lerp(l,.64+.09*c).toArray()),e.push(u)}}return{wood:vu(i),leaf:vu(e)}}function Ll(i){return new $o({map:i,alphaTest:.31,side:Xt,emissiveMap:i,emissive:11648145})}var rd=i=>[i>>16&255,i>>8&255,i&255],hs=(i,e,t)=>i+(e-i)*t,$s=i=>Math.max(0,Math.min(1,i)),Yr=i=>i*i*(3-2*i);function _0(){let i=xt.shadowmap_pars_fragment,e=i.indexOf("#if defined( SHADOWMAP_TYPE_PCF )",i.indexOf("float getShadow(")),t=i.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",e);if(e<0||t<0)return;let n=`#if defined( SHADOWMAP_TYPE_PCF )
    vec2 texel = 1.0 / shadowMapSize;
    vec2 disk[12] = vec2[12](
      vec2(-0.52, -0.85), vec2(0.13, -0.94), vec2(0.71, -0.68),
      vec2(0.97, -0.16), vec2(0.82, 0.53), vec2(0.32, 0.91),
      vec2(-0.31, 0.94), vec2(-0.86, 0.51), vec2(-0.93, -0.12),
      vec2(-0.29, -0.26), vec2(0.37, -0.21), vec2(-0.03, 0.42)
    );
    float blockerGap = 0.0;
    float blockers = 0.0;
    for (int i = 0; i < 9; ++i) {
      vec2 sampleUv = shadowCoord.xy + disk[i] * texel * 5.3;
      float depth = unpackRGBAToDepth(texture2D(shadowMap, sampleUv));
      #ifdef USE_REVERSED_DEPTH_BUFFER
        float gap = depth - shadowCoord.z;
      #else
        float gap = shadowCoord.z - depth;
      #endif
      float occludes = step(0.00021, gap);
      blockerGap += max(0.0, gap) * occludes;
      blockers += occludes;
    }
    float radius = clamp(0.90 + blockerGap / max(1.0, blockers) * shadowRadius, 0.9, 8.0);
    shadow = texture2DCompare(shadowMap, shadowCoord.xy, shadowCoord.z) * 2.0;
    for (int i = 0; i < 12; ++i) {
      shadow += texture2DCompare(shadowMap, shadowCoord.xy + disk[i] * texel * radius, shadowCoord.z);
    }
    shadow *= 1.0 / 14.0;
    vec2 edge = min(shadowCoord.xy, 1.0 - shadowCoord.xy);
    shadow = mix(1.0, shadow, smoothstep(0.0, 0.052, min(edge.x, edge.y)));
  `;xt.shadowmap_pars_fragment=i.slice(0,e)+n+i.slice(t)}function Dl(i,e){let t=Math.imul(i+437,374761393)+Math.imul(e+791,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Nl(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Yr(i-n),o=Yr(e-s);return hs(hs(Dl(n%t,s),Dl((n+1)%t,s),r),hs(Dl(n%t,s+1),Dl((n+1)%t,s+1),r),o)}function Av(i,e){let t=document.createElement("canvas"),n=t.width=768,s=t.height=384,r=t.getContext("2d"),o=r.createImageData(n,s),a=rd(i.zenith),l=rd(i.horizon),c=rd(i.sunColor),h=i.coastline?.16:0;for(let f=0;f<s;f++){let d=1-(f+.5)/s,p=(d-.5)*Math.PI,x=Math.sin(p),g=Math.cos(p),m=Math.pow($s(x*1.55),.58),v=Yr($s(x*10))*(1-Yr($s((x-.52)*2.7)));for(let y=0;y<n;y++){let _=(y+.5)/n,w=(_-.5)*2*Math.PI,b=Math.cos(w)*g,A=Math.sin(w)*g,I=$s(b*e.x+x*e.y+A*e.z),M=Math.pow(I,14)*.46+Math.pow(I,185)*.36,S=Yr($s((I-.99958)*7300)),N=(_+h)%1,U=Nl(N*12,d*22,12)*.47+Nl(N*24,d*43,24)*.29+Nl(N*48,d*85,48)*.16+Nl(N*96,d*163,96)*.08,H=Yr($s((U-.5)*4))*v*.84,Y=(f*n+y)*4;for(let $=0;$<3;$++){let ee=hs(l[$],a[$],m),pe=hs(ee,c[$],M),J=hs(pe,248-17*$*M,H),ve=hs(l[$],79+6*$,$s(-x*2.4));o.data[Y+$]=x>=0?hs(J,255,S):ve}o.data[Y+3]=255}}r.putImageData(o,0,0);let u=new Pn(t);return u.mapping=ts,u.colorSpace=kt,u}function Ul(i,e){let t=new P(...e.sun).normalize(),n=new P(0,1,0).cross(t).normalize(),s=new P().crossVectors(t,n),r=Av(e,t);i.background=r,i.environment=r,i.environmentIntensity=.64,i.fog=new To(e.haze,e.fogNear,e.fogFar);let o=new ea(14282239,9929325,.68),a=new zs(e.sunColor,e.coastline?3.35:3.55),l=46,c=matchMedia("(pointer: coarse)").matches?2048:3072,h=l*2/c,u=176;return a.castShadow=!0,a.shadow.mapSize.set(c,c),Object.assign(a.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:.8,far:u}),a.shadow.normalBias=.021,a.shadow.bias=-115e-6,a.shadow.radius=u*.008/h,i.add(o,a,a.target),{update(f,d,p){let x=a.target.position;x.set(f+Math.sin(p)*13,0,d-Math.cos(p)*13);let g=x.dot(n),m=x.dot(s);x.addScaledVector(n,Math.round(g/h)*h-g),x.addScaledVector(s,Math.round(m/h)*h-m),a.position.copy(a.target.position).addScaledVector(t,83)},destroy(){a.shadow.dispose(),i.remove(o,a,a.target),r.dispose()}}}function y0(i,e){let t=new Tr(128,{type:i.extensions.has("EXT_color_buffer_float")?is:Vn}),n=new Er(.2,115,t),s=1/0,r=1/0;return{texture:t.texture,invalidate(){s=1/0,r=1/0},update(o,a,l,c){if(Math.hypot(o-s,a-r)<18)return;s=o,r=a;let h=i.shadowMap.autoUpdate,u=l.visible,f=c.visible;i.shadowMap.autoUpdate=!1,l.visible=!1,c.visible=!1,n.position.set(o,1.56,a);try{n.update(i,e)}finally{l.visible=u,c.visible=f,i.shadowMap.autoUpdate=h}}}}var ga=3.8;function v0(i){let e=globalThis.roadcraftSurfaceImages??{},t=new Fs;return Object.fromEntries(Object.entries(e).map(([n,s])=>{let r=t.load(s,i);return r.wrapS=r.wrapT=$n,n.endsWith("SkyColor")&&(r.mapping=ts,r.wrapT=Kn),r.anisotropy=8,n.endsWith("Color")&&(r.colorSpace=kt),[n,r]}))}function Fl(i){return new bt({color:i.asphaltColor?15921387:4539977,map:i.asphaltColor,normalMap:i.asphaltNormal,normalScale:new Te(.31,.31),roughnessMap:i.asphaltRoughness,roughness:.92,envMapIntensity:.52})}function od(i){let e=new bt({map:i.concreteColor,normalMap:i.concreteNormal,normalScale:new Te(.41,.41),roughnessMap:i.concreteRoughness,roughness:.96,envMapIntensity:.76});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      #ifdef USE_INSTANCING
        vec3 m = (instanceMatrix * vec4(position, 1.0)).xyz;
        vec2 wallUv = (abs(normal.x) > 0.5 ? m.zy : (abs(normal.y) > 0.5 ? m.xz : m.xy)) / 4.0;
        #ifdef USE_MAP
          vMapUv = wallUv;
        #endif
        #ifdef USE_NORMALMAP
          vNormalMapUv = wallUv;
        #endif
        #ifdef USE_ROUGHNESSMAP
          vRoughnessMapUv = wallUv;
        #endif
      #endif
    `),i.concreteNormal&&(t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        vec3 aggregate = texture2D(map, vMapUv).rgb;
        diffuseColor.rgb *= clamp(aggregate * 1.04 + 0.43, 0.0, 1.2);
      #endif
    `))},e.customProgramCacheKey=()=>i.concreteNormal?"cement":"masonry",e}var cd={box:new Jt(1,1,1),pole:new ln(.5,.5,1,8),...Pl()},Ol=(i,e)=>new e(Uint8Array.from(atob(i),t=>t.charCodeAt(0)).buffer),M0=globalThis.houses.map(([i,e,t,n],s)=>{let r=new Lt;r.setAttribute("position",new Wt(Ol(i,Float32Array),3)),r.setAttribute("normal",new Wt(Ol(e,Float32Array),3)),r.setAttribute("uv",new Wt(Ol(t,Float32Array),2)),r.setIndex(new Wt(Ol(n,Uint16Array),1)),r.computeBoundingBox();let o=r.boundingBox.getSize(new P),a=r.boundingBox.getCenter(new P);r.translate(-a.x,-r.boundingBox.min.y,-a.z);let l=Math.min(11,16/Math.max(o.x,o.z));return r.scale(l,l,l),cd["house"+s]=r,{shape:"house"+s,halfW:o.z*l/2,halfD:o.x*l/2}});delete globalThis.houses;function Rv(i,e,t,n,s){i(n,.195,s,38,.04,38,7967571);for(let r of[-1,1])for(let o of[-1,1]){let a=M0[Math.floor(t()*M0.length)],l=n+r*10,c=s+o*9.6;i(l,.22,c,1,1,1,16777215,a.shape,!0,r*Math.PI/2,"home"),e.push({x:l,z:c,halfW:a.halfW,halfD:a.halfD}),i(n+r*17,.22,c,5,.035,1.65,13748138),i(l,.58,c+o*8.6,16,.77,.6,4548406),i(n+r*18,.74,c-2,.11,1,.11,4670531),i(n+r*18,1.25,c-2,.49,.31,.36,9976103)}}var w0={basic:new bt({roughness:.89}),glass:new bt({roughness:.19,metalness:.5,envMapIntensity:1.25})},b0=[13678229,13280391,14797744,11777443,14865591,11190206,12753533],S0=[11430988,5668713,12162898,6062730];function Cv(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function ld(i,e=w0){let t=new Map,n=new Bt,s=new ct;return{put(r,o,a,l,c,h,u,f="box",d=!1,p=0,x="basic"){let g=f+(d?"-shadow":"")+x;t.has(g)||t.set(g,{shape:f,shadow:d,surface:x,parts:[]}),t.get(g).parts.push([r,o,a,l,c,h,u,p])},finish(){for(let{shape:r,shadow:o,surface:a,parts:l}of t.values()){let c=new Ni(cd[r],e[a],l.length);for(let[h,[u,f,d,p,x,g,m,v]]of l.entries())n.position.set(u,f,d),n.scale.set(p,x,g),n.rotation.y=v,n.updateMatrix(),c.setMatrixAt(h,n.matrix),c.setColorAt(h,s.set(m));c.castShadow=o,c.receiveShadow=!0,i.add(c)}}}}function Iv(i,e){for(let t=e.west;t<=e.lastStreet;t+=Vt)for(let n=e.north;n<=e.south;n+=Vt){for(let s=-2;s<=2;s++)for(let r of[-1,1])i(t+s*1.83,.001,n+r*8,.69,.014,1.92,14079684),(t<e.lastStreet||r<0)&&i(t+r*8,.001,n+s*1.83,1.92,.014,.69,14079684);if(n<e.south){for(let s of[-1,1])i(t+s*6.3,0,n+29,.1,.014,37,11054494),i(t+s*.18,0,n+29,.095,.016,37,14068827);for(let s=13;s<48;s+=6.7)for(let r of[-1,1])i(t+r*3.95,.002,n+s,.085,.012,2.25,11186854)}if(t<e.lastStreet)for(let s of[-1,1])i(t+29,0,n+s*6.3,37,.014,.1,11054494),i(t+29,0,n+s*.18,37,.016,.095,14068827)}}function Pv(i,e,t,n){let s=e.west-19,r=e.south-e.north+41,o=e.coastline??e.lastStreet+19,a=o-s,l=new Yt(a,r),c=l.attributes.uv;for(let f=0;f<c.count;f++)c.setXY(f,c.getX(f)*a/ga,c.getY(f)*r/ga);let h=Fl(n);t.push(l,h);let u=new wt(l,h);u.rotation.x=-Math.PI/2,u.position.set((s+o)/2,-.009,(e.north+e.south)/2),u.receiveShadow=!0,i.add(u)}function ad(i,e,t,n,s,r){let o=[13098910,10074755,16770980,9548678,14146464];e.push({x:t,z:n,radius:.18*s,kind:"tree"});let a=s*(.8+r*.074);i(t,.18,n,a,s,a,5849901,"wood",!0,r),i(t,.18,n,a,s,a,o[r%5],"leaf",!0,r,"leaves"),i(t,.24,n,1.75*s,.27,1.75*s,11905678),i(t,.38,n,1.48*s,.045,1.48*s,7437139)}function E0(i,e,t,n){i(e,2.83,t,.14,5.3,.14,5530208,"pole",!0),i(e-n*.54,5.43,t,1.2,.115,.12,5530208),i(e-n*1.12,5.4,t,.73,.1,.29,4938841),i(e-n*1.12,5.34,t,.53,.04,.22,16772529)}function Lv(i,e,t,n){i(e,1.98,t,.12,3.62,.12,4741463,"pole",!0),i(e,3.82,t,.43,.81,.25,3425347),[n?9067343:16281171,10056264,n?12708210:6388555].forEach((s,r)=>{for(let o of[-1,1])i(e,4.06-r*.22,t+o*.132,.21,.145,.035,s)})}var T0=["KITE   COFFEE","NORTH   BANK","MANGO   MART","STUDIO   09","RUSH   AUTO","LUNA   HOTEL"];function Dv(i,e,t){let n=document.createElement("canvas");n.width=512,n.height=96;let s=n.getContext("2d");s.fillStyle=["#a6381e","#152d37","#006855","#442641","#c84b1f","#1a374e"][e],s.fillRect(0,0,512,96),s.fillStyle="#fff3cf",s.fillRect(14,10,484,2),s.fillRect(14,84,484,2),s.font="bold 45px sans-serif",s.textAlign="center",s.fillText(i,256,64,465);let r=new Pn(n);r.colorSpace=kt,r.anisotropy=8;let o=new en({map:r,toneMapped:!1});return t.push(r,o),o}function Nv(i,e,t,n,s,r){e.push({x:t,z:n,halfW:14,halfD:16}),i(t,2,n,28,4,32,3429225,"box",!0,0,"glass"),i(t,4,n,29,.7,33,14207929),i(t,4+s/2,n,23,s,27,r,"box",!0,0,"glass");for(let l=5;l<s+4;l+=3.5)i(t,l,n,23+.4,.38,27+.4,8887718);for(let l of[-1,1]){for(let c=-3;c<=3;c++)i(t+l*11.65,4+s/2,n+c*4,.45,s,.45,13092794),i(t+c*3.5,4+s/2,n+l*13.65,.45,s,.45,11582649);for(let c=-2;c<=2;c++)i(t+l*14,2,n+c*7,.71,4,.71,14078142)}i(t,s+4,n,24,1,28,2701640),i(t,s+6,n,14,4,16,5793398),i(t,s+11,n,.28,12,.28,5529448,"pole")}function Uv(i,e,t,n,s,r,o,a,l,c,h){let u=a*2.67+.77,f=h===5?9349799:14931385,d=h===5?6523289:6846333;i(n,u/2,s,r,u,o,16777215,"box",!0,0,["brick","stone","brown","facade"][h%4]),e.push({x:n,z:s,halfW:r/2,halfD:o/2}),i(n,u-.1,s,r+.29,.3,o+.29,f),i(n,.37,s,r+.13,.39,o+.13,9538430);for(let g of[-1,1])for(let m of[-1,1])i(n+g*(r/2+.04),u/2,s+m*(o/2-.29),.15,u-.65,.32,f);i(n,u+.37,s-o*.2,r*.35,.82,o*.31,10132359,"box",!0);let p=Math.floor(r/2.5),x=Math.floor(o/2.6);for(let g=0;g<a;g++){let m=1.72+g*2.67;for(let v of[-1,1]){for(let y=0;y<p;y++){let _=n+((y+.5)/p-.5)*(r-.62),w=g===0?1.32:m,b=t()>.25?d:10200474;i(_,w,s+v*(o/2+.035),1.57,g===0?1.6:1.39,.1,f),i(_,w,s+v*(o/2+.101),1.36,g===0?1.43:1.2,.042,b,"box",!1,0,"glass"),g===0&&i(_,w,s+v*(o/2+.126),.045,1.42,.036,f)}for(let y=0;y<x;y++){let _=s+((y+.5)/x-.5)*(o-.57),w=t()>.29?d:10857888;i(n+v*(r/2+.036),m,_,.105,g===0?1.9:1.36,1.52,f),i(n+v*(r/2+.102),m,_,.042,g===0?1.73:1.18,1.33,w,"box",!1,0,"glass")}}(g===0||h===5)&&i(n,m+1.28,s,r+.13,.075,o+.13,f)}if(c){let g=n+c*(r/2),m=S0[h%S0.length];i(g+c*.6,2.76,s,1.38,.22,o*.76,m,"box",!0);for(let y=-2;y<=2;y++)i(g+c*1.3,2.73,s+y*o*.128,.028,.25,o*.06,15391148);let v=Math.floor(Math.abs(n*13+s*17))%T0.length;i(g+c*.35,3.32,s,6.1,1.07,.2,16777215,"box",!1,c*Math.PI/2,"shop"+v),i(g+c*.19,1.44,s,.24,2.54,o*.79,2373962,"box",!1,0,"glass");for(let y=-3;y<=3;y++)i(g+c*.36,1.44,s+y*o*.13,.14,2.54,.1,14072981);if(h%2===0)for(let y=2;y<a;y++){let _=y*2.67+.84;i(g+c*.66,_,s,1.4,.18,o*.69,14207925,"box",!0),i(g+c*1.3,_+.53,s,.08,.91,o*.69,4218993,"box",!1,0,"glass"),i(g+c*1.3,_+1,s,.12,.08,o*.69,2172977)}}}function Fv(i,e,t,n){let s=Cv(t.coastline?8179:5479);for(let r=t.west;r<t.lastStreet;r+=Vt)for(let o=t.north;o<t.south;o+=Vt){let a=new _t;a.userData.center=[r+29,o+29],i.add(a);let{put:l,finish:c}=ld(a,n),h=r+Vt/2,u=o+Vt/2;l(h,.055,u,Vt-Js*2,.25,Vt-Js*2,12762537);for(let p of[-1,1]){l(h+p*21.45,.189,u,.2,.042,43.3,14209206),l(h,.189,u+p*21.45,43.3,.042,.2,14209206);for(let x=-18;x<=18;x+=3)l(h+p*20.65,.182,u+x,2.05,.005,.035,11117717),l(h+x,.182,u+p*20.65,.035,.005,2.05,11117717)}let f=r===0&&o===-58||r===-58&&o===-116||r===58&&o===0,d=r<-116||r>=116||o<-232||o>=116;if(!t.coastline&&(t.residential?!f&&o>=-232:o>=58))Rv(l,e,s,h,u);else if(!t.coastline&&(r===-58&&o===-58||r===0&&o===-116||d&&s()<.73))Nv(l,e,h,u,24+Math.floor(s()*17)*3.5,s()<.5?4351353:3429480);else if(f||d&&s()<.55){l(h,.187,u,36,.052,34,10199926),l(h,.218,u,36,.03,2.7,13286813),l(h,.218,u,2.7,.03,34,13286813);for(let p of[-13,-6,6,13])for(let x of[-11,9])ad(l,e,h+p,u+x,1+s()*.47,Math.floor(s()*5));for(let p of[-1,1])l(h+p*6,.58,u+3,2.2,.17,.59,9201995),l(h+p*6,.77,u+3.3,2.2,.45,.12,9201995),l(h+p*6,.31,u+3,1.6,.48,.19,5002832)}else if(t.coastline&&r===-58&&o<0&&o!==-116)Ov(l,e,h,u,11569264);else for(let p of[-1,1])for(let x of[-1,1]){let g=h+p*10.25+s()*1.2,m=u+x*10.1+s()*1.3,v=13.2+s()*4.5,y=13.4+s()*3.7,_=Math.floor(s()*b0.length),w=2+Math.floor(s()*(_===5?7:4));Uv(l,e,s,g,m,v,y,w,b0[_],p,_)}for(let p of[-1,1]){let x=h+p*20;ad(l,e,x,u+.2,.97+s()*.37,Math.floor(s()*5)),ad(l,e,x,u+17.9,.83+s()*.31,Math.floor(s()*5)),E0(l,x,u-17,p),Lv(l,x,u+20.2,p>0)}c()}}function Ov(i,e,t,n,s){i(t,2.8,n,31,5.6,29,s,"box",!0,0,"facade"),i(t,5.7,n,32,.32,30,7564900,"box",!0),i(t,.34,n,32,.34,30,10196877),e.push({x:t,z:n,halfW:15.5,halfD:14.5});for(let r of[-9,-3,3,9]){i(t+15.52,1.58,n+r,.08,2.85,3.6,5726044),i(t+15.57,3.96,n+r,.08,.89,3.33,6649735,"box",!1,0,"glass");for(let o=0;o<6;o++)i(t+15.57,.35+.48*o,n+r,.04,.032,3.5,9016720)}i(t+16.4,3.3,n,2.07,.18,25.5,6516586,"box",!0);for(let r of[-11.3,11.3])i(t+17.06,1.7,n+r,.14,3.42,.15,4937557,"pole",!0)}function Bv(i,e,t){let{put:n,finish:s}=ld(i),r=e.coastline;n(8.98,.06,-58,4.35,.29,376,13025717),n(r-.16,-.3,-58,.48,1.12,376,10329492),n(r-.23,.28,-58,.43,.16,376,14012352),n(r-.34,1.14,-58,.083,.092,376,5002581),n(r-.34,.81,-58,.061,.068,376,5002581);for(let d=-241;d<125;d+=3.75)n(r-.34,.75,d,.1,.96,.1,5002581,"pole",!0),n(8.71,.207,d,3.55,.013,.055,10328977);for(let d=-218;d<118;d+=22)E0(n,7.4,d,1),n(9.77,.53,d+7,.53,.15,2.28,8940366),n(10.01,.76,d+7,.12,.46,2.28,8940366);for(let d of[-166,-88,-22,39]){n(17.4,-.26,d,12.8,.58,4.15,8944485);for(let p of[12,16.1,20.7,23.3])for(let x of[-1,1])n(p,.08,d+x*1.82,.23,1.88,.23,6050115,"pole",!0);n(18.5,-.35,d-5,2.65,.76,6.32,14933969,"box",!0),n(18.5,.28,d-5.5,1.88,.67,2.53,7502722,"box",!1,0,"glass"),n(18.5,.67,d-5.48,2.02,.13,2.65,16183524)}for(let d of[-216,-136]){n(30,-.39,d,38,.88,17,9148820);let p=[9258295,3234153,12032877,6120804];for(let x=0;x<5;x++){let g=18+x*5.8,m=p[x%p.length];n(g,1.35,d+1.8,5.47,2.59,2.55,m,"box",!0),x%2&&n(g,3.93,d+1.8,5.47,2.59,2.55,p[(x+1)%p.length],"box",!0);for(let v=-4;v<=4;v++)n(g+.55*v,1.35,d+3.092,.062,2.37,.03,6911861)}for(let x of[-3,3])n(34,5.3,d+x,.57,10.6,.57,11240255,"box",!0),n(39,10.8,d+x,13,.55,.55,11240255,"box",!0);n(43.6,7.95,d,.12,5.5,.12,4871509)}s();let o=128,a=new Uint8Array(o*o*4);function l(d,p){let x=Math.PI*2;return Math.sin((d*5+p*3)*x)*.32+Math.sin((d*7-p*11)*x+.7)*.26+Math.cos((d*13+p*8)*x)*.18+Math.sin((d*13-p*16)*x+1.8)*.12+Math.cos((d*19+p*11)*x)*.08}for(let d=0;d<o;d++)for(let p=0;p<o;p++){let x=(d*o+p)*4,g=l(p/o,d/o);a[x]=128+(g-l((p+1)/o,d/o))*135,a[x+1]=128+(g-l(p/o,(d+1)/o))*135,a[x+2]=245,a[x+3]=255}let c=new Ls(a,o,o);c.wrapS=c.wrapT=$n,c.repeat.set(23,25),c.magFilter=un,c.minFilter=kn,c.generateMipmaps=!0,c.needsUpdate=!0;let h=new Yt(446,480),u=new bt({color:3437957,normalMap:c,normalScale:new Te(.52,.48),roughness:.25,metalness:.32,envMapIntensity:1.45});t.push(c,h,u);let f=new wt(h,u);return f.rotation.x=-Math.PI/2,f.position.set(r+223,-.54,-65),f.receiveShadow=!0,i.add(f),d=>c.offset.set(d*.083%1,d*.052%1)}function hd(i,e,t={}){let n=new _t,s=Ul(i,e),r=od(t),o=[r];t.houseColor.flipY=!1;let a=new bt({map:t.houseColor,roughness:.81,side:Xt});o.push(a);let l=Ll(t.oakColor);o.push(l);let c={...w0,facade:r,home:a,leaves:l};for(let[p,x]of Object.entries({brick:"red_brick_03",stone:"sandstone_blocks_08",brown:"brown_brick_02"})){let g=od({concreteColor:t[x+"Color"]});c[p]=g,o.push(g)}T0.forEach((p,x)=>c["shop"+x]=Dv(p,x,o)),i.add(n);let h=[],{put:u,finish:f}=ld(n);Pv(n,e,o,t),Iv(u,e),f(),Fv(n,h,e,c);let d=e.coastline?Bv(n,e,o):null;return{solids:h,update(p,x,g,m){for(let v of n.children){let y=v.userData.center;y&&(v.visible=Math.hypot(p-y[0],x-y[1])<e.fogFar+32)}s.update(p,x,m),d?.(g)},destroy(){n.traverse(p=>{p.isInstancedMesh&&p.dispose()});for(let p of o)p.dispose();i.remove(n),s.destroy()}}}function Kr(i,e,t,n,s,r,o,a){let l=new wt(cd.box,e);return l.scale.set(t,n,s),l.position.set(r,o,a),i.add(l),l}function A0(i){let e=new en({color:14221189}),t=new en({color:12386161,opacity:.48,transparent:!0,depthWrite:!1}),n=new _t,s=new _t;Kr(s,e,10.6,.03,.28,0,.024,0);for(let f of[-1,1])Kr(s,e,.23,.09,1.72,f*5.3,.073,0),Kr(s,t,.16,2.4,.16,f*5.3,1.27,0);let r=new en({color:3494728}),o=new _t,a=[-1,1].map(()=>({side:Kr(o,e,.125,.018,1,0,.018,0),end:Kr(o,e,1,.018,.12,0,.018,0)}));Kr(o,r,.1,1.63,.1,1.98,1,0);let l=document.createElement("canvas");l.width=64,l.height=64;let c=l.getContext("2d");c.fillStyle="#254c3e",c.fillRect(0,0,64,64),c.strokeStyle="#d8ff85",c.lineWidth=5,c.strokeRect(4,4,56,56),c.fillStyle="#effbcf",c.font="bold 42px sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("P",32,35);let h=new Pn(l);h.colorSpace=kt;let u=new Ro(new Rr({map:h}));return u.position.set(1.98,1.99,0),u.scale.set(.81,.81,1),o.add(u),n.add(s,o),i.add(n),{group:n,show(f,d){if(s.visible=!!(f&&!d),o.visible=!!d,s.visible&&(s.position.set(f.x,0,f.z),s.rotation.y=f.angle===void 0?f.axis==="x"?Math.PI/2:0:-f.angle,s.scale.x=f.spread?f.spread/5.3:1),d){o.position.set(d.x,0,d.z);for(let[p,{side:x,end:g}]of a.entries()){let m=p===0?-1:1;x.position.x=m*d.width/2,x.scale.z=d.length,g.position.z=m*d.length/2,g.scale.x=d.width}}}}}var xa=as+.75,ud=[-290,-235,-187,-148,-113,-83,-59,-38,-26,-17.5,-xa,xa,17.5,26,38,59,83,113,148,187,235,290];function dd(i,e){let t=Math.abs(e);if(t<18)return-.23;let n=Math.min(1,(t-18)/105),s=Math.sin(e*.024+i*.0042)*Math.cos(i*.0057);return-.23+n*(3.05*s+n*7.25*Math.max(0,Math.cos(e*.017-i*.0087)))}function li(i,e,t,n,s,r=1){let o=[],a=[],l=[];for(let[h,u,f]of i){let d=Math.max(1,Math.ceil((u-h)/f));for(let p=0;p<=d;p++){let x=vn.lerp(h,u,p/d),g=Nn(x,e),m=Nn(x,t),v=o.length/3;o.push(g.x,n,g.z,m.x,s,m.z),a.push(0,x/r,Math.max(.1,t-e)/r,x/r),p<d&&l.push(v,v+1,v+2,v+1,v+3,v+2)}}let c=new Lt;return c.setAttribute("position",new ft(o,3)),c.setAttribute("uv",new ft(a,2)),c.setIndex(l),c.computeVertexNormals(),c}function Tn(i,e,t,n=!1){let s=new wt(e,t);return s.castShadow=n,s.receiveShadow=!0,i.add(s),s}function zv(i){let t=[9144669,9210721,8422493,10390631,10592361,7568722,8884321].map(l=>new ct(l)),n=[],s=[],r=[],o=Math.ceil((fn+115)/14);for(let l=0;l<=o;l++){let c=-55+l*14;for(let[h,u]of ud.entries()){let f=Nn(c,u),d=t[Math.abs(Math.floor(l/6)*3+Math.floor(h/2)*11)%t.length],p=Math.sin(l*31+h*79)*.047+1,x=Math.abs(u)===xa;if(n.push(f.x,dd(c,u)-(x?.04:0),f.z),s.push(d.r*p,d.g*p,d.b*p),h===ud.length-1||l===o)continue;let g=n.length/3-1,m=g+ud.length;r.push(g,g+1,m,g+1,m+1,m)}}let a=new Lt;a.setAttribute("position",new ft(n,3)),a.setAttribute("color",new ft(s,3)),a.setIndex(r),a.computeVertexNormals(),Tn(i,a,new bt({vertexColors:!0,roughness:1,envMapIntensity:.52}))}function Hv(i,e){let t=[[0,fn,6]],n=Fl(e),s=new bt({color:15131602,roughness:.88}),r=new bt({color:14267726,roughness:.89}),o=new bt({color:10326647,roughness:.97}),a=new bt({color:10197392,roughness:.88,side:Xt}),l=new bt({color:9739423,metalness:.56,roughness:.5,side:Xt});Tn(i,li(t,-xa,xa,-.14,-.14),o),Tn(i,li(t,-as,as,0,0,ga),n),Tn(i,li(t,-Ks,Ks,.042,.042),a),Tn(i,li(t,-.28,.28,.36,.36),a,!0),Tn(i,li(t,-.53,-.28,.042,.36),a,!0),Tn(i,li(t,.28,.53,.36,.042),a,!0);let c=[];for(let h=5;h+4<fn;h+=13)c.push([h,h+4,2.6]);for(let h of[-1,1]){for(let p of[4.85,8.43]){let x=h*p;Tn(i,li(c,x-.057,x+.057,.011,.011),s)}let u=h*12.05;Tn(i,li(t,u-.07,u+.07,.012,.012),s);let f=h*1.51;Tn(i,li(t,f-.064,f+.064,.012,.012),r);let d=h*13.28;Tn(i,li(t,d,d,.38,.58),l,!0),Tn(i,li(t,d-.022,d+.022,.58,.58),l)}}function kv(i,e){let t={box:[],leaf:[],wood:[],trunk:[]},n=c=>{let h=Math.sin(c*84.13+16.89)*43758.5453;return h-Math.floor(h)};function s(c,h,u,f,d,p,x,g,m=0){let v=Nn(h,u);t[c].push([v.x,f,v.z,d,p,x,g,-v.angle+m])}for(let c=4;c<fn;c+=5.8)for(let h of[-1,1])s("box",c,h*13.32,.241,.075,.66,.093,6317928),Math.round(c/5.8)%3===0&&s("box",c,h*13.19,.55,.079,.059,.14,14996380);for(let c=0;c<165;c++){let h=n(c*3)*(fn+36)-18,u=(c%2?-1:1)*(20.5+Math.pow(n(c*3+1),1.55)*145),f=1.7+n(c*5+19)*2.45,d=dd(h,u),p=f*.31;s("wood",h,u,d,p,p,p,6505772,c),s("leaf",h,u,d,p,p,p,c%2?11913106:14603673,c)}for(let c of[1.1,fn-1.1])for(let h=-12.5;h<=12.5;h+=.86)s("box",c,h,.37,.85,.72,.42,Math.round(h/.86)%2?15053910:3422776);for(let c=85;c<fn;c+=171){let u=(c%2?-1:1)*24,f=dd(c,u);s("trunk",c,u,f+3.8,.18,7.6,.18,7763820),s("box",c,u,f+7.42,4.2,.12,.15,7763820),s("box",c,u,f+6.81,2.72,.105,.1,7763820)}let r=new bt({roughness:.94}),o={box:new Jt(1,1,1),trunk:new ln(.42,.58,1,7),...Pl()},a=new Bt,l=new ct;for(let[c,h]of Object.entries(t)){let u=new Ni(o[c],c==="leaf"?Ll(e.oakColor):r,h.length);for(let[f,[d,p,x,g,m,v,y,_]]of h.entries())a.position.set(d,p,x),a.scale.set(g,m,v),a.rotation.y=_,a.updateMatrix(),u.setMatrixAt(f,a.matrix),u.setColorAt(f,l.set(y));u.castShadow=!0,u.receiveShadow=!0,i.add(u)}}function R0(i,e,t,n){let s=Nn(e,-7),r=new bt({color:8226182,roughness:.48,metalness:.47}),o=new _t;o.position.set(s.x,0,s.z),o.rotation.y=-s.angle,i.add(o);for(let d of[-1,1])Tn(o,new Jt(.16,5.95,.18),r,!0).position.set(d*6.19,2.95,0);let a=Tn(o,new Jt(12.5,.23,.25),r,!0);a.position.y=5.94;let l=document.createElement("canvas");l.width=1024,l.height=320;let c=l.getContext("2d");c.fillStyle="#205747",c.fillRect(0,0,1024,320),c.lineWidth=8,c.strokeStyle="#f0f6e7",c.strokeRect(13,13,998,294),c.fillStyle="#fafdf5",c.textAlign="center",c.font="bold 96px system-ui, sans-serif",c.fillText(t,512,124),c.font="bold 73px system-ui, sans-serif",c.fillText(n,512,228);let h=new Pn(l);h.colorSpace=kt;let u=new bt({map:h,roughness:.64,emissiveMap:h,emissive:4212800,emissiveIntensity:.22});Tn(o,new Yt(6.95,2.055),u,!0).position.set(0,5.75,.23)}function C0(i,e,t){let n=new _t,s=Ul(i,e);return i.add(n),zv(n),Hv(n,t),kv(n,t),R0(n,167,"\u0938\u092E\u0943\u0926\u094D\u0927\u0940 \u092E\u0939\u093E\u092E\u093E\u0930\u094D\u0917","SAMRUDDHI   \xB7   ME-2"),R0(n,352,"ME-2   EAST","NAGPUR   \u2191"),{solids:[],update(r,o,a,l){s.update(r,o,l)},destroy(){let r=new Set,o=new Set;n.traverse(a=>{a.isInstancedMesh&&a.dispose(),a.geometry&&r.add(a.geometry),a.material&&o.add(a.material)});for(let a of r)a.dispose();for(let a of o)a.emissiveMap&&a.emissiveMap!==t.oakColor&&a.emissiveMap.dispose(),a.dispose();i.remove(n),s.destroy()}}}var Vv=new Jt(1,1,1),Gv=new ln(.379,.379,.244,28),Wv=new ln(.26,.26,.255,24),Xv=new ln(.217,.217,.259,22),qv=new ln(.074,.074,.293,14),Zv=new Yt(1,1),Wi=(i,e,t=0)=>new bt({color:i,roughness:e,metalness:t}),I0=Wi(1514270,.88),_a=Wi(1448992,.62),fd=Wi(2634297,.49,.34),js=Wi(11185844,.23,.75),Yv=new bt({color:1448992,roughness:.71,side:Xt}),P0=Wi(3226693,.37,.54),Kv=Wi(5266019,.42,.58),Jv=Wi(7217434,.26,.13),$v=Wi(14997939,.57),jv=new bt({color:16181973,emissive:16772042,emissiveIntensity:.42,roughness:.28,metalness:.16}),L0=new bt({color:11412247,emissive:16200225,emissiveIntensity:.61,roughness:.27}),Qv=new bt({color:16401200,emissive:16726561,emissiveIntensity:2.4,roughness:.24}),F0={hatch:{body:[[-2.06,.79,.39,.78],[-1.83,.91,.32,.89],[-1.46,.98,.32,.94],[-.55,.98,.32,.97],[1.24,.97,.32,.98],[1.77,.94,.33,.94],[2.04,.79,.42,.79]],cabin:[[-.87,.84,.82,.93],[-.24,.74,.86,1.44],[-.03,.73,.86,1.53],[.92,.72,.86,1.51],[1.28,.75,.86,1.42],[1.65,.82,.85,.96]],axle:1.27,lamps:.34,wheel:1},sedan:{body:[[-2.06,.78,.36,.67],[-1.82,.93,.28,.78],[-1.38,.98,.27,.84],[-.55,.97,.27,.9],[1.18,.98,.28,.91],[1.81,.92,.32,.88],[2.04,.83,.41,.74]],cabin:[[-1.02,.83,.75,.87],[-.33,.73,.77,1.29],[-.11,.71,.79,1.36],[.48,.71,.8,1.35],[.88,.73,.79,1.23],[1.45,.81,.77,.89]],axle:1.25,lamps:.48,wheel:1.02},suv:{body:[[-2.06,.84,.48,.91],[-1.87,.96,.41,1.06],[-1.58,.99,.36,1.15],[-.6,.97,.36,1.15],[1.31,.99,.36,1.15],[1.87,.97,.39,1.08],[2.04,.88,.49,.93]],cabin:[[-.88,.88,.99,1.11],[-.34,.77,1.02,1.72],[-.18,.76,1.02,1.82],[1.09,.76,1.02,1.82],[1.4,.79,1.02,1.72],[1.7,.87,1,1.13]],axle:1.25,lamps:.29,wheel:1.16}};function on(i,e,t,n,s,r,o,a){let l=new wt(Vv,e);return l.scale.set(t,n,s),l.position.set(r,o,a),l.receiveShadow=!0,i.add(l),l}function D0(i){let e=i.flatMap(([o,a,l,c])=>[-a*.78,l,o,a*.78,l,o,a*.97,l+.09,o,a,l+.2,o,a*.998,c-.13,o,a*.96,c-.045,o,a*.83,c,o,-a*.83,c,o,-a*.96,c-.045,o,-a*.998,c-.13,o,-a,l+.2,o,-a*.97,l+.09,o]),t=12,n=[];for(let o=0;o<i.length-1;o++)for(let a=0;a<t;a++){let l=o*t+a,c=o*t+(a+1)%t;n.push(l,c,l+t,c,c+t,l+t)}let s=new Lt,r=(i.length-1)*t;for(let o=1;o<t-1;o++)n.push(0,o+1,o,r,r+o,r+o+1);return s.setAttribute("position",new ft(e,3)),s.setIndex(n),s.computeVertexNormals(),s}function gd(i,e,t,n){let s=new Lt;s.setAttribute("position",new ft(t.flat(),3)),s.setIndex([0,1,2,0,2,3]),s.computeVertexNormals(),i.add(new wt(s,e)),n.push(s)}function N0(i,e,t,n,s,r){let o=[t,n].map(([g,m,,v])=>[g+s*.011,m*.83,v+.025]),[[a,l,c],[h,u,f]]=o,d=[[-l,c,a],[l,c,a],[u,f,h],[-u,f,h]],p=(c+f)/2,x=(a+h)/2;gd(i,Yv,d.map(([g,m,v])=>[g*1.029,p+(m-p)*1.056,x+(v-x)*1.056-s*.003]),r),gd(i,e,d,r)}function ya(i,e){let t=Math.max(0,i.findIndex(o=>o[0]>=e)-1),n=i[t],s=i[t+1],r=(e-n[0])/(s[0]-n[0]);return n.map((o,a)=>vn.lerp(o,s[a],r))}function U0(i,e,t,n,s,r){gd(i,e,s.map(([o,a])=>{let[,l,c,h]=ya(t,o);return[n*(l+.008),a?h-.115:c+.16,o]}),r)}function eM(){let i=document.createElement("canvas");i.width=64,i.height=96;let e=i.getContext("2d");e.scale(32,48);let t=e.createRadialGradient(1,1,.37,1,1,1);return t.addColorStop(0,"rgba(13,20,27,.63)"),t.addColorStop(.65,"rgba(13,20,27,.35)"),t.addColorStop(1,"rgba(13,20,27,0)"),e.fillStyle=t,e.fillRect(0,0,2,2),new en({map:new Pn(i),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,toneMapped:!1})}var pd=new Map,md;function tM(i){if(!pd.has(i)){let e=F0[i];pd.set(i,{body:D0(e.body),cabin:D0(e.cabin)})}return pd.get(i)}function nM(i,e,t){let n=[];for(let s of[-1,1])for(let r of[-1,1]){let o=new _t;o.position.set(s*.88,.383*e.wheel,r*e.axle),o.scale.setScalar(e.wheel);let a=new _t;for(let[l,c]of[[Gv,I0],[Wv,t?P0:js],[qv,P0]]){let h=new wt(l,c);h.rotation.z=Math.PI/2,h.castShadow=c===I0,h.receiveShadow=!0,a.add(h)}if(t){let l=new wt(Xv,Kv);l.rotation.z=Math.PI/2,a.add(l);for(let c=0;c<5;c++){let h=c*Math.PI*.4,u=on(a,js,.038,.147,.043,s*.14,Math.cos(h)*.143,Math.sin(h)*.143);u.rotation.x=h}}o.add(a),i.add(o),n.push({hinge:o,wheel:a,front:r<0})}return n}function xd(i,e,t=pn[e].color,n=null){let s=F0[e],r=pn[e],o=!!n,a=o?new yn({color:t,roughness:.3,metalness:.29,clearcoat:.94,clearcoatRoughness:.13,envMap:n,envMapIntensity:1.36}):Wi(t,.39,.2),l=new bt({color:3558232,roughness:.16,metalness:.64,envMap:n,envMapIntensity:1.5,side:Xt}),c=[a,l],h=new _t,u=new _t;u.scale.set(r.width/2.01,1,r.length/4.09),h.add(u);let f=new _t;f.position.y=.48;let d=new _t;d.position.y=-.48,f.add(d),u.add(f),md??(md=eM());let p=new wt(Zv,md);p.rotation.x=-Math.PI/2,p.position.y=.013,p.scale.set(3.18,5.3,1),u.add(p);let x=tM(e);for(let U of[x.body,x.cabin]){let H=new wt(U,a);H.castShadow=!0,H.receiveShadow=!0,d.add(H)}let g=s.cabin,[m,v,y,_,w,b]=g;N0(d,l,ya(g,m[0]+.1),ya(g,v[0]-.042),-1,c),N0(d,l,ya(g,w[0]+.04),ya(g,b[0]-.065),1,c);let A=s.body.at(-1)[3]-.055;for(let U of[-1,1]){U0(d,l,g,U,[[m[0]+.19,!1],[v[0]-.045,!0],[y[0]+.28,!0],[y[0]+.28,!1]],c),U0(d,l,g,U,[[y[0]+.37,!1],[y[0]+.37,!0],[_[0]+.12,!0],[b[0]-.14,!1]],c);let H=m[3]+.026;on(d,_a,.104,.051,.14,U*.956,H,m[0]+.087),on(d,a,.2,.098,.175,U*1.012,H+.052,m[0]+.088),on(d,fd,.135,.063,.022,U*1.032,H+.046,m[0]+.176),on(d,_a,.034,.063,2.33,U*.97,s.body[3][2]+.098,.05);for(let Y of[.19,.87])on(d,js,.031,.026,.145,U*.983,s.body[3][3]-.11,Y);e==="suv"&&on(d,_a,.063,.048,1.56,U*.5,1.85,.46)}let I=s.body.at(-1)[2]+.076,M=s.body[0][3];if(on(d,_a,1.53,.14,.13,0,I,2.01),on(d,js,e==="sedan"?1.41:1.21,.018,.052,0,I-.04,2.076),on(d,fd,1.51,.115,.16,0,s.body[0][2]+.09,-2.016),on(d,fd,.85,.105,.084,0,M-.117,-2.058),on(d,js,.79,.015,.018,0,M-.116,-2.098),on(d,js,.86,.025,.037,0,A+.009,2.047),on(d,$v,.425,.142,.031,0,I+.14,2.059),o)for(let U of[-.12,-.067,.007,.065,.122])on(d,_a,.023,.053,.012,U,I+.139,2.08);let S=[];for(let U of[-1,1])on(d,Jv,s.lamps+.032,e==="suv"?.183:.136,.069,U*.62,A,2.008),S.push(on(d,L0,s.lamps,e==="suv"?.139:.063,.049,U*.62,A+.011,2.042)),on(d,js,s.lamps*.51,.018,.052,U*.65,A-.036,2.042),on(d,jv,.311,.067,.061,U*.65,M-.093,-2.05);let N=nM(u,s,o);return i.add(h),{group:h,destroy(){i.remove(h);for(let U of c)U.dispose()},reset(){f.rotation.set(0,0,0);for(let{wheel:U,hinge:H}of N)U.rotation.x=0,H.rotation.y=0},move(U,H,Y,$,ee,pe,J,ve=0,Ie=0){h.position.set(U,.01+Ie,H),h.rotation.y=-Y;let De=1-Math.exp(-J*7);f.rotation.x=vn.lerp(f.rotation.x,ve*.0033,De),f.rotation.z=vn.lerp(f.rotation.z,ee*Math.min(Math.abs($)/7,1)*.13,De);for(let{hinge:qe,wheel:q,front:et}of N)qe.rotation.y=et?-ee:0,q.rotation.x-=$*J/(.379*s.wheel);for(let qe of S)qe.material=pe?Qv:L0}}}var Xi=(i,e,t)=>i<e?e:i>t?t:i,rt=(i,e,t)=>i+(e-i)*t,va=(i,e,t)=>{let n=Xi((t-i)/(e-i),0,1);return n*n*(3-2*n)},Qs=[1,1,1],Ei=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.count=0}v(e,t,n,s,r,o,a=Qs,l=0,c=0){return this.p.push(e,t,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.uv.push(l,c),this.count++}quad(e,t,n,s){this.idx.push(e,t,n,e,n,s)}add(e,t,n=Qs){let s=e.attributes.position,r=e.attributes.normal,o=e.attributes.uv,a=new gt().getNormalMatrix(t),l=t.determinant()<0,c=this.count,h=new P,u=new P;for(let p=0;p<s.count;p++)h.fromBufferAttribute(s,p).applyMatrix4(t),u.fromBufferAttribute(r,p).applyMatrix3(a).normalize(),this.v(h.x,h.y,h.z,u.x,u.y,u.z,n,o?o.getX(p):0,o?o.getY(p):0);let f=e.index,d=f?f.count:s.count;for(let p=0;p<d;p+=3){let x=c+(f?f.getX(p):p),g=c+(f?f.getX(p+1):p+1),m=c+(f?f.getX(p+2):p+2);l?this.idx.push(x,m,g):this.idx.push(x,g,m)}return this}merge(e,t,n){let s=this.count,r=new P,o=new P,a=t?new gt().getNormalMatrix(t):null;for(let l=0;l<e.count;l++)r.set(e.p[l*3],e.p[l*3+1],e.p[l*3+2]),o.set(e.n[l*3],e.n[l*3+1],e.n[l*3+2]),t&&(r.applyMatrix4(t),o.applyMatrix3(a).normalize()),this.p.push(r.x,r.y,r.z),this.n.push(o.x,o.y,o.z),n?this.c.push(n[0],n[1],n[2]):this.c.push(e.c[l*3],e.c[l*3+1],e.c[l*3+2]),this.uv.push(e.uv[l*2],e.uv[l*2+1]);this.count+=e.count;for(let l=0;l<e.idx.length;l++)this.idx.push(s+e.idx[l]);return this}get tris(){return this.idx.length/3}build(){let e=new Lt;return e.setAttribute("position",new ft(this.p,3)),e.setAttribute("normal",new ft(this.n,3)),e.setAttribute("color",new ft(this.c,3)),e.setAttribute("uv",new ft(this.uv,2)),e.setIndex(this.count>65535?new Is(this.idx,1):new Cs(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}},$r=class{constructor(){this.map=new Map}get(e){let t=this.map.get(e);return t||(t=new Ei,this.map.set(e,t)),t}},Hw=new Qe,O0=new Kt,iM=new P,sM=new P,rM=new In;function oe(i,e,t,n=0,s=0,r=0,o=1,a=1,l=1){return O0.setFromEuler(rM.set(n,s,r,"YXZ")),new Qe().compose(sM.set(i,e,t),O0,iM.set(o,a,l))}function Jr(i,e,t,n){if(i>=e)return 1;let s=1-Math.max(0,i)/e;return t+(1-t)*Math.pow(1-Math.pow(s,n),1/n)}function Bl(i,e){let t=e===2,n=new $r,s=i.L/2,r=-s,o=s-i.fo,a=o-i.wb,l=i.W/2,c=i.wr+(i.archGap??.06),h=i.wr+.005,u=[3,6,10][e],f=[1,3,5][e],d=[2,4,8][e],p=6,x=p+u+1,g=x+1,m=g+f,v=m+2,y=v+d+1,_=i.yb+.3,w=!!i.police,b=i.style==="sedan"||i.style==="taxi"||i.style==="cruiser",A=L=>Jr(s-L,i.noseRoll??.34,i.noseDrop??.86,2.2)*Jr(L-r,i.bed?.06:.24,i.bed?.97:.84,2.2),I=L=>l*(1-i.barrel*(L/s)*(L/s))*Jr(s-L,i.noseR,i.tipF,2.5)*Jr(L-r,i.tailR,i.tipR,2.6),M=L=>i.yb+(_-i.yb)*(1-Jr(s-L,.32,.72,2)*Jr(L-r,.3,i.bed?.85:.62,2));function S(L){if(L>=i.cowlZ){let te=(s-L)/(s-i.cowlZ);return i.noseH+(i.cowlH-i.noseH)*(1-Math.pow(1-te,1.7))}if(L>=i.rwBaseZ)return rt(i.cowlH,i.beltRear,(i.cowlZ-L)/(i.cowlZ-i.rwBaseZ));let G=(i.rwBaseZ-L)/(i.rwBaseZ-r);return rt(i.beltRear,i.tailH,G*G*(3-2*G))}let N=L=>L>=i.cowlZ?rt(i.crownHood*.5,i.crownHood,va(0,.8,s-L)):L<=i.rwBaseZ?i.crownDeck:rt(i.crownDeck,i.crownHood,(L-i.rwBaseZ)/(i.cowlZ-i.rwBaseZ)),U=i.H-.035,H=i.H-.055;function Y(L){if(L=Xi(L,i.rwBaseZ,i.cowlZ),L>=i.wsTopZ){let Ee=(i.cowlZ-L)/(i.cowlZ-i.wsTopZ),Pe=i.cowlH+i.crownHood;return Pe+(U-Pe)*(1-Math.pow(1-Ee,1.2))}if(L>=i.peakZ){let Ee=(L-i.peakZ)/(i.wsTopZ-i.peakZ);return i.H-(i.H-U)*Ee*Ee}if(L>=i.roofEndZ){let Ee=(i.peakZ-L)/(i.peakZ-i.roofEndZ);return i.H-(i.H-H)*Ee*Ee}let G=(i.roofEndZ-L)/(i.roofEndZ-i.rwBaseZ),te=i.beltRear+i.crownDeck;return H+(te-H)*Math.pow(G,1.18)}function $(L){let G=S(L)+N(L);if(L>i.cowlZ+.001||L<i.rwBaseZ-.001)return G;let te=.4*Y(L)+.24*(Y(L-.035)+Y(L+.035))+.06*(Y(L-.07)+Y(L+.07));return Math.max(G,te)}let ee=L=>_+(S(L)-_)*A(L),pe=L=>_+($(L)-_)*A(L),J=(L,G)=>{let te=0,Ee=i.flareW??.0052,Pe=Math.hypot(L-o,G-h)-c-.025;return te+=(i.flareF??.02)*Math.exp(-(Pe*Pe)/Ee),Pe=Math.hypot(L-a,G-h)-c-.025,te+=(i.flareR??.02)*Math.exp(-(Pe*Pe)/Ee),te};function ve(L,G,te,Ee){let Pe=Math.abs(L-o)<Math.abs(L-a)?L-o:L-a,Ce=Ee===void 0?Math.abs(Pe)<c-1e-4:Ee,ke=I(L),$e=M(L),lt=ee(L)+(i.archHump?i.archHump(L):0),Mt=pe(L),Ye=lt-.11,Le=ye=>{let Ve=Xi((ye-$e)/(Ye-$e),0,1),tt=va(.72,1,Ve);return i.sideX?i.sideX(L,Ve,ke)+J(L,ye):ke*(1-.11*(Ve-.42)*(Ve-.42))-.012*tt*tt-.013*va(.4,.3,Ve)*va(.02,.12,Ve)+J(L,ye)},je=Ce?Math.max(.25,l-i.tw-(i.wellIn??.14)):ke-.12;G[0]=0,te[0]=$e,G[1]=je*.5,te[1]=$e,G[2]=je,te[2]=$e;let nt;if(Ce){let ye=Math.min(i.archTopIn!==void 0?lt-i.archTopIn:Ye-.03,h+Math.sqrt(Math.max(0,c*c-Pe*Pe))),Ve=Le(ye);G[3]=je,te[3]=($e+ye)/2,G[4]=je,te[4]=ye,G[5]=Ve-.045,te[5]=ye,nt=ye}else{nt=$e+.09;let ye=Le(nt);G[3]=ye-.06,te[3]=$e+.003,G[4]=ye-.022,te[4]=$e+.02,G[5]=ye-.005,te[5]=$e+.052}for(let ye=0;ye<=u;ye++){let Ve=nt+(Ye-nt)*(1-Math.pow(1-ye/u,1.2));G[p+ye]=Le(Ve),te[p+ye]=Ve}let T=G[p+u];G[x]=T-.024,te[x]=Ye+.068;let O=T-.072-(i.cabinIn?i.cabinIn(L):0);G[g]=O,te[g]=lt;let K=Math.max(0,Mt-(lt+N(L))),Q=va(0,.16,K),X=rt(lt,Mt-i.crownRoof,Q),ue=rt(lt,Mt-i.crownRoof-.05,Q),he=O-i.tumble*(ue-lt);for(let ye=1;ye<=f;ye++){let Ve=ye/f;G[g+ye]=rt(O,he,Ve)+.02*Math.sin(Math.PI*Ve)*Q,te[g+ye]=rt(lt,ue,Ve)}G[m+1]=he-.026*Q,te[m+1]=rt(ue,X,.7);let Re=he-.078*Q;G[v]=Re,te[v]=X;for(let ye=1;ye<=d;ye++){let Ve=1-Math.pow(ye/d,1.45);G[v+ye]=Re*Ve,te[v+ye]=X+(Mt-X)*Math.pow(1-Math.pow(Ve,2.5),.4)}return Ce}let Ie=o-c-.11,De=i.doorRearZ??a+c+.075,qe=i.bPillarZ,q=i.cowlZ-.02,et=i.sideGlassRear,pt=[],Z=(L,G=2,te)=>pt.push({z:L,pri:G,arch:te});for(let L of[i.cowlZ,i.cowlZ+.075,i.cowlZ-.22,i.wsTopZ,i.roofEndZ,i.rwBaseZ,i.rwBaseZ+.035,et,Ie,De,qe-.05,qe+.05,i.peakZ,s-.42,s-.5,r+.38])Z(L);if(i.bed&&(Z(i.rwBaseZ-.07),Z(r+.1)),i.critZ)for(let L of i.critZ)Z(L,3);if(t&&i.gaps)for(let L of i.gaps)Z(L.z-.007,5),Z(L.z,5),Z(L.z+.007,5);t&&Z(qe);let ge=[3,6,9][e];for(let L=0;L<=ge;L++){let G=1-Math.cos(L/ge*Math.PI/2);Z(s-i.noseR*G,3),Z(r+Math.max(i.tailR,.2)*G,3)}let Ue=[4,12,26][e];for(let L of[a,o])for(let G=0;G<=Ue;G++){let te=L-c*Math.cos(Math.PI*G/Ue);G===0?(Z(te,5,!1),Z(te,5,!0)):G===Ue?(Z(te,5,!0),Z(te,5,!1)):Z(te,4,!0)}pt.sort((L,G)=>L.z-G.z||0);let Fe=[];for(let L of pt){let G=Fe[Fe.length-1];if(G&&L.z-G.z<.013&&!(L.pri===5&&G.pri===5)){L.pri>G.pri&&(Fe[Fe.length-1]=L);continue}Fe.push(L)}let Ge=[.55,.2,.085][e],at=[];for(let L=0;L<Fe.length;L++)if(at.push(Fe[L]),L+1<Fe.length){let G=Fe[L+1].z-Fe[L].z,te=Math.ceil(G/Ge);for(let Ee=1;Ee<te;Ee++)at.push({z:Fe[L].z+G*Ee/te,pri:0})}let ze=at.length,D=new Float64Array(ze*y),fe=new Float64Array(ze*y),ne=new Float64Array(ze),ce=new Uint8Array(ze);{let L=new Float64Array(y),G=new Float64Array(y);for(let te=0;te<ze;te++){let Ee=at[te],Pe=Ee.arch;Pe===void 0&&(Pe=Math.min(Math.abs(Ee.z-o),Math.abs(Ee.z-a))<c-1e-4),ce[te]=ve(Ee.z,L,G,Pe)?1:0,ne[te]=Ee.z;for(let Ce=0;Ce<y;Ce++)D[te*y+Ce]=L[Ce],fe[te*y+Ce]=G[Ce]}}let re=new Array(ze).fill(null),Se=[.02,.02,.022];if(t&&i.gaps){for(let L=0;L<ze;L++)for(let G of i.gaps)if(Math.abs(ne[L]-G.z)<1e-5){let te=G.top?v+(G.j0||0):p,Ee=G.top?y-1:m;re[L]=[te,Ee];for(let Pe=te;Pe<=Ee;Pe++)G.top?fe[L*y+Pe]-=.009:D[L*y+Pe]-=.009}}let Me=(L,G,te)=>re[L]&&G>=re[L][0]&&G<=re[L][1]?Se:te,xe=new Float64Array(ze*y),Xe=new Float64Array(ze*y),We=new Float64Array(ze*y);for(let L=0;L<ze-1;L++)for(let G=0;G<y-1;G++){let te=L*y+G,Ee=te+1,Pe=te+y,Ce=Pe+1,ke=D[Ce]-D[te],$e=fe[Ce]-fe[te],lt=ne[L+1]-ne[L],Mt=D[Pe]-D[Ee],Ye=fe[Pe]-fe[Ee],Le=ne[L+1]-ne[L];if(ne[L+1]-ne[L]<1e-6)continue;let je=$e*Le-lt*Ye,nt=lt*Mt-ke*Le,T=ke*Ye-$e*Mt;for(let O of[te,Ee,Pe,Ce])xe[O]+=je,Xe[O]+=nt,We[O]+=T}for(let L=0;L<ze;L++){let G=0;for(;G<y;){let te=G,Ee=L*y+G;for(;te+1<y&&Math.abs(D[L*y+te+1]-D[Ee])+Math.abs(fe[L*y+te+1]-fe[Ee])<2e-4;)te++;if(te>G){let Pe=0,Ce=0,ke=0;for(let $e=G;$e<=te;$e++)Pe+=xe[L*y+$e],Ce+=Xe[L*y+$e],ke+=We[L*y+$e];for(let $e=G;$e<=te;$e++)xe[L*y+$e]=Pe,Xe[L*y+$e]=Ce,We[L*y+$e]=ke}G=te+1}}for(let L=0;L<ze-1;L++)if(!(ne[L+1]-ne[L]>=1e-6))for(let G=p;G<y;G++){let te=L*y+G,Ee=te+y,Pe=xe[te]+xe[Ee],Ce=Xe[te]+Xe[Ee],ke=We[te]+We[Ee];xe[te]=xe[Ee]=Pe,Xe[te]=Xe[Ee]=Ce,We[te]=We[Ee]=ke}for(let L=0;L<ze*y;L++){let G=L%y;(G===0||G===y-1)&&(xe[L]=0);let te=Math.hypot(xe[L],Xe[L],We[L])||1;xe[L]/=te,Xe[L]/=te,We[L]/=te}let C=[.035,.036,.04],E=Math.max(1,Math.round(u*.24));function j(L,G){return w?G<v?L<Ie&&L>De&&G>=5?Qs:C:L<i.wsTopZ+.02&&L>i.roofEndZ-.02?Qs:C:Qs}function le(L,G){let te=(ne[L]+ne[L+1])/2,Ee=ce[L]||ce[L+1];if(G<2)return"dark";if(G<5)return Ee?"dark":"trim";let Pe=te>s-i.noseR*.9||te<r+Math.max(.3,i.tailR)*.9;return G===5?i.cladding?"trim":"paint":G<g?i.cladding&&G<p+E||Pe&&G<p&&t?"trim":"paint":G<m?te>q||te<et?"paint":te>i.cowlZ-.22||Math.abs(te-qe)<.05?"trim":"glass":G<v?"paint":te>i.cowlZ?te<i.cowlZ+.075?"trim":"paint":te>i.wsTopZ?"glass":te>i.roofEndZ-.02?"paint":te>i.rwBaseZ+.035?t&&G===v||G<v+(i.rearGlassRow||0)?"paint":"glass":i.bed&&te<i.rwBaseZ-.07&&te>r+.1&&G>v?"trim":"paint"}let de=.06,ae=[.05,.047,.045],Je=(L,G)=>t&&G>=p&&G<m&&ne[L]>qe-1e-4&&ne[L+1]<Ie+1e-4&&ne[L+1]-ne[L]>=1e-6,Ne=b||i.bed?i.rwBaseZ-.02:r+.1,He={jC0:p,jS1:x,jBelt:g,jRail:m,jTop:v,NS:u,NT:d,NR:y,hi:t,lvl:e},Be=[.03,.03,.032],we=[.1,.092,.085],Oe=[.2,.195,.19];for(let L=1;L>=-1;L-=2)for(let G=0;G<ze-1;G++)for(let te=0;te<y-1;te++){let Ee=G*y+te,Pe=Ee+1,Ce=Ee+y,ke=Ce+1,$e=ne[G+1]-ne[G]<1e-6,lt=Je(G,te),Mt=lt?L>0?"dL:":"dR:":"",Ye=(ne[G]+ne[G+1])/2,Le=$e?"dark":le(G,te);if(i.partAt&&!$e&&(Le=i.partAt(Ye,te,Le,He),!Le))continue;let je=n.get(Mt+(Le==="dark"?"matte":Le)),nt=Le==="paint"?j(Ye,te):Le==="dark"?i.darkCol||Be:Qs,T=Le==="paint",O=je.v(L*D[Ee],fe[Ee],ne[G],L*xe[Ee],Xe[Ee],We[Ee],T?Me(G,te,nt):nt),K=je.v(L*D[Pe],fe[Pe],ne[G],L*xe[Pe],Xe[Pe],We[Pe],T?Me(G,te+1,nt):nt),Q=je.v(L*D[Ce],fe[Ce],ne[G+1],L*xe[Ce],Xe[Ce],We[Ce],T?Me(G+1,te,nt):nt),X=je.v(L*D[ke],fe[ke],ne[G+1],L*xe[ke],Xe[ke],We[ke],T?Me(G+1,te+1,nt):nt);if((L>0||$e)&&je.quad(O,K,X,Q),(L<0||$e)&&je.quad(O,Q,X,K),lt&&Le==="glass"){let ue=je.v(L*D[Ee],fe[Ee],ne[G],-L*xe[Ee],-Xe[Ee],-We[Ee],nt),he=je.v(L*D[Pe],fe[Pe],ne[G],-L*xe[Pe],-Xe[Pe],-We[Pe],nt),Re=je.v(L*D[Ce],fe[Ce],ne[G+1],-L*xe[Ce],-Xe[Ce],-We[Ce],nt),ye=je.v(L*D[ke],fe[ke],ne[G+1],-L*xe[ke],-Xe[ke],-We[ke],nt);L>0?je.quad(ue,Re,ye,he):je.quad(ue,he,ye,Re)}if(lt&&te<g){let ue=n.get(Mt+"matte"),he=-L,Re=ue.v(L*(D[Ee]-de),fe[Ee],ne[G],he,0,0,ae),ye=ue.v(L*(D[Pe]-de),fe[Pe],ne[G],he,0,0,ae),Ve=ue.v(L*(D[Ce]-de),fe[Ce],ne[G+1],he,0,0,ae),tt=ue.v(L*(D[ke]-de),fe[ke],ne[G+1],he,0,0,ae);L>0?ue.quad(Re,Ve,tt,ye):ue.quad(Re,ye,tt,Ve)}else if(t&&!$e&&te>=p&&Le!=="glass"&&Ye<i.cowlZ+.03&&Ye>Ne){let ue=n.get(Mt+"matte"),he=.012,Re=te>=m?Oe:we,ye=ue.v(L*(D[Ee]-xe[Ee]*he),fe[Ee]-Xe[Ee]*he,ne[G]-We[Ee]*he,-L*xe[Ee],-Xe[Ee],-We[Ee],Re),Ve=ue.v(L*(D[Pe]-xe[Pe]*he),fe[Pe]-Xe[Pe]*he,ne[G]-We[Pe]*he,-L*xe[Pe],-Xe[Pe],-We[Pe],Re),tt=ue.v(L*(D[Ce]-xe[Ce]*he),fe[Ce]-Xe[Ce]*he,ne[G+1]-We[Ce]*he,-L*xe[Ce],-Xe[Ce],-We[Ce],Re),st=ue.v(L*(D[ke]-xe[ke]*he),fe[ke]-Xe[ke]*he,ne[G+1]-We[ke]*he,-L*xe[ke],-Xe[ke],-We[ke],Re);L>0?ue.quad(ye,tt,st,Ve):ue.quad(ye,Ve,st,tt)}}if(t){let L=-1,G=-1;for(let ke=0;ke<ze;ke++)L<0&&ne[ke]>=qe-1e-4&&(L=ke),ne[ke]<=Ie+1e-4&&(G=ke);let te=[.04,.038,.037],Ee=[.05,.047,.045],Pe=i.yb+.16,Ce=l-(i.jambIn??.1);for(let ke of[1,-1]){let $e=n.get(ke>0?"dL:matte":"dR:matte"),lt=n.get("matte"),Mt=(Le,je,nt,T)=>{let O=je.map(K=>Le.v(K[0],K[1],K[2],nt[0],nt[1],nt[2],T));Le.quad(O[0],O[1],O[2],O[3]),Le.quad(O[0],O[3],O[2],O[1])},Ye=(Le,je,nt,T=0)=>[ke*(D[Le*y+je]-nt),fe[Le*y+je],ne[Le]+T];for(let Le=L;Le<G;Le++)Mt($e,[Ye(Le,p,0),Ye(Le+1,p,0),Ye(Le+1,p,de),Ye(Le,p,de)],[0,-1,0],te),Mt($e,[Ye(Le,g,.01),Ye(Le+1,g,.01),Ye(Le+1,g,de),Ye(Le,g,de)],[0,1,0],te),Mt(lt,[Ye(Le,p,0),Ye(Le+1,p,0),[ke*Ce,Pe,ne[Le+1]],[ke*Ce,Pe,ne[Le]]],[0,1,0],Ee),Mt(lt,[Ye(Le,m,0),Ye(Le+1,m,0),Ye(Le+1,m,.07),Ye(Le,m,.07)],[0,-1,0],Ee);for(let Le=p;Le<m;Le++)Le<g&&(Mt($e,[Ye(L,Le,0),Ye(L,Le+1,0),Ye(L,Le+1,de),Ye(L,Le,de)],[0,0,-1],te),Mt($e,[Ye(G,Le,0),Ye(G,Le+1,0),Ye(G,Le+1,de),Ye(G,Le,de)],[0,0,1],te)),Mt(lt,[Ye(L,Le,0,-.004),Ye(L,Le+1,0,-.004),Ye(L,Le+1,.11,-.004),Ye(L,Le,.11,-.004)],[0,0,1],Ee),Mt(lt,[Ye(G,Le,0,.004),Ye(G,Le+1,0,.004),Ye(G,Le+1,.11,.004),Ye(G,Le,.11,.004)],[0,0,-1],Ee)}}let k={};function se(L){let G=L>0?ze-1:0,te=L,Ee=ne[G],Pe=D.slice(G*y,G*y+y),Ce=fe.slice(G*y,G*y+y),ke=0;for(let he=0;he<y;he++)ke=Math.max(ke,Pe[he]);let $e=L>0?.055:i.bed?.004:.04,lt=he=>{for(let Re=2;Re<y-1;Re++)if(Ce[Re+1]>Ce[Re]+1e-6&&he>=Ce[Re]&&he<=Ce[Re+1])return rt(Pe[Re],Pe[Re+1],(he-Ce[Re])/(Ce[Re+1]-Ce[Re]));return he<Ce[2]?Pe[2]:.001},Mt=he=>Math.min(1,he/(.55*ke)),Ye=L>0?i.noseBulge??.05:i.bed?0:i.tailBulge??.035,Le=rt(Ce[2],Ce[g],.46),je=(Ce[g]-Ce[2])*.54,nt=he=>Math.max(0,1-(he-Le)/je*((he-Le)/je)),T=he=>nt(he)>0?-2*(he-Le)/(je*je):0,O=(he,Re)=>$e*Mt(he)+Ye*nt(Re)*Math.min(1,he/(.3*ke)),K=(he,Re)=>{let ye=Math.max(.02,lt(Re)),Ve=Xi(he/ye,-1,1);return Ee+te*(1-Ve*Ve)*O(ye,Re)},Q=(he,Re,ye)=>{let Ve=Math.max(.02,lt(Re)),tt=Xi(he/Ve,-1,1);return ye.set(2*tt*O(Ve,Re)/Ve,-(1-tt*tt)*Ye*T(Re),te).normalize()};k[L]={z0:Ee,dir:te,xe:lt,zAt:K,nAt:Q,xmax:ke,yBot:Ce[2],yTop:Ce[y-1],yBelt:Ce[g],yShoulder:Ce[p+u],X:Pe,Y:Ce};let X=[2,6,14][e],ue=new P;for(let he=2;he<y-1;he++){if(Math.abs(Ce[he+1]-Ce[he])<1e-5)continue;let Re=he<5,ye=n.get(Re?"trim":"paint"),Ve=!Re&&w?C:Qs;for(let tt=0;tt<X;tt++){let st=-1+2*tt/X,yt=-1+2*(tt+1)/X,St=[];if(!(t&&i.capHole&&i.capHole(L,(st+yt)/2,(Ce[he]+Ce[he+1])/2))){for(let[zt,Pt]of[[he,st],[he,yt],[he+1,yt],[he+1,st]]){let Ut=Math.max(1e-4,Pe[zt]),dt=Ut*Pt,Gt=O(Ut,Ce[zt]);ue.set(2*Pt*Gt/Ut,-(1-Pt*Pt)*Ye*T(Ce[zt]),te).normalize();let It=Math.max(0,(Math.abs(Pt)-.55)/.45),$t=It*It,di=G*y+zt;ue.set(ue.x*(1-$t)+Math.sign(Pt)*xe[di]*$t,ue.y*(1-$t)+Xe[di]*$t,ue.z*(1-$t)+We[di]*$t).normalize(),St.push(ye.v(dt,Ce[zt],Ee+te*(1-Pt*Pt)*Gt,ue.x,ue.y,ue.z,Ve))}te>0?ye.quad(St[0],St[1],St[2],St[3]):ye.quad(St[0],St[3],St[2],St[1])}}}}se(1),se(-1);let me=new Float64Array(y),be=new Float64Array(y),B=NaN;function R(L,G,te,Ee=1){L!==B&&(ve(L,me,be),B=L);let Pe=Xi(Math.floor(G),0,y-2),Ce=G-Pe;return te.set(Ee*rt(me[Pe],me[Pe+1],Ce),rt(be[Pe],be[Pe+1],Ce),L)}let F=new P,W=new P,z=new P,V=new P;function ie(L,G,te,Ee=1){return R(L,Math.max(0,G-.3),F),R(L,Math.min(y-1,G+.3),W),R(L-.012,G,z),R(L+.012,G,V),te.subVectors(W,F).cross(V.sub(z)).normalize(),te.x*=Ee,te}function _e(L,G){L!==B&&(ve(L,me,be),B=L);for(let te=p;te<g;te++)if(G>=be[te]&&G<=be[te+1])return te+(G-be[te])/Math.max(1e-6,be[te+1]-be[te]);return G<be[p]?p:g}function ot(L,G,te,Ee,Pe,Ce,ke,$e,lt,Mt,Ye){let Le=new P,je=new P,nt=[];for(let T=0;T<=Ce;T++){let O=T/Ce,K=rt(G,te,O),Q=typeof Ee=="function"?Ee(O):Ee,X=typeof Pe=="function"?Pe(O):Pe;for(let ue=0;ue<=ke;ue++){let he=rt(Q,X,ue/ke);R(K,he,Le,Mt),ie(K,he,je,Mt),Le.addScaledVector(je,$e);let Re=O,ye=ue/ke;Ye&&(Re=rt(Ye[0],Ye[2],Mt>0?1-O:O),ye=rt(Ye[1],Ye[3],ue/ke)),nt.push(L.v(Le.x,Le.y,Le.z,je.x,je.y,je.z,lt,Re,ye))}}for(let T=0;T<Ce;T++)for(let O=0;O<ke;O++){let K=T*(ke+1)+O,Q=K+1,X=K+ke+1,ue=X+1;Mt>0?L.quad(nt[K],nt[Q],nt[ue],nt[X]):L.quad(nt[K],nt[X],nt[ue],nt[Q])}}function it(L,G,te,Ee,Pe,Ce,ke,$e,lt,Mt,Ye){let Le=k[G],je=new P,nt=[];ke=Math.max(ke,Math.ceil((Ee-te)/[.3,.16,.085][e])),$e=Math.max($e,Math.ceil((Ce-Pe)/[.12,.06,.035][e])),lt*=[3,2,1.4][e];for(let T=0;T<=ke;T++)for(let O=0;O<=$e;O++){let K=rt(te,Ee,T/ke),Q=rt(Pe,Ce,O/$e);Le.nAt(K,Q,je);let X=T/ke,ue=O/$e;Ye&&(X=rt(Ye[0],Ye[2],G>0?T/ke:1-T/ke),ue=rt(Ye[1],Ye[3],O/$e)),nt.push(L.v(K,Q,Le.zAt(K,Q)+G*lt,je.x,je.y,je.z,Mt,X,ue))}for(let T=0;T<ke;T++)for(let O=0;O<$e;O++){let K=T*($e+1)+O,Q=K+1,X=K+$e+1,ue=X+1;G>0?L.quad(nt[K],nt[X],nt[ue],nt[Q]):L.quad(nt[K],nt[Q],nt[ue],nt[X])}}function Rt(L,G,te,Ee,Pe,Ce,ke,$e,lt){let Mt=k[G],Ye=new P,Le=[];ke*=[3,2,1.4][e];for(let je=0;je<lt.length;je++){let nt=lt[je][0],T=lt[je][1];for(let O=0;O<Ce;O++){let K=O/Ce*Math.PI*2,Q=Math.cos(K),X=Math.sin(K),ue=te+Q*Pe*nt,he=Ee+X*Pe*nt;Mt.nAt(ue,he,Ye),Ye.x+=Q*nt*2*$e/Pe,Ye.y+=X*nt*2*$e/Pe,Ye.normalize(),Le.push(L.v(ue,he,Mt.zAt(ue,he)+G*(ke+$e*(1-nt*nt)),Ye.x,Ye.y,Ye.z,T))}}for(let je=0;je<lt.length-1;je++)for(let nt=0;nt<Ce;nt++){let T=je*Ce+nt,O=je*Ce+(nt+1)%Ce,K=T+Ce,Q=O+Ce;G>0?L.quad(Le[T],Le[K],Le[Q],Le[O]):L.quad(Le[T],Le[O],Le[Q],Le[K])}}function Ct(L,G,te,Ee,Pe){let Ce=new P,ke=new P,$e=[];for(let lt=0;lt<G.length;lt++){let Mt=G[Math.max(0,lt-1)].p,Ye=G[Math.min(G.length-1,lt+1)].p,{p:Le,n:je}=G[lt];Ce.subVectors(Ye,Mt).normalize(),ke.crossVectors(je,Ce).normalize(),$e.push(L.v(Le.x-ke.x*te+je.x*Ee,Le.y-ke.y*te+je.y*Ee,Le.z-ke.z*te+je.z*Ee,je.x,je.y,je.z,Pe,0,lt/(G.length-1))),$e.push(L.v(Le.x+ke.x*te+je.x*Ee,Le.y+ke.y*te+je.y*Ee,Le.z+ke.z*te+je.z*Ee,je.x,je.y,je.z,Pe,1,lt/(G.length-1)))}for(let lt=0;lt<G.length-1;lt++)L.quad($e[lt*2],$e[lt*2+2],$e[lt*2+3],$e[lt*2+1])}function mt(L,G,te,Ee,Pe,Ce){let ke=[];for(let $e=0;$e<=Pe;$e++){let lt=$e/Pe,Mt=new P,Ye=new P;R(rt(L,te,lt),rt(G,Ee,lt),Mt,Ce),ie(rt(L,te,lt),rt(G,Ee,lt),Ye,Ce),ke.push({p:Mt,n:Ye})}return ke}return{s:i,hi:t,lvl:e,parts:n,zF:s,zR:r,zFA:o,zRA:a,W2:l,Ra:c,yc:h,NS:u,NG:f,NT:d,NR:y,jC0:p,jS1:x,jBelt:g,jRail:m,jTop:v,zD0:Ie,zD2:De,zBp:qe,sgF:q,sgR:et,belt:ee,centre:pe,halfW:I,bot:M,beltRaw:S,surf:R,surfN:ie,rowAtY:_e,patch:ot,capPatch:it,capDisc:Rt,ribbon:Ct,linePts:mt,caps:k,police:w,trunk:b,BLACK:C,DARKC:Be,liv:j,stations:ze,doorT:de,doorPre:(L,G)=>t&&L>qe&&L<Ie?G>0?"dL:":"dR:":""}}function B0(i,e=.9){let t=(o,a)=>Math.round(o.p[a*3]*4e3)+","+Math.round(o.p[a*3+1]*4e3)+","+Math.round(o.p[a*3+2]*4e3),n=new Map,s=[];for(let o of i)for(let a=0;a<o.idx.length;a+=3){let l=o.idx[a],c=o.idx[a+1],h=o.idx[a+2],u=o.p,f=u[c*3]-u[l*3],d=u[c*3+1]-u[l*3+1],p=u[c*3+2]-u[l*3+2],x=u[h*3]-u[l*3],g=u[h*3+1]-u[l*3+1],m=u[h*3+2]-u[l*3+2],v=[d*m-p*g,p*x-f*m,f*g-d*x],y=Math.hypot(v[0],v[1],v[2]);if(y<1e-10)continue;let _={g:o,v:[l,c,h],n:v,u:[v[0]/y,v[1]/y,v[2]/y]};s.push(_);for(let w of _.v){let b=t(o,w),A=n.get(b);A||n.set(b,A=[]),A.push(_)}}let r=new Map(i.map(o=>[o,new Float32Array(o.n)]));for(let o of s)for(let a of o.v){let l=0,c=0,h=0;for(let d of n.get(t(o.g,a)))d.u[0]*o.u[0]+d.u[1]*o.u[1]+d.u[2]*o.u[2]>e&&(l+=d.n[0],c+=d.n[1],h+=d.n[2]);let u=Math.hypot(l,c,h)||1,f=r.get(o.g);f[a*3]=l/u,f[a*3+1]=c/u,f[a*3+2]=h/u}for(let o of i)o.n=Array.from(r.get(o))}var ht=[1,1,1],oM=[.03,.03,.032],aM=[.028,.028,.03],ds=[.84,.85,.87],cM=[.6,.61,.63],lM=[.035,.035,.04],zl=[.2,.165,.13],us=[.045,.045,.05],hM=[.34,.33,.32],Nt=(i,e,t)=>new Jt(i,e,t),Xn=(i,e,t,n=16)=>new ln(i,e,t,n),ti={police:[0,.5,1,1],city:[0,.25,.62,.5],unit:[.62,.25,1,.5],cab:[0,0,.62,.25],taxi:[.62,0,1,.25]};function yd(i,e){let t=e===2,n=new Ei,s=new Ei,r=i.wr,o=i.tw,a=r*(i.rimK||(i.rim==="alloy"?.66:.6)),l=r-a,c=o/2,h=[10,24,80][e],u=[],f=_=>[[a-.004,_*(c-.022)],[a+.012,_*(c-.004)],[a+l*.2,_*(c+.001)],[a+l*.24,_*(c+.006)],[a+l*.34,_*(c+.007)],[a+l*.38,_*(c+.004)],[a+l*.62,_*(c+.005)],[r-.022,_*(c-.003)],[r-.006,_*(c-.018)]],d=e?f(-1):[[a,-c+.01],[r-.02,-c]];for(let _ of d)u.push(_);if(t){let w=(c-.03)*2;for(let b=0;b<=4;b++){let A=-(c-.03)+w*b/4-.004,I=A+.008;b>0&&b<4?u.push([r,A-5e-4],[r-.007,A+.001],[r-.007,I-.001],[r,I+5e-4]):u.push([r,Xi(A+.004,-(c-.03),c-.03)])}}else u.push([r,-(c-.03)],[r,c-.03]);let p=e?f(1).reverse():[[r-.02,c],[a,c-.01]];for(let _ of p)u.push(_);let x=(_,w=h)=>new Zo(_.map(([b,A])=>new Te(b,A)),w),g=oe(0,0,0,0,0,-Math.PI/2);if(n.add(x(u),g,aM),t){let _=n.p,w=h/2;for(let b=0;b<n.count;b++){let A=_[b*3],I=_[b*3+1],M=_[b*3+2],S=Math.hypot(I,M);if(S<r-.01||Math.abs(A)<c-.07)continue;let N=Math.atan2(M,I)/(Math.PI*2)*w+(A>0?.5:0),U=N-Math.floor(N);if(U<.3||U>.95){let H=(S-.008)/S;_[b*3+1]=I*H,_[b*3+2]=M*H}}}let m=i.rim!=="alloy",v=m?i.rim==="steel"?lM:[.5,.51,.53]:cM,y=c-.035;if(s.add(x([[a-.004,c-.02],[a+.002,c-.012],[a-.012,c-.03],[a-.02,y-.01],[a-.03,-c+.03],[a-.004,-c+.02]]),g,v),n.add(new xi(a-.02,[8,14,24][e]),oe(-.02,0,0,0,Math.PI/2,0),[.012,.012,.013]),s.add(new ci(a-.003,.0065,6,[8,20,48][e]),oe(c-.017,0,0,0,Math.PI/2,0),m?v:[.78,.79,.81]),t&&(s.add(Xn(a*.8,a*.8,.024,28),oe(y-.075,0,0,0,0,-Math.PI/2),hM),s.add(Xn(a*.34,a*.36,.05,20),oe(y-.06,0,0,0,0,-Math.PI/2),[.2,.2,.21])),m){s.add(x([[.001,y+.02],[.07,y+.02],[.085,y-.005],[a*.55,y-.03],[a*.8,y-.012],[a-.02,y-.018]].reverse(),[8,16,32][e]),g,v);let _=i.rim==="steel"?10:14;if(t)for(let w=0;w<_;w++){let b=new Qe().makeRotationX(w/_*Math.PI*2).multiply(oe(y-.016,a*.68,0,0,0,.12));n.add(Nt(.012,i.rim==="steel"?.03:.07,i.rim==="steel"?.045:.014),b,[.01,.01,.01])}s.add(Xn(.052,.06,.02,16),oe(y+.03,0,0,0,0,-Math.PI/2),i.rim==="steel"?ds:v)}else{let _=i.spokes,w=_>=10;for(let b=0;b<_;b++){let A=b/_*Math.PI*2+(w?b%2?.1:-.1:0),I=a-.045,M=Nt(.022,I,w?.026:.05),S=M.attributes.position;for(let U=0;U<S.count;U++)S.getY(U)>0?(S.setZ(U,S.getZ(U)*.62),S.setX(U,S.getX(U)+.012)):S.setX(U,S.getX(U)-.006);M.computeVertexNormals();let N=new Qe().makeRotationX(A).multiply(oe(y-.012,.035+I/2,0));s.add(M,N,v)}if(s.add(Xn(.062,.07,.03,[6,10,20][e]),oe(y-.002,0,0,0,0,-Math.PI/2),v),e&&s.add(Xn(.028,.03,.012,12),oe(y+.016,0,0,0,0,-Math.PI/2),[.1,.1,.11]),t)for(let b=0;b<5;b++){let A=b/5*Math.PI*2+.3;s.add(Xn(.008,.008,.012,6),oe(y+.014,Math.cos(A)*.047,Math.sin(A)*.047,0,0,-Math.PI/2),[.25,.25,.26])}}return{tyre:n,rim:s}}function uM(i){let{s:e,hi:t,parts:n,zF:s,zR:r,jC0:o,jS1:a,NS:l}=i,c=new P,h=[2,5,10][i.lvl],u={head:[],tail:[]},f=[.3,.01,.016],d=[.34,.35,.37],p=[.02,.02,.023],x=n.get("lens"),g=e.style==="pickup"||e.style==="suv",m=[6,10,20][i.lvl],v=[[0,ht],[.36,ht],[.62,[.42,.42,.44]],[.86,[.13,.13,.14]],[1,[.03,.03,.035]]],y=[[.84,[.5,.51,.53]],[1,ds],[1.16,[.3,.3,.32]]];for(let _ of[1,-1]){let w=a+.3,b=s-.36,A=s-.003;i.surf(A,w,c);let I=c.y,M=I-(g?.165:.135),S=ze=>rt(M,I,ze),N=i.rowAtY(A,M),U=ze=>rt(N,w,ze),H=ze=>rt(U(.5),N,Math.min(1,ze*1.5));t&&i.patch(n.get("trim"),b-.012,A,ze=>H(ze)-.12,w+.1,h,3,.0018,ht,_),i.patch(x,b,A,H,w,h,3,.003,d,_),t&&i.patch(x,b+.015,A,ze=>rt(H(ze),w,.12),ze=>rt(H(ze),w,.5),h,1,.004,p,_),i.patch(n.get("lamp_drl"),b+.02,A,U(.84),U(.94),h,1,.0045,ht,_),i.patch(n.get("lamp_ind"),b+.02,b+.12,U(.58),U(.72),2,1,.0045,ht,_);let Y=i.caps[1],$=Math.min(Y.xe(M),Y.xe(I))-.004,ee=$-(e.style==="pickup"?.25:.3),pe=(ze,D)=>_>0?[ze,D]:[-D,-ze];t&&i.capPatch(n.get("trim"),1,...pe(ee-.012,$),M-.012,I+.006,3,2,.0028,ht),i.capPatch(x,1,...pe(ee,$),M,I,3,2,.004,d),t&&i.capPatch(x,1,...pe(ee+.006,$),S(.03),S(.14),3,1,.0048,p),i.capPatch(n.get("lamp_drl"),1,...pe(ee+.012,$),S(.84),S(.94),3,1,.0055,ht),i.capPatch(n.get("lamp_drl"),1,...pe(ee+.012,ee+.026),S(.16),S(.84),1,2,.0055,ht);let J=Math.min(.056,(I-M)*.37),ve=S(.46);for(let ze of[$-J-.016,$-J*3.25-.016])t&&i.capDisc(n.get("matte"),1,_*ze,ve,J*1.2,m,.0049,0,[[0,p],[1,p]]),i.capDisc(n.get("metal"),1,_*ze,ve,J,m,.0054,0,y),i.capDisc(n.get("lamp_head"),1,_*ze,ve,J*.86,m,.006,J*.3,v);if(e.style!=="pickup"){let ze=$-J*4.9-.016,D=J*.5;ze-D>ee+.03&&(i.capDisc(n.get("metal"),1,_*ze,ve,D,m,.0054,0,y),i.capDisc(n.get("lamp_drl"),1,_*ze,ve,D*.8,m,.006,D*.3,[[0,[.7,.7,.7]],[.4,[.5,.5,.5]],[.8,[.1,.1,.1]],[1,[.02,.02,.02]]]))}u.head.push([_*($-.12),S(.4),s+.16]);let Ie=a+.6,De=r+.003,qe=r+(e.bed?.09:.34);i.surf(De,Ie,c);let q=c.y,et=o+l*.4;e.bed||(et=i.rowAtY(De,q-(g?.21:.175))),i.surf(De,et,c);let pt=c.y,Z=ze=>rt(pt,q,ze),ge=ze=>rt(et,Ie,ze);i.patch(x,De,qe,ze=>rt(et,ge(.45),e.bed?0:ze*ze),Ie,t?8:2,3,.003,f,_),i.patch(n.get("lamp_tail"),De,qe-.02,ge(.74),ge(.9),t?8:2,1,.0045,ht,_),i.patch(n.get("lamp_tail"),De,De+(e.bed?.07:.11),ge(.1),ge(.25),2,1,.0045,ht,_);let Ue=i.caps[-1],Fe=Math.min(Ue.xe(pt),Ue.xe(q))-.004,Ge=Fe-(e.bed?.1:.34),at=Fe-Ge;t&&i.capPatch(n.get("trim"),-1,...pe(Ge-.012,Fe),pt-.012,q+.006,3,2,.0028,ht),i.capPatch(n.get("lamp_tail"),-1,...pe(Ge+.01,Ge+.03),Z(.25),Z(.74),1,2,.0055,ht),i.capPatch(x,-1,...pe(Ge,Fe),pt,q,3,2,.004,f),i.capPatch(n.get("lamp_tail"),-1,...pe(Ge+.01,Fe),Z(.74),Z(.9),3,1,.0055,ht),i.capPatch(n.get("lamp_tail"),-1,...pe(Ge+.01,Fe),Z(.1),Z(.25),3,1,.0055,ht),e.bed?i.capPatch(n.get("lamp_brake"),-1,...pe(Ge+.012,Fe-.012),Z(.34),Z(.64),1,2,.0055,ht):(i.capPatch(n.get("lamp_brake"),-1,...pe(Ge+at*.36,Fe-.014),Z(.36),Z(.63),2,1,.0055,ht),i.capPatch(n.get("lamp_ind"),-1,...pe(Ge+at*.17,Ge+at*.32),Z(.36),Z(.63),1,1,.0055,ht),i.capPatch(n.get("lamp_rev"),-1,...pe(Ge+.012,Ge+at*.13),Z(.36),Z(.63),1,1,.0055,ht)),u.tail.push([_*(Ge+Fe)/2,(pt+q)/2,r-.1]),u.tailY=[pt,q],u.tailXi=Ge}if(!e.bed){let[_,w]=u.tailY,b=rt(_,w,.82);i.capPatch(x,-1,-u.tailXi,u.tailXi,b-.02,b+.02,t?12:3,1,.004,f)}return n.get("lamp_brake").add(Nt(.26,.016,.022),oe(0,i.centre(e.roofEndZ-.06)-.012,e.roofEndZ-.07,-.5,0,0),ht),u}function dM(i,e){let{s:t,hi:n,parts:s}=i,r=i.caps[1],o=i.caps[-1],a=s.get("matte"),l=s.get("trim"),c=s.get("metal"),h=e.head[0][1],u=Math.abs(e.head[0][0])-.2,f=t.style==="pickup"||t.style==="suv",d=f?h-.24:h-.14,p=h+.045;if(i.capPatch(a,1,-u,u,d,p,n?8:2,1,.004,[.012,.012,.013]),n){let w=f?6:4;for(let b=0;b<w;b++){let A=rt(d,p,(b+.5)/w);i.capPatch(l,1,-u+.012,u-.012,A-.007,A+.007,8,1,.012,ht)}i.capPatch(c,1,-u-.006,u+.006,p-.002,p+.01,8,1,.012,ds),i.capPatch(c,1,-u-.006,u+.006,d-.01,d+.002,8,1,.012,ds)}let x=r.yBot+.035,g=Math.min(d-.11,r.yBot+.15);if(g>x+.03){let w=Math.min(.5,r.xe(g)-.1);if(i.capPatch(a,1,-w,w,x,g,n?8:2,1,.004,[.01,.01,.011]),n)for(let b=1;b<3;b++){let A=rt(x,g,b/3);i.capPatch(l,1,-w+.01,w-.01,A-.004,A+.004,8,1,.01,ht)}}let m=Xi((d+g)/2,r.yBot+.14,d-.085);i.capPatch(s.get("plate"),1,-.152,.152,m-.076,m+.076,2,1,.014,ht,[0,0,1,1]),n&&i.capPatch(l,1,-.162,.162,m-.086,m+.086,2,1,.009,ht);let[v,y]=e.tailY,_=t.bed?o.yBot+.2:rt(v,y,.25)-.13;if(n&&i.capPatch(l,-1,-.26,.26,_-.1,_+.1,3,1,.003,ht),i.capPatch(s.get("plate_r"),-1,-.152,.152,_-.076,_+.076,2,1,.012,ht,[0,0,1,1]),i.capPatch(s.get("lamp_plate"),-1,-.11,.11,_+.084,_+.097,2,1,.013,ht),n){let w=o.yBot+.13,b=o.xe(w)-.08;i.capPatch(a,-1,-b,b,o.yBot+.02,w,6,1,.004,[.014,.014,.015]);for(let A of[1,-1])c.add(Xn(.036,.04,.09,14),oe(A*(b-.12),o.yBot+.07,o.z0-0,Math.PI/2,0,0,1.5,1,1),ds),a.add(Xn(.03,.03,.092,12),oe(A*(b-.12),o.yBot+.07,o.z0-.002,Math.PI/2,0,0,1.5,1,1),[.004,.004,.004]),i.capPatch(s.get("lamp_tail"),-1,A>0?b-.02:-b-.1,A>0?b+.1:-b+.02,w+.02,w+.045,1,1,.004,[.55,.55,.55])}t.bed&&n&&(i.capPatch(l,-1,-.1,.1,o.yBelt-.17,o.yBelt-.13,1,1,.012,ht),i.capPatch(a,-1,-o.xmax+.14,o.xmax-.14,o.yBelt-.06,o.yBelt-.052,4,1,.003,oM)),e.plateF=m,e.plateR=_}function fM(i){let{s:e,parts:t,jC0:n,jS1:s,jBelt:r,jRail:o,jTop:a,NT:l,NR:c,zD0:h,zD2:u,zBp:f,zF:d,zR:p,sgR:x}=i,g=t.get("matte"),m=[.004,.004,.005],v=.0062,y=.0015,_=t.get("paint");for(let b of[1,-1]){for(let J of[h,f,u])i.ribbon(g,i.linePts(J,5.3,J,r-.05,22,b),v,y,m);i.ribbon(g,i.linePts(u,5.6,h,5.6,40,b),v,y,m);let A=a+.8;i.ribbon(g,i.linePts(e.cowlZ+.075,A,d-.17,A,26,b),v,y,m),i.ribbon(g,i.linePts(d-.17,A,d-.17,c-1,12,b),v,y,m),i.trunk?(i.ribbon(g,i.linePts(p+.09,A,e.rwBaseZ-.02,A,14,b),v,y,m),i.ribbon(g,i.linePts(e.rwBaseZ-.02,A,e.rwBaseZ-.02,c-1,10,b),v,y,m)):e.bed?i.ribbon(g,i.linePts(e.rwBaseZ-.1,5.5,e.rwBaseZ-.1,r,16,b),.006,y,m):(i.ribbon(g,i.linePts(e.roofEndZ+.06,a-1.5,e.roofEndZ+.06,c-1,14,b),v,y,m),i.ribbon(g,i.linePts(p+.12,n+1,e.roofEndZ+.06,a-1.5,26,b),v,y,m));let I=b>0?"dL:":"dR:",M=i.police||e.cladding?"trim":"metal",S=i.police||e.cladding?ht:ds;i.ribbon(t.get(M),i.linePts(x,r+.1,f,r+.1,24,b),.009,.004,S),i.ribbon(t.get(I+M),i.linePts(f,r+.1,e.cowlZ-.21,r+.1,18,b),.009,.004,S),i.ribbon(t.get("trim"),i.linePts(x,o-.08,f,o-.08,24,b),.012,.004,ht),i.ribbon(t.get(I+"trim"),i.linePts(f,o-.08,e.cowlZ-.3,o-.08,18,b),.012,.004,ht),i.ribbon(t.get("trim"),i.linePts(x,r+.1,x,o-.08,6,b),.012,.004,ht);let N=new P,U=new P;for(let J of[f+.17,u+.15]){let ve=i.rowAtY(J,i.belt(J)-.15);i.surf(J,ve,N,b),i.surfN(J,ve,U,b);let Ie=i.liv?i.liv(J,n+2):ht,De=i.doorPre(J,b);if(t.get(De+"paint").add(Nt(.024,.03,.15),oe(N.x+U.x*.008,N.y,N.z,0,0,0),Ie),t.get(De+"matte").add(Nt(.008,.05,.19),oe(N.x-U.x*.001,N.y,N.z,0,0,0),m),De){let qe=N.x-b*(i.doorT+.025);t.get(De+"matte").add(Nt(.05,.045,.42),oe(qe,N.y-.1,N.z+.22,0,0,0),us),t.get(De+"metal").add(Nt(.012,.022,.09),oe(qe-b*.005,N.y+.06,N.z+.3,0,0,0),ds)}}let H=e.cowlZ-.2;i.surf(H,r+.6,N,b);let Y=N.x+b*.11,$=N.y+.05,ee=i.doorPre(H,b);t.get(ee+"trim").add(Nt(.12,.03,.06),oe(N.x+b*.04,N.y+.01,H),ht);let pe=new Ko(1,14,10);t.get(ee+"paint").add(pe,oe(Y,$,H+.005,0,0,0,.1,.066,.05),i.police?i.BLACK:ht),t.get(ee+"metal").add(Nt(.16,.095,.004),oe(Y,$,H-.036,0,0,0),[.5,.52,.55]),t.get(ee+"trim").add(Nt(.175,.11,.02),oe(Y,$,H-.026,0,0,0),ht)}let w=new P;for(let[b,A]of[[.36,.56],[-.2,.5]]){i.surf(e.cowlZ-.06,a+l*(1-Math.abs(b-A/2+.1)/Math.max(.3,i.W2)),w);let I=i.centre(e.cowlZ-.06)-.012;t.get("trim").add(Nt(A,.012,.018),oe(b-A/2,I+.006,e.cowlZ-.055,0,0,.02),ht),t.get("trim").add(Nt(.03,.02,.05),oe(b,I,e.cowlZ-.02),ht)}if(e.bed||t.get("trim").add(Nt(.04,.05,.16),oe(0,i.centre(e.roofEndZ+.18)+.015,e.roofEndZ+.18,.25,0,0),ht),e.rails)for(let b of[1,-1])i.surf(e.peakZ,a+.4,w,b),t.get("metal").add(Nt(.035,.03,e.wsTopZ-e.roofEndZ-.4),oe(w.x,w.y+.04,(e.wsTopZ+e.roofEndZ)/2,0,0,0),[.55,.56,.58])}function pM(i){let{s:e,parts:t,W2:n,zBp:s}=i,r=t.get("matte"),o=e.cowlZ+.02,a=i.trunk||e.bed?e.rwBaseZ-.02:i.zR+.12,l=e.yb+.16,c=n-.1,h=i.belt(e.cowlZ),u=(g,m,v)=>{let y=g.map(_=>r.v(_[0],_[1],_[2],m[0],m[1],m[2],v));r.quad(y[0],y[1],y[2],y[3])};u([[-c,l,a],[-c,l,o],[c,l,o],[c,l,a]],[0,1,0],[.025,.025,.027]),u([[-c,l,o],[-c,h+.1,o],[c,h+.1,o],[c,l,o]],[0,0,-1],us),u([[c,l,a],[c,i.belt(a)+.02,a],[-c,i.belt(a)+.02,a],[-c,l,a]],[0,0,1],us),i.trunk&&u([[-c,i.belt(a)+.02,a],[-c,i.belt(a)+.02,a+.5],[c,i.belt(a)+.02,a+.5],[c,i.belt(a)+.02,a]],[0,1,0],us);let f=e.cowlZ-.24;r.add(Nt(c*2,.26,.5),oe(0,h-.12,f),us),r.add(Nt(.36,.08,.2),oe(.37,h+.035,f-.14),us),t.get("glow").add(new Yt(.26,.075),oe(.37,h-.03,f-.252,0,Math.PI,0),[.55,.75,1]),t.get("glow").add(new Yt(.23,.13),oe(0,h-.06,f-.252,0,Math.PI,0),[.7,.85,1]),r.add(new ci(.18,.016,8,24),oe(.37,h-.04,f-.36,-.42,0,0),[.03,.03,.032]),r.add(Nt(.3,.035,.025),oe(.37,h-.04,f-.36,-.42,0,0),[.03,.03,.032]),r.add(Xn(.025,.03,.26,8),oe(.37,h-.06,f-.25,1.15,0,0),us);let d=(g,m,v)=>{r.add(Nt(v,.13,.5),oe(g,l+.2,m+.05,-.06,0,0),zl),r.add(Nt(v-.02,.62,.12),oe(g,l+.54,m-.25,-.2,0,0),zl),r.add(Nt(.26,.17,.1),oe(g,l+.94,m-.33,-.15,0,0),zl)},p=s+.2;d(.37,p,.5),d(-.37,p,.5);let x=p-.86;return x-.4>a&&(d(.38,x,.62),d(-.38,x,.62),r.add(Nt(.2,.5,.12),oe(0,l+.5,x-.25,-.2,0,0),zl)),r.add(Nt(.2,.16,.6),oe(0,l+.17,p+.15),us),{seat:[.37,l+.84,p-.12]}}function _d(i,e,t,n,s,r,o,a,l,c,h,u){let f=i.zBp,d=i.parts;if(!i.hi||n<=f||t>=f){i.patch(d.get(i.doorPre((t+n)/2,h)+e),t,n,s,r,o,a,l,c,h,u);return}let p=(f-t)/(n-t),x=_=>rt(u[0],u[2],_),g=Math.max(1,Math.round(o*p)),m=Math.max(1,o-g),v=h>0?[x(1-p),u[1],x(1),u[3]]:[x(0),u[1],x(p),u[3]],y=h>0?[x(0),u[1],x(1-p),u[3]]:[x(p),u[1],x(1),u[3]];i.patch(d.get(e),t,f,s,r,g,a,l,c,h,v),i.patch(d.get((h>0?"dL:":"dR:")+e),f,n,s,r,m,a,l,c,h,y)}function mM(i,e){let{s:t,hi:n,parts:s,jC0:r,NS:o,zD0:a,zD2:l,zF:c}=i,h=s.get("trim"),u=t.peakZ+.12,f=i.centre(u);h.add(Nt(1.2,.02,.3),oe(0,f+.032,u),ht);for(let M of[1,-1])h.add(Nt(.05,.07,.06),oe(M*.5,f-0,u),ht);s.get("lens").add(Nt(1.18,.066,.27),oe(0,f+.075,u),[.06,.062,.07]);let d=Nt(.118,.04,.014),p=Nt(.014,.04,.2);for(let M of[1,-1])for(let S=0;S<8;S++){let N=-.49+S*.14,U=N>0?1:-1,H=S===3||S===4,Y=(S+(M>0?0:1))%2,$=H&&M>0?"lb_white":(U>0?"lb_red":"lb_blue")+(Y?"2":"");s.get($).add(d,oe(N,f+.076,u+M*.139),ht)}for(let M of[1,-1])s.get(M>0?"lb_red":"lb_blue").add(p,oe(M*.594,f+.076,u),ht);e.bar=[.36,f+.11,u];let x=i.caps[1],g=x.yBot+.02,m=x.yBelt+.1,v=c+.23;for(let M of[1,-1])h.add(Nt(.05,m-g,.045),oe(M*.3,(g+m)/2,v),ht),h.add(Nt(.045,.045,.16),oe(M*.3,g+.1,v-.08),ht),h.add(Nt(.045,.045,.16),oe(M*.3,m-.2,v-.08),ht);for(let M of[m-.03,(g+m)/2+.03,g+.12])h.add(Xn(.022,.022,.64,10),oe(0,M,v,0,0,Math.PI/2),ht);let y=new P;i.surf(t.cowlZ-.3,i.jBelt+1.6,y),s.get("metal").add(Xn(.055,.045,.09,14),oe(y.x+.07,y.y+.03,t.cowlZ-.26,Math.PI/2,0,0),ds),s.get("lamp_rev").add(new xi(.05,14),oe(y.x+.07,y.y+.03,t.cowlZ-.214,0,0,0),[.6,.6,.6]),h.add(Xn(.012,.012,.09,6),oe(y.x+.03,y.y+.01,t.cowlZ-.27,0,0,Math.PI/2),ht);for(let M of[.3,-.25])h.add(Xn(.004,.006,.5,5),oe(M,i.belt(t.rwBaseZ-.3)+.27,t.rwBaseZ-.3-.05,-.2,0,0),ht);let _=s.get("decal"),w=n?14:4;for(let M of[1,-1])_d(i,"decal",l+.2,a-.3,r+o*.42,r+o*.84,w,3,.0025,ht,M,ti.police),_d(i,"decal",l+.42,a-.5,r+o*.2,r+o*.36,w,2,.0025,ht,M,ti.city),i.patch(_,a+.16,a+.5,r+o*.55,r+o*.85,4,2,.0025,ht,M,ti.unit);let b=t.roofEndZ+.35,A=i.centre(b)+.004,I=[[-.3,b-.2,0,0],[.3,b-.2,1,0],[.3,b+.2,1,1],[-.3,b+.2,0,1]].map(([M,S,N,U])=>_.v(M,A-.012*(M/.3)**2,S,0,1,0,ht,rt(ti.unit[0],ti.unit[2],1-N),rt(ti.unit[1],ti.unit[3],U)));_.quad(I[0],I[3],I[2],I[1])}function gM(i,e){let{s:t,hi:n,parts:s,jC0:r,NS:o,zD0:a,zD2:l}=i,c=t.wsTopZ-.28,h=i.centre(c);s.get("trim").add(Nt(.4,.03,.16),oe(0,h+.012,c),ht),s.get("taxi_sign").add(Nt(.36,.12,.13),oe(0,h+.085,c),ht);let u=s.get("decal");for(let[f,d]of[[c+.067,1],[c-.067,-1]]){let p=ti.taxi[0],x=ti.taxi[2],g=ti.taxi[1],m=ti.taxi[3],v=[[-.15,.04,0,0],[.15,.04,1,0],[.15,.13,1,1],[-.15,.13,0,1]].map(([y,_,w,b])=>u.v(y*d,h+_,f,0,0,d,ht,rt(p,x,w),rt(g,m,b)));u.quad(v[0],v[1],v[2],v[3])}e.sign=[0,h+.09,c];for(let f of[1,-1])_d(i,"decal",l+.3,a-.45,r+o*.45,r+o*.74,n?12:4,3,.0025,ht,f,ti.cab)}function z0(i,e){let t=e===2,n=Bl(i,e),s=uM(n);dM(n,s),t?(fM(n),Object.assign(s,pM(n))):s.seat=[.37,i.yb+1,n.zBp+.08],i.police&&mM(n,s),i.style==="taxi"&&gM(n,s);let r=n.W2-i.tw/2-.03;s.wheels=[{x:r,z:n.zFA,front:!0},{x:-r,z:n.zFA,front:!0},{x:r,z:n.zRA,front:!1},{x:-r,z:n.zRA,front:!1}],s.zF=n.zF,s.zR=n.zR,s.W2=n.W2,s.zBp=n.zBp,s.beltY=n.belt(n.zBp);{let o=new P,a=n.zBp+.17,l=n.belt(a)-.15;n.surf(a,n.rowAtY(a,l),o,1);let c=[o.x+.02,o.y,o.z];n.surf(n.zD0,n.rowAtY(n.zD0,n.belt(n.zD0)-.3),o,1),s.door={zHinge:n.zD0,zRear:n.zBp,xHinge:o.x-.03,handle:c,pull:[c[0]-n.doorT-.05,c[1]-.08,c[2]+.22],len:n.zD0-n.zBp}}return{parts:n.parts,wheel:yd(i,e),anchors:s,spec:i,hi:t,lvl:e}}var Ke=[1,1,1],hi=[.84,.85,.87],vd=[.012,.012,.013],H0=[.13,.13,.145],k0=[.62,.63,.65],Md=[.46,.27,.14],jr=[.3,.17,.09],Ma=[.06,.058,.06],xM=[.05,.046,.046],V0=[.42,.03,.035],Hl=[1,.72,.28],G0=[.022,.022,.024],bd=[.045,.045,.048],W0=[.26,.26,.28],X0=[.08,.2,.7],an=(i,e,t)=>new P(i,e,t),ut=(i,e,t)=>new Jt(i,e,t),mn=(i,e,t,n=16,...s)=>new ln(i,e,t,n,...s),kl=(i,e,t=10)=>new Fo(i,e,3,t),fs=(i,e,t=8,n=7)=>new Jo(new Nr(i.map(s=>an(s[0],s[1],s[2]))),t,e,n),ba=i=>new Qe().makeBasis(an(0,0,1),an(0,1,0),an(1,0,0)).setPosition(i,0,0),Qr=(i,e)=>new qo(new Ur(i.map(t=>new Te(t[0],t[1]))),{depth:e,bevelEnabled:!1}),_M=[0,0,1,.5],yM=[.375,.5,.625,1],vM=[.02,.56,.36,.94],MM=[.64,.6,.985,.9],Un=(i,e,t,n,s,r,o=[0,1,0])=>{let a=an(...e),l=an(...t),c=l.clone().sub(a),h=c.length();c.normalize();let u=an(...o).cross(c);u.lengthSq()<1e-8&&(u=an(1,0,0)),u.normalize(),i.add(ut(n,s,h),new Qe().makeBasis(u,c.clone().cross(u),c).setPosition(a.add(l).multiplyScalar(.5)),r)},Sa=(i,e,t)=>{let n=an(...e[0]),s=an(...e[1]).sub(n).cross(an(...e[2]).sub(n)).normalize(),r=e.map(a=>i.v(a[0],a[1],a[2],s.x,s.y,s.z,t)),o=e.map(a=>i.v(a[0],a[1],a[2],-s.x,-s.y,-s.z,t));i.quad(r[0],r[1],r[2],r[3]),i.quad(o[0],o[3],o[2],o[1])},Sd=(i,e,t)=>{let n=new Yt(i,e),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,rt(t[0],t[2],s.getX(r)),rt(t[1],t[3],s.getY(r)));return n};function q0(...i){for(let e of i)for(let[t,n]of[...e.map])t.endsWith("trim")?(e.get(t.slice(0,-4)+"carbon").merge(n),e.map.delete(t)):t.endsWith("glass")&&(e.get(t.slice(0,-5)+"tint").merge(n),e.map.delete(t))}function Z0(i,e,t){let n={...i,...t},s=yd(n,e),r=e===2,o=new Ei;if(!e)return s;let a=n.wr*n.rimK,l=n.tw/2-.03,c=l-.095;for(let u=0;u<10;u++){let f=u/10*Math.PI*2,d=.07,p=a-.014,x=new Qe().makeRotationX(f);s.rim.add(ut(.03,p-d,.026),x.clone().multiply(oe(l-.03,(d+p)/2,0,0,.5,0)).multiply(new Qe().makeRotationZ(-.12)),u%2?H0:[.2,.2,.22])}s.rim.add(new ci(a-.006,.007,6,r?48:24),oe(l-.004,0,0,0,Math.PI/2,0),[.32,.32,.34]),s.rim.add(mn(.075,.085,.05,20),oe(l-.03,0,0,0,0,-Math.PI/2),H0),s.rim.add(mn(.032,.04,.03,6),oe(l-.002,0,0,0,0,-Math.PI/2),[.3,.3,.32]);let h=a*.86;if(s.rim.add(mn(h,h,.034,40),oe(c,0,0,0,0,-Math.PI/2),[.3,.3,.31]),s.tyre.add(mn(h*.5,h*.52,.052,24),oe(c+.012,0,0,0,0,-Math.PI/2),[.06,.06,.065]),r)for(let u=0;u<36;u++){let f=u/36*Math.PI*2,d=h*(u%3===0?.62:u%3===1?.74:.86);s.tyre.add(new xi(.0065,6),oe(c+.0178,Math.cos(f)*d,Math.sin(f)*d,0,Math.PI/2,0),[.01,.01,.01])}for(let u of[-.42,-.14,.14,.42])o.add(ut(.095,.075,.08),new Qe().makeRotationX(1.05+u).multiply(oe(c+.004,h-.035,0)),Ke);return r&&o.add(ut(.004,.024,.14),new Qe().makeRotationX(1.05).multiply(oe(c+.053,h-.03,0)),[.1,.1,.1]),{tyre:s.tyre,rim:s.rim,fixed:o}}function Y0(i,e){let t=e===2,n=Bl(i,e),{parts:s,zF:r,zR:o,jC0:a,jBelt:l,jRail:c,jTop:h,NS:u,zD0:f,zBp:d,W2:p}=n;B0(["paint","dL:paint","dR:paint"].map(R=>s.get(R)),.9);let x=R=>s.get(R),g=an(0,0,0),m=an(0,0,0),v=t?new $r:s,y=t?new $r:s,_=R=>v.get(R),w=R=>y.get(R),b={head:[],tail:[]},A=(R,F,W)=>W>0?[R,F]:[-F,-R],I=n.caps[1],M=n.caps[-1],S=(R,F,W)=>{let z=null,V=null;for(let ie=2;ie<R.Y.length-1;ie++){if(Math.abs(R.Y[ie+1]-R.Y[ie])<1e-5)continue;let _e=(R.Y[ie]+R.Y[ie+1])/2;_e>F&&_e<W&&(z===null&&(z=R.Y[ie]),V=R.Y[ie+1])}return[z,V]},N=(R,F,W,z,V=0)=>{let ie=z*F*R.xe(W);return[ie,W,R.zAt(ie,W)+R.dir*V]},[U,H]=i.critZ.slice(2),Y=a+u-1,$=h+(t?2:1),ee=t?-.012:.004;for(let R of[1,-1]){if(t){n.patch(x("trim"),U-.03,H+.02,Y-.5,l-.02,6,3,-.045,Ke,R),n.patch(x("trim"),U-.03,H+.02,h+.02,$+.5,6,3,-.045,Ke,R);for(let F of[U+.12,U+.24])n.surf(F,h+1,g,R),n.surfN(F,h+1,m,R),g.addScaledVector(m,-.03),x("metal").add(ut(.062,.03,.05),oe(g.x,g.y-.004,g.z,.4,0,0),[.08,.08,.085]),x("lamp_head").add(ut(.05,.02,.012),oe(g.x,g.y+.004,g.z+.02,.4,0,0),Ke)}n.patch(x("lamp_drl"),U+.02,H-.015,$-.27,$-.2,6,1,ee,Ke,R),n.patch(x("lamp_drl"),U+.1,H-.015,Y+.16,Y+.24,6,1,ee,Ke,R),n.patch(x("lamp_ind"),U+.02,U+.1,Y+.12,Y+.3,2,1,ee,Ke,R),n.surf(U+.22,h+1,g,R),b.head.push([g.x,g.y+.02,U+.29])}let pe=i.capHoles.front,[J,ve]=S(I,pe.y[0],pe.y[1]),Ie=pe.q[0],De=pe.q[1];for(let R of[1,-1]){if(!t){let[mt,Tt]=A(Ie*I.xe(ve),De*I.xe(ve),R);if(n.capPatch(x("matte"),1,mt,Tt,J,ve,6,2,.004,vd),e)for(let L of[.35,.7])n.capPatch(x("carbon"),1,mt+.02,Tt-.02,rt(J,ve,L)-.005,rt(J,ve,L)+.005,6,1,.012,Ke);continue}let F=[[Ie,J],[De,J],[De,ve],[Ie,ve]].map(([mt,Tt])=>N(I,mt,Tt,R)),W=(J+ve)/2,z=F.map(([mt,Tt,L])=>[mt*.9+R*.02,rt(Tt,W,.12),L-.34]),V=x("matte");for(let mt=0;mt<4;mt++)Sa(V,[F[mt],F[(mt+1)%4],z[(mt+1)%4],z[mt]],mt===2?[.03,.03,.033]:G0);Sa(x("matte"),z,[.07,.07,.075]);for(let mt=1;mt<9;mt++){let Tt=mt/9;Un(x("matte"),[rt(z[0][0],z[1][0],0),rt(z[0][1],z[3][1],Tt),z[0][2]+.006],[z[1][0],rt(z[1][1],z[2][1],Tt),z[1][2]+.006],.004,.006,[.22,.22,.23])}let ie=(mt,Tt)=>I.zAt(mt,Tt)-.03,_e=Math.min(F[0][0],F[1][0])+.006,ot=Math.max(F[0][0],F[1][0])-.006,it=J+.006,Rt=ve-.006,Ct=.03;for(let mt=-Math.ceil((Rt-it)/Ct);mt<Math.ceil((ot-_e)/Ct);mt++)for(let Tt of[1,-1]){let L=_e+mt*Ct,G=Math.max(0,_e-L),te=Math.min(Rt-it,ot-L);if(te-G<.01)continue;let Ee=[L+G,Tt>0?it+G:Rt-G],Pe=[L+te,Tt>0?it+te:Rt-te];Un(x("matte"),[Ee[0],Ee[1],ie(Ee[0],Ee[1])],[Pe[0],Pe[1],ie(Pe[0],Pe[1])],.0045,.006,bd,[0,0,1])}for(let mt=0;mt<4;mt++){let Tt=F[mt],L=F[(mt+1)%4],G=.012;Un(x("carbon"),[Tt[0],Tt[1],Tt[2]+G],[L[0],L[1],L[2]+G],mt%2?.028:.022,.02,Ke,[0,0,1])}{let mt=rt(J,ve,.68),Tt=N(I,Ie+.03,mt,R,.01),L=N(I,De-.03,mt,R,.01);Un(x("paint"),Tt,L,.014,.05,Ke,[0,0,1])}x("carbon").add(ut(.012,.09,.36),oe(R*.7,i.yb+.07,r-.26),Ke);for(let mt of[.25,.45])x("carbon").add(ut(.01,.05,.42),oe(R*mt,i.yb+.005,r-.2),Ke)}x("carbon").add(ut(1.42,.018,.56),oe(0,i.yb+.03,r-.24),Ke);{let R=ve+.012,F=I.yBelt-.012;if(n.capPatch(x("carbon"),1,-.05,.05,R,F,2,2,.003,Ke),t)for(let[W,z]of[[[-.055,R],[.055,R]],[[.055,R],[.055,F]],[[.055,F],[-.055,F]],[[-.055,F],[-.055,R]]])Un(x("metal"),[W[0],W[1],I.zAt(W[0],W[1])+.008],[z[0],z[1],I.zAt(z[0],z[1])+.008],.006,.006,hi,[0,0,1]);n.capPatch(x("badge"),1,-.035,.035,R+.004,F-.004,1,1,.006,Ke,yM)}if(e)for(let R of[1,-1]){let F=r-.54,W=r-.07,z=ie=>a+.4,V=ie=>a+rt(u*.72,u*.5,ie);if(n.patch(x("matte"),F,W,z,V,6,3,.003,vd,R),t)for(let ie=1;ie<6;ie++)n.patch(x("matte"),rt(F,W,ie/6)-.003,rt(F,W,ie/6)+.003,_e=>z(_e)+.2,_e=>V(_e)-.2,1,3,.006,bd,R);n.ribbon(x("carbon"),n.linePts(F,a+u*.74,W,a+u*.52,10,R),.012,.012,Ke),n.ribbon(x("paint"),n.linePts(rt(F,W,.45),a+.6,rt(F,W,.6),a+u*.62,6,R).map(ie=>({p:ie.p.clone().addScaledVector(ie.n,.02),n:an(0,0,(R>0,1))})),.01,0,Ke)}for(let R of[1,-1]){let F=n.zRA+n.Ra+.03,W=n.zFA-n.Ra-.03,z=a-.6,V=a+u*.24;for(let[ie,_e]of[[F,d-.005],[d+.005,f-.005],[f+.005,W]]){if(_e-ie<.02)continue;let ot=t&&ie>d&&_e<f+.01?R>0?"dL:":"dR:":"";n.patch(x(ot+"carbon"),ie,_e,z,V,Math.max(3,Math.ceil((_e-ie)/.05)),5,.009,Ke,R)}}{let R=n.zFA-n.Ra-.02,F=n.zRA+n.Ra+.02;for(let W of[1,-1])if(n.surf((R+F)/2,a+.6,g,W),x("carbon").add(ut(.05,.05,R-F),oe(W*(g.x-.02),i.yb+.055,(R+F)/2),[.4,.4,.4]),x("carbon").add(ut(.07,.012,R-F-.1),oe(W*(g.x+.025),i.yb+.02,(R+F)/2),[.35,.35,.35]),e){let z=[];for(let ie=0;ie<=10;ie++){let _e=rt(.2,-.68,ie/10),ot=a+u*.52,it=an(),Rt=an();n.surf(_e,ot,it,W),n.surfN(_e,ot,Rt,W);let Ct=Math.min(1,Math.max(0,(.75-_e)/1.3)),mt=.012+.62*.22*Ct*Ct*(3-2*Ct)}n.ribbon(x("paint"),z,.026,0,Ke)}}let qe=i.capHoles.rear,[q,et]=S(M,qe.y[0],qe.y[1]),pt=M.yBelt-.03,Z=pt-.05,ge=M.xe(Z)-.03;for(let R of[1,-1]){let F=R*(ge-.4),W=R*(ge-.01),z=(V,ie)=>M.zAt(V,ie)-.014;n.capPatch(x("trim"),-1,...A(ge-.42,ge+.005,R),Z-.05,Z+.03,6,2,.003,Ke),Un(x("lamp_tail"),[F,Z+.012,z(F,Z)],[W,Z+.012,z(W,Z)],.012,.014,Ke),Un(x("lamp_brake"),[R*(ge-.3),Z-.03,z(F,Z)],[W,Z-.03,z(W,Z)],.01,.014,Ke),Un(x("lamp_tail"),[W,Z-.034,z(W,Z)],[W,Z+.016,z(W,Z)],.012,.014,Ke),n.capPatch(x("lamp_ind"),-1,...A(ge-.42,ge-.34,R),Z-.035,Z-.024,1,1,.006,Ke),e&&x("paint").add(ut(.44,.016,.03),oe(R*(ge-.2),Z+.042,M.zAt(R*(ge-.2),Z)),Ke),b.tail.push([R*(ge-.15),Z,o-.1])}if(b.tailY=[q,pt],e){let R=M.yBelt-.006,F=M.xe(R-.02)+.01;x("paint").add(Qr([[0,0],[-.06,.018],[-.065,.03],[.02,.022]].map(([W,z])=>[o+W,R+z]),F*2),ba(-F),Ke),x("paint").add(ut(M.xe(et+.04)*2-.04,.022,.05),oe(0,et+.035,o-.01),Ke)}n.capPatch(x("carbon"),-1,-ge-.02,ge+.02,et+.05,Z+.035,12,3,.003,Ke);{let R=M.xe((q+et)/2)-.01,F=o+.02;if(!t)n.capPatch(x("matte"),-1,-R,R,q,et,8,2,.003,vd);else{let W=Math.min(M.xe(q),M.xe(et))-.02,z=n.zRA-n.Ra*.7,V=o+.75,ie=x("matte");for(let it of[1,-1]){let Rt=(Ct,mt,Tt)=>[it*Ct,mt,Tt];Sa(ie,[Rt(W,q,F),Rt(W,et+.04,F),Rt(W,et+.04,z),Rt(W,q,z)],G0)}Sa(ie,[[-W,et+.04,F],[W,et+.04,F],[W,et+.04,V],[-W,et+.04,V]],[.03,.03,.033]),Sa(ie,[[-.5,q-.05,V],[.5,q-.05,V],[.5,et+.04,V],[-.5,et+.04,V]],[.015,.015,.017]);let _e=-R,ot=.034;for(let it=-Math.ceil((et-q)/ot);it<Math.ceil((R-_e)/ot);it++)for(let Rt of[1,-1]){let Ct=_e+it*ot,mt=Math.max(0,_e-Ct),Tt=Math.min(et-q,R-Ct);if(Tt-mt<.01)continue;let L=[Ct+mt,Rt>0?q+mt:et-mt],G=[Ct+Tt,Rt>0?q+Tt:et-Tt];Un(x("matte"),[L[0],L[1],M.zAt(L[0],L[1])+.014],[G[0],G[1],M.zAt(G[0],G[1])+.014],.0045,.006,bd,[0,0,1])}for(let it of[-R,-.2,.2,R])Un(x("carbon"),[it,q,M.zAt(it,q)-.006],[it,et,M.zAt(it,et)-.006],.026,.024,Ke,[0,0,1])}}let Ue=Z-.1,Fe=q+.11,Ge=.36;x("carbon").add(ut(.36,.2,.04),oe(0,Fe,M.zAt(0,Fe)+.02),Ke),n.capPatch(x("plate_r"),-1,-.152,.152,Fe-.076,Fe+.076,2,1,.012,Ke,[0,0,1,1]),n.capPatch(x("lamp_plate"),-1,-.11,.11,Fe+.082,Fe+.094,2,1,.013,Ke);{let R=M.zAt(0,Ue)-.02;for(let F of[1,-1]){let W=F*.17,z=.098,V=_e=>oe(W,Ue,R,Math.PI/2,0,0).multiply(new Qe().makeRotationY(Math.PI/6+_e));x("carbon").add(mn(z+.04,z+.05,.07,6,1,!0),V(0),Ke);let ie=(_e,ot)=>{let it=new Yo(_e,ot,6,1);return it.rotateZ(Math.PI/6),it};x("carbon").add(ie(z+.006,z+.05),oe(W,Ue,R-.036,0,Math.PI,0),Ke),x("metal").add(ie(z-.022,z+.006),oe(W,Ue,R-.04,0,Math.PI,0),hi),x("metal").add(mn(z+.004,z+.012,.06,6,1,!0),V(0).multiply(oe(0,-.01,0)),hi),x("metal").add(mn(z-.02,z-.02,.22,20,1,!0),oe(W,Ue,R+.1,Math.PI/2,0,0),hi),x("hot").add(mn(z-.03,z-.03,.23,18,1,!0),oe(W,Ue,R+.1,Math.PI/2,0,0,-1,1,1),[.5,.5,.5]),x("matte").add(new xi(z-.028,16),oe(W,Ue,R+.2,0,Math.PI,0),[.004,.004,.004])}Un(x("carbon"),[-.04,Ue+.11,R+.01],[.04,Ue-.11,R+.01],.03,.04,Ke,[0,0,1])}{let R=o+.75,F=o-.05,W=i.yb+.01,z=q-.005,V=.82;if(x("matte").add(ut(V*2,.012,Math.hypot(R-F,z-W)),oe(0,(W+z)/2,(R+F)/2,-Math.atan2(z-W,R-F),0,0),[.02,.02,.022]),e)for(let ie=0;ie<9;ie++){let _e=-.72+ie*.18;Math.abs(_e)<.05||x("carbon").add(Qr([[R,W],[F-.03,z+.02],[F-.05,W-.04],[R-.1,W-.04]],.012),ba(_e-.006),Ke)}x("carbon").add(ut(V*2+.06,.03,.07),oe(0,z+.01,F+.01),Ke);for(let ie of[1,-1])x("carbon").add(ut(.035,z-W+.04,.09),oe(ie*(V+.01),(W+z)/2,F+.02),Ke);x("lamp_brake").add(ut(.05,.06,.012),oe(0,(W+z)/2-.01,F-.01),Ke)}let at=o+.2,ze=n.belt(at+.2),D=ze+.13,fe=p*1.84,ne=[[.18,.01],[.11,.026],[0,.03],[-.11,.02],[-.17,.004],[-.18,.026],[-.185,.026],[-.185,-.01],[-.09,-.02],[.05,-.018],[.16,-.004]].map(([R,F])=>[at+R,D+F]);w("carbon").add(Qr(ne,fe),ba(-fe/2),Ke);for(let R of[1,-1]){let F=[[.2,.04],[-.2,.06],[-.22,-.07],[.12,-.05]].map(([z,V])=>[at+z,D+V]);w("carbon").add(Qr(F,.014),ba(R*fe/2-.007),Ke);let W=[[.32,ze-D-.03],[.2,-.012],[.02,-.012],[-.06,-.02],[-.02,ze-D-.03]].map(([z,V])=>[at+z,D+V]);w("carbon").add(Qr(W,.026),ba(R*.6-.013),Ke)}b.wing=[0,D,at];let ce=d-.34,[,re]=i.bay,Se=-1.36,Me=.36,xe=.6;{let R=x("carbon"),F=[[-xe-.06,re-.02],[-xe-.06,ce],[xe+.06,ce],[xe+.06,re-.02]].map(([W,z])=>R.v(W,Me,z,0,1,0,[.5,.5,.5]));R.quad(F[0],F[1],F[2],F[3])}let Xe=.04,We=t?0:Xe;_("metal").add(ut(.46,.24,.8),oe(0,Me+.12+We,Se),[.2,.2,.22]);for(let R of[1,-1])_("paint").add(ut(.19,.085,.8),oe(R*.2,.665+We,Se,0,0,-R*.52),Ke);_("carbon").add(ut(.16,.05,.72),oe(0,.79+We,Se),Ke);for(let R of[1,-1])x("carbon").add(ut(.02,.5,re-ce),oe(R*(xe+.05),Me+.25,(ce+re)/2,0,0,0),Ke);{let R=h+Math.ceil(n.NT*.25),F=V=>[ce-.04,-1,-1.25,-1.5,-1.75,re+.04].map(ie=>(n.surf(ie,R,g,V),[g.x-V*.03,g.y-.012,ie])),W=e?.034:.05;for(let V of[1,-1]){let ie=F(V);for(let _e=0;_e<ie.length-1;_e++)Un(x("carbon"),ie[_e],ie[_e+1],W,W*.8,Ke);if(t)for(let _e=1;_e<ie.length-1;_e++)x("glow").add(ut(.018,.008,.05),oe(ie[_e][0]-V*.012,ie[_e][1]-.022,ie[_e][2]),[1,.62,.32]);for(let _e=1;_e<ie.length-1;_e++){let ot=ie[_e][2]+(_e%2?.12:-.12);Un(x("carbon"),ie[_e],[0,ie[_e][1]+.02,ot],W*.9,W*.7,Ke)}}let z=V=>(n.surf(V,R,g,1),g.y+.01);Un(x("carbon"),[0,z(-.95),-.92],[0,z(-1.85),-1.85],W,W*.8,Ke)}let C={...i,...i.wheelF},E={...i,...i.wheelR},j=p-C.tw/2-.07,le=p-E.tw/2-.04;b.wheels=[{x:j,z:n.zFA,front:!0,r:C.wr},{x:-j,z:n.zFA,front:!0,r:C.wr},{x:le,z:n.zRA,front:!1,r:E.wr},{x:-le,z:n.zRA,front:!1,r:E.wr}],Object.assign(b,{zF:r,zR:o,W2:p,zBp:d,beltY:n.belt(d)});let de=i.yb+.05,ae=d+.14;b.seat=[.37,de+.74,ae-.12];{let R=d+.17;n.surf(R,n.rowAtY(R,n.belt(R)-.19),g,1);let F=[g.x+.02,g.y,g.z];n.surf(f,n.rowAtY(f,n.belt(f)-.14),g,1),b.door={hinge:"up",zHinge:f,zRear:d,xHinge:g.x-.04,yHinge:g.y,handle:F,pull:[F[0]-n.doorT-.06,F[1]-.1,F[2]+.22],len:f-d}}let Je={parts:s,wheel:Z0(i,e,i.wheelF),wheelR:Z0(i,e,i.wheelR),anchors:b,spec:i,hi:t,lvl:e};if(!t)return q0(s),Je;Je.extras=[{name:"engine",pivot:[0,0,0],parts:v},{name:"wing",pivot:[0,D,at],parts:y}];for(let R of[1,-1]){let F=oe(R*.2,.665,Se,0,0,-R*.52);_("metal").add(ut(.03,.006,.7),F.clone().multiply(oe(R*.07,.045,0)),hi),_("badge").add(Sd(.24,.07,vM),F.clone().multiply(oe(-R*.02,.0435,-.18,-Math.PI/2,0,0)),Ke),_("badge").add(Sd(.1,.045,MM),F.clone().multiply(oe(-R*.02,.0435,.16,-Math.PI/2,0,0)),Ke);for(let z=0;z<6;z++){let V=Se-.32+z*.128;_("trim").add(ut(.05,.034,.06),F.clone().multiply(oe(R*.05,.058,V-Se)),Ke),_("metal").add(mn(.01,.01,.012,6),F.clone().multiply(oe(R*.05,.08,V-Se)),Hl),_("metal").add(fs([[R*.15,.7,V],[R*.12,.78,V],[R*.105,.86,V]],.021,5,10),new Qe,k0),_("metal").add(mn(.036,.022,.07,16,1,!0),oe(R*.1,.9,V,0,0,R*.25),hi),_("metal").add(new ci(.036,.006,6,16),oe(R*.091,.934,V,Math.PI/2,0,R*.25),hi),_("matte").add(new xi(.02,12),oe(R*.103,.89,V,-Math.PI/2,0,R*.25),[.01,.01,.01]),_("hot").add(fs([[R*.3,.62,V],[R*.39,.635,V-.02],[R*.465,.57,V-.07],[R*.47,.5,V-.16]],.018,7,6),new Qe,Ke)}_("hot").add(fs([[R*.47,.5,Se+.14],[R*.47,.5,-1.76],[R*.36,.56,-2],[R*.19,Ue-Xe,o+.3],[R*.17,Ue-Xe,o+.12]],.045,18,8),new Qe,Ke),_("metal").add(mn(.012,.012,.66,8),oe(R*.155,.77,Se,Math.PI/2,0,0),[.75,.2,.16]),_("metal").add(fs([[R*.155,.77,Se+.33],[R*.2,.82,Se+.42],[R*.33,.8,Se+.5],[R*.45,.7,ce+.015]],.009,14,6),new Qe,W0),_("metal").add(fs([[R*.3,.7,Se-.36],[R*.36,.78,Se-.2],[R*.38,.8,Se+.2],[R*.52,.66,ce+.015]],.008,16,6),new Qe,W0);for(let[z,V,ie,_e]of[[.155,.77,Se+.33,X0],[.45,.7,ce+.02,[.75,.08,.06]],[.52,.66,ce+.02,X0],[.3,.7,Se-.36,[.75,.08,.06]]])_("metal").add(mn(.016,.016,.03,6),oe(R*z,V,ie,Math.PI/2,0,0),_e);x("metal").add(ut(.006,.3,.95),oe(R*(xe+.036),Me+.2,Se-.12),Hl),x("carbon").add(fs([[R*(xe-.02),.85,re+.02],[R*.34,.91,Se],[R*.1,.93,ce-.03]],.016,6,7),new Qe,Ke);let W=oe(R*.3,.72,-1.95,0,0,R*.4);x("metal").add(Qr([[-.05,-.03],[.05,-.03],[0,.06]],.03),W.clone().multiply(new Qe().makeBasis(an(1,0,0),an(0,1,0),an(0,0,1)).setPosition(0,0,-.015)),[.75,.2,.16]),x("metal").add(fs([[R*.3,.7,-1.95],[R*.55,.45,-1.7],[R*.78,.26,-1.48]],.011,6,6),new Qe,k0),x("metal").add(mn(.026,.026,.24,12),oe(R*.15,.72,-1.95,0,0,Math.PI/2),[.14,.14,.15]);for(let z=0;z<6;z++)x("paint").add(new ci(.038,.008,6,14),oe(R*(.06+z*.03),.72,-1.95,0,Math.PI/2,0),[1.4,1.1,1.1]);x("metal").add(mn(.02,.02,.1,10),oe(R*.26,.72,-1.95,0,0,Math.PI/2),Hl),x("metal").add(fs([[R*.35,.5,-1.28],[R*.8,.5,-1.45],[R*.35,.5,-1.68]],.014,8,6),new Qe,[.2,.2,.21])}_("metal").add(ut(.36,.24,.42),oe(0,Me+.13,-1.95),[.36,.36,.38]);for(let R=0;R<6;R++)_("metal").add(ut(.38,.012,.012),oe(0,Me+.04+R*.035,-2.17),[.3,.3,.32]);x("metal").add(ut(xe*2+.1,.34,.006),oe(0,Me+.19,ce-.012),Hl),_("badge").add(Sd(.24,.06,_M),oe(0,.817,Se+.1,-Math.PI/2,0,Math.PI),Ke),x("glow").add(ut(.012,.012,.9),oe(xe+.03,.8,Se-.1),[1,.5,.3]),x("glow").add(ut(.012,.012,.9),oe(-xe-.03,.8,Se-.1),[1,.5,.3]);for(let R of v.map.values())for(let F=1;F<R.p.length;F+=3)R.p[F]+=Xe;{let R=i.wsTopZ-.03,F=i.bay[0]+.03,W=h+.9;for(let z of[1,-1])n.patch(x("roof"),F,R,W,n.NR-1,8,5,.014,Ke,z),n.ribbon(x("roof"),n.linePts(F,W,R,W,12,z),.012,.007,Ke),n.ribbon(x("carbon"),n.linePts(F,W-.35,R,W-.35,12,z),.006,.004,Ke),n.ribbon(x("roof"),n.linePts(i.cowlZ-.02,h+.35,i.wsTopZ+.02,h+.35,16,z),.045,.006,Ke);for(let z of[1,-1])n.ribbon(x("roof"),n.linePts(i.wsTopZ+.01,h+.2,i.wsTopZ+.01,n.NR-1,10,z),.035,.012,Ke)}{let R=i.bay[0]-.01;n.surf(R,h+2,g,1);let F=g.x,W=n.centre(R)-.02,z=n.belt(R)-.04,V=rt(z,W,.55),ie=x("carbon");for(let _e of[1,-1]){let ot=[[-F-.05,.36],[F+.05,.36],[F,V],[-F,V]].map(([it,Rt])=>ie.v(it,Rt,R+.004*_e,0,0,-_e,Ke));_e>0?ie.quad(ot[0],ot[3],ot[2],ot[1]):ie.quad(ot[0],ot[1],ot[2],ot[3])}}{let R=i.bay[0]-.012,F=x("glass");n.surf(R,h+2,g,1);let W=g.x,z=n.centre(R)-.03,V=n.belt(R)-.04;for(let ie of[1,-1]){let _e=[[-W,V],[W,V],[W*.9,z],[-W*.9,z]].map(([ot,it])=>F.v(ot,it,R,0,0,-ie,Ke));ie>0?F.quad(_e[0],_e[3],_e[2],_e[1]):F.quad(_e[0],_e[1],_e[2],_e[3])}x("trim").add(ut(W*2+.06,.03,.07),oe(0,z+.02,R+.02),Ke),x("trim").add(ut(W*2+.2,.05,.03),oe(0,V-.02,R),Ke)}let Ne=[.004,.004,.005],He=x("matte");for(let R of[1,-1]){let F=R>0?"dL:":"dR:";n.ribbon(x(F+"matte"),n.linePts(d,5.6,f,5.6,30,R),.006,.0015,Ne),n.ribbon(He,n.linePts(i.cowlZ+.09,h+3,H-.15,h+3,18,R),.0055,.0015,Ne),n.ribbon(x(F+"trim"),n.linePts(d,l+.1,f,l+.1,18,R),.01,.004,Ke),n.ribbon(x(F+"trim"),n.linePts(d,c-.08,f-.1,c-.08,18,R),.011,.004,Ke);let W=d+.17,z=n.rowAtY(W,n.belt(W)-.19);n.surf(W,z,g,R),n.surfN(W,z,m,R),x(F+"matte").add(ut(.008,.034,.17),oe(g.x-m.x*.001,g.y,g.z),Ne),x(F+"metal").add(ut(.01,.014,.14),oe(g.x+m.x*.003,g.y+.004,g.z),hi),n.surf(W+.3,n.rowAtY(W+.3,n.belt(W)-.36),m,R);let V=(R>0?Math.min(g.x,m.x):Math.max(g.x,m.x))-R*(n.doorT+.035);x(F+"matte").add(ut(.055,.05,.5),oe(V,g.y-.12,g.z+.26),jr),x(F+"metal").add(ut(.012,.022,.09),oe(V-R*.006,g.y+.05,g.z+.3),hi);let ie=f-.1;n.surf(ie,l+.5,g,R);let _e=g.x+R*.19,ot=g.y+.07;x(F+"trim").add(ut(.2,.014,.045),oe(g.x+R*.08,g.y+.035,ie,0,0,R*.36),Ke);{let it=ut(.15,.062,.085),Rt=it.attributes.position;for(let Ct=0;Ct<Rt.count;Ct++)Rt.getZ(Ct)>0&&(Rt.setY(Ct,Rt.getY(Ct)*.3-.008),Rt.setX(Ct,Rt.getX(Ct)*.7));it.computeVertexNormals(),x(F+"paint").add(it,oe(_e,ot,ie+.008,0,R*.2,0),Ke)}x(F+"metal").add(ut(.13,.046,.004),oe(_e,ot,ie-.037,0,R*.2,0),[.22,.23,.25]),x(F+"trim").add(ut(.14,.056,.006),oe(_e,ot,ie-.033,0,R*.2,0),Ke)}for(let[R,F]of[[i.wsTopZ+.045,.04],[i.cowlZ-.05,.045]])for(let W of[1,-1])n.ribbon(x("trim"),n.linePts(R,h+.3,R,n.NR-1,10,W),F,.003,Ke);x("trim").add(ut(.6,.012,.018),oe(.05,n.centre(i.cowlZ-.1)+.012,i.cowlZ-.1,0,0,.02),Ke),w("lamp_brake").add(ut(.34,.01,.012),oe(0,D+.012,at-.202),Ke);let Be=p-.2,we=n.belt(i.cowlZ),Oe=i.cowlZ+.2,k=.72,se=(R,F,W)=>{let z=R.map(V=>He.v(V[0],V[1],V[2],F[0],F[1],F[2],W));He.quad(z[0],z[1],z[2],z[3])};se([[-Be,de,ce],[-Be,de,Oe],[Be,de,Oe],[Be,de,ce]],[0,1,0],xM),se([[-Be,de,Oe],[-Be,we+.02,Oe],[Be,we+.02,Oe],[Be,de,Oe]],[0,0,-1],Ma),se([[Be,de,ce],[Be,n.belt(ce)+.02,ce],[-Be,n.belt(ce)+.02,ce],[-Be,de,ce]],[0,0,1],jr),He.add(ut(Be*2,.12,.6),oe(0,we-.1,k+.05,.2,0,0),Ma),He.add(kl(.05,Be*2-.2,8),oe(0,we-.07,k-.22,0,0,Math.PI/2),jr),He.add(mn(.2,.2,.2,14,1,!1,0,Math.PI),oe(.37,we-.07,k-.2,0,Math.PI/2,Math.PI/2,1,1,.5),Ma),x("glow").add(new Yt(.26,.075),oe(.37,we-.06,k-.305,.15,Math.PI,0),[.95,.5,.25]),x("glow").add(new Yt(.17,.2),oe(0,we-.16,k-.3,.5,Math.PI,0),[.6,.8,1]);let me=oe(.37,we-.1,k-.42,-.34,0,0),be=[.05,.05,.052];He.add(new ci(.16,.017,8,28),me,be);for(let R of[0,2.3,-2.3])He.add(ut(.026,.15,.02),me.clone().multiply(oe(0,0,0,0,0,R)).multiply(oe(0,.08,0)),be);x("metal").add(mn(.035,.035,.014,14),me.clone().multiply(oe(0,0,-.012,Math.PI/2,0,0)),hi),He.add(mn(.026,.03,.22,8),oe(.37,we-.12,k-.31,1.2,0,0),Ma),He.add(ut(.2,.2,Oe-ce-.5),oe(0,de+.1,(ce+Oe-.5)/2),Ma),He.add(ut(.15,.012,.5),oe(0,de+.205,ae+.2),jr),x("metal").add(ut(.06,.03,.1),oe(0,de+.225,ae+.34),hi),x("lamp_brake").add(ut(.03,.014,.03),oe(0,de+.222,ae+.2),[.3,.3,.3]);let B=R=>{He.add(ut(.34,.1,.46),oe(R,de+.1,ae+.07,-.1,0,0),Md),He.add(ut(.18,.012,.4),oe(R,de+.156,ae+.07,-.1,0,0),V0);let F=oe(R,de+.46,ae-.27,-.33,0,0);He.add(ut(.34,.62,.07),F,Md),He.add(ut(.17,.5,.012),F.clone().multiply(oe(0,0,.04)),V0),x("trim").add(ut(.42,.7,.02),F.clone().multiply(oe(0,.02,-.045)),Ke),He.add(kl(.075,.1,10),F.clone().multiply(oe(0,.39,.01,0,0,Math.PI/2)),Md);for(let W of[1,-1])He.add(kl(.052,.4,8),oe(R+W*.19,de+.15,ae+.06,Math.PI/2-.1,0,0),jr),He.add(kl(.055,.46,8),F.clone().multiply(oe(W*.19,-.03,.035)),jr)};return B(.37),B(-.37),q0(s,v,y),Je}var ui=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},eo=(i,e,t)=>i+(e-i)*t;var Vl=[1.77,2.16],er=[-.7,-2.04],K0=1.33,bM=-1.45,J0={type:"supercar",style:"supercar",name:"Orsini Furia",L:4.8,W:2.04,H:1.13,wb:2.78,fo:1.07,wr:.355,tw:.27,yb:.105,noseH:.34,cowlZ:1.1,cowlH:.64,beltRear:.9,wsTopZ:-.08,peakZ:-.34,roofEndZ:-.66,rwBaseZ:-2.08,tailH:.96,archGap:.035,jambIn:.17,flareF:.2,flareR:.035,flareW:.03,visLock:.8,crownHood:-.03,crownDeck:0,crownRoof:.05,tumble:.9,barrel:0,tipF:.48,tipR:.8,noseR:.9,tailR:.36,noseRoll:.3,noseDrop:.92,noseBulge:.03,tailBulge:.01,bPillarZ:-.42,sideGlassRear:-.62,doors:2,rim:"alloy",spokes:0,rimK:.8,mass:1480,fixedColor:14,seats:2,wheelF:{wr:.345,tw:.255,rimK:.8},wheelR:{wr:.365,tw:.335,rimK:.81},beam:{intensity:1500,angle:.44,penumbra:1,pitch:-.065},capHoles:{front:{q:[1/7,6/7],y:[.18,.32]},rear:{q:[0,1],y:[.27,.62]}},capHole(i,e,t){let n=i>0?this.capHoles.front:this.capHoles.rear,s=Math.abs(e);return s>n.q[0]&&s<n.q[1]&&t>n.y[0]&&t<n.y[1]},doorHinge:"up",bay:er,critZ:[-.66,-.74,Vl[0],Vl[1],er[0],er[1]],gaps:[{z:K0-.415-.11},{z:-.42},{z:2.01,top:!0,j0:3}],sideX(i,e,t){let n=.045*ui(-.7,-1.15,i)*ui(-2.3,-1.8,i)*ui(.25,.75,e),s=t*(1-.085*ui(-1,-.5,i)*ui(1,.45,i)+.012*ui(.9,1.6,i)*ui(.3,.8,e))+n,r=.22,o=i>=-.66?r*ui(.75,-.55,i):i>-.74?r*(i- -.74)/(-.66- -.74):0,a=Math.min(ui(.415,.6,Math.abs(i-K0)),ui(.415,.6,Math.abs(i-bM))),l=eo(.05,.03,a),c=eo(.012,.012,a)+o*.45,h=eo(.05,.035,a)+o;return s-(e<.348?eo(l,c,Math.pow(e/.348,.7)):e<.667?eo(c,h,(e-.348)/(.667-.348)):eo(h,0,Math.pow((e-.667)/(1-.667),.55)))},cabinIn:i=>.06+.12*ui(-.3,-1.9,i),partAt(i,e,t,n){return i>Vl[0]&&i<Vl[1]&&e>=n.jC0+n.NS-1&&e<=n.jTop+(n.hi?1:0)?n.hi?"clear":"lens":i<-.66&&i>-.74&&e>=n.jC0+Math.round(n.NS*.2)&&e<n.jC0+Math.round(n.NS*.8)||i<-.44&&i>=-.66&&e>=n.jC0+Math.round(n.NS*.3)&&e<n.jC0+Math.round(n.NS*.72)?"dark":i<er[0]&&i>er[1]&&e>=n.jTop?e>=n.jTop+Math.ceil(n.NT*.25)?null:"roof":i<er[0]&&t==="glass"||i<this.cowlZ-.05&&i>er[0]-.02&&e>=n.jRail&&t==="paint"?"roof":t}};function wd(i,e=2){let t=new _t,n=i?z0(i,e):Y0(J0,2),s={glass:{name:"Glass",transparent:!0,opacity:.39,depthWrite:!1,color:4743289,metalness:.32,roughness:.18},trim:{color:1711396,roughness:.52},dark:{color:592913},paint:{name:"Paint",metalness:.43,roughness:.23},tint:{name:"Glass",color:1451316,metalness:.55,roughness:.15},carbon:{color:2302761,metalness:.32,roughness:.38},metal:{metalness:.75,roughness:.29},lamp_tail:{emissive:16717312,color:12259584},lamp_brake:{name:"LED_Red",color:13830400,emissive:16715776,emissiveIntensity:.35},lamp_ind:{color:16748800},lamp_drl:{emissive:14939903}},r=new Map;function o(c,h,u){h?.tris&&(r.has(u)||r.set(u,new bt({vertexColors:!0,side:Xt,...s[u]})),c.add(new wt(h.build(),r.get(u))))}let a={};if(e===2)for(let c of["L","R"]){let h=new _t,u=n.anchors.door;h.name="Door"+c,h.position.set((c==="L"?1:-1)*Math.abs(u.xHinge),u.yHinge??0,u.zHinge),t.add(h),a["d"+c]=h}let l=new Map;for(let{parts:c}of[n,...n.extras??[]])for(let[h,u]of c.map){let f=h.split(":").pop();if(f==="decal")continue;let d=a[h.split(":")[0]];if(d&&u.tris){o(d,u,f),d.children.at(-1).position.copy(d.position).multiplyScalar(-1);continue}l.has(f)||l.set(f,new Ei),l.get(f).merge(u)}for(let[c,h]of l)o(t,h,c);for(let{x:c,z:h,r:u,front:f}of n.anchors.wheels){let d=new _t;d.name="Wheel_"+(f?"F":"R")+(c>0?"L":"R"),d.position.set(c,u??i.wr,h);let p=new _t;c<0&&(p.rotation.y=Math.PI);let x=f?n.wheel:n.wheelR??n.wheel;o(p,x.tyre,"matte"),o(p,x.rim,"metal"),d.add(p),t.add(d);let g=new _t;g.position.copy(d.position),g.rotation.y=p.rotation.y,o(g,x.fixed,"paint"),t.add(g)}return t}var Gl=new Map,SM=new rs,wM=["Wheel_FL","Wheel_FR","Wheel_RL","Wheel_RR"];function EM(i){return new Promise((e,t)=>{let n=document.createElement("script");n.src=new URL("./assets/"+i+".asset.js",document.baseURI),n.onload=()=>{n.remove();let s=globalThis.roadcraftVehicleBytes?.[i];if(!s){t(new Error("Missing vehicle asset"));return}delete globalThis.roadcraftVehicleBytes[i];let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);SM.parse(o.buffer,"",a=>e(a.scene),t)},n.onerror=()=>{n.remove(),t(new Error("Vehicle asset unavailable"))},document.head.append(n)})}function $0(i){return Gl.has(i)||Gl.set(i,(i==="furia"||pn[i].body?Promise.resolve().then(()=>wd(pn[i].body)):EM(i)).catch(e=>{throw Gl.delete(i),e})),Gl.get(i)}function j0(i,e){return Ed(i,e,wd(pn[e].body,1),null)}function TM(i){let e=document.createElement("canvas");e.width=64,e.height=80;let t=e.getContext("2d");t.scale(32,40);let n=t.createRadialGradient(1,1,.31,1,1,.99);n.addColorStop(0,"rgba(12,18,23,.55)"),n.addColorStop(.55,"rgba(12,18,23,.31)"),n.addColorStop(1,"rgba(12,18,23,0)"),t.fillStyle=n,t.fillRect(0,0,2,2);let s=new Pn(e),r=new en({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),o=new Yt(i.width*1.5,i.length*1.23),a=new wt(o,r);return a.rotation.x=-Math.PI/2,a.position.y=.013,{mesh:a,resources:[s,r,o]}}function Ed(i,e,t,n){let s=pn[e],r=t.clone(!0),o=new P,a=new P,l=new wn().setFromObject(r);l.getSize(o),l.getCenter(a);let c=r.getObjectByName("Steering_Wheel"),h=new _t,u=new _t;u.rotation.y=Math.PI,u.scale.set(s.width/o.x,s.height/o.y,s.length/o.z);let f=new _t;f.position.set(-a.x,-l.min.y,-a.z),u.add(f),h.add(u);let d=new _t;d.position.y=.48,r.position.y=-.48,d.add(r),f.add(d);let p=wM.map((w,b)=>{let A=r.getObjectByName(w);if(!A)throw new Error("Missing steering rig part "+w);let I=new _t;return I.position.copy(A.position),A.position.set(0,0,0),f.add(I),I.add(A),{hinge:I,wheel:A,front:b<2,radius:Math.max(.22,I.position.y*u.scale.y)}}),x=new Map,g=[],m=w=>{if(!x.has(w)){let b=w.clone();w.name.startsWith("Paint")?(b.color.set(s.color),b.envMap=n,b.envMapIntensity=1.32):/^Glass/.test(w.name)?(b.envMap=n,b.envMapIntensity=1.34,b.roughness=Math.max(.12,b.roughness)):w.name==="LED_Red"&&b.emissive&&g.push({material:b,normal:b.emissiveIntensity}),x.set(w,b)}return x.get(w)};h.traverse(w=>{w.isMesh&&(w.material=Array.isArray(w.material)?w.material.map(m):m(w.material),w.castShadow=!w.material.transparent,w.receiveShadow=!0)});let v=[r.getObjectByName("DoorL"),r.getObjectByName("DoorR")],y=[];if(!v[0]&&!s.body&&e!=="furia")for(let w of[-1,1]){let b=new _t;b.position.set(w*s.width*.448,.32,-.88),h.add(b),v[w<0?0:1]=b;for(let[A,I,M]of[[.32,.64,s.color],[.65+(s.height-1.12)/2,s.height-1.12,2308165],[s.height-.43,.06,s.color]]){let S=new wt(new Jt(.07,I,1.24),new bt({color:M,roughness:.34,metalness:.45}));S.position.set(0,A,.62),b.add(S),y.push(S)}}let _=TM(s);return h.add(_.mesh),i.add(h),{group:h,openDoor(w,b){v.forEach((A,I)=>{if(!A)return;let M=I===0?-1:1,S=b===M?w:0;A.rotation.y=M*S*1.05,y.length&&(A.visible=S>.01)})},destroy(){for(let w of y)w.geometry.dispose(),w.material.dispose();i.remove(h);for(let w of x.values())w.dispose();for(let w of _.resources)w.dispose()},reset(){d.rotation.set(0,0,0);for(let{hinge:w,wheel:b}of p)w.rotation.y=0,b.rotation.x=0;c&&(c.rotation.z=0)},move(w,b,A,I,M,S,N,U=0,H=0){h.position.set(w,.013+H,b),h.rotation.y=-A;let Y=1-Math.exp(-N*7);d.rotation.x=vn.lerp(d.rotation.x,U*-.0033,Y),d.rotation.z=vn.lerp(d.rotation.z,M*Math.min(Math.abs(I)/7,1)*-.13,Y);for(let{hinge:$,wheel:ee,front:pe,radius:J}of p)$.rotation.y=pe?-M:0,ee.rotation.x+=I*N/J;c&&(c.rotation.z=-.83*M);for(let $ of g)$.material.emissiveIntensity=S?Math.max(2.1,$.normal*2.2):$.normal}}}function Td(i,e,t=0){return{x:i.x+e*Math.cos(i.angle)+t*Math.sin(i.angle),z:i.z+e*Math.sin(i.angle)-t*Math.cos(i.angle)}}function Q0(i,e,t,n,s){let r=i-t.x,o=e-t.z;return Math.abs(r*Math.cos(t.angle)+o*Math.sin(t.angle))<n/2+.29&&Math.abs(r*Math.sin(t.angle)-o*Math.cos(t.angle))<s/2+.29}function Ad(i,e,t){if(i.world.expressway){let n=os(e,t);if(n.distance<2||n.distance>fn-2||Math.abs(n.offset)<Ks+.34||Math.abs(n.offset)>as-.34)return!1}else{let n=i.world.bounds;if(e<n.left+.3||e>n.right-.3||t<n.top+.3||t>n.bottom-.3)return!1;for(let s of i.solids)if(Math.abs(s.x-e)<(s.radius??s.halfW)+.3&&Math.abs(s.z-t)<(s.radius??s.halfD)+.3)return!1}return!Q0(e,t,i.car,i.vehicle.width,i.vehicle.length)&&!i.traffic.some(n=>n.enabled&&Q0(e,t,n,2.15,5.4))}var Wl=class{constructor(e){this.sim=e,this.outside=!1,this.step=0,this.stride=0,this.door=0,this.side=-1,this.yaw=e.car.angle,this.pitch=0,this.facing=this.yaw,this.transition=null}get distance(){return Math.hypot(this.x-this.sim.car.x,this.z-this.sim.car.z)}placeBeside(){for(let e of[-1,1]){let t=Td(this.sim.car,e*(this.sim.vehicle.width/2+.8),-.35);if(Ad(this.sim,t.x,t.z))return Object.assign(this,t,{side:e,outside:!0,facing:this.sim.car.angle,yaw:this.sim.car.angle,pitch:0}),!0}return!1}toggle(){let{car:e,vehicle:t,state:n,notify:s}=this.sim;if(n!=="running"||this.transition)return;let r=this.outside;if(r){let o=this.x-e.x,a=this.z-e.z;this.side=o*Math.cos(e.angle)+a*Math.sin(e.angle)>0?1:-1;let l=Td(e,this.side*t.width/2);if(Math.hypot(this.x-l.x,this.z-l.z)>2.1)return s("Walk closer to a front door")}else{if(Math.abs(e.speed)>.25)return s("Stop the car before getting out");if(!this.placeBeside())return s("No room to get out");this.outside=!1}Object.assign(e,{speed:0,slip:0,steer:0,acceleration:0}),this.sim.gear="N",this.sim.rpm=0,this.transition={entering:r,time:0,x:this.x,z:this.z},this.sim.effect("car_door_open")}update(e,t){let n=this.sim,s=this.transition;if(s){let d=s.time,p=s.time+=e;this.door=rn(Math.min(p/.35,(1.24-p)/.35),0,1);let x=rn((p-.34)/.54,0,1),g=s.entering?x:1-x,m=Td(n.car,this.side*.37);this.x=s.x+(m.x-s.x)*g,this.z=s.z+(m.z-s.z)*g,this.facing=n.car.angle-this.side*1.35,this.stride=Math.sin(g*Math.PI),this.outside=g<.63,d<1.16&&p>=1.16&&n.effect("car_door_close"),s.entering&&d<1.5&&p>=1.5&&n.effect("engine_start"),p>=(s.entering?2.27:1.25)&&(this.transition=null,this.outside=!s.entering,this.stride=0,this.facing=n.car.angle,n.rpm=s.entering?850:0);return}n.rpm=0;let r=+!!t.accelerate-+!!t.brake,o=+!!t.right-+!!t.left,a=e*(t.run?3.95:1.65)/Math.max(1,Math.hypot(r,o)),l=a*(Math.sin(this.yaw)*r+Math.cos(this.yaw)*o),c=a*(-Math.cos(this.yaw)*r+Math.sin(this.yaw)*o),h=this.x,u=this.z;l&&Ad(n,h+l,u)&&(this.x+=l),c&&Ad(n,this.x,u+c)&&(this.z+=c);let f=Math.hypot(this.x-h,this.z-u);this.moving=f>1e-4,this.running=this.moving&&t.run,f&&(this.facing=Math.atan2(this.x-h,u-this.z)),this.step+=f*4.4,this.stride=f?Math.sin(this.step):0}};function em(i,e){let t=e.map(n=>({x:n.x,z:n.z+n.offset,c:n}));if(i.expressway)return t;for(let n=i.west;n<=i.lastStreet;n+=Vt)for(let s of[-1,1]){let r=n+s*7.73;if(!(r<=i.west||r>=i.lastStreet))for(let o=i.north;o<i.south;o+=Vt)t.push({x:r,z:o,base:o+12,phase:Math.abs(o*.39+r*.83)+(s>0?35:2)})}return t}function Xl(i,e){let{car:t,world:n,seconds:s,vehicle:r}=i,o=Math.sin(t.angle),a=Math.cos(t.angle),l=i.nearby;l.length=0;for(let c of i.people){if(c.hit){let m=c.hit,v=s-m.start,y=Math.min(1,v/m.duration),_=rn((v-m.duration-.75)/.85,0,1),w=m.distance*(2*y-y*y),b=m.x+m.dx*w,A=m.z+m.dz*w;c.x=b,c.z=A,c.lift=4*y*(1-y)*m.height,c.fall=Math.min(1,y*2)*(1-_),c.stride=0,_===1&&(c.hit=null,c.returning=!0)}else{let m=(s*1.25+c.phase)%68,v=c.c?.x??c.homeX??c.x,y=c.c?c.c.z+c.c.offset:c.base+Math.min(m,68-m),_=Math.hypot(v-c.x,y-c.z);if(c.returning&&_>.1){c.heading=Math.atan2(v-c.x,y-c.z);let w=Math.min(1,e*2.8/_);c.x+=(v-c.x)*w,c.z+=(y-c.z)*w,c.stride=Math.sin(s*9)}else c.returning=!1,c.x=v,c.z=y,c.heading=(c.c?c.c.direction<0:m>=34)?Math.PI:0,c.stride=c.c?Math.abs(c.c.offset)<8?Math.sin(c.c.offset*4.8):0:Math.sin(m*4.8)}let h=c.x-t.x,u=c.z-t.z,f=i.driver.outside?i.driver:t;if(c.distance=(c.x-f.x)**2+(c.z-f.z)**2,c.distance>5476||(l.push(c),c.y=ls(n,c.x,c.z)+.01,!e||c.hit||c.distance>14||Math.abs(t.speed)<.35))continue;let d=(h*o-u*a)*Math.sign(t.speed),p=h*a+u*o;if(d<-.3||d>r.length/2+.27||Math.abs(p)>r.width/2+.25)continue;let x=rn(Math.abs(t.speed)/24,0,1),g=t.angle+(t.speed<0?Math.PI:0)+Math.sign(p||1)*Math.sign(t.speed)*.43;c.homeX??(c.homeX=c.x),c.heading=Math.PI-g,c.hit={start:s,x:c.x,z:c.z,dx:Math.sin(g),dz:-Math.cos(g),height:.22+x*1.35,distance:1.8+x*6,duration:.46+x*.63},t.speed*=.57,t.slip*=.45,i.impact=.22+x*.65,i.notify("Pedestrian contact","alert","crash")}l.sort((c,h)=>c.distance-h.distance)}var tm=Object.keys(Vi),wa=3.45,Ea=-6,Cd=Ea+wa*Math.PI/2,AM=[[-10.25,1,174,20],[-3.05,1,249,18],[-6.65,1,68,16],[10.25,-1,246,23],[6.65,-1,324,19],[3.05,-1,418,22],[-6.65,1,427,21],[-10.25,1,576,18],[6.65,-1,680,20],[-3.05,1,804,23],[10.25,-1,923,22],[-6.65,1,1070,18],[3.05,-1,1231,20],[-10.25,1,1392,19]],RM=[["z",2.55,-1,-108,9.4],["z",2.55,-1,82,8.7],["z",-2.55,1,-17,8],["z",-2.55,1,-117,10.8],["z",-2.55,1,-206,8.6],["x",2.55,1,-11,7.6],["x",-2.55,-1,-25,8.7],["x",-55.45,1,70,9.3],["x",-60.55,-1,-30,7.5],["x",-113.45,1,-43,9.8],["z",55.45,1,-41,7.9],["z",-55.45,-1,-17,8.7],["z",60.55,-1,55,9.8],["x",-171.45,1,-6,9.9]];function nm(i){if(i.harborTurn&&i.along>Ea){let e=Math.min(Math.PI/2,(i.along-Ea)/wa);i.x=Ea+wa*Math.sin(e),i.z=i.lane+wa*(1-Math.cos(e))+Math.max(0,i.along-Cd),i.angle=Math.PI/2+e,i.southbound=i.along>=Cd;return}i.angle=i.initialAngle,i.southbound=!1,i.x=i.axis==="z"?i.lane:i.along,i.z=i.axis==="x"?i.lane:i.along}function CM(i,e,t,n,s,r){let o=Math.sin(t),a=Math.cos(t),l=r.width*.46,c=r.length/2-l;for(let h of[-1,1]){let u=i+h*c*o,f=e-h*c*a;if(u-l<s.left||u+l>s.right||f-l<s.top||f+l>s.bottom)return"District boundary";for(let d of n){if(d.radius){if(h===1)continue;let p=d.x-i,x=d.z-e;if(Math.abs(p)>4||Math.abs(x)>4)continue;let g=Math.max(0,Math.abs(p*a+x*o)-r.width/2),m=Math.max(0,Math.abs(p*o-x*a)-r.length/2);if(g*g+m*m<d.radius**2)return"Tree contact";continue}if(Math.abs(u-d.x)<d.halfW+l&&Math.abs(f-d.z)<d.halfD+l)return"Hit an obstacle"}}return""}function IM(i,e,t,n){let s=n.width*.46,r=n.length/2-s;for(let o of[-1,1]){let a=os(i+o*r*Math.sin(t),e-o*r*Math.cos(t));if(a.distance<2.2||a.distance>fn-2.2)return"End of the mapped segment";if(Math.abs(a.offset)-s<Ks)return"Median barrier";if(Math.abs(a.offset)+s>as)return"Guardrail contact"}return""}function Rd(i,e,t,n=Vi[e.id]){let s=e.x-i.x,r=e.z-i.z;if(Math.abs(s)>6||Math.abs(r)>6)return!1;let o=Math.sin(i.angle),a=Math.cos(i.angle),l=Math.sin(e.angle),c=Math.cos(e.angle),h=Math.abs(o*l+a*c),u=Math.abs(o*c-a*l);return Math.abs(s*o-r*a)*2<t.length+n.length*h+n.width*u&&Math.abs(s*a+r*o)*2<t.width+n.width*h+n.length*u&&Math.abs(s*l-r*c)*2<n.length+t.length*h+t.width*u&&Math.abs(s*c+r*l)*2<n.width+t.width*h+t.length*u}function PM(i,e,t){let n=Math.abs(Math.sin(i.angle)),s=Math.abs(Math.cos(i.angle)),r=(e.width*s+e.length*n)/2,o=(e.length*s+e.width*n)/2;return s>.964&&Math.abs(i.x-t.x)+r<t.width/2&&Math.abs(i.z-t.z)+o<t.length/2}var ql=class{constructor(e,t,n=()=>{}){this.effect=n,this.solids=e,this.notify=t,this.car={},this.traffic=RM.map(([s,r,o,a,l],c)=>({axis:s,lane:r,direction:o,start:a,cruise:l,id:tm[c%tm.length],initialAngle:s==="z"?o<0?0:Math.PI:o*Math.PI/2})),this.reset("drive","checkpoint","downtown","hatch")}reset(e=this.mode,t=e===this.mode?this.missionId:Cl[e][0],n=this.worldId,s=this.vehicleId){if(this.mode=e,this.missionId=t,this.worldId=n,this.world=Gi[n],this.vehicleId=s,this.vehicle=pn[s],this.top=this.vehicle.top,this.impact=0,this.crossings=[],!this.world.expressway)for(let r=this.world.west+2*Vt;r<=this.world.lastStreet;r+=2*Vt)for(let o=this.world.north+Vt;o<this.world.south;o+=Vt)this.crossings.push({x:r-8,z:o,phase:Math.abs(r*3+o*7)%19,offset:-8,active:!1});if(this.barriers=[],e==="free"&&!this.world.expressway)for(let r=this.world.west;r<=this.world.lastStreet;r+=Vt)for(let o=this.world.north+Vt/2;o<this.world.south;o+=Vt)this.barriers.push({x:r+4.94,z:o,hit:1/0,push:0});this.mission=Il(n,e,t),this.state="ready",this.seconds=0,this.health=3,this.checkpoint=0,this.parkingTime=0,this.inBay=!1,this.reversedIntoBay=!1,this.meters=0,this.cooldown=0,this.gear="N",this.rpm=850,this.braking=!1,this.reverseDelay=0,Object.assign(this.car,this.mission.spawn,{speed:0,slip:0,steer:0,acceleration:0}),this.driver=new Wl(this),this.people=em(this.world,this.crossings),this.nearby=[],Xl(this,0);for(let[r,o]of this.traffic.entries()){if(this.world.expressway){let[l,c,h,u]=AM[r];Object.assign(o,{enabled:!0,highwayLane:l,flow:c,progress:h,highwayCruise:u,speed:u}),this.placeHighwayDriver(o);continue}let a=!!this.world.coastline;o.harborTurn=a&&o.axis==="x"&&o.direction>0,o.enabled=!a||o.harborTurn||o.axis==="z"&&o.lane<this.world.bounds.right,o.along=o.harborTurn&&o.start>Ea?this.world.bounds.left+16:o.start,o.speed=o.cruise,nm(o)}}play(){(this.state==="ready"||this.state==="paused")&&(this.state="running")}pause(){this.state==="running"&&(this.state="paused")}target(){return this.mission.gates?.[this.checkpoint]??this.mission.bay??null}placeHighwayDriver(e){let{x:t,z:n,angle:s}=Nn(e.progress,e.highwayLane);Object.assign(e,{x:t,z:n,angle:e.flow>0?s:s+Math.PI})}moveHighwayTraffic(e){let t=os(this.car.x,this.car.z),n=this.driver.outside&&os(this.driver.x,this.driver.z);for(let s of this.traffic){let r=s.highwayCruise;if(n&&Math.abs(n.offset-s.highwayLane)<1.55){let a=(n.distance-s.progress)*s.flow;a>0&&(r=Math.min(r,Math.max(0,(a-4.5)*1.1)))}let o=(t.distance-s.progress)*s.flow;Math.abs(t.offset-s.highwayLane)<1.92&&o>-2&&o<32&&(r=Math.min(r,Math.max(0,(o-6)*1.05)));for(let a of this.traffic){if(a===s||a.highwayLane!==s.highwayLane)continue;let l=(a.progress-s.progress)*s.flow;l>0&&l<31&&(r=Math.min(r,Math.max(0,(l-7)*1.1)))}s.speed=ma(s.speed,r,1-Math.exp(-e*(r<s.speed?4.8:1.9))),s.progress+=s.speed*e*s.flow,s.progress<0&&(s.progress+=fn),s.progress>fn&&(s.progress-=fn),this.placeHighwayDriver(s)}}moveTraffic(e){if(this.world.expressway){this.moveHighwayTraffic(e);return}for(let t of this.crossings){let n=(this.seconds+t.phase)%32,s=n%16,r=n<16?1:-1;t.active=s>=2&&s<15,t.offset=r*(rn((s-3)*1.5,0,16)-8),t.direction=r}for(let t of this.traffic){if(!t.enabled)continue;let n=t.cruise,s=t.axis==="z"||t.southbound;if(!s)for(let d of this.crossings){if(!d.active||Math.abs(t.z-d.z)>4)continue;let p=(d.x-t.x)*t.direction;p>0&&p<18&&(n=Math.min(n,Math.max(0,(p-Vi[t.id].length/2-1.6)*1.45)))}if(this.driver.outside){let d=this.driver.x-t.x,p=this.driver.z-t.z,x=d*Math.sin(t.angle)-p*Math.cos(t.angle);x>0&&Math.abs(d*Math.cos(t.angle)+p*Math.sin(t.angle))<1.5&&(n=Math.min(n,Math.max(0,(x-3.4)*1.3)))}let r=s?this.car.z:this.car.x,o=s?this.car.x:this.car.z,a=s?t.z:t.x,l=s?t.x:t.z,c=(r-a)*t.direction;Math.abs(o-l)<1.88&&c>-2.2&&c<15&&(n=Math.min(n,Math.max(0,(c-(this.vehicle.length+Vi[t.id].length)/2-.8)*1.14)));for(let d of this.traffic){if(d===t||!d.enabled||d.direction!==t.direction||(d.axis==="z"||d.southbound)!==s||Math.abs((s?d.x:d.z)-l)>1)continue;let p=((s?d.z:d.x)-a)*t.direction;p>0&&p<15&&(n=Math.min(n,Math.max(0,(p-(Vi[t.id].length+Vi[d.id].length)/2-.85)*1.12)))}t.speed=ma(t.speed,n,1-Math.exp(-e*(n<t.speed?5.5:2))),t.along+=t.speed*e*t.direction;let{bounds:h}=this.world,u=t.axis==="z"?h.top:h.left,f=t.harborTurn?h.bottom-t.lane-wa+Cd:t.axis==="z"?h.bottom:h.right;t.along>f+8&&(t.along=u-8),t.along<u-8&&(t.along=f+8),nm(t)}}collide(e,t){if(this.car.speed*=t>4?-.23:0,this.car.slip*=-.18,!(this.cooldown>0||t<.9))if(this.impact=Math.min(1,t/24),this.cooldown=1.35,this.mode!=="free"&&this.health--,!this.health)this.state="failed",this.notify("Car too damaged. Try again.","alert","crash");else{let n=this.mode==="free"?e:e+" \xB7 "+this.health+" condition left";this.notify(n,"alert","crash")}}update(e,t){if(this.state!=="running"||e<=0)return;if(this.seconds+=e,this.mission.limit&&this.seconds>=this.mission.limit){this.seconds=this.mission.limit,this.state="failed",this.car.speed=0,this.gear="N",this.notify("Time ran out. Try again.","alert","crash");return}this.cooldown=Math.max(0,this.cooldown-e),this.impact*=Math.exp(-e*6),this.moveTraffic(e);let{car:n}=this,s=this.vehicle;if(this.driver.outside||this.driver.transition){this.driver.update(e,t),Xl(this,e);return}let r=n.speed,o=!this.world.expressway&&id(n.x,n.z)>Js?8:this.top/3.6,{accelerate:a,brake:l,hardBrake:c,left:h,right:u}=t;this.braking=c||l&&n.speed>.25||a&&n.speed<-.25;let f=Math.abs(n.speed),d=(18+.36*f)*(.85+.015*s.grip);if(l||(this.reverseDelay=0),c)n.speed=Math.sign(n.speed)*Math.max(0,f-d*1.65*e),n.slip*=Math.exp(-14*e);else if(l)n.speed>0?(n.speed=Math.max(0,n.speed-d*e),this.reverseDelay=.38):this.reverseDelay>0||a?this.reverseDelay-=e:n.speed=Math.max(-6.2,n.speed-3.7*e);else if(a&&!l){let H=n.speed<-.3?12:8.6*s.power*(1-.63*rn(n.speed/o,0,1));n.speed+=H*e,n.speed>o&&(n.speed=Math.max(o,n.speed-11*e))}else{let H=Math.min(Math.abs(n.speed),e*(1.85+.19*f));n.speed-=Math.sign(n.speed)*H}let p=rn((t.wheel||0)+Number(u)-Number(h),-1,1),x=s.agility*Math.min(.58,Math.atan(32*s.wheelbase/Math.max(1,f*f)));n.steer=ma(n.steer,p*x,1-Math.exp(-e*(p?10:16))),this.gear=n.speed<-.14?"R":n.speed>.14||a?"D":"N";let g=Math.abs(n.speed),m=Math.min(1.85,24/Math.max(1,g)),v=rn(n.speed*Math.tan(n.steer)/s.wheelbase,-m,m),y=n.angle+v*e,_=c?2.1:o===8?5:s.grip;n.slip=(n.slip-n.speed*v*e)*Math.exp(-_*e);let w=n.x+(Math.sin(y)*n.speed+Math.cos(y)*n.slip)*e,b=n.z+(-Math.cos(y)*n.speed+Math.sin(y)*n.slip)*e,A=this.world.expressway?IM(w,b,y,s):CM(w,b,y,this.solids,this.world.bounds,s),I={x:w,z:b,angle:y},M=this.traffic.find(H=>{if(!H.enabled||!Rd(I,H,s))return!1;if(!Rd(n,H,s))return!0;let Y=Math.hypot(n.x-H.x,n.z-H.z);return Math.hypot(w-H.x,b-H.z)<=Y});if(A||M)this.collide(A||"Traffic collision",Math.hypot(n.speed-(M?M.speed*Math.cos(M.angle-y):0),n.slip-(M?M.speed*Math.sin(M.angle-y):0)));else{for(let H of this.barriers)H.hit!==1/0||Math.abs(H.x-w)>4||Math.abs(H.z-b)>4||Rd(I,{x:H.x,z:H.z,angle:Math.PI/2},s,{length:1.95,width:.28})&&(H.hit=this.seconds,H.push=rn(-Math.cos(y)*n.speed*.33,-9,9),n.speed*=.84,this.impact=Math.min(.65,Math.abs(n.speed)/32),this.notify("Barrier smashed","success","crash"));this.meters+=Math.hypot(n.x-w,n.z-b),n.x=w,n.z=b,n.angle=y}Xl(this,e),n.acceleration=rn((n.speed-r)/e,-22,12);let S=Math.abs(n.speed),N=S<5.9?655:S<11.6?403:S<18.2?271:S<26?208:S<38?137:S<52?99:67,U=rn(850+S*N+(a?350:0),850,6400);if(this.rpm=ma(this.rpm,U,1-Math.exp(-e*8)),this.state==="running"){if(this.mission.gates){let{x:H,z:Y,axis:$,angle:ee,spread:pe=6.15,instruction:J}=this.target(),ve=n.x-H,Ie=n.z-Y,De=ee!==void 0?ve*Math.sin(ee)-Ie*Math.cos(ee):$==="x"?ve:Ie,qe=ee!==void 0?ve*Math.cos(ee)+Ie*Math.sin(ee):$==="x"?Ie:ve;Math.abs(De)<2&&Math.abs(qe)<pe&&(this.checkpoint++,this.checkpoint===this.mission.gates.length?this.complete("Route complete"):this.notify(J||"Checkpoint cleared","success","checkpoint"))}else if(this.mission.bay){let{bay:H}=this.mission,Y=PM(n,s,H);Y?n.speed<-.3&&(this.reversedIntoBay=!0):this.reversedIntoBay=!1,this.inBay=Y&&(!H.reverse||this.reversedIntoBay)&&Math.abs(n.speed)<.52,this.parkingTime=this.inBay?this.parkingTime+e:0,this.parkingTime>=1.25&&this.complete("Parked successfully")}}}complete(e){this.state="complete",this.car.speed=0,this.gear="N",this.notify(e,"success","complete")}};var An=i=>document.getElementById(i),Ae=Object.fromEntries(["announcement","banner","camera","camera-label","exit-fullscreen","fullscreen","gear","health","health-label","map","map-credit","map-heading","mission","mission-description","mission-name","mission-picker","mission-status","progress","render-error","restart","route-label","route-value","rpm","scene","sound","sound-label","speed","start","target-arrow","target-distance","target-info","time","timer-label","vehicle","view-pause","viewport","world"].map(i=>[i.replace(/-([a-z])/g,(e,t)=>t.toUpperCase()),An(i)])),im=Array.from(document.querySelectorAll("[data-mode]")),sm=Array.from(document.querySelectorAll("[data-input]")),Id=["Chase view","Hood view","Overhead view"],Pd={ArrowUp:"accelerate",KeyW:"accelerate",ArrowDown:"brake",KeyS:"brake",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"hardBrake"},rm=window.matchMedia("(prefers-reduced-motion: reduce)"),Zl=window.matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch-primary",Zl);document.body.classList.toggle("touch-enabled",Zl||navigator.maxTouchPoints>0);function LM(i,e){let{width:t,height:n}=i.canvas,s=t*.5,r=n*.61,o=1.4,a=e.driver.outside?{...e.driver,angle:e.driver.yaw}:e.car;if(i.clearRect(0,0,t,n),i.save(),i.translate(s-a.x*o,r-a.z*o),i.scale(o,o),e.world.coastline&&(i.fillStyle="#355e69",i.fillRect(e.world.coastline,-700,350,1200)),i.strokeStyle="#65796a",i.beginPath(),e.world.expressway){let{distance:c}=os(a.x,a.z);i.lineWidth=9.5;for(let h of[-1,1]){let u=Math.max(0,c-95),f=Math.min(fn,c+95),d=Nn(u,h*6.65);i.moveTo(d.x,d.z);for(let p=u+6;p<=f;p+=6){let x=Nn(p,h*6.65);i.lineTo(x.x,x.z)}}}else{i.lineWidth=8;for(let c=e.world.west;c<=e.world.lastStreet;c+=Vt)i.moveTo(c,e.world.north),i.lineTo(c,e.world.south);for(let c=e.world.north;c<=e.world.south;c+=Vt)i.moveTo(e.world.west,c),i.lineTo(e.world.lastStreet,c)}i.stroke();let l=e.driver.outside?e.car:e.target();if(l){let c=Math.hypot(l.x-a.x,l.z-a.z),h=a.x+(l.x-a.x)*Math.min(1,66/c),u=a.z+(l.z-a.z)*Math.min(1,66/c);i.strokeStyle="#afd77c",i.lineWidth=1.4,i.setLineDash([3,3]),i.beginPath(),i.moveTo(a.x,a.z),i.lineTo(h,u),i.stroke(),i.setLineDash([]),i.fillStyle="#d3ef87",i.beginPath(),i.arc(h,u,3.5,0,Math.PI*2),i.fill()}i.fillStyle="#a8b4aa";for(let c of e.traffic)c.enabled&&i.fillRect(c.x-1.2,c.z-1.2,2.4,2.4);i.translate(a.x,a.z),i.rotate(a.angle),i.fillStyle="#fbfff0",i.strokeStyle="#192b23",i.lineWidth=1.3,i.beginPath(),i.moveTo(0,-7),i.lineTo(4.3,4.2),i.lineTo(0,2.9),i.lineTo(-4.3,4.2),i.closePath(),i.stroke(),i.fill(),i.restore()}function DM(){let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!e)throw new Error("WebGL 2 unavailable");_0();let t=new wl({canvas:i,context:e});t.setPixelRatio(Math.min(window.devicePixelRatio,1.65)),t.shadowMap.enabled=!0,t.shadowMap.type=oa,t.toneMapping=Nc,t.toneMappingExposure=1.02,Ae.scene.append(i);let n=new Ao,s=new Qt(54,1,.09,330),r=!0,o=v0(()=>{r=!0}),a=x0(n,o,()=>{r=!0}),l=hd(n,Gi.downtown,o),c=A0(n),h=y0(t,n),u=xd(n,"hatch",pn.hatch.color,h.texture),f=0,d={drive:"checkpoint",park:"park",free:"free"},p=Ld(),x=Dd(An("wheel")),g=An("menu"),m=An("volume"),v=An("show-fps"),y=An("show-map"),_=An("layout"),w=!0;try{let k=JSON.parse(localStorage.getItem("roadcraft.settings")||"{}");[..._.options].some(se=>se.value===k.layout)&&(_.value=k.layout),w=k.sound??!0,y.checked=k.map??!1,v.checked=k.fps??!0,m.value=k.volume??80}catch{}function b(){Ae.sound.setAttribute("aria-pressed",String(w)),Ae.soundLabel.textContent=w?"Sound on":"Sound off",An("level").textContent=m.value+"%",Ae.viewport.dataset.layout=_.value,p.configure(w,m.valueAsNumber/100),An("fps").hidden=!v.checked,Ae.map.parentElement.hidden=!y.checked;try{localStorage.setItem("roadcraft.settings",JSON.stringify({layout:_.value,sound:w,volume:m.value,map:y.checked,fps:v.checked}))}catch{}}b();for(let k of[m,y,v,_])k.oninput=b;let A=Ae.map.getContext("2d"),I=new Set,M=new Map,S={accelerate:!1,brake:!1,left:!1,right:!1,hardBrake:!1},N=new P,U=new P,H=new P,Y=0,$=!0,ee=0,pe=0,J=performance.now(),ve="",Ie=-1,De=!1,qe=0,q=new ql(l.solids,ne,k=>p.cue(k)),et=An("interact"),pt=An("center-view"),Z=null,ge=0,Ue=0;function Fe(){ge=Ue=q.driver.pitch=0,q.driver.yaw=q.driver.facing,Z=null}function Ge(){q.state!=="running"||q.driver.transition||(Me(),q.driver.toggle(),q.driver.transition&&Fe(),Je())}et.onclick=Ge,pt.onclick=Fe;function at(k,se){k*=.005,se*=.005,q.driver.outside?(q.driver.yaw+=k,q.driver.pitch=rn(q.driver.pitch+se,-.22,.78)):(ge+=k,Ue=rn(Ue+se,-.28,.85))}let ze=!1;document.addEventListener("pointerlockerror",()=>{ze=!0}),document.addEventListener("pointerlockchange",()=>{Z=null,document.pointerLockElement===i&&q.state!=="running"&&document.exitPointerLock()}),i.onpointerdown=k=>{if(!(q.state!=="running"||Z||k.button!==0)){if(k.pointerType==="mouse"&&i.requestPointerLock&&!ze){if(document.pointerLockElement===i)document.exitPointerLock();else try{i.requestPointerLock()?.catch(()=>{ze=!0})}catch{ze=!0}return}i.setPointerCapture(k.pointerId),Z={id:k.pointerId,x:k.clientX,y:k.clientY}}},document.addEventListener("mousemove",k=>{document.pointerLockElement===i&&q.state==="running"&&at(k.movementX,k.movementY)}),i.onpointermove=k=>{Z?.id===k.pointerId&&(at((k.clientX-Z.x)*1.4,k.clientY-Z.y),Z.x=k.clientX,Z.y=k.clientY)},i.onlostpointercapture=k=>{Z?.id===k.pointerId&&(Z=null)};let D=q.traffic.map(k=>j0(n,k.id));Ae.vehicle.replaceChildren(...Object.entries(pn).map(([k,se])=>new Option(se.name,k)));function fe(k){let se=++f;Ae.scene.dataset.carModel="loading",$0(k).then(me=>{if(se!==f)return;let be=Ed(n,k,me,h.texture);u.destroy(),u=be,Ae.scene.dataset.carModel=k,r=!0}).catch(me=>{se===f&&(Ae.scene.dataset.carModel="fallback",ne("Detailed car model unavailable"),console.warn(me))})}function ne(k,se="",me){Ae.banner.textContent=k,Ae.banner.dataset.tone=se,Ae.banner.hidden=!1,Ae.announcement.textContent=k,ee=performance.now()+2700,p.cue(me)}function ce(){let{clientWidth:k,clientHeight:se}=Ae.scene;!k||!se||(t.setSize(k,se,!1),s.aspect=k/se,s.fov=s.aspect<.9?59:54,s.clearViewOffset(),Zl&&s.aspect<.95&&Y===0&&s.setViewOffset(k,se,0,se*.15,k,se),s.updateProjectionMatrix(),r=!0)}function re(k,se){k.textContent!==se&&(k.textContent=se)}function Se(){let{mode:k,state:se,mission:me}=q,be=q.driver;Ae.viewport.classList.toggle("walking",be.outside),Ae.viewport.classList.toggle("switching",!!be.transition),et.hidden=se!=="running"||!!be.transition||!be.outside&&Math.abs(q.car.speed)>.25,re(et,(be.outside?"Enter car":"Exit car")+(Zl?"":"  \xB7  F")),pt.hidden=se!=="running"||!(ge||Ue||be.pitch||be.outside&&Math.abs(be.yaw-be.facing)>.1);let B=me.limit?Math.max(0,Math.ceil(me.limit-q.seconds)):Math.floor(q.seconds),R=Math.floor(B/60).toString().padStart(2,"0"),F=(B%60).toString().padStart(2,"0");if(re(Ae.time,R+":"+F),Ae.time.closest(".stats").classList.toggle("time-low",!!(me.limit&&B<=5)),Ae.rpm.value=Math.round(q.rpm/50)*50,re(Ae.speed,String(Math.round(Math.abs(q.car.speed)*3.6))),re(Ae.gear,q.gear),se!==ve){let V={ready:me.action,running:"Pause drive",paused:"Resume drive",complete:"Play again",failed:"Try again"},ie={ready:me.ready,running:"In progress",paused:"Paused",complete:"Mission complete",failed:"Mission failed"};re(Ae.start.firstElementChild,V[se]),re(Ae.start.lastElementChild,se==="running"?"\u2161":"\u2192"),re(Ae.missionStatus.lastElementChild,ie[se]),Ae.missionStatus.dataset.state=se,g.hidden=se==="running",Ae.viewport.classList.toggle("in-menu",!g.hidden),An("menu-state").textContent=se==="ready"?"MAIN MENU":ie[se].toUpperCase(),se!=="running"&&(document.pointerLockElement===i&&document.exitPointerLock(),Me(),g.scrollTop=0,p.update(q)),Ae.restart.hidden=se==="ready",Ae.viewPause.hidden=se!=="running",ve=se}if(k!=="free"){let V=q.health+" of 3 condition";Ae.health.getAttribute("aria-label")!==V&&(Ae.health.setAttribute("aria-label",V),Array.from(Ae.health.children).forEach((ie,_e)=>ie.classList.toggle("depleted",_e>=q.health)))}k==="drive"?(Ae.progress.value=q.checkpoint,re(Ae.routeValue,q.checkpoint+" / "+me.gates.length)):k==="park"?(Ae.progress.value=rn(q.parkingTime/1.25,0,1),se==="complete"?re(Ae.routeValue,"Parked"):q.inBay?re(Ae.routeValue,"Hold still"):re(Ae.routeValue,Math.round(Math.hypot(q.car.x-me.bay.x,q.car.z-me.bay.z))+" m away")):re(Ae.routeValue,Math.floor(q.meters)+" m");let W=q.driver.outside?q.car:q.target(),z=W&&(se==="ready"||se==="running");if(Ae.targetInfo.hidden=!z,z){let V=q.driver.outside?q.driver:q.car,ie=W.x-V.x,_e=W.z-V.z;Ae.targetArrow.style.transform="rotate("+(Math.atan2(ie,-_e)-(q.driver.outside?q.driver.yaw:q.car.angle))+"rad)",re(Ae.targetDistance,Math.round(Math.hypot(ie,_e))+" m")}}function Me(){Z=null,x.reset(),I.clear(),M.clear();for(let k of sm)k.classList.remove("held");for(let k of Object.keys(S))S[k]=!1}let xe=An("limit"),Xe=new Map;function We(){q.top=xe.valueAsNumber,An("tune-value").textContent=q.top+" km/h"}xe.oninput=()=>{We(),Xe.set(q.vehicleId,q.top);try{localStorage.setItem("roadcraft.top."+q.vehicleId,xe.value)}catch{}},xe.onchange=()=>xe.blur();function C(k=q.mode,se=q.worldId,me=q.vehicleId){nd(se,k)||(k="drive"),q.reset(k,d[k],se,me),k==="free"&&q.driver.placeBeside()&&(q.rpm=0),Fe(),Me(),u.reset(),D.forEach(F=>F.reset());for(let F of im)F.setAttribute("aria-pressed",String(F.dataset.mode===k)),F.disabled=!nd(se,F.dataset.mode),F.title=F.disabled?"Parking is available in city maps":"";let{mission:be}=q;qe=ls(q.world,q.car.x,q.car.z),Ae.world.value=se,Ae.vehicle.value=me;let B=Xe.get(me);try{B??(B=Number(localStorage.getItem("roadcraft.top."+me)))}catch{}xe.value=B||q.vehicle.top,We(),Ae.mapCredit.hidden=!q.world.expressway,re(Ae.mapHeading,q.world.expressway?"ME-2":"N");let R=k!=="free";if(Ae.missionPicker.hidden=!R,Ae.missionName.classList.toggle("sr-only",R),R&&Ae.mission.replaceChildren(...Cl[k].map(F=>{let W=new Option(Il(q.worldId,k,F).name,F);return W.selected=F===q.missionId,W})),re(Ae.missionName,be.name),re(Ae.missionDescription,be.desc),re(Ae.routeLabel,be.route),re(Ae.timerLabel,be.limit?"TIME LEFT":"TIME"),re(Ae.healthLabel,k==="free"?"TRAFFIC":"CONDITION"),Ae.health.replaceChildren(),k==="free")Ae.health.classList.remove("health"),Ae.health.removeAttribute("aria-label"),Ae.health.textContent="On";else{Ae.health.classList.add("health");for(let F=0;F<3;F++)Ae.health.append(document.createElement("i"));Ae.health.removeAttribute("aria-label")}Ae.progress.hidden=k==="free",Ae.progress.parentElement.classList.toggle("unmetered",k==="free"),Ae.progress.max=be.gates?.length??1,Ae.banner.hidden=!0,Ae.announcement.textContent="",Ie=-1,h.invalidate(),ve="",$=!0,r=!0,pe=0,Se()}function E(){q.state==="running"?(q.pause(),Me()):((q.state==="complete"||q.state==="failed")&&C(),p.start(),q.state==="ready"&&!q.driver.outside&&p.cue("engine_start"),q.play()),Se()}function j(){Fe(),!q.driver.outside&&(Y=(Y+1)%Id.length,ce(),re(Ae.cameraLabel,Id[Y]),Ae.camera.setAttribute("aria-label","Change camera, "+Id[Y].toLowerCase()),$=!0,r=!0)}function le(){return document.fullscreenElement===Ae.viewport||Ae.viewport.classList.contains("fullscreen-fallback")}function de(){let k=le();Ae.fullscreen.setAttribute("aria-pressed",String(k)),Ae.exitFullscreen.hidden=!0,Ae.fullscreen.lastElementChild.textContent=k?"Exit fullscreen":"Fullscreen",document.body.classList.toggle("game-expanded",k)}async function ae(){if(le())document.fullscreenElement===Ae.viewport?await document.exitFullscreen():Ae.viewport.classList.remove("fullscreen-fallback");else try{await Ae.viewport.requestFullscreen()}catch{Ae.viewport.classList.add("fullscreen-fallback")}de()}for(let k of im)k.addEventListener("click",()=>{q.mode!==k.dataset.mode&&C(k.dataset.mode)});Ae.mission.addEventListener("change",()=>{d[q.mode]=Ae.mission.value,C()}),Ae.world.addEventListener("change",()=>{let k=Ae.world.value;if(k===q.worldId)return;l.destroy();let se=Gi[k];l=se.expressway?C0(n,se,o):hd(n,se,o),q.solids=l.solids,C(q.mode,k)}),Ae.vehicle.addEventListener("change",()=>{let k=Ae.vehicle.value;k!==q.vehicleId&&(u.destroy(),u=xd(n,pn[k].body||k==="furia"?"sedan":k,pn[k].color,h.texture),C(q.mode,q.worldId,k),fe(k))});let Je=()=>Ae.viewport.focus({preventScroll:!0});Ae.start.addEventListener("click",()=>{E(),q.state==="running"&&Je()}),Ae.viewPause.addEventListener("click",()=>{E(),Ae.start.focus({preventScroll:!0})}),Ae.restart.addEventListener("click",()=>{C(),Ae.start.focus({preventScroll:!0})}),Ae.camera.addEventListener("click",j),Ae.fullscreen.addEventListener("click",ae),Ae.exitFullscreen.addEventListener("click",async()=>{await ae(),Ae.fullscreen.focus({preventScroll:!0})}),document.addEventListener("fullscreenchange",de),Ae.sound.onclick=()=>{w=!w,b(),w&&(p.start(),p.cue("checkpoint"))},window.addEventListener("keydown",k=>{if(k.altKey||k.ctrlKey||k.metaKey)return;let se=k.target instanceof HTMLSelectElement||k.target instanceof HTMLInputElement;if(se&&(k.code.startsWith("Arrow")||k.code==="Space")||!g.hidden&&k.code!=="Escape")return;(k.code==="ShiftLeft"||k.code==="ShiftRight")&&I.add(k.code);let me=Pd[k.code];if(me){if(k.code==="Space"&&k.target instanceof HTMLButtonElement&&(q.state!=="running"||k.target.matches(":focus-visible")))return;k.preventDefault(),I.add(k.code),(me==="accelerate"||me==="brake")&&q.state==="ready"&&q.play();return}if(!(k.repeat||se)&&(k.code==="KeyF"&&Ge(),k.code==="KeyC"&&j(),k.code==="KeyR"&&(C(),E()),k.code==="Escape")){if(document.pointerLockElement===i){document.exitPointerLock();return}le()?(k.preventDefault(),ae()):(q.state==="running"||q.state==="paused")&&(k.preventDefault(),E())}}),window.addEventListener("keyup",k=>I.delete(k.code)),window.addEventListener("blur",()=>{Me(),q.pause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(Me(),q.pause(),p.update(q))});for(let k of sm){let se=k.dataset.input;k.addEventListener("pointerdown",be=>{be.preventDefault(),k.setPointerCapture(be.pointerId),M.set(be.pointerId,se),k.classList.add("held"),(se==="accelerate"||se==="brake")&&q.state==="ready"&&q.play()});let me=be=>{M.delete(be.pointerId),k.classList.toggle("held",[...M.values()].includes(se))};for(let be of["pointerup","pointercancel","lostpointercapture"])k.addEventListener(be,me)}new ResizeObserver(ce).observe(Ae.scene),i.addEventListener("webglcontextlost",k=>{k.preventDefault(),Me(),q.pause(),p.update(q),De=!0,om()}),i.addEventListener("webglcontextrestored",()=>{Ae.renderError.hidden=!0,Ae.start.disabled=!1,Ae.camera.disabled=!1,h.invalidate(),De=!1,r=!0,J=performance.now(),requestAnimationFrame(Oe)});function Ne(k){let{car:se}=q,me=q.driver,be=Math.sin(se.angle),B=-Math.cos(se.angle);if(me.outside){let W=ls(q.world,me.x,me.z),z=4.35*Math.cos(me.pitch);N.set(me.x-Math.sin(me.yaw)*z,W+2.2+3.6*Math.sin(me.pitch),me.z+Math.cos(me.yaw)*z),U.set(me.x+Math.sin(me.yaw)*1.3,W+1,me.z-Math.cos(me.yaw)*1.3)}else if(ge||Ue){let W=se.angle+ge,z=6.7*Math.cos(Ue);N.set(se.x-Math.sin(W)*z,3.1+qe+5.9*Math.sin(Ue),se.z+Math.cos(W)*z),U.set(se.x,1.04+qe,se.z)}else if(Y===0){let W=s.aspect<1.14,z=W?7.6:6.95,V=(W?3.65:3.53)+(q.vehicle.height-1.52)*.55+qe;N.set(se.x-be*z,V,se.z-B*z),U.set(se.x+be*6.7,1.03,se.z+B*6.7)}else if(Y===1){let W=q.vehicle.height-.07+qe;N.set(se.x+be*1.35,W,se.z+B*1.35),U.set(se.x+be*12,W-.07,se.z+B*12)}else N.set(se.x-be*8,19,se.z-B*8),U.set(se.x+be*3.5,0,se.z+B*3.5);let R=(Y===1?15:8)+Math.abs(se.speed)*(Y===1?.95:.19),F=$||rm.matches?1:1-Math.exp(-k*R);s.position.lerp(N,F),H.lerp(U,F),!rm.matches&&q.impact>.01&&(s.position.y+=q.impact*.27*Math.sin(q.seconds*85),s.position.x+=q.impact*.16*Math.cos(q.seconds*67)),s.lookAt(H),$=!1}let He=An("fps"),Be=0,we=0;function Oe(k){if(De)return;let se=rn((k-J)/1e3,0,.1);J=k;for(let be of Object.keys(S))S[be]=!1;S.wheel=x.value(),S.run=I.has("ShiftLeft")||I.has("ShiftRight");for(let be of I)Pd[be]&&(S[Pd[be]]=!0);for(let be of M.values())S[be]=!0;let me=q.state==="running";if(me){let be=Math.max(1,Math.ceil(se*75));for(let B=0;B<be;B++)q.update(se/be,S)}if(me||(Be=0,we=0,re(He,"FPS \u2014")),me||r){let{car:be}=q,B=ls(q.world,be.x,be.z);qe=vn.lerp(qe,B,1-Math.exp(-se*10)),u.move(be.x,be.z,be.angle,be.speed,be.steer,q.braking,me?se:0,be.acceleration,qe),D.forEach((W,z)=>{let V=q.traffic[z];if(W.group.visible=V.enabled&&Math.hypot((q.driver.outside?q.driver:be).x-V.x,(q.driver.outside?q.driver:be).z-V.z)<125,!W.group.visible)return;let ie=q.world.expressway?V.highwayCruise:V.cruise;W.move(V.x,V.z,V.angle,V.speed,0,V.speed<ie-3,me?se:0)}),Ie!==q.checkpoint&&(c.show(q.target(),q.mission.bay),Ie=q.checkpoint);let R=q.world.coastline?o.sunsetSkyColor:o.daySkyColor;R?.image?.width&&(n.background=R),a(q,u,D);let F=q.driver.outside?q.driver:be;l.update(F.x,F.z,q.seconds,q.driver.outside?q.driver.yaw:be.angle),Ne(se),h.update(be.x,be.z,u.group,c.group),t.render(n,s),me&&(Be?we++:Be=k,k-Be>=500&&(re(He,"FPS "+Math.round(we*1e3/(k-Be))),Be=k,we=0)),r=!1}Se(),k>=pe&&(y.checked&&LM(A,q),p.update(q),pe=k+68),!Ae.banner.hidden&&k>=ee&&(Ae.banner.hidden=!0),requestAnimationFrame(Oe)}ce(),C("drive"),fe("hatch"),requestAnimationFrame(Oe)}function om(){Ae.renderError.hidden=!1,Ae.start.disabled=!0,Ae.camera.disabled=!0}try{DM()}catch(i){console.error(i),om()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
