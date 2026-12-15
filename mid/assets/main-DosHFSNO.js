const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./web-C6QCqagl.js","./purchases-ZjJSr0W4.js","./web-zHNUnKMc.js"])))=>i.map(i=>d[i]);
import{a as Cu,_ as Pu,N as Lu,p as cn,s as $c,b as Du,c as pf,d as mf,e as gf}from"./purchases-ZjJSr0W4.js";const Zl="186",Cs={ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_f=0,Zc=1,xf=2,cr=1,vf=2,Es=3,Wi=0,un=1,Qn=2,ei=0,sa=1,Kc=2,Jc=3,Qc=4,Mf=5,vs=100,yf=101,Sf=102,bf=103,Ef=104,wf=200,Tf=201,Af=202,Rf=203,Iu=204,Uu=205,Cf=206,Pf=207,Lf=208,Df=209,If=210,Uf=211,Nf=212,Ff=213,Of=214,Oo=0,ko=1,Bo=2,la=3,zo=4,Ho=5,Go=6,Vo=7,Nu=0,kf=1,Bf=2,Wn=0,Fu=1,Ou=2,ku=3,Kl=4,Bu=5,zu=6,Hu=7,Gu=300,Xi=301,Us=302,Xr=303,qr=304,Ar=306,Wo=1e3,jn=1001,Xo=1002,He=1003,zf=1004,Ra=1005,Ye=1006,Yr=1007,ki=1008,hn=1009,Vu=1010,Wu=1011,ca=1012,Jl=1013,qn=1014,Dn=1015,Un=1016,Ql=1017,jl=1018,ha=1020,Xu=35902,qu=35899,Yu=1021,$u=1022,In=1023,si=1026,Bi=1027,tc=1028,ec=1029,qi=1030,nc=1031,ic=1033,hr=33776,ur=33777,dr=33778,fr=33779,qo=35840,Yo=35841,$o=35842,Zo=35843,Ko=36196,Jo=37492,Qo=37496,jo=37488,tl=37489,xr=37490,el=37491,nl=37808,il=37809,sl=37810,al=37811,rl=37812,ol=37813,ll=37814,cl=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,_l=36494,xl=36495,vl=36283,Ml=36284,vr=36285,yl=36286,Hf=3200,Sl=0,Gf=1,xi="",en="srgb",Mr="srgb-linear",yr="linear",le="srgb",$r=7680,Vf=519,Wf=512,Xf=513,qf=514,sc=515,Yf=516,$f=517,ac=518,Zf=519,Kf=35044,jc=35048,th="300 es",Gn=2e3,ua=2001;function Jf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qf(){const i=Sr("canvas");return i.style.display="block",i}const eh={};function nh(...i){const t="THREE."+i.shift();console.log(t,...i)}function Zu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=Zu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Zu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ps(...i){const t=i.join(" ");t in eh||(eh[t]=!0,Gt(...i))}function jf(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const tp={[Oo]:ko,[Bo]:Go,[zo]:Vo,[la]:Ho,[ko]:Oo,[Go]:Bo,[Vo]:zo,[Ho]:la};class Ei{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ih=1234567;const aa=Math.PI/180,da=180/Math.PI;function Fs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function rc(i,t){return(i%t+t)%t}function ep(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function np(i,t,e){return i!==t?(e-i)/(t-i):0}function ra(i,t,e){return(1-e)*i+e*t}function ip(i,t,e,n){return ra(i,t,1-Math.exp(-e*n))}function sp(i,t=1){return t-Math.abs(rc(i,t*2)-t)}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function op(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lp(i,t){return i+Math.random()*(t-i)}function cp(i){return i*(.5-Math.random())}function hp(i){i!==void 0&&(ih=i);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function up(i){return i*aa}function dp(i){return i*da}function fp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gp(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),f=r((t+n)/2),d=a((t-n)/2),h=r((t-n)/2),u=a((n-t)/2),m=r((n-t)/2);switch(s){case"XYX":i.set(o*f,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*f,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*f,o*c);break;case"XZX":i.set(o*f,l*m,l*u,o*c);break;case"YXY":i.set(l*u,o*f,l*m,o*c);break;case"ZYZ":i.set(l*m,l*u,o*f,o*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ms(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ls={DEG2RAD:aa,RAD2DEG:da,generateUUID:Fs,clamp:Zt,euclideanModulo:rc,mapLinear:ep,inverseLerp:np,lerp:ra,damp:ip,pingpong:sp,smoothstep:ap,smootherstep:rp,randInt:op,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:up,radToDeg:dp,isPowerOfTwo:fp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:je,denormalize:Ms};class It{static{It.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ai{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=a[r+0],u=a[r+1],m=a[r+2],_=a[r+3];if(d!==_||l!==h||c!==u||f!==m){let p=l*h+c*u+f*m+d*_;p<0&&(h=-h,u=-u,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){const w=Math.acos(p),A=Math.sin(w);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A,l=l*g+h*o,c=c*g+u*o,f=f*g+m*o,d=d*g+_*o}else{l=l*g+h*o,c=c*g+u*o,f=f*g+m*o,d=d*g+_*o;const w=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=w,c*=w,f*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=a[r],h=a[r+1],u=a[r+2],m=a[r+3];return t[e]=o*m+f*d+l*u-c*h,t[e+1]=l*m+f*h+c*d-o*u,t[e+2]=c*m+f*u+o*h-l*d,t[e+3]=f*m-o*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(a/2),h=l(n/2),u=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"YXZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"ZXY":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"ZYX":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"YZX":this._x=h*f*d+c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d-h*u*m;break;case"XZY":this._x=h*f*d-c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d+h*u*m;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+o+d;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(a-c)*u,this._z=(r-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(a+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(a-c)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(l+f)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(r-s)/u,this._x=(a+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-n*c,this._z=a*f+r*c+n*l-s*o,this._w=r*f-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{B.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),f=2*(o*e-a*s),d=2*(a*n-r*e);return this.x=e+l*c+r*d-o*f,this.y=n+l*f+o*c-a*d,this.z=s+l*d+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zr.copy(this).projectOnVector(t),this.sub(Zr)}reflect(t){return this.sub(Zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zr=new B,sh=new ai;class Vt{static{Vt.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=a,f[5]=l,f[6]=n,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],m=n[8],_=s[0],p=s[3],g=s[6],w=s[1],A=s[4],M=s[7],S=s[2],b=s[5],T=s[8];return a[0]=r*_+o*w+l*S,a[3]=r*p+o*A+l*b,a[6]=r*g+o*M+l*T,a[1]=c*_+f*w+d*S,a[4]=c*p+f*A+d*b,a[7]=c*g+f*M+d*T,a[2]=h*_+u*w+m*S,a[5]=h*p+u*A+m*b,a[8]=h*g+u*M+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*r*f-e*o*c-n*a*f+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*r-o*c,h=o*l-f*a,u=c*a-r*l,m=e*d+n*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(s*c-f*n)*_,t[2]=(o*n-s*r)*_,t[3]=h*_,t[4]=(f*e-s*l)*_,t[5]=(s*a-o*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new Vt,ah=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){const i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===le&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===le&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Ps("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Ps("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:t,whitePoint:n,transfer:yr,toXYZ:ah,fromXYZ:rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:le,toXYZ:ah,fromXYZ:rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const jt=_p();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ns;class xp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=Sr("canvas")),ns.width=t.width,ns.height=t.height;const s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ni(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vp=0;class oc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Jr(s[r].image)):a.push(Jr(s[r]))}else a=Jr(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Jr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}let Mp=0;const Qr=new B;class $e extends Ei{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=jn,s=jn,a=Ye,r=ki,o=In,l=hn,c=$e.DEFAULT_ANISOTROPY,f=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Fs(),this.name="",this.source=new oc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Qr).x}get height(){return this.source.getSize(Qr).y}get depth(){return this.source.getSize(Qr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wo:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wo:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Gu;$e.DEFAULT_ANISOTROPY=1;class be{static{be.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,M=(u+1)/2,S=(g+1)/2,b=(f+h)/4,T=(d+_)/4,x=(m+p)/4;return A>M&&A>S?A<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(A),s=b/n,a=T/n):M>S?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=b/s,a=x/s):S<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(S),n=T/a,s=x/a),this.set(n,s,a,e),this}let w=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(d-_)/w,this.z=(h-f)/w,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yp extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},a=new $e(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new oc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends yp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ku extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sp extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class he{static{he.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,c,f,d,h,u,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,f,d,h,u,m,_,p)}set(t,e,n,s,a,r,o,l,c,f,d,h,u,m,_,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=h,g[3]=u,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),a=1/is.setFromMatrixColumn(t,1).length(),r=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const h=r*f,u=r*d,m=o*f,_=o*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=m+u*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*f,u=l*d,m=c*f,_=c*d;e[0]=h+_*o,e[4]=m*o-u,e[8]=r*c,e[1]=r*d,e[5]=r*f,e[9]=-o,e[2]=u*o-m,e[6]=_+h*o,e[10]=r*l}else if(t.order==="ZXY"){const h=l*f,u=l*d,m=c*f,_=c*d;e[0]=h-_*o,e[4]=-r*d,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*f,e[9]=_-h*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const h=r*f,u=r*d,m=o*f,_=o*d;e[0]=l*f,e[4]=m*c-u,e[8]=h*c+_,e[1]=l*d,e[5]=_*c+h,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,u=r*c,m=o*l,_=o*c;e[0]=l*f,e[4]=_-h*d,e[8]=m*d+u,e[1]=d,e[5]=r*f,e[9]=-o*f,e[2]=-c*f,e[6]=u*d+m,e[10]=h-_*d}else if(t.order==="XZY"){const h=r*l,u=r*c,m=o*l,_=o*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+_,e[5]=r*f,e[9]=u*d-m,e[2]=m*d-u,e[6]=o*f,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Ep)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ci.crossVectors(n,dn),ci.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ci.crossVectors(n,dn)),ci.normalize(),Ca.crossVectors(dn,ci),s[0]=ci.x,s[4]=Ca.x,s[8]=dn.x,s[1]=ci.y,s[5]=Ca.y,s[9]=dn.y,s[2]=ci.z,s[6]=Ca.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],m=n[2],_=n[6],p=n[10],g=n[14],w=n[3],A=n[7],M=n[11],S=n[15],b=s[0],T=s[4],x=s[8],E=s[12],R=s[1],D=s[5],P=s[9],N=s[13],L=s[2],H=s[6],J=s[10],$=s[14],z=s[3],k=s[7],W=s[11],G=s[15];return a[0]=r*b+o*R+l*L+c*z,a[4]=r*T+o*D+l*H+c*k,a[8]=r*x+o*P+l*J+c*W,a[12]=r*E+o*N+l*$+c*G,a[1]=f*b+d*R+h*L+u*z,a[5]=f*T+d*D+h*H+u*k,a[9]=f*x+d*P+h*J+u*W,a[13]=f*E+d*N+h*$+u*G,a[2]=m*b+_*R+p*L+g*z,a[6]=m*T+_*D+p*H+g*k,a[10]=m*x+_*P+p*J+g*W,a[14]=m*E+_*N+p*$+g*G,a[3]=w*b+A*R+M*L+S*z,a[7]=w*T+A*D+M*H+S*k,a[11]=w*x+A*P+M*J+S*W,a[15]=w*E+A*N+M*$+S*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],m=t[3],_=t[7],p=t[11],g=t[15],w=l*u-c*h,A=o*u-c*d,M=o*h-l*d,S=r*u-c*f,b=r*h-l*f,T=r*d-o*f;return e*(_*w-p*A+g*M)-n*(m*w-p*S+g*b)+s*(m*A-_*S+g*T)-a*(m*M-_*b+p*T)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(r*f-o*c)-n*(a*f-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],m=t[12],_=t[13],p=t[14],g=t[15],w=e*o-n*r,A=e*l-s*r,M=e*c-a*r,S=n*l-s*o,b=n*c-a*o,T=s*c-a*l,x=f*_-d*m,E=f*p-h*m,R=f*g-u*m,D=d*p-h*_,P=d*g-u*_,N=h*g-u*p,L=w*N-A*P+M*D+S*R-b*E+T*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/L;return t[0]=(o*N-l*P+c*D)*H,t[1]=(s*P-n*N-a*D)*H,t[2]=(_*T-p*b+g*S)*H,t[3]=(h*b-d*T-u*S)*H,t[4]=(l*R-r*N-c*E)*H,t[5]=(e*N-s*R+a*E)*H,t[6]=(p*M-m*T-g*A)*H,t[7]=(f*T-h*M+u*A)*H,t[8]=(r*P-o*R+c*x)*H,t[9]=(n*R-e*P-a*x)*H,t[10]=(m*b-_*M+g*w)*H,t[11]=(d*M-f*b-u*w)*H,t[12]=(o*E-r*D-l*x)*H,t[13]=(e*D-n*E+s*x)*H,t[14]=(_*A-m*S-p*w)*H,t[15]=(f*S-d*A+h*w)*H,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,f=r+r,d=o+o,h=a*c,u=a*f,m=a*d,_=r*f,p=r*d,g=o*d,w=l*c,A=l*f,M=l*d,S=n.x,b=n.y,T=n.z;return s[0]=(1-(_+g))*S,s[1]=(u+M)*S,s[2]=(m-A)*S,s[3]=0,s[4]=(u-M)*b,s[5]=(1-(h+g))*b,s[6]=(p+w)*b,s[7]=0,s[8]=(m+A)*T,s[9]=(p-w)*T,s[10]=(1-(h+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=is.set(s[0],s[1],s[2]).length();const o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();a<0&&(r=-r),An.copy(this);const c=1/r,f=1/o,d=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=f,An.elements[5]*=f,An.elements[6]*=f,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,e.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Gn,l=!1){const c=this.elements,f=2*a/(e-t),d=2*a/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let m,_;if(l)m=a/(r-a),_=r*a/(r-a);else if(o===Gn)m=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===ua)m=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Gn,l=!1){const c=this.elements,f=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s);let m,_;if(l)m=1/(r-a),_=r/(r-a);else if(o===Gn)m=-2/(r-a),_=-(r+a)/(r-a);else if(o===ua)m=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const is=new B,An=new he,bp=new B(0,0,0),Ep=new B(1,1,1),ci=new B,Ca=new B,dn=new B,oh=new he,lh=new ai;class Yi{constructor(t=0,e=0,n=0,s=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class lc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wp=0;const ch=new B,ss=new ai,Yn=new he,Pa=new B,Bs=new B,Tp=new B,Ap=new ai,hh=new B(1,0,0),uh=new B(0,1,0),dh=new B(0,0,1),fh={type:"added"},Rp={type:"removed"},as={type:"childadded",child:null},jr={type:"childremoved",child:null};class Ze extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new B,e=new Yi,n=new ai,s=new B(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Vt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(hh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(dh,t)}translateOnAxis(t,e){return ch.copy(t).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Bs,Pa,this.up):Yn.lookAt(Pa,Bs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Yn),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),as.child=t,this.dispatchEvent(as),as.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),jr.child=t,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),d=r(t.shapes),h=r(t.skeletons),u=r(t.animations),m=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ze.DEFAULT_UP=new B(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class La extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cp={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new La,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new La,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new La,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new La;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=rc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=eo(r,a,t+1/3),this.g=eo(r,a,t),this.b=eo(r,a,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(a){a!==void 0&&parseFloat(a)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return jt.workingToColorSpace(Xe.copy(this),t),Math.round(Zt(Xe.r*255,0,255))*65536+Math.round(Zt(Xe.g*255,0,255))*256+Math.round(Zt(Xe.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,a=Xe.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const f=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=f<=.5?d/(r+o):d/(2-r-o),r){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=en){jt.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Da);const n=ra(hi.h,Da.h,e),s=ra(hi.s,Da.s,e),a=ra(hi.l,Da.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new qt;qt.NAMES=Ju;class bl extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Rn=new B,$n=new B,no=new B,Zn=new B,rs=new B,os=new B,ph=new B,io=new B,so=new B,ao=new B,ro=new be,oo=new be,lo=new be;class Pn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Rn.subVectors(s,e),$n.subVectors(n,e),no.subVectors(t,e);const r=Rn.dot(Rn),o=Rn.dot($n),l=Rn.dot(no),c=$n.dot($n),f=$n.dot(no),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const h=1/d,u=(c*l-o*f)*h,m=(r*f-o*l)*h;return a.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zn.x),l.addScaledVector(r,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return ro.setScalar(0),oo.setScalar(0),lo.setScalar(0),ro.fromBufferAttribute(t,e),oo.fromBufferAttribute(t,n),lo.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ro,a.x),r.addScaledVector(oo,a.y),r.addScaledVector(lo,a.z),r}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),$n.subVectors(t,e),Rn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;rs.subVectors(s,n),os.subVectors(a,n),io.subVectors(t,n);const l=rs.dot(io),c=os.dot(io);if(l<=0&&c<=0)return e.copy(n);so.subVectors(t,s);const f=rs.dot(so),d=os.dot(so);if(f>=0&&d<=f)return e.copy(s);const h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return r=l/(l-f),e.copy(n).addScaledVector(rs,r);ao.subVectors(t,a);const u=rs.dot(ao),m=os.dot(ao);if(m>=0&&u<=m)return e.copy(a);const _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(os,o);const p=f*m-u*d;if(p<=0&&d-f>=0&&u-m>=0)return ph.subVectors(a,s),o=(d-f)/(d-f+(u-m)),e.copy(s).addScaledVector(ph,o);const g=1/(p+_+h);return r=_*g,o=h*g,e.copy(n).addScaledVector(rs,r).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Zi{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Cn):Cn.fromBufferAttribute(a,r),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Ua.subVectors(this.max,zs),ls.subVectors(t.a,zs),cs.subVectors(t.b,zs),hs.subVectors(t.c,zs),ui.subVectors(cs,ls),di.subVectors(hs,cs),Ti.subVectors(ls,hs);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ti.z,Ti.y,ui.z,0,-ui.x,di.z,0,-di.x,Ti.z,0,-Ti.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ti.y,Ti.x,0];return!co(e,ls,cs,hs,Ua)||(e=[1,0,0,0,1,0,0,0,1],!co(e,ls,cs,hs,Ua))?!1:(Na.crossVectors(ui,di),e=[Na.x,Na.y,Na.z],co(e,ls,cs,hs,Ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new B,new B,new B,new B,new B,new B,new B,new B],Cn=new B,Ia=new Zi,ls=new B,cs=new B,hs=new B,ui=new B,di=new B,Ti=new B,zs=new B,Ua=new B,Na=new B,Ai=new B;function co(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ai.fromArray(i,a);const o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),f=n.dot(Ai);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Ce=new B,Fa=new It;let Pp=0;class _n extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kf,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),a=je(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Qu extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ju extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class sn extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Lp=new Zi,Hs=new B,ho=new B;class Ma{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lp.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);const e=Hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(ho)),this.expandByPoint(Hs.copy(t.center).sub(ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Dp=0;const vn=new he,uo=new Ze,us=new B,fn=new Zi,Gs=new Zi,ke=new B;class wn extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?ju:Qu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Vt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new sn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];fn.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ma);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(fn.min,Gs.min),fn.expandByPoint(ke),ke.addVectors(fn.max,Gs.max),fn.expandByPoint(ke)):(fn.expandByPoint(Gs.min),fn.expandByPoint(Gs.max))}fn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)ke.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ke.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),ke.add(us)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new B,l[x]=new B;const c=new B,f=new B,d=new B,h=new It,u=new It,m=new It,_=new B,p=new B;function g(x,E,R){c.fromBufferAttribute(n,x),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,R),h.fromBufferAttribute(a,x),u.fromBufferAttribute(a,E),m.fromBufferAttribute(a,R),f.sub(c),d.sub(c),u.sub(h),m.sub(h);const D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(_.copy(f).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(D),p.copy(d).multiplyScalar(u.x).addScaledVector(f,-m.x).multiplyScalar(D),o[x].add(_),o[E].add(_),o[R].add(_),l[x].add(p),l[E].add(p),l[R].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let x=0,E=w.length;x<E;++x){const R=w[x],D=R.start,P=R.count;for(let N=D,L=D+P;N<L;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const A=new B,M=new B,S=new B,b=new B;function T(x){S.fromBufferAttribute(s,x),b.copy(S);const E=o[x];A.copy(E),A.sub(S.multiplyScalar(S.dot(E))).normalize(),M.crossVectors(b,E);const D=M.dot(l[x])<0?-1:1;r.setXYZW(x,A.x,A.y,A.z,D)}for(let x=0,E=w.length;x<E;++x){const R=w[x],D=R.start,P=R.count;for(let N=D,L=D+P;N<L;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const s=new B,a=new B,r=new B,o=new B,l=new B,c=new B,f=new B,d=new B;if(t)for(let h=0,u=t.count;h<u;h+=3){const m=t.getX(h+0),_=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),f.subVectors(r,a),d.subVectors(s,a),f.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),f.subVectors(r,a),d.subVectors(s,a),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f);let u=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*f;for(let g=0;g<f;g++)h[m++]=c[u++]}return new _n(h,f,d)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new wn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let f=0,d=c.length;f<d;f++){const h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){const u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const a=t.morphAttributes;for(const c in a){const f=[],d=a[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,f=r.length;c<f;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fo=new B,Ip=new B,Up=new Vt;class zn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=fo.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(fo),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Up.getNormalMatrix(t),s=this.coplanarPoint(fo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Np=0;class Os extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=sa,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Uu,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Jn=new B,po=new B,Oa=new B,ka=new B;class cc{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){po.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(po);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Oa),o=ka.dot(this.direction),l=-ka.dot(Oa),c=ka.lengthSq(),f=Math.abs(1-r*r);let d,h,u,m;if(f>0)if(d=r*l-o,h=r*o-l,m=a*f,d>=0)if(h>=-m)if(h<=m){const _=1/f;d*=_,h*=_,u=d*(d+r*h+2*o)+h*(r*d+h+2*l)+c}else h=a,d=Math.max(0,-(r*h+o)),u=-d*d+h*(h+2*l)+c;else h=-a,d=Math.max(0,-(r*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-r*a+o)),h=d>0?-a:Math.min(Math.max(-a,-l),a),u=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-a,-l),a),u=h*(h+2*l)+c):(d=Math.max(0,-(r*a+o)),h=d>0?a:Math.min(Math.max(-a,-l),a),u=-d*d+h*(h+2*l)+c);else h=r>0?-a:a,d=Math.max(0,-(r*h+o)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(po).addScaledVector(Oa,h),u}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(a=(t.min.y-h.y)*f,r=(t.max.y-h.y)*f):(a=(t.max.y-h.y)*f,r=(t.min.y-h.y)*f),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=t.x-r.x,h=t.y-r.y,u=t.z-r.z,m=e.x-r.x,_=e.y-r.y,p=e.z-r.z,g=n.x-r.x,w=n.y-r.y,A=n.z-r.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(f);let T,x,E,R,D,P,N,L,H,J,$,z;if(M>=S&&M>=b?(E=l,P=d,H=m,z=g,l>=0?(T=c,x=f,R=h,D=u,N=_,L=p,J=w,$=A):(T=f,x=c,R=u,D=h,N=p,L=_,J=A,$=w)):S>=b?(E=c,P=h,H=_,z=w,c>=0?(T=f,x=l,R=u,D=d,N=p,L=m,J=A,$=g):(T=l,x=f,R=d,D=u,N=m,L=p,J=g,$=A)):(E=f,P=u,H=p,z=A,f>=0?(T=l,x=c,R=d,D=h,N=m,L=_,J=g,$=w):(T=c,x=l,R=h,D=d,N=_,L=m,J=w,$=g)),E===0)return null;const k=T/E,W=x/E,G=1/E,ot=R-k*P,lt=D-W*P,At=N-k*H,Rt=L-W*H,Lt=J-k*z,K=$-W*z,tt=Lt*Rt-K*At,ht=ot*K-lt*Lt,kt=At*lt-Rt*ot;if(s){if(tt<0||ht<0||kt<0)return null}else if((tt<0||ht<0||kt<0)&&(tt>0||ht>0||kt>0))return null;const ut=tt+ht+kt;if(ut===0)return null;const Ht=G*(tt*P+ht*H+kt*z);return(ut>0?Ht<0:Ht>0)?null:this.at(Ht/ut,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rr extends Os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mh=new he,Ri=new cc,Ba=new Ma,gh=new B,za=new B,Ha=new B,Ga=new B,mo=new B,Va=new B,_h=new B,Wa=new B;class Ue extends Ze{constructor(t=new wn,e=new Rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Va.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const f=o[l],d=a[l];f!==0&&(mo.fromBufferAttribute(d,t),r?Va.addScaledVector(mo,f):Va.addScaledVector(mo.sub(e),f))}e.add(Va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(a),Ri.copy(t.ray).recast(t.near),!(Ba.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Ba,gh)===null||Ri.origin.distanceToSquared(gh)>(t.far-t.near)**2))&&(mh.copy(a).invert(),Ri.copy(t.ray).applyMatrix4(mh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,d=a.attributes.normal,h=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,_=h.length;m<_;m++){const p=h[m],g=r[p.materialIndex],w=Math.max(p.start,u.start),A=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=w,S=A;M<S;M+=3){const b=o.getX(M),T=o.getX(M+1),x=o.getX(M+2);s=Xa(this,g,t,n,c,f,d,b,T,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){const w=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=Xa(this,r,t,n,c,f,d,w,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=h.length;m<_;m++){const p=h[m],g=r[p.materialIndex],w=Math.max(p.start,u.start),A=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let M=w,S=A;M<S;M+=3){const b=M,T=M+1,x=M+2;s=Xa(this,g,t,n,c,f,d,b,T,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){const w=p,A=p+1,M=p+2;s=Xa(this,r,t,n,c,f,d,w,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Fp(i,t,e,n,s,a,r,o){let l;if(t.side===un?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Wi,o),l===null)return null;Wa.copy(o),Wa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wa);return c<e.near||c>e.far?null:{distance:c,point:Wa.clone(),object:i}}function Xa(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,za),i.getVertexPosition(l,Ha),i.getVertexPosition(c,Ga);const f=Fp(i,t,e,n,za,Ha,Ga,_h);if(f){const d=new B;Pn.getBarycoord(_h,za,Ha,Ga,d),s&&(f.uv=Pn.getInterpolatedAttribute(s,o,l,c,d,new It)),a&&(f.uv1=Pn.getInterpolatedAttribute(a,o,l,c,d,new It)),r&&(f.normal=Pn.getInterpolatedAttribute(r,o,l,c,d,new B),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new B,materialIndex:0};Pn.getNormal(za,Ha,Ga,h.normal),f.face=h,f.barycoord=d}return f}class td extends $e{constructor(t=null,e=1,n=1,s,a,r,o,l,c=He,f=He,d,h){super(null,r,o,l,c,f,s,a,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xh extends _n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ds=new he,vh=new he,qa=[],Mh=new Zi,Op=new he,Vs=new Ue,Ws=new Ma;class kp extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Op)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Mh.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Mh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ma),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Ws.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ds),vh.multiplyMatrices(n,ds),Vs.matrixWorld=vh,Vs.raycast(t,qa);for(let r=0,o=qa.length;r<o;r++){const l=qa[r];l.instanceId=a,l.object=this,e.push(l)}qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new td(new Float32Array(s*this.count),s,this.count,tc,Dn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ci=new Ma,Bp=new It(.5,.5),Ya=new B;class hc{constructor(t=new zn,e=new zn,n=new zn,s=new zn,a=new zn,r=new zn){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],d=a[5],h=a[6],u=a[7],m=a[8],_=a[9],p=a[10],g=a[11],w=a[12],A=a[13],M=a[14],S=a[15];if(s[0].setComponents(c-r,u-f,g-m,S-w).normalize(),s[1].setComponents(c+r,u+f,g+m,S+w).normalize(),s[2].setComponents(c+o,u+d,g+_,S+A).normalize(),s[3].setComponents(c-o,u-d,g-_,S-A).normalize(),n)s[4].setComponents(l,h,p,M).normalize(),s[5].setComponents(c-l,u-h,g-p,S-M).normalize();else if(s[4].setComponents(c-l,u-h,g-p,S-M).normalize(),e===Gn)s[5].setComponents(c+l,u+h,g+p,S+M).normalize();else if(e===ua)s[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);const e=Bp.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ed extends $e{constructor(t=[],e=Xi,n,s,a,r,o,l,c,f){super(t,e,n,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nd extends $e{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fa extends $e{constructor(t,e,n=qn,s,a,r,o=He,l=He,c,f=si,d=1){if(f!==si&&f!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,s,a,r,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class zp extends fa{constructor(t,e=qn,n=Xi,s,a,r=He,o=He,l,c=si){const f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,s,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class id extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ya extends wn{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],f=[],d=[];let h=0,u=0;m("z","y","x",-1,-1,n,e,t,r,a,0),m("z","y","x",1,-1,n,e,-t,r,a,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,a,4),m("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(f,3)),this.setAttribute("uv",new sn(d,2));function m(_,p,g,w,A,M,S,b,T,x,E){const R=M/T,D=S/x,P=M/2,N=S/2,L=b/2,H=T+1,J=x+1;let $=0,z=0;const k=new B;for(let W=0;W<J;W++){const G=W*D-N;for(let ot=0;ot<H;ot++){const lt=ot*R-P;k[_]=lt*w,k[p]=G*A,k[g]=L,c.push(k.x,k.y,k.z),k[_]=0,k[p]=0,k[g]=b>0?1:-1,f.push(k.x,k.y,k.z),d.push(ot/T),d.push(1-W/x),$+=1}}for(let W=0;W<x;W++)for(let G=0;G<T;G++){const ot=h+G+H*W,lt=h+G+H*(W+1),At=h+(G+1)+H*(W+1),Rt=h+(G+1)+H*W;l.push(ot,lt,Rt),l.push(lt,At,Rt),z+=6}o.addGroup(u,z,E),u+=z,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class uc extends wn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new B,f=new It;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){const u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(r[h]/t+1)/2,f.y=(r[h+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new sn(r,3)),this.setAttribute("normal",new sn(o,3)),this.setAttribute("uv",new sn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xn extends wn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=e/l,u=[],m=[],_=[],p=[];for(let g=0;g<f;g++){const w=g*h-r;for(let A=0;A<c;A++){const M=A*d-a;m.push(M,-w,0),_.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){const A=w+c*g,M=w+c*(g+1),S=w+1+c*(g+1),b=w+1+c*g;u.push(A,M,b),u.push(M,S,b)}this.setIndex(u),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.widthSegments,t.heightSegments)}}class dc extends wn{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const f=[],d=new B,h=new B,u=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){const w=[],A=g/n,M=r+A*o,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S);let T=0;g===0&&r===0?T=.5/e:g===n&&l===Math.PI&&(T=-.5/e);for(let x=0;x<=e;x++){const E=x/e,R=s+E*a;d.x=-b*Math.cos(R),d.y=S,d.z=b*Math.sin(R),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),p.push(E+T,1-A),w.push(c++)}f.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){const A=f[g][w+1],M=f[g][w],S=f[g+1][w],b=f[g+1][w+1];(g!==0||r>0)&&u.push(A,M,b),(g!==n-1||l<Math.PI)&&u.push(M,S,b)}this.setIndex(u),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hp extends Os{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(yh(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yh(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=Ns(i[e]);for(const s in n)t[s]=n[s]}return t}function yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Vp={clone:Ns,merge:tn};var Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class qp extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Yp extends Os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $p extends Os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zp extends Os{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new qt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kp extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const go=new he,Sh=new B,bh=new B;class Jp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hc,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(go,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===ua||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const $a=new B,Za=new ai,On=new B;class ad extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($a,Za,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Za,On.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose($a,Za,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Za,On.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const fi=new B,Eh=new It,wh=new It;class mn extends ad{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,wh),e.subVectors(wh,Eh)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(aa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Cr extends ad{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Qp extends Jp{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jp extends Kp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Qp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const fs=-90,ps=1;class tm extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(fs,ps,t,e);s.layers=this.layers,this.add(s);const a=new mn(fs,ps,t,e);a.layers=this.layers,this.add(a);const r=new mn(fs,ps,t,e);r.layers=this.layers,this.add(r);const o=new mn(fs,ps,t,e);o.layers=this.layers,this.add(o);const l=new mn(fs,ps,t,e);l.layers=this.layers,this.add(l);const c=new mn(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class em extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Th=new he;class nm{constructor(t,e,n=0,s=1/0){this.ray=new cc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,n=[]){return El(t,this,n,e),n.sort(Ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)El(t[s],this,n,e);return n.sort(Ah),n}}function Ah(i,t){return i.distance-t.distance}function El(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)El(a[r],t,e,!0)}}class wl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class rd{static{rd.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}}class im extends Ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Rh(i,t,e,n){const s=sm(n);switch(e){case Yu:return i*t;case tc:return i*t/s.components*s.byteLength;case ec:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case nc:return i*t*2/s.components*s.byteLength;case $u:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case ic:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Zo:return Math.max(i,16)*Math.max(t,8)/4;case qo:case $o:return Math.max(i,8)*Math.max(t,8)/2;case Ko:case Jo:case jo:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:case xr:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gl:case _l:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vr:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sm(i){switch(i){case hn:case Vu:return{byteLength:1,components:1};case ca:case Wu:case Un:return{byteLength:2,components:1};case Ql:case jl:return{byteLength:2,components:4};case qn:case Jl:case Dn:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zl}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zl);function od(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function am(i){const t=new WeakMap;function e(o,l){const c=o.array,f=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<d.length;u++){const m=d[h],_=d[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let u=0,m=d.length;u<m;u++){const _=d[u];i.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,s0=`uniform sampler2D dfgLUT;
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
}`,a0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:rm,alphahash_pars_fragment:om,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:fm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:_m,bsdfs:xm,iridescence_fragment:vm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Em,color_fragment:wm,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Rm,common:Cm,cube_uv_reflection_fragment:Pm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Im,emissivemap_fragment:Um,emissivemap_pars_fragment:Nm,colorspace_fragment:Fm,colorspace_pars_fragment:Om,envmap_fragment:km,envmap_common_pars_fragment:Bm,envmap_pars_fragment:zm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Vm,fog_pars_vertex:Wm,fog_fragment:Xm,fog_pars_fragment:qm,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:$m,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Km,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:t0,lights_phong_fragment:e0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:s0,lights_fragment_begin:a0,lights_fragment_maps:r0,lights_fragment_end:o0,lightprobes_pars_fragment:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:d0,map_fragment:f0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:x0,morphinstance_vertex:v0,morphcolor_vertex:M0,morphnormal_vertex:y0,morphtarget_pars_vertex:S0,morphtarget_vertex:b0,normal_fragment_begin:E0,normal_fragment_maps:w0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:I0,opaque_fragment:U0,packing:N0,premultiplied_alpha_fragment:F0,project_vertex:O0,dithering_fragment:k0,dithering_pars_fragment:B0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:V0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:$0,skinnormal_vertex:Z0,specularmap_fragment:K0,specularmap_pars_fragment:J0,tonemapping_fragment:Q0,tonemapping_pars_fragment:j0,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:ag,background_vert:rg,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distance_vert:pg,distance_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:xg,linedashed_frag:vg,meshbasic_vert:Mg,meshbasic_frag:yg,meshlambert_vert:Sg,meshlambert_frag:bg,meshmatcap_vert:Eg,meshmatcap_frag:wg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Lg,meshtoon_vert:Dg,meshtoon_frag:Ig,points_vert:Ug,points_frag:Ng,shadow_vert:Fg,shadow_frag:Og,sprite_vert:kg,sprite_frag:Bg},vt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Hn={basic:{uniforms:tn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:tn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:tn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:tn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:tn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:tn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:tn([vt.points,vt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:tn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:tn([vt.common,vt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:tn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:tn([vt.sprite,vt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:tn([vt.common,vt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:tn([vt.lights,vt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Hn.physical={uniforms:tn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Ka={r:0,b:0,g:0},zg=new he,ld=new Vt;ld.set(-1,0,0,0,1,0,0,0,1);function Hg(i,t,e,n,s,a){const r=new qt(0);let o=s===!0?0:1,l,c,f=null,d=0,h=null;function u(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){const M=w.backgroundBlurriness>0;A=t.get(A,M)}return A}function m(w){let A=!1;const M=u(w);M===null?p(r,o):M&&M.isColor&&(p(M,1),A=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,A){const M=u(A);M&&(M.isCubeTexture||M.mapping===Ar)?(c===void 0&&(c=new Ue(new ya(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ns(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ld),c.material.toneMapped=jt.getTransfer(M.colorSpace)!==le,(f!==M||d!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ue(new Xn(2,2),new an({name:"BackgroundMaterial",uniforms:Ns(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=jt.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,A){w.getRGB(Ka,sd(i)),e.buffers.color.setClear(Ka.r,Ka.g,Ka.b,A,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,A=1){r.set(w),o=A,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,p(r,o)},render:m,addToRenderList:_,dispose:g}}function Gg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let a=s,r=!1;function o(D,P,N,L,H){let J=!1;const $=d(D,L,N,P);a!==$&&(a=$,c(a.object)),J=u(D,L,N,H),J&&m(D,L,N,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,M(D,P,N,L),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function f(D){return i.deleteVertexArray(D)}function d(D,P,N,L){const H=L.wireframe===!0;let J=n[P.id];J===void 0&&(J={},n[P.id]=J);const $=D.isInstancedMesh===!0?D.id:0;let z=J[$];z===void 0&&(z={},J[$]=z);let k=z[N.id];k===void 0&&(k={},z[N.id]=k);let W=k[H];return W===void 0&&(W=h(l()),k[H]=W),W}function h(D){const P=[],N=[],L=[];for(let H=0;H<e;H++)P[H]=0,N[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:L,object:D,attributes:{},index:null}}function u(D,P,N,L){const H=a.attributes,J=P.attributes;let $=0;const z=N.getAttributes();for(const k in z)if(z[k].location>=0){const G=H[k];let ot=J[k];if(ot===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(ot=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(ot=D.instanceColor)),G===void 0||G.attribute!==ot||ot&&G.data!==ot.data)return!0;$++}return a.attributesNum!==$||a.index!==L}function m(D,P,N,L){const H={},J=P.attributes;let $=0;const z=N.getAttributes();for(const k in z)if(z[k].location>=0){let G=J[k];G===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(G=D.instanceColor));const ot={};ot.attribute=G,G&&G.data&&(ot.data=G.data),H[k]=ot,$++}a.attributes=H,a.attributesNum=$,a.index=L}function _(){const D=a.newAttributes;for(let P=0,N=D.length;P<N;P++)D[P]=0}function p(D){g(D,0)}function g(D,P){const N=a.newAttributes,L=a.enabledAttributes,H=a.attributeDivisors;N[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),H[D]!==P&&(i.vertexAttribDivisor(D,P),H[D]=P)}function w(){const D=a.newAttributes,P=a.enabledAttributes;for(let N=0,L=P.length;N<L;N++)P[N]!==D[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function A(D,P,N,L,H,J,$){$===!0?i.vertexAttribIPointer(D,P,N,H,J):i.vertexAttribPointer(D,P,N,L,H,J)}function M(D,P,N,L){_();const H=L.attributes,J=N.getAttributes(),$=P.defaultAttributeValues;for(const z in J){const k=J[z];if(k.location>=0){let W=H[z];if(W===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){const G=W.normalized,ot=W.itemSize,lt=t.get(W);if(lt===void 0)continue;const At=lt.buffer,Rt=lt.type,Lt=lt.bytesPerElement,K=Rt===i.INT||Rt===i.UNSIGNED_INT||W.gpuType===Jl;if(W.isInterleavedBufferAttribute){const tt=W.data,ht=tt.stride,kt=W.offset;if(tt.isInstancedInterleavedBuffer){for(let ut=0;ut<k.locationSize;ut++)g(k.location+ut,tt.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ut=0;ut<k.locationSize;ut++)p(k.location+ut);i.bindBuffer(i.ARRAY_BUFFER,At);for(let ut=0;ut<k.locationSize;ut++)A(k.location+ut,ot/k.locationSize,Rt,G,ht*Lt,(kt+ot/k.locationSize*ut)*Lt,K)}else{if(W.isInstancedBufferAttribute){for(let tt=0;tt<k.locationSize;tt++)g(k.location+tt,W.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let tt=0;tt<k.locationSize;tt++)p(k.location+tt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let tt=0;tt<k.locationSize;tt++)A(k.location+tt,ot/k.locationSize,Rt,G,ot*Lt,ot/k.locationSize*tt*Lt,K)}}else if($!==void 0){const G=$[z];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(k.location,G);break;case 3:i.vertexAttrib3fv(k.location,G);break;case 4:i.vertexAttrib4fv(k.location,G);break;default:i.vertexAttrib1fv(k.location,G)}}}}w()}function S(){E();for(const D in n){const P=n[D];for(const N in P){const L=P[N];for(const H in L){const J=L[H];for(const $ in J)f(J[$].object),delete J[$];delete L[H]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;const P=n[D.id];for(const N in P){const L=P[N];for(const H in L){const J=L[H];for(const $ in J)f(J[$].object),delete J[$];delete L[H]}}delete n[D.id]}function T(D){for(const P in n){const N=n[P];for(const L in N){const H=N[L];if(H[D.id]===void 0)continue;const J=H[D.id];for(const $ in J)f(J[$].object),delete J[$];delete H[D.id]}}}function x(D){for(const P in n){const N=n[P],L=D.isInstancedMesh===!0?D.id:0,H=N[L];if(H!==void 0){for(const J in H){const $=H[J];for(const z in $)f($[z].object),delete $[z];delete H[J]}delete N[L],Object.keys(N).length===0&&delete n[P]}}}function E(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:w}}function Vg(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Wg(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==In&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const x=T===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==hn&&T!==Dn&&!x&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(Gt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:M,maxSamples:S,samples:b}}function Xg(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new zn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){const m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||a&&!p)a?f(null):c();else{const w=a?0:n,A=w*4;let M=g.clippingState||null;l.value=M,M=f(m,h,A,u);for(let S=0;S!==A;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,m){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=u+_*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,M=u;A!==_;++A,M+=4)r.copy(d[A]).applyMatrix4(w,o),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const ws=4,qg=6,Yg=20,$g=256,Xs=new Cr,Ch=new qt;let _o=null,xo=0,vo=0,Mo=!1;const Zg=new B,Pi=new B;class Ph{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=Zg}=a;_o=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(_o,xo,vo),this._renderer.xr.enabled=Mo,t.scissorTest=!1,ms(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_o=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:Un,format:In,colorSpace:Mr,depthBuffer:!1},s=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Kg(a)),this._blurMaterial=Qg(a,t,e),this._ggxMaterial=Jg(a,t,e)}return s}_compileMaterial(t){const e=new Ue(new wn,t);this._renderer.compile(e,Xs)}_sceneToCubeUV(t,e,n,s,a){const l=new mn(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Ch),d.toneMapping=Wn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ue(new ya,new Rr({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let g=!1;const w=t.background;w?w.isColor&&(p.color.copy(w),t.background=null,g=!0):(p.color.copy(Ch),g=!0);for(let A=0;A<6;A++){const M=A%3;M===0?(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[A],a.y,a.z)):M===1?(l.up.set(0,0,c[A]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[A],a.z)):(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[A]));const S=this._cubeSize;ms(s,M*S,A>2?S:0,S,S),d.setRenderTarget(s),g&&d.render(_,l),d.render(t,l)}d.toneMapping=u,d.autoClear=h,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Xi||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;ms(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Xs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-f*f),h=c*1.25,u=d*h,{_lodMax:m}=this,_=this._sizeLods[n],p=3*_*(n>m-ws?n-m+ws:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=m-e,ms(a,p,g,3*_,2*_),s.setRenderTarget(a),s.render(o,Xs),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=m-n,ms(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(o,Xs)}_blur(t,e,n,s){const a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,n,r),this._blurPass(a,t,n,n,r)}_blurPass(t,e,n,s,a){const r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;const f=this._sizeLods[s],d=3*f*(s>this._lodMax-ws?s-this._lodMax+ws:0),h=4*(this._cubeSize-f);ms(e,d,h,3*f,2*f),r.setRenderTarget(e),r.render(l,Xs)}}function Kg(i){const t=[],e=[];let n=i;const s=i-ws+1+qg;for(let a=0;a<s;a++){const r=Math.pow(2,n);t.push(r);const o=1/(r-2),l=-o,c=1+o,f=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,u=3,m=new Float32Array(u*h*d),_=new Float32Array(u*h*d);for(let g=0;g<d;g++){const w=g%3*2/3-1,A=g>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];m.set(M,u*h*g);for(let S=0;S<h;S++){const b=f[S*2]*2-1,T=f[S*2+1]*2-1;g===0?Pi.set(1,T,b):g===1?Pi.set(-b,1,-T):g===2?Pi.set(-b,T,1):g===3?Pi.set(-1,T,-b):g===4?Pi.set(-b,-1,T):Pi.set(b,T,-1),Pi.toArray(_,(g*h+S)*u)}}const p=new wn;p.setAttribute("position",new _n(m,u)),p.setAttribute("outputDirection",new _n(_,u)),e.push(new Ue(p,null)),n>ws&&n--}return{lodMeshes:e,sizeLods:t}}function Lh(i,t,e){const n=new gn(i,t,e);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ms(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jg(i,t,e){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$g,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Pr(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Qg(i,t,e){return new an({name:"SphericalGaussianBlur",defines:{SAMPLES:Yg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Pr(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Dh(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pr(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ih(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Pr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class cd extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ed(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ya(5,5,5),a=new an({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ei});a.uniforms.tEquirect.value=e;const r=new Ue(s,a),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=Ye),new tm(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}function jg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?r(h):a(h)}function a(h){if(h&&h.isTexture){const u=h.mapping;if(u===Xr||u===qr)if(t.has(h)){const m=t.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const _=new cd(m.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture){const u=h.mapping,m=u===Xr||u===qr,_=u===Xi||u===Us;if(m||_){let p=e.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ph(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const w=h.image;return m&&w&&w.height>0||_&&w&&l(w)?(n===null&&(n=new Ph(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function o(h,u){return u===Xr?h.mapping=Xi:u===qr&&(h.mapping=Us),h}function l(h){let u=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&u++;return u===m}function c(h){const u=h.target;u.removeEventListener("dispose",c);const m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(h){const u=h.target;u.removeEventListener("dispose",f);const m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function t_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function e_(i,t,e,n){const s={},a=new WeakMap;function r(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",r),delete s[h.id];const u=a.get(h);u&&(t.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const u in h)t.update(h[u],i.ARRAY_BUFFER)}function c(d){const h=[],u=d.index,m=d.attributes.position;let _=0;if(m===void 0)return;if(u!==null){const w=u.array;_=u.version;for(let A=0,M=w.length;A<M;A+=3){const S=w[A+0],b=w[A+1],T=w[A+2];h.push(S,b,b,T,T,S)}}else{const w=m.array;_=m.version;for(let A=0,M=w.length/3-1;A<M;A+=3){const S=A+0,b=A+1,T=A+2;h.push(S,b,b,T,T,S)}}const p=new(m.count>=65535?ju:Qu)(h,1);p.version=_;const g=a.get(d);g&&t.remove(g),a.set(d,p)}function f(d){const h=a.get(d);if(h){const u=d.index;u!==null&&h.version<u.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function n_(i,t,e){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,h){i.drawElements(n,h,a,d*r),e.update(h,n,1)}function c(d,h,u){u!==0&&(i.drawElementsInstanced(n,h,a,d*r,u),e.update(h,n,u))}function f(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,d,0,u);let _=0;for(let p=0;p<u;p++)_+=h[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function i_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:ee("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s_(i,t,e){const n=new WeakMap,s=new be;function a(r,o,l){const c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let E=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let A=0;u===!0&&(A=1),m===!0&&(A=2),_===!0&&(A=3);let M=o.attributes.position.count*A,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const b=new Float32Array(M*S*4*d),T=new Ku(b,M,S,d);T.type=Dn,T.needsUpdate=!0;const x=A*4;for(let R=0;R<d;R++){const D=p[R],P=g[R],N=w[R],L=M*S*4*R;for(let H=0;H<D.count;H++){const J=H*x;u===!0&&(s.fromBufferAttribute(D,H),b[L+J+0]=s.x,b[L+J+1]=s.y,b[L+J+2]=s.z,b[L+J+3]=0),m===!0&&(s.fromBufferAttribute(P,H),b[L+J+4]=s.x,b[L+J+5]=s.y,b[L+J+6]=s.z,b[L+J+7]=0),_===!0&&(s.fromBufferAttribute(N,H),b[L+J+8]=s.x,b[L+J+9]=s.y,b[L+J+10]=s.z,b[L+J+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:T,size:new It(M,S)},n.set(o,h),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function a_(i,t,e,n,s){let a=new WeakMap;function r(c){const f=s.render.frame,d=c.geometry,h=t.get(c,d);if(a.get(h)!==f&&(t.update(h),a.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;a.get(u)!==f&&(u.update(),a.set(u,f))}return h}function o(){a=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:o}}const r_={[Fu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[ku]:"CINEON_TONE_MAPPING",[Kl]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[Hu]:"NEUTRAL_TONE_MAPPING",[Bu]:"CUSTOM_TONE_MAPPING"};function o_(i,t,e,n,s,a){const r=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new wn;c.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new sn([0,2,0,0,2,0],2));const f=new qp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(c,f),h=new Cr(-1,1,1,-1,0,1);let u=null,m=null,_=!1,p,g=null,w=[],A=!1;this.setSize=function(M,S){r.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let b=0;b<w.length;b++){const T=w[b];T.setSize&&T.setSize(M,S)}},this.setEffects=function(M){w=M,A=w.length>0&&w[0].isRenderPass===!0;const S=r.width,b=r.height;w.length>0&&o===null&&(o=new gn(S,b,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new gn(S,b,{type:Un,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<w.length;T++){const x=w[T];x.setSize&&x.setSize(S,b)}},this.begin=function(M,S){if(_||M.toneMapping===Wn&&w.length===0)return!1;if(g=S,S!==null){const b=S.width,T=S.height;(r.width!==b||r.height!==T)&&this.setSize(b,T)}return A===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Wn,!0},this.hasRenderPass=function(){return A},this.end=function(M,S){M.toneMapping=p,_=!0;let b=r,T=o;for(let x=0;x<w.length;x++){const E=w[x];E.enabled!==!1&&(E.render(M,T,b,S),E.needsSwap!==!1&&(b=T,T=T===o?l:o))}if(u!==M.outputColorSpace||m!==M.toneMapping){u=M.outputColorSpace,m=M.toneMapping,f.defines={},jt.getTransfer(u)===le&&(f.defines.SRGB_TRANSFER="");const x=r_[m];x&&(f.defines[x]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(g),M.render(d,h),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}const hd=new $e,Tl=new fa(1,1),ud=new Ku,dd=new Sp,fd=new ed,Uh=[],Nh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),kh=new Float32Array(4);function ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Uh[s];if(a===void 0&&(a=new Float32Array(s),Uh[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lr(i,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function h_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function d_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),Fe(e,n)}}function f_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),Fe(e,n)}}function p_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Fe(e,n)}}function m_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function __(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function x_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function v_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function S_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function b_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Tl.compareFunction=e.isReversedDepthBuffer()?ac:sc,a=Tl):a=hd,e.setTexture2D(t||a,s)}function E_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function w_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fd,s)}function T_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ud,s)}function A_(i){switch(i){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return x_;case 5125:return v_;case 36294:return M_;case 36295:return y_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}function R_(i,t){i.uniform1fv(this.addr,t)}function C_(i,t){const e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function P_(i,t){const e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function L_(i,t){const e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function D_(i,t){const e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I_(i,t){const e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U_(i,t){const e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N_(i,t){i.uniform1iv(this.addr,t)}function F_(i,t){i.uniform2iv(this.addr,t)}function O_(i,t){i.uniform3iv(this.addr,t)}function k_(i,t){i.uniform4iv(this.addr,t)}function B_(i,t){i.uniform1uiv(this.addr,t)}function z_(i,t){i.uniform2uiv(this.addr,t)}function H_(i,t){i.uniform3uiv(this.addr,t)}function G_(i,t){i.uniform4uiv(this.addr,t)}function V_(i,t,e){const n=this.cache,s=t.length,a=Lr(e,s);Ne(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl:r=hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function W_(i,t,e){const n=this.cache,s=t.length,a=Lr(e,s);Ne(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||dd,a[r])}function X_(i,t,e){const n=this.cache,s=t.length,a=Lr(e,s);Ne(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||fd,a[r])}function q_(i,t,e){const n=this.cache,s=t.length,a=Lr(e,s);Ne(n,a)||(i.uniform1iv(this.addr,a),Fe(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||ud,a[r])}function Y_(i){switch(i){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return I_;case 35676:return U_;case 5124:case 35670:return N_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return k_;case 5125:return B_;case 36294:return z_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}class $_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}}class Z_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}}class K_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const yo=/(\w+)(\])?(\[|\.)?/g;function Bh(i,t){i.seq.push(t),i.map[t.id]=t}function J_(i,t,e){const n=i.name,s=n.length;for(yo.lastIndex=0;;){const a=yo.exec(n),r=yo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Bh(e,c===void 0?new $_(o,i,t):new Z_(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new K_(o),Bh(e,d)),e=d}}}class pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);J_(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function zh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Q_=37297;let j_=0;function tx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Hh=new Vt;function ex(i){jt._getMatrix(Hh,jt.workingColorSpace,i);const t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case yr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+tx(i.getShaderSource(t),o)}else return a}function nx(i,t){const e=ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const ix={[Fu]:"Linear",[Ou]:"Reinhard",[ku]:"Cineon",[Kl]:"ACESFilmic",[zu]:"AgX",[Hu]:"Neutral",[Bu]:"Custom"};function sx(i,t){const e=ix[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ja=new B;function ax(){jt.getLuminanceCoefficients(Ja);const i=Ja.x.toFixed(4),t=Ja.y.toFixed(4),e=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function ox(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Qs(i){return i!==""}function Vh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(cx,ux)}const hx=new Map;function ux(i,t){let e=$t[t];if(e===void 0){const n=hx.get(t);if(n!==void 0)e=$t[n],Gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Al(e)}const dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(dx,fx)}function fx(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function qh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const px={[cr]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function mx(i){return px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gx={[Xi]:"ENVMAP_TYPE_CUBE",[Us]:"ENVMAP_TYPE_CUBE",[Ar]:"ENVMAP_TYPE_CUBE_UV"};function _x(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":gx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const xx={[Us]:"ENVMAP_MODE_REFRACTION"};function vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Mx={[Nu]:"ENVMAP_BLENDING_MULTIPLY",[kf]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};function yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[i.combine]||"ENVMAP_BLENDING_NONE"}function Sx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bx(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=mx(e),c=_x(e),f=vx(e),d=yx(e),h=Sx(e),u=rx(e),m=ox(a),_=s.createProgram();let p,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qs).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qs).join(`
`),g.length>0&&(g+=`
`)):(p=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),g=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Wn?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),r=Al(r),r=Vh(r,e),r=Wh(r,e),o=Al(o),o=Vh(o,e),o=Wh(o,e),r=Xh(r),o=Xh(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const A=w+p+r,M=w+g+o,S=zh(s,s.VERTEX_SHADER,A),b=zh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,S),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(D){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(b)||"",H=P.trim(),J=N.trim(),$=L.trim();let z=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,b);else{const W=Gh(s,S,"vertex"),G=Gh(s,b,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+W+`
`+G)}else H!==""?Gt("WebGLProgram: Program Info Log:",H):(J===""||$==="")&&(k=!1);k&&(D.diagnostics={runnable:z,programLog:H,vertexShader:{log:J,prefix:p},fragmentShader:{log:$,prefix:g}})}s.deleteShader(S),s.deleteShader(b),x=new pr(s,_),E=lx(s,_)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,Q_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=b,this}let Ex=0;class wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tx(t),e.set(t,n)),n}}class Tx{constructor(t){this.id=Ex++,this.code=t,this.usedTimes=0}}function Ax(i){return i===qi||i===xr||i===vr}function Rx(i,t,e,n,s,a){const r=new lc,o=new wx,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,E,R,D,P,N){const L=D.fog,H=P.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||J,$),k=z&&z.mapping===Ar?z.image.height:null,W=u[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));const G=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=G!==void 0?G.length:0;let lt=0;H.morphAttributes.position!==void 0&&(lt=1),H.morphAttributes.normal!==void 0&&(lt=2),H.morphAttributes.color!==void 0&&(lt=3);let At,Rt,Lt,K;if(W){const pe=Hn[W];At=pe.vertexShader,Rt=pe.fragmentShader}else{At=x.vertexShader,Rt=x.fragmentShader;const pe=o.getVertexShaderStage(x),se=o.getFragmentShaderStage(x);o.update(x,pe,se),Lt=pe.id,K=se.id}const tt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),kt=P.isInstancedMesh===!0,ut=P.isBatchedMesh===!0,Ht=!!x.map,xe=!!x.matcap,Wt=!!z,Jt=!!x.aoMap,ie=!!x.lightMap,Qt=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,Oe=!!x.displacementMap,rn=!!x.emissiveMap,Ee=!!x.metalnessMap,Ae=!!x.roughnessMap,O=x.anisotropy>0,Ge=x.clearcoat>0,re=x.dispersion>0,C=x.retroreflectivity>0,v=x.iridescence>0,V=x.sheen>0,Y=x.transmission>0,Q=O&&!!x.anisotropyMap,ct=Ge&&!!x.clearcoatMap,dt=Ge&&!!x.clearcoatNormalMap,et=Ge&&!!x.clearcoatRoughnessMap,it=v&&!!x.iridescenceMap,ft=v&&!!x.iridescenceThicknessMap,Ut=V&&!!x.sheenColorMap,xt=V&&!!x.sheenRoughnessMap,pt=!!x.specularMap,Nt=!!x.specularColorMap,Bt=!!x.specularIntensityMap,Xt=Y&&!!x.transmissionMap,F=Y&&!!x.thicknessMap,mt=!!x.gradientMap,nt=!!x.alphaMap,gt=x.alphaTest>0,St=!!x.alphaHash,rt=!!x.extensions;let Ot=Wn;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const Ct={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:At,fragmentShader:Rt,defines:x.defines,customVertexShaderID:Lt,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:ut,batchingColor:ut&&P._colorsTexture!==null,instancing:kt,instancingColor:kt&&P.instanceColor!==null,instancingMorph:kt&&P.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ht,matcap:xe,envMap:Wt,envMapMode:Wt&&z.mapping,envMapCubeUVHeight:k,aoMap:Jt,lightMap:ie,bumpMap:Qt,normalMap:Se,displacementMap:Oe,emissiveMap:rn,normalMapObjectSpace:Se&&x.normalMapType===Gf,normalMapTangentSpace:Se&&x.normalMapType===Sl,packedNormalMap:Se&&x.normalMapType===Sl&&Ax(x.normalMap.format),metalnessMap:Ee,roughnessMap:Ae,anisotropy:O,anisotropyMap:Q,clearcoat:Ge,clearcoatMap:ct,clearcoatNormalMap:dt,clearcoatRoughnessMap:et,dispersion:re,retroreflection:C,iridescence:v,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:V,sheenColorMap:Ut,sheenRoughnessMap:xt,specularMap:pt,specularColorMap:Nt,specularIntensityMap:Bt,transmission:Y,transmissionMap:Xt,thicknessMap:F,gradientMap:mt,opaque:x.transparent===!1&&x.blending===sa&&x.alphaToCoverage===!1,alphaMap:nt,alphaTest:gt,alphaHash:St,combine:x.combine,mapUv:Ht&&m(x.map.channel),aoMapUv:Jt&&m(x.aoMap.channel),lightMapUv:ie&&m(x.lightMap.channel),bumpMapUv:Qt&&m(x.bumpMap.channel),normalMapUv:Se&&m(x.normalMap.channel),displacementMapUv:Oe&&m(x.displacementMap.channel),emissiveMapUv:rn&&m(x.emissiveMap.channel),metalnessMapUv:Ee&&m(x.metalnessMap.channel),roughnessMapUv:Ae&&m(x.roughnessMap.channel),anisotropyMapUv:Q&&m(x.anisotropyMap.channel),clearcoatMapUv:ct&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:dt&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:xt&&m(x.sheenRoughnessMap.channel),specularMapUv:pt&&m(x.specularMap.channel),specularColorMapUv:Nt&&m(x.specularColorMap.channel),specularIntensityMapUv:Bt&&m(x.specularIntensityMap.channel),transmissionMapUv:Xt&&m(x.transmissionMap.channel),thicknessMapUv:F&&m(x.thicknessMap.channel),alphaMapUv:nt&&m(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Se||O),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(Ht||nt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:lt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Ht&&x.map.isVideoTexture===!0&&jt.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:rn&&x.emissiveMap.isVideoTexture===!0&&jt.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qn,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:rt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&x.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function p(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)E.push(R),E.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(E,x),w(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function w(x,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function A(x){const E=u[x.type];let R;if(E){const D=Hn[E];R=Vp.clone(D.uniforms)}else R=x.uniforms;return R}function M(x,E){let R=f.get(E);return R!==void 0?++R.usedTimes:(R=new bx(i,E,x,s),c.push(R),f.set(E,R)),R}function S(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:A,acquireProgram:M,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:T}}function Cx(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,m,_,p,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:u,material:m,materialVariant:r(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=u,w.material=m,w.materialVariant=r(h),w.groupOrder=_,w.renderOrder=h.renderOrder,w.z=p,w.group=g),t++,w}function l(h,u,m,_,p,g,w){w.reversedDepth===!0&&(p=-p);const A=o(h,u,m,_,p,g);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(h,u,m,_,p,g){const w=o(h,u,m,_,p,g);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function f(h,u){e.length>1&&e.sort(h||Px),n.length>1&&n.sort(u||Yh),s.length>1&&s.sort(u||Yh)}function d(){for(let h=t,u=i.length;h<u;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:d,sort:f}}function Lx(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new $h,i.set(n,[r])):s>=a.length?(r=new $h,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new qt};break;case"SpotLight":e={position:new B,direction:new B,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Ix(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ux=0;function Nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fx(i){const t=new Dx,e=Ix(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,a=new he,r=new he;function o(c){let f=0,d=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,m=0,_=0,p=0,g=0,w=0,A=0,M=0,S=0,b=0,T=0,x=0,E=0,R=0;c.sort(Nx);for(let P=0,N=c.length;P<N;P++){const L=c[P],H=L.color,J=L.intensity,$=L.distance;let z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===qi?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=H.r*J,d+=H.g*J,h+=H.b*J;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],J);R++}else if(L.isSunLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=G,n.sunShadowMap[m]=z;const ot=W.getViewportCount();for(let lt=0;lt<ot;lt++)n.sunShadowMatrix[_+lt]=W.getMatrix(lt),n.sunShadowCascade[_+lt]=W._cascadeData[lt];_+=ot,m++}n.sun[u]=k,u++}else if(L.isDirectionalLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=L.shadow.matrix,S++}n.directional[p]=k,p++}else if(L.isSpotLight){const k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(H).multiplyScalar(J),k.distance=$,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[w]=k;const W=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,W.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[w]=W.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.spotShadow[w]=G,n.spotShadowMap[w]=z,T++}w++}else if(L.isRectAreaLight){const k=t.get(L);k.color.copy(H).multiplyScalar(J),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=k,A++}else if(L.isPointLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const W=L.shadow,G=e.get(L);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=k,g++}else if(L.isHemisphereLight){const k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(J),k.groundColor.copy(L.groundColor).multiplyScalar(J),n.hemi[M]=k,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;const D=n.hash;(D.sunLength!==u||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==w||D.rectAreaLength!==A||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==S||D.numPointShadows!==b||D.numSpotShadows!==T||D.numSpotMaps!==x||D.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=p,n.spot.length=w,n.rectArea.length=A,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+x-E,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,D.sunLength=u,D.directionalLength=p,D.pointLength=g,D.spotLength=w,D.rectAreaLength=A,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=S,D.numPointShadows=b,D.numSpotShadows=T,D.numSpotMaps=x,D.numLightProbes=R,n.version=Ux++)}function l(c,f){let d=0,h=0,u=0,m=0,_=0,p=0;const g=f.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){const M=c[w];if(M.isSunLight){const S=n.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),h++}else if(M.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Zh(i){const t=new Fx(i),e=[],n=[],s=[];function a(h){d.camera=h,e.length=0,n.length=0,s.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function f(h){t.setupView(e,h)}const d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:f,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function Ox(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Zh(i),t.set(s,[o])):a>=r.length?(o=new Zh(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`,zx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Hx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Kh=new he,qs=new B,So=new B;function Gx(i,t,e){let n=new hc;const s=new It,a=new It,r=new be,o=new Yp,l=new $p,c={},f=e.maxTextureSize,d={[Wi]:un,[un]:Wi,[Qn]:Qn},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:kx,fragmentShader:Bx}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const m=new wn;m.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ue(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(b,T,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===vf&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const E=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ei),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=g!==this.type;N&&T.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=b.length;L<H;L++){const J=b[L],$=J.shadow;if($===void 0){Gt("WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const z=$.getFrameExtents();s.multiply(z),a.copy($.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/z.x),s.x=a.x*z.x,$.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/z.y),s.y=a.y*z.y,$.mapSize.y=a.y));const k=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=k,$.map===null||N===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Es){if(J.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new gn(s.x,s.y,{format:qi,type:Un,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),$.map.texture.name=J.name+".shadowMap",$.map.depthTexture=new fa(s.x,s.y,Dn),$.map.depthTexture.name=J.name+".shadowMapDepth",$.map.depthTexture.format=si,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=He,$.map.depthTexture.magFilter=He}else J.isPointLight?($.map=new cd(s.x),$.map.depthTexture=new zp(s.x,qn)):($.map=new gn(s.x,s.y),$.map.depthTexture=new fa(s.x,s.y,qn)),$.map.depthTexture.name=J.name+".shadowMap",$.map.depthTexture.format=si,this.type===cr?($.map.depthTexture.compareFunction=k?ac:sc,$.map.depthTexture.minFilter=Ye,$.map.depthTexture.magFilter=Ye):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=He,$.map.depthTexture.magFilter=He);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);const W=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();J.isPointLight!==!0&&$.updateMatrices(J,x);for(let G=0;G<W;G++){const ot=$.getCamera(G);if(J.isPointLight){const lt=$.camera,At=$.matrix,Rt=J.distance||lt.far;Rt!==lt.far&&(lt.far=Rt,lt.updateProjectionMatrix()),qs.setFromMatrixPosition(J.matrixWorld),lt.position.copy(qs),So.copy(lt.position),So.add(zx[G]),lt.up.copy(Hx[G]),lt.lookAt(So),lt.updateMatrixWorld(),At.makeTranslation(-qs.x,-qs.y,-qs.z),Kh.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Kh,lt.coordinateSystem,lt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,G),i.clear();else{G===0&&(i.setRenderTarget($.map),i.clear());const lt=$.getViewport(G);r.set(a.x*lt.x,a.y*lt.y,a.x*lt.z,a.y*lt.w),P.viewport(r)}n=$.getFrustum(G),M(T,x,ot,J,this.type)}$.isPointLightShadow!==!0&&this.type===Es&&w($,x),$.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,R,D)};function w(b,T){const x=t.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new gn(s.x,s.y,{format:qi,type:Un}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,x,h,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,x,u,_,null)}function A(b,T,x,E){let R=null;const D=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=x.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=R.uuid,N=T.uuid;let L=c[P];L===void 0&&(L={},c[P]=L);let H=L[N];H===void 0&&(H=R.clone(),L[N]=H,T.addEventListener("dispose",S)),R=H}if(R.visible=T.visible,R.wireframe=T.wireframe,E===Es?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:d[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const P=i.properties.get(R);P.light=x}return R}function M(b,T,x,E,R){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Es)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const N=t.update(b),L=b.material;if(Array.isArray(L)){const H=N.groups;for(let J=0,$=H.length;J<$;J++){const z=H[J],k=L[z.materialIndex];if(k&&k.visible){const W=A(b,k,E,R);b.onBeforeShadow(i,b,T,x,N,W,z),i.renderBufferDirect(x,null,N,W,b,z),b.onAfterShadow(i,b,T,x,N,W,z)}}}else if(L.visible){const H=A(b,L,E,R);b.onBeforeShadow(i,b,T,x,N,H,null),i.renderBufferDirect(x,null,N,H,b,null),b.onAfterShadow(i,b,T,x,N,H,null)}}const P=b.children;for(let N=0,L=P.length;N<L;N++)M(P[N],T,x,E,R)}function S(b){b.target.removeEventListener("dispose",S);for(const x in c){const E=c[x],R=b.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Vx(i,t){function e(){let F=!1;const mt=new be;let nt=null;const gt=new be(0,0,0,0);return{setMask:function(St){nt!==St&&!F&&(i.colorMask(St,St,St,St),nt=St)},setLocked:function(St){F=St},setClear:function(St,rt,Ot,Ct,pe){pe===!0&&(St*=Ct,rt*=Ct,Ot*=Ct),mt.set(St,rt,Ot,Ct),gt.equals(mt)===!1&&(i.clearColor(St,rt,Ot,Ct),gt.copy(mt))},reset:function(){F=!1,nt=null,gt.set(-1,0,0,0)}}}function n(){let F=!1,mt=!1,nt=null,gt=null,St=null;return{setReversed:function(rt){if(mt!==rt){const Ot=t.get("EXT_clip_control");rt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),mt=rt;const Ct=St;St=null,this.setClear(Ct)}},getReversed:function(){return mt},setTest:function(rt){rt?tt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(rt){nt!==rt&&!F&&(i.depthMask(rt),nt=rt)},setFunc:function(rt){if(mt&&(rt=tp[rt]),gt!==rt){switch(rt){case Oo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case la:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=rt}},setLocked:function(rt){F=rt},setClear:function(rt){St!==rt&&(St=rt,mt&&(rt=1-rt),i.clearDepth(rt))},reset:function(){F=!1,nt=null,gt=null,St=null,mt=!1}}}function s(){let F=!1,mt=null,nt=null,gt=null,St=null,rt=null,Ot=null,Ct=null,pe=null;return{setTest:function(se){F||(se?tt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(se){mt!==se&&!F&&(i.stencilMask(se),mt=se)},setFunc:function(se,Tn,Nn){(nt!==se||gt!==Tn||St!==Nn)&&(i.stencilFunc(se,Tn,Nn),nt=se,gt=Tn,St=Nn)},setOp:function(se,Tn,Nn){(rt!==se||Ot!==Tn||Ct!==Nn)&&(i.stencilOp(se,Tn,Nn),rt=se,Ot=Tn,Ct=Nn)},setLocked:function(se){F=se},setClear:function(se){pe!==se&&(i.clearStencil(se),pe=se)},reset:function(){F=!1,mt=null,nt=null,gt=null,St=null,rt=null,Ot=null,Ct=null,pe=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let f={},d={},h={},u=new WeakMap,m=[],_=null,p=!1,g=null,w=null,A=null,M=null,S=null,b=null,T=null,x=new qt(0,0,0),E=0,R=!1,D=null,P=null,N=null,L=null,H=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,z=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=z>=2);let W=null,G={};const ot=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),At=new be().fromArray(ot),Rt=new be().fromArray(lt);function Lt(F,mt,nt,gt){const St=new Uint8Array(4),rt=i.createTexture();i.bindTexture(F,rt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<nt;Ot++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(mt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return rt}const K={};K[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),r.setFunc(la),Qt(!1),Se(Zc),tt(i.CULL_FACE),Jt(ei);function tt(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function ht(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function kt(F,mt){return h[F]!==mt?(i.bindFramebuffer(F,mt),h[F]=mt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=mt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function ut(F,mt){let nt=m,gt=!1;if(F){nt=u.get(mt),nt===void 0&&(nt=[],u.set(mt,nt));const St=F.textures;if(nt.length!==St.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Ot=St.length;rt<Ot;rt++)nt[rt]=i.COLOR_ATTACHMENT0+rt;nt.length=St.length,gt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(nt)}function Ht(F){return _!==F?(i.useProgram(F),_=F,!0):!1}const xe={[vs]:i.FUNC_ADD,[yf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};xe[bf]=i.MIN,xe[Ef]=i.MAX;const Wt={[wf]:i.ZERO,[Tf]:i.ONE,[Af]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Cf]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[Uu]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Nf]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(F,mt,nt,gt,St,rt,Ot,Ct,pe,se){if(F===ei){p===!0&&(ht(i.BLEND),p=!1);return}if(p===!1&&(tt(i.BLEND),p=!0),F!==Mf){if(F!==g||se!==R){if((w!==vs||S!==vs)&&(i.blendEquation(i.FUNC_ADD),w=vs,S=vs),se)switch(F){case sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",F);break}else switch(F){case sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",F);break}A=null,M=null,b=null,T=null,x.set(0,0,0),E=0,g=F,R=se}return}St=St||mt,rt=rt||nt,Ot=Ot||gt,(mt!==w||St!==S)&&(i.blendEquationSeparate(xe[mt],xe[St]),w=mt,S=St),(nt!==A||gt!==M||rt!==b||Ot!==T)&&(i.blendFuncSeparate(Wt[nt],Wt[gt],Wt[rt],Wt[Ot]),A=nt,M=gt,b=rt,T=Ot),(Ct.equals(x)===!1||pe!==E)&&(i.blendColor(Ct.r,Ct.g,Ct.b,pe),x.copy(Ct),E=pe),g=F,R=!1}function ie(F,mt){F.side===Qn?ht(i.CULL_FACE):tt(i.CULL_FACE);let nt=F.side===un;mt&&(nt=!nt),Qt(nt),F.blending===sa&&F.transparent===!1?Jt(ei):Jt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);const gt=F.stencilWrite;o.setTest(gt),gt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),rn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(F){D!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),D=F)}function Se(F){F!==_f?(tt(i.CULL_FACE),F!==P&&(F===Zc?i.cullFace(i.BACK):F===xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),P=F}function Oe(F){F!==N&&($&&i.lineWidth(F),N=F)}function rn(F,mt,nt){F?(tt(i.POLYGON_OFFSET_FILL),(L!==mt||H!==nt)&&(L=mt,H=nt,r.getReversed()&&(mt=-mt),i.polygonOffset(mt,nt))):ht(i.POLYGON_OFFSET_FILL)}function Ee(F){F?tt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Ae(F){F===void 0&&(F=i.TEXTURE0+J-1),W!==F&&(i.activeTexture(F),W=F)}function O(F,mt,nt){nt===void 0&&(W===null?nt=i.TEXTURE0+J-1:nt=W);let gt=G[nt];gt===void 0&&(gt={type:void 0,texture:void 0},G[nt]=gt),(gt.type!==F||gt.texture!==mt)&&(W!==nt&&(i.activeTexture(nt),W=nt),i.bindTexture(F,mt||K[F]),gt.type=F,gt.texture=mt)}function Ge(){const F=G[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function v(){try{i.texSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function V(){try{i.texSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function ct(){try{i.texStorage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function dt(){try{i.texStorage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function et(){try{i.texImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function it(){try{i.texImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function ft(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function Ut(F,mt){d[F]!==mt&&(i.pixelStorei(F,mt),d[F]=mt)}function xt(F){At.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),At.copy(F))}function pt(F){Rt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Rt.copy(F))}function Nt(F,mt){let nt=c.get(mt);nt===void 0&&(nt=new WeakMap,c.set(mt,nt));let gt=nt.get(F);gt===void 0&&(gt=i.getUniformBlockIndex(mt,F.name),nt.set(F,gt))}function Bt(F,mt){const gt=c.get(mt).get(F);l.get(mt)!==gt&&(i.uniformBlockBinding(mt,gt,F.__bindingPointIndex),l.set(mt,gt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},W=null,G={},h={},u=new WeakMap,m=[],_=null,p=!1,g=null,w=null,A=null,M=null,S=null,b=null,T=null,x=new qt(0,0,0),E=0,R=!1,D=null,P=null,N=null,L=null,H=null,At.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:tt,disable:ht,bindFramebuffer:kt,drawBuffers:ut,useProgram:Ht,setBlending:Jt,setMaterial:ie,setFlipSided:Qt,setCullFace:Se,setLineWidth:Oe,setPolygonOffset:rn,setScissorTest:Ee,activeTexture:Ae,bindTexture:O,unbindTexture:Ge,compressedTexImage2D:re,compressedTexImage3D:C,texImage2D:et,texImage3D:it,pixelStorei:Ut,getParameter:ft,updateUBOMapping:Nt,uniformBlockBinding:Bt,texStorage2D:ct,texStorage3D:dt,texSubImage2D:v,texSubImage3D:V,compressedTexSubImage2D:Y,compressedTexSubImage3D:Q,scissor:xt,viewport:pt,reset:Xt}}function Wx(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,f=new WeakMap,d=new Set;let h;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,v){return m?new OffscreenCanvas(C,v):Sr("canvas")}function p(C,v,V){let Y=1;const Q=re(C);if((Q.width>V||Q.height>V)&&(Y=V/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ct=Math.floor(Y*Q.width),dt=Math.floor(Y*Q.height);h===void 0&&(h=_(ct,dt));const et=v?_(ct,dt):h;return et.width=ct,et.height=dt,et.getContext("2d").drawImage(C,0,0,ct,dt),Gt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+dt+")."),et}else return"data"in C&&Gt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function g(C){return C.generateMipmaps}function w(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,v,V,Y,Q,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;Y&&(dt=t.get("EXT_texture_norm16"),dt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=v;if(v===i.RED&&(V===i.FLOAT&&(et=i.R32F),V===i.HALF_FLOAT&&(et=i.R16F),V===i.UNSIGNED_BYTE&&(et=i.R8),V===i.UNSIGNED_SHORT&&dt&&(et=dt.R16_EXT),V===i.SHORT&&dt&&(et=dt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(et=i.R8UI),V===i.UNSIGNED_SHORT&&(et=i.R16UI),V===i.UNSIGNED_INT&&(et=i.R32UI),V===i.BYTE&&(et=i.R8I),V===i.SHORT&&(et=i.R16I),V===i.INT&&(et=i.R32I)),v===i.RG&&(V===i.FLOAT&&(et=i.RG32F),V===i.HALF_FLOAT&&(et=i.RG16F),V===i.UNSIGNED_BYTE&&(et=i.RG8),V===i.UNSIGNED_SHORT&&dt&&(et=dt.RG16_EXT),V===i.SHORT&&dt&&(et=dt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(et=i.RG8UI),V===i.UNSIGNED_SHORT&&(et=i.RG16UI),V===i.UNSIGNED_INT&&(et=i.RG32UI),V===i.BYTE&&(et=i.RG8I),V===i.SHORT&&(et=i.RG16I),V===i.INT&&(et=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(et=i.RGB8UI),V===i.UNSIGNED_SHORT&&(et=i.RGB16UI),V===i.UNSIGNED_INT&&(et=i.RGB32UI),V===i.BYTE&&(et=i.RGB8I),V===i.SHORT&&(et=i.RGB16I),V===i.INT&&(et=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),V===i.UNSIGNED_INT&&(et=i.RGBA32UI),V===i.BYTE&&(et=i.RGBA8I),V===i.SHORT&&(et=i.RGBA16I),V===i.INT&&(et=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_SHORT&&dt&&(et=dt.RGB16_EXT),V===i.SHORT&&dt&&(et=dt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),v===i.RGBA){const it=ct?yr:jt.getTransfer(Q);V===i.FLOAT&&(et=i.RGBA32F),V===i.HALF_FLOAT&&(et=i.RGBA16F),V===i.UNSIGNED_BYTE&&(et=it===le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&dt&&(et=dt.RGBA16_EXT),V===i.SHORT&&dt&&(et=dt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function S(C,v){let V;return C?v===null||v===qn||v===ha?V=i.DEPTH24_STENCIL8:v===Dn?V=i.DEPTH32F_STENCIL8:v===ca&&(V=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===qn||v===ha?V=i.DEPTH_COMPONENT24:v===Dn?V=i.DEPTH_COMPONENT32F:v===ca&&(V=i.DEPTH_COMPONENT16),V}function b(C,v){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==He&&C.minFilter!==Ye?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function T(C){const v=C.target;v.removeEventListener("dispose",T),E(v),v.isVideoTexture&&f.delete(v),v.isHTMLTexture&&d.delete(v)}function x(C){const v=C.target;v.removeEventListener("dispose",x),D(v)}function E(C){const v=n.get(C);if(v.__webglInit===void 0)return;const V=C.source,Y=u.get(V);if(Y){const Q=Y[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&R(C),Object.keys(Y).length===0&&u.delete(V)}n.remove(C)}function R(C){const v=n.get(C);i.deleteTexture(v.__webglTexture);const V=C.source,Y=u.get(V);delete Y[v.__cacheKey],r.memory.textures--}function D(C){const v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let Q=0;Q<v.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const V=C.textures;for(let Y=0,Q=V.length;Y<Q;Y++){const ct=n.get(V[Y]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(V[Y])}n.remove(C)}let P=0;function N(){P=0}function L(){return P}function H(C){P=C}function J(){const C=P;return C>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function $(C){const v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function z(C,v){const V=n.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const Y=C.image;if(Y===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,C,v);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function k(C,v){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ht(V,C,v);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function W(C,v){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ht(V,C,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function G(C,v){const V=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){kt(V,C,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}const ot={[Wo]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},lt={[He]:i.NEAREST,[zf]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},At={[Wf]:i.NEVER,[Zf]:i.ALWAYS,[Xf]:i.LESS,[sc]:i.LEQUAL,[qf]:i.EQUAL,[ac]:i.GEQUAL,[Yf]:i.GREATER,[$f]:i.NOTEQUAL};function Rt(C,v){if(v.type===Dn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ye||v.magFilter===Yr||v.magFilter===Ra||v.magFilter===ki||v.minFilter===Ye||v.minFilter===Yr||v.minFilter===Ra||v.minFilter===ki)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ot[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ot[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ot[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,lt[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,lt[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,At[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===He||v.minFilter!==Ra&&v.minFilter!==ki||v.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Lt(C,v){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",T));const Y=v.source;let Q=u.get(Y);Q===void 0&&(Q={},u.set(Y,Q));const ct=$(v);if(ct!==C.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),Q[ct].usedTimes++;const dt=Q[C.__cacheKey];dt!==void 0&&(Q[C.__cacheKey].usedTimes--,dt.usedTimes===0&&R(v)),C.__cacheKey=ct,C.__webglTexture=Q[ct].texture}return V}function K(C,v,V){return Math.floor(Math.floor(C/V)/v)}function tt(C,v,V,Y){const ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,Y,v.data);else{ct.sort((Ut,xt)=>Ut.start-xt.start);let dt=0;for(let Ut=1;Ut<ct.length;Ut++){const xt=ct[dt],pt=ct[Ut],Nt=xt.start+xt.count,Bt=K(pt.start,v.width,4),Xt=K(xt.start,v.width,4);pt.start<=Nt+1&&Bt===Xt&&K(pt.start+pt.count-1,v.width,4)===Bt?xt.count=Math.max(xt.count,pt.start+pt.count-xt.start):(++dt,ct[dt]=pt)}ct.length=dt+1;const et=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ut=0,xt=ct.length;Ut<xt;Ut++){const pt=ct[Ut],Nt=Math.floor(pt.start/4),Bt=Math.ceil(pt.count/4),Xt=Nt%v.width,F=Math.floor(Nt/v.width),mt=Bt,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Xt,F,mt,nt,V,Y,v.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function ht(C,v,V){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);const Q=Lt(C,v),ct=v.source;e.bindTexture(Y,C.__webglTexture,i.TEXTURE0+V);const dt=n.get(ct);if(ct.version!==dt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const nt=jt.getPrimaries(jt.workingColorSpace),gt=v.colorSpace===xi?null:jt.getPrimaries(v.colorSpace),St=v.colorSpace===xi||nt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let it=p(v.image,!1,s.maxTextureSize);it=Ge(v,it);const ft=a.convert(v.format,v.colorSpace),Ut=a.convert(v.type);let xt=M(v.internalFormat,ft,Ut,v.normalized,v.colorSpace,v.isVideoTexture);Rt(Y,v);let pt;const Nt=v.mipmaps,Bt=v.isVideoTexture!==!0,Xt=dt.__version===void 0||Q===!0,F=ct.dataReady,mt=b(v,it);if(v.isDepthTexture)xt=S(v.format===Bi,v.type),Xt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,xt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,xt,it.width,it.height,0,ft,Ut,null));else if(v.isDataTexture)if(Nt.length>0){Bt&&Xt&&e.texStorage2D(i.TEXTURE_2D,mt,xt,Nt[0].width,Nt[0].height);for(let nt=0,gt=Nt.length;nt<gt;nt++)pt=Nt[nt],Bt?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,pt.width,pt.height,ft,Ut,pt.data):e.texImage2D(i.TEXTURE_2D,nt,xt,pt.width,pt.height,0,ft,Ut,pt.data);v.generateMipmaps=!1}else Bt?(Xt&&e.texStorage2D(i.TEXTURE_2D,mt,xt,it.width,it.height),F&&tt(v,it,ft,Ut)):e.texImage2D(i.TEXTURE_2D,0,xt,it.width,it.height,0,ft,Ut,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Bt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,xt,Nt[0].width,Nt[0].height,it.depth);for(let nt=0,gt=Nt.length;nt<gt;nt++)if(pt=Nt[nt],v.format!==In)if(ft!==null)if(Bt){if(F)if(v.layerUpdates.size>0){const St=Rh(pt.width,pt.height,v.format,v.type);for(const rt of v.layerUpdates){const Ot=pt.data.subarray(rt*St/pt.data.BYTES_PER_ELEMENT,(rt+1)*St/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,rt,pt.width,pt.height,1,ft,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,it.depth,ft,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,xt,pt.width,pt.height,it.depth,0,pt.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,it.depth,ft,Ut,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,xt,pt.width,pt.height,it.depth,0,ft,Ut,pt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Bt&&Xt&&e.texStorage2D(i.TEXTURE_2D,mt,xt,Nt[0].width,Nt[0].height);for(let nt=0,gt=Nt.length;nt<gt;nt++)pt=Nt[nt],v.format!==In?ft!==null?Bt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,xt,pt.width,pt.height,0,pt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,pt.width,pt.height,ft,Ut,pt.data):e.texImage2D(i.TEXTURE_2D,nt,xt,pt.width,pt.height,0,ft,Ut,pt.data)}else if(v.isDataArrayTexture)if(Bt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,xt,it.width,it.height,it.depth),F)if(v.layerUpdates.size>0){const nt=Rh(it.width,it.height,v.format,v.type);for(const gt of v.layerUpdates){const St=it.data.subarray(gt*nt/it.data.BYTES_PER_ELEMENT,(gt+1)*nt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,it.width,it.height,1,ft,Ut,St)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Ut,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,it.width,it.height,it.depth,0,ft,Ut,it.data);else if(v.isData3DTexture)Bt?(Xt&&e.texStorage3D(i.TEXTURE_3D,mt,xt,it.width,it.height,it.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Ut,it.data)):e.texImage3D(i.TEXTURE_3D,0,xt,it.width,it.height,it.depth,0,ft,Ut,it.data);else if(v.isFramebufferTexture){if(Xt)if(Bt)e.texStorage2D(i.TEXTURE_2D,mt,xt,it.width,it.height);else{let nt=it.width,gt=it.height;for(let St=0;St<mt;St++)e.texImage2D(i.TEXTURE_2D,St,xt,nt,gt,0,ft,Ut,null),nt>>=1,gt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),it.parentNode!==nt){nt.appendChild(it),d.add(v),nt.onpaint=gt=>{const St=gt.changedElements;for(const rt of d)St.includes(rt.image)&&(rt.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{const St=i.RGBA,rt=i.RGBA,Ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,St,rt,Ot,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Bt&&Xt){const nt=re(Nt[0]);e.texStorage2D(i.TEXTURE_2D,mt,xt,nt.width,nt.height)}for(let nt=0,gt=Nt.length;nt<gt;nt++)pt=Nt[nt],Bt?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ft,Ut,pt):e.texImage2D(i.TEXTURE_2D,nt,xt,ft,Ut,pt);v.generateMipmaps=!1}else if(Bt){if(Xt){const nt=re(it);e.texStorage2D(i.TEXTURE_2D,mt,xt,nt.width,nt.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ut,it)}else e.texImage2D(i.TEXTURE_2D,0,xt,ft,Ut,it);g(v)&&w(Y),dt.__version=ct.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function kt(C,v,V){if(v.image.length!==6)return;const Y=Lt(C,v),Q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const ct=n.get(Q);if(Q.version!==ct.__version||Y===!0){e.activeTexture(i.TEXTURE0+V);const dt=jt.getPrimaries(jt.workingColorSpace),et=v.colorSpace===xi?null:jt.getPrimaries(v.colorSpace),it=v.colorSpace===xi||dt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const ft=v.isCompressedTexture||v.image[0].isCompressedTexture,Ut=v.image[0]&&v.image[0].isDataTexture,xt=[];for(let rt=0;rt<6;rt++)!ft&&!Ut?xt[rt]=p(v.image[rt],!0,s.maxCubemapSize):xt[rt]=Ut?v.image[rt].image:v.image[rt],xt[rt]=Ge(v,xt[rt]);const pt=xt[0],Nt=a.convert(v.format,v.colorSpace),Bt=a.convert(v.type),Xt=M(v.internalFormat,Nt,Bt,v.normalized,v.colorSpace),F=v.isVideoTexture!==!0,mt=ct.__version===void 0||Y===!0,nt=Q.dataReady;let gt=b(v,pt);Rt(i.TEXTURE_CUBE_MAP,v);let St;if(ft){F&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Xt,pt.width,pt.height);for(let rt=0;rt<6;rt++){St=xt[rt].mipmaps;for(let Ot=0;Ot<St.length;Ot++){const Ct=St[Ot];v.format!==In?Nt!==null?F?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,0,0,Ct.width,Ct.height,Nt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,Xt,Ct.width,Ct.height,0,Ct.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,0,0,Ct.width,Ct.height,Nt,Bt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,Xt,Ct.width,Ct.height,0,Nt,Bt,Ct.data)}}}else{if(St=v.mipmaps,F&&mt){St.length>0&&gt++;const rt=re(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Xt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Ut){F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,xt[rt].width,xt[rt].height,Nt,Bt,xt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Xt,xt[rt].width,xt[rt].height,0,Nt,Bt,xt[rt].data);for(let Ot=0;Ot<St.length;Ot++){const pe=St[Ot].image[rt].image;F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,0,0,pe.width,pe.height,Nt,Bt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,Xt,pe.width,pe.height,0,Nt,Bt,pe.data)}}else{F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Nt,Bt,xt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Xt,Nt,Bt,xt[rt]);for(let Ot=0;Ot<St.length;Ot++){const Ct=St[Ot];F?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,0,0,Nt,Bt,Ct.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,Xt,Nt,Bt,Ct.image[rt])}}}g(v)&&w(i.TEXTURE_CUBE_MAP),ct.__version=Q.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ut(C,v,V,Y,Q,ct){const dt=a.convert(V.format,V.colorSpace),et=a.convert(V.type),it=M(V.internalFormat,dt,et,V.normalized,V.colorSpace),ft=n.get(v),Ut=n.get(V);if(Ut.__renderTarget=v,!ft.__hasExternalTextures){const xt=Math.max(1,v.width>>ct),pt=Math.max(1,v.height>>ct);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,it,xt,pt,v.depth,0,dt,et,null):e.texImage2D(Q,ct,it,xt,pt,0,dt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Ae(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,Ut.__webglTexture,0,Ee(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,Ut.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(C,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){const Y=v.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,ct=S(v.stencilBuffer,Q),dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(v),ct,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(v),ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ct,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,C)}else{const Y=v.textures;for(let Q=0;Q<Y.length;Q++){const ct=Y[Q],dt=a.convert(ct.format,ct.colorSpace),et=a.convert(ct.type),it=M(ct.internalFormat,dt,et,ct.normalized,ct.colorSpace);Ae(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(v),it,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(v),it,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,it,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(C,v,V){const Y=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(v.depthTexture);if(Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,v.depthTexture.addEventListener("dispose",T)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,v.depthTexture);const ft=a.convert(v.depthTexture.format),Ut=a.convert(v.depthTexture.type);let xt;v.depthTexture.format===si?xt=i.DEPTH_COMPONENT24:v.depthTexture.format===Bi&&(xt=i.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,xt,v.width,v.height,0,ft,Ut,null)}}else z(v.depthTexture,0);const ct=Q.__webglTexture,dt=Ee(v),et=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,it=v.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===si)Ae(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,et,ct,0);else if(v.depthTexture.format===Bi)Ae(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,it,et,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(C){const v=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Y}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let Y=0;Y<6;Y++)xe(v.__webglFramebuffer[Y],C,Y);else{const Y=C.texture.mipmaps;Y&&Y.length>0?xe(v.__webglFramebuffer[0],C,0):xe(v.__webglFramebuffer,C,0)}else if(V){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ht(v.__webglDepthbuffer[Y],C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ht(v.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(C,v,V){const Y=n.get(C);v!==void 0&&ut(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Wt(C)}function ie(C){const v=C.texture,V=n.get(C),Y=n.get(v);C.addEventListener("dispose",x);const Q=C.textures,ct=C.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,r.memory.textures++),ct){V.__webglFramebuffer=[];for(let et=0;et<6;et++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[et]=[];for(let it=0;it<v.mipmaps.length;it++)V.__webglFramebuffer[et][it]=i.createFramebuffer()}else V.__webglFramebuffer[et]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let et=0;et<v.mipmaps.length;et++)V.__webglFramebuffer[et]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(dt)for(let et=0,it=Q.length;et<it;et++){const ft=n.get(Q[et]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Ae(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let et=0;et<Q.length;et++){const it=Q[et];V.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[et]);const ft=a.convert(it.format,it.colorSpace),Ut=a.convert(it.type),xt=M(it.internalFormat,ft,Ut,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),pt=Ee(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,xt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,V.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,v);for(let et=0;et<6;et++)if(v.mipmaps&&v.mipmaps.length>0)for(let it=0;it<v.mipmaps.length;it++)ut(V.__webglFramebuffer[et][it],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else ut(V.__webglFramebuffer[et],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);g(v)&&w(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let et=0,it=Q.length;et<it;et++){const ft=Q[et],Ut=n.get(ft);let xt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,Ut.__webglTexture),Rt(xt,ft),ut(V.__webglFramebuffer,C,ft,i.COLOR_ATTACHMENT0+et,xt,0),g(ft)&&w(xt)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Y.__webglTexture),Rt(et,v),v.mipmaps&&v.mipmaps.length>0)for(let it=0;it<v.mipmaps.length;it++)ut(V.__webglFramebuffer[it],C,v,i.COLOR_ATTACHMENT0,et,it);else ut(V.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,et,0);g(v)&&w(et),e.unbindTexture()}C.depthBuffer&&Wt(C)}function Qt(C){const v=C.textures;for(let V=0,Y=v.length;V<Y;V++){const Q=v[V];if(g(Q)){const ct=A(C),dt=n.get(Q).__webglTexture;e.bindTexture(ct,dt),w(ct),e.unbindTexture()}}}const Se=[],Oe=[];function rn(C){if(C.samples>0){if(Ae(C)===!1){const v=C.textures,V=C.width,Y=C.height;let Q=i.COLOR_BUFFER_BIT;const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(C),et=v.length>1;if(et)for(let ft=0;ft<v.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);const it=C.texture.mipmaps;it&&it.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<v.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);const Ut=n.get(v[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,Q,i.NEAREST),l===!0&&(Se.length=0,Oe.length=0,Se.push(i.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(Se.push(ct),Oe.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let ft=0;ft<v.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);const Ut=n.get(v[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ee(C){return Math.min(s.maxSamples,C.samples)}function Ae(C){const v=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function O(C){const v=r.render.frame;f.get(C)!==v&&(f.set(C,v),C.update())}function Ge(C,v){const V=C.colorSpace,Y=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Mr&&V!==xi&&(jt.getTransfer(V)===le?(Y!==In||Q!==hn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",V)),v}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=N,this.getTextureUnits=L,this.setTextureUnits=H,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Jt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Xx(i,t){function e(n,s=xi){let a;const r=jt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===$u)return i.RGB;if(n===In)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(r===le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===hr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===hr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qo||n===Yo||n===$o||n===Zo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===qo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===Jo||n===Qo||n===jo||n===tl||n===xr||n===el)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ko||n===Jo)return r===le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Qo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===jo)return a.COMPRESSED_R11_EAC;if(n===tl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===xr)return a.COMPRESSED_RG11_EAC;if(n===el)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nl||n===il||n===sl||n===al||n===rl||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===nl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===_l||n===xl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===gl)return r===le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===Ml||n===vr||n===yl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===vl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ha?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`;class $x{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new id(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new an({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zx extends Ei{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,m=null;const _=typeof XRWebGLBinding<"u",p=new $x,g={},w=e.getContextAttributes();let A=null,M=null;const S=[],b=[],T=new It;let x=null,E=null;const R=new mn;R.viewport=new be;const D=new mn;D.viewport=new be;const P=[R,D],N=new em;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=S[K];return tt===void 0&&(tt=new to,S[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=S[K];return tt===void 0&&(tt=new to,S[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=S[K];return tt===void 0&&(tt=new to,S[K]=tt),tt.getHandSpace()};function J(K){const tt=b.indexOf(K.inputSource);if(tt===-1)return;const ht=S[tt];ht!==void 0&&(ht.update(K.inputSource,K.frame,c||r),ht.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",z);for(let K=0;K<S.length;K++){const tt=b[K];tt!==null&&(b[K]=null,S[K].disconnect(tt))}L=null,H=null,p.reset();for(const K in g)delete g[K];if(t.setRenderTarget(A),u=null,h=null,d=null,s=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(T.width,T.height,!1),E!==null){const K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",$),s.addEventListener("inputsourceschange",z),w.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,kt=null,ut=null;w.depth&&(ut=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=w.stencil?Bi:si,kt=w.stencil?ha:qn);const Ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:a};d=this.getBinding(),h=d.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new gn(h.textureWidth,h.textureHeight,{format:In,type:hn,depthTexture:new fa(h.textureWidth,h.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ht={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new gn(u.framebufferWidth,u.framebufferHeight,{format:In,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(K){for(let tt=0;tt<K.removed.length;tt++){const ht=K.removed[tt],kt=b.indexOf(ht);kt>=0&&(b[kt]=null,S[kt].disconnect(ht))}for(let tt=0;tt<K.added.length;tt++){const ht=K.added[tt];let kt=b.indexOf(ht);if(kt===-1){for(let Ht=0;Ht<S.length;Ht++)if(Ht>=b.length){b.push(ht),kt=Ht;break}else if(b[Ht]===null){b[Ht]=ht,kt=Ht;break}if(kt===-1)break}const ut=S[kt];ut&&ut.connect(ht)}}const k=new B,W=new B;function G(K,tt,ht){k.setFromMatrixPosition(tt.matrixWorld),W.setFromMatrixPosition(ht.matrixWorld);const kt=k.distanceTo(W),ut=tt.projectionMatrix.elements,Ht=ht.projectionMatrix.elements,xe=ut[14]/(ut[10]-1),Wt=ut[14]/(ut[10]+1),Jt=(ut[9]+1)/ut[5],ie=(ut[9]-1)/ut[5],Qt=(ut[8]-1)/ut[0],Se=(Ht[8]+1)/Ht[0],Oe=xe*Qt,rn=xe*Se,Ee=kt/(-Qt+Se),Ae=Ee*-Qt;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ae),K.translateZ(Ee),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ut[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const O=xe+Ee,Ge=Wt+Ee,re=Oe-Ae,C=rn+(kt-Ae),v=Jt*Wt/Ge*O,V=ie*Wt/Ge*O;K.projectionMatrix.makePerspective(re,C,v,V,O,Ge),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ot(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let tt=K.near,ht=K.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),N.near=D.near=R.near=tt,N.far=D.far=R.far=ht,(L!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,H=N.far),N.layers.mask=K.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;const kt=K.parent,ut=N.cameras;ot(N,kt);for(let Ht=0;Ht<ut.length;Ht++)ot(ut[Ht],kt);ut.length===2?G(N,R,D):N.projectionMatrix.copy(R.projectionMatrix),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),lt(K,N,kt)};function lt(K,tt,ht){ht===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(ht.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=da*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(K){return g[K]};let At=null;function Rt(K,tt){if(f=tt.getViewerPose(c||r),m=tt,f!==null){const ht=f.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let kt=!1;ht.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let Wt=0;Wt<ht.length;Wt++){const Jt=ht[Wt];let ie=null;if(u!==null)ie=u.getViewport(Jt);else{const Se=d.getViewSubImage(h,Jt);ie=Se.viewport,Wt===0&&(t.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(M))}let Qt=P[Wt];Qt===void 0&&(Qt=new mn,Qt.layers.enable(Wt),Qt.viewport=new be,P[Wt]=Qt),Qt.matrix.fromArray(Jt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Jt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ie.x,ie.y,ie.width,ie.height),Wt===0&&(N.matrix.copy(Qt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(Qt)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Wt=d.getDepthInformation(ht[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<ht.length;Wt++){const Jt=ht[Wt].camera;if(Jt){let ie=g[Jt];ie||(ie=new id,g[Jt]=ie);const Qt=d.getCameraImage(Jt);ie.sourceTexture=Qt}}}}for(let ht=0;ht<S.length;ht++){const kt=b[ht],ut=S[ht];kt!==null&&ut!==void 0&&ut.update(kt,tt,c||r)}At&&At(K,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}const Lt=new od;Lt.setAnimationLoop(Rt),this.setAnimationLoop=function(K){At=K},this.dispose=function(){}}}const Kx=new he,pd=new Vt;pd.set(-1,0,0,0,1,0,0,0,1);function Jx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,sd(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,A,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(p,g):g.isMeshLambertMaterial?(a(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(p,g),d(p,g)):g.isMeshPhongMaterial?(a(p,g),f(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(p,g),h(p,g),g.isMeshPhysicalMaterial&&u(p,g,M)):g.isMeshMatcapMaterial?(a(p,g),m(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),_(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,w,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===un&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===un&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const w=t.get(g),A=w.envMap,M=w.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=A*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const w=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const b=S.program;n.uniformBlockBinding(M,b)}function c(M,S){let b=s[M.id];b===void 0&&(p(M),b=f(M),s[M.id]=b,M.addEventListener("dispose",w));const T=S.program;n.updateUBOMapping(M,T);const x=t.render.frame;a[M.id]!==x&&(h(M),a[M.id]=x)}function f(M){const S=d();M.__bindingPointIndex=S;const b=i.createBuffer(),T=M.__size,x=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function d(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const S=s[M.id],b=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let x=0,E=b.length;x<E;x++){const R=b[x];if(Array.isArray(R))for(let D=0,P=R.length;D<P;D++)u(R[D],x,D,T);else u(R,x,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,S,b,T){if(_(M,S,b,T)===!0){const x=M.__offset,E=M.value;if(Array.isArray(E)){let R=0;for(let D=0;D<E.length;D++){const P=E[D],N=g(P);m(P,M.__data,R),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(R+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(E,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,M.__data)}}function m(M,S,b){typeof M=="number"||typeof M=="boolean"?S[0]=M:M.isMatrix3?(S[0]=M.elements[0],S[1]=M.elements[1],S[2]=M.elements[2],S[3]=0,S[4]=M.elements[3],S[5]=M.elements[4],S[6]=M.elements[5],S[7]=0,S[8]=M.elements[6],S[9]=M.elements[7],S[10]=M.elements[8],S[11]=0):ArrayBuffer.isView(M)?S.set(new M.constructor(M.buffer,M.byteOffset,S.length)):M.toArray(S,b)}function _(M,S,b,T){const x=M.value,E=S+"_"+b;if(T[E]===void 0)return typeof x=="number"||typeof x=="boolean"?T[E]=x:ArrayBuffer.isView(x)?T[E]=x.slice():T[E]=x.clone(),!0;{const R=T[E];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return T[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function p(M){const S=M.uniforms;let b=0;const T=16;for(let E=0,R=S.length;E<R;E++){const D=Array.isArray(S[E])?S[E]:[S[E]];for(let P=0,N=D.length;P<N;P++){const L=D[P],H=Array.isArray(L.value)?L.value:[L.value];for(let J=0,$=H.length;J<$;J++){const z=H[J],k=g(z),W=b%T,G=W%k.boundary,ot=W+G;b+=G,ot!==0&&T-ot<k.storage&&(b+=T-ot),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=k.storage}}}const x=b%T;return x>0&&(b+=T-x),M.__size=b,M.__cache={},this}function g(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),S}function w(M){const S=M.target;S.removeEventListener("dispose",w);const b=r.indexOf(S.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function A(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:l,update:c,dispose:A}}const jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function tv(){return kn===null&&(kn=new td(jx,16,16,qi,Un),kn.name="DFG_LUT",kn.minFilter=Ye,kn.magFilter=Ye,kn.wrapS=jn,kn.wrapT=jn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class ev{constructor(t={}){const{canvas:e=Qf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=hn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const _=u,p=new Set([ic,nc,ec]),g=new Set([hn,qn,ca,ha,Ql,jl]),w=new Uint32Array(4),A=new Int32Array(4),M=new B;let S=null,b=null;const T=[],x=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,P=null,N=null,L=null,H=null;this._outputColorSpace=en;let J=0,$=0,z=null,k=-1,W=null;const G=new be,ot=new be;let lt=null;const At=new qt(0);let Rt=0,Lt=e.width,K=e.height,tt=1,ht=null,kt=null;const ut=new be(0,0,Lt,K),Ht=new be(0,0,Lt,K);let xe=!1;const Wt=new hc;let Jt=!1,ie=!1;const Qt=new he,Se=new B,Oe=new be,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function Ae(){return z===null?tt:1}let O=n;function Ge(y,U){return e.getContext(y,U)}let re,C,v,V,Y,Q,ct,dt,et,it,ft,Ut,xt,pt,Nt,Bt,Xt,F,mt,nt,gt,St,rt;try{const y={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zl}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Tn,!1),O===null){const U="webgl2";if(O=Ge(U,y),O===null)throw Ge(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(y){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Tn,!1),ee("WebGLRenderer: "+y.message),y}function Ot(){re=new t_(O),re.init(),gt=new Xx(O,re),C=new Wg(O,re,t,gt),v=new Vx(O,re),C.reversedDepthBuffer&&h&&v.buffers.depth.setReversed(!0),N=O.createFramebuffer(),L=O.createFramebuffer(),H=O.createFramebuffer(),V=new i_(O),Y=new Cx,Q=new Wx(O,re,v,Y,C,gt,V),ct=new jg(R),dt=new am(O),St=new Gg(O,dt),et=new e_(O,dt,V,St),it=new a_(O,et,dt,St,V),F=new s_(O,C,Q),Nt=new Xg(Y),ft=new Rx(R,ct,re,C,St,Nt),Ut=new Jx(R,Y),xt=new Lx,pt=new Ox(re),Xt=new Hg(R,ct,v,it,m,l),Bt=new Gx(R,it,C),rt=new Qx(O,V,C,v),mt=new Vg(O,re,V),nt=new n_(O,re,V),V.programs=ft.programs,R.capabilities=C,R.extensions=re,R.properties=Y,R.renderLists=xt,R.shadowMap=Bt,R.state=v,R.info=V}_!==hn&&(E=new o_(_,e.width,e.height,o,s,a));const Ct=new Zx(R,O);this.xr=Ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const y=re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(y){y!==void 0&&(tt=y,this.setSize(Lt,K,!1))},this.getSize=function(y){return y.set(Lt,K)},this.setSize=function(y,U,Z=!0){if(Ct.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=y,K=U,e.width=Math.floor(y*tt),e.height=Math.floor(U*tt),Z===!0&&(e.style.width=y+"px",e.style.height=U+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Lt*tt,K*tt).floor()},this.setDrawingBufferSize=function(y,U,Z){Lt=y,K=U,tt=Z,e.width=Math.floor(y*Z),e.height=Math.floor(U*Z),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(_===hn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(G)},this.getViewport=function(y){return y.copy(ut)},this.setViewport=function(y,U,Z,X){y.isVector4?ut.set(y.x,y.y,y.z,y.w):ut.set(y,U,Z,X),v.viewport(G.copy(ut).multiplyScalar(tt).round())},this.getScissor=function(y){return y.copy(Ht)},this.setScissor=function(y,U,Z,X){y.isVector4?Ht.set(y.x,y.y,y.z,y.w):Ht.set(y,U,Z,X),v.scissor(ot.copy(Ht).multiplyScalar(tt).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(y){v.setScissorTest(xe=y)},this.setOpaqueSort=function(y){ht=y},this.setTransparentSort=function(y){kt=y},this.getClearColor=function(y){return y.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,Z=!0){let X=0;if(y){let q=!1;if(z!==null){const yt=z.texture.format;q=p.has(yt)}if(q){const yt=z.texture.type,Et=g.has(yt),Mt=Xt.getClearColor(),wt=Xt.getClearAlpha(),Pt=Mt.r,Yt=Mt.g,Kt=Mt.b;Et?(w[0]=Pt,w[1]=Yt,w[2]=Kt,w[3]=wt,O.clearBufferuiv(O.COLOR,0,w)):(A[0]=Pt,A[1]=Yt,A[2]=Kt,A[3]=wt,O.clearBufferiv(O.COLOR,0,A))}else X|=O.COLOR_BUFFER_BIT}U&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),P=y},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Tn,!1),Xt.dispose(),xt.dispose(),pt.dispose(),Y.dispose(),ct.dispose(),it.dispose(),St.dispose(),rt.dispose(),ft.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Bc),Ct.removeEventListener("sessionend",zc),wi.stop()};function pe(y){y.preventDefault(),nh("WebGLRenderer: Context Lost."),D=!0}function se(){nh("WebGLRenderer: Context Restored."),D=!1;const y=V.autoReset,U=Bt.enabled,Z=Bt.autoUpdate,X=Bt.needsUpdate,q=Bt.type;Ot(),V.autoReset=y,Bt.enabled=U,Bt.autoUpdate=Z,Bt.needsUpdate=X,Bt.type=q}function Tn(y){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Nn(y){const U=y.target;U.removeEventListener("dispose",Nn),of(U)}function of(y){lf(y),Y.remove(y)}function lf(y){const U=Y.get(y).programs;U!==void 0&&(U.forEach(function(Z){ft.releaseProgram(Z)}),y.isShaderMaterial&&ft.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,Z,X,q,yt){U===null&&(U=rn);const Et=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=uf(y,U,Z,X,q);v.setMaterial(X,Et);let wt=Z.index,Pt=1;if(X.wireframe===!0){if(wt=et.getWireframeAttribute(Z),wt===void 0)return;Pt=2}const Yt=Z.drawRange,Kt=Z.attributes.position;let Tt=Yt.start*Pt,ae=(Yt.start+Yt.count)*Pt;yt!==null&&(Tt=Math.max(Tt,yt.start*Pt),ae=Math.min(ae,(yt.start+yt.count)*Pt)),wt!==null?(Tt=Math.max(Tt,0),ae=Math.min(ae,wt.count)):Kt!=null&&(Tt=Math.max(Tt,0),ae=Math.min(ae,Kt.count));const Re=ae-Tt;if(Re<0||Re===1/0)return;St.setup(q,X,Mt,Z,wt);let ve,de=mt;if(wt!==null&&(ve=dt.get(wt),de=nt,de.setIndex(ve)),q.isMesh)X.wireframe===!0?(v.setLineWidth(X.wireframeLinewidth*Ae()),de.setMode(O.LINES)):de.setMode(O.TRIANGLES);else if(q.isLine){let Ve=X.linewidth;Ve===void 0&&(Ve=1),v.setLineWidth(Ve*Ae()),q.isLineSegments?de.setMode(O.LINES):q.isLineLoop?de.setMode(O.LINE_LOOP):de.setMode(O.LINE_STRIP)}else q.isPoints?de.setMode(O.POINTS):q.isSprite&&de.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(re.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ve=q._multiDrawStarts,bt=q._multiDrawCounts,Qe=q._multiDrawCount,te=wt?dt.get(wt).bytesPerElement:1,xn=Y.get(X).currentProgram.getUniforms();for(let Fn=0;Fn<Qe;Fn++)xn.setValue(O,"_gl_DrawID",Fn),de.render(Ve[Fn]/te,bt[Fn])}else if(q.isInstancedMesh)de.renderInstances(Tt,Re,q.count);else if(Z.isInstancedBufferGeometry){const Ve=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,bt=Math.min(Z.instanceCount,Ve);de.renderInstances(Tt,Re,bt)}else de.render(Tt,Re)};function kc(y,U,Z,X){P!==null&&y.isNodeMaterial&&P.setObject(X,y),Jt===!0&&Nt.setState(y,Z,!1),y.transparent===!0&&y.side===Qn&&y.forceSinglePass===!1?(y.side=un,y.needsUpdate=!0,Aa(y,U,X),y.side=Wi,y.needsUpdate=!0,Aa(y,U,X),y.side=Qn):Aa(y,U,X)}this.compile=function(y,U,Z=null){Z===null&&(Z=y),P!==null&&P.renderStart(y,U,Z),b=pt.get(Z),b.init(U),x.push(b),Z.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),y!==Z&&y.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),ie=this.localClippingEnabled,Jt=Nt.init(this.clippingPlanes,ie),Jt===!0&&Nt.setGlobalState(this.clippingPlanes,U),P!==null&&Bt.render(b.state.shadowsArray,Z,U);const X=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const yt=q.material;if(yt)if(Array.isArray(yt))for(let Et=0;Et<yt.length;Et++){const Mt=yt[Et];kc(Mt,Z,U,q),X.add(Mt)}else kc(yt,Z,U,q),X.add(yt)}),b=x.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(y,U,Z=null){const X=this.compile(y,U,Z);return new Promise(q=>{function yt(){if(X.forEach(function(Et){const wt=Y.get(Et).currentProgram;(wt===void 0||wt.isReady())&&X.delete(Et)}),X.size===0){q(y);return}setTimeout(yt,10)}re.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Vr=null;function cf(y){Vr&&Vr(y)}function Bc(){wi.stop()}function zc(){wi.start()}const wi=new od;wi.setAnimationLoop(cf),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(y){Vr=y,Ct.setAnimationLoop(y),y===null?wi.stop():wi.start()},Ct.addEventListener("sessionstart",Bc),Ct.addEventListener("sessionend",zc),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(y,U);const Z=Ct.enabled===!0&&Ct.isPresenting===!0,X=E!==null&&(z===null||Z)&&E.begin(R,z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(U),U=Ct.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,U,z),b=pt.get(y,x.length),b.init(U),b.state.textureUnits=Q.getTextureUnits(),x.push(b),Qt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Wt.setFromProjectionMatrix(Qt,Gn,U.reversedDepth),ie=this.localClippingEnabled,Jt=Nt.init(this.clippingPlanes,ie),S=xt.get(y,T.length),S.init(),T.push(S),Ct.enabled===!0&&Ct.isPresenting===!0){const Et=R.xr.getDepthSensingMesh();Et!==null&&Wr(Et,U,-1/0,R.sortObjects)}Wr(y,U,0,R.sortObjects),S.finish(),P!==null&&P.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(ht,kt),Ee=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Ee&&Xt.addToRenderList(S,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Jt===!0&&Nt.beginShadows();const q=b.state.shadowsArray;if(Bt.render(q,y,U),Jt===!0&&Nt.endShadows(),(X&&E.hasRenderPass())===!1){const Et=S.opaque,Mt=S.transmissive;if(b.setupLights(),U.isArrayCamera){const wt=U.cameras;if(Mt.length>0)for(let Pt=0,Yt=wt.length;Pt<Yt;Pt++){const Kt=wt[Pt];Gc(Et,Mt,y,Kt)}Ee&&Xt.render(y);for(let Pt=0,Yt=wt.length;Pt<Yt;Pt++){const Kt=wt[Pt];Hc(S,y,Kt,Kt.viewport)}}else Mt.length>0&&Gc(Et,Mt,y,U),Ee&&Xt.render(y),Hc(S,y,U)}z!==null&&$===0&&(Q.updateMultisampleRenderTarget(z),Q.updateRenderTargetMipmap(z)),X&&E.end(R),y.isScene===!0&&y.onAfterRender(R,y,U),St.resetDefaultState(),k=-1,W=null,x.pop(),x.length>0?(b=x[x.length-1],Q.setTextureUnits(b.state.textureUnits),Jt===!0&&Nt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,T.pop(),T.length>0?S=T[T.length-1]:S=null,P!==null&&P.renderEnd()};function Wr(y,U,Z,X){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLightProbeGrid)b.pushLightProbeGrid(y);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Wt)){X&&Oe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Qt);const Et=it.update(y),Mt=y.material;Mt.visible&&S.push(y,Et,Mt,Z,Oe.z,null,U)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Wt))){const Et=it.update(y),Mt=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Oe.copy(y.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Oe.copy(Et.boundingSphere.center)),Oe.applyMatrix4(y.matrixWorld).applyMatrix4(Qt)),Array.isArray(Mt)){const wt=Et.groups;for(let Pt=0,Yt=wt.length;Pt<Yt;Pt++){const Kt=wt[Pt],Tt=Mt[Kt.materialIndex];Tt&&Tt.visible&&S.push(y,Et,Tt,Z,Oe.z,Kt,U)}}else Mt.visible&&S.push(y,Et,Mt,Z,Oe.z,null,U)}}const yt=y.children;for(let Et=0,Mt=yt.length;Et<Mt;Et++)Wr(yt[Et],U,Z,X)}function Hc(y,U,Z,X){const{opaque:q,transmissive:yt,transparent:Et}=y;b.setupLightsView(Z),Jt===!0&&Nt.setGlobalState(R.clippingPlanes,Z),X&&v.viewport(G.copy(X)),q.length>0&&Ta(q,U,Z),yt.length>0&&Ta(yt,U,Z),Et.length>0&&Ta(Et,U,Z),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Gc(y,U,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){const Tt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new gn(1,1,{generateMipmaps:!0,type:Tt?Un:hn,minFilter:ki,samples:Math.max(4,C.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}const yt=b.state.transmissionRenderTarget[X.id],Et=X.viewport||G;yt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);const Mt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(At),Rt=R.getClearAlpha(),Rt<1&&R.setClearColor(16777215,.5),R.clear(),Ee&&Xt.render(Z);const Yt=R.toneMapping;R.toneMapping=Wn;const Kt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Jt===!0&&Nt.setGlobalState(R.clippingPlanes,X),Ta(y,Z,X),Q.updateMultisampleRenderTarget(yt),Q.updateRenderTargetMipmap(yt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ae=0,Re=U.length;ae<Re;ae++){const ve=U[ae],{object:de,geometry:Ve,material:bt,group:Qe}=ve;if(bt.side===Qn&&de.layers.test(X.layers)){const te=bt.side;bt.side=un,bt.needsUpdate=!0,Vc(de,Z,X,Ve,bt,Qe),bt.side=te,bt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Q.updateMultisampleRenderTarget(yt),Q.updateRenderTargetMipmap(yt))}R.setRenderTarget(Mt,wt,Pt),R.setClearColor(At,Rt),Kt!==void 0&&(X.viewport=Kt),R.toneMapping=Yt}function Ta(y,U,Z){const X=U.isScene===!0?U.overrideMaterial:null;for(let q=0,yt=y.length;q<yt;q++){const Et=y[q],{object:Mt,geometry:wt,group:Pt}=Et;let Yt=Et.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),Mt.layers.test(Z.layers)&&Vc(Mt,U,Z,wt,Yt,Pt)}}function Vc(y,U,Z,X,q,yt){P!==null&&q.isNodeMaterial&&P.setObject(y,q),y.onBeforeRender(R,U,Z,X,q,yt),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(R,U,Z,X,y,yt),q.transparent===!0&&q.side===Qn&&q.forceSinglePass===!1?(q.side=un,q.needsUpdate=!0,R.renderBufferDirect(Z,U,X,q,y,yt),q.side=Wi,q.needsUpdate=!0,R.renderBufferDirect(Z,U,X,q,y,yt),q.side=Qn):R.renderBufferDirect(Z,U,X,q,y,yt),y.onAfterRender(R,U,Z,X,q,yt)}function Aa(y,U,Z){U.isScene!==!0&&(U=rn);const X=Y.get(y),q=b.state.lights,yt=b.state.shadowsArray,Et=q.state.version,Mt=ft.getParameters(y,q.state,yt,U,Z,b.state.lightProbeGridArray),wt=ft.getProgramCacheKey(Mt);let Pt=X.programs;X.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;const Yt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;X.envMap=ct.get(y.envMap||X.environment,Yt),X.envMapRotation=X.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Pt===void 0&&(y.addEventListener("dispose",Nn),Pt=new Map,X.programs=Pt);let Kt=Pt.get(wt);if(Kt!==void 0){if(X.currentProgram===Kt&&X.lightsStateVersion===Et)return Xc(y,Mt),Kt}else Mt.uniforms=ft.getUniforms(y),P!==null&&y.isNodeMaterial&&P.build(y,Z,Mt),y.onBeforeCompile(Mt,R),Kt=ft.acquireProgram(Mt,wt),Pt.set(wt,Kt),X.uniforms=Mt.uniforms;const Tt=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=Nt.uniform),Xc(y,Mt),X.needsLights=ff(y),X.lightsStateVersion=Et,X.needsLights&&(Tt.ambientLightColor.value=q.state.ambient,Tt.lightProbe.value=q.state.probe,Tt.sunLights.value=q.state.sun,Tt.sunLightShadows.value=q.state.sunShadow,Tt.directionalLights.value=q.state.directional,Tt.directionalLightShadows.value=q.state.directionalShadow,Tt.spotLights.value=q.state.spot,Tt.spotLightShadows.value=q.state.spotShadow,Tt.rectAreaLights.value=q.state.rectArea,Tt.ltc_1.value=q.state.rectAreaLTC1,Tt.ltc_2.value=q.state.rectAreaLTC2,Tt.pointLights.value=q.state.point,Tt.pointLightShadows.value=q.state.pointShadow,Tt.hemisphereLights.value=q.state.hemi,Tt.sunShadowMatrix.value=q.state.sunShadowMatrix,Tt.sunShadowCascade.value=q.state.sunShadowCascade,Tt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Tt.spotLightMatrix.value=q.state.spotLightMatrix,Tt.spotLightMap.value=q.state.spotLightMap,Tt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.lightProbeGrid=b.state.lightProbeGridArray.length>0,X.currentProgram=Kt,X.uniformsList=null,Kt}function Wc(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=pr.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Xc(y,U){const Z=Y.get(y);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function hf(y,U){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;M.setFromMatrixPosition(U.matrixWorld);for(let Z=0,X=y.length;Z<X;Z++){const q=y[Z];if(q.texture!==null&&q.boundingBox.containsPoint(M))return q}return null}function uf(y,U,Z,X,q){U.isScene!==!0&&(U=rn),Q.resetTextureUnits();const yt=U.fog,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,Mt=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:jt.workingColorSpace,wt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Pt=ct.get(X.envMap||Et,wt),Yt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Kt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!Z.morphAttributes.position,ae=!!Z.morphAttributes.normal,Re=!!Z.morphAttributes.color;let ve=Wn;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ve=R.toneMapping);const de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ve=de!==void 0?de.length:0,bt=Y.get(X),Qe=b.state.lights;if(Jt===!0&&(ie===!0||y!==W)){const me=y===W&&X.id===k;Nt.setState(X,y,me)}let te=!1;X.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Qe.state.version||bt.outputColorSpace!==Mt||q.isBatchedMesh&&bt.batching===!1||!q.isBatchedMesh&&bt.batching===!0||q.isBatchedMesh&&bt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&bt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&bt.instancing===!1||!q.isInstancedMesh&&bt.instancing===!0||q.isSkinnedMesh&&bt.skinning===!1||!q.isSkinnedMesh&&bt.skinning===!0||q.isInstancedMesh&&bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&bt.instancingMorph===!1&&q.morphTexture!==null||bt.envMap!==Pt||X.fog===!0&&bt.fog!==yt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Nt.numPlanes||bt.numIntersection!==Nt.numIntersection)||bt.vertexAlphas!==Yt||bt.vertexTangents!==Kt||bt.morphTargets!==Tt||bt.morphNormals!==ae||bt.morphColors!==Re||bt.toneMapping!==ve||bt.morphTargetsCount!==Ve||!!bt.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(te=!0):(te=!0,bt.__version=X.version);let xn=bt.currentProgram;te===!0&&(xn=Aa(X,U,q),P&&X.isNodeMaterial&&P.onUpdateProgram(X,xn,bt));let Fn=!1,ri=!1,ts=!1;const ue=xn.getUniforms(),we=bt.uniforms;if(v.useProgram(xn.program)&&(Fn=!0,ri=!0,ts=!0),X.id!==k&&(k=X.id,ri=!0),bt.needsLights){const me=hf(b.state.lightProbeGridArray,q);bt.lightProbeGrid!==me&&(bt.lightProbeGrid=me,ri=!0)}if(Fn||W!==y){v.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ue.setValue(O,"projectionMatrix",y.projectionMatrix),ue.setValue(O,"viewMatrix",y.matrixWorldInverse);const li=ue.map.cameraPosition;li!==void 0&&li.setValue(O,Se.setFromMatrixPosition(y.matrixWorld)),C.logarithmicDepthBuffer&&ue.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ue.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),W!==y&&(W=y,ri=!0,ts=!0)}if(bt.needsLights&&(Qe.state.sunShadowMap.length>0&&ue.setValue(O,"sunShadowMap",Qe.state.sunShadowMap,Q),Qe.state.directionalShadowMap.length>0&&ue.setValue(O,"directionalShadowMap",Qe.state.directionalShadowMap,Q),Qe.state.spotShadowMap.length>0&&ue.setValue(O,"spotShadowMap",Qe.state.spotShadowMap,Q),Qe.state.pointShadowMap.length>0&&ue.setValue(O,"pointShadowMap",Qe.state.pointShadowMap,Q)),q.isSkinnedMesh){ue.setOptional(O,q,"bindMatrix"),ue.setOptional(O,q,"bindMatrixInverse");const me=q.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ue.setValue(O,"boneTexture",me.boneTexture,Q))}q.isBatchedMesh&&(ue.setOptional(O,q,"batchingTexture"),ue.setValue(O,"batchingTexture",q._matricesTexture,Q),ue.setOptional(O,q,"batchingIdTexture"),ue.setValue(O,"batchingIdTexture",q._indirectTexture,Q),ue.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&ue.setValue(O,"batchingColorTexture",q._colorsTexture,Q));const oi=Z.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&F.update(q,Z,xn),(ri||bt.receiveShadow!==q.receiveShadow)&&(bt.receiveShadow=q.receiveShadow,ue.setValue(O,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(we.envMapIntensity.value=U.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=tv()),ri){if(ue.setValue(O,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&df(we,ts),yt&&X.fog===!0&&Ut.refreshFogUniforms(we,yt),Ut.refreshMaterialUniforms(we,X,tt,K,b.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.lightProbeGrid){const me=bt.lightProbeGrid;we.probesSH.value=me.texture,we.probesMin.value.copy(me.boundingBox.min),we.probesMax.value.copy(me.boundingBox.max),we.probesResolution.value.copy(me.resolution)}pr.upload(O,Wc(bt),we,Q)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(pr.upload(O,Wc(bt),we,Q),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ue.setValue(O,"center",q.center),ue.setValue(O,"modelViewMatrix",q.modelViewMatrix),ue.setValue(O,"normalMatrix",q.normalMatrix),ue.setValue(O,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const me=X.uniformsGroups;for(let li=0,es=me.length;li<es;li++){const Yc=me[li];rt.update(Yc,xn),rt.bind(Yc,xn)}}return xn}function df(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function ff(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(y,U,Z){const X=Y.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Y.get(y.texture).__webglTexture=U,Y.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){const Z=Y.get(y);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,Z=0){z=y,J=U,$=Z;let X=null,q=!1,yt=!1;if(y){const Mt=Y.get(y);if(Mt.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(O.FRAMEBUFFER,Mt.__webglFramebuffer),G.copy(y.viewport),ot.copy(y.scissor),lt=y.scissorTest,v.viewport(G),v.scissor(ot),v.setScissorTest(lt),k=-1;return}else if(Mt.__webglFramebuffer===void 0)Q.setupRenderTarget(y);else if(Mt.__hasExternalTextures)Q.rebindTextures(y,Y.get(y.texture).__webglTexture,Y.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Yt=y.depthTexture;if(Mt.__boundDepthTexture!==Yt){if(Yt!==null&&Y.has(Yt)&&(y.width!==Yt.image.width||y.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(y)}}const wt=y.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(yt=!0);const Pt=Y.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pt[U])?X=Pt[U][Z]:X=Pt[U],q=!0):y.samples>0&&Q.useMultisampledRTT(y)===!1?X=Y.get(y).__webglMultisampledFramebuffer:Array.isArray(Pt)?X=Pt[Z]:X=Pt,G.copy(y.viewport),ot.copy(y.scissor),lt=y.scissorTest}else G.copy(ut).multiplyScalar(tt).floor(),ot.copy(Ht).multiplyScalar(tt).floor(),lt=xe;if(Z!==0&&(X=N),v.bindFramebuffer(O.FRAMEBUFFER,X)&&v.drawBuffers(y,X),v.viewport(G),v.scissor(ot),v.setScissorTest(lt),q){const Mt=Y.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,Z)}else if(yt){const Mt=U;for(let wt=0;wt<y.textures.length;wt++){const Pt=Y.get(y.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Pt.__webglTexture,Z,Mt)}}else if(y!==null&&Z!==0){const Mt=Y.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mt.__webglTexture,Z)}k=-1};function qc(y){const U=Y.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=C.textureFormatReadable(y.format),U.__typeReadable=C.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,Z,X,q,yt,Et,Mt=0){if(!(y&&y.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(wt=wt[Et]),wt){v.bindFramebuffer(O.FRAMEBUFFER,wt);try{const Pt=y.textures[Mt],Yt=Pt.format,Kt=Pt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);const Tt=qc(Pt);if(Tt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-X&&Z>=0&&Z<=y.height-q&&O.readPixels(U,Z,X,q,gt.convert(Yt),gt.convert(Kt),yt)}finally{const Pt=z!==null?Y.get(z).__webglFramebuffer:null;v.bindFramebuffer(O.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,U,Z,X,q,yt,Et,Mt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(wt=wt[Et]),wt)if(U>=0&&U<=y.width-X&&Z>=0&&Z<=y.height-q){v.bindFramebuffer(O.FRAMEBUFFER,wt);const Pt=y.textures[Mt],Yt=Pt.format,Kt=Pt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);const Tt=qc(Pt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(U,Z,X,q,gt.convert(Yt),gt.convert(Kt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Re=z!==null?Y.get(z).__webglFramebuffer:null;v.bindFramebuffer(O.FRAMEBUFFER,Re);const ve=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await jf(O,ve,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ae),O.deleteSync(ve),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,Z=0){const X=Math.pow(2,-Z),q=Math.floor(y.image.width*X),yt=Math.floor(y.image.height*X),Et=U!==null?U.x:0,Mt=U!==null?U.y:0;Q.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Et,Mt,q,yt),v.unbindTexture()},this.copyTextureToTexture=function(y,U,Z=null,X=null,q=0,yt=0){let Et,Mt,wt,Pt,Yt,Kt,Tt,ae,Re;const ve=y.isCompressedTexture?y.mipmaps[yt]:y.image;if(Z!==null)Et=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,wt=Z.isBox3?Z.max.z-Z.min.z:1,Pt=Z.min.x,Yt=Z.min.y,Kt=Z.isBox3?Z.min.z:0;else{const we=Math.pow(2,-q);Et=Math.floor(ve.width*we),Mt=Math.floor(ve.height*we),y.isDataArrayTexture?wt=ve.depth:y.isData3DTexture?wt=Math.floor(ve.depth*we):wt=1,Pt=0,Yt=0,Kt=0}X!==null?(Tt=X.x,ae=X.y,Re=X.z):(Tt=0,ae=0,Re=0);const de=gt.convert(U.format),Ve=gt.convert(U.type);let bt;U.isData3DTexture?(Q.setTexture3D(U,0),bt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Q.setTexture2DArray(U,0),bt=O.TEXTURE_2D_ARRAY):(Q.setTexture2D(U,0),bt=O.TEXTURE_2D),v.activeTexture(O.TEXTURE0),v.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),v.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),v.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Qe=v.getParameter(O.UNPACK_ROW_LENGTH),te=v.getParameter(O.UNPACK_IMAGE_HEIGHT),xn=v.getParameter(O.UNPACK_SKIP_PIXELS),Fn=v.getParameter(O.UNPACK_SKIP_ROWS),ri=v.getParameter(O.UNPACK_SKIP_IMAGES);v.pixelStorei(O.UNPACK_ROW_LENGTH,ve.width),v.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ve.height),v.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),v.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),v.pixelStorei(O.UNPACK_SKIP_IMAGES,Kt);const ts=y.isDataArrayTexture||y.isData3DTexture,ue=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const we=Y.get(y),oi=Y.get(U),me=Y.get(we.__renderTarget),li=Y.get(oi.__renderTarget);v.bindFramebuffer(O.READ_FRAMEBUFFER,me.__webglFramebuffer),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let es=0;es<wt;es++)ts&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Y.get(y).__webglTexture,q,Kt+es),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Y.get(U).__webglTexture,yt,Re+es)),O.blitFramebuffer(Pt,Yt,Et,Mt,Tt,ae,Et,Mt,O.DEPTH_BUFFER_BIT,O.NEAREST);v.bindFramebuffer(O.READ_FRAMEBUFFER,null),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||Y.has(y)){const we=Y.get(y),oi=Y.get(U);v.bindFramebuffer(O.READ_FRAMEBUFFER,L),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let me=0;me<wt;me++)ts?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.__webglTexture,q,Kt+me):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,we.__webglTexture,q),ue?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,oi.__webglTexture,yt,Re+me):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,oi.__webglTexture,yt),q!==0?O.blitFramebuffer(Pt,Yt,Et,Mt,Tt,ae,Et,Mt,O.COLOR_BUFFER_BIT,O.NEAREST):ue?O.copyTexSubImage3D(bt,yt,Tt,ae,Re+me,Pt,Yt,Et,Mt):O.copyTexSubImage2D(bt,yt,Tt,ae,Pt,Yt,Et,Mt);v.bindFramebuffer(O.READ_FRAMEBUFFER,null),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ue?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(bt,yt,Tt,ae,Re,Et,Mt,wt,de,Ve,ve.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(bt,yt,Tt,ae,Re,Et,Mt,wt,de,ve.data):O.texSubImage3D(bt,yt,Tt,ae,Re,Et,Mt,wt,de,Ve,ve):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,Tt,ae,Et,Mt,de,Ve,ve.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,Tt,ae,ve.width,ve.height,de,ve.data):O.texSubImage2D(O.TEXTURE_2D,yt,Tt,ae,Et,Mt,de,Ve,ve);v.pixelStorei(O.UNPACK_ROW_LENGTH,Qe),v.pixelStorei(O.UNPACK_IMAGE_HEIGHT,te),v.pixelStorei(O.UNPACK_SKIP_PIXELS,xn),v.pixelStorei(O.UNPACK_SKIP_ROWS,Fn),v.pixelStorei(O.UNPACK_SKIP_IMAGES,ri),yt===0&&U.generateMipmaps&&O.generateMipmap(bt),v.unbindTexture()},this.initRenderTarget=function(y){Y.get(y).__webglFramebuffer===void 0&&Q.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Q.setTextureCube(y,0):y.isData3DTexture?Q.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Q.setTexture2DArray(y,0):Q.setTexture2D(y,0),v.unbindTexture()},this.resetState=function(){J=0,$=0,z=null,v.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const nv="87分版 測尖速",iv={strength:1,speed:3.8,amplified:!0,directions:[0,1,2,3,4,5,6,7],avoidRepeat:!0,avoidAxis:!0,turnSpeed:10,interval:2.5,autonomous:!0,interactive:!0,petSpeed:1,view:0,audio:{hit:.08,snap:.22,reach:.09,cooldown:1,envelopeFrequency:1.3,priority:"bass"},clips:["long:6","long:8","long:1","long:13"],motionBoost:20,particleBoost:30,clipSizes:{"long:1":{object:25,motion:50},"long:2":{object:50,motion:50},"long:3":{object:50,motion:50},"long:4":{object:50,motion:50},"long:5":{object:50,motion:50},"long:6":{object:50,motion:50},"long:7":{object:50,motion:50},"long:8":{object:50,motion:50},"long:9":{object:50,motion:50},"long:10":{object:50,motion:50},"long:11":{object:50,motion:50},"long:12":{object:50,motion:50},"long:13":{object:50,motion:50},"short:1":{object:50,motion:50},"short:2":{object:50,motion:50},"short:3":{object:50,motion:50},"short:8":{object:50,motion:50},"short:11":{object:50,motion:50},"short:12":{object:50,motion:50}},originalFlow:{enabled:!0,idle:.22,sensitivity:1.5,musicGain:.85,attack:.02,release:.1,overlap:.2,accent:1,threshold:.2,cooldown:.15,roles:{"long:1":"flow","long:2":"accent","long:4":"accent","long:9":"accent","long:12":"accent","long:13":"accent","long:3":"flow","long:5":"flow","long:6":"flow","long:7":"flow","long:8":"flow","long:10":"flow","long:11":"flow"},weights:{"long:8":1.3,"long:11":1.3,"long:1":1,"long:2":1,"long:3":1,"long:4":1,"long:5":1,"long:6":1,"long:7":1,"long:9":1,"long:10":1,"long:12":1,"long:13":1},loudnessSize:{enabled:!0,small:0,medium:.65,large:2,mediumAt:.4,largeAt:.9,transition:.2},backgroundMotion:1,accentSeconds:null}},md={name:nv,settings:iv},sv="87分版 尖剌版",av={strength:1,speed:3.8,amplified:!0,directions:[0,1,2,3,4,5,6,7],avoidRepeat:!0,avoidAxis:!0,turnSpeed:10,interval:2.5,autonomous:!0,interactive:!0,petSpeed:1,view:0,audio:{hit:.08,snap:.22,reach:.09,cooldown:1,envelopeFrequency:1.3,priority:"bass"},clips:["long:4","long:5","long:7","long:12"],motionBoost:20,particleBoost:30,clipSizes:{"long:1":{object:25,motion:50},"long:2":{object:50,motion:50},"long:3":{object:50,motion:50},"long:4":{object:50,motion:50},"long:5":{object:50,motion:50},"long:6":{object:50,motion:50},"long:7":{object:50,motion:50},"long:8":{object:50,motion:50},"long:9":{object:50,motion:50},"long:10":{object:50,motion:50},"long:11":{object:50,motion:50},"long:12":{object:50,motion:50},"long:13":{object:50,motion:50},"short:1":{object:50,motion:50},"short:2":{object:50,motion:50},"short:3":{object:50,motion:50},"short:8":{object:50,motion:50},"short:11":{object:50,motion:50},"short:12":{object:50,motion:50}},originalFlow:{enabled:!0,idle:.22,sensitivity:1.5,musicGain:.85,attack:.02,release:.1,overlap:.2,accent:1,threshold:.2,cooldown:.15,roles:{"long:1":"flow","long:2":"accent","long:4":"accent","long:9":"accent","long:12":"both","long:13":"both","long:3":"flow","long:5":"flow","long:6":"flow","long:7":"both","long:8":"flow","long:10":"flow","long:11":"flow"},weights:{"long:8":1.3,"long:11":1.3,"long:1":1,"long:2":1,"long:3":1,"long:4":1,"long:5":1,"long:6":1,"long:7":1,"long:9":1,"long:10":1,"long:12":1,"long:13":1},loudnessSize:{enabled:!0,small:0,medium:.65,large:2,mediumAt:.4,largeAt:.9,transition:.2},backgroundMotion:1,accentSeconds:null}},Rl={name:sv,settings:av},br=[{name:"Pulse",description:"A breath of energy. Expand, soften, return."},{name:"Squash",description:"Weight meets rhythm. Compress and spring back."},{name:"Stretch",description:"Follow the tension. Reach out and recoil."},{name:"Spike Burst",description:"A sharp release. Uneven tendrils break the silhouette."},{name:"Ripple",description:"Small movements. A current across the surface."},{name:"Twist",description:"Turn from within. A fluid, winding gesture."},{name:"Bloom",description:"Open into the moment. Soft lobes unfold."},{name:"Wave",description:"Pass the energy. A rolling wave moves through the body."},{name:"Impact",description:"Gather, strike, release. A moment of maximum energy."},{name:"Flow",description:"Move with the melody. A continuous, trailing gesture."},{name:"Coalesce",description:"Round lobes pull apart, share a liquid bridge, then gather into one body."},{name:"Splash",description:"Heavy drops stretch thin liquid bridges, scatter, then pull back into the body."},{name:"Surge",description:"Heavy liquid lobes open, draw narrow waists, and gather with a scatter of tiny droplets."}],rv=i=>i!=="Ripple";br.filter(i=>rv(i.name));const zi=Math.PI*2,Si=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),pi=(i,t,e)=>Math.exp(-Math.pow(Math.atan2(Math.sin(i-t),Math.cos(i-t))/e,2));function Jh(i){if(i<=0||i>=1)return 0;if(i<.16)return Math.sin(i/.16*Math.PI/2);const t=(i-.16)/.84;return Math.pow(1-t,1.4)*Math.cos(t*Math.PI*.68)}function gd(i){if(i<=0||i>=1)return 0;if(i<.18)return Math.sin(i/.18*Math.PI/2);if(i<.4)return 1;const t=(i-.4)/.6;return 1-t*t*(3-2*t)}function _d(i,t,e,n=0){const s=gd(i)*Si(t),a=[],r=[];if(s<=0)return{arms:a,drops:r};for(let c=0;c<2;c++){const f=e+(c===0?0:2.35+.18*Math.sin(n)),d=s*(c===0?1:.74),h=.12*Math.sin(n+i*5+c),u=(m,_)=>{const p=m*d,g=_*s+h*m*d;return`${p*Math.cos(f)-g*Math.sin(f)},${p*Math.sin(f)+g*Math.cos(f)}`};a.push(`M${u(0,-.065)} C${u(.32,-.11)} ${u(.63,-.24)} ${u(.92,-.13)} C${u(1.12,-.055)} ${u(1.24,-.07)} ${u(1.43,-.14)} C${u(1.65,-.26)} ${u(1.77,-.39)} ${u(1.97,-.23)} C${u(2.22,-.03)} ${u(2.05,.29)} ${u(1.84,.26)} C${u(1.6,.23)} ${u(1.58,.08)} ${u(1.4,.065)} C${u(1.08,.025)} ${u(.86,.19)} ${u(.53,.16)} C${u(.3,.11)} ${u(.15,.07)} ${u(0,.065)} C${u(-.08,.065)} ${u(-.08,-.065)} ${u(0,-.065)} Z`)}const o=Si((i-.09)/.83),l=Math.sin(Math.PI*o);for(let c=0;c<7;c++){const f=e+.64+c*.79+.18*Math.sin(n+c*3.1),d=.65+l*(.65+.7*(.5+.5*Math.sin(n+c*7)))*t,h=(c===2?.16:.045+.055*(.5+.5*Math.cos(n+c*4)))*l*t;h>.001&&r.push({x:Math.cos(f)*d,y:Math.sin(f)*d,rx:h*(1.25+l*.3),ry:h,angle:f})}return{arms:a,drops:r}}function ov(i){if(i<=0||i>=1)return 0;if(i<.23)return Math.sin(i/.23*Math.PI/2);if(i<.51)return 1;const t=(i-.51)/.49;return 1-t*t*(3-2*t)}function lv(i,t,e,n=0){const s=_d(i,t,e+.4,n).drops;if(!s.length)return[];const a=Math.round((3+Math.floor((.5+.5*Math.sin(n))*2.99))*1.5);return Array.from({length:a},(r,o)=>{const l=s[o%s.length],c=o>=s.length?.4:0;return{...l,x:(l.x*Math.cos(c)-l.y*Math.sin(c))*1.22,y:(l.x*Math.sin(c)+l.y*Math.cos(c))*1.22,angle:l.angle+c,rx:l.rx*.48*1.3,ry:l.ry*.48*1.3}})}function Ys(i,t,e,n,s=160,a=0,r=0){const o=Jh(t)*e,l=[],c=-.48+.2*Math.sin(r*.19)+.07*Math.sin(r*.43),f=.5+.5*Math.sin(r*.38),d=.5+.5*Math.sin(r*.29-.8);for(let h=0;h<s;h++){const u=h/s*zi;let m=.79-.018*f+.035*Math.cos(u-c-2.6)+(.24+.065*f)*pi(u,c,.48)+(.12-.025*f)*pi(u,c+2.35,.72)+.085*d*d*pi(u,c+.18,.27),_=1,p=1,g=0,w=0;const A=.8+.16*Math.sin(u*3+a)+.09*Math.cos(u*5-a);if(i==="Surge"){const b=ov(t)*Si(e),T=n+b*.22*Math.sin(t*5+a),x=u-T;m*=1+b*(.24*Math.cos(x)+.22*Math.cos(2*x)-.18),m+=b*.06*Math.sin(3*u+a+t*4)}if(i==="Splash"){const b=gd(t)*e;m-=b*.13;for(let T=0;T<13;T++){const x=n+T*zi/13+.12*Math.sin(a+T*3);m+=b*(.09+.2*(.5+.5*Math.cos(T*5+a)))*pi(u,x,.085)}}if(i==="Coalesce"&&t>0&&t<1){const b=Math.pow(Math.sin(Math.PI*Math.pow(t,.7)),.85),T=Si(e/.85),x=b*T,E=n+.12*Math.sin(t*zi+a)*x,R=u-E,D=1.1*x,P=.88-.72*x,N=D*D+P*P,L=D*D*Math.cos(2*R)+Math.sqrt(Math.max(0,N*N-Math.pow(D,4)*Math.pow(Math.sin(2*R),2))),H=Math.sqrt(Math.max(.001,L)),J=1+.16*x*Math.cos(R)*Math.sin(a+t*4);m=(1-b)*m+b*H*J}if(i==="Pulse"&&(m+=o*(.42+.24*Math.cos(u*5+a)*A)),i==="Squash"&&(_+=o*.8,p-=o*.68,m+=.07*o*Math.sin(7*u+a)),i==="Stretch"&&(m+=o*(1.65*pi(u,n,.24)-.14*(1-pi(u,n,.8)))),i==="Spike Burst"||i==="Impact"){const b=i==="Impact",T=b?Jh(Si((t-.09)/.91))*e:o;b&&t<.15&&(p-=Math.sin(t/.15*Math.PI)*e*.62,_+=Math.sin(t/.15*Math.PI)*e*.3);for(let x=0;x<9;x++){const E=x/9*zi+.11*Math.sin(x*4+a)+n;m+=T*(.62+.76*(.5+.5*Math.sin(x*8.2+a)))*pi(u,E,.12+.025*Math.sin(x+a))}m-=T*.09}i==="Ripple"&&(m+=o*.18*Math.sin(u*11-t*11+a)*(.5+.5*Math.cos(u-n))),i==="Twist"&&(_-=o*.32,p+=o*.55,g=o*.8*Math.sin(Math.sin(u)*3.2+a*.2),m+=o*.04*Math.sin(5*u)),i==="Bloom"&&(m+=o*(.1+.95*Math.pow(.5+.5*Math.cos(6*u+a+.4*Math.sin(u*3)),2)*A)),i==="Wave"&&(_+=o*.45,w=o*.52*Math.sin(Math.cos(u)*3.5-t*7)),i==="Flow"&&(m+=o*1.4*pi(u,n+.3*Math.sin(t*5),.26),g=o*.3*Math.sin(t*5),w=o*.24*Math.cos(t*6));let M=Math.cos(u)*m*_+g,S=Math.sin(u)*m*p+w;if(i==="Squash"||i==="Wave"||i==="Twist"){const b=Math.cos(u)*m,T=Math.sin(u)*m,x=M-b,E=S-T;M=b+x*Math.cos(n)-E*Math.sin(n),S=T+x*Math.sin(n)+E*Math.cos(n)}l.push({x:M,y:S})}return l}function Qh(i,t,e){const n=i.map((s,a)=>{const r=a*zi/i.length,o=Math.cos(r),l=Math.sin(r),c=s.x*o+s.y*l;let f=0;for(const d of t){const h=Si(d[a].x*o+d[a].y*l,.17,2.4);f+=Math.log(h/c)}return Si(c*Math.exp(f/Math.max(1,e)),.17,2.4)});return n.map((s,a)=>{const r=.76*s+.12*(n[(a+n.length-1)%n.length]+n[(a+1)%n.length]),o=a*zi/n.length;return{x:Math.cos(o)*r,y:Math.sin(o)*r}})}function jh(i,t,e,n){const s=Math.ceil(n/.009),a=n/s;for(let r=0;r<s;r++)for(let o=0;o<i.length;o++){const l=o*zi/i.length,c=Math.cos(l),f=Math.sin(l),d=i[o],h=t[o];let u=d.x*c+d.y*f,m=h.x*c+h.y*f;m+=(e[o].x*c+e[o].y*f-u)*1500*a,m*=Math.exp(-36*a),u+=m*a,(u<.16||u>2.45)&&(u=Si(u,.16,2.45),m=0),d.x=c*u,d.y=f*u,h.x=c*m,h.y=f*m}}const gs=(i,t=0,e=1)=>Math.max(t,Math.min(e,Number.isFinite(i)?i:t)),bo=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));class xd{fast=0;bed=0;previous=[0,0,0];flux=0;read(t,e,n,s,a=1){let r=0;for(const c of e)r+=Number.isFinite(c)?c*c:0;const o=n/(t.length*2),l=[[35,220],[220,2200],[2200,1e4]].map(([c,f])=>{let d=0,h=0;for(let u=Math.max(1,Math.ceil(c/o));u<Math.min(t.length,Math.ceil(f/o));u++){const m=Number.isFinite(t[u])?10**(t[u]/20):0;d+=m*m,h++}return Math.sqrt(d/Math.max(1,h))});return this.update(Math.sqrt(r/Math.max(1,e.length)),l,s,a)}update(t,e,n,s=1){n=gs(n,.001,.05),t=Math.max(0,Number.isFinite(t)?t:0)*gs(s,.3,3);const a=gs((t-.0015)/.0045),r=gs(Math.log1p(t*32)/Math.log(9))*a;this.fast=bo(this.fast,r,n,r>this.fast?70:22);const o=gs((this.fast-this.bed-.025)*2.7);this.bed=bo(this.bed,this.fast,n,3);let l=0,c=0,f=0;for(let d=0;d<3;d++){const h=Math.max(0,Number.isFinite(e[d])?e[d]:0);l+=Math.max(0,h-this.previous[d]),c+=h,f+=h*d/2,this.previous[d]=h}return this.flux=bo(this.flux,gs(l*50*(1/60)/n)*a,n,18),{energy:this.fast,contrast:o,flux:this.flux,brightness:c>1e-4?f/c:.5}}}function cv(i,t){const e=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));return i<t.mediumAt?t.small+(t.medium-t.small)*e(i/t.mediumAt):t.medium+(t.large-t.medium)*e((i-t.mediumAt)/(t.largeAt-t.mediumAt))}const Ni=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),tu=(i=50)=>.5+i/100;class Cl{constructor(t=()=>Math.random()){this.random=t}random;voices=[];next=0;energy=0;wait=0;armed=!0;previous="";amplitude=null;step(t,e,n,s,a,r,o,l,c){t=Ni(t,0,.05),this.wait=Math.max(0,this.wait-t);const f=Ni(e.energy),d=f>this.energy?n.attack:n.release;this.energy+=(f-this.energy)*(1-Math.exp(-t/Math.max(.02,d)));const h=n.loudnessSize?.enabled?n.loudnessSize:null;if(h){const E=cv(this.energy,h);this.amplitude??=h.small,this.amplitude+=(E-this.amplitude)*(1-Math.exp(-t/h.transition))}else this.amplitude=null;const u=this.amplitude??1,m=s.filter(E=>(n.weights[E.id]??1)>0),_=new Set(m.map(E=>E.id)),p=E=>n.roles[E.id]??"flow",g=m.filter(E=>p(E)!=="accent"),w=m.filter(E=>p(E)!=="flow");this.voices=this.voices.filter(E=>_.has(E.clip.id)&&E.age<E.duration);const A=E=>{const R=E.filter(N=>N.id!==this.previous),D=R.length?R:E;let P=this.random()*D.reduce((N,L)=>N+(n.weights[L.id]??1),0);return D.find(N=>(P-=n.weights[N.id]??1)<=0)??D.at(-1)},M=(E,R,D)=>{const P={clip:E,age:0,duration:R?n.accentSeconds??.55:l,direction:c(+E.id.split(":")[1]),seed:this.random()*Math.PI*2,accent:R,power:D};return this.voices.push(P),this.previous=E.id,P},S=t*o*(h?1:.55+this.energy*.8);if(this.next-=S,!g.length)this.next=0;else if(this.next<=0||!this.voices.some(E=>!E.accent)){const E=A(g);E&&M(E,!1,1),this.next=Math.max(.12,l*(1-n.overlap))}for(const E of this.voices)E.age+=E.accent?t*(n.accentSeconds==null?o:1):S;e.contrast<n.threshold*.45&&(this.armed=!0);let b;if(this.armed&&this.wait<=0&&e.energy>.04&&e.contrast>n.threshold){this.armed=!1,this.wait=n.cooldown;const E=A(w);if(E&&n.accent>0){const R=M(E,!0,Ni((.35+e.contrast*.65)*n.accent));["Splash","Surge"].includes(E.name)&&(b=R)}}this.voices=this.voices.slice(-7);const T=h?1:Ni(n.idle+this.energy*n.musicGain,0,1);return{layers:this.voices.map(E=>{const R=Ni(E.age/E.duration),D=E.accent?1:Math.sin(Math.PI*R)**.5;return{name:E.clip.name,phase:R,intensity:r*(E.accent?E.power:T),direction:E.direction,seed:E.seed,weight:D*(E.accent?.7:1),motionScale:tu(a[E.clip.id]?.motion)*u*(E.accent?1:n.backgroundMotion??1),objectScale:tu(a[E.clip.id]?.object)}}).filter(E=>E.phase<1),energy:this.energy,amplitude:this.amplitude,spray:b?{name:b.clip.name,intensity:Ni(r*b.power*u),direction:b.direction,seed:b.seed}:null}}}function eu(i,t,e){const n=t.reduce((r,o)=>r+o.weight,0),s=Math.max(1,n),a=i.map(r=>({...r}));for(const r of t){const o=e(r),l=r.weight/s*r.motionScale*Ni(r.intensity/.15);for(let c=0;c<a.length;c++)a[c].x+=(o[c].x-i[c].x)*l,a[c].y+=(o[c].y-i[c].y)*l}return a}class Pl{object=1;motion=1;last=null;step(t,e,n){e&&(this.last=e);const s=this.last?n[this.last]:void 0,a=o=>.5+Math.max(0,Math.min(100,Number.isFinite(o)?o:50))/100,r=1-Math.exp(-Math.max(0,Math.min(.05,t))*12);this.object+=(a(s?.object)-this.object)*r,this.motion+=(a(s?.motion)-this.motion)*r}}const vd=md.settings,Dr={smooth:{name:"圓滑版",source:md.name,settings:vd},spiky:{name:"尖刺版",source:Rl.name,settings:Rl.settings}},ln=160;class Md{constructor(t=vd,e=Math.random){this.settings=t,this.random=e,this.mixer=new Cl(e),this.points=Ys("Idle",0,0,0),this.velocity=this.points.map(()=>({x:0,y:0}))}settings;random;analysis=new xd;mixer;sizing=new Pl;lastDirection=-1;axes=new Map;particles=[];velocity;elapsed=0;points;layers=[];features={energy:0,contrast:0,flux:0,brightness:.5};mixEnergy=0;objectScale=1;accent=0;accentDirection=0;tempo=1;setPreset(t){t!==this.settings&&(this.settings=t,this.mixer=new Cl(this.random),this.sizing=new Pl,this.lastDirection=-1,this.axes.clear(),this.layers=[])}choose=t=>{const e=this.settings,n=e.directions.length?e.directions:[0];let s=n.filter(r=>(!e.avoidRepeat||r!==this.lastDirection)&&(!e.avoidAxis||![2,11].includes(t)||r%4!==this.axes.get(t)));s.length||(s=n);const a=s[Math.floor(this.random()*s.length)];return this.lastDirection=a,this.axes.set(t,a%4),a*Math.PI/4};step(t,e){const n=Math.min(t,.045);this.elapsed+=n,this.particles=this.particles.filter(u=>(u.age+=n)<u.duration);const s=this.settings,a=s.originalFlow,r=e?this.analysis.read(e.spectrum,e.wave,e.sampleRate,n,a.sensitivity):this.analysis.update(0,[0,0,0],n,a.sensitivity);this.features=r;const o=s.clips.map(u=>({id:u,name:br[+u.split(":")[1]-1].name})),l=this.mixer.step(n,r,a,o,s.clipSizes,s.strength,s.speed*this.tempo,s.interval,this.choose);this.layers=l.layers,this.mixEnergy=l.energy,this.accent=0,l.spray&&["Splash","Surge"].includes(l.spray.name)&&(this.particles.push({...l.spray,age:0,duration:.8}),this.particles=this.particles.slice(-4),this.accent=l.spray.intensity,this.accentDirection=l.spray.direction);const c=l.layers.reduce((u,m)=>u+m.weight,0),f=c?l.layers.reduce((u,m)=>u+m.objectScale*m.weight,0)/c:1;this.sizing.step(n,"long:1",{"long:1":{object:(f-.5)*100,motion:50}}),this.objectScale=Math.max(.5,Math.min(1.5,this.sizing.object));const d=Ys("Idle",0,0,0,ln,0,this.elapsed),h=eu(d,l.layers,u=>Ys(u.name,u.phase,u.intensity,u.direction,ln,u.seed,this.elapsed));jh(this.points,this.velocity,Qh(d,[h],1),n)}stepLayers(t,e){const n=Math.min(t,.045);this.elapsed+=n,this.particles=this.particles.filter(o=>(o.age+=n)<o.duration),this.layers=e.layers,this.accent=0;const s=e.spray;s&&["Splash","Surge"].includes(s.name)&&this.settings.clips.some(o=>br[+o.split(":")[1]-1].name===s.name)&&(this.particles.push({...s,age:0,duration:.8}),this.particles=this.particles.slice(-4),this.accent=s.intensity,this.accentDirection=s.direction),this.objectScale=Math.max(.5,Math.min(1.5,e.object));const a=Ys("Idle",0,0,0,ln,0,this.elapsed),r=eu(a,e.layers,o=>Ys(o.name,o.phase,o.intensity,o.direction,ln,o.seed,this.elapsed));jh(this.points,this.velocity,Qh(a,[r],1),n)}radii(t=new Float32Array(ln)){for(let e=0;e<ln;e++)t[e]=Math.hypot(this.points[e].x,this.points[e].y);return t}drops(){const t=[];for(const e of this.particles){const n=e.name==="Surge"?lv(e.age/e.duration,e.intensity,e.direction,e.seed):_d(e.age/e.duration,e.intensity,e.direction,e.seed).drops;t.push(...n)}return t}get activeMotion(){return this.layers.reduce((t,e)=>!t||e.weight>t.weight?e:t,null)?.name??null}}const fc=3,hv=.5,uv=8;function Ir(i){return typeof i=="number"&&Number.isFinite(i)?Math.max(hv,Math.min(uv,i)):fc}function dv(i,t,e,n=1){let s=0,a=0;for(const d of t)s+=d*d,a=Math.max(a,Math.abs(d));const r=Math.sqrt(s/Math.max(1,t.length)),o=Math.max(0,Math.min(1,(r-8e-4)/.0012)),l=o*o*(3-2*o),c=Math.min(Ir(e)*n*l,a>0?.95/a:1),f=c>0?20*Math.log10(c):-1/0;for(let d=0;d<t.length;d++)t[d]*=c;for(let d=0;d<i.length;d++)i[d]+=f}const Li=22050,fv=Math.PI*2,pv=.29,Ll=4096,mv=Float32Array.from({length:Ll},(i,t)=>Math.sin(fv*t/Ll)),Te=i=>mv[(i-Math.floor(i))*Ll|0],$i=i=>440*2**((i-69)/12);function Sa(i){let t=i|0;return()=>(t=Math.imul(t,1664525)+1013904223|0)/2147483648}class Ur{constructor(t){this.seconds=t}seconds;jobs=[];add(t,e,n,s){this.jobs.push({at:t,length:e,gain:n,voice:s})}async finish(t,e=.25){const n=new Float32Array(Math.round(this.seconds*Li));let s=performance.now();for(const{at:h,length:u,gain:m,voice:_}of this.jobs){const p=Math.round(h*Li),g=Math.min(n.length-p,Math.round(u*Li));for(let w=0;w<g;w+=4096){for(let A=w,M=Math.min(g,w+4096);A<M;A++)n[p+A]+=m*_(A/Li);performance.now()-s>8&&(await new Promise(A=>setTimeout(A,0)),s=performance.now())}}const a=Math.round(.05*Li),r=[];for(let h=0;h+a<=n.length;h+=a){let u=0;for(let m=h;m<h+a;m++)u+=n[m]*n[m];r.push(Math.sqrt(u/a))}r.sort((h,u)=>h-u);const o=r[Math.floor(r.length*.95)]||1,l=pv*1.08/o,c=Math.max(1,e*Li),f=t.createBuffer(1,n.length,Li),d=f.getChannelData(0);for(let h=0;h<n.length;h++)d[h]=Math.tanh(n[h]*l)*Math.min(1,h/c,(n.length-h)/c);return f}}const Mi=(i=150,t=46,e=9)=>n=>Te(t*n+(i-t)*(1-Math.exp(-30*n))/30)*Math.exp(-e*n);function Hi(i,t=190,e=18){const n=Sa(i);let s=0;return a=>{const r=n(),o=r-s*.6;return s=r,o*.7*Math.exp(-e*a)+Te(t*a)*.4*Math.exp(-35*a)}}function Vi(i,t=90){const e=Sa(i);let n=0;return s=>{const a=e();return n+=(a-n)*.35,(a-n)*Math.exp(-t*s)}}const pa=(i,t=3,e=1)=>{const n=$i(i);return s=>(Te(n*s)+.3*Te(2*n*s))*Math.min(1,s*200)*Math.exp(-t*s)*Math.min(1,(e-s)*30)},Dl=(i,t=2.2)=>e=>{let n=0;for(const s of i){const a=$i(s);n+=Te(a*e)+.25*Te(2*a*e)*Math.exp(-4*e)}return n/i.length*Math.min(1,e*120)*Math.exp(-t*e)*(.85+.15*Te(5*e))},yd=(i,t)=>e=>{let n=0;for(const s of i){const a=$i(s);n+=Te(a*e)+Te((a+.7)*e)*.6}return n/i.length*Math.min(1,e/.6,(t-e)/.6)},Il=(i,t=9)=>e=>{let n=0;for(const s of i){const a=$i(s);for(let r=1;r<=4;r++)n+=Te(a*r*e)/r}return n/i.length*.5*Math.min(1,e*300)*Math.exp(-t*e)},Sd=i=>{const t=$i(i);return e=>(Te(t*e)+.4*Te(3*t*e)*Math.exp(-10*e))*Math.exp(-7*e)};function gv(i,t){const e=Sa(i);let n=0;return s=>{const a=Math.min(1,s/t),r=e();return n+=(r-n)*(.6-.5*a),(r-n)*a*a}}function bd(i){const n=i.createBuffer(1,Math.round(846720),22050),s=n.getChannelData(0);let a=91;const r=[[130.81,164.81,196],[110,130.81,164.81],[87.31,110,130.81],[98,123.47,146.83]];for(let o=0;o<s.length;o++){const l=o/22050,c=l%.6,f=Math.floor(l/2.4),d=Math.floor(f/4)%4,h=f%16<2,u=f%16>11,m=r[d],_=(h?.2:.65)*Math.exp(-c*24)*Math.sin(2*Math.PI*(43*c+3.8*(1-Math.exp(-c*28)))),p=.19*Math.sin(2*Math.PI*m[0]/2*l)*Math.exp(-c*5),g=m.reduce((M,S)=>M+Math.sin(2*Math.PI*S*l)+.3*Math.sin(2*Math.PI*(S+.6)*l),0)*.025*(.65+.35*Math.sin(l*.6));a=Math.imul(a,1664525)+1013904223|0;const w=a/2147483648*Math.exp(-(l%.3)*95)*(h?.01:u?.11:.055),A=Math.min(1,l*4,(38.4-l)*4);s[o]=Math.tanh((_+p+g+w)*1.3)*A}return n}function _v(i){const t=.4838709677419355,e=t*4,n=36,s=new Ur(n*e+1.5),a=[[57,60,64],[53,57,60],[55,60,64],[55,59,62]],r=[33,29,36,31],o=l=>l<4?"intro":l<8?"build":l<16?"drop":l<20?"break":l<24?"build":l<32?"drop2":"outro";for(let l=0;l<n;l++){const c=o(l),f=l*e,d=(l>>1)%4,h=c==="drop"||c==="drop2";(c==="break"||c==="build"&&l%4===0||c==="intro")&&s.add(f,e+.6,.18,yd(a[d],e+.6));for(let u=0;u<4;u++){const m=f+u*t;if(h?s.add(m,.5,1,Mi(160,45,8)):c==="intro"||c==="outro"?s.add(m,.4,.5,Mi(130,46,11)):c==="build"&&l%4<3&&s.add(m,.4,.45,Mi(130,46,11)),h&&u%2===1&&s.add(m,.3,.45,Hi(l*8+u,220,16)),c!=="break"&&s.add(m+t/2,.2,h?.2:.1,Vi(l*16+u,h?22:70)),h&&s.add(m+t/2,t/2,.5,pa(r[d]+12,4,t/2)),h)for(let _=0;_<4;_++)s.add(m+_*t/4,.05,_%2?.05:.08,Vi(l*64+u*4+_,130))}if(h&&l%2===1)for(const u of[1.5,3.5])s.add(f+u*t,.3,.3,Il(a[d].map(m=>m+12),10));if(c==="build"){const u=l%4,m=[2,4,8,16][u];for(let _=0;_<m*(u===3?.75:1);_++)s.add(f+_*e/m,.2,.12+.08*u+.1*_/m,Hi(l*100+_,230,24));u===0&&s.add(f,e*4,.18,gv(l,e*4))}if(c==="break"||c==="drop2")for(let u=0;u<16;u++)s.add(f+u*t/4,.4,c==="break"?.22:.12,Sd(a[d][u%3]+12*(1+(u>>2)%2)))}return s.finish(i)}function xv(i){const t=.7894736842105263,e=t*4,n=24,s=new Ur(n*e+2),a=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],r=[41,40,38,36],o=c=>(c>>1)*t+(c%2?t*.62:0),l=Sa(7);for(let c=0;c<n;c++){const f=c*e,d=c%4,h=c<4,u=c===12||c===13,m=c>=22,_=c>=14&&!m;if(s.add(f,c===n-1?s.seconds-f:e,.006,()=>l()),s.add(f,e,h||m?.32:.26,Dl(a[d],1.1)),s.add(f+t*2.5,e-t*2.5,.14,Dl(a[d].slice(1),2)),h||u||m){if(u)for(let p=0;p<8;p++)s.add(f+o(p),.1,.05,Vi(c*8+p,110));continue}for(const p of _?[0,1.75,2.5]:[0,2.5])s.add(f+p*t,.5,.75,Mi(110,44,7));for(const p of[1,3])s.add(f+p*t,.35,.3,Hi(c*4+p,170,14));for(let p=0;p<8;p++)s.add(f+o(p),.1,p%2?.05:.08,Vi(c*8+p,100));if(s.add(f,t*2.4,.5,pa(r[d],1.2,t*2.4)),s.add(f+2.5*t,t*1.4,.42,pa(_?r[d]+7:r[d],1.6,t*1.4)),_)for(const[p,g]of[[.5,72],[1.5,69],[2,67],[3,64]])s.add(f+p*t,.8,.12,Sd(g+(d===3?-2:0)))}return s.finish(i)}function vv(i){const t=.5555555555555556,e=t*4,n=t/4,s=33,a=new Ur(s*e+1.5),r=[[52,55,59,62],[57,61,64,67]],o=[[0,40],[3,52],[6,40],[8,43],[10,45],[11,47],[14,52]];for(let l=0;l<s;l++){const c=l*e,f=(l>>1)%2,d=l<2,h=l>=19&&l<23,u=l===10||l===23,m=l===32,_=l>=11&&!h&&!u;if(m){a.add(c,1.2,1,Mi(160,44,5)),a.add(c,1.2,.5,Il(r[0].map(p=>p+12),3)),a.add(c,1.5,.3,Vi(999,6));continue}if(u){for(let p=0;p<16;p++)a.add(c+p*n,.15,.2+p*.02,Hi(l*16+p,260-p*8,20));a.add(c,t,.9,Mi());continue}if(h){a.add(c,.6,1,Mi(140,44,6)),a.add(c+2*t,.5,.5,Hi(l,180,10));for(let p=0;p<8;p++)a.add(c+p*t/2,.08,.06,Vi(l*8+p,120));a.add(c,e,.5,pa(40+(l%2?3:0),.6,e)),a.add(c,e+.4,.2,yd(r[f],e+.4));continue}for(const p of l%4===3?[0,3,6,10]:[0,6,10])a.add(c+p*n,.4,.9,Mi(150,46,10));for(const p of[4,12])a.add(c+p*n,.3,.55,Hi(l*16+p,200,15));if(!d)for(const p of[7,9,15])a.add(c+p*n,.1,.1,Hi(l*16+p,200,30));for(let p=0;p<16;p++)a.add(c+p*n,.06,p%4===2?.1:.05,Vi(l*32+p,p%8===6?30:140));if(!d){for(const[p,g]of o)a.add(c+p*n,n*1.8,.55,pa(g+(f?5:0),6,n*1.8));if(a.add(c+2*n,t,.14,Dl(r[f],4)),_)for(const p of l>=24?[6,11,14]:[6,14])a.add(c+p*n,.25,l>=24?.32:.24,Il(r[f].map(g=>g+12),12))}}return a.finish(i)}const Oi=10,js=4;function Eo(i){const t=i%Oi;return t<js?Math.sin(Math.PI/2*t/js)**2:Math.cos(Math.PI/2*(t-js)/(Oi-js))**2}async function Mv(i){const e=new Ur(120),n=[[62,66,69,73,76],[59,62,66,69,73],[55,59,62,66,73],[57,62,64,69]],s=Sa(5);let a=0,r=0;for(let o=0;o<120;o+=Oi)if(e.add(o,Oi,.22,l=>{const c=o+l,f=Eo(c);return(Te(73.5*c)+.7*Te(73.75*c)+.5*Te(110.25*c))*(.3+.7*f)}),e.add(o,Oi,.35,l=>{const c=s();return a+=(c-a)*.08,r+=(a-r)*.08,r*Eo(o+l)**1.5}),o/Oi%2===1){const l=$i(74+[0,-5,2,-3][(o/Oi/2|0)%4]);e.add(o+js-.6,9,.12,c=>(Te(l*c)+.5*Te(2.76*l*c)*Math.exp(-.6*c)+.25*Te(5.4*l*c)*Math.exp(-1.2*c))*Math.min(1,c*60)*Math.exp(-.35*c)*(.9+.1*Te(3.2*c)))}for(let o=0;o*20<120;o++){const l=o*20,c=Math.min(23,120-l),f=n[o%n.length];e.add(l,c,.3,d=>{let h=0;for(const u of f){const m=$i(u);h+=Te(m*d)+.6*Te((m+.4)*d)}return h/f.length*Math.min(1,d/3,(c-d)/3)*(.1+.9*Eo(l+d))})}return e.finish(i,0)}const Be=[{name:"原版",bpm:100,make:async i=>bd(i)},{name:"電子",bpm:124,make:_v},{name:"慢板",bpm:76,make:xv},{name:"放克",bpm:108,make:vv},{name:"冥想",loop:!0,listen:.2,tempo:.35,make:Mv}],yv=.17,Sv=.05,bv=1.5;class Ev{context=null;analyser=null;listen=null;output=null;sync=null;syncOffset=0;source=null;stream=null;micGain=fc;element=null;url=null;demoBuffer=null;demoStartedAt=0;demoOffset=0;demoSongs=new Map;demoTrack=0;onTrack;spectrum=new Float32Array(1024);wave=new Float32Array(2048);volume=.65;kind=null;label="";paused=!1;repeat="all";playlist=[];trackIndex=0;onEnded;get playlistInfo(){return{index:this.trackIndex,total:this.playlist.length}}setRepeat(t){this.repeat=t}async init(){if(!this.context){const t=window.AudioContext??window.webkitAudioContext;this.context=new t,this.analyser=this.context.createAnalyser(),this.analyser.fftSize=2048,this.analyser.smoothingTimeConstant=0,this.listen=this.context.createGain(),this.listen.connect(this.analyser),this.output=this.context.createGain(),this.output.gain.value=this.volume,this.sync=this.context.createDelay(.5),this.output.connect(this.sync),this.sync.connect(this.context.destination)}await this.context.resume(),this.sync.delayTime.value=this.syncDelay()}syncDelay(){const t=this.context,e=t.outputLatency??t.baseLatency??0,n=Math.max(0,(Number.isFinite(e)?e:0)-Sv);return Math.max(0,Math.min(.5,yv+this.syncOffset-n))}setSyncOffset(t){this.syncOffset=Number.isFinite(t)?t:0,this.sync&&this.context&&this.sync.delayTime.setTargetAtTime(this.syncDelay(),this.context.currentTime,.05)}read(){return!this.analyser||!this.context||this.context.state!=="running"||this.paused||!this.kind?null:(this.analyser.getFloatFrequencyData(this.spectrum),this.analyser.getFloatTimeDomainData(this.wave),this.kind==="mic"&&dv(this.spectrum,this.wave,this.micGain,bv),{spectrum:this.spectrum,wave:this.wave,sampleRate:this.context.sampleRate})}release(){if(this.source){try{this.source instanceof AudioBufferSourceNode&&this.source.stop()}catch{}this.source.disconnect()}this.source=null,this.element&&(this.element.pause(),this.element.src="",this.element=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.url&&(URL.revokeObjectURL(this.url),this.url=null),this.kind=null,this.paused=!1}song(t){let e=this.demoSongs.get(t);return e||(e=Be[t].make(this.context),this.demoSongs.set(t,e)),e}startDemo(t){const e=this.context,n=e.createBufferSource();n.buffer=this.demoBuffer,n.loop=!!Be[this.demoTrack].loop||this.repeat==="one",this.listen.gain.value=Be[this.demoTrack].listen??1,n.connect(this.listen),n.connect(this.output),n.start(0,Math.min(t,this.demoBuffer.duration-.01)),n.onended=()=>{if(!(n!==this.source||this.kind!=="demo"||this.paused)){if(this.repeat==="one"){this.playSong(this.demoTrack);return}if(this.repeat==="off"){this.onEnded?.();return}this.playSong(this.followingSong())}},this.source=n,this.demoStartedAt=e.currentTime-t}followingSong(){const t=Be.map((e,n)=>n).filter(e=>!Be[e].loop);return t[(t.indexOf(this.demoTrack)+1)%t.length]??0}async playSong(t){const e=await this.song(t);if(!(this.kind!=="demo"||this.paused)){if(this.source){const n=this.source;this.source=null;try{n.stop()}catch{}n.disconnect()}this.demoTrack=t,this.demoBuffer=e,this.startDemo(0),this.song(this.followingSong()),this.onTrack?.()}}async demo(t){await this.init();const e=t??(this.kind==="demo"?(this.demoTrack+1)%Be.length:this.demoTrack),n=await this.song(e);this.release(),this.demoTrack=e,this.demoBuffer=n,this.startDemo(0),this.kind="demo",this.label="Demo",this.song(this.followingSong())}get demoSong(){return{index:this.demoTrack,total:Be.length,...Be[this.demoTrack]}}async files(t){t.length&&(this.playlist=t,this.trackIndex=0,await this.playPlaylistIndex(0))}async file(t){await this.files([t])}async playPlaylistIndex(t){const e=this.playlist[t];if(!e)return;await this.init(),this.release(),this.trackIndex=t,this.url=URL.createObjectURL(e);const n=new Audio(this.url);n.preload="auto",n.onended=()=>{if(this.kind==="file"){if(this.repeat==="one"){n.currentTime=0,n.play();return}if(this.trackIndex+1<this.playlist.length){this.playPlaylistIndex(this.trackIndex+1).then(()=>this.onTrack?.());return}if(this.repeat==="all"&&this.playlist.length>0){this.playPlaylistIndex(0).then(()=>this.onTrack?.());return}this.onEnded?.()}},this.element=n,this.source=this.context.createMediaElementSource(n),this.listen.gain.value=1,this.source.connect(this.listen),this.source.connect(this.output),await n.play(),this.kind="file",this.label=this.playlist.length>1?`${t+1}/${this.playlist.length} · ${e.name}`:e.name}async nextTrack(){this.kind==="file"&&this.playlist.length>1?(await this.playPlaylistIndex((this.trackIndex+1)%this.playlist.length),this.onTrack?.()):this.kind==="demo"&&(await this.demo((this.demoTrack+1)%Be.length),this.onTrack?.())}async prevTrack(){this.kind==="file"&&this.playlist.length>1?(await this.playPlaylistIndex((this.trackIndex-1+this.playlist.length)%this.playlist.length),this.onTrack?.()):this.kind==="demo"&&(await this.demo((this.demoTrack-1+Be.length)%Be.length),this.onTrack?.())}async microphone(){await this.init();const t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});this.release(),this.stream=t,this.source=this.context.createMediaStreamSource(t),this.listen.gain.value=1,this.source.connect(this.listen),t.getAudioTracks()[0]?.addEventListener("ended",()=>this.onEnded?.()),this.kind="mic",this.label="麥克風"}setMicSensitivity(t){this.micGain=Ir(t)}async setPaused(t){if(!(!this.kind||!this.context||t===this.paused)&&(this.paused=t,this.kind==="file"&&this.element&&(t?this.element.pause():(await this.context.resume(),await this.element.play())),this.kind==="mic"&&!t&&await this.context.resume(),this.kind==="demo"))if(t){const e=this.context.currentTime-this.demoStartedAt;this.demoOffset=Be[this.demoTrack].loop?e%this.demoBuffer.duration:e;const n=this.source;n.stop(),n.disconnect(),this.source=null}else await this.context.resume(),this.startDemo(this.demoOffset)}setVolume(t){this.volume=t,this.output&&this.context&&this.output.gain.setTargetAtTime(t,this.context.currentTime,.05)}get playback(){if(this.element)return{position:this.element.currentTime,duration:Number.isFinite(this.element.duration)?this.element.duration:0};if(this.kind==="demo"&&this.context&&this.demoBuffer){const t=this.demoBuffer.duration,e=this.paused?this.demoOffset:this.context.currentTime-this.demoStartedAt;return{position:Be[this.demoTrack].loop||this.repeat==="one"?(e%t+t)%t:Math.max(0,Math.min(t,e)),duration:t}}return{position:0,duration:0}}seek(t){const{duration:e}=this.playback;if(!e)return;const n=Math.max(0,Math.min(e-.01,t));if(this.element)this.element.currentTime=n;else if(this.kind==="demo"){if(this.paused){this.demoOffset=n;return}const s=this.source;s.stop(),s.disconnect(),this.startDemo(n)}}stop(){this.release()}}const nu={type:"change"},pc={type:"start"},Ed={type:"end"},Qa=new cc,iu=new zn,wv=Math.cos(70*Ls.DEG2RAD),Le=new B,on=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wo=1e-6;class Tv extends im{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new ai,this._lastTargetPosition=new B,this._quat=new ai().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wl,this._sphericalDelta=new wl,this._scale=1,this._panOffset=new B,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new B,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Rv.bind(this),this._onPointerDown=Av.bind(this),this._onPointerUp=Cv.bind(this),this._onContextMenu=Fv.bind(this),this._onMouseWheel=Dv.bind(this),this._onKeyDown=Iv.bind(this),this._onTouchStart=Uv.bind(this),this._onTouchMove=Nv.bind(this),this._onMouseDown=Pv.bind(this),this._onMouseMove=Lv.bind(this),this._interceptControlDown=Ov.bind(this),this._interceptControlUp=kv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();const t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nu),this.update(),this.state=ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=on:n>Math.PI&&(n-=on),s<-Math.PI?s+=on:s>Math.PI&&(s-=on),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Le.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Qa.origin.copy(this.object.position),Qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qa.direction))<wv?this.object.lookAt(this.target):(iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qa.intersectPlane(iu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>wo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wo||this._lastTargetPosition.distanceToSquared(this.target)>wo?(this.dispatchEvent(nu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?on/60*this.autoRotateSpeed*t:on/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Le.copy(s).sub(this.target);let a=Le.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,a=e-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new It,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Av(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Rv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Cv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ed),this.state=ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Pv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case Cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case Cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(pc)}function Lv(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(pc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ed))}function Iv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Uv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(pc)}function Nv(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function Fv(i){this.enabled!==!1&&i.preventDefault()}function Ov(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const mi=512,Bv=.62,su={value:.15,width:7},zv=.022,Hv=.003,Gv=[{azimuth:[-150,-110],elevation:[-4,22],value:.32},{azimuth:[105,140],elevation:[-2,16],value:.22}],To={azimuth:[-78,-30],elevation:[30,35],value:1.35},ja={azimuth:58,elevation:26,radius:2.2,value:1.6},tr=180/Math.PI,Ul=(i,t)=>{const e=Math.min(1,Math.max(0,t/i+.5));return e*e*(3-2*e)},er=(i,[t,e],n)=>Ul(n,i-t)*Ul(n,e-i);function Vv(i,t,e,n){const s=Math.asin(Math.max(-1,Math.min(1,t)))*tr,a=Math.atan2(i,-e)*tr;let r=s<0?zv:Hv;r+=su.value*Math.exp(-((s/su.width)**2))*(.55+.45*Math.cos(a/tr));for(const c of Gv)r+=c.value*er(a,c.azimuth,3)*er(s,c.elevation,3);r+=To.value*er(a,To.azimuth,n)*er(s,To.elevation,n);const o=(a-ja.azimuth)*Math.cos(s/tr),l=s-ja.elevation;return r+=ja.value*Ul(n*.6,ja.radius-Math.hypot(o,l)),r}function Wv(i,t,e,n){const s=(x,E,R)=>Math.max(0,i*x+t*E+e*R),a=Math.max(.6,Math.min(1.6,2.2/Math.max(.7,n))),r=.5+.5*t,o=.86+.14*(-i*.7+e*.4),l=(.09+.27*Math.pow(r,1.35))*o;let c=l*.92,f=l*.97,d=l*1.05;const h=s(-.54,.72,.44),u=Math.pow(h,3.2)*.55,m=Math.pow(h,20*a)*1.05,_=Math.pow(h,110*a)*1.15;c+=u*.95+(m+_)*.99,f+=u*.99+(m+_)*1,d+=u*1.05+(m+_)*1.03;const p=s(.68,.48,.55),g=Math.pow(p,4.5)*.34,w=Math.pow(p,34*a)*.52;c+=g*.9+w*.94,f+=g*.96+w*.98,d+=g*1.06+w*1.05;const A=s(.16,.86,-.48),M=Math.pow(A,7)*.42,S=Math.pow(A,42*a)*.65;c+=(M+S)*.96,f+=(M+S)*.99,d+=(M+S)*1.04;const b=s(.45,-.62,.64),T=Math.pow(b,3)*.18;return c+=T*1.08,f+=T*.99,d+=T*.88,[c,f,d]}function Ao(i,t,e="chrome"){const n=t?.image??document.createElement("canvas");n.width=n.height=mi;const s=n.getContext("2d"),a=s.createImageData(mi,mi),r=Math.min(1,Math.max(0,i)),o=e==="matte"?14-5*r:e==="mercury"?2.4-1.7*r:4-3.4*r,l=e==="matte"?.34:Bv,c=d=>{const h=d/(1+d*.22),u=h<=.0031308?12.92*h:1.055*Math.pow(Math.min(1,h),1/2.4)-.055;return Math.round(Math.min(1,Math.max(0,u))*255)};for(let d=0;d<mi;d++)for(let h=0;h<mi;h++){const u=(h+.5)/mi*2-1,m=1-(d+.5)/mi*2,_=u*u+m*m,p=(d*mi+h)*4;if(_>1){a.data[p]=a.data[p+1]=a.data[p+2]=0,a.data[p+3]=255;continue}const g=Math.sqrt(1-_),w=2*g*u,A=2*g*m,M=2*g*g-1;if(e==="mercury"){const[S,b,T]=Wv(w,A,M,o),x=.94;a.data[p]=c(Math.max(0,S*x)),a.data[p+1]=c(Math.max(0,b*x)),a.data[p+2]=c(Math.max(0,T*x))}else{let S=Vv(w,A,M,o);e==="matte"&&(S=Math.min(.45,S*.42)+.025*(.5+.5*m));const b=Math.max(0,l*S),T=b<=.0031308?12.92*b:1.055*Math.pow(Math.min(1,b),1/2.4)-.055,x=Math.round(Math.min(1,T)*255);a.data[p]=a.data[p+1]=a.data[p+2]=x}a.data[p+3]=255}s.putImageData(a,0,0);const f=t??new nd(n);return f.colorSpace=en,f.needsUpdate=!0,f}const De=160,mr=2,ge=De*mr,Di=30,_s=Math.PI*2,Xv=1/240,qv=.06,Yv=24,_t=96,Ie=3.6,oe=2*Ie/_t,Ro=[-1,1,-_t,_t],Ii=.12,au=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};class $v{mesh;geometry=new wn;position;ringS=new Float32Array(Di+1);cos=new Float32Array(ge);sin=new Float32Array(ge);radii=new Float32Array(ge);edgeX=new Float32Array(De);edgeZ=new Float32Array(De);segX=new Float32Array(De);segZ=new Float32Array(De);segInv=new Float32Array(De);segLen=new Float32Array(De);cellStart=new Int32Array(_t*_t+1);cellItems=new Int32Array(De*64);fill=new Int32Array(_t*_t);box=new Int32Array(4);lo=0;hi=_t;normal;index;u=new Float32Array(_t*_t);phi=new Float32Array(_t*_t);diag=new Float32Array(_t*_t);band=new Uint8Array(_t*_t);su=new Float64Array(3);se=new Float64Array(3);gy=new Float32Array(_t*_t);gv=new Float32Array(_t*_t);gin=new Uint8Array(_t*_t);tmp=new Float32Array(_t*_t);restArea=0;q=1;vq=0;sx=0;lastH=0;lastRef=1;sz=0;vsx=0;vsz=0;cx=0;cz=0;cvx=0;cvz=0;started=!1;meanRadius=1;maxRadius=1;cost=0;constructor(t){const e=1+ge*Di;this.position=new Float32Array(e*3);for(let a=0;a<=Di;a++)this.ringS[a]=Math.sin(Math.PI/2*(a/Di));for(let a=0;a<ge;a++)this.cos[a]=Math.cos(a/ge*_s),this.sin[a]=Math.sin(a/ge*_s);const n=[],s=(a,r)=>1+(r-1)*ge+(a%ge+ge)%ge;for(let a=0;a<ge;a++)n.push(0,s(a+1,1),s(a,1));for(let a=1;a<Di;a++)for(let r=0;r<ge;r++){const o=s(r,a),l=s(r+1,a),c=s(r,a+1),f=s(r+1,a+1);n.push(o,l,f,o,f,c)}this.index=new Uint32Array(n),this.normal=new Float32Array(e*3),this.geometry.setIndex(new _n(this.index,1)),this.geometry.setAttribute("position",new _n(this.position,3).setUsage(jc)),this.geometry.setAttribute("normal",new _n(this.normal,3).setUsage(jc)),this.mesh=new Ue(this.geometry,t),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1}get height(){return this.lastH}swayAt(t,e){const n=Math.min(1.6,Math.max(0,t)/this.lastRef),s=n*Math.sqrt(n);return e.x=this.sx*s,e.z=this.sz*s,e}excite(t,e,n,s=.45){const a=s*s;for(let r=0;r<_t;r++)for(let o=0;o<_t;o++){const l=r*_t+o;if(!this.gin[l])continue;const c=-Ie+(o+.5)*oe-t,f=-Ie+(r+.5)*oe-e;this.gv[l]+=n*Math.exp(-(c*c+f*f)/a)}}carried={x:0,z:0};nudge(t,e){this.vq-=t*2.4,this.vsx+=Math.cos(e)*t*1.6,this.vsz+=Math.sin(e)*t*1.6}indexSegments(){const t=this.cellStart,e=this.cellItems,n=Ii+oe;t.fill(0);const s=(o,l)=>{const c=(o+1)%De;l[0]=Math.max(0,Math.floor((Math.min(this.edgeX[o],this.edgeX[c])-n+Ie)/oe)),l[1]=Math.min(_t-1,Math.floor((Math.max(this.edgeX[o],this.edgeX[c])+n+Ie)/oe)),l[2]=Math.max(0,Math.floor((Math.min(this.edgeZ[o],this.edgeZ[c])-n+Ie)/oe)),l[3]=Math.min(_t-1,Math.floor((Math.max(this.edgeZ[o],this.edgeZ[c])+n+Ie)/oe))},a=this.box;for(let o=0;o<De;o++){s(o,a);for(let l=a[2];l<=a[3];l++)for(let c=a[0];c<=a[1];c++)t[l*_t+c+1]++}for(let o=0;o<_t*_t;o++)t[o+1]+=t[o];const r=this.fill;r.set(t.subarray(0,_t*_t));for(let o=0;o<De;o++){s(o,a);for(let l=a[2];l<=a[3];l++)for(let c=a[0];c<=a[1];c++){const f=r[l*_t+c]++;f<e.length&&(e[f]=o)}}}wallDistance(t,e){const n=Math.floor((t+Ie)/oe),s=Math.floor((e+Ie)/oe);if(n<0||s<0||n>=_t||s>=_t)return Ii;const a=s*_t+n,r=this.cellStart[a],o=Math.min(this.cellStart[a+1],this.cellItems.length),l=this.edgeX,c=this.edgeZ,f=this.segX,d=this.segZ,h=this.segInv;let u=Ii*Ii;for(let m=r;m<o;m++){const _=this.cellItems[m],p=t-l[_],g=e-c[_],w=f[_],A=d[_];let M=(p*w+g*A)*h[_];M=M<0?0:M>1?1:M;const S=p-w*M,b=g-A*M,T=S*S+b*b;T<u&&(u=T)}return Math.sqrt(u)}solveSurface(t){const{u:e,phi:n,diag:s,band:a,lo:r,hi:o}=this,l=(f,d)=>Math.min(1,Math.max(.1,f/(f-d)));for(let f=r;f<o;f++)for(let d=r;d<o;d++){const h=f*_t+d;if(a[h]=0,n[h]>=0){e[h]=0;continue}let u=4+t;n[h-1]>=0&&(u+=1/l(n[h],n[h-1])-1),n[h+1]>=0&&(u+=1/l(n[h],n[h+1])-1),n[h-_t]>=0&&(u+=1/l(n[h],n[h-_t])-1),n[h+_t]>=0&&(u+=1/l(n[h],n[h+_t])-1),s[h]=u}const c=1.7;for(let f=0;f<Yv;f++)for(let d=0;d<2;d++)for(let h=r;h<o;h++)for(let u=r+(h+d+r&1);u<o;u+=2){const m=h*_t+u;if(n[m]>=0)continue;let _=t;n[m-1]<0&&(_+=e[m-1]),n[m+1]<0&&(_+=e[m+1]),n[m-_t]<0&&(_+=e[m-_t]),n[m+_t]<0&&(_+=e[m+_t]),e[m]+=c*(_/s[m]-e[m])}for(let f=r;f<o;f++)for(let d=r;d<o;d++){const h=f*_t+d;if(n[h]<0)continue;let u=0,m=0;for(let _=0;_<4;_++){const p=h+Ro[_];n[p]<0&&(u+=e[p]*(1-1/l(n[p],n[h])),m++)}m&&(e[h]=u/m,a[h]=1)}for(let f=r+1;f<o-1;f++)for(let d=r+1;d<o-1;d++){const h=f*_t+d;if(n[h]<0||a[h])continue;let u=0,m=0;for(let _=0;_<4;_++){const p=Ro[_],g=h+p;a[g]===1&&(u+=2*e[g]-e[g+p],m++)}m&&(e[h]=u/m,a[h]=2)}}smoothGrad(t,e,n,s){const a=(e+Ie)/oe-.5,r=(n+Ie)/oe-.5,o=Math.floor(a),l=Math.floor(r);if(o<1||l<1||o>_t-3||l>_t-3){s[0]=this.sample(t,e,n),s[1]=0,s[2]=0;return}const c=a-o,f=r-l,d=nr(c),h=nr(f),u=ir(c,0),m=ir(f,1);let _=0,p=0,g=0;for(let w=0;w<4;w++){const A=(l-1+w)*_t+o-1,M=t[A],S=t[A+1],b=t[A+2],T=t[A+3],x=d[0]*M+d[1]*S+d[2]*b+d[3]*T;_+=h[w]*x,g+=m[w]*x,p+=h[w]*(u[0]*M+u[1]*S+u[2]*b+u[3]*T)}s[0]=_,s[1]=p/oe,s[2]=g/oe}smoothGrad2(t,e,n,s,a,r){const o=(n+Ie)/oe-.5,l=(s+Ie)/oe-.5,c=Math.floor(o),f=Math.floor(l);if(c<1||f<1||c>_t-3||f>_t-3){a[0]=this.sample(t,n,s),a[1]=0,a[2]=0,r[0]=this.sample(e,n,s),r[1]=0,r[2]=0;return}const d=o-c,h=l-f,u=nr(d),m=nr(h),_=ir(d,0),p=ir(h,1);let g=0,w=0,A=0,M=0,S=0,b=0;for(let T=0;T<4;T++){const x=(f-1+T)*_t+c-1,E=t[x],R=t[x+1],D=t[x+2],P=t[x+3],N=e[x],L=e[x+1],H=e[x+2],J=e[x+3],$=u[0]*E+u[1]*R+u[2]*D+u[3]*P,z=u[0]*N+u[1]*L+u[2]*H+u[3]*J;g+=m[T]*$,A+=p[T]*$,w+=m[T]*(_[0]*E+_[1]*R+_[2]*D+_[3]*P),M+=m[T]*z,b+=p[T]*z,S+=m[T]*(_[0]*N+_[1]*L+_[2]*H+_[3]*J)}a[0]=g,a[1]=w/oe,a[2]=A/oe,r[0]=M,r[1]=S/oe,r[2]=b/oe}sample(t,e,n){const s=(e+Ie)/oe-.5,a=(n+Ie)/oe-.5,r=Math.max(0,Math.min(_t-2,Math.floor(s))),o=Math.max(0,Math.min(_t-2,Math.floor(a))),l=Math.min(1,Math.max(0,s-r)),c=Math.min(1,Math.max(0,a-o)),f=o*_t+r,d=t[f]+(t[f+1]-t[f])*l,h=t[f+_t]+(t[f+_t+1]-t[f+_t])*l;return d+(h-d)*c}update(t,e,n,s){const a=performance.now();t=Math.min(Math.max(t,0),.05);for(let z=0;z<De;z++){const k=e[(z+De-1)%De],W=e[z],G=e[(z+1)%De],ot=e[(z+2)%De];for(let At=0;At<mr;At++){const Rt=At/mr,Lt=Rt*Rt,K=Lt*Rt,tt=.5*(2*W+(-k+G)*Rt+(2*k-5*W+4*G-ot)*Lt+(-k+3*W-3*G+ot)*K);this.radii[z*mr+At]=Math.min(Ie-2*oe,Math.max(.05,tt*n))}const lt=z/De*_s;this.edgeX[z]=Math.cos(lt)*e[z]*n,this.edgeZ[z]=Math.sin(lt)*e[z]*n}for(let z=0;z<De;z++){const k=(z+1)%De,W=this.edgeX[k]-this.edgeX[z],G=this.edgeZ[k]-this.edgeZ[z],ot=W*W+G*G;this.segX[z]=W,this.segZ[z]=G,this.segInv[z]=ot>1e-12?1/ot:0,this.segLen[z]=Math.sqrt(ot)}this.indexSegments();let r=0,o=0,l=0,c=0;for(let z=0;z<ge;z++){const k=this.radii[z];r+=k*k,o+=k*k*k*this.cos[z],l+=k*k*k*this.sin[z],c+=k}o=2/3*o/r,l=2/3*l/r,r*=.5*_s/ge,this.meanRadius=c/ge,this.started||(this.restArea=r,this.cx=o,this.cz=l,this.started=!0);const f=Math.max(1,Math.ceil(t/Xv)),d=t/f;if(t>0){const z=(o-this.cx)/t,k=(l-this.cz)/t,W=(z-this.cvx)/t+this.carried.x,G=(k-this.cvz)/t+this.carried.z;this.cx=o,this.cz=l,this.cvx=z,this.cvz=k;const ot=Math.min(1.3,Math.max(.55,Math.pow(this.restArea/r,s.volume))),lt=s.firmness*.55,At=s.damping*.7,Rt=s.firmness*.4,Lt=s.damping*.55;for(let ht=0;ht<f;ht++)this.vq+=(lt*(ot-this.q)-At*this.vq)*d,this.q+=this.vq*d,this.vsx+=(-Rt*this.sx-Lt*this.vsx-Math.max(-30,Math.min(30,W))*.35)*d,this.vsz+=(-Rt*this.sz-Lt*this.vsz-Math.max(-30,Math.min(30,G))*.35)*d,this.sx+=this.vsx*d,this.sz+=this.vsz*d;this.q=Math.min(1.6,Math.max(.4,this.q));const K=Math.sqrt(this.sx*this.sx+this.sz*this.sz),tt=.35;K>tt&&(this.sx*=tt/K,this.sz*=tt/K)}const h=s.thickness*this.q;this.lastH=h,this.lastRef=Math.max(.05,s.thickness);const u=Math.max(.15,.25+.4*s.edge),{gy:m,gv:_,gin:p,tmp:g,u:w,phi:A}=this;let M=0;for(let z=0;z<ge;z++)M=Math.max(M,this.radii[z]);const S=Math.max(1,Math.floor((Ie-M)/oe)-4),b=Math.min(_t-1,_t-S);this.lo=S,this.hi=b,this.maxRadius=M;for(let z=0;z<_t;z++){const k=-Ie+(z+.5)*oe,W=z<S||z>=b;for(let G=0;G<_t;G++){const ot=z*_t+G;if(W||G<S||G>=b){A[ot]=1,p[ot]=0,m[ot]=0,_[ot]=0,w[ot]=0,g[ot]=0;continue}const lt=-Ie+(G+.5)*oe;let At=(Math.atan2(k,lt)/_s+1)%1*ge;const Rt=Math.floor(At)%ge;At-=Math.floor(At);const Lt=this.radii[Rt]*(1-At)+this.radii[(Rt+1)%ge]*At;A[ot]=Math.sqrt(lt*lt+k*k)-Lt,A[ot]>=0&&p[ot]&&(p[ot]=0,m[ot]=0,_[ot]=0,g[ot]=0)}}this.solveSurface(oe*oe/(u*u));for(let z=S;z<b;z++){const k=z*_t;for(let W=S;W<b;W++){const G=k+W;if(!(A[G]>=0)&&!p[G]){let ot=0,lt=0,At=0;for(let Rt=0;Rt<4;Rt++){const Lt=G+Ro[Rt];p[Lt]&&(ot+=m[Lt],lt+=_[Lt],At++)}p[G]=1,m[G]=At?ot/At:0,_[G]=At?lt/At:0}}}const T=s.firmness,x=s.damping,E=s.ripple*s.ripple/(oe*oe);for(let z=0;z<f;z++){for(let k=S;k<b;k++)for(let W=S;W<b;W++){const G=k*_t+W;if(!p[G])continue;const ot=m[G],lt=(p[G-1]?m[G-1]:0)+(p[G+1]?m[G+1]:0)+(p[G-_t]?m[G-_t]:0)+(p[G+_t]?m[G+_t]:0)-4*ot,At=_[G-1]+_[G+1]+_[G-_t]+_[G+_t]-4*_[G];_[G]+=(-T*ot-x*_[G]+E*lt)*d+qv*At}for(let k=S;k<b;k++){const W=k*_t;for(let G=S;G<b;G++){const ot=W+G;p[ot]&&(m[ot]+=_[ot]*d)}}}for(let z=S;z<b;z++){const k=z*_t;for(let W=S;W<b;W++){const G=k+W;(!Number.isFinite(m[G])||!Number.isFinite(_[G]))&&(m[G]=0,_[G]=0),g[G]=p[G]?m[G]:0}}const R=this.position,D=this.normal,P=Math.max(.05,s.thickness),N=this.su,L=this.se,H=Math.max(0,s.meniscus),J=(z,k,W,G,ot,lt,At,Rt,Lt)=>{if(H>0&&G<H){const kt=H-G,ut=H-Math.sqrt(Math.max(0,H*H-kt*kt));k+=Rt*ut,W+=Lt*ut;let Ht=Rt*(H-ut),xe=kt,Wt=Lt*(H-ut);const Jt=Math.sqrt(Ht*Ht+xe*xe+Wt*Wt)||1;Ht/=Jt,xe/=Jt,Wt/=Jt;const ie=au(.6*H,H,G);ot=Ht+(ot-Ht)*ie,lt=xe+(lt-xe)*ie,At=Wt+(At-Wt)*ie}const K=Math.min(1.6,G/P),tt=K*Math.sqrt(K);R[z*3]=k+this.sx*tt,R[z*3+1]=G,R[z*3+2]=W+this.sz*tt;const ht=Math.sqrt(ot*ot+lt*lt+At*At)||1;D[z*3]=ot/ht,D[z*3+1]=lt/ht,D[z*3+2]=At/ht},$=(z,k,W,G,ot,lt)=>{const At=Zv(G),Rt=Kv(G),Lt=Math.min(1,G/.45),K=Lt*Lt*(3-2*Lt),tt=G<.45?6*Lt*(1-Lt)/.45:0,ht=Math.max(0,h*At+L[0]*K),kt=h*Rt*ot+L[1]*K+L[0]*tt*ot,ut=h*Rt*lt+L[2]*K+L[0]*tt*lt,Ht=Math.sqrt(ot*ot+lt*lt)||1;J(z,k,W,ht,-kt,1,-ut,-ot/Ht,-lt/Ht)};this.smoothGrad2(w,g,0,0,N,L),$(0,0,0,Math.min(1,Math.max(0,N[0])),N[1],N[2]);for(let z=1;z<=Di;z++){const k=this.ringS[z];for(let W=0;W<ge;W++){const G=1+(z-1)*ge+W,ot=this.radii[W],lt=k*ot*this.cos[W],At=k*ot*this.sin[W];if(z===Di){const Lt=this.radii[(W+ge-1)%ge],tt=(this.radii[(W+1)%ge]-Lt)/(2*_s/ge),ht=this.cos[W]*ot+this.sin[W]*tt,kt=this.sin[W]*ot-this.cos[W]*tt,ut=Math.sqrt(ht*ht+kt*kt)||1;J(G,lt,At,0,ht/ut,0,kt/ut,ht/ut,kt/ut);continue}this.smoothGrad2(w,g,lt,At,N,L);let Rt=N[0];if(Rt<.3){const Lt=this.wallDistance(lt,At);if(Lt<Ii){const K=1-au(.35*Ii,Ii,Lt);Rt+=(Lt*Math.sqrt(N[1]*N[1]+N[2]*N[2])-Rt)*K}}$(G,lt,At,Math.min(1,Math.max(1e-5,Rt)),N[1],N[2])}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.cost=performance.now()-a}}function Zv(i){return Math.sqrt(Math.max(0,i*(2-i)))}function Kv(i){return Math.min(60,(1-i)/Math.sqrt(Math.max(1e-6,i*(2-i))))}const Jv=[new Float64Array(4),new Float64Array(4)];let Qv=0;function nr(i){const t=Jv[Qv^=1],e=i*i,n=e*i,s=1-i;return t[0]=s*s*s/6,t[1]=(3*n-6*e+4)/6,t[2]=(-3*n+3*e+3*i+1)/6,t[3]=n/6,t}const jv=[new Float64Array(4),new Float64Array(4)];function ir(i,t){const e=jv[t];return e[0]=-((1-i)*(1-i))/2,e[1]=(3*i*i-4*i)/2,e[2]=(-3*i*i+2*i+1)/2,e[3]=i*i/2,e}const tM=i=>.12+.15*Math.min(1,Math.max(0,(i-.616)/(.866-.616))),eM=1.85,Nl={dots:"#ff9a2e",ring:"#38d8ff"};class nM{constructor(t=Math.random){this.random=t}random;uniforms={uEyeOn:{value:0},uEyeStyle:{value:0},uEyeColor:{value:new qt(Nl.dots)},uEyeCenter:{value:new It},uEyeRight:{value:new It(1,0)},uEyeUp:{value:new It(0,-1)},uEyeSize:{value:.13},uEyeGap:{value:eM},uEyeStretch:{value:1},uBlink:{value:0},uGaze:{value:new It},uHappy:{value:0},uShock:{value:0},uSpiral:{value:0},uSpin:{value:0},uHeart:{value:0},uPeek:{value:0}};on=0;blinkAge=-1;nextBlink=2;doubleBlink=!1;pointer=null;wander={x:0,z:.4,next:2};center={x:0,z:0};gaze={x:0,y:0};sway={x:0,z:0};raise=.12;setStyle(t,e){this.uniforms.uEyeStyle.value=t==="dots"?0:1,this.uniforms.uEyeColor.value.set(e||Nl[t])}look(t,e){this.pointer={x:t,z:e,age:0}}update(t,e,n,s,a={x:0,z:0},r=null){const o=this.uniforms;if(this.on+=((e?1:0)-this.on)*(1-Math.exp(-t*6)),o.uEyeOn.value=this.on,this.on<.001)return;const l=s.matrixWorld.elements,c=Math.hypot(l[0],l[2])||1,f=l[0]/c,d=l[2]/c;o.uEyeRight.value.set(f,d),o.uEyeUp.value.set(d,-f);const h=-l[9];if(o.uEyeStretch.value=1+.75*(Math.min(3,1/Math.max(.33,Math.abs(h)))-1),this.raise=tM(Math.abs(h)),r)return this.express(t,n,a,r);o.uHappy.value=o.uShock.value=o.uSpiral.value=o.uHeart.value=o.uPeek.value=0,this.nextBlink-=t,this.blinkAge<0&&this.nextBlink<=0&&(this.blinkAge=0,this.doubleBlink=this.random()<.2,this.nextBlink=2.2+this.random()*3.3);let u=0;if(this.blinkAge>=0){this.blinkAge+=t;const N=this.doubleBlink?.42:.16,L=this.blinkAge%.21/.16;u=this.blinkAge<N&&L<1?Math.sin(Math.PI*L):0,this.blinkAge>=N&&(this.blinkAge=-1)}o.uBlink.value=u;const m=Math.max(.3,n.meanRadius);let _,p;if(this.pointer&&(this.pointer.age+=t)<2.5)_=this.pointer.x,p=this.pointer.z;else{if(this.pointer=null,(this.wander.next-=t)<=0){const N=this.random()<.35,L=this.random()*Math.PI*2,H=m*(1.2+this.random()*1.6);this.wander.x=N?-o.uEyeUp.value.x*3:Math.cos(L)*H,this.wander.z=N?-o.uEyeUp.value.y*3:Math.sin(L)*H,this.wander.next=1.4+this.random()*2.8}_=this.wander.x,p=this.wander.z}const g=o.uEyeUp.value.x*this.raise*m,w=o.uEyeUp.value.y*this.raise*m,A=_-g,M=p-w,S=Math.hypot(A,M)||1,b=Math.min(.1*m,S*.12),T=g+A/S*b,x=w+M/S*b,E=1-Math.exp(-t*12);this.center.x+=(T-this.center.x)*E,this.center.z+=(x-this.center.z)*E,n.swayAt(n.height*.85,this.sway),o.uEyeCenter.value.set(a.x+this.center.x+this.sway.x,a.z+this.center.z+this.sway.z);const R=(A*o.uEyeRight.value.x+M*o.uEyeRight.value.y)/S,D=(A*o.uEyeUp.value.x+M*o.uEyeUp.value.y)/S,P=Math.min(1,S/(m*1.5));this.gaze.x+=(R*P-this.gaze.x)*E,this.gaze.y+=(D*P-this.gaze.y)*E,o.uGaze.value.set(this.gaze.x,this.gaze.y),o.uEyeSize.value=.15*m}express(t,e,n,s){const a=this.uniforms,r=Math.max(.3,e.meanRadius),o=Math.cos(s.tilt),l=Math.sin(s.tilt),c=a.uEyeRight.value,f=a.uEyeUp.value,d=c.x*o-c.y*l,h=c.x*l+c.y*o;c.set(d,h),f.set(h,-d),a.uBlink.value=s.blink,a.uHappy.value=s.happy,a.uShock.value=s.shock,a.uSpiral.value=s.spiral,a.uSpin.value=s.spin,a.uHeart.value=s.heart,a.uPeek.value=s.peek;const u=1-Math.exp(-t*12),m=(f.x*this.raise+s.gazeX*.1+s.facingX*.26)*r,_=(f.y*this.raise+s.gazeZ*.1+s.facingZ*.26)*r;this.center.x+=(m-this.center.x)*u,this.center.z+=(_-this.center.z)*u,e.swayAt(e.height*.85,this.sway),a.uEyeCenter.value.set(n.x+this.center.x+this.sway.x,n.z+this.center.z+this.sway.z);const p=s.gazeX*c.x+s.gazeZ*c.y,g=s.gazeX*f.x+s.gazeZ*f.y,w=Math.hypot(p,g),A=w>1?1/w:1;this.gaze.x+=(p*A-this.gaze.x)*u,this.gaze.y+=(g*A-this.gaze.y)*u,a.uGaze.value.set(this.gaze.x,this.gaze.y),a.uEyeSize.value=.15*r*(1+.14*s.wide)}}const iM=`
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
`,nn=[{id:"top-left",name:"左上角",x:0,y:0,rx:.38,ry:.4},{id:"top",name:"上方",x:.5,y:0,rx:.36,ry:.36},{id:"top-right",name:"右上角",x:1,y:0,rx:.38,ry:.4},{id:"right",name:"右側",x:1,y:.5,rx:.34,ry:.4},{id:"bottom-right",name:"右下角",x:1,y:1,rx:.38,ry:.4},{id:"bottom",name:"下方",x:.5,y:1,rx:.36,ry:.36},{id:"bottom-left",name:"左下角",x:0,y:1,rx:.38,ry:.4},{id:"left",name:"左側",x:0,y:.5,rx:.34,ry:.4},{id:"center-left",name:"中央左上",x:.43,y:.43,rx:.32,ry:.38},{id:"center-right",name:"中央右上",x:.57,y:.43,rx:.32,ry:.38},{id:"center-bottom",name:"中央下方",x:.5,y:.6,rx:.36,ry:.3}],Nr=[{name:"電光藍",group:"鮮明",color:"#168CFF",brightness:75},{name:"桃紅",group:"鮮明",color:"#EF25DC",brightness:65},{name:"藍紫",group:"鮮明",color:"#6555FF",brightness:80},{name:"青綠",group:"鮮明",color:"#25E8BF",brightness:65},{name:"橘紅",group:"鮮明",color:"#FF7025",brightness:70},{name:"薄荷綠",group:"鮮明",color:"#28DBAC",brightness:65},{name:"淡紫藍",group:"鮮明",color:"#8D9AFF",brightness:75},{name:"冰青藍",group:"鮮明",color:"#25DCEC",brightness:65},{name:"霧灰",group:"柔和",color:"#BDCADB",brightness:70},{name:"柔青",group:"柔和",color:"#83E2E8",brightness:70},{name:"蜜桃",group:"柔和",color:"#FFC5A3",brightness:70},{name:"奶油黃",group:"柔和",color:"#FFF0A1",brightness:65},{name:"柔薄荷",group:"柔和",color:"#A8E8BE",brightness:70},{name:"櫻花粉",group:"柔和",color:"#F6AECA",brightness:70},{name:"天空藍",group:"柔和",color:"#A1C8FF",brightness:75},{name:"淡紫",group:"柔和",color:"#B6BAFF",brightness:75}];function mc(i="#A1C8FF",t=75,e=!0){return{background:"appearance",enabled:e,brightness:100,zones:Object.fromEntries(nn.map((n,s)=>[n.id,{enabled:!0,color:i,brightness:Math.round(t*(s>=8?1:s%2===0?.8:.9))}]))}}function wd(i){if(!i||typeof i!="object")return!1;const t=i,e=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<=100;return(t.background===void 0||["appearance","black","white"].includes(t.background))&&typeof t.enabled=="boolean"&&e(t.brightness)&&!!t.zones&&Object.keys(t.zones).length===nn.length&&nn.every(({id:n})=>{const s=t.zones[n];return!!s&&typeof s.enabled=="boolean"&&/^#[0-9a-f]{6}$/i.test(s.color)&&e(s.brightness)})}const sM=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4;function ru(i){return[1,3,5].map(t=>sM(parseInt(i.slice(t,t+2),16)/255))}const aM=[{id:"volume",name:"音量"},{id:"bass",name:"低頻"},{id:"mid",name:"中頻"},{id:"treble",name:"高頻"}];function rM(){return{sources:[],color:"#168CFF",sensitivity:1,strength:.85,release:.6}}function Ln(){return{mode:"fixed",period:4,depth:.6,sensitivity:1.5,beatDepth:.75,zones:{}}}const gr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));function oM(i,t){const e=Ln();if(!i||typeof i!="object")return e;const n=i,s=(a,r,o,l)=>typeof a=="number"&&Number.isFinite(a)?gr(a,o,l):r;(n.mode==="breathe"||n.mode==="rhythm")&&(e.mode=n.mode),e.period=s(n.period,4,2,12),e.depth=s(n.depth,.6,0,1),e.sensitivity=s(n.sensitivity,e.sensitivity,.5,3),e.beatDepth=s(n.beatDepth,e.beatDepth,0,1);for(const a of t){const r=n.zones?.[a];if(!r||typeof r!="object")continue;const o=rM();e.zones[a]={sources:aM.map(l=>l.id).filter(l=>Array.isArray(r.sources)&&r.sources.includes(l)),color:typeof r.color=="string"&&/^#[0-9a-f]{6}$/i.test(r.color)?r.color:o.color,sensitivity:s(r.sensitivity,o.sensitivity,.5,3),strength:s(r.strength,o.strength,0,1),release:s(r.release,o.release,.1,3)}}return e}class lM{settings=Ln();phase=0;beat=0;configure(t){t.mode!==this.settings.mode&&this.reset(),this.settings={...Ln(),...structuredClone(t)}}reset(){this.phase=0,this.beat=0}step(t,e){if(!Number.isFinite(t)||t<=0)return;if(t=Math.min(t,.1),this.settings.mode==="breathe"){this.phase=(this.phase+t/this.settings.period)%1;return}if(this.settings.mode!=="rhythm")return;const n=o=>Number.isFinite(o)?gr(o):0,s=Math.max(n(e.bass),n(e.volume)*.6),a=gr(.55/this.settings.sensitivity,0,.95),r=gr((s-a)/(1-a));this.beat+=(r-this.beat)*(1-Math.exp(-t*(r>this.beat?30:7)))}get breatheAlpha(){return this.settings.mode==="breathe"?1-this.settings.depth*(.5-.5*Math.cos(this.phase*Math.PI*2)):1}get beatScale(){return this.settings.mode==="rhythm"?1-this.settings.beatDepth*(1-this.beat):1}}const Bn=nn.length;class cM{uniforms={uResolution:{value:new It(1,1)},uViewOffset:{value:new It(0,0)},uZoneRect:{value:nn.map(t=>new be(t.x,t.y,t.rx*1.4,t.ry*1.4))},uZoneColor:{value:nn.map(()=>new B)},uZoneGain:{value:new Array(Bn).fill(0)},uPulse:{value:new Array(Bn).fill(0)},uPulseColor:{value:nn.map(()=>new B)},uBase:{value:new B},uLightBase:{value:1},uBreathe:{value:0},uLightScale:{value:1},uLightsOn:{value:0}};mesh;lights=null;dynamics=new lM;motion=!1;constructor(){const t=new an({uniforms:this.uniforms,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`${Td}
        void main() {
          vec2 uv = (gl_FragCoord.xy - uViewOffset) / uResolution;
          uv.y = 1.0 - uv.y;
          gl_FragColor = vec4(backdropDisplay(uv), 1.0);
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1});t.toneMapped=!1,this.mesh=new Ue(new Xn(2,2),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100}configure(t,e,n){this.lights=t;const s=this.uniforms;s.uBase.value.set(...ru(e)),s.uLightBase.value=n?1:0,nn.forEach((a,r)=>{const o=t.zones[a.id];s.uZoneColor.value[r].set(...ru(o.color)),s.uZoneGain.value[r]=t.enabled&&o.enabled?o.brightness/100*(t.brightness/100):0}),t.enabled||this.dynamics.reset(),this.refreshOn()}refreshOn(){const t=this.uniforms;t.uLightsOn.value=t.uZoneGain.value.some(e=>e>0)||t.uPulse.value.some(e=>e>.001)||t.uBreathe.value>0?1:0,this.mesh.visible=t.uLightsOn.value>0}setMotion(t){this.motion=!!t,t&&this.dynamics.configure(t)}update(t,e){const n=this.uniforms,s=this.lights,a=this.motion&&!!s?.enabled;a&&e&&this.dynamics.step(t,e);const r=this.dynamics,o=a?r.settings.mode:"fixed";n.uBreathe.value=o==="breathe"?(1-r.breatheAlpha)*.32:0,n.uLightScale.value=o==="rhythm"?r.beatScale:1,this.refreshOn()}}const Td=`
uniform vec2 uResolution;
uniform vec2 uViewOffset;
uniform vec4 uZoneRect[${Bn}];
uniform vec3 uZoneColor[${Bn}];
uniform float uZoneGain[${Bn}];
uniform float uPulse[${Bn}];
uniform vec3 uPulseColor[${Bn}];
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
  for (int i = 0; i < ${Bn}; i++) {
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
  for (int i = 0; i < ${Bn}; i++) {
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
  for (int i = 0; i < ${Bn}; i++) {
    if (uPulse[i] <= 0.001) continue;
    light += uPulseColor[i] * clamp(uPulse[i] * pulseShape(uv, i), 0.0, 1.0);
  }
  return light;
}
`;function oa(i){const t=i,e=(n,s)=>typeof n=="number"&&Number.isFinite(n)?Math.max(0,Math.min(360,n)):s;return{primary:e(t?.primary,200),secondary:e(t?.secondary,40),...typeof t?.opacity=="number"&&Number.isFinite(t.opacity)?{opacity:Math.max(0,Math.min(1,t.opacity))}:{}}}function hM(i,t){if(t%360===0)return i;const[e,n,s]=[1,3,5].map(_=>parseInt(i.slice(_,_+2),16)/255),a=Math.max(e,n,s),r=Math.min(e,n,s),o=a-r,l=(a+r)/2;if(!o)return i;const c=o/(1-Math.abs(2*l-1));let f=(a===e?(n-s)/o+(n<s?6:0):a===n?(s-e)/o+2:(e-n)/o+4)*60;f=((f+t)%360+360)%360;const d=(1-Math.abs(2*l-1))*c,h=d*(1-Math.abs(f/60%2-1)),u=l-d/2;return"#"+(f<60?[d,h,0]:f<120?[h,d,0]:f<180?[0,d,h]:f<240?[0,h,d]:f<300?[h,0,d]:[d,0,h]).map(_=>Math.round((_+u)*255).toString(16).padStart(2,"0")).join("")}const yi=48,uM=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),ou=["#053458","#035696","#0086e0","#11c9ff","#74f4ff","#e9ffff"],lu=["#58400b","#946015","#df9318","#ffbf38","#ffe5a0","#fff9e9"];class dM{uniforms={uNeonOn:{value:0},uNeonDual:{value:0},uNeonOpacity:{value:1},uNeonPower:{value:0},uNeonSpeed:{value:0},uNeonPhase:{value:0},uNeonAxis:{value:new It(1,0)},uNeonLo:{value:0},uNeonSpan:{value:1},uNeonBottom:{value:new Array(yi+1).fill(0)},uNeonTop:{value:new Array(yi+1).fill(-1)},uNeonBlue:{value:ou.map(()=>new B)},uNeonGold:{value:lu.map(()=>new B)},uNeonGlowBlue:{value:new B},uNeonGlowGold:{value:new B},uNeonOrigin:{value:new It},uNeonScale:{value:1}};rimColor=new qt("#ffffff");finish="black";glow=.4;colors={primary:200,secondary:40};previous=[];px=new Float32Array(0);py=new Float32Array(0);interval=0;speed=0;angle=-.25;phase=0;configure(t,e){t!==this.finish&&this.reset(),this.finish=t,this.colors=e;const n=this.uniforms,s=t==="blue-gold";n.uNeonOn.value=t==="black"?0:1,n.uNeonDual.value=s?1:0,n.uNeonOpacity.value=s?e.opacity??1:1;const a=(r,o)=>{const l=new qt(o);r.set(l.r,l.g,l.b)};ou.forEach((r,o)=>a(n.uNeonBlue.value[o],this.color(r))),lu.forEach((r,o)=>a(n.uNeonGold.value[o],this.color(r,!0))),a(n.uNeonGlowBlue.value,this.color("#008dff")),a(n.uNeonGlowGold.value,this.color("#ffb12b",!0)),this.rimColor.set(t==="black"?"#ffffff":this.color(s?"#a9efff":"#29d9ff"))}color(t,e=!1){return hM(t,e?this.colors.secondary-40:this.colors.primary-200)}reset(){this.previous=[],this.interval=0,this.speed=0,this.angle=-.25,this.phase=0}update(t,e){if(this.interval+=t,this.interval<1/60)return;const n=this.interval;if(this.interval=0,this.previous.length!==e.length){this.previous=e.map(h=>({x:h.x,y:h.y}));return}let s=0,a=0;for(const h of e)s+=h.x/e.length,a+=h.y/e.length;let r=0,o=0,l=0;const c=Math.cos(this.angle),f=Math.sin(this.angle);for(let h=0;h<e.length;h++){const u=e[h],m=this.previous[h],_=(u.x-m.x)/n,p=(u.y-m.y)/n,g=Math.hypot(_,p),w=Math.max(.001,Math.hypot(u.x-s,u.y-a)),A=Math.max(0,(_*(u.x-s)+p*(u.y-a))/w),M=.7+.3*Math.max(0,(_*c+p*f)/Math.max(.001,g)),S=(A*.8+g*.2)*M;S>r&&(r=S,o=_,l=p)}const d=uM((Math.hypot(o,l)-.08)/3.3);if(this.speed+=(d-this.speed)*(1-Math.exp(-n*(d>this.speed?24:12))),d>.06){const h=Math.atan2(l,o),u=Math.atan2(Math.sin(h-this.angle),Math.cos(h-this.angle));this.angle+=u*(1-Math.exp(-n*9))}this.phase=(this.phase+this.speed*n*.9)%1;for(let h=0;h<e.length;h++)this.previous[h].x=e[h].x,this.previous[h].y=e[h].y}frame(t,e,n){const s=this.uniforms;if(s.uNeonOrigin.value.set(e.x,e.z),s.uNeonScale.value=n,this.finish==="black")return;const a=Math.cos(this.angle),r=Math.sin(this.angle);s.uNeonAxis.value.set(a,r),s.uNeonSpeed.value=this.speed,s.uNeonPhase.value=this.phase,s.uNeonPower.value=1.5*this.glow*(.13+this.speed*.72);const o=t.length;this.px.length<o&&(this.px=new Float32Array(o),this.py=new Float32Array(o));const l=this.px,c=this.py;let f=1/0,d=-1/0;for(let _=0;_<o;_++){const p=t[_];l[_]=p.x*a+p.y*r,c[_]=-p.x*r+p.y*a,f=Math.min(f,l[_]),d=Math.max(d,l[_])}const h=Math.max(1e-4,d-f);s.uNeonLo.value=f,s.uNeonSpan.value=h;const u=[];let m;for(let _=0;_<=yi;_++){const p=_/yi,g=f+h*(.06+p*.89);u.length=0;for(let S=0;S<o;S++){const b=(S+1)%o,T=l[S],x=l[b];(T<=g&&x>g||x<=g&&T>g)&&u.push(c[S]+(c[b]-c[S])*(g-T)/(x-T))}if(u.sort((S,b)=>S-b),u.length<2){s.uNeonBottom.value[_]=0,s.uNeonTop.value[_]=-1;continue}let w=u[0],A=u[1],M=1/0;for(let S=0;S+1<u.length;S+=2){const b=u[S],T=u[S+1],x=m===void 0?-(T-b):Math.abs((b+T)*.5-m)-.2*(T-b);x<M&&(M=x,w=b,A=T)}m=(w+A)*.5,s.uNeonBottom.value[_]=w,s.uNeonTop.value[_]=A}}}const cu=`
uniform float uNeonOn;
uniform float uNeonDual;
uniform float uNeonOpacity;
uniform float uNeonPower;
uniform float uNeonSpeed;
uniform float uNeonPhase;
uniform vec2 uNeonAxis;
uniform float uNeonLo;
uniform float uNeonSpan;
uniform float uNeonBottom[${yi+1}];
uniform float uNeonTop[${yi+1}];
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
  float fi = t * ${yi}.0, f = fract(fi);
  int i0 = int(fi), i1 = min(i0 + 1, ${yi});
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
`,Fl=1,fM=.62,pM=.5;class mM{mesh;active=!1;length=.25;mask;buffers;halo;haloPass;haloScene=new bl;white=new Rr({color:"#ffffff"});fade;quad;ortho=new Cr(-1,1,1,-1,0,1);fadeScene=new bl;view=new he;clear=new qt;uniforms={uTrail:{value:null},uHalo:{value:null},uMask:{value:null},uColor:{value:new qt("#39FF14")},uResolution:{value:new It(1,1)},uOffset:{value:new It(0,0)}};constructor(){const t=()=>new gn(1,1,{type:Un,depthBuffer:!1});this.mask=new gn(1,1,{type:hn}),this.buffers=[t(),t()],this.halo=t(),this.white.toneMapped=!1,this.fade=new an({uniforms:{uPrevious:{value:null},uMask:{value:null},uStep:{value:0},uReset:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D uPrevious;
        uniform sampler2D uMask;
        uniform float uStep;
        uniform float uReset;
        varying vec2 vUv;
        void main() {
          float mask = texture2D(uMask, vUv).r;
          float previous = uReset > 0.5 ? 0.0 : texture2D(uPrevious, vUv).r;
          gl_FragColor = vec4(max(previous - uStep, mask), 0.0, 0.0, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.quad=new Ue(new Xn(2,2),this.fade),this.quad.frustumCulled=!1,this.fadeScene.add(this.quad),this.haloPass=new an({uniforms:{uTrail:{value:null},uMask:{value:null},uTexel:{value:new It(1,1)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
        }`,depthTest:!1,depthWrite:!1});const e=new Ue(new Xn(2,2),this.haloPass);e.frustumCulled=!1,this.haloScene.add(e);const n=new an({uniforms:this.uniforms,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
          float a = clamp(${fM.toFixed(2)} * pow(core, 1.3) + ${pM.toFixed(2)} * halo * (1.0 - now), 0.0, 1.0);
          if (a < 0.003) discard;
          gl_FragColor = vec4(uColor, a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthTest:!1,depthWrite:!1});n.toneMapped=!1,this.mesh=new Ue(new Xn(2,2),n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.mesh.visible=!1}configure(t,e,n){t&&!this.active&&(this.reset=!0),this.active=t,this.mesh.visible=t,this.uniforms.uColor.value.set(e),this.length=Math.max(.05,n)}reset=!0;current=0;update(t,e,n,s,a,r){if(!this.active)return;const o=Math.max(1,Math.round(a.x/2)),l=Math.max(1,Math.round(a.y/2));(this.mask.width!==o||this.mask.height!==l)&&(this.mask.setSize(o,l),this.buffers.forEach(p=>p.setSize(o,l)),this.halo.setSize(o,l),this.reset=!0),n.updateMatrixWorld();const c=!this.view.equals(n.matrixWorld);this.view.copy(n.matrixWorld);const f=n.layers.mask,d=e.background,h=e.overrideMaterial,u=t.getClearAlpha();t.getClearColor(this.clear),n.layers.set(Fl),e.overrideMaterial=this.white,e.background=null,t.setRenderTarget(this.mask),t.setClearColor(0,1),t.clear(),t.render(e,n),n.layers.mask=f,e.overrideMaterial=h,e.background=d;const m=this.buffers[this.current],_=this.buffers[1-this.current];this.fade.uniforms.uPrevious.value=m.texture,this.fade.uniforms.uMask.value=this.mask.texture,this.fade.uniforms.uStep.value=Math.min(1,Math.max(0,s)/this.length),this.fade.uniforms.uReset.value=this.reset||c?1:0,t.setRenderTarget(_),t.render(this.fadeScene,this.ortho),this.haloPass.uniforms.uTrail.value=_.texture,this.haloPass.uniforms.uMask.value=this.mask.texture,this.haloPass.uniforms.uTexel.value.set(1/o,1/l),t.setRenderTarget(this.halo),t.render(this.haloScene,this.ortho),t.setRenderTarget(null),t.setClearColor(this.clear,u),this.current=1-this.current,this.reset=!1,this.uniforms.uTrail.value=_.texture,this.uniforms.uMask.value=this.mask.texture,this.uniforms.uHalo.value=this.halo.texture,this.uniforms.uResolution.value.copy(a),this.uniforms.uOffset.value.copy(r)}}const gc=[{id:"black",name:"黑色亮面",paid:!1},{id:"matte",name:"霧面墨玉",paid:!1},{id:"white-blue",name:"單色流光",paid:!0},{id:"blue-gold",name:"雙色流光",paid:!0},{id:"trail",name:"疾影",paid:!0},{id:"mercury",name:"液態水銀",paid:!0},{id:"iridescent",name:"幻彩油膜",paid:!0},{id:"magma",name:"熔岩餘燼",paid:!0}],ys={color:"#39FF14",length:.25},Gi={enabled:!0,color:"#3a352e",opacity:.22,distance:18,softness:14},ta={primary:200,secondary:40},ea={primary:210,secondary:305,opacity:1};function gM(){return{...mc(void 0,void 0,!1),background:"white"}}function _c(){return{finish:"black",colors:{...ta},dualColors:{...ea},trail:{...ys},lights:gM(),backdrop:null}}const _M=i=>gc.some(t=>t.id===i);function hu(i){const t=_c(),e=i;if(!e||typeof e!="object")return t;if(e.finish==="neon"?t.finish="white-blue":_M(e.finish)&&(t.finish=e.finish),typeof e.backdrop=="string"&&/^#[0-9a-f]{6}$/i.test(e.backdrop)&&(t.backdrop=e.backdrop),e.trail&&typeof e.trail=="object"){const n=e.trail;typeof n.color=="string"&&/^#[0-9a-f]{6}$/i.test(n.color)&&(t.trail.color=n.color),typeof n.length=="number"&&Number.isFinite(n.length)&&(t.trail.length=Math.max(.1,Math.min(.6,n.length)))}if(e.colors&&(t.colors=oa(e.colors)),e.dualColors){const n=oa(e.dualColors);t.dualColors={...n,opacity:n.opacity??1}}return wd(e.lights)&&(t.lights={...e.lights,background:"white"}),t}function Ad(i){return oM(i,nn.map(t=>t.id))}function xM(i){const t=i,e=(n,s,a)=>typeof n=="number"&&Number.isFinite(n)?Math.max(0,Math.min(a,n)):s;return{enabled:typeof t?.enabled=="boolean"?t.enabled:!0,color:typeof t?.color=="string"&&/^#[0-9a-f]{6}$/i.test(t.color)?t.color:Gi.color,opacity:e(t?.opacity,Gi.opacity,1),distance:e(t?.distance,Gi.distance,80),softness:e(t?.softness,Gi.softness,32)}}const vM=i=>i.finish==="blue-gold"?i.dualColors:i.colors,uu=Math.PI*2,du=48,MM=new B(0,1,0),Co=1,Er={music:10,pet:17.2},Ol=90;class yM{constructor(t){this.canvas=t;const e=new ev({canvas:t,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=en,e.toneMapping=Kl,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Es,this.renderer=e,this.scene.add(this.backdrop.mesh),this.matcap=Ao(.6),this.material=new Zp({matcap:this.matcap}),this.material.toneMapped=!1,this.material.onBeforeCompile=o=>{o.uniforms.uRim=this.rim,o.uniforms.uMeniscus=this.meniscus,o.uniforms.uReference=this.reference,o.uniforms.uRimColor=this.rimColor,o.uniforms.uSurfaceMode=this.surfaceMode,o.uniforms.uSurfaceEnergy=this.surfaceEnergy,o.uniforms.uSurfaceTime=this.surfaceTime,Object.assign(o.uniforms,this.eyes.uniforms,this.backdrop.uniforms,this.neon.uniforms),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
uniform float uSurfaceMode;
uniform float uSurfaceEnergy;
uniform float uSurfaceTime;
varying float vHeight;
varying vec3 vWorld;
`+iM+Td+cu).replace("vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;",`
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
          #include <opaque_fragment>`)},this.body=new $v(this.material),this.body.mesh.layers.enable(Fl),this.scene.add(this.body.mesh),this.scene.add(this.trail.mesh);const n=new dc(1,28,18);this.drops=new kp(n,this.material,du),this.drops.castShadow=!0,this.drops.count=0,this.drops.layers.enable(Fl),this.drops.frustumCulled=!1,this.scene.add(this.drops),this.key=new jp("#ffffff",0),this.key.position.set(-3.5,9,4.5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1536,1536),this.key.shadow.radius=14,this.key.shadow.blurSamples=16,this.key.shadow.bias=-4e-4;const s=this.key.shadow.camera;s.left=-7,s.right=7,s.top=7,s.bottom=-7,s.near=1,s.far=24,this.scene.add(this.key),this.scene.add(this.key.target),this.lightOffset.copy(this.key.position);const a=new Ue(new uc(1,64),new Hp({color:"#3a352e",opacity:.22}));a.scale.setScalar(6.5),a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.scene.add(a),this.ground=a;const r=new an({uniforms:this.neon.uniforms,vertexShader:"varying vec3 vWorld; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vWorld;
${cu}
        void main() {
          vec4 light = neonLight(vWorld.xz);
          if (light.a < 0.002) discard;
          gl_FragColor = vec4(light.rgb / light.a, light.a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1});r.toneMapped=!1,this.glow=new Ue(new Xn(13,13),r),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.glow.visible=!1,this.scene.add(this.glow),this.contact=new Ue(new Xn(1,1),new Rr({map:SM(),transparent:!0,depthWrite:!1,opacity:.55,color:"#1b1814"})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.002,this.contact.renderOrder=-1,this.scene.add(this.contact),this.controls=new Tv(this.camera,t),this.controls.enablePan=!1,this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enableZoom=!1,this.controls.minDistance=4,this.controls.maxDistance=24,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2-.12,this.controls.target.set(0,.25,0),this.controls.addEventListener("start",()=>{this.dragging=!0}),this.controls.addEventListener("end",()=>{this.dragging=!1}),this.camera.position.set(0,.25,this.distance),this.setElevation(this.elevation)}canvas;renderer;scene=new bl;camera=new mn(30,1,.1,100);controls;body;eyes=new nM;backdrop=new cM;neon=new dM;trail=new mM;lastDt=1/60;rimColor={value:new qt("#ffffff")};ground;glow;material;matcap;matcapVariant="chrome";gloss=-1;rim={value:1};meniscus={value:0};surfaceMode={value:0};surfaceEnergy={value:0};surfaceTime={value:0};reference={value:bM(38)};drops;key;contact;matrix=new he;quat=new ai;dropPos=new B;dropScale=new B;offset=new B;spherical=new wl;lightOffset=new B;region=null;clearAll=!1;width=0;height=0;focus=new B;focusNdc=new B;elevation=Ol;azimuth=0;drift=!1;driftTime=0;driftLast={azimuth:0,polar:0};dragging=!1;distance=Er.music;distanceTarget=Er.music;setElevation(t){this.elevation=t;const e=Ls.degToRad(Math.min(89.9,t)),n=this.controls?.target??new B(0,.25,0),s=this.camera.position.clone().sub(n);Math.hypot(s.x,s.z)>.001&&(this.azimuth=Math.atan2(s.x,s.z));const a=s.length()>.1?s.length():this.distance;this.camera.position.set(n.x+Math.sin(this.azimuth)*Math.cos(e)*a,n.y+Math.sin(e)*a,n.z+Math.cos(this.azimuth)*Math.cos(e)*a),this.camera.lookAt(n),this.controls?.update()}setDrift(t){t!==this.drift&&(this.drift=t,this.driftTime=0,this.driftLast={azimuth:0,polar:0})}sway(t){if(!this.drift||this.dragging)return;this.driftTime+=t;const e=this.driftTime,n=Math.min(1,e/6),s=n*.45*Math.sin(uu*e/48),a=n*.38*(1-Math.cos(uu*e/67))/2,r=s-this.driftLast.azimuth,o=a-this.driftLast.polar;this.driftLast={azimuth:s,polar:a};const l=this.controls.target,c=this.offset.copy(this.camera.position).sub(l);this.spherical.setFromVector3(c),this.spherical.theta+=r,this.spherical.phi=Ls.clamp(this.spherical.phi+o,Math.max(.05,this.controls.minPolarAngle),this.controls.maxPolarAngle),this.camera.position.copy(l).add(c.setFromSpherical(this.spherical))}setDistance(t){this.distanceTarget=t}resetView(){this.camera.position.set(0,.25,this.distanceTarget),this.setElevation(Ol)}setLook(t){this.rim.value=Math.max(0,t.rim);const e=Ls.clamp(t.gloss,0,1);Math.abs(e-this.gloss)<.005||(this.gloss=e,Ao(e,this.matcap,this.matcapVariant))}setFinish(t){const e=t.backdrop??(t.finish==="black"||t.finish==="matte"?"#e9e7e3":"#f2f4f6");this.backdrop.configure(t.lights,e,!0);const n=t.finish==="white-blue"||t.finish==="blue-gold";this.neon.configure(n?t.finish:"black",vM(t)),this.rimColor.value.copy(t.finish==="magma"?new qt("#ff8a2b"):t.finish==="mercury"?new qt("#9bb0c6"):this.neon.rimColor),this.glow.visible=n,this.trail.configure(t.finish==="trail",t.trail.color,t.trail.length);const s=t.finish==="mercury"?"mercury":t.finish==="matte"?"matte":"chrome";s!==this.matcapVariant&&(this.matcapVariant=s,Ao(Math.max(0,this.gloss<0?.6:this.gloss),this.matcap,s)),this.surfaceMode.value=t.finish==="iridescent"?1:t.finish==="magma"?2:t.finish==="mercury"?3:0,this.renderer.setClearColor(e)}setSurfaceEnergy(t){this.surfaceEnergy.value=Math.max(0,Math.min(1.5,t))}setShadow(t){const e=this.ground.material;e.color.set(t.color),e.opacity=t.opacity,this.ground.visible=t.enabled&&t.opacity>0;const n=Math.hypot(3.5,4.5),s=t.distance/18*n,a=new B(-3.5/n*s,9,4.5/n*s).normalize();this.lightOffset.copy(a.multiplyScalar(Math.hypot(3.5,9,4.5))),this.key.position.copy(this.lightOffset),this.key.shadow.radius=Math.max(1,t.softness),this.key.shadow.blurSamples=t.softness<1?4:16;const r=this.contact.material;r.visible=t.enabled,r.opacity=Math.min(1,.55*t.opacity/.22),r.color.set(t.color).multiplyScalar(.45)}resize(){const t=this.canvas.clientWidth,e=this.canvas.clientHeight;return!t||!e||t===this.width&&e===this.height?!1:(this.width=t,this.height=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=t/e<.8?54:30,this.camera.clearViewOffset(),this.clearAll=!0,!0)}update(t,e,n,s,a,r=null,o){this.lastDt=t,this.surfaceTime.value+=t;const l=r?{x:r.x,z:r.z}:{x:0,z:0};this.body.mesh.position.set(l.x,0,l.z),this.body.carried.x=(r?.ax??0)+(o?.ax??0),this.body.carried.z=(r?.az??0)+(o?.az??0),this.body.update(t,e,n*Co,a),this.camera.updateMatrixWorld(),this.eyes.update(t,!!r,this.body,this.camera,l,r?.expression??null),this.meniscus.value=Math.max(0,a.meniscus);const c=this.body.meanRadius;this.contact.scale.set(c*2.7,c*2.7,1),this.contact.position.set(l.x,.002,l.z),this.glow.position.set(l.x,.004,l.z);let f=this.body.maxRadius;const d=n*Co;for(const S of s)f=Math.max(f,Math.hypot(S.x*d-l.x,S.y*d-l.z)+Math.max(S.rx,S.ry)*d*Math.max(.01,a.dropSize/100));this.key.position.set(l.x+this.lightOffset.x,this.lightOffset.y,l.z+this.lightOffset.z),this.key.target.position.set(l.x,0,l.z);const h=this.lightOffset,u=Math.hypot(h.x,h.z),m=this.body.height*1.6*u/Math.max(.1,h.y);this.ground.scale.setScalar(Math.min(6.5,f+m+.6)),this.ground.position.set(l.x,0,l.z),this.focus.set(l.x,.2,l.z);let _=0;const p=n*Co,g=Math.max(.01,a.dropSize/100);for(const S of s){if(_>=du)break;if(S.ry*p<.004)continue;const b=S.rx*p*g,T=S.ry*p*g,x=Math.min(b,T)*.8;this.quat.setFromAxisAngle(MM,-S.angle),this.matrix.compose(this.dropPos.set(S.x*p,x*.72,S.y*p),this.quat,this.dropScale.set(b,x,T)),this.drops.setMatrixAt(_++,this.matrix)}this.drops.count=_,this.drops.instanceMatrix.needsUpdate=!0,this.sway(t);const w=this.controls.target,A=this.offset.copy(this.camera.position).sub(w),M=A.length();if(Math.abs(M-this.distanceTarget)>.001){const S=Math.abs(M-this.distanceTarget)<.01?this.distanceTarget:M+(this.distanceTarget-M)*(1-Math.exp(-t*5));this.camera.position.copy(w).add(A.multiplyScalar(S/M))}this.controls.update()}setRegion(t){t&&this.region&&t.x===this.region.x&&t.y===this.region.y&&t.w===this.region.w&&t.h===this.region.h&&t.zoom===this.region.zoom||!t&&!this.region||(this.region=t,this.clearAll=!0,t||this.camera.clearViewOffset())}render(){const t=this.renderer,e=this.width,n=this.height,s=t.getPixelRatio();if(!e||!n)return;const a=this.backdrop.uniforms.uResolution.value,r=this.backdrop.uniforms.uViewOffset.value;if(this.clearAll&&(t.setScissorTest(!1),t.setViewport(0,0,e,n),t.clear(),this.clearAll=!1),this.region){const o=this.region,l=n-o.y-o.h;this.camera.clearViewOffset(),this.focusNdc.copy(this.focus).project(this.camera);const c=(this.focusNdc.x+1)/2*e,f=(1-this.focusNdc.y)/2*n,d=o.zoom??1;this.camera.setViewOffset(e*d,n*d,c*d-o.w/2,f*d-o.h/2,o.w,o.h),t.setViewport(o.x,l,o.w,o.h),t.setScissor(o.x,l,o.w,o.h),t.setScissorTest(!0),a.set(Math.round(o.w*s),Math.round(o.h*s)),r.set(Math.round(o.x*s),Math.round(l*s))}else t.setScissorTest(!1),t.setViewport(0,0,e,n),t.getDrawingBufferSize(a),r.set(0,0);this.trail.update(t,this.scene,this.camera,this.lastDt,a,r),t.render(this.scene,this.camera)}toNdc(t,e,n){const s=this.canvas.getBoundingClientRect(),a=this.region,r=t-s.left-(a?.x??0),o=e-s.top-(a?.y??0),l=a?.w??s.width,c=a?.h??s.height;return n.set(r/l*2-1,-(o/c)*2+1)}}function SM(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(0,0,0,0.9)"),n.addColorStop(.35,"rgba(0,0,0,0.55)"),n.addColorStop(.62,"rgba(0,0,0,0.12)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new nd(t);return s.colorSpace=en,s}function bM(i){const t=Ls.degToRad(i),e=new mn;return e.position.set(0,Math.sin(t),Math.cos(t)),e.lookAt(0,0,0),e.updateMatrixWorld(!0),new Vt().setFromMatrix4(e.matrixWorldInverse)}const EM={"Idle Breathe":"陪在你身邊","Random Glance":"看看旁邊","Notice User":"注意到你了","Curious Approach":"讓我看看",Recoil:"嚇了一跳","Happy Bounce":"好開心","Sleepy Settle":"打瞌睡中","Wake Up":"醒來陪你"},Me=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),pn=i=>(i=Me(i),i*i*(3-2*i));class wM{constructor(t=Math.random,e="original"){this.random=t,this.personality=e,this.nextGlance=1+t()}random;personality;state="Idle Breathe";phase="reach";energy=1;autonomousTrip=!1;summoned=!1;get summoning(){return this.summoned}get travelling(){return this.summoned||this.autonomousTrip&&this.state==="Curious Approach"&&this.phase==="follow"}summonFacing={x:0,y:0};summonStyle="call";summon(t=0,e=0,n="call"){this.summoned=!0,this.autonomousTrip=!1,this.pressed=!1,this.taps=[],this.tapReaction=!1,this.pointer={x:t,y:e},this.awakeGrace=Math.max(this.awakeGrace,6),this.summonStyle=n,this.watching=!1,this.sleepTouch=!1,n==="hold"&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"?this.enter("Curious Approach"):this.enter(this.state==="Sleepy Settle"||this.state==="Wake Up"?"Wake Up":"Notice User")}watching=!1;watch(t,e){this.summoned=!1,this.autonomousTrip=!1,this.pointer={x:t,y:e},this.watching=!0,this.awakeGrace=Math.max(this.awakeGrace,6),this.enter(this.state==="Sleepy Settle"?"Wake Up":"Notice User")}unwatch(){this.watching&&(this.watching=!1,this.state==="Notice User"&&this.enter("Idle Breathe"))}stunned=0;stun(t){this.stunned=Math.max(this.stunned,t)}dragDamp=0;sleepTouch=!1;sleepTapAt=-9;peekUntil=0;startleAt=-9;get asleep(){return this.state==="Sleepy Settle"}get peek(){const t=this.peekUntil-this.time;return t<=0?0:Math.min(1,t/.25,(1.4-t)/.15)}get startled(){return this.time-this.startleAt<.55}trip="walk";nextRun=!1;nextSteps=!0;stepRoute={x:0,y:0,dx:0,dy:0};tripDuration=6;inspectDuration=1;resting=!1;tapReaction=!1;wakeShape={x:1,y:1,bounce:0};awakeGrace=0;get charging(){return this.state==="Sleepy Settle"&&this.age>=4}get running(){return this.state==="Curious Approach"&&this.autonomousTrip&&this.trip==="run"&&this.phase==="follow"}get status(){let t=EM[this.state];return this.summoned&&this.state!=="Wake Up"&&(t="來找你了"),this.state==="Curious Approach"&&this.autonomousTrip&&(t=this.phase==="inspect"?"觀察一下":this.trip==="run"?"小跑一下":this.trip==="steps"?"一步一步走":"散步探索"),this.state==="Sleepy Settle"?t=this.charging?"睡眠充電中":"找個地方睡覺":this.state==="Idle Breathe"&&this.resting&&(t=this.energy<.2?"玩累了，趴一下":"趴著休息"),{label:t,energy:Math.round(this.energy*100),charging:this.charging}}pose={gazeX:0,gazeY:0,facingX:0,facingY:0,openness:1,tilt:0,size:1,squashX:1,squashY:1,bounce:0,excitement:0,reach:.32};time=0;age=0;nextGlance;gaze={x:0,y:0};pointer={x:0,y:0};pressed=!1;downAt=0;downPoint={x:0,y:0};moved=0;onBody=!1;taps=[];recoilUntil=0;happyUntil=0;hoverUntil=0;phaseAge=0;corner={x:1,y:1};anchor={x:0,y:0};recoilDirection={x:0,y:1};wakeSize=.7;body={x:0,y:0,vx:0,vy:0,width:800,height:600,radius:100,autonomous:!0};enter(t){const e=this.state;this.state=t,this.age=0,this.anchor={x:this.body.x,y:this.body.y},t==="Idle Breathe"&&(this.resting=["Curious Approach","Happy Bounce","Recoil"].includes(e),this.nextGlance=this.resting?1.7+this.random()*.6:1+this.random()*.5),t==="Curious Approach"&&(this.phase="reach",this.phaseAge=0),t==="Sleepy Settle"&&(this.corner={x:this.body.x<0?-1:1,y:1},this.autonomousTrip=!1),t==="Wake Up"&&(this.awakeGrace=4,this.wakeSize=this.pose.size,this.wakeShape={x:this.pose.squashX,y:this.pose.squashY,bounce:this.pose.bounce},this.nextRun=!1)}startTrip(){this.autonomousTrip=!0,this.inspectDuration=.8+this.random()*.7,this.trip=this.nextRun&&this.energy>.2?"run":this.nextSteps?"steps":"walk",this.nextRun=!this.nextRun,this.trip!=="run"&&(this.nextSteps=!this.nextSteps),this.tripDuration=this.trip==="steps"?4.8:this.trip==="run"?2.2+this.random():5+this.random()*2;const t=this.body,e=this.pointer.x-t.x,n=this.pointer.y-t.y,s=Math.max(1,Math.hypot(e,n)),a=Math.min(s,t.radius*1.6);this.stepRoute={x:t.x,y:t.y,dx:e/s*a,dy:n/s*a},this.enter("Curious Approach")}pickTarget(){const t=this.body,e=Math.max(0,t.width/2-t.radius*1.55),n=Math.max(0,t.height/2-t.radius*1.65);this.pointer={x:(t.x>0?-1:1)*e*(.6+this.random()*.35),y:(t.y>0?-1:1)*n*(.3+this.random()*.6)}}touch(t,e,n){if(n&&(this.summoned=!1,this.tapReaction=!1),this.pointer={x:t,y:e},this.autonomousTrip=!1,!n){this.moved=Math.max(this.moved,Math.hypot(t-this.downPoint.x,e-this.downPoint.y)),this.sleepTouch&&this.moved>this.body.radius*1.2&&(this.sleepTouch=!1,this.enter("Wake Up"));return}if(this.pressed=!0,this.downAt=this.time,this.downPoint={x:t,y:e},this.moved=0,this.onBody=Math.hypot(t-this.body.x,e-this.body.y)<this.body.radius*this.pose.size*1.3,this.state==="Sleepy Settle"){this.sleepTouch=!0;return}this.state==="Wake Up"||this.state==="Recoil"||this.enter("Notice User")}release(t=!1){if(!this.pressed)return;if(this.pressed=!1,this.sleepTouch){this.sleepTouch=!1,!t&&this.time-this.downAt<.3&&this.moved<10&&this.onBody&&(this.time-this.sleepTapAt<.45?(this.sleepTapAt=-9,this.peekUntil=0,this.startleAt=this.time,this.enter("Wake Up")):(this.sleepTapAt=this.time,this.peekUntil=this.time+1.4));return}if(t){this.taps=[],this.tapReaction=!1,this.state!=="Sleepy Settle"&&this.enter("Idle Breathe");return}if(this.state==="Recoil"||this.state==="Wake Up"){this.taps=[];return}const e=this.time-this.downAt;if(e<.3&&this.moved<10&&this.onBody){if(this.tapReaction=!0,this.taps=this.taps.filter(n=>this.time-n<.85),this.taps.push(this.time),this.taps.length>=3&&this.time>=this.recoilUntil){const n=this.body.x-this.pointer.x,s=this.body.y-this.pointer.y,a=Math.max(1,Math.hypot(n,s));this.recoilDirection={x:n/a,y:Math.hypot(n,s)<1?1:s/a},this.enter("Recoil"),this.recoilUntil=this.time+3,this.taps=[];return}}else this.taps=[],this.tapReaction=!1;e>.55&&Math.hypot(this.body.x-this.pointer.x,this.body.y-this.pointer.y)<this.body.radius*1.25&&this.time>=this.happyUntil&&this.random()<.75&&(this.enter("Happy Bounce"),this.happyUntil=this.time+6)}hover(t,e){this.pressed||this.time<this.hoverUntil||!["Idle Breathe","Random Glance"].includes(this.state)||Math.hypot(t-this.body.x,e-this.body.y)>this.body.radius*2.5||(this.pointer={x:t,y:e},this.autonomousTrip=!1,this.hoverUntil=this.time+6,this.enter("Notice User"))}step(t,e){if(t=Me(t,0,.05),this.body=e,this.time+=t,this.age+=t,this.phaseAge+=t,this.awakeGrace=Math.max(0,this.awakeGrace-t),this.charging)this.energy=Me(this.energy+t/15);else if(this.state!=="Sleepy Settle"&&this.state!=="Wake Up"){const R=Me(Math.hypot(e.vx,e.vy)/Math.max(1,e.radius),0,3),D=this.running?.022+R*.012:this.state==="Curious Approach"?.008+R*.01:this.state==="Happy Bounce"||this.state==="Recoil"?.02:.004;this.energy=Me(this.energy-t*D)}if(this.stunned>0&&(this.stunned=Math.max(0,this.stunned-t),!this.pressed&&!this.summoned&&!this.watching&&this.state!=="Sleepy Settle"&&(this.state!=="Idle Breathe"&&this.enter("Idle Breathe"),this.resting=!1,this.age=0,this.autonomousTrip=!1)),!e.autonomous&&!this.pressed&&["Random Glance","Sleepy Settle"].includes(this.state)&&this.enter("Idle Breathe"),!e.autonomous&&this.autonomousTrip&&(this.autonomousTrip=!1,this.enter("Idle Breathe")),e.autonomous&&!this.summoned&&!this.pressed&&this.energy<=0&&this.awakeGrace===0&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&this.state!=="Recoil"&&this.enter("Sleepy Settle"),this.state==="Idle Breathe"&&e.autonomous&&this.age>=this.nextGlance?(this.pickTarget(),this.gaze={x:Me((this.pointer.x-e.x)/e.radius,-1,1),y:Me((this.pointer.y-e.y)/e.radius,-.6,.6)},this.enter("Random Glance")):this.state==="Random Glance"&&this.age>.32?this.startTrip():this.state==="Notice User"&&this.age>.32&&!this.watching?this.tapReaction?(this.tapReaction=!1,this.time>=this.happyUntil&&this.random()<.65?(this.enter("Happy Bounce"),this.happyUntil=this.time+6):this.enter("Idle Breathe")):this.enter("Curious Approach"):this.state==="Recoil"&&this.age>.65?this.enter(this.pressed?"Notice User":"Idle Breathe"):this.state==="Happy Bounce"&&this.age>.85?this.enter("Idle Breathe"):this.charging&&this.energy>=1?this.enter("Wake Up"):this.state==="Wake Up"&&this.age>.95&&this.enter(this.watching?"Notice User":this.pressed||this.summoned?"Curious Approach":"Idle Breathe"),this.summoned){const R=Math.max(0,e.width/2-e.radius*1.3),D=Math.max(0,e.height/2-e.radius*1.3);this.pointer={x:Me(this.pointer.x,-R,R),y:Me(this.pointer.y,-D,D)}}const n=e.radius,s=this.pointer.x-e.x,a=this.pointer.y-e.y,r=Math.hypot(s,a);let o=e.x,l=e.y,c=!1,f=.65,d=!1,h=0,u=0,m=0,_=0,p=1,g=0,w=1,A=1,M=1,S=0,b=.03,T=.3;if(this.state==="Idle Breathe"&&!this.pressed&&(d=!0,this.resting)){const R=pn(this.age/.45)*(1-pn((this.age-(this.nextGlance-.28))/.28));A=1+.23*R,M=1-.4*R,S=-.32*R,T=.06,h=.38*Math.sin(Me((this.age-.4)/1.1)*Math.PI)*R,u=.1*R,p=.94,b=.015}if(this.state==="Random Glance"){const R=pn(this.age/.22);h=this.gaze.x*R,u=this.gaze.y*R,g=h*.055*pn((this.age-.18)/.3),o=this.anchor.x,l=this.anchor.y,c=!1,d=!0,f=0}if(["Notice User","Curious Approach","Wake Up"].includes(this.state)&&(h=Me(s/(n*1.2),-1,1),u=Me(a/(n*1.2),-1,1),g=h*.035),this.state==="Notice User"){const R=Math.sin(Math.PI*Me(this.age/.32));A=1+.1*R,M=1-.12*R,S=-.06*R,p=1-.18*R,b=.18,T=.1,d=!0,this.watching&&(g=h*.09,r>n*.12&&(m=s/r*.45,_=a/r*.45))}if(this.summoned&&(r>n*.12&&(this.summonFacing={x:s/r,y:a/r}),m=this.summonFacing.x,_=this.summonFacing.y,h=m,u=_,g=m*.045,d=!0),this.state==="Curious Approach"&&this.summoned){const R=this.summonStyle==="hold";o=this.pointer.x,l=this.pointer.y,c=this.age>=.02,d=!c,f=c?R?1.7:1.1:0,T=R?.12:.35,b=.4,S=R?0:Math.abs(Math.sin(this.age*9))*.025,r<n*.06&&Math.hypot(e.vx,e.vy)<n*.2&&(this.summoned=!1,this.enter(R?"Idle Breathe":"Happy Bounce"),this.awakeGrace=Math.max(this.awakeGrace,3),c=!1,d=!0)}else if(this.state==="Curious Approach")if(this.phase==="reach"&&this.phaseAge>(this.autonomousTrip?.12:.3)&&(this.phase="follow",this.phaseAge=0),this.autonomousTrip&&this.phase==="follow"?(this.phaseAge>this.tripDuration||this.trip!=="steps"&&r<n*.35)&&(this.phase="inspect",this.phaseAge=0):this.phase==="follow"&&(r<n*.4||!this.pressed&&this.phaseAge>1.4)&&(this.phase="inspect",this.phaseAge=0),this.phase==="inspect"&&this.pressed&&r>n*.75&&(this.phase="follow",this.phaseAge=0),this.phase==="inspect"&&!this.pressed&&this.phaseAge>this.inspectDuration)this.autonomousTrip&&this.trip==="run"&&this.energy>.2&&this.time>=this.happyUntil?(this.enter("Happy Bounce"),this.happyUntil=this.time+6):this.enter("Idle Breathe"),this.autonomousTrip=!1;else{const R=this.phase==="inspect"?n*.3:n*.18,D=Math.max(0,1-R/Math.max(1,r));if(o=e.x+s*D,l=e.y+a*D,c=!0,f=this.phase==="reach"?.09:this.phase==="follow"?.72:.1,b=this.phase==="follow"?.32:.1,T=this.phase==="reach"?.5:.75,this.phase==="reach"&&this.autonomousTrip&&(c=!1,d=!0,T=.12),this.phase==="inspect"&&(h=.55*Math.sin(Math.PI*Me(this.phaseAge/this.inspectDuration))*(this.gaze.x<0?-1:1),u=-.15,g=h*.035,p=.92,c=!1,d=!0,T=.06),this.autonomousTrip){if(this.phase==="follow"){const P=.5+.5*pn(this.energy/.25);f=(this.trip==="run"?this.personality==="spiky"?1.25:1:.42)*P,b=(this.trip==="run"?.58:.2)*P,S=this.trip==="run"?Math.abs(Math.sin(this.phaseAge*9))*.035:0,A=.97,M=1.045,r>n*.15&&(m=s/r*.7,_=a/r*.7)}if(T=this.trip==="run"?.45:.28,this.trip==="steps"){const P=Math.min(3,Math.floor(this.phaseAge/1.2)),N=this.phaseAge%1.2,L=(P+pn(N/.5))/4;if(this.phase==="follow"){o=this.stepRoute.x+this.stepRoute.dx*L,l=this.stepRoute.y+this.stepRoute.dy*L,d=N>=.55,c=!d,f=d?0:2;const H=Math.sin(Math.PI*Me(N/.55));S=.035*H,A=1-.035*H,M=1+.045*H,b=d?.04:.16,T=.16,h=Me(this.stepRoute.dx/n,-1,1),u=Me(this.stepRoute.dy/n,-1,1)}else c=!1,d=!0,T=.08}}}if(this.state==="Recoil"){const R=Math.sin(Math.PI*Me(this.age/.65));A=1+.22*R,M=1-.23*R,p=1-.7*R,b=.9*R,o=this.anchor.x+this.recoilDirection.x*n*.15*R,l=this.anchor.y+this.recoilDirection.y*n*.15*R,c=!0,f=.4,T=.1}if(this.state==="Happy Bounce"){const R=Me(this.age/.85);S=Math.sin(Math.PI*R)*.16,A=1-.08*Math.sin(Math.PI*R*2),M=1+.1*Math.sin(Math.PI*R*2),b=.65*Math.sin(Math.PI*R),p=.8}if(this.state==="Sleepy Settle"){const R=pn(this.age/4);A=1+.22*R,M=1-.48*R,S=-.36*R,w=1-.3*R,p=1-pn(this.age/3),b=0,T=.08,this.peek>0&&(h=Me(s/(n*1.2),-1,1)*.6,u=Me(a/(n*1.2),-1,1)*.6);const D=Math.max(0,e.width/2-n*1.55),P=Math.max(0,e.height/2-n*1.55);o=this.corner.x*D,l=this.corner.y*P,c=!0,f=.075}if(this.state==="Wake Up"){const R=pn(this.age/.6),D=Math.sin(Math.PI*Me(this.age/.9));w=this.wakeSize+(1-this.wakeSize)*pn(this.age/.75),A=this.wakeShape.x+(1-this.wakeShape.x)*R-.06*D,M=this.wakeShape.y+(1-this.wakeShape.y)*R+.12*D,S=this.wakeShape.bounce*(1-R),p=1,b=.3;const P=this.time-this.startleAt;if(P<.7){const N=Math.sin(Math.PI*Me(P/.7));S+=.45*N,A-=.1*N,M+=.28*N,b=.9*N}}if(this.energy<.2&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&!this.pressed){const R=1-pn(this.energy/.2);A*=1+.08*R,M*=1-.12*R,S-=.07*R,p*=.65+.35*pn(this.energy/.2),b*=.5+.5*pn(this.energy/.2)}this.pressed&&this.moved>4&&!this.sleepTouch&&(o=this.pointer.x,l=this.pointer.y,c=!0,d=!1,f=.9*(1-.75*this.dragDamp),T=.95*(1-.7*this.dragDamp),A=1,M=1,S=0,w=1,p=1,m=0,_=0,h=Me(s/n,-1,1),u=Me(a/n,-1,1),this.tapReaction=!1),this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&this.time%5.7<.14&&(p*=Math.abs(this.time%5.7-.07)/.07),w*=1+Math.sin(this.time*(this.state==="Sleepy Settle"?1.3:2.2))*.012;const E={gazeX:h,gazeY:u,facingX:m,facingY:_,openness:p,tilt:g,size:w,squashX:A,squashY:M,bounce:S,excitement:b,reach:T};for(const R of Object.keys(E)){const D=R==="facingX"||R==="facingY"?this.summoned?10:3:R==="openness"?24:R==="gazeX"||R==="gazeY"?12:16;this.pose[R]+=(E[R]-this.pose[R])*(1-Math.exp(-t*D))}return{x:o,y:l,drive:c,mobility:f,braking:d}}}class TM{constructor(t=!1,e=Math.random){this.autonomous=t,this.random=e}autonomous;random;mind=null;configureAutonomy(t){this.autonomous=t,t||(this.goalX=this.x,this.goalY=this.y)}behavior="Rest";age=0;duration=2.8;quiet=0;energy=.65;curiosity=.65;recovery=0;dashCooldown=0;originX=0;originY=0;goalX=0;goalY=0;bend=0;edgePhase=0;magnetX=0;magnetY=0;drive=!1;mobility=1;compact=0;breathPhase=0;lifeWeight=0;facing=0;get breath(){return 1+Math.sin(this.breathPhase)*this.lifeWeight*.018}get bodyScale(){return this.mind?.pose.size??1-this.compact*.12}get breathIntensity(){return this.behavior==="Sleepy"&&!this.active?.1:.23}get breathPeriod(){return this.behavior==="Sleepy"&&!this.active?4.8:2.8}enter(t,e){this.behavior=t,this.duration=e,this.age=0,this.originX=this.x,this.originY=this.y,this.bend=(this.random()-.5)*.8}live(t,e,n,s){if(this.drive=!1,this.mobility=1,!this.autonomous)return;if(this.dashCooldown=Math.max(0,this.dashCooldown-t),this.compact+=((this.behavior==="Sleepy"||this.edgePhase===1?1:0)-this.compact)*(1-Math.exp(-t*4)),this.active){this.quiet=0,this.energy=Math.min(1,this.energy+t*.08);return}if(this.quiet+=t,this.recovery>0){this.recovery-=t;return}const a=this.quiet>70;this.energy+=((a?.15:.62)-this.energy)*t*.025,this.curiosity=Math.max(.2,Math.min(.95,this.curiosity+t*(this.behavior==="Rest"?.035:-.01))),this.age+=t;const r=Math.max(0,e/2-s*1.65),o=Math.max(0,n/2-s*1.65);if(this.goalX=Math.max(-r,Math.min(r,this.goalX)),this.goalY=Math.max(-o,Math.min(o,this.goalY)),this.age>=this.duration){const u=this.behavior,m=this.random();if(this.edgePhase===1)this.edgePhase=2,this.goalX=Math.abs(this.x)>r*.75?this.x*.95:(this.random()-.5)*r,this.goalY=Math.abs(this.x)>r*.75?-this.y*.65+(this.random()-.5)*o:this.y*.95,this.enter("Explore",3.5);else if(this.edgePhase===2)this.edgePhase=0,this.goalX=this.x*.4,this.goalY=this.y*.4,this.enter("Drift",4);else if(u==="Dash"||u==="Drift"||u==="Explore"){const _=Math.abs(this.x)>r*.83||Math.abs(this.y)>o*.83;this.edgePhase=_&&r>0&&o>0?1:0,this.enter("Rest",this.edgePhase?1.2:1.5+this.random()*3)}else u==="Curious"?this.enter(this.energy>.45&&m<.4?"Explore":"Drift",3+this.random()*3):a&&u!=="Sleepy"&&m<.35?this.enter("Sleepy",5+this.random()*4):(this.goalX=(this.random()*2-1)*r,this.goalY=(this.random()*2-1)*o,m<.07&&this.energy>.4&&this.dashCooldown===0?(this.goalX=this.x>0?-r*.85:r*.85,this.enter("Dash",1.6+this.random()*.5),this.dashCooldown=30,this.energy-=.14):m<.35?this.enter("Drift",4+this.random()*3):m<.35+this.curiosity*.6?this.enter("Curious",1.4+this.random()*1.4):this.enter("Explore",3+this.random()*2))}const l=this.behavior;if(l==="Rest"||l==="Sleepy")return;this.drive=!0;const c=Math.min(1,this.age/this.duration),f=c*c*(3-2*c),d=this.goalX-this.originX,h=this.goalY-this.originY;if(l==="Curious"){const u=Math.max(1,Math.hypot(d,h)),m=s*.95*Math.sin(Math.PI*c);this.magnetX=this.originX+d/u*m,this.magnetY=this.originY+h/u*m,this.mobility=.07}else{const u=Math.sin(c*Math.PI)*this.bend*(l==="Explore"?1:.35),m=l==="Dash"?Math.min(1,c*2.5):f;this.magnetX=this.originX+d*m-h*u,this.magnetY=this.originY+h*m+d*u,this.mobility=l==="Dash"?1.3:.65}this.magnetX=Math.max(-r,Math.min(r,this.magnetX)),this.magnetY=Math.max(-o,Math.min(o,this.magnetY))}x=0;y=0;vx=0;vy=0;tx=0;ty=0;active=!1;pullX=0;pullY=0;cooldown=0;trailWait=0;trailSequence=0;drops=[];attract(t,e){this.mind?.touch(t,e,!this.active),this.active||(this.edgePhase=0,this.enter("Rest",2.8)),this.tx=t,this.ty=e,this.active=!0}hover(t,e){this.mind?.hover(t,e)}release(t=!1){this.mind?.release(t),this.active&&(this.goalX=this.magnetX=this.x,this.goalY=this.magnetY=this.y,this.edgePhase=0,this.recovery=2.4,this.enter("Rest",1.8)),this.active=!1,this.trailWait=0,this.trailSequence=0}update(t,e,n,s){let a=!1;if(this.mind){const u=this.mind.step(t,{x:this.x,y:this.y,vx:this.vx,vy:this.vy,width:e,height:n,radius:s,autonomous:this.autonomous});this.drive=u.drive,this.magnetX=u.x,this.magnetY=u.y,this.mobility=u.mobility,a=u.braking}else this.live(t,e,n,s);this.breathPhase+=t*Math.PI*2/this.breathPeriod;const r=this.autonomous&&!this.active?this.behavior==="Sleepy"?.5:1:0;this.lifeWeight+=(r-this.lifeWeight)*(1-Math.exp(-t*3));const o=this.autonomous&&!this.active?Math.tanh(this.vx/s)*.22+Math.sin(this.breathPhase*.43)*.035:0;this.facing+=(o-this.facing)*(1-Math.exp(-t*2));const l=this.active&&!this.mind,c=l||this.drive,f=Math.max(1,Math.ceil(t/.008)),d=t/f;for(let u=0;u<f;u++){const m=l?this.tx-this.x:this.drive?this.magnetX-this.x:0,_=l?this.ty-this.y:this.drive?this.magnetY-this.y:0,p=Math.hypot(m,_),g=Math.min(1,s*3/Math.max(1,p));this.vx+=(m*g*25*this.mobility-this.vx*(a?26:c?8:3.8))*d,this.vy+=(_*g*25*this.mobility-this.vy*(a?26:c?8:3.8))*d,this.x+=this.vx*d,this.y+=this.vy*d;const w=Math.min(this.mind?.pose.reach??(this.active?.95:.32),p/s*.45),A=c?m/Math.max(1,p)*w:this.vx/s*.045,M=c?_/Math.max(1,p)*w:this.vy/s*.045,S=this.mind?.travelling&&!this.active?-1:1;this.pullX+=(A*S-this.pullX)*(1-Math.exp(-d*15)),this.pullY+=(M*S-this.pullY)*(1-Math.exp(-d*15));const b=Math.max(0,e/2-s*1.3),T=Math.max(0,n/2-s*1.3);Math.abs(this.x)>b&&(this.x=Math.sign(this.x)*b,this.vx*=this.autonomous&&!this.active?0:-.22),Math.abs(this.y)>T&&(this.y=Math.sign(this.y)*T,this.vy*=this.autonomous&&!this.active?0:-.22);for(const x of this.drops){x.age+=d,x.trail&&(x.r*=Math.exp(-d*1.2));const E=x.age<(x.trail?.25:.35)?0:this.active&&Math.hypot(this.vx,this.vy)>s?x.trail?1.4:2.5:x.trail?12:18;x.vx+=((this.x-x.x)*E-x.vx*5)*d,x.vy+=((this.y-x.y)*E-x.vy*5)*d,x.x+=x.vx*d,x.y+=x.vy*d}}this.cooldown-=t;const h=Math.hypot(this.vx,this.vy);if(this.active&&h>s*.65){this.trailWait+=t;const u=this.trailSequence===0?.18:.18-Math.min(1,h/(s*4))*.06,m=this.drops.filter(A=>A.trail).at(-1),_=this.vx/h,p=this.vy/h,g=this.x-_*s*1.02,w=this.y-p*s*1.02;if(this.trailWait>=u&&this.drops.filter(A=>A.trail).length<=27&&(!m||Math.hypot(g-m.x,w-m.y)>s*.22)){for(const A of[-1,1]){const M=Math.sin(this.trailSequence*1.7+A*.8),S=s*A*(.22+.045*M),b=s*(A<0?.18:.34);this.drops.push({x:g-_*b-p*S,y:w-p*b+_*S,vx:this.vx*.12,vy:this.vy*.12,r:s*(A<0?.12:.095),age:0,life:2.1,trail:!0})}this.drops.push({x:g,y:w,vx:this.vx*.12,vy:this.vy*.12,r:s*.2,age:0,life:2.1,trail:!0}),this.trailSequence++,this.trailWait=0}}else this.trailWait=0;if(!this.active&&(this.mind?.running||this.drive&&this.behavior==="Dash")&&h>s*1.2&&this.cooldown<=0&&this.drops.length<48){const u=this.vx/h,m=this.vy/h,_=Math.min(1,h/(s*4)),p=!!this.mind?.running&&!this.active;for(let g=0;g<(p?2:4)&&this.drops.length<48;g++){const w=Math.sin(this.x*.07+this.y*.09+g*2.4),A=s*(1.02+g*.32),M=s*w*(.15+g*.08);this.drops.push({x:this.x-u*A-m*M,y:this.y-m*A+u*M,vx:this.vx*.08-m*w*s*.45,vy:this.vy*.08+u*w*s*.45,r:s*(p?[.08,.04][g]:[.2,.125,.07,.035][g])*(.8+_*.2)*(.9+.1*Math.abs(w)),age:0,life:1.6+.65*(1-g/4)+.2*Math.abs(w)})}this.cooldown=p?.3:.11-_*.035}this.drops=this.drops.filter(u=>u.age<u.life&&(u.age<.25||Math.hypot(u.x-this.x,u.y-this.y)>s*.8))}}const Ts={energy:0,bass:0,voice:0,air:0,hit:0,reach:0,snap:0,brightness:0},$s=i=>Math.max(0,Math.min(1,i)),Po=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));class AM{bands=Array.from({length:5},()=>({mean:0,peak:0,previous:0,cooldown:0}));rmsMean=0;rmsPeak=0;levels=[0,0,0,0];read(t,e,n,s){const a=n/(t.length*2),r=[[35,160],[160,500],[500,1600],[1600,4500],[4500,1e4]].map(([l,c])=>{const f=Math.max(1,Math.floor(l/a)),d=Math.min(t.length-1,Math.ceil(c/a));let h=0;for(let u=f;u<=d;u++){const m=10**(t[u]/20);h+=m*m}return Math.sqrt(h/Math.max(1,d-f+1))});let o=0;for(const l of e)o+=l*l;return this.update(r,Math.sqrt(o/Math.max(1,e.length)),s)}update(t,e,n){n=Math.min(.05,Math.max(.001,n));const s=$s((e-.0015)/.0045);this.rmsPeak=Math.max(e,this.rmsPeak*Math.exp(-n*.12)),this.rmsMean=Po(this.rmsMean,e,n,1.2);const a=[],r=[],o=Math.max(2e-5,...t);for(let d=0;d<5;d++){const h=this.bands[d],u=Math.max(0,t[d]??0),m=$s(u/(o*.22));h.cooldown-=n,h.peak=Math.max(u,h.peak*Math.exp(-n*.14));const _=Math.max(2e-5,h.peak*1.05+h.mean*.1);a.push($s(u/_)*s*m);const p=(u-h.previous)/Math.max(2e-5,h.peak*.45)*Math.min(2,1/60/n),g=(u-h.mean)/Math.max(2e-5,h.mean+h.peak*.18),w=s&&h.cooldown<=0&&p>.075&&g>.08?$s(p*.7+g*.35)*s*m:0;r.push(w),w>0&&(h.cooldown=d<2?.17:.11),h.mean=Po(h.mean,u,n,2.4),h.previous=u}const l=[$s(e/Math.max(2e-4,this.rmsPeak*1.05+this.rmsMean*.1))*s,a[0]*.82+a[1]*.18,a[2]*.6+a[3]*.4,a[4]];for(let d=0;d<4;d++)this.levels[d]=Po(this.levels[d],l[d],n,l[d]>this.levels[d]?90:24);const c=t.reduce((d,h)=>d+h,0),f=t.reduce((d,h,u)=>d+h*u/4,0)/Math.max(1e-5,c);return{energy:this.levels[0],bass:this.levels[1],voice:this.levels[2],air:this.levels[3],hit:Math.max(r[0],r[1]*.8),reach:Math.max(r[2],r[3]*.5),snap:Math.max(r[3]*.65,r[4]),brightness:f}}}class RM{time=0;previous=null;step(t,e){if(e){const o=e.state==="Recoil"?2:e.state==="Happy Bounce"?12:1,l=o!==this.previous;return this.previous=o,{id:o,signal:{...Ts,energy:e.pose.excitement*.35,bass:o===2?.3:0,hit:l&&o===2?.35:0,air:o===12?.12:0,snap:l&&o===12?.25:0,brightness:.5}}}this.time=(this.time+Math.min(.05,Math.max(0,t)))%6.3;const n=this.time<2.4?1:this.time<4.2?2:12,s=n===1?this.time:n===2?this.time-2.4:this.time-4.2,a=n!==this.previous;this.previous=n;const r=.28+.25*(.5-.5*Math.cos(s*Math.PI*2/2.4));return{id:n,signal:{...Ts,energy:r,voice:0,bass:n===2?.6:0,hit:a&&n===2?.7:0,air:n===12?.4:0,snap:a&&n===12?.75:0,brightness:.5}}}}const sr=i=>Math.max(0,Math.min(1,i)),fu={1:.3,2:.28,3:.42,8:.36,11:.44,12:.24};class CM{constructor(t=1.3,e=Math.random){this.envelopeFrequency=t,this.random=e}envelopeFrequency;random;lab=null;configureLab(t){this.lab=t,this.envelopeFrequency=t.audio.envelopeFrequency,this.test1=!0}preview(t,e){const n=this.chooseDirection(t);return this.pulseAngle=n,this.gesture={id:t,strength:sr(e),age:0,angle:n},{...this.gesture}}test1=!1;lastDirection=-1;lastByMotion=new Map;pulseAngle=0;setTest1(t){this.test1=t}chooseDirection(t){const e=this.lastByMotion.get(t),n=t===2||t===11,s=this.lab?.directions.length?this.lab.directions:Array.from({length:8},(o,l)=>l);let a=s.filter(o=>(this.lab?.avoidRepeat===!1||o!==this.lastDirection)&&(e===void 0||(n&&this.lab?.avoidAxis!==!1?o%4!==e%4:this.lab?.avoidRepeat===!1||o!==e)));a.length||(a=s);const r=a[Math.floor(this.random()*a.length)];return this.lastDirection=r,this.lastByMotion.set(t,r),r*Math.PI/4}allowed=new Set([1,2,8,11,12]);setAllowed(t){this.allowed=new Set(t.filter(e=>e!==3||!!this.lab)),this.gesture&&!this.allowed.has(this.gesture.id)&&(this.gesture=null)}gesture=null;cooldown={1:0,2:0,3:0,8:0,11:0,12:0};reachAngle=0;reachDirectionCooldown=0;previousBrightness=.5;phraseAge=0;envelope=0;crest=0;trough=0;sinceFeed=1/60;feed(t){const e=Math.max(.004166666666666667,this.sinceFeed);if(this.sinceFeed=0,t.energy<.025)return null;const n=t.voice*t.energy;this.phraseAge===0&&(this.crest=this.trough=this.envelope=n);const s=(n-this.envelope)/e;if(t.reach>.12&&t.voice>.08&&t.reach>=t.snap*.8&&this.reachDirectionCooldown<=0){const l=this.reachAngle+2.3999632297+(t.brightness-this.previousBrightness)*.7;this.reachAngle=Math.atan2(Math.sin(l),Math.cos(l)),this.previousBrightness=t.brightness,this.reachDirectionCooldown=.2}let a=null,r=0;if(this.lab?.audio.priority==="treble"&&this.allowed.has(12)&&t.snap>this.lab.audio.snap&&t.air>.08?(a=12,r=t.snap):this.allowed.has(2)&&t.hit>(this.lab?.audio.hit??.08)&&t.hit>=t.snap*.75&&t.hit>=t.reach*.8?(a=2,r=t.hit):this.allowed.has(12)&&t.snap>(this.lab?.audio.snap??.22)&&t.air>.08?(a=12,r=t.snap):this.phraseAge>.24&&n>.025&&(this.allowed.has(11)&&this.crest-n>.14/this.envelopeFrequency&&s<-.2/this.envelopeFrequency?(a=11,r=sr((this.crest-n)*3+this.crest*.65)):this.allowed.has(8)&&n-this.trough>.1/this.envelopeFrequency&&s>.12/this.envelopeFrequency&&(a=8,r=sr((n-this.trough)*3+n*.55))),!a&&this.lab&&this.allowed.has(3)&&t.reach>this.lab.audio.reach&&(a=3,r=t.reach),!a&&this.allowed.has(1)&&t.reach>(this.lab?.audio.reach??.09)&&t.voice>.08&&(a=1,r=t.reach),!a||this.cooldown[a]>0||(a===8||a===11)&&this.gesture&&this.gesture.age<.18||this.gesture&&this.gesture.id!==8&&this.gesture.id!==11&&this.gesture.id!==a&&this.gesture.age<.065&&r<this.gesture.strength*1.2)return null;const o=this.test1?this.chooseDirection(a):a===2?0:a===12?-.95+t.brightness*2.3:this.reachAngle;return a===1&&this.test1&&(this.pulseAngle=o),this.gesture={id:a,strength:sr(r),age:0,angle:o},this.cooldown[a]=a===8||a===11?fu[a]/this.envelopeFrequency:a===1?.14:.1,this.cooldown[a]*=this.lab?.audio.cooldown??1,(a===8||a===11)&&(this.crest=this.trough=n),{...this.gesture}}step(t,e){this.sinceFeed+=t;for(const l of[1,2,3,8,11,12])this.cooldown[l]-=t;this.reachDirectionCooldown-=t,this.envelope=e.voice*e.energy,e.energy<.025||e.voice<.06?(this.phraseAge=0,this.crest=this.trough=this.envelope):(this.phraseAge+=t,this.crest=Math.max(this.crest,this.envelope),this.trough=Math.min(this.trough,this.envelope));const n=this.gesture,s=this.allowed.has(1)?e.energy*.55:0,r={id:s>.025?1:null,pulse:s,pulseAngle:this.test1?this.pulseAngle:0,squash:0,stretch:0,splash:0,wave:0,wavePhase:0,coalesce:0,angle:this.reachAngle};if(!n)return r;n.age+=t*(e.energy<.025?1.8:1);const o=Math.min(1,n.age/fu[n.id]);if(o>=1)return this.gesture=null,r;if(r.id=n.id,r.angle=n.angle,n.id===1)r.pulse+=n.strength*Math.exp(-n.age*12)*.45;else if(n.id===2){const l=Math.exp(-Math.max(0,n.age-.04)*24),c=n.age>.1?.22*Math.sin(Math.PI*Math.min(1,(n.age-.1)/.18)):0;r.squash=(l-c)*n.strength,r.stretch*=.12}else n.id===3?r.stretch+=n.strength*Math.exp(-n.age*7)*.9:n.id===8?(r.stretch=0,r.wave=Math.sin(Math.PI*o)*n.strength,r.wavePhase=o*Math.PI*1.4):n.id===11?(r.stretch=0,r.coalesce=Math.sin(Math.PI*Math.pow(o,.65))*n.strength):(r.splash=n.strength*Math.exp(-n.age*13),r.stretch*=.12);return r}}const _e=192,Zs=Math.PI*2,Ui=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));class PM{constructor(t=1){this.motionScale=t;for(let e=0;e<_e;e++){const n=e/_e*Zs,s=.85*(1+.045*Math.cos(n-.7)+.035*Math.sin(3*n+.3));this.points[e].x=this.rest[e*2]=Math.cos(n)*s,this.points[e].y=this.rest[e*2+1]=Math.sin(n)*s}this.baseArea=this.area(this.rest)}motionScale;points=Array.from({length:_e},()=>({x:0,y:0}));droplets=[];rest=new Float64Array(_e*2);target=new Float64Array(_e*2);velocity=new Float64Array(_e*2);motionMap=new CM;motion={id:null,pulse:0,pulseAngle:0,squash:0,stretch:0,splash:0,wave:0,wavePhase:0,coalesce:0,angle:0};pendingSpray=null;seed=2941;signal={...Ts};inputAge=10;gain=.8;sprayCooldown=0;lastHit=0;lastSnap=0;coreX=0;coreY=0;baseArea=0;hasMotions=!0;area(t){let e=0;for(let n=0;n<_e;n++){const s=(n+1)%_e;e+=t[n*2]*t[s*2+1]-t[s*2]*t[n*2+1]}return e*.5}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}feed(t,e=.8){this.continuous=null,this.signal=this.hasMotions?t:Ts,this.gain=Ui(e),this.inputAge=0}setTest1(t){this.motionMap.setTest1(t)}lastTriggered=null;clipMotionScale=1;setClipMotionScale(t){this.clipMotionScale=Math.max(.5,Math.min(1.5,t))}continuous=null;feedContinuous(t,e){if(this.continuous=t,this.gain=Ui(e),this.signal={...Ts,energy:t.energy,brightness:.5},this.inputAge=0,t.impulse>0){this.strike(3,t.impulse,t.frame.angle);let n=0;for(let s=0;s<_e;s++)n=Math.max(n,Math.hypot(this.velocity[s*2],this.velocity[s*2+1]));t.droplets&&t.impulse>.32&&t.frame.stretch>.12&&t.activity>.2&&n>.65&&this.sprayCooldown<=0&&(this.pendingSpray={angle:t.frame.angle,power:t.impulse*this.gain,age:0},this.sprayCooldown=.4)}}manual=!1;turnSpeed=10;configureLab(t,e,n){this.motionMap.configureLab(t),this.manual=e,this.turnSpeed=n}preview(t,e){this.lastTriggered=t,this.gain=e;const n=this.motionMap.preview(t,e);this.strike(n.id,n.strength,n.angle)}pulseAngle=0;setMotionScale(t){this.motionScale=Ui(Number.isFinite(t)?t:1,1,1.5)}setAllowed(t){this.hasMotions=t.length>0,this.motionMap.setAllowed(t),t.includes(12)||(this.pendingSpray=null)}get response(){return{hit:this.lastHit,snap:this.lastSnap,energy:this.signal.energy,motion:this.motion.id}}strike(t,e,n){if(t===1||t===8||t===11)return;const s=e*this.gain*this.clipMotionScale;this.lastHit=Math.max(this.lastHit,e);const a=Math.cos(n),r=Math.sin(n);for(let o=0;o<_e;o++){const l=this.rest[o*2],c=this.rest[o*2+1];if(t===2){const f=l*a+c*r,d=-l*r+c*a;this.velocity[o*2]+=(a*f+r*d)*s*8*this.motionScale,this.velocity[o*2+1]+=(r*f-a*d)*s*8*this.motionScale}else if(t===3){const f=Math.exp(-((l-a*.78)**2+(c-r*.78)**2)/.22)*s*8;this.velocity[o*2]+=a*f*this.motionScale,this.velocity[o*2+1]+=r*f*this.motionScale}}t===12&&s>.18&&this.sprayCooldown<=0&&(this.pendingSpray={angle:n,power:s,age:0},this.sprayCooldown=.16)}makeTarget(t){const e=this.signal,n=this.gain;this.target.set(this.rest);const s=this.motion.pulse*n,a=this.motion.pulseAngle-this.pulseAngle;this.pulseAngle+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-t*this.turnSpeed));for(let P=0;P<_e;P++){const N=P/_e*Zs,L=s*(.24+.065*Math.cos((N-this.pulseAngle)*5+.3));this.target[P*2]+=Math.cos(N)*L,this.target[P*2+1]+=Math.sin(N)*L}const r=this.area(this.target);let o=0,l=0;const c=this.motion.stretch*n*2.5,f=this.motion.angle,d=.46,h=(e.brightness-.5)*.5,u=Math.cos(f),m=Math.sin(f);o=u*c,l=m*c;for(let P=0;P<6;P++){const N=(u-m*h)*c/6,L=(m+u*h)*c/6,H=u*.76+N*P,J=m*.76+L*P;for(let $=0;$<_e;$++){const z=this.target[$*2]-H,k=this.target[$*2+1]-J,W=Math.exp(-(z*z+k*k)/(d*d));this.target[$*2]+=N*W,this.target[$*2+1]+=L*W}}const _=this.motion.wave*n*.6,p=Ui(this.motion.coalesce*n*1.45),g=1.1*p,w=.85-.57*p,A=g*g+w*w;for(let P=0;P<_e;P++){const N=this.target[P*2],L=this.target[P*2+1],H=N*u+L*m,J=_*Math.sin(H*2.6-this.motion.wavePhase);if(this.target[P*2]-=m*J,this.target[P*2+1]+=u*J,p>1e-4){const $=P/_e*Zs-f,z=g*g*Math.cos(2*$)+Math.sqrt(Math.max(0,A*A-g**4*Math.sin(2*$)**2)),k=Math.sqrt(Math.max(.001,z))/.85*(1+.12*p*Math.cos($));this.target[P*2]*=k,this.target[P*2+1]*=k}}const S=1+this.motion.squash*n*.85,b=1/S,T=this.motion.splash*n;for(let P=0;P<_e;P++){const N=P/_e*Zs;let L=0;for(let k=0;T>1e-4&&k<9;k++){const W=f+k*Zs/9+.13*Math.sin(k*3),G=Math.atan2(Math.sin(N-W),Math.cos(N-W));L+=Math.exp(-((G/.12)**2))*(.25+.32*(.5+.5*Math.cos(k*5)))}const H=this.target[P*2],J=this.target[P*2+1],$=(H*u+J*m)*S,z=(-H*m+J*u)*b;this.target[P*2]=$*u-z*m+Math.cos(N)*L*T,this.target[P*2+1]=$*m+z*u+Math.sin(N)*L*T}let x=0,E=0;for(let P=0;P<_e;P++)x+=this.target[P*2],E+=this.target[P*2+1];x/=_e,E/=_e;const R=Math.sqrt(r*(1+e.bass*n*.08)/Math.max(.5,this.area(this.target))),D=1-Math.exp(-t*9);this.coreX+=(Ui(o*.17,-.3,.3)-this.coreX)*D,this.coreY+=(Ui(l*.17,-.3,.3)-this.coreY)*D;for(let P=0;P<_e;P++){const N=(this.target[P*2]-x)*R+this.coreX,L=(this.target[P*2+1]-E)*R+this.coreY;this.target[P*2]=this.rest[P*2]+(N-this.rest[P*2])*this.motionScale*this.clipMotionScale,this.target[P*2+1]=this.rest[P*2+1]+(L-this.rest[P*2+1])*this.motionScale*this.clipMotionScale}}step(t){t=Ui(t,0,.05),this.inputAge+=t,this.inputAge>.08&&(this.signal={...Ts});const e=this.signal,n=this.manual||this.continuous?null:this.motionMap.feed(e);n&&(this.lastTriggered=n.id,this.strike(n.id,n.strength,n.angle)),this.lastSnap=Math.max(this.lastSnap,e.snap),this.signal={...e,hit:0,reach:0,snap:0};const s=Math.max(1,Math.ceil(t/(1/240))),a=t/s;for(let r=0;r<s;r++){this.sprayCooldown-=a,this.lastHit*=Math.exp(-a*9),this.lastSnap*=Math.exp(-a*16),this.motion=this.continuous?this.continuous.frame:this.motionMap.step(a,e),this.pendingSpray&&(this.pendingSpray.age+=a),this.makeTarget(a);for(let o=0;o<_e;o++){const l=(o+_e-1)%_e,c=(o+1)%_e;for(let f=0;f<2;f++){const d=f===0?"x":"y",h=o*2+f,u=this.target[h]-this.points[o][d],m=(this.target[l*2+f]-this.points[l][d]+(this.target[c*2+f]-this.points[c][d]))*.5;this.velocity[h]+=(u*1100+(m-u)*65-this.velocity[h]*58)*a}}for(let o=0;o<_e;o++){const l=Math.hypot(this.velocity[o*2],this.velocity[o*2+1]),c=6*this.motionScale;l>c&&(this.velocity[o*2]*=c/l,this.velocity[o*2+1]*=c/l),this.points[o].x+=this.velocity[o*2]*a,this.points[o].y+=this.velocity[o*2+1]*a}this.moveDroplets(a)}return this.pendingSpray&&this.pendingSpray.age>=.035&&(this.spray(this.pendingSpray),this.pendingSpray=null),this.points}spray(t){const e=4+Math.floor(t.power*5);for(let n=0;n<e&&this.droplets.length<24;n++){const s=t.angle+n*2.399+(this.random()-.5)*.35;let a=this.points[0];const r=Math.cos(s),o=Math.sin(s);for(const f of this.points)f.x*r+f.y*o>a.x*r+a.y*o&&(a=f);const l=.016+(1-n/e)**2*.043,c=.55+this.random()*.85;this.droplets.push({x:a.x+Math.cos(s)*.018,y:a.y+Math.sin(s)*.018,vx:Math.cos(s)*c,vy:Math.sin(s)*c,radius:l,age:0,life:.45+this.random()*.5})}}moveDroplets(t){for(let e=this.droplets.length-1;e>=0;e--){const n=this.droplets[e];if(n.age+=t,n.age>=n.life){this.droplets.splice(e,1);continue}n.vx*=Math.exp(-t*1.5),n.vy*=Math.exp(-t*1.5),n.x+=n.vx*t,n.y+=n.vy*t}}}const pu={settings:Rl.settings};class LM{constructor(t=Math.random){this.random=t,this.mixer=new Cl(t)}random;mixer;analysis=new xd;sizing=new Pl;time=0;nextBurst=2;burst=0;previous=-1;axes=new Map;choose=t=>{const e=pu.settings,n=e.directions.length?e.directions:[0];let s=n.filter(r=>(!e.avoidRepeat||r!==this.previous)&&(!e.avoidAxis||![2,11].includes(t)||r%4!==this.axes.get(t)));s.length||(s=n);const a=s[Math.floor(this.random()*s.length)];return this.previous=a,this.axes.set(t,a%4),a*Math.PI/4};step(t,e){t=Math.max(0,Math.min(.05,t)),this.time+=t,this.nextBurst-=t,this.burst=Math.max(0,this.burst-t*2.4);const n=pu.settings,s=n.originalFlow;e.excitement===void 0&&n.autonomous&&this.nextBurst<=0&&(this.burst=1,this.nextBurst=2.2+this.random()*2.3);const a=Math.min(1,Math.max(0,e.speed)/3),r=e.excitement===void 0?.026+.012*(.5+.5*Math.sin(this.time*2.1))+.11*this.burst+.09*a:.006+e.excitement*.16+(e.dragging?.09*a:0),o=this.analysis.update(r,[r,r*.65,r*.3],t,s.sensitivity),l=this.mixer.step(t,o,s,n.clips.map(d=>({id:d,name:br[+d.split(":")[1]-1].name})),n.clipSizes,n.strength,n.speed,n.interval,this.choose);if(e.excitement!==void 0){const d=Math.min(1,.08+e.excitement*1.6+(e.dragging?a*.3:0));l.layers=l.layers.map(h=>({...h,weight:h.weight*d})),d<.3&&(l.spray=null)}const c=l.layers.reduce((d,h)=>d+h.weight,0),f=c?l.layers.reduce((d,h)=>d+h.objectScale*h.weight,0)/c:1;return this.sizing.step(t,"long:1",{"long:1":{object:(f-.5)*100,motion:50}}),{...l,object:this.sizing.object}}}const fe={passMin:.3,turnBack:.15,straight:1.35,shakePassMax:.2,shakePasses:5,shakeWindow:1.6,dizzyTime:2.6,dizzyAfter:1.6,strokePassMin:.2,strokePassMax:1.2,strokePasses:4,strokeWindow:5,strokeReach:1.8,loveTime:2.2,loveCooldown:60,dashStretch:.42,arriveSquash:.3,holdNotice:.4,holdStare:1,holdSlop:10};class DM{dizzy=0;love=0;stroking=0;purr=0;time=0;held=!1;down={x:0,z:0,t:0};start={x:0,z:0,t:0};far={x:0,z:0,t:0,d:0};path=0;last={x:0,z:0,t:0};shakes=[];strokes=[];overHead=!1;dizzyUntil=-1;loveUntil=-1;loveReady=0;fired=null;get dizzyActive(){return this.time<this.dizzyUntil}get loving(){return this.time<this.loveUntil}press(t,e,n,s,a,r){const o=r??this.time,l={x:t,z:e,t:o};if(this.time,n){this.held=!0,this.down=l,this.start=l,this.far={...l,d:0},this.path=0,this.last=l,this.shakes=[],this.strokes=[],this.overHead=!1;return}if(!this.held)return;this.r=s,this.asleep=a,this.path+=Math.hypot(t-this.last.x,e-this.last.z),this.last=l;const c=Math.hypot(t-this.start.x,e-this.start.z);if(c>=this.far.d){this.far={...l,d:c};return}if(Math.hypot(t-this.far.x,e-this.far.z)<fe.turnBack*s)return;if(this.far.d<fe.passMin*s){this.start={x:this.far.x,z:this.far.z,t:this.far.t},this.path=Math.hypot(t-this.far.x,e-this.far.z),this.far={...l,d:this.path};return}const f=Math.hypot(t-this.far.x,e-this.far.z);this.count(this.path-f,Math.max(Math.hypot(this.far.x-this.down.x,this.far.z-this.down.z),Math.hypot(t-this.down.x,e-this.down.z)),o,s,a),this.start={x:this.far.x,z:this.far.z,t:this.far.t},this.far={...l,d:f},this.path=f,this.r=s,this.asleep=a}r=1;asleep=!1;count(t,e,n,s,a){const r=this.far.t-this.start.t,o=this.time,l=t<=this.far.d*fe.straight;l&&r<fe.shakePassMax?(this.strokes=[],this.overHead=!1,this.shakes=this.shakes.filter(c=>n-c<fe.shakeWindow),this.shakes.push(n),this.shakes.length>=fe.shakePasses&&!a&&(this.dizzyActive||(this.fired="dizzy"),this.dizzyUntil=o+fe.dizzyTime,this.shakes=[])):l&&r<=fe.strokePassMax&&r>=fe.strokePassMin&&e<=fe.strokeReach*s?(this.shakes=[],this.overHead=!0,this.strokes=this.strokes.filter(c=>n-c<fe.strokeWindow),this.strokes.push(n),this.strokes.length>=fe.strokePasses&&(this.strokes=[],a?(this.purr=3,this.fired="purr"):o>=this.loveReady&&!this.dizzyActive&&(this.loveUntil=o+fe.loveTime,this.loveReady=o+fe.loveCooldown,this.fired="love"))):(this.shakes=[],this.strokes=[],this.overHead=!1)}release(){this.held&&this.far.d>=fe.passMin*this.r&&this.strokes.length===fe.strokePasses-1&&this.count(this.path,Math.hypot(this.far.x-this.down.x,this.far.z-this.down.z),this.far.t,this.r,this.asleep),this.held&&this.dizzyActive&&(this.dizzyUntil=Math.max(this.dizzyUntil,this.time+fe.dizzyAfter)),this.held=!1,this.overHead=!1,this.shakes=[],this.strokes=[]}triggerDizzy(t){t||(this.dizzyActive||(this.fired="dizzy"),this.dizzyUntil=Math.max(this.dizzyUntil,this.time+fe.dizzyTime))}step(t){this.time+=t;const e=(n,s,a)=>n+(s-n)*(1-Math.exp(-t*a));this.dizzy=e(this.dizzy,this.dizzyActive?1:0,this.dizzyActive?10:3),this.love=e(this.love,this.loving?1:0,this.loving?6:4),this.stroking=e(this.stroking,this.held&&this.overHead?1:0,8),this.purr=Math.max(0,this.purr-t)}}const kl=Math.PI*2,Ks=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),IM={original:.205/.185,spiky:1};class xc{constructor(t,e=Math.random){this.variant=t,this.magnet=new TM(!0,e),this.mind=new wM(e,t),this.magnet.mind=this.mind,t==="original"?(this.amoeba=new PM,this.amoeba.setTest1(!0)):(this.driver=new LM(e),this.core=new Md(Dr.spiky.settings,e),this.magnet.configureAutonomy(!0))}variant;mind;magnet;loop=new RM;amoeba=null;driver=null;core=null;k=100;width=800;height=600;userScale=1;outline=[];raw=[];velocity={x:0,z:0};accel={x:0,z:0};expressionState={happy:0,shock:0,wide:0};tricks=new DM;reaction=null;time=0;spin=0;wasSummoning=!1;arriveAge=-1;stretch={x:1,z:0,amount:0};state="";stateAge=0;radii=new Float32Array(ln);scale=1;lift=1;get status(){const t=this.mind.status;return this.tricks.dizzyActive?{...t,label:"頭好暈"}:this.tricks.loving?{...t,label:"好喜歡你"}:this.mind.peek>0?{...t,label:"偷看一眼"}:this.tricks.purr>0&&this.mind.asleep?{...t,label:"被摸得好舒服"}:this.mind.startled?{...t,label:"嚇醒了！"}:t}setView(t,e,n){this.k=t,this.width=e,this.height=n}setScale(t){this.userScale=t}get radiusWorld(){return IM[this.variant]*this.userScale}get radiusPx(){return this.radiusWorld*this.k}get x(){return this.magnet.x/this.k}get z(){return this.magnet.y/this.k}hit(t,e){const n=t-this.x,s=e-this.z,a=Math.hypot(n,s);if(a<1e-6)return!0;let r=Math.atan2(s,n);r<0&&(r+=kl);const o=r/kl*ln,l=Math.floor(o)%ln,c=o-Math.floor(o),f=(this.radii[l]*(1-c)+this.radii[(l+1)%ln]*c)*this.scale;return a<f*1.12+.08}touch(t,e,n){const s=!this.magnet.active;this.magnet.attract(t*this.k,e*this.k),this.tricks.press(t,e,s,this.radiusWorld,this.mind.asleep,n)}hover(t,e){this.magnet.hover(t*this.k,e*this.k)}release(t=!1){this.magnet.release(t),this.tricks.release()}summon(t,e,n="call"){this.magnet.release(!0),this.tricks.release(),this.mind.summon(t*this.k,e*this.k,n)}watch(t,e){this.mind.watch(t*this.k,e*this.k)}unwatch(){this.mind.unwatch()}shake(){this.tricks.triggerDizzy(this.mind.asleep)}step(t){const e=this.magnet,n=this.mind.pose,s=this.tricks;this.time+=t,s.step(t),this.reaction=s.fired,s.fired=null,this.reaction==="dizzy"&&this.mind.stun(fe.dizzyTime+.6),this.reaction==="love"&&this.mind.stun(fe.loveTime),(s.dizzyActive||s.loving)&&this.mind.stun(.3),this.mind.dragDamp=s.stroking;let a,r;if(this.variant==="original"){const u=Math.min(.05,t);e.update(u,this.width,this.height,this.radiusPx);const m=this.loop.step(u,this.mind),_=this.amoeba;_.setAllowed(m.id===1?[1]:[1,m.id]),_.setMotionScale(1.2),_.feed(m.signal,1),_.step(u),a=_.points,r=this.radiusWorld*n.size}else{const u=Math.min(t,.045),m=this.radiusPx,_=this.driver.step(u,{dragging:e.active,excitement:n.excitement,speed:Math.hypot(e.vx,e.vy)/Math.max(1,m)});e.update(u,this.width,this.height,m),this.core.stepLayers(u,_),a=this.core.points,r=this.radiusWorld*this.core.objectScale*e.bodyScale}this.raw=a,this.footprint(a),this.scale=r,this.lift=Ks(n.squashY*(1+n.bounce),.3,1.6),this.actions(t);const o=Math.max(.001,Math.min(.05,t)),l=e.vx/this.k,c=e.vy/this.k,f=(l-this.velocity.x)/o,d=(c-this.velocity.z)/o;this.velocity.x=l,this.velocity.z=c;const h=1-Math.exp(-o*20);return this.accel.x+=(f-this.accel.x)*h,this.accel.z+=(d-this.accel.z)*h,{x:this.x,z:this.z,ax:this.accel.x,az:this.accel.z,expression:this.express(t)}}actions(t){const e=this.tricks,n=this.mind,s=this.magnet,a=this.time,r=n.summoning;this.wasSummoning&&!r&&n.summonStyle==="call"&&n.state==="Happy Bounce"&&(this.arriveAge=0,this.reaction=this.reaction??"arrive"),this.wasSummoning=r;let o=1;if(this.arriveAge>=0){this.arriveAge+=t;const A=this.arriveAge,M=Math.exp(-5*A)*Math.cos(13*A);o*=1+fe.arriveSquash*.6*M,this.lift*=1-fe.arriveSquash*M,A>1.2&&(this.arriveAge=-1)}const l=Math.hypot(s.vx,s.vy)/Math.max(1,this.radiusPx),f=r&&n.summonStyle==="call"&&n.state==="Curious Approach"?fe.dashStretch*Ks(l/4):0,d=this.stretch;if(d.amount+=(f-d.amount)*(1-Math.exp(-t*(f>d.amount?10:7))),l>.2){const A=Math.hypot(s.vx,s.vy);d.x=s.vx/A,d.z=s.vy/A}const h=e.dizzy,u=e.love,m=Math.cos(a*6.5)*.1*h+Math.sin(a*7)*.08*u,_=Math.sin(a*6.5)*.1*h;if(this.lift*=(1-.08*h*(.5+.5*Math.sin(a*13)))*(1+.12*u*Math.abs(Math.sin(a*7))),e.purr>0&&n.asleep&&(this.lift*=1+.06*Math.min(1,e.purr)*Math.sin(a*4)),this.lift=Ks(this.lift,.3,1.6),d.amount<.001&&o===1&&Math.abs(m)+Math.abs(_)<1e-4)return;const p=1+d.amount,g=1/Math.sqrt(p),w=this.outline;for(let A=0;A<w.length;A++){const M=w[A],S=M.x*d.x+M.y*d.z,b=-M.x*d.z+M.y*d.x,T=S*p*o,x=b*g*o;w[A]={x:T*d.x-x*d.z+m,y:T*d.z+x*d.x+_}}mu(w,this.radii)}drops(){const t=[],e=Math.max(.001,this.scale),n=this.magnet,s=this.radiusPx,a=this.x,r=this.z;for(const o of n.drops){const l=Ks((o.life-o.age)/.7),c=Math.hypot(o.x-n.x,o.y-n.y)/s,d=(o.trail?Math.min(o.r/s,.2/Math.max(1,c)**1.4):o.r/s)*l*l*(3-2*l)*this.radiusWorld;d<=0||t.push({x:o.x/this.k/e,y:o.y/this.k/e,rx:d/e,ry:d*.9/e,angle:Math.atan2(o.vy,o.vx)})}if(this.amoeba)for(const o of this.amoeba.droplets){const l=Math.max(0,o.radius*Math.min(1,(o.life-o.age)/.22)*1.3)*this.scale;l>0&&t.push({x:(a+o.x*this.scale)/e,y:(r+o.y*this.scale)/e,rx:l/e,ry:l/e,angle:0})}if(this.core)for(const o of this.core.drops())t.push({x:a/e+o.x,y:r/e+o.y,rx:o.rx,ry:o.ry,angle:o.angle});return t}footprint(t){const e=this.mind.pose,n=this.magnet,s=this.outline;s.length=t.length;const a=e.squashX;if(this.variant==="original"){const r=n.pullX,o=n.pullY,l=Math.max(.001,Math.hypot(r,o));for(let c=0;c<t.length;c++){const f=t[c],d=(1+Math.tanh((f.x*r+f.y*o)/l*2.5))*.35;s[c]={x:f.x*a+r*d,y:f.y*a+o*d}}}else{const r=Math.min(1,Math.hypot(n.pullX,n.pullY)),o=Math.atan2(n.pullY,n.pullX),l=Math.cos(o),c=Math.sin(o);for(let f=0;f<t.length;f++){const d={x:t[f].x*a,y:t[f].y*a},h=d.x*l+d.y*c,u=-d.x*c+d.y*l,m=h+r*.95*(1+Math.tanh(h*2.5))/2,_=u*(1-r*.42*Math.exp(-(((h-.45)/.25)**2)));s[f]={x:m*l-_*c,y:m*c+_*l}}}mu(s,this.radii)}express(t){const e=this.mind,n=e.pose,s=this.expressionState;e.state!==this.state?(this.state=e.state,this.stateAge=0):this.stateAge+=t;const a=(h,u,m)=>h+(u-h)*(1-Math.exp(-t*m));s.happy=a(s.happy,e.state==="Happy Bounce"?1:0,e.state==="Happy Bounce"?18:6);const r=e.state==="Recoil"||e.startled;s.shock=a(s.shock,r?1:0,r?30:8),s.wide=a(s.wide,e.state==="Notice User"||e.state==="Wake Up"&&this.stateAge>.6?1:0,12);let o=1-n.openness;if(e.state==="Wake Up")for(const h of[.12,.42]){const u=(this.stateAge-h)/.18;u>0&&u<1&&(o=Math.max(o,Math.sin(Math.PI*u)))}const l=this.tricks,c=l.dizzy,f=l.love;this.spin+=t*7*c;const d=n.tilt+Math.sin(this.time*5)*.12*c+Math.sin(this.time*7)*.1*f;return o*=1-Math.max(s.happy,s.shock,c,f),{blink:Ks(o),gazeX:n.gazeX,gazeZ:n.gazeY,facingX:n.facingX,facingZ:n.facingY,tilt:d,happy:s.happy,shock:s.shock,wide:s.wide,spiral:c,spin:this.spin,heart:f,peek:e.peek}}}function mu(i,t){const e=i.length;for(let n=0;n<ln;n++){const s=n/ln*kl,a=Math.cos(s),r=Math.sin(s);let o=-1;for(let l=0;l<e;l++){const c=i[l],f=i[(l+1)%e],d=f.x-c.x,h=f.y-c.y,u=a*h-r*d;if(Math.abs(u)<1e-9)continue;const m=(c.x*h-c.y*d)/u,_=(c.x*r-c.y*a)/u;m>0&&_>=0&&_<=1&&m>o&&(o=m)}o>0?t[n]=o:t[n]>0||(t[n]=.85)}}class UM{enabled=!0;volume=.65;ctx=null;ensure(){if(!this.enabled||this.volume<=.01||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext??window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}play(t){const e=this.ensure();if(!e)return;const n=e.currentTime,s=Math.min(1,Math.max(0,this.volume))*.16,a=(r,o,l,c=0,f="sine",d=1)=>{const h=e.createOscillator(),u=e.createGain();h.type=f,h.frequency.setValueAtTime(r,n+c),o!==r&&h.frequency.exponentialRampToValueAtTime(Math.max(30,o),n+c+l),u.gain.setValueAtTime(1e-4,n+c),u.gain.linearRampToValueAtTime(s*d,n+c+Math.min(.018,l*.25)),u.gain.exponentialRampToValueAtTime(1e-4,n+c+l),h.connect(u),u.connect(e.destination),h.start(n+c),h.stop(n+c+l+.02)};switch(t){case"touch":a(340,520,.075,0,"sine",.65);break;case"peek":a(420,560,.09,0,"sine",.45);break;case"arrive":a(220,390,.12,0,"sine",.75),a(390,290,.09,.08,"sine",.45);break;case"happy":a(440,480,.12,0,"sine",.75),a(660,700,.18,.09,"sine",.8);break;case"love":a(523.25,523.25,.14,0,"sine",.7),a(659.25,659.25,.16,.09,"sine",.75),a(783.99,800,.24,.18,"triangle",.65);break;case"purr":a(110,96,.35,0,"triangle",.55),a(165,148,.32,.06,"sine",.35);break;case"shock":a(740,310,.13,0,"triangle",.9);break;case"dizzy":a(560,320,.14,0,"sine",.7),a(460,260,.14,.12,"sine",.65),a(380,210,.18,.24,"sine",.6);break;case"wake":a(280,440,.22,0,"sine",.6),a(440,587,.18,.14,"sine",.5);break}}}var wr;(function(i){i.Heavy="HEAVY",i.Medium="MEDIUM",i.Light="LIGHT"})(wr||(wr={}));var Bl;(function(i){i.Success="SUCCESS",i.Warning="WARNING",i.Error="ERROR"})(Bl||(Bl={}));const Lo=Cu("Haptics",{web:()=>Pu(()=>import("./web-C6QCqagl.js"),__vite__mapDeps([0,1]),import.meta.url).then(i=>new i.HapticsWeb)});function _i(i){if(!Lu)return;(i==="happy"?Lo.notification({type:Bl.Success}):i==="shock"?Lo.impact({style:wr.Heavy}):Lo.impact({style:wr.Light})).catch(()=>{})}function ba(i){const t=navigator.audioSession;if(t)try{t.type=i}catch{}}const gu=Cu("ScreenOrientation",{web:()=>Pu(()=>import("./web-zHNUnKMc.js"),__vite__mapDeps([2,1]),import.meta.url).then(i=>new i.ScreenOrientationWeb)});function Rd(i){Lu&&(i?gu.lock({orientation:"portrait"}):gu.unlock()).catch(()=>{})}let vc=!1,As=null,_u=!1;async function Cd(){if(!vc||document.hidden)return;const i=navigator.wakeLock;if(!(!i||As&&!As.released))try{As=await i.request("screen")}catch{As=null}}async function Pd(){const i=As;if(As=null,i&&!i.released)try{await i.release()}catch{}}function NM(){_u||(_u=!0,document.addEventListener("visibilitychange",()=>{document.hidden?Pd():vc&&Cd()}))}function FM(i){vc=i,NM(),i?Cd():Pd()}class OM{enabled=!1;ax=0;az=0;onShake;targetX=0;targetZ=0;listening=!1;shakeHits=[];lastShake=0;async setEnabled(t){if(!t)return this.enabled=!1,this.targetX=this.targetZ=this.ax=this.az=0,!1;if(typeof window>"u")return!1;try{const e=window.DeviceMotionEvent;if(e?.requestPermission&&await e.requestPermission()!=="granted")return!1;const n=window.DeviceOrientationEvent;if(n?.requestPermission&&await n.requestPermission()!=="granted")return!1}catch{return!1}return this.enabled=!0,this.bind(),!0}bind(){this.listening||typeof window>"u"||(this.listening=!0,window.addEventListener("deviceorientation",t=>{if(!this.enabled)return;const e=t.gamma??0,n=t.beta??0,s=a=>Math.max(-1,Math.min(1,a));this.targetX=s(e/45)*14,this.targetZ=s((n-35)/45)*14}),window.addEventListener("devicemotion",t=>{if(!this.enabled)return;const e=t.acceleration??t.accelerationIncludingGravity;if(!e)return;const n=Math.hypot(e.x??0,e.y??0,e.z??0),s=t.acceleration?16:25,a=performance.now();n>s&&a-this.lastShake>140&&(this.lastShake=a,this.shakeHits=this.shakeHits.filter(r=>a-r<1200),this.shakeHits.push(a),this.shakeHits.length>=4&&(this.shakeHits=[],this.onShake?.()))}))}step(t){const e=1-Math.exp(-Math.min(.05,t)*10);if(!this.enabled){this.ax+=(0-this.ax)*e,this.az+=(0-this.az)*e;return}this.ax+=(this.targetX-this.ax)*e,this.az+=(this.targetZ-this.az)*e}}let Ld="zh";function kM(i){return i!=="auto"?i:(navigator.languages?.length?navigator.languages:[navigator.language]).some(e=>/^zh\b/i.test(e))?"zh":"en"}function BM(i){Ld=i,document.documentElement.lang=i==="zh"?"zh-Hant":"en"}function j(i,t){let e=Ld==="en"?zl[i]??i:i;return t&&(e=e.replace(/\{(\w+)\}/g,(n,s)=>s in t?String(t[s]):n)),e}const xu=new WeakMap,vu=new WeakMap,zM=["aria-label","placeholder","title"];function HM(i=document.body){const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:e=>e instanceof Element&&(e.hasAttribute("data-i18n-skip")||e.tagName==="SCRIPT"||e.tagName==="STYLE")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});for(let e=t.nextNode();e;e=t.nextNode())if(e.nodeType===Node.TEXT_NODE){const n=xu.get(e)??e.textContent??"",s=n.trim();if(!s||!(s in zl))continue;xu.set(e,n),e.textContent=n.replace(s,j(s))}else{const n=e,s=vu.get(n)??{};for(const a of zM){const r=s[a]??n.getAttribute(a);!r||!(r in zl)||(s[a]=r,n.setAttribute(a,j(r)))}vu.set(n,s)}}const zl={音樂:"Music",寵物:"Pet",設定:"Settings",隱藏介面:"Hide controls",顯示介面:"Show controls",模式:"Mode","調整你的 ferrokin":"Make ferrokin yours",關閉:"Close",關閉設定:"Close settings",設定模式:"Settings for",聲音輸入:"Sound input",拾音敏感度:"Mic sensitivity","只影響麥克風拾音，音樂檔案和 Demo 的表現維持原樣。":"Only affects the microphone; music files and the Demo play as they are.",畫面變化:"Variety",緩慢自轉:"Slow turn",鏡頭漫遊:"Roaming camera","磁流體整團慢慢轉向，同樣的動作會從不同方向出現。":"The whole body slowly turns, so the same moves come from new directions.","鏡頭緩慢左右擺動、高低起伏，換個角度看。拖動畫面時暫停。":"The camera slowly sways side to side and up and down for a new angle. Pauses while you drag the view.",電子:"Electronic",慢板:"Lo-fi",放克:"Funk",冥想:"Meditation","Demo 歌曲":"Demo songs",動作款式:"Motion style",圓滑版:"Smooth",尖刺版:"Spiky",原版:"Original","Pet 名字":"Pet name",款式:"Style",眼睛:"Eyes","點陣 LED":"LED dots",發光圓環:"Glowing rings",眼睛顏色:"Eye colour","點陣與圓環皆可自訂發光顏色。":"Both LED dots and glowing rings can use any glow colour.",琥珀橘:"Amber",天青光:"Cyan glow",液體質感:"Liquid feel",結實果凍:"Firm jelly",標準磁流體:"Standard",稀薄液體:"Fluid","調整磁流體的 Q 彈度與流動感。":"Adjust how bouncy or fluid the surface feels.",螢幕與視角:"Screen & view",保持螢幕常亮:"Keep screen awake","觀看音樂或寵物時不自動關閉螢幕。":"Prevent the screen from dimming while watching.",重設視角與大小:"Reset view & size","已重設視角與大小。":"View and size reset.",畫面更新率:"Frame rate","越高越流暢、越耗電。":"Higher is smoother but uses more battery.","目前約 {n} fps · 每幀運算 {ms} ms":"Now about {n} fps · {ms} ms of work per frame",再看一次操作說明:"Show the tips again",重設此模式設定:"Reset this mode","確定還原？":"Reset?",確認重設:"Reset",取消:"Cancel",全部恢復初始值:"Reset all to defaults","確定全部恢復初始值？":"Clear all saved settings and reset?",確認恢復:"Reset all",設定會自動保存於此裝置:"Settings are saved on this device automatically","此瀏覽器無法保存設定；目前的調整仍會立即套用。":"Settings cannot be saved here; changes still apply right away.","已還原 {scope} 的預設設定。":"{scope} settings are back to their defaults.",知道了:"Got it",音源與播放:"Sound source and playback",匯入音檔:"Import audio",麥克風:"Microphone","倒退 10 秒":"Back 10 seconds",播放或暫停:"Play or pause",停止:"Stop",播放位置:"Position",音量:"Volume",選擇音源開始:"Pick a sound source to start","無法播放此檔案：請選「檔案」App 裡未加密的音檔":"Can’t play this file: pick an unprotected audio file from the Files app","無法使用麥克風：請允許麥克風權限後再試一次":"Microphone unavailable: allow microphone access and try again",音樂模式:"Music",選音源:"Pick a sound","播放 Demo、匯入音檔，或打開麥克風聽身邊的音樂。":"Play the Demo, import an audio file, or turn on the microphone to follow the music around you.","只能選「檔案」App 裡的音檔；Apple Music 的歌曲有版權保護，無法匯入。":"Pick audio files from the Files app. Apple Music songs are copy-protected and can’t be imported.",轉視角:"Look around","在畫面上拖曳。":"Drag on the screen.",調整大小:"Resize","雙指捏合。":"Pinch with two fingers.","右上角：外觀、背景燈光、陰影、畫面更新率。":"Top right: finish, background lights, shadow, frame rate.",寵物模式:"Pet","按住牠拖曳，牠會跟著你的手指走。":"Hold and drag it; it follows your finger.",逗牠開心:"Make it happy","按住牠約半秒再放開。":"Hold it for about half a second, then let go.",帶著走:"Lead it",摸頭:"Pet its head","在牠身上慢慢來回滑四下，牠會冒出愛心眼。":"Slowly stroke back and forth over it four times for heart eyes.",甩暈牠:"Make it dizzy","按住牠快速來回甩，牠會頭暈眼花。":"Hold it and shake quickly back and forth.",盯著再衝:"Stare, then dash","長按空白處，牠會盯著看一秒，再衝過去。":"Press and hold an empty spot: it stares for a second, then dashes over.","玩累了會自己去睡覺充電。睡著時點一下會偷看，點兩下會嚇醒。":"When tired it naps to recharge. Tap once while it sleeps and it peeks; tap twice and it wakes with a start.",嚇牠一跳:"Startle it","很快地連點牠三下。":"Tap it three times quickly.",叫牠過來:"Call it over","在任何地方點兩下。":"Double-tap anywhere.","轉視角、調大小":"Look around, resize","拖曳空白處轉視角，雙指捏合調整大小。":"Drag empty space to look around; pinch to resize.",休息:"Rest","雙擊任意位置叫我過去，也可以拖動我。":"Double-tap anywhere to call me, or drag me around.","休息充電中，雙擊想讓我過去的位置。":"Recharging. Double-tap where you want me to go.",陪在你身邊:"Right here with you",看看旁邊:"Looking around",注意到你了:"Noticed you",讓我看看:"Let me see",音畫同步:"A/V sync",音畫同步說明:"About A/V sync","覺得動作比音樂慢，往右調；比音樂快，往左調。每支手機的效能不同，耳機（尤其藍牙）也會有延遲，可依自己的感覺微調。只影響 Demo 和音樂檔案；麥克風是即時的聲音，不受影響。":"If the motion trails the music, slide right; if it runs ahead, slide left. Phones differ in speed and headphones (Bluetooth especially) add their own delay, so adjust it by feel. Affects the Demo and music files only; the microphone is live sound and is not affected.",怎麼和牠互動:"How to play with it",敏感度:"Sensitivity","燈光跟著低頻（鼓、貝斯）一亮一暗，顏色沿用上面的燈光設定。播放 Demo、音樂檔案或開啟麥克風即可看到。":"The lights pulse with the low end (drums, bass), in the colours set above. Play the Demo, a music file or the microphone to see it.",頭好暈:"So dizzy…",好喜歡你:"Love you!",偷看一眼:"Just peeking",被摸得好舒服:"Comfy…","嚇醒了！":"Woke with a start!",嚇了一跳:"Startled!",好開心:"So happy",打瞌睡中:"Dozing",醒來陪你:"Awake for you",來找你了:"Coming to you",觀察一下:"Taking a look",小跑一下:"A little run",一步一步走:"Step by step",散步探索:"Exploring",睡眠充電中:"Sleeping · recharging",找個地方睡覺:"Finding a place to sleep","玩累了，趴一下":"Tired, lying down",趴著休息:"Resting",語言:"Language",自動:"Auto",色相:"Hue",飽和度:"Saturation",明度:"Lightness",柔和色系:"Soft colours",鮮明色系:"Vivid colours",我的顏色:"My colours","用下方「自訂顏色」調好、放開滑桿後，最近 5 個顏色會記在這裡。":"Mix a colour under “Custom colour”; when you let go of a slider, your last 5 colours are kept here.",自訂顏色:"Custom colour","組合 {n}":"Preset {n}",組合名稱:"Preset name","刪除{name}":"Delete {name}","還沒有存檔。":"Nothing saved yet.",儲存目前設定:"Save current settings","最多 {n} 組，再存會取代最舊的一組。":"Up to {n}; saving another replaces the oldest.",光區:"Light zones",中央:"Centre",左上:"Upper left",右上:"Upper right",下方:"Bottom","解鎖 PRO 後可儲存組合。":"Unlock PRO to save presets.","預覽中：關閉設定後恢復。":"Preview: goes back when you close the settings.","：單色流光、雙色流光、疾影、背景燈光（含呼吸、節奏），一次買斷，之後新增的 PRO 功能也包含在內。":": Mono Flow, Duo Flow, Afterimage and background lights (with breathe and rhythm), one purchase, including PRO features added later.",模擬免費版:"Try the free version","網頁預覽：恢復 PRO 全開":"Web preview: open all PRO again",點畫面空白處關閉設定:"Tap the empty preview to close settings","PRO 預覽中・只能用 Demo・關閉設定後恢復":"PRO preview · Demo only · ends when you close settings","PRO 預覽只能搭配 Demo":"PRO preview plays with the Demo only","解鎖 {price}":"Unlock {price}","▶ 用 Demo 預覽":"▶ Preview with the Demo","開了背景燈光時，這是燈光底下的底色。":"With background lights on, this is the colour under them.","已解鎖全部 PRO 外觀，謝謝支持！":"All PRO finishes unlocked. Thank you!","沒有完成購買。":"The purchase wasn’t completed.","網頁預覽版：PRO 外觀全部開放。":"Web preview: all PRO finishes are open.","已解鎖全部 PRO 外觀。":"All PRO finishes are unlocked.","解鎖 PRO":"Unlock PRO","：單色流光、雙色流光、疾影，一次買斷，之後新增的 PRO 外觀也包含在內。":": Mono Flow, Duo Flow and Afterimage, one purchase, including PRO finishes added later.","開啟購買…":"Opening purchase…","解鎖全部 PRO · {price}":"Unlock all PRO · {price}","查詢購買紀錄…":"Checking purchases…",恢復購買:"Restore purchase",精選主題:"Curated scenes","一鍵套用外觀、背景燈光、陰影與動作風格。":"Apply finish, lights, shadow and motion style in one tap.",極簡白瓷:"Minimal porcelain",深夜冥想:"Midnight calm",賽博雙光:"Cyber duo",熔岩律動:"Molten pulse",外觀:"Finish",黑色亮面:"Black gloss",霧面墨玉:"Matte obsidian",單色流光:"Mono Flow",雙色流光:"Duo Flow",疾影:"Afterimage",液態水銀:"Liquid mercury",幻彩油膜:"Iridescent oil",熔岩餘燼:"Magma ember","磁流體本身不變；付費外觀在它上面加上流動的光、殘影或特殊材質。":"The liquid stays the same; PRO finishes add flowing light, afterimage or special materials.","低光澤絲絨霧面黑，呈現柔和低調的墨玉質感。":"Soft velvet matte black with a subtle obsidian sheen.","高反光銀白液態金屬質感，搭配深色底色更有未來感。":"Mirror-like silver liquid metal; pairs well with a dark backdrop.","依視角與液體曲面折射出幻彩薄膜光澤，尖刺與波紋更立體。":"Thin-film rainbow shimmer across curves, ripples and spikes.","冷卻黑曜石表面在邊緣與劇烈律動處透出橘紅熔岩餘燼。":"Dark obsidian crust glowing with molten orange embers along rims and motion.",寵物互動音效:"Pet sound effects","輕柔的合成物理音效，摸頭、彈跳、嚇醒時發聲。":"Gentle synthesized sounds for touches, bounces and reactions.","傾斜感應（陀螺儀）":"Tilt sensor (gyroscope)","傾斜手機時液體隨重力晃動；搖晃手機可把寵物甩暈。":"Tilting sways the liquid; shaking your phone makes the pet dizzy.",上一首:"Previous track",下一首:"Next track",循環模式:"Repeat mode","循環：列表":"Repeat: all","循環：單曲":"Repeat: one","循環：關閉":"Repeat: off","無法啟用傾斜感應：請允許動作與方向權限":"Tilt sensor unavailable: allow motion & orientation access","已套用主題：{name}":"Applied scene: {name}","預覽中：關閉設定後會回到黑色亮面。":"Preview: closing the settings goes back to Black gloss.",螢光綠:"Neon green","快速甩出的部分會留下會淡掉的彩色殘影；不動時沒有。轉動視角時暫停。":"Fast-moving parts leave a fading coloured afterimage; none when still. Paused while you turn the view.",殘影顏色:"Afterimage colour",殘影長度:"Afterimage length","{n} 秒":"{n} s",我的疾影:"My afterimages","光效顏色 1":"Light colour 1",光效顏色:"Light colour","光效顏色 2":"Light colour 2",透明度:"Opacity","光只在液體流動時跑動，靜止時幾乎看不見。":"The light only travels while the liquid moves; at rest it is barely visible.",我的雙色流光:"My Duo Flows",我的單色流光:"My Mono Flows",背景燈光:"Background lights",開啟背景燈光:"Background lights on","套用到全部光區：":"Apply to all zones:",全部光區顏色:"All zones colour",燈光總亮度:"Overall brightness",個別光區設定:"Individual zones","{n} 個已開啟":"{n} on","正在調整：{zone}":"Editing: {zone}","先點一個位置，再選它的顏色。":"Tap a position first, then pick its colour.","{zone}顏色":"{zone} colour",開啟此光區:"Zone on",光區亮度:"Zone brightness",未觸發時的底色:"Base colour between beats","總亮度 {n}%":"Brightness {n}%",背景底色:"Background colour","燈光也會映在磁流體的邊緣。":"The lights also reflect along the liquid’s edge.",我的燈光組合:"My light presets",背景燈光模式:"Light mode",固定:"Steady",呼吸:"Breathe",節奏:"Rhythm",呼吸週期:"Breath period","{n} 秒／次":"{n} s per breath",明暗幅度:"Depth","背景底色緩慢呼吸，不跟隨節拍；週期越短，呼吸越快。":"The background slowly breathes, not with the beat; a shorter period breathes faster.","1. 選擇觸發顏色":"1. Pick the flash colour","改色會套用到「{source}」已綁定的 {n} 個光區。":"A new colour applies to the {n} zones linked to “{source}”.","之後點的光區會用這個顏色亮起。":"Zones you tap next will light up in this colour.",觸發顏色:"Flash colour","2. 選擇音訊來源":"2. Pick a sound source",燈光音訊來源:"Light sound source","3. 點選光區，可複選":"3. Tap zones (several allowed)","點到的光區會跟著{source}亮起，再點一次取消。":"Tapped zones light up with the {source}; tap again to remove.","先選上面的音量、低頻、中頻或高頻。":"First pick volume, bass, mids or treble above.",未綁定:"Not linked",反應細節:"Response","敏感度 {n}×":"Sensitivity {n}×",觸發敏感度:"Sensitivity",亮光強度:"Flash strength",淡出時間:"Fade-out","取較強的來源控制亮度，不相加；淡出後回到底色。":"The stronger source sets the brightness (they don’t add up); it fades back to the base colour.","播放 Demo、音樂檔案或開啟麥克風，即可看到反應。":"Play the Demo, a music file or the microphone to see it react.",低頻:"Bass",中頻:"Mids",高頻:"Treble",純白:"White",石墨:"Graphite",預設:"Default","寵物模式只用單一底色，不開背景燈光，省電也更順。":"Pet mode uses one plain colour (no background lights): smoother and easier on the battery.",左上角:"Top left",上方:"Top",右上角:"Top right",右側:"Right",右下角:"Bottom right",左下角:"Bottom left",左側:"Left",中央左上:"Centre upper left",中央右上:"Centre upper right",中央下方:"Centre bottom",電光藍:"Electric blue",桃紅:"Magenta",藍紫:"Violet blue",青綠:"Teal",橘紅:"Orange red",薄荷綠:"Mint",淡紫藍:"Periwinkle",冰青藍:"Ice cyan",霧灰:"Mist grey",柔青:"Soft cyan",蜜桃:"Peach",奶油黃:"Cream",柔薄荷:"Soft mint",櫻花粉:"Sakura pink",天空藍:"Sky blue",淡紫:"Lavender",陰影:"Shadow",顯示陰影:"Show shadow",陰影細節:"Shadow details","透明度 {n}%":"Opacity {n}%",陰影顏色:"Shadow colour",陰影透明度:"Shadow opacity",陰影距離:"Shadow distance",邊緣柔化:"Softness","距離越長，燈光越低、影子拉得越長；柔化 0 時輪廓清晰。":"Longer distance means a lower light and a longer shadow; softness 0 gives a crisp edge."};function ar(i,t=85){const e=mc("#A1C8FF",75,!0);e.brightness=t;for(const n of nn){const s=i[n.id]??i.default;s?e.zones[n.id]={enabled:!0,color:s,brightness:80}:e.zones[n.id]={enabled:!1,color:"#168CFF",brightness:0}}return e}const GM=[{id:"minimal",name:"極簡白瓷",paid:!1,swatch:"linear-gradient(135deg,#e9e7e3 50%,#1c1b19 50%)",preset:"smooth",look:{finish:"black",colors:{...ta},dualColors:{...ea},trail:{...ys},lights:{...mc("#A1C8FF",75,!1),background:"white"},backdrop:"#E9E7E3"},lighting:Ln(),shadow:{...Gi}},{id:"midnight",name:"深夜冥想",paid:!0,swatch:"linear-gradient(135deg,#0f1724,#1d8cff)",preset:"smooth",look:{finish:"white-blue",colors:{primary:198,secondary:230},dualColors:{...ea},trail:{...ys},lights:ar({default:"#1A3B6E","center-left":"#168CFF","center-right":"#25DCEC","center-bottom":"#2A4D8F"},55),backdrop:"#11151B"},lighting:{...Ln(),mode:"breathe",period:8,depth:.55},shadow:{enabled:!0,color:"#060a10",opacity:.35,distance:22,softness:18}},{id:"cyber",name:"賽博雙光",paid:!0,swatch:"linear-gradient(135deg,#168cff,#ef25dc)",preset:"spiky",look:{finish:"blue-gold",colors:{...ta},dualColors:{primary:196,secondary:316,opacity:1},trail:{...ys},lights:ar({"top-left":"#168CFF",top:"#6555FF","top-right":"#EF25DC",left:"#25DCEC",right:"#EF25DC","bottom-left":"#168CFF",bottom:"#6555FF","bottom-right":"#FF45A8","center-left":"#25DCEC","center-right":"#EF25DC","center-bottom":"#6555FF"},72),backdrop:"#12121A"},lighting:{...Ln(),mode:"rhythm",sensitivity:1.7,beatDepth:.72},shadow:{enabled:!0,color:"#090612",opacity:.42,distance:26,softness:16}},{id:"oil",name:"幻彩油膜",paid:!0,swatch:"linear-gradient(135deg,#25e8bf,#6555ff,#ef25dc)",preset:"spiky",look:{finish:"iridescent",colors:{...ta},dualColors:{...ea},trail:{...ys},lights:ar({"top-left":"#25E8BF","top-right":"#8D9AFF","bottom-left":"#6555FF","bottom-right":"#EF25DC","center-left":"#25DCEC","center-right":"#B6BAFF"},50),backdrop:"#15181F"},lighting:{...Ln(),mode:"breathe",period:6,depth:.45},shadow:{enabled:!0,color:"#0b0d14",opacity:.32,distance:20,softness:14}},{id:"lava",name:"熔岩律動",paid:!0,swatch:"linear-gradient(135deg,#1f120d,#ff5a1f,#ffb32c)",preset:"spiky",look:{finish:"magma",colors:{...ta},dualColors:{...ea},trail:{...ys},lights:ar({"center-left":"#FF7025","center-right":"#FF451A","center-bottom":"#FFB025","bottom-left":"#C43210",bottom:"#FF7025","bottom-right":"#C43210"},65),backdrop:"#16110F"},lighting:{...Ln(),mode:"rhythm",sensitivity:1.6,beatDepth:.8},shadow:{enabled:!0,color:"#0d0604",opacity:.45,distance:24,softness:12}}];function VM(i){const[t,e,n]=[1,3,5].map(c=>parseInt(i.slice(c,c+2),16)/255),s=Math.max(t,e,n),a=Math.min(t,e,n),r=s-a,o=(s+a)/2;return{h:r?((s===t?(e-n)/r:s===e?(n-t)/r+2:(t-e)/r+4)*60+360)%360:0,s:r?r/(1-Math.abs(2*o-1))*100:0,l:o*100}}function Mu({h:i,s:t,l:e}){const n=(i%360+360)%360/60,s=Math.max(0,Math.min(100,t))/100,a=Math.max(0,Math.min(100,e))/100,r=(1-Math.abs(2*a-1))*s,o=r*(1-Math.abs(n%2-1)),l=a-r/2;return"#"+(n<1?[r,o,0]:n<2?[o,r,0]:n<3?[0,r,o]:n<4?[0,o,r]:n<5?[o,0,r]:[r,0,o]).map(f=>Math.round((f+l)*255).toString(16).padStart(2,"0")).join("").toUpperCase()}const Dd=5,na=8,yu=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i);function rr(i,t){if(!Array.isArray(i))return[];const e=[];for(const n of i.slice(0,na)){const s=typeof n?.name=="string"?n.name.trim().slice(0,20):"",a=t(n?.value);s&&a&&e.push({name:s,value:a})}return e}function WM(i){const t=i??{};return{colors:Array.isArray(t.colors)?t.colors.filter(yu).slice(0,Dd):[],lights:rr(t.lights,e=>{const n=e;return n&&wd(n.lights)?{lights:n.lights,lighting:Ad(n.lighting)}:null}),mono:rr(t.mono,e=>e?oa(e):null),dual:rr(t.dual,e=>e?{...oa(e),opacity:oa(e).opacity??1}:null),trail:rr(t.trail,e=>{const n=e;return n&&yu(n.color)&&typeof n.length=="number"?{color:n.color,length:Math.max(.1,Math.min(.6,n.length))}:null})}}function XM(i,t){const e=t.toUpperCase();return[e,...i.filter(n=>n.toUpperCase()!==e)].slice(0,Dd)}let bi={colors:[],lights:[],mono:[],dual:[],trail:[]},Id=()=>{};function qM(i,t){bi=i,Id=t}const Hl=i=>{bi={...bi,...i},Id(bi)};function st(i,t={},...e){const n=document.createElement(i);for(const[s,a]of Object.entries(t))a==null||a===!1||(s==="class"?n.className=String(a):s==="style"?n.setAttribute("style",String(a)):s.startsWith("on")?n.addEventListener(s.slice(2),a):s in n&&s!=="list"?n[s]=a:n.setAttribute(s,String(a)));for(const s of e)s!==null&&s!==!1&&n.append(s);return n}function qe(i,t,e,n,s,a,r,o,l){const c=st("output",{},a(t)),f=st("input",{type:"range",min:e,max:n,step:s,value:t,"aria-label":i,style:o?`background:${o}`:void 0,oninput:d=>{const h=+d.target.value;c.textContent=a(h),r(h)},onchange:l});return st("label",{class:"row"},st("span",{},i),c,f)}function Gl(i,t,e){return st("label",{class:"toggle"},st("span",{},i),st("input",{type:"checkbox",role:"switch",checked:t,onchange:n=>e(n.target.checked)}))}function Ud(i,t,e,n){return st("div",{class:"chips",role:"group","aria-label":i},...t.map(s=>st("button",{type:"button","aria-pressed":String(s.id===e),onclick:()=>n(s.id)},s.name,s.tag?st("small",{class:"pro"},s.tag):null)))}function YM(i,t,e,n){const s=VM(t),a=st("i",{class:"swatch",style:`background:${t}`}),r=st("output",{},t.toUpperCase()),o=()=>{const c=Mu(s);a.setAttribute("style",`background:${c}`),r.textContent=c,e(c)},l=()=>{const c=Mu(s);Hl({colors:XM(bi.colors,c)}),n?.(c)};return st("div",{class:"hsl",role:"group","aria-label":i},st("div",{class:"hsl-head"},st("span",{},i),a,r),qe(j("色相"),s.h,0,359,1,c=>`${Math.round(c)}°`,c=>{s.h=c,o()},"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)",l),qe(j("飽和度"),s.s,0,100,1,c=>`${Math.round(c)}%`,c=>{s.s=c,o()},void 0,l),qe(j("明度"),s.l,0,100,1,c=>`${Math.round(c)}%`,c=>{s.l=c,o()},void 0,l))}const Do=new Set;function ma(i,t,e,n={}){const s=(c,f)=>!!c&&c.toLowerCase()===f.toLowerCase(),a=c=>{e(c),n.redraw?.()},r=c=>st("button",{type:"button",disabled:n.disabled,"aria-pressed":String(s(t,c.color)),title:c.color,onclick:()=>a(c.color)},st("i",{style:`background:${c.color}`}),j(c.name)),o=n.presets?[st("div",{class:"swatches"},...n.presets.map(r))]:["柔和","鮮明"].map(c=>st("div",{},st("strong",{},j(`${c}色系`)),st("div",{class:"swatches"},...Nr.filter(f=>f.group===c).map(r)))),l=st("div",{},st("strong",{},j("我的顏色")),bi.colors.length?st("div",{class:"swatches"},...bi.colors.map(c=>r({name:c.toUpperCase(),color:c}))):st("p",{class:"note"},j("用下方「自訂顏色」調好、放開滑桿後，最近 5 個顏色會記在這裡。")));return st("div",{class:"picker",role:"group","aria-label":i},...o,l,n.disabled?null:st("details",{class:"more",open:Do.has(i)},st("summary",{onclick:c=>{!c.currentTarget.parentElement.open?Do.add(i):Do.delete(i)}},j("自訂顏色"),st("small",{},(t??"—").toUpperCase())),YM(i,t??"#A1C8FF",e,()=>n.redraw?.())))}function _r(i,t,e,n,s){if(!cn.unlocked)return st("details",{class:"more saved"},st("summary",{},i,st("small",{class:"pro"},"PRO")),st("p",{class:"note"},j("解鎖 PRO 後可儲存組合。")));const a=bi[t],r=st("input",{type:"text",maxLength:20,placeholder:j("組合 {n}",{n:a.length+1}),"aria-label":j("組合名稱")}),o=()=>{const l=r.value.trim()||j("組合 {n}",{n:a.length+1}),c=[...a.filter(f=>f.name!==l),{name:l,value:structuredClone(e())}].slice(-na);Hl({[t]:c}),s()};return st("details",{class:"more saved",open:a.length>0},st("summary",{},i,st("small",{},`${a.length} / ${na}`)),a.length?st("div",{class:"saved-list"},...a.map((l,c)=>st("span",{class:"saved-item"},st("button",{type:"button",onclick:()=>{n(structuredClone(l.value)),s()}},l.name),st("button",{type:"button",class:"remove","aria-label":j("刪除{name}",{name:l.name}),onclick:()=>{Hl({[t]:a.filter((f,d)=>d!==c)}),s()}},"×")))):st("p",{class:"note"},j("還沒有存檔。")),st("div",{class:"saved-new"},r,st("button",{type:"button",onclick:o},j("儲存目前設定"))),a.length>=na?st("p",{class:"note"},j("最多 {n} 組，再存會取代最舊的一組。",{n:na})):null)}const Io=i=>j(nn.find(t=>t.id===i).name);function $M(i){return st("div",{class:"zone-grid",role:"group","aria-label":j("光區")},i("top-left"),i("top"),i("top-right"),i("left"),st("div",{class:"zone-centre"},st("span",{},j("中央")),i("center-left",j("左上")),i("center-right",j("右上")),i("center-bottom",j("下方"))),i("right"),i("bottom-left"),i("bottom"),i("bottom-right"))}function Mc(i,t=!1){const e=st("p",{class:"note"}),n=async(s,a)=>{e.textContent=a;const r=await s();e.textContent=j(r?"已解鎖全部 PRO 外觀，謝謝支持！":"沒有完成購買。"),i()};return cn.unlocked?st("div",{class:"pro-box done"},st("p",{class:"note"},cn.webPreview?j("網頁預覽版：PRO 外觀全部開放。"):j("已解鎖全部 PRO 外觀。")),cn.webPreview&&!t?st("button",{type:"button",onclick:()=>$c(!0)},j("模擬免費版")):null):st("div",{class:"pro-box"},t?null:st("p",{},st("strong",{},j("解鎖 PRO")),j("：單色流光、雙色流光、疾影、背景燈光（含呼吸、節奏），一次買斷，之後新增的 PRO 功能也包含在內。")),st("div",{class:"pro-actions"},st("button",{type:"button",class:"primary",onclick:()=>n(Du,j("開啟購買…"))},j("解鎖全部 PRO · {price}",{price:cn.price})),st("button",{type:"button",onclick:()=>n(pf,j("查詢購買紀錄…"))},j("恢復購買"))),e,cn.web&&!t?st("button",{type:"button",onclick:()=>$c(!1)},j("網頁預覽：恢復 PRO 全開")):null)}function ZM(i){const t=st("section",{class:"group"});return t.append(st("h3",{},j("精選主題")),st("div",{class:"swatches"},...GM.map(e=>st("button",{type:"button",onclick:()=>i(e)},st("i",{style:`background:${e.swatch}`}),j(e.name),e.paid&&!cn.unlocked?st("small",{class:"pro"},"PRO"):null))),st("p",{class:"note"},j("一鍵套用外觀、背景燈光、陰影與動作風格。"))),t}function Su(i,t){const e=st("section",{class:"group"}),n=()=>{if(e.replaceChildren(st("h3",{},j("外觀")),Ud(j("外觀"),gc.map(l=>({id:l.id,name:j(l.name),tag:l.paid?"PRO":void 0})),i.finish,l=>{i={...i,finish:l},t(i),n()})),i.finish==="black"){e.append(st("p",{class:"note"},j("磁流體本身不變；付費外觀在它上面加上流動的光、殘影或特殊材質。")));return}if(i.finish==="matte"){e.append(st("p",{class:"note"},j("低光澤絲絨霧面黑，呈現柔和低調的墨玉質感。")));return}if(cn.unlocked||e.append(st("p",{class:"note preview"},j("預覽中：關閉設定後恢復。")),Mc(n,!0)),i.finish==="mercury"){e.append(st("p",{class:"note"},j("高反光銀白液態金屬質感，搭配深色底色更有未來感。")));return}if(i.finish==="iridescent"){e.append(st("p",{class:"note"},j("依視角與液體曲面折射出幻彩薄膜光澤，尖刺與波紋更立體。")));return}if(i.finish==="magma"){e.append(st("p",{class:"note"},j("冷卻黑曜石表面在邊緣與劇烈律動處透出橘紅熔岩餘燼。")));return}if(i.finish==="trail"){const l=f=>{i={...i,trail:{...i.trail,...f}},t(i)},c=[{name:"螢光綠",color:"#39FF14"},...Nr];e.append(st("p",{class:"note"},j("快速甩出的部分會留下會淡掉的彩色殘影；不動時沒有。轉動視角時暫停。")),st("h4",{},j("殘影顏色")),ma(j("殘影顏色"),i.trail.color,f=>l({color:f}),{presets:c,redraw:n}),qe(j("殘影長度"),i.trail.length,.1,.6,.05,f=>j("{n} 秒",{n:f.toFixed(2)}),f=>l({length:f})),_r(j("我的疾影"),"trail",()=>i.trail,f=>{i={...i,trail:f},t(i)},n));return}const s=i.finish==="blue-gold",a=s?i.dualColors:i.colors,r=l=>{const c={...a,...l};Object.assign(a,c),i=s?{...i,dualColors:c}:{...i,colors:c},t(i)},o=l=>`hsl(${l} 100% 55%)`;e.append(qe(j(s?"光效顏色 1":"光效顏色"),a.primary,0,360,1,l=>`${Math.round(l)}°`,l=>r({primary:l}),"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)")),s&&(e.append(qe(j("光效顏色 2"),a.secondary,0,360,1,l=>`${Math.round(l)}°`,l=>r({secondary:l}),"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)")),e.append(qe(j("透明度"),Math.round((a.opacity??1)*100),0,100,1,l=>`${Math.round(l)}%`,l=>r({opacity:l/100})))),e.append(st("p",{class:"note"},j("光只在液體流動時跑動，靜止時幾乎看不見。"),st("i",{class:"swatch",style:`background:${o(a.primary)}`})),s?_r(j("我的雙色流光"),"dual",()=>i.dualColors,l=>{i={...i,dualColors:l},t(i)},n):_r(j("我的單色流光"),"mono",()=>i.colors,l=>{i={...i,colors:l},t(i)},n))};return n(),e}function KM(i,t,e,n){const s=st("section",{class:"group"});let a=null,r=!1;const o=u=>{i=u,t(u)},l=(u,m)=>{e=u,m&&(i=m),n(u,m)},c=u=>{if(r&&!a)return;const m={...i.zones};for(const{id:_}of nn)(!r||_===a)&&(m[_]={...m[_],color:u,enabled:!0});o({...i,enabled:!0,zones:m})},f=()=>{const u=i.zones[nn[0].id].color;return nn.every(m=>i.zones[m.id].color.toLowerCase()===u.toLowerCase())?u:null},d=()=>{s.replaceChildren(st("h3",{},j("背景燈光"),cn.unlocked?null:st("small",{class:"pro"},"PRO")),Gl(j("開啟背景燈光"),i.enabled,_=>{o({...i,enabled:_}),d()})),!cn.unlocked&&i.enabled&&s.append(st("p",{class:"note preview"},j("預覽中：關閉設定後恢復。")),Mc(d,!0)),e&&n&&s.append(h());const u=[];r||u.push(st("p",{class:"note"},j("套用到全部光區：")),ma(j("全部光區顏色"),f(),c,{redraw:d})),u.push(qe(j("燈光總亮度"),i.brightness,0,100,1,_=>`${_}%`,_=>o({...i,brightness:_})));const m=st("details",{class:"more",open:r,ontoggle:_=>{const p=_.target.open;p!==r&&(r=p,d())}},st("summary",{},j("個別光區設定"),st("small",{},j("{n} 個已開啟",{n:nn.filter(_=>i.zones[_.id].enabled).length}))));if(r&&(m.append(st("p",{class:"note"},a?j("正在調整：{zone}",{zone:Io(a)}):j("先點一個位置，再選它的顏色。")),$M((_,p)=>st("button",{type:"button",class:"zone","aria-pressed":String(a===_),onclick:()=>{a=_,d()}},st("i",{style:`background:${i.zones[_].color};opacity:${i.zones[_].enabled?1:.25}`}),p??Io(_)))),a)){const _=a,p=i.zones[_];m.append(ma(j("{zone}顏色",{zone:Io(_)}),p.color,g=>o({...i,enabled:!0,zones:{...i.zones,[_]:{...i.zones[_],color:g,enabled:!0}}}),{redraw:d}),Gl(j("開啟此光區"),p.enabled,g=>{o({...i,zones:{...i.zones,[_]:{...i.zones[_],enabled:g}}}),d()}),qe(j("光區亮度"),p.brightness,0,100,1,g=>`${g}%`,g=>o({...i,zones:{...i.zones,[_]:{...i.zones[_],brightness:g}}})))}u.push(m),s.append(st("h4",{},j("背景底色")),...u),s.append(st("p",{class:"note"},j("燈光也會映在磁流體的邊緣。")),_r(j("我的燈光組合"),"lights",()=>({lights:i,lighting:e??Ln()}),_=>{r=!1,a=null,e&&n?l(_.lighting,_.lights):o(_.lights),i=_.lights},d))},h=()=>{const u={...Ln(),...e},m=st("div",{class:"lighting"});return m.append(Ud(j("背景燈光模式"),[{id:"fixed",name:j("固定")},{id:"breathe",name:j("呼吸")},{id:"rhythm",name:j("節奏")}],u.mode,_=>{r=!1,l({...u,mode:_},{...i,enabled:!0}),d()})),u.mode==="breathe"&&m.append(qe(j("呼吸週期"),u.period,2,12,.5,_=>j("{n} 秒／次",{n:_}),_=>l({...e,period:_})),qe(j("明暗幅度"),Math.round(u.depth*100),0,100,1,_=>`${_}%`,_=>l({...e,depth:_/100})),st("p",{class:"note"},j("背景底色緩慢呼吸，不跟隨節拍；週期越短，呼吸越快。"))),u.mode==="rhythm"&&m.append(qe(j("敏感度"),u.sensitivity,.5,3,.1,_=>`${_.toFixed(1)}×`,_=>l({...e,sensitivity:_})),qe(j("明暗幅度"),Math.round(u.beatDepth*100),0,100,1,_=>`${_}%`,_=>l({...e,beatDepth:_/100})),st("p",{class:"note"},j("燈光跟著低頻（鼓、貝斯）一亮一暗，顏色沿用上面的燈光設定。播放 Demo、音樂檔案或開啟麥克風即可看到。"))),m};return d(),s}function bu(i,t,e="寵物模式只用單一底色，不開背景燈光，省電也更順。"){const n=st("section",{class:"group"}),s=[{name:"純白",color:"#FFFFFF"},...Nr.filter(r=>r.group==="柔和"),{name:"石墨",color:"#2B2E33"}],a=()=>{n.replaceChildren(st("h3",{},j("背景底色")),st("div",{class:"swatches"},st("button",{type:"button","aria-pressed":String(i===null),onclick:()=>{i=null,t(null),a()}},st("i",{style:"background:#e9e7e3"}),j("預設"))),ma(j("背景底色"),i,r=>{i=r,t(r)},{presets:s,redraw:a}),st("p",{class:"note"},j(e)))};return a(),n}function JM(i,t,e){const n=st("section",{class:"group"}),s=[{name:"琥珀橘",color:"#FF9A2E"},{name:"天青光",color:"#38D8FF"},...Nr.filter(r=>r.group==="鮮明")],a=()=>{n.replaceChildren(st("h3",{},j("眼睛顏色")),st("div",{class:"swatches"},st("button",{type:"button","aria-pressed":String(i===null),onclick:()=>{i=null,e(null),a()}},st("i",{style:`background:${t}`}),j("預設"))),ma(j("眼睛顏色"),i,r=>{i=r,e(r)},{presets:s,redraw:a}),st("p",{class:"note"},j("點陣與圓環皆可自訂發光顏色。")))};return a(),n}function QM(i,t){const e=st("section",{class:"group"}),n=a=>{i={...i,...a},t(i)},s=()=>{e.replaceChildren(st("h3",{},j("陰影")),Gl(j("顯示陰影"),i.enabled,a=>{n({enabled:a}),s()})),i.enabled&&e.append(st("details",{class:"more"},st("summary",{},j("陰影細節"),st("small",{},j("透明度 {n}%",{n:Math.round(i.opacity*100)}))),st("label",{class:"row color"},st("span",{},j("陰影顏色")),st("input",{type:"color",value:i.color,"aria-label":j("陰影顏色"),oninput:a=>n({color:a.target.value})})),qe(j("陰影透明度"),Math.round(i.opacity*100),0,100,1,a=>`${a}%`,a=>n({opacity:a/100})),qe(j("陰影距離"),i.distance,0,80,1,a=>`${a}`,a=>n({distance:a})),qe(j("邊緣柔化"),i.softness,0,32,1,a=>`${a}`,a=>n({softness:a})),st("p",{class:"note"},j("距離越長，燈光越低、影子拉得越長；柔化 0 時輪廓清晰。"))))};return s(),e}const xs=(i,t,e)=>i+(t-i)*e,Fr=i=>({firmness:Math.round(xs(340,95,i)),damping:+xs(17,7.5,i).toFixed(1),thickness:+xs(.86,.5,i).toFixed(2),edge:+xs(.62,1.05,i).toFixed(2),ripple:+xs(1.1,2.4,i).toFixed(2),volume:+xs(.25,.6,i).toFixed(2)}),Or={fluid:.5,...Fr(.5),jolt:.7,gloss:.6,rim:1,meniscus:0,dropSize:200,elevation:Ol},Ki="ferrokin-ii-params-v8";let Vl=!1;const ga=i=>{try{return JSON.parse(localStorage.getItem(i)??"null")}catch{return null}},Ji=(i,t)=>{const e=JSON.stringify(t);gf(i,e);try{localStorage.setItem(i,e),Vl=!1}catch{Vl=!0}},jM=()=>({...Or,...ga(Ki)??{}}),Nd={jelly:.15,standard:.5,fluid:.88},Fd="ferrokin-ii-user-v1",ty=()=>({preset:"smooth",mic:fc,sync:0,scale:1,drift:!1,spin:!0,look:_c(),lighting:Ln(),shadow:{...Gi}}),ey=()=>({name:"ferrokin",variant:"original",eyes:"dots",eyeColor:null,sfx:!0,scale:1,look:_c()}),Wl=i=>typeof i=="number"&&Number.isFinite(i)?Math.max(.6,Math.min(1.8,i)):1,ny=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i)?i:null;function iy(){const i=ga(Fd),t=ga("ferrokin-ii-pet-v1"),e=(i?.mode??t?.mode)==="pet"?"pet":"music",n=["jelly","standard","fluid"].includes(i?.texture)?i.texture:"standard",s=["all","one","off"].includes(i?.repeat)?i.repeat:"all";return{version:1,mode:e,lang:["zh","en"].includes(i?.lang)?i.lang:"auto",tips:{music:!!i?.tips?.music,pet:!!i?.tips?.pet},fps:[30,60,90,120].includes(i?.fps)?i.fps:60,texture:n,keepAwake:i?.keepAwake!==!1,tilt:i?.tilt===!0,repeat:s,library:WM(i?.library),volume:typeof i?.volume=="number"?Math.max(0,Math.min(1,i.volume)):.65,music:{preset:i?.music?.preset==="spiky"?"spiky":"smooth",mic:Ir(i?.music?.mic),sync:typeof i?.music?.sync=="number"&&Number.isFinite(i.music.sync)?Math.max(-.1,Math.min(.3,i.music.sync)):0,scale:Wl(i?.music?.scale),drift:i?.music?.drift===!0,spin:i?.music?.spin!==!1,look:hu(i?.music?.look),lighting:Ad(i?.music?.lighting),shadow:xM(i?.music?.shadow)},pet:{name:typeof i?.pet?.name=="string"&&i.pet.name.trim()?i.pet.name.trim().slice(0,24):"ferrokin",variant:i?.pet?.variant==="spiky"?"spiky":"original",eyes:(i?.pet?.eyes??t?.eyes)==="ring"?"ring":"dots",eyeColor:ny(i?.pet?.eyeColor),sfx:i?.pet?.sfx!==!1,scale:Wl(i?.pet?.scale),look:hu(i?.pet?.look)}}}const at=i=>document.getElementById(i),Je=at("stage"),Ft=new yM(Je),Dt=new Ev,Is=new OM,Mn=new UM;let ne=jM(),I=iy();if(!ga(Ki)){const i=Nd[I.texture];ne={...ne,fluid:i,...Fr(i)}}const ze=new Md(Dr[I.music.preset].settings);let zt=new xc(I.pet.variant);Is.onShake=()=>{I.mode==="pet"&&zt.shake()};const Od="ferrokin-ii-pet-state-v1";let Xl=-1;function kd(i){const t=ga(Od);if(!t||typeof t.energy!="number"||typeof t.at!="number")return;const e=Math.max(0,(Date.now()-t.at)/1e3);i.mind.energy=Math.max(0,Math.min(1,t.energy+e/600)),Xl=+i.mind.energy.toFixed(3)}function kr(i=!1){const t=+zt.mind.energy.toFixed(3);!i&&t===Xl||(Xl=t,Ji(Od,{energy:t,at:Date.now()}))}kd(zt);setInterval(()=>{I.mode==="pet"&&!document.hidden&&kr()},5e3);const ye=()=>{Ji(Fd,I),at("saveState").textContent=j(Vl?"此瀏覽器無法保存設定；目前的調整仍會立即套用。":"設定會自動保存於此裝置")},Bd=()=>document.body.classList.toggle("dev",/(^|[?&#])dev\b/.test(location.search+location.hash));Bd();window.addEventListener("hashchange",Bd);const zd=["fluid","firmness","damping","thickness","edge","ripple","volume","jolt","dropSize","gloss","rim","meniscus","elevation"],sy=(i,t)=>i==="elevation"?`${t}°`:i==="dropSize"?`${Math.round(t)}%`:i==="firmness"?String(Math.round(t)):i==="meniscus"?t.toFixed(3):t.toFixed(2);function Qi(){for(const i of zd)at(i).value=String(ne[i]),at("o-"+i).textContent=sy(i,ne[i]);Ft.setLook({gloss:ne.gloss,rim:ne.rim,elevation:ne.elevation})}for(const i of zd)at(i).addEventListener("input",t=>{const e=+t.target.value;ne={...ne,[i]:e},i==="fluid"&&(ne={...ne,...Fr(e)}),i==="elevation"&&Ft.setElevation(e),Qi(),Ji(Ki,ne)});at("nudge").addEventListener("click",()=>{Ft.body.nudge(.8,Math.random()*Math.PI*2),Ft.body.excite(0,0,2.2,.7)});at("resetView").addEventListener("click",()=>{ne={...ne,elevation:Or.elevation},Ft.resetView(),Qi(),Ji(Ki,ne)});at("resetParams").addEventListener("click",()=>{ne={...Or},Ft.setElevation(ne.elevation),Qi(),Ji(Ki,ne)});const Hd=at("panel");at("panelToggle").addEventListener("click",()=>{const i=Hd.classList.toggle("collapsed");at("panelToggle").setAttribute("aria-expanded",String(!i))});window.innerWidth<640&&Hd.classList.add("collapsed");const ay=()=>{at("preset").textContent=`Motion preset · ${Dr[I.music.preset].source}（V52 原值）`};function yc(){const i=I.pet.name.trim();at("brandTitle").textContent=I.mode==="pet"&&i&&i.toLowerCase()!=="ferrokin"?i:"Ferrokin"}async function Br(i){I.mode==="pet"&&i!=="pet"&&kr(!0),I={...I,mode:i},ye(),document.body.classList.toggle("mode-pet",i==="pet"),Ft.setDrift(i==="music"&&I.music.drift),at("modeMusic").setAttribute("aria-selected",String(i==="music")),at("modePet").setAttribute("aria-selected",String(i==="pet")),i!=="pet"&&Dc(),Ft.setDistance(Er[i]),yc(),Ec(),I.tips[i]||Sc(i),i==="pet"&&Dt.kind&&!Dt.paused&&(await Dt.setPaused(!0),at("play").textContent="▶")}at("modeMusic").addEventListener("click",()=>Br("music"));at("modePet").addEventListener("click",()=>Br("pet"));function Gd(){BM(kM(I.lang)),HM(),$l=""}for(const i of document.querySelectorAll("#langChoice button"))i.addEventListener("click",()=>{I={...I,lang:i.dataset.lang},ye(),Gd(),Pe(),Ke(Ic),ye()});const ry={music:{title:"音樂模式",items:[["選音源","播放 Demo、匯入音檔，或打開麥克風聽身邊的音樂。"],["匯入音檔","只能選「檔案」App 裡的音檔；Apple Music 的歌曲有版權保護，無法匯入。"],["轉視角","在畫面上拖曳。"],["調整大小","雙指捏合。"],["設定","右上角：外觀、背景燈光、陰影、畫面更新率。"]]},pet:{title:"寵物模式",items:[["帶著走","按住牠拖曳，牠會跟著你的手指走。"],["摸頭","在牠身上慢慢來回滑四下，牠會冒出愛心眼。"],["甩暈牠","按住牠快速來回甩，牠會頭暈眼花。"],["逗牠開心","按住牠約半秒再放開。"],["嚇牠一跳","很快地連點牠三下。"],["叫牠過來","在任何地方點兩下。"],["盯著再衝","長按空白處，牠會盯著看一秒，再衝過去。"],["轉視角、調大小","拖曳空白處轉視角，雙指捏合調整大小。"],["休息","玩累了會自己去睡覺充電。睡著時點一下會偷看，點兩下會嚇醒。"]]}};function Sc(i){const t=ry[i];at("tipsTitle").textContent=j(t.title),at("tipsList").replaceChildren(...t.items.map(([e,n])=>{const s=document.createElement("li"),a=document.createElement("strong");return a.textContent=j(e),s.append(a,j(n)),s})),at("tips").hidden=!1,at("tipsOk").focus(),I={...I,tips:{...I.tips,[i]:!0}},ye()}at("tipsOk").addEventListener("click",()=>{at("tips").hidden=!0});at("petHelp").addEventListener("click",()=>Sc("pet"));at("replayTips").addEventListener("click",()=>{Ea(),Sc(I.mode)});const En=at("settings");let ql="music";function bc(i){ql=i,at("scopeMusic").setAttribute("aria-pressed",String(i==="music")),at("scopePet").setAttribute("aria-pressed",String(i==="pet")),En.querySelector(".scope-music").hidden=i!=="music",En.querySelector(".scope-pet").hidden=i!=="pet",zr(!1)}function Pe(){for(const t of document.querySelectorAll('input[name="preset"]'))t.checked=t.value===I.music.preset;for(const t of document.querySelectorAll('input[name="eyeStyle"]'))t.checked=t.value===I.pet.eyes;for(const t of document.querySelectorAll('input[name="petVariant"]'))t.checked=t.value===I.pet.variant;zt.variant!==I.pet.variant&&(kr(!0),zt=new xc(I.pet.variant),kd(zt)),at("mic").value=String(I.music.mic),at("o-mic").textContent=`${I.music.mic.toFixed(1)}×`,at("sync").value=String(I.music.sync),at("drift").checked=I.music.drift,at("spin").checked=I.music.spin,Ft.setDrift(I.mode==="music"&&I.music.drift),at("o-sync").textContent=j("{n} 秒",{n:(I.music.sync>0?"+":"")+I.music.sync.toFixed(2)}),Dt.setSyncOffset(I.music.sync);const i=at("name");document.activeElement!==i&&(i.value=I.pet.name),yc(),at("vol").value=String(I.volume),Ft.eyes.setStyle(I.pet.eyes,I.pet.eyeColor),at("petSfx").checked=I.pet.sfx,Mn.enabled=I.pet.sfx,Mn.volume=I.volume,Dt.setMicSensitivity(I.music.mic),Dt.setVolume(I.volume),Dt.setRepeat(I.repeat),Vd(),ze.setPreset(Dr[I.music.preset].settings),ay(),Ec(),Ac(),at("keepAwake").checked=I.keepAwake,FM(I.keepAwake),at("tiltSensor").checked=I.tilt&&Is.enabled;for(const t of document.querySelectorAll("#textureChoice button"))t.setAttribute("aria-pressed",String(t.dataset.texture===I.texture));for(const t of document.querySelectorAll("#langChoice button"))t.setAttribute("aria-pressed",String(t.dataset.lang===I.lang));for(const t of document.querySelectorAll("#fpsChoice button"))t.setAttribute("aria-pressed",String(Number(t.dataset.fps)===I.fps))}function Vd(){const i=at("repeatMode");i.textContent=I.repeat==="one"?"↻1":I.repeat==="all"?"↻":"→",i.setAttribute("aria-pressed",String(I.repeat!=="off")),i.title=j(I.repeat==="one"?"循環：單曲":I.repeat==="all"?"循環：列表":"循環：關閉")}for(const i of document.querySelectorAll("#fpsChoice button"))i.addEventListener("click",()=>{I={...I,fps:Number(i.dataset.fps)},ye(),Pe()});for(const i of document.querySelectorAll("#textureChoice button"))i.addEventListener("click",()=>{const t=i.dataset.texture,e=Nd[t];I={...I,texture:t},ne={...ne,fluid:e,...Fr(e)},Qi(),Ji(Ki,ne),ye(),Pe()});at("keepAwake").addEventListener("change",i=>{I={...I,keepAwake:i.target.checked},ye(),Pe()});at("tiltSensor").addEventListener("change",async i=>{const t=i.target,e=await Is.setEnabled(t.checked);if(t.checked&&!e){t.checked=!1,at("saveState").textContent=j("無法啟用傾斜感應：請允許動作與方向權限");return}I={...I,tilt:e},ye(),Pe()});at("petSfx").addEventListener("change",i=>{I={...I,pet:{...I.pet,sfx:i.target.checked}},ye(),Pe()});at("resetViewUser").addEventListener("click",()=>{ne={...ne,elevation:Or.elevation},Ft.resetView(),Pc(1),Qi(),Ji(Ki,ne),ye(),at("saveState").textContent=j("已重設視角與大小。")});function Ec(){const i=I.mode==="music",t=i?I.music.look:I.pet.look;Ft.setFinish(i?t:{...t,lights:{...t.lights,enabled:!1}});const e=new qt(t.backdrop??(t.finish==="black"||t.finish==="matte"?"#e9e7e3":"#f2f4f6")),n=i&&t.lights.enabled&&t.lights.brightness>0&&Object.values(t.lights.zones).some(s=>s.enabled&&s.brightness>0);document.body.classList.toggle("dark",!n&&.2126*e.r+.7152*e.g+.0722*e.b<.18),Ft.backdrop.setMotion(i?I.music.lighting:null),Ft.setShadow(i?I.music.shadow:Gi)}let _a=0;const gi=()=>{Ec(),ji(),clearTimeout(_a),_a=window.setTimeout(ye,250)},ia=i=>!!gc.find(t=>t.id===i.finish)?.paid,oy=()=>!cn.unlocked&&(ia(I.mode==="music"?I.music.look:I.pet.look)||I.mode==="music"&&I.music.look.lights.enabled);function wc(){if(cn.unlocked)return;const i=I.music.look.lights.enabled;!ia(I.music.look)&&!ia(I.pet.look)&&!i||(I={...I,music:{...I.music,look:{...I.music.look,finish:ia(I.music.look)?"black":I.music.look.finish,lights:{...I.music.look.lights,enabled:!1}}},pet:{...I.pet,look:{...I.pet.look,finish:ia(I.pet.look)?"black":I.pet.look.finish}}},ye(),Pe())}cn.onChange(()=>{En.hidden?wc():(Ac(),ji())});const ly=.3,cy=()=>matchMedia("(orientation: landscape) and (max-height: 520px)").matches;function Tc(){if(En.hidden){Ft.setRegion(null);return}const i=Je.getBoundingClientRect(),t=En.getBoundingClientRect(),e=Math.round(i.height*ly);let n=0,s,a,r;if(cy()){const o=at("previewBar");s=Math.round(at("safeTop").getBoundingClientRect().top)+8,a=Math.max(200,Math.round(t.left-i.left-12)),r=(o.hidden?Math.round(i.height)-16:Math.round(o.getBoundingClientRect().top)-8)-s}else if(window.innerWidth<=640){s=Math.round(at("safeTop").getBoundingClientRect().top),a=Math.round(i.width);const o=at("previewBar");r=(o.hidden?e:Math.round(o.getBoundingClientRect().top)-8)-s}else s=Math.round(Math.max(document.querySelector(".modes").getBoundingClientRect().bottom,document.querySelector(".title .logo").getBoundingClientRect().bottom))+8,a=Math.max(200,Math.round(t.left-i.left-12)),r=e-s;r=Math.max(60,r),Ft.setRegion({x:n,y:s,w:a,h:r,zoom:Math.min(1,r/(i.height*.33))})}function hy(){Rd(!0),En.hidden=!1,document.body.classList.add("previewing"),bc(I.mode),ji(),at("closeSettings").focus()}function Ea(){Rd(!1),En.hidden=!0,document.body.classList.remove("previewing"),wc(),ji(),at("openSettings").focus()}function ji(){const i=at("previewBar"),t=!En.hidden,e=t&&oy();xy(e),i.hidden=!t,uy(t,e),Tc()}function uy(i,t){if(!i)return;if(at("previewHint").textContent=j("點畫面空白處關閉設定"),at("previewHint").hidden=t,at("previewBuy").hidden=!t,at("previewText").hidden=!t,!t){at("previewDemo").hidden=!0;return}at("previewText").textContent=j("PRO 預覽中・只能用 Demo・關閉設定後恢復"),at("previewBuy").textContent=j("解鎖 {price}",{price:cn.price});const e=at("previewDemo");e.textContent=j("▶ 用 Demo 預覽"),e.hidden=I.mode!=="music"||!!Dt.kind&&!Dt.paused}at("previewBuy").addEventListener("click",()=>{Du()});at("previewDemo").addEventListener("click",async()=>{ba("playback"),await Dt.demo(),Ke(Dt.label),ji()});function dy(i){I={...I,music:{...I.music,preset:i.preset,look:structuredClone(i.look),lighting:structuredClone(i.lighting),shadow:structuredClone(i.shadow)}},ye(),Pe(),ji(),at("saveState").textContent=j("已套用主題：{name}",{name:j(i.name)})}function Ac(){at("proCard").replaceChildren(Mc(Ac)),qM(I.library,i=>{I={...I,library:i},clearTimeout(_a),_a=window.setTimeout(ye,250)}),at("musicLook").replaceChildren(ZM(dy),Su(I.music.look,i=>{I={...I,music:{...I.music,look:i}},gi()}),bu(I.music.look.backdrop,i=>{I={...I,music:{...I.music,look:{...I.music.look,backdrop:i}}},gi()},"開了背景燈光時，這是燈光底下的底色。"),KM(I.music.look.lights,i=>{I={...I,music:{...I.music,look:{...I.music.look,lights:i}}},gi()},I.music.lighting,(i,t)=>{I={...I,music:{...I.music,lighting:i,look:t?{...I.music.look,lights:t}:I.music.look}},gi()}),QM(I.music.shadow,i=>{I={...I,music:{...I.music,shadow:i}},gi()})),at("petLook").replaceChildren(JM(I.pet.eyeColor,Nl[I.pet.eyes],i=>{I={...I,pet:{...I.pet,eyeColor:i}},Ft.eyes.setStyle(I.pet.eyes,i),gi()}),Su(I.pet.look,i=>{I={...I,pet:{...I.pet,look:i}},gi()}),bu(I.pet.look.backdrop,i=>{I={...I,pet:{...I.pet,look:{...I.pet.look,backdrop:i}}},gi()}))}at("openSettings").addEventListener("click",hy);at("closeSettings").addEventListener("click",Ea);at("scopeMusic").addEventListener("click",()=>bc("music"));at("scopePet").addEventListener("click",()=>bc("pet"));for(const i of document.querySelectorAll('input[name="preset"]'))i.addEventListener("change",()=>{I={...I,music:{...I.music,preset:i.value}},ye(),Pe()});for(const i of document.querySelectorAll('input[name="petVariant"]'))i.addEventListener("change",()=>{I={...I,pet:{...I.pet,variant:i.value}},ye(),Pe()});for(const i of document.querySelectorAll('input[name="eyeStyle"]'))i.addEventListener("change",()=>{I={...I,pet:{...I.pet,eyes:i.value}},ye(),Pe()});for(const i of["drift","spin"])at(i).addEventListener("change",t=>{I={...I,music:{...I.music,[i]:t.target.checked}},ye(),Pe()});at("sync").addEventListener("input",i=>{I={...I,music:{...I.music,sync:Math.max(-.1,Math.min(.3,+i.target.value||0))}},ye(),Pe()});at("syncHelp").addEventListener("click",()=>{const i=at("syncNote");i.hidden=!i.hidden,at("syncHelp").setAttribute("aria-expanded",String(!i.hidden))});at("mic").addEventListener("input",i=>{I={...I,music:{...I.music,mic:Ir(+i.target.value)}},ye(),Pe()});at("name").addEventListener("input",i=>{const t=i.target.value.slice(0,24);I={...I,pet:{...I.pet,name:t.trim()||"ferrokin"}},yc(),ye()});at("name").addEventListener("blur",()=>Pe());const Wd=En.querySelector(".confirm"),fy=at("resetAllConfirm");function zr(i){Wd.hidden=!i,at("resetScope").hidden=i,i&&Rc(!1)}function Rc(i){fy.hidden=!i,at("resetAll").hidden=i,i&&(Wd.hidden=!0,at("resetScope").hidden=!1)}at("resetScope").addEventListener("click",()=>zr(!0));at("resetNo").addEventListener("click",()=>zr(!1));at("resetYes").addEventListener("click",()=>{I=ql==="music"?{...I,music:ty()}:{...I,pet:ey()},ye(),Pe(),zr(!1),at("saveState").textContent=j("已還原 {scope} 的預設設定。",{scope:j(ql==="music"?"音樂":"寵物")})});at("resetAll").addEventListener("click",()=>Rc(!0));at("resetAllNo").addEventListener("click",()=>Rc(!1));at("resetAllYes").addEventListener("click",async()=>{clearTimeout(_a),clearTimeout(Yl),await mf(),location.reload()});async function py(){document.body.classList.add("immersive");try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"})}catch{}}function Xd(){document.body.classList.remove("immersive"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}at("fullscreen").addEventListener("click",py);at("exitFullscreen").addEventListener("click",Xd);document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||document.body.classList.remove("immersive")});document.addEventListener("keydown",i=>{i.key==="Escape"&&(document.body.classList.contains("immersive")?Xd():En.hidden||Ea())});const Cc=()=>I.mode==="pet"?I.pet.scale:I.music.scale;function Pc(i){const t=Wl(i);I=I.mode==="pet"?{...I,pet:{...I.pet,scale:t}}:{...I,music:{...I.music,scale:t}}}let Yl=0;const Lc=()=>{clearTimeout(Yl),Yl=window.setTimeout(ye,300)},bn=new Map;let Rs=null,wa=!1;const qd=()=>{const[i,t]=[...bn.values()];return i&&t?Math.hypot(i.x-t.x,i.y-t.y):0};Je.addEventListener("pointerdown",i=>{bn.set(i.pointerId,{x:i.clientX,y:i.clientY}),bn.size===2&&(Rs={distance:qd(),scale:Cc()},wa=!0,Ft.controls.enabled=!1)});Je.addEventListener("pointermove",i=>{bn.has(i.pointerId)&&bn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Rs&&bn.size===2&&Rs.distance>0&&(Pc(Rs.scale*qd()/Rs.distance),Lc())});const Yd=i=>{bn.delete(i.pointerId),bn.size<2&&(Rs=null),bn.size===0&&setTimeout(()=>{wa=!1,Ft.controls.enabled=!0},0)};Je.addEventListener("pointerup",Yd);Je.addEventListener("pointercancel",Yd);Je.addEventListener("wheel",i=>{i.preventDefault(),Pc(Cc()*Math.exp(-i.deltaY*.0015)),Lc()},{passive:!1});const Tr=new nm,Eu=new zn(new B(0,1,0),0),Uo=new B,$d=i=>Ft.toNdc(i.clientX,i.clientY,new It);function Hr(i,t=0){return Tr.setFromCamera($d(i),Ft.camera),Eu.constant=-t,Tr.ray.intersectPlane(Eu,Uo)?{x:Uo.x,z:Uo.z}:null}let Fi=null;Je.addEventListener("pointerdown",i=>{Fi={x:i.clientX,y:i.clientY,t:performance.now()}});Je.addEventListener("pointerup",i=>{if(!Fi||wa||I.mode==="pet"){Fi=null;return}const t=Math.hypot(i.clientX-Fi.x,i.clientY-Fi.y),e=performance.now()-Fi.t<350;if(Fi=null,t>6||!e)return;Tr.setFromCamera($d(i),Ft.camera);const n=Tr.intersectObject(Ft.body.mesh)[0];if(!n&&!En.hidden){Ea();return}const s=Hr(i);n?(Ft.body.excite(n.point.x,n.point.z,-3.2,.42),Ft.body.nudge(.35,Math.atan2(-n.point.z,-n.point.x))):s&&Math.hypot(s.x,s.z)<3&&Ft.body.excite(s.x*.5,s.z*.5,1.2,.5)});const Zd=i=>Hr(i,Ft.body.height*.45);let ii=null,ti=null,vi=null;const my=Je.parentElement;let yn=null;function Gr(){yn&&(yn.timers.forEach(clearTimeout),yn.watching&&zt.unwatch(),yn=null)}function gy(i){const t=Hr(i);if(!t)return;const e={id:i.pointerId,x:i.clientX,y:i.clientY,timers:[],watching:!1};yn=e,e.timers.push(window.setTimeout(()=>{e.watching=!0,Ft.controls.enabled=!1,zt.watch(t.x,t.z),_i("touch")},fe.holdNotice*1e3),window.setTimeout(()=>{e.watching=!1,zt.summon(t.x,t.z,"hold")},(fe.holdNotice+fe.holdStare)*1e3))}my.addEventListener("pointerdown",i=>{if(i.target!==Je||I.mode!=="pet"||i.button!==0)return;if(Gr(),bn.size>=1&&ii!==null){zt.release(!0),ii=null,ti=vi=null,Ft.controls.enabled=!1;return}ti={x:i.clientX,y:i.clientY,t:i.timeStamp};const t=Zd(i);if(t&&zt.hit(t.x,t.z)){ii=i.pointerId,Ft.controls.enabled=!1,zt.touch(t.x,t.z,i.timeStamp/1e3),_i("touch"),Mn.play("touch");const e={x:t.x-zt.x,z:t.z-zt.z};Ft.body.excite(e.x,e.z,-1.6,.4)}else bn.size===0&&gy(i)},{capture:!0});Je.addEventListener("pointermove",i=>{if(I.mode!=="pet")return;if(yn&&yn.id===i.pointerId&&Math.hypot(i.clientX-yn.x,i.clientY-yn.y)>fe.holdSlop){const e=yn.watching;Gr(),e&&!wa&&ii===null&&(Ft.controls.enabled=!0)}ti&&Math.hypot(i.clientX-ti.x,i.clientY-ti.y)>14&&(ti=vi=null);const t=Zd(i);t&&(ii===i.pointerId?zt.touch(t.x,t.z,i.timeStamp/1e3):!bn.size&&i.pointerType==="mouse"&&zt.hit(t.x,t.z)&&zt.hover(t.x,t.z))});function Kd(i,t=!1){if(I.mode!=="pet")return;yn&&yn.id===i.pointerId&&Gr();const e=ii===i.pointerId;e&&(zt.release(t),ii=null);const n=ti;if(ti=null,t||wa||e||!n||i.timeStamp-n.t>300||Math.hypot(i.clientX-n.x,i.clientY-n.y)>14){vi=null;return}if(!En.hidden){vi=null,Ea();return}const s=vi;if(s&&i.timeStamp-s.t<=380&&Math.hypot(i.clientX-s.x,i.clientY-s.y)<=48){vi=null;const a=Hr(i);a&&zt.summon(a.x,a.z)}else vi={x:i.clientX,y:i.clientY,t:i.timeStamp}}Je.addEventListener("pointerup",i=>Kd(i));Je.addEventListener("pointercancel",i=>Kd(i,!0));const Dc=()=>{Gr(),ii!==null&&(zt.release(!0),ii=null),ti=vi=null};window.addEventListener("blur",Dc);const xa=at("play"),va=at("seek"),Jd=at("back10"),Qd=at("stop"),jd=at("prevTrack"),tf=at("nextTrack"),_y=at("repeatMode");let Ic="選擇音源開始";function Ke(i){Ic=i;const t=Dt.demoSong;at("source").textContent=i==="Demo"&&Dt.kind==="demo"?`Demo ${t.index+1}/${t.total} · ${j(t.name)}${t.bpm?` · ${t.bpm} BPM`:""}`:j(i);const e=Dt.kind!=="mic"&&!!Dt.kind,n=Dt.kind==="demo"||Dt.kind==="file"&&Dt.playlistInfo.total>1;xa.disabled=!Dt.kind,Qd.disabled=!Dt.kind,va.disabled=!e,Jd.disabled=!e,jd.disabled=!n,tf.disabled=!n,xa.textContent=Dt.paused?"▶":"❚❚",at("micSource").setAttribute("aria-pressed",String(Dt.kind==="mic")),nf.forEach((s,a)=>{s.setAttribute("aria-pressed",String(Dt.kind==="demo"&&t.index===a)),s.setAttribute("aria-label",`Demo ${a+1} · ${j(Be[a].name)}`)})}function xy(i){document.body.classList.toggle("demo-only",i),i&&(Dt.kind==="file"||Dt.kind==="mic")&&(Dt.stop(),Ke("PRO 預覽只能搭配 Demo"))}const ef=()=>document.body.classList.contains("demo-only");at("demo").addEventListener("click",async()=>{ba("playback"),await Dt.demo(),Ke(Dt.label)});const nf=Be.map((i,t)=>{const e=document.createElement("button");return e.type="button",e.textContent=String(t+1),e.addEventListener("click",async()=>{ba("playback"),await Dt.demo(t),Ke(Dt.label)}),e});at("demoSongs").append(...nf);at("file").addEventListener("change",async i=>{const t=Array.from(i.target.files??[]);if(t.length){if(ef()){i.target.value="",Ke("PRO 預覽只能搭配 Demo");return}ba("playback");try{await Dt.files(t),Ke(Dt.label)}catch{Ke("無法播放此檔案：請選「檔案」App 裡未加密的音檔")}i.target.value=""}});at("micSource").addEventListener("click",async()=>{if(ef()){Ke("PRO 預覽只能搭配 Demo");return}ba("play-and-record");try{await Dt.microphone(),Ke(Dt.label)}catch{Ke("無法使用麥克風：請允許麥克風權限後再試一次")}});xa.addEventListener("click",async()=>{await Dt.setPaused(!Dt.paused),xa.textContent=Dt.paused?"▶":"❚❚"});jd.addEventListener("click",async()=>{await Dt.prevTrack(),Ke(Dt.label)});tf.addEventListener("click",async()=>{await Dt.nextTrack(),Ke(Dt.label)});_y.addEventListener("click",()=>{const i=["all","one","off"];I={...I,repeat:i[(i.indexOf(I.repeat)+1)%i.length]},Dt.setRepeat(I.repeat),Vd(),ye()});Jd.addEventListener("click",()=>Dt.seek(Dt.playback.position-10));Qd.addEventListener("click",()=>{Dt.stop(),Ke("選擇音源開始")});at("vol").addEventListener("input",i=>{I={...I,volume:+i.target.value},Dt.setVolume(I.volume),Mn.volume=I.volume,Lc()});Dt.onTrack=()=>Ke(Dt.label||"Demo");Dt.onEnded=()=>{xa.textContent="▶",Dt.paused=!0,ji()};let Uc=!1;va.addEventListener("input",()=>{Uc=!0});va.addEventListener("change",()=>{Dt.seek(+va.value*Dt.playback.duration),Uc=!1});const vy=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,My=at("fpsNow"),yy=at("motion"),Sy=at("energy"),by=at("fps"),Ey=at("time");let Ss=0,or=0,lr=0,No=0,Vn=0,Fo=0;const wy=new Float32Array(160);function Ty(){const i=Je.clientWidth||800,t=Je.clientHeight||600,e=Er.pet*Math.tan(Ls.degToRad(Ft.camera.fov/2));zt.setView(t/(2*e),i,t*1.2),zt.setScale(I.pet.scale)}const Ay=new AM;let Js="",wu=!1;function Nc(i,t){if(Is.step(i),I.mode==="pet"){Ty();const r=zt.step(i);zt.mind.state!==Js&&(Js=zt.mind.state,Js==="Recoil"?(_i("shock"),Mn.play("shock")):Js==="Happy Bounce"?(_i("happy"),Mn.play("happy")):Js==="Wake Up"&&(_i("wake"),Mn.play("wake")));const o=zt.mind.peek>.1;o&&!wu&&Mn.play("peek"),wu=o,zt.reaction==="dizzy"?(_i("shock"),Mn.play("dizzy")):zt.reaction==="love"?(_i("happy"),Mn.play("love")):zt.reaction==="purr"?Mn.play("purr"):zt.reaction==="arrive"&&(_i("touch"),Mn.play("arrive")),Ft.setSurfaceEnergy(zt.mind.pose.excitement),Ft.neon.update(i,zt.raw),Ft.neon.frame(zt.outline,{x:r.x,z:r.z},zt.scale),Ft.backdrop.update(i,null),Ft.update(i,zt.radii,zt.scale,zt.drops(),{...ne,thickness:ne.thickness*zt.lift},r,Is);return}const e=Dt.kind==="demo"?Be[Dt.demoTrack].tempo??1:1;ze.tempo+=(e-ze.tempo)*(1-Math.exp(-i*1.5)),ze.step(i,t),I.music.spin&&(Sn=(Sn+i*Ry)%Fc),Iy();const n=t?Ay.read(t.spectrum,t.wave,t.sampleRate,i):null;Ft.backdrop.update(i,{volume:n?.energy??0,bass:n?.bass??0,mid:n?.voice??0,treble:n?.air??0}),Ft.setSurfaceEnergy(ze.mixEnergy);const s=ze.objectScale*Cc(),a=Cy(ze.points);Ft.neon.update(i,a),Ft.neon.frame(a,{x:0,z:0},s),Ft.update(i,Py(ze.radii(wy)),s,Ly(ze.drops()),ne,null,Is)}const Fc=Math.PI*2,Ry=Fc/150;let Sn=0;const Tu=Array.from({length:ln},()=>({x:0,y:0})),Au=new Float32Array(ln);function Cy(i){if(!Sn)return i;const t=Math.cos(Sn),e=Math.sin(Sn);for(let n=0;n<i.length;n++){const s=i[n],a=Tu[n];a.x=s.x*t-s.y*e,a.y=s.x*e+s.y*t}return Tu}function Py(i){if(!Sn)return i;const t=i.length,e=Sn/Fc*t;for(let n=0;n<t;n++){const s=n-e,a=Math.floor(s),r=s-a,o=i[(a%t+t)%t],l=i[((a+1)%t+t)%t];Au[n]=o+(l-o)*r}return Au}function Ly(i){if(!Sn)return i;const t=Math.cos(Sn),e=Math.sin(Sn);return i.map(n=>({...n,x:n.x*t-n.y*e,y:n.x*e+n.y*t,angle:n.angle+Sn}))}const Ru=at("petStatus"),Dy=at("petHint");let $l="";function sf(){const i=zt.status,t=`${i.label}|${i.energy}|${i.charging}`;t!==$l&&($l=t,Ru.textContent=j(i.label),Ru.parentElement.classList.toggle("charging",i.charging),Dy.textContent=j(i.charging?"休息充電中，雙擊想讓我過去的位置。":"雙擊任意位置叫我過去，也可以拖動我。"))}function Oc(i){if(Vn=requestAnimationFrame(Oc),Ss&&i-Ss<1e3/I.fps*.9)return;const t=Ss?(i-Ss)/1e3:1/60;Ss=i;const e=performance.now();if(Ft.resize()&&Tc(),Nc(t,Dt.read()),Ft.render(),Fo+=performance.now()-e,or++,lr+=t,No+=t,lr>=.5){const n=Math.round(or/lr);by.textContent=String(n),My.textContent=j("目前約 {n} fps · 每幀運算 {ms} ms",{n,ms:(Fo/Math.max(1,or)).toFixed(1)}),or=0,lr=0,Fo=0}if(No>=.05){No=0,yy.textContent=I.mode==="pet"?zt.mind.state:ze.activeMotion??"Idle",I.mode==="pet"&&sf(),Sy.style.width=`${Math.round(ze.mixEnergy*100)}%`;const n=Dt.playback;n.duration&&!Uc&&(va.value=String(n.position/n.duration)),Ey.textContent=Dt.kind==="mic"?"LIVE":vy(n.position)}}const af=()=>{Ft.resize(),Tc(),rf()};function rf(){const i=document.querySelector(".transport");if(!i)return;const t=i.getBoundingClientRect().height;t&&document.documentElement.style.setProperty("--transport-h",`${Math.round(t)}px`)}new ResizeObserver(rf).observe(document.querySelector(".transport"));window.addEventListener("resize",af);document.addEventListener("contextmenu",i=>{i.target instanceof HTMLInputElement&&i.target.type==="text"||i.preventDefault()});document.addEventListener("visibilitychange",()=>{document.hidden?(kr(!0),Dc(),cancelAnimationFrame(Vn),Vn=0):Vn||(Ss=0,Vn=requestAnimationFrame(Oc))});Gd();wc();Qi();Pe();Ke(Ic);af();Ft.setElevation(ne.elevation);Br(I.mode);Vn=requestAnimationFrame(Oc);function Iy(){if(ze.accent>0&&ne.jolt>0){const i=ze.accentDirection+Sn,t=Ft.body.meanRadius*.55;Ft.body.nudge(ze.accent*.45*ne.jolt,i),Ft.body.excite(Math.cos(i)*t,Math.sin(i)*t,ze.accent*1.8*ne.jolt,.5)}}function Uy(i,t=0,e){cancelAnimationFrame(Vn),Vn=0;const n=e??bd(new OfflineAudioContext(1,1,22050)).getChannelData(0),s=22050,a=Math.round(2048/48e3*s),r=new Float32Array(a),o=new Float32Array(1024).fill(-100),l=Math.round(t*60);for(let c=l;c<l+Math.round(i*60);c++){const f=Math.round(c/60*s)%n.length;for(let d=0;d<a;d++)r[d]=n[(f-a+d+n.length)%n.length];Nc(1/60,{spectrum:o,wave:r,sampleRate:48e3}),I.music.look.finish==="trail"&&c>=l+Math.round(i*60)-30&&Ft.render()}return Ft.render(),{motion:ze.activeMotion,energy:ze.mixEnergy,cost:Ft.body.cost}}function Ny(i,t={}){if(cancelAnimationFrame(Vn),Vn=0,t.seed!==void 0){let n=t.seed;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;zt=new xc(t.variant??I.pet.variant,s)}const e=Math.round(i*60);for(let n=0;n<e;n++)t.script?.(n,zt),Nc(1/60,null),I.pet.look.finish==="trail"&&n>=e-30&&Ft.render();return sf(),Ft.render(),{state:zt.mind.state,status:zt.status,x:zt.x,z:zt.z,pose:{...zt.mind.pose},uniforms:Object.fromEntries(Object.entries(Ft.eyes.uniforms).map(([n,s])=>[n,s.value.toArray?.()??s.value]))}}window.ferrokin={core:ze,stage:Ft,audio:Dt,offline:Uy,offlinePet:Ny,setMode:Br,demoSong:async i=>(await Be[i].make(new OfflineAudioContext(1,1,22050))).getChannelData(0).map(t=>t*(Be[i].listen??1)),get pet(){return zt},setEyes:i=>{I={...I,pet:{...I.pet,eyes:i}},Pe()},setPreset:i=>{I={...I,music:{...I.music,preset:i}},Pe()},setParams:i=>{ne={...ne,...i},Qi()},editUser:i=>{I=i(structuredClone(I)),ye(),Pe()}};const Oy=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));export{wr as I,Bl as N,Oy as m};
