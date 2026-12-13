(()=>{var lf=0,Th=1,hf=2;var $o=1,uf=2,yi=3,si=0,Mn=1,Zt=2,Bi=0,gs=1,Ah=2,Rh=3,Ch=4,df=5,$i=100,ff=101,pf=102,mf=103,gf=104,xf=200,_f=201,yf=202,vf=203,Ja=204,$a=205,Mf=206,bf=207,Sf=208,Ef=209,wf=210,Tf=211,Af=212,Rf=213,Cf=214,yc=0,vc=1,Mc=2,xs=3,bc=4,Sc=5,Ec=6,wc=7,Ih=0,If=1,Pf=2,zi=0,Lf=1,Df=2,Nf=3,Tc=4,Uf=5,Ff=6,Of=7,dh="attached",Bf="detached",Ph=300,Ds=301,Ns=302,es=303,Ac=304,jo=306,Zn=1e3,Xn=1001,dr=1002,an=1003,Rc=1004;var Us=1005;var cn=1006,Ir=1007;var On=1008;var Bn=1009,Lh=1010,Dh=1011,Pr=1012,Cc=1013,ts=1014,Yn=1015,ns=1016,Ic=1017,Pc=1018,Lr=1020,Nh=35902,Uh=35899,Fh=1021,Oh=1022,zn=1023,fr=1026,Dr=1027,Lc=1028,Dc=1029,Bh=1030,Nc=1031;var Uc=1033,Qo=33776,ea=33777,ta=33778,na=33779,Fc=35840,Oc=35841,Bc=35842,zc=35843,Hc=36196,kc=37492,Vc=37496,Gc=37808,Wc=37809,Xc=37810,qc=37811,Zc=37812,Yc=37813,Kc=37814,Jc=37815,$c=37816,jc=37817,Qc=37818,el=37819,tl=37820,nl=37821,il=36492,sl=36494,rl=36495,ol=36283,al=36284,cl=36285,ll=36286;var _s=2300,ys=2301,Ka=2302,fh=2400,ph=2401,mh=2402,zf=2500;var zh=0,ia=1,Nr=2,Hf=3200,kf=3201;var Hh=0,Vf=1,Hi="",kt="srgb",ln="srgb-linear",fo="linear",Bt="srgb";var ps=7680;var gh=519,Gf=512,Wf=513,Xf=514,kh=515,qf=516,Zf=517,Yf=518,Kf=519,ja=35044;var Vh="300 es",ii=2e3,po=2001;var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,co=Math.PI/180,vs=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Gh(i,e){return(i%e+e)%e}function W0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function X0(i,e,t){return i!==e?(t-i)/(e-i):0}function lo(i,e,t){return(1-t)*i+t*e}function q0(i,e,t,n){return lo(i,e,1-Math.exp(-t*n))}function Z0(i,e=1){return e-Math.abs(Gh(i,e*2)-e)}function Y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function K0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function J0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $0(i,e){return i+Math.random()*(e-i)}function j0(i){return i*(.5-Math.random())}function Q0(i){i!==void 0&&(vd=i);let e=vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function em(i){return i*co}function tm(i){return i*vs}function nm(i){return(i&i-1)===0&&i!==0}function im(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Cn={DEG2RAD:co,RAD2DEG:vs,generateUUID:qn,clamp:yt,euclideanModulo:Gh,mapLinear:W0,inverseLerp:X0,lerp:lo,damp:q0,pingpong:Z0,smoothstep:Y0,smootherstep:K0,randInt:J0,randFloat:$0,randFloatSpread:j0,seededRandom:Q0,degToRad:em,radToDeg:tm,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:sm,setQuaternionFromProperEuler:rm,normalize:Ot,denormalize:ni},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),M=Math.atan2(T,p*v);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T}let y=a*v;if(c=c*m+f*y,l=l*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new L,Md=new wn,gt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],y=s[7],T=s[2],M=s[5],A=s[8];return r[0]=o*x+a*v+c*T,r[3]=o*m+a*_+c*M,r[6]=o*p+a*y+c*A,r[1]=l*x+h*v+u*T,r[4]=l*m+h*_+u*M,r[7]=l*p+h*y+u*A,r[2]=f*x+d*v+g*T,r[5]=f*m+d*_+g*M,r[8]=f*p+d*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new gt;function Wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=pr("canvas");return i.style.display="block",i}var bd={};function mr(i){i in bd||(bd[i]=!0,console.warn(i))}function $f(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sd=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let i={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Bt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ln]:{primaries:e,whitePoint:n,transfer:fo,toXYZ:Sd,fromXYZ:Ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Sd,fromXYZ:Ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var At=om();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=pr("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},am=0,gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ol(s[o].image)):r.push(Ol(s[o]))}else r=Ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cm=0,Bl=new L,en=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=cn,o=On,a=zn,c=Bn,l=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=qn(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Ph;en.DEFAULT_ANISOTROPY=1;var Nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,T=(p+1)/2,M=(h+f)/4,A=(u+x)/4,I=(g+m)/4;return _>y&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=A/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=I/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=I/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mo=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),va.subVectors(this.max,Jr),Ys.subVectors(e.a,Jr),Ks.subVectors(e.b,Jr),Js.subVectors(e.c,Jr),Xi.subVectors(Ks,Ys),qi.subVectors(Js,Ks),hs.subVectors(Ys,Js);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-hs.z,hs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,hs.z,0,-hs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-hs.y,hs.x,0];return!zl(t,Ys,Ks,Js,va)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,Ys,Ks,Js,va))?!1:(Ma.crossVectors(Xi,qi),t=[Ma.x,Ma.y,Ma.z],zl(t,Ys,Ks,Js,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,ya=new yn,Ys=new L,Ks=new L,Js=new L,Xi=new L,qi=new L,hs=new L,Jr=new L,va=new L,Ma=new L,us=new L;function zl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=e.dot(us),l=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var lm=new yn,$r=new L,Hl=new L,Tn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Hl)),this.expandByPoint($r.copy(e.center).sub(Hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new L,kl=new L,ba=new L,Zi=new L,Vl=new L,Sa=new L,Gl=new L,Ms=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kl.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(kl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=Zi.dot(this.direction),c=-Zi.dot(ba),l=Zi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kl).addScaledVector(ba,f),d}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){Vl.subVectors(t,e),Sa.subVectors(n,e),Gl.crossVectors(Vl,Sa);let o=this.direction.dot(Gl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let c=a*this.direction.dot(Sa.crossVectors(Zi,Sa));if(c<0)return null;let l=a*this.direction.dot(Vl.cross(Zi));if(l<0||c+l>o)return null;let h=-a*Zi.dot(Gl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hm,e,um)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Yi.crossVectors(n,Dn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Yi.crossVectors(n,Dn)),Yi.normalize(),Ea.crossVectors(Dn,Yi),s[0]=Yi.x,s[4]=Ea.x,s[8]=Dn.x,s[1]=Yi.y,s[5]=Ea.y,s[9]=Dn.y,s[2]=Yi.z,s[6]=Ea.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],T=n[15],M=s[0],A=s[4],I=s[8],b=s[12],S=s[1],D=s[5],F=s[9],B=s[13],$=s[2],U=s[6],ee=s[10],pe=s[14],j=s[3],ye=s[7],xe=s[11],Ce=s[15];return r[0]=o*M+a*S+c*$+l*j,r[4]=o*A+a*D+c*U+l*ye,r[8]=o*I+a*F+c*ee+l*xe,r[12]=o*b+a*B+c*pe+l*Ce,r[1]=h*M+u*S+f*$+d*j,r[5]=h*A+u*D+f*U+d*ye,r[9]=h*I+u*F+f*ee+d*xe,r[13]=h*b+u*B+f*pe+d*Ce,r[2]=g*M+x*S+m*$+p*j,r[6]=g*A+x*D+m*U+p*ye,r[10]=g*I+x*F+m*ee+p*xe,r[14]=g*b+x*B+m*pe+p*Ce,r[3]=v*M+_*S+y*$+T*j,r[7]=v*A+_*D+y*U+T*ye,r[11]=v*I+_*F+y*ee+T*xe,r[15]=v*b+_*B+y*pe+T*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,y=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,T=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,M=t*v+n*_+s*y+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=v*A,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*A,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,e[4]=_*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=y*A,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=c*l,_=c*h,y=c*u,T=n.x,M=n.y,A=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+y)*T,s[2]=(g-_)*T,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+_)*A,s[9]=(m-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let l=1/r,h=1/o,u=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===po)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ii)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===po)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new L,ei=new Ke,hm=new L(0,0,0),um=new L(1,1,1),Yi=new L,Ea=new L,Dn=new L,wd=new Ke,Td=new wn,Un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Td.setFromEuler(this),this.setFromQuaternion(Td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dm=0,Ad=new L,js=new wn,Ti=new Ke,wa=new L,jr=new L,fm=new L,pm=new wn,Rd=new L(1,0,0),Cd=new L(0,1,0),Id=new L(0,0,1),Pd={type:"added"},mm={type:"removed"},Qs={type:"childadded",child:null},Wl={type:"childremoved",child:null},zt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Un,n=new wn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new gt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(jr,wa,this.up):Ti.lookAt(wa,jr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ti),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mm),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new L(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new L,Ai=new L,Xl=new L,Ri=new L,er=new L,tr=new L,Ld=new L,ql=new L,Zl=new L,Yl=new L,Kl=new Nt,Jl=new Nt,$l=new Nt,Ii=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Ai.subVectors(n,t),Xl.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Ai),c=ti.dot(Xl),l=Ai.dot(Ai),h=Ai.dot(Xl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kl.setScalar(0),Jl.setScalar(0),$l.setScalar(0),Kl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector(Jl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Ai.subVectors(e,t),ti.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ti.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),tr.subVectors(r,n),ql.subVectors(e,n);let c=er.dot(ql),l=tr.dot(ql);if(c<=0&&l<=0)return t.copy(n);Zl.subVectors(e,s);let h=er.dot(Zl),u=tr.dot(Zl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(er,o);Yl.subVectors(e,r);let d=er.dot(Yl),g=tr.dot(Yl);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(tr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ld.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Ld,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Gh(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jl(o,r,e+1/3),this.g=jl(o,r,e),this.b=jl(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=jf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return At.workingToColorSpace(fn.copy(this),e),Math.round(yt(fn.r*255,0,255))*65536+Math.round(yt(fn.g*255,0,255))*256+Math.round(yt(fn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=kt){At.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Ta);let n=lo(Ki.h,Ta.h,t),s=lo(Ki.s,Ta.s,t),r=lo(Ki.l,Ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ht;ht.NAMES=jf;var gm=0,vn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=gs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=$a,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jt=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new L,Aa=new be,xm=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ja,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ja&&(e.usage=this.usage),e}};var bs=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ss=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_m=0,Wn=new Ke,Ql=new zt,nr=new L,Nn=new yn,Qr=new yn,on=new L,Lt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wh(e)?Ss:bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Nn.min,Qr.min),Nn.expandByPoint(on),on.addVectors(Nn.max,Qr.max),Nn.expandByPoint(on)):(Nn.expandByPoint(Qr.min),Nn.expandByPoint(Qr.max))}Nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(nr.fromBufferAttribute(e,l),on.add(nr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new L,c[I]=new L;let l=new L,h=new L,u=new L,f=new be,d=new be,g=new be,x=new L,m=new L;function p(I,b,S){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[I].add(x),a[b].add(x),a[S].add(x),c[I].add(m),c[b].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,b=v.length;I<b;++I){let S=v[I],D=S.start,F=S.count;for(let B=D,$=D+F;B<$;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new L,y=new L,T=new L,M=new L;function A(I){T.fromBufferAttribute(s,I),M.copy(T);let b=a[I];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(M,b);let D=y.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,D)}for(let I=0,b=v.length;I<b;++I){let S=v[I],D=S.start,F=S.count;for(let B=D,$=D+F;B<$;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new Ke,ds=new Ms,Ra=new Tn,Nd=new L,Ca=new L,Ia=new L,Pa=new L,eh=new L,La=new L,Ud=new L,Da=new L,St=class extends zt{constructor(e=new Lt,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(eh.fromBufferAttribute(u,e),o?La.addScaledVector(eh,h):La.addScaledVector(eh.sub(t),h))}t.add(La)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Ra.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ra,Nd)===null||ds.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Dd.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let M=a.getX(y),A=a.getX(y+1),I=a.getX(y+2);s=Na(this,p,e,n,l,h,u,M,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Na(this,o,e,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let M=y,A=y+1,I=y+2;s=Na(this,p,e,n,l,h,u,M,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;s=Na(this,o,e,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ym(i,e,t,n,s,r,o,a){let c;if(e.side===Mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===si,a),c===null)return null;Da.copy(a),Da.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Da);return l<t.near||l>t.far?null:{distance:l,point:Da.clone(),object:i}}function Na(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ca),i.getVertexPosition(c,Ia),i.getVertexPosition(l,Pa);let h=ym(i,e,t,n,Ca,Ia,Pa,Ud);if(h){let u=new L;Ii.getBarycoord(Ud,Ca,Ia,Pa,u),s&&(h.uv=Ii.getInterpolatedAttribute(s,a,c,l,u,new be)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,c,l,u,new be)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Ii.getNormal(Ca,Ia,Pa,f.normal),h.face=f,h.barycoord=u}return h}var Qt=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function g(x,m,p,v,_,y,T,M,A,I,b){let S=y/A,D=T/I,F=y/2,B=T/2,$=M/2,U=A+1,ee=I+1,pe=0,j=0,ye=new L;for(let xe=0;xe<ee;xe++){let Ce=xe*D-B;for(let Xe=0;Xe<U;Xe++){let qe=Xe*S-F;ye[x]=qe*v,ye[m]=Ce*_,ye[p]=$,l.push(ye.x,ye.y,ye.z),ye[x]=0,ye[m]=0,ye[p]=M>0?1:-1,h.push(ye.x,ye.y,ye.z),u.push(Xe/A),u.push(1-xe/I),pe+=1}}for(let xe=0;xe<I;xe++)for(let Ce=0;Ce<A;Ce++){let Xe=f+Ce+U*xe,qe=f+Ce+U*(xe+1),je=f+(Ce+1)+U*(xe+1),pt=f+(Ce+1)+U*xe;c.push(Xe,qe,pt),c.push(qe,je,pt),j+=6}a.addGroup(d,j,b),d+=j,f+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=Fs(i[t]);for(let s in n)e[s]=n[s]}return e}function vm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Qf={clone:Fs,merge:gn},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xo=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new L,Fd=new be,Od=new be,$t=class extends xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Od),t.subVectors(Od,Fd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,xr=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new $t(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new $t(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new $t(ir,sr,e,t);a.layers=this.layers,this.add(a);let c=new $t(ir,sr,e,t);c.layers=this.layers,this.add(c);let l=new $t(ir,sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_o=class extends en{constructor(e=[],t=Ds,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qt(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Bi});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===On&&(t.minFilter=cn),new xr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},vt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sm={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var yo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vo=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ja,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new L,ji=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vr=class extends vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rr,eo=new L,or=new L,ar=new L,cr=new be,to=new be,ep=new Ke,Ua=new L,no=new L,Fa=new L,Bd=new be,th=new be,zd=new be,Mo=class extends zt{constructor(e=new vr){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Es(t,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new ji(n,3,0,!1)),rr.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=rr,this.material=e,this.center=new be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),ep.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Oa(Ua.set(-.5,-.5,0),ar,o,or,s,r),Oa(no.set(.5,-.5,0),ar,o,or,s,r),Oa(Fa.set(.5,.5,0),ar,o,or,s,r),Bd.set(0,0),th.set(1,0),zd.set(1,1);let a=e.ray.intersectTriangle(Ua,no,Fa,!1,eo);if(a===null&&(Oa(no.set(-.5,.5,0),ar,o,or,s,r),th.set(0,1),a=e.ray.intersectTriangle(Ua,Fa,no,!1,eo),a===null))return;let c=e.ray.origin.distanceTo(eo);c<e.near||c>e.far||t.push({distance:c,point:eo.clone(),uv:Ii.getInterpolation(eo,Ua,no,Fa,Bd,th,zd,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oa(i,e,t,n,s,r){cr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(to.x=r*cr.x-s*cr.y,to.y=s*cr.x+r*cr.y):to.copy(cr),i.copy(e),i.x+=to.x,i.y+=to.y,i.applyMatrix4(ep)}var Hd=new L,kd=new Nt,Vd=new Nt,Em=new L,Gd=new Ke,Ba=new L,nh=new Tn,Wd=new Ke,ih=new Ms,bo=class extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nh.copy(this.boundingSphere),nh.applyMatrix4(s),e.ray.intersectsSphere(nh)!==!1&&(Wd.copy(s).invert(),ih.copy(e.ray).applyMatrix4(Wd),!(this.boundingBox!==null&&ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;kd.fromBufferAttribute(s.attributes.skinIndex,e),Vd.fromBufferAttribute(s.attributes.skinWeight,e),Hd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Vd.getComponent(r);if(o!==0){let a=kd.getComponent(r);Gd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Em.copy(Hd).applyMatrix4(Gd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ws=class extends en{constructor(e=null,t=1,n=1,s,r,o,a,c,l=an,h=an,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xd=new Ke,wm=new Ke,So=class i{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:wm;Xd.multiplyMatrices(a,t[r]),Xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ws(t,e,e,zn,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Qi=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new Ke,qd=new Ke,za=[],Zd=new yn,Tm=new Ke,io=new St,so=new Tn,Di=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Zd.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),so.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),qd.multiplyMatrices(n,lr),io.matrixWorld=qd,io.raycast(e,za);for(let o=0,a=za.length;o<a;o++){let c=za[o];c.instanceId=r,c.object=this,t.push(c)}za.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,Lc,Yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sh=new L,Am=new L,Rm=new gt,ui=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sh.subVectors(n,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rm.getNormalMatrix(e),s=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Tn,Cm=new be(.5,.5),Ha=new L,br=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],_=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,p-g,T-v).normalize(),s[1].setComponents(l+o,d+h,p+g,T+v).normalize(),s[2].setComponents(l+a,d+u,p+x,T+_).normalize(),s[3].setComponents(l-a,d-u,p-x,T-_).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,T-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-y).normalize(),t===ii)s[5].setComponents(l+c,d+f,p+m,T+y).normalize();else if(t===po)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Cm.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ha.x=s.normal.x>0?e.max.x:e.min.x,Ha.y=s.normal.y>0?e.max.y:e.min.y,Ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sr=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new L,ic=new L,Yd=new Ke,ro=new Ms,ka=new Tn,rh=new L,Kd=new L,Ts=class extends zt{constructor(e=new Lt,t=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nc.fromBufferAttribute(t,s-1),ic.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;Yd.copy(s).invert(),ro.copy(e.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),v=h.getX(x+1),_=Va(this,e,ro,c,p,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Va(this,e,ro,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Va(this,e,ro,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Va(this,e,ro,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Va(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(nc.fromBufferAttribute(a,s),ic.fromBufferAttribute(a,r),t.distanceSqToSegment(nc,ic,rh,Kd)>n)return;rh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rh);if(!(l<e.near||l>e.far))return{distance:l,point:Kd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jd=new L,$d=new L,Eo=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Jd.fromBufferAttribute(t,s),$d.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jd.distanceTo($d);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wo=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Er=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jd=new Ke,xh=new Ms,Ga=new Tn,Wa=new L,To=class extends zt{constructor(e=new Lt,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;jd.copy(s).invert(),xh.copy(e.ray).applyMatrix4(jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Wa.fromBufferAttribute(u,m),Qd(Wa,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Wa.fromBufferAttribute(u,g),Qd(Wa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qd(i,e,t,n,s,r,o){let a=xh.distanceSqToPoint(i);if(a<t){let c=new L;xh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var An=class extends en{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ao=class extends en{constructor(e,t,n=ts,s,r,o,a=an,c=an,l,h=fr,u=1){if(h!==fr&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ro=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Co=class i extends Lt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,x=s+1,m=new L,p=new L;for(let v=0;v<=g;v++){let _=0,y=0,T=0,M=0;if(v<=n){let b=v/n,S=b*Math.PI/2;y=-h-e*Math.cos(S),T=e*Math.sin(S),M=-e*Math.cos(S),_=b*u}else if(v<=n+r){let b=(v-n)/r;y=-h+b*t,T=e,M=0,_=u+b*f}else{let b=(v-n-r)/n,S=b*Math.PI/2;y=h+e*Math.sin(S),T=e*Math.cos(S),M=e*Math.sin(S),_=u+f+b*u}let A=Math.max(0,Math.min(1,_/d)),I=0;v===0?I=.5/s:v===g&&(I=-.5/s);for(let b=0;b<=s;b++){let S=b/s,D=S*Math.PI*2,F=Math.sin(D),B=Math.cos(D);p.x=-T*B,p.y=y,p.z=T*F,a.push(p.x,p.y,p.z),m.set(-T*B,M,T*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+I,A)}if(v>0){let b=(v-1)*x;for(let S=0;S<s;S++){let D=b+S,F=b+S+1,B=v*x+S,$=v*x+S+1;o.push(D,F,B),o.push(F,$,B)}}}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},pi=class i extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pn=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function v(){let y=new L,T=new L,M=0,A=(t-e)/n;for(let I=0;I<=r;I++){let b=[],S=I/r,D=S*(t-e)+e;for(let F=0;F<=s;F++){let B=F/s,$=B*c+a,U=Math.sin($),ee=Math.cos($);T.x=D*U,T.y=-S*n+m,T.z=D*ee,u.push(T.x,T.y,T.z),y.set(U,A,ee).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-S),b.push(g++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let S=x[b][I],D=x[b+1][I],F=x[b+1][I+1],B=x[b][I+1];(e>0||b!==0)&&(h.push(S,D,B),M+=3),(t>0||b!==r-1)&&(h.push(D,F,B),M+=3)}l.addGroup(p,M,0),p+=M}function _(y){let T=g,M=new be,A=new L,I=0,b=y===!0?e:t,S=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let $=F/s*c+a,U=Math.cos($),ee=Math.sin($);A.x=b*ee,A.y=m*S,A.z=b*U,u.push(A.x,A.y,A.z),f.push(0,S,0),M.x=U*.5+.5,M.y=ee*.5*S+.5,d.push(M.x,M.y),g++}for(let F=0;F<s;F++){let B=T+F,$=D+F;y===!0?h.push($,$+1,B):h.push($+1,$,B),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sc=class i extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new L,y=new L,T=new L;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],y),d(t[M+2],T),c(_,y,T,v)}function c(v,_,y,T){let M=T+1,A=[];for(let I=0;I<=M;I++){A[I]=[];let b=v.clone().lerp(y,I/M),S=_.clone().lerp(y,I/M),D=M-I;for(let F=0;F<=D;F++)F===0&&I===M?A[I][F]=b:A[I][F]=b.clone().lerp(S,F/D)}for(let I=0;I<M;I++)for(let b=0;b<2*(M-I)-1;b++){let S=Math.floor(b/2);b%2===0?(f(A[I][S+1]),f(A[I+1][S]),f(A[I][S])):(f(A[I][S+1]),f(A[I+1][S+1]),f(A[I+1][S]))}}function l(v){let _=new L;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new L;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(y,1-T)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],T=o[v+4],M=Math.max(_,y,T),A=Math.min(_,y,T);M>.9&&A<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let v=new L,_=new L,y=new L,T=new L,M=new be,A=new be,I=new be;for(let b=0,S=0;b<r.length;b+=9,S+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),M.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),T.copy(v).add(_).add(y).divideScalar(3);let D=m(T);x(M,S+0,v,D),x(A,S+2,_,D),x(I,S+4,y,D)}}function x(v,_,y,T){T<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new be:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new Ke;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rc=class extends wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xa=new L,oh=new qh,ah=new qh,ch=new qh,Tr=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),l=Xa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),oh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),ah.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),ch.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ah.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ch.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(oh.calc(c),ah.calc(c),ch.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ef(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Im(i,e){let t=1-i;return t*t*e}function Pm(i,e){return 2*(1-i)*i*e}function Lm(i,e){return i*i*e}function ho(i,e,t,n){return Im(i,e)+Pm(i,t)+Lm(i,n)}function Dm(i,e){let t=1-i;return t*t*t*e}function Nm(i,e){let t=1-i;return 3*t*t*i*e}function Um(i,e){return 3*(1-i)*i*i*e}function Fm(i,e){return i*i*i*e}function uo(i,e,t,n,s){return Dm(i,e)+Nm(i,t)+Um(i,n)+Fm(i,s)}var Io=class extends Fn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends Fn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y),uo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends Fn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends Fn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Fn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Fn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y),ho(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ef(a,c.x,l.x,h.x,u.x),ef(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:Tr,CubicBezierCurve:Io,CubicBezierCurve3:oc,EllipseCurve:wr,LineCurve:Po,LineCurve3:ac,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Do,SplineCurve:No}),lc=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cc[s.type]().fromJSON(s))}return this}},Uo=class extends lc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Po(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Lo(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Io(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new No(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new wr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ar=class extends Uo{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Uo().fromJSON(s))}return this}};function Om(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=tp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Vm(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Fo(r,o,t,a,c,l,0),o}function tp(i,e,t,n,s){let r;if(s===Qm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=tf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=tf(o/n|0,i[o],i[o+1],r);return r&&Rr(r,r.next)&&(Bo(r),r=r.next),r}function As(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rr(t,t.next)||qt(t.prev,t,t.next)===0)){if(Bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Zm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?zm(i,n,s,r):Bm(i)){e.push(c.i,i.i,l.i),Bo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Hm(As(i),e),Fo(i,e,t,n,s,r,2)):o===2&&km(i,e,t,n,s,r):Fo(As(i),e,t,n,s,r,1);break}}}function Bm(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ao(s,a,r,c,o,l,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=_h(d,g,e,t,n),v=_h(x,m,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ao(a,h,c,u,l,f,_.x,_.y)&&qt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ao(a,h,c,u,l,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ao(a,h,c,u,l,f,_.x,_.y)&&qt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ao(a,h,c,u,l,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Hm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rr(n,s)&&ip(n,t,t.next,s)&&Oo(n,s)&&Oo(s,n)&&(e.push(n.i,t.i,s.i),Bo(t),Bo(t.next),t=i=s),t=t.next}while(t!==i);return As(t)}function km(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jm(o,a)){let c=sp(o,a);o=As(o,o.next),c=As(c,c.next),Fo(o,e,t,n,s,r,0),Fo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=tp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Km(l))}s.sort(Gm);for(let r=0;r<s.length;r++)t=Wm(s[r],t);return t}function Gm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Wm(i,e){let t=Xm(i,e);if(!t)return e;let n=sp(t,i);return As(n,n.next),As(t,t.next)}function Xm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Rr(i,t))return t;do{if(Rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&np(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Oo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&qm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function qm(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function Zm(i,e,t,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ym(s)}function Ym(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function _h(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Km(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function np(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ao(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&np(i,e,t,n,s,r,o,a)}function Jm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$m(i,e)&&(Oo(i,e)&&Oo(e,i)&&jm(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Rr(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rr(i,e){return i.x===e.x&&i.y===e.y}function ip(i,e,t,n){let s=Za(qt(i,e,t)),r=Za(qt(i,e,n)),o=Za(qt(t,n,i)),a=Za(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&qa(i,t,e)||r===0&&qa(i,n,e)||o===0&&qa(t,i,n)||a===0&&qa(t,e,n))}function qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Za(i){return i>0?1:i<0?-1:0}function $m(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ip(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oo(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function jm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sp(i,e){let t=yh(i.i,i.x,i.y),n=yh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tf(i,e,t,n){let s=yh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var vh=class{static triangulate(e,t,n=2){return Om(e,t,n)}},ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nf(e),sf(n,e);let o=e.length;t.forEach(nf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,sf(n,t[c]);let a=vh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function nf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zo=class i extends Lt{constructor(e=new Ar([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:eg,_,y=!1,T,M,A,I;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,T=p.computeFrenetFrames(h,!1),M=new L,A=new L,I=new L),f||(m=0,d=0,g=0,x=0);let b=a.extractPoints(l),S=b.shape,D=b.holes;if(!ms.isClockWise(S)){S=S.reverse();for(let de=0,te=D.length;de<te;de++){let ae=D[de];ms.isClockWise(ae)&&(D[de]=ae.reverse())}}function B(de){let ae=10000000000000001e-36,fe=de[0];for(let z=1;z<=de.length;z++){let K=z%de.length,ne=de[K],ge=ne.x-fe.x,Pe=ne.y-fe.y,C=ge*ge+Pe*Pe,E=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(fe.x),Math.abs(fe.y)),q=ae*E*E;if(C<=q){de.splice(K,1),z--;continue}fe=ne}}B(S),D.forEach(B);let $=D.length,U=S;for(let de=0;de<$;de++){let te=D[de];S=S.concat(te)}function ee(de,te,ae){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(te,ae)}let pe=S.length;function j(de,te,ae){let fe,z,K,ne=de.x-te.x,ge=de.y-te.y,Pe=ae.x-de.x,C=ae.y-de.y,E=ne*ne+ge*ge,q=ne*C-ge*Pe;if(Math.abs(q)>Number.EPSILON){let ie=Math.sqrt(E),ce=Math.sqrt(Pe*Pe+C*C),le=te.x-ge/ie,Je=te.y+ne/ie,Ie=ae.x-C/ce,He=ae.y+Pe/ce,ke=((Ie-le)*C-(He-Je)*Pe)/(ne*C-ge*Pe);fe=le+ne*ke-de.x,z=Je+ge*ke-de.y;let Se=fe*fe+z*z;if(Se<=2)return new be(fe,z);K=Math.sqrt(Se/2)}else{let ie=!1;ne>Number.EPSILON?Pe>Number.EPSILON&&(ie=!0):ne<-Number.EPSILON?Pe<-Number.EPSILON&&(ie=!0):Math.sign(ge)===Math.sign(C)&&(ie=!0),ie?(fe=-ge,z=ne,K=Math.sqrt(E)):(fe=ne,z=ge,K=Math.sqrt(E/2))}return new be(fe/K,z/K)}let ye=[];for(let de=0,te=U.length,ae=te-1,fe=de+1;de<te;de++,ae++,fe++)ae===te&&(ae=0),fe===te&&(fe=0),ye[de]=j(U[de],U[ae],U[fe]);let xe=[],Ce,Xe=ye.concat();for(let de=0,te=$;de<te;de++){let ae=D[de];Ce=[];for(let fe=0,z=ae.length,K=z-1,ne=fe+1;fe<z;fe++,K++,ne++)K===z&&(K=0),ne===z&&(ne=0),Ce[fe]=j(ae[fe],ae[K],ae[ne]);xe.push(Ce),Xe=Xe.concat(Ce)}let qe;if(m===0)qe=ms.triangulateShape(U,D);else{let de=[],te=[];for(let ae=0;ae<m;ae++){let fe=ae/m,z=d*Math.cos(fe*Math.PI/2),K=g*Math.sin(fe*Math.PI/2)+x;for(let ne=0,ge=U.length;ne<ge;ne++){let Pe=ee(U[ne],ye[ne],K);Le(Pe.x,Pe.y,-z),fe===0&&de.push(Pe)}for(let ne=0,ge=$;ne<ge;ne++){let Pe=D[ne];Ce=xe[ne];let C=[];for(let E=0,q=Pe.length;E<q;E++){let ie=ee(Pe[E],Ce[E],K);Le(ie.x,ie.y,-z),fe===0&&C.push(ie)}fe===0&&te.push(C)}}qe=ms.triangulateShape(de,te)}let je=qe.length,pt=g+x;for(let de=0;de<pe;de++){let te=f?ee(S[de],Xe[de],pt):S[de];y?(A.copy(T.normals[0]).multiplyScalar(te.x),M.copy(T.binormals[0]).multiplyScalar(te.y),I.copy(_[0]).add(A).add(M),Le(I.x,I.y,I.z)):Le(te.x,te.y,0)}for(let de=1;de<=h;de++)for(let te=0;te<pe;te++){let ae=f?ee(S[te],Xe[te],pt):S[te];y?(A.copy(T.normals[de]).multiplyScalar(ae.x),M.copy(T.binormals[de]).multiplyScalar(ae.y),I.copy(_[de]).add(A).add(M),Le(I.x,I.y,I.z)):Le(ae.x,ae.y,u/h*de)}for(let de=m-1;de>=0;de--){let te=de/m,ae=d*Math.cos(te*Math.PI/2),fe=g*Math.sin(te*Math.PI/2)+x;for(let z=0,K=U.length;z<K;z++){let ne=ee(U[z],ye[z],fe);Le(ne.x,ne.y,u+ae)}for(let z=0,K=D.length;z<K;z++){let ne=D[z];Ce=xe[z];for(let ge=0,Pe=ne.length;ge<Pe;ge++){let C=ee(ne[ge],Ce[ge],fe);y?Le(C.x,C.y+_[h-1].y,_[h-1].x+ae):Le(C.x,C.y,u+ae)}}}Z(),me();function Z(){let de=s.length/3;if(f){let te=0,ae=pe*te;for(let fe=0;fe<je;fe++){let z=qe[fe];Oe(z[2]+ae,z[1]+ae,z[0]+ae)}te=h+m*2,ae=pe*te;for(let fe=0;fe<je;fe++){let z=qe[fe];Oe(z[0]+ae,z[1]+ae,z[2]+ae)}}else{for(let te=0;te<je;te++){let ae=qe[te];Oe(ae[2],ae[1],ae[0])}for(let te=0;te<je;te++){let ae=qe[te];Oe(ae[0]+pe*h,ae[1]+pe*h,ae[2]+pe*h)}}n.addGroup(de,s.length/3-de,0)}function me(){let de=s.length/3,te=0;De(U,te),te+=U.length;for(let ae=0,fe=D.length;ae<fe;ae++){let z=D[ae];De(z,te),te+=z.length}n.addGroup(de,s.length/3-de,1)}function De(de,te){let ae=de.length;for(;--ae>=0;){let fe=ae,z=ae-1;z<0&&(z=de.length-1);for(let K=0,ne=h+m*2;K<ne;K++){let ge=pe*K,Pe=pe*(K+1),C=te+fe+ge,E=te+z+ge,q=te+z+Pe,ie=te+fe+Pe;ot(C,E,q,ie)}}}function Le(de,te,ae){c.push(de),c.push(te),c.push(ae)}function Oe(de,te,ae){Ue(de),Ue(te),Ue(ae);let fe=s.length/3,z=v.generateTopUV(n,s,fe-3,fe-2,fe-1);N(z[0]),N(z[1]),N(z[2])}function ot(de,te,ae,fe){Ue(de),Ue(te),Ue(fe),Ue(te),Ue(ae),Ue(fe);let z=s.length/3,K=v.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);N(K[0]),N(K[1]),N(K[3]),N(K[1]),N(K[2]),N(K[3])}function Ue(de){s.push(c[de*3+0]),s.push(c[de*3+1]),s.push(c[de*3+2])}function N(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cc[s.type]().fromJSON(s)),new i(n,e.options)}},eg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new be(r,o),new be(a,c),new be(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-u),new be(f,1-g),new be(x,1-p)]:[new be(a,1-c),new be(h,1-u),new be(d,1-g),new be(m,1-p)]}};function tg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Rs=class i extends sc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ho=class i extends Lt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,f=new be,d=new L,g=new L,x=new L,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let _=n+v*h*s,y=Math.sin(_),T=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*T,o.push(u.x,u.y,u.z),f.x=v/t,f.y=M/(e.length-1),a.push(f.x,f.y);let A=c[3*M+0]*y,I=c[3*M+1],b=c[3*M+0]*T;l.push(A,I,b)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,T=y,M=y+e.length,A=y+e.length+1,I=y+1;r.push(T,M,I),r.push(A,I,M)}this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Yt=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<l;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,y=v+l*(p+1),T=v+1+l*(p+1),M=v+1+l*p;d.push(_,y,M),d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ko=class i extends Lt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new L,g=new be;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,_=v,y=v+n+1,T=v+n+2,M=v+1;a.push(_,y,M),a.push(y,T,M)}}this.setIndex(a),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vo=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let M=T/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(M+y,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],y=h[p][v],T=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&d.push(_,y,M),(p!==n-1||c<Math.PI)&&d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oi=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Go=class i extends Lt{constructor(e=new Do(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new be,h=new L,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),v(),p()}function m(_){h=e.getPointAt(_/t,h);let y=o.normals[_],T=o.binormals[_];for(let M=0;M<=s;M++){let A=M/s*Math.PI*2,I=Math.sin(A),b=-Math.cos(A);c.x=b*y.x+I*T.x,c.y=b*y.y+I*T.y,c.z=b*y.z+I*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let T=(s+1)*(_-1)+(y-1),M=(s+1)*_+(y-1),A=(s+1)*_+y,I=(s+1)*(_-1)+y;g.push(T,M,I),g.push(M,A,I)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)l.x=_/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new cc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Et=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hc=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ya(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ig(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function rf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function rp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ph:r=e,a=2*t-n;break;case mh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ph:o=e,c=2*n-t;break;case mh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+v*o[l+T]+_*o[c+T]+y*o[u+T];return r}},fc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},pc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case ys:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return ys;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ng(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ys;var Ui=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=_s;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Wo.prototype.ValueTypeName="color";var mi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};mi.prototype.ValueTypeName="number";var mc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)wn.slerpFlat(r,0,o,l-a,o,l,c);return r}},gi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=_s;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};xi.prototype.ValueTypeName="vector";var Xo=class{constructor(e="",t=-1,n=[],s=zf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(rg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=ig(c);c=rf(c,1,h),l=rf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new mi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];rp(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let _=f[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new mi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(xi,d+".position",f,"pos",s),n(gi,d+".quaternion",f,"rot",s),n(xi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return xi;case"color":return Wo;case"quaternion":return gi;case"bool":case"boolean":return Ui;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function rg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sg(i.type);if(i.times===void 0){let t=[],n=[];rp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},gc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},op=new gc,_i=class{constructor(e){this.manager=e!==void 0?e:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},Mh=class extends Error{constructor(e,t){super(e),this.response=t}},Cr=class extends _i{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:s});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ci[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let M=0,A=h.length;M<A;M++){let I=h[M];I.onProgress&&I.onProgress(T)}p.enqueue(y),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Mh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{di.add(`file:${e}`,l);let h=Ci[e];delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,xc=class extends _i{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=hr.get(o);u===void 0&&(u=[],hr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=pr("img");function c(){h(),t&&t(this);let u=hr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),di.remove(`image:${e}`);let f=hr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),di.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Cs=class extends _i{constructor(e){super(e)}load(e,t,n,s){let r=new en,o=new xc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Is=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qo=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},lh=new Ke,of=new L,af=new L,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;of.setFromMatrixPosition(e.matrixWorld),t.position.copy(of),af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(af),t.updateMatrixWorld(),lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bh=class extends Zo{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Yo=class extends Is{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cf=new Ke,oo=new L,hh=new L,Sh=class extends Zo{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),oo.setFromMatrixPosition(e.matrixWorld),n.position.copy(oo),hh.copy(n.position),hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hh),n.updateMatrixWorld(),s.makeTranslation(-oo.x,-oo.y,-oo.z),cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf,n.coordinateSystem,n.reversedDepth)}},Ko=class extends Is{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ps=class extends xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends Zo{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Eh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var uh=new WeakMap,Jo=class extends _i{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(uh.has(o)===!0)s&&s(uh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),uh.set(c,l),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _c=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zh="\\[\\]\\.:\\/",og=new RegExp("["+Zh+"]","g"),Yh="[^"+Zh+"]",ag="[^"+Zh.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",Yh),lg=/(WCOD+)?/.source.replace("WCOD",ag),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),dg=new RegExp("^"+cg+lg+hg+ug+"$"),fg=["material","materials","bones","map"],wh=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(og,"")}static parseTrackName(e){let t=dg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=wh;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mM=new Float32Array(1);function Kh(i,e,t,n){let s=pg(n);switch(t){case Fh:return i*e;case Lc:return i*e/s.components*s.byteLength;case Dc:return i*e/s.components*s.byteLength;case Bh:return i*e*2/s.components*s.byteLength;case Nc:return i*e*2/s.components*s.byteLength;case Oh:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Uc:return i*e*4/s.components*s.byteLength;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:case zc:return Math.max(i,16)*Math.max(e,8)/4;case Fc:case Bc:return Math.max(i,8)*Math.max(e,8)/2;case Hc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case il:case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cl:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pg(i){switch(i){case Bn:case Lh:return{byteLength:1,components:1};case Pr:case Dh:case ns:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case ts:case Cc:case Yn:return{byteLength:4,components:1};case Nh:case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ip(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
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
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Pg=`#ifdef USE_BUMPMAP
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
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
}`,rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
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
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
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
#endif`,mx=`struct PhysicalMaterial {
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
}`,gx=`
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ix=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,Hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,O_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,z_=`#define PHONG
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
}`,H_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
}`,V_=`#define TOON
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
}`,G_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,Y_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:xg,alphahash_pars_fragment:_g,alphamap_fragment:yg,alphamap_pars_fragment:vg,alphatest_fragment:Mg,alphatest_pars_fragment:bg,aomap_fragment:Sg,aomap_pars_fragment:Eg,batching_pars_vertex:wg,batching_vertex:Tg,begin_vertex:Ag,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Ig,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Ug,color_fragment:Fg,color_pars_fragment:Og,color_pars_vertex:Bg,color_vertex:zg,common:Hg,cube_uv_reflection_fragment:kg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:qg,colorspace_fragment:Zg,colorspace_pars_fragment:Yg,envmap_fragment:Kg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:$g,envmap_pars_vertex:jg,envmap_physical_pars_fragment:lx,envmap_vertex:Qg,fog_vertex:ex,fog_pars_vertex:tx,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:sx,lightmap_pars_fragment:rx,lights_lambert_fragment:ox,lights_lambert_pars_fragment:ax,lights_pars_begin:cx,lights_toon_fragment:hx,lights_toon_pars_fragment:ux,lights_phong_fragment:dx,lights_phong_pars_fragment:fx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:xx,lights_fragment_end:_x,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:bx,map_fragment:Sx,map_pars_fragment:Ex,map_particle_fragment:wx,map_particle_pars_fragment:Tx,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Cx,morphcolor_vertex:Ix,morphnormal_vertex:Px,morphtarget_pars_vertex:Lx,morphtarget_vertex:Dx,normal_fragment_begin:Nx,normal_fragment_maps:Ux,normal_pars_fragment:Fx,normal_pars_vertex:Ox,normal_vertex:Bx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Hx,clearcoat_normal_fragment_maps:kx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Gx,opaque_fragment:Wx,packing:Xx,premultiplied_alpha_fragment:qx,project_vertex:Zx,dithering_fragment:Yx,dithering_pars_fragment:Kx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:Qx,shadowmap_vertex:e_,shadowmask_pars_fragment:t_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:c_,tonemapping_pars_fragment:l_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:d_,uv_pars_vertex:f_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:x_,backgroundCube_vert:__,backgroundCube_frag:y_,cube_vert:v_,cube_frag:M_,depth_vert:b_,depth_frag:S_,distanceRGBA_vert:E_,distanceRGBA_frag:w_,equirect_vert:T_,equirect_frag:A_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:I_,meshbasic_frag:P_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:B_,meshphong_frag:z_,meshphysical_vert:H_,meshphysical_frag:k_,meshtoon_vert:V_,meshtoon_frag:G_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Z_,sprite_vert:Y_,sprite_frag:K_},Ve={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},vi={basic:{uniforms:gn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:gn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ht(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:gn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:gn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:gn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ht(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:gn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:gn([Ve.points,Ve.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:gn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:gn([Ve.common,Ve.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:gn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:gn([Ve.sprite,Ve.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:gn([Ve.common,Ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:gn([Ve.lights,Ve.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};vi.physical={uniforms:gn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var hl={r:0,b:0,g:0},Os=new Un,J_=new Ke;function $_(i,e,t,n,s,r,o){let a=new ht(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,T=g(_);T===null?p(a,c):T&&T.isColor&&(p(T,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===jo)?(h===void 0&&(h=new St(new Qt(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Fs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(y.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(Os)),h.material.toneMapped=At.getTransfer(T.colorSpace)!==Bt,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new St(new Yt(2,2),new ri({name:"BackgroundMaterial",uniforms:Fs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=At.getTransfer(T.colorSpace)!==Bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(hl,Xh(i)),n.buffers.color.setClear(hl.r,hl.g,hl.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:m,dispose:v}}function j_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,D,F,B,$){let U=!1,ee=u(B,F,D);r!==ee&&(r=ee,l(r.object)),U=d(S,B,F,$),U&&g(S,B,F,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(S,D,F,B),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,D,F){let B=F.wireframe===!0,$=n[S.id];$===void 0&&($={},n[S.id]=$);let U=$[D.id];U===void 0&&(U={},$[D.id]=U);let ee=U[B];return ee===void 0&&(ee=f(c()),U[B]=ee),ee}function f(S){let D=[],F=[],B=[];for(let $=0;$<t;$++)D[$]=0,F[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,D,F,B){let $=r.attributes,U=D.attributes,ee=0,pe=F.getAttributes();for(let j in pe)if(pe[j].location>=0){let xe=$[j],Ce=U[j];if(Ce===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(Ce=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(Ce=S.instanceColor)),xe===void 0||xe.attribute!==Ce||Ce&&xe.data!==Ce.data)return!0;ee++}return r.attributesNum!==ee||r.index!==B}function g(S,D,F,B){let $={},U=D.attributes,ee=0,pe=F.getAttributes();for(let j in pe)if(pe[j].location>=0){let xe=U[j];xe===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor));let Ce={};Ce.attribute=xe,xe&&xe.data&&(Ce.data=xe.data),$[j]=Ce,ee++}r.attributes=$,r.attributesNum=ee,r.index=B}function x(){let S=r.newAttributes;for(let D=0,F=S.length;D<F;D++)S[D]=0}function m(S){p(S,0)}function p(S,D){let F=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;F[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),$[S]!==D&&(i.vertexAttribDivisor(S,D),$[S]=D)}function v(){let S=r.newAttributes,D=r.enabledAttributes;for(let F=0,B=D.length;F<B;F++)D[F]!==S[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function _(S,D,F,B,$,U,ee){ee===!0?i.vertexAttribIPointer(S,D,F,$,U):i.vertexAttribPointer(S,D,F,B,$,U)}function y(S,D,F,B){x();let $=B.attributes,U=F.getAttributes(),ee=D.defaultAttributeValues;for(let pe in U){let j=U[pe];if(j.location>=0){let ye=$[pe];if(ye===void 0&&(pe==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),pe==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),ye!==void 0){let xe=ye.normalized,Ce=ye.itemSize,Xe=e.get(ye);if(Xe===void 0)continue;let qe=Xe.buffer,je=Xe.type,pt=Xe.bytesPerElement,Z=je===i.INT||je===i.UNSIGNED_INT||ye.gpuType===Cc;if(ye.isInterleavedBufferAttribute){let me=ye.data,De=me.stride,Le=ye.offset;if(me.isInstancedInterleavedBuffer){for(let Oe=0;Oe<j.locationSize;Oe++)p(j.location+Oe,me.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Oe=0;Oe<j.locationSize;Oe++)m(j.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let Oe=0;Oe<j.locationSize;Oe++)_(j.location+Oe,Ce/j.locationSize,je,xe,De*pt,(Le+Ce/j.locationSize*Oe)*pt,Z)}else{if(ye.isInstancedBufferAttribute){for(let me=0;me<j.locationSize;me++)p(j.location+me,ye.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let me=0;me<j.locationSize;me++)m(j.location+me);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let me=0;me<j.locationSize;me++)_(j.location+me,Ce/j.locationSize,je,xe,Ce*pt,Ce/j.locationSize*me*pt,Z)}}else if(ee!==void 0){let xe=ee[pe];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(j.location,xe);break;case 3:i.vertexAttrib3fv(j.location,xe);break;case 4:i.vertexAttrib4fv(j.location,xe);break;default:i.vertexAttrib1fv(j.location,xe)}}}}v()}function T(){I();for(let S in n){let D=n[S];for(let F in D){let B=D[F];for(let $ in B)h(B[$].object),delete B[$];delete D[F]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let F in D){let B=D[F];for(let $ in B)h(B[$].object),delete B[$];delete D[F]}delete n[S.id]}function A(S){for(let D in n){let F=n[D];if(F[S.id]===void 0)continue;let B=F[S.id];for(let $ in B)h(B[$].object),delete B[$];delete F[S.id]}}function I(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Q_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ey(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Yn&&!I)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:T,maxSamples:M}}function ty(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ui,a=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,_=v*4,y=p.clippingState||null;c.value=y,y=h(g,f,_,d);for(let T=0;T!==_;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function ny(i){let e=new WeakMap;function t(o,a){return a===es?o.mapping=Ds:a===Ac&&(o.mapping=Ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===es||a===Ac)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _r(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Fr=4,ap=[.125,.215,.35,.446,.526,.582],Hs=20,Jh=new Ps,cp=new ht,$h=null,jh=0,Qh=0,eu=!1,zs=(1+Math.sqrt(5))/2,Ur=1/zs,lp=[new L(-zs,Ur,0),new L(zs,Ur,0),new L(-Ur,0,zs),new L(Ur,0,zs),new L(0,zs,-Ur),new L(0,zs,Ur),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],iy=new L,fl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=iy}=r;$h=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($h,jh,Qh),this._renderer.xr.enabled=eu,e.scissorTest=!1,ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$h=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ns,format:zn,colorSpace:ln,depthBuffer:!1},s=hp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sy(r)),this._blurMaterial=ry(r,e,t)}return s}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,Jh)}_sceneToCubeUV(e,t,n,s,r){let c=new $t(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(cp),u.toneMapping=zi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new jt({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new St(new Qt,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(cp),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let T=this._cubeSize;ul(s,y*T,_>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ds||e.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ul(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Jh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lp[(s-r-1)%lp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Hs;m>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);let p=[],v=0;for(let A=0;A<Hs;++A){let I=A/x,b=Math.exp(-I*I/2);p.push(b),A===0?v+=b:A<m&&(v+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[s],T=3*y*(s>_-Fr?s-_+Fr:0),M=4*(this._cubeSize-y);ul(t,T,M,3*y,2*y),c.setRenderTarget(t),c.render(u,Jh)}};function sy(i){let e=[],t=[],n=[],s=i,r=i-Fr+1+ap.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Fr?c=ap[o-i+Fr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,I=M>2?0:-1,b=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];v.set(b,x*g*M),_.set(f,m*g*M);let S=[M,M,M,M,M,M];y.set(S,p*g*M)}let T=new Lt;T.setAttribute("position",new Wt(v,x)),T.setAttribute("uv",new Wt(_,m)),T.setAttribute("faceIndex",new Wt(y,p)),e.push(T),s>Fr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hp(i,e,t){let n=new fi(i,e,t);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ul(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ry(i,e,t){let n=new Float32Array(Hs),s=new L(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function up(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function dp(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function oy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===es||c===Ac,h=c===Ds||c===Ns;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new fl(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new fl(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ay(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cy(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let T=v[_+0],M=v[_+1],A=v[_+2];f.push(T,M,M,A,A,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let T=_+0,M=_+1,A=_+2;f.push(T,M,M,A,A,T)}}else return;let m=new(Wh(f)?Ss:bs)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ly(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function uy(i,e,t){let n=new WeakMap,s=new Nt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*u),A=new mo(M,y,T,u);A.type=Yn,A.needsUpdate=!0;let I=_*4;for(let S=0;S<u;S++){let D=m[S],F=p[S],B=v[S],$=y*T*4*S;for(let U=0;U<D.count;U++){let ee=U*I;d===!0&&(s.fromBufferAttribute(D,U),M[$+ee+0]=s.x,M[$+ee+1]=s.y,M[$+ee+2]=s.z,M[$+ee+3]=0),g===!0&&(s.fromBufferAttribute(F,U),M[$+ee+4]=s.x,M[$+ee+5]=s.y,M[$+ee+6]=s.z,M[$+ee+7]=0),x===!0&&(s.fromBufferAttribute(B,U),M[$+ee+8]=s.x,M[$+ee+9]=s.y,M[$+ee+10]=s.z,M[$+ee+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new be(y,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Pp=new en,fp=new Ao(1,1),Lp=new mo,Dp=new tc,Np=new _o,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),_p=new Float32Array(4);function Br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;_p.set(n),i.uniformMatrix2fv(this.addr,!1,_p),nn(t,n)}}function _y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),nn(t,n)}}function yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),nn(t,n)}}function vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fp.compareFunction=kh,r=fp):r=Pp,t.setTexture2D(e||r,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dp,s)}function Iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Np,s)}function Py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lp,s)}function Ly(i){switch(i){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return xy;case 35675:return _y;case 35676:return yy;case 5124:case 35670:return vy;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return Sy;case 5125:return Ey;case 36294:return wy;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Py}}function Dy(i,e){i.uniform1fv(this.addr,e)}function Ny(i,e){let t=Br(e,this.size,2);i.uniform2fv(this.addr,t)}function Uy(i,e){let t=Br(e,this.size,3);i.uniform3fv(this.addr,t)}function Fy(i,e){let t=Br(e,this.size,4);i.uniform4fv(this.addr,t)}function Oy(i,e){let t=Br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function By(i,e){let t=Br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zy(i,e){let t=Br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hy(i,e){i.uniform1iv(this.addr,e)}function ky(i,e){i.uniform2iv(this.addr,e)}function Vy(i,e){i.uniform3iv(this.addr,e)}function Gy(i,e){i.uniform4iv(this.addr,e)}function Wy(i,e){i.uniform1uiv(this.addr,e)}function Xy(i,e){i.uniform2uiv(this.addr,e)}function qy(i,e){i.uniform3uiv(this.addr,e)}function Zy(i,e){i.uniform4uiv(this.addr,e)}function Yy(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Pp,r[o])}function Ky(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Dp,r[o])}function Jy(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Np,r[o])}function $y(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lp,r[o])}function jy(i){switch(i){case 5126:return Dy;case 35664:return Ny;case 35665:return Uy;case 35666:return Fy;case 35674:return Oy;case 35675:return By;case 35676:return zy;case 5124:case 35670:return Hy;case 35667:case 35671:return ky;case 35668:case 35672:return Vy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return $y}}var nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ly(t.type)}},iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function yp(i,e){i.seq.push(e),i.map[e.id]=e}function Qy(i,e,t){let n=i.name,s=n.length;for(tu.lastIndex=0;;){let r=tu.exec(n),o=tu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yp(t,l===void 0?new nu(a,i,e):new iu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new su(a),yp(t,u)),t=u}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Qy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var e1=37297,t1=0;function n1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Mp=new gt;function i1(i){At._getMatrix(Mp,At.workingColorSpace,i);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case fo:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+n1(i.getShaderSource(e),a)}else return r}function s1(i,e){let t=i1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function r1(i,e){let t;switch(e){case Lf:t="Linear";break;case Df:t="Reinhard";break;case Nf:t="Cineon";break;case Tc:t="ACESFilmic";break;case Ff:t="AgX";break;case Of:t="Neutral";break;case Uf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new L;function o1(){At.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function c1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sa(i){return i!==""}function Sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(i){return i.replace(h1,d1)}var u1=new Map;function d1(i,e){let t=xt[e];if(t===void 0){let n=u1.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(f1,p1)}function p1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function m1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$o?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function g1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case Ns:e="ENVMAP_TYPE_CUBE";break;case jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ns&&(e="ENVMAP_MODE_REFRACTION"),e}function _1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ih:e="ENVMAP_BLENDING_MULTIPLY";break;case If:e="ENVMAP_BLENDING_MIX";break;case Pf:e="ENVMAP_BLENDING_ADD";break}return e}function y1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function v1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=m1(t),l=g1(t),h=x1(t),u=_1(t),f=y1(t),d=a1(t),g=c1(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(m=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?xt.tonemapping_pars_fragment:"",t.toneMapping!==zi?r1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,s1("linearToOutputTexel",t.outputColorSpace),o1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=ru(o),o=Sp(o,t),o=Ep(o,t),a=ru(a),a=Sp(a,t),a=Ep(a,t),o=wp(o),a=wp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,y=v+p+a,T=vp(s,s.VERTEX_SHADER,_),M=vp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(T)||"",$=s.getShaderInfoLog(M)||"",U=F.trim(),ee=B.trim(),pe=$.trim(),j=!0,ye=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,M);else{let xe=bp(s,T,"vertex"),Ce=bp(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+xe+`
`+Ce)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(ee===""||pe==="")&&(ye=!1);ye&&(D.diagnostics={runnable:j,programLog:U,vertexShader:{log:ee,prefix:m},fragmentShader:{log:pe,prefix:p}})}s.deleteShader(T),s.deleteShader(M),I=new Or(s,x),b=l1(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,e1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=M,this}var M1=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new au(e),t.set(e,n)),n}},au=class{constructor(e){this.id=M1++,this.code=e,this.usedTimes=0}};function b1(i,e,t,n,s,r,o){let a=new go,c=new ou,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,D,F,B){let $=F.fog,U=B.geometry,ee=b.isMeshStandardMaterial?F.environment:null,pe=(b.isMeshStandardMaterial?t:e).get(b.envMap||ee),j=pe&&pe.mapping===jo?pe.image.height:null,ye=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let xe=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Ce=xe!==void 0?xe.length:0,Xe=0;U.morphAttributes.position!==void 0&&(Xe=1),U.morphAttributes.normal!==void 0&&(Xe=2),U.morphAttributes.color!==void 0&&(Xe=3);let qe,je,pt,Z;if(ye){let nt=vi[ye];qe=nt.vertexShader,je=nt.fragmentShader}else qe=b.vertexShader,je=b.fragmentShader,c.update(b),pt=c.getVertexShaderID(b),Z=c.getFragmentShaderID(b);let me=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,Oe=B.isBatchedMesh===!0,ot=!!b.map,Ue=!!b.matcap,N=!!pe,de=!!b.aoMap,te=!!b.lightMap,ae=!!b.bumpMap,fe=!!b.normalMap,z=!!b.displacementMap,K=!!b.emissiveMap,ne=!!b.metalnessMap,ge=!!b.roughnessMap,Pe=b.anisotropy>0,C=b.clearcoat>0,E=b.dispersion>0,q=b.iridescence>0,ie=b.sheen>0,ce=b.transmission>0,le=Pe&&!!b.anisotropyMap,Je=C&&!!b.clearcoatMap,Ie=C&&!!b.clearcoatNormalMap,He=C&&!!b.clearcoatRoughnessMap,ke=q&&!!b.iridescenceMap,Se=q&&!!b.iridescenceThicknessMap,Be=ie&&!!b.sheenColorMap,tt=ie&&!!b.sheenRoughnessMap,Qe=!!b.specularMap,ze=!!b.specularColorMap,lt=!!b.specularIntensityMap,G=ce&&!!b.transmissionMap,R=ce&&!!b.thicknessMap,H=!!b.gradientMap,Y=!!b.alphaMap,V=b.alphaTest>0,X=!!b.alphaHash,oe=!!b.extensions,ve=zi;b.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(ve=i.toneMapping);let rt={shaderID:ye,shaderType:b.type,shaderName:b.name,vertexShader:qe,fragmentShader:je,defines:b.defines,customVertexShaderID:pt,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Oe,batchingColor:Oe&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ln,alphaToCoverage:!!b.alphaToCoverage,map:ot,matcap:Ue,envMap:N,envMapMode:N&&pe.mapping,envMapCubeUVHeight:j,aoMap:de,lightMap:te,bumpMap:ae,normalMap:fe,displacementMap:f&&z,emissiveMap:K,normalMapObjectSpace:fe&&b.normalMapType===Vf,normalMapTangentSpace:fe&&b.normalMapType===Hh,metalnessMap:ne,roughnessMap:ge,anisotropy:Pe,anisotropyMap:le,clearcoat:C,clearcoatMap:Je,clearcoatNormalMap:Ie,clearcoatRoughnessMap:He,dispersion:E,iridescence:q,iridescenceMap:ke,iridescenceThicknessMap:Se,sheen:ie,sheenColorMap:Be,sheenRoughnessMap:tt,specularMap:Qe,specularColorMap:ze,specularIntensityMap:lt,transmission:ce,transmissionMap:G,thicknessMap:R,gradientMap:H,opaque:b.transparent===!1&&b.blending===gs&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:V,alphaHash:X,combine:b.combine,mapUv:ot&&x(b.map.channel),aoMapUv:de&&x(b.aoMap.channel),lightMapUv:te&&x(b.lightMap.channel),bumpMapUv:ae&&x(b.bumpMap.channel),normalMapUv:fe&&x(b.normalMap.channel),displacementMapUv:z&&x(b.displacementMap.channel),emissiveMapUv:K&&x(b.emissiveMap.channel),metalnessMapUv:ne&&x(b.metalnessMap.channel),roughnessMapUv:ge&&x(b.roughnessMap.channel),anisotropyMapUv:le&&x(b.anisotropyMap.channel),clearcoatMapUv:Je&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:tt&&x(b.sheenRoughnessMap.channel),specularMapUv:Qe&&x(b.specularMap.channel),specularColorMapUv:ze&&x(b.specularColorMap.channel),specularIntensityMapUv:lt&&x(b.specularIntensityMap.channel),transmissionMapUv:G&&x(b.transmissionMap.channel),thicknessMapUv:R&&x(b.thicknessMap.channel),alphaMapUv:Y&&x(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(fe||Pe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(ot||Y),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:De,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:ot&&b.map.isVideoTexture===!0&&At.getTransfer(b.map.colorSpace)===Bt,decodeVideoTextureEmissive:K&&b.emissiveMap.isVideoTexture===!0&&At.getTransfer(b.emissiveMap.colorSpace)===Bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zt,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:oe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&b.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(v(S,b),_(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let S=g[b.type],D;if(S){let F=vi[S];D=Qf.clone(F.uniforms)}else D=b.uniforms;return D}function T(b,S){let D;for(let F=0,B=h.length;F<B;F++){let $=h[F];if($.cacheKey===S){D=$,++D.usedTimes;break}}return D===void 0&&(D=new v1(i,S,b,r),h.push(D)),D}function M(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:I}}function S1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||E1),n.length>1&&n.sort(f||Ap),s.length>1&&s.sort(f||Ap)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function w1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Rp,i.set(n,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function T1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ht};break;case"SpotLight":t={position:new L,direction:new L,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function A1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R1=0;function C1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I1(i){let e=new T1,t=A1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Ke,o=new Ke;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,T=0,M=0,A=0;l.sort(C1);for(let b=0,S=l.length;b<S;b++){let D=l[b],F=D.color,B=D.intensity,$=D.distance,U=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(D.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(D.sh.coefficients[ee],B);A++}else if(D.isDirectionalLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let pe=D.shadow,j=t.get(D);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=D.shadow.matrix,v++}n.directional[d]=ee,d++}else if(D.isSpotLight){let ee=e.get(D);ee.position.setFromMatrixPosition(D.matrixWorld),ee.color.copy(F).multiplyScalar(B),ee.distance=$,ee.coneCos=Math.cos(D.angle),ee.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ee.decay=D.decay,n.spot[x]=ee;let pe=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,pe.updateMatrices(D),D.castShadow&&M++),n.spotLightMatrix[x]=pe.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=U,y++}x++}else if(D.isRectAreaLight){let ee=e.get(D);ee.color.copy(F).multiplyScalar(B),ee.halfWidth.set(D.width*.5,0,0),ee.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=ee,m++}else if(D.isPointLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),ee.distance=D.distance,ee.decay=D.decay,D.castShadow){let pe=D.shadow,j=t.get(D);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,j.shadowCameraNear=pe.camera.near,j.shadowCameraFar=pe.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=D.shadow.matrix,_++}n.point[g]=ee,g++}else if(D.isHemisphereLight){let ee=e.get(D);ee.skyColor.copy(D.color).multiplyScalar(B),ee.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[p]=ee,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==_||I.numSpotShadows!==y||I.numSpotMaps!==T||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=_,I.numSpotShadows=y,I.numSpotMaps=T,I.numLightProbes=A,n.version=R1++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Cp(i){let e=new I1(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function P1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cp(i),e.set(s,[a])):r>=o.length?(a=new Cp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`;function N1(i,e,t){let n=new br,s=new be,r=new be,o=new Nt,a=new hc({depthPacking:kf}),c=new uc,l={},h=t.maxTextureSize,u={[si]:Mn,[Mn]:si,[Zt]:Zt},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let p=this.type;this.render=function(M,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Bi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==yi&&this.type===yi,$=p===yi&&this.type!==yi;for(let U=0,ee=M.length;U<ee;U++){let pe=M[U],j=pe.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ye=j.getFrameExtents();if(s.multiply(ye),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ye.x),s.x=r.x*ye.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ye.y),s.y=r.y*ye.y,j.mapSize.y=r.y)),j.map===null||B===!0||$===!0){let Ce=this.type!==yi?{minFilter:an,magFilter:an}:{};j.map!==null&&j.map.dispose(),j.map=new fi(s.x,s.y,Ce),j.map.texture.name=pe.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let xe=j.getViewportCount();for(let Ce=0;Ce<xe;Ce++){let Xe=j.getViewport(Ce);o.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),F.viewport(o),j.updateMatrices(pe,Ce),n=j.getFrustum(),y(A,I,j.camera,pe,this.type)}j.isPointLightShadow!==!0&&this.type===yi&&v(j,I),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,D)};function v(M,A){let I=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new fi(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,I,d,x,null)}function _(M,A,I,b){let S=null,D=I.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)S=D;else if(S=I.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=S.uuid,B=A.uuid,$=l[F];$===void 0&&($={},l[F]=$);let U=$[B];U===void 0&&(U=S.clone(),$[B]=U,A.addEventListener("dispose",T)),S=U}if(S.visible=A.visible,S.wireframe=A.wireframe,b===yi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=I}return S}function y(M,A,I,b,S){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===yi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,M.matrixWorld);let B=e.update(M),$=M.material;if(Array.isArray($)){let U=B.groups;for(let ee=0,pe=U.length;ee<pe;ee++){let j=U[ee],ye=$[j.materialIndex];if(ye&&ye.visible){let xe=_(M,ye,b,S);M.onBeforeShadow(i,M,A,I,B,xe,j),i.renderBufferDirect(I,null,B,xe,M,j),M.onAfterShadow(i,M,A,I,B,xe,j)}}}else if($.visible){let U=_(M,$,b,S);M.onBeforeShadow(i,M,A,I,B,U,null),i.renderBufferDirect(I,null,B,U,M,null),M.onAfterShadow(i,M,A,I,B,U,null)}}let F=M.children;for(let B=0,$=F.length;B<$;B++)y(F[B],A,I,b,S)}function T(M){M.target.removeEventListener("dispose",T);for(let I in l){let b=l[I],S=M.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var U1={[yc]:vc,[Mc]:Ec,[bc]:wc,[xs]:Sc,[vc]:yc,[Ec]:Mc,[wc]:bc,[Sc]:xs};function F1(i,e){function t(){let G=!1,R=new Nt,H=null,Y=new Nt(0,0,0,0);return{setMask:function(V){H!==V&&!G&&(i.colorMask(V,V,V,V),H=V)},setLocked:function(V){G=V},setClear:function(V,X,oe,ve,rt){rt===!0&&(V*=ve,X*=ve,oe*=ve),R.set(V,X,oe,ve),Y.equals(R)===!1&&(i.clearColor(V,X,oe,ve),Y.copy(R))},reset:function(){G=!1,H=null,Y.set(-1,0,0,0)}}}function n(){let G=!1,R=!1,H=null,Y=null,V=null;return{setReversed:function(X){if(R!==X){let oe=e.get("EXT_clip_control");X?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),R=X;let ve=V;V=null,this.setClear(ve)}},getReversed:function(){return R},setTest:function(X){X?me(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(X){H!==X&&!G&&(i.depthMask(X),H=X)},setFunc:function(X){if(R&&(X=U1[X]),Y!==X){switch(X){case yc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=X}},setLocked:function(X){G=X},setClear:function(X){V!==X&&(R&&(X=1-X),i.clearDepth(X),V=X)},reset:function(){G=!1,H=null,Y=null,V=null,R=!1}}}function s(){let G=!1,R=null,H=null,Y=null,V=null,X=null,oe=null,ve=null,rt=null;return{setTest:function(nt){G||(nt?me(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(nt){R!==nt&&!G&&(i.stencilMask(nt),R=nt)},setFunc:function(nt,Rt,Ct){(H!==nt||Y!==Rt||V!==Ct)&&(i.stencilFunc(nt,Rt,Ct),H=nt,Y=Rt,V=Ct)},setOp:function(nt,Rt,Ct){(X!==nt||oe!==Rt||ve!==Ct)&&(i.stencilOp(nt,Rt,Ct),X=nt,oe=Rt,ve=Ct)},setLocked:function(nt){G=nt},setClear:function(nt){rt!==nt&&(i.clearStencil(nt),rt=nt)},reset:function(){G=!1,R=null,H=null,Y=null,V=null,X=null,oe=null,ve=null,rt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,T=null,M=null,A=new ht(0,0,0),I=0,b=!1,S=null,D=null,F=null,B=null,$=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,pe=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(j)[1]),ee=pe>=1):j.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ee=pe>=2);let ye=null,xe={},Ce=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),qe=new Nt().fromArray(Ce),je=new Nt().fromArray(Xe);function pt(G,R,H,Y){let V=new Uint8Array(4),X=i.createTexture();i.bindTexture(G,X),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<H;oe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(R,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,V):i.texImage2D(R+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,V);return X}let Z={};Z[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(xs),ae(!1),fe(Th),me(i.CULL_FACE),de(Bi);function me(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function De(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Le(G,R){return u[G]!==R?(i.bindFramebuffer(G,R),u[G]=R,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=R),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=R),!0):!1}function Oe(G,R){let H=d,Y=!1;if(G){H=f.get(R),H===void 0&&(H=[],f.set(R,H));let V=G.textures;if(H.length!==V.length||H[0]!==i.COLOR_ATTACHMENT0){for(let X=0,oe=V.length;X<oe;X++)H[X]=i.COLOR_ATTACHMENT0+X;H.length=V.length,Y=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,Y=!0);Y&&i.drawBuffers(H)}function ot(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let Ue={[$i]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};Ue[mf]=i.MIN,Ue[gf]=i.MAX;let N={[xf]:i.ZERO,[_f]:i.ONE,[yf]:i.SRC_COLOR,[Ja]:i.SRC_ALPHA,[wf]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[$a]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[bf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[Rf]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function de(G,R,H,Y,V,X,oe,ve,rt,nt){if(G===Bi){x===!0&&(De(i.BLEND),x=!1);return}if(x===!1&&(me(i.BLEND),x=!0),G!==df){if(G!==m||nt!==b){if((p!==$i||y!==$i)&&(i.blendEquation(i.FUNC_ADD),p=$i,y=$i),nt)switch(G){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ah:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ah:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,_=null,T=null,M=null,A.set(0,0,0),I=0,m=G,b=nt}return}V=V||R,X=X||H,oe=oe||Y,(R!==p||V!==y)&&(i.blendEquationSeparate(Ue[R],Ue[V]),p=R,y=V),(H!==v||Y!==_||X!==T||oe!==M)&&(i.blendFuncSeparate(N[H],N[Y],N[X],N[oe]),v=H,_=Y,T=X,M=oe),(ve.equals(A)===!1||rt!==I)&&(i.blendColor(ve.r,ve.g,ve.b,rt),A.copy(ve),I=rt),m=G,b=!1}function te(G,R){G.side===Zt?De(i.CULL_FACE):me(i.CULL_FACE);let H=G.side===Mn;R&&(H=!H),ae(H),G.blending===gs&&G.transparent===!1?de(Bi):de(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Y=G.stencilWrite;a.setTest(Y),Y&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),K(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(G){S!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),S=G)}function fe(G){G!==lf?(me(i.CULL_FACE),G!==D&&(G===Th?i.cullFace(i.BACK):G===hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),D=G}function z(G){G!==F&&(ee&&i.lineWidth(G),F=G)}function K(G,R,H){G?(me(i.POLYGON_OFFSET_FILL),(B!==R||$!==H)&&(i.polygonOffset(R,H),B=R,$=H)):De(i.POLYGON_OFFSET_FILL)}function ne(G){G?me(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function ge(G){G===void 0&&(G=i.TEXTURE0+U-1),ye!==G&&(i.activeTexture(G),ye=G)}function Pe(G,R,H){H===void 0&&(ye===null?H=i.TEXTURE0+U-1:H=ye);let Y=xe[H];Y===void 0&&(Y={type:void 0,texture:void 0},xe[H]=Y),(Y.type!==G||Y.texture!==R)&&(ye!==H&&(i.activeTexture(H),ye=H),i.bindTexture(G,R||Z[G]),Y.type=G,Y.texture=R)}function C(){let G=xe[ye];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function He(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(G){qe.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),qe.copy(G))}function tt(G){je.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),je.copy(G))}function Qe(G,R){let H=l.get(R);H===void 0&&(H=new WeakMap,l.set(R,H));let Y=H.get(G);Y===void 0&&(Y=i.getUniformBlockIndex(R,G.name),H.set(G,Y))}function ze(G,R){let Y=l.get(R).get(G);c.get(R)!==Y&&(i.uniformBlockBinding(R,Y,G.__bindingPointIndex),c.set(R,Y))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ye=null,xe={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,T=null,M=null,A=new ht(0,0,0),I=0,b=!1,S=null,D=null,F=null,B=null,$=null,qe.set(0,0,i.canvas.width,i.canvas.height),je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:De,bindFramebuffer:Le,drawBuffers:Oe,useProgram:ot,setBlending:de,setMaterial:te,setFlipSided:ae,setCullFace:fe,setLineWidth:z,setPolygonOffset:K,setScissorTest:ne,activeTexture:ge,bindTexture:Pe,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:ke,texImage3D:Se,updateUBOMapping:Qe,uniformBlockBinding:ze,texStorage2D:Ie,texStorage3D:He,texSubImage2D:ie,texSubImage3D:ce,compressedTexSubImage2D:le,compressedTexSubImage3D:Je,scissor:Be,viewport:tt,reset:lt}}function O1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return d?new OffscreenCanvas(C,E):pr("canvas")}function x(C,E,q){let ie=1,ce=Pe(C);if((ce.width>q||ce.height>q)&&(ie=q/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(ie*ce.width),Je=Math.floor(ie*ce.height);u===void 0&&(u=g(le,Je));let Ie=E?g(le,Je):u;return Ie.width=le,Ie.height=Je,Ie.getContext("2d").drawImage(C,0,0,le,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+le+"x"+Je+")."),Ie}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,E,q,ie,ce=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let le=E;if(E===i.RED&&(q===i.FLOAT&&(le=i.R32F),q===i.HALF_FLOAT&&(le=i.R16F),q===i.UNSIGNED_BYTE&&(le=i.R8)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(le=i.R8UI),q===i.UNSIGNED_SHORT&&(le=i.R16UI),q===i.UNSIGNED_INT&&(le=i.R32UI),q===i.BYTE&&(le=i.R8I),q===i.SHORT&&(le=i.R16I),q===i.INT&&(le=i.R32I)),E===i.RG&&(q===i.FLOAT&&(le=i.RG32F),q===i.HALF_FLOAT&&(le=i.RG16F),q===i.UNSIGNED_BYTE&&(le=i.RG8)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(le=i.RG8UI),q===i.UNSIGNED_SHORT&&(le=i.RG16UI),q===i.UNSIGNED_INT&&(le=i.RG32UI),q===i.BYTE&&(le=i.RG8I),q===i.SHORT&&(le=i.RG16I),q===i.INT&&(le=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(le=i.RGB8UI),q===i.UNSIGNED_SHORT&&(le=i.RGB16UI),q===i.UNSIGNED_INT&&(le=i.RGB32UI),q===i.BYTE&&(le=i.RGB8I),q===i.SHORT&&(le=i.RGB16I),q===i.INT&&(le=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),q===i.UNSIGNED_INT&&(le=i.RGBA32UI),q===i.BYTE&&(le=i.RGBA8I),q===i.SHORT&&(le=i.RGBA16I),q===i.INT&&(le=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),E===i.RGBA){let Je=ce?fo:At.getTransfer(ie);q===i.FLOAT&&(le=i.RGBA32F),q===i.HALF_FLOAT&&(le=i.RGBA16F),q===i.UNSIGNED_BYTE&&(le=Je===Bt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(C,E){let q;return C?E===null||E===ts||E===Lr?q=i.DEPTH24_STENCIL8:E===Yn?q=i.DEPTH32F_STENCIL8:E===Pr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ts||E===Lr?q=i.DEPTH_COMPONENT24:E===Yn?q=i.DEPTH_COMPONENT32F:E===Pr&&(q=i.DEPTH_COMPONENT16),q}function T(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==an&&C.minFilter!==cn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function M(C){let E=C.target;E.removeEventListener("dispose",M),I(E),E.isVideoTexture&&h.delete(E)}function A(C){let E=C.target;E.removeEventListener("dispose",A),S(E)}function I(C){let E=n.get(C);if(E.__webglInit===void 0)return;let q=C.source,ie=f.get(q);if(ie){let ce=ie[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(C),Object.keys(ie).length===0&&f.delete(q)}n.remove(C)}function b(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let q=C.source,ie=f.get(q);delete ie[E.__cacheKey],o.memory.textures--}function S(C){let E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let ce=0;ce<E.__webglFramebuffer[ie].length;ce++)i.deleteFramebuffer(E.__webglFramebuffer[ie][ce]);else i.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)i.deleteFramebuffer(E.__webglFramebuffer[ie]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=C.textures;for(let ie=0,ce=q.length;ie<ce;ie++){let le=n.get(q[ie]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(q[ie])}n.remove(C)}let D=0;function F(){D=0}function B(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function $(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function U(C,E){let q=n.get(C);if(C.isVideoTexture&&ne(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let ie=C.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(q,C,E);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function ee(C,E){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Z(q,C,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function pe(C,E){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Z(q,C,E);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function j(C,E){let q=n.get(C);if(C.version>0&&q.__version!==C.version){me(q,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let ye={[Zn]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[dr]:i.MIRRORED_REPEAT},xe={[an]:i.NEAREST,[Rc]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},Ce={[Gf]:i.NEVER,[Kf]:i.ALWAYS,[Wf]:i.LESS,[kh]:i.LEQUAL,[Xf]:i.EQUAL,[Yf]:i.GEQUAL,[qf]:i.GREATER,[Zf]:i.NOTEQUAL};function Xe(C,E){if(E.type===Yn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===cn||E.magFilter===Ir||E.magFilter===Us||E.magFilter===On||E.minFilter===cn||E.minFilter===Ir||E.minFilter===Us||E.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ye[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ye[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ye[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,xe[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,xe[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===an||E.minFilter!==Us&&E.minFilter!==On||E.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function qe(C,E){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",M));let ie=E.source,ce=f.get(ie);ce===void 0&&(ce={},f.set(ie,ce));let le=$(E);if(le!==C.__cacheKey){ce[le]===void 0&&(ce[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ce[le].usedTimes++;let Je=ce[C.__cacheKey];Je!==void 0&&(ce[C.__cacheKey].usedTimes--,Je.usedTimes===0&&b(E)),C.__cacheKey=le,C.__webglTexture=ce[le].texture}return q}function je(C,E,q){return Math.floor(Math.floor(C/q)/E)}function pt(C,E,q,ie){let le=C.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,ie,E.data);else{le.sort((Se,Be)=>Se.start-Be.start);let Je=0;for(let Se=1;Se<le.length;Se++){let Be=le[Je],tt=le[Se],Qe=Be.start+Be.count,ze=je(tt.start,E.width,4),lt=je(Be.start,E.width,4);tt.start<=Qe+1&&ze===lt&&je(tt.start+tt.count-1,E.width,4)===ze?Be.count=Math.max(Be.count,tt.start+tt.count-Be.start):(++Je,le[Je]=tt)}le.length=Je+1;let Ie=i.getParameter(i.UNPACK_ROW_LENGTH),He=i.getParameter(i.UNPACK_SKIP_PIXELS),ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Se=0,Be=le.length;Se<Be;Se++){let tt=le[Se],Qe=Math.floor(tt.start/4),ze=Math.ceil(tt.count/4),lt=Qe%E.width,G=Math.floor(Qe/E.width),R=ze,H=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,lt,G,R,H,q,ie,E.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function Z(C,E,q){let ie=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=i.TEXTURE_3D);let ce=qe(C,E),le=E.source;t.bindTexture(ie,C.__webglTexture,i.TEXTURE0+q);let Je=n.get(le);if(le.version!==Je.__version||ce===!0){t.activeTexture(i.TEXTURE0+q);let Ie=At.getPrimaries(At.workingColorSpace),He=E.colorSpace===Hi?null:At.getPrimaries(E.colorSpace),ke=E.colorSpace===Hi||Ie===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Se=x(E.image,!1,s.maxTextureSize);Se=ge(E,Se);let Be=r.convert(E.format,E.colorSpace),tt=r.convert(E.type),Qe=_(E.internalFormat,Be,tt,E.colorSpace,E.isVideoTexture);Xe(ie,E);let ze,lt=E.mipmaps,G=E.isVideoTexture!==!0,R=Je.__version===void 0||ce===!0,H=le.dataReady,Y=T(E,Se);if(E.isDepthTexture)Qe=y(E.format===Dr,E.type),R&&(G?t.texStorage2D(i.TEXTURE_2D,1,Qe,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,Qe,Se.width,Se.height,0,Be,tt,null));else if(E.isDataTexture)if(lt.length>0){G&&R&&t.texStorage2D(i.TEXTURE_2D,Y,Qe,lt[0].width,lt[0].height);for(let V=0,X=lt.length;V<X;V++)ze=lt[V],G?H&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,ze.width,ze.height,Be,tt,ze.data):t.texImage2D(i.TEXTURE_2D,V,Qe,ze.width,ze.height,0,Be,tt,ze.data);E.generateMipmaps=!1}else G?(R&&t.texStorage2D(i.TEXTURE_2D,Y,Qe,Se.width,Se.height),H&&pt(E,Se,Be,tt)):t.texImage2D(i.TEXTURE_2D,0,Qe,Se.width,Se.height,0,Be,tt,Se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&R&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Y,Qe,lt[0].width,lt[0].height,Se.depth);for(let V=0,X=lt.length;V<X;V++)if(ze=lt[V],E.format!==zn)if(Be!==null)if(G){if(H)if(E.layerUpdates.size>0){let oe=Kh(ze.width,ze.height,E.format,E.type);for(let ve of E.layerUpdates){let rt=ze.data.subarray(ve*oe/ze.data.BYTES_PER_ELEMENT,(ve+1)*oe/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,ve,ze.width,ze.height,1,Be,rt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,ze.width,ze.height,Se.depth,Be,ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Qe,ze.width,ze.height,Se.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,ze.width,ze.height,Se.depth,Be,tt,ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,Qe,ze.width,ze.height,Se.depth,0,Be,tt,ze.data)}else{G&&R&&t.texStorage2D(i.TEXTURE_2D,Y,Qe,lt[0].width,lt[0].height);for(let V=0,X=lt.length;V<X;V++)ze=lt[V],E.format!==zn?Be!==null?G?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,ze.width,ze.height,Be,ze.data):t.compressedTexImage2D(i.TEXTURE_2D,V,Qe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?H&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,ze.width,ze.height,Be,tt,ze.data):t.texImage2D(i.TEXTURE_2D,V,Qe,ze.width,ze.height,0,Be,tt,ze.data)}else if(E.isDataArrayTexture)if(G){if(R&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Y,Qe,Se.width,Se.height,Se.depth),H)if(E.layerUpdates.size>0){let V=Kh(Se.width,Se.height,E.format,E.type);for(let X of E.layerUpdates){let oe=Se.data.subarray(X*V/Se.data.BYTES_PER_ELEMENT,(X+1)*V/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,Se.width,Se.height,1,Be,tt,oe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Be,tt,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Qe,Se.width,Se.height,Se.depth,0,Be,tt,Se.data);else if(E.isData3DTexture)G?(R&&t.texStorage3D(i.TEXTURE_3D,Y,Qe,Se.width,Se.height,Se.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Be,tt,Se.data)):t.texImage3D(i.TEXTURE_3D,0,Qe,Se.width,Se.height,Se.depth,0,Be,tt,Se.data);else if(E.isFramebufferTexture){if(R)if(G)t.texStorage2D(i.TEXTURE_2D,Y,Qe,Se.width,Se.height);else{let V=Se.width,X=Se.height;for(let oe=0;oe<Y;oe++)t.texImage2D(i.TEXTURE_2D,oe,Qe,V,X,0,Be,tt,null),V>>=1,X>>=1}}else if(lt.length>0){if(G&&R){let V=Pe(lt[0]);t.texStorage2D(i.TEXTURE_2D,Y,Qe,V.width,V.height)}for(let V=0,X=lt.length;V<X;V++)ze=lt[V],G?H&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,Be,tt,ze):t.texImage2D(i.TEXTURE_2D,V,Qe,Be,tt,ze);E.generateMipmaps=!1}else if(G){if(R){let V=Pe(Se);t.texStorage2D(i.TEXTURE_2D,Y,Qe,V.width,V.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,tt,Se)}else t.texImage2D(i.TEXTURE_2D,0,Qe,Be,tt,Se);m(E)&&p(ie),Je.__version=le.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function me(C,E,q){if(E.image.length!==6)return;let ie=qe(C,E),ce=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let le=n.get(ce);if(ce.version!==le.__version||ie===!0){t.activeTexture(i.TEXTURE0+q);let Je=At.getPrimaries(At.workingColorSpace),Ie=E.colorSpace===Hi?null:At.getPrimaries(E.colorSpace),He=E.colorSpace===Hi||Je===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let ke=E.isCompressedTexture||E.image[0].isCompressedTexture,Se=E.image[0]&&E.image[0].isDataTexture,Be=[];for(let X=0;X<6;X++)!ke&&!Se?Be[X]=x(E.image[X],!0,s.maxCubemapSize):Be[X]=Se?E.image[X].image:E.image[X],Be[X]=ge(E,Be[X]);let tt=Be[0],Qe=r.convert(E.format,E.colorSpace),ze=r.convert(E.type),lt=_(E.internalFormat,Qe,ze,E.colorSpace),G=E.isVideoTexture!==!0,R=le.__version===void 0||ie===!0,H=ce.dataReady,Y=T(E,tt);Xe(i.TEXTURE_CUBE_MAP,E);let V;if(ke){G&&R&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,lt,tt.width,tt.height);for(let X=0;X<6;X++){V=Be[X].mipmaps;for(let oe=0;oe<V.length;oe++){let ve=V[oe];E.format!==zn?Qe!==null?G?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,0,0,ve.width,ve.height,Qe,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,lt,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,0,0,ve.width,ve.height,Qe,ze,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe,lt,ve.width,ve.height,0,Qe,ze,ve.data)}}}else{if(V=E.mipmaps,G&&R){V.length>0&&Y++;let X=Pe(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,lt,X.width,X.height)}for(let X=0;X<6;X++)if(Se){G?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Be[X].width,Be[X].height,Qe,ze,Be[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,lt,Be[X].width,Be[X].height,0,Qe,ze,Be[X].data);for(let oe=0;oe<V.length;oe++){let rt=V[oe].image[X].image;G?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,0,0,rt.width,rt.height,Qe,ze,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,lt,rt.width,rt.height,0,Qe,ze,rt.data)}}else{G?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Qe,ze,Be[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,lt,Qe,ze,Be[X]);for(let oe=0;oe<V.length;oe++){let ve=V[oe];G?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,0,0,Qe,ze,ve.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,oe+1,lt,Qe,ze,ve.image[X])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),le.__version=ce.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function De(C,E,q,ie,ce,le){let Je=r.convert(q.format,q.colorSpace),Ie=r.convert(q.type),He=_(q.internalFormat,Je,Ie,q.colorSpace),ke=n.get(E),Se=n.get(q);if(Se.__renderTarget=E,!ke.__hasExternalTextures){let Be=Math.max(1,E.width>>le),tt=Math.max(1,E.height>>le);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,le,He,Be,tt,E.depth,0,Je,Ie,null):t.texImage2D(ce,le,He,Be,tt,0,Je,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),K(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ce,Se.__webglTexture,0,z(E)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ce,Se.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(C,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let ie=E.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,le=y(E.stencilBuffer,ce),Je=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=z(E);K(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,le,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Je,i.RENDERBUFFER,C)}else{let ie=E.textures;for(let ce=0;ce<ie.length;ce++){let le=ie[ce],Je=r.convert(le.format,le.colorSpace),Ie=r.convert(le.type),He=_(le.internalFormat,Je,Ie,le.colorSpace),ke=z(E);q&&K(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,He,E.width,E.height):K(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,He,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,He,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(E.depthTexture);ie.__renderTarget=E,(!ie.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let ce=ie.__webglTexture,le=z(E);if(E.depthTexture.format===fr)K(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(E.depthTexture.format===Dr)K(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ot(C){let E=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ie=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){let ce=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),E.__depthDisposeCallback=ce}E.__boundDepthTexture=ie}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let ie=C.texture.mipmaps;ie&&ie.length>0?Oe(E.__webglFramebuffer[0],C):Oe(E.__webglFramebuffer,C)}else if(q){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=i.createRenderbuffer(),Le(E.__webglDepthbuffer[ie],C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,le)}}else{let ie=C.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Le(E.__webglDepthbuffer,C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,le)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(C,E,q){let ie=n.get(C);E!==void 0&&De(ie.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ot(C)}function N(C){let E=C.texture,q=n.get(C),ie=n.get(E);C.addEventListener("dispose",A);let ce=C.textures,le=C.isWebGLCubeRenderTarget===!0,Je=ce.length>1;if(Je||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=E.version,o.memory.textures++),le){q.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[Ie]=[];for(let He=0;He<E.mipmaps.length;He++)q.__webglFramebuffer[Ie][He]=i.createFramebuffer()}else q.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ie=0;Ie<E.mipmaps.length;Ie++)q.__webglFramebuffer[Ie]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Je)for(let Ie=0,He=ce.length;Ie<He;Ie++){let ke=n.get(ce[Ie]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&K(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ie=0;Ie<ce.length;Ie++){let He=ce[Ie];q.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Ie]);let ke=r.convert(He.format,He.colorSpace),Se=r.convert(He.type),Be=_(He.internalFormat,ke,Se,He.colorSpace,C.isXRRenderTarget===!0),tt=z(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,Be,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,q.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,E);for(let Ie=0;Ie<6;Ie++)if(E.mipmaps&&E.mipmaps.length>0)for(let He=0;He<E.mipmaps.length;He++)De(q.__webglFramebuffer[Ie][He],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,He);else De(q.__webglFramebuffer[Ie],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Ie=0,He=ce.length;Ie<He;Ie++){let ke=ce[Ie],Se=n.get(ke),Be=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Be=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Be,Se.__webglTexture),Xe(Be,ke),De(q.__webglFramebuffer,C,ke,i.COLOR_ATTACHMENT0+Ie,Be,0),m(ke)&&p(Be)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,ie.__webglTexture),Xe(Ie,E),E.mipmaps&&E.mipmaps.length>0)for(let He=0;He<E.mipmaps.length;He++)De(q.__webglFramebuffer[He],C,E,i.COLOR_ATTACHMENT0,Ie,He);else De(q.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,Ie,0);m(E)&&p(Ie),t.unbindTexture()}C.depthBuffer&&ot(C)}function de(C){let E=C.textures;for(let q=0,ie=E.length;q<ie;q++){let ce=E[q];if(m(ce)){let le=v(C),Je=n.get(ce).__webglTexture;t.bindTexture(le,Je),p(le),t.unbindTexture()}}}let te=[],ae=[];function fe(C){if(C.samples>0){if(K(C)===!1){let E=C.textures,q=C.width,ie=C.height,ce=i.COLOR_BUFFER_BIT,le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=n.get(C),Ie=E.length>1;if(Ie)for(let ke=0;ke<E.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer);let He=C.texture.mipmaps;He&&He.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let ke=0;ke<E.length;ke++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),Ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Je.__webglColorRenderbuffer[ke]);let Se=n.get(E[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,q,ie,0,0,q,ie,ce,i.NEAREST),c===!0&&(te.length=0,ae.length=0,te.push(i.COLOR_ATTACHMENT0+ke),C.depthBuffer&&C.resolveDepthBuffer===!1&&(te.push(le),ae.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let ke=0;ke<E.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Je.__webglColorRenderbuffer[ke]);let Se=n.get(E[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function z(C){return Math.min(s.maxSamples,C.samples)}function K(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ne(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function ge(C,E){let q=C.colorSpace,ie=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==ln&&q!==Hi&&(At.getTransfer(q)===Bt?(ie!==zn||ce!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Pe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=ee,this.setTexture3D=pe,this.setTextureCube=j,this.rebindTextures=Ue,this.setupRenderTarget=N,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=De,this.useMultisampledRTT=K}function B1(i,e){function t(n,s=Hi){let r,o=At.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===zn)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===Dr)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===Dc)return i.RED_INTEGER;if(n===Bh)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===Qo||n===ea||n===ta||n===na)if(o===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===kc||n===Vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===kc)return o===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gc||n===Wc||n===Xc||n===qc||n===Zc||n===Yc||n===Kc||n===Jc||n===$c||n===jc||n===Qc||n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===sl||n===rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===il)return o===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ri({vertexShader:z1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new cu,p={},v=t.getContextAttributes(),_=null,y=null,T=[],M=[],A=new be,I=null,b=new $t;b.viewport=new Nt;let S=new $t;S.viewport=new Nt;let D=[b,S],F=new _c,B=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=T[Z];return me===void 0&&(me=new yr,T[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=T[Z];return me===void 0&&(me=new yr,T[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=T[Z];return me===void 0&&(me=new yr,T[Z]=me),me.getHandSpace()};function U(Z){let me=M.indexOf(Z.inputSource);if(me===-1)return;let De=T[me];De!==void 0&&(De.update(Z.inputSource,Z.frame,l||o),De.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ee(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",pe);for(let Z=0;Z<T.length;Z++){let me=M[Z];me!==null&&(M[Z]=null,T[Z].disconnect(me))}B=null,$=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(_),d=null,f=null,u=null,s=null,y=null,pt.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",pe),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Le=null,Oe=null;v.depth&&(Oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=v.stencil?Dr:fr,Le=v.stencil?Lr:ts);let ot={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new fi(f.textureWidth,f.textureHeight,{format:zn,type:Bn,depthTexture:new Ao(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let De={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new fi(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pe(Z){for(let me=0;me<Z.removed.length;me++){let De=Z.removed[me],Le=M.indexOf(De);Le>=0&&(M[Le]=null,T[Le].disconnect(De))}for(let me=0;me<Z.added.length;me++){let De=Z.added[me],Le=M.indexOf(De);if(Le===-1){for(let ot=0;ot<T.length;ot++)if(ot>=M.length){M.push(De),Le=ot;break}else if(M[ot]===null){M[ot]=De,Le=ot;break}if(Le===-1)break}let Oe=T[Le];Oe&&Oe.connect(De)}}let j=new L,ye=new L;function xe(Z,me,De){j.setFromMatrixPosition(me.matrixWorld),ye.setFromMatrixPosition(De.matrixWorld);let Le=j.distanceTo(ye),Oe=me.projectionMatrix.elements,ot=De.projectionMatrix.elements,Ue=Oe[14]/(Oe[10]-1),N=Oe[14]/(Oe[10]+1),de=(Oe[9]+1)/Oe[5],te=(Oe[9]-1)/Oe[5],ae=(Oe[8]-1)/Oe[0],fe=(ot[8]+1)/ot[0],z=Ue*ae,K=Ue*fe,ne=Le/(-ae+fe),ge=ne*-ae;if(me.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ge),Z.translateZ(ne),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Oe[10]===-1)Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{let Pe=Ue+ne,C=N+ne,E=z-ge,q=K+(Le-ge),ie=de*N/C*Pe,ce=te*N/C*Pe;Z.projectionMatrix.makePerspective(E,q,ie,ce,Pe,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ce(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,De=Z.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(De=m.depthFar)),F.near=S.near=b.near=me,F.far=S.far=b.far=De,(B!==F.near||$!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,$=F.far),F.layers.mask=Z.layers.mask|6,b.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let Le=Z.parent,Oe=F.cameras;Ce(F,Le);for(let ot=0;ot<Oe.length;ot++)Ce(Oe[ot],Le);Oe.length===2?xe(F,b,S):F.projectionMatrix.copy(b.projectionMatrix),Xe(Z,F,Le)};function Xe(Z,me,De){De===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(De.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Z){return p[Z]};let qe=null;function je(Z,me){if(h=me.getViewerPose(l||o),g=me,h!==null){let De=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Le=!1;De.length!==F.cameras.length&&(F.cameras.length=0,Le=!0);for(let N=0;N<De.length;N++){let de=De[N],te=null;if(d!==null)te=d.getViewport(de);else{let fe=u.getViewSubImage(f,de);te=fe.viewport,N===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let ae=D[N];ae===void 0&&(ae=new $t,ae.layers.enable(N),ae.viewport=new Nt,D[N]=ae),ae.matrix.fromArray(de.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(de.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(te.x,te.y,te.width,te.height),N===0&&(F.matrix.copy(ae.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Le===!0&&F.cameras.push(ae)}let Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let N=u.getDepthInformation(De[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Oe&&Oe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<De.length;N++){let de=De[N].camera;if(de){let te=p[de];te||(te=new Ro,p[de]=te);let ae=u.getCameraImage(de);te.sourceTexture=ae}}}}for(let De=0;De<T.length;De++){let Le=M[De],Oe=T[De];Le!==null&&Oe!==void 0&&Oe.update(Le,me,l||o)}qe&&qe(Z,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let pt=new Ip;pt.setAnimationLoop(je),this.setAnimationLoop=function(Z){qe=Z},this.dispose=function(){}}},Bs=new Un,k1=new Ke;function V1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,Bs.copy(y),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(k1.makeRotationFromEuler(Bs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let T=_.program;n.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(f(v),r[v.id]=M)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),T=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,A=y.length;M<A;M++){let I=Array.isArray(y[M])?y[M]:[y[M]];for(let b=0,S=I.length;b<S;b++){let D=I[b];if(d(D,M,b,T)===!0){let F=D.__offset,B=Array.isArray(D.value)?D.value:[D.value],$=0;for(let U=0;U<B.length;U++){let ee=B[U],pe=x(ee);typeof ee=="number"||typeof ee=="boolean"?(D.__data[0]=ee,i.bufferSubData(i.UNIFORM_BUFFER,F+$,D.__data)):ee.isMatrix3?(D.__data[0]=ee.elements[0],D.__data[1]=ee.elements[1],D.__data[2]=ee.elements[2],D.__data[3]=0,D.__data[4]=ee.elements[3],D.__data[5]=ee.elements[4],D.__data[6]=ee.elements[5],D.__data[7]=0,D.__data[8]=ee.elements[6],D.__data[9]=ee.elements[7],D.__data[10]=ee.elements[8],D.__data[11]=0):(ee.toArray(D.__data,$),$+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,y,T){let M=v.value,A=_+"_"+y;if(T[A]===void 0)return typeof M=="number"||typeof M=="boolean"?T[A]=M:T[A]=M.clone(),!0;{let I=T[A];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return T[A]=M,!0}else if(I.equals(M)===!1)return I.copy(M),!0}return!1}function g(v){let _=v.uniforms,y=0,T=16;for(let A=0,I=_.length;A<I;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,D=b.length;S<D;S++){let F=b[S],B=Array.isArray(F.value)?F.value:[F.value];for(let $=0,U=B.length;$<U;$++){let ee=B[$],pe=x(ee),j=y%T,ye=j%pe.boundary,xe=j+ye;y+=ye,xe!==0&&T-xe<pe.storage&&(y+=T-xe),F.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=pe.storage}}}let M=y%T;return M>0&&(y+=T-M),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var pl=class{constructor(e={}){let{canvas:t=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=kt;let M=0,A=0,I=null,b=-1,S=null,D=new Nt,F=new Nt,B=null,$=new ht(0),U=0,ee=t.width,pe=t.height,j=1,ye=null,xe=null,Ce=new Nt(0,0,ee,pe),Xe=new Nt(0,0,ee,pe),qe=!1,je=new br,pt=!1,Z=!1,me=new Ke,De=new L,Le=new Nt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function Ue(){return I===null?j:1}let N=n;function de(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",H,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",V,!1),N===null){let O="webgl2";if(N=de(O,w),N===null)throw de(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,ae,fe,z,K,ne,ge,Pe,C,E,q,ie,ce,le,Je,Ie,He,ke,Se,Be,tt,Qe,ze,lt;function G(){te=new ay(N),te.init(),Qe=new B1(N,te),ae=new ey(N,te,e,Qe),fe=new F1(N,te),ae.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),z=new hy(N),K=new S1,ne=new O1(N,te,fe,K,ae,Qe,z),ge=new ny(y),Pe=new oy(y),C=new gg(N),ze=new j_(N,C),E=new cy(N,C,z,ze),q=new dy(N,E,C,z),Se=new uy(N,ae,ne),Ie=new ty(K),ie=new b1(y,ge,Pe,te,ae,ze,Ie),ce=new V1(y,K),le=new w1,Je=new P1(te),ke=new $_(y,ge,Pe,fe,q,d,c),He=new N1(y,q,ae),lt=new G1(N,z,ae,fe),Be=new Q_(N,te,z),tt=new ly(N,te,z),z.programs=ie.programs,y.capabilities=ae,y.extensions=te,y.properties=K,y.renderLists=le,y.shadowMap=He,y.state=fe,y.info=z}G();let R=new lu(y,N);this.xr=R,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(ee,pe,!1))},this.getSize=function(w){return w.set(ee,pe)},this.setSize=function(w,O,J=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=w,pe=O,t.width=Math.floor(w*j),t.height=Math.floor(O*j),J===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(ee*j,pe*j).floor()},this.setDrawingBufferSize=function(w,O,J){ee=w,pe=O,j=J,t.width=Math.floor(w*J),t.height=Math.floor(O*J),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Ce)},this.setViewport=function(w,O,J,Q){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,O,J,Q),fe.viewport(D.copy(Ce).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(Xe)},this.setScissor=function(w,O,J,Q){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,O,J,Q),fe.scissor(F.copy(Xe).multiplyScalar(j).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(w){fe.setScissorTest(qe=w)},this.setOpaqueSort=function(w){ye=w},this.setTransparentSort=function(w){xe=w},this.getClearColor=function(w){return w.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,J=!0){let Q=0;if(w){let W=!1;if(I!==null){let ue=I.texture.format;W=ue===Uc||ue===Nc||ue===Dc}if(W){let ue=I.texture.type,he=ue===Bn||ue===ts||ue===Pr||ue===Lr||ue===Ic||ue===Pc,Ee=ke.getClearColor(),_e=ke.getClearAlpha(),Fe=Ee.r,$e=Ee.g,it=Ee.b;he?(g[0]=Fe,g[1]=$e,g[2]=it,g[3]=_e,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Fe,x[1]=$e,x[2]=it,x[3]=_e,N.clearBufferiv(N.COLOR,0,x))}else Q|=N.COLOR_BUFFER_BIT}O&&(Q|=N.DEPTH_BUFFER_BIT),J&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",H,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",V,!1),ke.dispose(),le.dispose(),Je.dispose(),K.dispose(),ge.dispose(),Pe.dispose(),q.dispose(),ze.dispose(),lt.dispose(),ie.dispose(),R.dispose(),R.removeEventListener("sessionstart",Ct),R.removeEventListener("sessionend",mt),Tt.stop()};function H(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=z.autoReset,O=He.enabled,J=He.autoUpdate,Q=He.needsUpdate,W=He.type;G(),z.autoReset=w,He.enabled=O,He.autoUpdate=J,He.needsUpdate=Q,He.type=W}function V(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function X(w){let O=w.target;O.removeEventListener("dispose",X),oe(O)}function oe(w){ve(w),K.remove(w)}function ve(w){let O=K.get(w).programs;O!==void 0&&(O.forEach(function(J){ie.releaseProgram(J)}),w.isShaderMaterial&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,J,Q,W,ue){O===null&&(O=Oe);let he=W.isMesh&&W.matrixWorld.determinant()<0,Ee=at(w,O,J,Q,W);fe.setMaterial(Q,he);let _e=J.index,Fe=1;if(Q.wireframe===!0){if(_e=E.getWireframeAttribute(J),_e===void 0)return;Fe=2}let $e=J.drawRange,it=J.attributes.position,_t=$e.start*Fe,bt=($e.start+$e.count)*Fe;ue!==null&&(_t=Math.max(_t,ue.start*Fe),bt=Math.min(bt,(ue.start+ue.count)*Fe)),_e!==null?(_t=Math.max(_t,0),bt=Math.min(bt,_e.count)):it!=null&&(_t=Math.max(_t,0),bt=Math.min(bt,it.count));let Ht=bt-_t;if(Ht<0||Ht===1/0)return;ze.setup(W,Q,Ee,J,_e);let Pt,Ft=Be;if(_e!==null&&(Pt=C.get(_e),Ft=tt,Ft.setIndex(Pt)),W.isMesh)Q.wireframe===!0?(fe.setLineWidth(Q.wireframeLinewidth*Ue()),Ft.setMode(N.LINES)):Ft.setMode(N.TRIANGLES);else if(W.isLine){let ft=Q.linewidth;ft===void 0&&(ft=1),fe.setLineWidth(ft*Ue()),W.isLineSegments?Ft.setMode(N.LINES):W.isLineLoop?Ft.setMode(N.LINE_LOOP):Ft.setMode(N.LINE_STRIP)}else W.isPoints?Ft.setMode(N.POINTS):W.isSprite&&Ft.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Ft.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ft=W._multiDrawStarts,Gt=W._multiDrawCounts,It=W._multiDrawCount,Kt=_e?C.get(_e).bytesPerElement:1,hi=K.get(Q).currentProgram.getUniforms();for(let Ln=0;Ln<It;Ln++)hi.setValue(N,"_gl_DrawID",Ln),Ft.render(ft[Ln]/Kt,Gt[Ln])}else if(W.isInstancedMesh)Ft.renderInstances(_t,Ht,W.count);else if(J.isInstancedBufferGeometry){let ft=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Gt=Math.min(J.instanceCount,ft);Ft.renderInstances(_t,Ht,Gt)}else Ft.render(_t,Ht)};function rt(w,O,J){w.transparent===!0&&w.side===Zt&&w.forceSinglePass===!1?(w.side=Mn,w.needsUpdate=!0,Te(w,O,J),w.side=si,w.needsUpdate=!0,Te(w,O,J),w.side=Zt):Te(w,O,J)}this.compile=function(w,O,J=null){J===null&&(J=w),p=Je.get(J),p.init(O),_.push(p),J.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),w!==J&&w.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Q=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ue=W.material;if(ue)if(Array.isArray(ue))for(let he=0;he<ue.length;he++){let Ee=ue[he];rt(Ee,J,W),Q.add(Ee)}else rt(ue,J,W),Q.add(ue)}),p=_.pop(),Q},this.compileAsync=function(w,O,J=null){let Q=this.compile(w,O,J);return new Promise(W=>{function ue(){if(Q.forEach(function(he){K.get(he).currentProgram.isReady()&&Q.delete(he)}),Q.size===0){W(w);return}setTimeout(ue,10)}te.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let nt=null;function Rt(w){nt&&nt(w)}function Ct(){Tt.stop()}function mt(){Tt.start()}let Tt=new Ip;Tt.setAnimationLoop(Rt),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(w){nt=w,R.setAnimationLoop(w),w===null?Tt.stop():Tt.start()},R.addEventListener("sessionstart",Ct),R.addEventListener("sessionend",mt),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(R.cameraAutoUpdate===!0&&R.updateCamera(O),O=R.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,O,I),p=Je.get(w,_.length),p.init(O),_.push(p),me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),je.setFromProjectionMatrix(me,ii,O.reversedDepth),Z=this.localClippingEnabled,pt=Ie.init(this.clippingPlanes,Z),m=le.get(w,v.length),m.init(),v.push(m),R.enabled===!0&&R.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&P(ue,O,-1/0,y.sortObjects)}P(w,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ye,xe),ot=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,ot&&ke.addToRenderList(m,w),this.info.render.frame++,pt===!0&&Ie.beginShadows();let J=p.state.shadowsArray;He.render(J,w,O),pt===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,W=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ue=O.cameras;if(W.length>0)for(let he=0,Ee=ue.length;he<Ee;he++){let _e=ue[he];se(Q,W,w,_e)}ot&&ke.render(w);for(let he=0,Ee=ue.length;he<Ee;he++){let _e=ue[he];k(m,w,_e,_e.viewport)}}else W.length>0&&se(Q,W,w,O),ot&&ke.render(w),k(m,w,O);I!==null&&A===0&&(ne.updateMultisampleRenderTarget(I),ne.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(y,w,O),ze.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],pt===!0&&Ie.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function P(w,O,J,Q){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||je.intersectsSprite(w)){Q&&Le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(me);let he=q.update(w),Ee=w.material;Ee.visible&&m.push(w,he,Ee,J,Le.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||je.intersectsObject(w))){let he=q.update(w),Ee=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Le.copy(w.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Le.copy(he.boundingSphere.center)),Le.applyMatrix4(w.matrixWorld).applyMatrix4(me)),Array.isArray(Ee)){let _e=he.groups;for(let Fe=0,$e=_e.length;Fe<$e;Fe++){let it=_e[Fe],_t=Ee[it.materialIndex];_t&&_t.visible&&m.push(w,he,_t,J,Le.z,it)}}else Ee.visible&&m.push(w,he,Ee,J,Le.z,null)}}let ue=w.children;for(let he=0,Ee=ue.length;he<Ee;he++)P(ue[he],O,J,Q)}function k(w,O,J,Q){let W=w.opaque,ue=w.transmissive,he=w.transparent;p.setupLightsView(J),pt===!0&&Ie.setGlobalState(y.clippingPlanes,J),Q&&fe.viewport(D.copy(Q)),W.length>0&&Me(W,O,J),ue.length>0&&Me(ue,O,J),he.length>0&&Me(he,O,J),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function se(w,O,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new fi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?ns:Bn,minFilter:On,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let ue=p.state.transmissionRenderTarget[Q.id],he=Q.viewport||D;ue.setSize(he.z*y.transmissionResolutionScale,he.w*y.transmissionResolutionScale);let Ee=y.getRenderTarget(),_e=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor($),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),ot&&ke.render(J);let $e=y.toneMapping;y.toneMapping=zi;let it=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),pt===!0&&Ie.setGlobalState(y.clippingPlanes,Q),Me(w,J,Q),ne.updateMultisampleRenderTarget(ue),ne.updateRenderTargetMipmap(ue),te.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let bt=0,Ht=O.length;bt<Ht;bt++){let Pt=O[bt],Ft=Pt.object,ft=Pt.geometry,Gt=Pt.material,It=Pt.group;if(Gt.side===Zt&&Ft.layers.test(Q.layers)){let Kt=Gt.side;Gt.side=Mn,Gt.needsUpdate=!0,Ae(Ft,J,Q,ft,Gt,It),Gt.side=Kt,Gt.needsUpdate=!0,_t=!0}}_t===!0&&(ne.updateMultisampleRenderTarget(ue),ne.updateRenderTargetMipmap(ue))}y.setRenderTarget(Ee,_e,Fe),y.setClearColor($,U),it!==void 0&&(Q.viewport=it),y.toneMapping=$e}function Me(w,O,J){let Q=O.isScene===!0?O.overrideMaterial:null;for(let W=0,ue=w.length;W<ue;W++){let he=w[W],Ee=he.object,_e=he.geometry,Fe=he.group,$e=he.material;$e.allowOverride===!0&&Q!==null&&($e=Q),Ee.layers.test(J.layers)&&Ae(Ee,O,J,_e,$e,Fe)}}function Ae(w,O,J,Q,W,ue){w.onBeforeRender(y,O,J,Q,W,ue),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(y,O,J,Q,w,ue),W.transparent===!0&&W.side===Zt&&W.forceSinglePass===!1?(W.side=Mn,W.needsUpdate=!0,y.renderBufferDirect(J,O,Q,W,w,ue),W.side=si,W.needsUpdate=!0,y.renderBufferDirect(J,O,Q,W,w,ue),W.side=Zt):y.renderBufferDirect(J,O,Q,W,w,ue),w.onAfterRender(y,O,J,Q,W,ue)}function Te(w,O,J){O.isScene!==!0&&(O=Oe);let Q=K.get(w),W=p.state.lights,ue=p.state.shadowsArray,he=W.state.version,Ee=ie.getParameters(w,W.state,ue,O,J),_e=ie.getProgramCacheKey(Ee),Fe=Q.programs;Q.environment=w.isMeshStandardMaterial?O.environment:null,Q.fog=O.fog,Q.envMap=(w.isMeshStandardMaterial?Pe:ge).get(w.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Fe===void 0&&(w.addEventListener("dispose",X),Fe=new Map,Q.programs=Fe);let $e=Fe.get(_e);if($e!==void 0){if(Q.currentProgram===$e&&Q.lightsStateVersion===he)return Ze(w,Ee),$e}else Ee.uniforms=ie.getUniforms(w),w.onBeforeCompile(Ee,y),$e=ie.acquireProgram(Ee,_e),Fe.set(_e,$e),Q.uniforms=Ee.uniforms;let it=Q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(it.clippingPlanes=Ie.uniform),Ze(w,Ee),Q.needsLights=Ge(w),Q.lightsStateVersion=he,Q.needsLights&&(it.ambientLightColor.value=W.state.ambient,it.lightProbe.value=W.state.probe,it.directionalLights.value=W.state.directional,it.directionalLightShadows.value=W.state.directionalShadow,it.spotLights.value=W.state.spot,it.spotLightShadows.value=W.state.spotShadow,it.rectAreaLights.value=W.state.rectArea,it.ltc_1.value=W.state.rectAreaLTC1,it.ltc_2.value=W.state.rectAreaLTC2,it.pointLights.value=W.state.point,it.pointLightShadows.value=W.state.pointShadow,it.hemisphereLights.value=W.state.hemi,it.directionalShadowMap.value=W.state.directionalShadowMap,it.directionalShadowMatrix.value=W.state.directionalShadowMatrix,it.spotShadowMap.value=W.state.spotShadowMap,it.spotLightMatrix.value=W.state.spotLightMatrix,it.spotLightMap.value=W.state.spotLightMap,it.pointShadowMap.value=W.state.pointShadowMap,it.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=$e,Q.uniformsList=null,$e}function Ne(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Or.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Ze(w,O){let J=K.get(w);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function at(w,O,J,Q,W){O.isScene!==!0&&(O=Oe),ne.resetTextureUnits();let ue=O.fog,he=Q.isMeshStandardMaterial?O.environment:null,Ee=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ln,_e=(Q.isMeshStandardMaterial?Pe:ge).get(Q.envMap||he),Fe=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),it=!!J.morphAttributes.position,_t=!!J.morphAttributes.normal,bt=!!J.morphAttributes.color,Ht=zi;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let Pt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ft=Pt!==void 0?Pt.length:0,ft=K.get(Q),Gt=p.state.lights;if(pt===!0&&(Z===!0||w!==S)){let xn=w===S&&Q.id===b;Ie.setState(Q,w,xn)}let It=!1;Q.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Gt.state.version||ft.outputColorSpace!==Ee||W.isBatchedMesh&&ft.batching===!1||!W.isBatchedMesh&&ft.batching===!0||W.isBatchedMesh&&ft.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ft.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ft.instancing===!1||!W.isInstancedMesh&&ft.instancing===!0||W.isSkinnedMesh&&ft.skinning===!1||!W.isSkinnedMesh&&ft.skinning===!0||W.isInstancedMesh&&ft.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ft.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ft.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ft.instancingMorph===!1&&W.morphTexture!==null||ft.envMap!==_e||Q.fog===!0&&ft.fog!==ue||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==Ie.numPlanes||ft.numIntersection!==Ie.numIntersection)||ft.vertexAlphas!==Fe||ft.vertexTangents!==$e||ft.morphTargets!==it||ft.morphNormals!==_t||ft.morphColors!==bt||ft.toneMapping!==Ht||ft.morphTargetsCount!==Ft)&&(It=!0):(It=!0,ft.__version=Q.version);let Kt=ft.currentProgram;It===!0&&(Kt=Te(Q,O,W));let hi=!1,Ln=!1,Kr=!1,Xt=Kt.getUniforms(),Vn=ft.uniforms;if(fe.useProgram(Kt.program)&&(hi=!0,Ln=!0,Kr=!0),Q.id!==b&&(b=Q.id,Ln=!0),hi||S!==w){fe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Xt.setValue(N,"projectionMatrix",w.projectionMatrix),Xt.setValue(N,"viewMatrix",w.matrixWorldInverse);let En=Xt.map.cameraPosition;En!==void 0&&En.setValue(N,De.setFromMatrixPosition(w.matrixWorld)),ae.logarithmicDepthBuffer&&Xt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Xt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Ln=!0,Kr=!0)}if(W.isSkinnedMesh){Xt.setOptional(N,W,"bindMatrix"),Xt.setOptional(N,W,"bindMatrixInverse");let xn=W.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Xt.setValue(N,"boneTexture",xn.boneTexture,ne))}W.isBatchedMesh&&(Xt.setOptional(N,W,"batchingTexture"),Xt.setValue(N,"batchingTexture",W._matricesTexture,ne),Xt.setOptional(N,W,"batchingIdTexture"),Xt.setValue(N,"batchingIdTexture",W._indirectTexture,ne),Xt.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Xt.setValue(N,"batchingColorTexture",W._colorsTexture,ne));let Gn=J.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&Se.update(W,J,Kt),(Ln||ft.receiveShadow!==W.receiveShadow)&&(ft.receiveShadow=W.receiveShadow,Xt.setValue(N,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Vn.envMap.value=_e,Vn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&O.environment!==null&&(Vn.envMapIntensity.value=O.environmentIntensity),Ln&&(Xt.setValue(N,"toneMappingExposure",y.toneMappingExposure),ft.needsLights&&Mt(Vn,Kr),ue&&Q.fog===!0&&ce.refreshFogUniforms(Vn,ue),ce.refreshMaterialUniforms(Vn,Q,j,pe,p.state.transmissionRenderTarget[w.id]),Or.upload(N,Ne(ft),Vn,ne)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Or.upload(N,Ne(ft),Vn,ne),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Xt.setValue(N,"center",W.center),Xt.setValue(N,"modelViewMatrix",W.modelViewMatrix),Xt.setValue(N,"normalMatrix",W.normalMatrix),Xt.setValue(N,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let xn=Q.uniformsGroups;for(let En=0,Nl=xn.length;En<Nl;En++){let ls=xn[En];lt.update(ls,Kt),lt.bind(ls,Kt)}}return Kt}function Mt(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Ge(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,O,J){let Q=K.get(w);Q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),K.get(w.texture).__webglTexture=O,K.get(w.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let J=K.get(w);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0};let Re=N.createFramebuffer();this.setRenderTarget=function(w,O=0,J=0){I=w,M=O,A=J;let Q=!0,W=null,ue=!1,he=!1;if(w){let _e=K.get(w);if(_e.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(_e.__webglFramebuffer===void 0)ne.setupRenderTarget(w);else if(_e.__hasExternalTextures)ne.rebindTextures(w,K.get(w.texture).__webglTexture,K.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let it=w.depthTexture;if(_e.__boundDepthTexture!==it){if(it!==null&&K.has(it)&&(w.width!==it.image.width||w.height!==it.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(w)}}let Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(he=!0);let $e=K.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($e[O])?W=$e[O][J]:W=$e[O],ue=!0):w.samples>0&&ne.useMultisampledRTT(w)===!1?W=K.get(w).__webglMultisampledFramebuffer:Array.isArray($e)?W=$e[J]:W=$e,D.copy(w.viewport),F.copy(w.scissor),B=w.scissorTest}else D.copy(Ce).multiplyScalar(j).floor(),F.copy(Xe).multiplyScalar(j).floor(),B=qe;if(J!==0&&(W=Re),fe.bindFramebuffer(N.FRAMEBUFFER,W)&&Q&&fe.drawBuffers(w,W),fe.viewport(D),fe.scissor(F),fe.setScissorTest(B),ue){let _e=K.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,J)}else if(he){let _e=O;for(let Fe=0;Fe<w.textures.length;Fe++){let $e=K.get(w.textures[Fe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Fe,$e.__webglTexture,J,_e)}}else if(w!==null&&J!==0){let _e=K.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(w,O,J,Q,W,ue,he,Ee=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=K.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e){fe.bindFramebuffer(N.FRAMEBUFFER,_e);try{let Fe=w.textures[Ee],$e=Fe.format,it=Fe.type;if(!ae.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-Q&&J>=0&&J<=w.height-W&&(w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(O,J,Q,W,Qe.convert($e),Qe.convert(it),ue))}finally{let Fe=I!==null?K.get(I).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(w,O,J,Q,W,ue,he,Ee=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=K.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e)if(O>=0&&O<=w.width-Q&&J>=0&&J<=w.height-W){fe.bindFramebuffer(N.FRAMEBUFFER,_e);let Fe=w.textures[Ee],$e=Fe.format,it=Fe.type;if(!ae.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(O,J,Q,W,Qe.convert($e),Qe.convert(it),0);let bt=I!==null?K.get(I).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,bt);let Ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $f(N,Ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.deleteBuffer(_t),N.deleteSync(Ht),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,J=0){let Q=Math.pow(2,-J),W=Math.floor(w.image.width*Q),ue=Math.floor(w.image.height*Q),he=O!==null?O.x:0,Ee=O!==null?O.y:0;ne.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,he,Ee,W,ue),fe.unbindTexture()};let Ye=N.createFramebuffer(),et=N.createFramebuffer();this.copyTextureToTexture=function(w,O,J=null,Q=null,W=0,ue=null){ue===null&&(W!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=W,W=0):ue=0);let he,Ee,_e,Fe,$e,it,_t,bt,Ht,Pt=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(J!==null)he=J.max.x-J.min.x,Ee=J.max.y-J.min.y,_e=J.isBox3?J.max.z-J.min.z:1,Fe=J.min.x,$e=J.min.y,it=J.isBox3?J.min.z:0;else{let Gn=Math.pow(2,-W);he=Math.floor(Pt.width*Gn),Ee=Math.floor(Pt.height*Gn),w.isDataArrayTexture?_e=Pt.depth:w.isData3DTexture?_e=Math.floor(Pt.depth*Gn):_e=1,Fe=0,$e=0,it=0}Q!==null?(_t=Q.x,bt=Q.y,Ht=Q.z):(_t=0,bt=0,Ht=0);let Ft=Qe.convert(O.format),ft=Qe.convert(O.type),Gt;O.isData3DTexture?(ne.setTexture3D(O,0),Gt=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ne.setTexture2DArray(O,0),Gt=N.TEXTURE_2D_ARRAY):(ne.setTexture2D(O,0),Gt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);let It=N.getParameter(N.UNPACK_ROW_LENGTH),Kt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),hi=N.getParameter(N.UNPACK_SKIP_PIXELS),Ln=N.getParameter(N.UNPACK_SKIP_ROWS),Kr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),N.pixelStorei(N.UNPACK_SKIP_ROWS,$e),N.pixelStorei(N.UNPACK_SKIP_IMAGES,it);let Xt=w.isDataArrayTexture||w.isData3DTexture,Vn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Gn=K.get(w),xn=K.get(O),En=K.get(Gn.__renderTarget),Nl=K.get(xn.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,En.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Nl.__webglFramebuffer);for(let ls=0;ls<_e;ls++)Xt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,K.get(w).__webglTexture,W,it+ls),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,K.get(O).__webglTexture,ue,Ht+ls)),N.blitFramebuffer(Fe,$e,he,Ee,_t,bt,he,Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||K.has(w)){let Gn=K.get(w),xn=K.get(O);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Ye),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,et);for(let En=0;En<_e;En++)Xt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gn.__webglTexture,W,it+En):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gn.__webglTexture,W),Vn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xn.__webglTexture,ue,Ht+En):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xn.__webglTexture,ue),W!==0?N.blitFramebuffer(Fe,$e,he,Ee,_t,bt,he,Ee,N.COLOR_BUFFER_BIT,N.NEAREST):Vn?N.copyTexSubImage3D(Gt,ue,_t,bt,Ht+En,Fe,$e,he,Ee):N.copyTexSubImage2D(Gt,ue,_t,bt,Fe,$e,he,Ee);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Vn?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Gt,ue,_t,bt,Ht,he,Ee,_e,Ft,ft,Pt.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(Gt,ue,_t,bt,Ht,he,Ee,_e,Ft,Pt.data):N.texSubImage3D(Gt,ue,_t,bt,Ht,he,Ee,_e,Ft,ft,Pt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,_t,bt,he,Ee,Ft,ft,Pt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,_t,bt,Pt.width,Pt.height,Ft,Pt.data):N.texSubImage2D(N.TEXTURE_2D,ue,_t,bt,he,Ee,Ft,ft,Pt);N.pixelStorei(N.UNPACK_ROW_LENGTH,It),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,hi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ln),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Kr),ue===0&&O.generateMipmaps&&N.generateMipmap(Gt),fe.unbindTexture()},this.initRenderTarget=function(w){K.get(w).__webglFramebuffer===void 0&&ne.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ne.setTextureCube(w,0):w.isData3DTexture?ne.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ne.setTexture2DArray(w,0):ne.setTexture2D(w,0),fe.unbindTexture()},this.resetState=function(){M=0,A=0,I=null,fe.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};function uu(i,e){if(e===zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Nr||e===ia){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Nr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Hr=class extends _i{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _u(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Oi.extractUrlBase(e);o=Oi.resolveURL(l,this.path)}else o=Oi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Cr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===zp){try{o[wt.KHR_BINARY_GLTF]=new Du(e)}catch(u){s&&s(u);return}r=JSON.parse(o[wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Hu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case wt.KHR_MATERIALS_UNLIT:o[u]=new gu;break;case wt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Nu(r,this.dracoLoader);break;case wt.KHR_TEXTURE_TRANSFORM:o[u]=new Uu;break;case wt.KHR_MESH_QUANTIZATION:o[u]=new Fu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function W1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mu=class{constructor(e){this.parser=e,this.name=wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ht(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ln);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ls(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ko(h),l.distance=u;break;case"spot":l=new Yo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},gu=class{constructor(){this.name=wt.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let s=[];e.color=new ht(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},xu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(a,a)}return Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},vu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ht(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ln)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,kt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ht().setRGB(a[0],a[1],a[2],ln),Promise.all(r)}},Eu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ht().setRGB(a[0],a[1],a[2],ln),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,kt)),Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=wt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=wt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Cu=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Iu=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Pu=class{constructor(e){this.name=wt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Lu=class{constructor(e){this.name=wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Ke,m=new L,p=new wn,v=new L(1,1,1),_=new Di(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,x.compose(m,p,v));for(let y in c)if(y==="_COLOR_0"){let T=c[y];_.instanceColor=new Qi(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);zt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},zp="glTF",ra=12,Up={JSON:1313821514,BIN:5130562},Du=class{constructor(e){this.name=wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ra,r=new DataView(e,ra),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Up.JSON){let l=new Uint8Array(e,ra+o,a);this.content=n.decode(l)}else if(c===Up.BIN){let l=ra+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Bu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Bu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=zr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,ln,f)})})}},Uu=class{constructor(){this.name=wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fu=class{constructor(){this.name=wt.KHR_MESH_QUANTIZATION}},gl=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,v=1-m,_=p-f+u;for(let y=0;y!==a;y++){let T=o[x+y+a],M=o[x+y+c]*h,A=o[g+y+a],I=o[g+y]*h;r[y]=v*T+_*M+m*A+p*I}return r}},X1=new wn,Ou=class extends gl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return X1.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fp={9728:an,9729:cn,9984:Rc,9985:Ir,9986:Us,9987:On},Op={33071:Xn,33648:dr,10497:Zn},du={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},q1={CUBICSPLINE:void 0,LINEAR:ys,STEP:_s},fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function ks(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Y1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function K1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function J1(i){let e,t=i.extensions&&i.extensions[wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pu(t.attributes):e=i.indices+":"+pu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pu(i.targets[n]);return e}function pu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var j1=new Ke,Hu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new W1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Cs(this.options.manager):this.textureLoader=new Jo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ks(r,a,s),Mi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Oi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=du[s.type],a=zr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Wt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=du[s.type],l=zr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(v);_||(x=new l(a,p*d,s.count*d/h),_=new Es(x,d/h),t.cache.add(v,_)),m=new ji(_,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Wt(x,c,g);if(s.sparse!==void 0){let p=du.SCALAR,v=zr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new v(o[1],_,s.sparse.count*p),M=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,I=T.length;A<I;A++){let b=T[A];if(m.setX(b,M[A*c]),c>=2&&m.setY(b,M[A*c+1]),c>=3&&m.setZ(b,M[A*c+2]),c>=4&&m.setW(b,M[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Fp[f.magFilter]||cn,h.minFilter=Fp[f.minFilter]||On,h.wrapS=Op[f.wrapS]||Zn,h.wrapT=Op[f.wrapT]||Zn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==an&&h.minFilter!==cn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new en(x);m.needsUpdate=!0,f(m)}),t.load(Oi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Mi(u,o),u.userData.mimeType=o.mimeType||$1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[wt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[wt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[wt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Er,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Sr,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[wt.KHR_MATERIALS_UNLIT]){let u=s[wt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ht(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ln),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,kt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Zt);let h=r.alphaMode||fu.OPAQUE;if(h===fu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===fu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==jt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==jt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==jt){let u=r.emissiveFactor;a.emissive=new ht().setRGB(u[0],u[1],u[2],ln)}return r.emissiveTexture!==void 0&&o!==jt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ks(s,u,r),u})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Bp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=J1(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[wt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Bp(new Lt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Z1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,v=l[d];if(m.mode===Jn.TRIANGLES||m.mode===Jn.TRIANGLE_STRIP||m.mode===Jn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new bo(x,v):new St(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Jn.TRIANGLE_STRIP?p.geometry=uu(p.geometry,ia):m.mode===Jn.TRIANGLE_FAN&&(p.geometry=uu(p.geometry,Nr));else if(m.mode===Jn.LINES)p=new Eo(x,v);else if(m.mode===Jn.LINE_STRIP)p=new Ts(x,v);else if(m.mode===Jn.LINE_LOOP)p=new wo(x,v);else if(m.mode===Jn.POINTS)p=new To(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&K1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Mi(p,r),m.extensions&&ks(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ks(s,u[0],r),u[0];let f=new vt;r.extensions&&ks(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(Cn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ps(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new So(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let _=0,y=f.length;_<y;_++){let T=f[_],M=d[_],A=g[_],I=x[_],b=m[_];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let S=n._createAnimationTracks(T,M,A,I,b);if(S)for(let D=0;D<S.length;D++)p.push(S[D])}let v=new Xo(r,void 0,p);return Mi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,j1)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Mr:l.length>1?h=new vt:l.length===1?h=l[0]:h=new zt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Mi(h,r),r.extensions&&ks(n,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new vt;n.name&&(r.name=s.createUniqueName(n.name)),Mi(r,n),n.extensions&&ks(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof vn||f instanceof en)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];is[r.path]===is.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(is[r.path]){case is.weights:l=mi;break;case is.rotation:l=gi;break;case is.translation:case is.scale:l=xi;break;default:n.itemSize===1?l=mi:l=xi;break}let h=s.interpolation!==void 0?q1[s.interpolation]:ys,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+is[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gi?Ou:gl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Q1(i,e,t){let n=e.attributes,s=new yn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=zu(zr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=zu(zr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Bp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Bu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return At.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),Mi(i,e),Q1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Y1(i,e.targets,t):i})}function ku(i){let e=new Map,t=new Map,n=i.clone();return Hp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Hp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Hp(i.children[n],e.children[n],t)}var Vu={style:"sedan",L:4.8,W:1.85,H:1.45,wb:2.85,fo:.93,wr:.335,tw:.235,yb:.17,noseH:.8,cowlZ:1,cowlH:.95,beltRear:.985,wsTopZ:.27,peakZ:-.2,roofEndZ:-1,rwBaseZ:-1.74,tailH:.955,crownHood:.075,crownDeck:.045,crownRoof:.05,tumble:.37,barrel:.035,tipF:.72,tipR:.76,noseR:.45,tailR:.4,noseRoll:.62,noseDrop:.7,noseBulge:.1,tailBulge:.05,bPillarZ:-.03,sideGlassRear:-1.34,doors:4,rim:"alloy",spokes:10,mass:1550},kp={sedan:Vu,taxi:{...Vu,style:"taxi",rim:"steelcap",fixedColor:12},cruiser:{...Vu,style:"cruiser",H:1.46,rim:"steel",fixedColor:13,police:!0,mass:1750},hatch:{style:"hatch",L:4.25,W:1.8,H:1.47,wb:2.62,fo:.87,wr:.325,tw:.225,yb:.165,noseH:.79,cowlZ:.86,cowlH:.95,beltRear:1.03,wsTopZ:.14,peakZ:-.3,roofEndZ:-1.5,rwBaseZ:-1.99,tailH:1,crownHood:.07,crownDeck:.02,crownRoof:.05,tumble:.36,barrel:.035,tipF:.72,tipR:.78,noseR:.44,tailR:.34,noseRoll:.58,noseDrop:.72,noseBulge:.09,tailBulge:.04,bPillarZ:-.12,sideGlassRear:-1.52,doors:4,rim:"alloy",spokes:5,mass:1320},suv:{style:"suv",L:4.78,W:1.93,H:1.72,wb:2.8,fo:.9,wr:.385,tw:.26,yb:.235,noseH:.93,cowlZ:.98,cowlH:1.115,beltRear:1.17,wsTopZ:.3,peakZ:-.4,roofEndZ:-1.86,rwBaseZ:-2.26,tailH:1.14,crownHood:.065,crownDeck:.02,crownRoof:.05,tumble:.3,barrel:.03,tipF:.7,tipR:.8,noseR:.46,tailR:.3,noseRoll:.46,noseDrop:.8,noseBulge:.075,tailBulge:.035,bPillarZ:-.05,sideGlassRear:-1.8,doors:4,rim:"alloy",spokes:6,cladding:!0,rails:!0,mass:1950},pickup:{style:"pickup",L:5.45,W:1.96,H:1.83,wb:3.45,fo:.95,wr:.4,tw:.27,yb:.27,noseH:1.03,cowlZ:1.22,cowlH:1.2,beltRear:1.23,wsTopZ:.6,peakZ:.05,roofEndZ:-.56,rwBaseZ:-.74,tailH:1.22,crownHood:.06,crownDeck:0,crownRoof:.045,tumble:.26,barrel:.02,tipF:.74,tipR:.86,noseR:.4,tailR:.16,noseRoll:.4,noseDrop:.85,noseBulge:.06,bPillarZ:.28,sideGlassRear:-.52,doorRearZ:-.66,doors:4,rim:"alloy",spokes:6,cladding:!0,bed:!0,mass:2300}};function $n(i,e,t,n,s,r={}){let o={...kp[e],...r,type:e};return{name:i,body:o,color:t,top:n,power:s,length:o.L,width:o.W,height:o.H,wheelbase:o.wb,grip:10.5-(o.H-1.4)*4,agility:2.75/o.wb}}var ki={cab:$n("Civic Cab","taxi",16759313,175,.95),sport:$n("Vega GT","sedan",11605027,265,1.42,{H:1.32,roofEndZ:-.69,rwBaseZ:-1.92,doors:2,spokes:8}),trail:$n("Trail 4x4","suv",2512962,180,.96,{H:1.91,wr:.415,yb:.28}),pico:$n("Pico Mini","hatch",4369617,155,.92,{L:3.84,wb:2.34,fo:.76,W:1.69,roofEndZ:-1.25,rwBaseZ:-1.77}),tour:$n("Grand Tour","suv",12432545,220,1.17,{H:1.53,wr:.34,yb:.17,rails:!1,roofEndZ:-1.65}),hauler:$n("Atlas Truck","pickup",2578056,190,1.03),patrol:$n("Night Patrol","cruiser",2370876,230,1.25),lift:$n("Arrow Liftback","hatch",14633759,215,1.21,{H:1.39,roofEndZ:-.92,rwBaseZ:-1.91,doors:2}),saloon:$n("Regent LX","sedan",6497604,240,1.16,{L:5.18,wb:3.14,W:1.97,roofEndZ:-1.28,rwBaseZ:-1.93}),van:$n("Summit Van","suv",15591898,165,.85,{H:2.01,L:5.12,wb:3.08,roofEndZ:-2.14,rwBaseZ:-2.48,wsTopZ:.65,rails:!1}),ranch:$n("Ranch Sport","pickup",13140287,205,1.18,{L:5.01,wb:3.07,H:1.71,wr:.37,cladding:!1}),comet:$n("Comet RS","hatch",10075973,225,1.27,{W:1.93,H:1.4,wr:.35,spokes:9,cladding:!0})};var Gu={type:"Feature",properties:{name:"Samruddhi Mahamarg",reference:"ME-2",source:"https://www.openstreetmap.org/way/842503434",attribution:"\xA9 OpenStreetMap contributors",license:"https://opendatacommons.org/licenses/odbl/1-0/"},geometry:{type:"LineString",coordinates:[[76.1401975,19.990991],[76.1406637,19.9911214],[76.146599,19.9925303],[76.1832435,20.0016677],[76.1871864,20.0026092],[76.1888827,20.0030434],[76.19202,20.0038553],[76.1936205,20.004243],[76.200788,20.006001],[76.2048982,20.0069175],[76.2071011,20.0073797],[76.2092222,20.0077927],[76.2128627,20.0084012],[76.2232839,20.0099406],[76.2283039,20.0106329],[76.2322766,20.0111742],[76.2403786,20.0122976],[76.2448812,20.0129191],[76.2477151,20.0133078],[76.2521359,20.0139165],[76.2534443,20.014102]]}};var[tv,qp]=Gu.geometry.coordinates[0],nv=111320*Math.cos(qp*Math.PI/180),iv=110574,Vp=.148,Zp=Gu.geometry.coordinates.map(([i,e])=>[(i-tv)*nv,(e-qp)*iv]),[Yp,Kp]=Zp.at(-1),Jp=Math.hypot(Yp,Kp),Gp=Yp/Jp,Wp=Kp/Jp,Xp=Zp.map(([i,e])=>({x:(i*Wp-e*Gp)*Vp,z:(-i*Gp-e*Wp)*Vp})),Xu=0,qu=Xp.slice(1).map((i,e)=>{let t=Xp[e],n=i.x-t.x,s=i.z-t.z,r=Math.hypot(n,s),o={...t,dx:n,dz:s,size:r,enter:Xu};return Xu+=r,o});function Wu(i){let e=qu.find(n=>i<=n.enter+n.size)??qu.at(-1),t=(i-e.enter)/e.size;return{x:e.x+e.dx*t,z:e.z+e.dz*t}}function In(i,e=0){let{x:t,z:n}=Wu(i),s=Wu(i-7),r=Wu(i+7),o=Math.atan2(r.x-s.x,s.z-r.z);return{x:t+Math.cos(o)*e,z:n+Math.sin(o)*e,angle:o}}function oa(i,e){let t,n=1/0;for(let s of qu){let r=i-s.x,o=e-s.z,a=Math.max(0,Math.min(1,(s.dx*r+s.dz*o)/s.size**2)),c=r-s.dx*a,l=o-s.dz*a,h=c**2+l**2;h>=n||(n=h,t={distance:s.enter+s.size*a,offset:(-s.dz*c+s.dx*l)/s.size})}return t}var bn=Xu,kr=13.15,aa=1.1;var Dt=58,Vs=6.8,hn={hatch:{top:165,grip:9,name:"Metro Hatch",color:2778454,length:4.09,width:2.01,wheelbase:2.62,power:1,agility:1,height:1.52},sedan:{top:245,grip:10.5,name:"Apex Sedan",color:9845289,length:4.65,width:2.02,wheelbase:2.84,power:1.13,agility:1.04,height:1.36},suv:{top:195,grip:7.8,name:"Ridge SUV",color:5663624,length:4.62,width:2.14,wheelbase:2.79,power:.86,agility:.91,height:1.83},...ki,furia:{name:"Orsini Furia",top:310,grip:12,color:16736281,length:4.8,width:2.04,wheelbase:2.78,power:1.65,agility:1.08,height:1.13}},Vi={downtown:{bounds:{left:-238,right:238,top:-586,bottom:238},west:-232,north:-580,south:232,lastStreet:232,start:{x:2.55,z:27,angle:0},sun:[-.67,.62,-.37],sunColor:16771533,haze:12045012,zenith:3437994,horizon:13031905,fogNear:65,fogFar:225},harbor:{bounds:{left:-122,right:8.8,top:-238,bottom:122},west:-116,north:-232,south:116,lastStreet:0,coastline:11.2,start:{x:2.55,z:27,angle:0},sun:[.64,.41,-.65],sunColor:16766116,haze:13753564,zenith:4751023,horizon:15130574,fogNear:84,fogFar:258},samruddhi:{expressway:!0,start:In(119,-6.65),sun:[-.76,.48,-.36],sunColor:16768945,haze:13685437,zenith:5015475,horizon:14999248,fogNear:125,fogFar:320}};Vi.willow={...Vi.downtown,residential:!0,sun:[.54,.57,-.77],sunColor:16768954};var Hn=(i,e,t="z",n="")=>({x:i,z:e,axis:t,instruction:n}),ss=(i,e=-6.65,t=5.13,n="")=>({...In(i,e),spread:t,instruction:n}),xl=(i,e=!1)=>({x:5.08,z:i,width:2.92,length:8.8,reverse:e}),_l=(i,e,t=0)=>({x:i,z:e,angle:t}),$p=i=>[Hn(0,-58,"z","Turn left at this junction"),Hn(-45,-58,"x","Turn right at the next junction"),Hn(-58,i)],sv={downtown:{checkpoint:{name:"Checkpoint run",desc:"Clear both checkpoints and watch for cross traffic.",gates:[Hn(0,-58),Hn(0,-148)]},delivery:{name:"Cross-town delivery",desc:"Use the junction directions and minimap to clear three gates.",gates:$p(-108)},sprint:{name:"Timed avenue run",desc:"Clear three checkpoints before the clock runs out.",limit:25,gates:[Hn(0,-42),Hn(0,-107),Hn(0,-179)]},park:{name:"Precision parking",desc:"Pull into the marked bay. Straighten up and come to a full stop.",bay:xl(-36),spawn:_l(2.55,-17)},reverse:{name:"Reverse into the bay",desc:"Hold Brake or S to reverse into the bay behind you. Stop fully inside the lines.",bay:xl(-72,!0),spawn:_l(5.08,-82)}},harbor:{checkpoint:{name:"Waterfront run",desc:"Stay on the shoreline road and clear both checkpoints.",gates:[Hn(0,-54),Hn(0,-143)]},delivery:{name:"Warehouse delivery",desc:"Use the junction directions to reach the warehouses through three gates.",gates:$p(-129)},sprint:{name:"Timed harbor run",desc:"Clear three waterfront checkpoints before the clock runs out.",limit:24,gates:[Hn(0,-29),Hn(0,-93),Hn(0,-169)]},park:{name:"Quayside parking",desc:"Pull into the marked bay by the promenade and come to a full stop.",bay:xl(-39),spawn:_l(2.55,-17)},reverse:{name:"Reverse at the marina",desc:"Reverse into the marked bay behind you. Hold still once you\u2019re inside.",bay:xl(-82,!0),spawn:_l(5.08,-92)}},samruddhi:{checkpoint:{name:"Expressway checkpoints",desc:"Drive on the left carriageway and clear two gates on ME-2.",gates:[ss(265),ss(441)]},delivery:{name:"Lane change drill",desc:"Follow the lane-specific gates. Check for passing traffic before you move over.",gates:[ss(231,-10.2,1.5,"Move to the lane nearest the median"),ss(368,-3.05,1.5,"Return to the middle lane"),ss(528,-6.65,1.5)]},sprint:{name:"Expressway time trial",desc:"Clear three gates before the clock runs out. Stay on the left carriageway.",limit:26,gates:[ss(207),ss(327),ss(477)]}}},yl={drive:["checkpoint","delivery","sprint"],park:["park","reverse"],free:["free"]};function Zu(i,e){return!Vi[i].expressway||e!=="park"}var rv={drive:{ready:"Ready to drive",action:"Start drive",route:"Checkpoints"},park:{ready:"Ready to park",action:"Start parking",route:"Parking bay"},free:{ready:"Ready to explore",action:"Start exploring",route:"Distance driven"}},jp={name:"Free roam",desc:"Explore the district at your own pace."};function vl(i,e,t){let n=Vi[i],s=e==="free"?n.expressway?jp:{...jp,desc:"Smash timber barriers along the curb. Explore with unlimited condition."}:sv[i==="willow"?"downtown":i][t];return{spawn:n.start,...rv[e],...s}}var bi=(i,e,t)=>Math.min(t,Math.max(e,i)),ca=(i,e,t)=>i+(e-i)*t,Yu=(i,e)=>Math.min(Math.abs(i-Math.round(i/Dt)*Dt),Math.abs(e-Math.round(e/Dt)*Dt));function Ku(i,e,t){return i.expressway?0:i.coastline&&e>Vs?.205:Yu(e,t)>Vs?.18:0}function ov(i){let e=ku(i);for(let o of["L","R"])e.getObjectByName("thigh"+o).rotation.x=-1.42,e.getObjectByName("shin"+o).rotation.x=1.14,e.getObjectByName("upperarm"+o).rotation.x=-.87,e.getObjectByName("forearm"+o).rotation.x=-.83;e.updateMatrixWorld(!0);let t;e.traverse(o=>{o.isSkinnedMesh&&(t=o)});let n=t.geometry.clone(),s=n.attributes.position,r=new L;for(let o=0;o<s.count;o++)t.getVertexPosition(o,r),s.setXYZ(o,r.x,r.y-.98,r.z);return n.computeVertexNormals(),n.computeBoundingSphere(),new St(n,t.material)}function Qp({model:i,bones:e},t,n,s,r,o){i.visible=!0,i.position.set(t,o+.036*r*r,n),i.rotation.y=s;for(let a of["L","R"]){let c=a==="L"?r:-r;e["thigh"+a].rotation.x=c*.39,e["shin"+a].rotation.x=Math.max(0,c)*.36,e["upperarm"+a].rotation.x=-c*.32,e["forearm"+a].rotation.x=-.26}}function e0(i,e,t){let n=new Hr,s=[],r=[],o=new WeakMap;function a(d,g,x){if(!r.length||o.has(d))return;let m=hn[g],p=r[x%r.length].clone();p.rotation.y=Math.PI,p.scale.setScalar(.87),p.position.set(-.36,m.height-.84,-(m.body?.bPillarZ??0)+.09),d.add(p),o.set(d,p)}for(let d of Object.values(globalThis.roadcraftWalkers)){let g=Uint8Array.from(atob(d),x=>x.charCodeAt(0));n.parse(g.buffer,"",({scene:x})=>{r.push(ov(x));for(let m=0;m<5;m++){let p=ku(x),v={};p.traverse(_=>{_.isBone&&(v[_.name]=_),_.isMesh&&(_.castShadow=!0)}),p.visible=!1,i.add(p),s.push({model:p,bones:v,slot:m})}s.sort((m,p)=>m.slot-p.slot),t()},console.warn)}delete globalThis.roadcraftWalkers;let c=new Qt(1.95,.25,.12),l=new Et({map:e.weathered_brown_planksColor}),h=new Et({color:16735507}),u=[];function f(){let d=new vt;for(let g=0;g<6;g++){let x=new St(c,g===2?h:l);x.castShadow=!0,d.add(x)}return i.add(d),d}return(d,g,x)=>{a(g.group,d.vehicleId,0),x.forEach(({group:y},T)=>{y.visible&&a(y,d.traffic[T].id,T)});let{world:m,car:p,seconds:v}=d,_=0;if(!m.expressway){for(let M of d.crossings){if(_>=s.length||Math.hypot(M.x-p.x,M.z-p.z)>74)continue;let A=Math.abs(M.offset)>6.8;Qp(s[_++],M.x,M.z+M.offset,M.direction<0?Math.PI:0,Math.abs(M.offset)<8?Math.sin(M.offset*4.8):0,A?.19:.01)}let y=Math.round(p.x/Dt)*Dt,T=Math.round(p.z/Dt)*Dt;for(let M of[0,-Dt,Dt])for(let A of[0,-Dt,Dt]){let I=T+A;if(!(I<m.north||I>=m.south))for(let b of[-1,1]){let S=y+M+b*7.73;if(S<=m.west||S>=m.lastStreet||Math.hypot(S-p.x,I+29-p.z)>70||_>=s.length)continue;let D=(v*1.25+Math.abs(I*.39+S*.83)+(b>0?35:2))%68;Qp(s[_++],S,I+12+Math.min(D,68-D),D<34?0:Math.PI,Math.sin(D*4.8),.19)}}}for(;_<s.length;_++)s[_].model.visible=!1;for(let y=0;y<Math.max(u.length,d.barriers.length);y++){let T=u[y]??(u[y]=f()),M=d.barriers[y];if(T.visible=!!M&&v-M.hit<2&&Math.hypot(M.x-p.x,M.z-p.z)<110,!T.visible)continue;T.position.set(M.x,0,M.z);let A=Math.max(0,v-M.hit);T.children.forEach((I,b)=>{let S=b>=4,D=S?.56:.22+b*.25;I.scale.x=S?.58:1,I.position.set((S?b===4?-.76:.76:0)+(b-2.5)*A,Math.max(.13,D+A*(3+b*.72-6*A)),(S?.14:0)+M.push*A*(1+b*.13)),I.rotation.set(A*(b+2),A*(b-2),(S?Math.PI/2:0)+A*(4-b))})}}}var Ju=i=>[i>>16&255,i>>8&255,i&255],rs=(i,e,t)=>i+(e-i)*t,Gs=i=>Math.max(0,Math.min(1,i)),Vr=i=>i*i*(3-2*i);function t0(){let i=xt.shadowmap_pars_fragment,e=i.indexOf("#if defined( SHADOWMAP_TYPE_PCF )",i.indexOf("float getShadow(")),t=i.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",e);if(e<0||t<0)return;let n=`#if defined( SHADOWMAP_TYPE_PCF )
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
  `;xt.shadowmap_pars_fragment=i.slice(0,e)+n+i.slice(t)}function Ml(i,e){let t=Math.imul(i+437,374761393)+Math.imul(e+791,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function bl(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Vr(i-n),o=Vr(e-s);return rs(rs(Ml(n%t,s),Ml((n+1)%t,s),r),rs(Ml(n%t,s+1),Ml((n+1)%t,s+1),r),o)}function av(i,e){let t=document.createElement("canvas"),n=t.width=768,s=t.height=384,r=t.getContext("2d"),o=r.createImageData(n,s),a=Ju(i.zenith),c=Ju(i.horizon),l=Ju(i.sunColor),h=i.coastline?.16:0;for(let f=0;f<s;f++){let d=1-(f+.5)/s,g=(d-.5)*Math.PI,x=Math.sin(g),m=Math.cos(g),p=Math.pow(Gs(x*1.55),.58),v=Vr(Gs(x*10))*(1-Vr(Gs((x-.52)*2.7)));for(let _=0;_<n;_++){let y=(_+.5)/n,T=(y-.5)*2*Math.PI,M=Math.cos(T)*m,A=Math.sin(T)*m,I=Gs(M*e.x+x*e.y+A*e.z),b=Math.pow(I,14)*.46+Math.pow(I,185)*.36,S=Vr(Gs((I-.99958)*7300)),D=(y+h)%1,F=bl(D*12,d*22,12)*.47+bl(D*24,d*43,24)*.29+bl(D*48,d*85,48)*.16+bl(D*96,d*163,96)*.08,B=Vr(Gs((F-.5)*4))*v*.84,$=(f*n+_)*4;for(let U=0;U<3;U++){let ee=rs(c[U],a[U],p),pe=rs(ee,l[U],b),j=rs(pe,248-17*U*b,B),ye=rs(c[U],79+6*U,Gs(-x*2.4));o.data[$+U]=x>=0?rs(j,255,S):ye}o.data[$+3]=255}}r.putImageData(o,0,0);let u=new An(t);return u.mapping=es,u.colorSpace=kt,u}function Sl(i,e){let t=new L(...e.sun).normalize(),n=new L(0,1,0).cross(t).normalize(),s=new L().crossVectors(t,n),r=av(e,t);i.background=r,i.environment=r,i.environmentIntensity=.64,i.fog=new yo(e.haze,e.fogNear,e.fogFar);let o=new qo(14282239,9929325,.68),a=new Ls(e.sunColor,e.coastline?3.35:3.55),c=46,l=matchMedia("(pointer: coarse)").matches?2048:3072,h=c*2/l,u=176;return a.castShadow=!0,a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:.8,far:u}),a.shadow.normalBias=.021,a.shadow.bias=-115e-6,a.shadow.radius=u*.008/h,i.add(o,a,a.target),{update(f,d,g){let x=a.target.position;x.set(f+Math.sin(g)*13,0,d-Math.cos(g)*13);let m=x.dot(n),p=x.dot(s);x.addScaledVector(n,Math.round(m/h)*h-m),x.addScaledVector(s,Math.round(p/h)*h-p),a.position.copy(a.target.position).addScaledVector(t,83)},destroy(){a.shadow.dispose(),i.remove(o,a,a.target),r.dispose()}}}function n0(i,e){let t=new _r(128,{type:i.extensions.has("EXT_color_buffer_float")?ns:Bn}),n=new xr(.2,115,t),s=1/0,r=1/0;return{texture:t.texture,invalidate(){s=1/0,r=1/0},update(o,a,c,l){if(Math.hypot(o-s,a-r)<18)return;s=o,r=a;let h=i.shadowMap.autoUpdate,u=c.visible,f=l.visible;i.shadowMap.autoUpdate=!1,c.visible=!1,l.visible=!1,n.position.set(o,1.56,a);try{n.update(i,e)}finally{c.visible=u,l.visible=f,i.shadowMap.autoUpdate=h}}}}var la=3.8;function i0(i){let e=globalThis.roadcraftSurfaceImages??{},t=new Cs;return Object.fromEntries(Object.entries(e).map(([n,s])=>{let r=t.load(s,i);return r.wrapS=r.wrapT=Zn,n.endsWith("SkyColor")&&(r.mapping=es,r.wrapT=Xn),r.anisotropy=8,n.endsWith("Color")&&(r.colorSpace=kt),[n,r]}))}function El(i){return new Et({color:i.asphaltColor?15921387:4539977,map:i.asphaltColor,normalMap:i.asphaltNormal,normalScale:new be(.31,.31),roughnessMap:i.asphaltRoughness,roughness:.92,envMapIntensity:.52})}function $u(i){let e=new Et({map:i.concreteColor,normalMap:i.concreteNormal,normalScale:new be(.41,.41),roughnessMap:i.concreteRoughness,roughness:.96,envMapIntensity:.76});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`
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
    `))},e.customProgramCacheKey=()=>i.concreteNormal?"cement":"masonry",e}var Qu={box:new Qt(1,1,1),pole:new pn(.5,.5,1,8),leaf:new Rs(.65,2)},wl=(i,e)=>new e(Uint8Array.from(atob(i),t=>t.charCodeAt(0)).buffer),s0=globalThis.houses.map(([i,e,t,n],s)=>{let r=new Lt;r.setAttribute("position",new Wt(wl(i,Float32Array),3)),r.setAttribute("normal",new Wt(wl(e,Float32Array),3)),r.setAttribute("uv",new Wt(wl(t,Float32Array),2)),r.setIndex(new Wt(wl(n,Uint16Array),1)),r.computeBoundingBox();let o=r.boundingBox.getSize(new L),a=r.boundingBox.getCenter(new L);r.translate(-a.x,-r.boundingBox.min.y,-a.z);let c=Math.min(11,16/Math.max(o.x,o.z));return r.scale(c,c,c),Qu["house"+s]=r,{shape:"house"+s,halfW:o.z*c/2,halfD:o.x*c/2}});delete globalThis.houses;function cv(i,e,t,n,s){i(n,.195,s,38,.04,38,7967571);for(let r of[-1,1])for(let o of[-1,1]){let a=s0[Math.floor(t()*s0.length)],c=n+r*10,l=s+o*9.6;i(c,.22,l,1,1,1,16777215,a.shape,!0,r*Math.PI/2,"home"),e.push({x:c,z:l,halfW:a.halfW,halfD:a.halfD}),i(n+r*17,.22,l,5,.035,1.65,13748138),i(c,.58,l+o*8.6,16,.77,.6,4548406),i(n+r*18,.74,l-2,.11,1,.11,4670531),i(n+r*18,1.25,l-2,.49,.31,.36,9976103)}}var a0={basic:new Et({roughness:.89}),glass:new Et({roughness:.19,metalness:.5,envMapIntensity:1.25})},r0=[13678229,13280391,14797744,11777443,14865591,11190206,12753533],o0=[11430988,5668713,12162898,6062730];function lv(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function ed(i,e=a0){let t=new Map,n=new zt,s=new ht;return{put(r,o,a,c,l,h,u,f="box",d=!1,g=0,x="basic"){let m=f+(d?"-shadow":"")+x;t.has(m)||t.set(m,{shape:f,shadow:d,surface:x,parts:[]}),t.get(m).parts.push([r,o,a,c,l,h,u,g])},finish(){for(let{shape:r,shadow:o,surface:a,parts:c}of t.values()){let l=new Di(Qu[r],e[a],c.length);for(let[h,[u,f,d,g,x,m,p,v]]of c.entries())n.position.set(u,f,d),n.scale.set(g,x,m),n.rotation.y=v,n.updateMatrix(),l.setMatrixAt(h,n.matrix),l.setColorAt(h,s.set(p));l.castShadow=o,l.receiveShadow=!0,i.add(l)}}}}function hv(i,e){for(let t=e.west;t<=e.lastStreet;t+=Dt)for(let n=e.north;n<=e.south;n+=Dt){for(let s=-2;s<=2;s++)for(let r of[-1,1])i(t+s*1.83,.001,n+r*8,.69,.014,1.92,14079684),(t<e.lastStreet||r<0)&&i(t+r*8,.001,n+s*1.83,1.92,.014,.69,14079684);if(n<e.south){for(let s of[-1,1])i(t+s*6.3,0,n+29,.1,.014,37,11054494),i(t+s*.18,0,n+29,.095,.016,37,14068827);for(let s=13;s<48;s+=6.7)for(let r of[-1,1])i(t+r*3.95,.002,n+s,.085,.012,2.25,11186854)}if(t<e.lastStreet)for(let s of[-1,1])i(t+29,0,n+s*6.3,37,.014,.1,11054494),i(t+29,0,n+s*.18,37,.016,.095,14068827)}}function uv(i,e,t,n){let s=e.west-19,r=e.south-e.north+41,o=e.coastline??e.lastStreet+19,a=o-s,c=new Yt(a,r),l=c.attributes.uv;for(let f=0;f<l.count;f++)l.setXY(f,l.getX(f)*a/la,l.getY(f)*r/la);let h=El(n);t.push(c,h);let u=new St(c,h);u.rotation.x=-Math.PI/2,u.position.set((s+o)/2,-.009,(e.north+e.south)/2),u.receiveShadow=!0,i.add(u)}function ju(i,e,t,n,s){let r=[7834449,6849618,9280085,6125396,10199914],o=r[s%r.length];i(e,.98*n,t,.21*n,1.95*n,.21*n,6970690,"pole",!0),i(e,2.92*n,t,2.17*n,2.63*n,2.01*n,o,"leaf",!0,s),i(e+.66*n,2.52*n,t+.2,1.48*n,1.56*n,1.42*n,o,"leaf",!0,-s),i(e-.67*n,2.62*n,t-.25,1.54*n,1.63*n,1.5*n,r[(s+1)%r.length],"leaf",!0),i(e,.24,t,1.75*n,.27,1.75*n,11905678),i(e,.38,t,1.48*n,.045,1.48*n,7437139)}function c0(i,e,t,n){i(e,2.83,t,.14,5.3,.14,5530208,"pole",!0),i(e-n*.54,5.43,t,1.2,.115,.12,5530208),i(e-n*1.12,5.4,t,.73,.1,.29,4938841),i(e-n*1.12,5.34,t,.53,.04,.22,16772529)}function dv(i,e,t,n){i(e,1.98,t,.12,3.62,.12,4741463,"pole",!0),i(e,3.82,t,.43,.81,.25,3425347),[n?9067343:16281171,10056264,n?12708210:6388555].forEach((s,r)=>{for(let o of[-1,1])i(e,4.06-r*.22,t+o*.132,.21,.145,.035,s)})}var l0=["KITE   COFFEE","NORTH   BANK","MANGO   MART","STUDIO   09","RUSH   AUTO","LUNA   HOTEL"];function fv(i,e,t){let n=document.createElement("canvas");n.width=512,n.height=96;let s=n.getContext("2d");s.fillStyle=["#a6381e","#152d37","#006855","#442641","#c84b1f","#1a374e"][e],s.fillRect(0,0,512,96),s.fillStyle="#fff3cf",s.fillRect(14,10,484,2),s.fillRect(14,84,484,2),s.font="bold 45px sans-serif",s.textAlign="center",s.fillText(i,256,64,465);let r=new An(n);r.colorSpace=kt,r.anisotropy=8;let o=new jt({map:r,toneMapped:!1});return t.push(r,o),o}function pv(i,e,t,n,s,r){e.push({x:t,z:n,halfW:14,halfD:16}),i(t,2,n,28,4,32,3429225,"box",!0,0,"glass"),i(t,4,n,29,.7,33,14207929),i(t,4+s/2,n,23,s,27,r,"box",!0,0,"glass");for(let c=5;c<s+4;c+=3.5)i(t,c,n,23+.4,.38,27+.4,8887718);for(let c of[-1,1]){for(let l=-3;l<=3;l++)i(t+c*11.65,4+s/2,n+l*4,.45,s,.45,13092794),i(t+l*3.5,4+s/2,n+c*13.65,.45,s,.45,11582649);for(let l=-2;l<=2;l++)i(t+c*14,2,n+l*7,.71,4,.71,14078142)}i(t,s+4,n,24,1,28,2701640),i(t,s+6,n,14,4,16,5793398),i(t,s+11,n,.28,12,.28,5529448,"pole")}function mv(i,e,t,n,s,r,o,a,c,l,h){let u=a*2.67+.77,f=h===5?9349799:14931385,d=h===5?6523289:6846333;i(n,u/2,s,r,u,o,16777215,"box",!0,0,["brick","stone","brown","facade"][h%4]),e.push({x:n,z:s,halfW:r/2,halfD:o/2}),i(n,u-.1,s,r+.29,.3,o+.29,f),i(n,.37,s,r+.13,.39,o+.13,9538430);for(let m of[-1,1])for(let p of[-1,1])i(n+m*(r/2+.04),u/2,s+p*(o/2-.29),.15,u-.65,.32,f);i(n,u+.37,s-o*.2,r*.35,.82,o*.31,10132359,"box",!0);let g=Math.floor(r/2.5),x=Math.floor(o/2.6);for(let m=0;m<a;m++){let p=1.72+m*2.67;for(let v of[-1,1]){for(let _=0;_<g;_++){let y=n+((_+.5)/g-.5)*(r-.62),T=m===0?1.32:p,M=t()>.25?d:10200474;i(y,T,s+v*(o/2+.035),1.57,m===0?1.6:1.39,.1,f),i(y,T,s+v*(o/2+.101),1.36,m===0?1.43:1.2,.042,M,"box",!1,0,"glass"),m===0&&i(y,T,s+v*(o/2+.126),.045,1.42,.036,f)}for(let _=0;_<x;_++){let y=s+((_+.5)/x-.5)*(o-.57),T=t()>.29?d:10857888;i(n+v*(r/2+.036),p,y,.105,m===0?1.9:1.36,1.52,f),i(n+v*(r/2+.102),p,y,.042,m===0?1.73:1.18,1.33,T,"box",!1,0,"glass")}}(m===0||h===5)&&i(n,p+1.28,s,r+.13,.075,o+.13,f)}if(l){let m=n+l*(r/2),p=o0[h%o0.length];i(m+l*.6,2.76,s,1.38,.22,o*.76,p,"box",!0);for(let _=-2;_<=2;_++)i(m+l*1.3,2.73,s+_*o*.128,.028,.25,o*.06,15391148);let v=Math.floor(Math.abs(n*13+s*17))%l0.length;i(m+l*.35,3.32,s,6.1,1.07,.2,16777215,"box",!1,l*Math.PI/2,"shop"+v),i(m+l*.19,1.44,s,.24,2.54,o*.79,2373962,"box",!1,0,"glass");for(let _=-3;_<=3;_++)i(m+l*.36,1.44,s+_*o*.13,.14,2.54,.1,14072981);if(h%2===0)for(let _=2;_<a;_++){let y=_*2.67+.84;i(m+l*.66,y,s,1.4,.18,o*.69,14207925,"box",!0),i(m+l*1.3,y+.53,s,.08,.91,o*.69,4218993,"box",!1,0,"glass"),i(m+l*1.3,y+1,s,.12,.08,o*.69,2172977)}}}function gv(i,e,t,n){let s=lv(t.coastline?8179:5479);for(let r=t.west;r<t.lastStreet;r+=Dt)for(let o=t.north;o<t.south;o+=Dt){let a=new vt;a.userData.center=[r+29,o+29],i.add(a);let{put:c,finish:l}=ed(a,n),h=r+Dt/2,u=o+Dt/2;c(h,.055,u,Dt-Vs*2,.25,Dt-Vs*2,12762537);for(let g of[-1,1]){c(h+g*21.45,.189,u,.2,.042,43.3,14209206),c(h,.189,u+g*21.45,43.3,.042,.2,14209206);for(let x=-18;x<=18;x+=3)c(h+g*20.65,.182,u+x,2.05,.005,.035,11117717),c(h+x,.182,u+g*20.65,.035,.005,2.05,11117717)}let f=r===0&&o===-58||r===-58&&o===-116||r===58&&o===0,d=r<-116||r>=116||o<-232||o>=116;if(!t.coastline&&(t.residential?!f&&o>=-232:o>=58))cv(c,e,s,h,u);else if(!t.coastline&&(r===-58&&o===-58||r===0&&o===-116||d&&s()<.73))pv(c,e,h,u,24+Math.floor(s()*17)*3.5,s()<.5?4351353:3429480);else if(f||d&&s()<.55){c(h,.187,u,36,.052,34,10199926),c(h,.218,u,36,.03,2.7,13286813),c(h,.218,u,2.7,.03,34,13286813);for(let g of[-13,-6,6,13])for(let x of[-11,9])ju(c,h+g,u+x,1+s()*.47,Math.floor(s()*5));for(let g of[-1,1])c(h+g*6,.58,u+3,2.2,.17,.59,9201995),c(h+g*6,.77,u+3.3,2.2,.45,.12,9201995),c(h+g*6,.31,u+3,1.6,.48,.19,5002832)}else if(t.coastline&&r===-58&&o<0&&o!==-116)xv(c,e,h,u,11569264);else for(let g of[-1,1])for(let x of[-1,1]){let m=h+g*10.25+s()*1.2,p=u+x*10.1+s()*1.3,v=13.2+s()*4.5,_=13.4+s()*3.7,y=Math.floor(s()*r0.length),T=2+Math.floor(s()*(y===5?7:4));mv(c,e,s,m,p,v,_,T,r0[y],g,y)}for(let g of[-1,1]){let x=h+g*20;ju(c,x,u+.2,.97+s()*.37,Math.floor(s()*5)),ju(c,x,u+17.9,.83+s()*.31,Math.floor(s()*5)),c0(c,x,u-17,g),dv(c,x,u+20.2,g>0)}l()}}function xv(i,e,t,n,s){i(t,2.8,n,31,5.6,29,s,"box",!0,0,"facade"),i(t,5.7,n,32,.32,30,7564900,"box",!0),i(t,.34,n,32,.34,30,10196877),e.push({x:t,z:n,halfW:15.5,halfD:14.5});for(let r of[-9,-3,3,9]){i(t+15.52,1.58,n+r,.08,2.85,3.6,5726044),i(t+15.57,3.96,n+r,.08,.89,3.33,6649735,"box",!1,0,"glass");for(let o=0;o<6;o++)i(t+15.57,.35+.48*o,n+r,.04,.032,3.5,9016720)}i(t+16.4,3.3,n,2.07,.18,25.5,6516586,"box",!0);for(let r of[-11.3,11.3])i(t+17.06,1.7,n+r,.14,3.42,.15,4937557,"pole",!0)}function _v(i,e,t){let{put:n,finish:s}=ed(i),r=e.coastline;n(8.98,.06,-58,4.35,.29,376,13025717),n(r-.16,-.3,-58,.48,1.12,376,10329492),n(r-.23,.28,-58,.43,.16,376,14012352),n(r-.34,1.14,-58,.083,.092,376,5002581),n(r-.34,.81,-58,.061,.068,376,5002581);for(let d=-241;d<125;d+=3.75)n(r-.34,.75,d,.1,.96,.1,5002581,"pole",!0),n(8.71,.207,d,3.55,.013,.055,10328977);for(let d=-218;d<118;d+=22)c0(n,7.4,d,1),n(9.77,.53,d+7,.53,.15,2.28,8940366),n(10.01,.76,d+7,.12,.46,2.28,8940366);for(let d of[-166,-88,-22,39]){n(17.4,-.26,d,12.8,.58,4.15,8944485);for(let g of[12,16.1,20.7,23.3])for(let x of[-1,1])n(g,.08,d+x*1.82,.23,1.88,.23,6050115,"pole",!0);n(18.5,-.35,d-5,2.65,.76,6.32,14933969,"box",!0),n(18.5,.28,d-5.5,1.88,.67,2.53,7502722,"box",!1,0,"glass"),n(18.5,.67,d-5.48,2.02,.13,2.65,16183524)}for(let d of[-216,-136]){n(30,-.39,d,38,.88,17,9148820);let g=[9258295,3234153,12032877,6120804];for(let x=0;x<5;x++){let m=18+x*5.8,p=g[x%g.length];n(m,1.35,d+1.8,5.47,2.59,2.55,p,"box",!0),x%2&&n(m,3.93,d+1.8,5.47,2.59,2.55,g[(x+1)%g.length],"box",!0);for(let v=-4;v<=4;v++)n(m+.55*v,1.35,d+3.092,.062,2.37,.03,6911861)}for(let x of[-3,3])n(34,5.3,d+x,.57,10.6,.57,11240255,"box",!0),n(39,10.8,d+x,13,.55,.55,11240255,"box",!0);n(43.6,7.95,d,.12,5.5,.12,4871509)}s();let o=128,a=new Uint8Array(o*o*4);function c(d,g){let x=Math.PI*2;return Math.sin((d*5+g*3)*x)*.32+Math.sin((d*7-g*11)*x+.7)*.26+Math.cos((d*13+g*8)*x)*.18+Math.sin((d*13-g*16)*x+1.8)*.12+Math.cos((d*19+g*11)*x)*.08}for(let d=0;d<o;d++)for(let g=0;g<o;g++){let x=(d*o+g)*4,m=c(g/o,d/o);a[x]=128+(m-c((g+1)/o,d/o))*135,a[x+1]=128+(m-c(g/o,(d+1)/o))*135,a[x+2]=245,a[x+3]=255}let l=new ws(a,o,o);l.wrapS=l.wrapT=Zn,l.repeat.set(23,25),l.magFilter=cn,l.minFilter=On,l.generateMipmaps=!0,l.needsUpdate=!0;let h=new Yt(446,480),u=new Et({color:3437957,normalMap:l,normalScale:new be(.52,.48),roughness:.25,metalness:.32,envMapIntensity:1.45});t.push(l,h,u);let f=new St(h,u);return f.rotation.x=-Math.PI/2,f.position.set(r+223,-.54,-65),f.receiveShadow=!0,i.add(f),d=>l.offset.set(d*.083%1,d*.052%1)}function td(i,e,t={}){let n=new vt,s=Sl(i,e),r=$u(t),o=[r];t.houseColor.flipY=!1;let a=new Et({map:t.houseColor,roughness:.81,side:Zt});o.push(a);let c={...a0,facade:r,home:a};for(let[d,g]of Object.entries({brick:"red_brick_03",stone:"sandstone_blocks_08",brown:"brown_brick_02"})){let x=$u({concreteColor:t[g+"Color"]});c[d]=x,o.push(x)}l0.forEach((d,g)=>c["shop"+g]=fv(d,g,o)),i.add(n);let l=[],{put:h,finish:u}=ed(n);uv(n,e,o,t),hv(h,e),u(),gv(n,l,e,c);let f=e.coastline?_v(n,e,o):null;return{solids:l,update(d,g,x,m){for(let p of n.children){let v=p.userData.center;v&&(p.visible=Math.hypot(d-v[0],g-v[1])<e.fogFar+32)}s.update(d,g,m),f?.(x)},destroy(){n.traverse(d=>{d.isInstancedMesh&&d.dispose()});for(let d of o)d.dispose();i.remove(n),s.destroy()}}}function Gr(i,e,t,n,s,r,o,a){let c=new St(Qu.box,e);return c.scale.set(t,n,s),c.position.set(r,o,a),i.add(c),c}function h0(i){let e=new jt({color:14221189}),t=new jt({color:12386161,opacity:.48,transparent:!0,depthWrite:!1}),n=new vt,s=new vt;Gr(s,e,10.6,.03,.28,0,.024,0);for(let f of[-1,1])Gr(s,e,.23,.09,1.72,f*5.3,.073,0),Gr(s,t,.16,2.4,.16,f*5.3,1.27,0);let r=new jt({color:3494728}),o=new vt,a=[-1,1].map(()=>({side:Gr(o,e,.125,.018,1,0,.018,0),end:Gr(o,e,1,.018,.12,0,.018,0)}));Gr(o,r,.1,1.63,.1,1.98,1,0);let c=document.createElement("canvas");c.width=64,c.height=64;let l=c.getContext("2d");l.fillStyle="#254c3e",l.fillRect(0,0,64,64),l.strokeStyle="#d8ff85",l.lineWidth=5,l.strokeRect(4,4,56,56),l.fillStyle="#effbcf",l.font="bold 42px sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText("P",32,35);let h=new An(c);h.colorSpace=kt;let u=new Mo(new vr({map:h}));return u.position.set(1.98,1.99,0),u.scale.set(.81,.81,1),o.add(u),n.add(s,o),i.add(n),{group:n,show(f,d){if(s.visible=!!(f&&!d),o.visible=!!d,s.visible&&(s.position.set(f.x,0,f.z),s.rotation.y=f.angle===void 0?f.axis==="x"?Math.PI/2:0:-f.angle,s.scale.x=f.spread?f.spread/5.3:1),d){o.position.set(d.x,0,d.z);for(let[g,{side:x,end:m}]of a.entries()){let p=g===0?-1:1;x.position.x=p*d.width/2,x.scale.z=d.length,m.position.z=p*d.length/2,m.scale.x=d.width}}}}}var ha=kr+.75,nd=[-290,-235,-187,-148,-113,-83,-59,-38,-26,-17.5,-ha,ha,17.5,26,38,59,83,113,148,187,235,290];function id(i,e){let t=Math.abs(e);if(t<18)return-.23;let n=Math.min(1,(t-18)/105),s=Math.sin(e*.024+i*.0042)*Math.cos(i*.0057);return-.23+n*(3.05*s+n*7.25*Math.max(0,Math.cos(e*.017-i*.0087)))}function ai(i,e,t,n,s,r=1){let o=[],a=[],c=[];for(let[h,u,f]of i){let d=Math.max(1,Math.ceil((u-h)/f));for(let g=0;g<=d;g++){let x=Cn.lerp(h,u,g/d),m=In(x,e),p=In(x,t),v=o.length/3;o.push(m.x,n,m.z,p.x,s,p.z),a.push(0,x/r,Math.max(.1,t-e)/r,x/r),g<d&&c.push(v,v+1,v+2,v+1,v+3,v+2)}}let l=new Lt;return l.setAttribute("position",new ut(o,3)),l.setAttribute("uv",new ut(a,2)),l.setIndex(c),l.computeVertexNormals(),l}function Sn(i,e,t,n=!1){let s=new St(e,t);return s.castShadow=n,s.receiveShadow=!0,i.add(s),s}function yv(i){let t=[9144669,9210721,8422493,10390631,10592361,7568722,8884321].map(c=>new ht(c)),n=[],s=[],r=[],o=Math.ceil((bn+115)/14);for(let c=0;c<=o;c++){let l=-55+c*14;for(let[h,u]of nd.entries()){let f=In(l,u),d=t[Math.abs(Math.floor(c/6)*3+Math.floor(h/2)*11)%t.length],g=Math.sin(c*31+h*79)*.047+1,x=Math.abs(u)===ha;if(n.push(f.x,id(l,u)-(x?.04:0),f.z),s.push(d.r*g,d.g*g,d.b*g),h===nd.length-1||c===o)continue;let m=n.length/3-1,p=m+nd.length;r.push(m,m+1,p,m+1,p+1,p)}}let a=new Lt;a.setAttribute("position",new ut(n,3)),a.setAttribute("color",new ut(s,3)),a.setIndex(r),a.computeVertexNormals(),Sn(i,a,new Et({vertexColors:!0,roughness:1,envMapIntensity:.52}))}function vv(i,e){let t=[[0,bn,6]],n=El(e),s=new Et({color:15131602,roughness:.88}),r=new Et({color:14267726,roughness:.89}),o=new Et({color:10326647,roughness:.97}),a=new Et({color:10197392,roughness:.88,side:Zt}),c=new Et({color:9739423,metalness:.56,roughness:.5,side:Zt});Sn(i,ai(t,-ha,ha,-.14,-.14),o),Sn(i,ai(t,-kr,kr,0,0,la),n),Sn(i,ai(t,-aa,aa,.042,.042),a),Sn(i,ai(t,-.28,.28,.36,.36),a,!0),Sn(i,ai(t,-.53,-.28,.042,.36),a,!0),Sn(i,ai(t,.28,.53,.36,.042),a,!0);let l=[];for(let h=5;h+4<bn;h+=13)l.push([h,h+4,2.6]);for(let h of[-1,1]){for(let g of[4.85,8.43]){let x=h*g;Sn(i,ai(l,x-.057,x+.057,.011,.011),s)}let u=h*12.05;Sn(i,ai(t,u-.07,u+.07,.012,.012),s);let f=h*1.51;Sn(i,ai(t,f-.064,f+.064,.012,.012),r);let d=h*13.28;Sn(i,ai(t,d,d,.38,.58),c,!0),Sn(i,ai(t,d-.022,d+.022,.58,.58),c)}}function Mv(i){let e={box:[],leaf:[],trunk:[]},t=c=>{let l=Math.sin(c*84.13+16.89)*43758.5453;return l-Math.floor(l)};function n(c,l,h,u,f,d,g,x,m=0){let p=In(l,h);e[c].push([p.x,u,p.z,f,d,g,x,-p.angle+m])}for(let c=4;c<bn;c+=5.8)for(let l of[-1,1])n("box",c,l*13.32,.241,.075,.66,.093,6317928),Math.round(c/5.8)%3===0&&n("box",c,l*13.19,.55,.079,.059,.14,14996380);for(let c=0;c<165;c++){let l=t(c*3)*(bn+36)-18,h=(c%2?-1:1)*(20.5+Math.pow(t(c*3+1),1.55)*145),u=1.7+t(c*5+19)*2.45,f=id(l,h),d=[5596738,7502154,6712643,6913612,8554062];n("trunk",l,h,f+u*.44,.13,u*.94,.13,6708808),n("leaf",l,h,f+u,u*1.02,u*.67,u*.82,d[c%5],t(c)),n("leaf",l-u*.25,h+u*.27,f+u*.91,u*.65,u*.51,u*.62,d[(c+2)%5],t(c+2))}for(let c of[1.1,bn-1.1])for(let l=-12.5;l<=12.5;l+=.86)n("box",c,l,.37,.85,.72,.42,Math.round(l/.86)%2?15053910:3422776);for(let c=85;c<bn;c+=171){let h=(c%2?-1:1)*24,u=id(c,h);n("trunk",c,h,u+3.8,.18,7.6,.18,7763820),n("box",c,h,u+7.42,4.2,.12,.15,7763820),n("box",c,h,u+6.81,2.72,.105,.1,7763820)}let s=new Et({roughness:.94}),r={box:new Qt(1,1,1),trunk:new pn(.42,.58,1,7),leaf:new Rs(.69,2)},o=new zt,a=new ht;for(let[c,l]of Object.entries(e)){let h=new Di(r[c],s,l.length);for(let[u,[f,d,g,x,m,p,v,_]]of l.entries())o.position.set(f,d,g),o.scale.set(x,m,p),o.rotation.y=_,o.updateMatrix(),h.setMatrixAt(u,o.matrix),h.setColorAt(u,a.set(v));h.castShadow=!0,h.receiveShadow=!0,i.add(h)}}function u0(i,e,t,n){let s=In(e,-7),r=new Et({color:8226182,roughness:.48,metalness:.47}),o=new vt;o.position.set(s.x,0,s.z),o.rotation.y=-s.angle,i.add(o);for(let d of[-1,1])Sn(o,new Qt(.16,5.95,.18),r,!0).position.set(d*6.19,2.95,0);let a=Sn(o,new Qt(12.5,.23,.25),r,!0);a.position.y=5.94;let c=document.createElement("canvas");c.width=1024,c.height=320;let l=c.getContext("2d");l.fillStyle="#205747",l.fillRect(0,0,1024,320),l.lineWidth=8,l.strokeStyle="#f0f6e7",l.strokeRect(13,13,998,294),l.fillStyle="#fafdf5",l.textAlign="center",l.font="bold 96px system-ui, sans-serif",l.fillText(t,512,124),l.font="bold 73px system-ui, sans-serif",l.fillText(n,512,228);let h=new An(c);h.colorSpace=kt;let u=new Et({map:h,roughness:.64,emissiveMap:h,emissive:4212800,emissiveIntensity:.22});Sn(o,new Yt(6.95,2.055),u,!0).position.set(0,5.75,.23)}function d0(i,e,t){let n=new vt,s=Sl(i,e);return i.add(n),yv(n),vv(n,t),Mv(n),u0(n,167,"\u0938\u092E\u0943\u0926\u094D\u0927\u0940 \u092E\u0939\u093E\u092E\u093E\u0930\u094D\u0917","SAMRUDDHI   \xB7   ME-2"),u0(n,352,"ME-2   EAST","NAGPUR   \u2191"),{solids:[],update(r,o,a,c){s.update(r,o,c)},destroy(){let r=new Set,o=new Set;n.traverse(a=>{a.isInstancedMesh&&a.dispose(),a.geometry&&r.add(a.geometry),a.material&&o.add(a.material)});for(let a of r)a.dispose();for(let a of o)a.emissiveMap&&a.emissiveMap.dispose(),a.dispose();i.remove(n),s.destroy()}}}var bv=new Qt(1,1,1),Sv=new pn(.379,.379,.244,28),Ev=new pn(.26,.26,.255,24),wv=new pn(.217,.217,.259,22),Tv=new pn(.074,.074,.293,14),Av=new Yt(1,1),Gi=(i,e,t=0)=>new Et({color:i,roughness:e,metalness:t}),f0=Gi(1514270,.88),ua=Gi(1448992,.62),sd=Gi(2634297,.49,.34),Ws=Gi(11185844,.23,.75),Rv=new Et({color:1448992,roughness:.71,side:Zt}),p0=Gi(3226693,.37,.54),Cv=Gi(5266019,.42,.58),Iv=Gi(7217434,.26,.13),Pv=Gi(14997939,.57),Lv=new Et({color:16181973,emissive:16772042,emissiveIntensity:.42,roughness:.28,metalness:.16}),m0=new Et({color:11412247,emissive:16200225,emissiveIntensity:.61,roughness:.27}),Dv=new Et({color:16401200,emissive:16726561,emissiveIntensity:2.4,roughness:.24}),y0={hatch:{body:[[-2.06,.79,.39,.78],[-1.83,.91,.32,.89],[-1.46,.98,.32,.94],[-.55,.98,.32,.97],[1.24,.97,.32,.98],[1.77,.94,.33,.94],[2.04,.79,.42,.79]],cabin:[[-.87,.84,.82,.93],[-.24,.74,.86,1.44],[-.03,.73,.86,1.53],[.92,.72,.86,1.51],[1.28,.75,.86,1.42],[1.65,.82,.85,.96]],axle:1.27,lamps:.34,wheel:1},sedan:{body:[[-2.06,.78,.36,.67],[-1.82,.93,.28,.78],[-1.38,.98,.27,.84],[-.55,.97,.27,.9],[1.18,.98,.28,.91],[1.81,.92,.32,.88],[2.04,.83,.41,.74]],cabin:[[-1.02,.83,.75,.87],[-.33,.73,.77,1.29],[-.11,.71,.79,1.36],[.48,.71,.8,1.35],[.88,.73,.79,1.23],[1.45,.81,.77,.89]],axle:1.25,lamps:.48,wheel:1.02},suv:{body:[[-2.06,.84,.48,.91],[-1.87,.96,.41,1.06],[-1.58,.99,.36,1.15],[-.6,.97,.36,1.15],[1.31,.99,.36,1.15],[1.87,.97,.39,1.08],[2.04,.88,.49,.93]],cabin:[[-.88,.88,.99,1.11],[-.34,.77,1.02,1.72],[-.18,.76,1.02,1.82],[1.09,.76,1.02,1.82],[1.4,.79,1.02,1.72],[1.7,.87,1,1.13]],axle:1.25,lamps:.29,wheel:1.16}};function sn(i,e,t,n,s,r,o,a){let c=new St(bv,e);return c.scale.set(t,n,s),c.position.set(r,o,a),c.receiveShadow=!0,i.add(c),c}function g0(i){let e=i.flatMap(([o,a,c,l])=>[-a*.78,c,o,a*.78,c,o,a*.97,c+.09,o,a,c+.2,o,a*.998,l-.13,o,a*.96,l-.045,o,a*.83,l,o,-a*.83,l,o,-a*.96,l-.045,o,-a*.998,l-.13,o,-a,c+.2,o,-a*.97,c+.09,o]),t=12,n=[];for(let o=0;o<i.length-1;o++)for(let a=0;a<t;a++){let c=o*t+a,l=o*t+(a+1)%t;n.push(c,l,c+t,l,l+t,c+t)}let s=new Lt,r=(i.length-1)*t;for(let o=1;o<t-1;o++)n.push(0,o+1,o,r,r+o,r+o+1);return s.setAttribute("position",new ut(e,3)),s.setIndex(n),s.computeVertexNormals(),s}function ad(i,e,t,n){let s=new Lt;s.setAttribute("position",new ut(t.flat(),3)),s.setIndex([0,1,2,0,2,3]),s.computeVertexNormals(),i.add(new St(s,e)),n.push(s)}function x0(i,e,t,n,s,r){let o=[t,n].map(([m,p,,v])=>[m+s*.011,p*.83,v+.025]),[[a,c,l],[h,u,f]]=o,d=[[-c,l,a],[c,l,a],[u,f,h],[-u,f,h]],g=(l+f)/2,x=(a+h)/2;ad(i,Rv,d.map(([m,p,v])=>[m*1.029,g+(p-g)*1.056,x+(v-x)*1.056-s*.003]),r),ad(i,e,d,r)}function da(i,e){let t=Math.max(0,i.findIndex(o=>o[0]>=e)-1),n=i[t],s=i[t+1],r=(e-n[0])/(s[0]-n[0]);return n.map((o,a)=>Cn.lerp(o,s[a],r))}function _0(i,e,t,n,s,r){ad(i,e,s.map(([o,a])=>{let[,c,l,h]=da(t,o);return[n*(c+.008),a?h-.115:l+.16,o]}),r)}function Nv(){let i=document.createElement("canvas");i.width=64,i.height=96;let e=i.getContext("2d");e.scale(32,48);let t=e.createRadialGradient(1,1,.37,1,1,1);return t.addColorStop(0,"rgba(13,20,27,.63)"),t.addColorStop(.65,"rgba(13,20,27,.35)"),t.addColorStop(1,"rgba(13,20,27,0)"),e.fillStyle=t,e.fillRect(0,0,2,2),new jt({map:new An(i),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,toneMapped:!1})}var rd=new Map,od;function Uv(i){if(!rd.has(i)){let e=y0[i];rd.set(i,{body:g0(e.body),cabin:g0(e.cabin)})}return rd.get(i)}function Fv(i,e,t){let n=[];for(let s of[-1,1])for(let r of[-1,1]){let o=new vt;o.position.set(s*.88,.383*e.wheel,r*e.axle),o.scale.setScalar(e.wheel);let a=new vt;for(let[c,l]of[[Sv,f0],[Ev,t?p0:Ws],[Tv,p0]]){let h=new St(c,l);h.rotation.z=Math.PI/2,h.castShadow=l===f0,h.receiveShadow=!0,a.add(h)}if(t){let c=new St(wv,Cv);c.rotation.z=Math.PI/2,a.add(c);for(let l=0;l<5;l++){let h=l*Math.PI*.4,u=sn(a,Ws,.038,.147,.043,s*.14,Math.cos(h)*.143,Math.sin(h)*.143);u.rotation.x=h}}o.add(a),i.add(o),n.push({hinge:o,wheel:a,front:r<0})}return n}function cd(i,e,t=hn[e].color,n=null){let s=y0[e],r=hn[e],o=!!n,a=o?new mn({color:t,roughness:.3,metalness:.29,clearcoat:.94,clearcoatRoughness:.13,envMap:n,envMapIntensity:1.36}):Gi(t,.39,.2),c=new Et({color:3558232,roughness:.16,metalness:.64,envMap:n,envMapIntensity:1.5,side:Zt}),l=[a,c],h=new vt,u=new vt;u.scale.set(r.width/2.01,1,r.length/4.09),h.add(u);let f=new vt;f.position.y=.48;let d=new vt;d.position.y=-.48,f.add(d),u.add(f),od??(od=Nv());let g=new St(Av,od);g.rotation.x=-Math.PI/2,g.position.y=.013,g.scale.set(3.18,5.3,1),u.add(g);let x=Uv(e);for(let F of[x.body,x.cabin]){let B=new St(F,a);B.castShadow=!0,B.receiveShadow=!0,d.add(B)}let m=s.cabin,[p,v,_,y,T,M]=m;x0(d,c,da(m,p[0]+.1),da(m,v[0]-.042),-1,l),x0(d,c,da(m,T[0]+.04),da(m,M[0]-.065),1,l);let A=s.body.at(-1)[3]-.055;for(let F of[-1,1]){_0(d,c,m,F,[[p[0]+.19,!1],[v[0]-.045,!0],[_[0]+.28,!0],[_[0]+.28,!1]],l),_0(d,c,m,F,[[_[0]+.37,!1],[_[0]+.37,!0],[y[0]+.12,!0],[M[0]-.14,!1]],l);let B=p[3]+.026;sn(d,ua,.104,.051,.14,F*.956,B,p[0]+.087),sn(d,a,.2,.098,.175,F*1.012,B+.052,p[0]+.088),sn(d,sd,.135,.063,.022,F*1.032,B+.046,p[0]+.176),sn(d,ua,.034,.063,2.33,F*.97,s.body[3][2]+.098,.05);for(let $ of[.19,.87])sn(d,Ws,.031,.026,.145,F*.983,s.body[3][3]-.11,$);e==="suv"&&sn(d,ua,.063,.048,1.56,F*.5,1.85,.46)}let I=s.body.at(-1)[2]+.076,b=s.body[0][3];if(sn(d,ua,1.53,.14,.13,0,I,2.01),sn(d,Ws,e==="sedan"?1.41:1.21,.018,.052,0,I-.04,2.076),sn(d,sd,1.51,.115,.16,0,s.body[0][2]+.09,-2.016),sn(d,sd,.85,.105,.084,0,b-.117,-2.058),sn(d,Ws,.79,.015,.018,0,b-.116,-2.098),sn(d,Ws,.86,.025,.037,0,A+.009,2.047),sn(d,Pv,.425,.142,.031,0,I+.14,2.059),o)for(let F of[-.12,-.067,.007,.065,.122])sn(d,ua,.023,.053,.012,F,I+.139,2.08);let S=[];for(let F of[-1,1])sn(d,Iv,s.lamps+.032,e==="suv"?.183:.136,.069,F*.62,A,2.008),S.push(sn(d,m0,s.lamps,e==="suv"?.139:.063,.049,F*.62,A+.011,2.042)),sn(d,Ws,s.lamps*.51,.018,.052,F*.65,A-.036,2.042),sn(d,Lv,.311,.067,.061,F*.65,b-.093,-2.05);let D=Fv(u,s,o);return i.add(h),{group:h,destroy(){i.remove(h);for(let F of l)F.dispose()},reset(){f.rotation.set(0,0,0);for(let{wheel:F,hinge:B}of D)F.rotation.x=0,B.rotation.y=0},move(F,B,$,U,ee,pe,j,ye=0,xe=0){h.position.set(F,.01+xe,B),h.rotation.y=-$;let Ce=1-Math.exp(-j*7);f.rotation.x=Cn.lerp(f.rotation.x,ye*.0033,Ce),f.rotation.z=Cn.lerp(f.rotation.z,ee*Math.min(Math.abs(U)/7,1)*.13,Ce);for(let{hinge:Xe,wheel:qe,front:je}of D)Xe.rotation.y=je?-ee:0,qe.rotation.x-=U*j/(.379*s.wheel);for(let Xe of S)Xe.material=pe?Dv:m0}}}var Wi=(i,e,t)=>i<e?e:i>t?t:i,st=(i,e,t)=>i+(e-i)*t,fa=(i,e,t)=>{let n=Wi((t-i)/(e-i),0,1);return n*n*(3-2*n)},Xs=[1,1,1],Si=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.count=0}v(e,t,n,s,r,o,a=Xs,c=0,l=0){return this.p.push(e,t,n),this.n.push(s,r,o),this.c.push(a[0],a[1],a[2]),this.uv.push(c,l),this.count++}quad(e,t,n,s){this.idx.push(e,t,n,e,n,s)}add(e,t,n=Xs){let s=e.attributes.position,r=e.attributes.normal,o=e.attributes.uv,a=new gt().getNormalMatrix(t),c=t.determinant()<0,l=this.count,h=new L,u=new L;for(let g=0;g<s.count;g++)h.fromBufferAttribute(s,g).applyMatrix4(t),u.fromBufferAttribute(r,g).applyMatrix3(a).normalize(),this.v(h.x,h.y,h.z,u.x,u.y,u.z,n,o?o.getX(g):0,o?o.getY(g):0);let f=e.index,d=f?f.count:s.count;for(let g=0;g<d;g+=3){let x=l+(f?f.getX(g):g),m=l+(f?f.getX(g+1):g+1),p=l+(f?f.getX(g+2):g+2);c?this.idx.push(x,p,m):this.idx.push(x,m,p)}return this}merge(e,t,n){let s=this.count,r=new L,o=new L,a=t?new gt().getNormalMatrix(t):null;for(let c=0;c<e.count;c++)r.set(e.p[c*3],e.p[c*3+1],e.p[c*3+2]),o.set(e.n[c*3],e.n[c*3+1],e.n[c*3+2]),t&&(r.applyMatrix4(t),o.applyMatrix3(a).normalize()),this.p.push(r.x,r.y,r.z),this.n.push(o.x,o.y,o.z),n?this.c.push(n[0],n[1],n[2]):this.c.push(e.c[c*3],e.c[c*3+1],e.c[c*3+2]),this.uv.push(e.uv[c*2],e.uv[c*2+1]);this.count+=e.count;for(let c=0;c<e.idx.length;c++)this.idx.push(s+e.idx[c]);return this}get tris(){return this.idx.length/3}build(){let e=new Lt;return e.setAttribute("position",new ut(this.p,3)),e.setAttribute("normal",new ut(this.n,3)),e.setAttribute("color",new ut(this.c,3)),e.setAttribute("uv",new ut(this.uv,2)),e.setIndex(this.count>65535?new Ss(this.idx,1):new bs(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}},Xr=class{constructor(){this.map=new Map}get(e){let t=this.map.get(e);return t||(t=new Si,this.map.set(e,t)),t}},xE=new Ke,v0=new wn,Ov=new L,Bv=new L,zv=new Un;function re(i,e,t,n=0,s=0,r=0,o=1,a=1,c=1){return v0.setFromEuler(zv.set(n,s,r,"YXZ")),new Ke().compose(Bv.set(i,e,t),v0,Ov.set(o,a,c))}function Wr(i,e,t,n){if(i>=e)return 1;let s=1-Math.max(0,i)/e;return t+(1-t)*Math.pow(1-Math.pow(s,n),1/n)}function Tl(i,e){let t=e===2,n=new Xr,s=i.L/2,r=-s,o=s-i.fo,a=o-i.wb,c=i.W/2,l=i.wr+(i.archGap??.06),h=i.wr+.005,u=[3,6,10][e],f=[1,3,5][e],d=[2,4,8][e],g=6,x=g+u+1,m=x+1,p=m+f,v=p+2,_=v+d+1,y=i.yb+.3,T=!!i.police,M=i.style==="sedan"||i.style==="taxi"||i.style==="cruiser",A=P=>Wr(s-P,i.noseRoll??.34,i.noseDrop??.86,2.2)*Wr(P-r,i.bed?.06:.24,i.bed?.97:.84,2.2),I=P=>c*(1-i.barrel*(P/s)*(P/s))*Wr(s-P,i.noseR,i.tipF,2.5)*Wr(P-r,i.tailR,i.tipR,2.6),b=P=>i.yb+(y-i.yb)*(1-Wr(s-P,.32,.72,2)*Wr(P-r,.3,i.bed?.85:.62,2));function S(P){if(P>=i.cowlZ){let se=(s-P)/(s-i.cowlZ);return i.noseH+(i.cowlH-i.noseH)*(1-Math.pow(1-se,1.7))}if(P>=i.rwBaseZ)return st(i.cowlH,i.beltRear,(i.cowlZ-P)/(i.cowlZ-i.rwBaseZ));let k=(i.rwBaseZ-P)/(i.rwBaseZ-r);return st(i.beltRear,i.tailH,k*k*(3-2*k))}let D=P=>P>=i.cowlZ?st(i.crownHood*.5,i.crownHood,fa(0,.8,s-P)):P<=i.rwBaseZ?i.crownDeck:st(i.crownDeck,i.crownHood,(P-i.rwBaseZ)/(i.cowlZ-i.rwBaseZ)),F=i.H-.035,B=i.H-.055;function $(P){if(P=Wi(P,i.rwBaseZ,i.cowlZ),P>=i.wsTopZ){let Me=(i.cowlZ-P)/(i.cowlZ-i.wsTopZ),Ae=i.cowlH+i.crownHood;return Ae+(F-Ae)*(1-Math.pow(1-Me,1.2))}if(P>=i.peakZ){let Me=(P-i.peakZ)/(i.wsTopZ-i.peakZ);return i.H-(i.H-F)*Me*Me}if(P>=i.roofEndZ){let Me=(i.peakZ-P)/(i.peakZ-i.roofEndZ);return i.H-(i.H-B)*Me*Me}let k=(i.roofEndZ-P)/(i.roofEndZ-i.rwBaseZ),se=i.beltRear+i.crownDeck;return B+(se-B)*Math.pow(k,1.18)}function U(P){let k=S(P)+D(P);if(P>i.cowlZ+.001||P<i.rwBaseZ-.001)return k;let se=.4*$(P)+.24*($(P-.035)+$(P+.035))+.06*($(P-.07)+$(P+.07));return Math.max(k,se)}let ee=P=>y+(S(P)-y)*A(P),pe=P=>y+(U(P)-y)*A(P),j=(P,k)=>{let se=0,Me=i.flareW??.0052,Ae=Math.hypot(P-o,k-h)-l-.025;return se+=(i.flareF??.02)*Math.exp(-(Ae*Ae)/Me),Ae=Math.hypot(P-a,k-h)-l-.025,se+=(i.flareR??.02)*Math.exp(-(Ae*Ae)/Me),se};function ye(P,k,se,Me){let Ae=Math.abs(P-o)<Math.abs(P-a)?P-o:P-a,Te=Me===void 0?Math.abs(Ae)<l-1e-4:Me,Ne=I(P),Ze=b(P),at=ee(P)+(i.archHump?i.archHump(P):0),Mt=pe(P),Ge=at-.11,Re=_e=>{let Fe=Wi((_e-Ze)/(Ge-Ze),0,1),$e=fa(.72,1,Fe);return i.sideX?i.sideX(P,Fe,Ne)+j(P,_e):Ne*(1-.11*(Fe-.42)*(Fe-.42))-.012*$e*$e-.013*fa(.4,.3,Fe)*fa(.02,.12,Fe)+j(P,_e)},Ye=Te?Math.max(.25,c-i.tw-(i.wellIn??.14)):Ne-.12;k[0]=0,se[0]=Ze,k[1]=Ye*.5,se[1]=Ze,k[2]=Ye,se[2]=Ze;let et;if(Te){let _e=Math.min(i.archTopIn!==void 0?at-i.archTopIn:Ge-.03,h+Math.sqrt(Math.max(0,l*l-Ae*Ae))),Fe=Re(_e);k[3]=Ye,se[3]=(Ze+_e)/2,k[4]=Ye,se[4]=_e,k[5]=Fe-.045,se[5]=_e,et=_e}else{et=Ze+.09;let _e=Re(et);k[3]=_e-.06,se[3]=Ze+.003,k[4]=_e-.022,se[4]=Ze+.02,k[5]=_e-.005,se[5]=Ze+.052}for(let _e=0;_e<=u;_e++){let Fe=et+(Ge-et)*(1-Math.pow(1-_e/u,1.2));k[g+_e]=Re(Fe),se[g+_e]=Fe}let w=k[g+u];k[x]=w-.024,se[x]=Ge+.068;let O=w-.072-(i.cabinIn?i.cabinIn(P):0);k[m]=O,se[m]=at;let J=Math.max(0,Mt-(at+D(P))),Q=fa(0,.16,J),W=st(at,Mt-i.crownRoof,Q),ue=st(at,Mt-i.crownRoof-.05,Q),he=O-i.tumble*(ue-at);for(let _e=1;_e<=f;_e++){let Fe=_e/f;k[m+_e]=st(O,he,Fe)+.02*Math.sin(Math.PI*Fe)*Q,se[m+_e]=st(at,ue,Fe)}k[p+1]=he-.026*Q,se[p+1]=st(ue,W,.7);let Ee=he-.078*Q;k[v]=Ee,se[v]=W;for(let _e=1;_e<=d;_e++){let Fe=1-Math.pow(_e/d,1.45);k[v+_e]=Ee*Fe,se[v+_e]=W+(Mt-W)*Math.pow(1-Math.pow(Fe,2.5),.4)}return Te}let xe=o-l-.11,Ce=i.doorRearZ??a+l+.075,Xe=i.bPillarZ,qe=i.cowlZ-.02,je=i.sideGlassRear,pt=[],Z=(P,k=2,se)=>pt.push({z:P,pri:k,arch:se});for(let P of[i.cowlZ,i.cowlZ+.075,i.cowlZ-.22,i.wsTopZ,i.roofEndZ,i.rwBaseZ,i.rwBaseZ+.035,je,xe,Ce,Xe-.05,Xe+.05,i.peakZ,s-.42,s-.5,r+.38])Z(P);if(i.bed&&(Z(i.rwBaseZ-.07),Z(r+.1)),i.critZ)for(let P of i.critZ)Z(P,3);if(t&&i.gaps)for(let P of i.gaps)Z(P.z-.007,5),Z(P.z,5),Z(P.z+.007,5);t&&Z(Xe);let me=[3,6,9][e];for(let P=0;P<=me;P++){let k=1-Math.cos(P/me*Math.PI/2);Z(s-i.noseR*k,3),Z(r+Math.max(i.tailR,.2)*k,3)}let De=[4,12,26][e];for(let P of[a,o])for(let k=0;k<=De;k++){let se=P-l*Math.cos(Math.PI*k/De);k===0?(Z(se,5,!1),Z(se,5,!0)):k===De?(Z(se,5,!0),Z(se,5,!1)):Z(se,4,!0)}pt.sort((P,k)=>P.z-k.z||0);let Le=[];for(let P of pt){let k=Le[Le.length-1];if(k&&P.z-k.z<.013&&!(P.pri===5&&k.pri===5)){P.pri>k.pri&&(Le[Le.length-1]=P);continue}Le.push(P)}let Oe=[.55,.2,.085][e],ot=[];for(let P=0;P<Le.length;P++)if(ot.push(Le[P]),P+1<Le.length){let k=Le[P+1].z-Le[P].z,se=Math.ceil(k/Oe);for(let Me=1;Me<se;Me++)ot.push({z:Le[P].z+k*Me/se,pri:0})}let Ue=ot.length,N=new Float64Array(Ue*_),de=new Float64Array(Ue*_),te=new Float64Array(Ue),ae=new Uint8Array(Ue);{let P=new Float64Array(_),k=new Float64Array(_);for(let se=0;se<Ue;se++){let Me=ot[se],Ae=Me.arch;Ae===void 0&&(Ae=Math.min(Math.abs(Me.z-o),Math.abs(Me.z-a))<l-1e-4),ae[se]=ye(Me.z,P,k,Ae)?1:0,te[se]=Me.z;for(let Te=0;Te<_;Te++)N[se*_+Te]=P[Te],de[se*_+Te]=k[Te]}}let fe=new Array(Ue).fill(null),z=[.02,.02,.022];if(t&&i.gaps){for(let P=0;P<Ue;P++)for(let k of i.gaps)if(Math.abs(te[P]-k.z)<1e-5){let se=k.top?v+(k.j0||0):g,Me=k.top?_-1:p;fe[P]=[se,Me];for(let Ae=se;Ae<=Me;Ae++)k.top?de[P*_+Ae]-=.009:N[P*_+Ae]-=.009}}let K=(P,k,se)=>fe[P]&&k>=fe[P][0]&&k<=fe[P][1]?z:se,ne=new Float64Array(Ue*_),ge=new Float64Array(Ue*_),Pe=new Float64Array(Ue*_);for(let P=0;P<Ue-1;P++)for(let k=0;k<_-1;k++){let se=P*_+k,Me=se+1,Ae=se+_,Te=Ae+1,Ne=N[Te]-N[se],Ze=de[Te]-de[se],at=te[P+1]-te[P],Mt=N[Ae]-N[Me],Ge=de[Ae]-de[Me],Re=te[P+1]-te[P];if(te[P+1]-te[P]<1e-6)continue;let Ye=Ze*Re-at*Ge,et=at*Mt-Ne*Re,w=Ne*Ge-Ze*Mt;for(let O of[se,Me,Ae,Te])ne[O]+=Ye,ge[O]+=et,Pe[O]+=w}for(let P=0;P<Ue;P++){let k=0;for(;k<_;){let se=k,Me=P*_+k;for(;se+1<_&&Math.abs(N[P*_+se+1]-N[Me])+Math.abs(de[P*_+se+1]-de[Me])<2e-4;)se++;if(se>k){let Ae=0,Te=0,Ne=0;for(let Ze=k;Ze<=se;Ze++)Ae+=ne[P*_+Ze],Te+=ge[P*_+Ze],Ne+=Pe[P*_+Ze];for(let Ze=k;Ze<=se;Ze++)ne[P*_+Ze]=Ae,ge[P*_+Ze]=Te,Pe[P*_+Ze]=Ne}k=se+1}}for(let P=0;P<Ue-1;P++)if(!(te[P+1]-te[P]>=1e-6))for(let k=g;k<_;k++){let se=P*_+k,Me=se+_,Ae=ne[se]+ne[Me],Te=ge[se]+ge[Me],Ne=Pe[se]+Pe[Me];ne[se]=ne[Me]=Ae,ge[se]=ge[Me]=Te,Pe[se]=Pe[Me]=Ne}for(let P=0;P<Ue*_;P++){let k=P%_;(k===0||k===_-1)&&(ne[P]=0);let se=Math.hypot(ne[P],ge[P],Pe[P])||1;ne[P]/=se,ge[P]/=se,Pe[P]/=se}let C=[.035,.036,.04],E=Math.max(1,Math.round(u*.24));function q(P,k){return T?k<v?P<xe&&P>Ce&&k>=5?Xs:C:P<i.wsTopZ+.02&&P>i.roofEndZ-.02?Xs:C:Xs}function ie(P,k){let se=(te[P]+te[P+1])/2,Me=ae[P]||ae[P+1];if(k<2)return"dark";if(k<5)return Me?"dark":"trim";let Ae=se>s-i.noseR*.9||se<r+Math.max(.3,i.tailR)*.9;return k===5?i.cladding?"trim":"paint":k<m?i.cladding&&k<g+E||Ae&&k<g&&t?"trim":"paint":k<p?se>qe||se<je?"paint":se>i.cowlZ-.22||Math.abs(se-Xe)<.05?"trim":"glass":k<v?"paint":se>i.cowlZ?se<i.cowlZ+.075?"trim":"paint":se>i.wsTopZ?"glass":se>i.roofEndZ-.02?"paint":se>i.rwBaseZ+.035?t&&k===v||k<v+(i.rearGlassRow||0)?"paint":"glass":i.bed&&se<i.rwBaseZ-.07&&se>r+.1&&k>v?"trim":"paint"}let ce=.06,le=[.05,.047,.045],Je=(P,k)=>t&&k>=g&&k<p&&te[P]>Xe-1e-4&&te[P+1]<xe+1e-4&&te[P+1]-te[P]>=1e-6,Ie=M||i.bed?i.rwBaseZ-.02:r+.1,He={jC0:g,jS1:x,jBelt:m,jRail:p,jTop:v,NS:u,NT:d,NR:_,hi:t,lvl:e},ke=[.03,.03,.032],Se=[.1,.092,.085],Be=[.2,.195,.19];for(let P=1;P>=-1;P-=2)for(let k=0;k<Ue-1;k++)for(let se=0;se<_-1;se++){let Me=k*_+se,Ae=Me+1,Te=Me+_,Ne=Te+1,Ze=te[k+1]-te[k]<1e-6,at=Je(k,se),Mt=at?P>0?"dL:":"dR:":"",Ge=(te[k]+te[k+1])/2,Re=Ze?"dark":ie(k,se);if(i.partAt&&!Ze&&(Re=i.partAt(Ge,se,Re,He),!Re))continue;let Ye=n.get(Mt+(Re==="dark"?"matte":Re)),et=Re==="paint"?q(Ge,se):Re==="dark"?i.darkCol||ke:Xs,w=Re==="paint",O=Ye.v(P*N[Me],de[Me],te[k],P*ne[Me],ge[Me],Pe[Me],w?K(k,se,et):et),J=Ye.v(P*N[Ae],de[Ae],te[k],P*ne[Ae],ge[Ae],Pe[Ae],w?K(k,se+1,et):et),Q=Ye.v(P*N[Te],de[Te],te[k+1],P*ne[Te],ge[Te],Pe[Te],w?K(k+1,se,et):et),W=Ye.v(P*N[Ne],de[Ne],te[k+1],P*ne[Ne],ge[Ne],Pe[Ne],w?K(k+1,se+1,et):et);if((P>0||Ze)&&Ye.quad(O,J,W,Q),(P<0||Ze)&&Ye.quad(O,Q,W,J),at&&Re==="glass"){let ue=Ye.v(P*N[Me],de[Me],te[k],-P*ne[Me],-ge[Me],-Pe[Me],et),he=Ye.v(P*N[Ae],de[Ae],te[k],-P*ne[Ae],-ge[Ae],-Pe[Ae],et),Ee=Ye.v(P*N[Te],de[Te],te[k+1],-P*ne[Te],-ge[Te],-Pe[Te],et),_e=Ye.v(P*N[Ne],de[Ne],te[k+1],-P*ne[Ne],-ge[Ne],-Pe[Ne],et);P>0?Ye.quad(ue,Ee,_e,he):Ye.quad(ue,he,_e,Ee)}if(at&&se<m){let ue=n.get(Mt+"matte"),he=-P,Ee=ue.v(P*(N[Me]-ce),de[Me],te[k],he,0,0,le),_e=ue.v(P*(N[Ae]-ce),de[Ae],te[k],he,0,0,le),Fe=ue.v(P*(N[Te]-ce),de[Te],te[k+1],he,0,0,le),$e=ue.v(P*(N[Ne]-ce),de[Ne],te[k+1],he,0,0,le);P>0?ue.quad(Ee,Fe,$e,_e):ue.quad(Ee,_e,$e,Fe)}else if(t&&!Ze&&se>=g&&Re!=="glass"&&Ge<i.cowlZ+.03&&Ge>Ie){let ue=n.get(Mt+"matte"),he=.012,Ee=se>=p?Be:Se,_e=ue.v(P*(N[Me]-ne[Me]*he),de[Me]-ge[Me]*he,te[k]-Pe[Me]*he,-P*ne[Me],-ge[Me],-Pe[Me],Ee),Fe=ue.v(P*(N[Ae]-ne[Ae]*he),de[Ae]-ge[Ae]*he,te[k]-Pe[Ae]*he,-P*ne[Ae],-ge[Ae],-Pe[Ae],Ee),$e=ue.v(P*(N[Te]-ne[Te]*he),de[Te]-ge[Te]*he,te[k+1]-Pe[Te]*he,-P*ne[Te],-ge[Te],-Pe[Te],Ee),it=ue.v(P*(N[Ne]-ne[Ne]*he),de[Ne]-ge[Ne]*he,te[k+1]-Pe[Ne]*he,-P*ne[Ne],-ge[Ne],-Pe[Ne],Ee);P>0?ue.quad(_e,$e,it,Fe):ue.quad(_e,Fe,it,$e)}}if(t){let P=-1,k=-1;for(let Ne=0;Ne<Ue;Ne++)P<0&&te[Ne]>=Xe-1e-4&&(P=Ne),te[Ne]<=xe+1e-4&&(k=Ne);let se=[.04,.038,.037],Me=[.05,.047,.045],Ae=i.yb+.16,Te=c-(i.jambIn??.1);for(let Ne of[1,-1]){let Ze=n.get(Ne>0?"dL:matte":"dR:matte"),at=n.get("matte"),Mt=(Re,Ye,et,w)=>{let O=Ye.map(J=>Re.v(J[0],J[1],J[2],et[0],et[1],et[2],w));Re.quad(O[0],O[1],O[2],O[3]),Re.quad(O[0],O[3],O[2],O[1])},Ge=(Re,Ye,et,w=0)=>[Ne*(N[Re*_+Ye]-et),de[Re*_+Ye],te[Re]+w];for(let Re=P;Re<k;Re++)Mt(Ze,[Ge(Re,g,0),Ge(Re+1,g,0),Ge(Re+1,g,ce),Ge(Re,g,ce)],[0,-1,0],se),Mt(Ze,[Ge(Re,m,.01),Ge(Re+1,m,.01),Ge(Re+1,m,ce),Ge(Re,m,ce)],[0,1,0],se),Mt(at,[Ge(Re,g,0),Ge(Re+1,g,0),[Ne*Te,Ae,te[Re+1]],[Ne*Te,Ae,te[Re]]],[0,1,0],Me),Mt(at,[Ge(Re,p,0),Ge(Re+1,p,0),Ge(Re+1,p,.07),Ge(Re,p,.07)],[0,-1,0],Me);for(let Re=g;Re<p;Re++)Re<m&&(Mt(Ze,[Ge(P,Re,0),Ge(P,Re+1,0),Ge(P,Re+1,ce),Ge(P,Re,ce)],[0,0,-1],se),Mt(Ze,[Ge(k,Re,0),Ge(k,Re+1,0),Ge(k,Re+1,ce),Ge(k,Re,ce)],[0,0,1],se)),Mt(at,[Ge(P,Re,0,-.004),Ge(P,Re+1,0,-.004),Ge(P,Re+1,.11,-.004),Ge(P,Re,.11,-.004)],[0,0,1],Me),Mt(at,[Ge(k,Re,0,.004),Ge(k,Re+1,0,.004),Ge(k,Re+1,.11,.004),Ge(k,Re,.11,.004)],[0,0,-1],Me)}}let tt={};function Qe(P){let k=P>0?Ue-1:0,se=P,Me=te[k],Ae=N.slice(k*_,k*_+_),Te=de.slice(k*_,k*_+_),Ne=0;for(let he=0;he<_;he++)Ne=Math.max(Ne,Ae[he]);let Ze=P>0?.055:i.bed?.004:.04,at=he=>{for(let Ee=2;Ee<_-1;Ee++)if(Te[Ee+1]>Te[Ee]+1e-6&&he>=Te[Ee]&&he<=Te[Ee+1])return st(Ae[Ee],Ae[Ee+1],(he-Te[Ee])/(Te[Ee+1]-Te[Ee]));return he<Te[2]?Ae[2]:.001},Mt=he=>Math.min(1,he/(.55*Ne)),Ge=P>0?i.noseBulge??.05:i.bed?0:i.tailBulge??.035,Re=st(Te[2],Te[m],.46),Ye=(Te[m]-Te[2])*.54,et=he=>Math.max(0,1-(he-Re)/Ye*((he-Re)/Ye)),w=he=>et(he)>0?-2*(he-Re)/(Ye*Ye):0,O=(he,Ee)=>Ze*Mt(he)+Ge*et(Ee)*Math.min(1,he/(.3*Ne)),J=(he,Ee)=>{let _e=Math.max(.02,at(Ee)),Fe=Wi(he/_e,-1,1);return Me+se*(1-Fe*Fe)*O(_e,Ee)},Q=(he,Ee,_e)=>{let Fe=Math.max(.02,at(Ee)),$e=Wi(he/Fe,-1,1);return _e.set(2*$e*O(Fe,Ee)/Fe,-(1-$e*$e)*Ge*w(Ee),se).normalize()};tt[P]={z0:Me,dir:se,xe:at,zAt:J,nAt:Q,xmax:Ne,yBot:Te[2],yTop:Te[_-1],yBelt:Te[m],yShoulder:Te[g+u],X:Ae,Y:Te};let W=[2,6,14][e],ue=new L;for(let he=2;he<_-1;he++){if(Math.abs(Te[he+1]-Te[he])<1e-5)continue;let Ee=he<5,_e=n.get(Ee?"trim":"paint"),Fe=!Ee&&T?C:Xs;for(let $e=0;$e<W;$e++){let it=-1+2*$e/W,_t=-1+2*($e+1)/W,bt=[];if(!(t&&i.capHole&&i.capHole(P,(it+_t)/2,(Te[he]+Te[he+1])/2))){for(let[Ht,Pt]of[[he,it],[he,_t],[he+1,_t],[he+1,it]]){let Ft=Math.max(1e-4,Ae[Ht]),ft=Ft*Pt,Gt=O(Ft,Te[Ht]);ue.set(2*Pt*Gt/Ft,-(1-Pt*Pt)*Ge*w(Te[Ht]),se).normalize();let It=Math.max(0,(Math.abs(Pt)-.55)/.45),Kt=It*It,hi=k*_+Ht;ue.set(ue.x*(1-Kt)+Math.sign(Pt)*ne[hi]*Kt,ue.y*(1-Kt)+ge[hi]*Kt,ue.z*(1-Kt)+Pe[hi]*Kt).normalize(),bt.push(_e.v(ft,Te[Ht],Me+se*(1-Pt*Pt)*Gt,ue.x,ue.y,ue.z,Fe))}se>0?_e.quad(bt[0],bt[1],bt[2],bt[3]):_e.quad(bt[0],bt[3],bt[2],bt[1])}}}}Qe(1),Qe(-1);let ze=new Float64Array(_),lt=new Float64Array(_),G=NaN;function R(P,k,se,Me=1){P!==G&&(ye(P,ze,lt),G=P);let Ae=Wi(Math.floor(k),0,_-2),Te=k-Ae;return se.set(Me*st(ze[Ae],ze[Ae+1],Te),st(lt[Ae],lt[Ae+1],Te),P)}let H=new L,Y=new L,V=new L,X=new L;function oe(P,k,se,Me=1){return R(P,Math.max(0,k-.3),H),R(P,Math.min(_-1,k+.3),Y),R(P-.012,k,V),R(P+.012,k,X),se.subVectors(Y,H).cross(X.sub(V)).normalize(),se.x*=Me,se}function ve(P,k){P!==G&&(ye(P,ze,lt),G=P);for(let se=g;se<m;se++)if(k>=lt[se]&&k<=lt[se+1])return se+(k-lt[se])/Math.max(1e-6,lt[se+1]-lt[se]);return k<lt[g]?g:m}function rt(P,k,se,Me,Ae,Te,Ne,Ze,at,Mt,Ge){let Re=new L,Ye=new L,et=[];for(let w=0;w<=Te;w++){let O=w/Te,J=st(k,se,O),Q=typeof Me=="function"?Me(O):Me,W=typeof Ae=="function"?Ae(O):Ae;for(let ue=0;ue<=Ne;ue++){let he=st(Q,W,ue/Ne);R(J,he,Re,Mt),oe(J,he,Ye,Mt),Re.addScaledVector(Ye,Ze);let Ee=O,_e=ue/Ne;Ge&&(Ee=st(Ge[0],Ge[2],Mt>0?1-O:O),_e=st(Ge[1],Ge[3],ue/Ne)),et.push(P.v(Re.x,Re.y,Re.z,Ye.x,Ye.y,Ye.z,at,Ee,_e))}}for(let w=0;w<Te;w++)for(let O=0;O<Ne;O++){let J=w*(Ne+1)+O,Q=J+1,W=J+Ne+1,ue=W+1;Mt>0?P.quad(et[J],et[Q],et[ue],et[W]):P.quad(et[J],et[W],et[ue],et[Q])}}function nt(P,k,se,Me,Ae,Te,Ne,Ze,at,Mt,Ge){let Re=tt[k],Ye=new L,et=[];Ne=Math.max(Ne,Math.ceil((Me-se)/[.3,.16,.085][e])),Ze=Math.max(Ze,Math.ceil((Te-Ae)/[.12,.06,.035][e])),at*=[3,2,1.4][e];for(let w=0;w<=Ne;w++)for(let O=0;O<=Ze;O++){let J=st(se,Me,w/Ne),Q=st(Ae,Te,O/Ze);Re.nAt(J,Q,Ye);let W=w/Ne,ue=O/Ze;Ge&&(W=st(Ge[0],Ge[2],k>0?w/Ne:1-w/Ne),ue=st(Ge[1],Ge[3],O/Ze)),et.push(P.v(J,Q,Re.zAt(J,Q)+k*at,Ye.x,Ye.y,Ye.z,Mt,W,ue))}for(let w=0;w<Ne;w++)for(let O=0;O<Ze;O++){let J=w*(Ze+1)+O,Q=J+1,W=J+Ze+1,ue=W+1;k>0?P.quad(et[J],et[W],et[ue],et[Q]):P.quad(et[J],et[Q],et[ue],et[W])}}function Rt(P,k,se,Me,Ae,Te,Ne,Ze,at){let Mt=tt[k],Ge=new L,Re=[];Ne*=[3,2,1.4][e];for(let Ye=0;Ye<at.length;Ye++){let et=at[Ye][0],w=at[Ye][1];for(let O=0;O<Te;O++){let J=O/Te*Math.PI*2,Q=Math.cos(J),W=Math.sin(J),ue=se+Q*Ae*et,he=Me+W*Ae*et;Mt.nAt(ue,he,Ge),Ge.x+=Q*et*2*Ze/Ae,Ge.y+=W*et*2*Ze/Ae,Ge.normalize(),Re.push(P.v(ue,he,Mt.zAt(ue,he)+k*(Ne+Ze*(1-et*et)),Ge.x,Ge.y,Ge.z,w))}}for(let Ye=0;Ye<at.length-1;Ye++)for(let et=0;et<Te;et++){let w=Ye*Te+et,O=Ye*Te+(et+1)%Te,J=w+Te,Q=O+Te;k>0?P.quad(Re[w],Re[J],Re[Q],Re[O]):P.quad(Re[w],Re[O],Re[Q],Re[J])}}function Ct(P,k,se,Me,Ae){let Te=new L,Ne=new L,Ze=[];for(let at=0;at<k.length;at++){let Mt=k[Math.max(0,at-1)].p,Ge=k[Math.min(k.length-1,at+1)].p,{p:Re,n:Ye}=k[at];Te.subVectors(Ge,Mt).normalize(),Ne.crossVectors(Ye,Te).normalize(),Ze.push(P.v(Re.x-Ne.x*se+Ye.x*Me,Re.y-Ne.y*se+Ye.y*Me,Re.z-Ne.z*se+Ye.z*Me,Ye.x,Ye.y,Ye.z,Ae,0,at/(k.length-1))),Ze.push(P.v(Re.x+Ne.x*se+Ye.x*Me,Re.y+Ne.y*se+Ye.y*Me,Re.z+Ne.z*se+Ye.z*Me,Ye.x,Ye.y,Ye.z,Ae,1,at/(k.length-1)))}for(let at=0;at<k.length-1;at++)P.quad(Ze[at*2],Ze[at*2+2],Ze[at*2+3],Ze[at*2+1])}function mt(P,k,se,Me,Ae,Te){let Ne=[];for(let Ze=0;Ze<=Ae;Ze++){let at=Ze/Ae,Mt=new L,Ge=new L;R(st(P,se,at),st(k,Me,at),Mt,Te),oe(st(P,se,at),st(k,Me,at),Ge,Te),Ne.push({p:Mt,n:Ge})}return Ne}return{s:i,hi:t,lvl:e,parts:n,zF:s,zR:r,zFA:o,zRA:a,W2:c,Ra:l,yc:h,NS:u,NG:f,NT:d,NR:_,jC0:g,jS1:x,jBelt:m,jRail:p,jTop:v,zD0:xe,zD2:Ce,zBp:Xe,sgF:qe,sgR:je,belt:ee,centre:pe,halfW:I,bot:b,beltRaw:S,surf:R,surfN:oe,rowAtY:ve,patch:rt,capPatch:nt,capDisc:Rt,ribbon:Ct,linePts:mt,caps:tt,police:T,trunk:M,BLACK:C,DARKC:ke,liv:q,stations:Ue,doorT:ce,doorPre:(P,k)=>t&&P>Xe&&P<xe?k>0?"dL:":"dR:":""}}function M0(i,e=.9){let t=(o,a)=>Math.round(o.p[a*3]*4e3)+","+Math.round(o.p[a*3+1]*4e3)+","+Math.round(o.p[a*3+2]*4e3),n=new Map,s=[];for(let o of i)for(let a=0;a<o.idx.length;a+=3){let c=o.idx[a],l=o.idx[a+1],h=o.idx[a+2],u=o.p,f=u[l*3]-u[c*3],d=u[l*3+1]-u[c*3+1],g=u[l*3+2]-u[c*3+2],x=u[h*3]-u[c*3],m=u[h*3+1]-u[c*3+1],p=u[h*3+2]-u[c*3+2],v=[d*p-g*m,g*x-f*p,f*m-d*x],_=Math.hypot(v[0],v[1],v[2]);if(_<1e-10)continue;let y={g:o,v:[c,l,h],n:v,u:[v[0]/_,v[1]/_,v[2]/_]};s.push(y);for(let T of y.v){let M=t(o,T),A=n.get(M);A||n.set(M,A=[]),A.push(y)}}let r=new Map(i.map(o=>[o,new Float32Array(o.n)]));for(let o of s)for(let a of o.v){let c=0,l=0,h=0;for(let d of n.get(t(o.g,a)))d.u[0]*o.u[0]+d.u[1]*o.u[1]+d.u[2]*o.u[2]>e&&(c+=d.n[0],l+=d.n[1],h+=d.n[2]);let u=Math.hypot(c,l,h)||1,f=r.get(o.g);f[a*3]=c/u,f[a*3+1]=l/u,f[a*3+2]=h/u}for(let o of i)o.n=Array.from(r.get(o))}var ct=[1,1,1],Hv=[.03,.03,.032],kv=[.028,.028,.03],as=[.84,.85,.87],Vv=[.6,.61,.63],Gv=[.035,.035,.04],Al=[.2,.165,.13],os=[.045,.045,.05],Wv=[.34,.33,.32],Ut=(i,e,t)=>new Qt(i,e,t),kn=(i,e,t,n=16)=>new pn(i,e,t,n),jn={police:[0,.5,1,1],city:[0,.25,.62,.5],unit:[.62,.25,1,.5],cab:[0,0,.62,.25],taxi:[.62,0,1,.25]};function hd(i,e){let t=e===2,n=new Si,s=new Si,r=i.wr,o=i.tw,a=r*(i.rimK||(i.rim==="alloy"?.66:.6)),c=r-a,l=o/2,h=[10,24,80][e],u=[],f=y=>[[a-.004,y*(l-.022)],[a+.012,y*(l-.004)],[a+c*.2,y*(l+.001)],[a+c*.24,y*(l+.006)],[a+c*.34,y*(l+.007)],[a+c*.38,y*(l+.004)],[a+c*.62,y*(l+.005)],[r-.022,y*(l-.003)],[r-.006,y*(l-.018)]],d=e?f(-1):[[a,-l+.01],[r-.02,-l]];for(let y of d)u.push(y);if(t){let T=(l-.03)*2;for(let M=0;M<=4;M++){let A=-(l-.03)+T*M/4-.004,I=A+.008;M>0&&M<4?u.push([r,A-5e-4],[r-.007,A+.001],[r-.007,I-.001],[r,I+5e-4]):u.push([r,Wi(A+.004,-(l-.03),l-.03)])}}else u.push([r,-(l-.03)],[r,l-.03]);let g=e?f(1).reverse():[[r-.02,l],[a,l-.01]];for(let y of g)u.push(y);let x=(y,T=h)=>new Ho(y.map(([M,A])=>new be(M,A)),T),m=re(0,0,0,0,0,-Math.PI/2);if(n.add(x(u),m,kv),t){let y=n.p,T=h/2;for(let M=0;M<n.count;M++){let A=y[M*3],I=y[M*3+1],b=y[M*3+2],S=Math.hypot(I,b);if(S<r-.01||Math.abs(A)<l-.07)continue;let D=Math.atan2(b,I)/(Math.PI*2)*T+(A>0?.5:0),F=D-Math.floor(D);if(F<.3||F>.95){let B=(S-.008)/S;y[M*3+1]=I*B,y[M*3+2]=b*B}}}let p=i.rim!=="alloy",v=p?i.rim==="steel"?Gv:[.5,.51,.53]:Vv,_=l-.035;if(s.add(x([[a-.004,l-.02],[a+.002,l-.012],[a-.012,l-.03],[a-.02,_-.01],[a-.03,-l+.03],[a-.004,-l+.02]]),m,v),n.add(new pi(a-.02,[8,14,24][e]),re(-.02,0,0,0,Math.PI/2,0),[.012,.012,.013]),s.add(new oi(a-.003,.0065,6,[8,20,48][e]),re(l-.017,0,0,0,Math.PI/2,0),p?v:[.78,.79,.81]),t&&(s.add(kn(a*.8,a*.8,.024,28),re(_-.075,0,0,0,0,-Math.PI/2),Wv),s.add(kn(a*.34,a*.36,.05,20),re(_-.06,0,0,0,0,-Math.PI/2),[.2,.2,.21])),p){s.add(x([[.001,_+.02],[.07,_+.02],[.085,_-.005],[a*.55,_-.03],[a*.8,_-.012],[a-.02,_-.018]].reverse(),[8,16,32][e]),m,v);let y=i.rim==="steel"?10:14;if(t)for(let T=0;T<y;T++){let M=new Ke().makeRotationX(T/y*Math.PI*2).multiply(re(_-.016,a*.68,0,0,0,.12));n.add(Ut(.012,i.rim==="steel"?.03:.07,i.rim==="steel"?.045:.014),M,[.01,.01,.01])}s.add(kn(.052,.06,.02,16),re(_+.03,0,0,0,0,-Math.PI/2),i.rim==="steel"?as:v)}else{let y=i.spokes,T=y>=10;for(let M=0;M<y;M++){let A=M/y*Math.PI*2+(T?M%2?.1:-.1:0),I=a-.045,b=Ut(.022,I,T?.026:.05),S=b.attributes.position;for(let F=0;F<S.count;F++)S.getY(F)>0?(S.setZ(F,S.getZ(F)*.62),S.setX(F,S.getX(F)+.012)):S.setX(F,S.getX(F)-.006);b.computeVertexNormals();let D=new Ke().makeRotationX(A).multiply(re(_-.012,.035+I/2,0));s.add(b,D,v)}if(s.add(kn(.062,.07,.03,[6,10,20][e]),re(_-.002,0,0,0,0,-Math.PI/2),v),e&&s.add(kn(.028,.03,.012,12),re(_+.016,0,0,0,0,-Math.PI/2),[.1,.1,.11]),t)for(let M=0;M<5;M++){let A=M/5*Math.PI*2+.3;s.add(kn(.008,.008,.012,6),re(_+.014,Math.cos(A)*.047,Math.sin(A)*.047,0,0,-Math.PI/2),[.25,.25,.26])}}return{tyre:n,rim:s}}function Xv(i){let{s:e,hi:t,parts:n,zF:s,zR:r,jC0:o,jS1:a,NS:c}=i,l=new L,h=[2,5,10][i.lvl],u={head:[],tail:[]},f=[.3,.01,.016],d=[.34,.35,.37],g=[.02,.02,.023],x=n.get("lens"),m=e.style==="pickup"||e.style==="suv",p=[6,10,20][i.lvl],v=[[0,ct],[.36,ct],[.62,[.42,.42,.44]],[.86,[.13,.13,.14]],[1,[.03,.03,.035]]],_=[[.84,[.5,.51,.53]],[1,as],[1.16,[.3,.3,.32]]];for(let y of[1,-1]){let T=a+.3,M=s-.36,A=s-.003;i.surf(A,T,l);let I=l.y,b=I-(m?.165:.135),S=Ue=>st(b,I,Ue),D=i.rowAtY(A,b),F=Ue=>st(D,T,Ue),B=Ue=>st(F(.5),D,Math.min(1,Ue*1.5));t&&i.patch(n.get("trim"),M-.012,A,Ue=>B(Ue)-.12,T+.1,h,3,.0018,ct,y),i.patch(x,M,A,B,T,h,3,.003,d,y),t&&i.patch(x,M+.015,A,Ue=>st(B(Ue),T,.12),Ue=>st(B(Ue),T,.5),h,1,.004,g,y),i.patch(n.get("lamp_drl"),M+.02,A,F(.84),F(.94),h,1,.0045,ct,y),i.patch(n.get("lamp_ind"),M+.02,M+.12,F(.58),F(.72),2,1,.0045,ct,y);let $=i.caps[1],U=Math.min($.xe(b),$.xe(I))-.004,ee=U-(e.style==="pickup"?.25:.3),pe=(Ue,N)=>y>0?[Ue,N]:[-N,-Ue];t&&i.capPatch(n.get("trim"),1,...pe(ee-.012,U),b-.012,I+.006,3,2,.0028,ct),i.capPatch(x,1,...pe(ee,U),b,I,3,2,.004,d),t&&i.capPatch(x,1,...pe(ee+.006,U),S(.03),S(.14),3,1,.0048,g),i.capPatch(n.get("lamp_drl"),1,...pe(ee+.012,U),S(.84),S(.94),3,1,.0055,ct),i.capPatch(n.get("lamp_drl"),1,...pe(ee+.012,ee+.026),S(.16),S(.84),1,2,.0055,ct);let j=Math.min(.056,(I-b)*.37),ye=S(.46);for(let Ue of[U-j-.016,U-j*3.25-.016])t&&i.capDisc(n.get("matte"),1,y*Ue,ye,j*1.2,p,.0049,0,[[0,g],[1,g]]),i.capDisc(n.get("metal"),1,y*Ue,ye,j,p,.0054,0,_),i.capDisc(n.get("lamp_head"),1,y*Ue,ye,j*.86,p,.006,j*.3,v);if(e.style!=="pickup"){let Ue=U-j*4.9-.016,N=j*.5;Ue-N>ee+.03&&(i.capDisc(n.get("metal"),1,y*Ue,ye,N,p,.0054,0,_),i.capDisc(n.get("lamp_drl"),1,y*Ue,ye,N*.8,p,.006,N*.3,[[0,[.7,.7,.7]],[.4,[.5,.5,.5]],[.8,[.1,.1,.1]],[1,[.02,.02,.02]]]))}u.head.push([y*(U-.12),S(.4),s+.16]);let xe=a+.6,Ce=r+.003,Xe=r+(e.bed?.09:.34);i.surf(Ce,xe,l);let qe=l.y,je=o+c*.4;e.bed||(je=i.rowAtY(Ce,qe-(m?.21:.175))),i.surf(Ce,je,l);let pt=l.y,Z=Ue=>st(pt,qe,Ue),me=Ue=>st(je,xe,Ue);i.patch(x,Ce,Xe,Ue=>st(je,me(.45),e.bed?0:Ue*Ue),xe,t?8:2,3,.003,f,y),i.patch(n.get("lamp_tail"),Ce,Xe-.02,me(.74),me(.9),t?8:2,1,.0045,ct,y),i.patch(n.get("lamp_tail"),Ce,Ce+(e.bed?.07:.11),me(.1),me(.25),2,1,.0045,ct,y);let De=i.caps[-1],Le=Math.min(De.xe(pt),De.xe(qe))-.004,Oe=Le-(e.bed?.1:.34),ot=Le-Oe;t&&i.capPatch(n.get("trim"),-1,...pe(Oe-.012,Le),pt-.012,qe+.006,3,2,.0028,ct),i.capPatch(n.get("lamp_tail"),-1,...pe(Oe+.01,Oe+.03),Z(.25),Z(.74),1,2,.0055,ct),i.capPatch(x,-1,...pe(Oe,Le),pt,qe,3,2,.004,f),i.capPatch(n.get("lamp_tail"),-1,...pe(Oe+.01,Le),Z(.74),Z(.9),3,1,.0055,ct),i.capPatch(n.get("lamp_tail"),-1,...pe(Oe+.01,Le),Z(.1),Z(.25),3,1,.0055,ct),e.bed?i.capPatch(n.get("lamp_brake"),-1,...pe(Oe+.012,Le-.012),Z(.34),Z(.64),1,2,.0055,ct):(i.capPatch(n.get("lamp_brake"),-1,...pe(Oe+ot*.36,Le-.014),Z(.36),Z(.63),2,1,.0055,ct),i.capPatch(n.get("lamp_ind"),-1,...pe(Oe+ot*.17,Oe+ot*.32),Z(.36),Z(.63),1,1,.0055,ct),i.capPatch(n.get("lamp_rev"),-1,...pe(Oe+.012,Oe+ot*.13),Z(.36),Z(.63),1,1,.0055,ct)),u.tail.push([y*(Oe+Le)/2,(pt+qe)/2,r-.1]),u.tailY=[pt,qe],u.tailXi=Oe}if(!e.bed){let[y,T]=u.tailY,M=st(y,T,.82);i.capPatch(x,-1,-u.tailXi,u.tailXi,M-.02,M+.02,t?12:3,1,.004,f)}return n.get("lamp_brake").add(Ut(.26,.016,.022),re(0,i.centre(e.roofEndZ-.06)-.012,e.roofEndZ-.07,-.5,0,0),ct),u}function qv(i,e){let{s:t,hi:n,parts:s}=i,r=i.caps[1],o=i.caps[-1],a=s.get("matte"),c=s.get("trim"),l=s.get("metal"),h=e.head[0][1],u=Math.abs(e.head[0][0])-.2,f=t.style==="pickup"||t.style==="suv",d=f?h-.24:h-.14,g=h+.045;if(i.capPatch(a,1,-u,u,d,g,n?8:2,1,.004,[.012,.012,.013]),n){let T=f?6:4;for(let M=0;M<T;M++){let A=st(d,g,(M+.5)/T);i.capPatch(c,1,-u+.012,u-.012,A-.007,A+.007,8,1,.012,ct)}i.capPatch(l,1,-u-.006,u+.006,g-.002,g+.01,8,1,.012,as),i.capPatch(l,1,-u-.006,u+.006,d-.01,d+.002,8,1,.012,as)}let x=r.yBot+.035,m=Math.min(d-.11,r.yBot+.15);if(m>x+.03){let T=Math.min(.5,r.xe(m)-.1);if(i.capPatch(a,1,-T,T,x,m,n?8:2,1,.004,[.01,.01,.011]),n)for(let M=1;M<3;M++){let A=st(x,m,M/3);i.capPatch(c,1,-T+.01,T-.01,A-.004,A+.004,8,1,.01,ct)}}let p=Wi((d+m)/2,r.yBot+.14,d-.085);i.capPatch(s.get("plate"),1,-.152,.152,p-.076,p+.076,2,1,.014,ct,[0,0,1,1]),n&&i.capPatch(c,1,-.162,.162,p-.086,p+.086,2,1,.009,ct);let[v,_]=e.tailY,y=t.bed?o.yBot+.2:st(v,_,.25)-.13;if(n&&i.capPatch(c,-1,-.26,.26,y-.1,y+.1,3,1,.003,ct),i.capPatch(s.get("plate_r"),-1,-.152,.152,y-.076,y+.076,2,1,.012,ct,[0,0,1,1]),i.capPatch(s.get("lamp_plate"),-1,-.11,.11,y+.084,y+.097,2,1,.013,ct),n){let T=o.yBot+.13,M=o.xe(T)-.08;i.capPatch(a,-1,-M,M,o.yBot+.02,T,6,1,.004,[.014,.014,.015]);for(let A of[1,-1])l.add(kn(.036,.04,.09,14),re(A*(M-.12),o.yBot+.07,o.z0-0,Math.PI/2,0,0,1.5,1,1),as),a.add(kn(.03,.03,.092,12),re(A*(M-.12),o.yBot+.07,o.z0-.002,Math.PI/2,0,0,1.5,1,1),[.004,.004,.004]),i.capPatch(s.get("lamp_tail"),-1,A>0?M-.02:-M-.1,A>0?M+.1:-M+.02,T+.02,T+.045,1,1,.004,[.55,.55,.55])}t.bed&&n&&(i.capPatch(c,-1,-.1,.1,o.yBelt-.17,o.yBelt-.13,1,1,.012,ct),i.capPatch(a,-1,-o.xmax+.14,o.xmax-.14,o.yBelt-.06,o.yBelt-.052,4,1,.003,Hv)),e.plateF=p,e.plateR=y}function Zv(i){let{s:e,parts:t,jC0:n,jS1:s,jBelt:r,jRail:o,jTop:a,NT:c,NR:l,zD0:h,zD2:u,zBp:f,zF:d,zR:g,sgR:x}=i,m=t.get("matte"),p=[.004,.004,.005],v=.0062,_=.0015,y=t.get("paint");for(let M of[1,-1]){for(let j of[h,f,u])i.ribbon(m,i.linePts(j,5.3,j,r-.05,22,M),v,_,p);i.ribbon(m,i.linePts(u,5.6,h,5.6,40,M),v,_,p);let A=a+.8;i.ribbon(m,i.linePts(e.cowlZ+.075,A,d-.17,A,26,M),v,_,p),i.ribbon(m,i.linePts(d-.17,A,d-.17,l-1,12,M),v,_,p),i.trunk?(i.ribbon(m,i.linePts(g+.09,A,e.rwBaseZ-.02,A,14,M),v,_,p),i.ribbon(m,i.linePts(e.rwBaseZ-.02,A,e.rwBaseZ-.02,l-1,10,M),v,_,p)):e.bed?i.ribbon(m,i.linePts(e.rwBaseZ-.1,5.5,e.rwBaseZ-.1,r,16,M),.006,_,p):(i.ribbon(m,i.linePts(e.roofEndZ+.06,a-1.5,e.roofEndZ+.06,l-1,14,M),v,_,p),i.ribbon(m,i.linePts(g+.12,n+1,e.roofEndZ+.06,a-1.5,26,M),v,_,p));let I=M>0?"dL:":"dR:",b=i.police||e.cladding?"trim":"metal",S=i.police||e.cladding?ct:as;i.ribbon(t.get(b),i.linePts(x,r+.1,f,r+.1,24,M),.009,.004,S),i.ribbon(t.get(I+b),i.linePts(f,r+.1,e.cowlZ-.21,r+.1,18,M),.009,.004,S),i.ribbon(t.get("trim"),i.linePts(x,o-.08,f,o-.08,24,M),.012,.004,ct),i.ribbon(t.get(I+"trim"),i.linePts(f,o-.08,e.cowlZ-.3,o-.08,18,M),.012,.004,ct),i.ribbon(t.get("trim"),i.linePts(x,r+.1,x,o-.08,6,M),.012,.004,ct);let D=new L,F=new L;for(let j of[f+.17,u+.15]){let ye=i.rowAtY(j,i.belt(j)-.15);i.surf(j,ye,D,M),i.surfN(j,ye,F,M);let xe=i.liv?i.liv(j,n+2):ct,Ce=i.doorPre(j,M);if(t.get(Ce+"paint").add(Ut(.024,.03,.15),re(D.x+F.x*.008,D.y,D.z,0,0,0),xe),t.get(Ce+"matte").add(Ut(.008,.05,.19),re(D.x-F.x*.001,D.y,D.z,0,0,0),p),Ce){let Xe=D.x-M*(i.doorT+.025);t.get(Ce+"matte").add(Ut(.05,.045,.42),re(Xe,D.y-.1,D.z+.22,0,0,0),os),t.get(Ce+"metal").add(Ut(.012,.022,.09),re(Xe-M*.005,D.y+.06,D.z+.3,0,0,0),as)}}let B=e.cowlZ-.2;i.surf(B,r+.6,D,M);let $=D.x+M*.11,U=D.y+.05,ee=i.doorPre(B,M);t.get(ee+"trim").add(Ut(.12,.03,.06),re(D.x+M*.04,D.y+.01,B),ct);let pe=new Vo(1,14,10);t.get(ee+"paint").add(pe,re($,U,B+.005,0,0,0,.1,.066,.05),i.police?i.BLACK:ct),t.get(ee+"metal").add(Ut(.16,.095,.004),re($,U,B-.036,0,0,0),[.5,.52,.55]),t.get(ee+"trim").add(Ut(.175,.11,.02),re($,U,B-.026,0,0,0),ct)}let T=new L;for(let[M,A]of[[.36,.56],[-.2,.5]]){i.surf(e.cowlZ-.06,a+c*(1-Math.abs(M-A/2+.1)/Math.max(.3,i.W2)),T);let I=i.centre(e.cowlZ-.06)-.012;t.get("trim").add(Ut(A,.012,.018),re(M-A/2,I+.006,e.cowlZ-.055,0,0,.02),ct),t.get("trim").add(Ut(.03,.02,.05),re(M,I,e.cowlZ-.02),ct)}if(e.bed||t.get("trim").add(Ut(.04,.05,.16),re(0,i.centre(e.roofEndZ+.18)+.015,e.roofEndZ+.18,.25,0,0),ct),e.rails)for(let M of[1,-1])i.surf(e.peakZ,a+.4,T,M),t.get("metal").add(Ut(.035,.03,e.wsTopZ-e.roofEndZ-.4),re(T.x,T.y+.04,(e.wsTopZ+e.roofEndZ)/2,0,0,0),[.55,.56,.58])}function Yv(i){let{s:e,parts:t,W2:n,zBp:s}=i,r=t.get("matte"),o=e.cowlZ+.02,a=i.trunk||e.bed?e.rwBaseZ-.02:i.zR+.12,c=e.yb+.16,l=n-.1,h=i.belt(e.cowlZ),u=(m,p,v)=>{let _=m.map(y=>r.v(y[0],y[1],y[2],p[0],p[1],p[2],v));r.quad(_[0],_[1],_[2],_[3])};u([[-l,c,a],[-l,c,o],[l,c,o],[l,c,a]],[0,1,0],[.025,.025,.027]),u([[-l,c,o],[-l,h+.1,o],[l,h+.1,o],[l,c,o]],[0,0,-1],os),u([[l,c,a],[l,i.belt(a)+.02,a],[-l,i.belt(a)+.02,a],[-l,c,a]],[0,0,1],os),i.trunk&&u([[-l,i.belt(a)+.02,a],[-l,i.belt(a)+.02,a+.5],[l,i.belt(a)+.02,a+.5],[l,i.belt(a)+.02,a]],[0,1,0],os);let f=e.cowlZ-.24;r.add(Ut(l*2,.26,.5),re(0,h-.12,f),os),r.add(Ut(.36,.08,.2),re(.37,h+.035,f-.14),os),t.get("glow").add(new Yt(.26,.075),re(.37,h-.03,f-.252,0,Math.PI,0),[.55,.75,1]),t.get("glow").add(new Yt(.23,.13),re(0,h-.06,f-.252,0,Math.PI,0),[.7,.85,1]),r.add(new oi(.18,.016,8,24),re(.37,h-.04,f-.36,-.42,0,0),[.03,.03,.032]),r.add(Ut(.3,.035,.025),re(.37,h-.04,f-.36,-.42,0,0),[.03,.03,.032]),r.add(kn(.025,.03,.26,8),re(.37,h-.06,f-.25,1.15,0,0),os);let d=(m,p,v)=>{r.add(Ut(v,.13,.5),re(m,c+.2,p+.05,-.06,0,0),Al),r.add(Ut(v-.02,.62,.12),re(m,c+.54,p-.25,-.2,0,0),Al),r.add(Ut(.26,.17,.1),re(m,c+.94,p-.33,-.15,0,0),Al)},g=s+.2;d(.37,g,.5),d(-.37,g,.5);let x=g-.86;return x-.4>a&&(d(.38,x,.62),d(-.38,x,.62),r.add(Ut(.2,.5,.12),re(0,c+.5,x-.25,-.2,0,0),Al)),r.add(Ut(.2,.16,.6),re(0,c+.17,g+.15),os),{seat:[.37,c+.84,g-.12]}}function ld(i,e,t,n,s,r,o,a,c,l,h,u){let f=i.zBp,d=i.parts;if(!i.hi||n<=f||t>=f){i.patch(d.get(i.doorPre((t+n)/2,h)+e),t,n,s,r,o,a,c,l,h,u);return}let g=(f-t)/(n-t),x=y=>st(u[0],u[2],y),m=Math.max(1,Math.round(o*g)),p=Math.max(1,o-m),v=h>0?[x(1-g),u[1],x(1),u[3]]:[x(0),u[1],x(g),u[3]],_=h>0?[x(0),u[1],x(1-g),u[3]]:[x(g),u[1],x(1),u[3]];i.patch(d.get(e),t,f,s,r,m,a,c,l,h,v),i.patch(d.get((h>0?"dL:":"dR:")+e),f,n,s,r,p,a,c,l,h,_)}function Kv(i,e){let{s:t,hi:n,parts:s,jC0:r,NS:o,zD0:a,zD2:c,zF:l}=i,h=s.get("trim"),u=t.peakZ+.12,f=i.centre(u);h.add(Ut(1.2,.02,.3),re(0,f+.032,u),ct);for(let b of[1,-1])h.add(Ut(.05,.07,.06),re(b*.5,f-0,u),ct);s.get("lens").add(Ut(1.18,.066,.27),re(0,f+.075,u),[.06,.062,.07]);let d=Ut(.118,.04,.014),g=Ut(.014,.04,.2);for(let b of[1,-1])for(let S=0;S<8;S++){let D=-.49+S*.14,F=D>0?1:-1,B=S===3||S===4,$=(S+(b>0?0:1))%2,U=B&&b>0?"lb_white":(F>0?"lb_red":"lb_blue")+($?"2":"");s.get(U).add(d,re(D,f+.076,u+b*.139),ct)}for(let b of[1,-1])s.get(b>0?"lb_red":"lb_blue").add(g,re(b*.594,f+.076,u),ct);e.bar=[.36,f+.11,u];let x=i.caps[1],m=x.yBot+.02,p=x.yBelt+.1,v=l+.23;for(let b of[1,-1])h.add(Ut(.05,p-m,.045),re(b*.3,(m+p)/2,v),ct),h.add(Ut(.045,.045,.16),re(b*.3,m+.1,v-.08),ct),h.add(Ut(.045,.045,.16),re(b*.3,p-.2,v-.08),ct);for(let b of[p-.03,(m+p)/2+.03,m+.12])h.add(kn(.022,.022,.64,10),re(0,b,v,0,0,Math.PI/2),ct);let _=new L;i.surf(t.cowlZ-.3,i.jBelt+1.6,_),s.get("metal").add(kn(.055,.045,.09,14),re(_.x+.07,_.y+.03,t.cowlZ-.26,Math.PI/2,0,0),as),s.get("lamp_rev").add(new pi(.05,14),re(_.x+.07,_.y+.03,t.cowlZ-.214,0,0,0),[.6,.6,.6]),h.add(kn(.012,.012,.09,6),re(_.x+.03,_.y+.01,t.cowlZ-.27,0,0,Math.PI/2),ct);for(let b of[.3,-.25])h.add(kn(.004,.006,.5,5),re(b,i.belt(t.rwBaseZ-.3)+.27,t.rwBaseZ-.3-.05,-.2,0,0),ct);let y=s.get("decal"),T=n?14:4;for(let b of[1,-1])ld(i,"decal",c+.2,a-.3,r+o*.42,r+o*.84,T,3,.0025,ct,b,jn.police),ld(i,"decal",c+.42,a-.5,r+o*.2,r+o*.36,T,2,.0025,ct,b,jn.city),i.patch(y,a+.16,a+.5,r+o*.55,r+o*.85,4,2,.0025,ct,b,jn.unit);let M=t.roofEndZ+.35,A=i.centre(M)+.004,I=[[-.3,M-.2,0,0],[.3,M-.2,1,0],[.3,M+.2,1,1],[-.3,M+.2,0,1]].map(([b,S,D,F])=>y.v(b,A-.012*(b/.3)**2,S,0,1,0,ct,st(jn.unit[0],jn.unit[2],1-D),st(jn.unit[1],jn.unit[3],F)));y.quad(I[0],I[3],I[2],I[1])}function Jv(i,e){let{s:t,hi:n,parts:s,jC0:r,NS:o,zD0:a,zD2:c}=i,l=t.wsTopZ-.28,h=i.centre(l);s.get("trim").add(Ut(.4,.03,.16),re(0,h+.012,l),ct),s.get("taxi_sign").add(Ut(.36,.12,.13),re(0,h+.085,l),ct);let u=s.get("decal");for(let[f,d]of[[l+.067,1],[l-.067,-1]]){let g=jn.taxi[0],x=jn.taxi[2],m=jn.taxi[1],p=jn.taxi[3],v=[[-.15,.04,0,0],[.15,.04,1,0],[.15,.13,1,1],[-.15,.13,0,1]].map(([_,y,T,M])=>u.v(_*d,h+y,f,0,0,d,ct,st(g,x,T),st(m,p,M)));u.quad(v[0],v[1],v[2],v[3])}e.sign=[0,h+.09,l];for(let f of[1,-1])ld(i,"decal",c+.3,a-.45,r+o*.45,r+o*.74,n?12:4,3,.0025,ct,f,jn.cab)}function b0(i,e){let t=e===2,n=Tl(i,e),s=Xv(n);qv(n,s),t?(Zv(n),Object.assign(s,Yv(n))):s.seat=[.37,i.yb+1,n.zBp+.08],i.police&&Kv(n,s),i.style==="taxi"&&Jv(n,s);let r=n.W2-i.tw/2-.03;s.wheels=[{x:r,z:n.zFA,front:!0},{x:-r,z:n.zFA,front:!0},{x:r,z:n.zRA,front:!1},{x:-r,z:n.zRA,front:!1}],s.zF=n.zF,s.zR=n.zR,s.W2=n.W2,s.zBp=n.zBp,s.beltY=n.belt(n.zBp);{let o=new L,a=n.zBp+.17,c=n.belt(a)-.15;n.surf(a,n.rowAtY(a,c),o,1);let l=[o.x+.02,o.y,o.z];n.surf(n.zD0,n.rowAtY(n.zD0,n.belt(n.zD0)-.3),o,1),s.door={zHinge:n.zD0,zRear:n.zBp,xHinge:o.x-.03,handle:l,pull:[l[0]-n.doorT-.05,l[1]-.08,l[2]+.22],len:n.zD0-n.zBp}}return{parts:n.parts,wheel:hd(i,e),anchors:s,spec:i,hi:t,lvl:e}}var We=[1,1,1],ci=[.84,.85,.87],ud=[.012,.012,.013],S0=[.13,.13,.145],E0=[.62,.63,.65],dd=[.46,.27,.14],qr=[.3,.17,.09],pa=[.06,.058,.06],$v=[.05,.046,.046],w0=[.42,.03,.035],Rl=[1,.72,.28],T0=[.022,.022,.024],fd=[.045,.045,.048],A0=[.26,.26,.28],R0=[.08,.2,.7],rn=(i,e,t)=>new L(i,e,t),dt=(i,e,t)=>new Qt(i,e,t),un=(i,e,t,n=16,...s)=>new pn(i,e,t,n,...s),Cl=(i,e,t=10)=>new Co(i,e,3,t),cs=(i,e,t=8,n=7)=>new Go(new Tr(i.map(s=>rn(s[0],s[1],s[2]))),t,e,n),ma=i=>new Ke().makeBasis(rn(0,0,1),rn(0,1,0),rn(1,0,0)).setPosition(i,0,0),Zr=(i,e)=>new zo(new Ar(i.map(t=>new be(t[0],t[1]))),{depth:e,bevelEnabled:!1}),jv=[0,0,1,.5],Qv=[.375,.5,.625,1],eM=[.02,.56,.36,.94],tM=[.64,.6,.985,.9],Pn=(i,e,t,n,s,r,o=[0,1,0])=>{let a=rn(...e),c=rn(...t),l=c.clone().sub(a),h=l.length();l.normalize();let u=rn(...o).cross(l);u.lengthSq()<1e-8&&(u=rn(1,0,0)),u.normalize(),i.add(dt(n,s,h),new Ke().makeBasis(u,l.clone().cross(u),l).setPosition(a.add(c).multiplyScalar(.5)),r)},ga=(i,e,t)=>{let n=rn(...e[0]),s=rn(...e[1]).sub(n).cross(rn(...e[2]).sub(n)).normalize(),r=e.map(a=>i.v(a[0],a[1],a[2],s.x,s.y,s.z,t)),o=e.map(a=>i.v(a[0],a[1],a[2],-s.x,-s.y,-s.z,t));i.quad(r[0],r[1],r[2],r[3]),i.quad(o[0],o[3],o[2],o[1])},pd=(i,e,t)=>{let n=new Yt(i,e),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,st(t[0],t[2],s.getX(r)),st(t[1],t[3],s.getY(r)));return n};function C0(...i){for(let e of i)for(let[t,n]of[...e.map])t.endsWith("trim")?(e.get(t.slice(0,-4)+"carbon").merge(n),e.map.delete(t)):t.endsWith("glass")&&(e.get(t.slice(0,-5)+"tint").merge(n),e.map.delete(t))}function I0(i,e,t){let n={...i,...t},s=hd(n,e),r=e===2,o=new Si;if(!e)return s;let a=n.wr*n.rimK,c=n.tw/2-.03,l=c-.095;for(let u=0;u<10;u++){let f=u/10*Math.PI*2,d=.07,g=a-.014,x=new Ke().makeRotationX(f);s.rim.add(dt(.03,g-d,.026),x.clone().multiply(re(c-.03,(d+g)/2,0,0,.5,0)).multiply(new Ke().makeRotationZ(-.12)),u%2?S0:[.2,.2,.22])}s.rim.add(new oi(a-.006,.007,6,r?48:24),re(c-.004,0,0,0,Math.PI/2,0),[.32,.32,.34]),s.rim.add(un(.075,.085,.05,20),re(c-.03,0,0,0,0,-Math.PI/2),S0),s.rim.add(un(.032,.04,.03,6),re(c-.002,0,0,0,0,-Math.PI/2),[.3,.3,.32]);let h=a*.86;if(s.rim.add(un(h,h,.034,40),re(l,0,0,0,0,-Math.PI/2),[.3,.3,.31]),s.tyre.add(un(h*.5,h*.52,.052,24),re(l+.012,0,0,0,0,-Math.PI/2),[.06,.06,.065]),r)for(let u=0;u<36;u++){let f=u/36*Math.PI*2,d=h*(u%3===0?.62:u%3===1?.74:.86);s.tyre.add(new pi(.0065,6),re(l+.0178,Math.cos(f)*d,Math.sin(f)*d,0,Math.PI/2,0),[.01,.01,.01])}for(let u of[-.42,-.14,.14,.42])o.add(dt(.095,.075,.08),new Ke().makeRotationX(1.05+u).multiply(re(l+.004,h-.035,0)),We);return r&&o.add(dt(.004,.024,.14),new Ke().makeRotationX(1.05).multiply(re(l+.053,h-.03,0)),[.1,.1,.1]),{tyre:s.tyre,rim:s.rim,fixed:o}}function P0(i,e){let t=e===2,n=Tl(i,e),{parts:s,zF:r,zR:o,jC0:a,jBelt:c,jRail:l,jTop:h,NS:u,zD0:f,zBp:d,W2:g}=n;M0(["paint","dL:paint","dR:paint"].map(R=>s.get(R)),.9);let x=R=>s.get(R),m=rn(0,0,0),p=rn(0,0,0),v=t?new Xr:s,_=t?new Xr:s,y=R=>v.get(R),T=R=>_.get(R),M={head:[],tail:[]},A=(R,H,Y)=>Y>0?[R,H]:[-H,-R],I=n.caps[1],b=n.caps[-1],S=(R,H,Y)=>{let V=null,X=null;for(let oe=2;oe<R.Y.length-1;oe++){if(Math.abs(R.Y[oe+1]-R.Y[oe])<1e-5)continue;let ve=(R.Y[oe]+R.Y[oe+1])/2;ve>H&&ve<Y&&(V===null&&(V=R.Y[oe]),X=R.Y[oe+1])}return[V,X]},D=(R,H,Y,V,X=0)=>{let oe=V*H*R.xe(Y);return[oe,Y,R.zAt(oe,Y)+R.dir*X]},[F,B]=i.critZ.slice(2),$=a+u-1,U=h+(t?2:1),ee=t?-.012:.004;for(let R of[1,-1]){if(t){n.patch(x("trim"),F-.03,B+.02,$-.5,c-.02,6,3,-.045,We,R),n.patch(x("trim"),F-.03,B+.02,h+.02,U+.5,6,3,-.045,We,R);for(let H of[F+.12,F+.24])n.surf(H,h+1,m,R),n.surfN(H,h+1,p,R),m.addScaledVector(p,-.03),x("metal").add(dt(.062,.03,.05),re(m.x,m.y-.004,m.z,.4,0,0),[.08,.08,.085]),x("lamp_head").add(dt(.05,.02,.012),re(m.x,m.y+.004,m.z+.02,.4,0,0),We)}n.patch(x("lamp_drl"),F+.02,B-.015,U-.27,U-.2,6,1,ee,We,R),n.patch(x("lamp_drl"),F+.1,B-.015,$+.16,$+.24,6,1,ee,We,R),n.patch(x("lamp_ind"),F+.02,F+.1,$+.12,$+.3,2,1,ee,We,R),n.surf(F+.22,h+1,m,R),M.head.push([m.x,m.y+.02,F+.29])}let pe=i.capHoles.front,[j,ye]=S(I,pe.y[0],pe.y[1]),xe=pe.q[0],Ce=pe.q[1];for(let R of[1,-1]){if(!t){let[mt,Tt]=A(xe*I.xe(ye),Ce*I.xe(ye),R);if(n.capPatch(x("matte"),1,mt,Tt,j,ye,6,2,.004,ud),e)for(let P of[.35,.7])n.capPatch(x("carbon"),1,mt+.02,Tt-.02,st(j,ye,P)-.005,st(j,ye,P)+.005,6,1,.012,We);continue}let H=[[xe,j],[Ce,j],[Ce,ye],[xe,ye]].map(([mt,Tt])=>D(I,mt,Tt,R)),Y=(j+ye)/2,V=H.map(([mt,Tt,P])=>[mt*.9+R*.02,st(Tt,Y,.12),P-.34]),X=x("matte");for(let mt=0;mt<4;mt++)ga(X,[H[mt],H[(mt+1)%4],V[(mt+1)%4],V[mt]],mt===2?[.03,.03,.033]:T0);ga(x("matte"),V,[.07,.07,.075]);for(let mt=1;mt<9;mt++){let Tt=mt/9;Pn(x("matte"),[st(V[0][0],V[1][0],0),st(V[0][1],V[3][1],Tt),V[0][2]+.006],[V[1][0],st(V[1][1],V[2][1],Tt),V[1][2]+.006],.004,.006,[.22,.22,.23])}let oe=(mt,Tt)=>I.zAt(mt,Tt)-.03,ve=Math.min(H[0][0],H[1][0])+.006,rt=Math.max(H[0][0],H[1][0])-.006,nt=j+.006,Rt=ye-.006,Ct=.03;for(let mt=-Math.ceil((Rt-nt)/Ct);mt<Math.ceil((rt-ve)/Ct);mt++)for(let Tt of[1,-1]){let P=ve+mt*Ct,k=Math.max(0,ve-P),se=Math.min(Rt-nt,rt-P);if(se-k<.01)continue;let Me=[P+k,Tt>0?nt+k:Rt-k],Ae=[P+se,Tt>0?nt+se:Rt-se];Pn(x("matte"),[Me[0],Me[1],oe(Me[0],Me[1])],[Ae[0],Ae[1],oe(Ae[0],Ae[1])],.0045,.006,fd,[0,0,1])}for(let mt=0;mt<4;mt++){let Tt=H[mt],P=H[(mt+1)%4],k=.012;Pn(x("carbon"),[Tt[0],Tt[1],Tt[2]+k],[P[0],P[1],P[2]+k],mt%2?.028:.022,.02,We,[0,0,1])}{let mt=st(j,ye,.68),Tt=D(I,xe+.03,mt,R,.01),P=D(I,Ce-.03,mt,R,.01);Pn(x("paint"),Tt,P,.014,.05,We,[0,0,1])}x("carbon").add(dt(.012,.09,.36),re(R*.7,i.yb+.07,r-.26),We);for(let mt of[.25,.45])x("carbon").add(dt(.01,.05,.42),re(R*mt,i.yb+.005,r-.2),We)}x("carbon").add(dt(1.42,.018,.56),re(0,i.yb+.03,r-.24),We);{let R=ye+.012,H=I.yBelt-.012;if(n.capPatch(x("carbon"),1,-.05,.05,R,H,2,2,.003,We),t)for(let[Y,V]of[[[-.055,R],[.055,R]],[[.055,R],[.055,H]],[[.055,H],[-.055,H]],[[-.055,H],[-.055,R]]])Pn(x("metal"),[Y[0],Y[1],I.zAt(Y[0],Y[1])+.008],[V[0],V[1],I.zAt(V[0],V[1])+.008],.006,.006,ci,[0,0,1]);n.capPatch(x("badge"),1,-.035,.035,R+.004,H-.004,1,1,.006,We,Qv)}if(e)for(let R of[1,-1]){let H=r-.54,Y=r-.07,V=oe=>a+.4,X=oe=>a+st(u*.72,u*.5,oe);if(n.patch(x("matte"),H,Y,V,X,6,3,.003,ud,R),t)for(let oe=1;oe<6;oe++)n.patch(x("matte"),st(H,Y,oe/6)-.003,st(H,Y,oe/6)+.003,ve=>V(ve)+.2,ve=>X(ve)-.2,1,3,.006,fd,R);n.ribbon(x("carbon"),n.linePts(H,a+u*.74,Y,a+u*.52,10,R),.012,.012,We),n.ribbon(x("paint"),n.linePts(st(H,Y,.45),a+.6,st(H,Y,.6),a+u*.62,6,R).map(oe=>({p:oe.p.clone().addScaledVector(oe.n,.02),n:rn(0,0,(R>0,1))})),.01,0,We)}for(let R of[1,-1]){let H=n.zRA+n.Ra+.03,Y=n.zFA-n.Ra-.03,V=a-.6,X=a+u*.24;for(let[oe,ve]of[[H,d-.005],[d+.005,f-.005],[f+.005,Y]]){if(ve-oe<.02)continue;let rt=t&&oe>d&&ve<f+.01?R>0?"dL:":"dR:":"";n.patch(x(rt+"carbon"),oe,ve,V,X,Math.max(3,Math.ceil((ve-oe)/.05)),5,.009,We,R)}}{let R=n.zFA-n.Ra-.02,H=n.zRA+n.Ra+.02;for(let Y of[1,-1])if(n.surf((R+H)/2,a+.6,m,Y),x("carbon").add(dt(.05,.05,R-H),re(Y*(m.x-.02),i.yb+.055,(R+H)/2),[.4,.4,.4]),x("carbon").add(dt(.07,.012,R-H-.1),re(Y*(m.x+.025),i.yb+.02,(R+H)/2),[.35,.35,.35]),e){let V=[];for(let oe=0;oe<=10;oe++){let ve=st(.2,-.68,oe/10),rt=a+u*.52,nt=rn(),Rt=rn();n.surf(ve,rt,nt,Y),n.surfN(ve,rt,Rt,Y);let Ct=Math.min(1,Math.max(0,(.75-ve)/1.3)),mt=.012+.62*.22*Ct*Ct*(3-2*Ct)}n.ribbon(x("paint"),V,.026,0,We)}}let Xe=i.capHoles.rear,[qe,je]=S(b,Xe.y[0],Xe.y[1]),pt=b.yBelt-.03,Z=pt-.05,me=b.xe(Z)-.03;for(let R of[1,-1]){let H=R*(me-.4),Y=R*(me-.01),V=(X,oe)=>b.zAt(X,oe)-.014;n.capPatch(x("trim"),-1,...A(me-.42,me+.005,R),Z-.05,Z+.03,6,2,.003,We),Pn(x("lamp_tail"),[H,Z+.012,V(H,Z)],[Y,Z+.012,V(Y,Z)],.012,.014,We),Pn(x("lamp_brake"),[R*(me-.3),Z-.03,V(H,Z)],[Y,Z-.03,V(Y,Z)],.01,.014,We),Pn(x("lamp_tail"),[Y,Z-.034,V(Y,Z)],[Y,Z+.016,V(Y,Z)],.012,.014,We),n.capPatch(x("lamp_ind"),-1,...A(me-.42,me-.34,R),Z-.035,Z-.024,1,1,.006,We),e&&x("paint").add(dt(.44,.016,.03),re(R*(me-.2),Z+.042,b.zAt(R*(me-.2),Z)),We),M.tail.push([R*(me-.15),Z,o-.1])}if(M.tailY=[qe,pt],e){let R=b.yBelt-.006,H=b.xe(R-.02)+.01;x("paint").add(Zr([[0,0],[-.06,.018],[-.065,.03],[.02,.022]].map(([Y,V])=>[o+Y,R+V]),H*2),ma(-H),We),x("paint").add(dt(b.xe(je+.04)*2-.04,.022,.05),re(0,je+.035,o-.01),We)}n.capPatch(x("carbon"),-1,-me-.02,me+.02,je+.05,Z+.035,12,3,.003,We);{let R=b.xe((qe+je)/2)-.01,H=o+.02;if(!t)n.capPatch(x("matte"),-1,-R,R,qe,je,8,2,.003,ud);else{let Y=Math.min(b.xe(qe),b.xe(je))-.02,V=n.zRA-n.Ra*.7,X=o+.75,oe=x("matte");for(let nt of[1,-1]){let Rt=(Ct,mt,Tt)=>[nt*Ct,mt,Tt];ga(oe,[Rt(Y,qe,H),Rt(Y,je+.04,H),Rt(Y,je+.04,V),Rt(Y,qe,V)],T0)}ga(oe,[[-Y,je+.04,H],[Y,je+.04,H],[Y,je+.04,X],[-Y,je+.04,X]],[.03,.03,.033]),ga(oe,[[-.5,qe-.05,X],[.5,qe-.05,X],[.5,je+.04,X],[-.5,je+.04,X]],[.015,.015,.017]);let ve=-R,rt=.034;for(let nt=-Math.ceil((je-qe)/rt);nt<Math.ceil((R-ve)/rt);nt++)for(let Rt of[1,-1]){let Ct=ve+nt*rt,mt=Math.max(0,ve-Ct),Tt=Math.min(je-qe,R-Ct);if(Tt-mt<.01)continue;let P=[Ct+mt,Rt>0?qe+mt:je-mt],k=[Ct+Tt,Rt>0?qe+Tt:je-Tt];Pn(x("matte"),[P[0],P[1],b.zAt(P[0],P[1])+.014],[k[0],k[1],b.zAt(k[0],k[1])+.014],.0045,.006,fd,[0,0,1])}for(let nt of[-R,-.2,.2,R])Pn(x("carbon"),[nt,qe,b.zAt(nt,qe)-.006],[nt,je,b.zAt(nt,je)-.006],.026,.024,We,[0,0,1])}}let De=Z-.1,Le=qe+.11,Oe=.36;x("carbon").add(dt(.36,.2,.04),re(0,Le,b.zAt(0,Le)+.02),We),n.capPatch(x("plate_r"),-1,-.152,.152,Le-.076,Le+.076,2,1,.012,We,[0,0,1,1]),n.capPatch(x("lamp_plate"),-1,-.11,.11,Le+.082,Le+.094,2,1,.013,We);{let R=b.zAt(0,De)-.02;for(let H of[1,-1]){let Y=H*.17,V=.098,X=ve=>re(Y,De,R,Math.PI/2,0,0).multiply(new Ke().makeRotationY(Math.PI/6+ve));x("carbon").add(un(V+.04,V+.05,.07,6,1,!0),X(0),We);let oe=(ve,rt)=>{let nt=new ko(ve,rt,6,1);return nt.rotateZ(Math.PI/6),nt};x("carbon").add(oe(V+.006,V+.05),re(Y,De,R-.036,0,Math.PI,0),We),x("metal").add(oe(V-.022,V+.006),re(Y,De,R-.04,0,Math.PI,0),ci),x("metal").add(un(V+.004,V+.012,.06,6,1,!0),X(0).multiply(re(0,-.01,0)),ci),x("metal").add(un(V-.02,V-.02,.22,20,1,!0),re(Y,De,R+.1,Math.PI/2,0,0),ci),x("hot").add(un(V-.03,V-.03,.23,18,1,!0),re(Y,De,R+.1,Math.PI/2,0,0,-1,1,1),[.5,.5,.5]),x("matte").add(new pi(V-.028,16),re(Y,De,R+.2,0,Math.PI,0),[.004,.004,.004])}Pn(x("carbon"),[-.04,De+.11,R+.01],[.04,De-.11,R+.01],.03,.04,We,[0,0,1])}{let R=o+.75,H=o-.05,Y=i.yb+.01,V=qe-.005,X=.82;if(x("matte").add(dt(X*2,.012,Math.hypot(R-H,V-Y)),re(0,(Y+V)/2,(R+H)/2,-Math.atan2(V-Y,R-H),0,0),[.02,.02,.022]),e)for(let oe=0;oe<9;oe++){let ve=-.72+oe*.18;Math.abs(ve)<.05||x("carbon").add(Zr([[R,Y],[H-.03,V+.02],[H-.05,Y-.04],[R-.1,Y-.04]],.012),ma(ve-.006),We)}x("carbon").add(dt(X*2+.06,.03,.07),re(0,V+.01,H+.01),We);for(let oe of[1,-1])x("carbon").add(dt(.035,V-Y+.04,.09),re(oe*(X+.01),(Y+V)/2,H+.02),We);x("lamp_brake").add(dt(.05,.06,.012),re(0,(Y+V)/2-.01,H-.01),We)}let ot=o+.2,Ue=n.belt(ot+.2),N=Ue+.13,de=g*1.84,te=[[.18,.01],[.11,.026],[0,.03],[-.11,.02],[-.17,.004],[-.18,.026],[-.185,.026],[-.185,-.01],[-.09,-.02],[.05,-.018],[.16,-.004]].map(([R,H])=>[ot+R,N+H]);T("carbon").add(Zr(te,de),ma(-de/2),We);for(let R of[1,-1]){let H=[[.2,.04],[-.2,.06],[-.22,-.07],[.12,-.05]].map(([V,X])=>[ot+V,N+X]);T("carbon").add(Zr(H,.014),ma(R*de/2-.007),We);let Y=[[.32,Ue-N-.03],[.2,-.012],[.02,-.012],[-.06,-.02],[-.02,Ue-N-.03]].map(([V,X])=>[ot+V,N+X]);T("carbon").add(Zr(Y,.026),ma(R*.6-.013),We)}M.wing=[0,N,ot];let ae=d-.34,[,fe]=i.bay,z=-1.36,K=.36,ne=.6;{let R=x("carbon"),H=[[-ne-.06,fe-.02],[-ne-.06,ae],[ne+.06,ae],[ne+.06,fe-.02]].map(([Y,V])=>R.v(Y,K,V,0,1,0,[.5,.5,.5]));R.quad(H[0],H[1],H[2],H[3])}let ge=.04,Pe=t?0:ge;y("metal").add(dt(.46,.24,.8),re(0,K+.12+Pe,z),[.2,.2,.22]);for(let R of[1,-1])y("paint").add(dt(.19,.085,.8),re(R*.2,.665+Pe,z,0,0,-R*.52),We);y("carbon").add(dt(.16,.05,.72),re(0,.79+Pe,z),We);for(let R of[1,-1])x("carbon").add(dt(.02,.5,fe-ae),re(R*(ne+.05),K+.25,(ae+fe)/2,0,0,0),We);{let R=h+Math.ceil(n.NT*.25),H=X=>[ae-.04,-1,-1.25,-1.5,-1.75,fe+.04].map(oe=>(n.surf(oe,R,m,X),[m.x-X*.03,m.y-.012,oe])),Y=e?.034:.05;for(let X of[1,-1]){let oe=H(X);for(let ve=0;ve<oe.length-1;ve++)Pn(x("carbon"),oe[ve],oe[ve+1],Y,Y*.8,We);if(t)for(let ve=1;ve<oe.length-1;ve++)x("glow").add(dt(.018,.008,.05),re(oe[ve][0]-X*.012,oe[ve][1]-.022,oe[ve][2]),[1,.62,.32]);for(let ve=1;ve<oe.length-1;ve++){let rt=oe[ve][2]+(ve%2?.12:-.12);Pn(x("carbon"),oe[ve],[0,oe[ve][1]+.02,rt],Y*.9,Y*.7,We)}}let V=X=>(n.surf(X,R,m,1),m.y+.01);Pn(x("carbon"),[0,V(-.95),-.92],[0,V(-1.85),-1.85],Y,Y*.8,We)}let C={...i,...i.wheelF},E={...i,...i.wheelR},q=g-C.tw/2-.07,ie=g-E.tw/2-.04;M.wheels=[{x:q,z:n.zFA,front:!0,r:C.wr},{x:-q,z:n.zFA,front:!0,r:C.wr},{x:ie,z:n.zRA,front:!1,r:E.wr},{x:-ie,z:n.zRA,front:!1,r:E.wr}],Object.assign(M,{zF:r,zR:o,W2:g,zBp:d,beltY:n.belt(d)});let ce=i.yb+.05,le=d+.14;M.seat=[.37,ce+.74,le-.12];{let R=d+.17;n.surf(R,n.rowAtY(R,n.belt(R)-.19),m,1);let H=[m.x+.02,m.y,m.z];n.surf(f,n.rowAtY(f,n.belt(f)-.14),m,1),M.door={hinge:"up",zHinge:f,zRear:d,xHinge:m.x-.04,yHinge:m.y,handle:H,pull:[H[0]-n.doorT-.06,H[1]-.1,H[2]+.22],len:f-d}}let Je={parts:s,wheel:I0(i,e,i.wheelF),wheelR:I0(i,e,i.wheelR),anchors:M,spec:i,hi:t,lvl:e};if(!t)return C0(s),Je;Je.extras=[{name:"engine",pivot:[0,0,0],parts:v},{name:"wing",pivot:[0,N,ot],parts:_}];for(let R of[1,-1]){let H=re(R*.2,.665,z,0,0,-R*.52);y("metal").add(dt(.03,.006,.7),H.clone().multiply(re(R*.07,.045,0)),ci),y("badge").add(pd(.24,.07,eM),H.clone().multiply(re(-R*.02,.0435,-.18,-Math.PI/2,0,0)),We),y("badge").add(pd(.1,.045,tM),H.clone().multiply(re(-R*.02,.0435,.16,-Math.PI/2,0,0)),We);for(let V=0;V<6;V++){let X=z-.32+V*.128;y("trim").add(dt(.05,.034,.06),H.clone().multiply(re(R*.05,.058,X-z)),We),y("metal").add(un(.01,.01,.012,6),H.clone().multiply(re(R*.05,.08,X-z)),Rl),y("metal").add(cs([[R*.15,.7,X],[R*.12,.78,X],[R*.105,.86,X]],.021,5,10),new Ke,E0),y("metal").add(un(.036,.022,.07,16,1,!0),re(R*.1,.9,X,0,0,R*.25),ci),y("metal").add(new oi(.036,.006,6,16),re(R*.091,.934,X,Math.PI/2,0,R*.25),ci),y("matte").add(new pi(.02,12),re(R*.103,.89,X,-Math.PI/2,0,R*.25),[.01,.01,.01]),y("hot").add(cs([[R*.3,.62,X],[R*.39,.635,X-.02],[R*.465,.57,X-.07],[R*.47,.5,X-.16]],.018,7,6),new Ke,We)}y("hot").add(cs([[R*.47,.5,z+.14],[R*.47,.5,-1.76],[R*.36,.56,-2],[R*.19,De-ge,o+.3],[R*.17,De-ge,o+.12]],.045,18,8),new Ke,We),y("metal").add(un(.012,.012,.66,8),re(R*.155,.77,z,Math.PI/2,0,0),[.75,.2,.16]),y("metal").add(cs([[R*.155,.77,z+.33],[R*.2,.82,z+.42],[R*.33,.8,z+.5],[R*.45,.7,ae+.015]],.009,14,6),new Ke,A0),y("metal").add(cs([[R*.3,.7,z-.36],[R*.36,.78,z-.2],[R*.38,.8,z+.2],[R*.52,.66,ae+.015]],.008,16,6),new Ke,A0);for(let[V,X,oe,ve]of[[.155,.77,z+.33,R0],[.45,.7,ae+.02,[.75,.08,.06]],[.52,.66,ae+.02,R0],[.3,.7,z-.36,[.75,.08,.06]]])y("metal").add(un(.016,.016,.03,6),re(R*V,X,oe,Math.PI/2,0,0),ve);x("metal").add(dt(.006,.3,.95),re(R*(ne+.036),K+.2,z-.12),Rl),x("carbon").add(cs([[R*(ne-.02),.85,fe+.02],[R*.34,.91,z],[R*.1,.93,ae-.03]],.016,6,7),new Ke,We);let Y=re(R*.3,.72,-1.95,0,0,R*.4);x("metal").add(Zr([[-.05,-.03],[.05,-.03],[0,.06]],.03),Y.clone().multiply(new Ke().makeBasis(rn(1,0,0),rn(0,1,0),rn(0,0,1)).setPosition(0,0,-.015)),[.75,.2,.16]),x("metal").add(cs([[R*.3,.7,-1.95],[R*.55,.45,-1.7],[R*.78,.26,-1.48]],.011,6,6),new Ke,E0),x("metal").add(un(.026,.026,.24,12),re(R*.15,.72,-1.95,0,0,Math.PI/2),[.14,.14,.15]);for(let V=0;V<6;V++)x("paint").add(new oi(.038,.008,6,14),re(R*(.06+V*.03),.72,-1.95,0,Math.PI/2,0),[1.4,1.1,1.1]);x("metal").add(un(.02,.02,.1,10),re(R*.26,.72,-1.95,0,0,Math.PI/2),Rl),x("metal").add(cs([[R*.35,.5,-1.28],[R*.8,.5,-1.45],[R*.35,.5,-1.68]],.014,8,6),new Ke,[.2,.2,.21])}y("metal").add(dt(.36,.24,.42),re(0,K+.13,-1.95),[.36,.36,.38]);for(let R=0;R<6;R++)y("metal").add(dt(.38,.012,.012),re(0,K+.04+R*.035,-2.17),[.3,.3,.32]);x("metal").add(dt(ne*2+.1,.34,.006),re(0,K+.19,ae-.012),Rl),y("badge").add(pd(.24,.06,jv),re(0,.817,z+.1,-Math.PI/2,0,Math.PI),We),x("glow").add(dt(.012,.012,.9),re(ne+.03,.8,z-.1),[1,.5,.3]),x("glow").add(dt(.012,.012,.9),re(-ne-.03,.8,z-.1),[1,.5,.3]);for(let R of v.map.values())for(let H=1;H<R.p.length;H+=3)R.p[H]+=ge;{let R=i.wsTopZ-.03,H=i.bay[0]+.03,Y=h+.9;for(let V of[1,-1])n.patch(x("roof"),H,R,Y,n.NR-1,8,5,.014,We,V),n.ribbon(x("roof"),n.linePts(H,Y,R,Y,12,V),.012,.007,We),n.ribbon(x("carbon"),n.linePts(H,Y-.35,R,Y-.35,12,V),.006,.004,We),n.ribbon(x("roof"),n.linePts(i.cowlZ-.02,h+.35,i.wsTopZ+.02,h+.35,16,V),.045,.006,We);for(let V of[1,-1])n.ribbon(x("roof"),n.linePts(i.wsTopZ+.01,h+.2,i.wsTopZ+.01,n.NR-1,10,V),.035,.012,We)}{let R=i.bay[0]-.01;n.surf(R,h+2,m,1);let H=m.x,Y=n.centre(R)-.02,V=n.belt(R)-.04,X=st(V,Y,.55),oe=x("carbon");for(let ve of[1,-1]){let rt=[[-H-.05,.36],[H+.05,.36],[H,X],[-H,X]].map(([nt,Rt])=>oe.v(nt,Rt,R+.004*ve,0,0,-ve,We));ve>0?oe.quad(rt[0],rt[3],rt[2],rt[1]):oe.quad(rt[0],rt[1],rt[2],rt[3])}}{let R=i.bay[0]-.012,H=x("glass");n.surf(R,h+2,m,1);let Y=m.x,V=n.centre(R)-.03,X=n.belt(R)-.04;for(let oe of[1,-1]){let ve=[[-Y,X],[Y,X],[Y*.9,V],[-Y*.9,V]].map(([rt,nt])=>H.v(rt,nt,R,0,0,-oe,We));oe>0?H.quad(ve[0],ve[3],ve[2],ve[1]):H.quad(ve[0],ve[1],ve[2],ve[3])}x("trim").add(dt(Y*2+.06,.03,.07),re(0,V+.02,R+.02),We),x("trim").add(dt(Y*2+.2,.05,.03),re(0,X-.02,R),We)}let Ie=[.004,.004,.005],He=x("matte");for(let R of[1,-1]){let H=R>0?"dL:":"dR:";n.ribbon(x(H+"matte"),n.linePts(d,5.6,f,5.6,30,R),.006,.0015,Ie),n.ribbon(He,n.linePts(i.cowlZ+.09,h+3,B-.15,h+3,18,R),.0055,.0015,Ie),n.ribbon(x(H+"trim"),n.linePts(d,c+.1,f,c+.1,18,R),.01,.004,We),n.ribbon(x(H+"trim"),n.linePts(d,l-.08,f-.1,l-.08,18,R),.011,.004,We);let Y=d+.17,V=n.rowAtY(Y,n.belt(Y)-.19);n.surf(Y,V,m,R),n.surfN(Y,V,p,R),x(H+"matte").add(dt(.008,.034,.17),re(m.x-p.x*.001,m.y,m.z),Ie),x(H+"metal").add(dt(.01,.014,.14),re(m.x+p.x*.003,m.y+.004,m.z),ci),n.surf(Y+.3,n.rowAtY(Y+.3,n.belt(Y)-.36),p,R);let X=(R>0?Math.min(m.x,p.x):Math.max(m.x,p.x))-R*(n.doorT+.035);x(H+"matte").add(dt(.055,.05,.5),re(X,m.y-.12,m.z+.26),qr),x(H+"metal").add(dt(.012,.022,.09),re(X-R*.006,m.y+.05,m.z+.3),ci);let oe=f-.1;n.surf(oe,c+.5,m,R);let ve=m.x+R*.19,rt=m.y+.07;x(H+"trim").add(dt(.2,.014,.045),re(m.x+R*.08,m.y+.035,oe,0,0,R*.36),We);{let nt=dt(.15,.062,.085),Rt=nt.attributes.position;for(let Ct=0;Ct<Rt.count;Ct++)Rt.getZ(Ct)>0&&(Rt.setY(Ct,Rt.getY(Ct)*.3-.008),Rt.setX(Ct,Rt.getX(Ct)*.7));nt.computeVertexNormals(),x(H+"paint").add(nt,re(ve,rt,oe+.008,0,R*.2,0),We)}x(H+"metal").add(dt(.13,.046,.004),re(ve,rt,oe-.037,0,R*.2,0),[.22,.23,.25]),x(H+"trim").add(dt(.14,.056,.006),re(ve,rt,oe-.033,0,R*.2,0),We)}for(let[R,H]of[[i.wsTopZ+.045,.04],[i.cowlZ-.05,.045]])for(let Y of[1,-1])n.ribbon(x("trim"),n.linePts(R,h+.3,R,n.NR-1,10,Y),H,.003,We);x("trim").add(dt(.6,.012,.018),re(.05,n.centre(i.cowlZ-.1)+.012,i.cowlZ-.1,0,0,.02),We),T("lamp_brake").add(dt(.34,.01,.012),re(0,N+.012,ot-.202),We);let ke=g-.2,Se=n.belt(i.cowlZ),Be=i.cowlZ+.2,tt=.72,Qe=(R,H,Y)=>{let V=R.map(X=>He.v(X[0],X[1],X[2],H[0],H[1],H[2],Y));He.quad(V[0],V[1],V[2],V[3])};Qe([[-ke,ce,ae],[-ke,ce,Be],[ke,ce,Be],[ke,ce,ae]],[0,1,0],$v),Qe([[-ke,ce,Be],[-ke,Se+.02,Be],[ke,Se+.02,Be],[ke,ce,Be]],[0,0,-1],pa),Qe([[ke,ce,ae],[ke,n.belt(ae)+.02,ae],[-ke,n.belt(ae)+.02,ae],[-ke,ce,ae]],[0,0,1],qr),He.add(dt(ke*2,.12,.6),re(0,Se-.1,tt+.05,.2,0,0),pa),He.add(Cl(.05,ke*2-.2,8),re(0,Se-.07,tt-.22,0,0,Math.PI/2),qr),He.add(un(.2,.2,.2,14,1,!1,0,Math.PI),re(.37,Se-.07,tt-.2,0,Math.PI/2,Math.PI/2,1,1,.5),pa),x("glow").add(new Yt(.26,.075),re(.37,Se-.06,tt-.305,.15,Math.PI,0),[.95,.5,.25]),x("glow").add(new Yt(.17,.2),re(0,Se-.16,tt-.3,.5,Math.PI,0),[.6,.8,1]);let ze=re(.37,Se-.1,tt-.42,-.34,0,0),lt=[.05,.05,.052];He.add(new oi(.16,.017,8,28),ze,lt);for(let R of[0,2.3,-2.3])He.add(dt(.026,.15,.02),ze.clone().multiply(re(0,0,0,0,0,R)).multiply(re(0,.08,0)),lt);x("metal").add(un(.035,.035,.014,14),ze.clone().multiply(re(0,0,-.012,Math.PI/2,0,0)),ci),He.add(un(.026,.03,.22,8),re(.37,Se-.12,tt-.31,1.2,0,0),pa),He.add(dt(.2,.2,Be-ae-.5),re(0,ce+.1,(ae+Be-.5)/2),pa),He.add(dt(.15,.012,.5),re(0,ce+.205,le+.2),qr),x("metal").add(dt(.06,.03,.1),re(0,ce+.225,le+.34),ci),x("lamp_brake").add(dt(.03,.014,.03),re(0,ce+.222,le+.2),[.3,.3,.3]);let G=R=>{He.add(dt(.34,.1,.46),re(R,ce+.1,le+.07,-.1,0,0),dd),He.add(dt(.18,.012,.4),re(R,ce+.156,le+.07,-.1,0,0),w0);let H=re(R,ce+.46,le-.27,-.33,0,0);He.add(dt(.34,.62,.07),H,dd),He.add(dt(.17,.5,.012),H.clone().multiply(re(0,0,.04)),w0),x("trim").add(dt(.42,.7,.02),H.clone().multiply(re(0,.02,-.045)),We),He.add(Cl(.075,.1,10),H.clone().multiply(re(0,.39,.01,0,0,Math.PI/2)),dd);for(let Y of[1,-1])He.add(Cl(.052,.4,8),re(R+Y*.19,ce+.15,le+.06,Math.PI/2-.1,0,0),qr),He.add(Cl(.055,.46,8),H.clone().multiply(re(Y*.19,-.03,.035)),qr)};return G(.37),G(-.37),C0(s,v,_),Je}var li=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Yr=(i,e,t)=>i+(e-i)*t;var Il=[1.77,2.16],qs=[-.7,-2.04],L0=1.33,nM=-1.45,D0={type:"supercar",style:"supercar",name:"Orsini Furia",L:4.8,W:2.04,H:1.13,wb:2.78,fo:1.07,wr:.355,tw:.27,yb:.105,noseH:.34,cowlZ:1.1,cowlH:.64,beltRear:.9,wsTopZ:-.08,peakZ:-.34,roofEndZ:-.66,rwBaseZ:-2.08,tailH:.96,archGap:.035,jambIn:.17,flareF:.2,flareR:.035,flareW:.03,visLock:.8,crownHood:-.03,crownDeck:0,crownRoof:.05,tumble:.9,barrel:0,tipF:.48,tipR:.8,noseR:.9,tailR:.36,noseRoll:.3,noseDrop:.92,noseBulge:.03,tailBulge:.01,bPillarZ:-.42,sideGlassRear:-.62,doors:2,rim:"alloy",spokes:0,rimK:.8,mass:1480,fixedColor:14,seats:2,wheelF:{wr:.345,tw:.255,rimK:.8},wheelR:{wr:.365,tw:.335,rimK:.81},beam:{intensity:1500,angle:.44,penumbra:1,pitch:-.065},capHoles:{front:{q:[1/7,6/7],y:[.18,.32]},rear:{q:[0,1],y:[.27,.62]}},capHole(i,e,t){let n=i>0?this.capHoles.front:this.capHoles.rear,s=Math.abs(e);return s>n.q[0]&&s<n.q[1]&&t>n.y[0]&&t<n.y[1]},doorHinge:"up",bay:qs,critZ:[-.66,-.74,Il[0],Il[1],qs[0],qs[1]],gaps:[{z:L0-.415-.11},{z:-.42},{z:2.01,top:!0,j0:3}],sideX(i,e,t){let n=.045*li(-.7,-1.15,i)*li(-2.3,-1.8,i)*li(.25,.75,e),s=t*(1-.085*li(-1,-.5,i)*li(1,.45,i)+.012*li(.9,1.6,i)*li(.3,.8,e))+n,r=.22,o=i>=-.66?r*li(.75,-.55,i):i>-.74?r*(i- -.74)/(-.66- -.74):0,a=Math.min(li(.415,.6,Math.abs(i-L0)),li(.415,.6,Math.abs(i-nM))),c=Yr(.05,.03,a),l=Yr(.012,.012,a)+o*.45,h=Yr(.05,.035,a)+o;return s-(e<.348?Yr(c,l,Math.pow(e/.348,.7)):e<.667?Yr(l,h,(e-.348)/(.667-.348)):Yr(h,0,Math.pow((e-.667)/(1-.667),.55)))},cabinIn:i=>.06+.12*li(-.3,-1.9,i),partAt(i,e,t,n){return i>Il[0]&&i<Il[1]&&e>=n.jC0+n.NS-1&&e<=n.jTop+(n.hi?1:0)?n.hi?"clear":"lens":i<-.66&&i>-.74&&e>=n.jC0+Math.round(n.NS*.2)&&e<n.jC0+Math.round(n.NS*.8)||i<-.44&&i>=-.66&&e>=n.jC0+Math.round(n.NS*.3)&&e<n.jC0+Math.round(n.NS*.72)?"dark":i<qs[0]&&i>qs[1]&&e>=n.jTop?e>=n.jTop+Math.ceil(n.NT*.25)?null:"roof":i<qs[0]&&t==="glass"||i<this.cowlZ-.05&&i>qs[0]-.02&&e>=n.jRail&&t==="paint"?"roof":t}};function md(i,e=2){let t=new vt,n=i?b0(i,e):P0(D0,2),s={glass:{name:"Glass",transparent:!0,opacity:.39,depthWrite:!1,color:4743289,metalness:.32,roughness:.18},trim:{color:1711396,roughness:.52},dark:{color:592913},paint:{name:"Paint",metalness:.43,roughness:.23},tint:{name:"Glass",color:1451316,metalness:.55,roughness:.15},carbon:{color:2302761,metalness:.32,roughness:.38},metal:{metalness:.75,roughness:.29},lamp_tail:{emissive:16717312,color:12259584},lamp_brake:{name:"LED_Red",color:13830400,emissive:16715776,emissiveIntensity:.35},lamp_ind:{color:16748800},lamp_drl:{emissive:14939903}},r=new Map;function o(c,l,h){l?.tris&&(r.has(h)||r.set(h,new Et({vertexColors:!0,side:Zt,...s[h]})),c.add(new St(l.build(),r.get(h))))}let a=new Map;for(let{parts:c}of[n,...n.extras??[]])for(let[l,h]of c.map){let u=l.split(":").pop();u!=="decal"&&(a.has(u)||a.set(u,new Si),a.get(u).merge(h))}for(let[c,l]of a)o(t,l,c);for(let{x:c,z:l,r:h,front:u}of n.anchors.wheels){let f=new vt;f.name="Wheel_"+(u?"F":"R")+(c>0?"L":"R"),f.position.set(c,h??i.wr,l);let d=new vt;c<0&&(d.rotation.y=Math.PI);let g=u?n.wheel:n.wheelR??n.wheel;o(d,g.tyre,"matte"),o(d,g.rim,"metal"),f.add(d),t.add(f);let x=new vt;x.position.copy(f.position),x.rotation.y=d.rotation.y,o(x,g.fixed,"paint"),t.add(x)}return t}var Pl=new Map,iM=new Hr,sM=["Wheel_FL","Wheel_FR","Wheel_RL","Wheel_RR"];function rM(i){return new Promise((e,t)=>{let n=document.createElement("script");n.src=new URL("./assets/"+i+".asset.js",document.baseURI),n.onload=()=>{n.remove();let s=globalThis.roadcraftVehicleBytes?.[i];if(!s){t(new Error("Missing vehicle asset"));return}delete globalThis.roadcraftVehicleBytes[i];let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);iM.parse(o.buffer,"",a=>e(a.scene),t)},n.onerror=()=>{n.remove(),t(new Error("Vehicle asset unavailable"))},document.head.append(n)})}function N0(i){return Pl.has(i)||Pl.set(i,(i==="furia"||hn[i].body?Promise.resolve().then(()=>md(hn[i].body)):rM(i)).catch(e=>{throw Pl.delete(i),e})),Pl.get(i)}function U0(i,e){return gd(i,e,md(hn[e].body,1),null)}function oM(i){let e=document.createElement("canvas");e.width=64,e.height=80;let t=e.getContext("2d");t.scale(32,40);let n=t.createRadialGradient(1,1,.31,1,1,.99);n.addColorStop(0,"rgba(12,18,23,.55)"),n.addColorStop(.55,"rgba(12,18,23,.31)"),n.addColorStop(1,"rgba(12,18,23,0)"),t.fillStyle=n,t.fillRect(0,0,2,2);let s=new An(e),r=new jt({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),o=new Yt(i.width*1.5,i.length*1.23),a=new St(o,r);return a.rotation.x=-Math.PI/2,a.position.y=.013,{mesh:a,resources:[s,r,o]}}function gd(i,e,t,n){let s=hn[e],r=t.clone(!0),o=new L,a=new L,c=new yn().setFromObject(r);c.getSize(o),c.getCenter(a);let l=r.getObjectByName("Steering_Wheel"),h=new vt,u=new vt;u.rotation.y=Math.PI,u.scale.set(s.width/o.x,s.height/o.y,s.length/o.z);let f=new vt;f.position.set(-a.x,-c.min.y,-a.z),u.add(f),h.add(u);let d=new vt;d.position.y=.48,r.position.y=-.48,d.add(r),f.add(d);let g=sM.map((_,y)=>{let T=r.getObjectByName(_);if(!T)throw new Error("Missing steering rig part "+_);let M=new vt;return M.position.copy(T.position),T.position.set(0,0,0),f.add(M),M.add(T),{hinge:M,wheel:T,front:y<2,radius:Math.max(.22,M.position.y*u.scale.y)}}),x=new Map,m=[],p=_=>{if(!x.has(_)){let y=_.clone();_.name.startsWith("Paint")?(y.color.set(s.color),y.envMap=n,y.envMapIntensity=1.32):/^Glass/.test(_.name)?(y.envMap=n,y.envMapIntensity=1.34,y.roughness=Math.max(.12,y.roughness)):_.name==="LED_Red"&&y.emissive&&m.push({material:y,normal:y.emissiveIntensity}),x.set(_,y)}return x.get(_)};h.traverse(_=>{_.isMesh&&(_.material=Array.isArray(_.material)?_.material.map(p):p(_.material),_.castShadow=!_.material.transparent,_.receiveShadow=!0)});let v=oM(s);return h.add(v.mesh),i.add(h),{group:h,destroy(){i.remove(h);for(let _ of x.values())_.dispose();for(let _ of v.resources)_.dispose()},reset(){d.rotation.set(0,0,0);for(let{hinge:_,wheel:y}of g)_.rotation.y=0,y.rotation.x=0;l&&(l.rotation.z=0)},move(_,y,T,M,A,I,b,S=0,D=0){h.position.set(_,.013+D,y),h.rotation.y=-T;let F=1-Math.exp(-b*7);d.rotation.x=Cn.lerp(d.rotation.x,S*-.0033,F),d.rotation.z=Cn.lerp(d.rotation.z,A*Math.min(Math.abs(M)/7,1)*-.13,F);for(let{hinge:B,wheel:$,front:U,radius:ee}of g)B.rotation.y=U?-A:0,$.rotation.x+=M*b/ee;l&&(l.rotation.z=-.83*A);for(let B of m)B.material.emissiveIntensity=I?Math.max(2.1,B.normal*2.2):B.normal}}}var F0=Object.keys(ki),xa=3.45,_a=-6,_d=_a+xa*Math.PI/2,aM=[[-10.25,1,174,20],[-3.05,1,249,18],[-6.65,1,68,16],[10.25,-1,246,23],[6.65,-1,324,19],[3.05,-1,418,22],[-6.65,1,427,21],[-10.25,1,576,18],[6.65,-1,680,20],[-3.05,1,804,23],[10.25,-1,923,22],[-6.65,1,1070,18],[3.05,-1,1231,20],[-10.25,1,1392,19]],cM=[["z",2.55,-1,-108,9.4],["z",2.55,-1,82,8.7],["z",-2.55,1,-17,8],["z",-2.55,1,-117,10.8],["z",-2.55,1,-206,8.6],["x",2.55,1,-11,7.6],["x",-2.55,-1,-25,8.7],["x",-55.45,1,70,9.3],["x",-60.55,-1,-30,7.5],["x",-113.45,1,-43,9.8],["z",55.45,1,-41,7.9],["z",-55.45,-1,-17,8.7],["z",60.55,-1,55,9.8],["x",-171.45,1,-6,9.9]];function O0(i){if(i.harborTurn&&i.along>_a){let e=Math.min(Math.PI/2,(i.along-_a)/xa);i.x=_a+xa*Math.sin(e),i.z=i.lane+xa*(1-Math.cos(e))+Math.max(0,i.along-_d),i.angle=Math.PI/2+e,i.southbound=i.along>=_d;return}i.angle=i.initialAngle,i.southbound=!1,i.x=i.axis==="z"?i.lane:i.along,i.z=i.axis==="x"?i.lane:i.along}function lM(i,e,t,n,s,r){let o=Math.sin(t),a=Math.cos(t),c=r.width*.46,l=r.length/2-c;for(let h of[-1,1]){let u=i+h*l*o,f=e-h*l*a;if(u-c<s.left||u+c>s.right||f-c<s.top||f+c>s.bottom)return"District boundary";for(let d of n)if(Math.abs(u-d.x)<d.halfW+c&&Math.abs(f-d.z)<d.halfD+c)return"Hit an obstacle"}return""}function hM(i,e,t,n){let s=n.width*.46,r=n.length/2-s;for(let o of[-1,1]){let a=oa(i+o*r*Math.sin(t),e-o*r*Math.cos(t));if(a.distance<2.2||a.distance>bn-2.2)return"End of the mapped segment";if(Math.abs(a.offset)-s<aa)return"Median barrier";if(Math.abs(a.offset)+s>kr)return"Guardrail contact"}return""}function xd(i,e,t,n=ki[e.id]){let s=e.x-i.x,r=e.z-i.z;if(Math.abs(s)>6||Math.abs(r)>6)return!1;let o=Math.sin(i.angle),a=Math.cos(i.angle),c=Math.sin(e.angle),l=Math.cos(e.angle),h=Math.abs(o*c+a*l),u=Math.abs(o*l-a*c);return Math.abs(s*o-r*a)*2<t.length+n.length*h+n.width*u&&Math.abs(s*a+r*o)*2<t.width+n.width*h+n.length*u&&Math.abs(s*c-r*l)*2<n.length+t.length*h+t.width*u&&Math.abs(s*l+r*c)*2<n.width+t.width*h+t.length*u}function uM(i,e,t){let n=Math.abs(Math.sin(i.angle)),s=Math.abs(Math.cos(i.angle)),r=(e.width*s+e.length*n)/2,o=(e.length*s+e.width*n)/2;return s>.964&&Math.abs(i.x-t.x)+r<t.width/2&&Math.abs(i.z-t.z)+o<t.length/2}var Ll=class{constructor(e,t){this.solids=e,this.notify=t,this.car={},this.traffic=cM.map(([n,s,r,o,a],c)=>({axis:n,lane:s,direction:r,start:o,cruise:a,id:F0[c%F0.length],initialAngle:n==="z"?r<0?0:Math.PI:r*Math.PI/2})),this.reset("drive","checkpoint","downtown","hatch")}reset(e=this.mode,t=e===this.mode?this.missionId:yl[e][0],n=this.worldId,s=this.vehicleId){if(this.mode=e,this.missionId=t,this.worldId=n,this.world=Vi[n],this.vehicleId=s,this.vehicle=hn[s],this.top=this.vehicle.top,this.impact=0,this.crossings=[],!this.world.expressway)for(let r=this.world.west+2*Dt;r<=this.world.lastStreet;r+=2*Dt)for(let o=this.world.north+Dt;o<this.world.south;o+=Dt)this.crossings.push({x:r-8,z:o,phase:Math.abs(r*3+o*7)%19,offset:-8,active:!1});if(this.barriers=[],e==="free"&&!this.world.expressway)for(let r=this.world.west;r<=this.world.lastStreet;r+=Dt)for(let o=this.world.north+Dt/2;o<this.world.south;o+=Dt)this.barriers.push({x:r+4.94,z:o,hit:1/0,push:0});this.mission=vl(n,e,t),this.state="ready",this.seconds=0,this.health=3,this.checkpoint=0,this.parkingTime=0,this.inBay=!1,this.reversedIntoBay=!1,this.meters=0,this.cooldown=0,this.gear="N",this.rpm=850,this.braking=!1,this.reverseDelay=0,Object.assign(this.car,this.mission.spawn,{speed:0,slip:0,steer:0,acceleration:0});for(let[r,o]of this.traffic.entries()){if(this.world.expressway){let[c,l,h,u]=aM[r];Object.assign(o,{enabled:!0,highwayLane:c,flow:l,progress:h,highwayCruise:u,speed:u}),this.placeHighwayDriver(o);continue}let a=!!this.world.coastline;o.harborTurn=a&&o.axis==="x"&&o.direction>0,o.enabled=!a||o.harborTurn||o.axis==="z"&&o.lane<this.world.bounds.right,o.along=o.harborTurn&&o.start>_a?this.world.bounds.left+16:o.start,o.speed=o.cruise,O0(o)}}play(){(this.state==="ready"||this.state==="paused")&&(this.state="running")}pause(){this.state==="running"&&(this.state="paused")}target(){return this.mission.gates?.[this.checkpoint]??this.mission.bay??null}placeHighwayDriver(e){let{x:t,z:n,angle:s}=In(e.progress,e.highwayLane);Object.assign(e,{x:t,z:n,angle:e.flow>0?s:s+Math.PI})}moveHighwayTraffic(e){let t=oa(this.car.x,this.car.z);for(let n of this.traffic){let s=n.highwayCruise,r=(t.distance-n.progress)*n.flow;Math.abs(t.offset-n.highwayLane)<1.92&&r>-2&&r<32&&(s=Math.min(s,Math.max(0,(r-6)*1.05)));for(let o of this.traffic){if(o===n||o.highwayLane!==n.highwayLane)continue;let a=(o.progress-n.progress)*n.flow;a>0&&a<31&&(s=Math.min(s,Math.max(0,(a-7)*1.1)))}n.speed=ca(n.speed,s,1-Math.exp(-e*(s<n.speed?4.8:1.9))),n.progress+=n.speed*e*n.flow,n.progress<0&&(n.progress+=bn),n.progress>bn&&(n.progress-=bn),this.placeHighwayDriver(n)}}moveTraffic(e){if(this.world.expressway){this.moveHighwayTraffic(e);return}for(let t of this.crossings){let n=(this.seconds+t.phase)%32,s=n%16,r=n<16?1:-1;t.active=s>=2&&s<15,t.offset=r*(bi((s-3)*1.5,0,16)-8),t.direction=r}for(let t of this.traffic){if(!t.enabled)continue;let n=t.cruise,s=t.axis==="z"||t.southbound;if(!s)for(let d of this.crossings){if(!d.active||Math.abs(t.z-d.z)>4)continue;let g=(d.x-t.x)*t.direction;g>0&&g<18&&(n=Math.min(n,Math.max(0,(g-ki[t.id].length/2-1.6)*1.45)))}let r=s?this.car.z:this.car.x,o=s?this.car.x:this.car.z,a=s?t.z:t.x,c=s?t.x:t.z,l=(r-a)*t.direction;Math.abs(o-c)<1.88&&l>-2.2&&l<15&&(n=Math.min(n,Math.max(0,(l-(this.vehicle.length+ki[t.id].length)/2-.8)*1.14)));for(let d of this.traffic){if(d===t||!d.enabled||d.direction!==t.direction||(d.axis==="z"||d.southbound)!==s||Math.abs((s?d.x:d.z)-c)>1)continue;let g=((s?d.z:d.x)-a)*t.direction;g>0&&g<15&&(n=Math.min(n,Math.max(0,(g-(ki[t.id].length+ki[d.id].length)/2-.85)*1.12)))}t.speed=ca(t.speed,n,1-Math.exp(-e*(n<t.speed?5.5:2))),t.along+=t.speed*e*t.direction;let{bounds:h}=this.world,u=t.axis==="z"?h.top:h.left,f=t.harborTurn?h.bottom-t.lane-xa+_d:t.axis==="z"?h.bottom:h.right;t.along>f+8&&(t.along=u-8),t.along<u-8&&(t.along=f+8),O0(t)}}collide(e,t){if(this.car.speed*=t>4?-.23:0,this.car.slip*=-.18,!(this.cooldown>0||t<.9))if(this.impact=Math.min(1,t/24),this.cooldown=1.35,this.mode!=="free"&&this.health--,!this.health)this.state="failed",this.notify("Car too damaged. Try again.","alert","crash");else{let n=this.mode==="free"?e:e+" \xB7 "+this.health+" condition left";this.notify(n,"alert","crash")}}update(e,t){if(this.state!=="running"||e<=0)return;if(this.seconds+=e,this.mission.limit&&this.seconds>=this.mission.limit){this.seconds=this.mission.limit,this.state="failed",this.car.speed=0,this.gear="N",this.notify("Time ran out. Try again.","alert","crash");return}this.cooldown=Math.max(0,this.cooldown-e),this.impact*=Math.exp(-e*6),this.moveTraffic(e);let{car:n}=this,s=this.vehicle,r=n.speed,o=!this.world.expressway&&Yu(n.x,n.z)>Vs?8:this.top/3.6,{accelerate:a,brake:c,hardBrake:l,left:h,right:u}=t;this.braking=l||c&&n.speed>.25||a&&n.speed<-.25;let f=Math.abs(n.speed),d=(18+.36*f)*(.85+.015*s.grip);if(c||(this.reverseDelay=0),l)n.speed=Math.sign(n.speed)*Math.max(0,f-d*1.65*e),n.slip*=Math.exp(-14*e);else if(c)n.speed>0?(n.speed=Math.max(0,n.speed-d*e),this.reverseDelay=.38):this.reverseDelay>0||a?this.reverseDelay-=e:n.speed=Math.max(-6.2,n.speed-3.7*e);else if(a&&!c){let B=n.speed<-.3?12:8.6*s.power*(1-.63*bi(n.speed/o,0,1));n.speed+=B*e,n.speed>o&&(n.speed=Math.max(o,n.speed-11*e))}else{let B=Math.min(Math.abs(n.speed),e*(1.85+.19*f));n.speed-=Math.sign(n.speed)*B}let g=Number(u)-Number(h),x=s.agility*Math.min(.58,Math.atan(32*s.wheelbase/Math.max(1,f*f)));n.steer=ca(n.steer,g*x,1-Math.exp(-e*(g?10:16))),this.gear=n.speed<-.14?"R":n.speed>.14||a?"D":"N";let m=Math.abs(n.speed),p=Math.min(1.85,24/Math.max(1,m)),v=bi(n.speed*Math.tan(n.steer)/s.wheelbase,-p,p),_=n.angle+v*e,y=l?2.1:o===8?5:s.grip;n.slip=(n.slip-n.speed*v*e)*Math.exp(-y*e);let T=n.x+(Math.sin(_)*n.speed+Math.cos(_)*n.slip)*e,M=n.z+(-Math.cos(_)*n.speed+Math.sin(_)*n.slip)*e,A=this.world.expressway?hM(T,M,_,s):lM(T,M,_,this.solids,this.world.bounds,s),I={x:T,z:M,angle:_},b=this.traffic.find(B=>{if(!B.enabled||!xd(I,B,s))return!1;if(!xd(n,B,s))return!0;let $=Math.hypot(n.x-B.x,n.z-B.z);return Math.hypot(T-B.x,M-B.z)<=$});if(A||b)this.collide(A||"Traffic collision",Math.hypot(n.speed-(b?b.speed*Math.cos(b.angle-_):0),n.slip-(b?b.speed*Math.sin(b.angle-_):0)));else{for(let B of this.barriers)B.hit!==1/0||Math.abs(B.x-T)>4||Math.abs(B.z-M)>4||xd(I,{x:B.x,z:B.z,angle:Math.PI/2},s,{length:1.95,width:.28})&&(B.hit=this.seconds,B.push=bi(-Math.cos(_)*n.speed*.33,-9,9),n.speed*=.84,this.impact=Math.min(.65,Math.abs(n.speed)/32),this.notify("Barrier smashed","success","crash"));this.meters+=Math.hypot(n.x-T,n.z-M),n.x=T,n.z=M,n.angle=_}n.acceleration=bi((n.speed-r)/e,-22,12);let S=Math.abs(n.speed),D=S<5.9?655:S<11.6?403:S<18.2?271:S<26?208:S<38?137:S<52?99:67,F=bi(850+S*D+(a?350:0),850,6400);if(this.rpm=ca(this.rpm,F,1-Math.exp(-e*8)),this.state==="running"){if(this.mission.gates){let{x:B,z:$,axis:U,angle:ee,spread:pe=6.15,instruction:j}=this.target(),ye=n.x-B,xe=n.z-$,Ce=ee!==void 0?ye*Math.sin(ee)-xe*Math.cos(ee):U==="x"?ye:xe,Xe=ee!==void 0?ye*Math.cos(ee)+xe*Math.sin(ee):U==="x"?xe:ye;Math.abs(Ce)<2&&Math.abs(Xe)<pe&&(this.checkpoint++,this.checkpoint===this.mission.gates.length?this.complete("Route complete"):this.notify(j||"Checkpoint cleared","success","checkpoint"))}else if(this.mission.bay){let{bay:B}=this.mission,$=uM(n,s,B);$?n.speed<-.3&&(this.reversedIntoBay=!0):this.reversedIntoBay=!1,this.inBay=$&&(!B.reverse||this.reversedIntoBay)&&Math.abs(n.speed)<.52,this.parkingTime=this.inBay?this.parkingTime+e:0,this.parkingTime>=1.25&&this.complete("Parked successfully")}}}complete(e){this.state="complete",this.car.speed=0,this.gear="N",this.notify(e,"success","complete")}};var Dl=i=>document.getElementById(i),we=Object.fromEntries(["announcement","banner","camera","camera-label","exit-fullscreen","fullscreen","gear","health","health-label","map","map-credit","map-heading","mission","mission-description","mission-name","mission-picker","mission-status","paused","progress","render-error","restart","resume","route-label","route-value","rpm","scene","sound","sound-label","speed","start","target-arrow","target-distance","target-info","time","timer-label","vehicle","view-pause","view-replay","viewport","world"].map(i=>[i.replace(/-([a-z])/g,(e,t)=>t.toUpperCase()),Dl(i)])),B0=Array.from(document.querySelectorAll("[data-mode]")),z0=Array.from(document.querySelectorAll("[data-input]")),yd=["Chase view","Hood view","Overhead view"],H0={ArrowUp:"accelerate",KeyW:"accelerate",ArrowDown:"brake",KeyS:"brake",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"hardBrake"},k0=window.matchMedia("(prefers-reduced-motion: reduce)"),V0=window.matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch-primary",V0);document.body.classList.toggle("touch-enabled",V0||navigator.maxTouchPoints>0);function dM(){let i,e,t,n,s=!1;return{async toggle(){let r=window.AudioContext??window.webkitAudioContext;if(!r)return!1;if(!i){i=new r,e=i.createOscillator(),t=i.createOscillator();let o=i.createBiquadFilter();n=i.createGain(),e.type="triangle",t.type="sawtooth",o.type="lowpass",o.frequency.value=165,n.gain.value=0,e.connect(o),t.connect(o),o.connect(n),n.connect(i.destination),e.start(),t.start()}return s||await i.resume(),s=!s,s},update(r){if(!i)return;let o=i.currentTime,a=Math.abs(r.car.speed);e.frequency.setTargetAtTime(23+r.rpm/68,o,.13),t.frequency.setTargetAtTime(45+r.rpm/35,o,.13),n.gain.setTargetAtTime(s&&r.state==="running"?.023+a*.001:0,o,.12)},cue(r){if(!s||!r)return;(r==="complete"?[523,659,784]:r==="checkpoint"?[523,659]:[76]).forEach((a,c)=>{let l=i.createOscillator(),h=i.createGain(),u=i.currentTime+c*.1;l.type=r==="crash"?"triangle":"sine",l.frequency.value=a,h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(.09,u+.025),h.gain.exponentialRampToValueAtTime(1e-4,u+.33),l.connect(h),h.connect(i.destination),l.start(u),l.stop(u+.35)})}}}function fM(i,e){let{width:t,height:n}=i.canvas,s=t*.5,r=n*.61,o=1.4,{car:a}=e;if(i.clearRect(0,0,t,n),i.save(),i.translate(s-a.x*o,r-a.z*o),i.scale(o,o),e.world.coastline&&(i.fillStyle="#355e69",i.fillRect(e.world.coastline,-700,350,1200)),i.strokeStyle="#65796a",i.beginPath(),e.world.expressway){let{distance:l}=oa(a.x,a.z);i.lineWidth=9.5;for(let h of[-1,1]){let u=Math.max(0,l-95),f=Math.min(bn,l+95),d=In(u,h*6.65);i.moveTo(d.x,d.z);for(let g=u+6;g<=f;g+=6){let x=In(g,h*6.65);i.lineTo(x.x,x.z)}}}else{i.lineWidth=8;for(let l=e.world.west;l<=e.world.lastStreet;l+=Dt)i.moveTo(l,e.world.north),i.lineTo(l,e.world.south);for(let l=e.world.north;l<=e.world.south;l+=Dt)i.moveTo(e.world.west,l),i.lineTo(e.world.lastStreet,l)}i.stroke();let c=e.target();if(c){let l=Math.hypot(c.x-a.x,c.z-a.z),h=a.x+(c.x-a.x)*Math.min(1,66/l),u=a.z+(c.z-a.z)*Math.min(1,66/l);i.strokeStyle="#afd77c",i.lineWidth=1.4,i.setLineDash([3,3]),i.beginPath(),i.moveTo(a.x,a.z),i.lineTo(h,u),i.stroke(),i.setLineDash([]),i.fillStyle="#d3ef87",i.beginPath(),i.arc(h,u,3.5,0,Math.PI*2),i.fill()}i.fillStyle="#a8b4aa";for(let l of e.traffic)l.enabled&&i.fillRect(l.x-1.2,l.z-1.2,2.4,2.4);i.translate(a.x,a.z),i.rotate(a.angle),i.fillStyle="#fbfff0",i.strokeStyle="#192b23",i.lineWidth=1.3,i.beginPath(),i.moveTo(0,-7),i.lineTo(4.3,4.2),i.lineTo(0,2.9),i.lineTo(-4.3,4.2),i.closePath(),i.stroke(),i.fill(),i.restore()}function pM(){let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!e)throw new Error("WebGL 2 unavailable");t0();let t=new pl({canvas:i,context:e});t.setPixelRatio(Math.min(window.devicePixelRatio,1.65)),t.shadowMap.enabled=!0,t.shadowMap.type=$o,t.toneMapping=Tc,t.toneMappingExposure=1.02,we.scene.append(i);let n=new vo,s=new $t(54,1,.09,330),r=!0,o=i0(()=>{r=!0}),a=e0(n,o,()=>{r=!0}),c=td(n,Vi.downtown,o),l=h0(n),h=n0(t,n),u=cd(n,"hatch",hn.hatch.color,h.texture),f=0,d={drive:"checkpoint",park:"park",free:"free"},g=dM(),x=we.map.getContext("2d"),m=new Set,p=new Map,v={accelerate:!1,brake:!1,left:!1,right:!1,hardBrake:!1},_=new L,y=new L,T=new L,M=0,A=!0,I=0,b=0,S=performance.now(),D="",F=-1,B=!1,$=0,U=new Ll(c.solids,j),ee=U.traffic.map(z=>U0(n,z.id));we.vehicle.replaceChildren(...Object.entries(hn).map(([z,K])=>new Option(K.name,z)));function pe(z){let K=++f;we.scene.dataset.carModel="loading",N0(z).then(ne=>{if(K!==f)return;let ge=gd(n,z,ne,h.texture);u.destroy(),u=ge,we.scene.dataset.carModel=z,r=!0}).catch(ne=>{K===f&&(we.scene.dataset.carModel="fallback",j("Detailed car model unavailable"),console.warn(ne))})}function j(z,K="",ne){we.banner.textContent=z,we.banner.dataset.tone=K,we.banner.hidden=!1,we.announcement.textContent=z,I=performance.now()+2700,g.cue(ne)}function ye(){let{clientWidth:z,clientHeight:K}=we.scene;!z||!K||(t.setSize(z,K,!1),s.aspect=z/K,s.fov=s.aspect<.9?59:54,s.updateProjectionMatrix(),r=!0)}function xe(z,K){z.textContent!==K&&(z.textContent=K)}function Ce(){let{mode:z,state:K,mission:ne}=U,ge=ne.limit?Math.max(0,Math.ceil(ne.limit-U.seconds)):Math.floor(U.seconds),Pe=Math.floor(ge/60).toString().padStart(2,"0"),C=(ge%60).toString().padStart(2,"0");if(xe(we.time,Pe+":"+C),we.time.closest(".stats").classList.toggle("time-low",!!(ne.limit&&ge<=5)),we.rpm.value=Math.round(U.rpm/50)*50,xe(we.speed,String(Math.round(Math.abs(U.car.speed)*3.6))),xe(we.gear,U.gear),K!==D){let ie={ready:ne.action,running:"Pause drive",paused:"Resume drive",complete:"Play again",failed:"Try again"},ce={ready:ne.ready,running:"In progress",paused:"Paused",complete:"Mission complete",failed:"Mission failed"};xe(we.start.firstElementChild,ie[K]),xe(we.start.lastElementChild,K==="running"?"\u2161":"\u2192"),xe(we.missionStatus.lastElementChild,ce[K]),we.missionStatus.dataset.state=K,we.paused.hidden=K!=="paused",we.restart.hidden=K==="ready",we.viewPause.hidden=K!=="running",we.viewReplay.hidden=K!=="complete"&&K!=="failed",xe(we.viewReplay,K==="failed"?"Try again":"Play again"),D=K}if(z!=="free"){let ie=U.health+" of 3 condition";we.health.getAttribute("aria-label")!==ie&&(we.health.setAttribute("aria-label",ie),Array.from(we.health.children).forEach((ce,le)=>ce.classList.toggle("depleted",le>=U.health)))}z==="drive"?(we.progress.value=U.checkpoint,xe(we.routeValue,U.checkpoint+" / "+ne.gates.length)):z==="park"?(we.progress.value=bi(U.parkingTime/1.25,0,1),K==="complete"?xe(we.routeValue,"Parked"):U.inBay?xe(we.routeValue,"Hold still"):xe(we.routeValue,Math.round(Math.hypot(U.car.x-ne.bay.x,U.car.z-ne.bay.z))+" m away")):xe(we.routeValue,Math.floor(U.meters)+" m");let E=U.target(),q=E&&(K==="ready"||K==="running");if(we.targetInfo.hidden=!q,q){let ie=E.x-U.car.x,ce=E.z-U.car.z;we.targetArrow.style.transform="rotate("+(Math.atan2(ie,-ce)-U.car.angle)+"rad)",xe(we.targetDistance,Math.round(Math.hypot(ie,ce))+" m")}}function Xe(){m.clear(),p.clear();for(let z of z0)z.classList.remove("held");for(let z of Object.keys(v))v[z]=!1}let qe=Dl("limit"),je=new Map;function pt(){U.top=qe.valueAsNumber,Dl("tune-value").textContent=U.top+" km/h"}qe.oninput=()=>{pt(),je.set(U.vehicleId,U.top);try{localStorage.setItem("roadcraft.top."+U.vehicleId,qe.value)}catch{}},qe.onchange=()=>qe.blur();function Z(z=U.mode,K=U.worldId,ne=U.vehicleId){Zu(K,z)||(z="drive"),U.reset(z,d[z],K,ne),Xe(),u.reset(),ee.forEach(E=>E.reset());for(let E of B0)E.setAttribute("aria-pressed",String(E.dataset.mode===z)),E.disabled=!Zu(K,E.dataset.mode),E.title=E.disabled?"Parking is available in city maps":"";let{mission:ge}=U;$=Ku(U.world,U.car.x,U.car.z),we.world.value=K,we.vehicle.value=ne;let Pe=je.get(ne);try{Pe??(Pe=Number(localStorage.getItem("roadcraft.top."+ne)))}catch{}qe.value=Pe||U.vehicle.top,pt(),we.mapCredit.hidden=!U.world.expressway,xe(we.mapHeading,U.world.expressway?"ME-2":"N");let C=z!=="free";if(we.missionPicker.hidden=!C,we.missionName.classList.toggle("sr-only",C),C&&we.mission.replaceChildren(...yl[z].map(E=>{let q=new Option(vl(U.worldId,z,E).name,E);return q.selected=E===U.missionId,q})),xe(we.missionName,ge.name),xe(we.missionDescription,ge.desc),xe(we.routeLabel,ge.route),xe(we.timerLabel,ge.limit?"TIME LEFT":"TIME"),xe(we.healthLabel,z==="free"?"TRAFFIC":"CONDITION"),we.health.replaceChildren(),z==="free")we.health.classList.remove("health"),we.health.removeAttribute("aria-label"),we.health.textContent="On";else{we.health.classList.add("health");for(let E=0;E<3;E++)we.health.append(document.createElement("i"));we.health.removeAttribute("aria-label")}we.progress.hidden=z==="free",we.progress.parentElement.classList.toggle("unmetered",z==="free"),we.progress.max=ge.gates?.length??1,we.banner.hidden=!0,we.announcement.textContent="",F=-1,h.invalidate(),D="",A=!0,r=!0,b=0,Ce()}function me(){U.state==="running"?(U.pause(),Xe()):((U.state==="complete"||U.state==="failed")&&Z(),U.play()),Ce()}function De(){M=(M+1)%yd.length,xe(we.cameraLabel,yd[M]),we.camera.setAttribute("aria-label","Change camera, "+yd[M].toLowerCase()),A=!0,r=!0}function Le(){return document.fullscreenElement===we.viewport||we.viewport.classList.contains("fullscreen-fallback")}function Oe(){let z=Le();we.fullscreen.setAttribute("aria-pressed",String(z)),we.exitFullscreen.hidden=!z,document.body.classList.toggle("game-expanded",z)}async function ot(){if(Le())document.fullscreenElement===we.viewport?await document.exitFullscreen():we.viewport.classList.remove("fullscreen-fallback");else try{await we.viewport.requestFullscreen()}catch{we.viewport.classList.add("fullscreen-fallback")}Oe()}for(let z of B0)z.addEventListener("click",()=>{U.mode!==z.dataset.mode&&Z(z.dataset.mode)});we.mission.addEventListener("change",()=>{d[U.mode]=we.mission.value,Z()}),we.world.addEventListener("change",()=>{let z=we.world.value;if(z===U.worldId)return;c.destroy();let K=Vi[z];c=K.expressway?d0(n,K,o):td(n,K,o),U.solids=c.solids,Z(U.mode,z)}),we.vehicle.addEventListener("change",()=>{let z=we.vehicle.value;z!==U.vehicleId&&(u.destroy(),u=cd(n,hn[z].body||z==="furia"?"sedan":z,hn[z].color,h.texture),Z(U.mode,U.worldId,z),pe(z))});let Ue=()=>we.viewport.focus({preventScroll:!0});we.start.addEventListener("click",()=>{me(),U.state==="running"&&Ue()}),we.resume.addEventListener("click",()=>{me(),Ue()}),we.viewPause.addEventListener("click",()=>{me(),we.resume.focus({preventScroll:!0})}),we.viewReplay.addEventListener("click",()=>{me(),Ue()}),we.restart.addEventListener("click",()=>{Z(),we.start.focus({preventScroll:!0})}),we.camera.addEventListener("click",De),we.fullscreen.addEventListener("click",ot),we.exitFullscreen.addEventListener("click",async()=>{await ot(),we.fullscreen.focus({preventScroll:!0})}),document.addEventListener("fullscreenchange",Oe),we.sound.addEventListener("click",async()=>{try{let z=await g.toggle();we.sound.setAttribute("aria-pressed",String(z)),xe(we.soundLabel,z?"Sound on":"Sound off")}catch{j("Engine sound unavailable")}}),window.addEventListener("keydown",z=>{if(z.altKey||z.ctrlKey||z.metaKey)return;let K=z.target instanceof HTMLSelectElement||z.target===qe;if(K&&(z.code.startsWith("Arrow")||z.code==="Space"))return;let ne=H0[z.code];if(ne){if(z.code==="Space"&&z.target instanceof HTMLButtonElement&&(U.state!=="running"||z.target.matches(":focus-visible")))return;z.preventDefault(),m.add(z.code),(ne==="accelerate"||ne==="brake")&&U.state==="ready"&&U.play();return}z.repeat||K||(z.code==="KeyC"&&De(),z.code==="KeyR"&&Z(),z.code==="Escape"&&(Le()?(z.preventDefault(),ot()):(U.state==="running"||U.state==="paused")&&(z.preventDefault(),me())))}),window.addEventListener("keyup",z=>m.delete(z.code)),window.addEventListener("blur",()=>{Xe(),U.pause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(Xe(),U.pause(),g.update(U))});for(let z of z0){let K=z.dataset.input;z.addEventListener("pointerdown",ge=>{ge.preventDefault(),z.setPointerCapture(ge.pointerId),p.set(ge.pointerId,K),z.classList.add("held"),(K==="accelerate"||K==="brake")&&U.state==="ready"&&U.play()});let ne=ge=>{p.delete(ge.pointerId),z.classList.toggle("held",[...p.values()].includes(K))};for(let ge of["pointerup","pointercancel","lostpointercapture"])z.addEventListener(ge,ne)}new ResizeObserver(ye).observe(we.scene),i.addEventListener("webglcontextlost",z=>{z.preventDefault(),Xe(),U.pause(),g.update(U),B=!0,G0()}),i.addEventListener("webglcontextrestored",()=>{we.renderError.hidden=!0,we.start.disabled=!1,we.camera.disabled=!1,h.invalidate(),B=!1,r=!0,S=performance.now(),requestAnimationFrame(fe)});function N(z){let{car:K}=U,ne=Math.sin(K.angle),ge=-Math.cos(K.angle);if(M===0){let E=s.aspect<1.14,q=E?7.6:6.95,ie=(E?3.65:3.53)+(U.vehicle.height-1.52)*.55+$;_.set(K.x-ne*q,ie,K.z-ge*q),y.set(K.x+ne*6.7,1.03,K.z+ge*6.7)}else if(M===1){let E=U.vehicle.height-.07+$;_.set(K.x+ne*1.35,E,K.z+ge*1.35),y.set(K.x+ne*12,E-.07,K.z+ge*12)}else _.set(K.x-ne*8,19,K.z-ge*8),y.set(K.x+ne*3.5,0,K.z+ge*3.5);let Pe=(M===1?15:8)+Math.abs(K.speed)*(M===1?.95:.19),C=A||k0.matches?1:1-Math.exp(-z*Pe);s.position.lerp(_,C),T.lerp(y,C),!k0.matches&&U.impact>.01&&(s.position.y+=U.impact*.27*Math.sin(U.seconds*85),s.position.x+=U.impact*.16*Math.cos(U.seconds*67)),s.lookAt(T),A=!1}let de=Dl("fps"),te=0,ae=0;function fe(z){if(B)return;let K=bi((z-S)/1e3,0,.1);S=z;for(let ge of Object.keys(v))v[ge]=!1;for(let ge of m)v[H0[ge]]=!0;for(let ge of p.values())v[ge]=!0;let ne=U.state==="running";if(ne){let ge=Math.max(1,Math.ceil(K*75));for(let Pe=0;Pe<ge;Pe++)U.update(K/ge,v)}if(ne||(te=0,ae=0,xe(de,"FPS \u2014")),ne||r){let{car:ge}=U,Pe=Ku(U.world,ge.x,ge.z);$=Cn.lerp($,Pe,1-Math.exp(-K*10)),u.move(ge.x,ge.z,ge.angle,ge.speed,ge.steer,U.braking,ne?K:0,ge.acceleration,$),ee.forEach((E,q)=>{let ie=U.traffic[q];if(E.group.visible=ie.enabled&&Math.hypot(ge.x-ie.x,ge.z-ie.z)<125,!E.group.visible)return;let ce=U.world.expressway?ie.highwayCruise:ie.cruise;E.move(ie.x,ie.z,ie.angle,ie.speed,0,ie.speed<ce-3,ne?K:0)}),F!==U.checkpoint&&(l.show(U.target(),U.mission.bay),F=U.checkpoint);let C=U.world.coastline?o.sunsetSkyColor:o.daySkyColor;C?.image?.width&&(n.background=C),a(U,u,ee),c.update(ge.x,ge.z,U.seconds,ge.angle),N(K),h.update(ge.x,ge.z,u.group,l.group),t.render(n,s),ne&&(te?ae++:te=z,z-te>=500&&(xe(de,"FPS "+Math.round(ae*1e3/(z-te))),te=z,ae=0)),r=!1}Ce(),z>=b&&(fM(x,U),g.update(U),b=z+68),!we.banner.hidden&&z>=I&&(we.banner.hidden=!0),requestAnimationFrame(fe)}ye(),Z("drive"),pe("hatch"),requestAnimationFrame(fe)}function G0(){we.renderError.hidden=!1,we.start.disabled=!0,we.camera.disabled=!0}try{pM()}catch(i){console.error(i),G0()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
