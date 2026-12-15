const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./web-BcNqiB85.js","./purchases-ZjJSr0W4.js","./web-zHNUnKMc.js"])))=>i.map(i=>d[i]);
import{a as yu,_ as Su,N as bu,p as mn,s as zc,b as Eu,c as nf,d as sf,e as af}from"./purchases-ZjJSr0W4.js";const Gl="186",ws={ROTATE:0,DOLLY:1,PAN:2},xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rf=0,Hc=1,of=2,ir=1,lf=2,vs=3,Hi=0,cn=1,Kn=2,jn=0,js=1,Gc=2,Vc=3,Wc=4,cf=5,ms=100,hf=101,uf=102,df=103,ff=104,pf=200,mf=201,gf=202,_f=203,wu=204,Tu=205,xf=206,vf=207,Mf=208,yf=209,Sf=210,bf=211,Ef=212,wf=213,Tf=214,Po=0,Lo=1,Do=2,ia=3,Io=4,Uo=5,No=6,Fo=7,Au=0,Af=1,Rf=2,Gn=0,Ru=1,Cu=2,Pu=3,Vl=4,Lu=5,Du=6,Iu=7,Uu=300,Gi=301,Cs=302,Br=303,zr=304,yr=306,Oo=1e3,Jn=1001,ko=1002,Be=1003,Cf=1004,ba=1005,qe=1006,Hr=1007,Fi=1008,on=1009,Nu=1010,Fu=1011,sa=1012,Wl=1013,Wn=1014,Pn=1015,Dn=1016,Xl=1017,ql=1018,aa=1020,Ou=35902,ku=35899,Bu=1021,zu=1022,Ln=1023,ni=1026,Oi=1027,Yl=1028,$l=1029,Vi=1030,Zl=1031,Kl=1033,sr=33776,ar=33777,rr=33778,or=33779,Bo=35840,zo=35841,Ho=35842,Go=35843,Vo=36196,Wo=37492,Xo=37496,qo=37488,Yo=37489,dr=37490,$o=37491,Zo=37808,Ko=37809,Jo=37810,Qo=37811,jo=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,al=37818,rl=37819,ol=37820,ll=37821,cl=36492,hl=36494,ul=36495,dl=36283,fl=36284,fr=36285,pl=36286,Pf=3200,ml=0,Lf=1,gi="",tn="srgb",pr="srgb-linear",mr="linear",le="srgb",Gr=7680,Df=519,If=512,Uf=513,Nf=514,Jl=515,Ff=516,Of=517,Ql=518,kf=519,Bf=35044,Xc=35048,qc="300 es",zn=2e3,ra=2001;function zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){const i=gr("canvas");return i.style.display="block",i}const Yc={};function $c(...i){const t="THREE."+i.shift();console.log(t,...i)}function Hu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=Hu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Hu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ts(...i){const t=i.join(" ");t in Yc||(Yc[t]=!0,Ht(...i))}function Gf(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Vf={[Po]:Lo,[Do]:No,[Io]:Fo,[ia]:Uo,[Lo]:Po,[No]:Do,[Fo]:Io,[Uo]:ia};class Si{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zc=1234567;const ta=Math.PI/180,oa=180/Math.PI;function Ds(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function jl(i,t){return(i%t+t)%t}function Wf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xf(i,t,e){return i!==t?(e-i)/(t-i):0}function ea(i,t,e){return(1-e)*i+e*t}function qf(i,t,e,n){return ea(i,t,1-Math.exp(-e*n))}function Yf(i,t=1){return t-Math.abs(jl(i,t*2)-t)}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jf(i,t){return i+Math.random()*(t-i)}function Qf(i){return i*(.5-Math.random())}function jf(i){i!==void 0&&(Zc=i);let t=Zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tp(i){return i*ta}function ep(i){return i*oa}function np(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ap(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),d=r((t+n)/2),f=a((t-n)/2),h=r((t-n)/2),u=a((n-t)/2),m=r((n-t)/2);switch(s){case"XYX":i.set(o*d,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*d,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*d,o*c);break;case"XZX":i.set(o*d,l*m,l*u,o*c);break;case"YXY":i.set(l*u,o*d,l*m,o*c);break;case"ZYZ":i.set(l*m,l*u,o*d,o*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const As={DEG2RAD:ta,RAD2DEG:oa,generateUUID:Ds,clamp:Zt,euclideanModulo:jl,mapLinear:Wf,inverseLerp:Xf,lerp:ea,damp:qf,pingpong:Yf,smoothstep:$f,smootherstep:Zf,randInt:Kf,randFloat:Jf,randFloatSpread:Qf,seededRandom:jf,degToRad:tp,radToDeg:ep,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:sp,setQuaternionFromProperEuler:ap,normalize:Je,denormalize:gs};class Dt{static{Dt.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ii{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3],h=a[r+0],u=a[r+1],m=a[r+2],_=a[r+3];if(f!==_||l!==h||c!==u||d!==m){let p=l*h+c*u+d*m+f*_;p<0&&(h=-h,u=-u,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){const w=Math.acos(p),T=Math.sin(w);g=Math.sin(g*w)/T,o=Math.sin(o*w)/T,l=l*g+h*o,c=c*g+u*o,d=d*g+m*o,f=f*g+_*o}else{l=l*g+h*o,c=c*g+u*o,d=d*g+m*o,f=f*g+_*o;const w=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=w,c*=w,d*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=a[r],h=a[r+1],u=a[r+2],m=a[r+3];return t[e]=o*m+d*f+l*u-c*h,t[e+1]=l*m+d*h+c*f-o*u,t[e+2]=c*m+d*u+o*h-l*f,t[e+3]=d*m-o*f-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),f=o(a/2),h=l(n/2),u=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=h*d*f+c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f-h*u*m;break;case"YXZ":this._x=h*d*f+c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f+h*u*m;break;case"ZXY":this._x=h*d*f-c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f-h*u*m;break;case"ZYX":this._x=h*d*f-c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f+h*u*m;break;case"YZX":this._x=h*d*f+c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f-h*u*m;break;case"XZY":this._x=h*d*f-c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f+h*u*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],f=e[10],h=n+o+f;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(a-c)*u,this._z=(r-s)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(d-l)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(a+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(a-c)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(r-s)/u,this._x=(a+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-s*o,this._w=r*d-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{static{k.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),d=2*(o*e-a*s),f=2*(a*n-r*e);return this.x=e+l*c+r*f-o*d,this.y=n+l*d+o*c-a*f,this.z=s+l*f+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vr.copy(this).projectOnVector(t),this.sub(Vr)}reflect(t){return this.sub(Vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vr=new k,Kc=new ii;class Gt{static{Gt.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],f=n[7],h=n[2],u=n[5],m=n[8],_=s[0],p=s[3],g=s[6],w=s[1],T=s[4],M=s[7],b=s[2],S=s[5],A=s[8];return a[0]=r*_+o*w+l*b,a[3]=r*p+o*T+l*S,a[6]=r*g+o*M+l*A,a[1]=c*_+d*w+f*b,a[4]=c*p+d*T+f*S,a[7]=c*g+d*M+f*A,a[2]=h*_+u*w+m*b,a[5]=h*p+u*T+m*S,a[8]=h*g+u*M+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=d*r-o*c,h=o*l-d*a,u=c*a-r*l,m=e*f+n*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=f*_,t[1]=(s*c-d*n)*_,t[2]=(o*n-s*r)*_,t[3]=h*_,t[4]=(d*e-s*l)*_,t[5]=(s*a-o*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wr.makeScale(t,e)),this}rotate(t){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wr.makeRotation(-t)),this}translate(t,e){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wr=new Gt,Jc=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){const i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===le&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===le&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Ts("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Ts("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const jt=rp();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class op{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qi===void 0&&(Qi=gr("canvas")),Qi.width=t.width,Qi.height=t.height;const s=Qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ti(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lp=0;class tc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Xr(s[r].image)):a.push(Xr(s[r]))}else a=Xr(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Xr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?op.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}let cp=0;const qr=new k;class Ye extends Si{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=Jn,s=Jn,a=qe,r=Fi,o=Ln,l=on,c=Ye.DEFAULT_ANISOTROPY,d=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ds(),this.name="",this.source=new tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(qr).x}get height(){return this.source.getSize(qr).y}get depth(){return this.source.getSize(qr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oo:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oo:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Uu;Ye.DEFAULT_ANISOTROPY=1;class Se{static{Se.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],d=l[4],f=l[8],h=l[1],u=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,M=(u+1)/2,b=(g+1)/2,S=(d+h)/4,A=(f+_)/4,v=(m+p)/4;return T>M&&T>b?T<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(T),s=S/n,a=A/n):M>b?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=S/s,a=v/s):b<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(b),n=A/a,s=v/a),this.set(n,s,a,e),this}let w=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(h-d)*(h-d));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(f-_)/w,this.z=(h-d)/w,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hp extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},a=new Ye(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new tc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends hp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gu extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class up extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class he{static{he.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,c,d,f,h,u,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,d,f,h,u,m,_,p)}set(t,e,n,s,a,r,o,l,c,d,f,h,u,m,_,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=f,g[14]=h,g[3]=u,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),a=1/ji.setFromMatrixColumn(t,1).length(),r=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const h=r*d,u=r*f,m=o*d,_=o*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=m+u*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*d,u=l*f,m=c*d,_=c*f;e[0]=h+_*o,e[4]=m*o-u,e[8]=r*c,e[1]=r*f,e[5]=r*d,e[9]=-o,e[2]=u*o-m,e[6]=_+h*o,e[10]=r*l}else if(t.order==="ZXY"){const h=l*d,u=l*f,m=c*d,_=c*f;e[0]=h-_*o,e[4]=-r*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*d,e[9]=_-h*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const h=r*d,u=r*f,m=o*d,_=o*f;e[0]=l*d,e[4]=m*c-u,e[8]=h*c+_,e[1]=l*f,e[5]=_*c+h,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,u=r*c,m=o*l,_=o*c;e[0]=l*d,e[4]=_-h*f,e[8]=m*f+u,e[1]=f,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=u*f+m,e[10]=h-_*f}else if(t.order==="XZY"){const h=r*l,u=r*c,m=o*l,_=o*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=h*f+_,e[5]=r*d,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*d,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,fp)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),oi.crossVectors(n,un),oi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),oi.crossVectors(n,un)),oi.normalize(),Ea.crossVectors(un,oi),s[0]=oi.x,s[4]=Ea.x,s[8]=un.x,s[1]=oi.y,s[5]=Ea.y,s[9]=un.y,s[2]=oi.z,s[6]=Ea.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],f=n[5],h=n[9],u=n[13],m=n[2],_=n[6],p=n[10],g=n[14],w=n[3],T=n[7],M=n[11],b=n[15],S=s[0],A=s[4],v=s[8],E=s[12],R=s[1],D=s[5],P=s[9],U=s[13],L=s[2],H=s[6],J=s[10],$=s[14],B=s[3],O=s[7],W=s[11],G=s[15];return a[0]=r*S+o*R+l*L+c*B,a[4]=r*A+o*D+l*H+c*O,a[8]=r*v+o*P+l*J+c*W,a[12]=r*E+o*U+l*$+c*G,a[1]=d*S+f*R+h*L+u*B,a[5]=d*A+f*D+h*H+u*O,a[9]=d*v+f*P+h*J+u*W,a[13]=d*E+f*U+h*$+u*G,a[2]=m*S+_*R+p*L+g*B,a[6]=m*A+_*D+p*H+g*O,a[10]=m*v+_*P+p*J+g*W,a[14]=m*E+_*U+p*$+g*G,a[3]=w*S+T*R+M*L+b*B,a[7]=w*A+T*D+M*H+b*O,a[11]=w*v+T*P+M*J+b*W,a[15]=w*E+T*U+M*$+b*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],f=t[6],h=t[10],u=t[14],m=t[3],_=t[7],p=t[11],g=t[15],w=l*u-c*h,T=o*u-c*f,M=o*h-l*f,b=r*u-c*d,S=r*h-l*d,A=r*f-o*d;return e*(_*w-p*T+g*M)-n*(m*w-p*b+g*S)+s*(m*T-_*b+g*A)-a*(m*M-_*S+p*A)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(r*d-o*c)-n*(a*d-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=t[9],h=t[10],u=t[11],m=t[12],_=t[13],p=t[14],g=t[15],w=e*o-n*r,T=e*l-s*r,M=e*c-a*r,b=n*l-s*o,S=n*c-a*o,A=s*c-a*l,v=d*_-f*m,E=d*p-h*m,R=d*g-u*m,D=f*p-h*_,P=f*g-u*_,U=h*g-u*p,L=w*U-T*P+M*D+b*R-S*E+A*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/L;return t[0]=(o*U-l*P+c*D)*H,t[1]=(s*P-n*U-a*D)*H,t[2]=(_*A-p*S+g*b)*H,t[3]=(h*S-f*A-u*b)*H,t[4]=(l*R-r*U-c*E)*H,t[5]=(e*U-s*R+a*E)*H,t[6]=(p*M-m*A-g*T)*H,t[7]=(d*A-h*M+u*T)*H,t[8]=(r*P-o*R+c*v)*H,t[9]=(n*R-e*P-a*v)*H,t[10]=(m*S-_*M+g*w)*H,t[11]=(f*M-d*S-u*w)*H,t[12]=(o*E-r*D-l*v)*H,t[13]=(e*D-n*E+s*v)*H,t[14]=(_*T-m*b-p*w)*H,t[15]=(d*b-f*T+h*w)*H,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,f=o+o,h=a*c,u=a*d,m=a*f,_=r*d,p=r*f,g=o*f,w=l*c,T=l*d,M=l*f,b=n.x,S=n.y,A=n.z;return s[0]=(1-(_+g))*b,s[1]=(u+M)*b,s[2]=(m-T)*b,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(h+g))*S,s[6]=(p+w)*S,s[7]=0,s[8]=(m+T)*A,s[9]=(p-w)*A,s[10]=(1-(h+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=ji.set(s[0],s[1],s[2]).length();const o=ji.set(s[4],s[5],s[6]).length(),l=ji.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Tn.copy(this);const c=1/r,d=1/o,f=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=d,Tn.elements[5]*=d,Tn.elements[6]*=d,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=zn,l=!1){const c=this.elements,d=2*a/(e-t),f=2*a/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let m,_;if(l)m=a/(r-a),_=r*a/(r-a);else if(o===zn)m=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===ra)m=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=zn,l=!1){const c=this.elements,d=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s);let m,_;if(l)m=1/(r-a),_=r/(r-a);else if(o===zn)m=-2/(r-a),_=-(r+a)/(r-a);else if(o===ra)m=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ji=new k,Tn=new he,dp=new k(0,0,0),fp=new k(1,1,1),oi=new k,Ea=new k,un=new k,jc=new he,th=new ii;class Wi{constructor(t=0,e=0,n=0,s=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pp=0;const eh=new k,ts=new ii,Xn=new he,wa=new k,Fs=new k,mp=new k,gp=new ii,nh=new k(1,0,0),ih=new k(0,1,0),sh=new k(0,0,1),ah={type:"added"},_p={type:"removed"},es={type:"childadded",child:null},Yr={type:"childremoved",child:null};class $e extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new k,e=new Wi,n=new ii,s=new k(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Gt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Fs,wa,this.up):Xn.lookAt(wa,Fs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Xn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),es.child=t,this.dispatchEvent(es),es.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),f=r(t.shapes),h=r(t.skeletons),u=r(t.animations),m=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}$e.DEFAULT_UP=new k(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ta extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xp={type:"move"};class $r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ta;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Zr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=jl(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Zr(r,a,t+1/3),this.g=Zr(r,a,t),this.b=Zr(r,a,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(a){a!==void 0&&parseFloat(a)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return jt.workingToColorSpace(We.copy(this),t),Math.round(Zt(We.r*255,0,255))*65536+Math.round(Zt(We.g*255,0,255))*256+Math.round(Zt(We.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(We.copy(this),e);const n=We.r,s=We.g,a=We.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=d<=.5?f/(r+o):f/(2-r-o),r){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=tn){jt.workingToColorSpace(We.copy(this),t);const e=We.r,n=We.g,s=We.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Aa);const n=ea(li.h,Aa.h,e),s=ea(li.s,Aa.s,e),a=ea(li.l,Aa.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new $t;$t.NAMES=Vu;class gl extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const An=new k,qn=new k,Kr=new k,Yn=new k,ns=new k,is=new k,rh=new k,Jr=new k,Qr=new k,jr=new k,to=new Se,eo=new Se,no=new Se;class Cn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){An.subVectors(s,e),qn.subVectors(n,e),Kr.subVectors(t,e);const r=An.dot(An),o=An.dot(qn),l=An.dot(Kr),c=qn.dot(qn),d=qn.dot(Kr),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const h=1/f,u=(c*l-o*d)*h,m=(r*d-o*l)*h;return a.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Yn.x),l.addScaledVector(r,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(t,e),eo.fromBufferAttribute(t,n),no.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(to,a.x),r.addScaledVector(eo,a.y),r.addScaledVector(no,a.z),r}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),qn.subVectors(t,e),An.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),An.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;ns.subVectors(s,n),is.subVectors(a,n),Jr.subVectors(t,n);const l=ns.dot(Jr),c=is.dot(Jr);if(l<=0&&c<=0)return e.copy(n);Qr.subVectors(t,s);const d=ns.dot(Qr),f=is.dot(Qr);if(d>=0&&f<=d)return e.copy(s);const h=l*f-d*c;if(h<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(ns,r);jr.subVectors(t,a);const u=ns.dot(jr),m=is.dot(jr);if(m>=0&&u<=m)return e.copy(a);const _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(is,o);const p=d*m-u*f;if(p<=0&&f-d>=0&&u-m>=0)return rh.subVectors(a,s),o=(f-d)/(f-d+(u-m)),e.copy(s).addScaledVector(rh,o);const g=1/(p+_+h);return r=_*g,o=h*g,e.copy(n).addScaledVector(ns,r).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class qi{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Rn):Rn.fromBufferAttribute(a,r),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),Ca.subVectors(this.max,Os),ss.subVectors(t.a,Os),as.subVectors(t.b,Os),rs.subVectors(t.c,Os),ci.subVectors(as,ss),hi.subVectors(rs,as),Ei.subVectors(ss,rs);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ei.z,Ei.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ei.z,0,-Ei.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ei.y,Ei.x,0];return!io(e,ss,as,rs,Ca)||(e=[1,0,0,0,1,0,0,0,1],!io(e,ss,as,rs,Ca))?!1:(Pa.crossVectors(ci,hi),e=[Pa.x,Pa.y,Pa.z],io(e,ss,as,rs,Ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const $n=[new k,new k,new k,new k,new k,new k,new k,new k],Rn=new k,Ra=new qi,ss=new k,as=new k,rs=new k,ci=new k,hi=new k,Ei=new k,Os=new k,Ca=new k,Pa=new k,wi=new k;function io(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){wi.fromArray(i,a);const o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),d=n.dot(wi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Ce=new k,La=new Dt;let vp=0;class _n extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),a=Je(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Wu extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xu extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class en extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Mp=new qi,ks=new k,so=new k;class ma{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);const e=ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(so)),this.expandByPoint(ks.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let yp=0;const vn=new he,ao=new $e,os=new k,dn=new qi,Bs=new qi,Oe=new k;class En extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?Xu:Wu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Gt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return ao.lookAt(t),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new en(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];dn.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ma);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(dn.min,Bs.min),dn.expandByPoint(Oe),Oe.addVectors(dn.max,Bs.max),dn.expandByPoint(Oe)):(dn.expandByPoint(Bs.min),dn.expandByPoint(Bs.max))}dn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Oe.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Oe.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),Oe.add(os)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new k,l[v]=new k;const c=new k,d=new k,f=new k,h=new Dt,u=new Dt,m=new Dt,_=new k,p=new k;function g(v,E,R){c.fromBufferAttribute(n,v),d.fromBufferAttribute(n,E),f.fromBufferAttribute(n,R),h.fromBufferAttribute(a,v),u.fromBufferAttribute(a,E),m.fromBufferAttribute(a,R),d.sub(c),f.sub(c),u.sub(h),m.sub(h);const D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(D),p.copy(f).multiplyScalar(u.x).addScaledVector(d,-m.x).multiplyScalar(D),o[v].add(_),o[E].add(_),o[R].add(_),l[v].add(p),l[E].add(p),l[R].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let v=0,E=w.length;v<E;++v){const R=w[v],D=R.start,P=R.count;for(let U=D,L=D+P;U<L;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const T=new k,M=new k,b=new k,S=new k;function A(v){b.fromBufferAttribute(s,v),S.copy(b);const E=o[v];T.copy(E),T.sub(b.multiplyScalar(b.dot(E))).normalize(),M.crossVectors(S,E);const D=M.dot(l[v])<0?-1:1;r.setXYZW(v,T.x,T.y,T.z,D)}for(let v=0,E=w.length;v<E;++v){const R=w[v],D=R.start,P=R.count;for(let U=D,L=D+P;U<L;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const s=new k,a=new k,r=new k,o=new k,l=new k,c=new k,d=new k,f=new k;if(t)for(let h=0,u=t.count;h<u;h+=3){const m=t.getX(h+0),_=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,f=o.normalized,h=new c.constructor(l.length*d);let u=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*d;for(let g=0;g<d;g++)h[m++]=c[u++]}return new _n(h,d,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new En,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,f=c.length;d<f;d++){const h=c[d],u=t(h,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){const u=c[f];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],f=a[c];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ro=new k,Sp=new k,bp=new Gt;class kn{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ro.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(ro),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Ep=0;class Is extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=js,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Tu,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Zn=new k,oo=new k,Da=new k,Ia=new k;class nc{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oo.copy(t).add(e).multiplyScalar(.5),Da.copy(e).sub(t).normalize(),Ia.copy(this.origin).sub(oo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Da),o=Ia.dot(this.direction),l=-Ia.dot(Da),c=Ia.lengthSq(),d=Math.abs(1-r*r);let f,h,u,m;if(d>0)if(f=r*l-o,h=r*o-l,m=a*d,f>=0)if(h>=-m)if(h<=m){const _=1/d;f*=_,h*=_,u=f*(f+r*h+2*o)+h*(r*f+h+2*l)+c}else h=a,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*l)+c;else h=-a,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-r*a+o)),h=f>0?-a:Math.min(Math.max(-a,-l),a),u=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-a,-l),a),u=h*(h+2*l)+c):(f=Math.max(0,-(r*a+o)),h=f>0?a:Math.min(Math.max(-a,-l),a),u=-f*f+h*(h+2*l)+c);else h=r>0?-a:a,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oo).addScaledVector(Da,h),u}intersectSphere(t,e){if(t.radius<0)return null;Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(a=(t.min.y-h.y)*d,r=(t.max.y-h.y)*d):(a=(t.max.y-h.y)*d,r=(t.min.y-h.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=t.x-r.x,h=t.y-r.y,u=t.z-r.z,m=e.x-r.x,_=e.y-r.y,p=e.z-r.z,g=n.x-r.x,w=n.y-r.y,T=n.z-r.z,M=Math.abs(l),b=Math.abs(c),S=Math.abs(d);let A,v,E,R,D,P,U,L,H,J,$,B;if(M>=b&&M>=S?(E=l,P=f,H=m,B=g,l>=0?(A=c,v=d,R=h,D=u,U=_,L=p,J=w,$=T):(A=d,v=c,R=u,D=h,U=p,L=_,J=T,$=w)):b>=S?(E=c,P=h,H=_,B=w,c>=0?(A=d,v=l,R=u,D=f,U=p,L=m,J=T,$=g):(A=l,v=d,R=f,D=u,U=m,L=p,J=g,$=T)):(E=d,P=u,H=p,B=T,d>=0?(A=l,v=c,R=f,D=h,U=m,L=_,J=g,$=w):(A=c,v=l,R=h,D=f,U=_,L=m,J=w,$=g)),E===0)return null;const O=A/E,W=v/E,G=1/E,ot=R-O*P,lt=D-W*P,At=U-O*H,Rt=L-W*H,Lt=J-O*B,K=$-W*B,j=Lt*Rt-K*At,ht=ot*K-lt*Lt,Ft=At*lt-Rt*ot;if(s){if(j<0||ht<0||Ft<0)return null}else if((j<0||ht<0||Ft<0)&&(j>0||ht>0||Ft>0))return null;const ut=j+ht+Ft;if(ut===0)return null;const zt=G*(j*P+ht*H+Ft*B);return(ut>0?zt<0:zt>0)?null:this.at(zt/ut,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sr extends Is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const oh=new he,Ti=new nc,Ua=new ma,lh=new k,Na=new k,Fa=new k,Oa=new k,lo=new k,ka=new k,ch=new k,Ba=new k;class Ie extends $e{constructor(t=new En,e=new Sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){ka.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],f=a[l];d!==0&&(lo.fromBufferAttribute(f,t),r?ka.addScaledVector(lo,d):ka.addScaledVector(lo.sub(e),d))}e.add(ka)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(a),Ti.copy(t.ray).recast(t.near),!(Ua.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Ua,lh)===null||Ti.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(oh.copy(a).invert(),Ti.copy(t.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,h=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,_=h.length;m<_;m++){const p=h[m],g=r[p.materialIndex],w=Math.max(p.start,u.start),T=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=w,b=T;M<b;M+=3){const S=o.getX(M),A=o.getX(M+1),v=o.getX(M+2);s=za(this,g,t,n,c,d,f,S,A,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){const w=o.getX(p),T=o.getX(p+1),M=o.getX(p+2);s=za(this,r,t,n,c,d,f,w,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=h.length;m<_;m++){const p=h[m],g=r[p.materialIndex],w=Math.max(p.start,u.start),T=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let M=w,b=T;M<b;M+=3){const S=M,A=M+1,v=M+2;s=za(this,g,t,n,c,d,f,S,A,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){const w=p,T=p+1,M=p+2;s=za(this,r,t,n,c,d,f,w,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function wp(i,t,e,n,s,a,r,o){let l;if(t.side===cn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Hi,o),l===null)return null;Ba.copy(o),Ba.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ba);return c<e.near||c>e.far?null:{distance:c,point:Ba.clone(),object:i}}function za(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,Na),i.getVertexPosition(l,Fa),i.getVertexPosition(c,Oa);const d=wp(i,t,e,n,Na,Fa,Oa,ch);if(d){const f=new k;Cn.getBarycoord(ch,Na,Fa,Oa,f),s&&(d.uv=Cn.getInterpolatedAttribute(s,o,l,c,f,new Dt)),a&&(d.uv1=Cn.getInterpolatedAttribute(a,o,l,c,f,new Dt)),r&&(d.normal=Cn.getInterpolatedAttribute(r,o,l,c,f,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new k,materialIndex:0};Cn.getNormal(Na,Fa,Oa,h.normal),d.face=h,d.barycoord=f}return d}class qu extends Ye{constructor(t=null,e=1,n=1,s,a,r,o,l,c=Be,d=Be,f,h){super(null,r,o,l,c,d,s,a,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hh extends _n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new he,uh=new he,Ha=[],dh=new qi,Tp=new he,zs=new Ie,Hs=new ma;class Ap extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),dh.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(dh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ma),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Hs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ls),uh.multiplyMatrices(n,ls),zs.matrixWorld=uh,zs.raycast(t,Ha);for(let r=0,o=Ha.length;r<o;r++){const l=Ha[r];l.instanceId=a,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qu(new Float32Array(s*this.count),s,this.count,Yl,Pn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ai=new ma,Rp=new Dt(.5,.5),Ga=new k;class ic{constructor(t=new kn,e=new kn,n=new kn,s=new kn,a=new kn,r=new kn){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],f=a[5],h=a[6],u=a[7],m=a[8],_=a[9],p=a[10],g=a[11],w=a[12],T=a[13],M=a[14],b=a[15];if(s[0].setComponents(c-r,u-d,g-m,b-w).normalize(),s[1].setComponents(c+r,u+d,g+m,b+w).normalize(),s[2].setComponents(c+o,u+f,g+_,b+T).normalize(),s[3].setComponents(c-o,u-f,g-_,b-T).normalize(),n)s[4].setComponents(l,h,p,M).normalize(),s[5].setComponents(c-l,u-h,g-p,b-M).normalize();else if(s[4].setComponents(c-l,u-h,g-p,b-M).normalize(),e===zn)s[5].setComponents(c+l,u+h,g+p,b+M).normalize();else if(e===ra)s[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);const e=Rp.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yu extends Ye{constructor(t=[],e=Gi,n,s,a,r,o,l,c,d){super(t,e,n,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $u extends Ye{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class la extends Ye{constructor(t,e,n=Wn,s,a,r,o=Be,l=Be,c,d=ni,f=1){if(d!==ni&&d!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Cp extends la{constructor(t,e=Wn,n=Gi,s,a,r=Be,o=Be,l,c=ni){const d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,s,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Zu extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ga extends En{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],f=[];let h=0,u=0;m("z","y","x",-1,-1,n,e,t,r,a,0),m("z","y","x",1,-1,n,e,-t,r,a,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,a,4),m("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(d,3)),this.setAttribute("uv",new en(f,2));function m(_,p,g,w,T,M,b,S,A,v,E){const R=M/A,D=b/v,P=M/2,U=b/2,L=S/2,H=A+1,J=v+1;let $=0,B=0;const O=new k;for(let W=0;W<J;W++){const G=W*D-U;for(let ot=0;ot<H;ot++){const lt=ot*R-P;O[_]=lt*w,O[p]=G*T,O[g]=L,c.push(O.x,O.y,O.z),O[_]=0,O[p]=0,O[g]=S>0?1:-1,d.push(O.x,O.y,O.z),f.push(ot/A),f.push(1-W/v),$+=1}}for(let W=0;W<v;W++)for(let G=0;G<A;G++){const ot=h+G+H*W,lt=h+G+H*(W+1),At=h+(G+1)+H*(W+1),Rt=h+(G+1)+H*W;l.push(ot,lt,Rt),l.push(lt,At,Rt),B+=6}o.addGroup(u,B,E),u+=B,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class sc extends En{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new k,d=new Dt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[h]/t+1)/2,d.y=(r[h+1]/t+1)/2,l.push(d.x,d.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new en(r,3)),this.setAttribute("normal",new en(o,3)),this.setAttribute("uv",new en(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vn extends En{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,f=t/o,h=e/l,u=[],m=[],_=[],p=[];for(let g=0;g<d;g++){const w=g*h-r;for(let T=0;T<c;T++){const M=T*f-a;m.push(M,-w,0),_.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){const T=w+c*g,M=w+c*(g+1),b=w+1+c*(g+1),S=w+1+c*g;u.push(T,M,S),u.push(M,b,S)}this.setIndex(u),this.setAttribute("position",new en(m,3)),this.setAttribute("normal",new en(_,3)),this.setAttribute("uv",new en(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ac extends En{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],f=new k,h=new k,u=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){const w=[],T=g/n,M=r+T*o,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b);let A=0;g===0&&r===0?A=.5/e:g===n&&l===Math.PI&&(A=-.5/e);for(let v=0;v<=e;v++){const E=v/e,R=s+E*a;f.x=-S*Math.cos(R),f.y=b,f.z=S*Math.sin(R),m.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),p.push(E+A,1-T),w.push(c++)}d.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){const T=d[g][w+1],M=d[g][w],b=d[g+1][w],S=d[g+1][w+1];(g!==0||r>0)&&u.push(T,M,S),(g!==n-1||l<Math.PI)&&u.push(M,b,S)}this.setIndex(u),this.setAttribute("position",new en(m,3)),this.setAttribute("normal",new en(_,3)),this.setAttribute("uv",new en(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pp extends Is{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $t(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Ps(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(fh(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fh(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){const t={};for(let e=0;e<i.length;e++){const n=Ps(i[e]);for(const s in n)t[s]=n[s]}return t}function fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ku(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Dp={clone:Ps,merge:Qe};var Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends Is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Np extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fp extends Is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Op extends Is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class kp extends Is{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new $t(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bp extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const co=new he,ph=new k,mh=new k;class zp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(ph),mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(co,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===ra||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Va=new k,Wa=new ii,Nn=new k;class Ju extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Wa,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,Nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Va,Wa,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ui=new k,gh=new Dt,_h=new Dt;class pn extends Ju{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,gh,_h),e.subVectors(_h,gh)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class br extends Ju{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hp extends zp{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gp extends Bp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Hp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const cs=-90,hs=1;class Vp extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(cs,hs,t,e);s.layers=this.layers,this.add(s);const a=new pn(cs,hs,t,e);a.layers=this.layers,this.add(a);const r=new pn(cs,hs,t,e);r.layers=this.layers,this.add(r);const o=new pn(cs,hs,t,e);o.layers=this.layers,this.add(o);const l=new pn(cs,hs,t,e);l.layers=this.layers,this.add(l);const c=new pn(cs,hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,h,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Wp extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const xh=new he;class Xp{constructor(t,e,n=0,s=1/0){this.ray=new nc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ec,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(t,e=!0,n=[]){return _l(t,this,n,e),n.sort(vh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)_l(t[s],this,n,e);return n.sort(vh),n}}function vh(i,t){return i.distance-t.distance}function _l(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)_l(a[r],t,e,!0)}}class xl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Qu{static{Qu.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}}class qp extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Mh(i,t,e,n){const s=Yp(n);switch(e){case Bu:return i*t;case Yl:return i*t/s.components*s.byteLength;case $l:return i*t/s.components*s.byteLength;case Vi:return i*t*2/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case zu:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Kl:return i*t*4/s.components*s.byteLength;case sr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:case Go:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Wo:case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case dr:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cl:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fr:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yp(i){switch(i){case on:case Nu:return{byteLength:1,components:1};case sa:case Fu:case Dn:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Wn:case Wl:case Pn:return{byteLength:4,components:1};case Ou:case ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gl}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gl);function ju(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function $p(i){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const d=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,d);else{f.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<f.length;u++){const m=f[h],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,f[h]=_)}f.length=h+1;for(let u=0,m=f.length;u<m;u++){const _=f[u];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Hm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ym=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$m=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,U0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_g=`#define PHONG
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
}`,xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,vg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,yg=`#define TOON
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
}`,Sg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,bg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Zp,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:Qp,alphatest_fragment:jp,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:am,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:_m,common:xm,cube_uv_reflection_fragment:vm,defaultnormal_vertex:Mm,displacementmap_pars_vertex:ym,displacementmap_vertex:Sm,emissivemap_fragment:bm,emissivemap_pars_fragment:Em,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:Lm,fog_vertex:Dm,fog_pars_vertex:Im,fog_fragment:Um,fog_pars_fragment:Nm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:km,lights_lambert_pars_fragment:Bm,lights_pars_begin:zm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Vm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:$m,lights_fragment_maps:Zm,lights_fragment_end:Km,lightprobes_pars_fragment:Jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:a0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:o0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:_0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:S0,opaque_fragment:b0,packing:E0,premultiplied_alpha_fragment:w0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:D0,shadowmap_vertex:I0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:k0,specularmap_fragment:B0,specularmap_pars_fragment:z0,tonemapping_fragment:H0,tonemapping_pars_fragment:G0,transmission_fragment:V0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:$0,background_vert:Z0,background_frag:K0,backgroundCube_vert:J0,backgroundCube_frag:Q0,cube_vert:j0,cube_frag:tg,depth_vert:eg,depth_frag:ng,distance_vert:ig,distance_frag:sg,equirect_vert:ag,equirect_frag:rg,linedashed_vert:og,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:_g,meshphong_frag:xg,meshphysical_vert:vg,meshphysical_frag:Mg,meshtoon_vert:yg,meshtoon_frag:Sg,points_vert:bg,points_frag:Eg,shadow_vert:wg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Rg},vt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Bn={basic:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Qe([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Qe([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Qe([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Qe([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Qe([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Qe([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Qe([vt.common,vt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Qe([vt.lights,vt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Bn.physical={uniforms:Qe([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Xa={r:0,b:0,g:0},Cg=new he,td=new Gt;td.set(-1,0,0,0,1,0,0,0,1);function Pg(i,t,e,n,s,a){const r=new $t(0);let o=s===!0?0:1,l,c,d=null,f=0,h=null;function u(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){const M=w.backgroundBlurriness>0;T=t.get(T,M)}return T}function m(w){let T=!1;const M=u(w);M===null?p(r,o):M&&M.isColor&&(p(M,1),T=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,T){const M=u(T);M&&(M.isCubeTexture||M.mapping===yr)?(c===void 0&&(c=new Ie(new ga(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Ps(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=jt.getTransfer(M.colorSpace)!==le,(d!==M||f!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ie(new Vn(2,2),new nn({name:"BackgroundMaterial",uniforms:Ps(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=jt.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,T){w.getRGB(Xa,Ku(i)),e.buffers.color.setClear(Xa.r,Xa.g,Xa.b,T,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,T=1){r.set(w),o=T,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,p(r,o)},render:m,addToRenderList:_,dispose:g}}function Lg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let a=s,r=!1;function o(D,P,U,L,H){let J=!1;const $=f(D,L,U,P);a!==$&&(a=$,c(a.object)),J=u(D,L,U,H),J&&m(D,L,U,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,M(D,P,U,L),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function f(D,P,U,L){const H=L.wireframe===!0;let J=n[P.id];J===void 0&&(J={},n[P.id]=J);const $=D.isInstancedMesh===!0?D.id:0;let B=J[$];B===void 0&&(B={},J[$]=B);let O=B[U.id];O===void 0&&(O={},B[U.id]=O);let W=O[H];return W===void 0&&(W=h(l()),O[H]=W),W}function h(D){const P=[],U=[],L=[];for(let H=0;H<e;H++)P[H]=0,U[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:L,object:D,attributes:{},index:null}}function u(D,P,U,L){const H=a.attributes,J=P.attributes;let $=0;const B=U.getAttributes();for(const O in B)if(B[O].location>=0){const G=H[O];let ot=J[O];if(ot===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(ot=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(ot=D.instanceColor)),G===void 0||G.attribute!==ot||ot&&G.data!==ot.data)return!0;$++}return a.attributesNum!==$||a.index!==L}function m(D,P,U,L){const H={},J=P.attributes;let $=0;const B=U.getAttributes();for(const O in B)if(B[O].location>=0){let G=J[O];G===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(G=D.instanceColor));const ot={};ot.attribute=G,G&&G.data&&(ot.data=G.data),H[O]=ot,$++}a.attributes=H,a.attributesNum=$,a.index=L}function _(){const D=a.newAttributes;for(let P=0,U=D.length;P<U;P++)D[P]=0}function p(D){g(D,0)}function g(D,P){const U=a.newAttributes,L=a.enabledAttributes,H=a.attributeDivisors;U[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),H[D]!==P&&(i.vertexAttribDivisor(D,P),H[D]=P)}function w(){const D=a.newAttributes,P=a.enabledAttributes;for(let U=0,L=P.length;U<L;U++)P[U]!==D[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function T(D,P,U,L,H,J,$){$===!0?i.vertexAttribIPointer(D,P,U,H,J):i.vertexAttribPointer(D,P,U,L,H,J)}function M(D,P,U,L){_();const H=L.attributes,J=U.getAttributes(),$=P.defaultAttributeValues;for(const B in J){const O=J[B];if(O.location>=0){let W=H[B];if(W===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){const G=W.normalized,ot=W.itemSize,lt=t.get(W);if(lt===void 0)continue;const At=lt.buffer,Rt=lt.type,Lt=lt.bytesPerElement,K=Rt===i.INT||Rt===i.UNSIGNED_INT||W.gpuType===Wl;if(W.isInterleavedBufferAttribute){const j=W.data,ht=j.stride,Ft=W.offset;if(j.isInstancedInterleavedBuffer){for(let ut=0;ut<O.locationSize;ut++)g(O.location+ut,j.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ut=0;ut<O.locationSize;ut++)p(O.location+ut);i.bindBuffer(i.ARRAY_BUFFER,At);for(let ut=0;ut<O.locationSize;ut++)T(O.location+ut,ot/O.locationSize,Rt,G,ht*Lt,(Ft+ot/O.locationSize*ut)*Lt,K)}else{if(W.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)g(O.location+j,W.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let j=0;j<O.locationSize;j++)p(O.location+j);i.bindBuffer(i.ARRAY_BUFFER,At);for(let j=0;j<O.locationSize;j++)T(O.location+j,ot/O.locationSize,Rt,G,ot*Lt,ot/O.locationSize*j*Lt,K)}}else if($!==void 0){const G=$[B];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(O.location,G);break;case 3:i.vertexAttrib3fv(O.location,G);break;case 4:i.vertexAttrib4fv(O.location,G);break;default:i.vertexAttrib1fv(O.location,G)}}}}w()}function b(){E();for(const D in n){const P=n[D];for(const U in P){const L=P[U];for(const H in L){const J=L[H];for(const $ in J)d(J[$].object),delete J[$];delete L[H]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;const P=n[D.id];for(const U in P){const L=P[U];for(const H in L){const J=L[H];for(const $ in J)d(J[$].object),delete J[$];delete L[H]}}delete n[D.id]}function A(D){for(const P in n){const U=n[P];for(const L in U){const H=U[L];if(H[D.id]===void 0)continue;const J=H[D.id];for(const $ in J)d(J[$].object),delete J[$];delete H[D.id]}}}function v(D){for(const P in n){const U=n[P],L=D.isInstancedMesh===!0?D.id:0,H=U[L];if(H!==void 0){for(const J in H){const $=H[J];for(const B in $)d($[B].object),delete $[B];delete H[J]}delete U[L],Object.keys(U).length===0&&delete n[P]}}}function E(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:w}}function Dg(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let u=0;u<d;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Ig(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==Ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const v=A===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==on&&A!==Pn&&!v&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(Ht("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:M,maxSamples:b,samples:S}}function Ug(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new kn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const u=f.length!==0||h||n!==0||s;return s=h,n=f.length,u},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,u){const m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||a&&!p)a?d(null):c();else{const w=a?0:n,T=w*4;let M=g.clippingState||null;l.value=M,M=d(m,h,T,u);for(let b=0;b!==T;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,u,m){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=u+_*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,M=u;T!==_;++T,M+=4)r.copy(f[T]).applyMatrix4(w,o),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const Ms=4,Ng=6,Fg=20,Og=256,Gs=new br,yh=new $t;let ho=null,uo=0,fo=0,po=!1;const kg=new k,Ri=new k;class Sh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=kg}=a;ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,uo,fo),this._renderer.xr.enabled=po,t.scissorTest=!1,us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:Dn,format:Ln,colorSpace:pr,depthBuffer:!1},s=bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Bg(a)),this._blurMaterial=Hg(a,t,e),this._ggxMaterial=zg(a,t,e)}return s}_compileMaterial(t){const e=new Ie(new En,t);this._renderer.compile(e,Gs)}_sceneToCubeUV(t,e,n,s,a){const l=new pn(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(yh),f.toneMapping=Gn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ie(new ga,new Sr({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let g=!1;const w=t.background;w?w.isColor&&(p.color.copy(w),t.background=null,g=!0):(p.color.copy(yh),g=!0);for(let T=0;T<6;T++){const M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[T],a.y,a.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[T],a.z)):(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[T]));const b=this._cubeSize;us(s,M*b,T>2?b:0,b,b),f.setRenderTarget(s),g&&f.render(_,l),f.render(t,l)}f.toneMapping=u,f.autoClear=h,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Gi||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;us(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Gs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-d*d),h=c*1.25,u=f*h,{_lodMax:m}=this,_=this._sizeLods[n],p=3*_*(n>m-Ms?n-m+Ms:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=m-e,us(a,p,g,3*_,2*_),s.setRenderTarget(a),s.render(o,Gs),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=m-n,us(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(o,Gs)}_blur(t,e,n,s){const a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,n,r),this._blurPass(a,t,n,n,r)}_blurPass(t,e,n,s,a){const r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;const d=this._sizeLods[s],f=3*d*(s>this._lodMax-Ms?s-this._lodMax+Ms:0),h=4*(this._cubeSize-d);us(e,f,h,3*d,2*d),r.setRenderTarget(e),r.render(l,Gs)}}function Bg(i){const t=[],e=[];let n=i;const s=i-Ms+1+Ng;for(let a=0;a<s;a++){const r=Math.pow(2,n);t.push(r);const o=1/(r-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,h=6,u=3,m=new Float32Array(u*h*f),_=new Float32Array(u*h*f);for(let g=0;g<f;g++){const w=g%3*2/3-1,T=g>2?0:-1,M=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];m.set(M,u*h*g);for(let b=0;b<h;b++){const S=d[b*2]*2-1,A=d[b*2+1]*2-1;g===0?Ri.set(1,A,S):g===1?Ri.set(-S,1,-A):g===2?Ri.set(-S,A,1):g===3?Ri.set(-1,A,-S):g===4?Ri.set(-S,-1,A):Ri.set(S,A,-1),Ri.toArray(_,(g*h+b)*u)}}const p=new En;p.setAttribute("position",new _n(m,u)),p.setAttribute("outputDirection",new _n(_,u)),e.push(new Ie(p,null)),n>Ms&&n--}return{lodMeshes:e,sizeLods:t}}function bh(i,t,e){const n=new gn(i,t,e);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function us(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zg(i,t,e){return new nn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Og,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Er(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Hg(i,t,e){return new nn({name:"SphericalGaussianBlur",defines:{SAMPLES:Fg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Er(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Eh(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Er(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function wh(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Er(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Er(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class ed extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ga(5,5,5),a=new nn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:jn});a.uniforms.tEquirect.value=e;const r=new Ie(s,a),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=qe),new Vp(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}function Gg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?r(h):a(h)}function a(h){if(h&&h.isTexture){const u=h.mapping;if(u===Br||u===zr)if(t.has(h)){const m=t.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const _=new ed(m.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture){const u=h.mapping,m=u===Br||u===zr,_=u===Gi||u===Cs;if(m||_){let p=e.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Sh(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const w=h.image;return m&&w&&w.height>0||_&&w&&l(w)?(n===null&&(n=new Sh(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function o(h,u){return u===Br?h.mapping=Gi:u===zr&&(h.mapping=Cs),h}function l(h){let u=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&u++;return u===m}function c(h){const u=h.target;u.removeEventListener("dispose",c);const m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function d(h){const u=h.target;u.removeEventListener("dispose",d);const m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Vg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ts("WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){const s={},a=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",r),delete s[h.id];const u=a.get(h);u&&(t.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const u in h)t.update(h[u],i.ARRAY_BUFFER)}function c(f){const h=[],u=f.index,m=f.attributes.position;let _=0;if(m===void 0)return;if(u!==null){const w=u.array;_=u.version;for(let T=0,M=w.length;T<M;T+=3){const b=w[T+0],S=w[T+1],A=w[T+2];h.push(b,S,S,A,A,b)}}else{const w=m.array;_=m.version;for(let T=0,M=w.length/3-1;T<M;T+=3){const b=T+0,S=T+1,A=T+2;h.push(b,S,S,A,A,b)}}const p=new(m.count>=65535?Xu:Wu)(h,1);p.version=_;const g=a.get(f);g&&t.remove(g),a.set(f,p)}function d(f){const h=a.get(f);if(h){const u=f.index;u!==null&&h.version<u.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function Xg(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,h){i.drawElements(n,h,a,f*r),e.update(h,n,1)}function c(f,h,u){u!==0&&(i.drawElementsInstanced(n,h,a,f*r,u),e.update(h,n,u))}function d(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,f,0,u);let _=0;for(let p=0;p<u;p++)_+=h[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function qg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:ee("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t,e){const n=new WeakMap,s=new Se;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let E=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let T=0;u===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*b*4*f),A=new Gu(S,M,b,f);A.type=Pn,A.needsUpdate=!0;const v=T*4;for(let R=0;R<f;R++){const D=p[R],P=g[R],U=w[R],L=M*b*4*R;for(let H=0;H<D.count;H++){const J=H*v;u===!0&&(s.fromBufferAttribute(D,H),S[L+J+0]=s.x,S[L+J+1]=s.y,S[L+J+2]=s.z,S[L+J+3]=0),m===!0&&(s.fromBufferAttribute(P,H),S[L+J+4]=s.x,S[L+J+5]=s.y,S[L+J+6]=s.z,S[L+J+7]=0),_===!0&&(s.fromBufferAttribute(U,H),S[L+J+8]=s.x,S[L+J+9]=s.y,S[L+J+10]=s.z,S[L+J+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new Dt(M,b)},n.set(o,h),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function $g(i,t,e,n,s){let a=new WeakMap;function r(c){const d=s.render.frame,f=c.geometry,h=t.get(c,f);if(a.get(h)!==d&&(t.update(h),a.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const u=c.skeleton;a.get(u)!==d&&(u.update(),a.set(u,d))}return h}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}const Zg={[Ru]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Du]:"AGX_TONE_MAPPING",[Iu]:"NEUTRAL_TONE_MAPPING",[Lu]:"CUSTOM_TONE_MAPPING"};function Kg(i,t,e,n,s,a){const r=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new En;c.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new en([0,2,0,0,2,0],2));const d=new Np({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ie(c,d),h=new br(-1,1,1,-1,0,1);let u=null,m=null,_=!1,p,g=null,w=[],T=!1;this.setSize=function(M,b){r.setSize(M,b),o!==null&&o.setSize(M,b),l!==null&&l.setSize(M,b);for(let S=0;S<w.length;S++){const A=w[S];A.setSize&&A.setSize(M,b)}},this.setEffects=function(M){w=M,T=w.length>0&&w[0].isRenderPass===!0;const b=r.width,S=r.height;w.length>0&&o===null&&(o=new gn(b,S,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(b,S,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<w.length;A++){const v=w[A];v.setSize&&v.setSize(b,S)}},this.begin=function(M,b){if(_||M.toneMapping===Gn&&w.length===0)return!1;if(g=b,b!==null){const S=b.width,A=b.height;(r.width!==S||r.height!==A)&&this.setSize(S,A)}return T===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Gn,!0},this.hasRenderPass=function(){return T},this.end=function(M,b){M.toneMapping=p,_=!0;let S=r,A=o;for(let v=0;v<w.length;v++){const E=w[v];E.enabled!==!1&&(E.render(M,A,S,b),E.needsSwap!==!1&&(S=A,A=A===o?l:o))}if(u!==M.outputColorSpace||m!==M.toneMapping){u=M.outputColorSpace,m=M.toneMapping,d.defines={},jt.getTransfer(u)===le&&(d.defines.SRGB_TRANSFER="");const v=Zg[m];v&&(d.defines[v]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(g),M.render(f,h),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const nd=new Ye,vl=new la(1,1),id=new Gu,sd=new up,ad=new Yu,Th=[],Ah=[],Rh=new Float32Array(16),Ch=new Float32Array(9),Ph=new Float32Array(4);function Us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Th[s];if(a===void 0&&(a=new Float32Array(s),Th[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wr(i,t){let e=Ah[t];e===void 0&&(e=new Int32Array(t),Ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function t_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function e_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Ne(e,n)}}function n_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Ch.set(n),i.uniformMatrix3fv(this.addr,!1,Ch),Ne(e,n)}}function i_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Rh.set(n),i.uniformMatrix4fv(this.addr,!1,Rh),Ne(e,n)}}function s_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function r_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function o_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function l_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function h_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function d_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(vl.compareFunction=e.isReversedDepthBuffer()?Ql:Jl,a=vl):a=nd,e.setTexture2D(t||a,s)}function f_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function p_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ad,s)}function m_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function g_(i){switch(i){case 5126:return Jg;case 35664:return Qg;case 35665:return jg;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return a_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function __(i,t){i.uniform1fv(this.addr,t)}function x_(i,t){const e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function v_(i,t){const e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function M_(i,t){const e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function y_(i,t){const e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S_(i,t){const e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b_(i,t){const e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E_(i,t){i.uniform1iv(this.addr,t)}function w_(i,t){i.uniform2iv(this.addr,t)}function T_(i,t){i.uniform3iv(this.addr,t)}function A_(i,t){i.uniform4iv(this.addr,t)}function R_(i,t){i.uniform1uiv(this.addr,t)}function C_(i,t){i.uniform2uiv(this.addr,t)}function P_(i,t){i.uniform3uiv(this.addr,t)}function L_(i,t){i.uniform4uiv(this.addr,t)}function D_(i,t,e){const n=this.cache,s=t.length,a=wr(e,s);Ue(n,a)||(i.uniform1iv(this.addr,a),Ne(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=vl:r=nd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function I_(i,t,e){const n=this.cache,s=t.length,a=wr(e,s);Ue(n,a)||(i.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||sd,a[r])}function U_(i,t,e){const n=this.cache,s=t.length,a=wr(e,s);Ue(n,a)||(i.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||ad,a[r])}function N_(i,t,e){const n=this.cache,s=t.length,a=wr(e,s);Ue(n,a)||(i.uniform1iv(this.addr,a),Ne(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||id,a[r])}function F_(i){switch(i){case 5126:return __;case 35664:return x_;case 35665:return v_;case 35666:return M_;case 35674:return y_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return E_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return N_}}class O_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g_(e.type)}}class k_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}}class B_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function Lh(i,t){i.seq.push(t),i.map[t.id]=t}function z_(i,t,e){const n=i.name,s=n.length;for(mo.lastIndex=0;;){const a=mo.exec(n),r=mo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Lh(e,c===void 0?new O_(o,i,t):new k_(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new B_(o),Lh(e,f)),e=f}}}class lr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);z_(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Dh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const H_=37297;let G_=0;function V_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Ih=new Gt;function W_(i){jt._getMatrix(Ih,jt.workingColorSpace,i);const t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+V_(i.getShaderSource(t),o)}else return a}function X_(i,t){const e=W_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const q_={[Ru]:"Linear",[Cu]:"Reinhard",[Pu]:"Cineon",[Vl]:"ACESFilmic",[Du]:"AgX",[Iu]:"Neutral",[Lu]:"Custom"};function Y_(i,t){const e=q_[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qa=new k;function $_(){jt.getLuminanceCoefficients(qa);const i=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function K_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Zs(i){return i!==""}function Nh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(Q_,tx)}const j_=new Map;function tx(i,t){let e=Yt[t];if(e===void 0){const n=j_.get(t);if(n!==void 0)e=Yt[n],Ht('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Ml(e)}const ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(i){return i.replace(ex,nx)}function nx(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function kh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const ix={[ir]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function sx(i){return ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ax={[Gi]:"ENVMAP_TYPE_CUBE",[Cs]:"ENVMAP_TYPE_CUBE",[yr]:"ENVMAP_TYPE_CUBE_UV"};function rx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ax[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const ox={[Cs]:"ENVMAP_MODE_REFRACTION"};function lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ox[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cx={[Au]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cx[i.combine]||"ENVMAP_BLENDING_NONE"}function ux(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dx(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=sx(e),c=rx(e),d=lx(e),f=hx(e),h=ux(e),u=Z_(e),m=K_(a),_=s.createProgram();let p,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zs).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zs).join(`
`),g.length>0&&(g+=`
`)):(p=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),g=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?Y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,X_("linearToOutputTexel",e.outputColorSpace),$_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),r=Ml(r),r=Nh(r,e),r=Fh(r,e),o=Ml(o),o=Nh(o,e),o=Fh(o,e),r=Oh(r),o=Oh(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const T=w+p+r,M=w+g+o,b=Dh(s,s.VERTEX_SHADER,T),S=Dh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,b),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(D){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(S)||"",H=P.trim(),J=U.trim(),$=L.trim();let B=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,S);else{const W=Uh(s,b,"vertex"),G=Uh(s,S,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+W+`
`+G)}else H!==""?Ht("WebGLProgram: Program Info Log:",H):(J===""||$==="")&&(O=!1);O&&(D.diagnostics={runnable:B,programLog:H,vertexShader:{log:J,prefix:p},fragmentShader:{log:$,prefix:g}})}s.deleteShader(b),s.deleteShader(S),v=new lr(s,_),E=J_(s,_)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,H_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=S,this}let fx=0;class px{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mx(t),e.set(t,n)),n}}class mx{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}}function gx(i){return i===Vi||i===dr||i===fr}function _x(i,t,e,n,s,a){const r=new ec,o=new px,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer;let h=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,E,R,D,P,U){const L=D.fog,H=P.geometry,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||J,$),O=B&&B.mapping===yr?B.image.height:null,W=u[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&Ht("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const G=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=G!==void 0?G.length:0;let lt=0;H.morphAttributes.position!==void 0&&(lt=1),H.morphAttributes.normal!==void 0&&(lt=2),H.morphAttributes.color!==void 0&&(lt=3);let At,Rt,Lt,K;if(W){const fe=Bn[W];At=fe.vertexShader,Rt=fe.fragmentShader}else{At=v.vertexShader,Rt=v.fragmentShader;const fe=o.getVertexShaderStage(v),se=o.getFragmentShaderStage(v);o.update(v,fe,se),Lt=fe.id,K=se.id}const j=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Ft=P.isInstancedMesh===!0,ut=P.isBatchedMesh===!0,zt=!!v.map,xe=!!v.matcap,Wt=!!B,Jt=!!v.aoMap,ie=!!v.lightMap,Qt=!!v.bumpMap&&v.wireframe===!1,ye=!!v.normalMap,Fe=!!v.displacementMap,sn=!!v.emissiveMap,be=!!v.metalnessMap,Ae=!!v.roughnessMap,F=v.anisotropy>0,He=v.clearcoat>0,re=v.dispersion>0,C=v.retroreflectivity>0,x=v.iridescence>0,V=v.sheen>0,Y=v.transmission>0,Q=F&&!!v.anisotropyMap,ct=He&&!!v.clearcoatMap,dt=He&&!!v.clearcoatNormalMap,tt=He&&!!v.clearcoatRoughnessMap,it=x&&!!v.iridescenceMap,ft=x&&!!v.iridescenceThicknessMap,It=V&&!!v.sheenColorMap,xt=V&&!!v.sheenRoughnessMap,pt=!!v.specularMap,Ut=!!v.specularColorMap,kt=!!v.specularIntensityMap,Xt=Y&&!!v.transmissionMap,N=Y&&!!v.thicknessMap,mt=!!v.gradientMap,et=!!v.alphaMap,gt=v.alphaTest>0,St=!!v.alphaHash,st=!!v.extensions;let Nt=Gn;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Nt=i.toneMapping);const Ct={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:At,fragmentShader:Rt,defines:v.defines,customVertexShaderID:Lt,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:ut,batchingColor:ut&&P._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&P.instanceColor!==null,instancingMorph:Ft&&P.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:xe,envMap:Wt,envMapMode:Wt&&B.mapping,envMapCubeUVHeight:O,aoMap:Jt,lightMap:ie,bumpMap:Qt,normalMap:ye,displacementMap:Fe,emissiveMap:sn,normalMapObjectSpace:ye&&v.normalMapType===Lf,normalMapTangentSpace:ye&&v.normalMapType===ml,packedNormalMap:ye&&v.normalMapType===ml&&gx(v.normalMap.format),metalnessMap:be,roughnessMap:Ae,anisotropy:F,anisotropyMap:Q,clearcoat:He,clearcoatMap:ct,clearcoatNormalMap:dt,clearcoatRoughnessMap:tt,dispersion:re,retroreflection:C,iridescence:x,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:V,sheenColorMap:It,sheenRoughnessMap:xt,specularMap:pt,specularColorMap:Ut,specularIntensityMap:kt,transmission:Y,transmissionMap:Xt,thicknessMap:N,gradientMap:mt,opaque:v.transparent===!1&&v.blending===js&&v.alphaToCoverage===!1,alphaMap:et,alphaTest:gt,alphaHash:St,combine:v.combine,mapUv:zt&&m(v.map.channel),aoMapUv:Jt&&m(v.aoMap.channel),lightMapUv:ie&&m(v.lightMap.channel),bumpMapUv:Qt&&m(v.bumpMap.channel),normalMapUv:ye&&m(v.normalMap.channel),displacementMapUv:Fe&&m(v.displacementMap.channel),emissiveMapUv:sn&&m(v.emissiveMap.channel),metalnessMapUv:be&&m(v.metalnessMap.channel),roughnessMapUv:Ae&&m(v.roughnessMap.channel),anisotropyMapUv:Q&&m(v.anisotropyMap.channel),clearcoatMapUv:ct&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:dt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:It&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:xt&&m(v.sheenRoughnessMap.channel),specularMapUv:pt&&m(v.specularMap.channel),specularColorMapUv:Ut&&m(v.specularColorMap.channel),specularIntensityMapUv:kt&&m(v.specularIntensityMap.channel),transmissionMapUv:Xt&&m(v.transmissionMap.channel),thicknessMapUv:N&&m(v.thicknessMap.channel),alphaMapUv:et&&m(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ye||F),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(zt||et),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:lt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:sn&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Kn,flipSided:v.side===cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function p(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)E.push(R),E.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(E,v),w(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function w(v,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function T(v){const E=u[v.type];let R;if(E){const D=Bn[E];R=Dp.clone(D.uniforms)}else R=v.uniforms;return R}function M(v,E){let R=d.get(E);return R!==void 0?++R.usedTimes:(R=new dx(i,E,v,s),c.push(R),d.set(E,R)),R}function b(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:T,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:A}}function xx(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function vx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zh(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,m,_,p,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:u,material:m,materialVariant:r(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=u,w.material=m,w.materialVariant=r(h),w.groupOrder=_,w.renderOrder=h.renderOrder,w.z=p,w.group=g),t++,w}function l(h,u,m,_,p,g,w){w.reversedDepth===!0&&(p=-p);const T=o(h,u,m,_,p,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(h,u,m,_,p,g){const w=o(h,u,m,_,p,g);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function d(h,u){e.length>1&&e.sort(h||vx),n.length>1&&n.sort(u||Bh),s.length>1&&s.sort(u||Bh)}function f(){for(let h=t,u=i.length;h<u;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:f,sort:d}}function Mx(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new zh,i.set(n,[r])):s>=a.length?(r=new zh,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function yx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new $t};break;case"SpotLight":e={position:new k,direction:new k,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Sx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let bx=0;function Ex(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wx(i){const t=new yx,e=Sx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,a=new he,r=new he;function o(c){let d=0,f=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,m=0,_=0,p=0,g=0,w=0,T=0,M=0,b=0,S=0,A=0,v=0,E=0,R=0;c.sort(Ex);for(let P=0,U=c.length;P<U;P++){const L=c[P],H=L.color,J=L.intensity,$=L.distance;let B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Vi?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=H.r*J,f+=H.g*J,h+=H.b*J;else if(L.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(L.sh.coefficients[O],J);R++}else if(L.isSunLight){const O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=G,n.sunShadowMap[m]=B;const ot=W.getViewportCount();for(let lt=0;lt<ot;lt++)n.sunShadowMatrix[_+lt]=W.getMatrix(lt),n.sunShadowCascade[_+lt]=W._cascadeData[lt];_+=ot,m++}n.sun[u]=O,u++}else if(L.isDirectionalLight){const O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=O,p++}else if(L.isSpotLight){const O=t.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(H).multiplyScalar(J),O.distance=$,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[w]=O;const W=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,W.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[w]=W.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.spotShadow[w]=G,n.spotShadowMap[w]=B,A++}w++}else if(L.isRectAreaLight){const O=t.get(L);O.color.copy(H).multiplyScalar(J),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=O,T++}else if(L.isPointLight){const O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){const W=L.shadow,G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=O,g++}else if(L.isHemisphereLight){const O=t.get(L);O.skyColor.copy(L.color).multiplyScalar(J),O.groundColor.copy(L.groundColor).multiplyScalar(J),n.hemi[M]=O,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;const D=n.hash;(D.sunLength!==u||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==w||D.rectAreaLength!==T||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==b||D.numPointShadows!==S||D.numSpotShadows!==A||D.numSpotMaps!==v||D.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=p,n.spot.length=w,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,D.sunLength=u,D.directionalLength=p,D.pointLength=g,D.spotLength=w,D.rectAreaLength=T,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=b,D.numPointShadows=S,D.numSpotShadows=A,D.numSpotMaps=v,D.numLightProbes=R,n.version=bx++)}function l(c,d){let f=0,h=0,u=0,m=0,_=0,p=0;const g=d.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){const M=c[w];if(M.isSunLight){const b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),f++}else if(M.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(M.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const b=n.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Hh(i){const t=new wx(i),e=[],n=[],s=[];function a(h){f.camera=h,e.length=0,n.length=0,s.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function d(h){t.setupView(e,h)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:c,setupLightsView:d,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function Tx(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Hh(i),t.set(s,[o])):a>=r.length?(o=new Hh(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Px=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Gh=new he,Vs=new k,go=new k;function Lx(i,t,e){let n=new ic;const s=new Dt,a=new Dt,r=new Se,o=new Fp,l=new Op,c={},d=e.maxTextureSize,f={[Hi]:cn,[cn]:Hi,[Kn]:Kn},h=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Ax,fragmentShader:Rx}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const m=new En;m.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ie(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let g=this.type;this.render=function(S,A,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===lf&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);const E=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),P=i.state;P.setBlending(jn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=g!==this.type;U&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=S.length;L<H;L++){const J=S[L],$=J.shadow;if($===void 0){Ht("WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const B=$.getFrameExtents();s.multiply(B),a.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/B.x),s.x=a.x*B.x,$.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/B.y),s.y=a.y*B.y,$.mapSize.y=a.y));const O=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=O,$.map===null||U===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===vs){if(J.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new gn(s.x,s.y,{format:Vi,type:Dn,minFilter:qe,magFilter:qe,generateMipmaps:!1}),$.map.texture.name=J.name+".shadowMap",$.map.depthTexture=new la(s.x,s.y,Pn),$.map.depthTexture.name=J.name+".shadowMapDepth",$.map.depthTexture.format=ni,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Be,$.map.depthTexture.magFilter=Be}else J.isPointLight?($.map=new ed(s.x),$.map.depthTexture=new Cp(s.x,Wn)):($.map=new gn(s.x,s.y),$.map.depthTexture=new la(s.x,s.y,Wn)),$.map.depthTexture.name=J.name+".shadowMap",$.map.depthTexture.format=ni,this.type===ir?($.map.depthTexture.compareFunction=O?Ql:Jl,$.map.depthTexture.minFilter=qe,$.map.depthTexture.magFilter=qe):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Be,$.map.depthTexture.magFilter=Be);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);const W=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();J.isPointLight!==!0&&$.updateMatrices(J,v);for(let G=0;G<W;G++){const ot=$.getCamera(G);if(J.isPointLight){const lt=$.camera,At=$.matrix,Rt=J.distance||lt.far;Rt!==lt.far&&(lt.far=Rt,lt.updateProjectionMatrix()),Vs.setFromMatrixPosition(J.matrixWorld),lt.position.copy(Vs),go.copy(lt.position),go.add(Cx[G]),lt.up.copy(Px[G]),lt.lookAt(go),lt.updateMatrixWorld(),At.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Gh.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Gh,lt.coordinateSystem,lt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,G),i.clear();else{G===0&&(i.setRenderTarget($.map),i.clear());const lt=$.getViewport(G);r.set(a.x*lt.x,a.y*lt.y,a.x*lt.z,a.y*lt.w),P.viewport(r)}n=$.getFrustum(G),M(A,v,ot,J,this.type)}$.isPointLightShadow!==!0&&this.type===vs&&w($,v),$.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,R,D)};function w(S,A){const v=t.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(s.x,s.y,{format:Vi,type:Dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,v,h,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,v,u,_,null)}function T(S,A,v,E){let R=null;const D=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const P=R.uuid,U=A.uuid;let L=c[P];L===void 0&&(L={},c[P]=L);let H=L[U];H===void 0&&(H=R.clone(),L[U]=H,A.addEventListener("dispose",b)),R=H}if(R.visible=A.visible,R.wireframe=A.wireframe,E===vs?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:f[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const P=i.properties.get(R);P.light=v}return R}function M(S,A,v,E,R){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===vs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);const U=t.update(S),L=S.material;if(Array.isArray(L)){const H=U.groups;for(let J=0,$=H.length;J<$;J++){const B=H[J],O=L[B.materialIndex];if(O&&O.visible){const W=T(S,O,E,R);S.onBeforeShadow(i,S,A,v,U,W,B),i.renderBufferDirect(v,null,U,W,S,B),S.onAfterShadow(i,S,A,v,U,W,B)}}}else if(L.visible){const H=T(S,L,E,R);S.onBeforeShadow(i,S,A,v,U,H,null),i.renderBufferDirect(v,null,U,H,S,null),S.onAfterShadow(i,S,A,v,U,H,null)}}const P=S.children;for(let U=0,L=P.length;U<L;U++)M(P[U],A,v,E,R)}function b(S){S.target.removeEventListener("dispose",b);for(const v in c){const E=c[v],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Dx(i,t){function e(){let N=!1;const mt=new Se;let et=null;const gt=new Se(0,0,0,0);return{setMask:function(St){et!==St&&!N&&(i.colorMask(St,St,St,St),et=St)},setLocked:function(St){N=St},setClear:function(St,st,Nt,Ct,fe){fe===!0&&(St*=Ct,st*=Ct,Nt*=Ct),mt.set(St,st,Nt,Ct),gt.equals(mt)===!1&&(i.clearColor(St,st,Nt,Ct),gt.copy(mt))},reset:function(){N=!1,et=null,gt.set(-1,0,0,0)}}}function n(){let N=!1,mt=!1,et=null,gt=null,St=null;return{setReversed:function(st){if(mt!==st){const Nt=t.get("EXT_clip_control");st?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),mt=st;const Ct=St;St=null,this.setClear(Ct)}},getReversed:function(){return mt},setTest:function(st){st?j(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(st){et!==st&&!N&&(i.depthMask(st),et=st)},setFunc:function(st){if(mt&&(st=Vf[st]),gt!==st){switch(st){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case ia:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=st}},setLocked:function(st){N=st},setClear:function(st){St!==st&&(St=st,mt&&(st=1-st),i.clearDepth(st))},reset:function(){N=!1,et=null,gt=null,St=null,mt=!1}}}function s(){let N=!1,mt=null,et=null,gt=null,St=null,st=null,Nt=null,Ct=null,fe=null;return{setTest:function(se){N||(se?j(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(se){mt!==se&&!N&&(i.stencilMask(se),mt=se)},setFunc:function(se,wn,In){(et!==se||gt!==wn||St!==In)&&(i.stencilFunc(se,wn,In),et=se,gt=wn,St=In)},setOp:function(se,wn,In){(st!==se||Nt!==wn||Ct!==In)&&(i.stencilOp(se,wn,In),st=se,Nt=wn,Ct=In)},setLocked:function(se){N=se},setClear:function(se){fe!==se&&(i.clearStencil(se),fe=se)},reset:function(){N=!1,mt=null,et=null,gt=null,St=null,st=null,Nt=null,Ct=null,fe=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let d={},f={},h={},u=new WeakMap,m=[],_=null,p=!1,g=null,w=null,T=null,M=null,b=null,S=null,A=null,v=new $t(0,0,0),E=0,R=!1,D=null,P=null,U=null,L=null,H=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,B=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),$=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),$=B>=2);let W=null,G={};const ot=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),At=new Se().fromArray(ot),Rt=new Se().fromArray(lt);function Lt(N,mt,et,gt){const St=new Uint8Array(4),st=i.createTexture();i.bindTexture(N,st),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<et;Nt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(mt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return st}const K={};K[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),j(i.DEPTH_TEST),r.setFunc(ia),Qt(!1),ye(Hc),j(i.CULL_FACE),Jt(jn);function j(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function ht(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function Ft(N,mt){return h[N]!==mt?(i.bindFramebuffer(N,mt),h[N]=mt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=mt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function ut(N,mt){let et=m,gt=!1;if(N){et=u.get(mt),et===void 0&&(et=[],u.set(mt,et));const St=N.textures;if(et.length!==St.length||et[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Nt=St.length;st<Nt;st++)et[st]=i.COLOR_ATTACHMENT0+st;et.length=St.length,gt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,gt=!0);gt&&i.drawBuffers(et)}function zt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const xe={[ms]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};xe[df]=i.MIN,xe[ff]=i.MAX;const Wt={[pf]:i.ZERO,[mf]:i.ONE,[gf]:i.SRC_COLOR,[wu]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[_f]:i.ONE_MINUS_SRC_COLOR,[Tu]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[bf]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[wf]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(N,mt,et,gt,St,st,Nt,Ct,fe,se){if(N===jn){p===!0&&(ht(i.BLEND),p=!1);return}if(p===!1&&(j(i.BLEND),p=!0),N!==cf){if(N!==g||se!==R){if((w!==ms||b!==ms)&&(i.blendEquation(i.FUNC_ADD),w=ms,b=ms),se)switch(N){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",N);break}else switch(N){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",N);break}T=null,M=null,S=null,A=null,v.set(0,0,0),E=0,g=N,R=se}return}St=St||mt,st=st||et,Nt=Nt||gt,(mt!==w||St!==b)&&(i.blendEquationSeparate(xe[mt],xe[St]),w=mt,b=St),(et!==T||gt!==M||st!==S||Nt!==A)&&(i.blendFuncSeparate(Wt[et],Wt[gt],Wt[st],Wt[Nt]),T=et,M=gt,S=st,A=Nt),(Ct.equals(v)===!1||fe!==E)&&(i.blendColor(Ct.r,Ct.g,Ct.b,fe),v.copy(Ct),E=fe),g=N,R=!1}function ie(N,mt){N.side===Kn?ht(i.CULL_FACE):j(i.CULL_FACE);let et=N.side===cn;mt&&(et=!et),Qt(et),N.blending===js&&N.transparent===!1?Jt(jn):Jt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),sn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function ye(N){N!==rf?(j(i.CULL_FACE),N!==P&&(N===Hc?i.cullFace(i.BACK):N===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),P=N}function Fe(N){N!==U&&($&&i.lineWidth(N),U=N)}function sn(N,mt,et){N?(j(i.POLYGON_OFFSET_FILL),(L!==mt||H!==et)&&(L=mt,H=et,r.getReversed()&&(mt=-mt),i.polygonOffset(mt,et))):ht(i.POLYGON_OFFSET_FILL)}function be(N){N?j(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Ae(N){N===void 0&&(N=i.TEXTURE0+J-1),W!==N&&(i.activeTexture(N),W=N)}function F(N,mt,et){et===void 0&&(W===null?et=i.TEXTURE0+J-1:et=W);let gt=G[et];gt===void 0&&(gt={type:void 0,texture:void 0},G[et]=gt),(gt.type!==N||gt.texture!==mt)&&(W!==et&&(i.activeTexture(et),W=et),i.bindTexture(N,mt||K[N]),gt.type=N,gt.texture=mt)}function He(){const N=G[W];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function x(){try{i.texSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function V(){try{i.texSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function ct(){try{i.texStorage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function dt(){try{i.texStorage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function tt(){try{i.texImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function it(){try{i.texImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function ft(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function It(N,mt){f[N]!==mt&&(i.pixelStorei(N,mt),f[N]=mt)}function xt(N){At.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),At.copy(N))}function pt(N){Rt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Rt.copy(N))}function Ut(N,mt){let et=c.get(mt);et===void 0&&(et=new WeakMap,c.set(mt,et));let gt=et.get(N);gt===void 0&&(gt=i.getUniformBlockIndex(mt,N.name),et.set(N,gt))}function kt(N,mt){const gt=c.get(mt).get(N);l.get(mt)!==gt&&(i.uniformBlockBinding(mt,gt,N.__bindingPointIndex),l.set(mt,gt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},W=null,G={},h={},u=new WeakMap,m=[],_=null,p=!1,g=null,w=null,T=null,M=null,b=null,S=null,A=null,v=new $t(0,0,0),E=0,R=!1,D=null,P=null,U=null,L=null,H=null,At.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:j,disable:ht,bindFramebuffer:Ft,drawBuffers:ut,useProgram:zt,setBlending:Jt,setMaterial:ie,setFlipSided:Qt,setCullFace:ye,setLineWidth:Fe,setPolygonOffset:sn,setScissorTest:be,activeTexture:Ae,bindTexture:F,unbindTexture:He,compressedTexImage2D:re,compressedTexImage3D:C,texImage2D:tt,texImage3D:it,pixelStorei:It,getParameter:ft,updateUBOMapping:Ut,uniformBlockBinding:kt,texStorage2D:ct,texStorage3D:dt,texSubImage2D:x,texSubImage3D:V,compressedTexSubImage2D:Y,compressedTexSubImage3D:Q,scissor:xt,viewport:pt,reset:Xt}}function Ix(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,d=new WeakMap,f=new Set;let h;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,x){return m?new OffscreenCanvas(C,x):gr("canvas")}function p(C,x,V){let Y=1;const Q=re(C);if((Q.width>V||Q.height>V)&&(Y=V/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ct=Math.floor(Y*Q.width),dt=Math.floor(Y*Q.height);h===void 0&&(h=_(ct,dt));const tt=x?_(ct,dt):h;return tt.width=ct,tt.height=dt,tt.getContext("2d").drawImage(C,0,0,ct,dt),Ht("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+dt+")."),tt}else return"data"in C&&Ht("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function g(C){return C.generateMipmaps}function w(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,x,V,Y,Q,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;Y&&(dt=t.get("EXT_texture_norm16"),dt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=x;if(x===i.RED&&(V===i.FLOAT&&(tt=i.R32F),V===i.HALF_FLOAT&&(tt=i.R16F),V===i.UNSIGNED_BYTE&&(tt=i.R8),V===i.UNSIGNED_SHORT&&dt&&(tt=dt.R16_EXT),V===i.SHORT&&dt&&(tt=dt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.R8UI),V===i.UNSIGNED_SHORT&&(tt=i.R16UI),V===i.UNSIGNED_INT&&(tt=i.R32UI),V===i.BYTE&&(tt=i.R8I),V===i.SHORT&&(tt=i.R16I),V===i.INT&&(tt=i.R32I)),x===i.RG&&(V===i.FLOAT&&(tt=i.RG32F),V===i.HALF_FLOAT&&(tt=i.RG16F),V===i.UNSIGNED_BYTE&&(tt=i.RG8),V===i.UNSIGNED_SHORT&&dt&&(tt=dt.RG16_EXT),V===i.SHORT&&dt&&(tt=dt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RG8UI),V===i.UNSIGNED_SHORT&&(tt=i.RG16UI),V===i.UNSIGNED_INT&&(tt=i.RG32UI),V===i.BYTE&&(tt=i.RG8I),V===i.SHORT&&(tt=i.RG16I),V===i.INT&&(tt=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),V===i.UNSIGNED_INT&&(tt=i.RGB32UI),V===i.BYTE&&(tt=i.RGB8I),V===i.SHORT&&(tt=i.RGB16I),V===i.INT&&(tt=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),V===i.UNSIGNED_INT&&(tt=i.RGBA32UI),V===i.BYTE&&(tt=i.RGBA8I),V===i.SHORT&&(tt=i.RGBA16I),V===i.INT&&(tt=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_SHORT&&dt&&(tt=dt.RGB16_EXT),V===i.SHORT&&dt&&(tt=dt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),x===i.RGBA){const it=ct?mr:jt.getTransfer(Q);V===i.FLOAT&&(tt=i.RGBA32F),V===i.HALF_FLOAT&&(tt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(tt=it===le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&dt&&(tt=dt.RGBA16_EXT),V===i.SHORT&&dt&&(tt=dt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function b(C,x){let V;return C?x===null||x===Wn||x===aa?V=i.DEPTH24_STENCIL8:x===Pn?V=i.DEPTH32F_STENCIL8:x===sa&&(V=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Wn||x===aa?V=i.DEPTH_COMPONENT24:x===Pn?V=i.DEPTH_COMPONENT32F:x===sa&&(V=i.DEPTH_COMPONENT16),V}function S(C,x){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Be&&C.minFilter!==qe?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function A(C){const x=C.target;x.removeEventListener("dispose",A),E(x),x.isVideoTexture&&d.delete(x),x.isHTMLTexture&&f.delete(x)}function v(C){const x=C.target;x.removeEventListener("dispose",v),D(x)}function E(C){const x=n.get(C);if(x.__webglInit===void 0)return;const V=C.source,Y=u.get(V);if(Y){const Q=Y[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&R(C),Object.keys(Y).length===0&&u.delete(V)}n.remove(C)}function R(C){const x=n.get(C);i.deleteTexture(x.__webglTexture);const V=C.source,Y=u.get(V);delete Y[x.__cacheKey],r.memory.textures--}function D(C){const x=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let Q=0;Q<x.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const V=C.textures;for(let Y=0,Q=V.length;Y<Q;Y++){const ct=n.get(V[Y]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(V[Y])}n.remove(C)}let P=0;function U(){P=0}function L(){return P}function H(C){P=C}function J(){const C=P;return C>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function $(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function B(C,x){const V=n.get(C);if(C.isVideoTexture&&F(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const Y=C.image;if(Y===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,C,x);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function O(C,x){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ht(V,C,x);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function W(C,x){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ht(V,C,x);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function G(C,x){const V=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){Ft(V,C,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}const ot={[Oo]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},lt={[Be]:i.NEAREST,[Cf]:i.NEAREST_MIPMAP_NEAREST,[ba]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Hr]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},At={[If]:i.NEVER,[kf]:i.ALWAYS,[Uf]:i.LESS,[Jl]:i.LEQUAL,[Nf]:i.EQUAL,[Ql]:i.GEQUAL,[Ff]:i.GREATER,[Of]:i.NOTEQUAL};function Rt(C,x){if(x.type===Pn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===qe||x.magFilter===Hr||x.magFilter===ba||x.magFilter===Fi||x.minFilter===qe||x.minFilter===Hr||x.minFilter===ba||x.minFilter===Fi)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ot[x.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ot[x.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ot[x.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,lt[x.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,lt[x.minFilter]),x.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,At[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Be||x.minFilter!==ba&&x.minFilter!==Fi||x.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Lt(C,x){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",A));const Y=x.source;let Q=u.get(Y);Q===void 0&&(Q={},u.set(Y,Q));const ct=$(x);if(ct!==C.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),Q[ct].usedTimes++;const dt=Q[C.__cacheKey];dt!==void 0&&(Q[C.__cacheKey].usedTimes--,dt.usedTimes===0&&R(x)),C.__cacheKey=ct,C.__webglTexture=Q[ct].texture}return V}function K(C,x,V){return Math.floor(Math.floor(C/V)/x)}function j(C,x,V,Y){const ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,Y,x.data);else{ct.sort((It,xt)=>It.start-xt.start);let dt=0;for(let It=1;It<ct.length;It++){const xt=ct[dt],pt=ct[It],Ut=xt.start+xt.count,kt=K(pt.start,x.width,4),Xt=K(xt.start,x.width,4);pt.start<=Ut+1&&kt===Xt&&K(pt.start+pt.count-1,x.width,4)===kt?xt.count=Math.max(xt.count,pt.start+pt.count-xt.start):(++dt,ct[dt]=pt)}ct.length=dt+1;const tt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let It=0,xt=ct.length;It<xt;It++){const pt=ct[It],Ut=Math.floor(pt.start/4),kt=Math.ceil(pt.count/4),Xt=Ut%x.width,N=Math.floor(Ut/x.width),mt=kt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Xt,N,mt,et,V,Y,x.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function ht(C,x,V){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);const Q=Lt(C,x),ct=x.source;e.bindTexture(Y,C.__webglTexture,i.TEXTURE0+V);const dt=n.get(ct);if(ct.version!==dt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const et=jt.getPrimaries(jt.workingColorSpace),gt=x.colorSpace===gi?null:jt.getPrimaries(x.colorSpace),St=x.colorSpace===gi||et===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let it=p(x.image,!1,s.maxTextureSize);it=He(x,it);const ft=a.convert(x.format,x.colorSpace),It=a.convert(x.type);let xt=M(x.internalFormat,ft,It,x.normalized,x.colorSpace,x.isVideoTexture);Rt(Y,x);let pt;const Ut=x.mipmaps,kt=x.isVideoTexture!==!0,Xt=dt.__version===void 0||Q===!0,N=ct.dataReady,mt=S(x,it);if(x.isDepthTexture)xt=b(x.format===Oi,x.type),Xt&&(kt?e.texStorage2D(i.TEXTURE_2D,1,xt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,xt,it.width,it.height,0,ft,It,null));else if(x.isDataTexture)if(Ut.length>0){kt&&Xt&&e.texStorage2D(i.TEXTURE_2D,mt,xt,Ut[0].width,Ut[0].height);for(let et=0,gt=Ut.length;et<gt;et++)pt=Ut[et],kt?N&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,pt.width,pt.height,ft,It,pt.data):e.texImage2D(i.TEXTURE_2D,et,xt,pt.width,pt.height,0,ft,It,pt.data);x.generateMipmaps=!1}else kt?(Xt&&e.texStorage2D(i.TEXTURE_2D,mt,xt,it.width,it.height),N&&j(x,it,ft,It)):e.texImage2D(i.TEXTURE_2D,0,xt,it.width,it.height,0,ft,It,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){kt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,xt,Ut[0].width,Ut[0].height,it.depth);for(let et=0,gt=Ut.length;et<gt;et++)if(pt=Ut[et],x.format!==Ln)if(ft!==null)if(kt){if(N)if(x.layerUpdates.size>0){const St=Mh(pt.width,pt.height,x.format,x.type);for(const st of x.layerUpdates){const Nt=pt.data.subarray(st*St/pt.data.BYTES_PER_ELEMENT,(st+1)*St/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,st,pt.width,pt.height,1,ft,Nt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,pt.width,pt.height,it.depth,ft,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,xt,pt.width,pt.height,it.depth,0,pt.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,pt.width,pt.height,it.depth,ft,It,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,xt,pt.width,pt.height,it.depth,0,ft,It,pt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{kt&&Xt&&e.texStorage2D(i.TEXTURE_2D,mt,xt,Ut[0].width,Ut[0].height);for(let et=0,gt=Ut.length;et<gt;et++)pt=Ut[et],x.format!==Ln?ft!==null?kt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,xt,pt.width,pt.height,0,pt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?N&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,pt.width,pt.height,ft,It,pt.data):e.texImage2D(i.TEXTURE_2D,et,xt,pt.width,pt.height,0,ft,It,pt.data)}else if(x.isDataArrayTexture)if(kt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,xt,it.width,it.height,it.depth),N)if(x.layerUpdates.size>0){const et=Mh(it.width,it.height,x.format,x.type);for(const gt of x.layerUpdates){const St=it.data.subarray(gt*et/it.data.BYTES_PER_ELEMENT,(gt+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,it.width,it.height,1,ft,It,St)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,It,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,it.width,it.height,it.depth,0,ft,It,it.data);else if(x.isData3DTexture)kt?(Xt&&e.texStorage3D(i.TEXTURE_3D,mt,xt,it.width,it.height,it.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,It,it.data)):e.texImage3D(i.TEXTURE_3D,0,xt,it.width,it.height,it.depth,0,ft,It,it.data);else if(x.isFramebufferTexture){if(Xt)if(kt)e.texStorage2D(i.TEXTURE_2D,mt,xt,it.width,it.height);else{let et=it.width,gt=it.height;for(let St=0;St<mt;St++)e.texImage2D(i.TEXTURE_2D,St,xt,et,gt,0,ft,It,null),et>>=1,gt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const et=i.canvas;if(et.hasAttribute("layoutsubtree")||et.setAttribute("layoutsubtree","true"),it.parentNode!==et){et.appendChild(it),f.add(x),et.onpaint=gt=>{const St=gt.changedElements;for(const st of f)St.includes(st.image)&&(st.needsUpdate=!0)},et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{const St=i.RGBA,st=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,St,st,Nt,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(kt&&Xt){const et=re(Ut[0]);e.texStorage2D(i.TEXTURE_2D,mt,xt,et.width,et.height)}for(let et=0,gt=Ut.length;et<gt;et++)pt=Ut[et],kt?N&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ft,It,pt):e.texImage2D(i.TEXTURE_2D,et,xt,ft,It,pt);x.generateMipmaps=!1}else if(kt){if(Xt){const et=re(it);e.texStorage2D(i.TEXTURE_2D,mt,xt,et.width,et.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,It,it)}else e.texImage2D(i.TEXTURE_2D,0,xt,ft,It,it);g(x)&&w(Y),dt.__version=ct.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Ft(C,x,V){if(x.image.length!==6)return;const Y=Lt(C,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const ct=n.get(Q);if(Q.version!==ct.__version||Y===!0){e.activeTexture(i.TEXTURE0+V);const dt=jt.getPrimaries(jt.workingColorSpace),tt=x.colorSpace===gi?null:jt.getPrimaries(x.colorSpace),it=x.colorSpace===gi||dt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const ft=x.isCompressedTexture||x.image[0].isCompressedTexture,It=x.image[0]&&x.image[0].isDataTexture,xt=[];for(let st=0;st<6;st++)!ft&&!It?xt[st]=p(x.image[st],!0,s.maxCubemapSize):xt[st]=It?x.image[st].image:x.image[st],xt[st]=He(x,xt[st]);const pt=xt[0],Ut=a.convert(x.format,x.colorSpace),kt=a.convert(x.type),Xt=M(x.internalFormat,Ut,kt,x.normalized,x.colorSpace),N=x.isVideoTexture!==!0,mt=ct.__version===void 0||Y===!0,et=Q.dataReady;let gt=S(x,pt);Rt(i.TEXTURE_CUBE_MAP,x);let St;if(ft){N&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Xt,pt.width,pt.height);for(let st=0;st<6;st++){St=xt[st].mipmaps;for(let Nt=0;Nt<St.length;Nt++){const Ct=St[Nt];x.format!==Ln?Ut!==null?N?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt,0,0,Ct.width,Ct.height,Ut,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt,Xt,Ct.width,Ct.height,0,Ct.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt,0,0,Ct.width,Ct.height,Ut,kt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt,Xt,Ct.width,Ct.height,0,Ut,kt,Ct.data)}}}else{if(St=x.mipmaps,N&&mt){St.length>0&&gt++;const st=re(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Xt,st.width,st.height)}for(let st=0;st<6;st++)if(It){N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,xt[st].width,xt[st].height,Ut,kt,xt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Xt,xt[st].width,xt[st].height,0,Ut,kt,xt[st].data);for(let Nt=0;Nt<St.length;Nt++){const fe=St[Nt].image[st].image;N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt+1,0,0,fe.width,fe.height,Ut,kt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt+1,Xt,fe.width,fe.height,0,Ut,kt,fe.data)}}else{N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ut,kt,xt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Xt,Ut,kt,xt[st]);for(let Nt=0;Nt<St.length;Nt++){const Ct=St[Nt];N?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt+1,0,0,Ut,kt,Ct.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt+1,Xt,Ut,kt,Ct.image[st])}}}g(x)&&w(i.TEXTURE_CUBE_MAP),ct.__version=Q.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function ut(C,x,V,Y,Q,ct){const dt=a.convert(V.format,V.colorSpace),tt=a.convert(V.type),it=M(V.internalFormat,dt,tt,V.normalized,V.colorSpace),ft=n.get(x),It=n.get(V);if(It.__renderTarget=x,!ft.__hasExternalTextures){const xt=Math.max(1,x.width>>ct),pt=Math.max(1,x.height>>ct);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,it,xt,pt,x.depth,0,dt,tt,null):e.texImage2D(Q,ct,it,xt,pt,0,dt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Ae(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,It.__webglTexture,0,be(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,It.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(C,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),x.depthBuffer){const Y=x.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,ct=b(x.stencilBuffer,Q),dt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(x),ct,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(x),ct,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ct,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,C)}else{const Y=x.textures;for(let Q=0;Q<Y.length;Q++){const ct=Y[Q],dt=a.convert(ct.format,ct.colorSpace),tt=a.convert(ct.type),it=M(ct.internalFormat,dt,tt,ct.normalized,ct.colorSpace);Ae(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(x),it,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(C,x,V){const Y=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(x.depthTexture);if(Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,x.depthTexture.addEventListener("dispose",A)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,x.depthTexture);const ft=a.convert(x.depthTexture.format),It=a.convert(x.depthTexture.type);let xt;x.depthTexture.format===ni?xt=i.DEPTH_COMPONENT24:x.depthTexture.format===Oi&&(xt=i.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,xt,x.width,x.height,0,ft,It,null)}}else B(x.depthTexture,0);const ct=Q.__webglTexture,dt=be(x),tt=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,it=x.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===ni)Ae(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,ct,0);else if(x.depthTexture.format===Oi)Ae(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(C){const x=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=Y}if(C.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let Y=0;Y<6;Y++)xe(x.__webglFramebuffer[Y],C,Y);else{const Y=C.texture.mipmaps;Y&&Y.length>0?xe(x.__webglFramebuffer[0],C,0):xe(x.__webglFramebuffer,C,0)}else if(V){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),zt(x.__webglDepthbuffer[Y],C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),zt(x.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(C,x,V){const Y=n.get(C);x!==void 0&&ut(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Wt(C)}function ie(C){const x=C.texture,V=n.get(C),Y=n.get(x);C.addEventListener("dispose",v);const Q=C.textures,ct=C.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,r.memory.textures++),ct){V.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[tt]=[];for(let it=0;it<x.mipmaps.length;it++)V.__webglFramebuffer[tt][it]=i.createFramebuffer()}else V.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let tt=0;tt<x.mipmaps.length;tt++)V.__webglFramebuffer[tt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(dt)for(let tt=0,it=Q.length;tt<it;tt++){const ft=n.get(Q[tt]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Ae(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let tt=0;tt<Q.length;tt++){const it=Q[tt];V.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);const ft=a.convert(it.format,it.colorSpace),It=a.convert(it.type),xt=M(it.internalFormat,ft,It,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),pt=be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,xt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,V.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,x);for(let tt=0;tt<6;tt++)if(x.mipmaps&&x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)ut(V.__webglFramebuffer[tt][it],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,it);else ut(V.__webglFramebuffer[tt],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);g(x)&&w(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let tt=0,it=Q.length;tt<it;tt++){const ft=Q[tt],It=n.get(ft);let xt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,It.__webglTexture),Rt(xt,ft),ut(V.__webglFramebuffer,C,ft,i.COLOR_ATTACHMENT0+tt,xt,0),g(ft)&&w(xt)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,Y.__webglTexture),Rt(tt,x),x.mipmaps&&x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)ut(V.__webglFramebuffer[it],C,x,i.COLOR_ATTACHMENT0,tt,it);else ut(V.__webglFramebuffer,C,x,i.COLOR_ATTACHMENT0,tt,0);g(x)&&w(tt),e.unbindTexture()}C.depthBuffer&&Wt(C)}function Qt(C){const x=C.textures;for(let V=0,Y=x.length;V<Y;V++){const Q=x[V];if(g(Q)){const ct=T(C),dt=n.get(Q).__webglTexture;e.bindTexture(ct,dt),w(ct),e.unbindTexture()}}}const ye=[],Fe=[];function sn(C){if(C.samples>0){if(Ae(C)===!1){const x=C.textures,V=C.width,Y=C.height;let Q=i.COLOR_BUFFER_BIT;const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(C),tt=x.length>1;if(tt)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);const it=C.texture.mipmaps;it&&it.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);const It=n.get(x[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,Q,i.NEAREST),l===!0&&(ye.length=0,Fe.length=0,ye.push(i.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(ye.push(ct),Fe.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);const It=n.get(x[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const x=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function be(C){return Math.min(s.maxSamples,C.samples)}function Ae(C){const x=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function F(C){const x=r.render.frame;d.get(C)!==x&&(d.set(C,x),C.update())}function He(C,x){const V=C.colorSpace,Y=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==pr&&V!==gi&&(jt.getTransfer(V)===le?(Y!==Ln||Q!==on)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",V)),x}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=U,this.getTextureUnits=L,this.setTextureUnits=H,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Jt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Ux(i,t){function e(n,s=gi){let a;const r=jt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return i.BYTE;if(n===Fu)return i.SHORT;if(n===sa)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===zu)return i.RGB;if(n===Ln)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===sr||n===ar||n===rr||n===or)if(r===le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===sr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===sr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===zo||n===Ho||n===Go)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Bo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===dr||n===$o)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Vo||n===Wo)return r===le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Xo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===qo)return a.COMPRESSED_R11_EAC;if(n===Yo)return a.COMPRESSED_SIGNED_R11_EAC;if(n===dr)return a.COMPRESSED_RG11_EAC;if(n===$o)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zo||n===Ko||n===Jo||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===al||n===rl||n===ol||n===ll)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Zo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===hl||n===ul)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===cl)return r===le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===fl||n===fr||n===pl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===dl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===aa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`;class Ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Zu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new nn({vertexShader:Nx,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kx extends Si{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,f=null,h=null,u=null,m=null;const _=typeof XRWebGLBinding<"u",p=new Ox,g={},w=e.getContextAttributes();let T=null,M=null;const b=[],S=[],A=new Dt;let v=null,E=null;const R=new pn;R.viewport=new Se;const D=new pn;D.viewport=new Se;const P=[R,D],U=new Wp;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=b[K];return j===void 0&&(j=new $r,b[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=b[K];return j===void 0&&(j=new $r,b[K]=j),j.getGripSpace()},this.getHand=function(K){let j=b[K];return j===void 0&&(j=new $r,b[K]=j),j.getHandSpace()};function J(K){const j=S.indexOf(K.inputSource);if(j===-1)return;const ht=b[j];ht!==void 0&&(ht.update(K.inputSource,K.frame,c||r),ht.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",B);for(let K=0;K<b.length;K++){const j=S[K];j!==null&&(S[K]=null,b[K].disconnect(j))}L=null,H=null,p.reset();for(const K in g)delete g[K];if(t.setRenderTarget(T),u=null,h=null,f=null,s=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),E!==null){const K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",$),s.addEventListener("inputsourceschange",B),w.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Ft=null,ut=null;w.depth&&(ut=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=w.stencil?Oi:ni,Ft=w.stencil?aa:Wn);const zt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(zt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new gn(h.textureWidth,h.textureHeight,{format:Ln,type:on,depthTexture:new la(h.textureWidth,h.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ht={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new gn(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:on,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(K){for(let j=0;j<K.removed.length;j++){const ht=K.removed[j],Ft=S.indexOf(ht);Ft>=0&&(S[Ft]=null,b[Ft].disconnect(ht))}for(let j=0;j<K.added.length;j++){const ht=K.added[j];let Ft=S.indexOf(ht);if(Ft===-1){for(let zt=0;zt<b.length;zt++)if(zt>=S.length){S.push(ht),Ft=zt;break}else if(S[zt]===null){S[zt]=ht,Ft=zt;break}if(Ft===-1)break}const ut=b[Ft];ut&&ut.connect(ht)}}const O=new k,W=new k;function G(K,j,ht){O.setFromMatrixPosition(j.matrixWorld),W.setFromMatrixPosition(ht.matrixWorld);const Ft=O.distanceTo(W),ut=j.projectionMatrix.elements,zt=ht.projectionMatrix.elements,xe=ut[14]/(ut[10]-1),Wt=ut[14]/(ut[10]+1),Jt=(ut[9]+1)/ut[5],ie=(ut[9]-1)/ut[5],Qt=(ut[8]-1)/ut[0],ye=(zt[8]+1)/zt[0],Fe=xe*Qt,sn=xe*ye,be=Ft/(-Qt+ye),Ae=be*-Qt;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ae),K.translateZ(be),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ut[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const F=xe+be,He=Wt+be,re=Fe-Ae,C=sn+(Ft-Ae),x=Jt*Wt/He*F,V=ie*Wt/He*F;K.projectionMatrix.makePerspective(re,C,x,V,F,He),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ot(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let j=K.near,ht=K.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),U.near=D.near=R.near=j,U.far=D.far=R.far=ht,(L!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,H=U.far),U.layers.mask=K.layers.mask|6,R.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;const Ft=K.parent,ut=U.cameras;ot(U,Ft);for(let zt=0;zt<ut.length;zt++)ot(ut[zt],Ft);ut.length===2?G(U,R,D):U.projectionMatrix.copy(R.projectionMatrix),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),lt(K,U,Ft)};function lt(K,j,ht){ht===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(ht.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=oa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(K){return g[K]};let At=null;function Rt(K,j){if(d=j.getViewerPose(c||r),m=j,d!==null){const ht=d.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Ft=!1;ht.length!==U.cameras.length&&(U.cameras.length=0,Ft=!0);for(let Wt=0;Wt<ht.length;Wt++){const Jt=ht[Wt];let ie=null;if(u!==null)ie=u.getViewport(Jt);else{const ye=f.getViewSubImage(h,Jt);ie=ye.viewport,Wt===0&&(t.setRenderTargetTextures(M,ye.colorTexture,ye.depthStencilTexture),t.setRenderTarget(M))}let Qt=P[Wt];Qt===void 0&&(Qt=new pn,Qt.layers.enable(Wt),Qt.viewport=new Se,P[Wt]=Qt),Qt.matrix.fromArray(Jt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Jt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ie.x,ie.y,ie.width,ie.height),Wt===0&&(U.matrix.copy(Qt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ft===!0&&U.cameras.push(Qt)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const Wt=f.getDepthInformation(ht[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Wt=0;Wt<ht.length;Wt++){const Jt=ht[Wt].camera;if(Jt){let ie=g[Jt];ie||(ie=new Zu,g[Jt]=ie);const Qt=f.getCameraImage(Jt);ie.sourceTexture=Qt}}}}for(let ht=0;ht<b.length;ht++){const Ft=S[ht],ut=b[ht];Ft!==null&&ut!==void 0&&ut.update(Ft,j,c||r)}At&&At(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}const Lt=new ju;Lt.setAnimationLoop(Rt),this.setAnimationLoop=function(K){At=K},this.dispose=function(){}}}const Bx=new he,rd=new Gt;rd.set(-1,0,0,0,1,0,0,0,1);function zx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ku(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(p,g):g.isMeshLambertMaterial?(a(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(p,g),f(p,g)):g.isMeshPhongMaterial?(a(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(p,g),h(p,g),g.isMeshPhysicalMaterial&&u(p,g,M)):g.isMeshMatcapMaterial?(a(p,g),m(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),_(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,w,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const w=t.get(g),T=w.envMap,M=w.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const w=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hx(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){const S=b.program;n.uniformBlockBinding(M,S)}function c(M,b){let S=s[M.id];S===void 0&&(p(M),S=d(M),s[M.id]=S,M.addEventListener("dispose",w));const A=b.program;n.updateUBOMapping(M,A);const v=t.render.frame;a[M.id]!==v&&(h(M),a[M.id]=v)}function d(M){const b=f();M.__bindingPointIndex=b;const S=i.createBuffer(),A=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function f(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const b=s[M.id],S=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,E=S.length;v<E;v++){const R=S[v];if(Array.isArray(R))for(let D=0,P=R.length;D<P;D++)u(R[D],v,D,A);else u(R,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,b,S,A){if(_(M,b,S,A)===!0){const v=M.__offset,E=M.value;if(Array.isArray(E)){let R=0;for(let D=0;D<E.length;D++){const P=E[D],U=g(P);m(P,M.__data,R),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(R+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(E,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,M.__data)}}function m(M,b,S){typeof M=="number"||typeof M=="boolean"?b[0]=M:M.isMatrix3?(b[0]=M.elements[0],b[1]=M.elements[1],b[2]=M.elements[2],b[3]=0,b[4]=M.elements[3],b[5]=M.elements[4],b[6]=M.elements[5],b[7]=0,b[8]=M.elements[6],b[9]=M.elements[7],b[10]=M.elements[8],b[11]=0):ArrayBuffer.isView(M)?b.set(new M.constructor(M.buffer,M.byteOffset,b.length)):M.toArray(b,S)}function _(M,b,S,A){const v=M.value,E=b+"_"+S;if(A[E]===void 0)return typeof v=="number"||typeof v=="boolean"?A[E]=v:ArrayBuffer.isView(v)?A[E]=v.slice():A[E]=v.clone(),!0;{const R=A[E];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(M){const b=M.uniforms;let S=0;const A=16;for(let E=0,R=b.length;E<R;E++){const D=Array.isArray(b[E])?b[E]:[b[E]];for(let P=0,U=D.length;P<U;P++){const L=D[P],H=Array.isArray(L.value)?L.value:[L.value];for(let J=0,$=H.length;J<$;J++){const B=H[J],O=g(B),W=S%A,G=W%O.boundary,ot=W+G;S+=G,ot!==0&&A-ot<O.storage&&(S+=A-ot),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=O.storage}}}const v=S%A;return v>0&&(S+=A-v),M.__size=S,M.__cache={},this}function g(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",M),b}function w(M){const b=M.target;b.removeEventListener("dispose",w);const S=r.indexOf(b.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function T(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:l,update:c,dispose:T}}const Gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fn=null;function Vx(){return Fn===null&&(Fn=new qu(Gx,16,16,Vi,Dn),Fn.name="DFG_LUT",Fn.minFilter=qe,Fn.magFilter=qe,Fn.wrapS=Jn,Fn.wrapT=Jn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}class Wx{constructor(t={}){const{canvas:e=Hf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=on}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const _=u,p=new Set([Kl,Zl,$l]),g=new Set([on,Wn,sa,aa,Xl,ql]),w=new Uint32Array(4),T=new Int32Array(4),M=new k;let b=null,S=null;const A=[],v=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,P=null,U=null,L=null,H=null;this._outputColorSpace=tn;let J=0,$=0,B=null,O=-1,W=null;const G=new Se,ot=new Se;let lt=null;const At=new $t(0);let Rt=0,Lt=e.width,K=e.height,j=1,ht=null,Ft=null;const ut=new Se(0,0,Lt,K),zt=new Se(0,0,Lt,K);let xe=!1;const Wt=new ic;let Jt=!1,ie=!1;const Qt=new he,ye=new k,Fe=new Se,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function Ae(){return B===null?j:1}let F=n;function He(y,I){return e.getContext(y,I)}let re,C,x,V,Y,Q,ct,dt,tt,it,ft,It,xt,pt,Ut,kt,Xt,N,mt,et,gt,St,st;try{const y={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gl}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",wn,!1),F===null){const I="webgl2";if(F=He(I,y),F===null)throw He(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(y){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",wn,!1),ee("WebGLRenderer: "+y.message),y}function Nt(){re=new Vg(F),re.init(),gt=new Ux(F,re),C=new Ig(F,re,t,gt),x=new Dx(F,re),C.reversedDepthBuffer&&h&&x.buffers.depth.setReversed(!0),U=F.createFramebuffer(),L=F.createFramebuffer(),H=F.createFramebuffer(),V=new qg(F),Y=new xx,Q=new Ix(F,re,x,Y,C,gt,V),ct=new Gg(R),dt=new $p(F),St=new Lg(F,dt),tt=new Wg(F,dt,V,St),it=new $g(F,tt,dt,St,V),N=new Yg(F,C,Q),Ut=new Ug(Y),ft=new _x(R,ct,re,C,St,Ut),It=new zx(R,Y),xt=new Mx,pt=new Tx(re),Xt=new Pg(R,ct,x,it,m,l),kt=new Lx(R,it,C),st=new Hx(F,V,C,x),mt=new Dg(F,re,V),et=new Xg(F,re,V),V.programs=ft.programs,R.capabilities=C,R.extensions=re,R.properties=Y,R.renderLists=xt,R.shadowMap=kt,R.state=x,R.info=V}_!==on&&(E=new Kg(_,e.width,e.height,o,s,a));const Ct=new kx(R,F);this.xr=Ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const y=re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(y){y!==void 0&&(j=y,this.setSize(Lt,K,!1))},this.getSize=function(y){return y.set(Lt,K)},this.setSize=function(y,I,Z=!0){if(Ct.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=y,K=I,e.width=Math.floor(y*j),e.height=Math.floor(I*j),Z===!0&&(e.style.width=y+"px",e.style.height=I+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Lt*j,K*j).floor()},this.setDrawingBufferSize=function(y,I,Z){Lt=y,K=I,j=Z,e.width=Math.floor(y*Z),e.height=Math.floor(I*Z),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(_===on){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(G)},this.getViewport=function(y){return y.copy(ut)},this.setViewport=function(y,I,Z,X){y.isVector4?ut.set(y.x,y.y,y.z,y.w):ut.set(y,I,Z,X),x.viewport(G.copy(ut).multiplyScalar(j).round())},this.getScissor=function(y){return y.copy(zt)},this.setScissor=function(y,I,Z,X){y.isVector4?zt.set(y.x,y.y,y.z,y.w):zt.set(y,I,Z,X),x.scissor(ot.copy(zt).multiplyScalar(j).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(y){x.setScissorTest(xe=y)},this.setOpaqueSort=function(y){ht=y},this.setTransparentSort=function(y){Ft=y},this.getClearColor=function(y){return y.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,Z=!0){let X=0;if(y){let q=!1;if(B!==null){const yt=B.texture.format;q=p.has(yt)}if(q){const yt=B.texture.type,Et=g.has(yt),Mt=Xt.getClearColor(),wt=Xt.getClearAlpha(),Pt=Mt.r,qt=Mt.g,Kt=Mt.b;Et?(w[0]=Pt,w[1]=qt,w[2]=Kt,w[3]=wt,F.clearBufferuiv(F.COLOR,0,w)):(T[0]=Pt,T[1]=qt,T[2]=Kt,T[3]=wt,F.clearBufferiv(F.COLOR,0,T))}else X|=F.COLOR_BUFFER_BIT}I&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),P=y},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",wn,!1),Xt.dispose(),xt.dispose(),pt.dispose(),Y.dispose(),ct.dispose(),it.dispose(),St.dispose(),st.dispose(),ft.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Lc),Ct.removeEventListener("sessionend",Dc),bi.stop()};function fe(y){y.preventDefault(),$c("WebGLRenderer: Context Lost."),D=!0}function se(){$c("WebGLRenderer: Context Restored."),D=!1;const y=V.autoReset,I=kt.enabled,Z=kt.autoUpdate,X=kt.needsUpdate,q=kt.type;Nt(),V.autoReset=y,kt.enabled=I,kt.autoUpdate=Z,kt.needsUpdate=X,kt.type=q}function wn(y){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function In(y){const I=y.target;I.removeEventListener("dispose",In),Zd(I)}function Zd(y){Kd(y),Y.remove(y)}function Kd(y){const I=Y.get(y).programs;I!==void 0&&(I.forEach(function(Z){ft.releaseProgram(Z)}),y.isShaderMaterial&&ft.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,Z,X,q,yt){I===null&&(I=sn);const Et=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=jd(y,I,Z,X,q);x.setMaterial(X,Et);let wt=Z.index,Pt=1;if(X.wireframe===!0){if(wt=tt.getWireframeAttribute(Z),wt===void 0)return;Pt=2}const qt=Z.drawRange,Kt=Z.attributes.position;let Tt=qt.start*Pt,ae=(qt.start+qt.count)*Pt;yt!==null&&(Tt=Math.max(Tt,yt.start*Pt),ae=Math.min(ae,(yt.start+yt.count)*Pt)),wt!==null?(Tt=Math.max(Tt,0),ae=Math.min(ae,wt.count)):Kt!=null&&(Tt=Math.max(Tt,0),ae=Math.min(ae,Kt.count));const Re=ae-Tt;if(Re<0||Re===1/0)return;St.setup(q,X,Mt,Z,wt);let ve,de=mt;if(wt!==null&&(ve=dt.get(wt),de=et,de.setIndex(ve)),q.isMesh)X.wireframe===!0?(x.setLineWidth(X.wireframeLinewidth*Ae()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(q.isLine){let Ge=X.linewidth;Ge===void 0&&(Ge=1),x.setLineWidth(Ge*Ae()),q.isLineSegments?de.setMode(F.LINES):q.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else q.isPoints?de.setMode(F.POINTS):q.isSprite&&de.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(re.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ge=q._multiDrawStarts,bt=q._multiDrawCounts,Ke=q._multiDrawCount,te=wt?dt.get(wt).bytesPerElement:1,xn=Y.get(X).currentProgram.getUniforms();for(let Un=0;Un<Ke;Un++)xn.setValue(F,"_gl_DrawID",Un),de.render(Ge[Un]/te,bt[Un])}else if(q.isInstancedMesh)de.renderInstances(Tt,Re,q.count);else if(Z.isInstancedBufferGeometry){const Ge=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,bt=Math.min(Z.instanceCount,Ge);de.renderInstances(Tt,Re,bt)}else de.render(Tt,Re)};function Pc(y,I,Z,X){P!==null&&y.isNodeMaterial&&P.setObject(X,y),Jt===!0&&Ut.setState(y,Z,!1),y.transparent===!0&&y.side===Kn&&y.forceSinglePass===!1?(y.side=cn,y.needsUpdate=!0,Sa(y,I,X),y.side=Hi,y.needsUpdate=!0,Sa(y,I,X),y.side=Kn):Sa(y,I,X)}this.compile=function(y,I,Z=null){Z===null&&(Z=y),P!==null&&P.renderStart(y,I,Z),S=pt.get(Z),S.init(I),v.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(I.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),y!==Z&&y.traverseVisible(function(q){q.isLight&&q.layers.test(I.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),ie=this.localClippingEnabled,Jt=Ut.init(this.clippingPlanes,ie),Jt===!0&&Ut.setGlobalState(this.clippingPlanes,I),P!==null&&kt.render(S.state.shadowsArray,Z,I);const X=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const yt=q.material;if(yt)if(Array.isArray(yt))for(let Et=0;Et<yt.length;Et++){const Mt=yt[Et];Pc(Mt,Z,I,q),X.add(Mt)}else Pc(yt,Z,I,q),X.add(yt)}),S=v.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(y,I,Z=null){const X=this.compile(y,I,Z);return new Promise(q=>{function yt(){if(X.forEach(function(Et){const wt=Y.get(Et).currentProgram;(wt===void 0||wt.isReady())&&X.delete(Et)}),X.size===0){q(y);return}setTimeout(yt,10)}re.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Or=null;function Jd(y){Or&&Or(y)}function Lc(){bi.stop()}function Dc(){bi.start()}const bi=new ju;bi.setAnimationLoop(Jd),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(y){Or=y,Ct.setAnimationLoop(y),y===null?bi.stop():bi.start()},Ct.addEventListener("sessionstart",Lc),Ct.addEventListener("sessionend",Dc),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(y,I);const Z=Ct.enabled===!0&&Ct.isPresenting===!0,X=E!==null&&(B===null||Z)&&E.begin(R,B);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(I),I=Ct.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,I,B),S=pt.get(y,v.length),S.init(I),S.state.textureUnits=Q.getTextureUnits(),v.push(S),Qt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Wt.setFromProjectionMatrix(Qt,zn,I.reversedDepth),ie=this.localClippingEnabled,Jt=Ut.init(this.clippingPlanes,ie),b=xt.get(y,A.length),b.init(),A.push(b),Ct.enabled===!0&&Ct.isPresenting===!0){const Et=R.xr.getDepthSensingMesh();Et!==null&&kr(Et,I,-1/0,R.sortObjects)}kr(y,I,0,R.sortObjects),b.finish(),P!==null&&P.updateLights(S.state.lightsArray),R.sortObjects===!0&&b.sort(ht,Ft),be=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,be&&Xt.addToRenderList(b,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Jt===!0&&Ut.beginShadows();const q=S.state.shadowsArray;if(kt.render(q,y,I),Jt===!0&&Ut.endShadows(),(X&&E.hasRenderPass())===!1){const Et=b.opaque,Mt=b.transmissive;if(S.setupLights(),I.isArrayCamera){const wt=I.cameras;if(Mt.length>0)for(let Pt=0,qt=wt.length;Pt<qt;Pt++){const Kt=wt[Pt];Uc(Et,Mt,y,Kt)}be&&Xt.render(y);for(let Pt=0,qt=wt.length;Pt<qt;Pt++){const Kt=wt[Pt];Ic(b,y,Kt,Kt.viewport)}}else Mt.length>0&&Uc(Et,Mt,y,I),be&&Xt.render(y),Ic(b,y,I)}B!==null&&$===0&&(Q.updateMultisampleRenderTarget(B),Q.updateRenderTargetMipmap(B)),X&&E.end(R),y.isScene===!0&&y.onAfterRender(R,y,I),St.resetDefaultState(),O=-1,W=null,v.pop(),v.length>0?(S=v[v.length-1],Q.setTextureUnits(S.state.textureUnits),Jt===!0&&Ut.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,P!==null&&P.renderEnd()};function kr(y,I,Z,X){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLightProbeGrid)S.pushLightProbeGrid(y);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Wt)){X&&Fe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Qt);const Et=it.update(y),Mt=y.material;Mt.visible&&b.push(y,Et,Mt,Z,Fe.z,null,I)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Wt))){const Et=it.update(y),Mt=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Fe.copy(y.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Fe.copy(Et.boundingSphere.center)),Fe.applyMatrix4(y.matrixWorld).applyMatrix4(Qt)),Array.isArray(Mt)){const wt=Et.groups;for(let Pt=0,qt=wt.length;Pt<qt;Pt++){const Kt=wt[Pt],Tt=Mt[Kt.materialIndex];Tt&&Tt.visible&&b.push(y,Et,Tt,Z,Fe.z,Kt,I)}}else Mt.visible&&b.push(y,Et,Mt,Z,Fe.z,null,I)}}const yt=y.children;for(let Et=0,Mt=yt.length;Et<Mt;Et++)kr(yt[Et],I,Z,X)}function Ic(y,I,Z,X){const{opaque:q,transmissive:yt,transparent:Et}=y;S.setupLightsView(Z),Jt===!0&&Ut.setGlobalState(R.clippingPlanes,Z),X&&x.viewport(G.copy(X)),q.length>0&&ya(q,I,Z),yt.length>0&&ya(yt,I,Z),Et.length>0&&ya(Et,I,Z),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Uc(y,I,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){const Tt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new gn(1,1,{generateMipmaps:!0,type:Tt?Dn:on,minFilter:Fi,samples:Math.max(4,C.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}const yt=S.state.transmissionRenderTarget[X.id],Et=X.viewport||G;yt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);const Mt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(At),Rt=R.getClearAlpha(),Rt<1&&R.setClearColor(16777215,.5),R.clear(),be&&Xt.render(Z);const qt=R.toneMapping;R.toneMapping=Gn;const Kt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Jt===!0&&Ut.setGlobalState(R.clippingPlanes,X),ya(y,Z,X),Q.updateMultisampleRenderTarget(yt),Q.updateRenderTargetMipmap(yt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ae=0,Re=I.length;ae<Re;ae++){const ve=I[ae],{object:de,geometry:Ge,material:bt,group:Ke}=ve;if(bt.side===Kn&&de.layers.test(X.layers)){const te=bt.side;bt.side=cn,bt.needsUpdate=!0,Nc(de,Z,X,Ge,bt,Ke),bt.side=te,bt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Q.updateMultisampleRenderTarget(yt),Q.updateRenderTargetMipmap(yt))}R.setRenderTarget(Mt,wt,Pt),R.setClearColor(At,Rt),Kt!==void 0&&(X.viewport=Kt),R.toneMapping=qt}function ya(y,I,Z){const X=I.isScene===!0?I.overrideMaterial:null;for(let q=0,yt=y.length;q<yt;q++){const Et=y[q],{object:Mt,geometry:wt,group:Pt}=Et;let qt=Et.material;qt.allowOverride===!0&&X!==null&&(qt=X),Mt.layers.test(Z.layers)&&Nc(Mt,I,Z,wt,qt,Pt)}}function Nc(y,I,Z,X,q,yt){P!==null&&q.isNodeMaterial&&P.setObject(y,q),y.onBeforeRender(R,I,Z,X,q,yt),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(R,I,Z,X,y,yt),q.transparent===!0&&q.side===Kn&&q.forceSinglePass===!1?(q.side=cn,q.needsUpdate=!0,R.renderBufferDirect(Z,I,X,q,y,yt),q.side=Hi,q.needsUpdate=!0,R.renderBufferDirect(Z,I,X,q,y,yt),q.side=Kn):R.renderBufferDirect(Z,I,X,q,y,yt),y.onAfterRender(R,I,Z,X,q,yt)}function Sa(y,I,Z){I.isScene!==!0&&(I=sn);const X=Y.get(y),q=S.state.lights,yt=S.state.shadowsArray,Et=q.state.version,Mt=ft.getParameters(y,q.state,yt,I,Z,S.state.lightProbeGridArray),wt=ft.getProgramCacheKey(Mt);let Pt=X.programs;X.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,X.fog=I.fog;const qt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;X.envMap=ct.get(y.envMap||X.environment,qt),X.envMapRotation=X.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Pt===void 0&&(y.addEventListener("dispose",In),Pt=new Map,X.programs=Pt);let Kt=Pt.get(wt);if(Kt!==void 0){if(X.currentProgram===Kt&&X.lightsStateVersion===Et)return Oc(y,Mt),Kt}else Mt.uniforms=ft.getUniforms(y),P!==null&&y.isNodeMaterial&&P.build(y,Z,Mt),y.onBeforeCompile(Mt,R),Kt=ft.acquireProgram(Mt,wt),Pt.set(wt,Kt),X.uniforms=Mt.uniforms;const Tt=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=Ut.uniform),Oc(y,Mt),X.needsLights=ef(y),X.lightsStateVersion=Et,X.needsLights&&(Tt.ambientLightColor.value=q.state.ambient,Tt.lightProbe.value=q.state.probe,Tt.sunLights.value=q.state.sun,Tt.sunLightShadows.value=q.state.sunShadow,Tt.directionalLights.value=q.state.directional,Tt.directionalLightShadows.value=q.state.directionalShadow,Tt.spotLights.value=q.state.spot,Tt.spotLightShadows.value=q.state.spotShadow,Tt.rectAreaLights.value=q.state.rectArea,Tt.ltc_1.value=q.state.rectAreaLTC1,Tt.ltc_2.value=q.state.rectAreaLTC2,Tt.pointLights.value=q.state.point,Tt.pointLightShadows.value=q.state.pointShadow,Tt.hemisphereLights.value=q.state.hemi,Tt.sunShadowMatrix.value=q.state.sunShadowMatrix,Tt.sunShadowCascade.value=q.state.sunShadowCascade,Tt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Tt.spotLightMatrix.value=q.state.spotLightMatrix,Tt.spotLightMap.value=q.state.spotLightMap,Tt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.lightProbeGrid=S.state.lightProbeGridArray.length>0,X.currentProgram=Kt,X.uniformsList=null,Kt}function Fc(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=lr.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Oc(y,I){const Z=Y.get(y);Z.outputColorSpace=I.outputColorSpace,Z.batching=I.batching,Z.batchingColor=I.batchingColor,Z.instancing=I.instancing,Z.instancingColor=I.instancingColor,Z.instancingMorph=I.instancingMorph,Z.skinning=I.skinning,Z.morphTargets=I.morphTargets,Z.morphNormals=I.morphNormals,Z.morphColors=I.morphColors,Z.morphTargetsCount=I.morphTargetsCount,Z.numClippingPlanes=I.numClippingPlanes,Z.numIntersection=I.numClipIntersection,Z.vertexAlphas=I.vertexAlphas,Z.vertexTangents=I.vertexTangents,Z.toneMapping=I.toneMapping}function Qd(y,I){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;M.setFromMatrixPosition(I.matrixWorld);for(let Z=0,X=y.length;Z<X;Z++){const q=y[Z];if(q.texture!==null&&q.boundingBox.containsPoint(M))return q}return null}function jd(y,I,Z,X,q){I.isScene!==!0&&(I=sn),Q.resetTextureUnits();const yt=I.fog,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?I.environment:null,Mt=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:jt.workingColorSpace,wt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Pt=ct.get(X.envMap||Et,wt),qt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Kt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!Z.morphAttributes.position,ae=!!Z.morphAttributes.normal,Re=!!Z.morphAttributes.color;let ve=Gn;X.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ve=R.toneMapping);const de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ge=de!==void 0?de.length:0,bt=Y.get(X),Ke=S.state.lights;if(Jt===!0&&(ie===!0||y!==W)){const pe=y===W&&X.id===O;Ut.setState(X,y,pe)}let te=!1;X.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Ke.state.version||bt.outputColorSpace!==Mt||q.isBatchedMesh&&bt.batching===!1||!q.isBatchedMesh&&bt.batching===!0||q.isBatchedMesh&&bt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&bt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&bt.instancing===!1||!q.isInstancedMesh&&bt.instancing===!0||q.isSkinnedMesh&&bt.skinning===!1||!q.isSkinnedMesh&&bt.skinning===!0||q.isInstancedMesh&&bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&bt.instancingMorph===!1&&q.morphTexture!==null||bt.envMap!==Pt||X.fog===!0&&bt.fog!==yt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Ut.numPlanes||bt.numIntersection!==Ut.numIntersection)||bt.vertexAlphas!==qt||bt.vertexTangents!==Kt||bt.morphTargets!==Tt||bt.morphNormals!==ae||bt.morphColors!==Re||bt.toneMapping!==ve||bt.morphTargetsCount!==Ge||!!bt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(te=!0):(te=!0,bt.__version=X.version);let xn=bt.currentProgram;te===!0&&(xn=Sa(X,I,q),P&&X.isNodeMaterial&&P.onUpdateProgram(X,xn,bt));let Un=!1,si=!1,Ki=!1;const ue=xn.getUniforms(),Ee=bt.uniforms;if(x.useProgram(xn.program)&&(Un=!0,si=!0,Ki=!0),X.id!==O&&(O=X.id,si=!0),bt.needsLights){const pe=Qd(S.state.lightProbeGridArray,q);bt.lightProbeGrid!==pe&&(bt.lightProbeGrid=pe,si=!0)}if(Un||W!==y){x.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ue.setValue(F,"projectionMatrix",y.projectionMatrix),ue.setValue(F,"viewMatrix",y.matrixWorldInverse);const ri=ue.map.cameraPosition;ri!==void 0&&ri.setValue(F,ye.setFromMatrixPosition(y.matrixWorld)),C.logarithmicDepthBuffer&&ue.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ue.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),W!==y&&(W=y,si=!0,Ki=!0)}if(bt.needsLights&&(Ke.state.sunShadowMap.length>0&&ue.setValue(F,"sunShadowMap",Ke.state.sunShadowMap,Q),Ke.state.directionalShadowMap.length>0&&ue.setValue(F,"directionalShadowMap",Ke.state.directionalShadowMap,Q),Ke.state.spotShadowMap.length>0&&ue.setValue(F,"spotShadowMap",Ke.state.spotShadowMap,Q),Ke.state.pointShadowMap.length>0&&ue.setValue(F,"pointShadowMap",Ke.state.pointShadowMap,Q)),q.isSkinnedMesh){ue.setOptional(F,q,"bindMatrix"),ue.setOptional(F,q,"bindMatrixInverse");const pe=q.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ue.setValue(F,"boneTexture",pe.boneTexture,Q))}q.isBatchedMesh&&(ue.setOptional(F,q,"batchingTexture"),ue.setValue(F,"batchingTexture",q._matricesTexture,Q),ue.setOptional(F,q,"batchingIdTexture"),ue.setValue(F,"batchingIdTexture",q._indirectTexture,Q),ue.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&ue.setValue(F,"batchingColorTexture",q._colorsTexture,Q));const ai=Z.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&N.update(q,Z,xn),(si||bt.receiveShadow!==q.receiveShadow)&&(bt.receiveShadow=q.receiveShadow,ue.setValue(F,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&I.environment!==null&&(Ee.envMapIntensity.value=I.environmentIntensity),Ee.dfgLUT!==void 0&&(Ee.dfgLUT.value=Vx()),si){if(ue.setValue(F,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&tf(Ee,Ki),yt&&X.fog===!0&&It.refreshFogUniforms(Ee,yt),It.refreshMaterialUniforms(Ee,X,j,K,S.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.lightProbeGrid){const pe=bt.lightProbeGrid;Ee.probesSH.value=pe.texture,Ee.probesMin.value.copy(pe.boundingBox.min),Ee.probesMax.value.copy(pe.boundingBox.max),Ee.probesResolution.value.copy(pe.resolution)}lr.upload(F,Fc(bt),Ee,Q)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(lr.upload(F,Fc(bt),Ee,Q),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ue.setValue(F,"center",q.center),ue.setValue(F,"modelViewMatrix",q.modelViewMatrix),ue.setValue(F,"normalMatrix",q.normalMatrix),ue.setValue(F,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const pe=X.uniformsGroups;for(let ri=0,Ji=pe.length;ri<Ji;ri++){const Bc=pe[ri];st.update(Bc,xn),st.bind(Bc,xn)}}return xn}function tf(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function ef(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(y,I,Z){const X=Y.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Y.get(y.texture).__webglTexture=I,Y.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){const Z=Y.get(y);Z.__webglFramebuffer=I,Z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,Z=0){B=y,J=I,$=Z;let X=null,q=!1,yt=!1;if(y){const Mt=Y.get(y);if(Mt.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(F.FRAMEBUFFER,Mt.__webglFramebuffer),G.copy(y.viewport),ot.copy(y.scissor),lt=y.scissorTest,x.viewport(G),x.scissor(ot),x.setScissorTest(lt),O=-1;return}else if(Mt.__webglFramebuffer===void 0)Q.setupRenderTarget(y);else if(Mt.__hasExternalTextures)Q.rebindTextures(y,Y.get(y.texture).__webglTexture,Y.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const qt=y.depthTexture;if(Mt.__boundDepthTexture!==qt){if(qt!==null&&Y.has(qt)&&(y.width!==qt.image.width||y.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(y)}}const wt=y.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(yt=!0);const Pt=Y.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pt[I])?X=Pt[I][Z]:X=Pt[I],q=!0):y.samples>0&&Q.useMultisampledRTT(y)===!1?X=Y.get(y).__webglMultisampledFramebuffer:Array.isArray(Pt)?X=Pt[Z]:X=Pt,G.copy(y.viewport),ot.copy(y.scissor),lt=y.scissorTest}else G.copy(ut).multiplyScalar(j).floor(),ot.copy(zt).multiplyScalar(j).floor(),lt=xe;if(Z!==0&&(X=U),x.bindFramebuffer(F.FRAMEBUFFER,X)&&x.drawBuffers(y,X),x.viewport(G),x.scissor(ot),x.setScissorTest(lt),q){const Mt=Y.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,Mt.__webglTexture,Z)}else if(yt){const Mt=I;for(let wt=0;wt<y.textures.length;wt++){const Pt=Y.get(y.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Pt.__webglTexture,Z,Mt)}}else if(y!==null&&Z!==0){const Mt=Y.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,Z)}O=-1};function kc(y){const I=Y.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=C.textureFormatReadable(y.format),I.__typeReadable=C.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,Z,X,q,yt,Et,Mt=0){if(!(y&&y.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(wt=wt[Et]),wt){x.bindFramebuffer(F.FRAMEBUFFER,wt);try{const Pt=y.textures[Mt],qt=Pt.format,Kt=Pt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);const Tt=kc(Pt);if(Tt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-X&&Z>=0&&Z<=y.height-q&&F.readPixels(I,Z,X,q,gt.convert(qt),gt.convert(Kt),yt)}finally{const Pt=B!==null?Y.get(B).__webglFramebuffer:null;x.bindFramebuffer(F.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,I,Z,X,q,yt,Et,Mt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(wt=wt[Et]),wt)if(I>=0&&I<=y.width-X&&Z>=0&&Z<=y.height-q){x.bindFramebuffer(F.FRAMEBUFFER,wt);const Pt=y.textures[Mt],qt=Pt.format,Kt=Pt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);const Tt=kc(Pt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),F.readPixels(I,Z,X,q,gt.convert(qt),gt.convert(Kt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Re=B!==null?Y.get(B).__webglFramebuffer:null;x.bindFramebuffer(F.FRAMEBUFFER,Re);const ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Gf(F,ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ae),F.deleteSync(ve),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,Z=0){const X=Math.pow(2,-Z),q=Math.floor(y.image.width*X),yt=Math.floor(y.image.height*X),Et=I!==null?I.x:0,Mt=I!==null?I.y:0;Q.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Et,Mt,q,yt),x.unbindTexture()},this.copyTextureToTexture=function(y,I,Z=null,X=null,q=0,yt=0){let Et,Mt,wt,Pt,qt,Kt,Tt,ae,Re;const ve=y.isCompressedTexture?y.mipmaps[yt]:y.image;if(Z!==null)Et=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,wt=Z.isBox3?Z.max.z-Z.min.z:1,Pt=Z.min.x,qt=Z.min.y,Kt=Z.isBox3?Z.min.z:0;else{const Ee=Math.pow(2,-q);Et=Math.floor(ve.width*Ee),Mt=Math.floor(ve.height*Ee),y.isDataArrayTexture?wt=ve.depth:y.isData3DTexture?wt=Math.floor(ve.depth*Ee):wt=1,Pt=0,qt=0,Kt=0}X!==null?(Tt=X.x,ae=X.y,Re=X.z):(Tt=0,ae=0,Re=0);const de=gt.convert(I.format),Ge=gt.convert(I.type);let bt;I.isData3DTexture?(Q.setTexture3D(I,0),bt=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Q.setTexture2DArray(I,0),bt=F.TEXTURE_2D_ARRAY):(Q.setTexture2D(I,0),bt=F.TEXTURE_2D),x.activeTexture(F.TEXTURE0),x.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),x.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),x.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const Ke=x.getParameter(F.UNPACK_ROW_LENGTH),te=x.getParameter(F.UNPACK_IMAGE_HEIGHT),xn=x.getParameter(F.UNPACK_SKIP_PIXELS),Un=x.getParameter(F.UNPACK_SKIP_ROWS),si=x.getParameter(F.UNPACK_SKIP_IMAGES);x.pixelStorei(F.UNPACK_ROW_LENGTH,ve.width),x.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve.height),x.pixelStorei(F.UNPACK_SKIP_PIXELS,Pt),x.pixelStorei(F.UNPACK_SKIP_ROWS,qt),x.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt);const Ki=y.isDataArrayTexture||y.isData3DTexture,ue=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){const Ee=Y.get(y),ai=Y.get(I),pe=Y.get(Ee.__renderTarget),ri=Y.get(ai.__renderTarget);x.bindFramebuffer(F.READ_FRAMEBUFFER,pe.__webglFramebuffer),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let Ji=0;Ji<wt;Ji++)Ki&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(y).__webglTexture,q,Kt+Ji),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(I).__webglTexture,yt,Re+Ji)),F.blitFramebuffer(Pt,qt,Et,Mt,Tt,ae,Et,Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);x.bindFramebuffer(F.READ_FRAMEBUFFER,null),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||Y.has(y)){const Ee=Y.get(y),ai=Y.get(I);x.bindFramebuffer(F.READ_FRAMEBUFFER,L),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let pe=0;pe<wt;pe++)Ki?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.__webglTexture,q,Kt+pe):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,q),ue?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ai.__webglTexture,yt,Re+pe):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ai.__webglTexture,yt),q!==0?F.blitFramebuffer(Pt,qt,Et,Mt,Tt,ae,Et,Mt,F.COLOR_BUFFER_BIT,F.NEAREST):ue?F.copyTexSubImage3D(bt,yt,Tt,ae,Re+pe,Pt,qt,Et,Mt):F.copyTexSubImage2D(bt,yt,Tt,ae,Pt,qt,Et,Mt);x.bindFramebuffer(F.READ_FRAMEBUFFER,null),x.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ue?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(bt,yt,Tt,ae,Re,Et,Mt,wt,de,Ge,ve.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(bt,yt,Tt,ae,Re,Et,Mt,wt,de,ve.data):F.texSubImage3D(bt,yt,Tt,ae,Re,Et,Mt,wt,de,Ge,ve):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,Tt,ae,Et,Mt,de,Ge,ve.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,Tt,ae,ve.width,ve.height,de,ve.data):F.texSubImage2D(F.TEXTURE_2D,yt,Tt,ae,Et,Mt,de,Ge,ve);x.pixelStorei(F.UNPACK_ROW_LENGTH,Ke),x.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),x.pixelStorei(F.UNPACK_SKIP_PIXELS,xn),x.pixelStorei(F.UNPACK_SKIP_ROWS,Un),x.pixelStorei(F.UNPACK_SKIP_IMAGES,si),yt===0&&I.generateMipmaps&&F.generateMipmap(bt),x.unbindTexture()},this.initRenderTarget=function(y){Y.get(y).__webglFramebuffer===void 0&&Q.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Q.setTextureCube(y,0):y.isData3DTexture?Q.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Q.setTexture2DArray(y,0):Q.setTexture2D(y,0),x.unbindTexture()},this.resetState=function(){J=0,$=0,B=null,x.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const Xx="87分版 測尖速",qx={strength:1,speed:3.8,amplified:!0,directions:[0,1,2,3,4,5,6,7],avoidRepeat:!0,avoidAxis:!0,turnSpeed:10,interval:2.5,autonomous:!0,interactive:!0,petSpeed:1,view:0,audio:{hit:.08,snap:.22,reach:.09,cooldown:1,envelopeFrequency:1.3,priority:"bass"},clips:["long:6","long:8","long:1","long:13"],motionBoost:20,particleBoost:30,clipSizes:{"long:1":{object:25,motion:50},"long:2":{object:50,motion:50},"long:3":{object:50,motion:50},"long:4":{object:50,motion:50},"long:5":{object:50,motion:50},"long:6":{object:50,motion:50},"long:7":{object:50,motion:50},"long:8":{object:50,motion:50},"long:9":{object:50,motion:50},"long:10":{object:50,motion:50},"long:11":{object:50,motion:50},"long:12":{object:50,motion:50},"long:13":{object:50,motion:50},"short:1":{object:50,motion:50},"short:2":{object:50,motion:50},"short:3":{object:50,motion:50},"short:8":{object:50,motion:50},"short:11":{object:50,motion:50},"short:12":{object:50,motion:50}},originalFlow:{enabled:!0,idle:.22,sensitivity:1.5,musicGain:.85,attack:.02,release:.1,overlap:.2,accent:1,threshold:.2,cooldown:.15,roles:{"long:1":"flow","long:2":"accent","long:4":"accent","long:9":"accent","long:12":"accent","long:13":"accent","long:3":"flow","long:5":"flow","long:6":"flow","long:7":"flow","long:8":"flow","long:10":"flow","long:11":"flow"},weights:{"long:8":1.3,"long:11":1.3,"long:1":1,"long:2":1,"long:3":1,"long:4":1,"long:5":1,"long:6":1,"long:7":1,"long:9":1,"long:10":1,"long:12":1,"long:13":1},loudnessSize:{enabled:!0,small:0,medium:.65,large:2,mediumAt:.4,largeAt:.9,transition:.2},backgroundMotion:1,accentSeconds:null}},od={name:Xx,settings:qx},Yx="87分版 尖剌版",$x={strength:1,speed:3.8,amplified:!0,directions:[0,1,2,3,4,5,6,7],avoidRepeat:!0,avoidAxis:!0,turnSpeed:10,interval:2.5,autonomous:!0,interactive:!0,petSpeed:1,view:0,audio:{hit:.08,snap:.22,reach:.09,cooldown:1,envelopeFrequency:1.3,priority:"bass"},clips:["long:4","long:5","long:7","long:12"],motionBoost:20,particleBoost:30,clipSizes:{"long:1":{object:25,motion:50},"long:2":{object:50,motion:50},"long:3":{object:50,motion:50},"long:4":{object:50,motion:50},"long:5":{object:50,motion:50},"long:6":{object:50,motion:50},"long:7":{object:50,motion:50},"long:8":{object:50,motion:50},"long:9":{object:50,motion:50},"long:10":{object:50,motion:50},"long:11":{object:50,motion:50},"long:12":{object:50,motion:50},"long:13":{object:50,motion:50},"short:1":{object:50,motion:50},"short:2":{object:50,motion:50},"short:3":{object:50,motion:50},"short:8":{object:50,motion:50},"short:11":{object:50,motion:50},"short:12":{object:50,motion:50}},originalFlow:{enabled:!0,idle:.22,sensitivity:1.5,musicGain:.85,attack:.02,release:.1,overlap:.2,accent:1,threshold:.2,cooldown:.15,roles:{"long:1":"flow","long:2":"accent","long:4":"accent","long:9":"accent","long:12":"both","long:13":"both","long:3":"flow","long:5":"flow","long:6":"flow","long:7":"both","long:8":"flow","long:10":"flow","long:11":"flow"},weights:{"long:8":1.3,"long:11":1.3,"long:1":1,"long:2":1,"long:3":1,"long:4":1,"long:5":1,"long:6":1,"long:7":1,"long:9":1,"long:10":1,"long:12":1,"long:13":1},loudnessSize:{enabled:!0,small:0,medium:.65,large:2,mediumAt:.4,largeAt:.9,transition:.2},backgroundMotion:1,accentSeconds:null}},yl={name:Yx,settings:$x},_r=[{name:"Pulse",description:"A breath of energy. Expand, soften, return."},{name:"Squash",description:"Weight meets rhythm. Compress and spring back."},{name:"Stretch",description:"Follow the tension. Reach out and recoil."},{name:"Spike Burst",description:"A sharp release. Uneven tendrils break the silhouette."},{name:"Ripple",description:"Small movements. A current across the surface."},{name:"Twist",description:"Turn from within. A fluid, winding gesture."},{name:"Bloom",description:"Open into the moment. Soft lobes unfold."},{name:"Wave",description:"Pass the energy. A rolling wave moves through the body."},{name:"Impact",description:"Gather, strike, release. A moment of maximum energy."},{name:"Flow",description:"Move with the melody. A continuous, trailing gesture."},{name:"Coalesce",description:"Round lobes pull apart, share a liquid bridge, then gather into one body."},{name:"Splash",description:"Heavy drops stretch thin liquid bridges, scatter, then pull back into the body."},{name:"Surge",description:"Heavy liquid lobes open, draw narrow waists, and gather with a scatter of tiny droplets."}],Zx=i=>i!=="Ripple";_r.filter(i=>Zx(i.name));const ki=Math.PI*2,Mi=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),di=(i,t,e)=>Math.exp(-Math.pow(Math.atan2(Math.sin(i-t),Math.cos(i-t))/e,2));function Vh(i){if(i<=0||i>=1)return 0;if(i<.16)return Math.sin(i/.16*Math.PI/2);const t=(i-.16)/.84;return Math.pow(1-t,1.4)*Math.cos(t*Math.PI*.68)}function ld(i){if(i<=0||i>=1)return 0;if(i<.18)return Math.sin(i/.18*Math.PI/2);if(i<.4)return 1;const t=(i-.4)/.6;return 1-t*t*(3-2*t)}function cd(i,t,e,n=0){const s=ld(i)*Mi(t),a=[],r=[];if(s<=0)return{arms:a,drops:r};for(let c=0;c<2;c++){const d=e+(c===0?0:2.35+.18*Math.sin(n)),f=s*(c===0?1:.74),h=.12*Math.sin(n+i*5+c),u=(m,_)=>{const p=m*f,g=_*s+h*m*f;return`${p*Math.cos(d)-g*Math.sin(d)},${p*Math.sin(d)+g*Math.cos(d)}`};a.push(`M${u(0,-.065)} C${u(.32,-.11)} ${u(.63,-.24)} ${u(.92,-.13)} C${u(1.12,-.055)} ${u(1.24,-.07)} ${u(1.43,-.14)} C${u(1.65,-.26)} ${u(1.77,-.39)} ${u(1.97,-.23)} C${u(2.22,-.03)} ${u(2.05,.29)} ${u(1.84,.26)} C${u(1.6,.23)} ${u(1.58,.08)} ${u(1.4,.065)} C${u(1.08,.025)} ${u(.86,.19)} ${u(.53,.16)} C${u(.3,.11)} ${u(.15,.07)} ${u(0,.065)} C${u(-.08,.065)} ${u(-.08,-.065)} ${u(0,-.065)} Z`)}const o=Mi((i-.09)/.83),l=Math.sin(Math.PI*o);for(let c=0;c<7;c++){const d=e+.64+c*.79+.18*Math.sin(n+c*3.1),f=.65+l*(.65+.7*(.5+.5*Math.sin(n+c*7)))*t,h=(c===2?.16:.045+.055*(.5+.5*Math.cos(n+c*4)))*l*t;h>.001&&r.push({x:Math.cos(d)*f,y:Math.sin(d)*f,rx:h*(1.25+l*.3),ry:h,angle:d})}return{arms:a,drops:r}}function Kx(i){if(i<=0||i>=1)return 0;if(i<.23)return Math.sin(i/.23*Math.PI/2);if(i<.51)return 1;const t=(i-.51)/.49;return 1-t*t*(3-2*t)}function Jx(i,t,e,n=0){const s=cd(i,t,e+.4,n).drops;if(!s.length)return[];const a=Math.round((3+Math.floor((.5+.5*Math.sin(n))*2.99))*1.5);return Array.from({length:a},(r,o)=>{const l=s[o%s.length],c=o>=s.length?.4:0;return{...l,x:(l.x*Math.cos(c)-l.y*Math.sin(c))*1.22,y:(l.x*Math.sin(c)+l.y*Math.cos(c))*1.22,angle:l.angle+c,rx:l.rx*.48*1.3,ry:l.ry*.48*1.3}})}function Ws(i,t,e,n,s=160,a=0,r=0){const o=Vh(t)*e,l=[],c=-.48+.2*Math.sin(r*.19)+.07*Math.sin(r*.43),d=.5+.5*Math.sin(r*.38),f=.5+.5*Math.sin(r*.29-.8);for(let h=0;h<s;h++){const u=h/s*ki;let m=.79-.018*d+.035*Math.cos(u-c-2.6)+(.24+.065*d)*di(u,c,.48)+(.12-.025*d)*di(u,c+2.35,.72)+.085*f*f*di(u,c+.18,.27),_=1,p=1,g=0,w=0;const T=.8+.16*Math.sin(u*3+a)+.09*Math.cos(u*5-a);if(i==="Surge"){const S=Kx(t)*Mi(e),A=n+S*.22*Math.sin(t*5+a),v=u-A;m*=1+S*(.24*Math.cos(v)+.22*Math.cos(2*v)-.18),m+=S*.06*Math.sin(3*u+a+t*4)}if(i==="Splash"){const S=ld(t)*e;m-=S*.13;for(let A=0;A<13;A++){const v=n+A*ki/13+.12*Math.sin(a+A*3);m+=S*(.09+.2*(.5+.5*Math.cos(A*5+a)))*di(u,v,.085)}}if(i==="Coalesce"&&t>0&&t<1){const S=Math.pow(Math.sin(Math.PI*Math.pow(t,.7)),.85),A=Mi(e/.85),v=S*A,E=n+.12*Math.sin(t*ki+a)*v,R=u-E,D=1.1*v,P=.88-.72*v,U=D*D+P*P,L=D*D*Math.cos(2*R)+Math.sqrt(Math.max(0,U*U-Math.pow(D,4)*Math.pow(Math.sin(2*R),2))),H=Math.sqrt(Math.max(.001,L)),J=1+.16*v*Math.cos(R)*Math.sin(a+t*4);m=(1-S)*m+S*H*J}if(i==="Pulse"&&(m+=o*(.42+.24*Math.cos(u*5+a)*T)),i==="Squash"&&(_+=o*.8,p-=o*.68,m+=.07*o*Math.sin(7*u+a)),i==="Stretch"&&(m+=o*(1.65*di(u,n,.24)-.14*(1-di(u,n,.8)))),i==="Spike Burst"||i==="Impact"){const S=i==="Impact",A=S?Vh(Mi((t-.09)/.91))*e:o;S&&t<.15&&(p-=Math.sin(t/.15*Math.PI)*e*.62,_+=Math.sin(t/.15*Math.PI)*e*.3);for(let v=0;v<9;v++){const E=v/9*ki+.11*Math.sin(v*4+a)+n;m+=A*(.62+.76*(.5+.5*Math.sin(v*8.2+a)))*di(u,E,.12+.025*Math.sin(v+a))}m-=A*.09}i==="Ripple"&&(m+=o*.18*Math.sin(u*11-t*11+a)*(.5+.5*Math.cos(u-n))),i==="Twist"&&(_-=o*.32,p+=o*.55,g=o*.8*Math.sin(Math.sin(u)*3.2+a*.2),m+=o*.04*Math.sin(5*u)),i==="Bloom"&&(m+=o*(.1+.95*Math.pow(.5+.5*Math.cos(6*u+a+.4*Math.sin(u*3)),2)*T)),i==="Wave"&&(_+=o*.45,w=o*.52*Math.sin(Math.cos(u)*3.5-t*7)),i==="Flow"&&(m+=o*1.4*di(u,n+.3*Math.sin(t*5),.26),g=o*.3*Math.sin(t*5),w=o*.24*Math.cos(t*6));let M=Math.cos(u)*m*_+g,b=Math.sin(u)*m*p+w;if(i==="Squash"||i==="Wave"||i==="Twist"){const S=Math.cos(u)*m,A=Math.sin(u)*m,v=M-S,E=b-A;M=S+v*Math.cos(n)-E*Math.sin(n),b=A+v*Math.sin(n)+E*Math.cos(n)}l.push({x:M,y:b})}return l}function Wh(i,t,e){const n=i.map((s,a)=>{const r=a*ki/i.length,o=Math.cos(r),l=Math.sin(r),c=s.x*o+s.y*l;let d=0;for(const f of t){const h=Mi(f[a].x*o+f[a].y*l,.17,2.4);d+=Math.log(h/c)}return Mi(c*Math.exp(d/Math.max(1,e)),.17,2.4)});return n.map((s,a)=>{const r=.76*s+.12*(n[(a+n.length-1)%n.length]+n[(a+1)%n.length]),o=a*ki/n.length;return{x:Math.cos(o)*r,y:Math.sin(o)*r}})}function Xh(i,t,e,n){const s=Math.ceil(n/.009),a=n/s;for(let r=0;r<s;r++)for(let o=0;o<i.length;o++){const l=o*ki/i.length,c=Math.cos(l),d=Math.sin(l),f=i[o],h=t[o];let u=f.x*c+f.y*d,m=h.x*c+h.y*d;m+=(e[o].x*c+e[o].y*d-u)*1500*a,m*=Math.exp(-36*a),u+=m*a,(u<.16||u>2.45)&&(u=Mi(u,.16,2.45),m=0),f.x=c*u,f.y=d*u,h.x=c*m,h.y=d*m}}const ds=(i,t=0,e=1)=>Math.max(t,Math.min(e,Number.isFinite(i)?i:t)),_o=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));class hd{fast=0;bed=0;previous=[0,0,0];flux=0;read(t,e,n,s,a=1){let r=0;for(const c of e)r+=Number.isFinite(c)?c*c:0;const o=n/(t.length*2),l=[[35,220],[220,2200],[2200,1e4]].map(([c,d])=>{let f=0,h=0;for(let u=Math.max(1,Math.ceil(c/o));u<Math.min(t.length,Math.ceil(d/o));u++){const m=Number.isFinite(t[u])?10**(t[u]/20):0;f+=m*m,h++}return Math.sqrt(f/Math.max(1,h))});return this.update(Math.sqrt(r/Math.max(1,e.length)),l,s,a)}update(t,e,n,s=1){n=ds(n,.001,.05),t=Math.max(0,Number.isFinite(t)?t:0)*ds(s,.3,3);const a=ds((t-.0015)/.0045),r=ds(Math.log1p(t*32)/Math.log(9))*a;this.fast=_o(this.fast,r,n,r>this.fast?70:22);const o=ds((this.fast-this.bed-.025)*2.7);this.bed=_o(this.bed,this.fast,n,3);let l=0,c=0,d=0;for(let f=0;f<3;f++){const h=Math.max(0,Number.isFinite(e[f])?e[f]:0);l+=Math.max(0,h-this.previous[f]),c+=h,d+=h*f/2,this.previous[f]=h}return this.flux=_o(this.flux,ds(l*50*(1/60)/n)*a,n,18),{energy:this.fast,contrast:o,flux:this.flux,brightness:c>1e-4?d/c:.5}}}function Qx(i,t){const e=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));return i<t.mediumAt?t.small+(t.medium-t.small)*e(i/t.mediumAt):t.medium+(t.large-t.medium)*e((i-t.mediumAt)/(t.largeAt-t.mediumAt))}const Ii=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),qh=(i=50)=>.5+i/100;class Sl{constructor(t=()=>Math.random()){this.random=t}random;voices=[];next=0;energy=0;wait=0;armed=!0;previous="";amplitude=null;step(t,e,n,s,a,r,o,l,c){t=Ii(t,0,.05),this.wait=Math.max(0,this.wait-t);const d=Ii(e.energy),f=d>this.energy?n.attack:n.release;this.energy+=(d-this.energy)*(1-Math.exp(-t/Math.max(.02,f)));const h=n.loudnessSize?.enabled?n.loudnessSize:null;if(h){const E=Qx(this.energy,h);this.amplitude??=h.small,this.amplitude+=(E-this.amplitude)*(1-Math.exp(-t/h.transition))}else this.amplitude=null;const u=this.amplitude??1,m=s.filter(E=>(n.weights[E.id]??1)>0),_=new Set(m.map(E=>E.id)),p=E=>n.roles[E.id]??"flow",g=m.filter(E=>p(E)!=="accent"),w=m.filter(E=>p(E)!=="flow");this.voices=this.voices.filter(E=>_.has(E.clip.id)&&E.age<E.duration);const T=E=>{const R=E.filter(U=>U.id!==this.previous),D=R.length?R:E;let P=this.random()*D.reduce((U,L)=>U+(n.weights[L.id]??1),0);return D.find(U=>(P-=n.weights[U.id]??1)<=0)??D.at(-1)},M=(E,R,D)=>{const P={clip:E,age:0,duration:R?n.accentSeconds??.55:l,direction:c(+E.id.split(":")[1]),seed:this.random()*Math.PI*2,accent:R,power:D};return this.voices.push(P),this.previous=E.id,P},b=t*o*(h?1:.55+this.energy*.8);if(this.next-=b,!g.length)this.next=0;else if(this.next<=0||!this.voices.some(E=>!E.accent)){const E=T(g);E&&M(E,!1,1),this.next=Math.max(.12,l*(1-n.overlap))}for(const E of this.voices)E.age+=E.accent?t*(n.accentSeconds==null?o:1):b;e.contrast<n.threshold*.45&&(this.armed=!0);let S;if(this.armed&&this.wait<=0&&e.energy>.04&&e.contrast>n.threshold){this.armed=!1,this.wait=n.cooldown;const E=T(w);if(E&&n.accent>0){const R=M(E,!0,Ii((.35+e.contrast*.65)*n.accent));["Splash","Surge"].includes(E.name)&&(S=R)}}this.voices=this.voices.slice(-7);const A=h?1:Ii(n.idle+this.energy*n.musicGain,0,1);return{layers:this.voices.map(E=>{const R=Ii(E.age/E.duration),D=E.accent?1:Math.sin(Math.PI*R)**.5;return{name:E.clip.name,phase:R,intensity:r*(E.accent?E.power:A),direction:E.direction,seed:E.seed,weight:D*(E.accent?.7:1),motionScale:qh(a[E.clip.id]?.motion)*u*(E.accent?1:n.backgroundMotion??1),objectScale:qh(a[E.clip.id]?.object)}}).filter(E=>E.phase<1),energy:this.energy,amplitude:this.amplitude,spray:S?{name:S.clip.name,intensity:Ii(r*S.power*u),direction:S.direction,seed:S.seed}:null}}}function Yh(i,t,e){const n=t.reduce((r,o)=>r+o.weight,0),s=Math.max(1,n),a=i.map(r=>({...r}));for(const r of t){const o=e(r),l=r.weight/s*r.motionScale*Ii(r.intensity/.15);for(let c=0;c<a.length;c++)a[c].x+=(o[c].x-i[c].x)*l,a[c].y+=(o[c].y-i[c].y)*l}return a}class bl{object=1;motion=1;last=null;step(t,e,n){e&&(this.last=e);const s=this.last?n[this.last]:void 0,a=o=>.5+Math.max(0,Math.min(100,Number.isFinite(o)?o:50))/100,r=1-Math.exp(-Math.max(0,Math.min(.05,t))*12);this.object+=(a(s?.object)-this.object)*r,this.motion+=(a(s?.motion)-this.motion)*r}}const ud=od.settings,Tr={smooth:{name:"圓滑版",source:od.name,settings:ud},spiky:{name:"尖刺版",source:yl.name,settings:yl.settings}},rn=160;class dd{constructor(t=ud,e=Math.random){this.settings=t,this.random=e,this.mixer=new Sl(e),this.points=Ws("Idle",0,0,0),this.velocity=this.points.map(()=>({x:0,y:0}))}settings;random;analysis=new hd;mixer;sizing=new bl;lastDirection=-1;axes=new Map;particles=[];velocity;elapsed=0;points;layers=[];features={energy:0,contrast:0,flux:0,brightness:.5};mixEnergy=0;objectScale=1;accent=0;accentDirection=0;tempo=1;setPreset(t){t!==this.settings&&(this.settings=t,this.mixer=new Sl(this.random),this.sizing=new bl,this.lastDirection=-1,this.axes.clear(),this.layers=[])}choose=t=>{const e=this.settings,n=e.directions.length?e.directions:[0];let s=n.filter(r=>(!e.avoidRepeat||r!==this.lastDirection)&&(!e.avoidAxis||![2,11].includes(t)||r%4!==this.axes.get(t)));s.length||(s=n);const a=s[Math.floor(this.random()*s.length)];return this.lastDirection=a,this.axes.set(t,a%4),a*Math.PI/4};step(t,e){const n=Math.min(t,.045);this.elapsed+=n,this.particles=this.particles.filter(u=>(u.age+=n)<u.duration);const s=this.settings,a=s.originalFlow,r=e?this.analysis.read(e.spectrum,e.wave,e.sampleRate,n,a.sensitivity):this.analysis.update(0,[0,0,0],n,a.sensitivity);this.features=r;const o=s.clips.map(u=>({id:u,name:_r[+u.split(":")[1]-1].name})),l=this.mixer.step(n,r,a,o,s.clipSizes,s.strength,s.speed*this.tempo,s.interval,this.choose);this.layers=l.layers,this.mixEnergy=l.energy,this.accent=0,l.spray&&["Splash","Surge"].includes(l.spray.name)&&(this.particles.push({...l.spray,age:0,duration:.8}),this.particles=this.particles.slice(-4),this.accent=l.spray.intensity,this.accentDirection=l.spray.direction);const c=l.layers.reduce((u,m)=>u+m.weight,0),d=c?l.layers.reduce((u,m)=>u+m.objectScale*m.weight,0)/c:1;this.sizing.step(n,"long:1",{"long:1":{object:(d-.5)*100,motion:50}}),this.objectScale=Math.max(.5,Math.min(1.5,this.sizing.object));const f=Ws("Idle",0,0,0,rn,0,this.elapsed),h=Yh(f,l.layers,u=>Ws(u.name,u.phase,u.intensity,u.direction,rn,u.seed,this.elapsed));Xh(this.points,this.velocity,Wh(f,[h],1),n)}stepLayers(t,e){const n=Math.min(t,.045);this.elapsed+=n,this.particles=this.particles.filter(o=>(o.age+=n)<o.duration),this.layers=e.layers,this.accent=0;const s=e.spray;s&&["Splash","Surge"].includes(s.name)&&this.settings.clips.some(o=>_r[+o.split(":")[1]-1].name===s.name)&&(this.particles.push({...s,age:0,duration:.8}),this.particles=this.particles.slice(-4),this.accent=s.intensity,this.accentDirection=s.direction),this.objectScale=Math.max(.5,Math.min(1.5,e.object));const a=Ws("Idle",0,0,0,rn,0,this.elapsed),r=Yh(a,e.layers,o=>Ws(o.name,o.phase,o.intensity,o.direction,rn,o.seed,this.elapsed));Xh(this.points,this.velocity,Wh(a,[r],1),n)}radii(t=new Float32Array(rn)){for(let e=0;e<rn;e++)t[e]=Math.hypot(this.points[e].x,this.points[e].y);return t}drops(){const t=[];for(const e of this.particles){const n=e.name==="Surge"?Jx(e.age/e.duration,e.intensity,e.direction,e.seed):cd(e.age/e.duration,e.intensity,e.direction,e.seed).drops;t.push(...n)}return t}get activeMotion(){return this.layers.reduce((t,e)=>!t||e.weight>t.weight?e:t,null)?.name??null}}const rc=3,jx=.5,tv=8;function Ar(i){return typeof i=="number"&&Number.isFinite(i)?Math.max(jx,Math.min(tv,i)):rc}function ev(i,t,e,n=1){let s=0,a=0;for(const f of t)s+=f*f,a=Math.max(a,Math.abs(f));const r=Math.sqrt(s/Math.max(1,t.length)),o=Math.max(0,Math.min(1,(r-8e-4)/.0012)),l=o*o*(3-2*o),c=Math.min(Ar(e)*n*l,a>0?.95/a:1),d=c>0?20*Math.log10(c):-1/0;for(let f=0;f<t.length;f++)t[f]*=c;for(let f=0;f<i.length;f++)i[f]+=d}const Ci=22050,nv=Math.PI*2,iv=.29,El=4096,sv=Float32Array.from({length:El},(i,t)=>Math.sin(nv*t/El)),we=i=>sv[(i-Math.floor(i))*El|0],Xi=i=>440*2**((i-69)/12);function _a(i){let t=i|0;return()=>(t=Math.imul(t,1664525)+1013904223|0)/2147483648}class Rr{constructor(t){this.seconds=t}seconds;jobs=[];add(t,e,n,s){this.jobs.push({at:t,length:e,gain:n,voice:s})}async finish(t,e=.25){const n=new Float32Array(Math.round(this.seconds*Ci));let s=performance.now();for(const{at:h,length:u,gain:m,voice:_}of this.jobs){const p=Math.round(h*Ci),g=Math.min(n.length-p,Math.round(u*Ci));for(let w=0;w<g;w+=4096){for(let T=w,M=Math.min(g,w+4096);T<M;T++)n[p+T]+=m*_(T/Ci);performance.now()-s>8&&(await new Promise(T=>setTimeout(T,0)),s=performance.now())}}const a=Math.round(.05*Ci),r=[];for(let h=0;h+a<=n.length;h+=a){let u=0;for(let m=h;m<h+a;m++)u+=n[m]*n[m];r.push(Math.sqrt(u/a))}r.sort((h,u)=>h-u);const o=r[Math.floor(r.length*.95)]||1,l=iv*1.08/o,c=Math.max(1,e*Ci),d=t.createBuffer(1,n.length,Ci),f=d.getChannelData(0);for(let h=0;h<n.length;h++)f[h]=Math.tanh(n[h]*l)*Math.min(1,h/c,(n.length-h)/c);return d}}const xi=(i=150,t=46,e=9)=>n=>we(t*n+(i-t)*(1-Math.exp(-30*n))/30)*Math.exp(-e*n);function Bi(i,t=190,e=18){const n=_a(i);let s=0;return a=>{const r=n(),o=r-s*.6;return s=r,o*.7*Math.exp(-e*a)+we(t*a)*.4*Math.exp(-35*a)}}function zi(i,t=90){const e=_a(i);let n=0;return s=>{const a=e();return n+=(a-n)*.35,(a-n)*Math.exp(-t*s)}}const ca=(i,t=3,e=1)=>{const n=Xi(i);return s=>(we(n*s)+.3*we(2*n*s))*Math.min(1,s*200)*Math.exp(-t*s)*Math.min(1,(e-s)*30)},wl=(i,t=2.2)=>e=>{let n=0;for(const s of i){const a=Xi(s);n+=we(a*e)+.25*we(2*a*e)*Math.exp(-4*e)}return n/i.length*Math.min(1,e*120)*Math.exp(-t*e)*(.85+.15*we(5*e))},fd=(i,t)=>e=>{let n=0;for(const s of i){const a=Xi(s);n+=we(a*e)+we((a+.7)*e)*.6}return n/i.length*Math.min(1,e/.6,(t-e)/.6)},Tl=(i,t=9)=>e=>{let n=0;for(const s of i){const a=Xi(s);for(let r=1;r<=4;r++)n+=we(a*r*e)/r}return n/i.length*.5*Math.min(1,e*300)*Math.exp(-t*e)},pd=i=>{const t=Xi(i);return e=>(we(t*e)+.4*we(3*t*e)*Math.exp(-10*e))*Math.exp(-7*e)};function av(i,t){const e=_a(i);let n=0;return s=>{const a=Math.min(1,s/t),r=e();return n+=(r-n)*(.6-.5*a),(r-n)*a*a}}function md(i){const n=i.createBuffer(1,Math.round(846720),22050),s=n.getChannelData(0);let a=91;const r=[[130.81,164.81,196],[110,130.81,164.81],[87.31,110,130.81],[98,123.47,146.83]];for(let o=0;o<s.length;o++){const l=o/22050,c=l%.6,d=Math.floor(l/2.4),f=Math.floor(d/4)%4,h=d%16<2,u=d%16>11,m=r[f],_=(h?.2:.65)*Math.exp(-c*24)*Math.sin(2*Math.PI*(43*c+3.8*(1-Math.exp(-c*28)))),p=.19*Math.sin(2*Math.PI*m[0]/2*l)*Math.exp(-c*5),g=m.reduce((M,b)=>M+Math.sin(2*Math.PI*b*l)+.3*Math.sin(2*Math.PI*(b+.6)*l),0)*.025*(.65+.35*Math.sin(l*.6));a=Math.imul(a,1664525)+1013904223|0;const w=a/2147483648*Math.exp(-(l%.3)*95)*(h?.01:u?.11:.055),T=Math.min(1,l*4,(38.4-l)*4);s[o]=Math.tanh((_+p+g+w)*1.3)*T}return n}function rv(i){const t=.4838709677419355,e=t*4,n=36,s=new Rr(n*e+1.5),a=[[57,60,64],[53,57,60],[55,60,64],[55,59,62]],r=[33,29,36,31],o=l=>l<4?"intro":l<8?"build":l<16?"drop":l<20?"break":l<24?"build":l<32?"drop2":"outro";for(let l=0;l<n;l++){const c=o(l),d=l*e,f=(l>>1)%4,h=c==="drop"||c==="drop2";(c==="break"||c==="build"&&l%4===0||c==="intro")&&s.add(d,e+.6,.18,fd(a[f],e+.6));for(let u=0;u<4;u++){const m=d+u*t;if(h?s.add(m,.5,1,xi(160,45,8)):c==="intro"||c==="outro"?s.add(m,.4,.5,xi(130,46,11)):c==="build"&&l%4<3&&s.add(m,.4,.45,xi(130,46,11)),h&&u%2===1&&s.add(m,.3,.45,Bi(l*8+u,220,16)),c!=="break"&&s.add(m+t/2,.2,h?.2:.1,zi(l*16+u,h?22:70)),h&&s.add(m+t/2,t/2,.5,ca(r[f]+12,4,t/2)),h)for(let _=0;_<4;_++)s.add(m+_*t/4,.05,_%2?.05:.08,zi(l*64+u*4+_,130))}if(h&&l%2===1)for(const u of[1.5,3.5])s.add(d+u*t,.3,.3,Tl(a[f].map(m=>m+12),10));if(c==="build"){const u=l%4,m=[2,4,8,16][u];for(let _=0;_<m*(u===3?.75:1);_++)s.add(d+_*e/m,.2,.12+.08*u+.1*_/m,Bi(l*100+_,230,24));u===0&&s.add(d,e*4,.18,av(l,e*4))}if(c==="break"||c==="drop2")for(let u=0;u<16;u++)s.add(d+u*t/4,.4,c==="break"?.22:.12,pd(a[f][u%3]+12*(1+(u>>2)%2)))}return s.finish(i)}function ov(i){const t=.7894736842105263,e=t*4,n=24,s=new Rr(n*e+2),a=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],r=[41,40,38,36],o=c=>(c>>1)*t+(c%2?t*.62:0),l=_a(7);for(let c=0;c<n;c++){const d=c*e,f=c%4,h=c<4,u=c===12||c===13,m=c>=22,_=c>=14&&!m;if(s.add(d,c===n-1?s.seconds-d:e,.006,()=>l()),s.add(d,e,h||m?.32:.26,wl(a[f],1.1)),s.add(d+t*2.5,e-t*2.5,.14,wl(a[f].slice(1),2)),h||u||m){if(u)for(let p=0;p<8;p++)s.add(d+o(p),.1,.05,zi(c*8+p,110));continue}for(const p of _?[0,1.75,2.5]:[0,2.5])s.add(d+p*t,.5,.75,xi(110,44,7));for(const p of[1,3])s.add(d+p*t,.35,.3,Bi(c*4+p,170,14));for(let p=0;p<8;p++)s.add(d+o(p),.1,p%2?.05:.08,zi(c*8+p,100));if(s.add(d,t*2.4,.5,ca(r[f],1.2,t*2.4)),s.add(d+2.5*t,t*1.4,.42,ca(_?r[f]+7:r[f],1.6,t*1.4)),_)for(const[p,g]of[[.5,72],[1.5,69],[2,67],[3,64]])s.add(d+p*t,.8,.12,pd(g+(f===3?-2:0)))}return s.finish(i)}function lv(i){const t=.5555555555555556,e=t*4,n=t/4,s=33,a=new Rr(s*e+1.5),r=[[52,55,59,62],[57,61,64,67]],o=[[0,40],[3,52],[6,40],[8,43],[10,45],[11,47],[14,52]];for(let l=0;l<s;l++){const c=l*e,d=(l>>1)%2,f=l<2,h=l>=19&&l<23,u=l===10||l===23,m=l===32,_=l>=11&&!h&&!u;if(m){a.add(c,1.2,1,xi(160,44,5)),a.add(c,1.2,.5,Tl(r[0].map(p=>p+12),3)),a.add(c,1.5,.3,zi(999,6));continue}if(u){for(let p=0;p<16;p++)a.add(c+p*n,.15,.2+p*.02,Bi(l*16+p,260-p*8,20));a.add(c,t,.9,xi());continue}if(h){a.add(c,.6,1,xi(140,44,6)),a.add(c+2*t,.5,.5,Bi(l,180,10));for(let p=0;p<8;p++)a.add(c+p*t/2,.08,.06,zi(l*8+p,120));a.add(c,e,.5,ca(40+(l%2?3:0),.6,e)),a.add(c,e+.4,.2,fd(r[d],e+.4));continue}for(const p of l%4===3?[0,3,6,10]:[0,6,10])a.add(c+p*n,.4,.9,xi(150,46,10));for(const p of[4,12])a.add(c+p*n,.3,.55,Bi(l*16+p,200,15));if(!f)for(const p of[7,9,15])a.add(c+p*n,.1,.1,Bi(l*16+p,200,30));for(let p=0;p<16;p++)a.add(c+p*n,.06,p%4===2?.1:.05,zi(l*32+p,p%8===6?30:140));if(!f){for(const[p,g]of o)a.add(c+p*n,n*1.8,.55,ca(g+(d?5:0),6,n*1.8));if(a.add(c+2*n,t,.14,wl(r[d],4)),_)for(const p of l>=24?[6,11,14]:[6,14])a.add(c+p*n,.25,l>=24?.32:.24,Tl(r[d].map(g=>g+12),12))}}return a.finish(i)}const Ni=10,Ks=4;function xo(i){const t=i%Ni;return t<Ks?Math.sin(Math.PI/2*t/Ks)**2:Math.cos(Math.PI/2*(t-Ks)/(Ni-Ks))**2}async function cv(i){const e=new Rr(120),n=[[62,66,69,73,76],[59,62,66,69,73],[55,59,62,66,73],[57,62,64,69]],s=_a(5);let a=0,r=0;for(let o=0;o<120;o+=Ni)if(e.add(o,Ni,.22,l=>{const c=o+l,d=xo(c);return(we(73.5*c)+.7*we(73.75*c)+.5*we(110.25*c))*(.3+.7*d)}),e.add(o,Ni,.35,l=>{const c=s();return a+=(c-a)*.08,r+=(a-r)*.08,r*xo(o+l)**1.5}),o/Ni%2===1){const l=Xi(74+[0,-5,2,-3][(o/Ni/2|0)%4]);e.add(o+Ks-.6,9,.12,c=>(we(l*c)+.5*we(2.76*l*c)*Math.exp(-.6*c)+.25*we(5.4*l*c)*Math.exp(-1.2*c))*Math.min(1,c*60)*Math.exp(-.35*c)*(.9+.1*we(3.2*c)))}for(let o=0;o*20<120;o++){const l=o*20,c=Math.min(23,120-l),d=n[o%n.length];e.add(l,c,.3,f=>{let h=0;for(const u of d){const m=Xi(u);h+=we(m*f)+.6*we((m+.4)*f)}return h/d.length*Math.min(1,f/3,(c-f)/3)*(.1+.9*xo(l+f))})}return e.finish(i,0)}const je=[{name:"原版",bpm:100,make:async i=>md(i)},{name:"電子",bpm:124,make:rv},{name:"慢板",bpm:76,make:ov},{name:"放克",bpm:108,make:lv},{name:"冥想",loop:!0,listen:.2,tempo:.35,make:cv}],hv=.17,uv=.05,dv=1.5;class fv{context=null;analyser=null;listen=null;output=null;sync=null;syncOffset=0;source=null;stream=null;micGain=rc;element=null;url=null;demoBuffer=null;demoStartedAt=0;demoOffset=0;demoSongs=new Map;demoTrack=0;onTrack;spectrum=new Float32Array(1024);wave=new Float32Array(2048);volume=.65;kind=null;label="";paused=!1;onEnded;async init(){if(!this.context){const t=window.AudioContext??window.webkitAudioContext;this.context=new t,this.analyser=this.context.createAnalyser(),this.analyser.fftSize=2048,this.analyser.smoothingTimeConstant=0,this.listen=this.context.createGain(),this.listen.connect(this.analyser),this.output=this.context.createGain(),this.output.gain.value=this.volume,this.sync=this.context.createDelay(.5),this.output.connect(this.sync),this.sync.connect(this.context.destination)}await this.context.resume(),this.sync.delayTime.value=this.syncDelay()}syncDelay(){const t=this.context,e=t.outputLatency??t.baseLatency??0,n=Math.max(0,(Number.isFinite(e)?e:0)-uv);return Math.max(0,Math.min(.5,hv+this.syncOffset-n))}setSyncOffset(t){this.syncOffset=Number.isFinite(t)?t:0,this.sync&&this.context&&this.sync.delayTime.setTargetAtTime(this.syncDelay(),this.context.currentTime,.05)}read(){return!this.analyser||!this.context||this.context.state!=="running"||this.paused||!this.kind?null:(this.analyser.getFloatFrequencyData(this.spectrum),this.analyser.getFloatTimeDomainData(this.wave),this.kind==="mic"&&ev(this.spectrum,this.wave,this.micGain,dv),{spectrum:this.spectrum,wave:this.wave,sampleRate:this.context.sampleRate})}release(){if(this.source){try{this.source instanceof AudioBufferSourceNode&&this.source.stop()}catch{}this.source.disconnect()}this.source=null,this.element&&(this.element.pause(),this.element.src="",this.element=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.url&&(URL.revokeObjectURL(this.url),this.url=null),this.kind=null,this.paused=!1}song(t){let e=this.demoSongs.get(t);return e||(e=je[t].make(this.context),this.demoSongs.set(t,e)),e}startDemo(t){const e=this.context,n=e.createBufferSource();n.buffer=this.demoBuffer,n.loop=!!je[this.demoTrack].loop,this.listen.gain.value=je[this.demoTrack].listen??1,n.connect(this.listen),n.connect(this.output),n.start(0,Math.min(t,this.demoBuffer.duration-.01)),n.onended=()=>{n===this.source&&this.kind==="demo"&&!this.paused&&this.playSong(this.followingSong())},this.source=n,this.demoStartedAt=e.currentTime-t}followingSong(){const t=je.map((e,n)=>n).filter(e=>!je[e].loop);return t[(t.indexOf(this.demoTrack)+1)%t.length]??0}async playSong(t){const e=await this.song(t);if(!(this.kind!=="demo"||this.paused)){if(this.source){const n=this.source;this.source=null;try{n.stop()}catch{}n.disconnect()}this.demoTrack=t,this.demoBuffer=e,this.startDemo(0),this.song(this.followingSong()),this.onTrack?.()}}async demo(t){await this.init();const e=t??(this.kind==="demo"?(this.demoTrack+1)%je.length:this.demoTrack),n=await this.song(e);this.release(),this.demoTrack=e,this.demoBuffer=n,this.startDemo(0),this.kind="demo",this.label="Demo",this.song(this.followingSong())}get demoSong(){return{index:this.demoTrack,total:je.length,...je[this.demoTrack]}}async file(t){await this.init(),this.release(),this.url=URL.createObjectURL(t);const e=new Audio(this.url);e.preload="auto",e.onended=()=>this.onEnded?.(),this.element=e,this.source=this.context.createMediaElementSource(e),this.listen.gain.value=1,this.source.connect(this.listen),this.source.connect(this.output),await e.play(),this.kind="file",this.label=t.name}async microphone(){await this.init();const t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});this.release(),this.stream=t,this.source=this.context.createMediaStreamSource(t),this.listen.gain.value=1,this.source.connect(this.listen),t.getAudioTracks()[0]?.addEventListener("ended",()=>this.onEnded?.()),this.kind="mic",this.label="麥克風"}setMicSensitivity(t){this.micGain=Ar(t)}async setPaused(t){if(!(!this.kind||!this.context||t===this.paused)&&(this.paused=t,this.kind==="file"&&this.element&&(t?this.element.pause():(await this.context.resume(),await this.element.play())),this.kind==="mic"&&!t&&await this.context.resume(),this.kind==="demo"))if(t){const e=this.context.currentTime-this.demoStartedAt;this.demoOffset=je[this.demoTrack].loop?e%this.demoBuffer.duration:e;const n=this.source;n.stop(),n.disconnect(),this.source=null}else await this.context.resume(),this.startDemo(this.demoOffset)}setVolume(t){this.volume=t,this.output&&this.context&&this.output.gain.setTargetAtTime(t,this.context.currentTime,.05)}get playback(){if(this.element)return{position:this.element.currentTime,duration:Number.isFinite(this.element.duration)?this.element.duration:0};if(this.kind==="demo"&&this.context&&this.demoBuffer){const t=this.demoBuffer.duration,e=this.paused?this.demoOffset:this.context.currentTime-this.demoStartedAt;return{position:je[this.demoTrack].loop?(e%t+t)%t:Math.max(0,Math.min(t,e)),duration:t}}return{position:0,duration:0}}seek(t){const{duration:e}=this.playback;if(!e)return;const n=Math.max(0,Math.min(e-.01,t));if(this.element)this.element.currentTime=n;else if(this.kind==="demo"){if(this.paused){this.demoOffset=n;return}const s=this.source;s.stop(),s.disconnect(),this.startDemo(n)}}stop(){this.release()}}const $h={type:"change"},oc={type:"start"},gd={type:"end"},Ya=new nc,Zh=new kn,pv=Math.cos(70*As.DEG2RAD),Pe=new k,an=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vo=1e-6;class mv extends qp{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ws.ROTATE,MIDDLE:ws.DOLLY,RIGHT:ws.PAN},this.touches={ONE:xs.ROTATE,TWO:xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new ii,this._lastTargetPosition=new k,this._quat=new ii().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xl,this._sphericalDelta=new xl,this._scale=1,this._panOffset=new k,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new k,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_v.bind(this),this._onPointerDown=gv.bind(this),this._onPointerUp=xv.bind(this),this._onContextMenu=wv.bind(this),this._onMouseWheel=yv.bind(this),this._onKeyDown=Sv.bind(this),this._onTouchStart=bv.bind(this),this._onTouchMove=Ev.bind(this),this._onMouseDown=vv.bind(this),this._onMouseMove=Mv.bind(this),this._interceptControlDown=Tv.bind(this),this._interceptControlUp=Av.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();const t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($h),this.update(),this.state=ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Pe.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ya.origin.copy(this.object.position),Ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ya.direction))<pv?this.object.lookAt(this.target):(Zh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ya.intersectPlane(Zh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>vo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vo||this._lastTargetPosition.distanceToSquared(this.target)>vo?(this.dispatchEvent($h),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?an/60*this.autoRotateSpeed*t:an/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pe.copy(s).sub(this.target);let a=Pe.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,a=e-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function gv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function _v(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function xv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gd),this.state=ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function vv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ws.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case ws.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case ws.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(oc)}function Mv(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function yv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(oc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(gd))}function Sv(i){this.enabled!==!1&&this._handleKeyDown(i)}function bv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case xs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case xs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(oc)}function Ev(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function wv(i){this.enabled!==!1&&i.preventDefault()}function Tv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Av(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const fi=512,Rv=.62,Kh={value:.15,width:7},Cv=.022,Pv=.003,Lv=[{azimuth:[-150,-110],elevation:[-4,22],value:.32},{azimuth:[105,140],elevation:[-2,16],value:.22}],Mo={azimuth:[-78,-30],elevation:[30,35],value:1.35},$a={azimuth:58,elevation:26,radius:2.2,value:1.6},Za=180/Math.PI,Al=(i,t)=>{const e=Math.min(1,Math.max(0,t/i+.5));return e*e*(3-2*e)},Ka=(i,[t,e],n)=>Al(n,i-t)*Al(n,e-i);function Dv(i,t,e,n){const s=Math.asin(Math.max(-1,Math.min(1,t)))*Za,a=Math.atan2(i,-e)*Za;let r=s<0?Cv:Pv;r+=Kh.value*Math.exp(-((s/Kh.width)**2))*(.55+.45*Math.cos(a/Za));for(const c of Lv)r+=c.value*Ka(a,c.azimuth,3)*Ka(s,c.elevation,3);r+=Mo.value*Ka(a,Mo.azimuth,n)*Ka(s,Mo.elevation,n);const o=(a-$a.azimuth)*Math.cos(s/Za),l=s-$a.elevation;return r+=$a.value*Al(n*.6,$a.radius-Math.hypot(o,l)),r}function Jh(i,t){const e=t?.image??document.createElement("canvas");e.width=e.height=fi;const n=e.getContext("2d"),s=n.createImageData(fi,fi),a=4-3.4*Math.min(1,Math.max(0,i));for(let o=0;o<fi;o++)for(let l=0;l<fi;l++){const c=(l+.5)/fi*2-1,d=1-(o+.5)/fi*2,f=c*c+d*d,h=(o*fi+l)*4;if(f>1){s.data[h]=s.data[h+1]=s.data[h+2]=0,s.data[h+3]=255;continue}const u=Math.sqrt(1-f),m=2*u*c,_=2*u*d,p=2*u*u-1,g=Rv*Dv(m,_,p,a),w=g<=.0031308?12.92*g:1.055*Math.pow(Math.min(1,g),1/2.4)-.055;s.data[h]=s.data[h+1]=s.data[h+2]=Math.round(Math.min(1,w)*255),s.data[h+3]=255}n.putImageData(s,0,0);const r=t??new $u(e);return r.colorSpace=tn,r.needsUpdate=!0,r}const Le=160,cr=2,me=Le*cr,Pi=30,fs=Math.PI*2,Iv=1/240,Uv=.06,Nv=24,_t=96,De=3.6,oe=2*De/_t,yo=[-1,1,-_t,_t],Li=.12,Qh=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};class Fv{mesh;geometry=new En;position;ringS=new Float32Array(Pi+1);cos=new Float32Array(me);sin=new Float32Array(me);radii=new Float32Array(me);edgeX=new Float32Array(Le);edgeZ=new Float32Array(Le);segX=new Float32Array(Le);segZ=new Float32Array(Le);segInv=new Float32Array(Le);segLen=new Float32Array(Le);cellStart=new Int32Array(_t*_t+1);cellItems=new Int32Array(Le*64);fill=new Int32Array(_t*_t);box=new Int32Array(4);lo=0;hi=_t;normal;index;u=new Float32Array(_t*_t);phi=new Float32Array(_t*_t);diag=new Float32Array(_t*_t);band=new Uint8Array(_t*_t);su=new Float64Array(3);se=new Float64Array(3);gy=new Float32Array(_t*_t);gv=new Float32Array(_t*_t);gin=new Uint8Array(_t*_t);tmp=new Float32Array(_t*_t);restArea=0;q=1;vq=0;sx=0;lastH=0;lastRef=1;sz=0;vsx=0;vsz=0;cx=0;cz=0;cvx=0;cvz=0;started=!1;meanRadius=1;maxRadius=1;cost=0;constructor(t){const e=1+me*Pi;this.position=new Float32Array(e*3);for(let a=0;a<=Pi;a++)this.ringS[a]=Math.sin(Math.PI/2*(a/Pi));for(let a=0;a<me;a++)this.cos[a]=Math.cos(a/me*fs),this.sin[a]=Math.sin(a/me*fs);const n=[],s=(a,r)=>1+(r-1)*me+(a%me+me)%me;for(let a=0;a<me;a++)n.push(0,s(a+1,1),s(a,1));for(let a=1;a<Pi;a++)for(let r=0;r<me;r++){const o=s(r,a),l=s(r+1,a),c=s(r,a+1),d=s(r+1,a+1);n.push(o,l,d,o,d,c)}this.index=new Uint32Array(n),this.normal=new Float32Array(e*3),this.geometry.setIndex(new _n(this.index,1)),this.geometry.setAttribute("position",new _n(this.position,3).setUsage(Xc)),this.geometry.setAttribute("normal",new _n(this.normal,3).setUsage(Xc)),this.mesh=new Ie(this.geometry,t),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1}get height(){return this.lastH}swayAt(t,e){const n=Math.min(1.6,Math.max(0,t)/this.lastRef),s=n*Math.sqrt(n);return e.x=this.sx*s,e.z=this.sz*s,e}excite(t,e,n,s=.45){const a=s*s;for(let r=0;r<_t;r++)for(let o=0;o<_t;o++){const l=r*_t+o;if(!this.gin[l])continue;const c=-De+(o+.5)*oe-t,d=-De+(r+.5)*oe-e;this.gv[l]+=n*Math.exp(-(c*c+d*d)/a)}}carried={x:0,z:0};nudge(t,e){this.vq-=t*2.4,this.vsx+=Math.cos(e)*t*1.6,this.vsz+=Math.sin(e)*t*1.6}indexSegments(){const t=this.cellStart,e=this.cellItems,n=Li+oe;t.fill(0);const s=(o,l)=>{const c=(o+1)%Le;l[0]=Math.max(0,Math.floor((Math.min(this.edgeX[o],this.edgeX[c])-n+De)/oe)),l[1]=Math.min(_t-1,Math.floor((Math.max(this.edgeX[o],this.edgeX[c])+n+De)/oe)),l[2]=Math.max(0,Math.floor((Math.min(this.edgeZ[o],this.edgeZ[c])-n+De)/oe)),l[3]=Math.min(_t-1,Math.floor((Math.max(this.edgeZ[o],this.edgeZ[c])+n+De)/oe))},a=this.box;for(let o=0;o<Le;o++){s(o,a);for(let l=a[2];l<=a[3];l++)for(let c=a[0];c<=a[1];c++)t[l*_t+c+1]++}for(let o=0;o<_t*_t;o++)t[o+1]+=t[o];const r=this.fill;r.set(t.subarray(0,_t*_t));for(let o=0;o<Le;o++){s(o,a);for(let l=a[2];l<=a[3];l++)for(let c=a[0];c<=a[1];c++){const d=r[l*_t+c]++;d<e.length&&(e[d]=o)}}}wallDistance(t,e){const n=Math.floor((t+De)/oe),s=Math.floor((e+De)/oe);if(n<0||s<0||n>=_t||s>=_t)return Li;const a=s*_t+n,r=this.cellStart[a],o=Math.min(this.cellStart[a+1],this.cellItems.length),l=this.edgeX,c=this.edgeZ,d=this.segX,f=this.segZ,h=this.segInv;let u=Li*Li;for(let m=r;m<o;m++){const _=this.cellItems[m],p=t-l[_],g=e-c[_],w=d[_],T=f[_];let M=(p*w+g*T)*h[_];M=M<0?0:M>1?1:M;const b=p-w*M,S=g-T*M,A=b*b+S*S;A<u&&(u=A)}return Math.sqrt(u)}solveSurface(t){const{u:e,phi:n,diag:s,band:a,lo:r,hi:o}=this,l=(d,f)=>Math.min(1,Math.max(.1,d/(d-f)));for(let d=r;d<o;d++)for(let f=r;f<o;f++){const h=d*_t+f;if(a[h]=0,n[h]>=0){e[h]=0;continue}let u=4+t;n[h-1]>=0&&(u+=1/l(n[h],n[h-1])-1),n[h+1]>=0&&(u+=1/l(n[h],n[h+1])-1),n[h-_t]>=0&&(u+=1/l(n[h],n[h-_t])-1),n[h+_t]>=0&&(u+=1/l(n[h],n[h+_t])-1),s[h]=u}const c=1.7;for(let d=0;d<Nv;d++)for(let f=0;f<2;f++)for(let h=r;h<o;h++)for(let u=r+(h+f+r&1);u<o;u+=2){const m=h*_t+u;if(n[m]>=0)continue;let _=t;n[m-1]<0&&(_+=e[m-1]),n[m+1]<0&&(_+=e[m+1]),n[m-_t]<0&&(_+=e[m-_t]),n[m+_t]<0&&(_+=e[m+_t]),e[m]+=c*(_/s[m]-e[m])}for(let d=r;d<o;d++)for(let f=r;f<o;f++){const h=d*_t+f;if(n[h]<0)continue;let u=0,m=0;for(let _=0;_<4;_++){const p=h+yo[_];n[p]<0&&(u+=e[p]*(1-1/l(n[p],n[h])),m++)}m&&(e[h]=u/m,a[h]=1)}for(let d=r+1;d<o-1;d++)for(let f=r+1;f<o-1;f++){const h=d*_t+f;if(n[h]<0||a[h])continue;let u=0,m=0;for(let _=0;_<4;_++){const p=yo[_],g=h+p;a[g]===1&&(u+=2*e[g]-e[g+p],m++)}m&&(e[h]=u/m,a[h]=2)}}smoothGrad(t,e,n,s){const a=(e+De)/oe-.5,r=(n+De)/oe-.5,o=Math.floor(a),l=Math.floor(r);if(o<1||l<1||o>_t-3||l>_t-3){s[0]=this.sample(t,e,n),s[1]=0,s[2]=0;return}const c=a-o,d=r-l,f=Ja(c),h=Ja(d),u=Qa(c,0),m=Qa(d,1);let _=0,p=0,g=0;for(let w=0;w<4;w++){const T=(l-1+w)*_t+o-1,M=t[T],b=t[T+1],S=t[T+2],A=t[T+3],v=f[0]*M+f[1]*b+f[2]*S+f[3]*A;_+=h[w]*v,g+=m[w]*v,p+=h[w]*(u[0]*M+u[1]*b+u[2]*S+u[3]*A)}s[0]=_,s[1]=p/oe,s[2]=g/oe}smoothGrad2(t,e,n,s,a,r){const o=(n+De)/oe-.5,l=(s+De)/oe-.5,c=Math.floor(o),d=Math.floor(l);if(c<1||d<1||c>_t-3||d>_t-3){a[0]=this.sample(t,n,s),a[1]=0,a[2]=0,r[0]=this.sample(e,n,s),r[1]=0,r[2]=0;return}const f=o-c,h=l-d,u=Ja(f),m=Ja(h),_=Qa(f,0),p=Qa(h,1);let g=0,w=0,T=0,M=0,b=0,S=0;for(let A=0;A<4;A++){const v=(d-1+A)*_t+c-1,E=t[v],R=t[v+1],D=t[v+2],P=t[v+3],U=e[v],L=e[v+1],H=e[v+2],J=e[v+3],$=u[0]*E+u[1]*R+u[2]*D+u[3]*P,B=u[0]*U+u[1]*L+u[2]*H+u[3]*J;g+=m[A]*$,T+=p[A]*$,w+=m[A]*(_[0]*E+_[1]*R+_[2]*D+_[3]*P),M+=m[A]*B,S+=p[A]*B,b+=m[A]*(_[0]*U+_[1]*L+_[2]*H+_[3]*J)}a[0]=g,a[1]=w/oe,a[2]=T/oe,r[0]=M,r[1]=b/oe,r[2]=S/oe}sample(t,e,n){const s=(e+De)/oe-.5,a=(n+De)/oe-.5,r=Math.max(0,Math.min(_t-2,Math.floor(s))),o=Math.max(0,Math.min(_t-2,Math.floor(a))),l=Math.min(1,Math.max(0,s-r)),c=Math.min(1,Math.max(0,a-o)),d=o*_t+r,f=t[d]+(t[d+1]-t[d])*l,h=t[d+_t]+(t[d+_t+1]-t[d+_t])*l;return f+(h-f)*c}update(t,e,n,s){const a=performance.now();t=Math.min(Math.max(t,0),.05);for(let B=0;B<Le;B++){const O=e[(B+Le-1)%Le],W=e[B],G=e[(B+1)%Le],ot=e[(B+2)%Le];for(let At=0;At<cr;At++){const Rt=At/cr,Lt=Rt*Rt,K=Lt*Rt,j=.5*(2*W+(-O+G)*Rt+(2*O-5*W+4*G-ot)*Lt+(-O+3*W-3*G+ot)*K);this.radii[B*cr+At]=Math.min(De-2*oe,Math.max(.05,j*n))}const lt=B/Le*fs;this.edgeX[B]=Math.cos(lt)*e[B]*n,this.edgeZ[B]=Math.sin(lt)*e[B]*n}for(let B=0;B<Le;B++){const O=(B+1)%Le,W=this.edgeX[O]-this.edgeX[B],G=this.edgeZ[O]-this.edgeZ[B],ot=W*W+G*G;this.segX[B]=W,this.segZ[B]=G,this.segInv[B]=ot>1e-12?1/ot:0,this.segLen[B]=Math.sqrt(ot)}this.indexSegments();let r=0,o=0,l=0,c=0;for(let B=0;B<me;B++){const O=this.radii[B];r+=O*O,o+=O*O*O*this.cos[B],l+=O*O*O*this.sin[B],c+=O}o=2/3*o/r,l=2/3*l/r,r*=.5*fs/me,this.meanRadius=c/me,this.started||(this.restArea=r,this.cx=o,this.cz=l,this.started=!0);const d=Math.max(1,Math.ceil(t/Iv)),f=t/d;if(t>0){const B=(o-this.cx)/t,O=(l-this.cz)/t,W=(B-this.cvx)/t+this.carried.x,G=(O-this.cvz)/t+this.carried.z;this.cx=o,this.cz=l,this.cvx=B,this.cvz=O;const ot=Math.min(1.3,Math.max(.55,Math.pow(this.restArea/r,s.volume))),lt=s.firmness*.55,At=s.damping*.7,Rt=s.firmness*.4,Lt=s.damping*.55;for(let ht=0;ht<d;ht++)this.vq+=(lt*(ot-this.q)-At*this.vq)*f,this.q+=this.vq*f,this.vsx+=(-Rt*this.sx-Lt*this.vsx-Math.max(-30,Math.min(30,W))*.35)*f,this.vsz+=(-Rt*this.sz-Lt*this.vsz-Math.max(-30,Math.min(30,G))*.35)*f,this.sx+=this.vsx*f,this.sz+=this.vsz*f;this.q=Math.min(1.6,Math.max(.4,this.q));const K=Math.sqrt(this.sx*this.sx+this.sz*this.sz),j=.35;K>j&&(this.sx*=j/K,this.sz*=j/K)}const h=s.thickness*this.q;this.lastH=h,this.lastRef=Math.max(.05,s.thickness);const u=Math.max(.15,.25+.4*s.edge),{gy:m,gv:_,gin:p,tmp:g,u:w,phi:T}=this;let M=0;for(let B=0;B<me;B++)M=Math.max(M,this.radii[B]);const b=Math.max(1,Math.floor((De-M)/oe)-4),S=Math.min(_t-1,_t-b);this.lo=b,this.hi=S,this.maxRadius=M;for(let B=0;B<_t;B++){const O=-De+(B+.5)*oe,W=B<b||B>=S;for(let G=0;G<_t;G++){const ot=B*_t+G;if(W||G<b||G>=S){T[ot]=1,p[ot]=0,m[ot]=0,_[ot]=0,w[ot]=0,g[ot]=0;continue}const lt=-De+(G+.5)*oe;let At=(Math.atan2(O,lt)/fs+1)%1*me;const Rt=Math.floor(At)%me;At-=Math.floor(At);const Lt=this.radii[Rt]*(1-At)+this.radii[(Rt+1)%me]*At;T[ot]=Math.sqrt(lt*lt+O*O)-Lt,T[ot]>=0&&p[ot]&&(p[ot]=0,m[ot]=0,_[ot]=0,g[ot]=0)}}this.solveSurface(oe*oe/(u*u));for(let B=b;B<S;B++){const O=B*_t;for(let W=b;W<S;W++){const G=O+W;if(!(T[G]>=0)&&!p[G]){let ot=0,lt=0,At=0;for(let Rt=0;Rt<4;Rt++){const Lt=G+yo[Rt];p[Lt]&&(ot+=m[Lt],lt+=_[Lt],At++)}p[G]=1,m[G]=At?ot/At:0,_[G]=At?lt/At:0}}}const A=s.firmness,v=s.damping,E=s.ripple*s.ripple/(oe*oe);for(let B=0;B<d;B++){for(let O=b;O<S;O++)for(let W=b;W<S;W++){const G=O*_t+W;if(!p[G])continue;const ot=m[G],lt=(p[G-1]?m[G-1]:0)+(p[G+1]?m[G+1]:0)+(p[G-_t]?m[G-_t]:0)+(p[G+_t]?m[G+_t]:0)-4*ot,At=_[G-1]+_[G+1]+_[G-_t]+_[G+_t]-4*_[G];_[G]+=(-A*ot-v*_[G]+E*lt)*f+Uv*At}for(let O=b;O<S;O++){const W=O*_t;for(let G=b;G<S;G++){const ot=W+G;p[ot]&&(m[ot]+=_[ot]*f)}}}for(let B=b;B<S;B++){const O=B*_t;for(let W=b;W<S;W++){const G=O+W;(!Number.isFinite(m[G])||!Number.isFinite(_[G]))&&(m[G]=0,_[G]=0),g[G]=p[G]?m[G]:0}}const R=this.position,D=this.normal,P=Math.max(.05,s.thickness),U=this.su,L=this.se,H=Math.max(0,s.meniscus),J=(B,O,W,G,ot,lt,At,Rt,Lt)=>{if(H>0&&G<H){const Ft=H-G,ut=H-Math.sqrt(Math.max(0,H*H-Ft*Ft));O+=Rt*ut,W+=Lt*ut;let zt=Rt*(H-ut),xe=Ft,Wt=Lt*(H-ut);const Jt=Math.sqrt(zt*zt+xe*xe+Wt*Wt)||1;zt/=Jt,xe/=Jt,Wt/=Jt;const ie=Qh(.6*H,H,G);ot=zt+(ot-zt)*ie,lt=xe+(lt-xe)*ie,At=Wt+(At-Wt)*ie}const K=Math.min(1.6,G/P),j=K*Math.sqrt(K);R[B*3]=O+this.sx*j,R[B*3+1]=G,R[B*3+2]=W+this.sz*j;const ht=Math.sqrt(ot*ot+lt*lt+At*At)||1;D[B*3]=ot/ht,D[B*3+1]=lt/ht,D[B*3+2]=At/ht},$=(B,O,W,G,ot,lt)=>{const At=Ov(G),Rt=kv(G),Lt=Math.min(1,G/.45),K=Lt*Lt*(3-2*Lt),j=G<.45?6*Lt*(1-Lt)/.45:0,ht=Math.max(0,h*At+L[0]*K),Ft=h*Rt*ot+L[1]*K+L[0]*j*ot,ut=h*Rt*lt+L[2]*K+L[0]*j*lt,zt=Math.sqrt(ot*ot+lt*lt)||1;J(B,O,W,ht,-Ft,1,-ut,-ot/zt,-lt/zt)};this.smoothGrad2(w,g,0,0,U,L),$(0,0,0,Math.min(1,Math.max(0,U[0])),U[1],U[2]);for(let B=1;B<=Pi;B++){const O=this.ringS[B];for(let W=0;W<me;W++){const G=1+(B-1)*me+W,ot=this.radii[W],lt=O*ot*this.cos[W],At=O*ot*this.sin[W];if(B===Pi){const Lt=this.radii[(W+me-1)%me],j=(this.radii[(W+1)%me]-Lt)/(2*fs/me),ht=this.cos[W]*ot+this.sin[W]*j,Ft=this.sin[W]*ot-this.cos[W]*j,ut=Math.sqrt(ht*ht+Ft*Ft)||1;J(G,lt,At,0,ht/ut,0,Ft/ut,ht/ut,Ft/ut);continue}this.smoothGrad2(w,g,lt,At,U,L);let Rt=U[0];if(Rt<.3){const Lt=this.wallDistance(lt,At);if(Lt<Li){const K=1-Qh(.35*Li,Li,Lt);Rt+=(Lt*Math.sqrt(U[1]*U[1]+U[2]*U[2])-Rt)*K}}$(G,lt,At,Math.min(1,Math.max(1e-5,Rt)),U[1],U[2])}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.cost=performance.now()-a}}function Ov(i){return Math.sqrt(Math.max(0,i*(2-i)))}function kv(i){return Math.min(60,(1-i)/Math.sqrt(Math.max(1e-6,i*(2-i))))}const Bv=[new Float64Array(4),new Float64Array(4)];let zv=0;function Ja(i){const t=Bv[zv^=1],e=i*i,n=e*i,s=1-i;return t[0]=s*s*s/6,t[1]=(3*n-6*e+4)/6,t[2]=(-3*n+3*e+3*i+1)/6,t[3]=n/6,t}const Hv=[new Float64Array(4),new Float64Array(4)];function Qa(i,t){const e=Hv[t];return e[0]=-((1-i)*(1-i))/2,e[1]=(3*i*i-4*i)/2,e[2]=(-3*i*i+2*i+1)/2,e[3]=i*i/2,e}const Gv=i=>.12+.15*Math.min(1,Math.max(0,(i-.616)/(.866-.616))),Vv=1.85,Rl={dots:"#ff9a2e",ring:"#38d8ff"};class Wv{constructor(t=Math.random){this.random=t}random;uniforms={uEyeOn:{value:0},uEyeStyle:{value:0},uEyeColor:{value:new $t(Rl.dots)},uEyeCenter:{value:new Dt},uEyeRight:{value:new Dt(1,0)},uEyeUp:{value:new Dt(0,-1)},uEyeSize:{value:.13},uEyeGap:{value:Vv},uEyeStretch:{value:1},uBlink:{value:0},uGaze:{value:new Dt},uHappy:{value:0},uShock:{value:0},uSpiral:{value:0},uSpin:{value:0},uHeart:{value:0},uPeek:{value:0}};on=0;blinkAge=-1;nextBlink=2;doubleBlink=!1;pointer=null;wander={x:0,z:.4,next:2};center={x:0,z:0};gaze={x:0,y:0};sway={x:0,z:0};raise=.12;setStyle(t,e){this.uniforms.uEyeStyle.value=t==="dots"?0:1,this.uniforms.uEyeColor.value.set(e||Rl[t])}look(t,e){this.pointer={x:t,z:e,age:0}}update(t,e,n,s,a={x:0,z:0},r=null){const o=this.uniforms;if(this.on+=((e?1:0)-this.on)*(1-Math.exp(-t*6)),o.uEyeOn.value=this.on,this.on<.001)return;const l=s.matrixWorld.elements,c=Math.hypot(l[0],l[2])||1,d=l[0]/c,f=l[2]/c;o.uEyeRight.value.set(d,f),o.uEyeUp.value.set(f,-d);const h=-l[9];if(o.uEyeStretch.value=1+.75*(Math.min(3,1/Math.max(.33,Math.abs(h)))-1),this.raise=Gv(Math.abs(h)),r)return this.express(t,n,a,r);o.uHappy.value=o.uShock.value=o.uSpiral.value=o.uHeart.value=o.uPeek.value=0,this.nextBlink-=t,this.blinkAge<0&&this.nextBlink<=0&&(this.blinkAge=0,this.doubleBlink=this.random()<.2,this.nextBlink=2.2+this.random()*3.3);let u=0;if(this.blinkAge>=0){this.blinkAge+=t;const U=this.doubleBlink?.42:.16,L=this.blinkAge%.21/.16;u=this.blinkAge<U&&L<1?Math.sin(Math.PI*L):0,this.blinkAge>=U&&(this.blinkAge=-1)}o.uBlink.value=u;const m=Math.max(.3,n.meanRadius);let _,p;if(this.pointer&&(this.pointer.age+=t)<2.5)_=this.pointer.x,p=this.pointer.z;else{if(this.pointer=null,(this.wander.next-=t)<=0){const U=this.random()<.35,L=this.random()*Math.PI*2,H=m*(1.2+this.random()*1.6);this.wander.x=U?-o.uEyeUp.value.x*3:Math.cos(L)*H,this.wander.z=U?-o.uEyeUp.value.y*3:Math.sin(L)*H,this.wander.next=1.4+this.random()*2.8}_=this.wander.x,p=this.wander.z}const g=o.uEyeUp.value.x*this.raise*m,w=o.uEyeUp.value.y*this.raise*m,T=_-g,M=p-w,b=Math.hypot(T,M)||1,S=Math.min(.1*m,b*.12),A=g+T/b*S,v=w+M/b*S,E=1-Math.exp(-t*12);this.center.x+=(A-this.center.x)*E,this.center.z+=(v-this.center.z)*E,n.swayAt(n.height*.85,this.sway),o.uEyeCenter.value.set(a.x+this.center.x+this.sway.x,a.z+this.center.z+this.sway.z);const R=(T*o.uEyeRight.value.x+M*o.uEyeRight.value.y)/b,D=(T*o.uEyeUp.value.x+M*o.uEyeUp.value.y)/b,P=Math.min(1,b/(m*1.5));this.gaze.x+=(R*P-this.gaze.x)*E,this.gaze.y+=(D*P-this.gaze.y)*E,o.uGaze.value.set(this.gaze.x,this.gaze.y),o.uEyeSize.value=.15*m}express(t,e,n,s){const a=this.uniforms,r=Math.max(.3,e.meanRadius),o=Math.cos(s.tilt),l=Math.sin(s.tilt),c=a.uEyeRight.value,d=a.uEyeUp.value,f=c.x*o-c.y*l,h=c.x*l+c.y*o;c.set(f,h),d.set(h,-f),a.uBlink.value=s.blink,a.uHappy.value=s.happy,a.uShock.value=s.shock,a.uSpiral.value=s.spiral,a.uSpin.value=s.spin,a.uHeart.value=s.heart,a.uPeek.value=s.peek;const u=1-Math.exp(-t*12),m=(d.x*this.raise+s.gazeX*.1+s.facingX*.26)*r,_=(d.y*this.raise+s.gazeZ*.1+s.facingZ*.26)*r;this.center.x+=(m-this.center.x)*u,this.center.z+=(_-this.center.z)*u,e.swayAt(e.height*.85,this.sway),a.uEyeCenter.value.set(n.x+this.center.x+this.sway.x,n.z+this.center.z+this.sway.z);const p=s.gazeX*c.x+s.gazeZ*c.y,g=s.gazeX*d.x+s.gazeZ*d.y,w=Math.hypot(p,g),T=w>1?1/w:1;this.gaze.x+=(p*T-this.gaze.x)*u,this.gaze.y+=(g*T-this.gaze.y)*u,a.uGaze.value.set(this.gaze.x,this.gaze.y),a.uEyeSize.value=.15*r*(1+.14*s.wide)}}const Xv=`
uniform float uEyeOn;
uniform float uEyeStyle;
uniform vec3 uEyeColor;
uniform vec2 uEyeCenter;
uniform vec2 uEyeRight;
uniform vec2 uEyeUp;
uniform float uEyeSize;
uniform float uEyeGap;
uniform float uEyeStretch;
uniform float uBlink;
uniform vec2 uGaze;
uniform float uHappy;
uniform float uShock;
uniform float uSpiral;
uniform float uSpin;
uniform float uHeart;
uniform float uPeek;

float segment(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  return length(p - a - ab * clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0));
}
// Expression strokes in eye units; each returns a distance.
float closedCurve(vec2 p, float sag, float half_) { // ‿ closed lid
  float x = clamp(p.x, -half_, half_);
  return length(vec2(p.x - x, p.y + sag * (1.0 - (x / half_) * (x / half_))));
}
float happyArc(vec2 p, float r, float drop) { // ∩
  float d = abs(length(p - vec2(0.0, -drop)) - r);
  return p.y < -drop - 0.05 ? 1e3 : d;
}
float shockMark(vec2 p, vec2 tip, vec2 end) { // > (left eye; mirrored for the right)
  return min(segment(p, vec2(end.x, end.y), tip), segment(p, vec2(end.x, -end.y), tip));
}

// Dizzy: distance to a turning spiral (pitch in eye units); the eyes turn opposite ways.
float spiralLine(vec2 p, float mirror, float pitch, float reach) {
  float r = length(p);
  float a = atan(p.y, p.x * mirror) + uSpin;
  float turns = r / pitch - a / 6.2831853;
  return r > reach ? 1e3 : abs(fract(turns + 0.5) - 0.5) * pitch;
}
float dot2(vec2 v) { return dot(v, v); }
// Heart (Inigo Quilez's exact distance), point down, about 1.4 wide; negative inside.
float heartDist(vec2 p) {
  p = (p + vec2(0.0, 0.92)) / 1.75;
  p.x = abs(p.x);
  float d = p.y + p.x > 1.0 ? sqrt(dot2(p - vec2(0.25, 0.75))) - 0.35355339
    : sqrt(min(dot2(p - vec2(0.0, 1.0)), dot2(p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y);
  return d * 1.75;
}
// A tap while asleep opens the right eye a crack.
float lidOf(float mirror) { return mirror < 0.0 ? mix(uBlink, min(uBlink, 0.45), uPeek) : uBlink; }

// One eye in eye units (radius 1). mirror is -1 for the right eye. Returns glow intensity.
float eyeRing(vec2 p, float mirror) {
  vec2 o = p;
  float lid = lidOf(mirror);
  p.y /= max(0.06, 1.0 - lid);
  float r = length(p);
  float ring = 1.0 - smoothstep(0.09, 0.15, abs(r - 0.78));
  float pupil = 1.0 - smoothstep(0.22, 0.3, length(p - uGaze * 0.32));
  float inner = 0.16 * (1.0 - smoothstep(0.62, 0.72, r));
  float halo = 0.35 * exp(-6.0 * max(r - 0.85, 0.0)) * smoothstep(0.7, 0.9, r);
  float open_ = (ring + pupil + inner + halo) * (1.0 - smoothstep(0.75, 0.92, lid));
  float stroke = 0.0;
  stroke += smoothstep(0.75, 0.92, lid) * (1.0 - smoothstep(0.08, 0.14, closedCurve(o, 0.24, 0.72)));
  float g = mix(open_ + stroke, 1.0 - smoothstep(0.09, 0.15, happyArc(o, 0.72, 0.3)), uHappy);
  g = mix(g, 1.0 - smoothstep(0.08, 0.14, shockMark(vec2(o.x * mirror, o.y), vec2(0.45, 0.0), vec2(-0.5, 0.62))), uShock);
  if (uSpiral > 0.001) g = mix(g, 1.0 - smoothstep(0.05, 0.1, spiralLine(o, mirror, 0.3, 0.9)), uSpiral);
  if (uHeart > 0.001) {
    float h = heartDist(o);
    g = mix(g, 0.85 * (1.0 - smoothstep(-0.02, 0.05, h)) + 0.35 * exp(-7.0 * max(h, 0.0)), uHeart);
  }
  return g;
}
float eyeDots(vec2 p, float mirror) {
  // LED matrix: the whole pattern moves with the gaze, so the eye is always a
  // tidy rounded 5×5 (a dot at the centre, 21 dots inside the outline).
  float cell = 0.42;
  float lid = lidOf(mirror);
  vec2 o = p;
  p -= uGaze * 0.3;
  vec2 c = floor(p / cell + 0.5) * cell;
  vec2 q = c;
  q.y /= max(0.08, 1.0 - lid);
  float open_ = step(length(q), 1.0) * (1.0 - step(0.85, lid));
  // Expressions light other cells of the same matrix (not moved by the gaze).
  vec2 e = floor(o / cell + 0.5) * cell;
  float closed = step(0.85, lid) * step(closedCurve(e, 0.42, 0.84), 0.2);
  float happy = step(happyArc(e, 0.84, 0.42), 0.16);
  float shock = step(shockMark(vec2(e.x * mirror, e.y), vec2(0.42, 0.0), vec2(-0.42, 0.84)), 0.12);
  // Dizzy on the matrix: an outer and an inner arc turning, offset by half a turn.
  float er = length(e), turn = fract((atan(e.y, e.x * mirror) + uSpin) / 6.2831853);
  float spiral = er < 0.1 ? 1.0 : er < 0.7 ? step(fract(turn + 0.5), 0.55) : er < 1.25 ? step(turn, 0.72) : 0.0;
  // Pixel heart: .X.X. / XXXXX / XXXXX / .XXX. / ..X..
  vec2 k = floor(o / cell + 0.5);
  float ax = abs(k.x);
  float heart = step(abs(k.y), 2.0) * step(ax, 2.0) * (
    (k.y > 1.5 ? step(abs(ax - 1.0), 0.1) : 0.0) + (abs(k.y) < 1.5 && k.y > -0.5 ? 1.0 : 0.0) +
    (abs(k.y + 1.0) < 0.5 ? step(ax, 1.0) : 0.0) + (k.y < -1.5 ? step(ax, 0.1) : 0.0));
  float face = max(max(max(uHappy, uShock), closed), max(uSpiral, uHeart));
  vec2 at = mix(c, e, face);
  float lit = mix(mix(max(open_, closed), happy, step(0.5, uHappy)), shock, step(0.5, uShock));
  lit = mix(mix(lit, spiral, step(0.5, uSpiral)), heart, step(0.5, uHeart));
  float d = length(mix(p, o, face) - at);
  float dot_ = 1.0 - smoothstep(0.27 * cell, 0.36 * cell, d);
  float bloom = 0.45 * exp(-d / (0.22 * cell));
  return lit * (dot_ + bloom);
}
float petEyes(vec3 worldPos, vec3 worldNormal) {
  if (uEyeOn <= 0.001) return 0.0;
  vec2 d = worldPos.xz - uEyeCenter;
  vec2 e = vec2(dot(d, uEyeRight), dot(d, uEyeUp) / uEyeStretch) / uEyeSize;
  float up = smoothstep(0.35, 0.65, worldNormal.y);
  vec2 l = e + vec2(uEyeGap, 0.0), r = e - vec2(uEyeGap, 0.0);
  float g = uEyeStyle < 0.5 ? eyeDots(l, 1.0) + eyeDots(r, -1.0) : eyeRing(l, 1.0) + eyeRing(r, -1.0);
  return g * up * uEyeOn;
}
`,ln=[{id:"top-left",name:"左上角",x:0,y:0,rx:.38,ry:.4},{id:"top",name:"上方",x:.5,y:0,rx:.36,ry:.36},{id:"top-right",name:"右上角",x:1,y:0,rx:.38,ry:.4},{id:"right",name:"右側",x:1,y:.5,rx:.34,ry:.4},{id:"bottom-right",name:"右下角",x:1,y:1,rx:.38,ry:.4},{id:"bottom",name:"下方",x:.5,y:1,rx:.36,ry:.36},{id:"bottom-left",name:"左下角",x:0,y:1,rx:.38,ry:.4},{id:"left",name:"左側",x:0,y:.5,rx:.34,ry:.4},{id:"center-left",name:"中央左上",x:.43,y:.43,rx:.32,ry:.38},{id:"center-right",name:"中央右上",x:.57,y:.43,rx:.32,ry:.38},{id:"center-bottom",name:"中央下方",x:.5,y:.6,rx:.36,ry:.3}],Cr=[{name:"電光藍",group:"鮮明",color:"#168CFF",brightness:75},{name:"桃紅",group:"鮮明",color:"#EF25DC",brightness:65},{name:"藍紫",group:"鮮明",color:"#6555FF",brightness:80},{name:"青綠",group:"鮮明",color:"#25E8BF",brightness:65},{name:"橘紅",group:"鮮明",color:"#FF7025",brightness:70},{name:"薄荷綠",group:"鮮明",color:"#28DBAC",brightness:65},{name:"淡紫藍",group:"鮮明",color:"#8D9AFF",brightness:75},{name:"冰青藍",group:"鮮明",color:"#25DCEC",brightness:65},{name:"霧灰",group:"柔和",color:"#BDCADB",brightness:70},{name:"柔青",group:"柔和",color:"#83E2E8",brightness:70},{name:"蜜桃",group:"柔和",color:"#FFC5A3",brightness:70},{name:"奶油黃",group:"柔和",color:"#FFF0A1",brightness:65},{name:"柔薄荷",group:"柔和",color:"#A8E8BE",brightness:70},{name:"櫻花粉",group:"柔和",color:"#F6AECA",brightness:70},{name:"天空藍",group:"柔和",color:"#A1C8FF",brightness:75},{name:"淡紫",group:"柔和",color:"#B6BAFF",brightness:75}];function qv(i="#A1C8FF",t=75,e=!0){return{background:"appearance",enabled:e,brightness:100,zones:Object.fromEntries(ln.map((n,s)=>[n.id,{enabled:!0,color:i,brightness:Math.round(t*(s>=8?1:s%2===0?.8:.9))}]))}}function _d(i){if(!i||typeof i!="object")return!1;const t=i,e=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<=100;return(t.background===void 0||["appearance","black","white"].includes(t.background))&&typeof t.enabled=="boolean"&&e(t.brightness)&&!!t.zones&&Object.keys(t.zones).length===ln.length&&ln.every(({id:n})=>{const s=t.zones[n];return!!s&&typeof s.enabled=="boolean"&&/^#[0-9a-f]{6}$/i.test(s.color)&&e(s.brightness)})}const Yv=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4;function jh(i){return[1,3,5].map(t=>Yv(parseInt(i.slice(t,t+2),16)/255))}const $v=[{id:"volume",name:"音量"},{id:"bass",name:"低頻"},{id:"mid",name:"中頻"},{id:"treble",name:"高頻"}];function Zv(){return{sources:[],color:"#168CFF",sensitivity:1,strength:.85,release:.6}}function Ls(){return{mode:"fixed",period:4,depth:.6,sensitivity:1.5,beatDepth:.75,zones:{}}}const hr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));function Kv(i,t){const e=Ls();if(!i||typeof i!="object")return e;const n=i,s=(a,r,o,l)=>typeof a=="number"&&Number.isFinite(a)?hr(a,o,l):r;(n.mode==="breathe"||n.mode==="rhythm")&&(e.mode=n.mode),e.period=s(n.period,4,2,12),e.depth=s(n.depth,.6,0,1),e.sensitivity=s(n.sensitivity,e.sensitivity,.5,3),e.beatDepth=s(n.beatDepth,e.beatDepth,0,1);for(const a of t){const r=n.zones?.[a];if(!r||typeof r!="object")continue;const o=Zv();e.zones[a]={sources:$v.map(l=>l.id).filter(l=>Array.isArray(r.sources)&&r.sources.includes(l)),color:typeof r.color=="string"&&/^#[0-9a-f]{6}$/i.test(r.color)?r.color:o.color,sensitivity:s(r.sensitivity,o.sensitivity,.5,3),strength:s(r.strength,o.strength,0,1),release:s(r.release,o.release,.1,3)}}return e}class Jv{settings=Ls();phase=0;beat=0;configure(t){t.mode!==this.settings.mode&&this.reset(),this.settings={...Ls(),...structuredClone(t)}}reset(){this.phase=0,this.beat=0}step(t,e){if(!Number.isFinite(t)||t<=0)return;if(t=Math.min(t,.1),this.settings.mode==="breathe"){this.phase=(this.phase+t/this.settings.period)%1;return}if(this.settings.mode!=="rhythm")return;const n=o=>Number.isFinite(o)?hr(o):0,s=Math.max(n(e.bass),n(e.volume)*.6),a=hr(.55/this.settings.sensitivity,0,.95),r=hr((s-a)/(1-a));this.beat+=(r-this.beat)*(1-Math.exp(-t*(r>this.beat?30:7)))}get breatheAlpha(){return this.settings.mode==="breathe"?1-this.settings.depth*(.5-.5*Math.cos(this.phase*Math.PI*2)):1}get beatScale(){return this.settings.mode==="rhythm"?1-this.settings.beatDepth*(1-this.beat):1}}const On=ln.length;class Qv{uniforms={uResolution:{value:new Dt(1,1)},uViewOffset:{value:new Dt(0,0)},uZoneRect:{value:ln.map(t=>new Se(t.x,t.y,t.rx*1.4,t.ry*1.4))},uZoneColor:{value:ln.map(()=>new k)},uZoneGain:{value:new Array(On).fill(0)},uPulse:{value:new Array(On).fill(0)},uPulseColor:{value:ln.map(()=>new k)},uBase:{value:new k},uLightBase:{value:1},uBreathe:{value:0},uLightScale:{value:1},uLightsOn:{value:0}};mesh;lights=null;dynamics=new Jv;motion=!1;constructor(){const t=new nn({uniforms:this.uniforms,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`${xd}
        void main() {
          vec2 uv = (gl_FragCoord.xy - uViewOffset) / uResolution;
          uv.y = 1.0 - uv.y;
          gl_FragColor = vec4(backdropDisplay(uv), 1.0);
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1});t.toneMapped=!1,this.mesh=new Ie(new Vn(2,2),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100}configure(t,e,n){this.lights=t;const s=this.uniforms;s.uBase.value.set(...jh(e)),s.uLightBase.value=n?1:0,ln.forEach((a,r)=>{const o=t.zones[a.id];s.uZoneColor.value[r].set(...jh(o.color)),s.uZoneGain.value[r]=t.enabled&&o.enabled?o.brightness/100*(t.brightness/100):0}),t.enabled||this.dynamics.reset(),this.refreshOn()}refreshOn(){const t=this.uniforms;t.uLightsOn.value=t.uZoneGain.value.some(e=>e>0)||t.uPulse.value.some(e=>e>.001)||t.uBreathe.value>0?1:0,this.mesh.visible=t.uLightsOn.value>0}setMotion(t){this.motion=!!t,t&&this.dynamics.configure(t)}update(t,e){const n=this.uniforms,s=this.lights,a=this.motion&&!!s?.enabled;a&&e&&this.dynamics.step(t,e);const r=this.dynamics,o=a?r.settings.mode:"fixed";n.uBreathe.value=o==="breathe"?(1-r.breatheAlpha)*.32:0,n.uLightScale.value=o==="rhythm"?r.beatScale:1,this.refreshOn()}}const xd=`
uniform vec2 uResolution;
uniform vec2 uViewOffset;
uniform vec4 uZoneRect[${On}];
uniform vec3 uZoneColor[${On}];
uniform float uZoneGain[${On}];
uniform float uPulse[${On}];
uniform vec3 uPulseColor[${On}];
uniform vec3 uBase;
uniform float uLightBase;
uniform float uBreathe;
uniform float uLightScale;
uniform float uLightsOn;

vec3 toLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
vec3 toDisplay(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }

// V52 zone falloff: weights and their colour mix. Returns (Σ c·w, Σ w).
vec4 zoneMix(vec2 uv) {
  vec3 rgb = vec3(0.0);
  float energy = 0.0;
  if (uLightsOn < 0.5) return vec4(0.0);
  for (int i = 0; i < ${On}; i++) {
    vec2 d = (uv - uZoneRect[i].xy) / uZoneRect[i].zw;
    float q = dot(d, d);
    float w = q >= 1.0 ? 0.0 : uZoneGain[i] * uLightScale * (1.0 - q) * (1.0 - q);
    rgb += uZoneColor[i] * w;
    energy += w;
  }
  return vec4(rgb, energy);
}
// V52 rhythm sprite: radial gradient colour → 0.86 at 0.3 → 0 at the rim.
float pulseShape(vec2 uv, int i) {
  vec2 d = (uv - uZoneRect[i].xy) / uZoneRect[i].zw;
  float r = length(d);
  return r < 0.3 ? mix(1.0, 0.86, r / 0.3) : max(0.0, mix(0.86, 0.0, (r - 0.3) / 0.7));
}
vec3 backdropDisplay(vec2 uv) {
  vec4 m = zoneMix(uv);
  float exposure = 1.0 - exp(-3.2 * m.w);
  vec3 tint = m.w > 0.0 ? m.rgb / m.w : vec3(0.0);
  // lightPixel: a light base is tinted, a dark base is lit.
  vec3 lin = uLightBase > 0.5 ? uBase * (1.0 - exposure * 0.92) + tint * exposure * 0.92 : uBase + tint * exposure;
  if (uLightsOn < 0.5) return lin;
  vec3 col = toDisplay(lin);
  col = mix(col, vec3(0.0627, 0.0941, 0.1255), uBreathe); // #101820
  for (int i = 0; i < ${On}; i++) {
    if (uPulse[i] <= 0.001) continue;
    col = mix(col, toDisplay(uPulseColor[i]), clamp(uPulse[i] * pulseShape(uv, i), 0.0, 1.0));
  }
  return toLinear(col);
}
vec3 backdropLight(vec2 uv) {
  if (uLightsOn < 0.5) return vec3(0.0);
  vec4 m = zoneMix(uv);
  vec3 light = m.w > 0.0 ? m.rgb / m.w * (1.0 - exp(-3.2 * m.w)) : vec3(0.0);
  light *= 1.0 - uBreathe * 2.0;
  for (int i = 0; i < ${On}; i++) {
    if (uPulse[i] <= 0.001) continue;
    light += uPulseColor[i] * clamp(uPulse[i] * pulseShape(uv, i), 0.0, 1.0);
  }
  return light;
}
`;function na(i){const t=i,e=(n,s)=>typeof n=="number"&&Number.isFinite(n)?Math.max(0,Math.min(360,n)):s;return{primary:e(t?.primary,200),secondary:e(t?.secondary,40),...typeof t?.opacity=="number"&&Number.isFinite(t.opacity)?{opacity:Math.max(0,Math.min(1,t.opacity))}:{}}}function jv(i,t){if(t%360===0)return i;const[e,n,s]=[1,3,5].map(_=>parseInt(i.slice(_,_+2),16)/255),a=Math.max(e,n,s),r=Math.min(e,n,s),o=a-r,l=(a+r)/2;if(!o)return i;const c=o/(1-Math.abs(2*l-1));let d=(a===e?(n-s)/o+(n<s?6:0):a===n?(s-e)/o+2:(e-n)/o+4)*60;d=((d+t)%360+360)%360;const f=(1-Math.abs(2*l-1))*c,h=f*(1-Math.abs(d/60%2-1)),u=l-f/2;return"#"+(d<60?[f,h,0]:d<120?[h,f,0]:d<180?[0,f,h]:d<240?[0,h,f]:d<300?[h,0,f]:[f,0,h]).map(_=>Math.round((_+u)*255).toString(16).padStart(2,"0")).join("")}const vi=48,tM=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),tu=["#053458","#035696","#0086e0","#11c9ff","#74f4ff","#e9ffff"],eu=["#58400b","#946015","#df9318","#ffbf38","#ffe5a0","#fff9e9"];class eM{uniforms={uNeonOn:{value:0},uNeonDual:{value:0},uNeonOpacity:{value:1},uNeonPower:{value:0},uNeonSpeed:{value:0},uNeonPhase:{value:0},uNeonAxis:{value:new Dt(1,0)},uNeonLo:{value:0},uNeonSpan:{value:1},uNeonBottom:{value:new Array(vi+1).fill(0)},uNeonTop:{value:new Array(vi+1).fill(-1)},uNeonBlue:{value:tu.map(()=>new k)},uNeonGold:{value:eu.map(()=>new k)},uNeonGlowBlue:{value:new k},uNeonGlowGold:{value:new k},uNeonOrigin:{value:new Dt},uNeonScale:{value:1}};rimColor=new $t("#ffffff");finish="black";glow=.4;colors={primary:200,secondary:40};previous=[];px=new Float32Array(0);py=new Float32Array(0);interval=0;speed=0;angle=-.25;phase=0;configure(t,e){t!==this.finish&&this.reset(),this.finish=t,this.colors=e;const n=this.uniforms,s=t==="blue-gold";n.uNeonOn.value=t==="black"?0:1,n.uNeonDual.value=s?1:0,n.uNeonOpacity.value=s?e.opacity??1:1;const a=(r,o)=>{const l=new $t(o);r.set(l.r,l.g,l.b)};tu.forEach((r,o)=>a(n.uNeonBlue.value[o],this.color(r))),eu.forEach((r,o)=>a(n.uNeonGold.value[o],this.color(r,!0))),a(n.uNeonGlowBlue.value,this.color("#008dff")),a(n.uNeonGlowGold.value,this.color("#ffb12b",!0)),this.rimColor.set(t==="black"?"#ffffff":this.color(s?"#a9efff":"#29d9ff"))}color(t,e=!1){return jv(t,e?this.colors.secondary-40:this.colors.primary-200)}reset(){this.previous=[],this.interval=0,this.speed=0,this.angle=-.25,this.phase=0}update(t,e){if(this.interval+=t,this.interval<1/60)return;const n=this.interval;if(this.interval=0,this.previous.length!==e.length){this.previous=e.map(h=>({x:h.x,y:h.y}));return}let s=0,a=0;for(const h of e)s+=h.x/e.length,a+=h.y/e.length;let r=0,o=0,l=0;const c=Math.cos(this.angle),d=Math.sin(this.angle);for(let h=0;h<e.length;h++){const u=e[h],m=this.previous[h],_=(u.x-m.x)/n,p=(u.y-m.y)/n,g=Math.hypot(_,p),w=Math.max(.001,Math.hypot(u.x-s,u.y-a)),T=Math.max(0,(_*(u.x-s)+p*(u.y-a))/w),M=.7+.3*Math.max(0,(_*c+p*d)/Math.max(.001,g)),b=(T*.8+g*.2)*M;b>r&&(r=b,o=_,l=p)}const f=tM((Math.hypot(o,l)-.08)/3.3);if(this.speed+=(f-this.speed)*(1-Math.exp(-n*(f>this.speed?24:12))),f>.06){const h=Math.atan2(l,o),u=Math.atan2(Math.sin(h-this.angle),Math.cos(h-this.angle));this.angle+=u*(1-Math.exp(-n*9))}this.phase=(this.phase+this.speed*n*.9)%1;for(let h=0;h<e.length;h++)this.previous[h].x=e[h].x,this.previous[h].y=e[h].y}frame(t,e,n){const s=this.uniforms;if(s.uNeonOrigin.value.set(e.x,e.z),s.uNeonScale.value=n,this.finish==="black")return;const a=Math.cos(this.angle),r=Math.sin(this.angle);s.uNeonAxis.value.set(a,r),s.uNeonSpeed.value=this.speed,s.uNeonPhase.value=this.phase,s.uNeonPower.value=1.5*this.glow*(.13+this.speed*.72);const o=t.length;this.px.length<o&&(this.px=new Float32Array(o),this.py=new Float32Array(o));const l=this.px,c=this.py;let d=1/0,f=-1/0;for(let _=0;_<o;_++){const p=t[_];l[_]=p.x*a+p.y*r,c[_]=-p.x*r+p.y*a,d=Math.min(d,l[_]),f=Math.max(f,l[_])}const h=Math.max(1e-4,f-d);s.uNeonLo.value=d,s.uNeonSpan.value=h;const u=[];let m;for(let _=0;_<=vi;_++){const p=_/vi,g=d+h*(.06+p*.89);u.length=0;for(let b=0;b<o;b++){const S=(b+1)%o,A=l[b],v=l[S];(A<=g&&v>g||v<=g&&A>g)&&u.push(c[b]+(c[S]-c[b])*(g-A)/(v-A))}if(u.sort((b,S)=>b-S),u.length<2){s.uNeonBottom.value[_]=0,s.uNeonTop.value[_]=-1;continue}let w=u[0],T=u[1],M=1/0;for(let b=0;b+1<u.length;b+=2){const S=u[b],A=u[b+1],v=m===void 0?-(A-S):Math.abs((S+A)*.5-m)-.2*(A-S);v<M&&(M=v,w=S,T=A)}m=(w+T)*.5,s.uNeonBottom.value[_]=w,s.uNeonTop.value[_]=T}}}const nu=`
uniform float uNeonOn;
uniform float uNeonDual;
uniform float uNeonOpacity;
uniform float uNeonPower;
uniform float uNeonSpeed;
uniform float uNeonPhase;
uniform vec2 uNeonAxis;
uniform float uNeonLo;
uniform float uNeonSpan;
uniform float uNeonBottom[${vi+1}];
uniform float uNeonTop[${vi+1}];
uniform vec3 uNeonBlue[6];
uniform vec3 uNeonGold[6];
uniform vec3 uNeonGlowBlue;
uniform vec3 uNeonGlowGold;
uniform vec2 uNeonOrigin;
uniform float uNeonScale;

vec4 neonLight(vec2 world) {
  if (uNeonOn < 0.5 || uNeonPower <= 0.0) return vec4(0.0);
  vec2 p = (world - uNeonOrigin) / uNeonScale;
  float lag = uNeonSpeed * 0.065, side = sin(uNeonPhase * 6.2831853) * uNeonSpeed * 0.025;
  float px = dot(p, uNeonAxis) + lag;
  float py = -p.x * uNeonAxis.y + p.y * uNeonAxis.x - side;
  float t = ((px - uNeonLo) / uNeonSpan - 0.06) / 0.89;
  if (t <= 0.0 || t >= 1.0) return vec4(0.0);
  float fi = t * ${vi}.0, f = fract(fi);
  int i0 = int(fi), i1 = min(i0 + 1, ${vi});
  float b0 = uNeonBottom[i0], t0 = uNeonTop[i0], b1 = uNeonBottom[i1], t1 = uNeonTop[i1];
  if (t0 < b0 || t1 < b1) return vec4(0.0);
  float bottom = mix(b0, b1, f), top = mix(t0, t1, f);
  float converge = 1.0 - 0.10 * pow(t, 2.3);
  float taper = pow(max(0.0, sin(3.14159265 * t)), 0.75) * (1.0 - 0.4 * t);
  float baseWidth = min(0.045, (top - bottom) * 0.045) * taper;
  float widths[6] = float[6](2.9, 2.25, 1.6, 1.08, 0.65, 0.24);
  float alphas[6] = float[6](0.24, 0.38, 0.62, 0.88, 1.0, 1.0);
  float lanes[3] = float[3](-0.016, 0.075, 1.012);
  // Far from every ribbon nothing shows (the glow there is below 1e-5): stop early.
  float nearest = 1e3;
  for (int lane = 0; lane < 3; lane++) {
    float wave = sin((t - uNeonPhase) * 6.2831853 + float(lane) * 0.7) * 0.025 * uNeonSpeed * sin(3.14159265 * t);
    float y = bottom + (top - bottom) * clamp(0.5 + (lanes[lane] - 0.5) * converge + wave, -0.045, 1.045);
    nearest = min(nearest, abs(py - y) - 2.9 * baseWidth * (lane == 1 ? 0.46 : 1.0));
  }
  if (nearest > 0.12) return vec4(0.0);
  vec3 P = vec3(0.0);
  float A = 0.0;
  for (int lane = 0; lane < 3; lane++) {
    float l = float(lane);
    float wave = sin((t - uNeonPhase) * 6.2831853 + l * 0.7) * 0.025 * uNeonSpeed * sin(3.14159265 * t);
    float fraction = clamp(0.5 + (lanes[lane] - 0.5) * converge + wave, -0.045, 1.045);
    float y = bottom + (top - bottom) * fraction;
    float w = max(1e-4, baseWidth * (lane == 1 ? 0.46 : 1.0));
    float dd = abs(py - y) / w;
    // Along the band: single colour fades out over its last 39%; dual tone
    // crosses from one colour to the other and fades over the last 15%.
    float crossover = 0.43 + 0.10 * sin(uNeonPhase * 6.2831853 + l * 0.65);
    float m = clamp((t - (crossover - 0.18)) / 0.40, 0.0, 1.0);
    float warm = lane != 2 ? 1.0 - m : m; // gold share
    float fade = uNeonDual > 0.5 ? clamp((1.0 - t) / 0.15, 0.0, 1.0) : clamp((1.0 - t) / 0.39, 0.0, 1.0);
    float laneGain = (lane == 1 ? 0.58 : 1.0) * uNeonOpacity * fade;
    // Glow of the widest layer (V52 shadowBlur ≈ 0.05 radius).
    vec3 glowColor = uNeonDual > 0.5 && lane != 2 ? uNeonGlowGold : uNeonGlowBlue;
    float out_ = max(0.0, (abs(py - y) - 2.9 * w) / 0.026);
    float ga = clamp(uNeonPower * 0.24, 0.0, 1.0) * laneGain * exp(-0.5 * out_ * out_) * step(2.9 * w, abs(py - y));
    P = glowColor * ga + P * (1.0 - ga); A = ga + A * (1.0 - ga);
    for (int k = 0; k < 6; k++) {
      float cover = 1.0 - smoothstep(widths[k] - 0.18, widths[k] + 0.18, dd);
      float a = clamp(uNeonPower * alphas[k], 0.0, 1.0) * laneGain * cover;
      vec3 c = uNeonDual > 0.5 ? mix(uNeonBlue[k], uNeonGold[k], warm) : uNeonBlue[k];
      P = c * a + P * (1.0 - a); A = a + A * (1.0 - a);
    }
  }
  return vec4(P, A);
}
`,Cl=1,nM=.62,iM=.5;class sM{mesh;active=!1;length=.25;mask;buffers;halo;haloPass;haloScene=new gl;white=new Sr({color:"#ffffff"});fade;quad;ortho=new br(-1,1,1,-1,0,1);fadeScene=new gl;view=new he;clear=new $t;uniforms={uTrail:{value:null},uHalo:{value:null},uMask:{value:null},uColor:{value:new $t("#39FF14")},uResolution:{value:new Dt(1,1)},uOffset:{value:new Dt(0,0)}};constructor(){const t=()=>new gn(1,1,{type:Dn,depthBuffer:!1});this.mask=new gn(1,1,{type:on}),this.buffers=[t(),t()],this.halo=t(),this.white.toneMapped=!1,this.fade=new nn({uniforms:{uPrevious:{value:null},uMask:{value:null},uStep:{value:0},uReset:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D uPrevious;
        uniform sampler2D uMask;
        uniform float uStep;
        uniform float uReset;
        varying vec2 vUv;
        void main() {
          float mask = texture2D(uMask, vUv).r;
          float previous = uReset > 0.5 ? 0.0 : texture2D(uPrevious, vUv).r;
          gl_FragColor = vec4(max(previous - uStep, mask), 0.0, 0.0, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.quad=new Ie(new Vn(2,2),this.fade),this.quad.frustumCulled=!1,this.fadeScene.add(this.quad),this.haloPass=new nn({uniforms:{uTrail:{value:null},uMask:{value:null},uTexel:{value:new Dt(1,1)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D uTrail;
        uniform sampler2D uMask;
        uniform vec2 uTexel;
        varying vec2 vUv;
        float ghost(vec2 uv) { return max(0.0, texture2D(uTrail, uv).r - texture2D(uMask, uv).r); }
        void main() {
          float halo = 0.0;
          for (int i = 0; i < 12; i++) {
            float a = float(i) * 0.5235988;
            vec2 d = vec2(cos(a), sin(a)) * uTexel;
            halo += ghost(vUv + d * 3.0) * 0.6 + ghost(vUv + d * 7.0) * 0.4;
          }
          gl_FragColor = vec4(halo / 12.0, 0.0, 0.0, 1.0);
        }`,depthTest:!1,depthWrite:!1});const e=new Ie(new Vn(2,2),this.haloPass);e.frustumCulled=!1,this.haloScene.add(e);const n=new nn({uniforms:this.uniforms,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D uTrail;
        uniform sampler2D uMask;
        uniform sampler2D uHalo;
        uniform vec3 uColor;
        uniform vec2 uResolution;
        uniform vec2 uOffset;
        void main() {
          vec2 uv = (gl_FragCoord.xy - uOffset) / uResolution;
          // Afterimage only: the trail beyond where the liquid is now.
          float now = texture2D(uMask, uv).r;
          float core = max(0.0, texture2D(uTrail, uv).r - now);
          float halo = texture2D(uHalo, uv).r;
          float a = clamp(${nM.toFixed(2)} * pow(core, 1.3) + ${iM.toFixed(2)} * halo * (1.0 - now), 0.0, 1.0);
          if (a < 0.003) discard;
          gl_FragColor = vec4(uColor, a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthTest:!1,depthWrite:!1});n.toneMapped=!1,this.mesh=new Ie(new Vn(2,2),n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.mesh.visible=!1}configure(t,e,n){t&&!this.active&&(this.reset=!0),this.active=t,this.mesh.visible=t,this.uniforms.uColor.value.set(e),this.length=Math.max(.05,n)}reset=!0;current=0;update(t,e,n,s,a,r){if(!this.active)return;const o=Math.max(1,Math.round(a.x/2)),l=Math.max(1,Math.round(a.y/2));(this.mask.width!==o||this.mask.height!==l)&&(this.mask.setSize(o,l),this.buffers.forEach(p=>p.setSize(o,l)),this.halo.setSize(o,l),this.reset=!0),n.updateMatrixWorld();const c=!this.view.equals(n.matrixWorld);this.view.copy(n.matrixWorld);const d=n.layers.mask,f=e.background,h=e.overrideMaterial,u=t.getClearAlpha();t.getClearColor(this.clear),n.layers.set(Cl),e.overrideMaterial=this.white,e.background=null,t.setRenderTarget(this.mask),t.setClearColor(0,1),t.clear(),t.render(e,n),n.layers.mask=d,e.overrideMaterial=h,e.background=f;const m=this.buffers[this.current],_=this.buffers[1-this.current];this.fade.uniforms.uPrevious.value=m.texture,this.fade.uniforms.uMask.value=this.mask.texture,this.fade.uniforms.uStep.value=Math.min(1,Math.max(0,s)/this.length),this.fade.uniforms.uReset.value=this.reset||c?1:0,t.setRenderTarget(_),t.render(this.fadeScene,this.ortho),this.haloPass.uniforms.uTrail.value=_.texture,this.haloPass.uniforms.uMask.value=this.mask.texture,this.haloPass.uniforms.uTexel.value.set(1/o,1/l),t.setRenderTarget(this.halo),t.render(this.haloScene,this.ortho),t.setRenderTarget(null),t.setClearColor(this.clear,u),this.current=1-this.current,this.reset=!1,this.uniforms.uTrail.value=_.texture,this.uniforms.uMask.value=this.mask.texture,this.uniforms.uHalo.value=this.halo.texture,this.uniforms.uResolution.value.copy(a),this.uniforms.uOffset.value.copy(r)}}const lc=[{id:"black",name:"黑色亮面",paid:!1},{id:"white-blue",name:"單色流光",paid:!0},{id:"blue-gold",name:"雙色流光",paid:!0},{id:"trail",name:"疾影",paid:!0}],aM={color:"#39FF14",length:.25},ys={enabled:!0,color:"#3a352e",opacity:.22,distance:18,softness:14},rM={primary:200,secondary:40},oM={primary:210,secondary:305,opacity:1};function lM(){return{...qv(void 0,void 0,!1),background:"white"}}function cc(){return{finish:"black",colors:{...rM},dualColors:{...oM},trail:{...aM},lights:lM(),backdrop:null}}const cM=i=>lc.some(t=>t.id===i);function iu(i){const t=cc(),e=i;if(!e||typeof e!="object")return t;if(e.finish==="neon"?t.finish="white-blue":cM(e.finish)&&(t.finish=e.finish),typeof e.backdrop=="string"&&/^#[0-9a-f]{6}$/i.test(e.backdrop)&&(t.backdrop=e.backdrop),e.trail&&typeof e.trail=="object"){const n=e.trail;typeof n.color=="string"&&/^#[0-9a-f]{6}$/i.test(n.color)&&(t.trail.color=n.color),typeof n.length=="number"&&Number.isFinite(n.length)&&(t.trail.length=Math.max(.1,Math.min(.6,n.length)))}if(e.colors&&(t.colors=na(e.colors)),e.dualColors){const n=na(e.dualColors);t.dualColors={...n,opacity:n.opacity??1}}return _d(e.lights)&&(t.lights={...e.lights,background:"white"}),t}function vd(i){return Kv(i,ln.map(t=>t.id))}function hM(i){const t=i,e=(n,s,a)=>typeof n=="number"&&Number.isFinite(n)?Math.max(0,Math.min(a,n)):s;return{enabled:typeof t?.enabled=="boolean"?t.enabled:!0,color:typeof t?.color=="string"&&/^#[0-9a-f]{6}$/i.test(t.color)?t.color:ys.color,opacity:e(t?.opacity,ys.opacity,1),distance:e(t?.distance,ys.distance,80),softness:e(t?.softness,ys.softness,32)}}const uM=i=>i.finish==="blue-gold"?i.dualColors:i.colors,su=Math.PI*2,au=48,dM=new k(0,1,0),So=1,xr={music:10,pet:17.2},Pl=90;class fM{constructor(t){this.canvas=t;const e=new Wx({canvas:t,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=tn,e.toneMapping=Vl,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=vs,this.renderer=e,this.scene.add(this.backdrop.mesh),this.matcap=Jh(.6),this.material=new kp({matcap:this.matcap}),this.material.toneMapped=!1,this.material.onBeforeCompile=o=>{o.uniforms.uRim=this.rim,o.uniforms.uMeniscus=this.meniscus,o.uniforms.uReference=this.reference,o.uniforms.uRimColor=this.rimColor,Object.assign(o.uniforms,this.eyes.uniforms,this.backdrop.uniforms,this.neon.uniforms),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying float vHeight;
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
#ifdef USE_INSTANCING
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif
vHeight = vWorld.y;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uRim;
uniform vec3 uRimColor;
uniform float uMeniscus;
uniform mat3 uReference;
varying float vHeight;
varying vec3 vWorld;
`+Xv+xd+nu).replace("vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;",`
          vec3 reflected = reflect(-viewDir, normal);
          vec3 worldRay = transpose(mat3(viewMatrix)) * reflected;
          vec3 refRay = uReference * worldRay;
          vec3 half_ = refRay + vec3(0.0, 0.0, 1.0);
          half_ = dot(half_, half_) < 1e-6 ? vec3(0.0, 1.0, 0.0) : normalize(half_);
          vec2 uv = half_.xy * 0.495 + 0.5;`).replace("#include <opaque_fragment>",`
          float facing = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float band = smoothstep(0.0, 0.06, facing) * (1.0 - smoothstep(0.1, 0.24, facing));
          float side = 0.35 + 0.65 * abs(normal.x);
          // Meniscus glint: a thin line partway up the fillet, evaluated per
          // pixel from the height so it stays continuous between vertices.
          float t = vHeight / max(uMeniscus, 1e-4);
          float glint = uMeniscus > 0.0 ? exp(-pow((t - 0.42) / 0.24, 2.0)) : 0.0;
          outgoingLight += uRim * (0.85 * band * side + 0.9 * glint) * uRimColor;
          // Background lights reflected where the surface turns away (the
          // silhouette): look up the backdrop just beside this pixel.
          vec2 screenUv = (gl_FragCoord.xy - uViewOffset) / uResolution;
          screenUv.y = 1.0 - screenUv.y;
          float graze = smoothstep(0.55, 0.95, -reflected.z);
          outgoingLight += 0.62 * graze * backdropLight(screenUv + vec2(reflected.x, -reflected.y) * 0.3);
          // Paid finishes: the flowing light ribbons, painted over the gloss.
          vec4 neonLit = neonLight(vWorld.xz);
          outgoingLight = neonLit.rgb + outgoingLight * (1.0 - neonLit.a);
          // Pet eyes: glow projected straight down onto the top surface.
          outgoingLight += uEyeColor * 1.3 * petEyes(vWorld, transpose(mat3(viewMatrix)) * normal);
          #include <opaque_fragment>`)},this.body=new Fv(this.material),this.body.mesh.layers.enable(Cl),this.scene.add(this.body.mesh),this.scene.add(this.trail.mesh);const n=new ac(1,28,18);this.drops=new Ap(n,this.material,au),this.drops.castShadow=!0,this.drops.count=0,this.drops.layers.enable(Cl),this.drops.frustumCulled=!1,this.scene.add(this.drops),this.key=new Gp("#ffffff",0),this.key.position.set(-3.5,9,4.5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1536,1536),this.key.shadow.radius=14,this.key.shadow.blurSamples=16,this.key.shadow.bias=-4e-4;const s=this.key.shadow.camera;s.left=-7,s.right=7,s.top=7,s.bottom=-7,s.near=1,s.far=24,this.scene.add(this.key),this.scene.add(this.key.target),this.lightOffset.copy(this.key.position);const a=new Ie(new sc(1,64),new Pp({color:"#3a352e",opacity:.22}));a.scale.setScalar(6.5),a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.scene.add(a),this.ground=a;const r=new nn({uniforms:this.neon.uniforms,vertexShader:"varying vec3 vWorld; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vWorld;
${nu}
        void main() {
          vec4 light = neonLight(vWorld.xz);
          if (light.a < 0.002) discard;
          gl_FragColor = vec4(light.rgb / light.a, light.a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1});r.toneMapped=!1,this.glow=new Ie(new Vn(13,13),r),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.glow.visible=!1,this.scene.add(this.glow),this.contact=new Ie(new Vn(1,1),new Sr({map:pM(),transparent:!0,depthWrite:!1,opacity:.55,color:"#1b1814"})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.002,this.contact.renderOrder=-1,this.scene.add(this.contact),this.controls=new mv(this.camera,t),this.controls.enablePan=!1,this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enableZoom=!1,this.controls.minDistance=4,this.controls.maxDistance=24,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2-.12,this.controls.target.set(0,.25,0),this.controls.addEventListener("start",()=>{this.dragging=!0}),this.controls.addEventListener("end",()=>{this.dragging=!1}),this.camera.position.set(0,.25,this.distance),this.setElevation(this.elevation)}canvas;renderer;scene=new gl;camera=new pn(30,1,.1,100);controls;body;eyes=new Wv;backdrop=new Qv;neon=new eM;trail=new sM;lastDt=1/60;rimColor={value:new $t("#ffffff")};ground;glow;material;matcap;gloss=-1;rim={value:1};meniscus={value:0};reference={value:mM(38)};drops;key;contact;matrix=new he;quat=new ii;dropPos=new k;dropScale=new k;offset=new k;spherical=new xl;lightOffset=new k;region=null;clearAll=!1;width=0;height=0;focus=new k;focusNdc=new k;elevation=Pl;azimuth=0;drift=!1;driftTime=0;driftLast={azimuth:0,polar:0};dragging=!1;distance=xr.music;distanceTarget=xr.music;setElevation(t){this.elevation=t;const e=As.degToRad(Math.min(89.9,t)),n=this.controls?.target??new k(0,.25,0),s=this.camera.position.clone().sub(n);Math.hypot(s.x,s.z)>.001&&(this.azimuth=Math.atan2(s.x,s.z));const a=s.length()>.1?s.length():this.distance;this.camera.position.set(n.x+Math.sin(this.azimuth)*Math.cos(e)*a,n.y+Math.sin(e)*a,n.z+Math.cos(this.azimuth)*Math.cos(e)*a),this.camera.lookAt(n),this.controls?.update()}setDrift(t){t!==this.drift&&(this.drift=t,this.driftTime=0,this.driftLast={azimuth:0,polar:0})}sway(t){if(!this.drift||this.dragging)return;this.driftTime+=t;const e=this.driftTime,n=Math.min(1,e/6),s=n*.45*Math.sin(su*e/48),a=n*.38*(1-Math.cos(su*e/67))/2,r=s-this.driftLast.azimuth,o=a-this.driftLast.polar;this.driftLast={azimuth:s,polar:a};const l=this.controls.target,c=this.offset.copy(this.camera.position).sub(l);this.spherical.setFromVector3(c),this.spherical.theta+=r,this.spherical.phi=As.clamp(this.spherical.phi+o,Math.max(.05,this.controls.minPolarAngle),this.controls.maxPolarAngle),this.camera.position.copy(l).add(c.setFromSpherical(this.spherical))}setDistance(t){this.distanceTarget=t}resetView(){this.camera.position.set(0,.25,this.distanceTarget),this.setElevation(Pl)}setLook(t){this.rim.value=Math.max(0,t.rim);const e=As.clamp(t.gloss,0,1);Math.abs(e-this.gloss)<.005||(this.gloss=e,Jh(e,this.matcap))}setFinish(t){const e=t.backdrop??(t.finish==="black"?"#e9e7e3":"#f2f4f6");this.backdrop.configure(t.lights,e,!0);const n=t.finish==="white-blue"||t.finish==="blue-gold";this.neon.configure(n?t.finish:"black",uM(t)),this.rimColor.value.copy(this.neon.rimColor),this.glow.visible=n,this.trail.configure(t.finish==="trail",t.trail.color,t.trail.length),this.renderer.setClearColor(e)}setShadow(t){const e=this.ground.material;e.color.set(t.color),e.opacity=t.opacity,this.ground.visible=t.enabled&&t.opacity>0;const n=Math.hypot(3.5,4.5),s=t.distance/18*n,a=new k(-3.5/n*s,9,4.5/n*s).normalize();this.lightOffset.copy(a.multiplyScalar(Math.hypot(3.5,9,4.5))),this.key.position.copy(this.lightOffset),this.key.shadow.radius=Math.max(1,t.softness),this.key.shadow.blurSamples=t.softness<1?4:16;const r=this.contact.material;r.visible=t.enabled,r.opacity=Math.min(1,.55*t.opacity/.22),r.color.set(t.color).multiplyScalar(.45)}resize(){const t=this.canvas.clientWidth,e=this.canvas.clientHeight;return!t||!e||t===this.width&&e===this.height?!1:(this.width=t,this.height=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=t/e<.8?54:30,this.camera.clearViewOffset(),this.clearAll=!0,!0)}update(t,e,n,s,a,r=null){this.lastDt=t;const o=r?{x:r.x,z:r.z}:{x:0,z:0};this.body.mesh.position.set(o.x,0,o.z),this.body.carried.x=r?.ax??0,this.body.carried.z=r?.az??0,this.body.update(t,e,n*So,a),this.camera.updateMatrixWorld(),this.eyes.update(t,!!r,this.body,this.camera,o,r?.expression??null),this.meniscus.value=Math.max(0,a.meniscus);const l=this.body.meanRadius;this.contact.scale.set(l*2.7,l*2.7,1),this.contact.position.set(o.x,.002,o.z),this.glow.position.set(o.x,.004,o.z);let c=this.body.maxRadius;const d=n*So;for(const M of s)c=Math.max(c,Math.hypot(M.x*d-o.x,M.y*d-o.z)+Math.max(M.rx,M.ry)*d*Math.max(.01,a.dropSize/100));this.key.position.set(o.x+this.lightOffset.x,this.lightOffset.y,o.z+this.lightOffset.z),this.key.target.position.set(o.x,0,o.z);const f=this.lightOffset,h=Math.hypot(f.x,f.z),u=this.body.height*1.6*h/Math.max(.1,f.y);this.ground.scale.setScalar(Math.min(6.5,c+u+.6)),this.ground.position.set(o.x,0,o.z),this.focus.set(o.x,.2,o.z);let m=0;const _=n*So,p=Math.max(.01,a.dropSize/100);for(const M of s){if(m>=au)break;if(M.ry*_<.004)continue;const b=M.rx*_*p,S=M.ry*_*p,A=Math.min(b,S)*.8;this.quat.setFromAxisAngle(dM,-M.angle),this.matrix.compose(this.dropPos.set(M.x*_,A*.72,M.y*_),this.quat,this.dropScale.set(b,A,S)),this.drops.setMatrixAt(m++,this.matrix)}this.drops.count=m,this.drops.instanceMatrix.needsUpdate=!0,this.sway(t);const g=this.controls.target,w=this.offset.copy(this.camera.position).sub(g),T=w.length();if(Math.abs(T-this.distanceTarget)>.001){const M=Math.abs(T-this.distanceTarget)<.01?this.distanceTarget:T+(this.distanceTarget-T)*(1-Math.exp(-t*5));this.camera.position.copy(g).add(w.multiplyScalar(M/T))}this.controls.update()}setRegion(t){t&&this.region&&t.x===this.region.x&&t.y===this.region.y&&t.w===this.region.w&&t.h===this.region.h&&t.zoom===this.region.zoom||!t&&!this.region||(this.region=t,this.clearAll=!0,t||this.camera.clearViewOffset())}render(){const t=this.renderer,e=this.width,n=this.height,s=t.getPixelRatio();if(!e||!n)return;const a=this.backdrop.uniforms.uResolution.value,r=this.backdrop.uniforms.uViewOffset.value;if(this.clearAll&&(t.setScissorTest(!1),t.setViewport(0,0,e,n),t.clear(),this.clearAll=!1),this.region){const o=this.region,l=n-o.y-o.h;this.camera.clearViewOffset(),this.focusNdc.copy(this.focus).project(this.camera);const c=(this.focusNdc.x+1)/2*e,d=(1-this.focusNdc.y)/2*n,f=o.zoom??1;this.camera.setViewOffset(e*f,n*f,c*f-o.w/2,d*f-o.h/2,o.w,o.h),t.setViewport(o.x,l,o.w,o.h),t.setScissor(o.x,l,o.w,o.h),t.setScissorTest(!0),a.set(Math.round(o.w*s),Math.round(o.h*s)),r.set(Math.round(o.x*s),Math.round(l*s))}else t.setScissorTest(!1),t.setViewport(0,0,e,n),t.getDrawingBufferSize(a),r.set(0,0);this.trail.update(t,this.scene,this.camera,this.lastDt,a,r),t.render(this.scene,this.camera)}toNdc(t,e,n){const s=this.canvas.getBoundingClientRect(),a=this.region,r=t-s.left-(a?.x??0),o=e-s.top-(a?.y??0),l=a?.w??s.width,c=a?.h??s.height;return n.set(r/l*2-1,-(o/c)*2+1)}}function pM(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(0,0,0,0.9)"),n.addColorStop(.35,"rgba(0,0,0,0.55)"),n.addColorStop(.62,"rgba(0,0,0,0.12)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new $u(t);return s.colorSpace=tn,s}function mM(i){const t=As.degToRad(i),e=new pn;return e.position.set(0,Math.sin(t),Math.cos(t)),e.lookAt(0,0,0),e.updateMatrixWorld(!0),new Gt().setFromMatrix4(e.matrixWorldInverse)}const gM={"Idle Breathe":"陪在你身邊","Random Glance":"看看旁邊","Notice User":"注意到你了","Curious Approach":"讓我看看",Recoil:"嚇了一跳","Happy Bounce":"好開心","Sleepy Settle":"打瞌睡中","Wake Up":"醒來陪你"},Me=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),fn=i=>(i=Me(i),i*i*(3-2*i));class _M{constructor(t=Math.random,e="original"){this.random=t,this.personality=e,this.nextGlance=1+t()}random;personality;state="Idle Breathe";phase="reach";energy=1;autonomousTrip=!1;summoned=!1;get summoning(){return this.summoned}get travelling(){return this.summoned||this.autonomousTrip&&this.state==="Curious Approach"&&this.phase==="follow"}summonFacing={x:0,y:0};summonStyle="call";summon(t=0,e=0,n="call"){this.summoned=!0,this.autonomousTrip=!1,this.pressed=!1,this.taps=[],this.tapReaction=!1,this.pointer={x:t,y:e},this.awakeGrace=Math.max(this.awakeGrace,6),this.summonStyle=n,this.watching=!1,this.sleepTouch=!1,n==="hold"&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"?this.enter("Curious Approach"):this.enter(this.state==="Sleepy Settle"||this.state==="Wake Up"?"Wake Up":"Notice User")}watching=!1;watch(t,e){this.summoned=!1,this.autonomousTrip=!1,this.pointer={x:t,y:e},this.watching=!0,this.awakeGrace=Math.max(this.awakeGrace,6),this.enter(this.state==="Sleepy Settle"?"Wake Up":"Notice User")}unwatch(){this.watching&&(this.watching=!1,this.state==="Notice User"&&this.enter("Idle Breathe"))}stunned=0;stun(t){this.stunned=Math.max(this.stunned,t)}dragDamp=0;sleepTouch=!1;sleepTapAt=-9;peekUntil=0;startleAt=-9;get asleep(){return this.state==="Sleepy Settle"}get peek(){const t=this.peekUntil-this.time;return t<=0?0:Math.min(1,t/.25,(1.4-t)/.15)}get startled(){return this.time-this.startleAt<.55}trip="walk";nextRun=!1;nextSteps=!0;stepRoute={x:0,y:0,dx:0,dy:0};tripDuration=6;inspectDuration=1;resting=!1;tapReaction=!1;wakeShape={x:1,y:1,bounce:0};awakeGrace=0;get charging(){return this.state==="Sleepy Settle"&&this.age>=4}get running(){return this.state==="Curious Approach"&&this.autonomousTrip&&this.trip==="run"&&this.phase==="follow"}get status(){let t=gM[this.state];return this.summoned&&this.state!=="Wake Up"&&(t="來找你了"),this.state==="Curious Approach"&&this.autonomousTrip&&(t=this.phase==="inspect"?"觀察一下":this.trip==="run"?"小跑一下":this.trip==="steps"?"一步一步走":"散步探索"),this.state==="Sleepy Settle"?t=this.charging?"睡眠充電中":"找個地方睡覺":this.state==="Idle Breathe"&&this.resting&&(t=this.energy<.2?"玩累了，趴一下":"趴著休息"),{label:t,energy:Math.round(this.energy*100),charging:this.charging}}pose={gazeX:0,gazeY:0,facingX:0,facingY:0,openness:1,tilt:0,size:1,squashX:1,squashY:1,bounce:0,excitement:0,reach:.32};time=0;age=0;nextGlance;gaze={x:0,y:0};pointer={x:0,y:0};pressed=!1;downAt=0;downPoint={x:0,y:0};moved=0;onBody=!1;taps=[];recoilUntil=0;happyUntil=0;hoverUntil=0;phaseAge=0;corner={x:1,y:1};anchor={x:0,y:0};recoilDirection={x:0,y:1};wakeSize=.7;body={x:0,y:0,vx:0,vy:0,width:800,height:600,radius:100,autonomous:!0};enter(t){const e=this.state;this.state=t,this.age=0,this.anchor={x:this.body.x,y:this.body.y},t==="Idle Breathe"&&(this.resting=["Curious Approach","Happy Bounce","Recoil"].includes(e),this.nextGlance=this.resting?1.7+this.random()*.6:1+this.random()*.5),t==="Curious Approach"&&(this.phase="reach",this.phaseAge=0),t==="Sleepy Settle"&&(this.corner={x:this.body.x<0?-1:1,y:1},this.autonomousTrip=!1),t==="Wake Up"&&(this.awakeGrace=4,this.wakeSize=this.pose.size,this.wakeShape={x:this.pose.squashX,y:this.pose.squashY,bounce:this.pose.bounce},this.nextRun=!1)}startTrip(){this.autonomousTrip=!0,this.inspectDuration=.8+this.random()*.7,this.trip=this.nextRun&&this.energy>.2?"run":this.nextSteps?"steps":"walk",this.nextRun=!this.nextRun,this.trip!=="run"&&(this.nextSteps=!this.nextSteps),this.tripDuration=this.trip==="steps"?4.8:this.trip==="run"?2.2+this.random():5+this.random()*2;const t=this.body,e=this.pointer.x-t.x,n=this.pointer.y-t.y,s=Math.max(1,Math.hypot(e,n)),a=Math.min(s,t.radius*1.6);this.stepRoute={x:t.x,y:t.y,dx:e/s*a,dy:n/s*a},this.enter("Curious Approach")}pickTarget(){const t=this.body,e=Math.max(0,t.width/2-t.radius*1.55),n=Math.max(0,t.height/2-t.radius*1.65);this.pointer={x:(t.x>0?-1:1)*e*(.6+this.random()*.35),y:(t.y>0?-1:1)*n*(.3+this.random()*.6)}}touch(t,e,n){if(n&&(this.summoned=!1,this.tapReaction=!1),this.pointer={x:t,y:e},this.autonomousTrip=!1,!n){this.moved=Math.max(this.moved,Math.hypot(t-this.downPoint.x,e-this.downPoint.y)),this.sleepTouch&&this.moved>this.body.radius*1.2&&(this.sleepTouch=!1,this.enter("Wake Up"));return}if(this.pressed=!0,this.downAt=this.time,this.downPoint={x:t,y:e},this.moved=0,this.onBody=Math.hypot(t-this.body.x,e-this.body.y)<this.body.radius*this.pose.size*1.3,this.state==="Sleepy Settle"){this.sleepTouch=!0;return}this.state==="Wake Up"||this.state==="Recoil"||this.enter("Notice User")}release(t=!1){if(!this.pressed)return;if(this.pressed=!1,this.sleepTouch){this.sleepTouch=!1,!t&&this.time-this.downAt<.3&&this.moved<10&&this.onBody&&(this.time-this.sleepTapAt<.45?(this.sleepTapAt=-9,this.peekUntil=0,this.startleAt=this.time,this.enter("Wake Up")):(this.sleepTapAt=this.time,this.peekUntil=this.time+1.4));return}if(t){this.taps=[],this.tapReaction=!1,this.state!=="Sleepy Settle"&&this.enter("Idle Breathe");return}if(this.state==="Recoil"||this.state==="Wake Up"){this.taps=[];return}const e=this.time-this.downAt;if(e<.3&&this.moved<10&&this.onBody){if(this.tapReaction=!0,this.taps=this.taps.filter(n=>this.time-n<.85),this.taps.push(this.time),this.taps.length>=3&&this.time>=this.recoilUntil){const n=this.body.x-this.pointer.x,s=this.body.y-this.pointer.y,a=Math.max(1,Math.hypot(n,s));this.recoilDirection={x:n/a,y:Math.hypot(n,s)<1?1:s/a},this.enter("Recoil"),this.recoilUntil=this.time+3,this.taps=[];return}}else this.taps=[],this.tapReaction=!1;e>.55&&Math.hypot(this.body.x-this.pointer.x,this.body.y-this.pointer.y)<this.body.radius*1.25&&this.time>=this.happyUntil&&this.random()<.75&&(this.enter("Happy Bounce"),this.happyUntil=this.time+6)}hover(t,e){this.pressed||this.time<this.hoverUntil||!["Idle Breathe","Random Glance"].includes(this.state)||Math.hypot(t-this.body.x,e-this.body.y)>this.body.radius*2.5||(this.pointer={x:t,y:e},this.autonomousTrip=!1,this.hoverUntil=this.time+6,this.enter("Notice User"))}step(t,e){if(t=Me(t,0,.05),this.body=e,this.time+=t,this.age+=t,this.phaseAge+=t,this.awakeGrace=Math.max(0,this.awakeGrace-t),this.charging)this.energy=Me(this.energy+t/15);else if(this.state!=="Sleepy Settle"&&this.state!=="Wake Up"){const R=Me(Math.hypot(e.vx,e.vy)/Math.max(1,e.radius),0,3),D=this.running?.022+R*.012:this.state==="Curious Approach"?.008+R*.01:this.state==="Happy Bounce"||this.state==="Recoil"?.02:.004;this.energy=Me(this.energy-t*D)}if(this.stunned>0&&(this.stunned=Math.max(0,this.stunned-t),!this.pressed&&!this.summoned&&!this.watching&&this.state!=="Sleepy Settle"&&(this.state!=="Idle Breathe"&&this.enter("Idle Breathe"),this.resting=!1,this.age=0,this.autonomousTrip=!1)),!e.autonomous&&!this.pressed&&["Random Glance","Sleepy Settle"].includes(this.state)&&this.enter("Idle Breathe"),!e.autonomous&&this.autonomousTrip&&(this.autonomousTrip=!1,this.enter("Idle Breathe")),e.autonomous&&!this.summoned&&!this.pressed&&this.energy<=0&&this.awakeGrace===0&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&this.state!=="Recoil"&&this.enter("Sleepy Settle"),this.state==="Idle Breathe"&&e.autonomous&&this.age>=this.nextGlance?(this.pickTarget(),this.gaze={x:Me((this.pointer.x-e.x)/e.radius,-1,1),y:Me((this.pointer.y-e.y)/e.radius,-.6,.6)},this.enter("Random Glance")):this.state==="Random Glance"&&this.age>.32?this.startTrip():this.state==="Notice User"&&this.age>.32&&!this.watching?this.tapReaction?(this.tapReaction=!1,this.time>=this.happyUntil&&this.random()<.65?(this.enter("Happy Bounce"),this.happyUntil=this.time+6):this.enter("Idle Breathe")):this.enter("Curious Approach"):this.state==="Recoil"&&this.age>.65?this.enter(this.pressed?"Notice User":"Idle Breathe"):this.state==="Happy Bounce"&&this.age>.85?this.enter("Idle Breathe"):this.charging&&this.energy>=1?this.enter("Wake Up"):this.state==="Wake Up"&&this.age>.95&&this.enter(this.watching?"Notice User":this.pressed||this.summoned?"Curious Approach":"Idle Breathe"),this.summoned){const R=Math.max(0,e.width/2-e.radius*1.3),D=Math.max(0,e.height/2-e.radius*1.3);this.pointer={x:Me(this.pointer.x,-R,R),y:Me(this.pointer.y,-D,D)}}const n=e.radius,s=this.pointer.x-e.x,a=this.pointer.y-e.y,r=Math.hypot(s,a);let o=e.x,l=e.y,c=!1,d=.65,f=!1,h=0,u=0,m=0,_=0,p=1,g=0,w=1,T=1,M=1,b=0,S=.03,A=.3;if(this.state==="Idle Breathe"&&!this.pressed&&(f=!0,this.resting)){const R=fn(this.age/.45)*(1-fn((this.age-(this.nextGlance-.28))/.28));T=1+.23*R,M=1-.4*R,b=-.32*R,A=.06,h=.38*Math.sin(Me((this.age-.4)/1.1)*Math.PI)*R,u=.1*R,p=.94,S=.015}if(this.state==="Random Glance"){const R=fn(this.age/.22);h=this.gaze.x*R,u=this.gaze.y*R,g=h*.055*fn((this.age-.18)/.3),o=this.anchor.x,l=this.anchor.y,c=!1,f=!0,d=0}if(["Notice User","Curious Approach","Wake Up"].includes(this.state)&&(h=Me(s/(n*1.2),-1,1),u=Me(a/(n*1.2),-1,1),g=h*.035),this.state==="Notice User"){const R=Math.sin(Math.PI*Me(this.age/.32));T=1+.1*R,M=1-.12*R,b=-.06*R,p=1-.18*R,S=.18,A=.1,f=!0,this.watching&&(g=h*.09,r>n*.12&&(m=s/r*.45,_=a/r*.45))}if(this.summoned&&(r>n*.12&&(this.summonFacing={x:s/r,y:a/r}),m=this.summonFacing.x,_=this.summonFacing.y,h=m,u=_,g=m*.045,f=!0),this.state==="Curious Approach"&&this.summoned){const R=this.summonStyle==="hold";o=this.pointer.x,l=this.pointer.y,c=this.age>=.02,f=!c,d=c?R?1.7:1.1:0,A=R?.12:.35,S=.4,b=R?0:Math.abs(Math.sin(this.age*9))*.025,r<n*.06&&Math.hypot(e.vx,e.vy)<n*.2&&(this.summoned=!1,this.enter(R?"Idle Breathe":"Happy Bounce"),this.awakeGrace=Math.max(this.awakeGrace,3),c=!1,f=!0)}else if(this.state==="Curious Approach")if(this.phase==="reach"&&this.phaseAge>(this.autonomousTrip?.12:.3)&&(this.phase="follow",this.phaseAge=0),this.autonomousTrip&&this.phase==="follow"?(this.phaseAge>this.tripDuration||this.trip!=="steps"&&r<n*.35)&&(this.phase="inspect",this.phaseAge=0):this.phase==="follow"&&(r<n*.4||!this.pressed&&this.phaseAge>1.4)&&(this.phase="inspect",this.phaseAge=0),this.phase==="inspect"&&this.pressed&&r>n*.75&&(this.phase="follow",this.phaseAge=0),this.phase==="inspect"&&!this.pressed&&this.phaseAge>this.inspectDuration)this.autonomousTrip&&this.trip==="run"&&this.energy>.2&&this.time>=this.happyUntil?(this.enter("Happy Bounce"),this.happyUntil=this.time+6):this.enter("Idle Breathe"),this.autonomousTrip=!1;else{const R=this.phase==="inspect"?n*.3:n*.18,D=Math.max(0,1-R/Math.max(1,r));if(o=e.x+s*D,l=e.y+a*D,c=!0,d=this.phase==="reach"?.09:this.phase==="follow"?.72:.1,S=this.phase==="follow"?.32:.1,A=this.phase==="reach"?.5:.75,this.phase==="reach"&&this.autonomousTrip&&(c=!1,f=!0,A=.12),this.phase==="inspect"&&(h=.55*Math.sin(Math.PI*Me(this.phaseAge/this.inspectDuration))*(this.gaze.x<0?-1:1),u=-.15,g=h*.035,p=.92,c=!1,f=!0,A=.06),this.autonomousTrip){if(this.phase==="follow"){const P=.5+.5*fn(this.energy/.25);d=(this.trip==="run"?this.personality==="spiky"?1.25:1:.42)*P,S=(this.trip==="run"?.58:.2)*P,b=this.trip==="run"?Math.abs(Math.sin(this.phaseAge*9))*.035:0,T=.97,M=1.045,r>n*.15&&(m=s/r*.7,_=a/r*.7)}if(A=this.trip==="run"?.45:.28,this.trip==="steps"){const P=Math.min(3,Math.floor(this.phaseAge/1.2)),U=this.phaseAge%1.2,L=(P+fn(U/.5))/4;if(this.phase==="follow"){o=this.stepRoute.x+this.stepRoute.dx*L,l=this.stepRoute.y+this.stepRoute.dy*L,f=U>=.55,c=!f,d=f?0:2;const H=Math.sin(Math.PI*Me(U/.55));b=.035*H,T=1-.035*H,M=1+.045*H,S=f?.04:.16,A=.16,h=Me(this.stepRoute.dx/n,-1,1),u=Me(this.stepRoute.dy/n,-1,1)}else c=!1,f=!0,A=.08}}}if(this.state==="Recoil"){const R=Math.sin(Math.PI*Me(this.age/.65));T=1+.22*R,M=1-.23*R,p=1-.7*R,S=.9*R,o=this.anchor.x+this.recoilDirection.x*n*.15*R,l=this.anchor.y+this.recoilDirection.y*n*.15*R,c=!0,d=.4,A=.1}if(this.state==="Happy Bounce"){const R=Me(this.age/.85);b=Math.sin(Math.PI*R)*.16,T=1-.08*Math.sin(Math.PI*R*2),M=1+.1*Math.sin(Math.PI*R*2),S=.65*Math.sin(Math.PI*R),p=.8}if(this.state==="Sleepy Settle"){const R=fn(this.age/4);T=1+.22*R,M=1-.48*R,b=-.36*R,w=1-.3*R,p=1-fn(this.age/3),S=0,A=.08,this.peek>0&&(h=Me(s/(n*1.2),-1,1)*.6,u=Me(a/(n*1.2),-1,1)*.6);const D=Math.max(0,e.width/2-n*1.55),P=Math.max(0,e.height/2-n*1.55);o=this.corner.x*D,l=this.corner.y*P,c=!0,d=.075}if(this.state==="Wake Up"){const R=fn(this.age/.6),D=Math.sin(Math.PI*Me(this.age/.9));w=this.wakeSize+(1-this.wakeSize)*fn(this.age/.75),T=this.wakeShape.x+(1-this.wakeShape.x)*R-.06*D,M=this.wakeShape.y+(1-this.wakeShape.y)*R+.12*D,b=this.wakeShape.bounce*(1-R),p=1,S=.3;const P=this.time-this.startleAt;if(P<.7){const U=Math.sin(Math.PI*Me(P/.7));b+=.45*U,T-=.1*U,M+=.28*U,S=.9*U}}if(this.energy<.2&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&!this.pressed){const R=1-fn(this.energy/.2);T*=1+.08*R,M*=1-.12*R,b-=.07*R,p*=.65+.35*fn(this.energy/.2),S*=.5+.5*fn(this.energy/.2)}this.pressed&&this.moved>4&&!this.sleepTouch&&(o=this.pointer.x,l=this.pointer.y,c=!0,f=!1,d=.9*(1-.75*this.dragDamp),A=.95*(1-.7*this.dragDamp),T=1,M=1,b=0,w=1,p=1,m=0,_=0,h=Me(s/n,-1,1),u=Me(a/n,-1,1),this.tapReaction=!1),this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&this.time%5.7<.14&&(p*=Math.abs(this.time%5.7-.07)/.07),w*=1+Math.sin(this.time*(this.state==="Sleepy Settle"?1.3:2.2))*.012;const E={gazeX:h,gazeY:u,facingX:m,facingY:_,openness:p,tilt:g,size:w,squashX:T,squashY:M,bounce:b,excitement:S,reach:A};for(const R of Object.keys(E)){const D=R==="facingX"||R==="facingY"?this.summoned?10:3:R==="openness"?24:R==="gazeX"||R==="gazeY"?12:16;this.pose[R]+=(E[R]-this.pose[R])*(1-Math.exp(-t*D))}return{x:o,y:l,drive:c,mobility:d,braking:f}}}class xM{constructor(t=!1,e=Math.random){this.autonomous=t,this.random=e}autonomous;random;mind=null;configureAutonomy(t){this.autonomous=t,t||(this.goalX=this.x,this.goalY=this.y)}behavior="Rest";age=0;duration=2.8;quiet=0;energy=.65;curiosity=.65;recovery=0;dashCooldown=0;originX=0;originY=0;goalX=0;goalY=0;bend=0;edgePhase=0;magnetX=0;magnetY=0;drive=!1;mobility=1;compact=0;breathPhase=0;lifeWeight=0;facing=0;get breath(){return 1+Math.sin(this.breathPhase)*this.lifeWeight*.018}get bodyScale(){return this.mind?.pose.size??1-this.compact*.12}get breathIntensity(){return this.behavior==="Sleepy"&&!this.active?.1:.23}get breathPeriod(){return this.behavior==="Sleepy"&&!this.active?4.8:2.8}enter(t,e){this.behavior=t,this.duration=e,this.age=0,this.originX=this.x,this.originY=this.y,this.bend=(this.random()-.5)*.8}live(t,e,n,s){if(this.drive=!1,this.mobility=1,!this.autonomous)return;if(this.dashCooldown=Math.max(0,this.dashCooldown-t),this.compact+=((this.behavior==="Sleepy"||this.edgePhase===1?1:0)-this.compact)*(1-Math.exp(-t*4)),this.active){this.quiet=0,this.energy=Math.min(1,this.energy+t*.08);return}if(this.quiet+=t,this.recovery>0){this.recovery-=t;return}const a=this.quiet>70;this.energy+=((a?.15:.62)-this.energy)*t*.025,this.curiosity=Math.max(.2,Math.min(.95,this.curiosity+t*(this.behavior==="Rest"?.035:-.01))),this.age+=t;const r=Math.max(0,e/2-s*1.65),o=Math.max(0,n/2-s*1.65);if(this.goalX=Math.max(-r,Math.min(r,this.goalX)),this.goalY=Math.max(-o,Math.min(o,this.goalY)),this.age>=this.duration){const u=this.behavior,m=this.random();if(this.edgePhase===1)this.edgePhase=2,this.goalX=Math.abs(this.x)>r*.75?this.x*.95:(this.random()-.5)*r,this.goalY=Math.abs(this.x)>r*.75?-this.y*.65+(this.random()-.5)*o:this.y*.95,this.enter("Explore",3.5);else if(this.edgePhase===2)this.edgePhase=0,this.goalX=this.x*.4,this.goalY=this.y*.4,this.enter("Drift",4);else if(u==="Dash"||u==="Drift"||u==="Explore"){const _=Math.abs(this.x)>r*.83||Math.abs(this.y)>o*.83;this.edgePhase=_&&r>0&&o>0?1:0,this.enter("Rest",this.edgePhase?1.2:1.5+this.random()*3)}else u==="Curious"?this.enter(this.energy>.45&&m<.4?"Explore":"Drift",3+this.random()*3):a&&u!=="Sleepy"&&m<.35?this.enter("Sleepy",5+this.random()*4):(this.goalX=(this.random()*2-1)*r,this.goalY=(this.random()*2-1)*o,m<.07&&this.energy>.4&&this.dashCooldown===0?(this.goalX=this.x>0?-r*.85:r*.85,this.enter("Dash",1.6+this.random()*.5),this.dashCooldown=30,this.energy-=.14):m<.35?this.enter("Drift",4+this.random()*3):m<.35+this.curiosity*.6?this.enter("Curious",1.4+this.random()*1.4):this.enter("Explore",3+this.random()*2))}const l=this.behavior;if(l==="Rest"||l==="Sleepy")return;this.drive=!0;const c=Math.min(1,this.age/this.duration),d=c*c*(3-2*c),f=this.goalX-this.originX,h=this.goalY-this.originY;if(l==="Curious"){const u=Math.max(1,Math.hypot(f,h)),m=s*.95*Math.sin(Math.PI*c);this.magnetX=this.originX+f/u*m,this.magnetY=this.originY+h/u*m,this.mobility=.07}else{const u=Math.sin(c*Math.PI)*this.bend*(l==="Explore"?1:.35),m=l==="Dash"?Math.min(1,c*2.5):d;this.magnetX=this.originX+f*m-h*u,this.magnetY=this.originY+h*m+f*u,this.mobility=l==="Dash"?1.3:.65}this.magnetX=Math.max(-r,Math.min(r,this.magnetX)),this.magnetY=Math.max(-o,Math.min(o,this.magnetY))}x=0;y=0;vx=0;vy=0;tx=0;ty=0;active=!1;pullX=0;pullY=0;cooldown=0;trailWait=0;trailSequence=0;drops=[];attract(t,e){this.mind?.touch(t,e,!this.active),this.active||(this.edgePhase=0,this.enter("Rest",2.8)),this.tx=t,this.ty=e,this.active=!0}hover(t,e){this.mind?.hover(t,e)}release(t=!1){this.mind?.release(t),this.active&&(this.goalX=this.magnetX=this.x,this.goalY=this.magnetY=this.y,this.edgePhase=0,this.recovery=2.4,this.enter("Rest",1.8)),this.active=!1,this.trailWait=0,this.trailSequence=0}update(t,e,n,s){let a=!1;if(this.mind){const u=this.mind.step(t,{x:this.x,y:this.y,vx:this.vx,vy:this.vy,width:e,height:n,radius:s,autonomous:this.autonomous});this.drive=u.drive,this.magnetX=u.x,this.magnetY=u.y,this.mobility=u.mobility,a=u.braking}else this.live(t,e,n,s);this.breathPhase+=t*Math.PI*2/this.breathPeriod;const r=this.autonomous&&!this.active?this.behavior==="Sleepy"?.5:1:0;this.lifeWeight+=(r-this.lifeWeight)*(1-Math.exp(-t*3));const o=this.autonomous&&!this.active?Math.tanh(this.vx/s)*.22+Math.sin(this.breathPhase*.43)*.035:0;this.facing+=(o-this.facing)*(1-Math.exp(-t*2));const l=this.active&&!this.mind,c=l||this.drive,d=Math.max(1,Math.ceil(t/.008)),f=t/d;for(let u=0;u<d;u++){const m=l?this.tx-this.x:this.drive?this.magnetX-this.x:0,_=l?this.ty-this.y:this.drive?this.magnetY-this.y:0,p=Math.hypot(m,_),g=Math.min(1,s*3/Math.max(1,p));this.vx+=(m*g*25*this.mobility-this.vx*(a?26:c?8:3.8))*f,this.vy+=(_*g*25*this.mobility-this.vy*(a?26:c?8:3.8))*f,this.x+=this.vx*f,this.y+=this.vy*f;const w=Math.min(this.mind?.pose.reach??(this.active?.95:.32),p/s*.45),T=c?m/Math.max(1,p)*w:this.vx/s*.045,M=c?_/Math.max(1,p)*w:this.vy/s*.045,b=this.mind?.travelling&&!this.active?-1:1;this.pullX+=(T*b-this.pullX)*(1-Math.exp(-f*15)),this.pullY+=(M*b-this.pullY)*(1-Math.exp(-f*15));const S=Math.max(0,e/2-s*1.3),A=Math.max(0,n/2-s*1.3);Math.abs(this.x)>S&&(this.x=Math.sign(this.x)*S,this.vx*=this.autonomous&&!this.active?0:-.22),Math.abs(this.y)>A&&(this.y=Math.sign(this.y)*A,this.vy*=this.autonomous&&!this.active?0:-.22);for(const v of this.drops){v.age+=f,v.trail&&(v.r*=Math.exp(-f*1.2));const E=v.age<(v.trail?.25:.35)?0:this.active&&Math.hypot(this.vx,this.vy)>s?v.trail?1.4:2.5:v.trail?12:18;v.vx+=((this.x-v.x)*E-v.vx*5)*f,v.vy+=((this.y-v.y)*E-v.vy*5)*f,v.x+=v.vx*f,v.y+=v.vy*f}}this.cooldown-=t;const h=Math.hypot(this.vx,this.vy);if(this.active&&h>s*.65){this.trailWait+=t;const u=this.trailSequence===0?.18:.18-Math.min(1,h/(s*4))*.06,m=this.drops.filter(T=>T.trail).at(-1),_=this.vx/h,p=this.vy/h,g=this.x-_*s*1.02,w=this.y-p*s*1.02;if(this.trailWait>=u&&this.drops.filter(T=>T.trail).length<=27&&(!m||Math.hypot(g-m.x,w-m.y)>s*.22)){for(const T of[-1,1]){const M=Math.sin(this.trailSequence*1.7+T*.8),b=s*T*(.22+.045*M),S=s*(T<0?.18:.34);this.drops.push({x:g-_*S-p*b,y:w-p*S+_*b,vx:this.vx*.12,vy:this.vy*.12,r:s*(T<0?.12:.095),age:0,life:2.1,trail:!0})}this.drops.push({x:g,y:w,vx:this.vx*.12,vy:this.vy*.12,r:s*.2,age:0,life:2.1,trail:!0}),this.trailSequence++,this.trailWait=0}}else this.trailWait=0;if(!this.active&&(this.mind?.running||this.drive&&this.behavior==="Dash")&&h>s*1.2&&this.cooldown<=0&&this.drops.length<48){const u=this.vx/h,m=this.vy/h,_=Math.min(1,h/(s*4)),p=!!this.mind?.running&&!this.active;for(let g=0;g<(p?2:4)&&this.drops.length<48;g++){const w=Math.sin(this.x*.07+this.y*.09+g*2.4),T=s*(1.02+g*.32),M=s*w*(.15+g*.08);this.drops.push({x:this.x-u*T-m*M,y:this.y-m*T+u*M,vx:this.vx*.08-m*w*s*.45,vy:this.vy*.08+u*w*s*.45,r:s*(p?[.08,.04][g]:[.2,.125,.07,.035][g])*(.8+_*.2)*(.9+.1*Math.abs(w)),age:0,life:1.6+.65*(1-g/4)+.2*Math.abs(w)})}this.cooldown=p?.3:.11-_*.035}this.drops=this.drops.filter(u=>u.age<u.life&&(u.age<.25||Math.hypot(u.x-this.x,u.y-this.y)>s*.8))}}const Ss={energy:0,bass:0,voice:0,air:0,hit:0,reach:0,snap:0,brightness:0},Xs=i=>Math.max(0,Math.min(1,i)),bo=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));class vM{bands=Array.from({length:5},()=>({mean:0,peak:0,previous:0,cooldown:0}));rmsMean=0;rmsPeak=0;levels=[0,0,0,0];read(t,e,n,s){const a=n/(t.length*2),r=[[35,160],[160,500],[500,1600],[1600,4500],[4500,1e4]].map(([l,c])=>{const d=Math.max(1,Math.floor(l/a)),f=Math.min(t.length-1,Math.ceil(c/a));let h=0;for(let u=d;u<=f;u++){const m=10**(t[u]/20);h+=m*m}return Math.sqrt(h/Math.max(1,f-d+1))});let o=0;for(const l of e)o+=l*l;return this.update(r,Math.sqrt(o/Math.max(1,e.length)),s)}update(t,e,n){n=Math.min(.05,Math.max(.001,n));const s=Xs((e-.0015)/.0045);this.rmsPeak=Math.max(e,this.rmsPeak*Math.exp(-n*.12)),this.rmsMean=bo(this.rmsMean,e,n,1.2);const a=[],r=[],o=Math.max(2e-5,...t);for(let f=0;f<5;f++){const h=this.bands[f],u=Math.max(0,t[f]??0),m=Xs(u/(o*.22));h.cooldown-=n,h.peak=Math.max(u,h.peak*Math.exp(-n*.14));const _=Math.max(2e-5,h.peak*1.05+h.mean*.1);a.push(Xs(u/_)*s*m);const p=(u-h.previous)/Math.max(2e-5,h.peak*.45)*Math.min(2,1/60/n),g=(u-h.mean)/Math.max(2e-5,h.mean+h.peak*.18),w=s&&h.cooldown<=0&&p>.075&&g>.08?Xs(p*.7+g*.35)*s*m:0;r.push(w),w>0&&(h.cooldown=f<2?.17:.11),h.mean=bo(h.mean,u,n,2.4),h.previous=u}const l=[Xs(e/Math.max(2e-4,this.rmsPeak*1.05+this.rmsMean*.1))*s,a[0]*.82+a[1]*.18,a[2]*.6+a[3]*.4,a[4]];for(let f=0;f<4;f++)this.levels[f]=bo(this.levels[f],l[f],n,l[f]>this.levels[f]?90:24);const c=t.reduce((f,h)=>f+h,0),d=t.reduce((f,h,u)=>f+h*u/4,0)/Math.max(1e-5,c);return{energy:this.levels[0],bass:this.levels[1],voice:this.levels[2],air:this.levels[3],hit:Math.max(r[0],r[1]*.8),reach:Math.max(r[2],r[3]*.5),snap:Math.max(r[3]*.65,r[4]),brightness:d}}}class MM{time=0;previous=null;step(t,e){if(e){const o=e.state==="Recoil"?2:e.state==="Happy Bounce"?12:1,l=o!==this.previous;return this.previous=o,{id:o,signal:{...Ss,energy:e.pose.excitement*.35,bass:o===2?.3:0,hit:l&&o===2?.35:0,air:o===12?.12:0,snap:l&&o===12?.25:0,brightness:.5}}}this.time=(this.time+Math.min(.05,Math.max(0,t)))%6.3;const n=this.time<2.4?1:this.time<4.2?2:12,s=n===1?this.time:n===2?this.time-2.4:this.time-4.2,a=n!==this.previous;this.previous=n;const r=.28+.25*(.5-.5*Math.cos(s*Math.PI*2/2.4));return{id:n,signal:{...Ss,energy:r,voice:0,bass:n===2?.6:0,hit:a&&n===2?.7:0,air:n===12?.4:0,snap:a&&n===12?.75:0,brightness:.5}}}}const ja=i=>Math.max(0,Math.min(1,i)),ru={1:.3,2:.28,3:.42,8:.36,11:.44,12:.24};class yM{constructor(t=1.3,e=Math.random){this.envelopeFrequency=t,this.random=e}envelopeFrequency;random;lab=null;configureLab(t){this.lab=t,this.envelopeFrequency=t.audio.envelopeFrequency,this.test1=!0}preview(t,e){const n=this.chooseDirection(t);return this.pulseAngle=n,this.gesture={id:t,strength:ja(e),age:0,angle:n},{...this.gesture}}test1=!1;lastDirection=-1;lastByMotion=new Map;pulseAngle=0;setTest1(t){this.test1=t}chooseDirection(t){const e=this.lastByMotion.get(t),n=t===2||t===11,s=this.lab?.directions.length?this.lab.directions:Array.from({length:8},(o,l)=>l);let a=s.filter(o=>(this.lab?.avoidRepeat===!1||o!==this.lastDirection)&&(e===void 0||(n&&this.lab?.avoidAxis!==!1?o%4!==e%4:this.lab?.avoidRepeat===!1||o!==e)));a.length||(a=s);const r=a[Math.floor(this.random()*a.length)];return this.lastDirection=r,this.lastByMotion.set(t,r),r*Math.PI/4}allowed=new Set([1,2,8,11,12]);setAllowed(t){this.allowed=new Set(t.filter(e=>e!==3||!!this.lab)),this.gesture&&!this.allowed.has(this.gesture.id)&&(this.gesture=null)}gesture=null;cooldown={1:0,2:0,3:0,8:0,11:0,12:0};reachAngle=0;reachDirectionCooldown=0;previousBrightness=.5;phraseAge=0;envelope=0;crest=0;trough=0;sinceFeed=1/60;feed(t){const e=Math.max(.004166666666666667,this.sinceFeed);if(this.sinceFeed=0,t.energy<.025)return null;const n=t.voice*t.energy;this.phraseAge===0&&(this.crest=this.trough=this.envelope=n);const s=(n-this.envelope)/e;if(t.reach>.12&&t.voice>.08&&t.reach>=t.snap*.8&&this.reachDirectionCooldown<=0){const l=this.reachAngle+2.3999632297+(t.brightness-this.previousBrightness)*.7;this.reachAngle=Math.atan2(Math.sin(l),Math.cos(l)),this.previousBrightness=t.brightness,this.reachDirectionCooldown=.2}let a=null,r=0;if(this.lab?.audio.priority==="treble"&&this.allowed.has(12)&&t.snap>this.lab.audio.snap&&t.air>.08?(a=12,r=t.snap):this.allowed.has(2)&&t.hit>(this.lab?.audio.hit??.08)&&t.hit>=t.snap*.75&&t.hit>=t.reach*.8?(a=2,r=t.hit):this.allowed.has(12)&&t.snap>(this.lab?.audio.snap??.22)&&t.air>.08?(a=12,r=t.snap):this.phraseAge>.24&&n>.025&&(this.allowed.has(11)&&this.crest-n>.14/this.envelopeFrequency&&s<-.2/this.envelopeFrequency?(a=11,r=ja((this.crest-n)*3+this.crest*.65)):this.allowed.has(8)&&n-this.trough>.1/this.envelopeFrequency&&s>.12/this.envelopeFrequency&&(a=8,r=ja((n-this.trough)*3+n*.55))),!a&&this.lab&&this.allowed.has(3)&&t.reach>this.lab.audio.reach&&(a=3,r=t.reach),!a&&this.allowed.has(1)&&t.reach>(this.lab?.audio.reach??.09)&&t.voice>.08&&(a=1,r=t.reach),!a||this.cooldown[a]>0||(a===8||a===11)&&this.gesture&&this.gesture.age<.18||this.gesture&&this.gesture.id!==8&&this.gesture.id!==11&&this.gesture.id!==a&&this.gesture.age<.065&&r<this.gesture.strength*1.2)return null;const o=this.test1?this.chooseDirection(a):a===2?0:a===12?-.95+t.brightness*2.3:this.reachAngle;return a===1&&this.test1&&(this.pulseAngle=o),this.gesture={id:a,strength:ja(r),age:0,angle:o},this.cooldown[a]=a===8||a===11?ru[a]/this.envelopeFrequency:a===1?.14:.1,this.cooldown[a]*=this.lab?.audio.cooldown??1,(a===8||a===11)&&(this.crest=this.trough=n),{...this.gesture}}step(t,e){this.sinceFeed+=t;for(const l of[1,2,3,8,11,12])this.cooldown[l]-=t;this.reachDirectionCooldown-=t,this.envelope=e.voice*e.energy,e.energy<.025||e.voice<.06?(this.phraseAge=0,this.crest=this.trough=this.envelope):(this.phraseAge+=t,this.crest=Math.max(this.crest,this.envelope),this.trough=Math.min(this.trough,this.envelope));const n=this.gesture,s=this.allowed.has(1)?e.energy*.55:0,r={id:s>.025?1:null,pulse:s,pulseAngle:this.test1?this.pulseAngle:0,squash:0,stretch:0,splash:0,wave:0,wavePhase:0,coalesce:0,angle:this.reachAngle};if(!n)return r;n.age+=t*(e.energy<.025?1.8:1);const o=Math.min(1,n.age/ru[n.id]);if(o>=1)return this.gesture=null,r;if(r.id=n.id,r.angle=n.angle,n.id===1)r.pulse+=n.strength*Math.exp(-n.age*12)*.45;else if(n.id===2){const l=Math.exp(-Math.max(0,n.age-.04)*24),c=n.age>.1?.22*Math.sin(Math.PI*Math.min(1,(n.age-.1)/.18)):0;r.squash=(l-c)*n.strength,r.stretch*=.12}else n.id===3?r.stretch+=n.strength*Math.exp(-n.age*7)*.9:n.id===8?(r.stretch=0,r.wave=Math.sin(Math.PI*o)*n.strength,r.wavePhase=o*Math.PI*1.4):n.id===11?(r.stretch=0,r.coalesce=Math.sin(Math.PI*Math.pow(o,.65))*n.strength):(r.splash=n.strength*Math.exp(-n.age*13),r.stretch*=.12);return r}}const ge=192,qs=Math.PI*2,Di=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));class SM{constructor(t=1){this.motionScale=t;for(let e=0;e<ge;e++){const n=e/ge*qs,s=.85*(1+.045*Math.cos(n-.7)+.035*Math.sin(3*n+.3));this.points[e].x=this.rest[e*2]=Math.cos(n)*s,this.points[e].y=this.rest[e*2+1]=Math.sin(n)*s}this.baseArea=this.area(this.rest)}motionScale;points=Array.from({length:ge},()=>({x:0,y:0}));droplets=[];rest=new Float64Array(ge*2);target=new Float64Array(ge*2);velocity=new Float64Array(ge*2);motionMap=new yM;motion={id:null,pulse:0,pulseAngle:0,squash:0,stretch:0,splash:0,wave:0,wavePhase:0,coalesce:0,angle:0};pendingSpray=null;seed=2941;signal={...Ss};inputAge=10;gain=.8;sprayCooldown=0;lastHit=0;lastSnap=0;coreX=0;coreY=0;baseArea=0;hasMotions=!0;area(t){let e=0;for(let n=0;n<ge;n++){const s=(n+1)%ge;e+=t[n*2]*t[s*2+1]-t[s*2]*t[n*2+1]}return e*.5}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}feed(t,e=.8){this.continuous=null,this.signal=this.hasMotions?t:Ss,this.gain=Di(e),this.inputAge=0}setTest1(t){this.motionMap.setTest1(t)}lastTriggered=null;clipMotionScale=1;setClipMotionScale(t){this.clipMotionScale=Math.max(.5,Math.min(1.5,t))}continuous=null;feedContinuous(t,e){if(this.continuous=t,this.gain=Di(e),this.signal={...Ss,energy:t.energy,brightness:.5},this.inputAge=0,t.impulse>0){this.strike(3,t.impulse,t.frame.angle);let n=0;for(let s=0;s<ge;s++)n=Math.max(n,Math.hypot(this.velocity[s*2],this.velocity[s*2+1]));t.droplets&&t.impulse>.32&&t.frame.stretch>.12&&t.activity>.2&&n>.65&&this.sprayCooldown<=0&&(this.pendingSpray={angle:t.frame.angle,power:t.impulse*this.gain,age:0},this.sprayCooldown=.4)}}manual=!1;turnSpeed=10;configureLab(t,e,n){this.motionMap.configureLab(t),this.manual=e,this.turnSpeed=n}preview(t,e){this.lastTriggered=t,this.gain=e;const n=this.motionMap.preview(t,e);this.strike(n.id,n.strength,n.angle)}pulseAngle=0;setMotionScale(t){this.motionScale=Di(Number.isFinite(t)?t:1,1,1.5)}setAllowed(t){this.hasMotions=t.length>0,this.motionMap.setAllowed(t),t.includes(12)||(this.pendingSpray=null)}get response(){return{hit:this.lastHit,snap:this.lastSnap,energy:this.signal.energy,motion:this.motion.id}}strike(t,e,n){if(t===1||t===8||t===11)return;const s=e*this.gain*this.clipMotionScale;this.lastHit=Math.max(this.lastHit,e);const a=Math.cos(n),r=Math.sin(n);for(let o=0;o<ge;o++){const l=this.rest[o*2],c=this.rest[o*2+1];if(t===2){const d=l*a+c*r,f=-l*r+c*a;this.velocity[o*2]+=(a*d+r*f)*s*8*this.motionScale,this.velocity[o*2+1]+=(r*d-a*f)*s*8*this.motionScale}else if(t===3){const d=Math.exp(-((l-a*.78)**2+(c-r*.78)**2)/.22)*s*8;this.velocity[o*2]+=a*d*this.motionScale,this.velocity[o*2+1]+=r*d*this.motionScale}}t===12&&s>.18&&this.sprayCooldown<=0&&(this.pendingSpray={angle:n,power:s,age:0},this.sprayCooldown=.16)}makeTarget(t){const e=this.signal,n=this.gain;this.target.set(this.rest);const s=this.motion.pulse*n,a=this.motion.pulseAngle-this.pulseAngle;this.pulseAngle+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-t*this.turnSpeed));for(let P=0;P<ge;P++){const U=P/ge*qs,L=s*(.24+.065*Math.cos((U-this.pulseAngle)*5+.3));this.target[P*2]+=Math.cos(U)*L,this.target[P*2+1]+=Math.sin(U)*L}const r=this.area(this.target);let o=0,l=0;const c=this.motion.stretch*n*2.5,d=this.motion.angle,f=.46,h=(e.brightness-.5)*.5,u=Math.cos(d),m=Math.sin(d);o=u*c,l=m*c;for(let P=0;P<6;P++){const U=(u-m*h)*c/6,L=(m+u*h)*c/6,H=u*.76+U*P,J=m*.76+L*P;for(let $=0;$<ge;$++){const B=this.target[$*2]-H,O=this.target[$*2+1]-J,W=Math.exp(-(B*B+O*O)/(f*f));this.target[$*2]+=U*W,this.target[$*2+1]+=L*W}}const _=this.motion.wave*n*.6,p=Di(this.motion.coalesce*n*1.45),g=1.1*p,w=.85-.57*p,T=g*g+w*w;for(let P=0;P<ge;P++){const U=this.target[P*2],L=this.target[P*2+1],H=U*u+L*m,J=_*Math.sin(H*2.6-this.motion.wavePhase);if(this.target[P*2]-=m*J,this.target[P*2+1]+=u*J,p>1e-4){const $=P/ge*qs-d,B=g*g*Math.cos(2*$)+Math.sqrt(Math.max(0,T*T-g**4*Math.sin(2*$)**2)),O=Math.sqrt(Math.max(.001,B))/.85*(1+.12*p*Math.cos($));this.target[P*2]*=O,this.target[P*2+1]*=O}}const b=1+this.motion.squash*n*.85,S=1/b,A=this.motion.splash*n;for(let P=0;P<ge;P++){const U=P/ge*qs;let L=0;for(let O=0;A>1e-4&&O<9;O++){const W=d+O*qs/9+.13*Math.sin(O*3),G=Math.atan2(Math.sin(U-W),Math.cos(U-W));L+=Math.exp(-((G/.12)**2))*(.25+.32*(.5+.5*Math.cos(O*5)))}const H=this.target[P*2],J=this.target[P*2+1],$=(H*u+J*m)*b,B=(-H*m+J*u)*S;this.target[P*2]=$*u-B*m+Math.cos(U)*L*A,this.target[P*2+1]=$*m+B*u+Math.sin(U)*L*A}let v=0,E=0;for(let P=0;P<ge;P++)v+=this.target[P*2],E+=this.target[P*2+1];v/=ge,E/=ge;const R=Math.sqrt(r*(1+e.bass*n*.08)/Math.max(.5,this.area(this.target))),D=1-Math.exp(-t*9);this.coreX+=(Di(o*.17,-.3,.3)-this.coreX)*D,this.coreY+=(Di(l*.17,-.3,.3)-this.coreY)*D;for(let P=0;P<ge;P++){const U=(this.target[P*2]-v)*R+this.coreX,L=(this.target[P*2+1]-E)*R+this.coreY;this.target[P*2]=this.rest[P*2]+(U-this.rest[P*2])*this.motionScale*this.clipMotionScale,this.target[P*2+1]=this.rest[P*2+1]+(L-this.rest[P*2+1])*this.motionScale*this.clipMotionScale}}step(t){t=Di(t,0,.05),this.inputAge+=t,this.inputAge>.08&&(this.signal={...Ss});const e=this.signal,n=this.manual||this.continuous?null:this.motionMap.feed(e);n&&(this.lastTriggered=n.id,this.strike(n.id,n.strength,n.angle)),this.lastSnap=Math.max(this.lastSnap,e.snap),this.signal={...e,hit:0,reach:0,snap:0};const s=Math.max(1,Math.ceil(t/(1/240))),a=t/s;for(let r=0;r<s;r++){this.sprayCooldown-=a,this.lastHit*=Math.exp(-a*9),this.lastSnap*=Math.exp(-a*16),this.motion=this.continuous?this.continuous.frame:this.motionMap.step(a,e),this.pendingSpray&&(this.pendingSpray.age+=a),this.makeTarget(a);for(let o=0;o<ge;o++){const l=(o+ge-1)%ge,c=(o+1)%ge;for(let d=0;d<2;d++){const f=d===0?"x":"y",h=o*2+d,u=this.target[h]-this.points[o][f],m=(this.target[l*2+d]-this.points[l][f]+(this.target[c*2+d]-this.points[c][f]))*.5;this.velocity[h]+=(u*1100+(m-u)*65-this.velocity[h]*58)*a}}for(let o=0;o<ge;o++){const l=Math.hypot(this.velocity[o*2],this.velocity[o*2+1]),c=6*this.motionScale;l>c&&(this.velocity[o*2]*=c/l,this.velocity[o*2+1]*=c/l),this.points[o].x+=this.velocity[o*2]*a,this.points[o].y+=this.velocity[o*2+1]*a}this.moveDroplets(a)}return this.pendingSpray&&this.pendingSpray.age>=.035&&(this.spray(this.pendingSpray),this.pendingSpray=null),this.points}spray(t){const e=4+Math.floor(t.power*5);for(let n=0;n<e&&this.droplets.length<24;n++){const s=t.angle+n*2.399+(this.random()-.5)*.35;let a=this.points[0];const r=Math.cos(s),o=Math.sin(s);for(const d of this.points)d.x*r+d.y*o>a.x*r+a.y*o&&(a=d);const l=.016+(1-n/e)**2*.043,c=.55+this.random()*.85;this.droplets.push({x:a.x+Math.cos(s)*.018,y:a.y+Math.sin(s)*.018,vx:Math.cos(s)*c,vy:Math.sin(s)*c,radius:l,age:0,life:.45+this.random()*.5})}}moveDroplets(t){for(let e=this.droplets.length-1;e>=0;e--){const n=this.droplets[e];if(n.age+=t,n.age>=n.life){this.droplets.splice(e,1);continue}n.vx*=Math.exp(-t*1.5),n.vy*=Math.exp(-t*1.5),n.x+=n.vx*t,n.y+=n.vy*t}}}const ou={settings:yl.settings};class bM{constructor(t=Math.random){this.random=t,this.mixer=new Sl(t)}random;mixer;analysis=new hd;sizing=new bl;time=0;nextBurst=2;burst=0;previous=-1;axes=new Map;choose=t=>{const e=ou.settings,n=e.directions.length?e.directions:[0];let s=n.filter(r=>(!e.avoidRepeat||r!==this.previous)&&(!e.avoidAxis||![2,11].includes(t)||r%4!==this.axes.get(t)));s.length||(s=n);const a=s[Math.floor(this.random()*s.length)];return this.previous=a,this.axes.set(t,a%4),a*Math.PI/4};step(t,e){t=Math.max(0,Math.min(.05,t)),this.time+=t,this.nextBurst-=t,this.burst=Math.max(0,this.burst-t*2.4);const n=ou.settings,s=n.originalFlow;e.excitement===void 0&&n.autonomous&&this.nextBurst<=0&&(this.burst=1,this.nextBurst=2.2+this.random()*2.3);const a=Math.min(1,Math.max(0,e.speed)/3),r=e.excitement===void 0?.026+.012*(.5+.5*Math.sin(this.time*2.1))+.11*this.burst+.09*a:.006+e.excitement*.16+(e.dragging?.09*a:0),o=this.analysis.update(r,[r,r*.65,r*.3],t,s.sensitivity),l=this.mixer.step(t,o,s,n.clips.map(f=>({id:f,name:_r[+f.split(":")[1]-1].name})),n.clipSizes,n.strength,n.speed,n.interval,this.choose);if(e.excitement!==void 0){const f=Math.min(1,.08+e.excitement*1.6+(e.dragging?a*.3:0));l.layers=l.layers.map(h=>({...h,weight:h.weight*f})),f<.3&&(l.spray=null)}const c=l.layers.reduce((f,h)=>f+h.weight,0),d=c?l.layers.reduce((f,h)=>f+h.objectScale*h.weight,0)/c:1;return this.sizing.step(t,"long:1",{"long:1":{object:(d-.5)*100,motion:50}}),{...l,object:this.sizing.object}}}const _e={passMin:.3,turnBack:.15,straight:1.35,shakePassMax:.2,shakePasses:5,shakeWindow:1.6,dizzyTime:2.6,dizzyAfter:1.6,strokePassMin:.2,strokePassMax:1.2,strokePasses:4,strokeWindow:5,strokeReach:1.8,loveTime:2.2,loveCooldown:60,dashStretch:.42,arriveSquash:.3,holdNotice:.4,holdStare:1,holdSlop:10};class EM{dizzy=0;love=0;stroking=0;purr=0;time=0;held=!1;down={x:0,z:0,t:0};start={x:0,z:0,t:0};far={x:0,z:0,t:0,d:0};path=0;last={x:0,z:0,t:0};shakes=[];strokes=[];overHead=!1;dizzyUntil=-1;loveUntil=-1;loveReady=0;fired=null;get dizzyActive(){return this.time<this.dizzyUntil}get loving(){return this.time<this.loveUntil}press(t,e,n,s,a,r){const o=r??this.time,l={x:t,z:e,t:o};if(this.time,n){this.held=!0,this.down=l,this.start=l,this.far={...l,d:0},this.path=0,this.last=l,this.shakes=[],this.strokes=[],this.overHead=!1;return}if(!this.held)return;this.r=s,this.asleep=a,this.path+=Math.hypot(t-this.last.x,e-this.last.z),this.last=l;const c=Math.hypot(t-this.start.x,e-this.start.z);if(c>=this.far.d){this.far={...l,d:c};return}if(Math.hypot(t-this.far.x,e-this.far.z)<_e.turnBack*s)return;if(this.far.d<_e.passMin*s){this.start={x:this.far.x,z:this.far.z,t:this.far.t},this.path=Math.hypot(t-this.far.x,e-this.far.z),this.far={...l,d:this.path};return}const d=Math.hypot(t-this.far.x,e-this.far.z);this.count(this.path-d,Math.max(Math.hypot(this.far.x-this.down.x,this.far.z-this.down.z),Math.hypot(t-this.down.x,e-this.down.z)),o,s,a),this.start={x:this.far.x,z:this.far.z,t:this.far.t},this.far={...l,d},this.path=d,this.r=s,this.asleep=a}r=1;asleep=!1;count(t,e,n,s,a){const r=this.far.t-this.start.t,o=this.time,l=t<=this.far.d*_e.straight;l&&r<_e.shakePassMax?(this.strokes=[],this.overHead=!1,this.shakes=this.shakes.filter(c=>n-c<_e.shakeWindow),this.shakes.push(n),this.shakes.length>=_e.shakePasses&&!a&&(this.dizzyActive||(this.fired="dizzy"),this.dizzyUntil=o+_e.dizzyTime,this.shakes=[])):l&&r<=_e.strokePassMax&&r>=_e.strokePassMin&&e<=_e.strokeReach*s?(this.shakes=[],this.overHead=!0,this.strokes=this.strokes.filter(c=>n-c<_e.strokeWindow),this.strokes.push(n),this.strokes.length>=_e.strokePasses&&(this.strokes=[],a?(this.purr=3,this.fired="purr"):o>=this.loveReady&&!this.dizzyActive&&(this.loveUntil=o+_e.loveTime,this.loveReady=o+_e.loveCooldown,this.fired="love"))):(this.shakes=[],this.strokes=[],this.overHead=!1)}release(){this.held&&this.far.d>=_e.passMin*this.r&&this.strokes.length===_e.strokePasses-1&&this.count(this.path,Math.hypot(this.far.x-this.down.x,this.far.z-this.down.z),this.far.t,this.r,this.asleep),this.held&&this.dizzyActive&&(this.dizzyUntil=Math.max(this.dizzyUntil,this.time+_e.dizzyAfter)),this.held=!1,this.overHead=!1,this.shakes=[],this.strokes=[]}step(t){this.time+=t;const e=(n,s,a)=>n+(s-n)*(1-Math.exp(-t*a));this.dizzy=e(this.dizzy,this.dizzyActive?1:0,this.dizzyActive?10:3),this.love=e(this.love,this.loving?1:0,this.loving?6:4),this.stroking=e(this.stroking,this.held&&this.overHead?1:0,8),this.purr=Math.max(0,this.purr-t)}}const Ll=Math.PI*2,Ys=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),wM={original:.205/.185,spiky:1};class hc{constructor(t,e=Math.random){this.variant=t,this.magnet=new xM(!0,e),this.mind=new _M(e,t),this.magnet.mind=this.mind,t==="original"?(this.amoeba=new SM,this.amoeba.setTest1(!0)):(this.driver=new bM(e),this.core=new dd(Tr.spiky.settings,e),this.magnet.configureAutonomy(!0))}variant;mind;magnet;loop=new MM;amoeba=null;driver=null;core=null;k=100;width=800;height=600;userScale=1;outline=[];raw=[];velocity={x:0,z:0};accel={x:0,z:0};expressionState={happy:0,shock:0,wide:0};tricks=new EM;reaction=null;time=0;spin=0;wasSummoning=!1;arriveAge=-1;stretch={x:1,z:0,amount:0};state="";stateAge=0;radii=new Float32Array(rn);scale=1;lift=1;get status(){const t=this.mind.status;return this.tricks.dizzyActive?{...t,label:"頭好暈"}:this.tricks.loving?{...t,label:"好喜歡你"}:this.mind.peek>0?{...t,label:"偷看一眼"}:this.tricks.purr>0&&this.mind.asleep?{...t,label:"被摸得好舒服"}:this.mind.startled?{...t,label:"嚇醒了！"}:t}setView(t,e,n){this.k=t,this.width=e,this.height=n}setScale(t){this.userScale=t}get radiusWorld(){return wM[this.variant]*this.userScale}get radiusPx(){return this.radiusWorld*this.k}get x(){return this.magnet.x/this.k}get z(){return this.magnet.y/this.k}hit(t,e){const n=t-this.x,s=e-this.z,a=Math.hypot(n,s);if(a<1e-6)return!0;let r=Math.atan2(s,n);r<0&&(r+=Ll);const o=r/Ll*rn,l=Math.floor(o)%rn,c=o-Math.floor(o),d=(this.radii[l]*(1-c)+this.radii[(l+1)%rn]*c)*this.scale;return a<d*1.12+.08}touch(t,e,n){const s=!this.magnet.active;this.magnet.attract(t*this.k,e*this.k),this.tricks.press(t,e,s,this.radiusWorld,this.mind.asleep,n)}hover(t,e){this.magnet.hover(t*this.k,e*this.k)}release(t=!1){this.magnet.release(t),this.tricks.release()}summon(t,e,n="call"){this.magnet.release(!0),this.tricks.release(),this.mind.summon(t*this.k,e*this.k,n)}watch(t,e){this.mind.watch(t*this.k,e*this.k)}unwatch(){this.mind.unwatch()}step(t){const e=this.magnet,n=this.mind.pose,s=this.tricks;this.time+=t,s.step(t),this.reaction=s.fired,s.fired=null,this.reaction==="dizzy"&&this.mind.stun(_e.dizzyTime+.6),this.reaction==="love"&&this.mind.stun(_e.loveTime),(s.dizzyActive||s.loving)&&this.mind.stun(.3),this.mind.dragDamp=s.stroking;let a,r;if(this.variant==="original"){const u=Math.min(.05,t);e.update(u,this.width,this.height,this.radiusPx);const m=this.loop.step(u,this.mind),_=this.amoeba;_.setAllowed(m.id===1?[1]:[1,m.id]),_.setMotionScale(1.2),_.feed(m.signal,1),_.step(u),a=_.points,r=this.radiusWorld*n.size}else{const u=Math.min(t,.045),m=this.radiusPx,_=this.driver.step(u,{dragging:e.active,excitement:n.excitement,speed:Math.hypot(e.vx,e.vy)/Math.max(1,m)});e.update(u,this.width,this.height,m),this.core.stepLayers(u,_),a=this.core.points,r=this.radiusWorld*this.core.objectScale*e.bodyScale}this.raw=a,this.footprint(a),this.scale=r,this.lift=Ys(n.squashY*(1+n.bounce),.3,1.6),this.actions(t);const o=Math.max(.001,Math.min(.05,t)),l=e.vx/this.k,c=e.vy/this.k,d=(l-this.velocity.x)/o,f=(c-this.velocity.z)/o;this.velocity.x=l,this.velocity.z=c;const h=1-Math.exp(-o*20);return this.accel.x+=(d-this.accel.x)*h,this.accel.z+=(f-this.accel.z)*h,{x:this.x,z:this.z,ax:this.accel.x,az:this.accel.z,expression:this.express(t)}}actions(t){const e=this.tricks,n=this.mind,s=this.magnet,a=this.time,r=n.summoning;this.wasSummoning&&!r&&n.summonStyle==="call"&&n.state==="Happy Bounce"&&(this.arriveAge=0,this.reaction=this.reaction??"arrive"),this.wasSummoning=r;let o=1;if(this.arriveAge>=0){this.arriveAge+=t;const T=this.arriveAge,M=Math.exp(-5*T)*Math.cos(13*T);o*=1+_e.arriveSquash*.6*M,this.lift*=1-_e.arriveSquash*M,T>1.2&&(this.arriveAge=-1)}const l=Math.hypot(s.vx,s.vy)/Math.max(1,this.radiusPx),d=r&&n.summonStyle==="call"&&n.state==="Curious Approach"?_e.dashStretch*Ys(l/4):0,f=this.stretch;if(f.amount+=(d-f.amount)*(1-Math.exp(-t*(d>f.amount?10:7))),l>.2){const T=Math.hypot(s.vx,s.vy);f.x=s.vx/T,f.z=s.vy/T}const h=e.dizzy,u=e.love,m=Math.cos(a*6.5)*.1*h+Math.sin(a*7)*.08*u,_=Math.sin(a*6.5)*.1*h;if(this.lift*=(1-.08*h*(.5+.5*Math.sin(a*13)))*(1+.12*u*Math.abs(Math.sin(a*7))),e.purr>0&&n.asleep&&(this.lift*=1+.06*Math.min(1,e.purr)*Math.sin(a*4)),this.lift=Ys(this.lift,.3,1.6),f.amount<.001&&o===1&&Math.abs(m)+Math.abs(_)<1e-4)return;const p=1+f.amount,g=1/Math.sqrt(p),w=this.outline;for(let T=0;T<w.length;T++){const M=w[T],b=M.x*f.x+M.y*f.z,S=-M.x*f.z+M.y*f.x,A=b*p*o,v=S*g*o;w[T]={x:A*f.x-v*f.z+m,y:A*f.z+v*f.x+_}}lu(w,this.radii)}drops(){const t=[],e=Math.max(.001,this.scale),n=this.magnet,s=this.radiusPx,a=this.x,r=this.z;for(const o of n.drops){const l=Ys((o.life-o.age)/.7),c=Math.hypot(o.x-n.x,o.y-n.y)/s,f=(o.trail?Math.min(o.r/s,.2/Math.max(1,c)**1.4):o.r/s)*l*l*(3-2*l)*this.radiusWorld;f<=0||t.push({x:o.x/this.k/e,y:o.y/this.k/e,rx:f/e,ry:f*.9/e,angle:Math.atan2(o.vy,o.vx)})}if(this.amoeba)for(const o of this.amoeba.droplets){const l=Math.max(0,o.radius*Math.min(1,(o.life-o.age)/.22)*1.3)*this.scale;l>0&&t.push({x:(a+o.x*this.scale)/e,y:(r+o.y*this.scale)/e,rx:l/e,ry:l/e,angle:0})}if(this.core)for(const o of this.core.drops())t.push({x:a/e+o.x,y:r/e+o.y,rx:o.rx,ry:o.ry,angle:o.angle});return t}footprint(t){const e=this.mind.pose,n=this.magnet,s=this.outline;s.length=t.length;const a=e.squashX;if(this.variant==="original"){const r=n.pullX,o=n.pullY,l=Math.max(.001,Math.hypot(r,o));for(let c=0;c<t.length;c++){const d=t[c],f=(1+Math.tanh((d.x*r+d.y*o)/l*2.5))*.35;s[c]={x:d.x*a+r*f,y:d.y*a+o*f}}}else{const r=Math.min(1,Math.hypot(n.pullX,n.pullY)),o=Math.atan2(n.pullY,n.pullX),l=Math.cos(o),c=Math.sin(o);for(let d=0;d<t.length;d++){const f={x:t[d].x*a,y:t[d].y*a},h=f.x*l+f.y*c,u=-f.x*c+f.y*l,m=h+r*.95*(1+Math.tanh(h*2.5))/2,_=u*(1-r*.42*Math.exp(-(((h-.45)/.25)**2)));s[d]={x:m*l-_*c,y:m*c+_*l}}}lu(s,this.radii)}express(t){const e=this.mind,n=e.pose,s=this.expressionState;e.state!==this.state?(this.state=e.state,this.stateAge=0):this.stateAge+=t;const a=(h,u,m)=>h+(u-h)*(1-Math.exp(-t*m));s.happy=a(s.happy,e.state==="Happy Bounce"?1:0,e.state==="Happy Bounce"?18:6);const r=e.state==="Recoil"||e.startled;s.shock=a(s.shock,r?1:0,r?30:8),s.wide=a(s.wide,e.state==="Notice User"||e.state==="Wake Up"&&this.stateAge>.6?1:0,12);let o=1-n.openness;if(e.state==="Wake Up")for(const h of[.12,.42]){const u=(this.stateAge-h)/.18;u>0&&u<1&&(o=Math.max(o,Math.sin(Math.PI*u)))}const l=this.tricks,c=l.dizzy,d=l.love;this.spin+=t*7*c;const f=n.tilt+Math.sin(this.time*5)*.12*c+Math.sin(this.time*7)*.1*d;return o*=1-Math.max(s.happy,s.shock,c,d),{blink:Ys(o),gazeX:n.gazeX,gazeZ:n.gazeY,facingX:n.facingX,facingZ:n.facingY,tilt:f,happy:s.happy,shock:s.shock,wide:s.wide,spiral:c,spin:this.spin,heart:d,peek:e.peek}}}function lu(i,t){const e=i.length;for(let n=0;n<rn;n++){const s=n/rn*Ll,a=Math.cos(s),r=Math.sin(s);let o=-1;for(let l=0;l<e;l++){const c=i[l],d=i[(l+1)%e],f=d.x-c.x,h=d.y-c.y,u=a*h-r*f;if(Math.abs(u)<1e-9)continue;const m=(c.x*h-c.y*f)/u,_=(c.x*r-c.y*a)/u;m>0&&_>=0&&_<=1&&m>o&&(o=m)}o>0?t[n]=o:t[n]>0||(t[n]=.85)}}var vr;(function(i){i.Heavy="HEAVY",i.Medium="MEDIUM",i.Light="LIGHT"})(vr||(vr={}));var Dl;(function(i){i.Success="SUCCESS",i.Warning="WARNING",i.Error="ERROR"})(Dl||(Dl={}));const Eo=yu("Haptics",{web:()=>Su(()=>import("./web-BcNqiB85.js"),__vite__mapDeps([0,1]),import.meta.url).then(i=>new i.HapticsWeb)});function mi(i){if(!bu)return;(i==="happy"?Eo.notification({type:Dl.Success}):i==="shock"?Eo.impact({style:vr.Heavy}):Eo.impact({style:vr.Light})).catch(()=>{})}function xa(i){const t=navigator.audioSession;if(t)try{t.type=i}catch{}}const cu=yu("ScreenOrientation",{web:()=>Su(()=>import("./web-zHNUnKMc.js"),__vite__mapDeps([2,1]),import.meta.url).then(i=>new i.ScreenOrientationWeb)});function Md(i){bu&&(i?cu.lock({orientation:"portrait"}):cu.unlock()).catch(()=>{})}let uc=!1,bs=null,hu=!1;async function yd(){if(!uc||document.hidden)return;const i=navigator.wakeLock;if(!(!i||bs&&!bs.released))try{bs=await i.request("screen")}catch{bs=null}}async function Sd(){const i=bs;if(bs=null,i&&!i.released)try{await i.release()}catch{}}function TM(){hu||(hu=!0,document.addEventListener("visibilitychange",()=>{document.hidden?Sd():uc&&yd()}))}function AM(i){uc=i,TM(),i?yd():Sd()}let bd="zh";function RM(i){return i!=="auto"?i:(navigator.languages?.length?navigator.languages:[navigator.language]).some(e=>/^zh\b/i.test(e))?"zh":"en"}function CM(i){bd=i,document.documentElement.lang=i==="zh"?"zh-Hant":"en"}function nt(i,t){let e=bd==="en"?Il[i]??i:i;return t&&(e=e.replace(/\{(\w+)\}/g,(n,s)=>s in t?String(t[s]):n)),e}const uu=new WeakMap,du=new WeakMap,PM=["aria-label","placeholder","title"];function LM(i=document.body){const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:e=>e instanceof Element&&(e.hasAttribute("data-i18n-skip")||e.tagName==="SCRIPT"||e.tagName==="STYLE")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});for(let e=t.nextNode();e;e=t.nextNode())if(e.nodeType===Node.TEXT_NODE){const n=uu.get(e)??e.textContent??"",s=n.trim();if(!s||!(s in Il))continue;uu.set(e,n),e.textContent=n.replace(s,nt(s))}else{const n=e,s=du.get(n)??{};for(const a of PM){const r=s[a]??n.getAttribute(a);!r||!(r in Il)||(s[a]=r,n.setAttribute(a,nt(r)))}du.set(n,s)}}const Il={音樂:"Music",寵物:"Pet",設定:"Settings",隱藏介面:"Hide controls",顯示介面:"Show controls",模式:"Mode","調整你的 ferrokin":"Make ferrokin yours",關閉:"Close",關閉設定:"Close settings",設定模式:"Settings for",聲音輸入:"Sound input",拾音敏感度:"Mic sensitivity","只影響麥克風拾音，音樂檔案和 Demo 的表現維持原樣。":"Only affects the microphone; music files and the Demo play as they are.",畫面變化:"Variety",緩慢自轉:"Slow turn",鏡頭漫遊:"Roaming camera","磁流體整團慢慢轉向，同樣的動作會從不同方向出現。":"The whole body slowly turns, so the same moves come from new directions.","鏡頭緩慢左右擺動、高低起伏，換個角度看。拖動畫面時暫停。":"The camera slowly sways side to side and up and down for a new angle. Pauses while you drag the view.",電子:"Electronic",慢板:"Lo-fi",放克:"Funk",冥想:"Meditation","Demo 歌曲":"Demo songs",動作款式:"Motion style",圓滑版:"Smooth",尖刺版:"Spiky",原版:"Original","Pet 名字":"Pet name",款式:"Style",眼睛:"Eyes","點陣 LED":"LED dots",發光圓環:"Glowing rings",眼睛顏色:"Eye colour","點陣與圓環皆可自訂發光顏色。":"Both LED dots and glowing rings can use any glow colour.",琥珀橘:"Amber",天青光:"Cyan glow",液體質感:"Liquid feel",結實果凍:"Firm jelly",標準磁流體:"Standard",稀薄液體:"Fluid","調整磁流體的 Q 彈度與流動感。":"Adjust how bouncy or fluid the surface feels.",螢幕與視角:"Screen & view",保持螢幕常亮:"Keep screen awake","觀看音樂或寵物時不自動關閉螢幕。":"Prevent the screen from dimming while watching.",重設視角與大小:"Reset view & size","已重設視角與大小。":"View and size reset.",畫面更新率:"Frame rate","越高越流暢、越耗電。":"Higher is smoother but uses more battery.","目前約 {n} fps · 每幀運算 {ms} ms":"Now about {n} fps · {ms} ms of work per frame",再看一次操作說明:"Show the tips again",重設此模式設定:"Reset this mode","確定還原？":"Reset?",確認重設:"Reset",取消:"Cancel",全部恢復初始值:"Reset all to defaults","確定全部恢復初始值？":"Clear all saved settings and reset?",確認恢復:"Reset all",設定會自動保存於此裝置:"Settings are saved on this device automatically","此瀏覽器無法保存設定；目前的調整仍會立即套用。":"Settings cannot be saved here; changes still apply right away.","已還原 {scope} 的預設設定。":"{scope} settings are back to their defaults.",知道了:"Got it",音源與播放:"Sound source and playback",匯入音檔:"Import audio",麥克風:"Microphone","倒退 10 秒":"Back 10 seconds",播放或暫停:"Play or pause",停止:"Stop",播放位置:"Position",音量:"Volume",選擇音源開始:"Pick a sound source to start","無法播放此檔案：請選「檔案」App 裡未加密的音檔":"Can’t play this file: pick an unprotected audio file from the Files app","無法使用麥克風：請允許麥克風權限後再試一次":"Microphone unavailable: allow microphone access and try again",音樂模式:"Music",選音源:"Pick a sound","播放 Demo、匯入音檔，或打開麥克風聽身邊的音樂。":"Play the Demo, import an audio file, or turn on the microphone to follow the music around you.","只能選「檔案」App 裡的音檔；Apple Music 的歌曲有版權保護，無法匯入。":"Pick audio files from the Files app. Apple Music songs are copy-protected and can’t be imported.",轉視角:"Look around","在畫面上拖曳。":"Drag on the screen.",調整大小:"Resize","雙指捏合。":"Pinch with two fingers.","右上角：外觀、背景燈光、陰影、畫面更新率。":"Top right: finish, background lights, shadow, frame rate.",寵物模式:"Pet","按住牠拖曳，牠會跟著你的手指走。":"Hold and drag it; it follows your finger.",逗牠開心:"Make it happy","按住牠約半秒再放開。":"Hold it for about half a second, then let go.",帶著走:"Lead it",摸頭:"Pet its head","在牠身上慢慢來回滑四下，牠會冒出愛心眼。":"Slowly stroke back and forth over it four times for heart eyes.",甩暈牠:"Make it dizzy","按住牠快速來回甩，牠會頭暈眼花。":"Hold it and shake quickly back and forth.",盯著再衝:"Stare, then dash","長按空白處，牠會盯著看一秒，再衝過去。":"Press and hold an empty spot: it stares for a second, then dashes over.","玩累了會自己去睡覺充電。睡著時點一下會偷看，點兩下會嚇醒。":"When tired it naps to recharge. Tap once while it sleeps and it peeks; tap twice and it wakes with a start.",嚇牠一跳:"Startle it","很快地連點牠三下。":"Tap it three times quickly.",叫牠過來:"Call it over","在任何地方點兩下。":"Double-tap anywhere.","轉視角、調大小":"Look around, resize","拖曳空白處轉視角，雙指捏合調整大小。":"Drag empty space to look around; pinch to resize.",休息:"Rest","雙擊任意位置叫我過去，也可以拖動我。":"Double-tap anywhere to call me, or drag me around.","休息充電中，雙擊想讓我過去的位置。":"Recharging. Double-tap where you want me to go.",陪在你身邊:"Right here with you",看看旁邊:"Looking around",注意到你了:"Noticed you",讓我看看:"Let me see",音畫同步:"A/V sync",音畫同步說明:"About A/V sync","覺得動作比音樂慢，往右調；比音樂快，往左調。每支手機的效能不同，耳機（尤其藍牙）也會有延遲，可依自己的感覺微調。只影響 Demo 和音樂檔案；麥克風是即時的聲音，不受影響。":"If the motion trails the music, slide right; if it runs ahead, slide left. Phones differ in speed and headphones (Bluetooth especially) add their own delay, so adjust it by feel. Affects the Demo and music files only; the microphone is live sound and is not affected.",怎麼和牠互動:"How to play with it",敏感度:"Sensitivity","燈光跟著低頻（鼓、貝斯）一亮一暗，顏色沿用上面的燈光設定。播放 Demo、音樂檔案或開啟麥克風即可看到。":"The lights pulse with the low end (drums, bass), in the colours set above. Play the Demo, a music file or the microphone to see it.",頭好暈:"So dizzy…",好喜歡你:"Love you!",偷看一眼:"Just peeking",被摸得好舒服:"Comfy…","嚇醒了！":"Woke with a start!",嚇了一跳:"Startled!",好開心:"So happy",打瞌睡中:"Dozing",醒來陪你:"Awake for you",來找你了:"Coming to you",觀察一下:"Taking a look",小跑一下:"A little run",一步一步走:"Step by step",散步探索:"Exploring",睡眠充電中:"Sleeping · recharging",找個地方睡覺:"Finding a place to sleep","玩累了，趴一下":"Tired, lying down",趴著休息:"Resting",語言:"Language",自動:"Auto",色相:"Hue",飽和度:"Saturation",明度:"Lightness",柔和色系:"Soft colours",鮮明色系:"Vivid colours",我的顏色:"My colours","用下方「自訂顏色」調好、放開滑桿後，最近 5 個顏色會記在這裡。":"Mix a colour under “Custom colour”; when you let go of a slider, your last 5 colours are kept here.",自訂顏色:"Custom colour","組合 {n}":"Preset {n}",組合名稱:"Preset name","刪除{name}":"Delete {name}","還沒有存檔。":"Nothing saved yet.",儲存目前設定:"Save current settings","最多 {n} 組，再存會取代最舊的一組。":"Up to {n}; saving another replaces the oldest.",光區:"Light zones",中央:"Centre",左上:"Upper left",右上:"Upper right",下方:"Bottom","解鎖 PRO 後可儲存組合。":"Unlock PRO to save presets.","預覽中：關閉設定後恢復。":"Preview: goes back when you close the settings.","：單色流光、雙色流光、疾影、背景燈光（含呼吸、節奏），一次買斷，之後新增的 PRO 功能也包含在內。":": Mono Flow, Duo Flow, Afterimage and background lights (with breathe and rhythm), one purchase, including PRO features added later.",模擬免費版:"Try the free version","網頁預覽：恢復 PRO 全開":"Web preview: open all PRO again",點畫面空白處關閉設定:"Tap the empty preview to close settings","PRO 預覽中・只能用 Demo・關閉設定後恢復":"PRO preview · Demo only · ends when you close settings","PRO 預覽只能搭配 Demo":"PRO preview plays with the Demo only","解鎖 {price}":"Unlock {price}","▶ 用 Demo 預覽":"▶ Preview with the Demo","開了背景燈光時，這是燈光底下的底色。":"With background lights on, this is the colour under them.","已解鎖全部 PRO 外觀，謝謝支持！":"All PRO finishes unlocked. Thank you!","沒有完成購買。":"The purchase wasn’t completed.","網頁預覽版：PRO 外觀全部開放。":"Web preview: all PRO finishes are open.","已解鎖全部 PRO 外觀。":"All PRO finishes are unlocked.","解鎖 PRO":"Unlock PRO","：單色流光、雙色流光、疾影，一次買斷，之後新增的 PRO 外觀也包含在內。":": Mono Flow, Duo Flow and Afterimage, one purchase, including PRO finishes added later.","開啟購買…":"Opening purchase…","解鎖全部 PRO · {price}":"Unlock all PRO · {price}","查詢購買紀錄…":"Checking purchases…",恢復購買:"Restore purchase",外觀:"Finish",黑色亮面:"Black gloss",單色流光:"Mono Flow",雙色流光:"Duo Flow",疾影:"Afterimage","磁流體本身不變；付費外觀在它上面加上流動的光或殘影。":"The liquid stays the same; PRO finishes add flowing light or an afterimage on top.","預覽中：關閉設定後會回到黑色亮面。":"Preview: closing the settings goes back to Black gloss.",螢光綠:"Neon green","快速甩出的部分會留下會淡掉的彩色殘影；不動時沒有。轉動視角時暫停。":"Fast-moving parts leave a fading coloured afterimage; none when still. Paused while you turn the view.",殘影顏色:"Afterimage colour",殘影長度:"Afterimage length","{n} 秒":"{n} s",我的疾影:"My afterimages","光效顏色 1":"Light colour 1",光效顏色:"Light colour","光效顏色 2":"Light colour 2",透明度:"Opacity","光只在液體流動時跑動，靜止時幾乎看不見。":"The light only travels while the liquid moves; at rest it is barely visible.",我的雙色流光:"My Duo Flows",我的單色流光:"My Mono Flows",背景燈光:"Background lights",開啟背景燈光:"Background lights on","套用到全部光區：":"Apply to all zones:",全部光區顏色:"All zones colour",燈光總亮度:"Overall brightness",個別光區設定:"Individual zones","{n} 個已開啟":"{n} on","正在調整：{zone}":"Editing: {zone}","先點一個位置，再選它的顏色。":"Tap a position first, then pick its colour.","{zone}顏色":"{zone} colour",開啟此光區:"Zone on",光區亮度:"Zone brightness",未觸發時的底色:"Base colour between beats","總亮度 {n}%":"Brightness {n}%",背景底色:"Background colour","燈光也會映在磁流體的邊緣。":"The lights also reflect along the liquid’s edge.",我的燈光組合:"My light presets",背景燈光模式:"Light mode",固定:"Steady",呼吸:"Breathe",節奏:"Rhythm",呼吸週期:"Breath period","{n} 秒／次":"{n} s per breath",明暗幅度:"Depth","背景底色緩慢呼吸，不跟隨節拍；週期越短，呼吸越快。":"The background slowly breathes, not with the beat; a shorter period breathes faster.","1. 選擇觸發顏色":"1. Pick the flash colour","改色會套用到「{source}」已綁定的 {n} 個光區。":"A new colour applies to the {n} zones linked to “{source}”.","之後點的光區會用這個顏色亮起。":"Zones you tap next will light up in this colour.",觸發顏色:"Flash colour","2. 選擇音訊來源":"2. Pick a sound source",燈光音訊來源:"Light sound source","3. 點選光區，可複選":"3. Tap zones (several allowed)","點到的光區會跟著{source}亮起，再點一次取消。":"Tapped zones light up with the {source}; tap again to remove.","先選上面的音量、低頻、中頻或高頻。":"First pick volume, bass, mids or treble above.",未綁定:"Not linked",反應細節:"Response","敏感度 {n}×":"Sensitivity {n}×",觸發敏感度:"Sensitivity",亮光強度:"Flash strength",淡出時間:"Fade-out","取較強的來源控制亮度，不相加；淡出後回到底色。":"The stronger source sets the brightness (they don’t add up); it fades back to the base colour.","播放 Demo、音樂檔案或開啟麥克風，即可看到反應。":"Play the Demo, a music file or the microphone to see it react.",低頻:"Bass",中頻:"Mids",高頻:"Treble",純白:"White",石墨:"Graphite",預設:"Default","寵物模式只用單一底色，不開背景燈光，省電也更順。":"Pet mode uses one plain colour (no background lights): smoother and easier on the battery.",左上角:"Top left",上方:"Top",右上角:"Top right",右側:"Right",右下角:"Bottom right",左下角:"Bottom left",左側:"Left",中央左上:"Centre upper left",中央右上:"Centre upper right",中央下方:"Centre bottom",電光藍:"Electric blue",桃紅:"Magenta",藍紫:"Violet blue",青綠:"Teal",橘紅:"Orange red",薄荷綠:"Mint",淡紫藍:"Periwinkle",冰青藍:"Ice cyan",霧灰:"Mist grey",柔青:"Soft cyan",蜜桃:"Peach",奶油黃:"Cream",柔薄荷:"Soft mint",櫻花粉:"Sakura pink",天空藍:"Sky blue",淡紫:"Lavender",陰影:"Shadow",顯示陰影:"Show shadow",陰影細節:"Shadow details","透明度 {n}%":"Opacity {n}%",陰影顏色:"Shadow colour",陰影透明度:"Shadow opacity",陰影距離:"Shadow distance",邊緣柔化:"Softness","距離越長，燈光越低、影子拉得越長；柔化 0 時輪廓清晰。":"Longer distance means a lower light and a longer shadow; softness 0 gives a crisp edge."};function DM(i){const[t,e,n]=[1,3,5].map(c=>parseInt(i.slice(c,c+2),16)/255),s=Math.max(t,e,n),a=Math.min(t,e,n),r=s-a,o=(s+a)/2;return{h:r?((s===t?(e-n)/r:s===e?(n-t)/r+2:(t-e)/r+4)*60+360)%360:0,s:r?r/(1-Math.abs(2*o-1))*100:0,l:o*100}}function fu({h:i,s:t,l:e}){const n=(i%360+360)%360/60,s=Math.max(0,Math.min(100,t))/100,a=Math.max(0,Math.min(100,e))/100,r=(1-Math.abs(2*a-1))*s,o=r*(1-Math.abs(n%2-1)),l=a-r/2;return"#"+(n<1?[r,o,0]:n<2?[o,r,0]:n<3?[0,r,o]:n<4?[0,o,r]:n<5?[o,0,r]:[r,0,o]).map(d=>Math.round((d+l)*255).toString(16).padStart(2,"0")).join("").toUpperCase()}const Ed=5,Js=8,pu=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i);function tr(i,t){if(!Array.isArray(i))return[];const e=[];for(const n of i.slice(0,Js)){const s=typeof n?.name=="string"?n.name.trim().slice(0,20):"",a=t(n?.value);s&&a&&e.push({name:s,value:a})}return e}function IM(i){const t=i??{};return{colors:Array.isArray(t.colors)?t.colors.filter(pu).slice(0,Ed):[],lights:tr(t.lights,e=>{const n=e;return n&&_d(n.lights)?{lights:n.lights,lighting:vd(n.lighting)}:null}),mono:tr(t.mono,e=>e?na(e):null),dual:tr(t.dual,e=>e?{...na(e),opacity:na(e).opacity??1}:null),trail:tr(t.trail,e=>{const n=e;return n&&pu(n.color)&&typeof n.length=="number"?{color:n.color,length:Math.max(.1,Math.min(.6,n.length))}:null})}}function UM(i,t){const e=t.toUpperCase();return[e,...i.filter(n=>n.toUpperCase()!==e)].slice(0,Ed)}let yi={colors:[],lights:[],mono:[],dual:[],trail:[]},wd=()=>{};function NM(i,t){yi=i,wd=t}const Ul=i=>{yi={...yi,...i},wd(yi)};function at(i,t={},...e){const n=document.createElement(i);for(const[s,a]of Object.entries(t))a==null||a===!1||(s==="class"?n.className=String(a):s==="style"?n.setAttribute("style",String(a)):s.startsWith("on")?n.addEventListener(s.slice(2),a):s in n&&s!=="list"?n[s]=a:n.setAttribute(s,String(a)));for(const s of e)s!==null&&s!==!1&&n.append(s);return n}function Xe(i,t,e,n,s,a,r,o,l){const c=at("output",{},a(t)),d=at("input",{type:"range",min:e,max:n,step:s,value:t,"aria-label":i,style:o?`background:${o}`:void 0,oninput:f=>{const h=+f.target.value;c.textContent=a(h),r(h)},onchange:l});return at("label",{class:"row"},at("span",{},i),c,d)}function Nl(i,t,e){return at("label",{class:"toggle"},at("span",{},i),at("input",{type:"checkbox",role:"switch",checked:t,onchange:n=>e(n.target.checked)}))}function Td(i,t,e,n){return at("div",{class:"chips",role:"group","aria-label":i},...t.map(s=>at("button",{type:"button","aria-pressed":String(s.id===e),onclick:()=>n(s.id)},s.name,s.tag?at("small",{class:"pro"},s.tag):null)))}function FM(i,t,e,n){const s=DM(t),a=at("i",{class:"swatch",style:`background:${t}`}),r=at("output",{},t.toUpperCase()),o=()=>{const c=fu(s);a.setAttribute("style",`background:${c}`),r.textContent=c,e(c)},l=()=>{const c=fu(s);Ul({colors:UM(yi.colors,c)}),n?.(c)};return at("div",{class:"hsl",role:"group","aria-label":i},at("div",{class:"hsl-head"},at("span",{},i),a,r),Xe(nt("色相"),s.h,0,359,1,c=>`${Math.round(c)}°`,c=>{s.h=c,o()},"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)",l),Xe(nt("飽和度"),s.s,0,100,1,c=>`${Math.round(c)}%`,c=>{s.s=c,o()},void 0,l),Xe(nt("明度"),s.l,0,100,1,c=>`${Math.round(c)}%`,c=>{s.l=c,o()},void 0,l))}const wo=new Set;function ha(i,t,e,n={}){const s=(c,d)=>!!c&&c.toLowerCase()===d.toLowerCase(),a=c=>{e(c),n.redraw?.()},r=c=>at("button",{type:"button",disabled:n.disabled,"aria-pressed":String(s(t,c.color)),title:c.color,onclick:()=>a(c.color)},at("i",{style:`background:${c.color}`}),nt(c.name)),o=n.presets?[at("div",{class:"swatches"},...n.presets.map(r))]:["柔和","鮮明"].map(c=>at("div",{},at("strong",{},nt(`${c}色系`)),at("div",{class:"swatches"},...Cr.filter(d=>d.group===c).map(r)))),l=at("div",{},at("strong",{},nt("我的顏色")),yi.colors.length?at("div",{class:"swatches"},...yi.colors.map(c=>r({name:c.toUpperCase(),color:c}))):at("p",{class:"note"},nt("用下方「自訂顏色」調好、放開滑桿後，最近 5 個顏色會記在這裡。")));return at("div",{class:"picker",role:"group","aria-label":i},...o,l,n.disabled?null:at("details",{class:"more",open:wo.has(i)},at("summary",{onclick:c=>{!c.currentTarget.parentElement.open?wo.add(i):wo.delete(i)}},nt("自訂顏色"),at("small",{},(t??"—").toUpperCase())),FM(i,t??"#A1C8FF",e,()=>n.redraw?.())))}function ur(i,t,e,n,s){if(!mn.unlocked)return at("details",{class:"more saved"},at("summary",{},i,at("small",{class:"pro"},"PRO")),at("p",{class:"note"},nt("解鎖 PRO 後可儲存組合。")));const a=yi[t],r=at("input",{type:"text",maxLength:20,placeholder:nt("組合 {n}",{n:a.length+1}),"aria-label":nt("組合名稱")}),o=()=>{const l=r.value.trim()||nt("組合 {n}",{n:a.length+1}),c=[...a.filter(d=>d.name!==l),{name:l,value:structuredClone(e())}].slice(-Js);Ul({[t]:c}),s()};return at("details",{class:"more saved",open:a.length>0},at("summary",{},i,at("small",{},`${a.length} / ${Js}`)),a.length?at("div",{class:"saved-list"},...a.map((l,c)=>at("span",{class:"saved-item"},at("button",{type:"button",onclick:()=>{n(structuredClone(l.value)),s()}},l.name),at("button",{type:"button",class:"remove","aria-label":nt("刪除{name}",{name:l.name}),onclick:()=>{Ul({[t]:a.filter((d,f)=>f!==c)}),s()}},"×")))):at("p",{class:"note"},nt("還沒有存檔。")),at("div",{class:"saved-new"},r,at("button",{type:"button",onclick:o},nt("儲存目前設定"))),a.length>=Js?at("p",{class:"note"},nt("最多 {n} 組，再存會取代最舊的一組。",{n:Js})):null)}const To=i=>nt(ln.find(t=>t.id===i).name);function OM(i){return at("div",{class:"zone-grid",role:"group","aria-label":nt("光區")},i("top-left"),i("top"),i("top-right"),i("left"),at("div",{class:"zone-centre"},at("span",{},nt("中央")),i("center-left",nt("左上")),i("center-right",nt("右上")),i("center-bottom",nt("下方"))),i("right"),i("bottom-left"),i("bottom"),i("bottom-right"))}function dc(i,t=!1){const e=at("p",{class:"note"}),n=async(s,a)=>{e.textContent=a;const r=await s();e.textContent=nt(r?"已解鎖全部 PRO 外觀，謝謝支持！":"沒有完成購買。"),i()};return mn.unlocked?at("div",{class:"pro-box done"},at("p",{class:"note"},mn.webPreview?nt("網頁預覽版：PRO 外觀全部開放。"):nt("已解鎖全部 PRO 外觀。")),mn.webPreview&&!t?at("button",{type:"button",onclick:()=>zc(!0)},nt("模擬免費版")):null):at("div",{class:"pro-box"},t?null:at("p",{},at("strong",{},nt("解鎖 PRO")),nt("：單色流光、雙色流光、疾影、背景燈光（含呼吸、節奏），一次買斷，之後新增的 PRO 功能也包含在內。")),at("div",{class:"pro-actions"},at("button",{type:"button",class:"primary",onclick:()=>n(Eu,nt("開啟購買…"))},nt("解鎖全部 PRO · {price}",{price:mn.price})),at("button",{type:"button",onclick:()=>n(nf,nt("查詢購買紀錄…"))},nt("恢復購買"))),e,mn.web&&!t?at("button",{type:"button",onclick:()=>zc(!1)},nt("網頁預覽：恢復 PRO 全開")):null)}function mu(i,t){const e=at("section",{class:"group"}),n=()=>{if(e.replaceChildren(at("h3",{},nt("外觀")),Td(nt("外觀"),lc.map(l=>({id:l.id,name:nt(l.name),tag:l.paid?"PRO":void 0})),i.finish,l=>{i={...i,finish:l},t(i),n()})),i.finish==="black"){e.append(at("p",{class:"note"},nt("磁流體本身不變；付費外觀在它上面加上流動的光或殘影。")));return}if(mn.unlocked||e.append(at("p",{class:"note preview"},nt("預覽中：關閉設定後恢復。")),dc(n,!0)),i.finish==="trail"){const l=d=>{i={...i,trail:{...i.trail,...d}},t(i)},c=[{name:"螢光綠",color:"#39FF14"},...Cr];e.append(at("p",{class:"note"},nt("快速甩出的部分會留下會淡掉的彩色殘影；不動時沒有。轉動視角時暫停。")),at("h4",{},nt("殘影顏色")),ha(nt("殘影顏色"),i.trail.color,d=>l({color:d}),{presets:c,redraw:n}),Xe(nt("殘影長度"),i.trail.length,.1,.6,.05,d=>nt("{n} 秒",{n:d.toFixed(2)}),d=>l({length:d})),ur(nt("我的疾影"),"trail",()=>i.trail,d=>{i={...i,trail:d},t(i)},n));return}const s=i.finish==="blue-gold",a=s?i.dualColors:i.colors,r=l=>{const c={...a,...l};Object.assign(a,c),i=s?{...i,dualColors:c}:{...i,colors:c},t(i)},o=l=>`hsl(${l} 100% 55%)`;e.append(Xe(nt(s?"光效顏色 1":"光效顏色"),a.primary,0,360,1,l=>`${Math.round(l)}°`,l=>r({primary:l}),"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)")),s&&(e.append(Xe(nt("光效顏色 2"),a.secondary,0,360,1,l=>`${Math.round(l)}°`,l=>r({secondary:l}),"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)")),e.append(Xe(nt("透明度"),Math.round((a.opacity??1)*100),0,100,1,l=>`${Math.round(l)}%`,l=>r({opacity:l/100})))),e.append(at("p",{class:"note"},nt("光只在液體流動時跑動，靜止時幾乎看不見。"),at("i",{class:"swatch",style:`background:${o(a.primary)}`})),s?ur(nt("我的雙色流光"),"dual",()=>i.dualColors,l=>{i={...i,dualColors:l},t(i)},n):ur(nt("我的單色流光"),"mono",()=>i.colors,l=>{i={...i,colors:l},t(i)},n))};return n(),e}function kM(i,t,e,n){const s=at("section",{class:"group"});let a=null,r=!1;const o=u=>{i=u,t(u)},l=(u,m)=>{e=u,m&&(i=m),n(u,m)},c=u=>{if(r&&!a)return;const m={...i.zones};for(const{id:_}of ln)(!r||_===a)&&(m[_]={...m[_],color:u,enabled:!0});o({...i,enabled:!0,zones:m})},d=()=>{const u=i.zones[ln[0].id].color;return ln.every(m=>i.zones[m.id].color.toLowerCase()===u.toLowerCase())?u:null},f=()=>{s.replaceChildren(at("h3",{},nt("背景燈光"),mn.unlocked?null:at("small",{class:"pro"},"PRO")),Nl(nt("開啟背景燈光"),i.enabled,_=>{o({...i,enabled:_}),f()})),!mn.unlocked&&i.enabled&&s.append(at("p",{class:"note preview"},nt("預覽中：關閉設定後恢復。")),dc(f,!0)),e&&n&&s.append(h());const u=[];r||u.push(at("p",{class:"note"},nt("套用到全部光區：")),ha(nt("全部光區顏色"),d(),c,{redraw:f})),u.push(Xe(nt("燈光總亮度"),i.brightness,0,100,1,_=>`${_}%`,_=>o({...i,brightness:_})));const m=at("details",{class:"more",open:r,ontoggle:_=>{const p=_.target.open;p!==r&&(r=p,f())}},at("summary",{},nt("個別光區設定"),at("small",{},nt("{n} 個已開啟",{n:ln.filter(_=>i.zones[_.id].enabled).length}))));if(r&&(m.append(at("p",{class:"note"},a?nt("正在調整：{zone}",{zone:To(a)}):nt("先點一個位置，再選它的顏色。")),OM((_,p)=>at("button",{type:"button",class:"zone","aria-pressed":String(a===_),onclick:()=>{a=_,f()}},at("i",{style:`background:${i.zones[_].color};opacity:${i.zones[_].enabled?1:.25}`}),p??To(_)))),a)){const _=a,p=i.zones[_];m.append(ha(nt("{zone}顏色",{zone:To(_)}),p.color,g=>o({...i,enabled:!0,zones:{...i.zones,[_]:{...i.zones[_],color:g,enabled:!0}}}),{redraw:f}),Nl(nt("開啟此光區"),p.enabled,g=>{o({...i,zones:{...i.zones,[_]:{...i.zones[_],enabled:g}}}),f()}),Xe(nt("光區亮度"),p.brightness,0,100,1,g=>`${g}%`,g=>o({...i,zones:{...i.zones,[_]:{...i.zones[_],brightness:g}}})))}u.push(m),s.append(at("h4",{},nt("背景底色")),...u),s.append(at("p",{class:"note"},nt("燈光也會映在磁流體的邊緣。")),ur(nt("我的燈光組合"),"lights",()=>({lights:i,lighting:e??Ls()}),_=>{r=!1,a=null,e&&n?l(_.lighting,_.lights):o(_.lights),i=_.lights},f))},h=()=>{const u={...Ls(),...e},m=at("div",{class:"lighting"});return m.append(Td(nt("背景燈光模式"),[{id:"fixed",name:nt("固定")},{id:"breathe",name:nt("呼吸")},{id:"rhythm",name:nt("節奏")}],u.mode,_=>{r=!1,l({...u,mode:_},{...i,enabled:!0}),f()})),u.mode==="breathe"&&m.append(Xe(nt("呼吸週期"),u.period,2,12,.5,_=>nt("{n} 秒／次",{n:_}),_=>l({...e,period:_})),Xe(nt("明暗幅度"),Math.round(u.depth*100),0,100,1,_=>`${_}%`,_=>l({...e,depth:_/100})),at("p",{class:"note"},nt("背景底色緩慢呼吸，不跟隨節拍；週期越短，呼吸越快。"))),u.mode==="rhythm"&&m.append(Xe(nt("敏感度"),u.sensitivity,.5,3,.1,_=>`${_.toFixed(1)}×`,_=>l({...e,sensitivity:_})),Xe(nt("明暗幅度"),Math.round(u.beatDepth*100),0,100,1,_=>`${_}%`,_=>l({...e,beatDepth:_/100})),at("p",{class:"note"},nt("燈光跟著低頻（鼓、貝斯）一亮一暗，顏色沿用上面的燈光設定。播放 Demo、音樂檔案或開啟麥克風即可看到。"))),m};return f(),s}function gu(i,t,e="寵物模式只用單一底色，不開背景燈光，省電也更順。"){const n=at("section",{class:"group"}),s=[{name:"純白",color:"#FFFFFF"},...Cr.filter(r=>r.group==="柔和"),{name:"石墨",color:"#2B2E33"}],a=()=>{n.replaceChildren(at("h3",{},nt("背景底色")),at("div",{class:"swatches"},at("button",{type:"button","aria-pressed":String(i===null),onclick:()=>{i=null,t(null),a()}},at("i",{style:"background:#e9e7e3"}),nt("預設"))),ha(nt("背景底色"),i,r=>{i=r,t(r)},{presets:s,redraw:a}),at("p",{class:"note"},nt(e)))};return a(),n}function BM(i,t,e){const n=at("section",{class:"group"}),s=[{name:"琥珀橘",color:"#FF9A2E"},{name:"天青光",color:"#38D8FF"},...Cr.filter(r=>r.group==="鮮明")],a=()=>{n.replaceChildren(at("h3",{},nt("眼睛顏色")),at("div",{class:"swatches"},at("button",{type:"button","aria-pressed":String(i===null),onclick:()=>{i=null,e(null),a()}},at("i",{style:`background:${t}`}),nt("預設"))),ha(nt("眼睛顏色"),i,r=>{i=r,e(r)},{presets:s,redraw:a}),at("p",{class:"note"},nt("點陣與圓環皆可自訂發光顏色。")))};return a(),n}function zM(i,t){const e=at("section",{class:"group"}),n=a=>{i={...i,...a},t(i)},s=()=>{e.replaceChildren(at("h3",{},nt("陰影")),Nl(nt("顯示陰影"),i.enabled,a=>{n({enabled:a}),s()})),i.enabled&&e.append(at("details",{class:"more"},at("summary",{},nt("陰影細節"),at("small",{},nt("透明度 {n}%",{n:Math.round(i.opacity*100)}))),at("label",{class:"row color"},at("span",{},nt("陰影顏色")),at("input",{type:"color",value:i.color,"aria-label":nt("陰影顏色"),oninput:a=>n({color:a.target.value})})),Xe(nt("陰影透明度"),Math.round(i.opacity*100),0,100,1,a=>`${a}%`,a=>n({opacity:a/100})),Xe(nt("陰影距離"),i.distance,0,80,1,a=>`${a}`,a=>n({distance:a})),Xe(nt("邊緣柔化"),i.softness,0,32,1,a=>`${a}`,a=>n({softness:a})),at("p",{class:"note"},nt("距離越長，燈光越低、影子拉得越長；柔化 0 時輪廓清晰。"))))};return s(),e}const ps=(i,t,e)=>i+(t-i)*e,Pr=i=>({firmness:Math.round(ps(340,95,i)),damping:+ps(17,7.5,i).toFixed(1),thickness:+ps(.86,.5,i).toFixed(2),edge:+ps(.62,1.05,i).toFixed(2),ripple:+ps(1.1,2.4,i).toFixed(2),volume:+ps(.25,.6,i).toFixed(2)}),Lr={fluid:.5,...Pr(.5),jolt:.7,gloss:.6,rim:1,meniscus:0,dropSize:200,elevation:Pl},Yi="ferrokin-ii-params-v8";let Fl=!1;const ua=i=>{try{return JSON.parse(localStorage.getItem(i)??"null")}catch{return null}},$i=(i,t)=>{const e=JSON.stringify(t);af(i,e);try{localStorage.setItem(i,e),Fl=!1}catch{Fl=!0}},HM=()=>({...Lr,...ua(Yi)??{}}),Ad={jelly:.15,standard:.5,fluid:.88},Rd="ferrokin-ii-user-v1",GM=()=>({preset:"smooth",mic:rc,sync:0,scale:1,drift:!1,spin:!0,look:cc(),lighting:Ls(),shadow:{...ys}}),VM=()=>({name:"ferrokin",variant:"original",eyes:"dots",eyeColor:null,scale:1,look:cc()}),Ol=i=>typeof i=="number"&&Number.isFinite(i)?Math.max(.6,Math.min(1.8,i)):1,WM=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i)?i:null;function XM(){const i=ua(Rd),t=ua("ferrokin-ii-pet-v1"),e=(i?.mode??t?.mode)==="pet"?"pet":"music",n=["jelly","standard","fluid"].includes(i?.texture)?i.texture:"standard";return{version:1,mode:e,lang:["zh","en"].includes(i?.lang)?i.lang:"auto",tips:{music:!!i?.tips?.music,pet:!!i?.tips?.pet},fps:[30,60,90,120].includes(i?.fps)?i.fps:60,texture:n,keepAwake:i?.keepAwake!==!1,library:IM(i?.library),volume:typeof i?.volume=="number"?Math.max(0,Math.min(1,i.volume)):.65,music:{preset:i?.music?.preset==="spiky"?"spiky":"smooth",mic:Ar(i?.music?.mic),sync:typeof i?.music?.sync=="number"&&Number.isFinite(i.music.sync)?Math.max(-.1,Math.min(.3,i.music.sync)):0,scale:Ol(i?.music?.scale),drift:i?.music?.drift===!0,spin:i?.music?.spin!==!1,look:iu(i?.music?.look),lighting:vd(i?.music?.lighting),shadow:hM(i?.music?.shadow)},pet:{name:typeof i?.pet?.name=="string"&&i.pet.name.trim()?i.pet.name.trim().slice(0,24):"ferrokin",variant:i?.pet?.variant==="spiky"?"spiky":"original",eyes:(i?.pet?.eyes??t?.eyes)==="ring"?"ring":"dots",eyeColor:WM(i?.pet?.eyeColor),scale:Ol(i?.pet?.scale),look:iu(i?.pet?.look)}}}const rt=i=>document.getElementById(i),Ze=rt("stage"),Ot=new fM(Ze),Bt=new fv;let ne=HM(),z=XM();if(!ua(Yi)){const i=Ad[z.texture];ne={...ne,fluid:i,...Pr(i)}}const ke=new dd(Tr[z.music.preset].settings);let Vt=new hc(z.pet.variant);const Cd="ferrokin-ii-pet-state-v1";let kl=-1;function Pd(i){const t=ua(Cd);if(!t||typeof t.energy!="number"||typeof t.at!="number")return;const e=Math.max(0,(Date.now()-t.at)/1e3);i.mind.energy=Math.max(0,Math.min(1,t.energy+e/600)),kl=+i.mind.energy.toFixed(3)}function Dr(i=!1){const t=+Vt.mind.energy.toFixed(3);!i&&t===kl||(kl=t,$i(Cd,{energy:t,at:Date.now()}))}Pd(Vt);setInterval(()=>{z.mode==="pet"&&!document.hidden&&Dr()},5e3);const Te=()=>{$i(Rd,z),rt("saveState").textContent=nt(Fl?"此瀏覽器無法保存設定；目前的調整仍會立即套用。":"設定會自動保存於此裝置")},Ld=()=>document.body.classList.toggle("dev",/(^|[?&#])dev\b/.test(location.search+location.hash));Ld();window.addEventListener("hashchange",Ld);const Dd=["fluid","firmness","damping","thickness","edge","ripple","volume","jolt","dropSize","gloss","rim","meniscus","elevation"],qM=(i,t)=>i==="elevation"?`${t}°`:i==="dropSize"?`${Math.round(t)}%`:i==="firmness"?String(Math.round(t)):i==="meniscus"?t.toFixed(3):t.toFixed(2);function Zi(){for(const i of Dd)rt(i).value=String(ne[i]),rt("o-"+i).textContent=qM(i,ne[i]);Ot.setLook({gloss:ne.gloss,rim:ne.rim,elevation:ne.elevation})}for(const i of Dd)rt(i).addEventListener("input",t=>{const e=+t.target.value;ne={...ne,[i]:e},i==="fluid"&&(ne={...ne,...Pr(e)}),i==="elevation"&&Ot.setElevation(e),Zi(),$i(Yi,ne)});rt("nudge").addEventListener("click",()=>{Ot.body.nudge(.8,Math.random()*Math.PI*2),Ot.body.excite(0,0,2.2,.7)});rt("resetView").addEventListener("click",()=>{ne={...ne,elevation:Lr.elevation},Ot.resetView(),Zi(),$i(Yi,ne)});rt("resetParams").addEventListener("click",()=>{ne={...Lr},Ot.setElevation(ne.elevation),Zi(),$i(Yi,ne)});const Id=rt("panel");rt("panelToggle").addEventListener("click",()=>{const i=Id.classList.toggle("collapsed");rt("panelToggle").setAttribute("aria-expanded",String(!i))});window.innerWidth<640&&Id.classList.add("collapsed");const YM=()=>{rt("preset").textContent=`Motion preset · ${Tr[z.music.preset].source}（V52 原值）`};function fc(){const i=z.pet.name.trim();rt("brandTitle").textContent=z.mode==="pet"&&i&&i.toLowerCase()!=="ferrokin"?i:"Ferrokin"}async function Ir(i){z.mode==="pet"&&i!=="pet"&&Dr(!0),z={...z,mode:i},Te(),document.body.classList.toggle("mode-pet",i==="pet"),Ot.setDrift(i==="music"&&z.music.drift),rt("modeMusic").setAttribute("aria-selected",String(i==="music")),rt("modePet").setAttribute("aria-selected",String(i==="pet")),i!=="pet"&&Ec(),Ot.setDistance(xr[i]),fc(),gc(),z.tips[i]||pc(i),i==="pet"&&Bt.kind&&!Bt.paused&&(await Bt.setPaused(!0),rt("play").textContent="▶")}rt("modeMusic").addEventListener("click",()=>Ir("music"));rt("modePet").addEventListener("click",()=>Ir("pet"));function Ud(){CM(RM(z.lang)),LM(),Hl=""}for(const i of document.querySelectorAll("#langChoice button"))i.addEventListener("click",()=>{z={...z,lang:i.dataset.lang},Te(),Ud(),ze(),hn(wc),Te()});const $M={music:{title:"音樂模式",items:[["選音源","播放 Demo、匯入音檔，或打開麥克風聽身邊的音樂。"],["匯入音檔","只能選「檔案」App 裡的音檔；Apple Music 的歌曲有版權保護，無法匯入。"],["轉視角","在畫面上拖曳。"],["調整大小","雙指捏合。"],["設定","右上角：外觀、背景燈光、陰影、畫面更新率。"]]},pet:{title:"寵物模式",items:[["帶著走","按住牠拖曳，牠會跟著你的手指走。"],["摸頭","在牠身上慢慢來回滑四下，牠會冒出愛心眼。"],["甩暈牠","按住牠快速來回甩，牠會頭暈眼花。"],["逗牠開心","按住牠約半秒再放開。"],["嚇牠一跳","很快地連點牠三下。"],["叫牠過來","在任何地方點兩下。"],["盯著再衝","長按空白處，牠會盯著看一秒，再衝過去。"],["轉視角、調大小","拖曳空白處轉視角，雙指捏合調整大小。"],["休息","玩累了會自己去睡覺充電。睡著時點一下會偷看，點兩下會嚇醒。"]]}};function pc(i){const t=$M[i];rt("tipsTitle").textContent=nt(t.title),rt("tipsList").replaceChildren(...t.items.map(([e,n])=>{const s=document.createElement("li"),a=document.createElement("strong");return a.textContent=nt(e),s.append(a,nt(n)),s})),rt("tips").hidden=!1,rt("tipsOk").focus(),z={...z,tips:{...z.tips,[i]:!0}},Te()}rt("tipsOk").addEventListener("click",()=>{rt("tips").hidden=!0});rt("petHelp").addEventListener("click",()=>pc("pet"));rt("replayTips").addEventListener("click",()=>{va(),pc(z.mode)});const bn=rt("settings");let Bl="music";function mc(i){Bl=i,rt("scopeMusic").setAttribute("aria-pressed",String(i==="music")),rt("scopePet").setAttribute("aria-pressed",String(i==="pet")),bn.querySelector(".scope-music").hidden=i!=="music",bn.querySelector(".scope-pet").hidden=i!=="pet",Ur(!1)}function ze(){for(const t of document.querySelectorAll('input[name="preset"]'))t.checked=t.value===z.music.preset;for(const t of document.querySelectorAll('input[name="eyeStyle"]'))t.checked=t.value===z.pet.eyes;for(const t of document.querySelectorAll('input[name="petVariant"]'))t.checked=t.value===z.pet.variant;Vt.variant!==z.pet.variant&&(Dr(!0),Vt=new hc(z.pet.variant),Pd(Vt)),rt("mic").value=String(z.music.mic),rt("o-mic").textContent=`${z.music.mic.toFixed(1)}×`,rt("sync").value=String(z.music.sync),rt("drift").checked=z.music.drift,rt("spin").checked=z.music.spin,Ot.setDrift(z.mode==="music"&&z.music.drift),rt("o-sync").textContent=nt("{n} 秒",{n:(z.music.sync>0?"+":"")+z.music.sync.toFixed(2)}),Bt.setSyncOffset(z.music.sync);const i=rt("name");document.activeElement!==i&&(i.value=z.pet.name),fc(),rt("vol").value=String(z.volume),Ot.eyes.setStyle(z.pet.eyes,z.pet.eyeColor),Bt.setMicSensitivity(z.music.mic),Bt.setVolume(z.volume),ke.setPreset(Tr[z.music.preset].settings),YM(),gc(),vc(),rt("keepAwake").checked=z.keepAwake,AM(z.keepAwake);for(const t of document.querySelectorAll("#textureChoice button"))t.setAttribute("aria-pressed",String(t.dataset.texture===z.texture));for(const t of document.querySelectorAll("#langChoice button"))t.setAttribute("aria-pressed",String(t.dataset.lang===z.lang));for(const t of document.querySelectorAll("#fpsChoice button"))t.setAttribute("aria-pressed",String(Number(t.dataset.fps)===z.fps))}for(const i of document.querySelectorAll("#fpsChoice button"))i.addEventListener("click",()=>{z={...z,fps:Number(i.dataset.fps)},Te(),ze()});for(const i of document.querySelectorAll("#textureChoice button"))i.addEventListener("click",()=>{const t=i.dataset.texture,e=Ad[t];z={...z,texture:t},ne={...ne,fluid:e,...Pr(e)},Zi(),$i(Yi,ne),Te(),ze()});rt("keepAwake").addEventListener("change",i=>{z={...z,keepAwake:i.target.checked},Te(),ze()});rt("resetViewUser").addEventListener("click",()=>{ne={...ne,elevation:Lr.elevation},Ot.resetView(),Sc(1),Zi(),$i(Yi,ne),Te(),rt("saveState").textContent=nt("已重設視角與大小。")});function gc(){const i=z.mode==="music",t=i?z.music.look:z.pet.look;Ot.setFinish(i?t:{...t,lights:{...t.lights,enabled:!1}});const e=new $t(t.backdrop??(t.finish==="black"?"#e9e7e3":"#f2f4f6")),n=i&&t.lights.enabled&&t.lights.brightness>0&&Object.values(t.lights.zones).some(s=>s.enabled&&s.brightness>0);document.body.classList.toggle("dark",!n&&.2126*e.r+.7152*e.g+.0722*e.b<.18),Ot.backdrop.setMotion(i?z.music.lighting:null),Ot.setShadow(i?z.music.shadow:ys)}let da=0;const pi=()=>{gc(),Ns(),clearTimeout(da),da=window.setTimeout(Te,250)},Qs=i=>!!lc.find(t=>t.id===i.finish)?.paid,ZM=()=>!mn.unlocked&&(Qs(z.mode==="music"?z.music.look:z.pet.look)||z.mode==="music"&&z.music.look.lights.enabled);function _c(){if(mn.unlocked)return;const i=z.music.look.lights.enabled;!Qs(z.music.look)&&!Qs(z.pet.look)&&!i||(z={...z,music:{...z.music,look:{...z.music.look,finish:Qs(z.music.look)?"black":z.music.look.finish,lights:{...z.music.look.lights,enabled:!1}}},pet:{...z.pet,look:{...z.pet.look,finish:Qs(z.pet.look)?"black":z.pet.look.finish}}},Te(),ze())}mn.onChange(()=>{bn.hidden?_c():(vc(),Ns())});const KM=.3,JM=()=>matchMedia("(orientation: landscape) and (max-height: 520px)").matches;function xc(){if(bn.hidden){Ot.setRegion(null);return}const i=Ze.getBoundingClientRect(),t=bn.getBoundingClientRect(),e=Math.round(i.height*KM);let n=0,s,a,r;if(JM()){const o=rt("previewBar");s=Math.round(rt("safeTop").getBoundingClientRect().top)+8,a=Math.max(200,Math.round(t.left-i.left-12)),r=(o.hidden?Math.round(i.height)-16:Math.round(o.getBoundingClientRect().top)-8)-s}else if(window.innerWidth<=640){s=Math.round(rt("safeTop").getBoundingClientRect().top),a=Math.round(i.width);const o=rt("previewBar");r=(o.hidden?e:Math.round(o.getBoundingClientRect().top)-8)-s}else s=Math.round(Math.max(document.querySelector(".modes").getBoundingClientRect().bottom,document.querySelector(".title .logo").getBoundingClientRect().bottom))+8,a=Math.max(200,Math.round(t.left-i.left-12)),r=e-s;r=Math.max(60,r),Ot.setRegion({x:n,y:s,w:a,h:r,zoom:Math.min(1,r/(i.height*.33))})}function QM(){Md(!0),bn.hidden=!1,document.body.classList.add("previewing"),mc(z.mode),Ns(),rt("closeSettings").focus()}function va(){Md(!1),bn.hidden=!0,document.body.classList.remove("previewing"),_c(),Ns(),rt("openSettings").focus()}function Ns(){const i=rt("previewBar"),t=!bn.hidden,e=t&&ZM();sy(e),i.hidden=!t,jM(t,e),xc()}function jM(i,t){if(!i)return;if(rt("previewHint").textContent=nt("點畫面空白處關閉設定"),rt("previewHint").hidden=t,rt("previewBuy").hidden=!t,rt("previewText").hidden=!t,!t){rt("previewDemo").hidden=!0;return}rt("previewText").textContent=nt("PRO 預覽中・只能用 Demo・關閉設定後恢復"),rt("previewBuy").textContent=nt("解鎖 {price}",{price:mn.price});const e=rt("previewDemo");e.textContent=nt("▶ 用 Demo 預覽"),e.hidden=z.mode!=="music"||!!Bt.kind&&!Bt.paused}rt("previewBuy").addEventListener("click",()=>{Eu()});rt("previewDemo").addEventListener("click",async()=>{xa("playback"),await Bt.demo(),hn(Bt.label),Ns()});function vc(){rt("proCard").replaceChildren(dc(vc)),NM(z.library,i=>{z={...z,library:i},clearTimeout(da),da=window.setTimeout(Te,250)}),rt("musicLook").replaceChildren(mu(z.music.look,i=>{z={...z,music:{...z.music,look:i}},pi()}),gu(z.music.look.backdrop,i=>{z={...z,music:{...z.music,look:{...z.music.look,backdrop:i}}},pi()},"開了背景燈光時，這是燈光底下的底色。"),kM(z.music.look.lights,i=>{z={...z,music:{...z.music,look:{...z.music.look,lights:i}}},pi()},z.music.lighting,(i,t)=>{z={...z,music:{...z.music,lighting:i,look:t?{...z.music.look,lights:t}:z.music.look}},pi()}),zM(z.music.shadow,i=>{z={...z,music:{...z.music,shadow:i}},pi()})),rt("petLook").replaceChildren(BM(z.pet.eyeColor,Rl[z.pet.eyes],i=>{z={...z,pet:{...z.pet,eyeColor:i}},Ot.eyes.setStyle(z.pet.eyes,i),pi()}),mu(z.pet.look,i=>{z={...z,pet:{...z.pet,look:i}},pi()}),gu(z.pet.look.backdrop,i=>{z={...z,pet:{...z.pet,look:{...z.pet.look,backdrop:i}}},pi()}))}rt("openSettings").addEventListener("click",QM);rt("closeSettings").addEventListener("click",va);rt("scopeMusic").addEventListener("click",()=>mc("music"));rt("scopePet").addEventListener("click",()=>mc("pet"));for(const i of document.querySelectorAll('input[name="preset"]'))i.addEventListener("change",()=>{z={...z,music:{...z.music,preset:i.value}},Te(),ze()});for(const i of document.querySelectorAll('input[name="petVariant"]'))i.addEventListener("change",()=>{z={...z,pet:{...z.pet,variant:i.value}},Te(),ze()});for(const i of document.querySelectorAll('input[name="eyeStyle"]'))i.addEventListener("change",()=>{z={...z,pet:{...z.pet,eyes:i.value}},Te(),ze()});for(const i of["drift","spin"])rt(i).addEventListener("change",t=>{z={...z,music:{...z.music,[i]:t.target.checked}},Te(),ze()});rt("sync").addEventListener("input",i=>{z={...z,music:{...z.music,sync:Math.max(-.1,Math.min(.3,+i.target.value||0))}},Te(),ze()});rt("syncHelp").addEventListener("click",()=>{const i=rt("syncNote");i.hidden=!i.hidden,rt("syncHelp").setAttribute("aria-expanded",String(!i.hidden))});rt("mic").addEventListener("input",i=>{z={...z,music:{...z.music,mic:Ar(+i.target.value)}},Te(),ze()});rt("name").addEventListener("input",i=>{const t=i.target.value.slice(0,24);z={...z,pet:{...z.pet,name:t.trim()||"ferrokin"}},fc(),Te()});rt("name").addEventListener("blur",()=>ze());const Nd=bn.querySelector(".confirm"),ty=rt("resetAllConfirm");function Ur(i){Nd.hidden=!i,rt("resetScope").hidden=i,i&&Mc(!1)}function Mc(i){ty.hidden=!i,rt("resetAll").hidden=i,i&&(Nd.hidden=!0,rt("resetScope").hidden=!1)}rt("resetScope").addEventListener("click",()=>Ur(!0));rt("resetNo").addEventListener("click",()=>Ur(!1));rt("resetYes").addEventListener("click",()=>{z=Bl==="music"?{...z,music:GM()}:{...z,pet:VM()},Te(),ze(),Ur(!1),rt("saveState").textContent=nt("已還原 {scope} 的預設設定。",{scope:nt(Bl==="music"?"音樂":"寵物")})});rt("resetAll").addEventListener("click",()=>Mc(!0));rt("resetAllNo").addEventListener("click",()=>Mc(!1));rt("resetAllYes").addEventListener("click",async()=>{clearTimeout(da),clearTimeout(zl),await sf(),location.reload()});async function ey(){document.body.classList.add("immersive");try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"})}catch{}}function Fd(){document.body.classList.remove("immersive"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}rt("fullscreen").addEventListener("click",ey);rt("exitFullscreen").addEventListener("click",Fd);document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||document.body.classList.remove("immersive")});document.addEventListener("keydown",i=>{i.key==="Escape"&&(document.body.classList.contains("immersive")?Fd():bn.hidden||va())});const yc=()=>z.mode==="pet"?z.pet.scale:z.music.scale;function Sc(i){const t=Ol(i);z=z.mode==="pet"?{...z,pet:{...z.pet,scale:t}}:{...z,music:{...z.music,scale:t}}}let zl=0;const bc=()=>{clearTimeout(zl),zl=window.setTimeout(Te,300)},Sn=new Map;let Es=null,Ma=!1;const Od=()=>{const[i,t]=[...Sn.values()];return i&&t?Math.hypot(i.x-t.x,i.y-t.y):0};Ze.addEventListener("pointerdown",i=>{Sn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Sn.size===2&&(Es={distance:Od(),scale:yc()},Ma=!0,Ot.controls.enabled=!1)});Ze.addEventListener("pointermove",i=>{Sn.has(i.pointerId)&&Sn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Es&&Sn.size===2&&Es.distance>0&&(Sc(Es.scale*Od()/Es.distance),bc())});const kd=i=>{Sn.delete(i.pointerId),Sn.size<2&&(Es=null),Sn.size===0&&setTimeout(()=>{Ma=!1,Ot.controls.enabled=!0},0)};Ze.addEventListener("pointerup",kd);Ze.addEventListener("pointercancel",kd);Ze.addEventListener("wheel",i=>{i.preventDefault(),Sc(yc()*Math.exp(-i.deltaY*.0015)),bc()},{passive:!1});const Mr=new Xp,_u=new kn(new k(0,1,0),0),Ao=new k,Bd=i=>Ot.toNdc(i.clientX,i.clientY,new Dt);function Nr(i,t=0){return Mr.setFromCamera(Bd(i),Ot.camera),_u.constant=-t,Mr.ray.intersectPlane(_u,Ao)?{x:Ao.x,z:Ao.z}:null}let Ui=null;Ze.addEventListener("pointerdown",i=>{Ui={x:i.clientX,y:i.clientY,t:performance.now()}});Ze.addEventListener("pointerup",i=>{if(!Ui||Ma||z.mode==="pet"){Ui=null;return}const t=Math.hypot(i.clientX-Ui.x,i.clientY-Ui.y),e=performance.now()-Ui.t<350;if(Ui=null,t>6||!e)return;Mr.setFromCamera(Bd(i),Ot.camera);const n=Mr.intersectObject(Ot.body.mesh)[0];if(!n&&!bn.hidden){va();return}const s=Nr(i);n?(Ot.body.excite(n.point.x,n.point.z,-3.2,.42),Ot.body.nudge(.35,Math.atan2(-n.point.z,-n.point.x))):s&&Math.hypot(s.x,s.z)<3&&Ot.body.excite(s.x*.5,s.z*.5,1.2,.5)});const zd=i=>Nr(i,Ot.body.height*.45);let ei=null,Qn=null,_i=null;const ny=Ze.parentElement;let Mn=null;function Fr(){Mn&&(Mn.timers.forEach(clearTimeout),Mn.watching&&Vt.unwatch(),Mn=null)}function iy(i){const t=Nr(i);if(!t)return;const e={id:i.pointerId,x:i.clientX,y:i.clientY,timers:[],watching:!1};Mn=e,e.timers.push(window.setTimeout(()=>{e.watching=!0,Ot.controls.enabled=!1,Vt.watch(t.x,t.z),mi("touch")},_e.holdNotice*1e3),window.setTimeout(()=>{e.watching=!1,Vt.summon(t.x,t.z,"hold")},(_e.holdNotice+_e.holdStare)*1e3))}ny.addEventListener("pointerdown",i=>{if(i.target!==Ze||z.mode!=="pet"||i.button!==0)return;if(Fr(),Sn.size>=1&&ei!==null){Vt.release(!0),ei=null,Qn=_i=null,Ot.controls.enabled=!1;return}Qn={x:i.clientX,y:i.clientY,t:i.timeStamp};const t=zd(i);if(t&&Vt.hit(t.x,t.z)){ei=i.pointerId,Ot.controls.enabled=!1,Vt.touch(t.x,t.z,i.timeStamp/1e3),mi("touch");const e={x:t.x-Vt.x,z:t.z-Vt.z};Ot.body.excite(e.x,e.z,-1.6,.4)}else Sn.size===0&&iy(i)},{capture:!0});Ze.addEventListener("pointermove",i=>{if(z.mode!=="pet")return;if(Mn&&Mn.id===i.pointerId&&Math.hypot(i.clientX-Mn.x,i.clientY-Mn.y)>_e.holdSlop){const e=Mn.watching;Fr(),e&&!Ma&&ei===null&&(Ot.controls.enabled=!0)}Qn&&Math.hypot(i.clientX-Qn.x,i.clientY-Qn.y)>14&&(Qn=_i=null);const t=zd(i);t&&(ei===i.pointerId?Vt.touch(t.x,t.z,i.timeStamp/1e3):!Sn.size&&i.pointerType==="mouse"&&Vt.hit(t.x,t.z)&&Vt.hover(t.x,t.z))});function Hd(i,t=!1){if(z.mode!=="pet")return;Mn&&Mn.id===i.pointerId&&Fr();const e=ei===i.pointerId;e&&(Vt.release(t),ei=null);const n=Qn;if(Qn=null,t||Ma||e||!n||i.timeStamp-n.t>300||Math.hypot(i.clientX-n.x,i.clientY-n.y)>14){_i=null;return}if(!bn.hidden){_i=null,va();return}const s=_i;if(s&&i.timeStamp-s.t<=380&&Math.hypot(i.clientX-s.x,i.clientY-s.y)<=48){_i=null;const a=Nr(i);a&&Vt.summon(a.x,a.z)}else _i={x:i.clientX,y:i.clientY,t:i.timeStamp}}Ze.addEventListener("pointerup",i=>Hd(i));Ze.addEventListener("pointercancel",i=>Hd(i,!0));const Ec=()=>{Fr(),ei!==null&&(Vt.release(!0),ei=null),Qn=_i=null};window.addEventListener("blur",Ec);const fa=rt("play"),pa=rt("seek"),Gd=rt("back10"),Vd=rt("stop");let wc="選擇音源開始";function hn(i){wc=i;const t=Bt.demoSong;rt("source").textContent=i==="Demo"&&Bt.kind==="demo"?`Demo ${t.index+1}/${t.total} · ${nt(t.name)}${t.bpm?` · ${t.bpm} BPM`:""}`:nt(i);const e=Bt.kind!=="mic"&&!!Bt.kind;fa.disabled=!Bt.kind,Vd.disabled=!Bt.kind,pa.disabled=!e,Gd.disabled=!e,fa.textContent=Bt.paused?"▶":"❚❚",rt("micSource").setAttribute("aria-pressed",String(Bt.kind==="mic")),Xd.forEach((n,s)=>{n.setAttribute("aria-pressed",String(Bt.kind==="demo"&&t.index===s)),n.setAttribute("aria-label",`Demo ${s+1} · ${nt(je[s].name)}`)})}function sy(i){document.body.classList.toggle("demo-only",i),i&&(Bt.kind==="file"||Bt.kind==="mic")&&(Bt.stop(),hn("PRO 預覽只能搭配 Demo"))}const Wd=()=>document.body.classList.contains("demo-only");rt("demo").addEventListener("click",async()=>{xa("playback"),await Bt.demo(),hn(Bt.label)});const Xd=je.map((i,t)=>{const e=document.createElement("button");return e.type="button",e.textContent=String(t+1),e.addEventListener("click",async()=>{xa("playback"),await Bt.demo(t),hn(Bt.label)}),e});rt("demoSongs").append(...Xd);rt("file").addEventListener("change",async i=>{const t=i.target.files?.[0];if(t){if(Wd()){i.target.value="",hn("PRO 預覽只能搭配 Demo");return}xa("playback");try{await Bt.file(t),hn(Bt.label)}catch{hn("無法播放此檔案：請選「檔案」App 裡未加密的音檔")}i.target.value=""}});rt("micSource").addEventListener("click",async()=>{if(Wd()){hn("PRO 預覽只能搭配 Demo");return}xa("play-and-record");try{await Bt.microphone(),hn(Bt.label)}catch{hn("無法使用麥克風：請允許麥克風權限後再試一次")}});fa.addEventListener("click",async()=>{await Bt.setPaused(!Bt.paused),fa.textContent=Bt.paused?"▶":"❚❚"});Gd.addEventListener("click",()=>Bt.seek(Bt.playback.position-10));Vd.addEventListener("click",()=>{Bt.stop(),hn("選擇音源開始")});rt("vol").addEventListener("input",i=>{z={...z,volume:+i.target.value},Bt.setVolume(z.volume),bc()});Bt.onTrack=()=>hn("Demo");Bt.onEnded=()=>{fa.textContent="▶",Bt.paused=!0,Ns()};let Tc=!1;pa.addEventListener("input",()=>{Tc=!0});pa.addEventListener("change",()=>{Bt.seek(+pa.value*Bt.playback.duration),Tc=!1});const ay=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,ry=rt("fpsNow"),oy=rt("motion"),ly=rt("energy"),cy=rt("fps"),hy=rt("time");let _s=0,er=0,nr=0,Ro=0,Hn=0,Co=0;const uy=new Float32Array(160);function dy(){const i=Ze.clientWidth||800,t=Ze.clientHeight||600,e=xr.pet*Math.tan(As.degToRad(Ot.camera.fov/2));Vt.setView(t/(2*e),i,t*1.2),Vt.setScale(z.pet.scale)}const fy=new vM;let $s="";function Ac(i,t){if(z.mode==="pet"){dy();const r=Vt.step(i);Vt.mind.state!==$s&&($s=Vt.mind.state,$s==="Recoil"?mi("shock"):$s==="Happy Bounce"?mi("happy"):$s==="Wake Up"&&mi("wake")),Vt.reaction==="dizzy"?mi("shock"):Vt.reaction==="love"?mi("happy"):Vt.reaction==="arrive"&&mi("touch"),Ot.neon.update(i,Vt.raw),Ot.neon.frame(Vt.outline,{x:r.x,z:r.z},Vt.scale),Ot.backdrop.update(i,null),Ot.update(i,Vt.radii,Vt.scale,Vt.drops(),{...ne,thickness:ne.thickness*Vt.lift},r);return}const e=Bt.kind==="demo"?je[Bt.demoTrack].tempo??1:1;ke.tempo+=(e-ke.tempo)*(1-Math.exp(-i*1.5)),ke.step(i,t),z.music.spin&&(yn=(yn+i*py)%Rc),vy();const n=t?fy.read(t.spectrum,t.wave,t.sampleRate,i):null;Ot.backdrop.update(i,{volume:n?.energy??0,bass:n?.bass??0,mid:n?.voice??0,treble:n?.air??0});const s=ke.objectScale*yc(),a=my(ke.points);Ot.neon.update(i,a),Ot.neon.frame(a,{x:0,z:0},s),Ot.update(i,gy(ke.radii(uy)),s,_y(ke.drops()),ne)}const Rc=Math.PI*2,py=Rc/150;let yn=0;const xu=Array.from({length:rn},()=>({x:0,y:0})),vu=new Float32Array(rn);function my(i){if(!yn)return i;const t=Math.cos(yn),e=Math.sin(yn);for(let n=0;n<i.length;n++){const s=i[n],a=xu[n];a.x=s.x*t-s.y*e,a.y=s.x*e+s.y*t}return xu}function gy(i){if(!yn)return i;const t=i.length,e=yn/Rc*t;for(let n=0;n<t;n++){const s=n-e,a=Math.floor(s),r=s-a,o=i[(a%t+t)%t],l=i[((a+1)%t+t)%t];vu[n]=o+(l-o)*r}return vu}function _y(i){if(!yn)return i;const t=Math.cos(yn),e=Math.sin(yn);return i.map(n=>({...n,x:n.x*t-n.y*e,y:n.x*e+n.y*t,angle:n.angle+yn}))}const Mu=rt("petStatus"),xy=rt("petHint");let Hl="";function qd(){const i=Vt.status,t=`${i.label}|${i.energy}|${i.charging}`;t!==Hl&&(Hl=t,Mu.textContent=nt(i.label),Mu.parentElement.classList.toggle("charging",i.charging),xy.textContent=nt(i.charging?"休息充電中，雙擊想讓我過去的位置。":"雙擊任意位置叫我過去，也可以拖動我。"))}function Cc(i){if(Hn=requestAnimationFrame(Cc),_s&&i-_s<1e3/z.fps*.9)return;const t=_s?(i-_s)/1e3:1/60;_s=i;const e=performance.now();if(Ot.resize()&&xc(),Ac(t,Bt.read()),Ot.render(),Co+=performance.now()-e,er++,nr+=t,Ro+=t,nr>=.5){const n=Math.round(er/nr);cy.textContent=String(n),ry.textContent=nt("目前約 {n} fps · 每幀運算 {ms} ms",{n,ms:(Co/Math.max(1,er)).toFixed(1)}),er=0,nr=0,Co=0}if(Ro>=.05){Ro=0,oy.textContent=z.mode==="pet"?Vt.mind.state:ke.activeMotion??"Idle",z.mode==="pet"&&qd(),ly.style.width=`${Math.round(ke.mixEnergy*100)}%`;const n=Bt.playback;n.duration&&!Tc&&(pa.value=String(n.position/n.duration)),hy.textContent=Bt.kind==="mic"?"LIVE":ay(n.position)}}const Yd=()=>{Ot.resize(),xc(),$d()};function $d(){const i=document.querySelector(".transport");if(!i)return;const t=i.getBoundingClientRect().height;t&&document.documentElement.style.setProperty("--transport-h",`${Math.round(t)}px`)}new ResizeObserver($d).observe(document.querySelector(".transport"));window.addEventListener("resize",Yd);document.addEventListener("contextmenu",i=>{i.target instanceof HTMLInputElement&&i.target.type==="text"||i.preventDefault()});document.addEventListener("visibilitychange",()=>{document.hidden?(Dr(!0),Ec(),cancelAnimationFrame(Hn),Hn=0):Hn||(_s=0,Hn=requestAnimationFrame(Cc))});Ud();_c();Zi();ze();hn(wc);Yd();Ot.setElevation(ne.elevation);Ir(z.mode);Hn=requestAnimationFrame(Cc);function vy(){if(ke.accent>0&&ne.jolt>0){const i=ke.accentDirection+yn,t=Ot.body.meanRadius*.55;Ot.body.nudge(ke.accent*.45*ne.jolt,i),Ot.body.excite(Math.cos(i)*t,Math.sin(i)*t,ke.accent*1.8*ne.jolt,.5)}}function My(i,t=0,e){cancelAnimationFrame(Hn),Hn=0;const n=e??md(new OfflineAudioContext(1,1,22050)).getChannelData(0),s=22050,a=Math.round(2048/48e3*s),r=new Float32Array(a),o=new Float32Array(1024).fill(-100),l=Math.round(t*60);for(let c=l;c<l+Math.round(i*60);c++){const d=Math.round(c/60*s)%n.length;for(let f=0;f<a;f++)r[f]=n[(d-a+f+n.length)%n.length];Ac(1/60,{spectrum:o,wave:r,sampleRate:48e3}),z.music.look.finish==="trail"&&c>=l+Math.round(i*60)-30&&Ot.render()}return Ot.render(),{motion:ke.activeMotion,energy:ke.mixEnergy,cost:Ot.body.cost}}function yy(i,t={}){if(cancelAnimationFrame(Hn),Hn=0,t.seed!==void 0){let n=t.seed;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;Vt=new hc(t.variant??z.pet.variant,s)}const e=Math.round(i*60);for(let n=0;n<e;n++)t.script?.(n,Vt),Ac(1/60,null),z.pet.look.finish==="trail"&&n>=e-30&&Ot.render();return qd(),Ot.render(),{state:Vt.mind.state,status:Vt.status,x:Vt.x,z:Vt.z,pose:{...Vt.mind.pose},uniforms:Object.fromEntries(Object.entries(Ot.eyes.uniforms).map(([n,s])=>[n,s.value.toArray?.()??s.value]))}}window.ferrokin={core:ke,stage:Ot,audio:Bt,offline:My,offlinePet:yy,setMode:Ir,demoSong:async i=>(await je[i].make(new OfflineAudioContext(1,1,22050))).getChannelData(0).map(t=>t*(je[i].listen??1)),get pet(){return Vt},setEyes:i=>{z={...z,pet:{...z.pet,eyes:i}},ze()},setPreset:i=>{z={...z,music:{...z.music,preset:i}},ze()},setParams:i=>{ne={...ne,...i},Zi()},editUser:i=>{z=i(structuredClone(z)),Te(),ze()}};const by=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));export{vr as I,Dl as N,by as m};
