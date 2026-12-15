const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./web-DQWPRtu_.js","./purchases-ZjJSr0W4.js","./web-zHNUnKMc.js"])))=>i.map(i=>d[i]);
import{a as ku,_ as Bu,N as zu,p as un,s as nh,b as Gu,c as Tf,d as Af,e as Rf}from"./purchases-ZjJSr0W4.js";const sc="186",Is={ROTATE:0,DOLLY:1,PAN:2},As={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cf=0,ih=1,Pf=2,_r=1,Lf=2,Rs=3,Zi=0,fn=1,Wn=2,ii=0,da=1,sh=2,ah=3,rh=4,Df=5,bs=100,If=101,Uf=102,Nf=103,Ff=104,Of=200,kf=201,Bf=202,zf=203,Hu=204,Vu=205,Gf=206,Hf=207,Vf=208,Wf=209,Xf=210,qf=211,Yf=212,$f=213,Zf=214,Xo=0,qo=1,Yo=2,xa=3,$o=4,Zo=5,Ko=6,Jo=7,Wu=0,Kf=1,Jf=2,Yn=0,Xu=1,qu=2,Yu=3,ac=4,$u=5,Zu=6,Ku=7,Ju=300,Ki=301,ks=302,Qr=303,jr=304,Fr=306,Qo=1e3,ei=1001,jo=1002,Ve=1003,Qf=1004,Oa=1005,Ze=1006,to=1007,Hi=1008,dn=1009,Qu=1010,ju=1011,_a=1012,rc=1013,Zn=1014,In=1015,Nn=1016,oc=1017,lc=1018,va=1020,td=35902,ed=35899,nd=1021,id=1022,Un=1023,ri=1026,Vi=1027,cc=1028,hc=1029,Ji=1030,uc=1031,dc=1033,vr=33776,Mr=33777,yr=33778,Sr=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,al=37492,rl=37496,ol=37488,ll=37489,Ar=37490,cl=37491,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,xl=37815,_l=37816,vl=37817,Ml=37818,yl=37819,Sl=37820,bl=37821,El=36492,wl=36494,Tl=36495,Al=36283,Rl=36284,Rr=36285,Cl=36286,jf=3200,Pl=0,tp=1,vi="",sn="srgb",Cr="srgb-linear",Pr="linear",le="srgb",eo=7680,ep=519,np=512,ip=513,sp=514,fc=515,ap=516,rp=517,pc=518,op=519,lp=35044,oh=35048,lh="300 es",Xn=2e3,Ma=2001;function cp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){const i=Lr("canvas");return i.style.display="block",i}const ch={};function hh(...i){const t="THREE."+i.shift();console.log(t,...i)}function sd(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=sd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=sd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Us(...i){const t=i.join(" ");t in ch||(ch[t]=!0,Ht(...i))}function up(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const dp={[Xo]:qo,[Yo]:Ko,[$o]:Jo,[xa]:Zo,[qo]:Xo,[Ko]:Yo,[Jo]:$o,[Zo]:xa};class Ri{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uh=1234567;const fa=Math.PI/180,ya=180/Math.PI;function Gs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function mc(i,t){return(i%t+t)%t}function fp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function pp(i,t,e){return i!==t?(e-i)/(t-i):0}function pa(i,t,e){return(1-e)*i+e*t}function mp(i,t,e,n){return pa(i,t,1-Math.exp(-e*n))}function gp(i,t=1){return t-Math.abs(mc(i,t*2)-t)}function xp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mp(i,t){return i+Math.random()*(t-i)}function yp(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(uh=i);let t=uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bp(i){return i*fa}function Ep(i){return i*ya}function wp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rp(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),d=r((t+n)/2),f=a((t-n)/2),h=r((t-n)/2),u=a((n-t)/2),m=r((n-t)/2);switch(s){case"XYX":i.set(o*d,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*d,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*d,o*c);break;case"XZX":i.set(o*d,l*m,l*u,o*c);break;case"YXY":i.set(l*u,o*d,l*m,o*c);break;case"ZYZ":i.set(l*m,l*u,o*d,o*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Es(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const bi={DEG2RAD:fa,RAD2DEG:ya,generateUUID:Gs,clamp:Zt,euclideanModulo:mc,mapLinear:fp,inverseLerp:pp,lerp:pa,damp:mp,pingpong:gp,smoothstep:xp,smootherstep:_p,randInt:vp,randFloat:Mp,randFloatSpread:yp,seededRandom:Sp,degToRad:bp,radToDeg:Ep,isPowerOfTwo:wp,ceilPowerOfTwo:Tp,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Rp,normalize:tn,denormalize:Es};class Ut{static{Ut.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3],h=a[r+0],u=a[r+1],m=a[r+2],x=a[r+3];if(f!==x||l!==h||c!==u||d!==m){let p=l*h+c*u+d*m+f*x;p<0&&(h=-h,u=-u,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const w=Math.acos(p),A=Math.sin(w);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A,l=l*g+h*o,c=c*g+u*o,d=d*g+m*o,f=f*g+x*o}else{l=l*g+h*o,c=c*g+u*o,d=d*g+m*o,f=f*g+x*o;const w=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=w,c*=w,d*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=a[r],h=a[r+1],u=a[r+2],m=a[r+3];return t[e]=o*m+d*f+l*u-c*h,t[e+1]=l*m+d*h+c*f-o*u,t[e+2]=c*m+d*u+o*h-l*f,t[e+3]=d*m-o*f-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),f=o(a/2),h=l(n/2),u=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=h*d*f+c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f-h*u*m;break;case"YXZ":this._x=h*d*f+c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f+h*u*m;break;case"ZXY":this._x=h*d*f-c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f-h*u*m;break;case"ZYX":this._x=h*d*f-c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f+h*u*m;break;case"YZX":this._x=h*d*f+c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f-h*u*m;break;case"XZY":this._x=h*d*f-c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f+h*u*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],f=e[10],h=n+o+f;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(a-c)*u,this._z=(r-s)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(d-l)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(a+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(a-c)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(r-s)/u,this._x=(a+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-s*o,this._w=r*d-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{B.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),d=2*(o*e-a*s),f=2*(a*n-r*e);return this.x=e+l*c+r*f-o*d,this.y=n+l*d+o*c-a*f,this.z=s+l*f+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new B,dh=new oi;class Vt{static{Vt.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],f=n[7],h=n[2],u=n[5],m=n[8],x=s[0],p=s[3],g=s[6],w=s[1],A=s[4],M=s[7],S=s[2],b=s[5],T=s[8];return a[0]=r*x+o*w+l*S,a[3]=r*p+o*A+l*b,a[6]=r*g+o*M+l*T,a[1]=c*x+d*w+f*S,a[4]=c*p+d*A+f*b,a[7]=c*g+d*M+f*T,a[2]=h*x+u*w+m*S,a[5]=h*p+u*A+m*b,a[8]=h*g+u*M+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=d*r-o*c,h=o*l-d*a,u=c*a-r*l,m=e*f+n*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=f*x,t[1]=(s*c-d*n)*x,t[2]=(o*n-s*r)*x,t[3]=h*x,t[4]=(d*e-s*l)*x,t[5]=(s*a-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(io.makeScale(t,e)),this}rotate(t){return Us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(io.makeRotation(-t)),this}translate(t,e){return Us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const io=new Vt,fh=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){const i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===le&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===le&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Us("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Us("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:le,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const jt=Cp();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rs;class Pp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=Lr("canvas")),rs.width=t.width,rs.height=t.height;const s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=si(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lp=0;class gc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(so(s[r].image)):a.push(so(s[r]))}else a=so(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}let Dp=0;const ao=new B;class Ke extends Ri{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=ei,s=ei,a=Ze,r=Hi,o=Un,l=dn,c=Ke.DEFAULT_ANISOTROPY,d=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Gs(),this.name="",this.source=new gc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qo:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qo:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Ju;Ke.DEFAULT_ANISOTROPY=1;class Ee{static{Ee.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],d=l[4],f=l[8],h=l[1],u=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,M=(u+1)/2,S=(g+1)/2,b=(d+h)/4,T=(f+x)/4,_=(m+p)/4;return A>M&&A>S?A<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(A),s=b/n,a=T/n):M>S?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=b/s,a=_/s):S<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(S),n=T/a,s=_/a),this.set(n,s,a,e),this}let w=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(h-d)*(h-d));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(f-x)/w,this.z=(h-d)/w,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ip extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},a=new Ke(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new gc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends Ip{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ad extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Up extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class he{static{he.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,c,d,f,h,u,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,d,f,h,u,m,x,p)}set(t,e,n,s,a,r,o,l,c,d,f,h,u,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=f,g[14]=h,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),a=1/os.setFromMatrixColumn(t,1).length(),r=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const h=r*d,u=r*f,m=o*d,x=o*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=m+u*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*d,u=l*f,m=c*d,x=c*f;e[0]=h+x*o,e[4]=m*o-u,e[8]=r*c,e[1]=r*f,e[5]=r*d,e[9]=-o,e[2]=u*o-m,e[6]=x+h*o,e[10]=r*l}else if(t.order==="ZXY"){const h=l*d,u=l*f,m=c*d,x=c*f;e[0]=h-x*o,e[4]=-r*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*d,e[9]=x-h*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const h=r*d,u=r*f,m=o*d,x=o*f;e[0]=l*d,e[4]=m*c-u,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,u=r*c,m=o*l,x=o*c;e[0]=l*d,e[4]=x-h*f,e[8]=m*f+u,e[1]=f,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=u*f+m,e[10]=h-x*f}else if(t.order==="XZY"){const h=r*l,u=r*c,m=o*l,x=o*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=h*f+x,e[5]=r*d,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*d,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Fp)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),ui.crossVectors(n,pn),ui.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),ui.crossVectors(n,pn)),ui.normalize(),ka.crossVectors(pn,ui),s[0]=ui.x,s[4]=ka.x,s[8]=pn.x,s[1]=ui.y,s[5]=ka.y,s[9]=pn.y,s[2]=ui.z,s[6]=ka.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],f=n[5],h=n[9],u=n[13],m=n[2],x=n[6],p=n[10],g=n[14],w=n[3],A=n[7],M=n[11],S=n[15],b=s[0],T=s[4],_=s[8],E=s[12],R=s[1],I=s[5],L=s[9],N=s[13],D=s[2],G=s[6],Q=s[10],$=s[14],z=s[3],k=s[7],W=s[11],H=s[15];return a[0]=r*b+o*R+l*D+c*z,a[4]=r*T+o*I+l*G+c*k,a[8]=r*_+o*L+l*Q+c*W,a[12]=r*E+o*N+l*$+c*H,a[1]=d*b+f*R+h*D+u*z,a[5]=d*T+f*I+h*G+u*k,a[9]=d*_+f*L+h*Q+u*W,a[13]=d*E+f*N+h*$+u*H,a[2]=m*b+x*R+p*D+g*z,a[6]=m*T+x*I+p*G+g*k,a[10]=m*_+x*L+p*Q+g*W,a[14]=m*E+x*N+p*$+g*H,a[3]=w*b+A*R+M*D+S*z,a[7]=w*T+A*I+M*G+S*k,a[11]=w*_+A*L+M*Q+S*W,a[15]=w*E+A*N+M*$+S*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],f=t[6],h=t[10],u=t[14],m=t[3],x=t[7],p=t[11],g=t[15],w=l*u-c*h,A=o*u-c*f,M=o*h-l*f,S=r*u-c*d,b=r*h-l*d,T=r*f-o*d;return e*(x*w-p*A+g*M)-n*(m*w-p*S+g*b)+s*(m*A-x*S+g*T)-a*(m*M-x*b+p*T)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(r*d-o*c)-n*(a*d-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=t[9],h=t[10],u=t[11],m=t[12],x=t[13],p=t[14],g=t[15],w=e*o-n*r,A=e*l-s*r,M=e*c-a*r,S=n*l-s*o,b=n*c-a*o,T=s*c-a*l,_=d*x-f*m,E=d*p-h*m,R=d*g-u*m,I=f*p-h*x,L=f*g-u*x,N=h*g-u*p,D=w*N-A*L+M*I+S*R-b*E+T*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/D;return t[0]=(o*N-l*L+c*I)*G,t[1]=(s*L-n*N-a*I)*G,t[2]=(x*T-p*b+g*S)*G,t[3]=(h*b-f*T-u*S)*G,t[4]=(l*R-r*N-c*E)*G,t[5]=(e*N-s*R+a*E)*G,t[6]=(p*M-m*T-g*A)*G,t[7]=(d*T-h*M+u*A)*G,t[8]=(r*L-o*R+c*_)*G,t[9]=(n*R-e*L-a*_)*G,t[10]=(m*b-x*M+g*w)*G,t[11]=(f*M-d*b-u*w)*G,t[12]=(o*E-r*I-l*_)*G,t[13]=(e*I-n*E+s*_)*G,t[14]=(x*A-m*S-p*w)*G,t[15]=(d*S-f*A+h*w)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,f=o+o,h=a*c,u=a*d,m=a*f,x=r*d,p=r*f,g=o*f,w=l*c,A=l*d,M=l*f,S=n.x,b=n.y,T=n.z;return s[0]=(1-(x+g))*S,s[1]=(u+M)*S,s[2]=(m-A)*S,s[3]=0,s[4]=(u-M)*b,s[5]=(1-(h+g))*b,s[6]=(p+w)*b,s[7]=0,s[8]=(m+A)*T,s[9]=(p-w)*T,s[10]=(1-(h+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=os.set(s[0],s[1],s[2]).length();const o=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Rn.copy(this);const c=1/r,d=1/o,f=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=d,Rn.elements[5]*=d,Rn.elements[6]*=d,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Xn,l=!1){const c=this.elements,d=2*a/(e-t),f=2*a/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let m,x;if(l)m=a/(r-a),x=r*a/(r-a);else if(o===Xn)m=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Ma)m=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Xn,l=!1){const c=this.elements,d=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s);let m,x;if(l)m=1/(r-a),x=r/(r-a);else if(o===Xn)m=-2/(r-a),x=-(r+a)/(r-a);else if(o===Ma)m=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new B,Rn=new he,Np=new B(0,0,0),Fp=new B(1,1,1),ui=new B,ka=new B,pn=new B,mh=new he,gh=new oi;class Qi{constructor(t=0,e=0,n=0,s=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Op=0;const xh=new B,ls=new oi,Kn=new he,Ba=new B,qs=new B,kp=new B,Bp=new oi,_h=new B(1,0,0),vh=new B(0,1,0),Mh=new B(0,0,1),yh={type:"added"},zp={type:"removed"},cs={type:"childadded",child:null},ro={type:"childremoved",child:null};class Je extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Je.DEFAULT_UP.clone();const t=new B,e=new Qi,n=new oi,s=new B(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Vt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(qs,Ba,this.up):Kn.lookAt(Ba,qs,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(Kn),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),cs.child=t,this.dispatchEvent(cs),cs.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),ro.child=t,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),f=r(t.shapes),h=r(t.skeletons),u=r(t.animations),m=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Je.DEFAULT_UP=new B(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class aa extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gp={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new aa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new aa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new aa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new aa;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},za={h:0,s:0,l:0};function lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=mc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=lo(r,a,t+1/3),this.g=lo(r,a,t),this.b=lo(r,a,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(a){a!==void 0&&parseFloat(a)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return jt.workingToColorSpace(Ye.copy(this),t),Math.round(Zt(Ye.r*255,0,255))*65536+Math.round(Zt(Ye.g*255,0,255))*256+Math.round(Zt(Ye.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Ye.copy(this),e);const n=Ye.r,s=Ye.g,a=Ye.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=d<=.5?f/(r+o):f/(2-r-o),r){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=sn){jt.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,s=Ye.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(za);const n=pa(di.h,za.h,e),s=pa(di.s,za.s,e),a=pa(di.l,za.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new qt;qt.NAMES=rd;class Ll extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Cn=new B,Jn=new B,co=new B,Qn=new B,hs=new B,us=new B,Sh=new B,ho=new B,uo=new B,fo=new B,po=new Ee,mo=new Ee,go=new Ee;class Ln{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Cn.subVectors(s,e),Jn.subVectors(n,e),co.subVectors(t,e);const r=Cn.dot(Cn),o=Cn.dot(Jn),l=Cn.dot(co),c=Jn.dot(Jn),d=Jn.dot(co),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const h=1/f,u=(c*l-o*d)*h,m=(r*d-o*l)*h;return a.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Qn.x),l.addScaledVector(r,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(po,a.x),r.addScaledVector(mo,a.y),r.addScaledVector(go,a.z),r}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),Jn.subVectors(t,e),Cn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Cn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;hs.subVectors(s,n),us.subVectors(a,n),ho.subVectors(t,n);const l=hs.dot(ho),c=us.dot(ho);if(l<=0&&c<=0)return e.copy(n);uo.subVectors(t,s);const d=hs.dot(uo),f=us.dot(uo);if(d>=0&&f<=d)return e.copy(s);const h=l*f-d*c;if(h<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(hs,r);fo.subVectors(t,a);const u=hs.dot(fo),m=us.dot(fo);if(m>=0&&u<=m)return e.copy(a);const x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(us,o);const p=d*m-u*f;if(p<=0&&f-d>=0&&u-m>=0)return Sh.subVectors(a,s),o=(f-d)/(f-d+(u-m)),e.copy(s).addScaledVector(Sh,o);const g=1/(p+x+h);return r=x*g,o=h*g,e.copy(n).addScaledVector(hs,r).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ji{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Pn):Pn.fromBufferAttribute(a,r),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Ha.subVectors(this.max,Ys),ds.subVectors(t.a,Ys),fs.subVectors(t.b,Ys),ps.subVectors(t.c,Ys),fi.subVectors(fs,ds),pi.subVectors(ps,fs),Pi.subVectors(ds,ps);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Pi.z,Pi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Pi.z,0,-Pi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Pi.y,Pi.x,0];return!xo(e,ds,fs,ps,Ha)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,ds,fs,ps,Ha))?!1:(Va.crossVectors(fi,pi),e=[Va.x,Va.y,Va.z],xo(e,ds,fs,ps,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const jn=[new B,new B,new B,new B,new B,new B,new B,new B],Pn=new B,Ga=new ji,ds=new B,fs=new B,ps=new B,fi=new B,pi=new B,Pi=new B,Ys=new B,Ha=new B,Va=new B,Li=new B;function xo(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Li.fromArray(i,a);const o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),d=n.dot(Li);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const De=new B,Wa=new Ut;let Hp=0;class vn extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lp,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Es(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),a=tn(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class od extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ld extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class He extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Vp=new ji,$s=new B,_o=new B;class La{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vp.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(_o)),this.expandByPoint($s.copy(t.center).sub(_o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Wp=0;const Sn=new he,vo=new Je,ms=new B,mn=new ji,Zs=new ji,ze=new B;class Mn extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cp(t)?ld:od)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Vt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new He(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];mn.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(mn.min,Zs.min),mn.expandByPoint(ze),ze.addVectors(mn.max,Zs.max),mn.expandByPoint(ze)):(mn.expandByPoint(Zs.min),mn.expandByPoint(Zs.max))}mn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)ze.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)ze.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),ze.add(ms)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new B,l[_]=new B;const c=new B,d=new B,f=new B,h=new Ut,u=new Ut,m=new Ut,x=new B,p=new B;function g(_,E,R){c.fromBufferAttribute(n,_),d.fromBufferAttribute(n,E),f.fromBufferAttribute(n,R),h.fromBufferAttribute(a,_),u.fromBufferAttribute(a,E),m.fromBufferAttribute(a,R),d.sub(c),f.sub(c),u.sub(h),m.sub(h);const I=1/(u.x*m.y-m.x*u.y);isFinite(I)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(I),p.copy(f).multiplyScalar(u.x).addScaledVector(d,-m.x).multiplyScalar(I),o[_].add(x),o[E].add(x),o[R].add(x),l[_].add(p),l[E].add(p),l[R].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let _=0,E=w.length;_<E;++_){const R=w[_],I=R.start,L=R.count;for(let N=I,D=I+L;N<D;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const A=new B,M=new B,S=new B,b=new B;function T(_){S.fromBufferAttribute(s,_),b.copy(S);const E=o[_];A.copy(E),A.sub(S.multiplyScalar(S.dot(E))).normalize(),M.crossVectors(b,E);const I=M.dot(l[_])<0?-1:1;r.setXYZW(_,A.x,A.y,A.z,I)}for(let _=0,E=w.length;_<E;++_){const R=w[_],I=R.start,L=R.count;for(let N=I,D=I+L;N<D;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const s=new B,a=new B,r=new B,o=new B,l=new B,c=new B,d=new B,f=new B;if(t)for(let h=0,u=t.count;h<u;h+=3){const m=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),d.subVectors(r,a),f.subVectors(s,a),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,f=o.normalized,h=new c.constructor(l.length*d);let u=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*d;for(let g=0;g<d;g++)h[m++]=c[u++]}return new vn(h,d,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Mn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,f=c.length;d<f;d++){const h=c[d],u=t(h,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){const u=c[f];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],f=a[c];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mo=new B,Xp=new B,qp=new Vt;class Hn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Mo.subVectors(n,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Mo),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qp.getNormalMatrix(t),s=this.coplanarPoint(Mo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Yp=0;class Hs extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=da,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Vu,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ti=new B,yo=new B,Xa=new B,qa=new B;class _c{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yo.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(yo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),d=Math.abs(1-r*r);let f,h,u,m;if(d>0)if(f=r*l-o,h=r*o-l,m=a*d,f>=0)if(h>=-m)if(h<=m){const x=1/d;f*=x,h*=x,u=f*(f+r*h+2*o)+h*(r*f+h+2*l)+c}else h=a,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*l)+c;else h=-a,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-r*a+o)),h=f>0?-a:Math.min(Math.max(-a,-l),a),u=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-a,-l),a),u=h*(h+2*l)+c):(f=Math.max(0,-(r*a+o)),h=f>0?a:Math.min(Math.max(-a,-l),a),u=-f*f+h*(h+2*l)+c);else h=r>0?-a:a,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yo).addScaledVector(Xa,h),u}intersectSphere(t,e){if(t.radius<0)return null;ti.subVectors(t.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(a=(t.min.y-h.y)*d,r=(t.max.y-h.y)*d):(a=(t.max.y-h.y)*d,r=(t.min.y-h.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=t.x-r.x,h=t.y-r.y,u=t.z-r.z,m=e.x-r.x,x=e.y-r.y,p=e.z-r.z,g=n.x-r.x,w=n.y-r.y,A=n.z-r.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(d);let T,_,E,R,I,L,N,D,G,Q,$,z;if(M>=S&&M>=b?(E=l,L=f,G=m,z=g,l>=0?(T=c,_=d,R=h,I=u,N=x,D=p,Q=w,$=A):(T=d,_=c,R=u,I=h,N=p,D=x,Q=A,$=w)):S>=b?(E=c,L=h,G=x,z=w,c>=0?(T=d,_=l,R=u,I=f,N=p,D=m,Q=A,$=g):(T=l,_=d,R=f,I=u,N=m,D=p,Q=g,$=A)):(E=d,L=u,G=p,z=A,d>=0?(T=l,_=c,R=f,I=h,N=m,D=x,Q=g,$=w):(T=c,_=l,R=h,I=f,N=x,D=m,Q=w,$=g)),E===0)return null;const k=T/E,W=_/E,H=1/E,ot=R-k*L,lt=I-W*L,Pt=N-k*G,Lt=D-W*G,Nt=Q-k*z,K=$-W*z,et=Nt*Lt-K*Pt,ht=ot*K-lt*Nt,Bt=Pt*lt-Lt*ot;if(s){if(et<0||ht<0||Bt<0)return null}else if((et<0||ht<0||Bt<0)&&(et>0||ht>0||Bt>0))return null;const ut=et+ht+Bt;if(ut===0)return null;const Gt=H*(et*L+ht*G+Bt*z);return(ut>0?Gt<0:Gt>0)?null:this.at(Gt/ut,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fs extends Hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const bh=new he,Di=new _c,Ya=new La,Eh=new B,$a=new B,Za=new B,Ka=new B,So=new B,Ja=new B,wh=new B,Qa=new B;class Ce extends Je{constructor(t=new Mn,e=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Ja.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],f=a[l];d!==0&&(So.fromBufferAttribute(f,t),r?Ja.addScaledVector(So,d):Ja.addScaledVector(So.sub(e),d))}e.add(Ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(a),Di.copy(t.ray).recast(t.near),!(Ya.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Ya,Eh)===null||Di.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(bh.copy(a).invert(),Di.copy(t.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,h=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=r[p.materialIndex],w=Math.max(p.start,u.start),A=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=w,S=A;M<S;M+=3){const b=o.getX(M),T=o.getX(M+1),_=o.getX(M+2);s=ja(this,g,t,n,c,d,f,b,T,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){const w=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=ja(this,r,t,n,c,d,f,w,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=r[p.materialIndex],w=Math.max(p.start,u.start),A=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let M=w,S=A;M<S;M+=3){const b=M,T=M+1,_=M+2;s=ja(this,g,t,n,c,d,f,b,T,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){const w=p,A=p+1,M=p+2;s=ja(this,r,t,n,c,d,f,w,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function $p(i,t,e,n,s,a,r,o){let l;if(t.side===fn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Zi,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:i}}function ja(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,$a),i.getVertexPosition(l,Za),i.getVertexPosition(c,Ka);const d=$p(i,t,e,n,$a,Za,Ka,wh);if(d){const f=new B;Ln.getBarycoord(wh,$a,Za,Ka,f),s&&(d.uv=Ln.getInterpolatedAttribute(s,o,l,c,f,new Ut)),a&&(d.uv1=Ln.getInterpolatedAttribute(a,o,l,c,f,new Ut)),r&&(d.normal=Ln.getInterpolatedAttribute(r,o,l,c,f,new B),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new B,materialIndex:0};Ln.getNormal($a,Za,Ka,h.normal),d.face=h,d.barycoord=f}return d}class cd extends Ke{constructor(t=null,e=1,n=1,s,a,r,o,l,c=Ve,d=Ve,f,h){super(null,r,o,l,c,d,s,a,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Th extends vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new he,Ah=new he,tr=[],Rh=new ji,Zp=new he,Ks=new Ce,Js=new La;class Kp extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Th(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Rh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Rh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new La),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Js.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,gs),Ah.multiplyMatrices(n,gs),Ks.matrixWorld=Ah,Ks.raycast(t,tr);for(let r=0,o=tr.length;r<o;r++){const l=tr[r];l.instanceId=a,l.object=this,e.push(l)}tr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Th(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cd(new Float32Array(s*this.count),s,this.count,cc,In));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ii=new La,Jp=new Ut(.5,.5),er=new B;class vc{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,a=new Hn,r=new Hn){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],f=a[5],h=a[6],u=a[7],m=a[8],x=a[9],p=a[10],g=a[11],w=a[12],A=a[13],M=a[14],S=a[15];if(s[0].setComponents(c-r,u-d,g-m,S-w).normalize(),s[1].setComponents(c+r,u+d,g+m,S+w).normalize(),s[2].setComponents(c+o,u+f,g+x,S+A).normalize(),s[3].setComponents(c-o,u-f,g-x,S-A).normalize(),n)s[4].setComponents(l,h,p,M).normalize(),s[5].setComponents(c-l,u-h,g-p,S-M).normalize();else if(s[4].setComponents(c-l,u-h,g-p,S-M).normalize(),e===Xn)s[5].setComponents(c+l,u+h,g+p,S+M).normalize();else if(e===Ma)s[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=Jp.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(er.x=s.normal.x>0?t.max.x:t.min.x,er.y=s.normal.y>0?t.max.y:t.min.y,er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hd extends Ke{constructor(t=[],e=Ki,n,s,a,r,o,l,c,d){super(t,e,n,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ud extends Ke{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sa extends Ke{constructor(t,e,n=Zn,s,a,r,o=Ve,l=Ve,c,d=ri,f=1){if(d!==ri&&d!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Qp extends Sa{constructor(t,e=Zn,n=Ki,s,a,r=Ve,o=Ve,l,c=ri){const d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,s,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class dd extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Da extends Mn{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],f=[];let h=0,u=0;m("z","y","x",-1,-1,n,e,t,r,a,0),m("z","y","x",1,-1,n,e,-t,r,a,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,a,4),m("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(f,2));function m(x,p,g,w,A,M,S,b,T,_,E){const R=M/T,I=S/_,L=M/2,N=S/2,D=b/2,G=T+1,Q=_+1;let $=0,z=0;const k=new B;for(let W=0;W<Q;W++){const H=W*I-N;for(let ot=0;ot<G;ot++){const lt=ot*R-L;k[x]=lt*w,k[p]=H*A,k[g]=D,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[g]=b>0?1:-1,d.push(k.x,k.y,k.z),f.push(ot/T),f.push(1-W/_),$+=1}}for(let W=0;W<_;W++)for(let H=0;H<T;H++){const ot=h+H+G*W,lt=h+H+G*(W+1),Pt=h+(H+1)+G*(W+1),Lt=h+(H+1)+G*W;l.push(ot,lt,Lt),l.push(lt,Pt,Lt),z+=6}o.addGroup(u,z,E),u+=z,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Mc extends Mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new B,d=new Ut;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[h]/t+1)/2,d.y=(r[h+1]/t+1)/2,l.push(d.x,d.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $n extends Mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,f=t/o,h=e/l,u=[],m=[],x=[],p=[];for(let g=0;g<d;g++){const w=g*h-r;for(let A=0;A<c;A++){const M=A*f-a;m.push(M,-w,0),x.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){const A=w+c*g,M=w+c*(g+1),S=w+1+c*(g+1),b=w+1+c*g;u.push(A,M,b),u.push(M,S,b)}this.setIndex(u),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.widthSegments,t.heightSegments)}}class yc extends Mn{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let f=t;const h=(e-t)/s,u=new B,m=new Ut;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const g=a+p/n*r;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,d.push(m.x,m.y)}f+=h}for(let x=0;x<s;x++){const p=x*(n+1);for(let g=0;g<n;g++){const w=g+p,A=w,M=w+n+1,S=w+n+2,b=w+1;o.push(A,M,b),o.push(M,S,b)}}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Dr extends Mn{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],f=new B,h=new B,u=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const w=[],A=g/n,M=r+A*o,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S);let T=0;g===0&&r===0?T=.5/e:g===n&&l===Math.PI&&(T=-.5/e);for(let _=0;_<=e;_++){const E=_/e,R=s+E*a;f.x=-b*Math.cos(R),f.y=S,f.z=b*Math.sin(R),m.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),p.push(E+T,1-A),w.push(c++)}d.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){const A=d[g][w+1],M=d[g][w],S=d[g+1][w],b=d[g+1][w+1];(g!==0||r>0)&&u.push(A,M,b),(g!==n-1||l<Math.PI)&&u.push(M,S,b)}this.setIndex(u),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jp extends Hs{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Ch(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ch(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=Bs(i[e]);for(const s in n)t[s]=n[s]}return t}function Ch(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const em={clone:Bs,merge:en};var nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends Hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class sm extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class am extends Hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rm extends Hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class om extends Hs{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new qt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lm extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const bo=new he,Ph=new B,Lh=new B;class cm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vc,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ph),Lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bo,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Ma||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const nr=new B,ir=new oi,kn=new B;class pd extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nr,ir,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,ir,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(nr,ir,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,ir,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mi=new B,Dh=new Ut,Ih=new Ut;class xn extends pd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Dh,Ih),e.subVectors(Ih,Dh)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Or extends pd{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class hm extends cm{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class um extends lm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new hm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const xs=-90,_s=1;class dm extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(xs,_s,t,e);s.layers=this.layers,this.add(s);const a=new xn(xs,_s,t,e);a.layers=this.layers,this.add(a);const r=new xn(xs,_s,t,e);r.layers=this.layers,this.add(r);const o=new xn(xs,_s,t,e);o.layers=this.layers,this.add(o);const l=new xn(xs,_s,t,e);l.layers=this.layers,this.add(l);const c=new xn(xs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,h,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class fm extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Uh=new he;class pm{constructor(t,e,n=0,s=1/0){this.ray=new _c(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uh),this}intersectObject(t,e=!0,n=[]){return Dl(t,this,n,e),n.sort(Nh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)Dl(t[s],this,n,e);return n.sort(Nh),n}}function Nh(i,t){return i.distance-t.distance}function Dl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)Dl(a[r],t,e,!0)}}class Il{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class md{static{md.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}}class mm extends Ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Fh(i,t,e,n){const s=gm(n);switch(e){case nd:return i*t;case cc:return i*t/s.components*s.byteLength;case hc:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case uc:return i*t*2/s.components*s.byteLength;case id:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case dc:return i*t*4/s.components*s.byteLength;case vr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case al:case ol:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rl:case Ar:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case El:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Al:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gm(i){switch(i){case dn:case Qu:return{byteLength:1,components:1};case _a:case ju:case Nn:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case Zn:case rc:case In:return{byteLength:4,components:1};case td:case ed:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);function gd(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function xm(i){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const d=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,d);else{f.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<f.length;u++){const m=f[h],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,f[h]=x)}f.length=h+1;for(let u=0,m=f.length;u<m;u++){const x=f[u];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`uniform sampler2D dfgLUT;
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
}`,x0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,kg=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,qg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:_m,alphahash_pars_fragment:vm,alphamap_fragment:Mm,alphamap_pars_fragment:ym,alphatest_fragment:Sm,alphatest_pars_fragment:bm,aomap_fragment:Em,aomap_pars_fragment:wm,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:km,color_pars_vertex:Bm,color_vertex:zm,common:Gm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:$m,colorspace_pars_fragment:Zm,envmap_fragment:Km,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Qm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:d0,lights_phong_fragment:f0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:_0,lights_fragment_end:v0,lightprobes_pars_fragment:M0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:E0,map_fragment:w0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:P0,morphinstance_vertex:L0,morphcolor_vertex:D0,morphnormal_vertex:I0,morphtarget_pars_vertex:U0,morphtarget_vertex:N0,normal_fragment_begin:F0,normal_fragment_maps:O0,normal_pars_fragment:k0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:$0,project_vertex:Z0,dithering_fragment:K0,dithering_pars_fragment:J0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:ag,skinning_vertex:rg,skinnormal_vertex:og,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:dg,transmission_pars_fragment:fg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:xg,background_vert:_g,background_frag:vg,backgroundCube_vert:Mg,backgroundCube_frag:yg,cube_vert:Sg,cube_frag:bg,depth_vert:Eg,depth_frag:wg,distance_vert:Tg,distance_frag:Ag,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Pg,linedashed_frag:Lg,meshbasic_vert:Dg,meshbasic_frag:Ig,meshlambert_vert:Ug,meshlambert_frag:Ng,meshmatcap_vert:Fg,meshmatcap_frag:Og,meshnormal_vert:kg,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:Gg,meshphysical_vert:Hg,meshphysical_frag:Vg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:qg,points_frag:Yg,shadow_vert:$g,shadow_frag:Zg,sprite_vert:Kg,sprite_frag:Jg},vt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Vn={basic:{uniforms:en([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:en([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:en([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:en([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:en([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:en([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:en([vt.points,vt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:en([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:en([vt.common,vt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:en([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:en([vt.sprite,vt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:en([vt.common,vt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:en([vt.lights,vt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Vn.physical={uniforms:en([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const sr={r:0,b:0,g:0},Qg=new he,xd=new Vt;xd.set(-1,0,0,0,1,0,0,0,1);function jg(i,t,e,n,s,a){const r=new qt(0);let o=s===!0?0:1,l,c,d=null,f=0,h=null;function u(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){const M=w.backgroundBlurriness>0;A=t.get(A,M)}return A}function m(w){let A=!1;const M=u(w);M===null?p(r,o):M&&M.isColor&&(p(M,1),A=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,A){const M=u(A);M&&(M.isCubeTexture||M.mapping===Fr)?(c===void 0&&(c=new Ce(new Da(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Bs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=jt.getTransfer(M.colorSpace)!==le,(d!==M||f!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ce(new $n(2,2),new rn({name:"BackgroundMaterial",uniforms:Bs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=jt.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,A){w.getRGB(sr,fd(i)),e.buffers.color.setClear(sr.r,sr.g,sr.b,A,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,A=1){r.set(w),o=A,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,p(r,o)},render:m,addToRenderList:x,dispose:g}}function tx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let a=s,r=!1;function o(I,L,N,D,G){let Q=!1;const $=f(I,D,N,L);a!==$&&(a=$,c(a.object)),Q=u(I,D,N,G),Q&&m(I,D,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Q||r)&&(r=!1,M(I,L,N,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function d(I){return i.deleteVertexArray(I)}function f(I,L,N,D){const G=D.wireframe===!0;let Q=n[L.id];Q===void 0&&(Q={},n[L.id]=Q);const $=I.isInstancedMesh===!0?I.id:0;let z=Q[$];z===void 0&&(z={},Q[$]=z);let k=z[N.id];k===void 0&&(k={},z[N.id]=k);let W=k[G];return W===void 0&&(W=h(l()),k[G]=W),W}function h(I){const L=[],N=[],D=[];for(let G=0;G<e;G++)L[G]=0,N[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:D,object:I,attributes:{},index:null}}function u(I,L,N,D){const G=a.attributes,Q=L.attributes;let $=0;const z=N.getAttributes();for(const k in z)if(z[k].location>=0){const H=G[k];let ot=Q[k];if(ot===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor)),H===void 0||H.attribute!==ot||ot&&H.data!==ot.data)return!0;$++}return a.attributesNum!==$||a.index!==D}function m(I,L,N,D){const G={},Q=L.attributes;let $=0;const z=N.getAttributes();for(const k in z)if(z[k].location>=0){let H=Q[k];H===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));const ot={};ot.attribute=H,H&&H.data&&(ot.data=H.data),G[k]=ot,$++}a.attributes=G,a.attributesNum=$,a.index=D}function x(){const I=a.newAttributes;for(let L=0,N=I.length;L<N;L++)I[L]=0}function p(I){g(I,0)}function g(I,L){const N=a.newAttributes,D=a.enabledAttributes,G=a.attributeDivisors;N[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),G[I]!==L&&(i.vertexAttribDivisor(I,L),G[I]=L)}function w(){const I=a.newAttributes,L=a.enabledAttributes;for(let N=0,D=L.length;N<D;N++)L[N]!==I[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function A(I,L,N,D,G,Q,$){$===!0?i.vertexAttribIPointer(I,L,N,G,Q):i.vertexAttribPointer(I,L,N,D,G,Q)}function M(I,L,N,D){x();const G=D.attributes,Q=N.getAttributes(),$=L.defaultAttributeValues;for(const z in Q){const k=Q[z];if(k.location>=0){let W=G[z];if(W===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){const H=W.normalized,ot=W.itemSize,lt=t.get(W);if(lt===void 0)continue;const Pt=lt.buffer,Lt=lt.type,Nt=lt.bytesPerElement,K=Lt===i.INT||Lt===i.UNSIGNED_INT||W.gpuType===rc;if(W.isInterleavedBufferAttribute){const et=W.data,ht=et.stride,Bt=W.offset;if(et.isInstancedInterleavedBuffer){for(let ut=0;ut<k.locationSize;ut++)g(k.location+ut,et.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ut=0;ut<k.locationSize;ut++)p(k.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let ut=0;ut<k.locationSize;ut++)A(k.location+ut,ot/k.locationSize,Lt,H,ht*Nt,(Bt+ot/k.locationSize*ut)*Nt,K)}else{if(W.isInstancedBufferAttribute){for(let et=0;et<k.locationSize;et++)g(k.location+et,W.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let et=0;et<k.locationSize;et++)p(k.location+et);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let et=0;et<k.locationSize;et++)A(k.location+et,ot/k.locationSize,Lt,H,ot*Nt,ot/k.locationSize*et*Nt,K)}}else if($!==void 0){const H=$[z];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(k.location,H);break;case 3:i.vertexAttrib3fv(k.location,H);break;case 4:i.vertexAttrib4fv(k.location,H);break;default:i.vertexAttrib1fv(k.location,H)}}}}w()}function S(){E();for(const I in n){const L=n[I];for(const N in L){const D=L[N];for(const G in D){const Q=D[G];for(const $ in Q)d(Q[$].object),delete Q[$];delete D[G]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;const L=n[I.id];for(const N in L){const D=L[N];for(const G in D){const Q=D[G];for(const $ in Q)d(Q[$].object),delete Q[$];delete D[G]}}delete n[I.id]}function T(I){for(const L in n){const N=n[L];for(const D in N){const G=N[D];if(G[I.id]===void 0)continue;const Q=G[I.id];for(const $ in Q)d(Q[$].object),delete Q[$];delete G[I.id]}}}function _(I){for(const L in n){const N=n[L],D=I.isInstancedMesh===!0?I.id:0,G=N[D];if(G!==void 0){for(const Q in G){const $=G[Q];for(const z in $)d($[z].object),delete $[z];delete G[Q]}delete N[D],Object.keys(N).length===0&&delete n[L]}}}function E(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function ex(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let u=0;u<d;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function nx(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==Un&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const _=T===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==dn&&T!==In&&!_&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(Ht("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:M,maxSamples:S,samples:b}}function ix(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Hn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const u=f.length!==0||h||n!==0||s;return s=h,n=f.length,u},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,u){const m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||a&&!p)a?d(null):c();else{const w=a?0:n,A=w*4;let M=g.clippingState||null;l.value=M,M=d(m,h,A,u);for(let S=0;S!==A;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,u,m){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=u+x*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,M=u;A!==x;++A,M+=4)r.copy(f[A]).applyMatrix4(w,o),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}const Cs=4,sx=6,ax=20,rx=256,Qs=new Or,Oh=new qt;let Eo=null,wo=0,To=0,Ao=!1;const ox=new B,Ui=new B;class kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=ox}=a;Eo=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Eo,wo,To),this._renderer.xr.enabled=Ao,t.scissorTest=!1,vs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eo=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Nn,format:Un,colorSpace:Cr,depthBuffer:!1},s=Bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bh(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=lx(a)),this._blurMaterial=hx(a,t,e),this._ggxMaterial=cx(a,t,e)}return s}_compileMaterial(t){const e=new Ce(new Mn,t);this._renderer.compile(e,Qs)}_sceneToCubeUV(t,e,n,s,a){const l=new xn(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(Oh),f.toneMapping=Yn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ce(new Da,new Fs({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,p=x.material;let g=!1;const w=t.background;w?w.isColor&&(p.color.copy(w),t.background=null,g=!0):(p.color.copy(Oh),g=!0);for(let A=0;A<6;A++){const M=A%3;M===0?(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[A],a.y,a.z)):M===1?(l.up.set(0,0,c[A]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[A],a.z)):(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[A]));const S=this._cubeSize;vs(s,M*S,A>2?S:0,S,S),f.setRenderTarget(s),g&&f.render(x,l),f.render(t,l)}f.toneMapping=u,f.autoClear=h,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ki||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;vs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Qs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-d*d),h=c*1.25,u=f*h,{_lodMax:m}=this,x=this._sizeLods[n],p=3*x*(n>m-Cs?n-m+Cs:0),g=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=m-e,vs(a,p,g,3*x,2*x),s.setRenderTarget(a),s.render(o,Qs),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=m-n,vs(t,p,g,3*x,2*x),s.setRenderTarget(t),s.render(o,Qs)}_blur(t,e,n,s){const a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,n,r),this._blurPass(a,t,n,n,r)}_blurPass(t,e,n,s,a){const r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;const d=this._sizeLods[s],f=3*d*(s>this._lodMax-Cs?s-this._lodMax+Cs:0),h=4*(this._cubeSize-d);vs(e,f,h,3*d,2*d),r.setRenderTarget(e),r.render(l,Qs)}}function lx(i){const t=[],e=[];let n=i;const s=i-Cs+1+sx;for(let a=0;a<s;a++){const r=Math.pow(2,n);t.push(r);const o=1/(r-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,h=6,u=3,m=new Float32Array(u*h*f),x=new Float32Array(u*h*f);for(let g=0;g<f;g++){const w=g%3*2/3-1,A=g>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];m.set(M,u*h*g);for(let S=0;S<h;S++){const b=d[S*2]*2-1,T=d[S*2+1]*2-1;g===0?Ui.set(1,T,b):g===1?Ui.set(-b,1,-T):g===2?Ui.set(-b,T,1):g===3?Ui.set(-1,T,-b):g===4?Ui.set(-b,-1,T):Ui.set(b,T,-1),Ui.toArray(x,(g*h+S)*u)}}const p=new Mn;p.setAttribute("position",new vn(m,u)),p.setAttribute("outputDirection",new vn(x,u)),e.push(new Ce(p,null)),n>Cs&&n--}return{lodMeshes:e,sizeLods:t}}function Bh(i,t,e){const n=new _n(i,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cx(i,t,e){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:kr(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function hx(i,t,e){return new rn({name:"SphericalGaussianBlur",defines:{SAMPLES:ax,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:kr(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function zh(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kr(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Gh(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function kr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class _d extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Da(5,5,5),a=new rn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ii});a.uniforms.tEquirect.value=e;const r=new Ce(s,a),o=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Ze),new dm(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}function ux(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?r(h):a(h)}function a(h){if(h&&h.isTexture){const u=h.mapping;if(u===Qr||u===jr)if(t.has(h)){const m=t.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const x=new _d(m.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture){const u=h.mapping,m=u===Qr||u===jr,x=u===Ki||u===ks;if(m||x){let p=e.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new kh(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const w=h.image;return m&&w&&w.height>0||x&&w&&l(w)?(n===null&&(n=new kh(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function o(h,u){return u===Qr?h.mapping=Ki:u===jr&&(h.mapping=ks),h}function l(h){let u=0;const m=6;for(let x=0;x<m;x++)h[x]!==void 0&&u++;return u===m}function c(h){const u=h.target;u.removeEventListener("dispose",c);const m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function d(h){const u=h.target;u.removeEventListener("dispose",d);const m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function dx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Us("WebGLRenderer: "+n+" extension not supported."),s}}}function fx(i,t,e,n){const s={},a=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",r),delete s[h.id];const u=a.get(h);u&&(t.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const u in h)t.update(h[u],i.ARRAY_BUFFER)}function c(f){const h=[],u=f.index,m=f.attributes.position;let x=0;if(m===void 0)return;if(u!==null){const w=u.array;x=u.version;for(let A=0,M=w.length;A<M;A+=3){const S=w[A+0],b=w[A+1],T=w[A+2];h.push(S,b,b,T,T,S)}}else{const w=m.array;x=m.version;for(let A=0,M=w.length/3-1;A<M;A+=3){const S=A+0,b=A+1,T=A+2;h.push(S,b,b,T,T,S)}}const p=new(m.count>=65535?ld:od)(h,1);p.version=x;const g=a.get(f);g&&t.remove(g),a.set(f,p)}function d(f){const h=a.get(f);if(h){const u=f.index;u!==null&&h.version<u.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function px(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,h){i.drawElements(n,h,a,f*r),e.update(h,n,1)}function c(f,h,u){u!==0&&(i.drawElementsInstanced(n,h,a,f*r,u),e.update(h,n,u))}function d(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,f,0,u);let x=0;for(let p=0;p<u;p++)x+=h[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function mx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:ee("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gx(i,t,e){const n=new WeakMap,s=new Ee;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let E=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let A=0;u===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let M=o.attributes.position.count*A,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const b=new Float32Array(M*S*4*f),T=new ad(b,M,S,f);T.type=In,T.needsUpdate=!0;const _=A*4;for(let R=0;R<f;R++){const I=p[R],L=g[R],N=w[R],D=M*S*4*R;for(let G=0;G<I.count;G++){const Q=G*_;u===!0&&(s.fromBufferAttribute(I,G),b[D+Q+0]=s.x,b[D+Q+1]=s.y,b[D+Q+2]=s.z,b[D+Q+3]=0),m===!0&&(s.fromBufferAttribute(L,G),b[D+Q+4]=s.x,b[D+Q+5]=s.y,b[D+Q+6]=s.z,b[D+Q+7]=0),x===!0&&(s.fromBufferAttribute(N,G),b[D+Q+8]=s.x,b[D+Q+9]=s.y,b[D+Q+10]=s.z,b[D+Q+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:T,size:new Ut(M,S)},n.set(o,h),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];const m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function xx(i,t,e,n,s){let a=new WeakMap;function r(c){const d=s.render.frame,f=c.geometry,h=t.get(c,f);if(a.get(h)!==d&&(t.update(h),a.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const u=c.skeleton;a.get(u)!==d&&(u.update(),a.set(u,d))}return h}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}const _x={[Xu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[ac]:"ACES_FILMIC_TONE_MAPPING",[Zu]:"AGX_TONE_MAPPING",[Ku]:"NEUTRAL_TONE_MAPPING",[$u]:"CUSTOM_TONE_MAPPING"};function vx(i,t,e,n,s,a){const r=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Mn;c.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new He([0,2,0,0,2,0],2));const d=new sm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ce(c,d),h=new Or(-1,1,1,-1,0,1);let u=null,m=null,x=!1,p,g=null,w=[],A=!1;this.setSize=function(M,S){r.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let b=0;b<w.length;b++){const T=w[b];T.setSize&&T.setSize(M,S)}},this.setEffects=function(M){w=M,A=w.length>0&&w[0].isRenderPass===!0;const S=r.width,b=r.height;w.length>0&&o===null&&(o=new _n(S,b,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(S,b,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<w.length;T++){const _=w[T];_.setSize&&_.setSize(S,b)}},this.begin=function(M,S){if(x||M.toneMapping===Yn&&w.length===0)return!1;if(g=S,S!==null){const b=S.width,T=S.height;(r.width!==b||r.height!==T)&&this.setSize(b,T)}return A===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Yn,!0},this.hasRenderPass=function(){return A},this.end=function(M,S){M.toneMapping=p,x=!0;let b=r,T=o;for(let _=0;_<w.length;_++){const E=w[_];E.enabled!==!1&&(E.render(M,T,b,S),E.needsSwap!==!1&&(b=T,T=T===o?l:o))}if(u!==M.outputColorSpace||m!==M.toneMapping){u=M.outputColorSpace,m=M.toneMapping,d.defines={},jt.getTransfer(u)===le&&(d.defines.SRGB_TRANSFER="");const _=_x[m];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(g),M.render(f,h),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const vd=new Ke,Ul=new Sa(1,1),Md=new ad,yd=new Up,Sd=new hd,Hh=[],Vh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),qh=new Float32Array(4);function Vs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Hh[s];if(a===void 0&&(a=new Float32Array(s),Hh[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Br(i,t){let e=Vh[t];e===void 0&&(e=new Int32Array(t),Vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function Sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Ex(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;qh.set(n),i.uniformMatrix2fv(this.addr,!1,qh),ke(e,n)}}function wx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;Xh.set(n),i.uniformMatrix3fv(this.addr,!1,Xh),ke(e,n)}}function Tx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;Wh.set(n),i.uniformMatrix4fv(this.addr,!1,Wh),ke(e,n)}}function Ax(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Lx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function Ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function Nx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Ul.compareFunction=e.isReversedDepthBuffer()?pc:fc,a=Ul):a=vd,e.setTexture2D(t||a,s)}function Fx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yd,s)}function Ox(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sd,s)}function kx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Md,s)}function Bx(i){switch(i){case 5126:return Mx;case 35664:return yx;case 35665:return Sx;case 35666:return bx;case 35674:return Ex;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Ix;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return kx}}function zx(i,t){i.uniform1fv(this.addr,t)}function Gx(i,t){const e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Hx(i,t){const e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function Vx(i,t){const e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function Wx(i,t){const e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xx(i,t){const e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qx(i,t){const e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yx(i,t){i.uniform1iv(this.addr,t)}function $x(i,t){i.uniform2iv(this.addr,t)}function Zx(i,t){i.uniform3iv(this.addr,t)}function Kx(i,t){i.uniform4iv(this.addr,t)}function Jx(i,t){i.uniform1uiv(this.addr,t)}function Qx(i,t){i.uniform2uiv(this.addr,t)}function jx(i,t){i.uniform3uiv(this.addr,t)}function t_(i,t){i.uniform4uiv(this.addr,t)}function e_(i,t,e){const n=this.cache,s=t.length,a=Br(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),ke(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul:r=vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function n_(i,t,e){const n=this.cache,s=t.length,a=Br(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),ke(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||yd,a[r])}function i_(i,t,e){const n=this.cache,s=t.length,a=Br(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),ke(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Sd,a[r])}function s_(i,t,e){const n=this.cache,s=t.length,a=Br(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),ke(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Md,a[r])}function a_(i){switch(i){case 5126:return zx;case 35664:return Gx;case 35665:return Hx;case 35666:return Vx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return $x;case 35668:case 35672:return Zx;case 35669:case 35673:return Kx;case 5125:return Jx;case 36294:return Qx;case 36295:return jx;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}class r_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}}class o_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a_(e.type)}}class l_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function Yh(i,t){i.seq.push(t),i.map[t.id]=t}function c_(i,t,e){const n=i.name,s=n.length;for(Ro.lastIndex=0;;){const a=Ro.exec(n),r=Ro.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Yh(e,c===void 0?new r_(o,i,t):new o_(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new l_(o),Yh(e,f)),e=f}}}class br{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);c_(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function $h(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const h_=37297;let u_=0;function d_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Zh=new Vt;function f_(i){jt._getMatrix(Zh,jt.workingColorSpace,i);const t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+d_(i.getShaderSource(t),o)}else return a}function p_(i,t){const e=f_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const m_={[Xu]:"Linear",[qu]:"Reinhard",[Yu]:"Cineon",[ac]:"ACESFilmic",[Zu]:"AgX",[Ku]:"Neutral",[$u]:"Custom"};function g_(i,t){const e=m_[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ar=new B;function x_(){jt.getLuminanceCoefficients(ar);const i=ar.x.toFixed(4),t=ar.y.toFixed(4),e=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function v_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function ra(i){return i!==""}function Jh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(y_,b_)}const S_=new Map;function b_(i,t){let e=$t[t];if(e===void 0){const n=S_.get(t);if(n!==void 0)e=$t[n],Ht('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Nl(e)}const E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(E_,w_)}function w_(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function tu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const T_={[_r]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function A_(i){return T_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const R_={[Ki]:"ENVMAP_TYPE_CUBE",[ks]:"ENVMAP_TYPE_CUBE",[Fr]:"ENVMAP_TYPE_CUBE_UV"};function C_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":R_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const P_={[ks]:"ENVMAP_MODE_REFRACTION"};function L_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const D_={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function I_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D_[i.combine]||"ENVMAP_BLENDING_NONE"}function U_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function N_(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=A_(e),c=C_(e),d=L_(e),f=I_(e),h=U_(e),u=__(e),m=v_(a),x=s.createProgram();let p,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ra).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ra).join(`
`),g.length>0&&(g+=`
`)):(p=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),g=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Yn?g_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,p_("linearToOutputTexel",e.outputColorSpace),x_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),r=Nl(r),r=Jh(r,e),r=Qh(r,e),o=Nl(o),o=Jh(o,e),o=Qh(o,e),r=jh(r),o=jh(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const A=w+p+r,M=w+g+o,S=$h(s,s.VERTEX_SHADER,A),b=$h(s,s.FRAGMENT_SHADER,M);s.attachShader(x,S),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(I){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(b)||"",G=L.trim(),Q=N.trim(),$=D.trim();let z=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,b);else{const W=Kh(s,S,"vertex"),H=Kh(s,b,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+W+`
`+H)}else G!==""?Ht("WebGLProgram: Program Info Log:",G):(Q===""||$==="")&&(k=!1);k&&(I.diagnostics={runnable:z,programLog:G,vertexShader:{log:Q,prefix:p},fragmentShader:{log:$,prefix:g}})}s.deleteShader(S),s.deleteShader(b),_=new br(s,x),E=M_(s,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,h_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}let F_=0;class O_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new k_(t),e.set(t,n)),n}}class k_{constructor(t){this.id=F_++,this.code=t,this.usedTimes=0}}function B_(i){return i===Ji||i===Ar||i===Rr}function z_(i,t,e,n,s,a){const r=new xc,o=new O_,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer;let h=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,E,R,I,L,N){const D=I.fog,G=L.geometry,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||Q,$),k=z&&z.mapping===Fr?z.image.height:null,W=u[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const H=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ot=H!==void 0?H.length:0;let lt=0;G.morphAttributes.position!==void 0&&(lt=1),G.morphAttributes.normal!==void 0&&(lt=2),G.morphAttributes.color!==void 0&&(lt=3);let Pt,Lt,Nt,K;if(W){const ge=Vn[W];Pt=ge.vertexShader,Lt=ge.fragmentShader}else{Pt=_.vertexShader,Lt=_.fragmentShader;const ge=o.getVertexShaderStage(_),se=o.getFragmentShaderStage(_);o.update(_,ge,se),Nt=ge.id,K=se.id}const et=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,ut=L.isBatchedMesh===!0,Gt=!!_.map,Me=!!_.matcap,Wt=!!z,Jt=!!_.aoMap,ie=!!_.lightMap,Qt=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,Be=!!_.displacementMap,on=!!_.emissiveMap,we=!!_.metalnessMap,Pe=!!_.roughnessMap,O=_.anisotropy>0,We=_.clearcoat>0,re=_.dispersion>0,C=_.retroreflectivity>0,v=_.iridescence>0,V=_.sheen>0,Y=_.transmission>0,tt=O&&!!_.anisotropyMap,ct=We&&!!_.clearcoatMap,dt=We&&!!_.clearcoatNormalMap,nt=We&&!!_.clearcoatRoughnessMap,st=v&&!!_.iridescenceMap,ft=v&&!!_.iridescenceThicknessMap,Ft=V&&!!_.sheenColorMap,_t=V&&!!_.sheenRoughnessMap,pt=!!_.specularMap,Ot=!!_.specularColorMap,zt=!!_.specularIntensityMap,Xt=Y&&!!_.transmissionMap,F=Y&&!!_.thicknessMap,mt=!!_.gradientMap,it=!!_.alphaMap,gt=_.alphaTest>0,St=!!_.alphaHash,rt=!!_.extensions;let kt=Yn;_.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(kt=i.toneMapping);const Dt={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:Pt,fragmentShader:Lt,defines:_.defines,customVertexShaderID:Nt,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:ut,batchingColor:ut&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Gt,matcap:Me,envMap:Wt,envMapMode:Wt&&z.mapping,envMapCubeUVHeight:k,aoMap:Jt,lightMap:ie,bumpMap:Qt,normalMap:be,displacementMap:Be,emissiveMap:on,normalMapObjectSpace:be&&_.normalMapType===tp,normalMapTangentSpace:be&&_.normalMapType===Pl,packedNormalMap:be&&_.normalMapType===Pl&&B_(_.normalMap.format),metalnessMap:we,roughnessMap:Pe,anisotropy:O,anisotropyMap:tt,clearcoat:We,clearcoatMap:ct,clearcoatNormalMap:dt,clearcoatRoughnessMap:nt,dispersion:re,retroreflection:C,iridescence:v,iridescenceMap:st,iridescenceThicknessMap:ft,sheen:V,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:pt,specularColorMap:Ot,specularIntensityMap:zt,transmission:Y,transmissionMap:Xt,thicknessMap:F,gradientMap:mt,opaque:_.transparent===!1&&_.blending===da&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:gt,alphaHash:St,combine:_.combine,mapUv:Gt&&m(_.map.channel),aoMapUv:Jt&&m(_.aoMap.channel),lightMapUv:ie&&m(_.lightMap.channel),bumpMapUv:Qt&&m(_.bumpMap.channel),normalMapUv:be&&m(_.normalMap.channel),displacementMapUv:Be&&m(_.displacementMap.channel),emissiveMapUv:on&&m(_.emissiveMap.channel),metalnessMapUv:we&&m(_.metalnessMap.channel),roughnessMapUv:Pe&&m(_.roughnessMap.channel),anisotropyMapUv:tt&&m(_.anisotropyMap.channel),clearcoatMapUv:ct&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:dt&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:_t&&m(_.sheenRoughnessMap.channel),specularMapUv:pt&&m(_.specularMap.channel),specularColorMapUv:Ot&&m(_.specularColorMap.channel),specularIntensityMapUv:zt&&m(_.specularIntensityMap.channel),transmissionMapUv:Xt&&m(_.transmissionMap.channel),thicknessMapUv:F&&m(_.thicknessMap.channel),alphaMapUv:it&&m(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(be||O),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Gt||it),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:lt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:Gt&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===le,decodeVideoTextureEmissive:on&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===le,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wn,flipSided:_.side===fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function p(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)E.push(R),E.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(E,_),w(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function w(_,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function A(_){const E=u[_.type];let R;if(E){const I=Vn[E];R=em.clone(I.uniforms)}else R=_.uniforms;return R}function M(_,E){let R=d.get(E);return R!==void 0?++R.usedTimes:(R=new N_(i,E,_,s),c.push(R),d.set(E,R)),R}function S(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:A,acquireProgram:M,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:T}}function G_(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function H_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function eu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nu(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,m,x,p,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:u,material:m,materialVariant:r(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=u,w.material=m,w.materialVariant=r(h),w.groupOrder=x,w.renderOrder=h.renderOrder,w.z=p,w.group=g),t++,w}function l(h,u,m,x,p,g,w){w.reversedDepth===!0&&(p=-p);const A=o(h,u,m,x,p,g);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(h,u,m,x,p,g){const w=o(h,u,m,x,p,g);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function d(h,u){e.length>1&&e.sort(h||H_),n.length>1&&n.sort(u||eu),s.length>1&&s.sort(u||eu)}function f(){for(let h=t,u=i.length;h<u;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:f,sort:d}}function V_(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new nu,i.set(n,[r])):s>=a.length?(r=new nu,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function W_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new qt};break;case"SpotLight":e={position:new B,direction:new B,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function X_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let q_=0;function Y_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $_(i){const t=new W_,e=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,a=new he,r=new he;function o(c){let d=0,f=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,m=0,x=0,p=0,g=0,w=0,A=0,M=0,S=0,b=0,T=0,_=0,E=0,R=0;c.sort(Y_);for(let L=0,N=c.length;L<N;L++){const D=c[L],G=D.color,Q=D.intensity,$=D.distance;let z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ji?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=G.r*Q,f+=G.g*Q,h+=G.b*Q;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],Q);R++}else if(D.isSunLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,H=e.get(D);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=H,n.sunShadowMap[m]=z;const ot=W.getViewportCount();for(let lt=0;lt<ot;lt++)n.sunShadowMatrix[x+lt]=W.getMatrix(lt),n.sunShadowCascade[x+lt]=W._cascadeData[lt];x+=ot,m++}n.sun[u]=k,u++}else if(D.isDirectionalLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,H=e.get(D);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,S++}n.directional[p]=k,p++}else if(D.isSpotLight){const k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(G).multiplyScalar(Q),k.distance=$,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[w]=k;const W=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,W.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[w]=W.matrix,D.castShadow){const H=e.get(D);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[w]=H,n.spotShadowMap[w]=z,T++}w++}else if(D.isRectAreaLight){const k=t.get(D);k.color.copy(G).multiplyScalar(Q),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=k,A++}else if(D.isPointLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const W=D.shadow,H=e.get(D);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=k,g++}else if(D.isHemisphereLight){const k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(Q),k.groundColor.copy(D.groundColor).multiplyScalar(Q),n.hemi[M]=k,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;const I=n.hash;(I.sunLength!==u||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==w||I.rectAreaLength!==A||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==T||I.numSpotMaps!==_||I.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=p,n.spot.length=w,n.rectArea.length=A,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,I.sunLength=u,I.directionalLength=p,I.pointLength=g,I.spotLength=w,I.rectAreaLength=A,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=T,I.numSpotMaps=_,I.numLightProbes=R,n.version=q_++)}function l(c,d){let f=0,h=0,u=0,m=0,x=0,p=0;const g=d.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){const M=c[w];if(M.isSunLight){const S=n.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),f++}else if(M.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),h++}else if(M.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function iu(i){const t=new $_(i),e=[],n=[],s=[];function a(h){f.camera=h,e.length=0,n.length=0,s.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function d(h){t.setupView(e,h)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:c,setupLightsView:d,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function Z_(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new iu(i),t.set(s,[o])):a>=r.length?(o=new iu(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`,Q_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],j_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],su=new he,js=new B,Co=new B;function tv(i,t,e){let n=new vc;const s=new Ut,a=new Ut,r=new Ee,o=new am,l=new rm,c={},d=e.maxTextureSize,f={[Zi]:fn,[fn]:Zi,[Wn]:Wn},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:K_,fragmentShader:J_}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const m=new Mn;m.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ce(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let g=this.type;this.render=function(b,T,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Lf&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);const E=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ii),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=g!==this.type;N&&T.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=b.length;D<G;D++){const Q=b[D],$=Q.shadow;if($===void 0){Ht("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const z=$.getFrameExtents();s.multiply(z),a.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/z.x),s.x=a.x*z.x,$.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/z.y),s.y=a.y*z.y,$.mapSize.y=a.y));const k=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=k,$.map===null||N===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Rs){if(Q.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new _n(s.x,s.y,{format:Ji,type:Nn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new Sa(s.x,s.y,In),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=ri,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ve,$.map.depthTexture.magFilter=Ve}else Q.isPointLight?($.map=new _d(s.x),$.map.depthTexture=new Qp(s.x,Zn)):($.map=new _n(s.x,s.y),$.map.depthTexture=new Sa(s.x,s.y,Zn)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=ri,this.type===_r?($.map.depthTexture.compareFunction=k?pc:fc,$.map.depthTexture.minFilter=Ze,$.map.depthTexture.magFilter=Ze):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ve,$.map.depthTexture.magFilter=Ve);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);const W=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Q.isPointLight!==!0&&$.updateMatrices(Q,_);for(let H=0;H<W;H++){const ot=$.getCamera(H);if(Q.isPointLight){const lt=$.camera,Pt=$.matrix,Lt=Q.distance||lt.far;Lt!==lt.far&&(lt.far=Lt,lt.updateProjectionMatrix()),js.setFromMatrixPosition(Q.matrixWorld),lt.position.copy(js),Co.copy(lt.position),Co.add(Q_[H]),lt.up.copy(j_[H]),lt.lookAt(Co),lt.updateMatrixWorld(),Pt.makeTranslation(-js.x,-js.y,-js.z),su.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(su,lt.coordinateSystem,lt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,H),i.clear();else{H===0&&(i.setRenderTarget($.map),i.clear());const lt=$.getViewport(H);r.set(a.x*lt.x,a.y*lt.y,a.x*lt.z,a.y*lt.w),L.viewport(r)}n=$.getFrustum(H),M(T,_,ot,Q,this.type)}$.isPointLightShadow!==!0&&this.type===Rs&&w($,_),$.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,R,I)};function w(b,T){const _=t.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new _n(s.x,s.y,{format:Ji,type:Nn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,_,h,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,_,u,x,null)}function A(b,T,_,E){let R=null;const I=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=_.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=R.uuid,N=T.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let G=D[N];G===void 0&&(G=R.clone(),D[N]=G,T.addEventListener("dispose",S)),R=G}if(R.visible=T.visible,R.wireframe=T.wireframe,E===Rs?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:f[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=i.properties.get(R);L.light=_}return R}function M(b,T,_,E,R){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Rs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);const N=t.update(b),D=b.material;if(Array.isArray(D)){const G=N.groups;for(let Q=0,$=G.length;Q<$;Q++){const z=G[Q],k=D[z.materialIndex];if(k&&k.visible){const W=A(b,k,E,R);b.onBeforeShadow(i,b,T,_,N,W,z),i.renderBufferDirect(_,null,N,W,b,z),b.onAfterShadow(i,b,T,_,N,W,z)}}}else if(D.visible){const G=A(b,D,E,R);b.onBeforeShadow(i,b,T,_,N,G,null),i.renderBufferDirect(_,null,N,G,b,null),b.onAfterShadow(i,b,T,_,N,G,null)}}const L=b.children;for(let N=0,D=L.length;N<D;N++)M(L[N],T,_,E,R)}function S(b){b.target.removeEventListener("dispose",S);for(const _ in c){const E=c[_],R=b.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function ev(i,t){function e(){let F=!1;const mt=new Ee;let it=null;const gt=new Ee(0,0,0,0);return{setMask:function(St){it!==St&&!F&&(i.colorMask(St,St,St,St),it=St)},setLocked:function(St){F=St},setClear:function(St,rt,kt,Dt,ge){ge===!0&&(St*=Dt,rt*=Dt,kt*=Dt),mt.set(St,rt,kt,Dt),gt.equals(mt)===!1&&(i.clearColor(St,rt,kt,Dt),gt.copy(mt))},reset:function(){F=!1,it=null,gt.set(-1,0,0,0)}}}function n(){let F=!1,mt=!1,it=null,gt=null,St=null;return{setReversed:function(rt){if(mt!==rt){const kt=t.get("EXT_clip_control");rt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),mt=rt;const Dt=St;St=null,this.setClear(Dt)}},getReversed:function(){return mt},setTest:function(rt){rt?et(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(rt){it!==rt&&!F&&(i.depthMask(rt),it=rt)},setFunc:function(rt){if(mt&&(rt=dp[rt]),gt!==rt){switch(rt){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case xa:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=rt}},setLocked:function(rt){F=rt},setClear:function(rt){St!==rt&&(St=rt,mt&&(rt=1-rt),i.clearDepth(rt))},reset:function(){F=!1,it=null,gt=null,St=null,mt=!1}}}function s(){let F=!1,mt=null,it=null,gt=null,St=null,rt=null,kt=null,Dt=null,ge=null;return{setTest:function(se){F||(se?et(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(se){mt!==se&&!F&&(i.stencilMask(se),mt=se)},setFunc:function(se,An,Fn){(it!==se||gt!==An||St!==Fn)&&(i.stencilFunc(se,An,Fn),it=se,gt=An,St=Fn)},setOp:function(se,An,Fn){(rt!==se||kt!==An||Dt!==Fn)&&(i.stencilOp(se,An,Fn),rt=se,kt=An,Dt=Fn)},setLocked:function(se){F=se},setClear:function(se){ge!==se&&(i.clearStencil(se),ge=se)},reset:function(){F=!1,mt=null,it=null,gt=null,St=null,rt=null,kt=null,Dt=null,ge=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let d={},f={},h={},u=new WeakMap,m=[],x=null,p=!1,g=null,w=null,A=null,M=null,S=null,b=null,T=null,_=new qt(0,0,0),E=0,R=!1,I=null,L=null,N=null,D=null,G=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,z=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=z>=2);let W=null,H={};const ot=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),Pt=new Ee().fromArray(ot),Lt=new Ee().fromArray(lt);function Nt(F,mt,it,gt){const St=new Uint8Array(4),rt=i.createTexture();i.bindTexture(F,rt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<it;kt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(mt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return rt}const K={};K[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),et(i.DEPTH_TEST),r.setFunc(xa),Qt(!1),be(ih),et(i.CULL_FACE),Jt(ii);function et(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function ht(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function Bt(F,mt){return h[F]!==mt?(i.bindFramebuffer(F,mt),h[F]=mt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=mt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function ut(F,mt){let it=m,gt=!1;if(F){it=u.get(mt),it===void 0&&(it=[],u.set(mt,it));const St=F.textures;if(it.length!==St.length||it[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,kt=St.length;rt<kt;rt++)it[rt]=i.COLOR_ATTACHMENT0+rt;it.length=St.length,gt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,gt=!0);gt&&i.drawBuffers(it)}function Gt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}const Me={[bs]:i.FUNC_ADD,[If]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};Me[Nf]=i.MIN,Me[Ff]=i.MAX;const Wt={[Of]:i.ZERO,[kf]:i.ONE,[Bf]:i.SRC_COLOR,[Hu]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Vf]:i.DST_COLOR,[Gf]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Vu]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Hf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[$f]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(F,mt,it,gt,St,rt,kt,Dt,ge,se){if(F===ii){p===!0&&(ht(i.BLEND),p=!1);return}if(p===!1&&(et(i.BLEND),p=!0),F!==Df){if(F!==g||se!==R){if((w!==bs||S!==bs)&&(i.blendEquation(i.FUNC_ADD),w=bs,S=bs),se)switch(F){case da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFunc(i.ONE,i.ONE);break;case ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",F);break}else switch(F){case da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ah:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",F);break}A=null,M=null,b=null,T=null,_.set(0,0,0),E=0,g=F,R=se}return}St=St||mt,rt=rt||it,kt=kt||gt,(mt!==w||St!==S)&&(i.blendEquationSeparate(Me[mt],Me[St]),w=mt,S=St),(it!==A||gt!==M||rt!==b||kt!==T)&&(i.blendFuncSeparate(Wt[it],Wt[gt],Wt[rt],Wt[kt]),A=it,M=gt,b=rt,T=kt),(Dt.equals(_)===!1||ge!==E)&&(i.blendColor(Dt.r,Dt.g,Dt.b,ge),_.copy(Dt),E=ge),g=F,R=!1}function ie(F,mt){F.side===Wn?ht(i.CULL_FACE):et(i.CULL_FACE);let it=F.side===fn;mt&&(it=!it),Qt(it),F.blending===da&&F.transparent===!1?Jt(ii):Jt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);const gt=F.stencilWrite;o.setTest(gt),gt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),on(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function be(F){F!==Cf?(et(i.CULL_FACE),F!==L&&(F===ih?i.cullFace(i.BACK):F===Pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),L=F}function Be(F){F!==N&&($&&i.lineWidth(F),N=F)}function on(F,mt,it){F?(et(i.POLYGON_OFFSET_FILL),(D!==mt||G!==it)&&(D=mt,G=it,r.getReversed()&&(mt=-mt),i.polygonOffset(mt,it))):ht(i.POLYGON_OFFSET_FILL)}function we(F){F?et(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Pe(F){F===void 0&&(F=i.TEXTURE0+Q-1),W!==F&&(i.activeTexture(F),W=F)}function O(F,mt,it){it===void 0&&(W===null?it=i.TEXTURE0+Q-1:it=W);let gt=H[it];gt===void 0&&(gt={type:void 0,texture:void 0},H[it]=gt),(gt.type!==F||gt.texture!==mt)&&(W!==it&&(i.activeTexture(it),W=it),i.bindTexture(F,mt||K[F]),gt.type=F,gt.texture=mt)}function We(){const F=H[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function v(){try{i.texSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function V(){try{i.texSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function ct(){try{i.texStorage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function dt(){try{i.texStorage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function nt(){try{i.texImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function st(){try{i.texImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function ft(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function Ft(F,mt){f[F]!==mt&&(i.pixelStorei(F,mt),f[F]=mt)}function _t(F){Pt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Pt.copy(F))}function pt(F){Lt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Lt.copy(F))}function Ot(F,mt){let it=c.get(mt);it===void 0&&(it=new WeakMap,c.set(mt,it));let gt=it.get(F);gt===void 0&&(gt=i.getUniformBlockIndex(mt,F.name),it.set(F,gt))}function zt(F,mt){const gt=c.get(mt).get(F);l.get(mt)!==gt&&(i.uniformBlockBinding(mt,gt,F.__bindingPointIndex),l.set(mt,gt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},W=null,H={},h={},u=new WeakMap,m=[],x=null,p=!1,g=null,w=null,A=null,M=null,S=null,b=null,T=null,_=new qt(0,0,0),E=0,R=!1,I=null,L=null,N=null,D=null,G=null,Pt.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:et,disable:ht,bindFramebuffer:Bt,drawBuffers:ut,useProgram:Gt,setBlending:Jt,setMaterial:ie,setFlipSided:Qt,setCullFace:be,setLineWidth:Be,setPolygonOffset:on,setScissorTest:we,activeTexture:Pe,bindTexture:O,unbindTexture:We,compressedTexImage2D:re,compressedTexImage3D:C,texImage2D:nt,texImage3D:st,pixelStorei:Ft,getParameter:ft,updateUBOMapping:Ot,uniformBlockBinding:zt,texStorage2D:ct,texStorage3D:dt,texSubImage2D:v,texSubImage3D:V,compressedTexSubImage2D:Y,compressedTexSubImage3D:tt,scissor:_t,viewport:pt,reset:Xt}}function nv(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,d=new WeakMap,f=new Set;let h;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,v){return m?new OffscreenCanvas(C,v):Lr("canvas")}function p(C,v,V){let Y=1;const tt=re(C);if((tt.width>V||tt.height>V)&&(Y=V/Math.max(tt.width,tt.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ct=Math.floor(Y*tt.width),dt=Math.floor(Y*tt.height);h===void 0&&(h=x(ct,dt));const nt=v?x(ct,dt):h;return nt.width=ct,nt.height=dt,nt.getContext("2d").drawImage(C,0,0,ct,dt),Ht("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+dt+")."),nt}else return"data"in C&&Ht("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function g(C){return C.generateMipmaps}function w(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,v,V,Y,tt,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;Y&&(dt=t.get("EXT_texture_norm16"),dt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=v;if(v===i.RED&&(V===i.FLOAT&&(nt=i.R32F),V===i.HALF_FLOAT&&(nt=i.R16F),V===i.UNSIGNED_BYTE&&(nt=i.R8),V===i.UNSIGNED_SHORT&&dt&&(nt=dt.R16_EXT),V===i.SHORT&&dt&&(nt=dt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.R8UI),V===i.UNSIGNED_SHORT&&(nt=i.R16UI),V===i.UNSIGNED_INT&&(nt=i.R32UI),V===i.BYTE&&(nt=i.R8I),V===i.SHORT&&(nt=i.R16I),V===i.INT&&(nt=i.R32I)),v===i.RG&&(V===i.FLOAT&&(nt=i.RG32F),V===i.HALF_FLOAT&&(nt=i.RG16F),V===i.UNSIGNED_BYTE&&(nt=i.RG8),V===i.UNSIGNED_SHORT&&dt&&(nt=dt.RG16_EXT),V===i.SHORT&&dt&&(nt=dt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RG8UI),V===i.UNSIGNED_SHORT&&(nt=i.RG16UI),V===i.UNSIGNED_INT&&(nt=i.RG32UI),V===i.BYTE&&(nt=i.RG8I),V===i.SHORT&&(nt=i.RG16I),V===i.INT&&(nt=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),V===i.UNSIGNED_INT&&(nt=i.RGB32UI),V===i.BYTE&&(nt=i.RGB8I),V===i.SHORT&&(nt=i.RGB16I),V===i.INT&&(nt=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),V===i.UNSIGNED_INT&&(nt=i.RGBA32UI),V===i.BYTE&&(nt=i.RGBA8I),V===i.SHORT&&(nt=i.RGBA16I),V===i.INT&&(nt=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_SHORT&&dt&&(nt=dt.RGB16_EXT),V===i.SHORT&&dt&&(nt=dt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),v===i.RGBA){const st=ct?Pr:jt.getTransfer(tt);V===i.FLOAT&&(nt=i.RGBA32F),V===i.HALF_FLOAT&&(nt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(nt=st===le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&dt&&(nt=dt.RGBA16_EXT),V===i.SHORT&&dt&&(nt=dt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function S(C,v){let V;return C?v===null||v===Zn||v===va?V=i.DEPTH24_STENCIL8:v===In?V=i.DEPTH32F_STENCIL8:v===_a&&(V=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zn||v===va?V=i.DEPTH_COMPONENT24:v===In?V=i.DEPTH_COMPONENT32F:v===_a&&(V=i.DEPTH_COMPONENT16),V}function b(C,v){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==Ze?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function T(C){const v=C.target;v.removeEventListener("dispose",T),E(v),v.isVideoTexture&&d.delete(v),v.isHTMLTexture&&f.delete(v)}function _(C){const v=C.target;v.removeEventListener("dispose",_),I(v)}function E(C){const v=n.get(C);if(v.__webglInit===void 0)return;const V=C.source,Y=u.get(V);if(Y){const tt=Y[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&R(C),Object.keys(Y).length===0&&u.delete(V)}n.remove(C)}function R(C){const v=n.get(C);i.deleteTexture(v.__webglTexture);const V=C.source,Y=u.get(V);delete Y[v.__cacheKey],r.memory.textures--}function I(C){const v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let tt=0;tt<v.__webglFramebuffer[Y].length;tt++)i.deleteFramebuffer(v.__webglFramebuffer[Y][tt]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const V=C.textures;for(let Y=0,tt=V.length;Y<tt;Y++){const ct=n.get(V[Y]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(V[Y])}n.remove(C)}let L=0;function N(){L=0}function D(){return L}function G(C){L=C}function Q(){const C=L;return C>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function $(C){const v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function z(C,v){const V=n.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const Y=C.image;if(Y===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,C,v);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function k(C,v){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ht(V,C,v);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function W(C,v){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ht(V,C,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function H(C,v){const V=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){Bt(V,C,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}const ot={[Qo]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},lt={[Ve]:i.NEAREST,[Qf]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Pt={[np]:i.NEVER,[op]:i.ALWAYS,[ip]:i.LESS,[fc]:i.LEQUAL,[sp]:i.EQUAL,[pc]:i.GEQUAL,[ap]:i.GREATER,[rp]:i.NOTEQUAL};function Lt(C,v){if(v.type===In&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ze||v.magFilter===to||v.magFilter===Oa||v.magFilter===Hi||v.minFilter===Ze||v.minFilter===to||v.minFilter===Oa||v.minFilter===Hi)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ot[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ot[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ot[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,lt[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,lt[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ve||v.minFilter!==Oa&&v.minFilter!==Hi||v.type===In&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Nt(C,v){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",T));const Y=v.source;let tt=u.get(Y);tt===void 0&&(tt={},u.set(Y,tt));const ct=$(v);if(ct!==C.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),tt[ct].usedTimes++;const dt=tt[C.__cacheKey];dt!==void 0&&(tt[C.__cacheKey].usedTimes--,dt.usedTimes===0&&R(v)),C.__cacheKey=ct,C.__webglTexture=tt[ct].texture}return V}function K(C,v,V){return Math.floor(Math.floor(C/V)/v)}function et(C,v,V,Y){const ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,Y,v.data);else{ct.sort((Ft,_t)=>Ft.start-_t.start);let dt=0;for(let Ft=1;Ft<ct.length;Ft++){const _t=ct[dt],pt=ct[Ft],Ot=_t.start+_t.count,zt=K(pt.start,v.width,4),Xt=K(_t.start,v.width,4);pt.start<=Ot+1&&zt===Xt&&K(pt.start+pt.count-1,v.width,4)===zt?_t.count=Math.max(_t.count,pt.start+pt.count-_t.start):(++dt,ct[dt]=pt)}ct.length=dt+1;const nt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ft=0,_t=ct.length;Ft<_t;Ft++){const pt=ct[Ft],Ot=Math.floor(pt.start/4),zt=Math.ceil(pt.count/4),Xt=Ot%v.width,F=Math.floor(Ot/v.width),mt=zt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Xt,F,mt,it,V,Y,v.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function ht(C,v,V){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);const tt=Nt(C,v),ct=v.source;e.bindTexture(Y,C.__webglTexture,i.TEXTURE0+V);const dt=n.get(ct);if(ct.version!==dt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const it=jt.getPrimaries(jt.workingColorSpace),gt=v.colorSpace===vi?null:jt.getPrimaries(v.colorSpace),St=v.colorSpace===vi||it===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let st=p(v.image,!1,s.maxTextureSize);st=We(v,st);const ft=a.convert(v.format,v.colorSpace),Ft=a.convert(v.type);let _t=M(v.internalFormat,ft,Ft,v.normalized,v.colorSpace,v.isVideoTexture);Lt(Y,v);let pt;const Ot=v.mipmaps,zt=v.isVideoTexture!==!0,Xt=dt.__version===void 0||tt===!0,F=ct.dataReady,mt=b(v,st);if(v.isDepthTexture)_t=S(v.format===Vi,v.type),Xt&&(zt?e.texStorage2D(i.TEXTURE_2D,1,_t,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,_t,st.width,st.height,0,ft,Ft,null));else if(v.isDataTexture)if(Ot.length>0){zt&&Xt&&e.texStorage2D(i.TEXTURE_2D,mt,_t,Ot[0].width,Ot[0].height);for(let it=0,gt=Ot.length;it<gt;it++)pt=Ot[it],zt?F&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,pt.width,pt.height,ft,Ft,pt.data):e.texImage2D(i.TEXTURE_2D,it,_t,pt.width,pt.height,0,ft,Ft,pt.data);v.generateMipmaps=!1}else zt?(Xt&&e.texStorage2D(i.TEXTURE_2D,mt,_t,st.width,st.height),F&&et(v,st,ft,Ft)):e.texImage2D(i.TEXTURE_2D,0,_t,st.width,st.height,0,ft,Ft,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){zt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,_t,Ot[0].width,Ot[0].height,st.depth);for(let it=0,gt=Ot.length;it<gt;it++)if(pt=Ot[it],v.format!==Un)if(ft!==null)if(zt){if(F)if(v.layerUpdates.size>0){const St=Fh(pt.width,pt.height,v.format,v.type);for(const rt of v.layerUpdates){const kt=pt.data.subarray(rt*St/pt.data.BYTES_PER_ELEMENT,(rt+1)*St/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,rt,pt.width,pt.height,1,ft,kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,st.depth,ft,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,_t,pt.width,pt.height,st.depth,0,pt.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,st.depth,ft,Ft,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,_t,pt.width,pt.height,st.depth,0,ft,Ft,pt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{zt&&Xt&&e.texStorage2D(i.TEXTURE_2D,mt,_t,Ot[0].width,Ot[0].height);for(let it=0,gt=Ot.length;it<gt;it++)pt=Ot[it],v.format!==Un?ft!==null?zt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,_t,pt.width,pt.height,0,pt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?F&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,pt.width,pt.height,ft,Ft,pt.data):e.texImage2D(i.TEXTURE_2D,it,_t,pt.width,pt.height,0,ft,Ft,pt.data)}else if(v.isDataArrayTexture)if(zt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,_t,st.width,st.height,st.depth),F)if(v.layerUpdates.size>0){const it=Fh(st.width,st.height,v.format,v.type);for(const gt of v.layerUpdates){const St=st.data.subarray(gt*it/st.data.BYTES_PER_ELEMENT,(gt+1)*it/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,st.width,st.height,1,ft,Ft,St)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,Ft,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,st.width,st.height,st.depth,0,ft,Ft,st.data);else if(v.isData3DTexture)zt?(Xt&&e.texStorage3D(i.TEXTURE_3D,mt,_t,st.width,st.height,st.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,Ft,st.data)):e.texImage3D(i.TEXTURE_3D,0,_t,st.width,st.height,st.depth,0,ft,Ft,st.data);else if(v.isFramebufferTexture){if(Xt)if(zt)e.texStorage2D(i.TEXTURE_2D,mt,_t,st.width,st.height);else{let it=st.width,gt=st.height;for(let St=0;St<mt;St++)e.texImage2D(i.TEXTURE_2D,St,_t,it,gt,0,ft,Ft,null),it>>=1,gt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),st.parentNode!==it){it.appendChild(st),f.add(v),it.onpaint=gt=>{const St=gt.changedElements;for(const rt of f)St.includes(rt.image)&&(rt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{const St=i.RGBA,rt=i.RGBA,kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,St,rt,kt,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(zt&&Xt){const it=re(Ot[0]);e.texStorage2D(i.TEXTURE_2D,mt,_t,it.width,it.height)}for(let it=0,gt=Ot.length;it<gt;it++)pt=Ot[it],zt?F&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft,Ft,pt):e.texImage2D(i.TEXTURE_2D,it,_t,ft,Ft,pt);v.generateMipmaps=!1}else if(zt){if(Xt){const it=re(st);e.texStorage2D(i.TEXTURE_2D,mt,_t,it.width,it.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ft,st)}else e.texImage2D(i.TEXTURE_2D,0,_t,ft,Ft,st);g(v)&&w(Y),dt.__version=ct.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Bt(C,v,V){if(v.image.length!==6)return;const Y=Nt(C,v),tt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const ct=n.get(tt);if(tt.version!==ct.__version||Y===!0){e.activeTexture(i.TEXTURE0+V);const dt=jt.getPrimaries(jt.workingColorSpace),nt=v.colorSpace===vi?null:jt.getPrimaries(v.colorSpace),st=v.colorSpace===vi||dt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const ft=v.isCompressedTexture||v.image[0].isCompressedTexture,Ft=v.image[0]&&v.image[0].isDataTexture,_t=[];for(let rt=0;rt<6;rt++)!ft&&!Ft?_t[rt]=p(v.image[rt],!0,s.maxCubemapSize):_t[rt]=Ft?v.image[rt].image:v.image[rt],_t[rt]=We(v,_t[rt]);const pt=_t[0],Ot=a.convert(v.format,v.colorSpace),zt=a.convert(v.type),Xt=M(v.internalFormat,Ot,zt,v.normalized,v.colorSpace),F=v.isVideoTexture!==!0,mt=ct.__version===void 0||Y===!0,it=tt.dataReady;let gt=b(v,pt);Lt(i.TEXTURE_CUBE_MAP,v);let St;if(ft){F&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Xt,pt.width,pt.height);for(let rt=0;rt<6;rt++){St=_t[rt].mipmaps;for(let kt=0;kt<St.length;kt++){const Dt=St[kt];v.format!==Un?Ot!==null?F?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt,0,0,Dt.width,Dt.height,Ot,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt,Xt,Dt.width,Dt.height,0,Dt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt,0,0,Dt.width,Dt.height,Ot,zt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt,Xt,Dt.width,Dt.height,0,Ot,zt,Dt.data)}}}else{if(St=v.mipmaps,F&&mt){St.length>0&&gt++;const rt=re(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Xt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Ft){F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,_t[rt].width,_t[rt].height,Ot,zt,_t[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Xt,_t[rt].width,_t[rt].height,0,Ot,zt,_t[rt].data);for(let kt=0;kt<St.length;kt++){const ge=St[kt].image[rt].image;F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt+1,0,0,ge.width,ge.height,Ot,zt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt+1,Xt,ge.width,ge.height,0,Ot,zt,ge.data)}}else{F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ot,zt,_t[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Xt,Ot,zt,_t[rt]);for(let kt=0;kt<St.length;kt++){const Dt=St[kt];F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt+1,0,0,Ot,zt,Dt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt+1,Xt,Ot,zt,Dt.image[rt])}}}g(v)&&w(i.TEXTURE_CUBE_MAP),ct.__version=tt.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ut(C,v,V,Y,tt,ct){const dt=a.convert(V.format,V.colorSpace),nt=a.convert(V.type),st=M(V.internalFormat,dt,nt,V.normalized,V.colorSpace),ft=n.get(v),Ft=n.get(V);if(Ft.__renderTarget=v,!ft.__hasExternalTextures){const _t=Math.max(1,v.width>>ct),pt=Math.max(1,v.height>>ct);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,st,_t,pt,v.depth,0,dt,nt,null):e.texImage2D(tt,ct,st,_t,pt,0,dt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Pe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,tt,Ft.__webglTexture,0,we(v)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,tt,Ft.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(C,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){const Y=v.depthTexture,tt=Y&&Y.isDepthTexture?Y.type:null,ct=S(v.stencilBuffer,tt),dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(v),ct,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(v),ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ct,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,C)}else{const Y=v.textures;for(let tt=0;tt<Y.length;tt++){const ct=Y[tt],dt=a.convert(ct.format,ct.colorSpace),nt=a.convert(ct.type),st=M(ct.internalFormat,dt,nt,ct.normalized,ct.colorSpace);Pe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(v),st,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(v),st,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,st,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(C,v,V){const Y=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=n.get(v.depthTexture);if(tt.__renderTarget=v,(!tt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,v.depthTexture.addEventListener("dispose",T)),tt.__webglTexture===void 0){tt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,v.depthTexture);const ft=a.convert(v.depthTexture.format),Ft=a.convert(v.depthTexture.type);let _t;v.depthTexture.format===ri?_t=i.DEPTH_COMPONENT24:v.depthTexture.format===Vi&&(_t=i.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,_t,v.width,v.height,0,ft,Ft,null)}}else z(v.depthTexture,0);const ct=tt.__webglTexture,dt=we(v),nt=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,st=v.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ri)Pe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,nt,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,st,nt,ct,0);else if(v.depthTexture.format===Vi)Pe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,nt,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,st,nt,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(C){const v=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){const tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",tt)};Y.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=Y}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let Y=0;Y<6;Y++)Me(v.__webglFramebuffer[Y],C,Y);else{const Y=C.texture.mipmaps;Y&&Y.length>0?Me(v.__webglFramebuffer[0],C,0):Me(v.__webglFramebuffer,C,0)}else if(V){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),Gt(v.__webglDepthbuffer[Y],C,!1);else{const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Gt(v.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(C,v,V){const Y=n.get(C);v!==void 0&&ut(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Wt(C)}function ie(C){const v=C.texture,V=n.get(C),Y=n.get(v);C.addEventListener("dispose",_);const tt=C.textures,ct=C.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,r.memory.textures++),ct){V.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[nt]=[];for(let st=0;st<v.mipmaps.length;st++)V.__webglFramebuffer[nt][st]=i.createFramebuffer()}else V.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let nt=0;nt<v.mipmaps.length;nt++)V.__webglFramebuffer[nt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(dt)for(let nt=0,st=tt.length;nt<st;nt++){const ft=n.get(tt[nt]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Pe(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let nt=0;nt<tt.length;nt++){const st=tt[nt];V.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[nt]);const ft=a.convert(st.format,st.colorSpace),Ft=a.convert(st.type),_t=M(st.internalFormat,ft,Ft,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),pt=we(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,_t,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,V.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,v);for(let nt=0;nt<6;nt++)if(v.mipmaps&&v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)ut(V.__webglFramebuffer[nt][st],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else ut(V.__webglFramebuffer[nt],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(v)&&w(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let nt=0,st=tt.length;nt<st;nt++){const ft=tt[nt],Ft=n.get(ft);let _t=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Ft.__webglTexture),Lt(_t,ft),ut(V.__webglFramebuffer,C,ft,i.COLOR_ATTACHMENT0+nt,_t,0),g(ft)&&w(_t)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,Y.__webglTexture),Lt(nt,v),v.mipmaps&&v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)ut(V.__webglFramebuffer[st],C,v,i.COLOR_ATTACHMENT0,nt,st);else ut(V.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,nt,0);g(v)&&w(nt),e.unbindTexture()}C.depthBuffer&&Wt(C)}function Qt(C){const v=C.textures;for(let V=0,Y=v.length;V<Y;V++){const tt=v[V];if(g(tt)){const ct=A(C),dt=n.get(tt).__webglTexture;e.bindTexture(ct,dt),w(ct),e.unbindTexture()}}}const be=[],Be=[];function on(C){if(C.samples>0){if(Pe(C)===!1){const v=C.textures,V=C.width,Y=C.height;let tt=i.COLOR_BUFFER_BIT;const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(C),nt=v.length>1;if(nt)for(let ft=0;ft<v.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);const st=C.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<v.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);const Ft=n.get(v[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,tt,i.NEAREST),l===!0&&(be.length=0,Be.length=0,be.push(i.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(be.push(ct),Be.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Be)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let ft=0;ft<v.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);const Ft=n.get(v[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function we(C){return Math.min(s.maxSamples,C.samples)}function Pe(C){const v=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function O(C){const v=r.render.frame;d.get(C)!==v&&(d.set(C,v),C.update())}function We(C,v){const V=C.colorSpace,Y=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Cr&&V!==vi&&(jt.getTransfer(V)===le?(Y!==Un||tt!==dn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",V)),v}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=N,this.getTextureUnits=D,this.setTextureUnits=G,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Jt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Pe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function iv(i,t){function e(n,s=vi){let a;const r=jt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qu)return i.BYTE;if(n===ju)return i.SHORT;if(n===_a)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===Un)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===vr||n===Mr||n===yr||n===Sr)if(r===le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===vr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===vr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===tl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===al||n===rl||n===ol||n===ll||n===Ar||n===cl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===sl||n===al)return r===le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===rl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return a.COMPRESSED_R11_EAC;if(n===ll)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return a.COMPRESSED_RG11_EAC;if(n===cl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===Ml||n===yl||n===Sl||n===bl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===hl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===wl||n===Tl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===El)return r===le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Rl||n===Rr||n===Cl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Al)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===va?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`;class rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new dd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new rn({vertexShader:sv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ov extends Ri{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,f=null,h=null,u=null,m=null;const x=typeof XRWebGLBinding<"u",p=new rv,g={},w=e.getContextAttributes();let A=null,M=null;const S=[],b=[],T=new Ut;let _=null,E=null;const R=new xn;R.viewport=new Ee;const I=new xn;I.viewport=new Ee;const L=[R,I],N=new fm;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=S[K];return et===void 0&&(et=new oo,S[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=S[K];return et===void 0&&(et=new oo,S[K]=et),et.getGripSpace()},this.getHand=function(K){let et=S[K];return et===void 0&&(et=new oo,S[K]=et),et.getHandSpace()};function Q(K){const et=b.indexOf(K.inputSource);if(et===-1)return;const ht=S[et];ht!==void 0&&(ht.update(K.inputSource,K.frame,c||r),ht.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",z);for(let K=0;K<S.length;K++){const et=b[K];et!==null&&(b[K]=null,S[K].disconnect(et))}D=null,G=null,p.reset();for(const K in g)delete g[K];if(t.setRenderTarget(A),u=null,h=null,f=null,s=null,M=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(T.width,T.height,!1),E!==null){const K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",z),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Bt=null,ut=null;w.depth&&(ut=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=w.stencil?Vi:ri,Bt=w.stencil?va:Zn);const Gt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(Gt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new _n(h.textureWidth,h.textureHeight,{format:Un,type:dn,depthTexture:new Sa(h.textureWidth,h.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ht={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new _n(u.framebufferWidth,u.framebufferHeight,{format:Un,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(K){for(let et=0;et<K.removed.length;et++){const ht=K.removed[et],Bt=b.indexOf(ht);Bt>=0&&(b[Bt]=null,S[Bt].disconnect(ht))}for(let et=0;et<K.added.length;et++){const ht=K.added[et];let Bt=b.indexOf(ht);if(Bt===-1){for(let Gt=0;Gt<S.length;Gt++)if(Gt>=b.length){b.push(ht),Bt=Gt;break}else if(b[Gt]===null){b[Gt]=ht,Bt=Gt;break}if(Bt===-1)break}const ut=S[Bt];ut&&ut.connect(ht)}}const k=new B,W=new B;function H(K,et,ht){k.setFromMatrixPosition(et.matrixWorld),W.setFromMatrixPosition(ht.matrixWorld);const Bt=k.distanceTo(W),ut=et.projectionMatrix.elements,Gt=ht.projectionMatrix.elements,Me=ut[14]/(ut[10]-1),Wt=ut[14]/(ut[10]+1),Jt=(ut[9]+1)/ut[5],ie=(ut[9]-1)/ut[5],Qt=(ut[8]-1)/ut[0],be=(Gt[8]+1)/Gt[0],Be=Me*Qt,on=Me*be,we=Bt/(-Qt+be),Pe=we*-Qt;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Pe),K.translateZ(we),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ut[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const O=Me+we,We=Wt+we,re=Be-Pe,C=on+(Bt-Pe),v=Jt*Wt/We*O,V=ie*Wt/We*O;K.projectionMatrix.makePerspective(re,C,v,V,O,We),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ot(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let et=K.near,ht=K.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),N.near=I.near=R.near=et,N.far=I.far=R.far=ht,(D!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,G=N.far),N.layers.mask=K.layers.mask|6,R.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;const Bt=K.parent,ut=N.cameras;ot(N,Bt);for(let Gt=0;Gt<ut.length;Gt++)ot(ut[Gt],Bt);ut.length===2?H(N,R,I):N.projectionMatrix.copy(R.projectionMatrix),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),lt(K,N,Bt)};function lt(K,et,ht){ht===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(ht.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ya*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(K){return g[K]};let Pt=null;function Lt(K,et){if(d=et.getViewerPose(c||r),m=et,d!==null){const ht=d.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Bt=!1;ht.length!==N.cameras.length&&(N.cameras.length=0,Bt=!0);for(let Wt=0;Wt<ht.length;Wt++){const Jt=ht[Wt];let ie=null;if(u!==null)ie=u.getViewport(Jt);else{const be=f.getViewSubImage(h,Jt);ie=be.viewport,Wt===0&&(t.setRenderTargetTextures(M,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(M))}let Qt=L[Wt];Qt===void 0&&(Qt=new xn,Qt.layers.enable(Wt),Qt.viewport=new Ee,L[Wt]=Qt),Qt.matrix.fromArray(Jt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Jt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ie.x,ie.y,ie.width,ie.height),Wt===0&&(N.matrix.copy(Qt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Bt===!0&&N.cameras.push(Qt)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const Wt=f.getDepthInformation(ht[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,s.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Wt=0;Wt<ht.length;Wt++){const Jt=ht[Wt].camera;if(Jt){let ie=g[Jt];ie||(ie=new dd,g[Jt]=ie);const Qt=f.getCameraImage(Jt);ie.sourceTexture=Qt}}}}for(let ht=0;ht<S.length;ht++){const Bt=b[ht],ut=S[ht];Bt!==null&&ut!==void 0&&ut.update(Bt,et,c||r)}Pt&&Pt(K,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}const Nt=new gd;Nt.setAnimationLoop(Lt),this.setAnimationLoop=function(K){Pt=K},this.dispose=function(){}}}const lv=new he,bd=new Vt;bd.set(-1,0,0,0,1,0,0,0,1);function cv(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,fd(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,A,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(p,g):g.isMeshLambertMaterial?(a(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(p,g),f(p,g)):g.isMeshPhongMaterial?(a(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(p,g),h(p,g),g.isMeshPhysicalMaterial&&u(p,g,M)):g.isMeshMatcapMaterial?(a(p,g),m(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),x(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,w,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===fn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===fn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const w=t.get(g),A=w.envMap,M=w.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=A*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const w=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hv(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const b=S.program;n.uniformBlockBinding(M,b)}function c(M,S){let b=s[M.id];b===void 0&&(p(M),b=d(M),s[M.id]=b,M.addEventListener("dispose",w));const T=S.program;n.updateUBOMapping(M,T);const _=t.render.frame;a[M.id]!==_&&(h(M),a[M.id]=_)}function d(M){const S=f();M.__bindingPointIndex=S;const b=i.createBuffer(),T=M.__size,_=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function f(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const S=s[M.id],b=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,E=b.length;_<E;_++){const R=b[_];if(Array.isArray(R))for(let I=0,L=R.length;I<L;I++)u(R[I],_,I,T);else u(R,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,S,b,T){if(x(M,S,b,T)===!0){const _=M.__offset,E=M.value;if(Array.isArray(E)){let R=0;for(let I=0;I<E.length;I++){const L=E[I],N=g(L);m(L,M.__data,R),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(E,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}function m(M,S,b){typeof M=="number"||typeof M=="boolean"?S[0]=M:M.isMatrix3?(S[0]=M.elements[0],S[1]=M.elements[1],S[2]=M.elements[2],S[3]=0,S[4]=M.elements[3],S[5]=M.elements[4],S[6]=M.elements[5],S[7]=0,S[8]=M.elements[6],S[9]=M.elements[7],S[10]=M.elements[8],S[11]=0):ArrayBuffer.isView(M)?S.set(new M.constructor(M.buffer,M.byteOffset,S.length)):M.toArray(S,b)}function x(M,S,b,T){const _=M.value,E=S+"_"+b;if(T[E]===void 0)return typeof _=="number"||typeof _=="boolean"?T[E]=_:ArrayBuffer.isView(_)?T[E]=_.slice():T[E]=_.clone(),!0;{const R=T[E];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return T[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(M){const S=M.uniforms;let b=0;const T=16;for(let E=0,R=S.length;E<R;E++){const I=Array.isArray(S[E])?S[E]:[S[E]];for(let L=0,N=I.length;L<N;L++){const D=I[L],G=Array.isArray(D.value)?D.value:[D.value];for(let Q=0,$=G.length;Q<$;Q++){const z=G[Q],k=g(z),W=b%T,H=W%k.boundary,ot=W+H;b+=H,ot!==0&&T-ot<k.storage&&(b+=T-ot),D.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=k.storage}}}const _=b%T;return _>0&&(b+=T-_),M.__size=b,M.__cache={},this}function g(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",M),S}function w(M){const S=M.target;S.removeEventListener("dispose",w);const b=r.indexOf(S.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function A(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:l,update:c,dispose:A}}const uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bn=null;function dv(){return Bn===null&&(Bn=new cd(uv,16,16,Ji,Nn),Bn.name="DFG_LUT",Bn.minFilter=Ze,Bn.magFilter=Ze,Bn.wrapS=ei,Bn.wrapT=ei,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}class fv{constructor(t={}){const{canvas:e=hp(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const x=u,p=new Set([dc,uc,hc]),g=new Set([dn,Zn,_a,va,oc,lc]),w=new Uint32Array(4),A=new Int32Array(4),M=new B;let S=null,b=null;const T=[],_=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,L=null,N=null,D=null,G=null;this._outputColorSpace=sn;let Q=0,$=0,z=null,k=-1,W=null;const H=new Ee,ot=new Ee;let lt=null;const Pt=new qt(0);let Lt=0,Nt=e.width,K=e.height,et=1,ht=null,Bt=null;const ut=new Ee(0,0,Nt,K),Gt=new Ee(0,0,Nt,K);let Me=!1;const Wt=new vc;let Jt=!1,ie=!1;const Qt=new he,be=new B,Be=new Ee,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function Pe(){return z===null?et:1}let O=n;function We(y,U){return e.getContext(y,U)}let re,C,v,V,Y,tt,ct,dt,nt,st,ft,Ft,_t,pt,Ot,zt,Xt,F,mt,it,gt,St,rt;try{const y={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sc}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",An,!1),O===null){const U="webgl2";if(O=We(U,y),O===null)throw We(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(y){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",An,!1),ee("WebGLRenderer: "+y.message),y}function kt(){re=new dx(O),re.init(),gt=new iv(O,re),C=new nx(O,re,t,gt),v=new ev(O,re),C.reversedDepthBuffer&&h&&v.buffers.depth.setReversed(!0),N=O.createFramebuffer(),D=O.createFramebuffer(),G=O.createFramebuffer(),V=new mx(O),Y=new G_,tt=new nv(O,re,v,Y,C,gt,V),ct=new ux(R),dt=new xm(O),St=new tx(O,dt),nt=new fx(O,dt,V,St),st=new xx(O,nt,dt,St,V),F=new gx(O,C,tt),Ot=new ix(Y),ft=new z_(R,ct,re,C,St,Ot),Ft=new cv(R,Y),_t=new V_,pt=new Z_(re),Xt=new jg(R,ct,v,st,m,l),zt=new tv(R,st,C),rt=new hv(O,V,C,v),mt=new ex(O,re,V),it=new px(O,re,V),V.programs=ft.programs,R.capabilities=C,R.extensions=re,R.properties=Y,R.renderLists=_t,R.shadowMap=zt,R.state=v,R.info=V}x!==dn&&(E=new vx(x,e.width,e.height,o,s,a));const Dt=new ov(R,O);this.xr=Dt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const y=re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(y){y!==void 0&&(et=y,this.setSize(Nt,K,!1))},this.getSize=function(y){return y.set(Nt,K)},this.setSize=function(y,U,Z=!0){if(Dt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=y,K=U,e.width=Math.floor(y*et),e.height=Math.floor(U*et),Z===!0&&(e.style.width=y+"px",e.style.height=U+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Nt*et,K*et).floor()},this.setDrawingBufferSize=function(y,U,Z){Nt=y,K=U,et=Z,e.width=Math.floor(y*Z),e.height=Math.floor(U*Z),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(x===dn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(H)},this.getViewport=function(y){return y.copy(ut)},this.setViewport=function(y,U,Z,X){y.isVector4?ut.set(y.x,y.y,y.z,y.w):ut.set(y,U,Z,X),v.viewport(H.copy(ut).multiplyScalar(et).round())},this.getScissor=function(y){return y.copy(Gt)},this.setScissor=function(y,U,Z,X){y.isVector4?Gt.set(y.x,y.y,y.z,y.w):Gt.set(y,U,Z,X),v.scissor(ot.copy(Gt).multiplyScalar(et).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(y){v.setScissorTest(Me=y)},this.setOpaqueSort=function(y){ht=y},this.setTransparentSort=function(y){Bt=y},this.getClearColor=function(y){return y.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,Z=!0){let X=0;if(y){let q=!1;if(z!==null){const yt=z.texture.format;q=p.has(yt)}if(q){const yt=z.texture.type,Et=g.has(yt),Mt=Xt.getClearColor(),Tt=Xt.getClearAlpha(),It=Mt.r,Yt=Mt.g,Kt=Mt.b;Et?(w[0]=It,w[1]=Yt,w[2]=Kt,w[3]=Tt,O.clearBufferuiv(O.COLOR,0,w)):(A[0]=It,A[1]=Yt,A[2]=Kt,A[3]=Tt,O.clearBufferiv(O.COLOR,0,A))}else X|=O.COLOR_BUFFER_BIT}U&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),L=y},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",An,!1),Xt.dispose(),_t.dispose(),pt.dispose(),Y.dispose(),ct.dispose(),st.dispose(),St.dispose(),rt.dispose(),ft.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Yc),Dt.removeEventListener("sessionend",$c),Ci.stop()};function ge(y){y.preventDefault(),hh("WebGLRenderer: Context Lost."),I=!0}function se(){hh("WebGLRenderer: Context Restored."),I=!1;const y=V.autoReset,U=zt.enabled,Z=zt.autoUpdate,X=zt.needsUpdate,q=zt.type;kt(),V.autoReset=y,zt.enabled=U,zt.autoUpdate=Z,zt.needsUpdate=X,zt.type=q}function An(y){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Fn(y){const U=y.target;U.removeEventListener("dispose",Fn),vf(U)}function vf(y){Mf(y),Y.remove(y)}function Mf(y){const U=Y.get(y).programs;U!==void 0&&(U.forEach(function(Z){ft.releaseProgram(Z)}),y.isShaderMaterial&&ft.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,Z,X,q,yt){U===null&&(U=on);const Et=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=bf(y,U,Z,X,q);v.setMaterial(X,Et);let Tt=Z.index,It=1;if(X.wireframe===!0){if(Tt=nt.getWireframeAttribute(Z),Tt===void 0)return;It=2}const Yt=Z.drawRange,Kt=Z.attributes.position;let At=Yt.start*It,ae=(Yt.start+Yt.count)*It;yt!==null&&(At=Math.max(At,yt.start*It),ae=Math.min(ae,(yt.start+yt.count)*It)),Tt!==null?(At=Math.max(At,0),ae=Math.min(ae,Tt.count)):Kt!=null&&(At=Math.max(At,0),ae=Math.min(ae,Kt.count));const Le=ae-At;if(Le<0||Le===1/0)return;St.setup(q,X,Mt,Z,Tt);let ye,pe=mt;if(Tt!==null&&(ye=dt.get(Tt),pe=it,pe.setIndex(ye)),q.isMesh)X.wireframe===!0?(v.setLineWidth(X.wireframeLinewidth*Pe()),pe.setMode(O.LINES)):pe.setMode(O.TRIANGLES);else if(q.isLine){let Xe=X.linewidth;Xe===void 0&&(Xe=1),v.setLineWidth(Xe*Pe()),q.isLineSegments?pe.setMode(O.LINES):q.isLineLoop?pe.setMode(O.LINE_LOOP):pe.setMode(O.LINE_STRIP)}else q.isPoints?pe.setMode(O.POINTS):q.isSprite&&pe.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(re.get("WEBGL_multi_draw"))pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Xe=q._multiDrawStarts,bt=q._multiDrawCounts,je=q._multiDrawCount,te=Tt?dt.get(Tt).bytesPerElement:1,yn=Y.get(X).currentProgram.getUniforms();for(let On=0;On<je;On++)yn.setValue(O,"_gl_DrawID",On),pe.render(Xe[On]/te,bt[On])}else if(q.isInstancedMesh)pe.renderInstances(At,Le,q.count);else if(Z.isInstancedBufferGeometry){const Xe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,bt=Math.min(Z.instanceCount,Xe);pe.renderInstances(At,Le,bt)}else pe.render(At,Le)};function qc(y,U,Z,X){L!==null&&y.isNodeMaterial&&L.setObject(X,y),Jt===!0&&Ot.setState(y,Z,!1),y.transparent===!0&&y.side===Wn&&y.forceSinglePass===!1?(y.side=fn,y.needsUpdate=!0,Fa(y,U,X),y.side=Zi,y.needsUpdate=!0,Fa(y,U,X),y.side=Wn):Fa(y,U,X)}this.compile=function(y,U,Z=null){Z===null&&(Z=y),L!==null&&L.renderStart(y,U,Z),b=pt.get(Z),b.init(U),_.push(b),Z.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),y!==Z&&y.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),ie=this.localClippingEnabled,Jt=Ot.init(this.clippingPlanes,ie),Jt===!0&&Ot.setGlobalState(this.clippingPlanes,U),L!==null&&zt.render(b.state.shadowsArray,Z,U);const X=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const yt=q.material;if(yt)if(Array.isArray(yt))for(let Et=0;Et<yt.length;Et++){const Mt=yt[Et];qc(Mt,Z,U,q),X.add(Mt)}else qc(yt,Z,U,q),X.add(yt)}),b=_.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(y,U,Z=null){const X=this.compile(y,U,Z);return new Promise(q=>{function yt(){if(X.forEach(function(Et){const Tt=Y.get(Et).currentProgram;(Tt===void 0||Tt.isReady())&&X.delete(Et)}),X.size===0){q(y);return}setTimeout(yt,10)}re.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Kr=null;function yf(y){Kr&&Kr(y)}function Yc(){Ci.stop()}function $c(){Ci.start()}const Ci=new gd;Ci.setAnimationLoop(yf),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(y){Kr=y,Dt.setAnimationLoop(y),y===null?Ci.stop():Ci.start()},Dt.addEventListener("sessionstart",Yc),Dt.addEventListener("sessionend",$c),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(y,U);const Z=Dt.enabled===!0&&Dt.isPresenting===!0,X=E!==null&&(z===null||Z)&&E.begin(R,z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(U),U=Dt.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,U,z),b=pt.get(y,_.length),b.init(U),b.state.textureUnits=tt.getTextureUnits(),_.push(b),Qt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Wt.setFromProjectionMatrix(Qt,Xn,U.reversedDepth),ie=this.localClippingEnabled,Jt=Ot.init(this.clippingPlanes,ie),S=_t.get(y,T.length),S.init(),T.push(S),Dt.enabled===!0&&Dt.isPresenting===!0){const Et=R.xr.getDepthSensingMesh();Et!==null&&Jr(Et,U,-1/0,R.sortObjects)}Jr(y,U,0,R.sortObjects),S.finish(),L!==null&&L.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(ht,Bt),we=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,we&&Xt.addToRenderList(S,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Jt===!0&&Ot.beginShadows();const q=b.state.shadowsArray;if(zt.render(q,y,U),Jt===!0&&Ot.endShadows(),(X&&E.hasRenderPass())===!1){const Et=S.opaque,Mt=S.transmissive;if(b.setupLights(),U.isArrayCamera){const Tt=U.cameras;if(Mt.length>0)for(let It=0,Yt=Tt.length;It<Yt;It++){const Kt=Tt[It];Kc(Et,Mt,y,Kt)}we&&Xt.render(y);for(let It=0,Yt=Tt.length;It<Yt;It++){const Kt=Tt[It];Zc(S,y,Kt,Kt.viewport)}}else Mt.length>0&&Kc(Et,Mt,y,U),we&&Xt.render(y),Zc(S,y,U)}z!==null&&$===0&&(tt.updateMultisampleRenderTarget(z),tt.updateRenderTargetMipmap(z)),X&&E.end(R),y.isScene===!0&&y.onAfterRender(R,y,U),St.resetDefaultState(),k=-1,W=null,_.pop(),_.length>0?(b=_[_.length-1],tt.setTextureUnits(b.state.textureUnits),Jt===!0&&Ot.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,T.pop(),T.length>0?S=T[T.length-1]:S=null,L!==null&&L.renderEnd()};function Jr(y,U,Z,X){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLightProbeGrid)b.pushLightProbeGrid(y);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Wt)){X&&Be.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Qt);const Et=st.update(y),Mt=y.material;Mt.visible&&S.push(y,Et,Mt,Z,Be.z,null,U)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Wt))){const Et=st.update(y),Mt=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Be.copy(y.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Be.copy(Et.boundingSphere.center)),Be.applyMatrix4(y.matrixWorld).applyMatrix4(Qt)),Array.isArray(Mt)){const Tt=Et.groups;for(let It=0,Yt=Tt.length;It<Yt;It++){const Kt=Tt[It],At=Mt[Kt.materialIndex];At&&At.visible&&S.push(y,Et,At,Z,Be.z,Kt,U)}}else Mt.visible&&S.push(y,Et,Mt,Z,Be.z,null,U)}}const yt=y.children;for(let Et=0,Mt=yt.length;Et<Mt;Et++)Jr(yt[Et],U,Z,X)}function Zc(y,U,Z,X){const{opaque:q,transmissive:yt,transparent:Et}=y;b.setupLightsView(Z),Jt===!0&&Ot.setGlobalState(R.clippingPlanes,Z),X&&v.viewport(H.copy(X)),q.length>0&&Na(q,U,Z),yt.length>0&&Na(yt,U,Z),Et.length>0&&Na(Et,U,Z),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Kc(y,U,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){const At=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new _n(1,1,{generateMipmaps:!0,type:At?Nn:dn,minFilter:Hi,samples:Math.max(4,C.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}const yt=b.state.transmissionRenderTarget[X.id],Et=X.viewport||H;yt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);const Mt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Pt),Lt=R.getClearAlpha(),Lt<1&&R.setClearColor(16777215,.5),R.clear(),we&&Xt.render(Z);const Yt=R.toneMapping;R.toneMapping=Yn;const Kt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Jt===!0&&Ot.setGlobalState(R.clippingPlanes,X),Na(y,Z,X),tt.updateMultisampleRenderTarget(yt),tt.updateRenderTargetMipmap(yt),re.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let ae=0,Le=U.length;ae<Le;ae++){const ye=U[ae],{object:pe,geometry:Xe,material:bt,group:je}=ye;if(bt.side===Wn&&pe.layers.test(X.layers)){const te=bt.side;bt.side=fn,bt.needsUpdate=!0,Jc(pe,Z,X,Xe,bt,je),bt.side=te,bt.needsUpdate=!0,At=!0}}At===!0&&(tt.updateMultisampleRenderTarget(yt),tt.updateRenderTargetMipmap(yt))}R.setRenderTarget(Mt,Tt,It),R.setClearColor(Pt,Lt),Kt!==void 0&&(X.viewport=Kt),R.toneMapping=Yt}function Na(y,U,Z){const X=U.isScene===!0?U.overrideMaterial:null;for(let q=0,yt=y.length;q<yt;q++){const Et=y[q],{object:Mt,geometry:Tt,group:It}=Et;let Yt=Et.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),Mt.layers.test(Z.layers)&&Jc(Mt,U,Z,Tt,Yt,It)}}function Jc(y,U,Z,X,q,yt){L!==null&&q.isNodeMaterial&&L.setObject(y,q),y.onBeforeRender(R,U,Z,X,q,yt),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(R,U,Z,X,y,yt),q.transparent===!0&&q.side===Wn&&q.forceSinglePass===!1?(q.side=fn,q.needsUpdate=!0,R.renderBufferDirect(Z,U,X,q,y,yt),q.side=Zi,q.needsUpdate=!0,R.renderBufferDirect(Z,U,X,q,y,yt),q.side=Wn):R.renderBufferDirect(Z,U,X,q,y,yt),y.onAfterRender(R,U,Z,X,q,yt)}function Fa(y,U,Z){U.isScene!==!0&&(U=on);const X=Y.get(y),q=b.state.lights,yt=b.state.shadowsArray,Et=q.state.version,Mt=ft.getParameters(y,q.state,yt,U,Z,b.state.lightProbeGridArray),Tt=ft.getProgramCacheKey(Mt);let It=X.programs;X.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;const Yt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;X.envMap=ct.get(y.envMap||X.environment,Yt),X.envMapRotation=X.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",Fn),It=new Map,X.programs=It);let Kt=It.get(Tt);if(Kt!==void 0){if(X.currentProgram===Kt&&X.lightsStateVersion===Et)return jc(y,Mt),Kt}else Mt.uniforms=ft.getUniforms(y),L!==null&&y.isNodeMaterial&&L.build(y,Z,Mt),y.onBeforeCompile(Mt,R),Kt=ft.acquireProgram(Mt,Tt),It.set(Tt,Kt),X.uniforms=Mt.uniforms;const At=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=Ot.uniform),jc(y,Mt),X.needsLights=wf(y),X.lightsStateVersion=Et,X.needsLights&&(At.ambientLightColor.value=q.state.ambient,At.lightProbe.value=q.state.probe,At.sunLights.value=q.state.sun,At.sunLightShadows.value=q.state.sunShadow,At.directionalLights.value=q.state.directional,At.directionalLightShadows.value=q.state.directionalShadow,At.spotLights.value=q.state.spot,At.spotLightShadows.value=q.state.spotShadow,At.rectAreaLights.value=q.state.rectArea,At.ltc_1.value=q.state.rectAreaLTC1,At.ltc_2.value=q.state.rectAreaLTC2,At.pointLights.value=q.state.point,At.pointLightShadows.value=q.state.pointShadow,At.hemisphereLights.value=q.state.hemi,At.sunShadowMatrix.value=q.state.sunShadowMatrix,At.sunShadowCascade.value=q.state.sunShadowCascade,At.directionalShadowMatrix.value=q.state.directionalShadowMatrix,At.spotLightMatrix.value=q.state.spotLightMatrix,At.spotLightMap.value=q.state.spotLightMap,At.pointShadowMatrix.value=q.state.pointShadowMatrix),X.lightProbeGrid=b.state.lightProbeGridArray.length>0,X.currentProgram=Kt,X.uniformsList=null,Kt}function Qc(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=br.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function jc(y,U){const Z=Y.get(y);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Sf(y,U){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;M.setFromMatrixPosition(U.matrixWorld);for(let Z=0,X=y.length;Z<X;Z++){const q=y[Z];if(q.texture!==null&&q.boundingBox.containsPoint(M))return q}return null}function bf(y,U,Z,X,q){U.isScene!==!0&&(U=on),tt.resetTextureUnits();const yt=U.fog,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,Mt=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:jt.workingColorSpace,Tt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,It=ct.get(X.envMap||Et,Tt),Yt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Kt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!Z.morphAttributes.position,ae=!!Z.morphAttributes.normal,Le=!!Z.morphAttributes.color;let ye=Yn;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ye=R.toneMapping);const pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Xe=pe!==void 0?pe.length:0,bt=Y.get(X),je=b.state.lights;if(Jt===!0&&(ie===!0||y!==W)){const xe=y===W&&X.id===k;Ot.setState(X,y,xe)}let te=!1;X.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==je.state.version||bt.outputColorSpace!==Mt||q.isBatchedMesh&&bt.batching===!1||!q.isBatchedMesh&&bt.batching===!0||q.isBatchedMesh&&bt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&bt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&bt.instancing===!1||!q.isInstancedMesh&&bt.instancing===!0||q.isSkinnedMesh&&bt.skinning===!1||!q.isSkinnedMesh&&bt.skinning===!0||q.isInstancedMesh&&bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&bt.instancingMorph===!1&&q.morphTexture!==null||bt.envMap!==It||X.fog===!0&&bt.fog!==yt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Ot.numPlanes||bt.numIntersection!==Ot.numIntersection)||bt.vertexAlphas!==Yt||bt.vertexTangents!==Kt||bt.morphTargets!==At||bt.morphNormals!==ae||bt.morphColors!==Le||bt.toneMapping!==ye||bt.morphTargetsCount!==Xe||!!bt.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(te=!0):(te=!0,bt.__version=X.version);let yn=bt.currentProgram;te===!0&&(yn=Fa(X,U,q),L&&X.isNodeMaterial&&L.onUpdateProgram(X,yn,bt));let On=!1,li=!1,ss=!1;const ue=yn.getUniforms(),Re=bt.uniforms;if(v.useProgram(yn.program)&&(On=!0,li=!0,ss=!0),X.id!==k&&(k=X.id,li=!0),bt.needsLights){const xe=Sf(b.state.lightProbeGridArray,q);bt.lightProbeGrid!==xe&&(bt.lightProbeGrid=xe,li=!0)}if(On||W!==y){v.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ue.setValue(O,"projectionMatrix",y.projectionMatrix),ue.setValue(O,"viewMatrix",y.matrixWorldInverse);const hi=ue.map.cameraPosition;hi!==void 0&&hi.setValue(O,be.setFromMatrixPosition(y.matrixWorld)),C.logarithmicDepthBuffer&&ue.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ue.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),W!==y&&(W=y,li=!0,ss=!0)}if(bt.needsLights&&(je.state.sunShadowMap.length>0&&ue.setValue(O,"sunShadowMap",je.state.sunShadowMap,tt),je.state.directionalShadowMap.length>0&&ue.setValue(O,"directionalShadowMap",je.state.directionalShadowMap,tt),je.state.spotShadowMap.length>0&&ue.setValue(O,"spotShadowMap",je.state.spotShadowMap,tt),je.state.pointShadowMap.length>0&&ue.setValue(O,"pointShadowMap",je.state.pointShadowMap,tt)),q.isSkinnedMesh){ue.setOptional(O,q,"bindMatrix"),ue.setOptional(O,q,"bindMatrixInverse");const xe=q.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ue.setValue(O,"boneTexture",xe.boneTexture,tt))}q.isBatchedMesh&&(ue.setOptional(O,q,"batchingTexture"),ue.setValue(O,"batchingTexture",q._matricesTexture,tt),ue.setOptional(O,q,"batchingIdTexture"),ue.setValue(O,"batchingIdTexture",q._indirectTexture,tt),ue.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&ue.setValue(O,"batchingColorTexture",q._colorsTexture,tt));const ci=Z.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&F.update(q,Z,yn),(li||bt.receiveShadow!==q.receiveShadow)&&(bt.receiveShadow=q.receiveShadow,ue.setValue(O,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(Re.envMapIntensity.value=U.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=dv()),li){if(ue.setValue(O,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&Ef(Re,ss),yt&&X.fog===!0&&Ft.refreshFogUniforms(Re,yt),Ft.refreshMaterialUniforms(Re,X,et,K,b.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.lightProbeGrid){const xe=bt.lightProbeGrid;Re.probesSH.value=xe.texture,Re.probesMin.value.copy(xe.boundingBox.min),Re.probesMax.value.copy(xe.boundingBox.max),Re.probesResolution.value.copy(xe.resolution)}br.upload(O,Qc(bt),Re,tt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(br.upload(O,Qc(bt),Re,tt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ue.setValue(O,"center",q.center),ue.setValue(O,"modelViewMatrix",q.modelViewMatrix),ue.setValue(O,"normalMatrix",q.normalMatrix),ue.setValue(O,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const xe=X.uniformsGroups;for(let hi=0,as=xe.length;hi<as;hi++){const eh=xe[hi];rt.update(eh,yn),rt.bind(eh,yn)}}return yn}function Ef(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function wf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(y,U,Z){const X=Y.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Y.get(y.texture).__webglTexture=U,Y.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){const Z=Y.get(y);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,Z=0){z=y,Q=U,$=Z;let X=null,q=!1,yt=!1;if(y){const Mt=Y.get(y);if(Mt.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(O.FRAMEBUFFER,Mt.__webglFramebuffer),H.copy(y.viewport),ot.copy(y.scissor),lt=y.scissorTest,v.viewport(H),v.scissor(ot),v.setScissorTest(lt),k=-1;return}else if(Mt.__webglFramebuffer===void 0)tt.setupRenderTarget(y);else if(Mt.__hasExternalTextures)tt.rebindTextures(y,Y.get(y.texture).__webglTexture,Y.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Yt=y.depthTexture;if(Mt.__boundDepthTexture!==Yt){if(Yt!==null&&Y.has(Yt)&&(y.width!==Yt.image.width||y.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(y)}}const Tt=y.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);const It=Y.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(It[U])?X=It[U][Z]:X=It[U],q=!0):y.samples>0&&tt.useMultisampledRTT(y)===!1?X=Y.get(y).__webglMultisampledFramebuffer:Array.isArray(It)?X=It[Z]:X=It,H.copy(y.viewport),ot.copy(y.scissor),lt=y.scissorTest}else H.copy(ut).multiplyScalar(et).floor(),ot.copy(Gt).multiplyScalar(et).floor(),lt=Me;if(Z!==0&&(X=N),v.bindFramebuffer(O.FRAMEBUFFER,X)&&v.drawBuffers(y,X),v.viewport(H),v.scissor(ot),v.setScissorTest(lt),q){const Mt=Y.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,Z)}else if(yt){const Mt=U;for(let Tt=0;Tt<y.textures.length;Tt++){const It=Y.get(y.textures[Tt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Tt,It.__webglTexture,Z,Mt)}}else if(y!==null&&Z!==0){const Mt=Y.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mt.__webglTexture,Z)}k=-1};function th(y){const U=Y.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=C.textureFormatReadable(y.format),U.__typeReadable=C.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,Z,X,q,yt,Et,Mt=0){if(!(y&&y.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Tt){v.bindFramebuffer(O.FRAMEBUFFER,Tt);try{const It=y.textures[Mt],Yt=It.format,Kt=It.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);const At=th(It);if(At.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-X&&Z>=0&&Z<=y.height-q&&O.readPixels(U,Z,X,q,gt.convert(Yt),gt.convert(Kt),yt)}finally{const It=z!==null?Y.get(z).__webglFramebuffer:null;v.bindFramebuffer(O.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(y,U,Z,X,q,yt,Et,Mt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Tt)if(U>=0&&U<=y.width-X&&Z>=0&&Z<=y.height-q){v.bindFramebuffer(O.FRAMEBUFFER,Tt);const It=y.textures[Mt],Yt=It.format,Kt=It.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);const At=th(It);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(U,Z,X,q,gt.convert(Yt),gt.convert(Kt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Le=z!==null?Y.get(z).__webglFramebuffer:null;v.bindFramebuffer(O.FRAMEBUFFER,Le);const ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await up(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ae),O.deleteSync(ye),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,Z=0){const X=Math.pow(2,-Z),q=Math.floor(y.image.width*X),yt=Math.floor(y.image.height*X),Et=U!==null?U.x:0,Mt=U!==null?U.y:0;tt.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Et,Mt,q,yt),v.unbindTexture()},this.copyTextureToTexture=function(y,U,Z=null,X=null,q=0,yt=0){let Et,Mt,Tt,It,Yt,Kt,At,ae,Le;const ye=y.isCompressedTexture?y.mipmaps[yt]:y.image;if(Z!==null)Et=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,It=Z.min.x,Yt=Z.min.y,Kt=Z.isBox3?Z.min.z:0;else{const Re=Math.pow(2,-q);Et=Math.floor(ye.width*Re),Mt=Math.floor(ye.height*Re),y.isDataArrayTexture?Tt=ye.depth:y.isData3DTexture?Tt=Math.floor(ye.depth*Re):Tt=1,It=0,Yt=0,Kt=0}X!==null?(At=X.x,ae=X.y,Le=X.z):(At=0,ae=0,Le=0);const pe=gt.convert(U.format),Xe=gt.convert(U.type);let bt;U.isData3DTexture?(tt.setTexture3D(U,0),bt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(tt.setTexture2DArray(U,0),bt=O.TEXTURE_2D_ARRAY):(tt.setTexture2D(U,0),bt=O.TEXTURE_2D),v.activeTexture(O.TEXTURE0),v.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),v.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),v.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const je=v.getParameter(O.UNPACK_ROW_LENGTH),te=v.getParameter(O.UNPACK_IMAGE_HEIGHT),yn=v.getParameter(O.UNPACK_SKIP_PIXELS),On=v.getParameter(O.UNPACK_SKIP_ROWS),li=v.getParameter(O.UNPACK_SKIP_IMAGES);v.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),v.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),v.pixelStorei(O.UNPACK_SKIP_PIXELS,It),v.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),v.pixelStorei(O.UNPACK_SKIP_IMAGES,Kt);const ss=y.isDataArrayTexture||y.isData3DTexture,ue=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const Re=Y.get(y),ci=Y.get(U),xe=Y.get(Re.__renderTarget),hi=Y.get(ci.__renderTarget);v.bindFramebuffer(O.READ_FRAMEBUFFER,xe.__webglFramebuffer),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let as=0;as<Tt;as++)ss&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Y.get(y).__webglTexture,q,Kt+as),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Y.get(U).__webglTexture,yt,Le+as)),O.blitFramebuffer(It,Yt,Et,Mt,At,ae,Et,Mt,O.DEPTH_BUFFER_BIT,O.NEAREST);v.bindFramebuffer(O.READ_FRAMEBUFFER,null),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||Y.has(y)){const Re=Y.get(y),ci=Y.get(U);v.bindFramebuffer(O.READ_FRAMEBUFFER,D),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let xe=0;xe<Tt;xe++)ss?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.__webglTexture,q,Kt+xe):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Re.__webglTexture,q),ue?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ci.__webglTexture,yt,Le+xe):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ci.__webglTexture,yt),q!==0?O.blitFramebuffer(It,Yt,Et,Mt,At,ae,Et,Mt,O.COLOR_BUFFER_BIT,O.NEAREST):ue?O.copyTexSubImage3D(bt,yt,At,ae,Le+xe,It,Yt,Et,Mt):O.copyTexSubImage2D(bt,yt,At,ae,It,Yt,Et,Mt);v.bindFramebuffer(O.READ_FRAMEBUFFER,null),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ue?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(bt,yt,At,ae,Le,Et,Mt,Tt,pe,Xe,ye.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(bt,yt,At,ae,Le,Et,Mt,Tt,pe,ye.data):O.texSubImage3D(bt,yt,At,ae,Le,Et,Mt,Tt,pe,Xe,ye):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,At,ae,Et,Mt,pe,Xe,ye.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,At,ae,ye.width,ye.height,pe,ye.data):O.texSubImage2D(O.TEXTURE_2D,yt,At,ae,Et,Mt,pe,Xe,ye);v.pixelStorei(O.UNPACK_ROW_LENGTH,je),v.pixelStorei(O.UNPACK_IMAGE_HEIGHT,te),v.pixelStorei(O.UNPACK_SKIP_PIXELS,yn),v.pixelStorei(O.UNPACK_SKIP_ROWS,On),v.pixelStorei(O.UNPACK_SKIP_IMAGES,li),yt===0&&U.generateMipmaps&&O.generateMipmap(bt),v.unbindTexture()},this.initRenderTarget=function(y){Y.get(y).__webglFramebuffer===void 0&&tt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?tt.setTextureCube(y,0):y.isData3DTexture?tt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?tt.setTexture2DArray(y,0):tt.setTexture2D(y,0),v.unbindTexture()},this.resetState=function(){Q=0,$=0,z=null,v.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const pv="87分版 測尖速",mv={strength:1,speed:3.8,amplified:!0,directions:[0,1,2,3,4,5,6,7],avoidRepeat:!0,avoidAxis:!0,turnSpeed:10,interval:2.5,autonomous:!0,interactive:!0,petSpeed:1,view:0,audio:{hit:.08,snap:.22,reach:.09,cooldown:1,envelopeFrequency:1.3,priority:"bass"},clips:["long:6","long:8","long:1","long:13"],motionBoost:20,particleBoost:30,clipSizes:{"long:1":{object:25,motion:50},"long:2":{object:50,motion:50},"long:3":{object:50,motion:50},"long:4":{object:50,motion:50},"long:5":{object:50,motion:50},"long:6":{object:50,motion:50},"long:7":{object:50,motion:50},"long:8":{object:50,motion:50},"long:9":{object:50,motion:50},"long:10":{object:50,motion:50},"long:11":{object:50,motion:50},"long:12":{object:50,motion:50},"long:13":{object:50,motion:50},"short:1":{object:50,motion:50},"short:2":{object:50,motion:50},"short:3":{object:50,motion:50},"short:8":{object:50,motion:50},"short:11":{object:50,motion:50},"short:12":{object:50,motion:50}},originalFlow:{enabled:!0,idle:.22,sensitivity:1.5,musicGain:.85,attack:.02,release:.1,overlap:.2,accent:1,threshold:.2,cooldown:.15,roles:{"long:1":"flow","long:2":"accent","long:4":"accent","long:9":"accent","long:12":"accent","long:13":"accent","long:3":"flow","long:5":"flow","long:6":"flow","long:7":"flow","long:8":"flow","long:10":"flow","long:11":"flow"},weights:{"long:8":1.3,"long:11":1.3,"long:1":1,"long:2":1,"long:3":1,"long:4":1,"long:5":1,"long:6":1,"long:7":1,"long:9":1,"long:10":1,"long:12":1,"long:13":1},loudnessSize:{enabled:!0,small:0,medium:.65,large:2,mediumAt:.4,largeAt:.9,transition:.2},backgroundMotion:1,accentSeconds:null}},Ed={name:pv,settings:mv},gv="87分版 尖剌版",xv={strength:1,speed:3.8,amplified:!0,directions:[0,1,2,3,4,5,6,7],avoidRepeat:!0,avoidAxis:!0,turnSpeed:10,interval:2.5,autonomous:!0,interactive:!0,petSpeed:1,view:0,audio:{hit:.08,snap:.22,reach:.09,cooldown:1,envelopeFrequency:1.3,priority:"bass"},clips:["long:4","long:5","long:7","long:12"],motionBoost:20,particleBoost:30,clipSizes:{"long:1":{object:25,motion:50},"long:2":{object:50,motion:50},"long:3":{object:50,motion:50},"long:4":{object:50,motion:50},"long:5":{object:50,motion:50},"long:6":{object:50,motion:50},"long:7":{object:50,motion:50},"long:8":{object:50,motion:50},"long:9":{object:50,motion:50},"long:10":{object:50,motion:50},"long:11":{object:50,motion:50},"long:12":{object:50,motion:50},"long:13":{object:50,motion:50},"short:1":{object:50,motion:50},"short:2":{object:50,motion:50},"short:3":{object:50,motion:50},"short:8":{object:50,motion:50},"short:11":{object:50,motion:50},"short:12":{object:50,motion:50}},originalFlow:{enabled:!0,idle:.22,sensitivity:1.5,musicGain:.85,attack:.02,release:.1,overlap:.2,accent:1,threshold:.2,cooldown:.15,roles:{"long:1":"flow","long:2":"accent","long:4":"accent","long:9":"accent","long:12":"both","long:13":"both","long:3":"flow","long:5":"flow","long:6":"flow","long:7":"both","long:8":"flow","long:10":"flow","long:11":"flow"},weights:{"long:8":1.3,"long:11":1.3,"long:1":1,"long:2":1,"long:3":1,"long:4":1,"long:5":1,"long:6":1,"long:7":1,"long:9":1,"long:10":1,"long:12":1,"long:13":1},loudnessSize:{enabled:!0,small:0,medium:.65,large:2,mediumAt:.4,largeAt:.9,transition:.2},backgroundMotion:1,accentSeconds:null}},Fl={name:gv,settings:xv},Ir=[{name:"Pulse",description:"A breath of energy. Expand, soften, return."},{name:"Squash",description:"Weight meets rhythm. Compress and spring back."},{name:"Stretch",description:"Follow the tension. Reach out and recoil."},{name:"Spike Burst",description:"A sharp release. Uneven tendrils break the silhouette."},{name:"Ripple",description:"Small movements. A current across the surface."},{name:"Twist",description:"Turn from within. A fluid, winding gesture."},{name:"Bloom",description:"Open into the moment. Soft lobes unfold."},{name:"Wave",description:"Pass the energy. A rolling wave moves through the body."},{name:"Impact",description:"Gather, strike, release. A moment of maximum energy."},{name:"Flow",description:"Move with the melody. A continuous, trailing gesture."},{name:"Coalesce",description:"Round lobes pull apart, share a liquid bridge, then gather into one body."},{name:"Splash",description:"Heavy drops stretch thin liquid bridges, scatter, then pull back into the body."},{name:"Surge",description:"Heavy liquid lobes open, draw narrow waists, and gather with a scatter of tiny droplets."}],_v=i=>i!=="Ripple";Ir.filter(i=>_v(i.name));const Wi=Math.PI*2,Ei=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),gi=(i,t,e)=>Math.exp(-Math.pow(Math.atan2(Math.sin(i-t),Math.cos(i-t))/e,2));function au(i){if(i<=0||i>=1)return 0;if(i<.16)return Math.sin(i/.16*Math.PI/2);const t=(i-.16)/.84;return Math.pow(1-t,1.4)*Math.cos(t*Math.PI*.68)}function wd(i){if(i<=0||i>=1)return 0;if(i<.18)return Math.sin(i/.18*Math.PI/2);if(i<.4)return 1;const t=(i-.4)/.6;return 1-t*t*(3-2*t)}function Td(i,t,e,n=0){const s=wd(i)*Ei(t),a=[],r=[];if(s<=0)return{arms:a,drops:r};for(let c=0;c<2;c++){const d=e+(c===0?0:2.35+.18*Math.sin(n)),f=s*(c===0?1:.74),h=.12*Math.sin(n+i*5+c),u=(m,x)=>{const p=m*f,g=x*s+h*m*f;return`${p*Math.cos(d)-g*Math.sin(d)},${p*Math.sin(d)+g*Math.cos(d)}`};a.push(`M${u(0,-.065)} C${u(.32,-.11)} ${u(.63,-.24)} ${u(.92,-.13)} C${u(1.12,-.055)} ${u(1.24,-.07)} ${u(1.43,-.14)} C${u(1.65,-.26)} ${u(1.77,-.39)} ${u(1.97,-.23)} C${u(2.22,-.03)} ${u(2.05,.29)} ${u(1.84,.26)} C${u(1.6,.23)} ${u(1.58,.08)} ${u(1.4,.065)} C${u(1.08,.025)} ${u(.86,.19)} ${u(.53,.16)} C${u(.3,.11)} ${u(.15,.07)} ${u(0,.065)} C${u(-.08,.065)} ${u(-.08,-.065)} ${u(0,-.065)} Z`)}const o=Ei((i-.09)/.83),l=Math.sin(Math.PI*o);for(let c=0;c<7;c++){const d=e+.64+c*.79+.18*Math.sin(n+c*3.1),f=.65+l*(.65+.7*(.5+.5*Math.sin(n+c*7)))*t,h=(c===2?.16:.045+.055*(.5+.5*Math.cos(n+c*4)))*l*t;h>.001&&r.push({x:Math.cos(d)*f,y:Math.sin(d)*f,rx:h*(1.25+l*.3),ry:h,angle:d})}return{arms:a,drops:r}}function vv(i){if(i<=0||i>=1)return 0;if(i<.23)return Math.sin(i/.23*Math.PI/2);if(i<.51)return 1;const t=(i-.51)/.49;return 1-t*t*(3-2*t)}function Mv(i,t,e,n=0){const s=Td(i,t,e+.4,n).drops;if(!s.length)return[];const a=Math.round((3+Math.floor((.5+.5*Math.sin(n))*2.99))*1.5);return Array.from({length:a},(r,o)=>{const l=s[o%s.length],c=o>=s.length?.4:0;return{...l,x:(l.x*Math.cos(c)-l.y*Math.sin(c))*1.22,y:(l.x*Math.sin(c)+l.y*Math.cos(c))*1.22,angle:l.angle+c,rx:l.rx*.48*1.3,ry:l.ry*.48*1.3}})}function ta(i,t,e,n,s=160,a=0,r=0){const o=au(t)*e,l=[],c=-.48+.2*Math.sin(r*.19)+.07*Math.sin(r*.43),d=.5+.5*Math.sin(r*.38),f=.5+.5*Math.sin(r*.29-.8);for(let h=0;h<s;h++){const u=h/s*Wi;let m=.79-.018*d+.035*Math.cos(u-c-2.6)+(.24+.065*d)*gi(u,c,.48)+(.12-.025*d)*gi(u,c+2.35,.72)+.085*f*f*gi(u,c+.18,.27),x=1,p=1,g=0,w=0;const A=.8+.16*Math.sin(u*3+a)+.09*Math.cos(u*5-a);if(i==="Surge"){const b=vv(t)*Ei(e),T=n+b*.22*Math.sin(t*5+a),_=u-T;m*=1+b*(.24*Math.cos(_)+.22*Math.cos(2*_)-.18),m+=b*.06*Math.sin(3*u+a+t*4)}if(i==="Splash"){const b=wd(t)*e;m-=b*.13;for(let T=0;T<13;T++){const _=n+T*Wi/13+.12*Math.sin(a+T*3);m+=b*(.09+.2*(.5+.5*Math.cos(T*5+a)))*gi(u,_,.085)}}if(i==="Coalesce"&&t>0&&t<1){const b=Math.pow(Math.sin(Math.PI*Math.pow(t,.7)),.85),T=Ei(e/.85),_=b*T,E=n+.12*Math.sin(t*Wi+a)*_,R=u-E,I=1.1*_,L=.88-.72*_,N=I*I+L*L,D=I*I*Math.cos(2*R)+Math.sqrt(Math.max(0,N*N-Math.pow(I,4)*Math.pow(Math.sin(2*R),2))),G=Math.sqrt(Math.max(.001,D)),Q=1+.16*_*Math.cos(R)*Math.sin(a+t*4);m=(1-b)*m+b*G*Q}if(i==="Pulse"&&(m+=o*(.42+.24*Math.cos(u*5+a)*A)),i==="Squash"&&(x+=o*.8,p-=o*.68,m+=.07*o*Math.sin(7*u+a)),i==="Stretch"&&(m+=o*(1.65*gi(u,n,.24)-.14*(1-gi(u,n,.8)))),i==="Spike Burst"||i==="Impact"){const b=i==="Impact",T=b?au(Ei((t-.09)/.91))*e:o;b&&t<.15&&(p-=Math.sin(t/.15*Math.PI)*e*.62,x+=Math.sin(t/.15*Math.PI)*e*.3);for(let _=0;_<9;_++){const E=_/9*Wi+.11*Math.sin(_*4+a)+n;m+=T*(.62+.76*(.5+.5*Math.sin(_*8.2+a)))*gi(u,E,.12+.025*Math.sin(_+a))}m-=T*.09}i==="Ripple"&&(m+=o*.18*Math.sin(u*11-t*11+a)*(.5+.5*Math.cos(u-n))),i==="Twist"&&(x-=o*.32,p+=o*.55,g=o*.8*Math.sin(Math.sin(u)*3.2+a*.2),m+=o*.04*Math.sin(5*u)),i==="Bloom"&&(m+=o*(.1+.95*Math.pow(.5+.5*Math.cos(6*u+a+.4*Math.sin(u*3)),2)*A)),i==="Wave"&&(x+=o*.45,w=o*.52*Math.sin(Math.cos(u)*3.5-t*7)),i==="Flow"&&(m+=o*1.4*gi(u,n+.3*Math.sin(t*5),.26),g=o*.3*Math.sin(t*5),w=o*.24*Math.cos(t*6));let M=Math.cos(u)*m*x+g,S=Math.sin(u)*m*p+w;if(i==="Squash"||i==="Wave"||i==="Twist"){const b=Math.cos(u)*m,T=Math.sin(u)*m,_=M-b,E=S-T;M=b+_*Math.cos(n)-E*Math.sin(n),S=T+_*Math.sin(n)+E*Math.cos(n)}l.push({x:M,y:S})}return l}function ru(i,t,e){const n=i.map((s,a)=>{const r=a*Wi/i.length,o=Math.cos(r),l=Math.sin(r),c=s.x*o+s.y*l;let d=0;for(const f of t){const h=Ei(f[a].x*o+f[a].y*l,.17,2.4);d+=Math.log(h/c)}return Ei(c*Math.exp(d/Math.max(1,e)),.17,2.4)});return n.map((s,a)=>{const r=.76*s+.12*(n[(a+n.length-1)%n.length]+n[(a+1)%n.length]),o=a*Wi/n.length;return{x:Math.cos(o)*r,y:Math.sin(o)*r}})}function ou(i,t,e,n){const s=Math.ceil(n/.009),a=n/s;for(let r=0;r<s;r++)for(let o=0;o<i.length;o++){const l=o*Wi/i.length,c=Math.cos(l),d=Math.sin(l),f=i[o],h=t[o];let u=f.x*c+f.y*d,m=h.x*c+h.y*d;m+=(e[o].x*c+e[o].y*d-u)*1500*a,m*=Math.exp(-36*a),u+=m*a,(u<.16||u>2.45)&&(u=Ei(u,.16,2.45),m=0),f.x=c*u,f.y=d*u,h.x=c*m,h.y=d*m}}const Ms=(i,t=0,e=1)=>Math.max(t,Math.min(e,Number.isFinite(i)?i:t)),Po=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));class Ad{fast=0;bed=0;previous=[0,0,0];flux=0;read(t,e,n,s,a=1){let r=0;for(const c of e)r+=Number.isFinite(c)?c*c:0;const o=n/(t.length*2),l=[[35,220],[220,2200],[2200,1e4]].map(([c,d])=>{let f=0,h=0;for(let u=Math.max(1,Math.ceil(c/o));u<Math.min(t.length,Math.ceil(d/o));u++){const m=Number.isFinite(t[u])?10**(t[u]/20):0;f+=m*m,h++}return Math.sqrt(f/Math.max(1,h))});return this.update(Math.sqrt(r/Math.max(1,e.length)),l,s,a)}update(t,e,n,s=1){n=Ms(n,.001,.05),t=Math.max(0,Number.isFinite(t)?t:0)*Ms(s,.3,3);const a=Ms((t-.0015)/.0045),r=Ms(Math.log1p(t*32)/Math.log(9))*a;this.fast=Po(this.fast,r,n,r>this.fast?70:22);const o=Ms((this.fast-this.bed-.025)*2.7);this.bed=Po(this.bed,this.fast,n,3);let l=0,c=0,d=0;for(let f=0;f<3;f++){const h=Math.max(0,Number.isFinite(e[f])?e[f]:0);l+=Math.max(0,h-this.previous[f]),c+=h,d+=h*f/2,this.previous[f]=h}return this.flux=Po(this.flux,Ms(l*50*(1/60)/n)*a,n,18),{energy:this.fast,contrast:o,flux:this.flux,brightness:c>1e-4?d/c:.5}}}function yv(i,t){const e=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));return i<t.mediumAt?t.small+(t.medium-t.small)*e(i/t.mediumAt):t.medium+(t.large-t.medium)*e((i-t.mediumAt)/(t.largeAt-t.mediumAt))}const Bi=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),lu=(i=50)=>.5+i/100;class Ol{constructor(t=()=>Math.random()){this.random=t}random;voices=[];next=0;energy=0;wait=0;armed=!0;previous="";amplitude=null;step(t,e,n,s,a,r,o,l,c){t=Bi(t,0,.05),this.wait=Math.max(0,this.wait-t);const d=Bi(e.energy),f=d>this.energy?n.attack:n.release;this.energy+=(d-this.energy)*(1-Math.exp(-t/Math.max(.02,f)));const h=n.loudnessSize?.enabled?n.loudnessSize:null;if(h){const E=yv(this.energy,h);this.amplitude??=h.small,this.amplitude+=(E-this.amplitude)*(1-Math.exp(-t/h.transition))}else this.amplitude=null;const u=this.amplitude??1,m=s.filter(E=>(n.weights[E.id]??1)>0),x=new Set(m.map(E=>E.id)),p=E=>n.roles[E.id]??"flow",g=m.filter(E=>p(E)!=="accent"),w=m.filter(E=>p(E)!=="flow");this.voices=this.voices.filter(E=>x.has(E.clip.id)&&E.age<E.duration);const A=E=>{const R=E.filter(N=>N.id!==this.previous),I=R.length?R:E;let L=this.random()*I.reduce((N,D)=>N+(n.weights[D.id]??1),0);return I.find(N=>(L-=n.weights[N.id]??1)<=0)??I.at(-1)},M=(E,R,I)=>{const L={clip:E,age:0,duration:R?n.accentSeconds??.55:l,direction:c(+E.id.split(":")[1]),seed:this.random()*Math.PI*2,accent:R,power:I};return this.voices.push(L),this.previous=E.id,L},S=t*o*(h?1:.55+this.energy*.8);if(this.next-=S,!g.length)this.next=0;else if(this.next<=0||!this.voices.some(E=>!E.accent)){const E=A(g);E&&M(E,!1,1),this.next=Math.max(.12,l*(1-n.overlap))}for(const E of this.voices)E.age+=E.accent?t*(n.accentSeconds==null?o:1):S;e.contrast<n.threshold*.45&&(this.armed=!0);let b;if(this.armed&&this.wait<=0&&e.energy>.04&&e.contrast>n.threshold){this.armed=!1,this.wait=n.cooldown;const E=A(w);if(E&&n.accent>0){const R=M(E,!0,Bi((.35+e.contrast*.65)*n.accent));["Splash","Surge"].includes(E.name)&&(b=R)}}this.voices=this.voices.slice(-7);const T=h?1:Bi(n.idle+this.energy*n.musicGain,0,1);return{layers:this.voices.map(E=>{const R=Bi(E.age/E.duration),I=E.accent?1:Math.sin(Math.PI*R)**.5;return{name:E.clip.name,phase:R,intensity:r*(E.accent?E.power:T),direction:E.direction,seed:E.seed,weight:I*(E.accent?.7:1),motionScale:lu(a[E.clip.id]?.motion)*u*(E.accent?1:n.backgroundMotion??1),objectScale:lu(a[E.clip.id]?.object)}}).filter(E=>E.phase<1),energy:this.energy,amplitude:this.amplitude,spray:b?{name:b.clip.name,intensity:Bi(r*b.power*u),direction:b.direction,seed:b.seed}:null}}}function cu(i,t,e){const n=t.reduce((r,o)=>r+o.weight,0),s=Math.max(1,n),a=i.map(r=>({...r}));for(const r of t){const o=e(r),l=r.weight/s*r.motionScale*Bi(r.intensity/.15);for(let c=0;c<a.length;c++)a[c].x+=(o[c].x-i[c].x)*l,a[c].y+=(o[c].y-i[c].y)*l}return a}class kl{object=1;motion=1;last=null;step(t,e,n){e&&(this.last=e);const s=this.last?n[this.last]:void 0,a=o=>.5+Math.max(0,Math.min(100,Number.isFinite(o)?o:50))/100,r=1-Math.exp(-Math.max(0,Math.min(.05,t))*12);this.object+=(a(s?.object)-this.object)*r,this.motion+=(a(s?.motion)-this.motion)*r}}const Rd=Ed.settings,zr={smooth:{name:"圓滑版",source:Ed.name,settings:Rd},spiky:{name:"尖刺版",source:Fl.name,settings:Fl.settings}},hn=160;class Cd{constructor(t=Rd,e=Math.random){this.settings=t,this.random=e,this.mixer=new Ol(e),this.points=ta("Idle",0,0,0),this.velocity=this.points.map(()=>({x:0,y:0}))}settings;random;analysis=new Ad;mixer;sizing=new kl;lastDirection=-1;axes=new Map;particles=[];velocity;elapsed=0;points;layers=[];features={energy:0,contrast:0,flux:0,brightness:.5};mixEnergy=0;objectScale=1;accent=0;accentDirection=0;tempo=1;setPreset(t){t!==this.settings&&(this.settings=t,this.mixer=new Ol(this.random),this.sizing=new kl,this.lastDirection=-1,this.axes.clear(),this.layers=[])}choose=t=>{const e=this.settings,n=e.directions.length?e.directions:[0];let s=n.filter(r=>(!e.avoidRepeat||r!==this.lastDirection)&&(!e.avoidAxis||![2,11].includes(t)||r%4!==this.axes.get(t)));s.length||(s=n);const a=s[Math.floor(this.random()*s.length)];return this.lastDirection=a,this.axes.set(t,a%4),a*Math.PI/4};step(t,e){const n=Math.min(t,.045);this.elapsed+=n,this.particles=this.particles.filter(u=>(u.age+=n)<u.duration);const s=this.settings,a=s.originalFlow,r=e?this.analysis.read(e.spectrum,e.wave,e.sampleRate,n,a.sensitivity):this.analysis.update(0,[0,0,0],n,a.sensitivity);this.features=r;const o=s.clips.map(u=>({id:u,name:Ir[+u.split(":")[1]-1].name})),l=this.mixer.step(n,r,a,o,s.clipSizes,s.strength,s.speed*this.tempo,s.interval,this.choose);this.layers=l.layers,this.mixEnergy=l.energy,this.accent=0,l.spray&&["Splash","Surge"].includes(l.spray.name)&&(this.particles.push({...l.spray,age:0,duration:.8}),this.particles=this.particles.slice(-4),this.accent=l.spray.intensity,this.accentDirection=l.spray.direction);const c=l.layers.reduce((u,m)=>u+m.weight,0),d=c?l.layers.reduce((u,m)=>u+m.objectScale*m.weight,0)/c:1;this.sizing.step(n,"long:1",{"long:1":{object:(d-.5)*100,motion:50}}),this.objectScale=Math.max(.5,Math.min(1.5,this.sizing.object));const f=ta("Idle",0,0,0,hn,0,this.elapsed),h=cu(f,l.layers,u=>ta(u.name,u.phase,u.intensity,u.direction,hn,u.seed,this.elapsed));ou(this.points,this.velocity,ru(f,[h],1),n)}stepLayers(t,e){const n=Math.min(t,.045);this.elapsed+=n,this.particles=this.particles.filter(o=>(o.age+=n)<o.duration),this.layers=e.layers,this.accent=0;const s=e.spray;s&&["Splash","Surge"].includes(s.name)&&this.settings.clips.some(o=>Ir[+o.split(":")[1]-1].name===s.name)&&(this.particles.push({...s,age:0,duration:.8}),this.particles=this.particles.slice(-4),this.accent=s.intensity,this.accentDirection=s.direction),this.objectScale=Math.max(.5,Math.min(1.5,e.object));const a=ta("Idle",0,0,0,hn,0,this.elapsed),r=cu(a,e.layers,o=>ta(o.name,o.phase,o.intensity,o.direction,hn,o.seed,this.elapsed));ou(this.points,this.velocity,ru(a,[r],1),n)}radii(t=new Float32Array(hn)){for(let e=0;e<hn;e++)t[e]=Math.hypot(this.points[e].x,this.points[e].y);return t}drops(){const t=[];for(const e of this.particles){const n=e.name==="Surge"?Mv(e.age/e.duration,e.intensity,e.direction,e.seed):Td(e.age/e.duration,e.intensity,e.direction,e.seed).drops;t.push(...n)}return t}get activeMotion(){return this.layers.reduce((t,e)=>!t||e.weight>t.weight?e:t,null)?.name??null}}const Sc=3,Sv=.5,bv=8;function Gr(i){return typeof i=="number"&&Number.isFinite(i)?Math.max(Sv,Math.min(bv,i)):Sc}function Ev(i,t,e,n=1){let s=0,a=0;for(const f of t)s+=f*f,a=Math.max(a,Math.abs(f));const r=Math.sqrt(s/Math.max(1,t.length)),o=Math.max(0,Math.min(1,(r-8e-4)/.0012)),l=o*o*(3-2*o),c=Math.min(Gr(e)*n*l,a>0?.95/a:1),d=c>0?20*Math.log10(c):-1/0;for(let f=0;f<t.length;f++)t[f]*=c;for(let f=0;f<i.length;f++)i[f]+=d}const Ni=22050,wv=Math.PI*2,Tv=.29,Bl=4096,Av=Float32Array.from({length:Bl},(i,t)=>Math.sin(wv*t/Bl)),de=i=>Av[(i-Math.floor(i))*Bl|0],Ti=i=>440*2**((i-69)/12);function Ai(i){let t=i|0;return()=>(t=Math.imul(t,1664525)+1013904223|0)/2147483648}class Ws{constructor(t){this.seconds=t}seconds;jobs=[];add(t,e,n,s){this.jobs.push({at:t,length:e,gain:n,voice:s})}async finish(t,e=.25){const n=new Float32Array(Math.round(this.seconds*Ni));let s=performance.now();for(const{at:h,length:u,gain:m,voice:x}of this.jobs){const p=Math.round(h*Ni),g=Math.min(n.length-p,Math.round(u*Ni));for(let w=0;w<g;w+=4096){for(let A=w,M=Math.min(g,w+4096);A<M;A++)n[p+A]+=m*x(A/Ni);performance.now()-s>8&&(await new Promise(A=>setTimeout(A,0)),s=performance.now())}}const a=Math.round(.05*Ni),r=[];for(let h=0;h+a<=n.length;h+=a){let u=0;for(let m=h;m<h+a;m++)u+=n[m]*n[m];r.push(Math.sqrt(u/a))}r.sort((h,u)=>h-u);const o=r[Math.floor(r.length*.95)]||1,l=Tv*1.08/o,c=Math.max(1,e*Ni),d=t.createBuffer(1,n.length,Ni),f=d.getChannelData(0);for(let h=0;h<n.length;h++)f[h]=Math.tanh(n[h]*l)*Math.min(1,h/c,(n.length-h)/c);return d}}const yi=(i=150,t=46,e=9)=>n=>de(t*n+(i-t)*(1-Math.exp(-30*n))/30)*Math.exp(-e*n);function Xi(i,t=190,e=18){const n=Ai(i);let s=0;return a=>{const r=n(),o=r-s*.6;return s=r,o*.7*Math.exp(-e*a)+de(t*a)*.4*Math.exp(-35*a)}}function Yi(i,t=90){const e=Ai(i);let n=0;return s=>{const a=e();return n+=(a-n)*.35,(a-n)*Math.exp(-t*s)}}const ba=(i,t=3,e=1)=>{const n=Ti(i);return s=>(de(n*s)+.3*de(2*n*s))*Math.min(1,s*200)*Math.exp(-t*s)*Math.min(1,(e-s)*30)},zl=(i,t=2.2)=>e=>{let n=0;for(const s of i){const a=Ti(s);n+=de(a*e)+.25*de(2*a*e)*Math.exp(-4*e)}return n/i.length*Math.min(1,e*120)*Math.exp(-t*e)*(.85+.15*de(5*e))},Pd=(i,t)=>e=>{let n=0;for(const s of i){const a=Ti(s);n+=de(a*e)+de((a+.7)*e)*.6}return n/i.length*Math.min(1,e/.6,(t-e)/.6)},Gl=(i,t=9)=>e=>{let n=0;for(const s of i){const a=Ti(s);for(let r=1;r<=4;r++)n+=de(a*r*e)/r}return n/i.length*.5*Math.min(1,e*300)*Math.exp(-t*e)},Ld=i=>{const t=Ti(i);return e=>(de(t*e)+.4*de(3*t*e)*Math.exp(-10*e))*Math.exp(-7*e)};function Rv(i,t){const e=Ai(i);let n=0;return s=>{const a=Math.min(1,s/t),r=e();return n+=(r-n)*(.6-.5*a),(r-n)*a*a}}function Dd(i){const n=i.createBuffer(1,Math.round(846720),22050),s=n.getChannelData(0);let a=91;const r=[[130.81,164.81,196],[110,130.81,164.81],[87.31,110,130.81],[98,123.47,146.83]];for(let o=0;o<s.length;o++){const l=o/22050,c=l%.6,d=Math.floor(l/2.4),f=Math.floor(d/4)%4,h=d%16<2,u=d%16>11,m=r[f],x=(h?.2:.65)*Math.exp(-c*24)*Math.sin(2*Math.PI*(43*c+3.8*(1-Math.exp(-c*28)))),p=.19*Math.sin(2*Math.PI*m[0]/2*l)*Math.exp(-c*5),g=m.reduce((M,S)=>M+Math.sin(2*Math.PI*S*l)+.3*Math.sin(2*Math.PI*(S+.6)*l),0)*.025*(.65+.35*Math.sin(l*.6));a=Math.imul(a,1664525)+1013904223|0;const w=a/2147483648*Math.exp(-(l%.3)*95)*(h?.01:u?.11:.055),A=Math.min(1,l*4,(38.4-l)*4);s[o]=Math.tanh((x+p+g+w)*1.3)*A}return n}function Cv(i){const t=.4838709677419355,e=t*4,n=36,s=new Ws(n*e+1.5),a=[[57,60,64],[53,57,60],[55,60,64],[55,59,62]],r=[33,29,36,31],o=l=>l<4?"intro":l<8?"build":l<16?"drop":l<20?"break":l<24?"build":l<32?"drop2":"outro";for(let l=0;l<n;l++){const c=o(l),d=l*e,f=(l>>1)%4,h=c==="drop"||c==="drop2";(c==="break"||c==="build"&&l%4===0||c==="intro")&&s.add(d,e+.6,.18,Pd(a[f],e+.6));for(let u=0;u<4;u++){const m=d+u*t;if(h?s.add(m,.5,1,yi(160,45,8)):c==="intro"||c==="outro"?s.add(m,.4,.5,yi(130,46,11)):c==="build"&&l%4<3&&s.add(m,.4,.45,yi(130,46,11)),h&&u%2===1&&s.add(m,.3,.45,Xi(l*8+u,220,16)),c!=="break"&&s.add(m+t/2,.2,h?.2:.1,Yi(l*16+u,h?22:70)),h&&s.add(m+t/2,t/2,.5,ba(r[f]+12,4,t/2)),h)for(let x=0;x<4;x++)s.add(m+x*t/4,.05,x%2?.05:.08,Yi(l*64+u*4+x,130))}if(h&&l%2===1)for(const u of[1.5,3.5])s.add(d+u*t,.3,.3,Gl(a[f].map(m=>m+12),10));if(c==="build"){const u=l%4,m=[2,4,8,16][u];for(let x=0;x<m*(u===3?.75:1);x++)s.add(d+x*e/m,.2,.12+.08*u+.1*x/m,Xi(l*100+x,230,24));u===0&&s.add(d,e*4,.18,Rv(l,e*4))}if(c==="break"||c==="drop2")for(let u=0;u<16;u++)s.add(d+u*t/4,.4,c==="break"?.22:.12,Ld(a[f][u%3]+12*(1+(u>>2)%2)))}return s.finish(i)}function Pv(i){const t=.7894736842105263,e=t*4,n=24,s=new Ws(n*e+2),a=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],r=[41,40,38,36],o=c=>(c>>1)*t+(c%2?t*.62:0),l=Ai(7);for(let c=0;c<n;c++){const d=c*e,f=c%4,h=c<4,u=c===12||c===13,m=c>=22,x=c>=14&&!m;if(s.add(d,c===n-1?s.seconds-d:e,.006,()=>l()),s.add(d,e,h||m?.32:.26,zl(a[f],1.1)),s.add(d+t*2.5,e-t*2.5,.14,zl(a[f].slice(1),2)),h||u||m){if(u)for(let p=0;p<8;p++)s.add(d+o(p),.1,.05,Yi(c*8+p,110));continue}for(const p of x?[0,1.75,2.5]:[0,2.5])s.add(d+p*t,.5,.75,yi(110,44,7));for(const p of[1,3])s.add(d+p*t,.35,.3,Xi(c*4+p,170,14));for(let p=0;p<8;p++)s.add(d+o(p),.1,p%2?.05:.08,Yi(c*8+p,100));if(s.add(d,t*2.4,.5,ba(r[f],1.2,t*2.4)),s.add(d+2.5*t,t*1.4,.42,ba(x?r[f]+7:r[f],1.6,t*1.4)),x)for(const[p,g]of[[.5,72],[1.5,69],[2,67],[3,64]])s.add(d+p*t,.8,.12,Ld(g+(f===3?-2:0)))}return s.finish(i)}function Lv(i){const t=.5555555555555556,e=t*4,n=t/4,s=33,a=new Ws(s*e+1.5),r=[[52,55,59,62],[57,61,64,67]],o=[[0,40],[3,52],[6,40],[8,43],[10,45],[11,47],[14,52]];for(let l=0;l<s;l++){const c=l*e,d=(l>>1)%2,f=l<2,h=l>=19&&l<23,u=l===10||l===23,m=l===32,x=l>=11&&!h&&!u;if(m){a.add(c,1.2,1,yi(160,44,5)),a.add(c,1.2,.5,Gl(r[0].map(p=>p+12),3)),a.add(c,1.5,.3,Yi(999,6));continue}if(u){for(let p=0;p<16;p++)a.add(c+p*n,.15,.2+p*.02,Xi(l*16+p,260-p*8,20));a.add(c,t,.9,yi());continue}if(h){a.add(c,.6,1,yi(140,44,6)),a.add(c+2*t,.5,.5,Xi(l,180,10));for(let p=0;p<8;p++)a.add(c+p*t/2,.08,.06,Yi(l*8+p,120));a.add(c,e,.5,ba(40+(l%2?3:0),.6,e)),a.add(c,e+.4,.2,Pd(r[d],e+.4));continue}for(const p of l%4===3?[0,3,6,10]:[0,6,10])a.add(c+p*n,.4,.9,yi(150,46,10));for(const p of[4,12])a.add(c+p*n,.3,.55,Xi(l*16+p,200,15));if(!f)for(const p of[7,9,15])a.add(c+p*n,.1,.1,Xi(l*16+p,200,30));for(let p=0;p<16;p++)a.add(c+p*n,.06,p%4===2?.1:.05,Yi(l*32+p,p%8===6?30:140));if(!f){for(const[p,g]of o)a.add(c+p*n,n*1.8,.55,ba(g+(d?5:0),6,n*1.8));if(a.add(c+2*n,t,.14,zl(r[d],4)),x)for(const p of l>=24?[6,11,14]:[6,14])a.add(c+p*n,.25,l>=24?.32:.24,Gl(r[d].map(g=>g+12),12))}}return a.finish(i)}const Gi=10,oa=4;function Lo(i){const t=i%Gi;return t<oa?Math.sin(Math.PI/2*t/oa)**2:Math.cos(Math.PI/2*(t-oa)/(Gi-oa))**2}async function Dv(i){const e=new Ws(120),n=[[62,66,69,73,76],[59,62,66,69,73],[55,59,62,66,73],[57,62,64,69]],s=Ai(5);let a=0,r=0;for(let o=0;o<120;o+=Gi)if(e.add(o,Gi,.22,l=>{const c=o+l,d=Lo(c);return(de(73.5*c)+.7*de(73.75*c)+.5*de(110.25*c))*(.3+.7*d)}),e.add(o,Gi,.35,l=>{const c=s();return a+=(c-a)*.08,r+=(a-r)*.08,r*Lo(o+l)**1.5}),o/Gi%2===1){const l=Ti(74+[0,-5,2,-3][(o/Gi/2|0)%4]);e.add(o+oa-.6,9,.12,c=>(de(l*c)+.5*de(2.76*l*c)*Math.exp(-.6*c)+.25*de(5.4*l*c)*Math.exp(-1.2*c))*Math.min(1,c*60)*Math.exp(-.35*c)*(.9+.1*de(3.2*c)))}for(let o=0;o*20<120;o++){const l=o*20,c=Math.min(23,120-l),d=n[o%n.length];e.add(l,c,.3,f=>{let h=0;for(const u of d){const m=Ti(u);h+=de(m*f)+.6*de((m+.4)*f)}return h/d.length*Math.min(1,f/3,(c-f)/3)*(.1+.9*Lo(l+f))})}return e.finish(i,0)}async function Iv(i){const e=new Ws(60),n=Ai(19);let s=0,a=0,r=0;e.add(0,60,.42,l=>{const c=n();s=.99*s+c*.055,a=.96*a+c*.11,r=.85*r+c*.18;const d=.82+.18*de(l/12);return(s+a+r*.7)*d});const o=Ai(43);for(let l=0;l<95;l++){const c=(o()+1)*.5*59.5,d=900+(o()+1)*.5*1400;e.add(c,.12,.045,f=>de(d*f)*Math.exp(-38*f))}return e.finish(i,0)}function hu(i){const t=i%19;return t<4?Math.sin(Math.PI/2*(t/4))**2:t<11?1-.08*Math.sin((t-4)/7*Math.PI):Math.cos(Math.PI/2*((t-11)/8))**2}async function Uv(i){const n=new Ws(114),s=Ai(31);let a=0;for(let r=0;r<114;r+=19){n.add(r,19,.28,l=>{const c=r+l,d=hu(c);return(de(64*c)+.6*de(96*c)+.35*de(128*c))*(.25+.75*d)}),n.add(r,19,.24,l=>(a+=(s()-a)*.05,a*(.2+.8*hu(r+l))));const o=Ti(67+[0,-2,-5,2,0,-2][r/19|0]);n.add(r+11,7,.09,l=>(de(o*l)+.3*de(2*o*l)*Math.exp(-.9*l))*Math.min(1,l*40)*Math.exp(-.45*l))}return n.finish(i,0)}const Fe=[{name:"原版",bpm:100,make:async i=>Dd(i)},{name:"電子",bpm:124,make:Cv},{name:"慢板",bpm:76,make:Pv},{name:"放克",bpm:108,make:Lv},{name:"冥想",loop:!0,listen:.2,tempo:.35,breathCycle:[4,0,6],make:Dv},{name:"雨聲",loop:!0,listen:.26,tempo:.4,make:Iv},{name:"深眠",loop:!0,listen:.22,tempo:.3,breathCycle:[4,7,8],make:Uv}],Nv=.17,Fv=.05,Ov=1.5;class kv{context=null;analyser=null;listen=null;output=null;sync=null;syncOffset=0;source=null;stream=null;micGain=Sc;element=null;url=null;demoBuffer=null;demoStartedAt=0;demoOffset=0;demoSongs=new Map;demoTrack=0;onTrack;spectrum=new Float32Array(1024);wave=new Float32Array(2048);volume=.65;kind=null;label="";paused=!1;repeat="all";playlist=[];trackIndex=0;onEnded;get playlistInfo(){return{index:this.trackIndex,total:this.playlist.length}}setRepeat(t){this.repeat=t}async init(){if(!this.context){const t=window.AudioContext??window.webkitAudioContext;this.context=new t,this.analyser=this.context.createAnalyser(),this.analyser.fftSize=2048,this.analyser.smoothingTimeConstant=0,this.listen=this.context.createGain(),this.listen.connect(this.analyser),this.output=this.context.createGain(),this.output.gain.value=this.volume,this.sync=this.context.createDelay(.5),this.output.connect(this.sync),this.sync.connect(this.context.destination)}await this.context.resume(),this.sync.delayTime.value=this.syncDelay()}syncDelay(){const t=this.context,e=t.outputLatency??t.baseLatency??0,n=Math.max(0,(Number.isFinite(e)?e:0)-Fv);return Math.max(0,Math.min(.5,Nv+this.syncOffset-n))}setSyncOffset(t){this.syncOffset=Number.isFinite(t)?t:0,this.sync&&this.context&&this.sync.delayTime.setTargetAtTime(this.syncDelay(),this.context.currentTime,.05)}read(){return!this.analyser||!this.context||this.context.state!=="running"||this.paused||!this.kind?null:(this.analyser.getFloatFrequencyData(this.spectrum),this.analyser.getFloatTimeDomainData(this.wave),this.kind==="mic"&&Ev(this.spectrum,this.wave,this.micGain,Ov),{spectrum:this.spectrum,wave:this.wave,sampleRate:this.context.sampleRate})}release(){if(this.source){try{this.source instanceof AudioBufferSourceNode&&this.source.stop()}catch{}this.source.disconnect()}this.source=null,this.element&&(this.element.pause(),this.element.src="",this.element=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.url&&(URL.revokeObjectURL(this.url),this.url=null),this.kind=null,this.paused=!1}song(t){let e=this.demoSongs.get(t);return e||(e=Fe[t].make(this.context),this.demoSongs.set(t,e)),e}startDemo(t){const e=this.context,n=e.createBufferSource();n.buffer=this.demoBuffer,n.loop=!!Fe[this.demoTrack].loop||this.repeat==="one",this.listen.gain.value=Fe[this.demoTrack].listen??1,n.connect(this.listen),n.connect(this.output),n.start(0,Math.min(t,this.demoBuffer.duration-.01)),n.onended=()=>{if(!(n!==this.source||this.kind!=="demo"||this.paused)){if(this.repeat==="one"){this.playSong(this.demoTrack);return}if(this.repeat==="off"){this.onEnded?.();return}this.playSong(this.followingSong())}},this.source=n,this.demoStartedAt=e.currentTime-t}followingSong(){const t=Fe.map((e,n)=>n).filter(e=>!Fe[e].loop);return t[(t.indexOf(this.demoTrack)+1)%t.length]??0}async playSong(t){const e=await this.song(t);if(!(this.kind!=="demo"||this.paused)){if(this.source){const n=this.source;this.source=null;try{n.stop()}catch{}n.disconnect()}this.demoTrack=t,this.demoBuffer=e,this.startDemo(0),this.song(this.followingSong()),this.onTrack?.()}}async demo(t){await this.init();const e=t??(this.kind==="demo"?(this.demoTrack+1)%Fe.length:this.demoTrack),n=await this.song(e);this.release(),this.demoTrack=e,this.demoBuffer=n,this.startDemo(0),this.kind="demo",this.label="Demo",this.song(this.followingSong())}get demoSong(){return{index:this.demoTrack,total:Fe.length,...Fe[this.demoTrack]}}async files(t){t.length&&(this.playlist=t,this.trackIndex=0,await this.playPlaylistIndex(0))}async file(t){await this.files([t])}async playPlaylistIndex(t){const e=this.playlist[t];if(!e)return;await this.init(),this.release(),this.trackIndex=t,this.url=URL.createObjectURL(e);const n=new Audio(this.url);n.preload="auto",n.onended=()=>{if(this.kind==="file"){if(this.repeat==="one"){n.currentTime=0,n.play();return}if(this.trackIndex+1<this.playlist.length){this.playPlaylistIndex(this.trackIndex+1).then(()=>this.onTrack?.());return}if(this.repeat==="all"&&this.playlist.length>0){this.playPlaylistIndex(0).then(()=>this.onTrack?.());return}this.onEnded?.()}},this.element=n,this.source=this.context.createMediaElementSource(n),this.listen.gain.value=1,this.source.connect(this.listen),this.source.connect(this.output),await n.play(),this.kind="file",this.label=this.playlist.length>1?`${t+1}/${this.playlist.length} · ${e.name}`:e.name}async nextTrack(){this.kind==="file"&&this.playlist.length>1?(await this.playPlaylistIndex((this.trackIndex+1)%this.playlist.length),this.onTrack?.()):this.kind==="demo"&&(await this.demo((this.demoTrack+1)%Fe.length),this.onTrack?.())}async prevTrack(){this.kind==="file"&&this.playlist.length>1?(await this.playPlaylistIndex((this.trackIndex-1+this.playlist.length)%this.playlist.length),this.onTrack?.()):this.kind==="demo"&&(await this.demo((this.demoTrack-1+Fe.length)%Fe.length),this.onTrack?.())}async microphone(){await this.init();const t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});this.release(),this.stream=t,this.source=this.context.createMediaStreamSource(t),this.listen.gain.value=1,this.source.connect(this.listen),t.getAudioTracks()[0]?.addEventListener("ended",()=>this.onEnded?.()),this.kind="mic",this.label="麥克風"}setMicSensitivity(t){this.micGain=Gr(t)}async setPaused(t){if(!(!this.kind||!this.context||t===this.paused)&&(this.paused=t,this.kind==="file"&&this.element&&(t?this.element.pause():(await this.context.resume(),await this.element.play())),this.kind==="mic"&&!t&&await this.context.resume(),this.kind==="demo"))if(t){const e=this.context.currentTime-this.demoStartedAt;this.demoOffset=Fe[this.demoTrack].loop?e%this.demoBuffer.duration:e;const n=this.source;n.stop(),n.disconnect(),this.source=null}else await this.context.resume(),this.startDemo(this.demoOffset)}setVolume(t){this.volume=t,this.output&&this.context&&this.output.gain.setTargetAtTime(t,this.context.currentTime,.05)}get playback(){if(this.element)return{position:this.element.currentTime,duration:Number.isFinite(this.element.duration)?this.element.duration:0};if(this.kind==="demo"&&this.context&&this.demoBuffer){const t=this.demoBuffer.duration,e=this.paused?this.demoOffset:this.context.currentTime-this.demoStartedAt;return{position:Fe[this.demoTrack].loop||this.repeat==="one"?(e%t+t)%t:Math.max(0,Math.min(t,e)),duration:t}}return{position:0,duration:0}}seek(t){const{duration:e}=this.playback;if(!e)return;const n=Math.max(0,Math.min(e-.01,t));if(this.element)this.element.currentTime=n;else if(this.kind==="demo"){if(this.paused){this.demoOffset=n;return}const s=this.source;s.stop(),s.disconnect(),this.startDemo(n)}}stop(){this.release()}}const uu={type:"change"},bc={type:"start"},Id={type:"end"},rr=new _c,du=new Hn,Bv=Math.cos(70*bi.DEG2RAD),Ie=new B,ln=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Do=1e-6;class zv extends mm{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Is.ROTATE,MIDDLE:Is.DOLLY,RIGHT:Is.PAN},this.touches={ONE:As.ROTATE,TWO:As.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new oi,this._lastTargetPosition=new B,this._quat=new oi().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Il,this._sphericalDelta=new Il,this._scale=1,this._panOffset=new B,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new B,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hv.bind(this),this._onPointerDown=Gv.bind(this),this._onPointerUp=Vv.bind(this),this._onContextMenu=Kv.bind(this),this._onMouseWheel=qv.bind(this),this._onKeyDown=Yv.bind(this),this._onTouchStart=$v.bind(this),this._onTouchMove=Zv.bind(this),this._onMouseDown=Wv.bind(this),this._onMouseMove=Xv.bind(this),this._interceptControlDown=Jv.bind(this),this._interceptControlUp=Qv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();const t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(uu),this.update(),this.state=ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ln:n>Math.PI&&(n-=ln),s<-Math.PI?s+=ln:s>Math.PI&&(s-=ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Ie.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(rr.origin.copy(this.object.position),rr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rr.direction))<Bv?this.object.lookAt(this.target):(du.setFromNormalAndCoplanarPoint(this.object.up,this.target),rr.intersectPlane(du,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Do||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Do||this._lastTargetPosition.distanceToSquared(this.target)>Do?(this.dispatchEvent(uu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ie.copy(s).sub(this.target);let a=Ie.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,a=e-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Gv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Hv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Vv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Id),this.state=ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Wv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case Is.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case Is.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(bc)}function Xv(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function qv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(bc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Id))}function Yv(i){this.enabled!==!1&&this._handleKeyDown(i)}function $v(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case As.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case As.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case As.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case As.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(bc)}function Zv(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function Kv(i){this.enabled!==!1&&i.preventDefault()}function Jv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const xi=512,jv=.62,fu={value:.15,width:7},tM=.022,eM=.003,nM=[{azimuth:[-150,-110],elevation:[-4,22],value:.32},{azimuth:[105,140],elevation:[-2,16],value:.22}],Io={azimuth:[-78,-30],elevation:[30,35],value:1.35},or={azimuth:58,elevation:26,radius:2.2,value:1.6},lr=180/Math.PI,Hl=(i,t)=>{const e=Math.min(1,Math.max(0,t/i+.5));return e*e*(3-2*e)},cr=(i,[t,e],n)=>Hl(n,i-t)*Hl(n,e-i);function iM(i,t,e,n){const s=Math.asin(Math.max(-1,Math.min(1,t)))*lr,a=Math.atan2(i,-e)*lr;let r=s<0?tM:eM;r+=fu.value*Math.exp(-((s/fu.width)**2))*(.55+.45*Math.cos(a/lr));for(const c of nM)r+=c.value*cr(a,c.azimuth,3)*cr(s,c.elevation,3);r+=Io.value*cr(a,Io.azimuth,n)*cr(s,Io.elevation,n);const o=(a-or.azimuth)*Math.cos(s/lr),l=s-or.elevation;return r+=or.value*Hl(n*.6,or.radius-Math.hypot(o,l)),r}function sM(i,t,e,n){const s=(_,E,R)=>Math.max(0,i*_+t*E+e*R),a=Math.max(.6,Math.min(1.6,2.2/Math.max(.7,n))),r=.5+.5*t,o=.86+.14*(-i*.7+e*.4),l=(.09+.27*Math.pow(r,1.35))*o;let c=l*.92,d=l*.97,f=l*1.05;const h=s(-.54,.72,.44),u=Math.pow(h,3.2)*.55,m=Math.pow(h,20*a)*1.05,x=Math.pow(h,110*a)*1.15;c+=u*.95+(m+x)*.99,d+=u*.99+(m+x)*1,f+=u*1.05+(m+x)*1.03;const p=s(.68,.48,.55),g=Math.pow(p,4.5)*.34,w=Math.pow(p,34*a)*.52;c+=g*.9+w*.94,d+=g*.96+w*.98,f+=g*1.06+w*1.05;const A=s(.16,.86,-.48),M=Math.pow(A,7)*.42,S=Math.pow(A,42*a)*.65;c+=(M+S)*.96,d+=(M+S)*.99,f+=(M+S)*1.04;const b=s(.45,-.62,.64),T=Math.pow(b,3)*.18;return c+=T*1.08,d+=T*.99,f+=T*.88,[c,d,f]}function Uo(i,t,e="chrome"){const n=t?.image??document.createElement("canvas");n.width=n.height=xi;const s=n.getContext("2d"),a=s.createImageData(xi,xi),r=Math.min(1,Math.max(0,i)),o=e==="matte"?14-5*r:e==="mercury"?2.4-1.7*r:4-3.4*r,l=e==="matte"?.34:jv,c=f=>{const h=f/(1+f*.22),u=h<=.0031308?12.92*h:1.055*Math.pow(Math.min(1,h),1/2.4)-.055;return Math.round(Math.min(1,Math.max(0,u))*255)};for(let f=0;f<xi;f++)for(let h=0;h<xi;h++){const u=(h+.5)/xi*2-1,m=1-(f+.5)/xi*2,x=u*u+m*m,p=(f*xi+h)*4;if(x>1){a.data[p]=a.data[p+1]=a.data[p+2]=0,a.data[p+3]=255;continue}const g=Math.sqrt(1-x),w=2*g*u,A=2*g*m,M=2*g*g-1;if(e==="mercury"){const[S,b,T]=sM(w,A,M,o),_=.94;a.data[p]=c(Math.max(0,S*_)),a.data[p+1]=c(Math.max(0,b*_)),a.data[p+2]=c(Math.max(0,T*_))}else{let S=iM(w,A,M,o);e==="matte"&&(S=Math.min(.45,S*.42)+.025*(.5+.5*m));const b=Math.max(0,l*S),T=b<=.0031308?12.92*b:1.055*Math.pow(Math.min(1,b),1/2.4)-.055,_=Math.round(Math.min(1,T)*255);a.data[p]=a.data[p+1]=a.data[p+2]=_}a.data[p+3]=255}s.putImageData(a,0,0);const d=t??new ud(n);return d.colorSpace=sn,d.needsUpdate=!0,d}const Ue=160,Er=2,_e=Ue*Er,Fi=30,ys=Math.PI*2,aM=1/240,rM=.06,oM=24,xt=96,Ne=3.6,oe=2*Ne/xt,No=[-1,1,-xt,xt],Oi=.12,pu=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};class lM{mesh;geometry=new Mn;position;ringS=new Float32Array(Fi+1);cos=new Float32Array(_e);sin=new Float32Array(_e);radii=new Float32Array(_e);edgeX=new Float32Array(Ue);edgeZ=new Float32Array(Ue);segX=new Float32Array(Ue);segZ=new Float32Array(Ue);segInv=new Float32Array(Ue);segLen=new Float32Array(Ue);cellStart=new Int32Array(xt*xt+1);cellItems=new Int32Array(Ue*64);fill=new Int32Array(xt*xt);box=new Int32Array(4);lo=0;hi=xt;normal;index;u=new Float32Array(xt*xt);phi=new Float32Array(xt*xt);diag=new Float32Array(xt*xt);band=new Uint8Array(xt*xt);su=new Float64Array(3);se=new Float64Array(3);gy=new Float32Array(xt*xt);gv=new Float32Array(xt*xt);gin=new Uint8Array(xt*xt);tmp=new Float32Array(xt*xt);restArea=0;q=1;vq=0;sx=0;lastH=0;lastRef=1;sz=0;vsx=0;vsz=0;cx=0;cz=0;cvx=0;cvz=0;started=!1;meanRadius=1;maxRadius=1;cost=0;constructor(t){const e=1+_e*Fi;this.position=new Float32Array(e*3);for(let a=0;a<=Fi;a++)this.ringS[a]=Math.sin(Math.PI/2*(a/Fi));for(let a=0;a<_e;a++)this.cos[a]=Math.cos(a/_e*ys),this.sin[a]=Math.sin(a/_e*ys);const n=[],s=(a,r)=>1+(r-1)*_e+(a%_e+_e)%_e;for(let a=0;a<_e;a++)n.push(0,s(a+1,1),s(a,1));for(let a=1;a<Fi;a++)for(let r=0;r<_e;r++){const o=s(r,a),l=s(r+1,a),c=s(r,a+1),d=s(r+1,a+1);n.push(o,l,d,o,d,c)}this.index=new Uint32Array(n),this.normal=new Float32Array(e*3),this.geometry.setIndex(new vn(this.index,1)),this.geometry.setAttribute("position",new vn(this.position,3).setUsage(oh)),this.geometry.setAttribute("normal",new vn(this.normal,3).setUsage(oh)),this.mesh=new Ce(this.geometry,t),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1}get height(){return this.lastH}swayAt(t,e){const n=Math.min(1.6,Math.max(0,t)/this.lastRef),s=n*Math.sqrt(n);return e.x=this.sx*s,e.z=this.sz*s,e}excite(t,e,n,s=.45){const a=s*s;for(let r=0;r<xt;r++)for(let o=0;o<xt;o++){const l=r*xt+o;if(!this.gin[l])continue;const c=-Ne+(o+.5)*oe-t,d=-Ne+(r+.5)*oe-e;this.gv[l]+=n*Math.exp(-(c*c+d*d)/a)}}carried={x:0,z:0};nudge(t,e){this.vq-=t*2.4,this.vsx+=Math.cos(e)*t*1.6,this.vsz+=Math.sin(e)*t*1.6}indexSegments(){const t=this.cellStart,e=this.cellItems,n=Oi+oe;t.fill(0);const s=(o,l)=>{const c=(o+1)%Ue;l[0]=Math.max(0,Math.floor((Math.min(this.edgeX[o],this.edgeX[c])-n+Ne)/oe)),l[1]=Math.min(xt-1,Math.floor((Math.max(this.edgeX[o],this.edgeX[c])+n+Ne)/oe)),l[2]=Math.max(0,Math.floor((Math.min(this.edgeZ[o],this.edgeZ[c])-n+Ne)/oe)),l[3]=Math.min(xt-1,Math.floor((Math.max(this.edgeZ[o],this.edgeZ[c])+n+Ne)/oe))},a=this.box;for(let o=0;o<Ue;o++){s(o,a);for(let l=a[2];l<=a[3];l++)for(let c=a[0];c<=a[1];c++)t[l*xt+c+1]++}for(let o=0;o<xt*xt;o++)t[o+1]+=t[o];const r=this.fill;r.set(t.subarray(0,xt*xt));for(let o=0;o<Ue;o++){s(o,a);for(let l=a[2];l<=a[3];l++)for(let c=a[0];c<=a[1];c++){const d=r[l*xt+c]++;d<e.length&&(e[d]=o)}}}wallDistance(t,e){const n=Math.floor((t+Ne)/oe),s=Math.floor((e+Ne)/oe);if(n<0||s<0||n>=xt||s>=xt)return Oi;const a=s*xt+n,r=this.cellStart[a],o=Math.min(this.cellStart[a+1],this.cellItems.length),l=this.edgeX,c=this.edgeZ,d=this.segX,f=this.segZ,h=this.segInv;let u=Oi*Oi;for(let m=r;m<o;m++){const x=this.cellItems[m],p=t-l[x],g=e-c[x],w=d[x],A=f[x];let M=(p*w+g*A)*h[x];M=M<0?0:M>1?1:M;const S=p-w*M,b=g-A*M,T=S*S+b*b;T<u&&(u=T)}return Math.sqrt(u)}solveSurface(t){const{u:e,phi:n,diag:s,band:a,lo:r,hi:o}=this,l=(d,f)=>Math.min(1,Math.max(.1,d/(d-f)));for(let d=r;d<o;d++)for(let f=r;f<o;f++){const h=d*xt+f;if(a[h]=0,n[h]>=0){e[h]=0;continue}let u=4+t;n[h-1]>=0&&(u+=1/l(n[h],n[h-1])-1),n[h+1]>=0&&(u+=1/l(n[h],n[h+1])-1),n[h-xt]>=0&&(u+=1/l(n[h],n[h-xt])-1),n[h+xt]>=0&&(u+=1/l(n[h],n[h+xt])-1),s[h]=u}const c=1.7;for(let d=0;d<oM;d++)for(let f=0;f<2;f++)for(let h=r;h<o;h++)for(let u=r+(h+f+r&1);u<o;u+=2){const m=h*xt+u;if(n[m]>=0)continue;let x=t;n[m-1]<0&&(x+=e[m-1]),n[m+1]<0&&(x+=e[m+1]),n[m-xt]<0&&(x+=e[m-xt]),n[m+xt]<0&&(x+=e[m+xt]),e[m]+=c*(x/s[m]-e[m])}for(let d=r;d<o;d++)for(let f=r;f<o;f++){const h=d*xt+f;if(n[h]<0)continue;let u=0,m=0;for(let x=0;x<4;x++){const p=h+No[x];n[p]<0&&(u+=e[p]*(1-1/l(n[p],n[h])),m++)}m&&(e[h]=u/m,a[h]=1)}for(let d=r+1;d<o-1;d++)for(let f=r+1;f<o-1;f++){const h=d*xt+f;if(n[h]<0||a[h])continue;let u=0,m=0;for(let x=0;x<4;x++){const p=No[x],g=h+p;a[g]===1&&(u+=2*e[g]-e[g+p],m++)}m&&(e[h]=u/m,a[h]=2)}}smoothGrad(t,e,n,s){const a=(e+Ne)/oe-.5,r=(n+Ne)/oe-.5,o=Math.floor(a),l=Math.floor(r);if(o<1||l<1||o>xt-3||l>xt-3){s[0]=this.sample(t,e,n),s[1]=0,s[2]=0;return}const c=a-o,d=r-l,f=hr(c),h=hr(d),u=ur(c,0),m=ur(d,1);let x=0,p=0,g=0;for(let w=0;w<4;w++){const A=(l-1+w)*xt+o-1,M=t[A],S=t[A+1],b=t[A+2],T=t[A+3],_=f[0]*M+f[1]*S+f[2]*b+f[3]*T;x+=h[w]*_,g+=m[w]*_,p+=h[w]*(u[0]*M+u[1]*S+u[2]*b+u[3]*T)}s[0]=x,s[1]=p/oe,s[2]=g/oe}smoothGrad2(t,e,n,s,a,r){const o=(n+Ne)/oe-.5,l=(s+Ne)/oe-.5,c=Math.floor(o),d=Math.floor(l);if(c<1||d<1||c>xt-3||d>xt-3){a[0]=this.sample(t,n,s),a[1]=0,a[2]=0,r[0]=this.sample(e,n,s),r[1]=0,r[2]=0;return}const f=o-c,h=l-d,u=hr(f),m=hr(h),x=ur(f,0),p=ur(h,1);let g=0,w=0,A=0,M=0,S=0,b=0;for(let T=0;T<4;T++){const _=(d-1+T)*xt+c-1,E=t[_],R=t[_+1],I=t[_+2],L=t[_+3],N=e[_],D=e[_+1],G=e[_+2],Q=e[_+3],$=u[0]*E+u[1]*R+u[2]*I+u[3]*L,z=u[0]*N+u[1]*D+u[2]*G+u[3]*Q;g+=m[T]*$,A+=p[T]*$,w+=m[T]*(x[0]*E+x[1]*R+x[2]*I+x[3]*L),M+=m[T]*z,b+=p[T]*z,S+=m[T]*(x[0]*N+x[1]*D+x[2]*G+x[3]*Q)}a[0]=g,a[1]=w/oe,a[2]=A/oe,r[0]=M,r[1]=S/oe,r[2]=b/oe}sample(t,e,n){const s=(e+Ne)/oe-.5,a=(n+Ne)/oe-.5,r=Math.max(0,Math.min(xt-2,Math.floor(s))),o=Math.max(0,Math.min(xt-2,Math.floor(a))),l=Math.min(1,Math.max(0,s-r)),c=Math.min(1,Math.max(0,a-o)),d=o*xt+r,f=t[d]+(t[d+1]-t[d])*l,h=t[d+xt]+(t[d+xt+1]-t[d+xt])*l;return f+(h-f)*c}update(t,e,n,s){const a=performance.now();t=Math.min(Math.max(t,0),.05);for(let z=0;z<Ue;z++){const k=e[(z+Ue-1)%Ue],W=e[z],H=e[(z+1)%Ue],ot=e[(z+2)%Ue];for(let Pt=0;Pt<Er;Pt++){const Lt=Pt/Er,Nt=Lt*Lt,K=Nt*Lt,et=.5*(2*W+(-k+H)*Lt+(2*k-5*W+4*H-ot)*Nt+(-k+3*W-3*H+ot)*K);this.radii[z*Er+Pt]=Math.min(Ne-2*oe,Math.max(.05,et*n))}const lt=z/Ue*ys;this.edgeX[z]=Math.cos(lt)*e[z]*n,this.edgeZ[z]=Math.sin(lt)*e[z]*n}for(let z=0;z<Ue;z++){const k=(z+1)%Ue,W=this.edgeX[k]-this.edgeX[z],H=this.edgeZ[k]-this.edgeZ[z],ot=W*W+H*H;this.segX[z]=W,this.segZ[z]=H,this.segInv[z]=ot>1e-12?1/ot:0,this.segLen[z]=Math.sqrt(ot)}this.indexSegments();let r=0,o=0,l=0,c=0;for(let z=0;z<_e;z++){const k=this.radii[z];r+=k*k,o+=k*k*k*this.cos[z],l+=k*k*k*this.sin[z],c+=k}o=2/3*o/r,l=2/3*l/r,r*=.5*ys/_e,this.meanRadius=c/_e,this.started||(this.restArea=r,this.cx=o,this.cz=l,this.started=!0);const d=Math.max(1,Math.ceil(t/aM)),f=t/d;if(t>0){const z=(o-this.cx)/t,k=(l-this.cz)/t,W=(z-this.cvx)/t+this.carried.x,H=(k-this.cvz)/t+this.carried.z;this.cx=o,this.cz=l,this.cvx=z,this.cvz=k;const ot=Math.min(1.3,Math.max(.55,Math.pow(this.restArea/r,s.volume))),lt=s.firmness*.55,Pt=s.damping*.7,Lt=s.firmness*.4,Nt=s.damping*.55;for(let ht=0;ht<d;ht++)this.vq+=(lt*(ot-this.q)-Pt*this.vq)*f,this.q+=this.vq*f,this.vsx+=(-Lt*this.sx-Nt*this.vsx-Math.max(-30,Math.min(30,W))*.35)*f,this.vsz+=(-Lt*this.sz-Nt*this.vsz-Math.max(-30,Math.min(30,H))*.35)*f,this.sx+=this.vsx*f,this.sz+=this.vsz*f;this.q=Math.min(1.6,Math.max(.4,this.q));const K=Math.sqrt(this.sx*this.sx+this.sz*this.sz),et=.35;K>et&&(this.sx*=et/K,this.sz*=et/K)}const h=s.thickness*this.q;this.lastH=h,this.lastRef=Math.max(.05,s.thickness);const u=Math.max(.15,.25+.4*s.edge),{gy:m,gv:x,gin:p,tmp:g,u:w,phi:A}=this;let M=0;for(let z=0;z<_e;z++)M=Math.max(M,this.radii[z]);const S=Math.max(1,Math.floor((Ne-M)/oe)-4),b=Math.min(xt-1,xt-S);this.lo=S,this.hi=b,this.maxRadius=M;for(let z=0;z<xt;z++){const k=-Ne+(z+.5)*oe,W=z<S||z>=b;for(let H=0;H<xt;H++){const ot=z*xt+H;if(W||H<S||H>=b){A[ot]=1,p[ot]=0,m[ot]=0,x[ot]=0,w[ot]=0,g[ot]=0;continue}const lt=-Ne+(H+.5)*oe;let Pt=(Math.atan2(k,lt)/ys+1)%1*_e;const Lt=Math.floor(Pt)%_e;Pt-=Math.floor(Pt);const Nt=this.radii[Lt]*(1-Pt)+this.radii[(Lt+1)%_e]*Pt;A[ot]=Math.sqrt(lt*lt+k*k)-Nt,A[ot]>=0&&p[ot]&&(p[ot]=0,m[ot]=0,x[ot]=0,g[ot]=0)}}this.solveSurface(oe*oe/(u*u));for(let z=S;z<b;z++){const k=z*xt;for(let W=S;W<b;W++){const H=k+W;if(!(A[H]>=0)&&!p[H]){let ot=0,lt=0,Pt=0;for(let Lt=0;Lt<4;Lt++){const Nt=H+No[Lt];p[Nt]&&(ot+=m[Nt],lt+=x[Nt],Pt++)}p[H]=1,m[H]=Pt?ot/Pt:0,x[H]=Pt?lt/Pt:0}}}const T=s.firmness,_=s.damping,E=s.ripple*s.ripple/(oe*oe);for(let z=0;z<d;z++){for(let k=S;k<b;k++)for(let W=S;W<b;W++){const H=k*xt+W;if(!p[H])continue;const ot=m[H],lt=(p[H-1]?m[H-1]:0)+(p[H+1]?m[H+1]:0)+(p[H-xt]?m[H-xt]:0)+(p[H+xt]?m[H+xt]:0)-4*ot,Pt=x[H-1]+x[H+1]+x[H-xt]+x[H+xt]-4*x[H];x[H]+=(-T*ot-_*x[H]+E*lt)*f+rM*Pt}for(let k=S;k<b;k++){const W=k*xt;for(let H=S;H<b;H++){const ot=W+H;p[ot]&&(m[ot]+=x[ot]*f)}}}for(let z=S;z<b;z++){const k=z*xt;for(let W=S;W<b;W++){const H=k+W;(!Number.isFinite(m[H])||!Number.isFinite(x[H]))&&(m[H]=0,x[H]=0),g[H]=p[H]?m[H]:0}}const R=this.position,I=this.normal,L=Math.max(.05,s.thickness),N=this.su,D=this.se,G=Math.max(0,s.meniscus),Q=(z,k,W,H,ot,lt,Pt,Lt,Nt)=>{if(G>0&&H<G){const Bt=G-H,ut=G-Math.sqrt(Math.max(0,G*G-Bt*Bt));k+=Lt*ut,W+=Nt*ut;let Gt=Lt*(G-ut),Me=Bt,Wt=Nt*(G-ut);const Jt=Math.sqrt(Gt*Gt+Me*Me+Wt*Wt)||1;Gt/=Jt,Me/=Jt,Wt/=Jt;const ie=pu(.6*G,G,H);ot=Gt+(ot-Gt)*ie,lt=Me+(lt-Me)*ie,Pt=Wt+(Pt-Wt)*ie}const K=Math.min(1.6,H/L),et=K*Math.sqrt(K);R[z*3]=k+this.sx*et,R[z*3+1]=H,R[z*3+2]=W+this.sz*et;const ht=Math.sqrt(ot*ot+lt*lt+Pt*Pt)||1;I[z*3]=ot/ht,I[z*3+1]=lt/ht,I[z*3+2]=Pt/ht},$=(z,k,W,H,ot,lt)=>{const Pt=cM(H),Lt=hM(H),Nt=Math.min(1,H/.45),K=Nt*Nt*(3-2*Nt),et=H<.45?6*Nt*(1-Nt)/.45:0,ht=Math.max(0,h*Pt+D[0]*K),Bt=h*Lt*ot+D[1]*K+D[0]*et*ot,ut=h*Lt*lt+D[2]*K+D[0]*et*lt,Gt=Math.sqrt(ot*ot+lt*lt)||1;Q(z,k,W,ht,-Bt,1,-ut,-ot/Gt,-lt/Gt)};this.smoothGrad2(w,g,0,0,N,D),$(0,0,0,Math.min(1,Math.max(0,N[0])),N[1],N[2]);for(let z=1;z<=Fi;z++){const k=this.ringS[z];for(let W=0;W<_e;W++){const H=1+(z-1)*_e+W,ot=this.radii[W],lt=k*ot*this.cos[W],Pt=k*ot*this.sin[W];if(z===Fi){const Nt=this.radii[(W+_e-1)%_e],et=(this.radii[(W+1)%_e]-Nt)/(2*ys/_e),ht=this.cos[W]*ot+this.sin[W]*et,Bt=this.sin[W]*ot-this.cos[W]*et,ut=Math.sqrt(ht*ht+Bt*Bt)||1;Q(H,lt,Pt,0,ht/ut,0,Bt/ut,ht/ut,Bt/ut);continue}this.smoothGrad2(w,g,lt,Pt,N,D);let Lt=N[0];if(Lt<.3){const Nt=this.wallDistance(lt,Pt);if(Nt<Oi){const K=1-pu(.35*Oi,Oi,Nt);Lt+=(Nt*Math.sqrt(N[1]*N[1]+N[2]*N[2])-Lt)*K}}$(H,lt,Pt,Math.min(1,Math.max(1e-5,Lt)),N[1],N[2])}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.cost=performance.now()-a}}function cM(i){return Math.sqrt(Math.max(0,i*(2-i)))}function hM(i){return Math.min(60,(1-i)/Math.sqrt(Math.max(1e-6,i*(2-i))))}const uM=[new Float64Array(4),new Float64Array(4)];let dM=0;function hr(i){const t=uM[dM^=1],e=i*i,n=e*i,s=1-i;return t[0]=s*s*s/6,t[1]=(3*n-6*e+4)/6,t[2]=(-3*n+3*e+3*i+1)/6,t[3]=n/6,t}const fM=[new Float64Array(4),new Float64Array(4)];function ur(i,t){const e=fM[t];return e[0]=-((1-i)*(1-i))/2,e[1]=(3*i*i-4*i)/2,e[2]=(-3*i*i+2*i+1)/2,e[3]=i*i/2,e}const pM=i=>.12+.15*Math.min(1,Math.max(0,(i-.616)/(.866-.616))),mM=1.85,Vl={dots:"#ff9a2e",ring:"#38d8ff"};class gM{constructor(t=Math.random){this.random=t}random;uniforms={uEyeOn:{value:0},uEyeStyle:{value:0},uEyeColor:{value:new qt(Vl.dots)},uEyeCenter:{value:new Ut},uEyeRight:{value:new Ut(1,0)},uEyeUp:{value:new Ut(0,-1)},uEyeSize:{value:.13},uEyeGap:{value:mM},uEyeStretch:{value:1},uBlink:{value:0},uGaze:{value:new Ut},uHappy:{value:0},uShock:{value:0},uSpiral:{value:0},uSpin:{value:0},uHeart:{value:0},uPeek:{value:0},uStar:{value:0}};on=0;blinkAge=-1;nextBlink=2;doubleBlink=!1;pointer=null;wander={x:0,z:.4,next:2};center={x:0,z:0};gaze={x:0,y:0};sway={x:0,z:0};raise=.12;setStyle(t,e){this.uniforms.uEyeStyle.value=t==="dots"?0:1,this.uniforms.uEyeColor.value.set(e||Vl[t])}look(t,e){this.pointer={x:t,z:e,age:0}}update(t,e,n,s,a={x:0,z:0},r=null){const o=this.uniforms;if(this.on+=((e?1:0)-this.on)*(1-Math.exp(-t*6)),o.uEyeOn.value=this.on,this.on<.001)return;const l=s.matrixWorld.elements,c=Math.hypot(l[0],l[2])||1,d=l[0]/c,f=l[2]/c;o.uEyeRight.value.set(d,f),o.uEyeUp.value.set(f,-d);const h=-l[9];if(o.uEyeStretch.value=1+.75*(Math.min(3,1/Math.max(.33,Math.abs(h)))-1),this.raise=pM(Math.abs(h)),r)return this.express(t,n,a,r);o.uHappy.value=o.uShock.value=o.uSpiral.value=o.uHeart.value=o.uPeek.value=o.uStar.value=0,this.nextBlink-=t,this.blinkAge<0&&this.nextBlink<=0&&(this.blinkAge=0,this.doubleBlink=this.random()<.2,this.nextBlink=2.2+this.random()*3.3);let u=0;if(this.blinkAge>=0){this.blinkAge+=t;const N=this.doubleBlink?.42:.16,D=this.blinkAge%.21/.16;u=this.blinkAge<N&&D<1?Math.sin(Math.PI*D):0,this.blinkAge>=N&&(this.blinkAge=-1)}o.uBlink.value=u;const m=Math.max(.3,n.meanRadius);let x,p;if(this.pointer&&(this.pointer.age+=t)<2.5)x=this.pointer.x,p=this.pointer.z;else{if(this.pointer=null,(this.wander.next-=t)<=0){const N=this.random()<.35,D=this.random()*Math.PI*2,G=m*(1.2+this.random()*1.6);this.wander.x=N?-o.uEyeUp.value.x*3:Math.cos(D)*G,this.wander.z=N?-o.uEyeUp.value.y*3:Math.sin(D)*G,this.wander.next=1.4+this.random()*2.8}x=this.wander.x,p=this.wander.z}const g=o.uEyeUp.value.x*this.raise*m,w=o.uEyeUp.value.y*this.raise*m,A=x-g,M=p-w,S=Math.hypot(A,M)||1,b=Math.min(.1*m,S*.12),T=g+A/S*b,_=w+M/S*b,E=1-Math.exp(-t*12);this.center.x+=(T-this.center.x)*E,this.center.z+=(_-this.center.z)*E,n.swayAt(n.height*.85,this.sway),o.uEyeCenter.value.set(a.x+this.center.x+this.sway.x,a.z+this.center.z+this.sway.z);const R=(A*o.uEyeRight.value.x+M*o.uEyeRight.value.y)/S,I=(A*o.uEyeUp.value.x+M*o.uEyeUp.value.y)/S,L=Math.min(1,S/(m*1.5));this.gaze.x+=(R*L-this.gaze.x)*E,this.gaze.y+=(I*L-this.gaze.y)*E,o.uGaze.value.set(this.gaze.x,this.gaze.y),o.uEyeSize.value=.15*m}express(t,e,n,s){const a=this.uniforms,r=Math.max(.3,e.meanRadius),o=Math.cos(s.tilt),l=Math.sin(s.tilt),c=a.uEyeRight.value,d=a.uEyeUp.value,f=c.x*o-c.y*l,h=c.x*l+c.y*o;c.set(f,h),d.set(h,-f),a.uBlink.value=s.blink,a.uHappy.value=s.happy,a.uShock.value=s.shock,a.uSpiral.value=s.spiral,a.uSpin.value=s.spin,a.uHeart.value=s.heart,a.uPeek.value=s.peek,a.uStar.value=s.star??0;const u=1-Math.exp(-t*12),m=(d.x*this.raise+s.gazeX*.1+s.facingX*.26)*r,x=(d.y*this.raise+s.gazeZ*.1+s.facingZ*.26)*r;this.center.x+=(m-this.center.x)*u,this.center.z+=(x-this.center.z)*u,e.swayAt(e.height*.85,this.sway),a.uEyeCenter.value.set(n.x+this.center.x+this.sway.x,n.z+this.center.z+this.sway.z);const p=s.gazeX*c.x+s.gazeZ*c.y,g=s.gazeX*d.x+s.gazeZ*d.y,w=Math.hypot(p,g),A=w>1?1/w:1;this.gaze.x+=(p*A-this.gaze.x)*u,this.gaze.y+=(g*A-this.gaze.y)*u,a.uGaze.value.set(this.gaze.x,this.gaze.y),a.uEyeSize.value=.15*r*(1+.14*s.wide)}}const xM=`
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
uniform float uStar;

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
// 4-point sparkle star distance (negative inside).
float starDist(vec2 p) {
  vec2 a = abs(p);
  return (pow(a.x, 0.6) + pow(a.y, 0.6)) - 0.92;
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
  if (uStar > 0.001) {
    float st = starDist(o);
    g = mix(g, 0.95 * (1.0 - smoothstep(-0.02, 0.06, st)) + 0.4 * exp(-6.0 * max(st, 0.0)), uStar);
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
  // Pixel 4-point star: ..X.. / .XXX. / XXXXX / .XXX. / ..X..
  float star = step(abs(k.x) + abs(k.y), 2.05);
  float face = max(max(max(uHappy, uShock), closed), max(max(uSpiral, uHeart), uStar));
  vec2 at = mix(c, e, face);
  float lit = mix(mix(max(open_, closed), happy, step(0.5, uHappy)), shock, step(0.5, uShock));
  lit = mix(mix(lit, spiral, step(0.5, uSpiral)), heart, step(0.5, uHeart));
  lit = mix(lit, star, step(0.5, uStar));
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
`,an=[{id:"top-left",name:"左上角",x:0,y:0,rx:.38,ry:.4},{id:"top",name:"上方",x:.5,y:0,rx:.36,ry:.36},{id:"top-right",name:"右上角",x:1,y:0,rx:.38,ry:.4},{id:"right",name:"右側",x:1,y:.5,rx:.34,ry:.4},{id:"bottom-right",name:"右下角",x:1,y:1,rx:.38,ry:.4},{id:"bottom",name:"下方",x:.5,y:1,rx:.36,ry:.36},{id:"bottom-left",name:"左下角",x:0,y:1,rx:.38,ry:.4},{id:"left",name:"左側",x:0,y:.5,rx:.34,ry:.4},{id:"center-left",name:"中央左上",x:.43,y:.43,rx:.32,ry:.38},{id:"center-right",name:"中央右上",x:.57,y:.43,rx:.32,ry:.38},{id:"center-bottom",name:"中央下方",x:.5,y:.6,rx:.36,ry:.3}],Hr=[{name:"電光藍",group:"鮮明",color:"#168CFF",brightness:75},{name:"桃紅",group:"鮮明",color:"#EF25DC",brightness:65},{name:"藍紫",group:"鮮明",color:"#6555FF",brightness:80},{name:"青綠",group:"鮮明",color:"#25E8BF",brightness:65},{name:"橘紅",group:"鮮明",color:"#FF7025",brightness:70},{name:"薄荷綠",group:"鮮明",color:"#28DBAC",brightness:65},{name:"淡紫藍",group:"鮮明",color:"#8D9AFF",brightness:75},{name:"冰青藍",group:"鮮明",color:"#25DCEC",brightness:65},{name:"霧灰",group:"柔和",color:"#BDCADB",brightness:70},{name:"柔青",group:"柔和",color:"#83E2E8",brightness:70},{name:"蜜桃",group:"柔和",color:"#FFC5A3",brightness:70},{name:"奶油黃",group:"柔和",color:"#FFF0A1",brightness:65},{name:"柔薄荷",group:"柔和",color:"#A8E8BE",brightness:70},{name:"櫻花粉",group:"柔和",color:"#F6AECA",brightness:70},{name:"天空藍",group:"柔和",color:"#A1C8FF",brightness:75},{name:"淡紫",group:"柔和",color:"#B6BAFF",brightness:75}];function Ec(i="#A1C8FF",t=75,e=!0){return{background:"appearance",enabled:e,brightness:100,zones:Object.fromEntries(an.map((n,s)=>[n.id,{enabled:!0,color:i,brightness:Math.round(t*(s>=8?1:s%2===0?.8:.9))}]))}}function Ud(i){if(!i||typeof i!="object")return!1;const t=i,e=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<=100;return(t.background===void 0||["appearance","black","white"].includes(t.background))&&typeof t.enabled=="boolean"&&e(t.brightness)&&!!t.zones&&Object.keys(t.zones).length===an.length&&an.every(({id:n})=>{const s=t.zones[n];return!!s&&typeof s.enabled=="boolean"&&/^#[0-9a-f]{6}$/i.test(s.color)&&e(s.brightness)})}const _M=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4;function mu(i){return[1,3,5].map(t=>_M(parseInt(i.slice(t,t+2),16)/255))}const vM=[{id:"volume",name:"音量"},{id:"bass",name:"低頻"},{id:"mid",name:"中頻"},{id:"treble",name:"高頻"}];function MM(){return{sources:[],color:"#168CFF",sensitivity:1,strength:.85,release:.6}}function Dn(){return{mode:"fixed",period:4,depth:.6,sensitivity:1.5,beatDepth:.75,zones:{}}}const wr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));function yM(i,t){const e=Dn();if(!i||typeof i!="object")return e;const n=i,s=(a,r,o,l)=>typeof a=="number"&&Number.isFinite(a)?wr(a,o,l):r;(n.mode==="breathe"||n.mode==="rhythm")&&(e.mode=n.mode),e.period=s(n.period,4,2,12),e.depth=s(n.depth,.6,0,1),e.sensitivity=s(n.sensitivity,e.sensitivity,.5,3),e.beatDepth=s(n.beatDepth,e.beatDepth,0,1);for(const a of t){const r=n.zones?.[a];if(!r||typeof r!="object")continue;const o=MM();e.zones[a]={sources:vM.map(l=>l.id).filter(l=>Array.isArray(r.sources)&&r.sources.includes(l)),color:typeof r.color=="string"&&/^#[0-9a-f]{6}$/i.test(r.color)?r.color:o.color,sensitivity:s(r.sensitivity,o.sensitivity,.5,3),strength:s(r.strength,o.strength,0,1),release:s(r.release,o.release,.1,3)}}return e}class SM{settings=Dn();phase=0;beat=0;configure(t){t.mode!==this.settings.mode&&this.reset(),this.settings={...Dn(),...structuredClone(t)}}reset(){this.phase=0,this.beat=0}step(t,e){if(!Number.isFinite(t)||t<=0)return;if(t=Math.min(t,.1),this.settings.mode==="breathe"){this.phase=(this.phase+t/this.settings.period)%1;return}if(this.settings.mode!=="rhythm")return;const n=o=>Number.isFinite(o)?wr(o):0,s=Math.max(n(e.bass),n(e.volume)*.6),a=wr(.55/this.settings.sensitivity,0,.95),r=wr((s-a)/(1-a));this.beat+=(r-this.beat)*(1-Math.exp(-t*(r>this.beat?30:7)))}get breatheAlpha(){return this.settings.mode==="breathe"?1-this.settings.depth*(.5-.5*Math.cos(this.phase*Math.PI*2)):1}get beatScale(){return this.settings.mode==="rhythm"?1-this.settings.beatDepth*(1-this.beat):1}}const zn=an.length;class bM{uniforms={uResolution:{value:new Ut(1,1)},uViewOffset:{value:new Ut(0,0)},uZoneRect:{value:an.map(t=>new Ee(t.x,t.y,t.rx*1.4,t.ry*1.4))},uZoneColor:{value:an.map(()=>new B)},uZoneGain:{value:new Array(zn).fill(0)},uPulse:{value:new Array(zn).fill(0)},uPulseColor:{value:an.map(()=>new B)},uBase:{value:new B},uLightBase:{value:1},uBreathe:{value:0},uLightScale:{value:1},uLightsOn:{value:0}};mesh;lights=null;dynamics=new SM;motion=!1;constructor(){const t=new rn({uniforms:this.uniforms,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`${Nd}
        void main() {
          vec2 uv = (gl_FragCoord.xy - uViewOffset) / uResolution;
          uv.y = 1.0 - uv.y;
          gl_FragColor = vec4(backdropDisplay(uv), 1.0);
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1});t.toneMapped=!1,this.mesh=new Ce(new $n(2,2),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100}configure(t,e,n){this.lights=t;const s=this.uniforms;s.uBase.value.set(...mu(e)),s.uLightBase.value=n?1:0,an.forEach((a,r)=>{const o=t.zones[a.id];s.uZoneColor.value[r].set(...mu(o.color)),s.uZoneGain.value[r]=t.enabled&&o.enabled?o.brightness/100*(t.brightness/100):0}),t.enabled||this.dynamics.reset(),this.refreshOn()}refreshOn(){const t=this.uniforms;t.uLightsOn.value=t.uZoneGain.value.some(e=>e>0)||t.uPulse.value.some(e=>e>.001)||t.uBreathe.value>0?1:0,this.mesh.visible=t.uLightsOn.value>0}setMotion(t){this.motion=!!t,t&&this.dynamics.configure(t)}update(t,e){const n=this.uniforms,s=this.lights,a=this.motion&&!!s?.enabled;a&&e&&this.dynamics.step(t,e);const r=this.dynamics,o=a?r.settings.mode:"fixed";n.uBreathe.value=o==="breathe"?(1-r.breatheAlpha)*.32:0,n.uLightScale.value=o==="rhythm"?r.beatScale:1,this.refreshOn()}}const Nd=`
uniform vec2 uResolution;
uniform vec2 uViewOffset;
uniform vec4 uZoneRect[${zn}];
uniform vec3 uZoneColor[${zn}];
uniform float uZoneGain[${zn}];
uniform float uPulse[${zn}];
uniform vec3 uPulseColor[${zn}];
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
  for (int i = 0; i < ${zn}; i++) {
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
  for (int i = 0; i < ${zn}; i++) {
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
  for (int i = 0; i < ${zn}; i++) {
    if (uPulse[i] <= 0.001) continue;
    light += uPulseColor[i] * clamp(uPulse[i] * pulseShape(uv, i), 0.0, 1.0);
  }
  return light;
}
`;function ma(i){const t=i,e=(n,s)=>typeof n=="number"&&Number.isFinite(n)?Math.max(0,Math.min(360,n)):s;return{primary:e(t?.primary,200),secondary:e(t?.secondary,40),...typeof t?.opacity=="number"&&Number.isFinite(t.opacity)?{opacity:Math.max(0,Math.min(1,t.opacity))}:{}}}function EM(i,t){if(t%360===0)return i;const[e,n,s]=[1,3,5].map(x=>parseInt(i.slice(x,x+2),16)/255),a=Math.max(e,n,s),r=Math.min(e,n,s),o=a-r,l=(a+r)/2;if(!o)return i;const c=o/(1-Math.abs(2*l-1));let d=(a===e?(n-s)/o+(n<s?6:0):a===n?(s-e)/o+2:(e-n)/o+4)*60;d=((d+t)%360+360)%360;const f=(1-Math.abs(2*l-1))*c,h=f*(1-Math.abs(d/60%2-1)),u=l-f/2;return"#"+(d<60?[f,h,0]:d<120?[h,f,0]:d<180?[0,f,h]:d<240?[0,h,f]:d<300?[h,0,f]:[f,0,h]).map(x=>Math.round((x+u)*255).toString(16).padStart(2,"0")).join("")}const Si=48,wM=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),gu=["#053458","#035696","#0086e0","#11c9ff","#74f4ff","#e9ffff"],xu=["#58400b","#946015","#df9318","#ffbf38","#ffe5a0","#fff9e9"];class TM{uniforms={uNeonOn:{value:0},uNeonDual:{value:0},uNeonOpacity:{value:1},uNeonPower:{value:0},uNeonSpeed:{value:0},uNeonPhase:{value:0},uNeonAxis:{value:new Ut(1,0)},uNeonLo:{value:0},uNeonSpan:{value:1},uNeonBottom:{value:new Array(Si+1).fill(0)},uNeonTop:{value:new Array(Si+1).fill(-1)},uNeonBlue:{value:gu.map(()=>new B)},uNeonGold:{value:xu.map(()=>new B)},uNeonGlowBlue:{value:new B},uNeonGlowGold:{value:new B},uNeonOrigin:{value:new Ut},uNeonScale:{value:1}};rimColor=new qt("#ffffff");finish="black";glow=.4;colors={primary:200,secondary:40};previous=[];px=new Float32Array(0);py=new Float32Array(0);interval=0;speed=0;angle=-.25;phase=0;configure(t,e){t!==this.finish&&this.reset(),this.finish=t,this.colors=e;const n=this.uniforms,s=t==="blue-gold";n.uNeonOn.value=t==="black"?0:1,n.uNeonDual.value=s?1:0,n.uNeonOpacity.value=s?e.opacity??1:1;const a=(r,o)=>{const l=new qt(o);r.set(l.r,l.g,l.b)};gu.forEach((r,o)=>a(n.uNeonBlue.value[o],this.color(r))),xu.forEach((r,o)=>a(n.uNeonGold.value[o],this.color(r,!0))),a(n.uNeonGlowBlue.value,this.color("#008dff")),a(n.uNeonGlowGold.value,this.color("#ffb12b",!0)),this.rimColor.set(t==="black"?"#ffffff":this.color(s?"#a9efff":"#29d9ff"))}color(t,e=!1){return EM(t,e?this.colors.secondary-40:this.colors.primary-200)}reset(){this.previous=[],this.interval=0,this.speed=0,this.angle=-.25,this.phase=0}update(t,e){if(this.interval+=t,this.interval<1/60)return;const n=this.interval;if(this.interval=0,this.previous.length!==e.length){this.previous=e.map(h=>({x:h.x,y:h.y}));return}let s=0,a=0;for(const h of e)s+=h.x/e.length,a+=h.y/e.length;let r=0,o=0,l=0;const c=Math.cos(this.angle),d=Math.sin(this.angle);for(let h=0;h<e.length;h++){const u=e[h],m=this.previous[h],x=(u.x-m.x)/n,p=(u.y-m.y)/n,g=Math.hypot(x,p),w=Math.max(.001,Math.hypot(u.x-s,u.y-a)),A=Math.max(0,(x*(u.x-s)+p*(u.y-a))/w),M=.7+.3*Math.max(0,(x*c+p*d)/Math.max(.001,g)),S=(A*.8+g*.2)*M;S>r&&(r=S,o=x,l=p)}const f=wM((Math.hypot(o,l)-.08)/3.3);if(this.speed+=(f-this.speed)*(1-Math.exp(-n*(f>this.speed?24:12))),f>.06){const h=Math.atan2(l,o),u=Math.atan2(Math.sin(h-this.angle),Math.cos(h-this.angle));this.angle+=u*(1-Math.exp(-n*9))}this.phase=(this.phase+this.speed*n*.9)%1;for(let h=0;h<e.length;h++)this.previous[h].x=e[h].x,this.previous[h].y=e[h].y}frame(t,e,n){const s=this.uniforms;if(s.uNeonOrigin.value.set(e.x,e.z),s.uNeonScale.value=n,this.finish==="black")return;const a=Math.cos(this.angle),r=Math.sin(this.angle);s.uNeonAxis.value.set(a,r),s.uNeonSpeed.value=this.speed,s.uNeonPhase.value=this.phase,s.uNeonPower.value=1.5*this.glow*(.13+this.speed*.72);const o=t.length;this.px.length<o&&(this.px=new Float32Array(o),this.py=new Float32Array(o));const l=this.px,c=this.py;let d=1/0,f=-1/0;for(let x=0;x<o;x++){const p=t[x];l[x]=p.x*a+p.y*r,c[x]=-p.x*r+p.y*a,d=Math.min(d,l[x]),f=Math.max(f,l[x])}const h=Math.max(1e-4,f-d);s.uNeonLo.value=d,s.uNeonSpan.value=h;const u=[];let m;for(let x=0;x<=Si;x++){const p=x/Si,g=d+h*(.06+p*.89);u.length=0;for(let S=0;S<o;S++){const b=(S+1)%o,T=l[S],_=l[b];(T<=g&&_>g||_<=g&&T>g)&&u.push(c[S]+(c[b]-c[S])*(g-T)/(_-T))}if(u.sort((S,b)=>S-b),u.length<2){s.uNeonBottom.value[x]=0,s.uNeonTop.value[x]=-1;continue}let w=u[0],A=u[1],M=1/0;for(let S=0;S+1<u.length;S+=2){const b=u[S],T=u[S+1],_=m===void 0?-(T-b):Math.abs((b+T)*.5-m)-.2*(T-b);_<M&&(M=_,w=b,A=T)}m=(w+A)*.5,s.uNeonBottom.value[x]=w,s.uNeonTop.value[x]=A}}}const _u=`
uniform float uNeonOn;
uniform float uNeonDual;
uniform float uNeonOpacity;
uniform float uNeonPower;
uniform float uNeonSpeed;
uniform float uNeonPhase;
uniform vec2 uNeonAxis;
uniform float uNeonLo;
uniform float uNeonSpan;
uniform float uNeonBottom[${Si+1}];
uniform float uNeonTop[${Si+1}];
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
  float fi = t * ${Si}.0, f = fract(fi);
  int i0 = int(fi), i1 = min(i0 + 1, ${Si});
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
`,Wl=1,AM=.62,RM=.5;class CM{mesh;active=!1;length=.25;mask;buffers;halo;haloPass;haloScene=new Ll;white=new Fs({color:"#ffffff"});fade;quad;ortho=new Or(-1,1,1,-1,0,1);fadeScene=new Ll;view=new he;clear=new qt;uniforms={uTrail:{value:null},uHalo:{value:null},uMask:{value:null},uColor:{value:new qt("#39FF14")},uResolution:{value:new Ut(1,1)},uOffset:{value:new Ut(0,0)}};constructor(){const t=()=>new _n(1,1,{type:Nn,depthBuffer:!1});this.mask=new _n(1,1,{type:dn}),this.buffers=[t(),t()],this.halo=t(),this.white.toneMapped=!1,this.fade=new rn({uniforms:{uPrevious:{value:null},uMask:{value:null},uStep:{value:0},uReset:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D uPrevious;
        uniform sampler2D uMask;
        uniform float uStep;
        uniform float uReset;
        varying vec2 vUv;
        void main() {
          float mask = texture2D(uMask, vUv).r;
          float previous = uReset > 0.5 ? 0.0 : texture2D(uPrevious, vUv).r;
          gl_FragColor = vec4(max(previous - uStep, mask), 0.0, 0.0, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.quad=new Ce(new $n(2,2),this.fade),this.quad.frustumCulled=!1,this.fadeScene.add(this.quad),this.haloPass=new rn({uniforms:{uTrail:{value:null},uMask:{value:null},uTexel:{value:new Ut(1,1)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
        }`,depthTest:!1,depthWrite:!1});const e=new Ce(new $n(2,2),this.haloPass);e.frustumCulled=!1,this.haloScene.add(e);const n=new rn({uniforms:this.uniforms,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
          float a = clamp(${AM.toFixed(2)} * pow(core, 1.3) + ${RM.toFixed(2)} * halo * (1.0 - now), 0.0, 1.0);
          if (a < 0.003) discard;
          gl_FragColor = vec4(uColor, a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthTest:!1,depthWrite:!1});n.toneMapped=!1,this.mesh=new Ce(new $n(2,2),n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.mesh.visible=!1}configure(t,e,n){t&&!this.active&&(this.reset=!0),this.active=t,this.mesh.visible=t,this.uniforms.uColor.value.set(e),this.length=Math.max(.05,n)}reset=!0;current=0;update(t,e,n,s,a,r){if(!this.active)return;const o=Math.max(1,Math.round(a.x/2)),l=Math.max(1,Math.round(a.y/2));(this.mask.width!==o||this.mask.height!==l)&&(this.mask.setSize(o,l),this.buffers.forEach(p=>p.setSize(o,l)),this.halo.setSize(o,l),this.reset=!0),n.updateMatrixWorld();const c=!this.view.equals(n.matrixWorld);this.view.copy(n.matrixWorld);const d=n.layers.mask,f=e.background,h=e.overrideMaterial,u=t.getClearAlpha();t.getClearColor(this.clear),n.layers.set(Wl),e.overrideMaterial=this.white,e.background=null,t.setRenderTarget(this.mask),t.setClearColor(0,1),t.clear(),t.render(e,n),n.layers.mask=d,e.overrideMaterial=h,e.background=f;const m=this.buffers[this.current],x=this.buffers[1-this.current];this.fade.uniforms.uPrevious.value=m.texture,this.fade.uniforms.uMask.value=this.mask.texture,this.fade.uniforms.uStep.value=Math.min(1,Math.max(0,s)/this.length),this.fade.uniforms.uReset.value=this.reset||c?1:0,t.setRenderTarget(x),t.render(this.fadeScene,this.ortho),this.haloPass.uniforms.uTrail.value=x.texture,this.haloPass.uniforms.uMask.value=this.mask.texture,this.haloPass.uniforms.uTexel.value.set(1/o,1/l),t.setRenderTarget(this.halo),t.render(this.haloScene,this.ortho),t.setRenderTarget(null),t.setClearColor(this.clear,u),this.current=1-this.current,this.reset=!1,this.uniforms.uTrail.value=x.texture,this.uniforms.uMask.value=this.mask.texture,this.uniforms.uHalo.value=this.halo.texture,this.uniforms.uResolution.value.copy(a),this.uniforms.uOffset.value.copy(r)}}const wc=[{id:"black",name:"黑色亮面",paid:!1},{id:"matte",name:"霧面墨玉",paid:!1},{id:"white-blue",name:"單色流光",paid:!0},{id:"blue-gold",name:"雙色流光",paid:!0},{id:"trail",name:"疾影",paid:!0},{id:"mercury",name:"液態水銀",paid:!0},{id:"iridescent",name:"幻彩油膜",paid:!0},{id:"magma",name:"熔岩餘燼",paid:!0}],ws={color:"#39FF14",length:.25},qi={enabled:!0,color:"#3a352e",opacity:.22,distance:18,softness:14},la={primary:200,secondary:40},ca={primary:210,secondary:305,opacity:1};function PM(){return{...Ec(void 0,void 0,!1),background:"white"}}function Tc(){return{finish:"black",colors:{...la},dualColors:{...ca},trail:{...ws},lights:PM(),backdrop:null}}const LM=i=>wc.some(t=>t.id===i);function vu(i){const t=Tc(),e=i;if(!e||typeof e!="object")return t;if(e.finish==="neon"?t.finish="white-blue":LM(e.finish)&&(t.finish=e.finish),typeof e.backdrop=="string"&&/^#[0-9a-f]{6}$/i.test(e.backdrop)&&(t.backdrop=e.backdrop),e.trail&&typeof e.trail=="object"){const n=e.trail;typeof n.color=="string"&&/^#[0-9a-f]{6}$/i.test(n.color)&&(t.trail.color=n.color),typeof n.length=="number"&&Number.isFinite(n.length)&&(t.trail.length=Math.max(.1,Math.min(.6,n.length)))}if(e.colors&&(t.colors=ma(e.colors)),e.dualColors){const n=ma(e.dualColors);t.dualColors={...n,opacity:n.opacity??1}}return Ud(e.lights)&&(t.lights={...e.lights,background:"white"}),t}function Fd(i){return yM(i,an.map(t=>t.id))}function DM(i){const t=i,e=(n,s,a)=>typeof n=="number"&&Number.isFinite(n)?Math.max(0,Math.min(a,n)):s;return{enabled:typeof t?.enabled=="boolean"?t.enabled:!0,color:typeof t?.color=="string"&&/^#[0-9a-f]{6}$/i.test(t.color)?t.color:qi.color,opacity:e(t?.opacity,qi.opacity,1),distance:e(t?.distance,qi.distance,80),softness:e(t?.softness,qi.softness,32)}}const IM=i=>i.finish==="blue-gold"?i.dualColors:i.colors,Mu=Math.PI*2,yu=48,UM=new B(0,1,0),Fo=1,zs={music:10,pet:17.2},Xl=90;class NM{constructor(t){this.canvas=t;const e=new fv({canvas:t,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=sn,e.toneMapping=ac,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Rs,this.renderer=e,this.scene.add(this.backdrop.mesh),this.matcap=Uo(.6),this.material=new om({matcap:this.matcap}),this.material.toneMapped=!1,this.material.onBeforeCompile=l=>{l.uniforms.uRim=this.rim,l.uniforms.uMeniscus=this.meniscus,l.uniforms.uReference=this.reference,l.uniforms.uRimColor=this.rimColor,l.uniforms.uSurfaceMode=this.surfaceMode,l.uniforms.uSurfaceEnergy=this.surfaceEnergy,l.uniforms.uSurfaceTime=this.surfaceTime,Object.assign(l.uniforms,this.eyes.uniforms,this.backdrop.uniforms,this.neon.uniforms),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying float vHeight;
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
#ifdef USE_INSTANCING
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif
vHeight = vWorld.y;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uRim;
uniform vec3 uRimColor;
uniform float uMeniscus;
uniform mat3 uReference;
uniform float uSurfaceMode;
uniform float uSurfaceEnergy;
uniform float uSurfaceTime;
varying float vHeight;
varying vec3 vWorld;
`+xM+Nd+_u).replace("vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;",`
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
          // Special material finishes (1 = iridescent oil-slick, 2 = magma thermal, 3 = liquid mercury chrome).
          if (uSurfaceMode > 0.5 && uSurfaceMode < 1.5) {
            float fresnel = pow(1.0 - facing, 2.0);
            float phase = (1.0 - facing) * 5.2 + vWorld.x * 0.75 - vWorld.z * 0.55 + uSurfaceTime * 0.45 + uSurfaceEnergy * 1.4;
            vec3 irid = 0.5 + 0.5 * cos(phase + vec3(0.0, 2.094, 4.188));
            outgoingLight += irid * (0.14 + 0.72 * fresnel) * (0.85 + 0.45 * uSurfaceEnergy);
          } else if (uSurfaceMode > 1.5 && uSurfaceMode < 2.5) {
            vec3 wn = transpose(mat3(viewMatrix)) * normal;
            float slope = 1.0 - clamp(wn.y, 0.0, 1.0);
            float vein = 0.5 + 0.5 * sin(vWorld.x * 5.5 + sin(vWorld.z * 4.5 + uSurfaceTime * 1.1) * 1.6);
            float heat = clamp(pow(slope, 1.5) * 1.15 + pow(1.0 - facing, 2.5) * 0.5 + vein * slope * 0.45, 0.0, 1.0);
            heat *= 0.72 + 0.55 * uSurfaceEnergy;
            vec3 ember = mix(vec3(0.55, 0.05, 0.0), vec3(1.0, 0.42, 0.04), smoothstep(0.15, 0.65, heat));
            ember = mix(ember, vec3(1.0, 0.88, 0.45), smoothstep(0.65, 1.05, heat));
            outgoingLight = outgoingLight * (1.0 - 0.45 * smoothstep(0.2, 0.9, heat)) + ember * smoothstep(0.12, 0.95, heat) * 1.15;
          } else if (uSurfaceMode > 2.5) {
            // Liquid mercury: clean metallic contrast + soft Fresnel chrome rim without any dark inner ring.
            vec3 wn = transpose(mat3(viewMatrix)) * normal;
            float fresnel = pow(1.0 - facing, 3.5);
            outgoingLight = pow(max(outgoingLight, vec3(0.0)), vec3(1.12)) * 1.14;
            float specLine = pow(max(0.0, dot(normalize(wn), normalize(vec3(-0.45, 0.82, 0.35)))), 22.0);
            outgoingLight += vec3(0.92, 0.96, 1.02) * (specLine * 0.35 + fresnel * 0.2);
          }
          // Background lights reflected where the surface turns away (the
          // silhouette): look up the backdrop just beside this pixel.
          vec2 screenUv = (gl_FragCoord.xy - uViewOffset) / uResolution;
          screenUv.y = 1.0 - screenUv.y;
          float graze = smoothstep(0.55, 0.95, -reflected.z);
          float mirrorGain = uSurfaceMode > 2.5 ? 0.92 : 0.62;
          outgoingLight += mirrorGain * graze * backdropLight(screenUv + vec2(reflected.x, -reflected.y) * 0.3);
          // Paid finishes: the flowing light ribbons, painted over the gloss.
          vec4 neonLit = neonLight(vWorld.xz);
          outgoingLight = neonLit.rgb + outgoingLight * (1.0 - neonLit.a);
          // Pet eyes: glow projected straight down onto the top surface.
          outgoingLight += uEyeColor * 1.3 * petEyes(vWorld, transpose(mat3(viewMatrix)) * normal);
          #include <opaque_fragment>`)},this.body=new lM(this.material),this.body.mesh.layers.enable(Wl),this.scene.add(this.body.mesh),this.scene.add(this.trail.mesh);const n=new Dr(1,28,18);this.drops=new Kp(n,this.material,yu),this.drops.castShadow=!0,this.drops.count=0,this.drops.layers.enable(Wl),this.drops.frustumCulled=!1,this.scene.add(this.drops),this.toyGroup=new aa;const s=new Ce(new Dr(.16,24,18),new Fs({color:"#ffd166"}));s.position.y=.16,s.castShadow=!0,this.toyRing=new Ce(new yc(.2,.3,32),new Fs({color:"#ff9a2e",transparent:!0,opacity:.65,side:Wn,depthWrite:!1})),this.toyRing.rotation.x=-Math.PI/2,this.toyRing.position.y=.008,this.toyGroup.add(s,this.toyRing),this.toyGroup.visible=!1,this.scene.add(this.toyGroup),this.key=new um("#ffffff",0),this.key.position.set(-3.5,9,4.5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1536,1536),this.key.shadow.radius=14,this.key.shadow.blurSamples=16,this.key.shadow.bias=-4e-4;const a=this.key.shadow.camera;a.left=-7,a.right=7,a.top=7,a.bottom=-7,a.near=1,a.far=24,this.scene.add(this.key),this.scene.add(this.key.target),this.lightOffset.copy(this.key.position);const r=new Ce(new Mc(1,64),new jp({color:"#3a352e",opacity:.22}));r.scale.setScalar(6.5),r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.scene.add(r),this.ground=r;const o=new rn({uniforms:this.neon.uniforms,vertexShader:"varying vec3 vWorld; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vWorld;
${_u}
        void main() {
          vec4 light = neonLight(vWorld.xz);
          if (light.a < 0.002) discard;
          gl_FragColor = vec4(light.rgb / light.a, light.a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1});o.toneMapped=!1,this.glow=new Ce(new $n(13,13),o),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.glow.visible=!1,this.scene.add(this.glow),this.contact=new Ce(new $n(1,1),new Fs({map:FM(),transparent:!0,depthWrite:!1,opacity:.55,color:"#1b1814"})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.002,this.contact.renderOrder=-1,this.scene.add(this.contact),this.controls=new zv(this.camera,t),this.controls.enablePan=!1,this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enableZoom=!1,this.controls.minDistance=4,this.controls.maxDistance=24,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2-.12,this.controls.target.set(0,.25,0),this.controls.addEventListener("start",()=>{this.dragging=!0}),this.controls.addEventListener("end",()=>{this.dragging=!1}),this.camera.position.set(0,.25,this.distance),this.setElevation(this.elevation)}canvas;renderer;scene=new Ll;camera=new xn(30,1,.1,100);controls;body;eyes=new gM;backdrop=new bM;neon=new TM;trail=new CM;lastDt=1/60;rimColor={value:new qt("#ffffff")};ground;glow;material;matcap;matcapVariant="chrome";gloss=-1;rim={value:1};meniscus={value:0};surfaceMode={value:0};surfaceEnergy={value:0};surfaceTime={value:0};reference={value:OM(38)};drops;toyGroup;toyRing;key;contact;matrix=new he;quat=new oi;dropPos=new B;dropScale=new B;offset=new B;spherical=new Il;lightOffset=new B;region=null;clearAll=!1;width=0;height=0;focus=new B;focusNdc=new B;elevation=Xl;azimuth=0;drift=!1;driftTime=0;driftLast={azimuth:0,polar:0};dragging=!1;distance=zs.music;distanceTarget=zs.music;setElevation(t){this.elevation=t;const e=bi.degToRad(Math.min(89.9,t)),n=this.controls?.target??new B(0,.25,0),s=this.camera.position.clone().sub(n);Math.hypot(s.x,s.z)>.001&&(this.azimuth=Math.atan2(s.x,s.z));const a=s.length()>.1?s.length():this.distance;this.camera.position.set(n.x+Math.sin(this.azimuth)*Math.cos(e)*a,n.y+Math.sin(e)*a,n.z+Math.cos(this.azimuth)*Math.cos(e)*a),this.camera.lookAt(n),this.controls?.update()}setDrift(t){t!==this.drift&&(this.drift=t,this.driftTime=0,this.driftLast={azimuth:0,polar:0})}sway(t){if(!this.drift||this.dragging)return;this.driftTime+=t;const e=this.driftTime,n=Math.min(1,e/6),s=n*.45*Math.sin(Mu*e/48),a=n*.38*(1-Math.cos(Mu*e/67))/2,r=s-this.driftLast.azimuth,o=a-this.driftLast.polar;this.driftLast={azimuth:s,polar:a};const l=this.controls.target,c=this.offset.copy(this.camera.position).sub(l);this.spherical.setFromVector3(c),this.spherical.theta+=r,this.spherical.phi=bi.clamp(this.spherical.phi+o,Math.max(.05,this.controls.minPolarAngle),this.controls.maxPolarAngle),this.camera.position.copy(l).add(c.setFromSpherical(this.spherical))}setDistance(t){this.distanceTarget=t}resetView(){this.camera.position.set(0,.25,this.distanceTarget),this.setElevation(Xl)}setLook(t){this.rim.value=Math.max(0,t.rim);const e=bi.clamp(t.gloss,0,1);Math.abs(e-this.gloss)<.005||(this.gloss=e,Uo(e,this.matcap,this.matcapVariant))}setFinish(t){const e=t.backdrop??(t.finish==="black"||t.finish==="matte"?"#e9e7e3":"#f2f4f6");this.backdrop.configure(t.lights,e,!0);const n=t.finish==="white-blue"||t.finish==="blue-gold";this.neon.configure(n?t.finish:"black",IM(t)),this.rimColor.value.copy(t.finish==="magma"?new qt("#ff8a2b"):t.finish==="mercury"?new qt("#9bb0c6"):this.neon.rimColor),this.glow.visible=n,this.trail.configure(t.finish==="trail",t.trail.color,t.trail.length);const s=t.finish==="mercury"?"mercury":t.finish==="matte"?"matte":"chrome";s!==this.matcapVariant&&(this.matcapVariant=s,Uo(Math.max(0,this.gloss<0?.6:this.gloss),this.matcap,s)),this.surfaceMode.value=t.finish==="iridescent"?1:t.finish==="magma"?2:t.finish==="mercury"?3:0,this.renderer.setClearColor(e)}setSurfaceEnergy(t){this.surfaceEnergy.value=Math.max(0,Math.min(1.5,t))}setToy(t,e=0,n=0){if(this.toyGroup.visible=t,!t)return;const s=1+.16*Math.sin(this.surfaceTime.value*6);this.toyGroup.position.set(e,0,n),this.toyRing.scale.setScalar(s)}setShadow(t){const e=this.ground.material;e.color.set(t.color),e.opacity=t.opacity,this.ground.visible=t.enabled&&t.opacity>0;const n=Math.hypot(3.5,4.5),s=t.distance/18*n,a=new B(-3.5/n*s,9,4.5/n*s).normalize();this.lightOffset.copy(a.multiplyScalar(Math.hypot(3.5,9,4.5))),this.key.position.copy(this.lightOffset),this.key.shadow.radius=Math.max(1,t.softness),this.key.shadow.blurSamples=t.softness<1?4:16;const r=this.contact.material;r.visible=t.enabled,r.opacity=Math.min(1,.55*t.opacity/.22),r.color.set(t.color).multiplyScalar(.45)}resize(){const t=this.canvas.clientWidth,e=this.canvas.clientHeight;return!t||!e||t===this.width&&e===this.height?!1:(this.width=t,this.height=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=t/e<.8?54:30,this.camera.clearViewOffset(),this.clearAll=!0,!0)}update(t,e,n,s,a,r=null,o){this.lastDt=t,this.surfaceTime.value+=t;const l=r?{x:r.x,z:r.z}:{x:0,z:0};this.body.mesh.position.set(l.x,0,l.z),this.body.carried.x=(r?.ax??0)+(o?.ax??0),this.body.carried.z=(r?.az??0)+(o?.az??0),this.body.update(t,e,n*Fo,a),this.camera.updateMatrixWorld(),this.eyes.update(t,!!r,this.body,this.camera,l,r?.expression??null),this.meniscus.value=Math.max(0,a.meniscus);const c=this.body.meanRadius;this.contact.scale.set(c*2.7,c*2.7,1),this.contact.position.set(l.x,.002,l.z),this.glow.position.set(l.x,.004,l.z);let d=this.body.maxRadius;const f=n*Fo;for(const S of s)d=Math.max(d,Math.hypot(S.x*f-l.x,S.y*f-l.z)+Math.max(S.rx,S.ry)*f*Math.max(.01,a.dropSize/100));this.key.position.set(l.x+this.lightOffset.x,this.lightOffset.y,l.z+this.lightOffset.z),this.key.target.position.set(l.x,0,l.z);const h=this.lightOffset,u=Math.hypot(h.x,h.z),m=this.body.height*1.6*u/Math.max(.1,h.y);this.ground.scale.setScalar(Math.min(6.5,d+m+.6)),this.ground.position.set(l.x,0,l.z),this.focus.set(l.x,.2,l.z);let x=0;const p=n*Fo,g=Math.max(.01,a.dropSize/100);for(const S of s){if(x>=yu)break;if(S.ry*p<.004)continue;const b=S.rx*p*g,T=S.ry*p*g,_=Math.min(b,T)*.8;this.quat.setFromAxisAngle(UM,-S.angle),this.matrix.compose(this.dropPos.set(S.x*p,_*.72,S.y*p),this.quat,this.dropScale.set(b,_,T)),this.drops.setMatrixAt(x++,this.matrix)}this.drops.count=x,this.drops.instanceMatrix.needsUpdate=!0,this.sway(t);const w=this.controls.target,A=this.offset.copy(this.camera.position).sub(w),M=A.length();if(Math.abs(M-this.distanceTarget)>.001){const S=Math.abs(M-this.distanceTarget)<.01?this.distanceTarget:M+(this.distanceTarget-M)*(1-Math.exp(-t*5));this.camera.position.copy(w).add(A.multiplyScalar(S/M))}this.controls.update()}setRegion(t){t&&this.region&&t.x===this.region.x&&t.y===this.region.y&&t.w===this.region.w&&t.h===this.region.h&&t.zoom===this.region.zoom||!t&&!this.region||(this.region=t,this.clearAll=!0,t||this.camera.clearViewOffset())}render(){const t=this.renderer,e=this.width,n=this.height,s=t.getPixelRatio();if(!e||!n)return;const a=this.backdrop.uniforms.uResolution.value,r=this.backdrop.uniforms.uViewOffset.value;if(this.clearAll&&(t.setScissorTest(!1),t.setViewport(0,0,e,n),t.clear(),this.clearAll=!1),this.region){const o=this.region,l=n-o.y-o.h;this.camera.clearViewOffset(),this.focusNdc.copy(this.focus).project(this.camera);const c=(this.focusNdc.x+1)/2*e,d=(1-this.focusNdc.y)/2*n,f=o.zoom??1;this.camera.setViewOffset(e*f,n*f,c*f-o.w/2,d*f-o.h/2,o.w,o.h),t.setViewport(o.x,l,o.w,o.h),t.setScissor(o.x,l,o.w,o.h),t.setScissorTest(!0),a.set(Math.round(o.w*s),Math.round(o.h*s)),r.set(Math.round(o.x*s),Math.round(l*s))}else t.setScissorTest(!1),t.setViewport(0,0,e,n),t.getDrawingBufferSize(a),r.set(0,0);this.trail.update(t,this.scene,this.camera,this.lastDt,a,r),t.render(this.scene,this.camera)}toNdc(t,e,n){const s=this.canvas.getBoundingClientRect(),a=this.region,r=t-s.left-(a?.x??0),o=e-s.top-(a?.y??0),l=a?.w??s.width,c=a?.h??s.height;return n.set(r/l*2-1,-(o/c)*2+1)}}function FM(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(0,0,0,0.9)"),n.addColorStop(.35,"rgba(0,0,0,0.55)"),n.addColorStop(.62,"rgba(0,0,0,0.12)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new ud(t);return s.colorSpace=sn,s}function OM(i){const t=bi.degToRad(i),e=new xn;return e.position.set(0,Math.sin(t),Math.cos(t)),e.lookAt(0,0,0),e.updateMatrixWorld(!0),new Vt().setFromMatrix4(e.matrixWorldInverse)}const kM={"Idle Breathe":"陪在你身邊","Random Glance":"看看旁邊","Notice User":"注意到你了","Curious Approach":"讓我看看",Recoil:"嚇了一跳","Happy Bounce":"好開心","Sleepy Settle":"打瞌睡中","Wake Up":"醒來陪你"},Se=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),gn=i=>(i=Se(i),i*i*(3-2*i));class BM{constructor(t=Math.random,e="original"){this.random=t,this.personality=e,this.nextGlance=1+t()}random;personality;state="Idle Breathe";phase="reach";energy=1;autonomousTrip=!1;summoned=!1;get summoning(){return this.summoned}get travelling(){return this.summoned||this.autonomousTrip&&this.state==="Curious Approach"&&this.phase==="follow"}summonFacing={x:0,y:0};summonStyle="call";summon(t=0,e=0,n="call"){this.summoned=!0,this.autonomousTrip=!1,this.pressed=!1,this.taps=[],this.tapReaction=!1,this.pointer={x:t,y:e},this.awakeGrace=Math.max(this.awakeGrace,6),this.summonStyle=n,this.watching=!1,this.sleepTouch=!1,n==="hold"&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"?this.enter("Curious Approach"):this.enter(this.state==="Sleepy Settle"||this.state==="Wake Up"?"Wake Up":"Notice User")}watching=!1;watch(t,e){this.summoned=!1,this.autonomousTrip=!1,this.pointer={x:t,y:e},this.watching=!0,this.awakeGrace=Math.max(this.awakeGrace,6),this.enter(this.state==="Sleepy Settle"?"Wake Up":"Notice User")}unwatch(){this.watching&&(this.watching=!1,this.state==="Notice User"&&this.enter("Idle Breathe"))}stunned=0;stun(t){this.stunned=Math.max(this.stunned,t)}dragDamp=0;sleepTouch=!1;sleepTapAt=-9;peekUntil=0;startleAt=-9;get asleep(){return this.state==="Sleepy Settle"}get peek(){const t=this.peekUntil-this.time;return t<=0?0:Math.min(1,t/.25,(1.4-t)/.15)}get startled(){return this.time-this.startleAt<.55}startleSound(){if(this.summoned=!1,this.autonomousTrip=!1,this.state==="Sleepy Settle"){this.startleAt=this.time,this.enter("Wake Up");return}this.recoilDirection={x:0,y:-1},this.enter("Recoil")}noticeSound(){if(this.state==="Sleepy Settle"){this.peekUntil=this.time+1.4;return}["Idle Breathe","Random Glance"].includes(this.state)&&(this.pointer={x:this.body.x,y:this.body.y+this.body.radius*1.4},this.autonomousTrip=!1,this.enter("Notice User"))}celebrate(){this.summoned=!1,this.autonomousTrip=!1,this.awakeGrace=Math.max(this.awakeGrace,5),this.enter("Happy Bounce")}trip="walk";nextRun=!1;nextSteps=!0;stepRoute={x:0,y:0,dx:0,dy:0};tripDuration=6;inspectDuration=1;resting=!1;tapReaction=!1;wakeShape={x:1,y:1,bounce:0};awakeGrace=0;get charging(){return this.state==="Sleepy Settle"&&this.age>=4}get running(){return this.state==="Curious Approach"&&this.autonomousTrip&&this.trip==="run"&&this.phase==="follow"}get status(){let t=kM[this.state];return this.summoned&&this.state!=="Wake Up"&&(t="來找你了"),this.state==="Curious Approach"&&this.autonomousTrip&&(t=this.phase==="inspect"?"觀察一下":this.trip==="run"?"小跑一下":this.trip==="steps"?"一步一步走":"散步探索"),this.state==="Sleepy Settle"?t=this.charging?"睡眠充電中":"找個地方睡覺":this.state==="Idle Breathe"&&this.resting&&(t=this.energy<.2?"玩累了，趴一下":"趴著休息"),{label:t,energy:Math.round(this.energy*100),charging:this.charging}}pose={gazeX:0,gazeY:0,facingX:0,facingY:0,openness:1,tilt:0,size:1,squashX:1,squashY:1,bounce:0,excitement:0,reach:.32};time=0;age=0;nextGlance;gaze={x:0,y:0};pointer={x:0,y:0};pressed=!1;downAt=0;downPoint={x:0,y:0};moved=0;onBody=!1;taps=[];recoilUntil=0;happyUntil=0;hoverUntil=0;phaseAge=0;corner={x:1,y:1};anchor={x:0,y:0};recoilDirection={x:0,y:1};wakeSize=.7;body={x:0,y:0,vx:0,vy:0,width:800,height:600,radius:100,autonomous:!0};enter(t){const e=this.state;this.state=t,this.age=0,this.anchor={x:this.body.x,y:this.body.y},t==="Idle Breathe"&&(this.resting=["Curious Approach","Happy Bounce","Recoil"].includes(e),this.nextGlance=this.resting?1.7+this.random()*.6:1+this.random()*.5),t==="Curious Approach"&&(this.phase="reach",this.phaseAge=0),t==="Sleepy Settle"&&(this.corner={x:this.body.x<0?-1:1,y:1},this.autonomousTrip=!1),t==="Wake Up"&&(this.awakeGrace=4,this.wakeSize=this.pose.size,this.wakeShape={x:this.pose.squashX,y:this.pose.squashY,bounce:this.pose.bounce},this.nextRun=!1)}startTrip(){this.autonomousTrip=!0,this.inspectDuration=.8+this.random()*.7,this.trip=this.nextRun&&this.energy>.2?"run":this.nextSteps?"steps":"walk",this.nextRun=!this.nextRun,this.trip!=="run"&&(this.nextSteps=!this.nextSteps),this.tripDuration=this.trip==="steps"?4.8:this.trip==="run"?2.2+this.random():5+this.random()*2;const t=this.body,e=this.pointer.x-t.x,n=this.pointer.y-t.y,s=Math.max(1,Math.hypot(e,n)),a=Math.min(s,t.radius*1.6);this.stepRoute={x:t.x,y:t.y,dx:e/s*a,dy:n/s*a},this.enter("Curious Approach")}pickTarget(){const t=this.body,e=Math.max(0,t.width/2-t.radius*1.55),n=Math.max(0,t.height/2-t.radius*1.65);this.pointer={x:(t.x>0?-1:1)*e*(.6+this.random()*.35),y:(t.y>0?-1:1)*n*(.3+this.random()*.6)}}touch(t,e,n){if(n&&(this.summoned=!1,this.tapReaction=!1),this.pointer={x:t,y:e},this.autonomousTrip=!1,!n){this.moved=Math.max(this.moved,Math.hypot(t-this.downPoint.x,e-this.downPoint.y)),this.sleepTouch&&this.moved>this.body.radius*1.2&&(this.sleepTouch=!1,this.enter("Wake Up"));return}if(this.pressed=!0,this.downAt=this.time,this.downPoint={x:t,y:e},this.moved=0,this.onBody=Math.hypot(t-this.body.x,e-this.body.y)<this.body.radius*this.pose.size*1.3,this.state==="Sleepy Settle"){this.sleepTouch=!0;return}this.state==="Wake Up"||this.state==="Recoil"||this.enter("Notice User")}release(t=!1){if(!this.pressed)return;if(this.pressed=!1,this.sleepTouch){this.sleepTouch=!1,!t&&this.time-this.downAt<.3&&this.moved<10&&this.onBody&&(this.time-this.sleepTapAt<.45?(this.sleepTapAt=-9,this.peekUntil=0,this.startleAt=this.time,this.enter("Wake Up")):(this.sleepTapAt=this.time,this.peekUntil=this.time+1.4));return}if(t){this.taps=[],this.tapReaction=!1,this.state!=="Sleepy Settle"&&this.enter("Idle Breathe");return}if(this.state==="Recoil"||this.state==="Wake Up"){this.taps=[];return}const e=this.time-this.downAt;if(e<.3&&this.moved<10&&this.onBody){if(this.tapReaction=!0,this.taps=this.taps.filter(n=>this.time-n<.85),this.taps.push(this.time),this.taps.length>=3&&this.time>=this.recoilUntil){const n=this.body.x-this.pointer.x,s=this.body.y-this.pointer.y,a=Math.max(1,Math.hypot(n,s));this.recoilDirection={x:n/a,y:Math.hypot(n,s)<1?1:s/a},this.enter("Recoil"),this.recoilUntil=this.time+3,this.taps=[];return}}else this.taps=[],this.tapReaction=!1;e>.55&&Math.hypot(this.body.x-this.pointer.x,this.body.y-this.pointer.y)<this.body.radius*1.25&&this.time>=this.happyUntil&&this.random()<.75&&(this.enter("Happy Bounce"),this.happyUntil=this.time+6)}hover(t,e){this.pressed||this.time<this.hoverUntil||!["Idle Breathe","Random Glance"].includes(this.state)||Math.hypot(t-this.body.x,e-this.body.y)>this.body.radius*2.5||(this.pointer={x:t,y:e},this.autonomousTrip=!1,this.hoverUntil=this.time+6,this.enter("Notice User"))}step(t,e){if(t=Se(t,0,.05),this.body=e,this.time+=t,this.age+=t,this.phaseAge+=t,this.awakeGrace=Math.max(0,this.awakeGrace-t),this.charging)this.energy=Se(this.energy+t/15);else if(this.state!=="Sleepy Settle"&&this.state!=="Wake Up"){const R=Se(Math.hypot(e.vx,e.vy)/Math.max(1,e.radius),0,3),I=this.running?.022+R*.012:this.state==="Curious Approach"?.008+R*.01:this.state==="Happy Bounce"||this.state==="Recoil"?.02:.004;this.energy=Se(this.energy-t*I)}if(this.stunned>0&&(this.stunned=Math.max(0,this.stunned-t),!this.pressed&&!this.summoned&&!this.watching&&this.state!=="Sleepy Settle"&&(this.state!=="Idle Breathe"&&this.enter("Idle Breathe"),this.resting=!1,this.age=0,this.autonomousTrip=!1)),!e.autonomous&&!this.pressed&&["Random Glance","Sleepy Settle"].includes(this.state)&&this.enter("Idle Breathe"),!e.autonomous&&this.autonomousTrip&&(this.autonomousTrip=!1,this.enter("Idle Breathe")),e.autonomous&&!this.summoned&&!this.pressed&&this.energy<=0&&this.awakeGrace===0&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&this.state!=="Recoil"&&this.enter("Sleepy Settle"),this.state==="Idle Breathe"&&e.autonomous&&this.age>=this.nextGlance?(this.pickTarget(),this.gaze={x:Se((this.pointer.x-e.x)/e.radius,-1,1),y:Se((this.pointer.y-e.y)/e.radius,-.6,.6)},this.enter("Random Glance")):this.state==="Random Glance"&&this.age>.32?this.startTrip():this.state==="Notice User"&&this.age>.32&&!this.watching?this.tapReaction?(this.tapReaction=!1,this.time>=this.happyUntil&&this.random()<.65?(this.enter("Happy Bounce"),this.happyUntil=this.time+6):this.enter("Idle Breathe")):this.enter("Curious Approach"):this.state==="Recoil"&&this.age>.65?this.enter(this.pressed?"Notice User":"Idle Breathe"):this.state==="Happy Bounce"&&this.age>.85?this.enter("Idle Breathe"):this.charging&&this.energy>=1?this.enter("Wake Up"):this.state==="Wake Up"&&this.age>.95&&this.enter(this.watching?"Notice User":this.pressed||this.summoned?"Curious Approach":"Idle Breathe"),this.summoned){const R=Math.max(0,e.width/2-e.radius*1.3),I=Math.max(0,e.height/2-e.radius*1.3);this.pointer={x:Se(this.pointer.x,-R,R),y:Se(this.pointer.y,-I,I)}}const n=e.radius,s=this.pointer.x-e.x,a=this.pointer.y-e.y,r=Math.hypot(s,a);let o=e.x,l=e.y,c=!1,d=.65,f=!1,h=0,u=0,m=0,x=0,p=1,g=0,w=1,A=1,M=1,S=0,b=.03,T=.3;if(this.state==="Idle Breathe"&&!this.pressed&&(f=!0,this.resting)){const R=gn(this.age/.45)*(1-gn((this.age-(this.nextGlance-.28))/.28));A=1+.23*R,M=1-.4*R,S=-.32*R,T=.06,h=.38*Math.sin(Se((this.age-.4)/1.1)*Math.PI)*R,u=.1*R,p=.94,b=.015}if(this.state==="Random Glance"){const R=gn(this.age/.22);h=this.gaze.x*R,u=this.gaze.y*R,g=h*.055*gn((this.age-.18)/.3),o=this.anchor.x,l=this.anchor.y,c=!1,f=!0,d=0}if(["Notice User","Curious Approach","Wake Up"].includes(this.state)&&(h=Se(s/(n*1.2),-1,1),u=Se(a/(n*1.2),-1,1),g=h*.035),this.state==="Notice User"){const R=Math.sin(Math.PI*Se(this.age/.32));A=1+.1*R,M=1-.12*R,S=-.06*R,p=1-.18*R,b=.18,T=.1,f=!0,this.watching&&(g=h*.09,r>n*.12&&(m=s/r*.45,x=a/r*.45))}if(this.summoned&&(r>n*.12&&(this.summonFacing={x:s/r,y:a/r}),m=this.summonFacing.x,x=this.summonFacing.y,h=m,u=x,g=m*.045,f=!0),this.state==="Curious Approach"&&this.summoned){const R=this.summonStyle==="hold";o=this.pointer.x,l=this.pointer.y,c=this.age>=.02,f=!c,d=c?R?1.7:1.1:0,T=R?.12:.35,b=.4,S=R?0:Math.abs(Math.sin(this.age*9))*.025,r<n*.06&&Math.hypot(e.vx,e.vy)<n*.2&&(this.summoned=!1,this.enter(R?"Idle Breathe":"Happy Bounce"),this.awakeGrace=Math.max(this.awakeGrace,3),c=!1,f=!0)}else if(this.state==="Curious Approach")if(this.phase==="reach"&&this.phaseAge>(this.autonomousTrip?.12:.3)&&(this.phase="follow",this.phaseAge=0),this.autonomousTrip&&this.phase==="follow"?(this.phaseAge>this.tripDuration||this.trip!=="steps"&&r<n*.35)&&(this.phase="inspect",this.phaseAge=0):this.phase==="follow"&&(r<n*.4||!this.pressed&&this.phaseAge>1.4)&&(this.phase="inspect",this.phaseAge=0),this.phase==="inspect"&&this.pressed&&r>n*.75&&(this.phase="follow",this.phaseAge=0),this.phase==="inspect"&&!this.pressed&&this.phaseAge>this.inspectDuration)this.autonomousTrip&&this.trip==="run"&&this.energy>.2&&this.time>=this.happyUntil?(this.enter("Happy Bounce"),this.happyUntil=this.time+6):this.enter("Idle Breathe"),this.autonomousTrip=!1;else{const R=this.phase==="inspect"?n*.3:n*.18,I=Math.max(0,1-R/Math.max(1,r));if(o=e.x+s*I,l=e.y+a*I,c=!0,d=this.phase==="reach"?.09:this.phase==="follow"?.72:.1,b=this.phase==="follow"?.32:.1,T=this.phase==="reach"?.5:.75,this.phase==="reach"&&this.autonomousTrip&&(c=!1,f=!0,T=.12),this.phase==="inspect"&&(h=.55*Math.sin(Math.PI*Se(this.phaseAge/this.inspectDuration))*(this.gaze.x<0?-1:1),u=-.15,g=h*.035,p=.92,c=!1,f=!0,T=.06),this.autonomousTrip){if(this.phase==="follow"){const L=.5+.5*gn(this.energy/.25);d=(this.trip==="run"?this.personality==="spiky"?1.25:1:.42)*L,b=(this.trip==="run"?.58:.2)*L,S=this.trip==="run"?Math.abs(Math.sin(this.phaseAge*9))*.035:0,A=.97,M=1.045,r>n*.15&&(m=s/r*.7,x=a/r*.7)}if(T=this.trip==="run"?.45:.28,this.trip==="steps"){const L=Math.min(3,Math.floor(this.phaseAge/1.2)),N=this.phaseAge%1.2,D=(L+gn(N/.5))/4;if(this.phase==="follow"){o=this.stepRoute.x+this.stepRoute.dx*D,l=this.stepRoute.y+this.stepRoute.dy*D,f=N>=.55,c=!f,d=f?0:2;const G=Math.sin(Math.PI*Se(N/.55));S=.035*G,A=1-.035*G,M=1+.045*G,b=f?.04:.16,T=.16,h=Se(this.stepRoute.dx/n,-1,1),u=Se(this.stepRoute.dy/n,-1,1)}else c=!1,f=!0,T=.08}}}if(this.state==="Recoil"){const R=Math.sin(Math.PI*Se(this.age/.65));A=1+.22*R,M=1-.23*R,p=1-.7*R,b=.9*R,o=this.anchor.x+this.recoilDirection.x*n*.15*R,l=this.anchor.y+this.recoilDirection.y*n*.15*R,c=!0,d=.4,T=.1}if(this.state==="Happy Bounce"){const R=Se(this.age/.85);S=Math.sin(Math.PI*R)*.16,A=1-.08*Math.sin(Math.PI*R*2),M=1+.1*Math.sin(Math.PI*R*2),b=.65*Math.sin(Math.PI*R),p=.8}if(this.state==="Sleepy Settle"){const R=gn(this.age/4);A=1+.22*R,M=1-.48*R,S=-.36*R,w=1-.3*R,p=1-gn(this.age/3),b=0,T=.08,this.peek>0&&(h=Se(s/(n*1.2),-1,1)*.6,u=Se(a/(n*1.2),-1,1)*.6);const I=Math.max(0,e.width/2-n*1.55),L=Math.max(0,e.height/2-n*1.55);o=this.corner.x*I,l=this.corner.y*L,c=!0,d=.075}if(this.state==="Wake Up"){const R=gn(this.age/.6),I=Math.sin(Math.PI*Se(this.age/.9));w=this.wakeSize+(1-this.wakeSize)*gn(this.age/.75),A=this.wakeShape.x+(1-this.wakeShape.x)*R-.06*I,M=this.wakeShape.y+(1-this.wakeShape.y)*R+.12*I,S=this.wakeShape.bounce*(1-R),p=1,b=.3;const L=this.time-this.startleAt;if(L<.7){const N=Math.sin(Math.PI*Se(L/.7));S+=.45*N,A-=.1*N,M+=.28*N,b=.9*N}}if(this.energy<.2&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&!this.pressed){const R=1-gn(this.energy/.2);A*=1+.08*R,M*=1-.12*R,S-=.07*R,p*=.65+.35*gn(this.energy/.2),b*=.5+.5*gn(this.energy/.2)}this.pressed&&this.moved>4&&!this.sleepTouch&&(o=this.pointer.x,l=this.pointer.y,c=!0,f=!1,d=.9*(1-.75*this.dragDamp),T=.95*(1-.7*this.dragDamp),A=1,M=1,S=0,w=1,p=1,m=0,x=0,h=Se(s/n,-1,1),u=Se(a/n,-1,1),this.tapReaction=!1),this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&this.time%5.7<.14&&(p*=Math.abs(this.time%5.7-.07)/.07),w*=1+Math.sin(this.time*(this.state==="Sleepy Settle"?1.3:2.2))*.012;const E={gazeX:h,gazeY:u,facingX:m,facingY:x,openness:p,tilt:g,size:w,squashX:A,squashY:M,bounce:S,excitement:b,reach:T};for(const R of Object.keys(E)){const I=R==="facingX"||R==="facingY"?this.summoned?10:3:R==="openness"?24:R==="gazeX"||R==="gazeY"?12:16;this.pose[R]+=(E[R]-this.pose[R])*(1-Math.exp(-t*I))}return{x:o,y:l,drive:c,mobility:d,braking:f}}}class zM{constructor(t=!1,e=Math.random){this.autonomous=t,this.random=e}autonomous;random;mind=null;configureAutonomy(t){this.autonomous=t,t||(this.goalX=this.x,this.goalY=this.y)}behavior="Rest";age=0;duration=2.8;quiet=0;energy=.65;curiosity=.65;recovery=0;dashCooldown=0;originX=0;originY=0;goalX=0;goalY=0;bend=0;edgePhase=0;magnetX=0;magnetY=0;drive=!1;mobility=1;compact=0;breathPhase=0;lifeWeight=0;facing=0;get breath(){return 1+Math.sin(this.breathPhase)*this.lifeWeight*.018}get bodyScale(){return this.mind?.pose.size??1-this.compact*.12}get breathIntensity(){return this.behavior==="Sleepy"&&!this.active?.1:.23}get breathPeriod(){return this.behavior==="Sleepy"&&!this.active?4.8:2.8}enter(t,e){this.behavior=t,this.duration=e,this.age=0,this.originX=this.x,this.originY=this.y,this.bend=(this.random()-.5)*.8}live(t,e,n,s){if(this.drive=!1,this.mobility=1,!this.autonomous)return;if(this.dashCooldown=Math.max(0,this.dashCooldown-t),this.compact+=((this.behavior==="Sleepy"||this.edgePhase===1?1:0)-this.compact)*(1-Math.exp(-t*4)),this.active){this.quiet=0,this.energy=Math.min(1,this.energy+t*.08);return}if(this.quiet+=t,this.recovery>0){this.recovery-=t;return}const a=this.quiet>70;this.energy+=((a?.15:.62)-this.energy)*t*.025,this.curiosity=Math.max(.2,Math.min(.95,this.curiosity+t*(this.behavior==="Rest"?.035:-.01))),this.age+=t;const r=Math.max(0,e/2-s*1.65),o=Math.max(0,n/2-s*1.65);if(this.goalX=Math.max(-r,Math.min(r,this.goalX)),this.goalY=Math.max(-o,Math.min(o,this.goalY)),this.age>=this.duration){const u=this.behavior,m=this.random();if(this.edgePhase===1)this.edgePhase=2,this.goalX=Math.abs(this.x)>r*.75?this.x*.95:(this.random()-.5)*r,this.goalY=Math.abs(this.x)>r*.75?-this.y*.65+(this.random()-.5)*o:this.y*.95,this.enter("Explore",3.5);else if(this.edgePhase===2)this.edgePhase=0,this.goalX=this.x*.4,this.goalY=this.y*.4,this.enter("Drift",4);else if(u==="Dash"||u==="Drift"||u==="Explore"){const x=Math.abs(this.x)>r*.83||Math.abs(this.y)>o*.83;this.edgePhase=x&&r>0&&o>0?1:0,this.enter("Rest",this.edgePhase?1.2:1.5+this.random()*3)}else u==="Curious"?this.enter(this.energy>.45&&m<.4?"Explore":"Drift",3+this.random()*3):a&&u!=="Sleepy"&&m<.35?this.enter("Sleepy",5+this.random()*4):(this.goalX=(this.random()*2-1)*r,this.goalY=(this.random()*2-1)*o,m<.07&&this.energy>.4&&this.dashCooldown===0?(this.goalX=this.x>0?-r*.85:r*.85,this.enter("Dash",1.6+this.random()*.5),this.dashCooldown=30,this.energy-=.14):m<.35?this.enter("Drift",4+this.random()*3):m<.35+this.curiosity*.6?this.enter("Curious",1.4+this.random()*1.4):this.enter("Explore",3+this.random()*2))}const l=this.behavior;if(l==="Rest"||l==="Sleepy")return;this.drive=!0;const c=Math.min(1,this.age/this.duration),d=c*c*(3-2*c),f=this.goalX-this.originX,h=this.goalY-this.originY;if(l==="Curious"){const u=Math.max(1,Math.hypot(f,h)),m=s*.95*Math.sin(Math.PI*c);this.magnetX=this.originX+f/u*m,this.magnetY=this.originY+h/u*m,this.mobility=.07}else{const u=Math.sin(c*Math.PI)*this.bend*(l==="Explore"?1:.35),m=l==="Dash"?Math.min(1,c*2.5):d;this.magnetX=this.originX+f*m-h*u,this.magnetY=this.originY+h*m+f*u,this.mobility=l==="Dash"?1.3:.65}this.magnetX=Math.max(-r,Math.min(r,this.magnetX)),this.magnetY=Math.max(-o,Math.min(o,this.magnetY))}x=0;y=0;vx=0;vy=0;tx=0;ty=0;active=!1;pullX=0;pullY=0;cooldown=0;trailWait=0;trailSequence=0;drops=[];attract(t,e){this.mind?.touch(t,e,!this.active),this.active||(this.edgePhase=0,this.enter("Rest",2.8)),this.tx=t,this.ty=e,this.active=!0}hover(t,e){this.mind?.hover(t,e)}release(t=!1){this.mind?.release(t),this.active&&(this.goalX=this.magnetX=this.x,this.goalY=this.magnetY=this.y,this.edgePhase=0,this.recovery=2.4,this.enter("Rest",1.8)),this.active=!1,this.trailWait=0,this.trailSequence=0}update(t,e,n,s){let a=!1;if(this.mind){const u=this.mind.step(t,{x:this.x,y:this.y,vx:this.vx,vy:this.vy,width:e,height:n,radius:s,autonomous:this.autonomous});this.drive=u.drive,this.magnetX=u.x,this.magnetY=u.y,this.mobility=u.mobility,a=u.braking}else this.live(t,e,n,s);this.breathPhase+=t*Math.PI*2/this.breathPeriod;const r=this.autonomous&&!this.active?this.behavior==="Sleepy"?.5:1:0;this.lifeWeight+=(r-this.lifeWeight)*(1-Math.exp(-t*3));const o=this.autonomous&&!this.active?Math.tanh(this.vx/s)*.22+Math.sin(this.breathPhase*.43)*.035:0;this.facing+=(o-this.facing)*(1-Math.exp(-t*2));const l=this.active&&!this.mind,c=l||this.drive,d=Math.max(1,Math.ceil(t/.008)),f=t/d;for(let u=0;u<d;u++){const m=l?this.tx-this.x:this.drive?this.magnetX-this.x:0,x=l?this.ty-this.y:this.drive?this.magnetY-this.y:0,p=Math.hypot(m,x),g=Math.min(1,s*3/Math.max(1,p));this.vx+=(m*g*25*this.mobility-this.vx*(a?26:c?8:3.8))*f,this.vy+=(x*g*25*this.mobility-this.vy*(a?26:c?8:3.8))*f,this.x+=this.vx*f,this.y+=this.vy*f;const w=Math.min(this.mind?.pose.reach??(this.active?.95:.32),p/s*.45),A=c?m/Math.max(1,p)*w:this.vx/s*.045,M=c?x/Math.max(1,p)*w:this.vy/s*.045,S=this.mind?.travelling&&!this.active?-1:1;this.pullX+=(A*S-this.pullX)*(1-Math.exp(-f*15)),this.pullY+=(M*S-this.pullY)*(1-Math.exp(-f*15));const b=Math.max(0,e/2-s*1.3),T=Math.max(0,n/2-s*1.3);Math.abs(this.x)>b&&(this.x=Math.sign(this.x)*b,this.vx*=this.autonomous&&!this.active?0:-.22),Math.abs(this.y)>T&&(this.y=Math.sign(this.y)*T,this.vy*=this.autonomous&&!this.active?0:-.22);for(const _ of this.drops){_.age+=f,_.trail&&(_.r*=Math.exp(-f*1.2));const E=_.age<(_.trail?.25:.35)?0:this.active&&Math.hypot(this.vx,this.vy)>s?_.trail?1.4:2.5:_.trail?12:18;_.vx+=((this.x-_.x)*E-_.vx*5)*f,_.vy+=((this.y-_.y)*E-_.vy*5)*f,_.x+=_.vx*f,_.y+=_.vy*f}}this.cooldown-=t;const h=Math.hypot(this.vx,this.vy);if(this.active&&h>s*.65){this.trailWait+=t;const u=this.trailSequence===0?.18:.18-Math.min(1,h/(s*4))*.06,m=this.drops.filter(A=>A.trail).at(-1),x=this.vx/h,p=this.vy/h,g=this.x-x*s*1.02,w=this.y-p*s*1.02;if(this.trailWait>=u&&this.drops.filter(A=>A.trail).length<=27&&(!m||Math.hypot(g-m.x,w-m.y)>s*.22)){for(const A of[-1,1]){const M=Math.sin(this.trailSequence*1.7+A*.8),S=s*A*(.22+.045*M),b=s*(A<0?.18:.34);this.drops.push({x:g-x*b-p*S,y:w-p*b+x*S,vx:this.vx*.12,vy:this.vy*.12,r:s*(A<0?.12:.095),age:0,life:2.1,trail:!0})}this.drops.push({x:g,y:w,vx:this.vx*.12,vy:this.vy*.12,r:s*.2,age:0,life:2.1,trail:!0}),this.trailSequence++,this.trailWait=0}}else this.trailWait=0;if(!this.active&&(this.mind?.running||this.drive&&this.behavior==="Dash")&&h>s*1.2&&this.cooldown<=0&&this.drops.length<48){const u=this.vx/h,m=this.vy/h,x=Math.min(1,h/(s*4)),p=!!this.mind?.running&&!this.active;for(let g=0;g<(p?2:4)&&this.drops.length<48;g++){const w=Math.sin(this.x*.07+this.y*.09+g*2.4),A=s*(1.02+g*.32),M=s*w*(.15+g*.08);this.drops.push({x:this.x-u*A-m*M,y:this.y-m*A+u*M,vx:this.vx*.08-m*w*s*.45,vy:this.vy*.08+u*w*s*.45,r:s*(p?[.08,.04][g]:[.2,.125,.07,.035][g])*(.8+x*.2)*(.9+.1*Math.abs(w)),age:0,life:1.6+.65*(1-g/4)+.2*Math.abs(w)})}this.cooldown=p?.3:.11-x*.035}this.drops=this.drops.filter(u=>u.age<u.life&&(u.age<.25||Math.hypot(u.x-this.x,u.y-this.y)>s*.8))}}const Ps={energy:0,bass:0,voice:0,air:0,hit:0,reach:0,snap:0,brightness:0},ea=i=>Math.max(0,Math.min(1,i)),Oo=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));class GM{bands=Array.from({length:5},()=>({mean:0,peak:0,previous:0,cooldown:0}));rmsMean=0;rmsPeak=0;levels=[0,0,0,0];read(t,e,n,s){const a=n/(t.length*2),r=[[35,160],[160,500],[500,1600],[1600,4500],[4500,1e4]].map(([l,c])=>{const d=Math.max(1,Math.floor(l/a)),f=Math.min(t.length-1,Math.ceil(c/a));let h=0;for(let u=d;u<=f;u++){const m=10**(t[u]/20);h+=m*m}return Math.sqrt(h/Math.max(1,f-d+1))});let o=0;for(const l of e)o+=l*l;return this.update(r,Math.sqrt(o/Math.max(1,e.length)),s)}update(t,e,n){n=Math.min(.05,Math.max(.001,n));const s=ea((e-.0015)/.0045);this.rmsPeak=Math.max(e,this.rmsPeak*Math.exp(-n*.12)),this.rmsMean=Oo(this.rmsMean,e,n,1.2);const a=[],r=[],o=Math.max(2e-5,...t);for(let f=0;f<5;f++){const h=this.bands[f],u=Math.max(0,t[f]??0),m=ea(u/(o*.22));h.cooldown-=n,h.peak=Math.max(u,h.peak*Math.exp(-n*.14));const x=Math.max(2e-5,h.peak*1.05+h.mean*.1);a.push(ea(u/x)*s*m);const p=(u-h.previous)/Math.max(2e-5,h.peak*.45)*Math.min(2,1/60/n),g=(u-h.mean)/Math.max(2e-5,h.mean+h.peak*.18),w=s&&h.cooldown<=0&&p>.075&&g>.08?ea(p*.7+g*.35)*s*m:0;r.push(w),w>0&&(h.cooldown=f<2?.17:.11),h.mean=Oo(h.mean,u,n,2.4),h.previous=u}const l=[ea(e/Math.max(2e-4,this.rmsPeak*1.05+this.rmsMean*.1))*s,a[0]*.82+a[1]*.18,a[2]*.6+a[3]*.4,a[4]];for(let f=0;f<4;f++)this.levels[f]=Oo(this.levels[f],l[f],n,l[f]>this.levels[f]?90:24);const c=t.reduce((f,h)=>f+h,0),d=t.reduce((f,h,u)=>f+h*u/4,0)/Math.max(1e-5,c);return{energy:this.levels[0],bass:this.levels[1],voice:this.levels[2],air:this.levels[3],hit:Math.max(r[0],r[1]*.8),reach:Math.max(r[2],r[3]*.5),snap:Math.max(r[3]*.65,r[4]),brightness:d}}}class HM{time=0;previous=null;step(t,e){if(e){const o=e.state==="Recoil"?2:e.state==="Happy Bounce"?12:1,l=o!==this.previous;return this.previous=o,{id:o,signal:{...Ps,energy:e.pose.excitement*.35,bass:o===2?.3:0,hit:l&&o===2?.35:0,air:o===12?.12:0,snap:l&&o===12?.25:0,brightness:.5}}}this.time=(this.time+Math.min(.05,Math.max(0,t)))%6.3;const n=this.time<2.4?1:this.time<4.2?2:12,s=n===1?this.time:n===2?this.time-2.4:this.time-4.2,a=n!==this.previous;this.previous=n;const r=.28+.25*(.5-.5*Math.cos(s*Math.PI*2/2.4));return{id:n,signal:{...Ps,energy:r,voice:0,bass:n===2?.6:0,hit:a&&n===2?.7:0,air:n===12?.4:0,snap:a&&n===12?.75:0,brightness:.5}}}}const dr=i=>Math.max(0,Math.min(1,i)),Su={1:.3,2:.28,3:.42,8:.36,11:.44,12:.24};class VM{constructor(t=1.3,e=Math.random){this.envelopeFrequency=t,this.random=e}envelopeFrequency;random;lab=null;configureLab(t){this.lab=t,this.envelopeFrequency=t.audio.envelopeFrequency,this.test1=!0}preview(t,e){const n=this.chooseDirection(t);return this.pulseAngle=n,this.gesture={id:t,strength:dr(e),age:0,angle:n},{...this.gesture}}test1=!1;lastDirection=-1;lastByMotion=new Map;pulseAngle=0;setTest1(t){this.test1=t}chooseDirection(t){const e=this.lastByMotion.get(t),n=t===2||t===11,s=this.lab?.directions.length?this.lab.directions:Array.from({length:8},(o,l)=>l);let a=s.filter(o=>(this.lab?.avoidRepeat===!1||o!==this.lastDirection)&&(e===void 0||(n&&this.lab?.avoidAxis!==!1?o%4!==e%4:this.lab?.avoidRepeat===!1||o!==e)));a.length||(a=s);const r=a[Math.floor(this.random()*a.length)];return this.lastDirection=r,this.lastByMotion.set(t,r),r*Math.PI/4}allowed=new Set([1,2,8,11,12]);setAllowed(t){this.allowed=new Set(t.filter(e=>e!==3||!!this.lab)),this.gesture&&!this.allowed.has(this.gesture.id)&&(this.gesture=null)}gesture=null;cooldown={1:0,2:0,3:0,8:0,11:0,12:0};reachAngle=0;reachDirectionCooldown=0;previousBrightness=.5;phraseAge=0;envelope=0;crest=0;trough=0;sinceFeed=1/60;feed(t){const e=Math.max(.004166666666666667,this.sinceFeed);if(this.sinceFeed=0,t.energy<.025)return null;const n=t.voice*t.energy;this.phraseAge===0&&(this.crest=this.trough=this.envelope=n);const s=(n-this.envelope)/e;if(t.reach>.12&&t.voice>.08&&t.reach>=t.snap*.8&&this.reachDirectionCooldown<=0){const l=this.reachAngle+2.3999632297+(t.brightness-this.previousBrightness)*.7;this.reachAngle=Math.atan2(Math.sin(l),Math.cos(l)),this.previousBrightness=t.brightness,this.reachDirectionCooldown=.2}let a=null,r=0;if(this.lab?.audio.priority==="treble"&&this.allowed.has(12)&&t.snap>this.lab.audio.snap&&t.air>.08?(a=12,r=t.snap):this.allowed.has(2)&&t.hit>(this.lab?.audio.hit??.08)&&t.hit>=t.snap*.75&&t.hit>=t.reach*.8?(a=2,r=t.hit):this.allowed.has(12)&&t.snap>(this.lab?.audio.snap??.22)&&t.air>.08?(a=12,r=t.snap):this.phraseAge>.24&&n>.025&&(this.allowed.has(11)&&this.crest-n>.14/this.envelopeFrequency&&s<-.2/this.envelopeFrequency?(a=11,r=dr((this.crest-n)*3+this.crest*.65)):this.allowed.has(8)&&n-this.trough>.1/this.envelopeFrequency&&s>.12/this.envelopeFrequency&&(a=8,r=dr((n-this.trough)*3+n*.55))),!a&&this.lab&&this.allowed.has(3)&&t.reach>this.lab.audio.reach&&(a=3,r=t.reach),!a&&this.allowed.has(1)&&t.reach>(this.lab?.audio.reach??.09)&&t.voice>.08&&(a=1,r=t.reach),!a||this.cooldown[a]>0||(a===8||a===11)&&this.gesture&&this.gesture.age<.18||this.gesture&&this.gesture.id!==8&&this.gesture.id!==11&&this.gesture.id!==a&&this.gesture.age<.065&&r<this.gesture.strength*1.2)return null;const o=this.test1?this.chooseDirection(a):a===2?0:a===12?-.95+t.brightness*2.3:this.reachAngle;return a===1&&this.test1&&(this.pulseAngle=o),this.gesture={id:a,strength:dr(r),age:0,angle:o},this.cooldown[a]=a===8||a===11?Su[a]/this.envelopeFrequency:a===1?.14:.1,this.cooldown[a]*=this.lab?.audio.cooldown??1,(a===8||a===11)&&(this.crest=this.trough=n),{...this.gesture}}step(t,e){this.sinceFeed+=t;for(const l of[1,2,3,8,11,12])this.cooldown[l]-=t;this.reachDirectionCooldown-=t,this.envelope=e.voice*e.energy,e.energy<.025||e.voice<.06?(this.phraseAge=0,this.crest=this.trough=this.envelope):(this.phraseAge+=t,this.crest=Math.max(this.crest,this.envelope),this.trough=Math.min(this.trough,this.envelope));const n=this.gesture,s=this.allowed.has(1)?e.energy*.55:0,r={id:s>.025?1:null,pulse:s,pulseAngle:this.test1?this.pulseAngle:0,squash:0,stretch:0,splash:0,wave:0,wavePhase:0,coalesce:0,angle:this.reachAngle};if(!n)return r;n.age+=t*(e.energy<.025?1.8:1);const o=Math.min(1,n.age/Su[n.id]);if(o>=1)return this.gesture=null,r;if(r.id=n.id,r.angle=n.angle,n.id===1)r.pulse+=n.strength*Math.exp(-n.age*12)*.45;else if(n.id===2){const l=Math.exp(-Math.max(0,n.age-.04)*24),c=n.age>.1?.22*Math.sin(Math.PI*Math.min(1,(n.age-.1)/.18)):0;r.squash=(l-c)*n.strength,r.stretch*=.12}else n.id===3?r.stretch+=n.strength*Math.exp(-n.age*7)*.9:n.id===8?(r.stretch=0,r.wave=Math.sin(Math.PI*o)*n.strength,r.wavePhase=o*Math.PI*1.4):n.id===11?(r.stretch=0,r.coalesce=Math.sin(Math.PI*Math.pow(o,.65))*n.strength):(r.splash=n.strength*Math.exp(-n.age*13),r.stretch*=.12);return r}}const ve=192,na=Math.PI*2,ki=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));class WM{constructor(t=1){this.motionScale=t;for(let e=0;e<ve;e++){const n=e/ve*na,s=.85*(1+.045*Math.cos(n-.7)+.035*Math.sin(3*n+.3));this.points[e].x=this.rest[e*2]=Math.cos(n)*s,this.points[e].y=this.rest[e*2+1]=Math.sin(n)*s}this.baseArea=this.area(this.rest)}motionScale;points=Array.from({length:ve},()=>({x:0,y:0}));droplets=[];rest=new Float64Array(ve*2);target=new Float64Array(ve*2);velocity=new Float64Array(ve*2);motionMap=new VM;motion={id:null,pulse:0,pulseAngle:0,squash:0,stretch:0,splash:0,wave:0,wavePhase:0,coalesce:0,angle:0};pendingSpray=null;seed=2941;signal={...Ps};inputAge=10;gain=.8;sprayCooldown=0;lastHit=0;lastSnap=0;coreX=0;coreY=0;baseArea=0;hasMotions=!0;area(t){let e=0;for(let n=0;n<ve;n++){const s=(n+1)%ve;e+=t[n*2]*t[s*2+1]-t[s*2]*t[n*2+1]}return e*.5}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}feed(t,e=.8){this.continuous=null,this.signal=this.hasMotions?t:Ps,this.gain=ki(e),this.inputAge=0}setTest1(t){this.motionMap.setTest1(t)}lastTriggered=null;clipMotionScale=1;setClipMotionScale(t){this.clipMotionScale=Math.max(.5,Math.min(1.5,t))}continuous=null;feedContinuous(t,e){if(this.continuous=t,this.gain=ki(e),this.signal={...Ps,energy:t.energy,brightness:.5},this.inputAge=0,t.impulse>0){this.strike(3,t.impulse,t.frame.angle);let n=0;for(let s=0;s<ve;s++)n=Math.max(n,Math.hypot(this.velocity[s*2],this.velocity[s*2+1]));t.droplets&&t.impulse>.32&&t.frame.stretch>.12&&t.activity>.2&&n>.65&&this.sprayCooldown<=0&&(this.pendingSpray={angle:t.frame.angle,power:t.impulse*this.gain,age:0},this.sprayCooldown=.4)}}manual=!1;turnSpeed=10;configureLab(t,e,n){this.motionMap.configureLab(t),this.manual=e,this.turnSpeed=n}preview(t,e){this.lastTriggered=t,this.gain=e;const n=this.motionMap.preview(t,e);this.strike(n.id,n.strength,n.angle)}pulseAngle=0;setMotionScale(t){this.motionScale=ki(Number.isFinite(t)?t:1,1,1.5)}setAllowed(t){this.hasMotions=t.length>0,this.motionMap.setAllowed(t),t.includes(12)||(this.pendingSpray=null)}get response(){return{hit:this.lastHit,snap:this.lastSnap,energy:this.signal.energy,motion:this.motion.id}}strike(t,e,n){if(t===1||t===8||t===11)return;const s=e*this.gain*this.clipMotionScale;this.lastHit=Math.max(this.lastHit,e);const a=Math.cos(n),r=Math.sin(n);for(let o=0;o<ve;o++){const l=this.rest[o*2],c=this.rest[o*2+1];if(t===2){const d=l*a+c*r,f=-l*r+c*a;this.velocity[o*2]+=(a*d+r*f)*s*8*this.motionScale,this.velocity[o*2+1]+=(r*d-a*f)*s*8*this.motionScale}else if(t===3){const d=Math.exp(-((l-a*.78)**2+(c-r*.78)**2)/.22)*s*8;this.velocity[o*2]+=a*d*this.motionScale,this.velocity[o*2+1]+=r*d*this.motionScale}}t===12&&s>.18&&this.sprayCooldown<=0&&(this.pendingSpray={angle:n,power:s,age:0},this.sprayCooldown=.16)}makeTarget(t){const e=this.signal,n=this.gain;this.target.set(this.rest);const s=this.motion.pulse*n,a=this.motion.pulseAngle-this.pulseAngle;this.pulseAngle+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-t*this.turnSpeed));for(let L=0;L<ve;L++){const N=L/ve*na,D=s*(.24+.065*Math.cos((N-this.pulseAngle)*5+.3));this.target[L*2]+=Math.cos(N)*D,this.target[L*2+1]+=Math.sin(N)*D}const r=this.area(this.target);let o=0,l=0;const c=this.motion.stretch*n*2.5,d=this.motion.angle,f=.46,h=(e.brightness-.5)*.5,u=Math.cos(d),m=Math.sin(d);o=u*c,l=m*c;for(let L=0;L<6;L++){const N=(u-m*h)*c/6,D=(m+u*h)*c/6,G=u*.76+N*L,Q=m*.76+D*L;for(let $=0;$<ve;$++){const z=this.target[$*2]-G,k=this.target[$*2+1]-Q,W=Math.exp(-(z*z+k*k)/(f*f));this.target[$*2]+=N*W,this.target[$*2+1]+=D*W}}const x=this.motion.wave*n*.6,p=ki(this.motion.coalesce*n*1.45),g=1.1*p,w=.85-.57*p,A=g*g+w*w;for(let L=0;L<ve;L++){const N=this.target[L*2],D=this.target[L*2+1],G=N*u+D*m,Q=x*Math.sin(G*2.6-this.motion.wavePhase);if(this.target[L*2]-=m*Q,this.target[L*2+1]+=u*Q,p>1e-4){const $=L/ve*na-d,z=g*g*Math.cos(2*$)+Math.sqrt(Math.max(0,A*A-g**4*Math.sin(2*$)**2)),k=Math.sqrt(Math.max(.001,z))/.85*(1+.12*p*Math.cos($));this.target[L*2]*=k,this.target[L*2+1]*=k}}const S=1+this.motion.squash*n*.85,b=1/S,T=this.motion.splash*n;for(let L=0;L<ve;L++){const N=L/ve*na;let D=0;for(let k=0;T>1e-4&&k<9;k++){const W=d+k*na/9+.13*Math.sin(k*3),H=Math.atan2(Math.sin(N-W),Math.cos(N-W));D+=Math.exp(-((H/.12)**2))*(.25+.32*(.5+.5*Math.cos(k*5)))}const G=this.target[L*2],Q=this.target[L*2+1],$=(G*u+Q*m)*S,z=(-G*m+Q*u)*b;this.target[L*2]=$*u-z*m+Math.cos(N)*D*T,this.target[L*2+1]=$*m+z*u+Math.sin(N)*D*T}let _=0,E=0;for(let L=0;L<ve;L++)_+=this.target[L*2],E+=this.target[L*2+1];_/=ve,E/=ve;const R=Math.sqrt(r*(1+e.bass*n*.08)/Math.max(.5,this.area(this.target))),I=1-Math.exp(-t*9);this.coreX+=(ki(o*.17,-.3,.3)-this.coreX)*I,this.coreY+=(ki(l*.17,-.3,.3)-this.coreY)*I;for(let L=0;L<ve;L++){const N=(this.target[L*2]-_)*R+this.coreX,D=(this.target[L*2+1]-E)*R+this.coreY;this.target[L*2]=this.rest[L*2]+(N-this.rest[L*2])*this.motionScale*this.clipMotionScale,this.target[L*2+1]=this.rest[L*2+1]+(D-this.rest[L*2+1])*this.motionScale*this.clipMotionScale}}step(t){t=ki(t,0,.05),this.inputAge+=t,this.inputAge>.08&&(this.signal={...Ps});const e=this.signal,n=this.manual||this.continuous?null:this.motionMap.feed(e);n&&(this.lastTriggered=n.id,this.strike(n.id,n.strength,n.angle)),this.lastSnap=Math.max(this.lastSnap,e.snap),this.signal={...e,hit:0,reach:0,snap:0};const s=Math.max(1,Math.ceil(t/(1/240))),a=t/s;for(let r=0;r<s;r++){this.sprayCooldown-=a,this.lastHit*=Math.exp(-a*9),this.lastSnap*=Math.exp(-a*16),this.motion=this.continuous?this.continuous.frame:this.motionMap.step(a,e),this.pendingSpray&&(this.pendingSpray.age+=a),this.makeTarget(a);for(let o=0;o<ve;o++){const l=(o+ve-1)%ve,c=(o+1)%ve;for(let d=0;d<2;d++){const f=d===0?"x":"y",h=o*2+d,u=this.target[h]-this.points[o][f],m=(this.target[l*2+d]-this.points[l][f]+(this.target[c*2+d]-this.points[c][f]))*.5;this.velocity[h]+=(u*1100+(m-u)*65-this.velocity[h]*58)*a}}for(let o=0;o<ve;o++){const l=Math.hypot(this.velocity[o*2],this.velocity[o*2+1]),c=6*this.motionScale;l>c&&(this.velocity[o*2]*=c/l,this.velocity[o*2+1]*=c/l),this.points[o].x+=this.velocity[o*2]*a,this.points[o].y+=this.velocity[o*2+1]*a}this.moveDroplets(a)}return this.pendingSpray&&this.pendingSpray.age>=.035&&(this.spray(this.pendingSpray),this.pendingSpray=null),this.points}spray(t){const e=4+Math.floor(t.power*5);for(let n=0;n<e&&this.droplets.length<24;n++){const s=t.angle+n*2.399+(this.random()-.5)*.35;let a=this.points[0];const r=Math.cos(s),o=Math.sin(s);for(const d of this.points)d.x*r+d.y*o>a.x*r+a.y*o&&(a=d);const l=.016+(1-n/e)**2*.043,c=.55+this.random()*.85;this.droplets.push({x:a.x+Math.cos(s)*.018,y:a.y+Math.sin(s)*.018,vx:Math.cos(s)*c,vy:Math.sin(s)*c,radius:l,age:0,life:.45+this.random()*.5})}}moveDroplets(t){for(let e=this.droplets.length-1;e>=0;e--){const n=this.droplets[e];if(n.age+=t,n.age>=n.life){this.droplets.splice(e,1);continue}n.vx*=Math.exp(-t*1.5),n.vy*=Math.exp(-t*1.5),n.x+=n.vx*t,n.y+=n.vy*t}}}const bu={settings:Fl.settings};class XM{constructor(t=Math.random){this.random=t,this.mixer=new Ol(t)}random;mixer;analysis=new Ad;sizing=new kl;time=0;nextBurst=2;burst=0;previous=-1;axes=new Map;choose=t=>{const e=bu.settings,n=e.directions.length?e.directions:[0];let s=n.filter(r=>(!e.avoidRepeat||r!==this.previous)&&(!e.avoidAxis||![2,11].includes(t)||r%4!==this.axes.get(t)));s.length||(s=n);const a=s[Math.floor(this.random()*s.length)];return this.previous=a,this.axes.set(t,a%4),a*Math.PI/4};step(t,e){t=Math.max(0,Math.min(.05,t)),this.time+=t,this.nextBurst-=t,this.burst=Math.max(0,this.burst-t*2.4);const n=bu.settings,s=n.originalFlow;e.excitement===void 0&&n.autonomous&&this.nextBurst<=0&&(this.burst=1,this.nextBurst=2.2+this.random()*2.3);const a=Math.min(1,Math.max(0,e.speed)/3),r=e.excitement===void 0?.026+.012*(.5+.5*Math.sin(this.time*2.1))+.11*this.burst+.09*a:.006+e.excitement*.16+(e.dragging?.09*a:0),o=this.analysis.update(r,[r,r*.65,r*.3],t,s.sensitivity),l=this.mixer.step(t,o,s,n.clips.map(f=>({id:f,name:Ir[+f.split(":")[1]-1].name})),n.clipSizes,n.strength,n.speed,n.interval,this.choose);if(e.excitement!==void 0){const f=Math.min(1,.08+e.excitement*1.6+(e.dragging?a*.3:0));l.layers=l.layers.map(h=>({...h,weight:h.weight*f})),f<.3&&(l.spray=null)}const c=l.layers.reduce((f,h)=>f+h.weight,0),d=c?l.layers.reduce((f,h)=>f+h.objectScale*h.weight,0)/c:1;return this.sizing.step(t,"long:1",{"long:1":{object:(d-.5)*100,motion:50}}),{...l,object:this.sizing.object}}}const me={passMin:.3,turnBack:.15,straight:1.35,shakePassMax:.2,shakePasses:5,shakeWindow:1.6,dizzyTime:2.6,dizzyAfter:1.6,strokePassMin:.2,strokePassMax:1.2,strokePasses:4,strokeWindow:5,strokeReach:1.8,loveTime:2.2,loveCooldown:60,dashStretch:.42,arriveSquash:.3,holdNotice:.4,holdStare:1,holdSlop:10};class qM{dizzy=0;love=0;stroking=0;purr=0;time=0;held=!1;down={x:0,z:0,t:0};start={x:0,z:0,t:0};far={x:0,z:0,t:0,d:0};path=0;last={x:0,z:0,t:0};shakes=[];strokes=[];overHead=!1;dizzyUntil=-1;loveUntil=-1;loveReady=0;fired=null;get dizzyActive(){return this.time<this.dizzyUntil}get loving(){return this.time<this.loveUntil}press(t,e,n,s,a,r){const o=r??this.time,l={x:t,z:e,t:o};if(this.time,n){this.held=!0,this.down=l,this.start=l,this.far={...l,d:0},this.path=0,this.last=l,this.shakes=[],this.strokes=[],this.overHead=!1;return}if(!this.held)return;this.r=s,this.asleep=a,this.path+=Math.hypot(t-this.last.x,e-this.last.z),this.last=l;const c=Math.hypot(t-this.start.x,e-this.start.z);if(c>=this.far.d){this.far={...l,d:c};return}if(Math.hypot(t-this.far.x,e-this.far.z)<me.turnBack*s)return;if(this.far.d<me.passMin*s){this.start={x:this.far.x,z:this.far.z,t:this.far.t},this.path=Math.hypot(t-this.far.x,e-this.far.z),this.far={...l,d:this.path};return}const d=Math.hypot(t-this.far.x,e-this.far.z);this.count(this.path-d,Math.max(Math.hypot(this.far.x-this.down.x,this.far.z-this.down.z),Math.hypot(t-this.down.x,e-this.down.z)),o,s,a),this.start={x:this.far.x,z:this.far.z,t:this.far.t},this.far={...l,d},this.path=d,this.r=s,this.asleep=a}r=1;asleep=!1;count(t,e,n,s,a){const r=this.far.t-this.start.t,o=this.time,l=t<=this.far.d*me.straight;l&&r<me.shakePassMax?(this.strokes=[],this.overHead=!1,this.shakes=this.shakes.filter(c=>n-c<me.shakeWindow),this.shakes.push(n),this.shakes.length>=me.shakePasses&&!a&&(this.dizzyActive||(this.fired="dizzy"),this.dizzyUntil=o+me.dizzyTime,this.shakes=[])):l&&r<=me.strokePassMax&&r>=me.strokePassMin&&e<=me.strokeReach*s?(this.shakes=[],this.overHead=!0,this.strokes=this.strokes.filter(c=>n-c<me.strokeWindow),this.strokes.push(n),this.strokes.length>=me.strokePasses&&(this.strokes=[],a?(this.purr=3,this.fired="purr"):o>=this.loveReady&&!this.dizzyActive&&(this.loveUntil=o+me.loveTime,this.loveReady=o+me.loveCooldown,this.fired="love"))):(this.shakes=[],this.strokes=[],this.overHead=!1)}release(){this.held&&this.far.d>=me.passMin*this.r&&this.strokes.length===me.strokePasses-1&&this.count(this.path,Math.hypot(this.far.x-this.down.x,this.far.z-this.down.z),this.far.t,this.r,this.asleep),this.held&&this.dizzyActive&&(this.dizzyUntil=Math.max(this.dizzyUntil,this.time+me.dizzyAfter)),this.held=!1,this.overHead=!1,this.shakes=[],this.strokes=[]}triggerDizzy(t){t||(this.dizzyActive||(this.fired="dizzy"),this.dizzyUntil=Math.max(this.dizzyUntil,this.time+me.dizzyTime))}step(t){this.time+=t;const e=(n,s,a)=>n+(s-n)*(1-Math.exp(-t*a));this.dizzy=e(this.dizzy,this.dizzyActive?1:0,this.dizzyActive?10:3),this.love=e(this.love,this.loving?1:0,this.loving?6:4),this.stroking=e(this.stroking,this.held&&this.overHead?1:0,8),this.purr=Math.max(0,this.purr-t)}}const ql=Math.PI*2,ia=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),YM={original:.205/.185,spiky:1};class Ac{constructor(t,e=Math.random){this.variant=t,this.magnet=new zM(!0,e),this.mind=new BM(e,t),this.magnet.mind=this.mind,t==="original"?(this.amoeba=new WM,this.amoeba.setTest1(!0)):(this.driver=new XM(e),this.core=new Cd(zr.spiky.settings,e),this.magnet.configureAutonomy(!0))}variant;mind;magnet;loop=new HM;amoeba=null;driver=null;core=null;k=100;width=800;height=600;userScale=1;outline=[];raw=[];velocity={x:0,z:0};accel={x:0,z:0};expressionState={happy:0,shock:0,wide:0,star:0};tricks=new qM;reaction=null;time=0;starUntil=-1;spin=0;wasSummoning=!1;arriveAge=-1;stretch={x:1,z:0,amount:0};state="";stateAge=0;radii=new Float32Array(hn);scale=1;lift=1;get status(){const t=this.mind.status;return this.tricks.dizzyActive?{...t,label:"頭好暈"}:this.tricks.loving?{...t,label:"好喜歡你"}:this.time<this.starUntil?{...t,label:"超興奮！"}:this.mind.peek>0?{...t,label:"偷看一眼"}:this.tricks.purr>0&&this.mind.asleep?{...t,label:"被摸得好舒服"}:this.mind.startled?{...t,label:"嚇醒了！"}:t}setView(t,e,n){this.k=t,this.width=e,this.height=n}setScale(t){this.userScale=t}get radiusWorld(){return YM[this.variant]*this.userScale}get radiusPx(){return this.radiusWorld*this.k}get x(){return this.magnet.x/this.k}get z(){return this.magnet.y/this.k}get radius(){return this.radiusWorld}hit(t,e){const n=t-this.x,s=e-this.z,a=Math.hypot(n,s);if(a<1e-6)return!0;let r=Math.atan2(s,n);r<0&&(r+=ql);const o=r/ql*hn,l=Math.floor(o)%hn,c=o-Math.floor(o),d=(this.radii[l]*(1-c)+this.radii[(l+1)%hn]*c)*this.scale;return a<d*1.12+.08}touch(t,e,n){const s=!this.magnet.active;this.magnet.attract(t*this.k,e*this.k),this.tricks.press(t,e,s,this.radiusWorld,this.mind.asleep,n)}hover(t,e){this.magnet.hover(t*this.k,e*this.k)}release(t=!1){this.magnet.release(t),this.tricks.release()}summon(t,e,n="call"){this.magnet.release(!0),this.tricks.release(),this.mind.summon(t*this.k,e*this.k,n)}watch(t,e){this.mind.watch(t*this.k,e*this.k)}unwatch(){this.mind.unwatch()}shake(){this.tricks.triggerDizzy(this.mind.asleep)}reactSound(t){t==="clap"?this.mind.startleSound():this.mind.noticeSound()}celebrateToy(){this.starUntil=this.time+1.6,this.mind.celebrate()}step(t){const e=this.magnet,n=this.mind.pose,s=this.tricks;this.time+=t,s.step(t),this.reaction=s.fired,s.fired=null,this.reaction==="dizzy"&&this.mind.stun(me.dizzyTime+.6),this.reaction==="love"&&this.mind.stun(me.loveTime),(s.dizzyActive||s.loving)&&this.mind.stun(.3),this.mind.dragDamp=s.stroking;let a,r;if(this.variant==="original"){const u=Math.min(.05,t);e.update(u,this.width,this.height,this.radiusPx);const m=this.loop.step(u,this.mind),x=this.amoeba;x.setAllowed(m.id===1?[1]:[1,m.id]),x.setMotionScale(1.2),x.feed(m.signal,1),x.step(u),a=x.points,r=this.radiusWorld*n.size}else{const u=Math.min(t,.045),m=this.radiusPx,x=this.driver.step(u,{dragging:e.active,excitement:n.excitement,speed:Math.hypot(e.vx,e.vy)/Math.max(1,m)});e.update(u,this.width,this.height,m),this.core.stepLayers(u,x),a=this.core.points,r=this.radiusWorld*this.core.objectScale*e.bodyScale}this.raw=a,this.footprint(a),this.scale=r,this.lift=ia(n.squashY*(1+n.bounce),.3,1.6),this.actions(t);const o=Math.max(.001,Math.min(.05,t)),l=e.vx/this.k,c=e.vy/this.k,d=(l-this.velocity.x)/o,f=(c-this.velocity.z)/o;this.velocity.x=l,this.velocity.z=c;const h=1-Math.exp(-o*20);return this.accel.x+=(d-this.accel.x)*h,this.accel.z+=(f-this.accel.z)*h,{x:this.x,z:this.z,ax:this.accel.x,az:this.accel.z,expression:this.express(t)}}actions(t){const e=this.tricks,n=this.mind,s=this.magnet,a=this.time,r=n.summoning;this.wasSummoning&&!r&&n.summonStyle==="call"&&n.state==="Happy Bounce"&&(this.arriveAge=0,this.reaction=this.reaction??"arrive"),this.wasSummoning=r;let o=1;if(this.arriveAge>=0){this.arriveAge+=t;const A=this.arriveAge,M=Math.exp(-5*A)*Math.cos(13*A);o*=1+me.arriveSquash*.6*M,this.lift*=1-me.arriveSquash*M,A>1.2&&(this.arriveAge=-1)}const l=Math.hypot(s.vx,s.vy)/Math.max(1,this.radiusPx),d=r&&n.summonStyle==="call"&&n.state==="Curious Approach"?me.dashStretch*ia(l/4):0,f=this.stretch;if(f.amount+=(d-f.amount)*(1-Math.exp(-t*(d>f.amount?10:7))),l>.2){const A=Math.hypot(s.vx,s.vy);f.x=s.vx/A,f.z=s.vy/A}const h=e.dizzy,u=e.love,m=Math.cos(a*6.5)*.1*h+Math.sin(a*7)*.08*u,x=Math.sin(a*6.5)*.1*h;if(this.lift*=(1-.08*h*(.5+.5*Math.sin(a*13)))*(1+.12*u*Math.abs(Math.sin(a*7))),e.purr>0&&n.asleep&&(this.lift*=1+.06*Math.min(1,e.purr)*Math.sin(a*4)),this.lift=ia(this.lift,.3,1.6),f.amount<.001&&o===1&&Math.abs(m)+Math.abs(x)<1e-4)return;const p=1+f.amount,g=1/Math.sqrt(p),w=this.outline;for(let A=0;A<w.length;A++){const M=w[A],S=M.x*f.x+M.y*f.z,b=-M.x*f.z+M.y*f.x,T=S*p*o,_=b*g*o;w[A]={x:T*f.x-_*f.z+m,y:T*f.z+_*f.x+x}}Eu(w,this.radii)}drops(){const t=[],e=Math.max(.001,this.scale),n=this.magnet,s=this.radiusPx,a=this.x,r=this.z;for(const o of n.drops){const l=ia((o.life-o.age)/.7),c=Math.hypot(o.x-n.x,o.y-n.y)/s,f=(o.trail?Math.min(o.r/s,.2/Math.max(1,c)**1.4):o.r/s)*l*l*(3-2*l)*this.radiusWorld;f<=0||t.push({x:o.x/this.k/e,y:o.y/this.k/e,rx:f/e,ry:f*.9/e,angle:Math.atan2(o.vy,o.vx)})}if(this.amoeba)for(const o of this.amoeba.droplets){const l=Math.max(0,o.radius*Math.min(1,(o.life-o.age)/.22)*1.3)*this.scale;l>0&&t.push({x:(a+o.x*this.scale)/e,y:(r+o.y*this.scale)/e,rx:l/e,ry:l/e,angle:0})}if(this.core)for(const o of this.core.drops())t.push({x:a/e+o.x,y:r/e+o.y,rx:o.rx,ry:o.ry,angle:o.angle});return t}footprint(t){const e=this.mind.pose,n=this.magnet,s=this.outline;s.length=t.length;const a=e.squashX;if(this.variant==="original"){const r=n.pullX,o=n.pullY,l=Math.max(.001,Math.hypot(r,o));for(let c=0;c<t.length;c++){const d=t[c],f=(1+Math.tanh((d.x*r+d.y*o)/l*2.5))*.35;s[c]={x:d.x*a+r*f,y:d.y*a+o*f}}}else{const r=Math.min(1,Math.hypot(n.pullX,n.pullY)),o=Math.atan2(n.pullY,n.pullX),l=Math.cos(o),c=Math.sin(o);for(let d=0;d<t.length;d++){const f={x:t[d].x*a,y:t[d].y*a},h=f.x*l+f.y*c,u=-f.x*c+f.y*l,m=h+r*.95*(1+Math.tanh(h*2.5))/2,x=u*(1-r*.42*Math.exp(-(((h-.45)/.25)**2)));s[d]={x:m*l-x*c,y:m*c+x*l}}}Eu(s,this.radii)}express(t){const e=this.mind,n=e.pose,s=this.expressionState;e.state!==this.state?(this.state=e.state,this.stateAge=0):this.stateAge+=t;const a=(u,m,x)=>u+(m-u)*(1-Math.exp(-t*x));s.happy=a(s.happy,e.state==="Happy Bounce"?1:0,e.state==="Happy Bounce"?18:6);const r=e.state==="Recoil"||e.startled;s.shock=a(s.shock,r?1:0,r?30:8),s.wide=a(s.wide,e.state==="Notice User"||e.state==="Wake Up"&&this.stateAge>.6?1:0,12);let o=1-n.openness;if(e.state==="Wake Up")for(const u of[.12,.42]){const m=(this.stateAge-u)/.18;m>0&&m<1&&(o=Math.max(o,Math.sin(Math.PI*m)))}const l=this.tricks,c=l.dizzy,d=l.love,f=this.time<this.starUntil;s.star=a(s.star,f?1:0,f?16:6),this.spin+=t*7*c;const h=n.tilt+Math.sin(this.time*5)*.12*c+Math.sin(this.time*7)*.1*d;return o*=1-Math.max(s.happy,s.shock,c,d,s.star),{blink:ia(o),gazeX:n.gazeX,gazeZ:n.gazeY,facingX:n.facingX,facingZ:n.facingY,tilt:h,happy:s.happy,shock:s.shock,wide:s.wide,spiral:c,spin:this.spin,heart:d,peek:e.peek,star:s.star}}}function Eu(i,t){const e=i.length;for(let n=0;n<hn;n++){const s=n/hn*ql,a=Math.cos(s),r=Math.sin(s);let o=-1;for(let l=0;l<e;l++){const c=i[l],d=i[(l+1)%e],f=d.x-c.x,h=d.y-c.y,u=a*h-r*f;if(Math.abs(u)<1e-9)continue;const m=(c.x*h-c.y*f)/u,x=(c.x*r-c.y*a)/u;m>0&&x>=0&&x<=1&&m>o&&(o=m)}o>0?t[n]=o:t[n]>0||(t[n]=.85)}}class $M{enabled=!0;volume=.65;ctx=null;ensure(){if(!this.enabled||this.volume<=.01||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext??window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}play(t){const e=this.ensure();if(!e)return;const n=e.currentTime,s=Math.min(1,Math.max(0,this.volume))*.16,a=(r,o,l,c=0,d="sine",f=1)=>{const h=e.createOscillator(),u=e.createGain();h.type=d,h.frequency.setValueAtTime(r,n+c),o!==r&&h.frequency.exponentialRampToValueAtTime(Math.max(30,o),n+c+l),u.gain.setValueAtTime(1e-4,n+c),u.gain.linearRampToValueAtTime(s*f,n+c+Math.min(.018,l*.25)),u.gain.exponentialRampToValueAtTime(1e-4,n+c+l),h.connect(u),u.connect(e.destination),h.start(n+c),h.stop(n+c+l+.02)};switch(t){case"touch":a(340,520,.075,0,"sine",.65);break;case"peek":a(420,560,.09,0,"sine",.45);break;case"arrive":a(220,390,.12,0,"sine",.75),a(390,290,.09,.08,"sine",.45);break;case"happy":a(440,480,.12,0,"sine",.75),a(660,700,.18,.09,"sine",.8);break;case"love":a(523.25,523.25,.14,0,"sine",.7),a(659.25,659.25,.16,.09,"sine",.75),a(783.99,800,.24,.18,"triangle",.65);break;case"purr":a(110,96,.35,0,"triangle",.55),a(165,148,.32,.06,"sine",.35);break;case"shock":a(740,310,.13,0,"triangle",.9);break;case"dizzy":a(560,320,.14,0,"sine",.7),a(460,260,.14,.12,"sine",.65),a(380,210,.18,.24,"sine",.6);break;case"wake":a(280,440,.22,0,"sine",.6),a(440,587,.18,.14,"sine",.5);break}}}class ZM{active=!1;x=0;z=0;vx=0;vz=0;age=0;catches=0;cooldown=0;caught=!1;toss(t,e,n,s){const a=Math.atan2(-e,-t)+(Math.random()-.5)*1.4,r=1.4+Math.random()*.9;this.x=Math.max(-n,Math.min(n,t+Math.cos(a)*r)),this.z=Math.max(-s,Math.min(s,e+Math.sin(a)*r));const o=2.4+Math.random()*1.2;this.vx=Math.cos(a+.5)*o,this.vz=Math.sin(a+.5)*o,this.active=!0,this.age=0,this.catches=0,this.cooldown=.25,this.caught=!1}clear(){this.active=!1,this.caught=!1}step(t,e,n,s,a,r){if(this.caught=!1,!this.active)return;t=Math.min(.05,Math.max(0,t)),this.age+=t,this.cooldown=Math.max(0,this.cooldown-t);const o=Math.exp(-t*2.2);this.vx*=o,this.vz*=o,this.x+=this.vx*t,this.z+=this.vz*t,Math.abs(this.x)>a&&(this.x=Math.sign(this.x)*a,this.vx*=-.7),Math.abs(this.z)>r&&(this.z=Math.sign(this.z)*r,this.vz*=-.7);const l=this.x-e,c=this.z-n,d=Math.hypot(l,c);if(this.cooldown<=0&&d<s*.95+.22){if(this.catches++,this.caught=!0,this.cooldown=.9,this.catches>=4){this.active=!1;return}const f=d>1e-4?l/d:Math.cos(this.age*3),h=d>1e-4?c/d:Math.sin(this.age*3),u=3.6+Math.random()*1.4;this.vx=f*u+(Math.random()-.5)*1.2,this.vz=h*u+(Math.random()-.5)*1.2}this.age>30&&(this.active=!1)}}class KM{active=!1;level=0;ctx=null;analyser=null;stream=null;wave=new Float32Array(1024);baseline=.01;cooldown=0;async start(){if(this.active)return!0;try{const t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!1}}),e=window.AudioContext??window.webkitAudioContext,n=new e;await n.resume();const s=n.createAnalyser();return s.fftSize=1024,s.smoothingTimeConstant=.2,n.createMediaStreamSource(t).connect(s),this.ctx=n,this.analyser=s,this.stream=t,this.active=!0,this.baseline=.015,this.cooldown=.6,!0}catch{return this.stop(),!1}}stop(){this.active=!1,this.level=0,this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.analyser=null}step(t){if(!this.active||!this.analyser)return null;this.cooldown=Math.max(0,this.cooldown-t),this.analyser.getFloatTimeDomainData(this.wave);let e=0;for(let a=0;a<this.wave.length;a++)e+=this.wave[a]*this.wave[a];const n=Math.sqrt(e/this.wave.length);this.level=Math.min(1,n*4);const s=n/Math.max(.008,this.baseline);return this.baseline+=(n-this.baseline)*(1-Math.exp(-t*1.4)),this.cooldown>0?null:n>.14&&s>3.2?(this.cooldown=1.6,"clap"):n>.045&&s>2?(this.cooldown=2.2,"call"):null}}var Ur;(function(i){i.Heavy="HEAVY",i.Medium="MEDIUM",i.Light="LIGHT"})(Ur||(Ur={}));var Yl;(function(i){i.Success="SUCCESS",i.Warning="WARNING",i.Error="ERROR"})(Yl||(Yl={}));const ko=ku("Haptics",{web:()=>Bu(()=>import("./web-DQWPRtu_.js"),__vite__mapDeps([0,1]),import.meta.url).then(i=>new i.HapticsWeb)});function Gn(i){if(!zu)return;(i==="happy"?ko.notification({type:Yl.Success}):i==="shock"?ko.impact({style:Ur.Heavy}):ko.impact({style:Ur.Light})).catch(()=>{})}function Xs(i){const t=navigator.audioSession;if(t)try{t.type=i}catch{}}const wu=ku("ScreenOrientation",{web:()=>Bu(()=>import("./web-zHNUnKMc.js"),__vite__mapDeps([2,1]),import.meta.url).then(i=>new i.ScreenOrientationWeb)});function Od(i){zu&&(i?wu.lock({orientation:"portrait"}):wu.unlock()).catch(()=>{})}let Rc=!1,Ls=null,Tu=!1;async function kd(){if(!Rc||document.hidden)return;const i=navigator.wakeLock;if(!(!i||Ls&&!Ls.released))try{Ls=await i.request("screen")}catch{Ls=null}}async function Bd(){const i=Ls;if(Ls=null,i&&!i.released)try{await i.release()}catch{}}function JM(){Tu||(Tu=!0,document.addEventListener("visibilitychange",()=>{document.hidden?Bd():Rc&&kd()}))}function QM(i){Rc=i,JM(),i?kd():Bd()}class jM{enabled=!1;ax=0;az=0;onShake;targetX=0;targetZ=0;listening=!1;shakeHits=[];lastShake=0;async setEnabled(t){if(!t)return this.enabled=!1,this.targetX=this.targetZ=this.ax=this.az=0,!1;if(typeof window>"u")return!1;try{const e=window.DeviceMotionEvent;if(e?.requestPermission&&await e.requestPermission()!=="granted")return!1;const n=window.DeviceOrientationEvent;if(n?.requestPermission&&await n.requestPermission()!=="granted")return!1}catch{return!1}return this.enabled=!0,this.bind(),!0}bind(){this.listening||typeof window>"u"||(this.listening=!0,window.addEventListener("deviceorientation",t=>{if(!this.enabled)return;const e=t.gamma??0,n=t.beta??0,s=a=>Math.max(-1,Math.min(1,a));this.targetX=s(e/45)*14,this.targetZ=s((n-35)/45)*14}),window.addEventListener("devicemotion",t=>{if(!this.enabled)return;const e=t.acceleration??t.accelerationIncludingGravity;if(!e)return;const n=Math.hypot(e.x??0,e.y??0,e.z??0),s=t.acceleration?16:25,a=performance.now();n>s&&a-this.lastShake>140&&(this.lastShake=a,this.shakeHits=this.shakeHits.filter(r=>a-r<1200),this.shakeHits.push(a),this.shakeHits.length>=4&&(this.shakeHits=[],this.onShake?.()))}))}step(t){const e=1-Math.exp(-Math.min(.05,t)*10);if(!this.enabled){this.ax+=(0-this.ax)*e,this.az+=(0-this.az)*e;return}this.ax+=(this.targetX-this.ax)*e,this.az+=(this.targetZ-this.az)*e}}function zd(){const i=new Date,t=e=>String(e).padStart(2,"0");return`${i.getFullYear()}${t(i.getMonth()+1)}${t(i.getDate())}-${t(i.getHours())}${t(i.getMinutes())}${t(i.getSeconds())}`}function Gd(i,t){const e=URL.createObjectURL(i),n=document.createElement("a");n.href=e,n.download=t,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),4e3)}async function ty(i,t){try{t();const e=await new Promise(n=>i.toBlob(n,"image/png"));return e?(Gd(e,`ferrokin-${zd()}.png`),!0):!1}catch{return!1}}class ey{recording=!1;recorder=null;chunks=[];timer=0;tickTimer=0;remaining=0;onTick;onDone;get supported(){return typeof MediaRecorder<"u"&&typeof HTMLCanvasElement<"u"&&"captureStream"in HTMLCanvasElement.prototype}start(t,e=10){if(this.recording||!this.supported)return!1;try{const n=t.captureStream(30),a=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4"].find(o=>MediaRecorder.isTypeSupported(o))??"",r=a?new MediaRecorder(n,{mimeType:a,videoBitsPerSecond:4e6}):new MediaRecorder(n);return this.chunks=[],r.ondataavailable=o=>{o.data.size>0&&this.chunks.push(o.data)},r.onstop=()=>{clearTimeout(this.timer),clearInterval(this.tickTimer),this.recording=!1;const o=this.chunks.length>0;if(o){const l=(r.mimeType||"").includes("mp4")?"mp4":"webm";Gd(new Blob(this.chunks,{type:r.mimeType||"video/webm"}),`ferrokin-${zd()}.${l}`)}this.chunks=[],this.recorder=null,this.onDone?.(o)},this.recorder=r,this.recording=!0,this.remaining=e,this.onTick?.(this.remaining),r.start(250),this.tickTimer=window.setInterval(()=>{this.remaining=Math.max(0,this.remaining-1),this.onTick?.(this.remaining)},1e3),this.timer=window.setTimeout(()=>this.stop(),e*1e3),!0}catch{return this.recording=!1,this.recorder=null,!1}}stop(){!this.recording||!this.recorder||(clearTimeout(this.timer),clearInterval(this.tickTimer),this.recorder.state!=="inactive"&&this.recorder.stop())}}let Hd="zh";function ny(i){return i!=="auto"?i:(navigator.languages?.length?navigator.languages:[navigator.language]).some(e=>/^zh\b/i.test(e))?"zh":"en"}function iy(i){Hd=i,document.documentElement.lang=i==="zh"?"zh-Hant":"en"}function J(i,t){let e=Hd==="en"?$l[i]??i:i;return t&&(e=e.replace(/\{(\w+)\}/g,(n,s)=>s in t?String(t[s]):n)),e}const Au=new WeakMap,Ru=new WeakMap,sy=["aria-label","placeholder","title"];function ay(i=document.body){const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:e=>e instanceof Element&&(e.hasAttribute("data-i18n-skip")||e.tagName==="SCRIPT"||e.tagName==="STYLE")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});for(let e=t.nextNode();e;e=t.nextNode())if(e.nodeType===Node.TEXT_NODE){const n=Au.get(e)??e.textContent??"",s=n.trim();if(!s||!(s in $l))continue;Au.set(e,n),e.textContent=n.replace(s,J(s))}else{const n=e,s=Ru.get(n)??{};for(const a of sy){const r=s[a]??n.getAttribute(a);!r||!(r in $l)||(s[a]=r,n.setAttribute(a,J(r)))}Ru.set(n,s)}}const $l={音樂:"Music",寵物:"Pet",設定:"Settings",隱藏介面:"Hide controls",顯示介面:"Show controls",模式:"Mode","調整你的 ferrokin":"Make ferrokin yours",關閉:"Close",關閉設定:"Close settings",設定模式:"Settings for",聲音輸入:"Sound input",拾音敏感度:"Mic sensitivity","只影響麥克風拾音，音樂檔案和 Demo 的表現維持原樣。":"Only affects the microphone; music files and the Demo play as they are.",畫面變化:"Variety",緩慢自轉:"Slow turn",鏡頭漫遊:"Roaming camera","磁流體整團慢慢轉向，同樣的動作會從不同方向出現。":"The whole body slowly turns, so the same moves come from new directions.","鏡頭緩慢左右擺動、高低起伏，換個角度看。拖動畫面時暫停。":"The camera slowly sways side to side and up and down for a new angle. Pauses while you drag the view.",電子:"Electronic",慢板:"Lo-fi",放克:"Funk",冥想:"Meditation",雨聲:"Rain",深眠:"Sleep 4-7-8","Demo 歌曲":"Demo songs",丟磁珠:"Toss bead",拍照:"Snap",錄影:"Rec",拍照截圖:"Save snapshot",錄製短片:"Record clip","超興奮！":"Starry-eyed!","已儲存截圖。":"Snapshot saved.","已儲存短片。":"Clip saved.","此瀏覽器不支援錄影功能。":"Video recording is not supported in this browser.","聲音互動（麥克風）":"Voice interaction (mic)","拍手會嚇牠一跳，輕聲叫喚會轉頭看你（只在裝置上分析）。":"Claps startle it; gentle calls make it look up (processed on-device only).",隱藏介面時顯示時鐘:"Desk clock in hidden mode","進入隱藏介面後在左上角顯示極簡時鐘，適合當桌面擺飾。":"Show a minimal clock when controls are hidden.","冥想／深眠呼吸引導":"Breath guide","播放冥想或深眠音景時顯示吸氣、屏息與吐氣節奏提示。":"Show inhale, hold and exhale cues for Meditation and Sleep.",吸氣:"Inhale",屏息:"Hold",吐氣:"Exhale","相伴第 {days} 天 · 摸頭 {pets} 次 · 玩磁珠 {toys} 次":"Day {days} together · {pets} head pats · {toys} bead catches",動作款式:"Motion style",圓滑版:"Smooth",尖刺版:"Spiky",原版:"Original","Pet 名字":"Pet name",款式:"Style",眼睛:"Eyes","點陣 LED":"LED dots",發光圓環:"Glowing rings",眼睛顏色:"Eye colour","點陣與圓環皆可自訂發光顏色。":"Both LED dots and glowing rings can use any glow colour.",琥珀橘:"Amber",天青光:"Cyan glow",液體質感:"Liquid feel",結實果凍:"Firm jelly",標準磁流體:"Standard",稀薄液體:"Fluid","調整磁流體的 Q 彈度與流動感。":"Adjust how bouncy or fluid the surface feels.",螢幕與視角:"Screen & view",保持螢幕常亮:"Keep screen awake","觀看音樂或寵物時不自動關閉螢幕。":"Prevent the screen from dimming while watching.",重設視角與大小:"Reset view & size","已重設視角與大小。":"View and size reset.",畫面更新率:"Frame rate","越高越流暢、越耗電。":"Higher is smoother but uses more battery.","目前約 {n} fps · 每幀運算 {ms} ms":"Now about {n} fps · {ms} ms of work per frame",再看一次操作說明:"Show the tips again",重設此模式設定:"Reset this mode","確定還原？":"Reset?",確認重設:"Reset",取消:"Cancel",全部恢復初始值:"Reset all to defaults","確定全部恢復初始值？":"Clear all saved settings and reset?",確認恢復:"Reset all",設定會自動保存於此裝置:"Settings are saved on this device automatically","此瀏覽器無法保存設定；目前的調整仍會立即套用。":"Settings cannot be saved here; changes still apply right away.","已還原 {scope} 的預設設定。":"{scope} settings are back to their defaults.",知道了:"Got it",音源與播放:"Sound source and playback",匯入音檔:"Import audio",麥克風:"Microphone","倒退 10 秒":"Back 10 seconds",播放或暫停:"Play or pause",停止:"Stop",播放位置:"Position",音量:"Volume",選擇音源開始:"Pick a sound source to start","無法播放此檔案：請選「檔案」App 裡未加密的音檔":"Can’t play this file: pick an unprotected audio file from the Files app","無法使用麥克風：請允許麥克風權限後再試一次":"Microphone unavailable: allow microphone access and try again",音樂模式:"Music",選音源:"Pick a sound","播放 Demo、匯入音檔，或打開麥克風聽身邊的音樂。":"Play the Demo, import an audio file, or turn on the microphone to follow the music around you.","只能選「檔案」App 裡的音檔；Apple Music 的歌曲有版權保護，無法匯入。":"Pick audio files from the Files app. Apple Music songs are copy-protected and can’t be imported.",轉視角:"Look around","在畫面上拖曳。":"Drag on the screen.",調整大小:"Resize","雙指捏合。":"Pinch with two fingers.","右上角：外觀、背景燈光、陰影、畫面更新率。":"Top right: finish, background lights, shadow, frame rate.",寵物模式:"Pet","按住牠拖曳，牠會跟著你的手指走。":"Hold and drag it; it follows your finger.",逗牠開心:"Make it happy","按住牠約半秒再放開。":"Hold it for about half a second, then let go.",帶著走:"Lead it",摸頭:"Pet its head","在牠身上慢慢來回滑四下，牠會冒出愛心眼。":"Slowly stroke back and forth over it four times for heart eyes.",甩暈牠:"Make it dizzy","按住牠快速來回甩，牠會頭暈眼花。":"Hold it and shake quickly back and forth.",盯著再衝:"Stare, then dash","長按空白處，牠會盯著看一秒，再衝過去。":"Press and hold an empty spot: it stares for a second, then dashes over.","玩累了會自己去睡覺充電。睡著時點一下會偷看，點兩下會嚇醒。":"When tired it naps to recharge. Tap once while it sleeps and it peeks; tap twice and it wakes with a start.",嚇牠一跳:"Startle it","很快地連點牠三下。":"Tap it three times quickly.",叫牠過來:"Call it over","在任何地方點兩下。":"Double-tap anywhere.","轉視角、調大小":"Look around, resize","拖曳空白處轉視角，雙指捏合調整大小。":"Drag empty space to look around; pinch to resize.",休息:"Rest","雙擊任意位置叫我過去，也可以拖動我。":"Double-tap anywhere to call me, or drag me around.","休息充電中，雙擊想讓我過去的位置。":"Recharging. Double-tap where you want me to go.",陪在你身邊:"Right here with you",看看旁邊:"Looking around",注意到你了:"Noticed you",讓我看看:"Let me see",音畫同步:"A/V sync",音畫同步說明:"About A/V sync","覺得動作比音樂慢，往右調；比音樂快，往左調。每支手機的效能不同，耳機（尤其藍牙）也會有延遲，可依自己的感覺微調。只影響 Demo 和音樂檔案；麥克風是即時的聲音，不受影響。":"If the motion trails the music, slide right; if it runs ahead, slide left. Phones differ in speed and headphones (Bluetooth especially) add their own delay, so adjust it by feel. Affects the Demo and music files only; the microphone is live sound and is not affected.",怎麼和牠互動:"How to play with it",敏感度:"Sensitivity","燈光跟著低頻（鼓、貝斯）一亮一暗，顏色沿用上面的燈光設定。播放 Demo、音樂檔案或開啟麥克風即可看到。":"The lights pulse with the low end (drums, bass), in the colours set above. Play the Demo, a music file or the microphone to see it.",頭好暈:"So dizzy…",好喜歡你:"Love you!",偷看一眼:"Just peeking",被摸得好舒服:"Comfy…","嚇醒了！":"Woke with a start!",嚇了一跳:"Startled!",好開心:"So happy",打瞌睡中:"Dozing",醒來陪你:"Awake for you",來找你了:"Coming to you",觀察一下:"Taking a look",小跑一下:"A little run",一步一步走:"Step by step",散步探索:"Exploring",睡眠充電中:"Sleeping · recharging",找個地方睡覺:"Finding a place to sleep","玩累了，趴一下":"Tired, lying down",趴著休息:"Resting",語言:"Language",自動:"Auto",色相:"Hue",飽和度:"Saturation",明度:"Lightness",柔和色系:"Soft colours",鮮明色系:"Vivid colours",我的顏色:"My colours","用下方「自訂顏色」調好、放開滑桿後，最近 5 個顏色會記在這裡。":"Mix a colour under “Custom colour”; when you let go of a slider, your last 5 colours are kept here.",自訂顏色:"Custom colour","組合 {n}":"Preset {n}",組合名稱:"Preset name","刪除{name}":"Delete {name}","還沒有存檔。":"Nothing saved yet.",儲存目前設定:"Save current settings","最多 {n} 組，再存會取代最舊的一組。":"Up to {n}; saving another replaces the oldest.",光區:"Light zones",中央:"Centre",左上:"Upper left",右上:"Upper right",下方:"Bottom","解鎖 PRO 後可儲存組合。":"Unlock PRO to save presets.","預覽中：關閉設定後恢復。":"Preview: goes back when you close the settings.","：單色流光、雙色流光、疾影、背景燈光（含呼吸、節奏），一次買斷，之後新增的 PRO 功能也包含在內。":": Mono Flow, Duo Flow, Afterimage and background lights (with breathe and rhythm), one purchase, including PRO features added later.",模擬免費版:"Try the free version","網頁預覽：恢復 PRO 全開":"Web preview: open all PRO again",點畫面空白處關閉設定:"Tap the empty preview to close settings","PRO 預覽中・只能用 Demo・關閉設定後恢復":"PRO preview · Demo only · ends when you close settings","PRO 預覽只能搭配 Demo":"PRO preview plays with the Demo only","解鎖 {price}":"Unlock {price}","▶ 用 Demo 預覽":"▶ Preview with the Demo","開了背景燈光時，這是燈光底下的底色。":"With background lights on, this is the colour under them.","已解鎖全部 PRO 外觀，謝謝支持！":"All PRO finishes unlocked. Thank you!","沒有完成購買。":"The purchase wasn’t completed.","網頁預覽版：PRO 外觀全部開放。":"Web preview: all PRO finishes are open.","已解鎖全部 PRO 外觀。":"All PRO finishes are unlocked.","解鎖 PRO":"Unlock PRO","：單色流光、雙色流光、疾影，一次買斷，之後新增的 PRO 外觀也包含在內。":": Mono Flow, Duo Flow and Afterimage, one purchase, including PRO finishes added later.","開啟購買…":"Opening purchase…","解鎖全部 PRO · {price}":"Unlock all PRO · {price}","查詢購買紀錄…":"Checking purchases…",恢復購買:"Restore purchase",精選主題:"Curated scenes","一鍵套用外觀、背景燈光、陰影與動作風格。":"Apply finish, lights, shadow and motion style in one tap.",極簡白瓷:"Minimal porcelain",深夜冥想:"Midnight calm",賽博雙光:"Cyber duo",熔岩律動:"Molten pulse",外觀:"Finish",黑色亮面:"Black gloss",霧面墨玉:"Matte obsidian",單色流光:"Mono Flow",雙色流光:"Duo Flow",疾影:"Afterimage",液態水銀:"Liquid mercury",幻彩油膜:"Iridescent oil",熔岩餘燼:"Magma ember","磁流體本身不變；付費外觀在它上面加上流動的光、殘影或特殊材質。":"The liquid stays the same; PRO finishes add flowing light, afterimage or special materials.","低光澤絲絨霧面黑，呈現柔和低調的墨玉質感。":"Soft velvet matte black with a subtle obsidian sheen.","高反光銀白液態金屬質感，搭配深色底色更有未來感。":"Mirror-like silver liquid metal; pairs well with a dark backdrop.","依視角與液體曲面折射出幻彩薄膜光澤，尖刺與波紋更立體。":"Thin-film rainbow shimmer across curves, ripples and spikes.","冷卻黑曜石表面在邊緣與劇烈律動處透出橘紅熔岩餘燼。":"Dark obsidian crust glowing with molten orange embers along rims and motion.",寵物互動音效:"Pet sound effects","輕柔的合成物理音效，摸頭、彈跳、嚇醒時發聲。":"Gentle synthesized sounds for touches, bounces and reactions.","傾斜感應（陀螺儀）":"Tilt sensor (gyroscope)","傾斜手機時液體隨重力晃動；搖晃手機可把寵物甩暈。":"Tilting sways the liquid; shaking your phone makes the pet dizzy.",上一首:"Previous track",下一首:"Next track",循環模式:"Repeat mode","循環：列表":"Repeat: all","循環：單曲":"Repeat: one","循環：關閉":"Repeat: off","無法啟用傾斜感應：請允許動作與方向權限":"Tilt sensor unavailable: allow motion & orientation access","已套用主題：{name}":"Applied scene: {name}","預覽中：關閉設定後會回到黑色亮面。":"Preview: closing the settings goes back to Black gloss.",螢光綠:"Neon green","快速甩出的部分會留下會淡掉的彩色殘影；不動時沒有。轉動視角時暫停。":"Fast-moving parts leave a fading coloured afterimage; none when still. Paused while you turn the view.",殘影顏色:"Afterimage colour",殘影長度:"Afterimage length","{n} 秒":"{n} s",我的疾影:"My afterimages","光效顏色 1":"Light colour 1",光效顏色:"Light colour","光效顏色 2":"Light colour 2",透明度:"Opacity","光只在液體流動時跑動，靜止時幾乎看不見。":"The light only travels while the liquid moves; at rest it is barely visible.",我的雙色流光:"My Duo Flows",我的單色流光:"My Mono Flows",背景燈光:"Background lights",開啟背景燈光:"Background lights on","套用到全部光區：":"Apply to all zones:",全部光區顏色:"All zones colour",燈光總亮度:"Overall brightness",個別光區設定:"Individual zones","{n} 個已開啟":"{n} on","正在調整：{zone}":"Editing: {zone}","先點一個位置，再選它的顏色。":"Tap a position first, then pick its colour.","{zone}顏色":"{zone} colour",開啟此光區:"Zone on",光區亮度:"Zone brightness",未觸發時的底色:"Base colour between beats","總亮度 {n}%":"Brightness {n}%",背景底色:"Background colour","燈光也會映在磁流體的邊緣。":"The lights also reflect along the liquid’s edge.",我的燈光組合:"My light presets",背景燈光模式:"Light mode",固定:"Steady",呼吸:"Breathe",節奏:"Rhythm",呼吸週期:"Breath period","{n} 秒／次":"{n} s per breath",明暗幅度:"Depth","背景底色緩慢呼吸，不跟隨節拍；週期越短，呼吸越快。":"The background slowly breathes, not with the beat; a shorter period breathes faster.","1. 選擇觸發顏色":"1. Pick the flash colour","改色會套用到「{source}」已綁定的 {n} 個光區。":"A new colour applies to the {n} zones linked to “{source}”.","之後點的光區會用這個顏色亮起。":"Zones you tap next will light up in this colour.",觸發顏色:"Flash colour","2. 選擇音訊來源":"2. Pick a sound source",燈光音訊來源:"Light sound source","3. 點選光區，可複選":"3. Tap zones (several allowed)","點到的光區會跟著{source}亮起，再點一次取消。":"Tapped zones light up with the {source}; tap again to remove.","先選上面的音量、低頻、中頻或高頻。":"First pick volume, bass, mids or treble above.",未綁定:"Not linked",反應細節:"Response","敏感度 {n}×":"Sensitivity {n}×",觸發敏感度:"Sensitivity",亮光強度:"Flash strength",淡出時間:"Fade-out","取較強的來源控制亮度，不相加；淡出後回到底色。":"The stronger source sets the brightness (they don’t add up); it fades back to the base colour.","播放 Demo、音樂檔案或開啟麥克風，即可看到反應。":"Play the Demo, a music file or the microphone to see it react.",低頻:"Bass",中頻:"Mids",高頻:"Treble",純白:"White",石墨:"Graphite",預設:"Default","寵物模式只用單一底色，不開背景燈光，省電也更順。":"Pet mode uses one plain colour (no background lights): smoother and easier on the battery.",左上角:"Top left",上方:"Top",右上角:"Top right",右側:"Right",右下角:"Bottom right",左下角:"Bottom left",左側:"Left",中央左上:"Centre upper left",中央右上:"Centre upper right",中央下方:"Centre bottom",電光藍:"Electric blue",桃紅:"Magenta",藍紫:"Violet blue",青綠:"Teal",橘紅:"Orange red",薄荷綠:"Mint",淡紫藍:"Periwinkle",冰青藍:"Ice cyan",霧灰:"Mist grey",柔青:"Soft cyan",蜜桃:"Peach",奶油黃:"Cream",柔薄荷:"Soft mint",櫻花粉:"Sakura pink",天空藍:"Sky blue",淡紫:"Lavender",陰影:"Shadow",顯示陰影:"Show shadow",陰影細節:"Shadow details","透明度 {n}%":"Opacity {n}%",陰影顏色:"Shadow colour",陰影透明度:"Shadow opacity",陰影距離:"Shadow distance",邊緣柔化:"Softness","距離越長，燈光越低、影子拉得越長；柔化 0 時輪廓清晰。":"Longer distance means a lower light and a longer shadow; softness 0 gives a crisp edge."};function fr(i,t=85){const e=Ec("#A1C8FF",75,!0);e.brightness=t;for(const n of an){const s=i[n.id]??i.default;s?e.zones[n.id]={enabled:!0,color:s,brightness:80}:e.zones[n.id]={enabled:!1,color:"#168CFF",brightness:0}}return e}const ry=[{id:"minimal",name:"極簡白瓷",paid:!1,swatch:"linear-gradient(135deg,#e9e7e3 50%,#1c1b19 50%)",preset:"smooth",look:{finish:"black",colors:{...la},dualColors:{...ca},trail:{...ws},lights:{...Ec("#A1C8FF",75,!1),background:"white"},backdrop:"#E9E7E3"},lighting:Dn(),shadow:{...qi}},{id:"midnight",name:"深夜冥想",paid:!0,swatch:"linear-gradient(135deg,#0f1724,#1d8cff)",preset:"smooth",look:{finish:"white-blue",colors:{primary:198,secondary:230},dualColors:{...ca},trail:{...ws},lights:fr({default:"#1A3B6E","center-left":"#168CFF","center-right":"#25DCEC","center-bottom":"#2A4D8F"},55),backdrop:"#11151B"},lighting:{...Dn(),mode:"breathe",period:8,depth:.55},shadow:{enabled:!0,color:"#060a10",opacity:.35,distance:22,softness:18}},{id:"cyber",name:"賽博雙光",paid:!0,swatch:"linear-gradient(135deg,#168cff,#ef25dc)",preset:"spiky",look:{finish:"blue-gold",colors:{...la},dualColors:{primary:196,secondary:316,opacity:1},trail:{...ws},lights:fr({"top-left":"#168CFF",top:"#6555FF","top-right":"#EF25DC",left:"#25DCEC",right:"#EF25DC","bottom-left":"#168CFF",bottom:"#6555FF","bottom-right":"#FF45A8","center-left":"#25DCEC","center-right":"#EF25DC","center-bottom":"#6555FF"},72),backdrop:"#12121A"},lighting:{...Dn(),mode:"rhythm",sensitivity:1.7,beatDepth:.72},shadow:{enabled:!0,color:"#090612",opacity:.42,distance:26,softness:16}},{id:"oil",name:"幻彩油膜",paid:!0,swatch:"linear-gradient(135deg,#25e8bf,#6555ff,#ef25dc)",preset:"spiky",look:{finish:"iridescent",colors:{...la},dualColors:{...ca},trail:{...ws},lights:fr({"top-left":"#25E8BF","top-right":"#8D9AFF","bottom-left":"#6555FF","bottom-right":"#EF25DC","center-left":"#25DCEC","center-right":"#B6BAFF"},50),backdrop:"#15181F"},lighting:{...Dn(),mode:"breathe",period:6,depth:.45},shadow:{enabled:!0,color:"#0b0d14",opacity:.32,distance:20,softness:14}},{id:"lava",name:"熔岩律動",paid:!0,swatch:"linear-gradient(135deg,#1f120d,#ff5a1f,#ffb32c)",preset:"spiky",look:{finish:"magma",colors:{...la},dualColors:{...ca},trail:{...ws},lights:fr({"center-left":"#FF7025","center-right":"#FF451A","center-bottom":"#FFB025","bottom-left":"#C43210",bottom:"#FF7025","bottom-right":"#C43210"},65),backdrop:"#16110F"},lighting:{...Dn(),mode:"rhythm",sensitivity:1.6,beatDepth:.8},shadow:{enabled:!0,color:"#0d0604",opacity:.45,distance:24,softness:12}}];function oy(i){const[t,e,n]=[1,3,5].map(c=>parseInt(i.slice(c,c+2),16)/255),s=Math.max(t,e,n),a=Math.min(t,e,n),r=s-a,o=(s+a)/2;return{h:r?((s===t?(e-n)/r:s===e?(n-t)/r+2:(t-e)/r+4)*60+360)%360:0,s:r?r/(1-Math.abs(2*o-1))*100:0,l:o*100}}function Cu({h:i,s:t,l:e}){const n=(i%360+360)%360/60,s=Math.max(0,Math.min(100,t))/100,a=Math.max(0,Math.min(100,e))/100,r=(1-Math.abs(2*a-1))*s,o=r*(1-Math.abs(n%2-1)),l=a-r/2;return"#"+(n<1?[r,o,0]:n<2?[o,r,0]:n<3?[0,r,o]:n<4?[0,o,r]:n<5?[o,0,r]:[r,0,o]).map(d=>Math.round((d+l)*255).toString(16).padStart(2,"0")).join("").toUpperCase()}const Vd=5,ha=8,Pu=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i);function pr(i,t){if(!Array.isArray(i))return[];const e=[];for(const n of i.slice(0,ha)){const s=typeof n?.name=="string"?n.name.trim().slice(0,20):"",a=t(n?.value);s&&a&&e.push({name:s,value:a})}return e}function ly(i){const t=i??{};return{colors:Array.isArray(t.colors)?t.colors.filter(Pu).slice(0,Vd):[],lights:pr(t.lights,e=>{const n=e;return n&&Ud(n.lights)?{lights:n.lights,lighting:Fd(n.lighting)}:null}),mono:pr(t.mono,e=>e?ma(e):null),dual:pr(t.dual,e=>e?{...ma(e),opacity:ma(e).opacity??1}:null),trail:pr(t.trail,e=>{const n=e;return n&&Pu(n.color)&&typeof n.length=="number"?{color:n.color,length:Math.max(.1,Math.min(.6,n.length))}:null})}}function cy(i,t){const e=t.toUpperCase();return[e,...i.filter(n=>n.toUpperCase()!==e)].slice(0,Vd)}let wi={colors:[],lights:[],mono:[],dual:[],trail:[]},Wd=()=>{};function hy(i,t){wi=i,Wd=t}const Zl=i=>{wi={...wi,...i},Wd(wi)};function at(i,t={},...e){const n=document.createElement(i);for(const[s,a]of Object.entries(t))a==null||a===!1||(s==="class"?n.className=String(a):s==="style"?n.setAttribute("style",String(a)):s.startsWith("on")?n.addEventListener(s.slice(2),a):s in n&&s!=="list"?n[s]=a:n.setAttribute(s,String(a)));for(const s of e)s!==null&&s!==!1&&n.append(s);return n}function $e(i,t,e,n,s,a,r,o,l){const c=at("output",{},a(t)),d=at("input",{type:"range",min:e,max:n,step:s,value:t,"aria-label":i,style:o?`background:${o}`:void 0,oninput:f=>{const h=+f.target.value;c.textContent=a(h),r(h)},onchange:l});return at("label",{class:"row"},at("span",{},i),c,d)}function Kl(i,t,e){return at("label",{class:"toggle"},at("span",{},i),at("input",{type:"checkbox",role:"switch",checked:t,onchange:n=>e(n.target.checked)}))}function Xd(i,t,e,n){return at("div",{class:"chips",role:"group","aria-label":i},...t.map(s=>at("button",{type:"button","aria-pressed":String(s.id===e),onclick:()=>n(s.id)},s.name,s.tag?at("small",{class:"pro"},s.tag):null)))}function uy(i,t,e,n){const s=oy(t),a=at("i",{class:"swatch",style:`background:${t}`}),r=at("output",{},t.toUpperCase()),o=()=>{const c=Cu(s);a.setAttribute("style",`background:${c}`),r.textContent=c,e(c)},l=()=>{const c=Cu(s);Zl({colors:cy(wi.colors,c)}),n?.(c)};return at("div",{class:"hsl",role:"group","aria-label":i},at("div",{class:"hsl-head"},at("span",{},i),a,r),$e(J("色相"),s.h,0,359,1,c=>`${Math.round(c)}°`,c=>{s.h=c,o()},"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)",l),$e(J("飽和度"),s.s,0,100,1,c=>`${Math.round(c)}%`,c=>{s.s=c,o()},void 0,l),$e(J("明度"),s.l,0,100,1,c=>`${Math.round(c)}%`,c=>{s.l=c,o()},void 0,l))}const Bo=new Set;function Ea(i,t,e,n={}){const s=(c,d)=>!!c&&c.toLowerCase()===d.toLowerCase(),a=c=>{e(c),n.redraw?.()},r=c=>at("button",{type:"button",disabled:n.disabled,"aria-pressed":String(s(t,c.color)),title:c.color,onclick:()=>a(c.color)},at("i",{style:`background:${c.color}`}),J(c.name)),o=n.presets?[at("div",{class:"swatches"},...n.presets.map(r))]:["柔和","鮮明"].map(c=>at("div",{},at("strong",{},J(`${c}色系`)),at("div",{class:"swatches"},...Hr.filter(d=>d.group===c).map(r)))),l=at("div",{},at("strong",{},J("我的顏色")),wi.colors.length?at("div",{class:"swatches"},...wi.colors.map(c=>r({name:c.toUpperCase(),color:c}))):at("p",{class:"note"},J("用下方「自訂顏色」調好、放開滑桿後，最近 5 個顏色會記在這裡。")));return at("div",{class:"picker",role:"group","aria-label":i},...o,l,n.disabled?null:at("details",{class:"more",open:Bo.has(i)},at("summary",{onclick:c=>{!c.currentTarget.parentElement.open?Bo.add(i):Bo.delete(i)}},J("自訂顏色"),at("small",{},(t??"—").toUpperCase())),uy(i,t??"#A1C8FF",e,()=>n.redraw?.())))}function Tr(i,t,e,n,s){if(!un.unlocked)return at("details",{class:"more saved"},at("summary",{},i,at("small",{class:"pro"},"PRO")),at("p",{class:"note"},J("解鎖 PRO 後可儲存組合。")));const a=wi[t],r=at("input",{type:"text",maxLength:20,placeholder:J("組合 {n}",{n:a.length+1}),"aria-label":J("組合名稱")}),o=()=>{const l=r.value.trim()||J("組合 {n}",{n:a.length+1}),c=[...a.filter(d=>d.name!==l),{name:l,value:structuredClone(e())}].slice(-ha);Zl({[t]:c}),s()};return at("details",{class:"more saved",open:a.length>0},at("summary",{},i,at("small",{},`${a.length} / ${ha}`)),a.length?at("div",{class:"saved-list"},...a.map((l,c)=>at("span",{class:"saved-item"},at("button",{type:"button",onclick:()=>{n(structuredClone(l.value)),s()}},l.name),at("button",{type:"button",class:"remove","aria-label":J("刪除{name}",{name:l.name}),onclick:()=>{Zl({[t]:a.filter((d,f)=>f!==c)}),s()}},"×")))):at("p",{class:"note"},J("還沒有存檔。")),at("div",{class:"saved-new"},r,at("button",{type:"button",onclick:o},J("儲存目前設定"))),a.length>=ha?at("p",{class:"note"},J("最多 {n} 組，再存會取代最舊的一組。",{n:ha})):null)}const zo=i=>J(an.find(t=>t.id===i).name);function dy(i){return at("div",{class:"zone-grid",role:"group","aria-label":J("光區")},i("top-left"),i("top"),i("top-right"),i("left"),at("div",{class:"zone-centre"},at("span",{},J("中央")),i("center-left",J("左上")),i("center-right",J("右上")),i("center-bottom",J("下方"))),i("right"),i("bottom-left"),i("bottom"),i("bottom-right"))}function Cc(i,t=!1){const e=at("p",{class:"note"}),n=async(s,a)=>{e.textContent=a;const r=await s();e.textContent=J(r?"已解鎖全部 PRO 外觀，謝謝支持！":"沒有完成購買。"),i()};return un.unlocked?at("div",{class:"pro-box done"},at("p",{class:"note"},un.webPreview?J("網頁預覽版：PRO 外觀全部開放。"):J("已解鎖全部 PRO 外觀。")),un.webPreview&&!t?at("button",{type:"button",onclick:()=>nh(!0)},J("模擬免費版")):null):at("div",{class:"pro-box"},t?null:at("p",{},at("strong",{},J("解鎖 PRO")),J("：單色流光、雙色流光、疾影、背景燈光（含呼吸、節奏），一次買斷，之後新增的 PRO 功能也包含在內。")),at("div",{class:"pro-actions"},at("button",{type:"button",class:"primary",onclick:()=>n(Gu,J("開啟購買…"))},J("解鎖全部 PRO · {price}",{price:un.price})),at("button",{type:"button",onclick:()=>n(Tf,J("查詢購買紀錄…"))},J("恢復購買"))),e,un.web&&!t?at("button",{type:"button",onclick:()=>nh(!1)},J("網頁預覽：恢復 PRO 全開")):null)}function fy(i){const t=at("section",{class:"group"});return t.append(at("h3",{},J("精選主題")),at("div",{class:"swatches"},...ry.map(e=>at("button",{type:"button",onclick:()=>i(e)},at("i",{style:`background:${e.swatch}`}),J(e.name),e.paid&&!un.unlocked?at("small",{class:"pro"},"PRO"):null))),at("p",{class:"note"},J("一鍵套用外觀、背景燈光、陰影與動作風格。"))),t}function Lu(i,t){const e=at("section",{class:"group"}),n=()=>{if(e.replaceChildren(at("h3",{},J("外觀")),Xd(J("外觀"),wc.map(l=>({id:l.id,name:J(l.name),tag:l.paid?"PRO":void 0})),i.finish,l=>{i={...i,finish:l},t(i),n()})),i.finish==="black"){e.append(at("p",{class:"note"},J("磁流體本身不變；付費外觀在它上面加上流動的光、殘影或特殊材質。")));return}if(i.finish==="matte"){e.append(at("p",{class:"note"},J("低光澤絲絨霧面黑，呈現柔和低調的墨玉質感。")));return}if(un.unlocked||e.append(at("p",{class:"note preview"},J("預覽中：關閉設定後恢復。")),Cc(n,!0)),i.finish==="mercury"){e.append(at("p",{class:"note"},J("高反光銀白液態金屬質感，搭配深色底色更有未來感。")));return}if(i.finish==="iridescent"){e.append(at("p",{class:"note"},J("依視角與液體曲面折射出幻彩薄膜光澤，尖刺與波紋更立體。")));return}if(i.finish==="magma"){e.append(at("p",{class:"note"},J("冷卻黑曜石表面在邊緣與劇烈律動處透出橘紅熔岩餘燼。")));return}if(i.finish==="trail"){const l=d=>{i={...i,trail:{...i.trail,...d}},t(i)},c=[{name:"螢光綠",color:"#39FF14"},...Hr];e.append(at("p",{class:"note"},J("快速甩出的部分會留下會淡掉的彩色殘影；不動時沒有。轉動視角時暫停。")),at("h4",{},J("殘影顏色")),Ea(J("殘影顏色"),i.trail.color,d=>l({color:d}),{presets:c,redraw:n}),$e(J("殘影長度"),i.trail.length,.1,.6,.05,d=>J("{n} 秒",{n:d.toFixed(2)}),d=>l({length:d})),Tr(J("我的疾影"),"trail",()=>i.trail,d=>{i={...i,trail:d},t(i)},n));return}const s=i.finish==="blue-gold",a=s?i.dualColors:i.colors,r=l=>{const c={...a,...l};Object.assign(a,c),i=s?{...i,dualColors:c}:{...i,colors:c},t(i)},o=l=>`hsl(${l} 100% 55%)`;e.append($e(J(s?"光效顏色 1":"光效顏色"),a.primary,0,360,1,l=>`${Math.round(l)}°`,l=>r({primary:l}),"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)")),s&&(e.append($e(J("光效顏色 2"),a.secondary,0,360,1,l=>`${Math.round(l)}°`,l=>r({secondary:l}),"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)")),e.append($e(J("透明度"),Math.round((a.opacity??1)*100),0,100,1,l=>`${Math.round(l)}%`,l=>r({opacity:l/100})))),e.append(at("p",{class:"note"},J("光只在液體流動時跑動，靜止時幾乎看不見。"),at("i",{class:"swatch",style:`background:${o(a.primary)}`})),s?Tr(J("我的雙色流光"),"dual",()=>i.dualColors,l=>{i={...i,dualColors:l},t(i)},n):Tr(J("我的單色流光"),"mono",()=>i.colors,l=>{i={...i,colors:l},t(i)},n))};return n(),e}function py(i,t,e,n){const s=at("section",{class:"group"});let a=null,r=!1;const o=u=>{i=u,t(u)},l=(u,m)=>{e=u,m&&(i=m),n(u,m)},c=u=>{if(r&&!a)return;const m={...i.zones};for(const{id:x}of an)(!r||x===a)&&(m[x]={...m[x],color:u,enabled:!0});o({...i,enabled:!0,zones:m})},d=()=>{const u=i.zones[an[0].id].color;return an.every(m=>i.zones[m.id].color.toLowerCase()===u.toLowerCase())?u:null},f=()=>{s.replaceChildren(at("h3",{},J("背景燈光"),un.unlocked?null:at("small",{class:"pro"},"PRO")),Kl(J("開啟背景燈光"),i.enabled,x=>{o({...i,enabled:x}),f()})),!un.unlocked&&i.enabled&&s.append(at("p",{class:"note preview"},J("預覽中：關閉設定後恢復。")),Cc(f,!0)),e&&n&&s.append(h());const u=[];r||u.push(at("p",{class:"note"},J("套用到全部光區：")),Ea(J("全部光區顏色"),d(),c,{redraw:f})),u.push($e(J("燈光總亮度"),i.brightness,0,100,1,x=>`${x}%`,x=>o({...i,brightness:x})));const m=at("details",{class:"more",open:r,ontoggle:x=>{const p=x.target.open;p!==r&&(r=p,f())}},at("summary",{},J("個別光區設定"),at("small",{},J("{n} 個已開啟",{n:an.filter(x=>i.zones[x.id].enabled).length}))));if(r&&(m.append(at("p",{class:"note"},a?J("正在調整：{zone}",{zone:zo(a)}):J("先點一個位置，再選它的顏色。")),dy((x,p)=>at("button",{type:"button",class:"zone","aria-pressed":String(a===x),onclick:()=>{a=x,f()}},at("i",{style:`background:${i.zones[x].color};opacity:${i.zones[x].enabled?1:.25}`}),p??zo(x)))),a)){const x=a,p=i.zones[x];m.append(Ea(J("{zone}顏色",{zone:zo(x)}),p.color,g=>o({...i,enabled:!0,zones:{...i.zones,[x]:{...i.zones[x],color:g,enabled:!0}}}),{redraw:f}),Kl(J("開啟此光區"),p.enabled,g=>{o({...i,zones:{...i.zones,[x]:{...i.zones[x],enabled:g}}}),f()}),$e(J("光區亮度"),p.brightness,0,100,1,g=>`${g}%`,g=>o({...i,zones:{...i.zones,[x]:{...i.zones[x],brightness:g}}})))}u.push(m),s.append(at("h4",{},J("背景底色")),...u),s.append(at("p",{class:"note"},J("燈光也會映在磁流體的邊緣。")),Tr(J("我的燈光組合"),"lights",()=>({lights:i,lighting:e??Dn()}),x=>{r=!1,a=null,e&&n?l(x.lighting,x.lights):o(x.lights),i=x.lights},f))},h=()=>{const u={...Dn(),...e},m=at("div",{class:"lighting"});return m.append(Xd(J("背景燈光模式"),[{id:"fixed",name:J("固定")},{id:"breathe",name:J("呼吸")},{id:"rhythm",name:J("節奏")}],u.mode,x=>{r=!1,l({...u,mode:x},{...i,enabled:!0}),f()})),u.mode==="breathe"&&m.append($e(J("呼吸週期"),u.period,2,12,.5,x=>J("{n} 秒／次",{n:x}),x=>l({...e,period:x})),$e(J("明暗幅度"),Math.round(u.depth*100),0,100,1,x=>`${x}%`,x=>l({...e,depth:x/100})),at("p",{class:"note"},J("背景底色緩慢呼吸，不跟隨節拍；週期越短，呼吸越快。"))),u.mode==="rhythm"&&m.append($e(J("敏感度"),u.sensitivity,.5,3,.1,x=>`${x.toFixed(1)}×`,x=>l({...e,sensitivity:x})),$e(J("明暗幅度"),Math.round(u.beatDepth*100),0,100,1,x=>`${x}%`,x=>l({...e,beatDepth:x/100})),at("p",{class:"note"},J("燈光跟著低頻（鼓、貝斯）一亮一暗，顏色沿用上面的燈光設定。播放 Demo、音樂檔案或開啟麥克風即可看到。"))),m};return f(),s}function Du(i,t,e="寵物模式只用單一底色，不開背景燈光，省電也更順。"){const n=at("section",{class:"group"}),s=[{name:"純白",color:"#FFFFFF"},...Hr.filter(r=>r.group==="柔和"),{name:"石墨",color:"#2B2E33"}],a=()=>{n.replaceChildren(at("h3",{},J("背景底色")),at("div",{class:"swatches"},at("button",{type:"button","aria-pressed":String(i===null),onclick:()=>{i=null,t(null),a()}},at("i",{style:"background:#e9e7e3"}),J("預設"))),Ea(J("背景底色"),i,r=>{i=r,t(r)},{presets:s,redraw:a}),at("p",{class:"note"},J(e)))};return a(),n}function my(i,t,e){const n=at("section",{class:"group"}),s=[{name:"琥珀橘",color:"#FF9A2E"},{name:"天青光",color:"#38D8FF"},...Hr.filter(r=>r.group==="鮮明")],a=()=>{n.replaceChildren(at("h3",{},J("眼睛顏色")),at("div",{class:"swatches"},at("button",{type:"button","aria-pressed":String(i===null),onclick:()=>{i=null,e(null),a()}},at("i",{style:`background:${t}`}),J("預設"))),Ea(J("眼睛顏色"),i,r=>{i=r,e(r)},{presets:s,redraw:a}),at("p",{class:"note"},J("點陣與圓環皆可自訂發光顏色。")))};return a(),n}function gy(i,t){const e=at("section",{class:"group"}),n=a=>{i={...i,...a},t(i)},s=()=>{e.replaceChildren(at("h3",{},J("陰影")),Kl(J("顯示陰影"),i.enabled,a=>{n({enabled:a}),s()})),i.enabled&&e.append(at("details",{class:"more"},at("summary",{},J("陰影細節"),at("small",{},J("透明度 {n}%",{n:Math.round(i.opacity*100)}))),at("label",{class:"row color"},at("span",{},J("陰影顏色")),at("input",{type:"color",value:i.color,"aria-label":J("陰影顏色"),oninput:a=>n({color:a.target.value})})),$e(J("陰影透明度"),Math.round(i.opacity*100),0,100,1,a=>`${a}%`,a=>n({opacity:a/100})),$e(J("陰影距離"),i.distance,0,80,1,a=>`${a}`,a=>n({distance:a})),$e(J("邊緣柔化"),i.softness,0,32,1,a=>`${a}`,a=>n({softness:a})),at("p",{class:"note"},J("距離越長，燈光越低、影子拉得越長；柔化 0 時輪廓清晰。"))))};return s(),e}const Ss=(i,t,e)=>i+(t-i)*e,Vr=i=>({firmness:Math.round(Ss(340,95,i)),damping:+Ss(17,7.5,i).toFixed(1),thickness:+Ss(.86,.5,i).toFixed(2),edge:+Ss(.62,1.05,i).toFixed(2),ripple:+Ss(1.1,2.4,i).toFixed(2),volume:+Ss(.25,.6,i).toFixed(2)}),Wr={fluid:.5,...Vr(.5),jolt:.7,gloss:.6,rim:1,meniscus:0,dropSize:200,elevation:Xl},ts="ferrokin-ii-params-v8";let Jl=!1;const wa=i=>{try{return JSON.parse(localStorage.getItem(i)??"null")}catch{return null}},es=(i,t)=>{const e=JSON.stringify(t);Rf(i,e);try{localStorage.setItem(i,e),Jl=!1}catch{Jl=!0}},xy=()=>({...Wr,...wa(ts)??{}}),qd={jelly:.15,standard:.5,fluid:.88},Yd="ferrokin-ii-user-v1",_y=()=>({preset:"smooth",mic:Sc,sync:0,scale:1,drift:!1,spin:!0,look:Tc(),lighting:Dn(),shadow:{...qi}}),vy=()=>({name:"ferrokin",variant:"original",eyes:"dots",eyeColor:null,sfx:!0,voice:!1,scale:1,look:Tc(),stats:{firstMet:Date.now(),pets:0,toys:0}}),Ql=i=>typeof i=="number"&&Number.isFinite(i)?Math.max(.6,Math.min(1.8,i)):1,My=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i)?i:null;function yy(){const i=wa(Yd),t=wa("ferrokin-ii-pet-v1"),e=(i?.mode??t?.mode)==="pet"?"pet":"music",n=["jelly","standard","fluid"].includes(i?.texture)?i.texture:"standard",s=["all","one","off"].includes(i?.repeat)?i.repeat:"all",a=i?.pet?.stats,r={firstMet:typeof a?.firstMet=="number"&&Number.isFinite(a.firstMet)?a.firstMet:Date.now(),pets:typeof a?.pets=="number"&&Number.isFinite(a.pets)?Math.max(0,Math.floor(a.pets)):0,toys:typeof a?.toys=="number"&&Number.isFinite(a.toys)?Math.max(0,Math.floor(a.toys)):0};return{version:1,mode:e,lang:["zh","en"].includes(i?.lang)?i.lang:"auto",tips:{music:!!i?.tips?.music,pet:!!i?.tips?.pet},fps:[30,60,90,120].includes(i?.fps)?i.fps:60,texture:n,keepAwake:i?.keepAwake!==!1,tilt:i?.tilt===!0,showClock:i?.showClock!==!1,showBreath:i?.showBreath!==!1,repeat:s,library:ly(i?.library),volume:typeof i?.volume=="number"?Math.max(0,Math.min(1,i.volume)):.65,music:{preset:i?.music?.preset==="spiky"?"spiky":"smooth",mic:Gr(i?.music?.mic),sync:typeof i?.music?.sync=="number"&&Number.isFinite(i.music.sync)?Math.max(-.1,Math.min(.3,i.music.sync)):0,scale:Ql(i?.music?.scale),drift:i?.music?.drift===!0,spin:i?.music?.spin!==!1,look:vu(i?.music?.look),lighting:Fd(i?.music?.lighting),shadow:DM(i?.music?.shadow)},pet:{name:typeof i?.pet?.name=="string"&&i.pet.name.trim()?i.pet.name.trim().slice(0,24):"ferrokin",variant:i?.pet?.variant==="spiky"?"spiky":"original",eyes:(i?.pet?.eyes??t?.eyes)==="ring"?"ring":"dots",eyeColor:My(i?.pet?.eyeColor),sfx:i?.pet?.sfx!==!1,voice:i?.pet?.voice===!0,scale:Ql(i?.pet?.scale),look:vu(i?.pet?.look),stats:r}}}const j=i=>document.getElementById(i),Ae=j("stage"),wt=new NM(Ae),Ct=new kv,Os=new jM,cn=new $M,nn=new ZM,$i=new KM,ga=new ey;let ne=xy(),P=yy();if(!wa(ts)){const i=qd[P.texture];ne={...ne,fluid:i,...Vr(i)}}const Ge=new Cd(zr[P.music.preset].settings);let Rt=new Ac(P.pet.variant);Os.onShake=()=>{P.mode==="pet"&&Rt.shake()};const $d="ferrokin-ii-pet-state-v1";let jl=-1;function Zd(i){const t=wa($d);if(!t||typeof t.energy!="number"||typeof t.at!="number")return;const e=Math.max(0,(Date.now()-t.at)/1e3);i.mind.energy=Math.max(0,Math.min(1,t.energy+e/600)),jl=+i.mind.energy.toFixed(3)}function Xr(i=!1){const t=+Rt.mind.energy.toFixed(3);!i&&t===jl||(jl=t,es($d,{energy:t,at:Date.now()}))}Zd(Rt);setInterval(()=>{P.mode==="pet"&&!document.hidden&&Xr()},5e3);const fe=()=>{es(Yd,P),j("saveState").textContent=J(Jl?"此瀏覽器無法保存設定；目前的調整仍會立即套用。":"設定會自動保存於此裝置")},Kd=()=>document.body.classList.toggle("dev",/(^|[?&#])dev\b/.test(location.search+location.hash));Kd();window.addEventListener("hashchange",Kd);const Jd=["fluid","firmness","damping","thickness","edge","ripple","volume","jolt","dropSize","gloss","rim","meniscus","elevation"],Sy=(i,t)=>i==="elevation"?`${t}°`:i==="dropSize"?`${Math.round(t)}%`:i==="firmness"?String(Math.round(t)):i==="meniscus"?t.toFixed(3):t.toFixed(2);function ns(){for(const i of Jd)j(i).value=String(ne[i]),j("o-"+i).textContent=Sy(i,ne[i]);wt.setLook({gloss:ne.gloss,rim:ne.rim,elevation:ne.elevation})}for(const i of Jd)j(i).addEventListener("input",t=>{const e=+t.target.value;ne={...ne,[i]:e},i==="fluid"&&(ne={...ne,...Vr(e)}),i==="elevation"&&wt.setElevation(e),ns(),es(ts,ne)});j("nudge").addEventListener("click",()=>{wt.body.nudge(.8,Math.random()*Math.PI*2),wt.body.excite(0,0,2.2,.7)});j("resetView").addEventListener("click",()=>{ne={...ne,elevation:Wr.elevation},wt.resetView(),ns(),es(ts,ne)});j("resetParams").addEventListener("click",()=>{ne={...Wr},wt.setElevation(ne.elevation),ns(),es(ts,ne)});const Qd=j("panel");j("panelToggle").addEventListener("click",()=>{const i=Qd.classList.toggle("collapsed");j("panelToggle").setAttribute("aria-expanded",String(!i))});window.innerWidth<640&&Qd.classList.add("collapsed");const by=()=>{j("preset").textContent=`Motion preset · ${zr[P.music.preset].source}（V52 原值）`};function Pc(){const i=P.pet.name.trim();j("brandTitle").textContent=P.mode==="pet"&&i&&i.toLowerCase()!=="ferrokin"?i:"Ferrokin"}function tc(){const i=Math.max(1,Math.floor((Date.now()-P.pet.stats.firstMet)/864e5)+1);j("petStats").textContent=J("相伴第 {days} 天 · 摸頭 {pets} 次 · 玩磁珠 {toys} 次",{days:i,pets:P.pet.stats.pets,toys:P.pet.stats.toys})}function jd(){const i=new Date,t=e=>String(e).padStart(2,"0");j("deskClock").textContent=`${t(i.getHours())}:${t(i.getMinutes())}`}jd();setInterval(jd,1e4);async function qr(i){P.mode==="pet"&&i!=="pet"&&(Xr(!0),nn.clear(),wt.setToy(!1),j("tossToy").classList.remove("active"),$i.stop()),P={...P,mode:i},fe(),document.body.classList.toggle("mode-pet",i==="pet"),wt.setDrift(i==="music"&&P.music.drift),j("modeMusic").setAttribute("aria-selected",String(i==="music")),j("modePet").setAttribute("aria-selected",String(i==="pet")),i!=="pet"&&zc(),wt.setDistance(zs[i]),Pc(),Ic(),P.tips[i]||Lc(i),i==="pet"&&Ct.kind&&!Ct.paused&&(await Ct.setPaused(!0),j("play").textContent="▶"),i==="pet"&&P.pet.voice&&!$i.active&&$i.start()}j("modeMusic").addEventListener("click",()=>qr("music"));j("modePet").addEventListener("click",()=>qr("pet"));function tf(){iy(ny(P.lang)),ay(),ic=""}for(const i of document.querySelectorAll("#langChoice button"))i.addEventListener("click",()=>{P={...P,lang:i.dataset.lang},fe(),tf(),Te(),Qe(Gc),fe()});const Ey={music:{title:"音樂模式",items:[["選音源","播放 Demo、匯入音檔，或打開麥克風聽身邊的音樂。"],["匯入音檔","只能選「檔案」App 裡的音檔；Apple Music 的歌曲有版權保護，無法匯入。"],["轉視角","在畫面上拖曳。"],["調整大小","雙指捏合。"],["設定","右上角：外觀、背景燈光、陰影、畫面更新率。"]]},pet:{title:"寵物模式",items:[["帶著走","按住牠拖曳，牠會跟著你的手指走。"],["摸頭","在牠身上慢慢來回滑四下，牠會冒出愛心眼。"],["甩暈牠","按住牠快速來回甩，牠會頭暈眼花。"],["逗牠開心","按住牠約半秒再放開。"],["嚇牠一跳","很快地連點牠三下。"],["叫牠過來","在任何地方點兩下。"],["盯著再衝","長按空白處，牠會盯著看一秒，再衝過去。"],["轉視角、調大小","拖曳空白處轉視角，雙指捏合調整大小。"],["休息","玩累了會自己去睡覺充電。睡著時點一下會偷看，點兩下會嚇醒。"]]}};function Lc(i){const t=Ey[i];j("tipsTitle").textContent=J(t.title),j("tipsList").replaceChildren(...t.items.map(([e,n])=>{const s=document.createElement("li"),a=document.createElement("strong");return a.textContent=J(e),s.append(a,J(n)),s})),j("tips").hidden=!1,j("tipsOk").focus(),P={...P,tips:{...P.tips,[i]:!0}},fe()}j("tipsOk").addEventListener("click",()=>{j("tips").hidden=!0});j("petHelp").addEventListener("click",()=>Lc("pet"));j("replayTips").addEventListener("click",()=>{Ia(),Lc(P.mode)});const Tn=j("settings");let ec="music";function Dc(i){ec=i,j("scopeMusic").setAttribute("aria-pressed",String(i==="music")),j("scopePet").setAttribute("aria-pressed",String(i==="pet")),Tn.querySelector(".scope-music").hidden=i!=="music",Tn.querySelector(".scope-pet").hidden=i!=="pet",Yr(!1)}function Te(){for(const t of document.querySelectorAll('input[name="preset"]'))t.checked=t.value===P.music.preset;for(const t of document.querySelectorAll('input[name="eyeStyle"]'))t.checked=t.value===P.pet.eyes;for(const t of document.querySelectorAll('input[name="petVariant"]'))t.checked=t.value===P.pet.variant;Rt.variant!==P.pet.variant&&(Xr(!0),Rt=new Ac(P.pet.variant),Zd(Rt)),j("mic").value=String(P.music.mic),j("o-mic").textContent=`${P.music.mic.toFixed(1)}×`,j("sync").value=String(P.music.sync),j("drift").checked=P.music.drift,j("spin").checked=P.music.spin,wt.setDrift(P.mode==="music"&&P.music.drift),j("o-sync").textContent=J("{n} 秒",{n:(P.music.sync>0?"+":"")+P.music.sync.toFixed(2)}),Ct.setSyncOffset(P.music.sync);const i=j("name");document.activeElement!==i&&(i.value=P.pet.name),Pc(),tc(),j("vol").value=String(P.volume),wt.eyes.setStyle(P.pet.eyes,P.pet.eyeColor),j("petSfx").checked=P.pet.sfx,cn.enabled=P.pet.sfx,cn.volume=P.volume,j("petVoice").checked=P.pet.voice&&$i.active,Ct.setMicSensitivity(P.music.mic),Ct.setVolume(P.volume),Ct.setRepeat(P.repeat),ef(),Ge.setPreset(zr[P.music.preset].settings),by(),Ic(),Fc(),j("keepAwake").checked=P.keepAwake,QM(P.keepAwake),j("tiltSensor").checked=P.tilt&&Os.enabled,j("showClock").checked=P.showClock,document.body.classList.toggle("show-clock",P.showClock),j("showBreath").checked=P.showBreath;for(const t of document.querySelectorAll("#textureChoice button"))t.setAttribute("aria-pressed",String(t.dataset.texture===P.texture));for(const t of document.querySelectorAll("#langChoice button"))t.setAttribute("aria-pressed",String(t.dataset.lang===P.lang));for(const t of document.querySelectorAll("#fpsChoice button"))t.setAttribute("aria-pressed",String(Number(t.dataset.fps)===P.fps))}function ef(){const i=j("repeatMode");i.textContent=P.repeat==="one"?"↻1":P.repeat==="all"?"↻":"→",i.setAttribute("aria-pressed",String(P.repeat!=="off")),i.title=J(P.repeat==="one"?"循環：單曲":P.repeat==="all"?"循環：列表":"循環：關閉")}for(const i of document.querySelectorAll("#fpsChoice button"))i.addEventListener("click",()=>{P={...P,fps:Number(i.dataset.fps)},fe(),Te()});for(const i of document.querySelectorAll("#textureChoice button"))i.addEventListener("click",()=>{const t=i.dataset.texture,e=qd[t];P={...P,texture:t},ne={...ne,fluid:e,...Vr(e)},ns(),es(ts,ne),fe(),Te()});j("keepAwake").addEventListener("change",i=>{P={...P,keepAwake:i.target.checked},fe(),Te()});j("tiltSensor").addEventListener("change",async i=>{const t=i.target,e=await Os.setEnabled(t.checked);if(t.checked&&!e){t.checked=!1,j("saveState").textContent=J("無法啟用傾斜感應：請允許動作與方向權限");return}P={...P,tilt:e},fe(),Te()});j("showClock").addEventListener("change",i=>{P={...P,showClock:i.target.checked},fe(),Te()});j("showBreath").addEventListener("change",i=>{P={...P,showBreath:i.target.checked},fe(),Te()});j("petSfx").addEventListener("change",i=>{P={...P,pet:{...P.pet,sfx:i.target.checked}},fe(),Te()});j("petVoice").addEventListener("change",async i=>{const t=i.target;if(t.checked){if(Xs("play-and-record"),!await $i.start()){t.checked=!1,j("saveState").textContent=J("無法使用麥克風：請允許麥克風權限後再試一次");return}}else $i.stop();P={...P,pet:{...P.pet,voice:t.checked}},fe(),Te()});j("tossToy").addEventListener("click",()=>{if(P.mode!=="pet")return;const i=Ae.clientWidth||800,t=Ae.clientHeight||600,e=zs.pet*Math.tan(bi.degToRad(wt.camera.fov/2)),n=i/t;nn.toss(Rt.x,Rt.z,Math.max(1.4,e*n*.72),Math.max(1.2,e*.68)),j("tossToy").classList.add("active"),Rt.summon(nn.x,nn.z,"call"),cn.play("touch"),Gn("touch")});j("snapBtn").addEventListener("click",async()=>{await ty(Ae,()=>wt.render())&&(j("saveState").textContent=J("已儲存截圖。"))});const Ta=j("recBtn");ga.onTick=i=>{Ta.textContent=`● ${i}s`};ga.onDone=i=>{Ta.classList.remove("recording"),Ta.textContent=J("錄影"),i&&(j("saveState").textContent=J("已儲存短片。"))};Ta.addEventListener("click",()=>{if(ga.recording){ga.stop();return}if(!ga.start(Ae,10)){j("saveState").textContent=J("此瀏覽器不支援錄影功能。");return}Ta.classList.add("recording")});j("resetViewUser").addEventListener("click",()=>{ne={...ne,elevation:Wr.elevation},wt.resetView(),Bc(1),ns(),es(ts,ne),fe(),j("saveState").textContent=J("已重設視角與大小。")});function Ic(){const i=P.mode==="music",t=i?P.music.look:P.pet.look;wt.setFinish(i?t:{...t,lights:{...t.lights,enabled:!1}});const e=new qt(t.backdrop??(t.finish==="black"||t.finish==="matte"?"#e9e7e3":"#f2f4f6")),n=i&&t.lights.enabled&&t.lights.brightness>0&&Object.values(t.lights.zones).some(s=>s.enabled&&s.brightness>0);document.body.classList.toggle("dark",!n&&.2126*e.r+.7152*e.g+.0722*e.b<.18),wt.backdrop.setMotion(i?P.music.lighting:null),wt.setShadow(i?P.music.shadow:qi)}let Aa=0;const _i=()=>{Ic(),is(),clearTimeout(Aa),Aa=window.setTimeout(fe,250)},ua=i=>!!wc.find(t=>t.id===i.finish)?.paid,wy=()=>!un.unlocked&&(ua(P.mode==="music"?P.music.look:P.pet.look)||P.mode==="music"&&P.music.look.lights.enabled);function Uc(){if(un.unlocked)return;const i=P.music.look.lights.enabled;!ua(P.music.look)&&!ua(P.pet.look)&&!i||(P={...P,music:{...P.music,look:{...P.music.look,finish:ua(P.music.look)?"black":P.music.look.finish,lights:{...P.music.look.lights,enabled:!1}}},pet:{...P.pet,look:{...P.pet.look,finish:ua(P.pet.look)?"black":P.pet.look.finish}}},fe(),Te())}un.onChange(()=>{Tn.hidden?Uc():(Fc(),is())});const Ty=.3,Ay=()=>matchMedia("(orientation: landscape) and (max-height: 520px)").matches;function Nc(){if(Tn.hidden){wt.setRegion(null);return}const i=Ae.getBoundingClientRect(),t=Tn.getBoundingClientRect(),e=Math.round(i.height*Ty);let n=0,s,a,r;if(Ay()){const o=j("previewBar");s=Math.round(j("safeTop").getBoundingClientRect().top)+8,a=Math.max(200,Math.round(t.left-i.left-12)),r=(o.hidden?Math.round(i.height)-16:Math.round(o.getBoundingClientRect().top)-8)-s}else if(window.innerWidth<=640){s=Math.round(j("safeTop").getBoundingClientRect().top),a=Math.round(i.width);const o=j("previewBar");r=(o.hidden?e:Math.round(o.getBoundingClientRect().top)-8)-s}else s=Math.round(Math.max(document.querySelector(".modes").getBoundingClientRect().bottom,document.querySelector(".title .logo").getBoundingClientRect().bottom))+8,a=Math.max(200,Math.round(t.left-i.left-12)),r=e-s;r=Math.max(60,r),wt.setRegion({x:n,y:s,w:a,h:r,zoom:Math.min(1,r/(i.height*.33))})}function Ry(){Od(!0),Tn.hidden=!1,document.body.classList.add("previewing"),Dc(P.mode),is(),j("closeSettings").focus()}function Ia(){Od(!1),Tn.hidden=!0,document.body.classList.remove("previewing"),Uc(),is(),j("openSettings").focus()}function is(){const i=j("previewBar"),t=!Tn.hidden,e=t&&wy();Fy(e),i.hidden=!t,Cy(t,e),Nc()}function Cy(i,t){if(!i)return;if(j("previewHint").textContent=J("點畫面空白處關閉設定"),j("previewHint").hidden=t,j("previewBuy").hidden=!t,j("previewText").hidden=!t,!t){j("previewDemo").hidden=!0;return}j("previewText").textContent=J("PRO 預覽中・只能用 Demo・關閉設定後恢復"),j("previewBuy").textContent=J("解鎖 {price}",{price:un.price});const e=j("previewDemo");e.textContent=J("▶ 用 Demo 預覽"),e.hidden=P.mode!=="music"||!!Ct.kind&&!Ct.paused}j("previewBuy").addEventListener("click",()=>{Gu()});j("previewDemo").addEventListener("click",async()=>{Xs("playback"),await Ct.demo(),Qe(Ct.label),is()});function Py(i){P={...P,music:{...P.music,preset:i.preset,look:structuredClone(i.look),lighting:structuredClone(i.lighting),shadow:structuredClone(i.shadow)}},fe(),Te(),is(),j("saveState").textContent=J("已套用主題：{name}",{name:J(i.name)})}function Fc(){j("proCard").replaceChildren(Cc(Fc)),hy(P.library,i=>{P={...P,library:i},clearTimeout(Aa),Aa=window.setTimeout(fe,250)}),j("musicLook").replaceChildren(fy(Py),Lu(P.music.look,i=>{P={...P,music:{...P.music,look:i}},_i()}),Du(P.music.look.backdrop,i=>{P={...P,music:{...P.music,look:{...P.music.look,backdrop:i}}},_i()},"開了背景燈光時，這是燈光底下的底色。"),py(P.music.look.lights,i=>{P={...P,music:{...P.music,look:{...P.music.look,lights:i}}},_i()},P.music.lighting,(i,t)=>{P={...P,music:{...P.music,lighting:i,look:t?{...P.music.look,lights:t}:P.music.look}},_i()}),gy(P.music.shadow,i=>{P={...P,music:{...P.music,shadow:i}},_i()})),j("petLook").replaceChildren(my(P.pet.eyeColor,Vl[P.pet.eyes],i=>{P={...P,pet:{...P.pet,eyeColor:i}},wt.eyes.setStyle(P.pet.eyes,i),_i()}),Lu(P.pet.look,i=>{P={...P,pet:{...P.pet,look:i}},_i()}),Du(P.pet.look.backdrop,i=>{P={...P,pet:{...P.pet,look:{...P.pet.look,backdrop:i}}},_i()}))}j("openSettings").addEventListener("click",Ry);j("closeSettings").addEventListener("click",Ia);j("scopeMusic").addEventListener("click",()=>Dc("music"));j("scopePet").addEventListener("click",()=>Dc("pet"));for(const i of document.querySelectorAll('input[name="preset"]'))i.addEventListener("change",()=>{P={...P,music:{...P.music,preset:i.value}},fe(),Te()});for(const i of document.querySelectorAll('input[name="petVariant"]'))i.addEventListener("change",()=>{P={...P,pet:{...P.pet,variant:i.value}},fe(),Te()});for(const i of document.querySelectorAll('input[name="eyeStyle"]'))i.addEventListener("change",()=>{P={...P,pet:{...P.pet,eyes:i.value}},fe(),Te()});for(const i of["drift","spin"])j(i).addEventListener("change",t=>{P={...P,music:{...P.music,[i]:t.target.checked}},fe(),Te()});j("sync").addEventListener("input",i=>{P={...P,music:{...P.music,sync:Math.max(-.1,Math.min(.3,+i.target.value||0))}},fe(),Te()});j("syncHelp").addEventListener("click",()=>{const i=j("syncNote");i.hidden=!i.hidden,j("syncHelp").setAttribute("aria-expanded",String(!i.hidden))});j("mic").addEventListener("input",i=>{P={...P,music:{...P.music,mic:Gr(+i.target.value)}},fe(),Te()});j("name").addEventListener("input",i=>{const t=i.target.value.slice(0,24);P={...P,pet:{...P.pet,name:t.trim()||"ferrokin"}},Pc(),fe()});j("name").addEventListener("blur",()=>Te());const nf=Tn.querySelector(".confirm"),Ly=j("resetAllConfirm");function Yr(i){nf.hidden=!i,j("resetScope").hidden=i,i&&Oc(!1)}function Oc(i){Ly.hidden=!i,j("resetAll").hidden=i,i&&(nf.hidden=!0,j("resetScope").hidden=!1)}j("resetScope").addEventListener("click",()=>Yr(!0));j("resetNo").addEventListener("click",()=>Yr(!1));j("resetYes").addEventListener("click",()=>{P=ec==="music"?{...P,music:_y()}:{...P,pet:vy()},fe(),Te(),Yr(!1),j("saveState").textContent=J("已還原 {scope} 的預設設定。",{scope:J(ec==="music"?"音樂":"寵物")})});j("resetAll").addEventListener("click",()=>Oc(!0));j("resetAllNo").addEventListener("click",()=>Oc(!1));j("resetAllYes").addEventListener("click",async()=>{clearTimeout(Aa),clearTimeout(nc),await Af(),location.reload()});async function Dy(){document.body.classList.add("immersive");try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"})}catch{}}function sf(){document.body.classList.remove("immersive"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}j("fullscreen").addEventListener("click",Dy);j("exitFullscreen").addEventListener("click",sf);document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||document.body.classList.remove("immersive")});document.addEventListener("keydown",i=>{i.key==="Escape"&&(document.body.classList.contains("immersive")?sf():Tn.hidden||Ia())});const kc=()=>P.mode==="pet"?P.pet.scale:P.music.scale;function Bc(i){const t=Ql(i);P=P.mode==="pet"?{...P,pet:{...P.pet,scale:t}}:{...P,music:{...P.music,scale:t}}}let nc=0;const Ra=()=>{clearTimeout(nc),nc=window.setTimeout(fe,300)},wn=new Map;let Ds=null,Ua=!1;const af=()=>{const[i,t]=[...wn.values()];return i&&t?Math.hypot(i.x-t.x,i.y-t.y):0};Ae.addEventListener("pointerdown",i=>{wn.set(i.pointerId,{x:i.clientX,y:i.clientY}),wn.size===2&&(Ds={distance:af(),scale:kc()},Ua=!0,wt.controls.enabled=!1)});Ae.addEventListener("pointermove",i=>{wn.has(i.pointerId)&&wn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ds&&wn.size===2&&Ds.distance>0&&(Bc(Ds.scale*af()/Ds.distance),Ra())});const rf=i=>{wn.delete(i.pointerId),wn.size<2&&(Ds=null),wn.size===0&&setTimeout(()=>{Ua=!1,wt.controls.enabled=!0},0)};Ae.addEventListener("pointerup",rf);Ae.addEventListener("pointercancel",rf);Ae.addEventListener("wheel",i=>{i.preventDefault(),Bc(kc()*Math.exp(-i.deltaY*.0015)),Ra()},{passive:!1});const Nr=new pm,Iu=new Hn(new B(0,1,0),0),Go=new B,of=i=>wt.toNdc(i.clientX,i.clientY,new Ut);function $r(i,t=0){return Nr.setFromCamera(of(i),wt.camera),Iu.constant=-t,Nr.ray.intersectPlane(Iu,Go)?{x:Go.x,z:Go.z}:null}let zi=null;Ae.addEventListener("pointerdown",i=>{zi={x:i.clientX,y:i.clientY,t:performance.now()}});Ae.addEventListener("pointerup",i=>{if(!zi||Ua||P.mode==="pet"){zi=null;return}const t=Math.hypot(i.clientX-zi.x,i.clientY-zi.y),e=performance.now()-zi.t<350;if(zi=null,t>6||!e)return;Nr.setFromCamera(of(i),wt.camera);const n=Nr.intersectObject(wt.body.mesh)[0];if(!n&&!Tn.hidden){Ia();return}const s=$r(i);n?(wt.body.excite(n.point.x,n.point.z,-3.2,.42),wt.body.nudge(.35,Math.atan2(-n.point.z,-n.point.x))):s&&Math.hypot(s.x,s.z)<3&&wt.body.excite(s.x*.5,s.z*.5,1.2,.5)});const lf=i=>$r(i,wt.body.height*.45);let ai=null,ni=null,Mi=null;const Iy=Ae.parentElement;let bn=null;function Zr(){bn&&(bn.timers.forEach(clearTimeout),bn.watching&&Rt.unwatch(),bn=null)}function Uy(i){const t=$r(i);if(!t)return;const e={id:i.pointerId,x:i.clientX,y:i.clientY,timers:[],watching:!1};bn=e,e.timers.push(window.setTimeout(()=>{e.watching=!0,wt.controls.enabled=!1,Rt.watch(t.x,t.z),Gn("touch")},me.holdNotice*1e3),window.setTimeout(()=>{e.watching=!1,Rt.summon(t.x,t.z,"hold")},(me.holdNotice+me.holdStare)*1e3))}Iy.addEventListener("pointerdown",i=>{if(i.target!==Ae||P.mode!=="pet"||i.button!==0)return;if(Zr(),wn.size>=1&&ai!==null){Rt.release(!0),ai=null,ni=Mi=null,wt.controls.enabled=!1;return}ni={x:i.clientX,y:i.clientY,t:i.timeStamp};const t=lf(i);if(t&&Rt.hit(t.x,t.z)){ai=i.pointerId,wt.controls.enabled=!1,Rt.touch(t.x,t.z,i.timeStamp/1e3),Gn("touch"),cn.play("touch");const e={x:t.x-Rt.x,z:t.z-Rt.z};wt.body.excite(e.x,e.z,-1.6,.4)}else wn.size===0&&Uy(i)},{capture:!0});Ae.addEventListener("pointermove",i=>{if(P.mode!=="pet")return;if(bn&&bn.id===i.pointerId&&Math.hypot(i.clientX-bn.x,i.clientY-bn.y)>me.holdSlop){const e=bn.watching;Zr(),e&&!Ua&&ai===null&&(wt.controls.enabled=!0)}ni&&Math.hypot(i.clientX-ni.x,i.clientY-ni.y)>14&&(ni=Mi=null);const t=lf(i);t&&(ai===i.pointerId?Rt.touch(t.x,t.z,i.timeStamp/1e3):!wn.size&&i.pointerType==="mouse"&&Rt.hit(t.x,t.z)&&Rt.hover(t.x,t.z))});function cf(i,t=!1){if(P.mode!=="pet")return;bn&&bn.id===i.pointerId&&Zr();const e=ai===i.pointerId;e&&(Rt.release(t),ai=null);const n=ni;if(ni=null,t||Ua||e||!n||i.timeStamp-n.t>300||Math.hypot(i.clientX-n.x,i.clientY-n.y)>14){Mi=null;return}if(!Tn.hidden){Mi=null,Ia();return}const s=Mi;if(s&&i.timeStamp-s.t<=380&&Math.hypot(i.clientX-s.x,i.clientY-s.y)<=48){Mi=null;const a=$r(i);a&&Rt.summon(a.x,a.z)}else Mi={x:i.clientX,y:i.clientY,t:i.timeStamp}}Ae.addEventListener("pointerup",i=>cf(i));Ae.addEventListener("pointercancel",i=>cf(i,!0));const zc=()=>{Zr(),ai!==null&&(Rt.release(!0),ai=null),ni=Mi=null};window.addEventListener("blur",zc);const Ca=j("play"),Pa=j("seek"),hf=j("back10"),uf=j("stop"),df=j("prevTrack"),ff=j("nextTrack"),Ny=j("repeatMode");let Gc="選擇音源開始";function Qe(i){Gc=i;const t=Ct.demoSong;j("source").textContent=i==="Demo"&&Ct.kind==="demo"?`Demo ${t.index+1}/${t.total} · ${J(t.name)}${t.bpm?` · ${t.bpm} BPM`:""}`:J(i);const e=Ct.kind!=="mic"&&!!Ct.kind,n=Ct.kind==="demo"||Ct.kind==="file"&&Ct.playlistInfo.total>1;Ca.disabled=!Ct.kind,uf.disabled=!Ct.kind,Pa.disabled=!e,hf.disabled=!e,df.disabled=!n,ff.disabled=!n,Ca.textContent=Ct.paused?"▶":"❚❚",j("micSource").setAttribute("aria-pressed",String(Ct.kind==="mic")),mf.forEach((s,a)=>{s.setAttribute("aria-pressed",String(Ct.kind==="demo"&&t.index===a)),s.setAttribute("aria-label",`Demo ${a+1} · ${J(Fe[a].name)}`)})}function Fy(i){document.body.classList.toggle("demo-only",i),i&&(Ct.kind==="file"||Ct.kind==="mic")&&(Ct.stop(),Qe("PRO 預覽只能搭配 Demo"))}const pf=()=>document.body.classList.contains("demo-only");j("demo").addEventListener("click",async()=>{Xs("playback"),await Ct.demo(),Qe(Ct.label)});const mf=Fe.map((i,t)=>{const e=document.createElement("button");return e.type="button",e.textContent=String(t+1),e.addEventListener("click",async()=>{Xs("playback"),await Ct.demo(t),Qe(Ct.label)}),e});j("demoSongs").append(...mf);j("file").addEventListener("change",async i=>{const t=Array.from(i.target.files??[]);if(t.length){if(pf()){i.target.value="",Qe("PRO 預覽只能搭配 Demo");return}Xs("playback");try{await Ct.files(t),Qe(Ct.label)}catch{Qe("無法播放此檔案：請選「檔案」App 裡未加密的音檔")}i.target.value=""}});j("micSource").addEventListener("click",async()=>{if(pf()){Qe("PRO 預覽只能搭配 Demo");return}Xs("play-and-record");try{await Ct.microphone(),Qe(Ct.label)}catch{Qe("無法使用麥克風：請允許麥克風權限後再試一次")}});Ca.addEventListener("click",async()=>{await Ct.setPaused(!Ct.paused),Ca.textContent=Ct.paused?"▶":"❚❚"});df.addEventListener("click",async()=>{await Ct.prevTrack(),Qe(Ct.label)});ff.addEventListener("click",async()=>{await Ct.nextTrack(),Qe(Ct.label)});Ny.addEventListener("click",()=>{const i=["all","one","off"];P={...P,repeat:i[(i.indexOf(P.repeat)+1)%i.length]},Ct.setRepeat(P.repeat),ef(),fe()});hf.addEventListener("click",()=>Ct.seek(Ct.playback.position-10));uf.addEventListener("click",()=>{Ct.stop(),Qe("選擇音源開始")});j("vol").addEventListener("input",i=>{P={...P,volume:+i.target.value},Ct.setVolume(P.volume),cn.volume=P.volume,Ra()});Ct.onTrack=()=>Qe(Ct.label||"Demo");Ct.onEnded=()=>{Ca.textContent="▶",Ct.paused=!0,is()};let Hc=!1;Pa.addEventListener("input",()=>{Hc=!0});Pa.addEventListener("change",()=>{Ct.seek(+Pa.value*Ct.playback.duration),Hc=!1});const Oy=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,ky=j("fpsNow"),By=j("motion"),zy=j("energy"),Gy=j("fps"),Hy=j("time");let Ts=0,mr=0,gr=0,Ho=0,qn=0,Vo=0;const Vy=new Float32Array(160);function Wy(){const i=Ae.clientWidth||800,t=Ae.clientHeight||600,e=zs.pet*Math.tan(bi.degToRad(wt.camera.fov/2));Rt.setView(t/(2*e),i,t*1.2),Rt.setScale(P.pet.scale)}const Xy=new GM;let sa="",Uu=!1,xr=0;function Vc(i,t){if(Os.step(i),P.mode==="pet"){Wy();const r=$i.step(i);r&&Rt.reactSound(r);const o=Ae.clientWidth||800,l=Ae.clientHeight||600,c=zs.pet*Math.tan(bi.degToRad(wt.camera.fov/2));nn.step(i,Rt.x,Rt.z,Rt.radius,Math.max(1.4,c*(o/l)*.72),Math.max(1.2,c*.68)),wt.setToy(nn.active,nn.x,nn.z),j("tossToy").classList.toggle("active",nn.active),nn.caught?(Rt.celebrateToy(),Gn("happy"),cn.play("love"),P={...P,pet:{...P.pet,stats:{...P.pet.stats,toys:P.pet.stats.toys+1}}},tc(),Ra(),xr=.9):nn.active&&(xr-=i,xr<=0&&!Rt.mind.summoning&&Math.hypot(nn.x-Rt.x,nn.z-Rt.z)>Rt.radius*1.1&&(Rt.summon(nn.x,nn.z,"call"),xr=1.2));const d=Rt.step(i);Rt.mind.state!==sa&&(sa=Rt.mind.state,sa==="Recoil"?(Gn("shock"),cn.play("shock")):sa==="Happy Bounce"?(Gn("happy"),cn.play("happy")):sa==="Wake Up"&&(Gn("wake"),cn.play("wake")));const f=Rt.mind.peek>.1;f&&!Uu&&cn.play("peek"),Uu=f,Rt.reaction==="dizzy"?(Gn("shock"),cn.play("dizzy")):Rt.reaction==="love"?(Gn("happy"),cn.play("love"),P={...P,pet:{...P.pet,stats:{...P.pet.stats,pets:P.pet.stats.pets+1}}},tc(),Ra()):Rt.reaction==="purr"?cn.play("purr"):Rt.reaction==="arrive"&&(Gn("touch"),cn.play("arrive")),wt.setSurfaceEnergy(Rt.mind.pose.excitement),wt.neon.update(i,Rt.raw),wt.neon.frame(Rt.outline,{x:d.x,z:d.z},Rt.scale),wt.backdrop.update(i,null),wt.update(i,Rt.radii,Rt.scale,Rt.drops(),{...ne,thickness:ne.thickness*Rt.lift},d,Os);return}wt.setToy(!1);const e=Ct.kind==="demo"?Fe[Ct.demoTrack].tempo??1:1;Ge.tempo+=(e-Ge.tempo)*(1-Math.exp(-i*1.5)),Ge.step(i,t),P.music.spin&&(En=(En+i*qy)%Wc),Qy();const n=t?Xy.read(t.spectrum,t.wave,t.sampleRate,i):null;wt.backdrop.update(i,{volume:n?.energy??0,bass:n?.bass??0,mid:n?.voice??0,treble:n?.air??0}),wt.setSurfaceEnergy(Ge.mixEnergy);const s=Ge.objectScale*kc(),a=Yy(Ge.points);wt.neon.update(i,a),wt.neon.frame(a,{x:0,z:0},s),wt.update(i,$y(Ge.radii(Vy)),s,Zy(Ge.drops()),ne,null,Os)}const Wc=Math.PI*2,qy=Wc/150;let En=0;const Nu=Array.from({length:hn},()=>({x:0,y:0})),Fu=new Float32Array(hn);function Yy(i){if(!En)return i;const t=Math.cos(En),e=Math.sin(En);for(let n=0;n<i.length;n++){const s=i[n],a=Nu[n];a.x=s.x*t-s.y*e,a.y=s.x*e+s.y*t}return Nu}function $y(i){if(!En)return i;const t=i.length,e=En/Wc*t;for(let n=0;n<t;n++){const s=n-e,a=Math.floor(s),r=s-a,o=i[(a%t+t)%t],l=i[((a+1)%t+t)%t];Fu[n]=o+(l-o)*r}return Fu}function Zy(i){if(!En)return i;const t=Math.cos(En),e=Math.sin(En);return i.map(n=>({...n,x:n.x*t-n.y*e,y:n.x*e+n.y*t,angle:n.angle+En}))}const Ou=j("petStatus"),Ky=j("petHint"),Wo=j("breathGuide");let ic="";function gf(){const i=Rt.status,t=`${i.label}|${i.energy}|${i.charging}`;t!==ic&&(ic=t,Ou.textContent=J(i.label),Ou.parentElement.classList.toggle("charging",i.charging),Ky.textContent=J(i.charging?"休息充電中，雙擊想讓我過去的位置。":"雙擊任意位置叫我過去，也可以拖動我。"))}function Jy(i){const t=P.mode==="music"&&P.showBreath&&Ct.kind==="demo"&&!Ct.paused?Fe[Ct.demoTrack].breathCycle:void 0;if(!t){Wo.hidden=!0;return}const[e,n,s]=t,a=e+n+s,r=(i%a+a)%a,o=r<e?J("吸氣"):r<e+n?J("屏息"):J("吐氣"),l=Math.ceil(r<e?e-r:r<e+n?e+n-r:a-r);Wo.textContent=`${o} · ${l}s`,Wo.hidden=!1}function Xc(i){if(qn=requestAnimationFrame(Xc),Ts&&i-Ts<1e3/P.fps*.9)return;const t=Ts?(i-Ts)/1e3:1/60;Ts=i;const e=performance.now();if(wt.resize()&&Nc(),Vc(t,Ct.read()),wt.render(),Vo+=performance.now()-e,mr++,gr+=t,Ho+=t,gr>=.5){const n=Math.round(mr/gr);Gy.textContent=String(n),ky.textContent=J("目前約 {n} fps · 每幀運算 {ms} ms",{n,ms:(Vo/Math.max(1,mr)).toFixed(1)}),mr=0,gr=0,Vo=0}if(Ho>=.05){Ho=0,By.textContent=P.mode==="pet"?Rt.mind.state:Ge.activeMotion??"Idle",P.mode==="pet"&&gf(),zy.style.width=`${Math.round(Ge.mixEnergy*100)}%`;const n=Ct.playback;n.duration&&!Hc&&(Pa.value=String(n.position/n.duration)),Hy.textContent=Ct.kind==="mic"?"LIVE":Oy(n.position),Jy(n.position)}}const xf=()=>{wt.resize(),Nc(),_f()};function _f(){const i=document.querySelector(".transport");if(!i)return;const t=i.getBoundingClientRect().height;t&&document.documentElement.style.setProperty("--transport-h",`${Math.round(t)}px`)}new ResizeObserver(_f).observe(document.querySelector(".transport"));window.addEventListener("resize",xf);document.addEventListener("contextmenu",i=>{i.target instanceof HTMLInputElement&&i.target.type==="text"||i.preventDefault()});document.addEventListener("visibilitychange",()=>{document.hidden?(Xr(!0),zc(),cancelAnimationFrame(qn),qn=0):qn||(Ts=0,qn=requestAnimationFrame(Xc))});tf();Uc();ns();Te();Qe(Gc);xf();wt.setElevation(ne.elevation);qr(P.mode);qn=requestAnimationFrame(Xc);function Qy(){if(Ge.accent>0&&ne.jolt>0){const i=Ge.accentDirection+En,t=wt.body.meanRadius*.55;wt.body.nudge(Ge.accent*.45*ne.jolt,i),wt.body.excite(Math.cos(i)*t,Math.sin(i)*t,Ge.accent*1.8*ne.jolt,.5)}}function jy(i,t=0,e){cancelAnimationFrame(qn),qn=0;const n=e??Dd(new OfflineAudioContext(1,1,22050)).getChannelData(0),s=22050,a=Math.round(2048/48e3*s),r=new Float32Array(a),o=new Float32Array(1024).fill(-100),l=Math.round(t*60);for(let c=l;c<l+Math.round(i*60);c++){const d=Math.round(c/60*s)%n.length;for(let f=0;f<a;f++)r[f]=n[(d-a+f+n.length)%n.length];Vc(1/60,{spectrum:o,wave:r,sampleRate:48e3}),P.music.look.finish==="trail"&&c>=l+Math.round(i*60)-30&&wt.render()}return wt.render(),{motion:Ge.activeMotion,energy:Ge.mixEnergy,cost:wt.body.cost}}function tS(i,t={}){if(cancelAnimationFrame(qn),qn=0,t.seed!==void 0){let n=t.seed;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;Rt=new Ac(t.variant??P.pet.variant,s)}const e=Math.round(i*60);for(let n=0;n<e;n++)t.script?.(n,Rt),Vc(1/60,null),P.pet.look.finish==="trail"&&n>=e-30&&wt.render();return gf(),wt.render(),{state:Rt.mind.state,status:Rt.status,x:Rt.x,z:Rt.z,pose:{...Rt.mind.pose},uniforms:Object.fromEntries(Object.entries(wt.eyes.uniforms).map(([n,s])=>[n,s.value.toArray?.()??s.value]))}}window.ferrokin={core:Ge,stage:wt,audio:Ct,offline:jy,offlinePet:tS,setMode:qr,demoSong:async i=>(await Fe[i].make(new OfflineAudioContext(1,1,22050))).getChannelData(0).map(t=>t*(Fe[i].listen??1)),get pet(){return Rt},setEyes:i=>{P={...P,pet:{...P.pet,eyes:i}},Te()},setPreset:i=>{P={...P,music:{...P.music,preset:i}},Te()},setParams:i=>{ne={...ne,...i},ns()},editUser:i=>{P=i(structuredClone(P)),fe(),Te()}};const nS=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));export{Ur as I,Yl as N,nS as m};
