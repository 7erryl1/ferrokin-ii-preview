const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./web-Dr7-0a3z.js","./purchases-0QNamTjI.js","./web-CWmPmE_L.js"])))=>i.map(i=>d[i]);
import{a as Zu,_ as Ku,N as Ju,p as Pe,s as dh,b as ju,c as Hf,d as Vf,e as Wf}from"./purchases-0QNamTjI.js";const uc="186",Hs={ROTATE:0,DOLLY:1,PAN:2},Ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xf=0,fh=1,qf=2,wr=1,Yf=2,Fs=3,is=0,gn=1,An=2,li=0,va=1,ph=2,mh=3,gh=4,$f=5,Ps=100,Zf=101,Kf=102,Jf=103,jf=104,Qf=200,tp=201,ep=202,np=203,Qu=204,td=205,ip=206,sp=207,ap=208,rp=209,op=210,lp=211,cp=212,hp=213,up=214,jo=0,Qo=1,tl=2,Ea=3,el=4,nl=5,il=6,sl=7,ed=0,dp=1,fp=2,Zn=0,nd=1,id=2,sd=3,dc=4,ad=5,rd=6,od=7,ld=300,ss=301,qs=302,ao=303,ro=304,Vr=306,al=1e3,ai=1001,rl=1002,Ye=1003,pp=1004,Va=1005,Qe=1006,oo=1007,Ki=1008,mn=1009,cd=1010,hd=1011,wa=1012,fc=1013,jn=1014,kn=1015,Bn=1016,pc=1017,mc=1018,Ta=1020,ud=35902,dd=35899,fd=1021,pd=1022,On=1023,ui=1026,Ji=1027,gc=1028,xc=1029,as=1030,vc=1031,_c=1033,Tr=33776,Ar=33777,Rr=33778,Cr=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,Ur=37490,gl=37491,xl=37808,vl=37809,_l=37810,Ml=37811,yl=37812,Sl=37813,bl=37814,El=37815,wl=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Ll=36492,Dl=36494,Il=36495,Ul=36283,Nl=36284,Nr=36285,Fl=36286,mp=3200,kl=0,gp=1,Ti="",cn="srgb",Fr="srgb-linear",kr="linear",ce="srgb",lo=7680,xp=519,vp=512,_p=513,Mp=514,Mc=515,yp=516,Sp=517,yc=518,bp=519,Ep=35044,xh=35048,vh="300 es",Yn=2e3,Aa=2001;function wp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tp(){const i=Or("canvas");return i.style.display="block",i}const _h={};function Mh(...i){const t="THREE."+i.shift();console.log(t,...i)}function md(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=md(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=md(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vs(...i){const t=i.join(" ");t in _h||(_h[t]=!0,Vt(...i))}function Ap(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Rp={[jo]:Qo,[tl]:il,[el]:sl,[Ea]:nl,[Qo]:jo,[il]:tl,[sl]:el,[nl]:Ea};class Ni{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yh=1234567;const _a=Math.PI/180,Ra=180/Math.PI;function Zs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Sc(i,t){return(i%t+t)%t}function Cp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pp(i,t,e){return i!==t?(e-i)/(t-i):0}function Ma(i,t,e){return(1-e)*i+e*t}function Lp(i,t,e,n){return Ma(i,t,1-Math.exp(-e*n))}function Dp(i,t=1){return t-Math.abs(Sc(i,t*2)-t)}function Ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Np(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fp(i,t){return i+Math.random()*(t-i)}function kp(i){return i*(.5-Math.random())}function Op(i){i!==void 0&&(yh=i);let t=yh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bp(i){return i*_a}function zp(i){return i*Ra}function Gp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wp(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),u=r((t+n)/2),f=a((t-n)/2),h=r((t-n)/2),d=a((n-t)/2),m=r((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*u,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const es={DEG2RAD:_a,RAD2DEG:Ra,generateUUID:Zs,clamp:Kt,euclideanModulo:Sc,mapLinear:Cp,inverseLerp:Pp,lerp:Ma,damp:Lp,pingpong:Dp,smoothstep:Ip,smootherstep:Up,randInt:Np,randFloat:Fp,randFloatSpread:kp,seededRandom:Op,degToRad:Bp,radToDeg:zp,isPowerOfTwo:Gp,ceilPowerOfTwo:Hp,floorPowerOfTwo:Vp,setQuaternionFromProperEuler:Wp,normalize:rn,denormalize:Ls};class Ct{static{Ct.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class di{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=a[r+0],d=a[r+1],m=a[r+2],x=a[r+3];if(f!==x||l!==h||c!==d||u!==m){let p=l*h+c*d+u*m+f*x;p<0&&(h=-h,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const w=Math.acos(p),A=Math.sin(w);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A,l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+x*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+x*o;const w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=a[r],h=a[r+1],d=a[r+2],m=a[r+3];return t[e]=o*m+u*f+l*d-c*h,t[e+1]=l*m+u*h+c*f-o*d,t[e+2]=c*m+u*d+o*h-l*f,t[e+3]=u*m-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(a/2),h=l(n/2),d=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-n*c,this._z=a*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{O.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),u=2*(o*e-a*s),f=2*(a*n-r*e);return this.x=e+l*c+r*f-o*u,this.y=n+l*u+o*c-a*f,this.z=s+l*f+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new O,Sh=new di;class Wt{static{Wt.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],w=s[1],A=s[4],M=s[7],y=s[2],S=s[5],R=s[8];return a[0]=r*x+o*w+l*y,a[3]=r*p+o*A+l*S,a[6]=r*g+o*M+l*R,a[1]=c*x+u*w+f*y,a[4]=c*p+u*A+f*S,a[7]=c*g+u*M+f*R,a[2]=h*x+d*w+m*y,a[5]=h*p+d*A+m*S,a[8]=h*g+d*M+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*a*u+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*r-o*c,h=o*l-u*a,d=c*a-r*l,m=e*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*r)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*a-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ho.makeScale(t,e)),this}rotate(t){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ho=new Wt,bh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){const i={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ce&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ce&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Vs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Vs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fr]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}const te=Xp();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fs;class qp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=Or("canvas")),fs.width=t.width,fs.height=t.height;const s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Or("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ci(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yp=0;class bc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(uo(s[r].image)):a.push(uo(s[r]))}else a=uo(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}let $p=0;const fo=new O;class tn extends Ni{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=ai,s=ai,a=Qe,r=Ki,o=On,l=mn,c=tn.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Zs(),this.name="",this.source=new bc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(fo).x}get height(){return this.source.getSize(fo).y}get depth(){return this.source.getSize(fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case al:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case al:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=ld;tn.DEFAULT_ANISOTROPY=1;class Ae{static{Ae.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,M=(d+1)/2,y=(g+1)/2,S=(u+h)/4,R=(f+x)/4,v=(m+p)/4;return A>M&&A>y?A<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(A),s=S/n,a=R/n):M>y?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=S/s,a=v/s):y<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(y),n=R/a,s=v/a),this.set(n,s,a,e),this}let w=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(f-x)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zp extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},a=new tn(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new bc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Zp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gd extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kp extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ue{static{ue.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,c,u,f,h,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,u,f,h,d,m,x,p)}set(t,e,n,s,a,r,o,l,c,u,f,h,d,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),a=1/ps.setFromMatrixColumn(t,1).length(),r=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const h=r*u,d=r*f,m=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=m+d*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*u,d=l*f,m=c*u,x=c*f;e[0]=h+x*o,e[4]=m*o-d,e[8]=r*c,e[1]=r*f,e[5]=r*u,e[9]=-o,e[2]=d*o-m,e[6]=x+h*o,e[10]=r*l}else if(t.order==="ZXY"){const h=l*u,d=l*f,m=c*u,x=c*f;e[0]=h-x*o,e[4]=-r*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=r*u,e[9]=x-h*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const h=r*u,d=r*f,m=o*u,x=o*f;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,d=r*c,m=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=m*f+d,e[1]=f,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+m,e[10]=h-x*f}else if(t.order==="XZY"){const h=r*l,d=r*c,m=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=r*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jp,t,jp)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),gi.crossVectors(n,vn),gi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),gi.crossVectors(n,vn)),gi.normalize(),Wa.crossVectors(vn,gi),s[0]=gi.x,s[4]=Wa.x,s[8]=vn.x,s[1]=gi.y,s[5]=Wa.y,s[9]=vn.y,s[2]=gi.z,s[6]=Wa.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],w=n[3],A=n[7],M=n[11],y=n[15],S=s[0],R=s[4],v=s[8],b=s[12],T=s[1],I=s[5],L=s[9],U=s[13],D=s[2],z=s[6],Q=s[10],K=s[14],G=s[3],B=s[7],X=s[11],H=s[15];return a[0]=r*S+o*T+l*D+c*G,a[4]=r*R+o*I+l*z+c*B,a[8]=r*v+o*L+l*Q+c*X,a[12]=r*b+o*U+l*K+c*H,a[1]=u*S+f*T+h*D+d*G,a[5]=u*R+f*I+h*z+d*B,a[9]=u*v+f*L+h*Q+d*X,a[13]=u*b+f*U+h*K+d*H,a[2]=m*S+x*T+p*D+g*G,a[6]=m*R+x*I+p*z+g*B,a[10]=m*v+x*L+p*Q+g*X,a[14]=m*b+x*U+p*K+g*H,a[3]=w*S+A*T+M*D+y*G,a[7]=w*R+A*I+M*z+y*B,a[11]=w*v+A*L+M*Q+y*X,a[15]=w*b+A*U+M*K+y*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],w=l*d-c*h,A=o*d-c*f,M=o*h-l*f,y=r*d-c*u,S=r*h-l*u,R=r*f-o*u;return e*(x*w-p*A+g*M)-n*(m*w-p*y+g*S)+s*(m*A-x*y+g*R)-a*(m*M-x*S+p*R)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(r*u-o*c)-n*(a*u-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],w=e*o-n*r,A=e*l-s*r,M=e*c-a*r,y=n*l-s*o,S=n*c-a*o,R=s*c-a*l,v=u*x-f*m,b=u*p-h*m,T=u*g-d*m,I=f*p-h*x,L=f*g-d*x,U=h*g-d*p,D=w*U-A*L+M*I+y*T-S*b+R*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/D;return t[0]=(o*U-l*L+c*I)*z,t[1]=(s*L-n*U-a*I)*z,t[2]=(x*R-p*S+g*y)*z,t[3]=(h*S-f*R-d*y)*z,t[4]=(l*T-r*U-c*b)*z,t[5]=(e*U-s*T+a*b)*z,t[6]=(p*M-m*R-g*A)*z,t[7]=(u*R-h*M+d*A)*z,t[8]=(r*L-o*T+c*v)*z,t[9]=(n*T-e*L-a*v)*z,t[10]=(m*S-x*M+g*w)*z,t[11]=(f*M-u*S-d*w)*z,t[12]=(o*b-r*I-l*v)*z,t[13]=(e*I-n*b+s*v)*z,t[14]=(x*A-m*y-p*w)*z,t[15]=(u*y-f*A+h*w)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,u=r+r,f=o+o,h=a*c,d=a*u,m=a*f,x=r*u,p=r*f,g=o*f,w=l*c,A=l*u,M=l*f,y=n.x,S=n.y,R=n.z;return s[0]=(1-(x+g))*y,s[1]=(d+M)*y,s[2]=(m-A)*y,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(h+g))*S,s[6]=(p+w)*S,s[7]=0,s[8]=(m+A)*R,s[9]=(p-w)*R,s[10]=(1-(h+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=ps.set(s[0],s[1],s[2]).length();const o=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Dn.copy(this);const c=1/r,u=1/o,f=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,e.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Yn,l=!1){const c=this.elements,u=2*a/(e-t),f=2*a/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let m,x;if(l)m=a/(r-a),x=r*a/(r-a);else if(o===Yn)m=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Aa)m=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Yn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,x;if(l)m=1/(r-a),x=r/(r-a);else if(o===Yn)m=-2/(r-a),x=-(r+a)/(r-a);else if(o===Aa)m=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ps=new O,Dn=new ue,Jp=new O(0,0,0),jp=new O(1,1,1),gi=new O,Wa=new O,vn=new O,wh=new ue,Th=new di;class rs{constructor(t=0,e=0,n=0,s=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class Ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qp=0;const Ah=new O,ms=new di,Qn=new ue,Xa=new O,ta=new O,tm=new O,em=new di,Rh=new O(1,0,0),Ch=new O(0,1,0),Ph=new O(0,0,1),Lh={type:"added"},nm={type:"removed"},gs={type:"childadded",child:null},po={type:"childremoved",child:null};class en extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const t=new O,e=new rs,n=new di,s=new O(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xa.copy(t):Xa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ta,Xa,this.up):Qn.lookAt(Xa,ta,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(Qn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),gs.child=t,this.dispatchEvent(gs),gs.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),d=r(t.animations),m=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}en.DEFAULT_UP=new O(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ks extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const im={type:"move"};class mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(im)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ks;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},qa={h:0,s:0,l:0};function go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Sc(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=go(r,a,t+1/3),this.g=go(r,a,t),this.b=go(r,a,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(a){a!==void 0&&parseFloat(a)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return te.workingToColorSpace(Je.copy(this),t),Math.round(Kt(Je.r*255,0,255))*65536+Math.round(Kt(Je.g*255,0,255))*256+Math.round(Kt(Je.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,a=Je.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=u<=.5?f/(r+o):f/(2-r-o),r){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=cn){te.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(qa);const n=Ma(xi.h,qa.h,e),s=Ma(xi.s,qa.s,e),a=Ma(xi.l,qa.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Yt;Yt.NAMES=xd;class Ol extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const In=new O,ti=new O,xo=new O,ei=new O,xs=new O,vs=new O,Dh=new O,vo=new O,_o=new O,Mo=new O,yo=new Ae,So=new Ae,bo=new Ae;class Nn{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){In.subVectors(s,e),ti.subVectors(n,e),xo.subVectors(t,e);const r=In.dot(In),o=In.dot(ti),l=In.dot(xo),c=ti.dot(ti),u=ti.dot(xo),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const h=1/f,d=(c*l-o*u)*h,m=(r*u-o*l)*h;return a.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ei.x),l.addScaledVector(r,ei.y),l.addScaledVector(o,ei.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return yo.setScalar(0),So.setScalar(0),bo.setScalar(0),yo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),bo.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(yo,a.x),r.addScaledVector(So,a.y),r.addScaledVector(bo,a.z),r}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ti.subVectors(t,e),In.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),In.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;xs.subVectors(s,n),vs.subVectors(a,n),vo.subVectors(t,n);const l=xs.dot(vo),c=vs.dot(vo);if(l<=0&&c<=0)return e.copy(n);_o.subVectors(t,s);const u=xs.dot(_o),f=vs.dot(_o);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(xs,r);Mo.subVectors(t,a);const d=xs.dot(Mo),m=vs.dot(Mo);if(m>=0&&d<=m)return e.copy(a);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(vs,o);const p=u*m-d*f;if(p<=0&&f-u>=0&&d-m>=0)return Dh.subVectors(a,s),o=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(Dh,o);const g=1/(p+x+h);return r=x*g,o=h*g,e.copy(n).addScaledVector(xs,r).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class os{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Un):Un.fromBufferAttribute(a,r),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ea),$a.subVectors(this.max,ea),_s.subVectors(t.a,ea),Ms.subVectors(t.b,ea),ys.subVectors(t.c,ea),vi.subVectors(Ms,_s),_i.subVectors(ys,Ms),Oi.subVectors(_s,ys);let e=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Oi.z,Oi.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Oi.z,0,-Oi.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Oi.y,Oi.x,0];return!Eo(e,_s,Ms,ys,$a)||(e=[1,0,0,0,1,0,0,0,1],!Eo(e,_s,Ms,ys,$a))?!1:(Za.crossVectors(vi,_i),e=[Za.x,Za.y,Za.z],Eo(e,_s,Ms,ys,$a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new O,new O,new O,new O,new O,new O,new O,new O],Un=new O,Ya=new os,_s=new O,Ms=new O,ys=new O,vi=new O,_i=new O,Oi=new O,ea=new O,$a=new O,Za=new O,Bi=new O;function Eo(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Bi.fromArray(i,a);const o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),u=n.dot(Bi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ne=new O,Ka=new Ct;let sm=0;class bn extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ep,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),a=rn(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class vd extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _d extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class De extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const am=new os,na=new O,wo=new O;class ka{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):am.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);const e=na.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(wo)),this.expandByPoint(na.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let rm=0;const Tn=new ue,To=new en,Ss=new O,_n=new os,ia=new os,We=new O;class xn extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?_d:vd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Wt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return To.lookAt(t),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new De(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];_n.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ka);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(_n.min,ia.min),_n.expandByPoint(We),We.addVectors(_n.max,ia.max),_n.expandByPoint(We)):(_n.expandByPoint(ia.min),_n.expandByPoint(ia.max))}_n.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)We.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(We));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)We.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),We.add(Ss)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new O,l[v]=new O;const c=new O,u=new O,f=new O,h=new Ct,d=new Ct,m=new Ct,x=new O,p=new O;function g(v,b,T){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,T),h.fromBufferAttribute(a,v),d.fromBufferAttribute(a,b),m.fromBufferAttribute(a,T),u.sub(c),f.sub(c),d.sub(h),m.sub(h);const I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(I),p.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(I),o[v].add(x),o[b].add(x),o[T].add(x),l[v].add(p),l[b].add(p),l[T].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let v=0,b=w.length;v<b;++v){const T=w[v],I=T.start,L=T.count;for(let U=I,D=I+L;U<D;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const A=new O,M=new O,y=new O,S=new O;function R(v){y.fromBufferAttribute(s,v),S.copy(y);const b=o[v];A.copy(b),A.sub(y.multiplyScalar(y.dot(b))).normalize(),M.crossVectors(S,b);const I=M.dot(l[v])<0?-1:1;r.setXYZW(v,A.x,A.y,A.z,I)}for(let v=0,b=w.length;v<b;++v){const T=w[v],I=T.start,L=T.count;for(let U=I,D=I+L;U<D;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new O,a=new O,r=new O,o=new O,l=new O,c=new O,u=new O,f=new O;if(t)for(let h=0,d=t.count;h<d;h+=3){const m=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new bn(h,u,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const a=t.morphAttributes;for(const c in a){const u=[],f=a[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ao=new O,om=new O,lm=new Wt;class Xn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ao.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ao),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lm.getNormalMatrix(t),s=this.coplanarPoint(Ao).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let cm=0;class Ks extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=va,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=td,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ii=new O,Ro=new O,Ja=new O,ja=new O;class wc{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ro.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),ja.copy(this.origin).sub(Ro);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ja),o=ja.dot(this.direction),l=-ja.dot(Ja),c=ja.lengthSq(),u=Math.abs(1-r*r);let f,h,d,m;if(u>0)if(f=r*l-o,h=r*o-l,m=a*u,f>=0)if(h>=-m)if(h<=m){const x=1/u;f*=x,h*=x,d=f*(f+r*h+2*o)+h*(r*f+h+2*l)+c}else h=a,f=Math.max(0,-(r*h+o)),d=-f*f+h*(h+2*l)+c;else h=-a,f=Math.max(0,-(r*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-r*a+o)),h=f>0?-a:Math.min(Math.max(-a,-l),a),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-a,-l),a),d=h*(h+2*l)+c):(f=Math.max(0,-(r*a+o)),h=f>0?a:Math.min(Math.max(-a,-l),a),d=-f*f+h*(h+2*l)+c);else h=r>0?-a:a,f=Math.max(0,-(r*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ro).addScaledVector(Ja,h),d}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),s=ii.dot(ii)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(a=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(a=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-r.x,h=t.y-r.y,d=t.z-r.z,m=e.x-r.x,x=e.y-r.y,p=e.z-r.z,g=n.x-r.x,w=n.y-r.y,A=n.z-r.z,M=Math.abs(l),y=Math.abs(c),S=Math.abs(u);let R,v,b,T,I,L,U,D,z,Q,K,G;if(M>=y&&M>=S?(b=l,L=f,z=m,G=g,l>=0?(R=c,v=u,T=h,I=d,U=x,D=p,Q=w,K=A):(R=u,v=c,T=d,I=h,U=p,D=x,Q=A,K=w)):y>=S?(b=c,L=h,z=x,G=w,c>=0?(R=u,v=l,T=d,I=f,U=p,D=m,Q=A,K=g):(R=l,v=u,T=f,I=d,U=m,D=p,Q=g,K=A)):(b=u,L=d,z=p,G=A,u>=0?(R=l,v=c,T=f,I=h,U=m,D=x,Q=g,K=w):(R=c,v=l,T=h,I=f,U=x,D=m,Q=w,K=g)),b===0)return null;const B=R/b,X=v/b,H=1/b,ot=T-B*L,ct=I-X*L,Lt=U-B*z,Dt=D-X*z,Nt=Q-B*G,j=K-X*G,et=Nt*Dt-j*Lt,ut=ot*j-ct*Nt,zt=Lt*ct-Dt*ot;if(s){if(et<0||ut<0||zt<0)return null}else if((et<0||ut<0||zt<0)&&(et>0||ut>0||zt>0))return null;const dt=et+ut+zt;if(dt===0)return null;const Ht=H*(et*L+ut*z+zt*G);return(dt>0?Ht<0:Ht>0)?null:this.at(Ht/dt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class si extends Ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ih=new ue,zi=new wc,Qa=new ka,Uh=new O,tr=new O,er=new O,nr=new O,Co=new O,ir=new O,Nh=new O,sr=new O;class Te extends en{constructor(t=new xn,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){ir.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],f=a[l];u!==0&&(Co.fromBufferAttribute(f,t),r?ir.addScaledVector(Co,u):ir.addScaledVector(Co.sub(e),u))}e.add(ir)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(a),zi.copy(t.ray).recast(t.near),!(Qa.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Qa,Uh)===null||zi.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Ih.copy(a).invert(),zi.copy(t.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,h=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=r[p.materialIndex],w=Math.max(p.start,d.start),A=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=w,y=A;M<y;M+=3){const S=o.getX(M),R=o.getX(M+1),v=o.getX(M+2);s=ar(this,g,t,n,c,u,f,S,R,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const w=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=ar(this,r,t,n,c,u,f,w,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=r[p.materialIndex],w=Math.max(p.start,d.start),A=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=w,y=A;M<y;M+=3){const S=M,R=M+1,v=M+2;s=ar(this,g,t,n,c,u,f,S,R,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const w=p,A=p+1,M=p+2;s=ar(this,r,t,n,c,u,f,w,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function hm(i,t,e,n,s,a,r,o){let l;if(t.side===gn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===is,o),l===null)return null;sr.copy(o),sr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:i}}function ar(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,tr),i.getVertexPosition(l,er),i.getVertexPosition(c,nr);const u=hm(i,t,e,n,tr,er,nr,Nh);if(u){const f=new O;Nn.getBarycoord(Nh,tr,er,nr,f),s&&(u.uv=Nn.getInterpolatedAttribute(s,o,l,c,f,new Ct)),a&&(u.uv1=Nn.getInterpolatedAttribute(a,o,l,c,f,new Ct)),r&&(u.normal=Nn.getInterpolatedAttribute(r,o,l,c,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new O,materialIndex:0};Nn.getNormal(tr,er,nr,h.normal),u.face=h,u.barycoord=f}return u}class Md extends tn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=Ye,u=Ye,f,h){super(null,r,o,l,c,u,s,a,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fh extends bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const bs=new ue,kh=new ue,rr=[],Oh=new os,um=new ue,sa=new Te,aa=new ka;class dm extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,um)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),Oh.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Oh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ka),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),aa.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),t.ray.intersectsSphere(aa)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,bs),kh.multiplyMatrices(n,bs),sa.matrixWorld=kh,sa.raycast(t,rr);for(let r=0,o=rr.length;r<o;r++){const l=rr[r];l.instanceId=a,l.object=this,e.push(l)}rr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Md(new Float32Array(s*this.count),s,this.count,gc,kn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gi=new ka,fm=new Ct(.5,.5),or=new O;class Tc{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,a=new Xn,r=new Xn){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],f=a[5],h=a[6],d=a[7],m=a[8],x=a[9],p=a[10],g=a[11],w=a[12],A=a[13],M=a[14],y=a[15];if(s[0].setComponents(c-r,d-u,g-m,y-w).normalize(),s[1].setComponents(c+r,d+u,g+m,y+w).normalize(),s[2].setComponents(c+o,d+f,g+x,y+A).normalize(),s[3].setComponents(c-o,d-f,g-x,y-A).normalize(),n)s[4].setComponents(l,h,p,M).normalize(),s[5].setComponents(c-l,d-h,g-p,y-M).normalize();else if(s[4].setComponents(c-l,d-h,g-p,y-M).normalize(),e===Yn)s[5].setComponents(c+l,d+h,g+p,y+M).normalize();else if(e===Aa)s[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);const e=fm.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(or.x=s.normal.x>0?t.max.x:t.min.x,or.y=s.normal.y>0?t.max.y:t.min.y,or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yd extends tn{constructor(t=[],e=ss,n,s,a,r,o,l,c,u){super(t,e,n,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Sd extends tn{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ca extends tn{constructor(t,e,n=jn,s,a,r,o=Ye,l=Ye,c,u=ui,f=1){if(u!==ui&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,a,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class pm extends Ca{constructor(t,e=jn,n=ss,s,a,r=Ye,o=Ye,l,c=ui){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class bd extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oa extends xn{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,n,e,t,r,a,0),m("z","y","x",1,-1,n,e,-t,r,a,1),m("x","z","y",1,1,t,n,e,s,r,2),m("x","z","y",1,-1,t,n,-e,s,r,3),m("x","y","z",1,-1,t,e,n,s,a,4),m("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(f,2));function m(x,p,g,w,A,M,y,S,R,v,b){const T=M/R,I=y/v,L=M/2,U=y/2,D=S/2,z=R+1,Q=v+1;let K=0,G=0;const B=new O;for(let X=0;X<Q;X++){const H=X*I-U;for(let ot=0;ot<z;ot++){const ct=ot*T-L;B[x]=ct*w,B[p]=H*A,B[g]=D,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[g]=S>0?1:-1,u.push(B.x,B.y,B.z),f.push(ot/R),f.push(1-X/v),K+=1}}for(let X=0;X<v;X++)for(let H=0;H<R;H++){const ot=h+H+z*X,ct=h+H+z*(X+1),Lt=h+(H+1)+z*(X+1),Dt=h+(H+1)+z*X;l.push(ot,ct,Dt),l.push(ct,Lt,Dt),G+=6}o.addGroup(d,G,b),d+=G,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ac extends xn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new O,u=new Ct;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[h]/t+1)/2,u.y=(r[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ac(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rc extends xn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),c(n),u(),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(a.slice(),3)),this.setAttribute("uv",new De(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){const A=new O,M=new O,y=new O;for(let S=0;S<e.length;S+=3)d(e[S+0],A),d(e[S+1],M),d(e[S+2],y),l(A,M,y,w)}function l(w,A,M,y){const S=y+1,R=[];for(let v=0;v<=S;v++){R[v]=[];const b=w.clone().lerp(M,v/S),T=A.clone().lerp(M,v/S),I=S-v;for(let L=0;L<=I;L++)L===0&&v===S?R[v][L]=b:R[v][L]=b.clone().lerp(T,L/I)}for(let v=0;v<S;v++)for(let b=0;b<2*(S-v)-1;b++){const T=Math.floor(b/2);b%2===0?(h(R[v][T+1]),h(R[v+1][T]),h(R[v][T])):(h(R[v][T+1]),h(R[v+1][T+1]),h(R[v+1][T]))}}function c(w){const A=new O;for(let M=0;M<a.length;M+=3)A.x=a[M+0],A.y=a[M+1],A.z=a[M+2],A.normalize().multiplyScalar(w),a[M+0]=A.x,a[M+1]=A.y,a[M+2]=A.z}function u(){const w=new O;for(let A=0;A<a.length;A+=3){w.x=a[A+0],w.y=a[A+1],w.z=a[A+2];const M=p(w)/2/Math.PI+.5,y=g(w)/Math.PI+.5;r.push(M,1-y)}m(),f()}function f(){for(let w=0;w<r.length;w+=6){const A=r[w+0],M=r[w+2],y=r[w+4],S=Math.max(A,M,y),R=Math.min(A,M,y);S>.9&&R<.1&&(A<.2&&(r[w+0]+=1),M<.2&&(r[w+2]+=1),y<.2&&(r[w+4]+=1))}}function h(w){a.push(w.x,w.y,w.z)}function d(w,A){const M=w*3;A.x=t[M+0],A.y=t[M+1],A.z=t[M+2]}function m(){const w=new O,A=new O,M=new O,y=new O,S=new Ct,R=new Ct,v=new Ct;for(let b=0,T=0;b<a.length;b+=9,T+=6){w.set(a[b+0],a[b+1],a[b+2]),A.set(a[b+3],a[b+4],a[b+5]),M.set(a[b+6],a[b+7],a[b+8]),S.set(r[T+0],r[T+1]),R.set(r[T+2],r[T+3]),v.set(r[T+4],r[T+5]),y.copy(w).add(A).add(M).divideScalar(3);const I=p(y);x(S,T+0,w,I),x(R,T+2,A,I),x(v,T+4,M,I)}}function x(w,A,M,y){y<0&&w.x===1&&(r[A]=w.x-1),M.x===0&&M.z===0&&(r[A]=y/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rc(t.vertices,t.indices,t.radius,t.detail)}}class Cc extends Rc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cc(t.radius,t.detail)}}class Kn extends xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<u;g++){const w=g*h-r;for(let A=0;A<c;A++){const M=A*f-a;m.push(M,-w,0),x.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){const A=w+c*g,M=w+c*(g+1),y=w+1+c*(g+1),S=w+1+c*g;d.push(A,M,S),d.push(M,y,S)}this.setIndex(d),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ya extends xn{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=t;const h=(e-t)/s,d=new O,m=new Ct;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const g=a+p/n*r;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}f+=h}for(let x=0;x<s;x++){const p=x*(n+1);for(let g=0;g<n;g++){const w=g+p,A=w,M=w+n+1,y=w+n+2,S=w+1;o.push(A,M,S),o.push(M,y,S)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Br extends xn{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],f=new O,h=new O,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const w=[],A=g/n,M=r+A*o,y=t*Math.cos(M),S=Math.sqrt(t*t-y*y);let R=0;g===0&&r===0?R=.5/e:g===n&&l===Math.PI&&(R=-.5/e);for(let v=0;v<=e;v++){const b=v/e,T=s+b*a;f.x=-S*Math.cos(T),f.y=y,f.z=S*Math.sin(T),m.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),p.push(b+R,1-A),w.push(c++)}u.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){const A=u[g][w+1],M=u[g][w],y=u[g+1][w],S=u[g+1][w+1];(g!==0||r>0)&&d.push(A,M,S),(g!==n-1||l<Math.PI)&&d.push(M,y,S)}this.setIndex(d),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mm extends Ks{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Yt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Ys(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Bh(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bh(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){const t={};for(let e=0;e<i.length;e++){const n=Ys(i[e]);for(const s in n)t[s]=n[s]}return t}function Bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ed(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const xm={clone:Ys,merge:on};var vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends Ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Mm extends un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ym extends Ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sm extends Ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class bm extends Ks{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Yt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Em extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const Po=new ue,zh=new O,Gh=new O;class wm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tc,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(zh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Po,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Aa||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const lr=new O,cr=new di,Hn=new O;class wd extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lr,cr,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lr,cr,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(lr,cr,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lr,cr,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new O,Hh=new Ct,Vh=new Ct;class yn extends wd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Vh),e.subVectors(Vh,Hh)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_a*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Wr extends wd{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tm extends wm{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Am extends Em{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Tm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Es=-90,ws=1;class Rm extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Es,ws,t,e);s.layers=this.layers,this.add(s);const a=new yn(Es,ws,t,e);a.layers=this.layers,this.add(a);const r=new yn(Es,ws,t,e);r.layers=this.layers,this.add(r);const o=new yn(Es,ws,t,e);o.layers=this.layers,this.add(o);const l=new yn(Es,ws,t,e);l.layers=this.layers,this.add(l);const c=new yn(Es,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Cm extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Wh=new ue;class Pm{constructor(t,e,n=0,s=1/0){this.ray=new wc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ec,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(t,e=!0,n=[]){return Bl(t,this,n,e),n.sort(Xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)Bl(t[s],this,n,e);return n.sort(Xh),n}}function Xh(i,t){return i.distance-t.distance}function Bl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)Bl(a[r],t,e,!0)}}class zl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Td{static{Td.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=s,this}}class Lm extends Ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function qh(i,t,e,n){const s=Dm(n);switch(e){case fd:return i*t;case gc:return i*t/s.components*s.byteLength;case xc:return i*t/s.components*s.byteLength;case as:return i*t*2/s.components*s.byteLength;case vc:return i*t*2/s.components*s.byteLength;case pd:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case Ur:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nr:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case mn:case cd:return{byteLength:1,components:1};case wa:case hd:case Bn:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case jn:case fc:case kn:return{byteLength:4,components:1};case ud:case dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uc}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uc);function Ad(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Im(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){const m=f[h],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){const x=f[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,s0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,D0=`uniform sampler2D dfgLUT;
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
}`,I0=`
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,tx=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,ax=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ox=`#define TOON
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
}`,lx=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,dx=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Um,alphahash_pars_fragment:Nm,alphamap_fragment:Fm,alphamap_pars_fragment:km,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:zm,aomap_pars_fragment:Gm,batching_pars_vertex:Hm,batching_vertex:Vm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:$m,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:jm,color_fragment:Qm,color_pars_fragment:t0,color_pars_vertex:e0,color_vertex:n0,common:i0,cube_uv_reflection_fragment:s0,defaultnormal_vertex:a0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:h0,colorspace_pars_fragment:u0,envmap_fragment:d0,envmap_common_pars_fragment:f0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:T0,envmap_vertex:g0,fog_vertex:x0,fog_pars_vertex:v0,fog_fragment:_0,fog_pars_fragment:M0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:S0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:E0,lights_pars_begin:w0,lights_toon_fragment:A0,lights_toon_pars_fragment:R0,lights_phong_fragment:C0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:I0,lights_fragment_maps:U0,lights_fragment_end:N0,lightprobes_pars_fragment:F0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:B0,logdepthbuf_vertex:z0,map_fragment:G0,map_pars_fragment:H0,map_particle_fragment:V0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:$0,morphnormal_vertex:Z0,morphtarget_pars_vertex:K0,morphtarget_vertex:J0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:vg,shadowmask_pars_fragment:_g,skinbase_vertex:Mg,skinning_pars_vertex:yg,skinning_vertex:Sg,skinnormal_vertex:bg,specularmap_fragment:Eg,specularmap_pars_fragment:wg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ig,background_vert:Ug,background_frag:Ng,backgroundCube_vert:Fg,backgroundCube_frag:kg,cube_vert:Og,cube_frag:Bg,depth_vert:zg,depth_frag:Gg,distance_vert:Hg,distance_frag:Vg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:$g,meshbasic_frag:Zg,meshlambert_vert:Kg,meshlambert_frag:Jg,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:tx,meshnormal_frag:ex,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:ax,meshtoon_vert:rx,meshtoon_frag:ox,points_vert:lx,points_frag:cx,shadow_vert:hx,shadow_frag:ux,sprite_vert:dx,sprite_frag:fx},Mt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},qn={basic:{uniforms:on([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:on([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:on([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:on([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:on([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:on([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:on([Mt.points,Mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:on([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:on([Mt.common,Mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:on([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:on([Mt.sprite,Mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:on([Mt.common,Mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:on([Mt.lights,Mt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};qn.physical={uniforms:on([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const hr={r:0,b:0,g:0},px=new ue,Rd=new Wt;Rd.set(-1,0,0,0,1,0,0,0,1);function mx(i,t,e,n,s,a){const r=new Yt(0);let o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){const M=w.backgroundBlurriness>0;A=t.get(A,M)}return A}function m(w){let A=!1;const M=d(w);M===null?p(r,o):M&&M.isColor&&(p(M,1),A=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,A){const M=d(A);M&&(M.isCubeTexture||M.mapping===Vr)?(c===void 0&&(c=new Te(new Oa(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Ys(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rd),c.material.toneMapped=te.getTransfer(M.colorSpace)!==ce,(u!==M||f!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Te(new Kn(2,2),new un({name:"BackgroundMaterial",uniforms:Ys(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=te.getTransfer(M.colorSpace)!==ce,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,A){w.getRGB(hr,Ed(i)),e.buffers.color.setClear(hr.r,hr.g,hr.b,A,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,A=1){r.set(w),o=A,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,p(r,o)},render:m,addToRenderList:x,dispose:g}}function gx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let a=s,r=!1;function o(I,L,U,D,z){let Q=!1;const K=f(I,D,U,L);a!==K&&(a=K,c(a.object)),Q=d(I,D,U,z),Q&&m(I,D,U,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(Q||r)&&(r=!1,M(I,L,U,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,L,U,D){const z=D.wireframe===!0;let Q=n[L.id];Q===void 0&&(Q={},n[L.id]=Q);const K=I.isInstancedMesh===!0?I.id:0;let G=Q[K];G===void 0&&(G={},Q[K]=G);let B=G[U.id];B===void 0&&(B={},G[U.id]=B);let X=B[z];return X===void 0&&(X=h(l()),B[z]=X),X}function h(I){const L=[],U=[],D=[];for(let z=0;z<e;z++)L[z]=0,U[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:D,object:I,attributes:{},index:null}}function d(I,L,U,D){const z=a.attributes,Q=L.attributes;let K=0;const G=U.getAttributes();for(const B in G)if(G[B].location>=0){const H=z[B];let ot=Q[B];if(ot===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor)),H===void 0||H.attribute!==ot||ot&&H.data!==ot.data)return!0;K++}return a.attributesNum!==K||a.index!==D}function m(I,L,U,D){const z={},Q=L.attributes;let K=0;const G=U.getAttributes();for(const B in G)if(G[B].location>=0){let H=Q[B];H===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));const ot={};ot.attribute=H,H&&H.data&&(ot.data=H.data),z[B]=ot,K++}a.attributes=z,a.attributesNum=K,a.index=D}function x(){const I=a.newAttributes;for(let L=0,U=I.length;L<U;L++)I[L]=0}function p(I){g(I,0)}function g(I,L){const U=a.newAttributes,D=a.enabledAttributes,z=a.attributeDivisors;U[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),z[I]!==L&&(i.vertexAttribDivisor(I,L),z[I]=L)}function w(){const I=a.newAttributes,L=a.enabledAttributes;for(let U=0,D=L.length;U<D;U++)L[U]!==I[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function A(I,L,U,D,z,Q,K){K===!0?i.vertexAttribIPointer(I,L,U,z,Q):i.vertexAttribPointer(I,L,U,D,z,Q)}function M(I,L,U,D){x();const z=D.attributes,Q=U.getAttributes(),K=L.defaultAttributeValues;for(const G in Q){const B=Q[G];if(B.location>=0){let X=z[G];if(X===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){const H=X.normalized,ot=X.itemSize,ct=t.get(X);if(ct===void 0)continue;const Lt=ct.buffer,Dt=ct.type,Nt=ct.bytesPerElement,j=Dt===i.INT||Dt===i.UNSIGNED_INT||X.gpuType===fc;if(X.isInterleavedBufferAttribute){const et=X.data,ut=et.stride,zt=X.offset;if(et.isInstancedInterleavedBuffer){for(let dt=0;dt<B.locationSize;dt++)g(B.location+dt,et.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let dt=0;dt<B.locationSize;dt++)p(B.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let dt=0;dt<B.locationSize;dt++)A(B.location+dt,ot/B.locationSize,Dt,H,ut*Nt,(zt+ot/B.locationSize*dt)*Nt,j)}else{if(X.isInstancedBufferAttribute){for(let et=0;et<B.locationSize;et++)g(B.location+et,X.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let et=0;et<B.locationSize;et++)p(B.location+et);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let et=0;et<B.locationSize;et++)A(B.location+et,ot/B.locationSize,Dt,H,ot*Nt,ot/B.locationSize*et*Nt,j)}}else if(K!==void 0){const H=K[G];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(B.location,H);break;case 3:i.vertexAttrib3fv(B.location,H);break;case 4:i.vertexAttrib4fv(B.location,H);break;default:i.vertexAttrib1fv(B.location,H)}}}}w()}function y(){b();for(const I in n){const L=n[I];for(const U in L){const D=L[U];for(const z in D){const Q=D[z];for(const K in Q)u(Q[K].object),delete Q[K];delete D[z]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;const L=n[I.id];for(const U in L){const D=L[U];for(const z in D){const Q=D[z];for(const K in Q)u(Q[K].object),delete Q[K];delete D[z]}}delete n[I.id]}function R(I){for(const L in n){const U=n[L];for(const D in U){const z=U[D];if(z[I.id]===void 0)continue;const Q=z[I.id];for(const K in Q)u(Q[K].object),delete Q[K];delete z[I.id]}}}function v(I){for(const L in n){const U=n[L],D=I.isInstancedMesh===!0?I.id:0,z=U[D];if(z!==void 0){for(const Q in z){const K=z[Q];for(const G in K)u(K[G].object),delete K[G];delete z[Q]}delete U[D],Object.keys(U).length===0&&delete n[L]}}}function b(){T(),r=!0,a!==s&&(a=s,c(a.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function xx(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function vx(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==On&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const v=R===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==mn&&R!==kn&&!v&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:M,maxSamples:y,samples:S}}function _x(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Xn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||a&&!p)a?u(null):c();else{const w=a?0:n,A=w*4;let M=g.clippingState||null;l.value=M,M=u(m,h,A,d);for(let y=0;y!==A;++y)M[y]=e[y];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,m){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=d+x*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,M=d;A!==x;++A,M+=4)r.copy(f[A]).applyMatrix4(w,o),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}const Os=4,Mx=6,yx=20,Sx=256,ra=new Wr,Yh=new Yt;let Lo=null,Do=0,Io=0,Uo=!1;const bx=new O,Hi=new O;class $h{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=bx}=a;Lo=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Lo,Do,Io),this._renderer.xr.enabled=Uo,t.scissorTest=!1,Ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lo=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Bn,format:On,colorSpace:Fr,depthBuffer:!1},s=Zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ex(a)),this._blurMaterial=Tx(a,t,e),this._ggxMaterial=wx(a,t,e)}return s}_compileMaterial(t){const e=new Te(new xn,t);this._renderer.compile(e,ra)}_sceneToCubeUV(t,e,n,s,a){const l=new yn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Yh),f.toneMapping=Zn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Te(new Oa,new si({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,p=x.material;let g=!1;const w=t.background;w?w.isColor&&(p.color.copy(w),t.background=null,g=!0):(p.color.copy(Yh),g=!0);for(let A=0;A<6;A++){const M=A%3;M===0?(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[A],a.y,a.z)):M===1?(l.up.set(0,0,c[A]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[A],a.z)):(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[A]));const y=this._cubeSize;Ts(s,M*y,A>2?y:0,y,y),f.setRenderTarget(s),g&&f.render(x,l),f.render(t,l)}f.toneMapping=d,f.autoClear=h,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ss||t.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Ts(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,ra)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=c*1.25,d=f*h,{_lodMax:m}=this,x=this._sizeLods[n],p=3*x*(n>m-Os?n-m+Os:0),g=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=m-e,Ts(a,p,g,3*x,2*x),s.setRenderTarget(a),s.render(o,ra),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=m-n,Ts(t,p,g,3*x,2*x),s.setRenderTarget(t),s.render(o,ra)}_blur(t,e,n,s){const a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,n,r),this._blurPass(a,t,n,n,r)}_blurPass(t,e,n,s,a){const r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;const u=this._sizeLods[s],f=3*u*(s>this._lodMax-Os?s-this._lodMax+Os:0),h=4*(this._cubeSize-u);Ts(e,f,h,3*u,2*u),r.setRenderTarget(e),r.render(l,ra)}}function Ex(i){const t=[],e=[];let n=i;const s=i-Os+1+Mx;for(let a=0;a<s;a++){const r=Math.pow(2,n);t.push(r);const o=1/(r-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,h=6,d=3,m=new Float32Array(d*h*f),x=new Float32Array(d*h*f);for(let g=0;g<f;g++){const w=g%3*2/3-1,A=g>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];m.set(M,d*h*g);for(let y=0;y<h;y++){const S=u[y*2]*2-1,R=u[y*2+1]*2-1;g===0?Hi.set(1,R,S):g===1?Hi.set(-S,1,-R):g===2?Hi.set(-S,R,1):g===3?Hi.set(-1,R,-S):g===4?Hi.set(-S,-1,R):Hi.set(S,R,-1),Hi.toArray(x,(g*h+y)*d)}}const p=new xn;p.setAttribute("position",new bn(m,d)),p.setAttribute("outputDirection",new bn(x,d)),e.push(new Te(p,null)),n>Os&&n--}return{lodMeshes:e,sizeLods:t}}function Zh(i,t,e){const n=new Sn(i,t,e);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ts(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wx(i,t,e){return new un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Sx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xr(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Tx(i,t,e){return new un({name:"SphericalGaussianBlur",defines:{SAMPLES:yx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Xr(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Kh(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xr(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Jh(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Xr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Cd extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oa(5,5,5),a=new un({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:li});a.uniforms.tEquirect.value=e;const r=new Te(s,a),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Qe),new Rm(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}function Ax(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?r(h):a(h)}function a(h){if(h&&h.isTexture){const d=h.mapping;if(d===ao||d===ro)if(t.has(h)){const m=t.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const x=new Cd(m.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture){const d=h.mapping,m=d===ao||d===ro,x=d===ss||d===qs;if(m||x){let p=e.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new $h(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const w=h.image;return m&&w&&w.height>0||x&&w&&l(w)?(n===null&&(n=new $h(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,d){return d===ao?h.mapping=ss:d===ro&&(h.mapping=qs),h}function l(h){let d=0;const m=6;for(let x=0;x<m;x++)h[x]!==void 0&&d++;return d===m}function c(h){const d=h.target;d.removeEventListener("dispose",c);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Rx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Vs("WebGLRenderer: "+n+" extension not supported."),s}}}function Cx(i,t,e,n){const s={},a=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",r),delete s[h.id];const d=a.get(h);d&&(t.remove(d),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const d in h)t.update(h[d],i.ARRAY_BUFFER)}function c(f){const h=[],d=f.index,m=f.attributes.position;let x=0;if(m===void 0)return;if(d!==null){const w=d.array;x=d.version;for(let A=0,M=w.length;A<M;A+=3){const y=w[A+0],S=w[A+1],R=w[A+2];h.push(y,S,S,R,R,y)}}else{const w=m.array;x=m.version;for(let A=0,M=w.length/3-1;A<M;A+=3){const y=A+0,S=A+1,R=A+2;h.push(y,S,S,R,R,y)}}const p=new(m.count>=65535?_d:vd)(h,1);p.version=x;const g=a.get(f);g&&t.remove(g),a.set(f,p)}function u(f){const h=a.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Px(i,t,e){let n;function s(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,h){i.drawElements(n,h,a,f*r),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,a,f*r,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,f,0,d);let x=0;for(let p=0;p<d;p++)x+=h[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Lx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:ne("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dx(i,t,e){const n=new WeakMap,s=new Ae;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let A=0;d===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let M=o.attributes.position.count*A,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*y*4*f),R=new gd(S,M,y,f);R.type=kn,R.needsUpdate=!0;const v=A*4;for(let T=0;T<f;T++){const I=p[T],L=g[T],U=w[T],D=M*y*4*T;for(let z=0;z<I.count;z++){const Q=z*v;d===!0&&(s.fromBufferAttribute(I,z),S[D+Q+0]=s.x,S[D+Q+1]=s.y,S[D+Q+2]=s.z,S[D+Q+3]=0),m===!0&&(s.fromBufferAttribute(L,z),S[D+Q+4]=s.x,S[D+Q+5]=s.y,S[D+Q+6]=s.z,S[D+Q+7]=0),x===!0&&(s.fromBufferAttribute(U,z),S[D+Q+8]=s.x,S[D+Q+9]=s.y,S[D+Q+10]=s.z,S[D+Q+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:R,size:new Ct(M,y)},n.set(o,h),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function Ix(i,t,e,n,s){let a=new WeakMap;function r(c){const u=s.render.frame,f=c.geometry,h=t.get(c,f);if(a.get(h)!==u&&(t.update(h),a.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;a.get(d)!==u&&(d.update(),a.set(d,u))}return h}function o(){a=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}const Ux={[nd]:"LINEAR_TONE_MAPPING",[id]:"REINHARD_TONE_MAPPING",[sd]:"CINEON_TONE_MAPPING",[dc]:"ACES_FILMIC_TONE_MAPPING",[rd]:"AGX_TONE_MAPPING",[od]:"NEUTRAL_TONE_MAPPING",[ad]:"CUSTOM_TONE_MAPPING"};function Nx(i,t,e,n,s,a){const r=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new xn;c.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new De([0,2,0,0,2,0],2));const u=new Mm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(c,u),h=new Wr(-1,1,1,-1,0,1);let d=null,m=null,x=!1,p,g=null,w=[],A=!1;this.setSize=function(M,y){r.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let S=0;S<w.length;S++){const R=w[S];R.setSize&&R.setSize(M,y)}},this.setEffects=function(M){w=M,A=w.length>0&&w[0].isRenderPass===!0;const y=r.width,S=r.height;w.length>0&&o===null&&(o=new Sn(y,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(y,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<w.length;R++){const v=w[R];v.setSize&&v.setSize(y,S)}},this.begin=function(M,y){if(x||M.toneMapping===Zn&&w.length===0)return!1;if(g=y,y!==null){const S=y.width,R=y.height;(r.width!==S||r.height!==R)&&this.setSize(S,R)}return A===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Zn,!0},this.hasRenderPass=function(){return A},this.end=function(M,y){M.toneMapping=p,x=!0;let S=r,R=o;for(let v=0;v<w.length;v++){const b=w[v];b.enabled!==!1&&(b.render(M,R,S,y),b.needsSwap!==!1&&(S=R,R=R===o?l:o))}if(d!==M.outputColorSpace||m!==M.toneMapping){d=M.outputColorSpace,m=M.toneMapping,u.defines={},te.getTransfer(d)===ce&&(u.defines.SRGB_TRANSFER="");const v=Ux[m];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(g),M.render(f,h),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const Pd=new tn,Gl=new Ca(1,1),Ld=new gd,Dd=new Kp,Id=new yd,jh=[],Qh=[],tu=new Float32Array(16),eu=new Float32Array(9),nu=new Float32Array(4);function Js(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=jh[s];if(a===void 0&&(a=new Float32Array(s),jh[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qr(i,t){let e=Qh[t];e===void 0&&(e=new Int32Array(t),Qh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function zx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;nu.set(n),i.uniformMatrix2fv(this.addr,!1,nu),He(e,n)}}function Gx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;eu.set(n),i.uniformMatrix3fv(this.addr,!1,eu),He(e,n)}}function Hx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;tu.set(n),i.uniformMatrix4fv(this.addr,!1,tu),He(e,n)}}function Vx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Yx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Kx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Jx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Gl.compareFunction=e.isReversedDepthBuffer()?yc:Mc,a=Gl):a=Pd,e.setTexture2D(t||a,s)}function jx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dd,s)}function Qx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Id,s)}function tv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ld,s)}function ev(i){switch(i){case 5126:return Fx;case 35664:return kx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return Gx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return $x;case 36295:return Zx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return tv}}function nv(i,t){i.uniform1fv(this.addr,t)}function iv(i,t){const e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function sv(i,t){const e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function av(i,t){const e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function rv(i,t){const e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ov(i,t){const e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lv(i,t){const e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cv(i,t){i.uniform1iv(this.addr,t)}function hv(i,t){i.uniform2iv(this.addr,t)}function uv(i,t){i.uniform3iv(this.addr,t)}function dv(i,t){i.uniform4iv(this.addr,t)}function fv(i,t){i.uniform1uiv(this.addr,t)}function pv(i,t){i.uniform2uiv(this.addr,t)}function mv(i,t){i.uniform3uiv(this.addr,t)}function gv(i,t){i.uniform4uiv(this.addr,t)}function xv(i,t,e){const n=this.cache,s=t.length,a=qr(e,s);Ge(n,a)||(i.uniform1iv(this.addr,a),He(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Gl:r=Pd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function vv(i,t,e){const n=this.cache,s=t.length,a=qr(e,s);Ge(n,a)||(i.uniform1iv(this.addr,a),He(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Dd,a[r])}function _v(i,t,e){const n=this.cache,s=t.length,a=qr(e,s);Ge(n,a)||(i.uniform1iv(this.addr,a),He(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Id,a[r])}function Mv(i,t,e){const n=this.cache,s=t.length,a=qr(e,s);Ge(n,a)||(i.uniform1iv(this.addr,a),He(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ld,a[r])}function yv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return av;case 35674:return rv;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return Mv}}class Sv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ev(e.type)}}class bv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}}class Ev{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const No=/(\w+)(\])?(\[|\.)?/g;function iu(i,t){i.seq.push(t),i.map[t.id]=t}function wv(i,t,e){const n=i.name,s=n.length;for(No.lastIndex=0;;){const a=No.exec(n),r=No.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){iu(e,c===void 0?new Sv(o,i,t):new bv(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ev(o),iu(e,f)),e=f}}}class Pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);wv(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function su(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Tv=37297;let Av=0;function Rv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const au=new Wt;function Cv(i){te._getMatrix(au,te.workingColorSpace,i);const t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ru(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Rv(i.getShaderSource(t),o)}else return a}function Pv(i,t){const e=Cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Lv={[nd]:"Linear",[id]:"Reinhard",[sd]:"Cineon",[dc]:"ACESFilmic",[rd]:"AgX",[od]:"Neutral",[ad]:"Custom"};function Dv(i,t){const e=Lv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ur=new O;function Iv(){te.getLuminanceCoefficients(ur);const i=ur.x.toFixed(4),t=ur.y.toFixed(4),e=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function Nv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function da(i){return i!==""}function ou(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(i){return i.replace(kv,Bv)}const Ov=new Map;function Bv(i,t){let e=Zt[t];if(e===void 0){const n=Ov.get(t);if(n!==void 0)e=Zt[n],Vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Hl(e)}const zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cu(i){return i.replace(zv,Gv)}function Gv(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function hu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Hv={[wr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Vv(i){return Hv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Wv={[ss]:"ENVMAP_TYPE_CUBE",[qs]:"ENVMAP_TYPE_CUBE",[Vr]:"ENVMAP_TYPE_CUBE_UV"};function Xv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Wv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const qv={[qs]:"ENVMAP_MODE_REFRACTION"};function Yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $v={[ed]:"ENVMAP_BLENDING_MULTIPLY",[dp]:"ENVMAP_BLENDING_MIX",[fp]:"ENVMAP_BLENDING_ADD"};function Zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$v[i.combine]||"ENVMAP_BLENDING_NONE"}function Kv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jv(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Vv(e),c=Xv(e),u=Yv(e),f=Zv(e),h=Kv(e),d=Uv(e),m=Nv(a),x=s.createProgram();let p,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),g.length>0&&(g+=`
`)):(p=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),g=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),Iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),r=Hl(r),r=ou(r,e),r=lu(r,e),o=Hl(o),o=ou(o,e),o=lu(o,e),r=cu(r),o=cu(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const A=w+p+r,M=w+g+o,y=su(s,s.VERTEX_SHADER,A),S=su(s,s.FRAGMENT_SHADER,M);s.attachShader(x,y),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(S)||"",z=L.trim(),Q=U.trim(),K=D.trim();let G=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,S);else{const X=ru(s,y,"vertex"),H=ru(s,S,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+X+`
`+H)}else z!==""?Vt("WebGLProgram: Program Info Log:",z):(Q===""||K==="")&&(B=!1);B&&(I.diagnostics={runnable:G,programLog:z,vertexShader:{log:Q,prefix:p},fragmentShader:{log:K,prefix:g}})}s.deleteShader(y),s.deleteShader(S),v=new Pr(s,x),b=Fv(s,x)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,Tv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Av++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=S,this}let jv=0;class Qv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new t_(t),e.set(t,n)),n}}class t_{constructor(t){this.id=jv++,this.code=t,this.usedTimes=0}}function e_(i){return i===as||i===Ur||i===Nr}function n_(i,t,e,n,s,a){const r=new Ec,o=new Qv,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer;let h=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,b,T,I,L,U){const D=I.fog,z=L.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||Q,K),B=G&&G.mapping===Vr?G.image.height:null,X=d[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const H=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ot=H!==void 0?H.length:0;let ct=0;z.morphAttributes.position!==void 0&&(ct=1),z.morphAttributes.normal!==void 0&&(ct=2),z.morphAttributes.color!==void 0&&(ct=3);let Lt,Dt,Nt,j;if(X){const xe=qn[X];Lt=xe.vertexShader,Dt=xe.fragmentShader}else{Lt=v.vertexShader,Dt=v.fragmentShader;const xe=o.getVertexShaderStage(v),ae=o.getFragmentShaderStage(v);o.update(v,xe,ae),Nt=xe.id,j=ae.id}const et=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),zt=L.isInstancedMesh===!0,dt=L.isBatchedMesh===!0,Ht=!!v.map,ye=!!v.matcap,Xt=!!G,jt=!!v.aoMap,se=!!v.lightMap,Qt=!!v.bumpMap&&v.wireframe===!1,Ee=!!v.normalMap,Ve=!!v.displacementMap,dn=!!v.emissiveMap,Ce=!!v.metalnessMap,Ie=!!v.roughnessMap,k=v.anisotropy>0,$e=v.clearcoat>0,oe=v.dispersion>0,C=v.retroreflectivity>0,_=v.iridescence>0,V=v.sheen>0,Z=v.transmission>0,tt=k&&!!v.anisotropyMap,ht=$e&&!!v.clearcoatMap,ft=$e&&!!v.clearcoatNormalMap,nt=$e&&!!v.clearcoatRoughnessMap,st=_&&!!v.iridescenceMap,pt=_&&!!v.iridescenceThicknessMap,Ft=V&&!!v.sheenColorMap,_t=V&&!!v.sheenRoughnessMap,mt=!!v.specularMap,kt=!!v.specularColorMap,Gt=!!v.specularIntensityMap,qt=Z&&!!v.transmissionMap,F=Z&&!!v.thicknessMap,gt=!!v.gradientMap,it=!!v.alphaMap,xt=v.alphaTest>0,bt=!!v.alphaHash,rt=!!v.extensions;let Ot=Zn;v.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const It={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Lt,fragmentShader:Dt,defines:v.defines,customVertexShaderID:Nt,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:dt,batchingColor:dt&&L._colorsTexture!==null,instancing:zt,instancingColor:zt&&L.instanceColor!==null,instancingMorph:zt&&L.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ht,matcap:ye,envMap:Xt,envMapMode:Xt&&G.mapping,envMapCubeUVHeight:B,aoMap:jt,lightMap:se,bumpMap:Qt,normalMap:Ee,displacementMap:Ve,emissiveMap:dn,normalMapObjectSpace:Ee&&v.normalMapType===gp,normalMapTangentSpace:Ee&&v.normalMapType===kl,packedNormalMap:Ee&&v.normalMapType===kl&&e_(v.normalMap.format),metalnessMap:Ce,roughnessMap:Ie,anisotropy:k,anisotropyMap:tt,clearcoat:$e,clearcoatMap:ht,clearcoatNormalMap:ft,clearcoatRoughnessMap:nt,dispersion:oe,retroreflection:C,iridescence:_,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:V,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:mt,specularColorMap:kt,specularIntensityMap:Gt,transmission:Z,transmissionMap:qt,thicknessMap:F,gradientMap:gt,opaque:v.transparent===!1&&v.blending===va&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:xt,alphaHash:bt,combine:v.combine,mapUv:Ht&&m(v.map.channel),aoMapUv:jt&&m(v.aoMap.channel),lightMapUv:se&&m(v.lightMap.channel),bumpMapUv:Qt&&m(v.bumpMap.channel),normalMapUv:Ee&&m(v.normalMap.channel),displacementMapUv:Ve&&m(v.displacementMap.channel),emissiveMapUv:dn&&m(v.emissiveMap.channel),metalnessMapUv:Ce&&m(v.metalnessMap.channel),roughnessMapUv:Ie&&m(v.roughnessMap.channel),anisotropyMapUv:tt&&m(v.anisotropyMap.channel),clearcoatMapUv:ht&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:ft&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:_t&&m(v.sheenRoughnessMap.channel),specularMapUv:mt&&m(v.specularMap.channel),specularColorMapUv:kt&&m(v.specularColorMap.channel),specularIntensityMapUv:Gt&&m(v.specularIntensityMap.channel),transmissionMapUv:qt&&m(v.transmissionMap.channel),thicknessMapUv:F&&m(v.thicknessMap.channel),alphaMapUv:it&&m(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ee||k),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ht||it),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&Ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Ht&&v.map.isVideoTexture===!0&&te.getTransfer(v.map.colorSpace)===ce,decodeVideoTextureEmissive:dn&&v.emissiveMap.isVideoTexture===!0&&te.getTransfer(v.emissiveMap.colorSpace)===ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:rt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&v.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const T in v.defines)b.push(T),b.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(g(b,v),w(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function w(v,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function A(v){const b=d[v.type];let T;if(b){const I=qn[b];T=xm.clone(I.uniforms)}else T=v.uniforms;return T}function M(v,b){let T=u.get(b);return T!==void 0?++T.usedTimes:(T=new Jv(i,b,v,s),c.push(T),u.set(b,T)),T}function y(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function R(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:A,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:R}}function i_(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function s_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function du(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,x,p,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:d,material:m,materialVariant:r(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=d,w.material=m,w.materialVariant=r(h),w.groupOrder=x,w.renderOrder=h.renderOrder,w.z=p,w.group=g),t++,w}function l(h,d,m,x,p,g,w){w.reversedDepth===!0&&(p=-p);const A=o(h,d,m,x,p,g);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(h,d,m,x,p,g){const w=o(h,d,m,x,p,g);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function u(h,d){e.length>1&&e.sort(h||s_),n.length>1&&n.sort(d||uu),s.length>1&&s.sort(d||uu)}function f(){for(let h=t,d=i.length;h<d;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:f,sort:u}}function a_(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new du,i.set(n,[r])):s>=a.length?(r=new du,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function r_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Yt};break;case"SpotLight":e={position:new O,direction:new O,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function o_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let l_=0;function c_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h_(i){const t=new r_,e=o_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const s=new O,a=new ue,r=new ue;function o(c){let u=0,f=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,w=0,A=0,M=0,y=0,S=0,R=0,v=0,b=0,T=0;c.sort(c_);for(let L=0,U=c.length;L<U;L++){const D=c[L],z=D.color,Q=D.intensity,K=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===as?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=z.r*Q,f+=z.g*Q,h+=z.b*Q;else if(D.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(D.sh.coefficients[B],Q);T++}else if(D.isSunLight){const B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,H=e.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=H,n.sunShadowMap[m]=G;const ot=X.getViewportCount();for(let ct=0;ct<ot;ct++)n.sunShadowMatrix[x+ct]=X.getMatrix(ct),n.sunShadowCascade[x+ct]=X._cascadeData[ct];x+=ot,m++}n.sun[d]=B,d++}else if(D.isDirectionalLight){const B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,H=e.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=D.shadow.matrix,y++}n.directional[p]=B,p++}else if(D.isSpotLight){const B=t.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(z).multiplyScalar(Q),B.distance=K,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,n.spot[w]=B;const X=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,X.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[w]=X.matrix,D.castShadow){const H=e.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[w]=H,n.spotShadowMap[w]=G,R++}w++}else if(D.isRectAreaLight){const B=t.get(D);B.color.copy(z).multiplyScalar(Q),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=B,A++}else if(D.isPointLight){const B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){const X=D.shadow,H=e.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=B,g++}else if(D.isHemisphereLight){const B=t.get(D);B.skyColor.copy(D.color).multiplyScalar(Q),B.groundColor.copy(D.groundColor).multiplyScalar(Q),n.hemi[M]=B,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==w||I.rectAreaLength!==A||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==y||I.numPointShadows!==S||I.numSpotShadows!==R||I.numSpotMaps!==v||I.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=w,n.rectArea.length=A,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+v-b,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=w,I.rectAreaLength=A,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=y,I.numPointShadows=S,I.numSpotShadows=R,I.numSpotMaps=v,I.numLightProbes=T,n.version=l_++)}function l(c,u){let f=0,h=0,d=0,m=0,x=0,p=0;const g=u.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){const M=c[w];if(M.isSunLight){const y=n.sun[f];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),f++}else if(M.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(M.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const y=n.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const y=n.hemi[p];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function fu(i){const t=new h_(i),e=[],n=[],s=[];function a(h){f.camera=h,e.length=0,n.length=0,s.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function u(h){t.setupView(e,h)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:c,setupLightsView:u,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function u_(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new fu(i),t.set(s,[o])):a>=r.length?(o=new fu(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`,p_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],m_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],pu=new ue,oa=new O,Fo=new O;function g_(i,t,e){let n=new Tc;const s=new Ct,a=new Ct,r=new Ae,o=new ym,l=new Sm,c={},u=e.maxTextureSize,f={[is]:gn,[gn]:is,[An]:An},h=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:d_,fragmentShader:f_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new xn;m.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Te(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let g=this.type;this.render=function(S,R,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Yf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);const b=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(li),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=g!==this.type;U&&R.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=S.length;D<z;D++){const Q=S[D],K=Q.shadow;if(K===void 0){Vt("WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const G=K.getFrameExtents();s.multiply(G),a.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/G.x),s.x=a.x*G.x,K.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/G.y),s.y=a.y*G.y,K.mapSize.y=a.y));const B=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=B,K.map===null||U===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Fs){if(Q.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Sn(s.x,s.y,{format:as,type:Bn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),K.map.texture.name=Q.name+".shadowMap",K.map.depthTexture=new Ca(s.x,s.y,kn),K.map.depthTexture.name=Q.name+".shadowMapDepth",K.map.depthTexture.format=ui,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ye,K.map.depthTexture.magFilter=Ye}else Q.isPointLight?(K.map=new Cd(s.x),K.map.depthTexture=new pm(s.x,jn)):(K.map=new Sn(s.x,s.y),K.map.depthTexture=new Ca(s.x,s.y,jn)),K.map.depthTexture.name=Q.name+".shadowMap",K.map.depthTexture.format=ui,this.type===wr?(K.map.depthTexture.compareFunction=B?yc:Mc,K.map.depthTexture.minFilter=Qe,K.map.depthTexture.magFilter=Qe):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ye,K.map.depthTexture.magFilter=Ye);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);const X=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();Q.isPointLight!==!0&&K.updateMatrices(Q,v);for(let H=0;H<X;H++){const ot=K.getCamera(H);if(Q.isPointLight){const ct=K.camera,Lt=K.matrix,Dt=Q.distance||ct.far;Dt!==ct.far&&(ct.far=Dt,ct.updateProjectionMatrix()),oa.setFromMatrixPosition(Q.matrixWorld),ct.position.copy(oa),Fo.copy(ct.position),Fo.add(p_[H]),ct.up.copy(m_[H]),ct.lookAt(Fo),ct.updateMatrixWorld(),Lt.makeTranslation(-oa.x,-oa.y,-oa.z),pu.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),K._frustum.setFromProjectionMatrix(pu,ct.coordinateSystem,ct.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,H),i.clear();else{H===0&&(i.setRenderTarget(K.map),i.clear());const ct=K.getViewport(H);r.set(a.x*ct.x,a.y*ct.y,a.x*ct.z,a.y*ct.w),L.viewport(r)}n=K.getFrustum(H),M(R,v,ot,Q,this.type)}K.isPointLightShadow!==!0&&this.type===Fs&&w(K,v),K.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(b,T,I)};function w(S,R){const v=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Sn(s.x,s.y,{format:as,type:Bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,v,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,v,d,x,null)}function A(S,R,v,b){let T=null;const I=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=v.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const L=T.uuid,U=R.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let z=D[U];z===void 0&&(z=T.clone(),D[U]=z,R.addEventListener("dispose",y)),T=z}if(T.visible=R.visible,T.wireframe=R.wireframe,b===Fs?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:f[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=i.properties.get(T);L.light=v}return T}function M(S,R,v,b,T){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Fs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);const U=t.update(S),D=S.material;if(Array.isArray(D)){const z=U.groups;for(let Q=0,K=z.length;Q<K;Q++){const G=z[Q],B=D[G.materialIndex];if(B&&B.visible){const X=A(S,B,b,T);S.onBeforeShadow(i,S,R,v,U,X,G),i.renderBufferDirect(v,null,U,X,S,G),S.onAfterShadow(i,S,R,v,U,X,G)}}}else if(D.visible){const z=A(S,D,b,T);S.onBeforeShadow(i,S,R,v,U,z,null),i.renderBufferDirect(v,null,U,z,S,null),S.onAfterShadow(i,S,R,v,U,z,null)}}const L=S.children;for(let U=0,D=L.length;U<D;U++)M(L[U],R,v,b,T)}function y(S){S.target.removeEventListener("dispose",y);for(const v in c){const b=c[v],T=S.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function x_(i,t){function e(){let F=!1;const gt=new Ae;let it=null;const xt=new Ae(0,0,0,0);return{setMask:function(bt){it!==bt&&!F&&(i.colorMask(bt,bt,bt,bt),it=bt)},setLocked:function(bt){F=bt},setClear:function(bt,rt,Ot,It,xe){xe===!0&&(bt*=It,rt*=It,Ot*=It),gt.set(bt,rt,Ot,It),xt.equals(gt)===!1&&(i.clearColor(bt,rt,Ot,It),xt.copy(gt))},reset:function(){F=!1,it=null,xt.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,it=null,xt=null,bt=null;return{setReversed:function(rt){if(gt!==rt){const Ot=t.get("EXT_clip_control");rt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),gt=rt;const It=bt;bt=null,this.setClear(It)}},getReversed:function(){return gt},setTest:function(rt){rt?et(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(rt){it!==rt&&!F&&(i.depthMask(rt),it=rt)},setFunc:function(rt){if(gt&&(rt=Rp[rt]),xt!==rt){switch(rt){case jo:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case Ea:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=rt}},setLocked:function(rt){F=rt},setClear:function(rt){bt!==rt&&(bt=rt,gt&&(rt=1-rt),i.clearDepth(rt))},reset:function(){F=!1,it=null,xt=null,bt=null,gt=!1}}}function s(){let F=!1,gt=null,it=null,xt=null,bt=null,rt=null,Ot=null,It=null,xe=null;return{setTest:function(ae){F||(ae?et(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ae){gt!==ae&&!F&&(i.stencilMask(ae),gt=ae)},setFunc:function(ae,Ln,zn){(it!==ae||xt!==Ln||bt!==zn)&&(i.stencilFunc(ae,Ln,zn),it=ae,xt=Ln,bt=zn)},setOp:function(ae,Ln,zn){(rt!==ae||Ot!==Ln||It!==zn)&&(i.stencilOp(ae,Ln,zn),rt=ae,Ot=Ln,It=zn)},setLocked:function(ae){F=ae},setClear:function(ae){xe!==ae&&(i.clearStencil(ae),xe=ae)},reset:function(){F=!1,gt=null,it=null,xt=null,bt=null,rt=null,Ot=null,It=null,xe=null}}}const a=new e,r=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h={},d=new WeakMap,m=[],x=null,p=!1,g=null,w=null,A=null,M=null,y=null,S=null,R=null,v=new Yt(0,0,0),b=0,T=!1,I=null,L=null,U=null,D=null,z=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,G=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),K=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),K=G>=2);let X=null,H={};const ot=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Lt=new Ae().fromArray(ot),Dt=new Ae().fromArray(ct);function Nt(F,gt,it,xt){const bt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(F,rt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<it;Ot++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(gt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return rt}const j={};j[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),et(i.DEPTH_TEST),r.setFunc(Ea),Qt(!1),Ee(fh),et(i.CULL_FACE),jt(li);function et(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ut(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function zt(F,gt){return h[F]!==gt?(i.bindFramebuffer(F,gt),h[F]=gt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function dt(F,gt){let it=m,xt=!1;if(F){it=d.get(gt),it===void 0&&(it=[],d.set(gt,it));const bt=F.textures;if(it.length!==bt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Ot=bt.length;rt<Ot;rt++)it[rt]=i.COLOR_ATTACHMENT0+rt;it.length=bt.length,xt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,xt=!0);xt&&i.drawBuffers(it)}function Ht(F){return x!==F?(i.useProgram(F),x=F,!0):!1}const ye={[Ps]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Kf]:i.FUNC_REVERSE_SUBTRACT};ye[Jf]=i.MIN,ye[jf]=i.MAX;const Xt={[Qf]:i.ZERO,[tp]:i.ONE,[ep]:i.SRC_COLOR,[Qu]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[td]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(F,gt,it,xt,bt,rt,Ot,It,xe,ae){if(F===li){p===!0&&(ut(i.BLEND),p=!1);return}if(p===!1&&(et(i.BLEND),p=!0),F!==$f){if(F!==g||ae!==T){if((w!==Ps||y!==Ps)&&(i.blendEquation(i.FUNC_ADD),w=Ps,y=Ps),ae)switch(F){case va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",F);break}else switch(F){case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",F);break}A=null,M=null,S=null,R=null,v.set(0,0,0),b=0,g=F,T=ae}return}bt=bt||gt,rt=rt||it,Ot=Ot||xt,(gt!==w||bt!==y)&&(i.blendEquationSeparate(ye[gt],ye[bt]),w=gt,y=bt),(it!==A||xt!==M||rt!==S||Ot!==R)&&(i.blendFuncSeparate(Xt[it],Xt[xt],Xt[rt],Xt[Ot]),A=it,M=xt,S=rt,R=Ot),(It.equals(v)===!1||xe!==b)&&(i.blendColor(It.r,It.g,It.b,xe),v.copy(It),b=xe),g=F,T=!1}function se(F,gt){F.side===An?ut(i.CULL_FACE):et(i.CULL_FACE);let it=F.side===gn;gt&&(it=!it),Qt(it),F.blending===va&&F.transparent===!1?jt(li):jt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);const xt=F.stencilWrite;o.setTest(xt),xt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),dn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Ee(F){F!==Xf?(et(i.CULL_FACE),F!==L&&(F===fh?i.cullFace(i.BACK):F===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),L=F}function Ve(F){F!==U&&(K&&i.lineWidth(F),U=F)}function dn(F,gt,it){F?(et(i.POLYGON_OFFSET_FILL),(D!==gt||z!==it)&&(D=gt,z=it,r.getReversed()&&(gt=-gt),i.polygonOffset(gt,it))):ut(i.POLYGON_OFFSET_FILL)}function Ce(F){F?et(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function Ie(F){F===void 0&&(F=i.TEXTURE0+Q-1),X!==F&&(i.activeTexture(F),X=F)}function k(F,gt,it){it===void 0&&(X===null?it=i.TEXTURE0+Q-1:it=X);let xt=H[it];xt===void 0&&(xt={type:void 0,texture:void 0},H[it]=xt),(xt.type!==F||xt.texture!==gt)&&(X!==it&&(i.activeTexture(it),X=it),i.bindTexture(F,gt||j[F]),xt.type=F,xt.texture=gt)}function $e(){const F=H[X];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function _(){try{i.texSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function V(){try{i.texSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function ht(){try{i.texStorage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function ft(){try{i.texStorage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function nt(){try{i.texImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function st(){try{i.texImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function pt(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function Ft(F,gt){f[F]!==gt&&(i.pixelStorei(F,gt),f[F]=gt)}function _t(F){Lt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Lt.copy(F))}function mt(F){Dt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Dt.copy(F))}function kt(F,gt){let it=c.get(gt);it===void 0&&(it=new WeakMap,c.set(gt,it));let xt=it.get(F);xt===void 0&&(xt=i.getUniformBlockIndex(gt,F.name),it.set(F,xt))}function Gt(F,gt){const xt=c.get(gt).get(F);l.get(gt)!==xt&&(i.uniformBlockBinding(gt,xt,F.__bindingPointIndex),l.set(gt,xt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,H={},h={},d=new WeakMap,m=[],x=null,p=!1,g=null,w=null,A=null,M=null,y=null,S=null,R=null,v=new Yt(0,0,0),b=0,T=!1,I=null,L=null,U=null,D=null,z=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:et,disable:ut,bindFramebuffer:zt,drawBuffers:dt,useProgram:Ht,setBlending:jt,setMaterial:se,setFlipSided:Qt,setCullFace:Ee,setLineWidth:Ve,setPolygonOffset:dn,setScissorTest:Ce,activeTexture:Ie,bindTexture:k,unbindTexture:$e,compressedTexImage2D:oe,compressedTexImage3D:C,texImage2D:nt,texImage3D:st,pixelStorei:Ft,getParameter:pt,updateUBOMapping:kt,uniformBlockBinding:Gt,texStorage2D:ht,texStorage3D:ft,texSubImage2D:_,texSubImage3D:V,compressedTexSubImage2D:Z,compressedTexSubImage3D:tt,scissor:_t,viewport:mt,reset:qt}}function v_(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,u=new WeakMap,f=new Set;let h;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,_){return m?new OffscreenCanvas(C,_):Or("canvas")}function p(C,_,V){let Z=1;const tt=oe(C);if((tt.width>V||tt.height>V)&&(Z=V/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ht=Math.floor(Z*tt.width),ft=Math.floor(Z*tt.height);h===void 0&&(h=x(ht,ft));const nt=_?x(ht,ft):h;return nt.width=ht,nt.height=ft,nt.getContext("2d").drawImage(C,0,0,ht,ft),Vt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+ft+")."),nt}else return"data"in C&&Vt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function g(C){return C.generateMipmaps}function w(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,_,V,Z,tt,ht=!1){if(C!==null){if(i[C]!==void 0)return i[C];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ft;Z&&(ft=t.get("EXT_texture_norm16"),ft||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=_;if(_===i.RED&&(V===i.FLOAT&&(nt=i.R32F),V===i.HALF_FLOAT&&(nt=i.R16F),V===i.UNSIGNED_BYTE&&(nt=i.R8),V===i.UNSIGNED_SHORT&&ft&&(nt=ft.R16_EXT),V===i.SHORT&&ft&&(nt=ft.R16_SNORM_EXT)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.R8UI),V===i.UNSIGNED_SHORT&&(nt=i.R16UI),V===i.UNSIGNED_INT&&(nt=i.R32UI),V===i.BYTE&&(nt=i.R8I),V===i.SHORT&&(nt=i.R16I),V===i.INT&&(nt=i.R32I)),_===i.RG&&(V===i.FLOAT&&(nt=i.RG32F),V===i.HALF_FLOAT&&(nt=i.RG16F),V===i.UNSIGNED_BYTE&&(nt=i.RG8),V===i.UNSIGNED_SHORT&&ft&&(nt=ft.RG16_EXT),V===i.SHORT&&ft&&(nt=ft.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RG8UI),V===i.UNSIGNED_SHORT&&(nt=i.RG16UI),V===i.UNSIGNED_INT&&(nt=i.RG32UI),V===i.BYTE&&(nt=i.RG8I),V===i.SHORT&&(nt=i.RG16I),V===i.INT&&(nt=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),V===i.UNSIGNED_INT&&(nt=i.RGB32UI),V===i.BYTE&&(nt=i.RGB8I),V===i.SHORT&&(nt=i.RGB16I),V===i.INT&&(nt=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),V===i.UNSIGNED_INT&&(nt=i.RGBA32UI),V===i.BYTE&&(nt=i.RGBA8I),V===i.SHORT&&(nt=i.RGBA16I),V===i.INT&&(nt=i.RGBA32I)),_===i.RGB&&(V===i.UNSIGNED_SHORT&&ft&&(nt=ft.RGB16_EXT),V===i.SHORT&&ft&&(nt=ft.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),_===i.RGBA){const st=ht?kr:te.getTransfer(tt);V===i.FLOAT&&(nt=i.RGBA32F),V===i.HALF_FLOAT&&(nt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(nt=st===ce?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ft&&(nt=ft.RGBA16_EXT),V===i.SHORT&&ft&&(nt=ft.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(C,_){let V;return C?_===null||_===jn||_===Ta?V=i.DEPTH24_STENCIL8:_===kn?V=i.DEPTH32F_STENCIL8:_===wa&&(V=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===jn||_===Ta?V=i.DEPTH_COMPONENT24:_===kn?V=i.DEPTH_COMPONENT32F:_===wa&&(V=i.DEPTH_COMPONENT16),V}function S(C,_){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ye&&C.minFilter!==Qe?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function R(C){const _=C.target;_.removeEventListener("dispose",R),b(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&f.delete(_)}function v(C){const _=C.target;_.removeEventListener("dispose",v),I(_)}function b(C){const _=n.get(C);if(_.__webglInit===void 0)return;const V=C.source,Z=d.get(V);if(Z){const tt=Z[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&T(C),Object.keys(Z).length===0&&d.delete(V)}n.remove(C)}function T(C){const _=n.get(C);i.deleteTexture(_.__webglTexture);const V=C.source,Z=d.get(V);delete Z[_.__cacheKey],r.memory.textures--}function I(C){const _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let tt=0;tt<_.__webglFramebuffer[Z].length;tt++)i.deleteFramebuffer(_.__webglFramebuffer[Z][tt]);else i.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[Z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const V=C.textures;for(let Z=0,tt=V.length;Z<tt;Z++){const ht=n.get(V[Z]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),r.memory.textures--),n.remove(V[Z])}n.remove(C)}let L=0;function U(){L=0}function D(){return L}function z(C){L=C}function Q(){const C=L;return C>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function K(C){const _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function G(C,_){const V=n.get(C);if(C.isVideoTexture&&k(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const Z=C.image;if(Z===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(V,C,_);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function B(C,_){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ut(V,C,_);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function X(C,_){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ut(V,C,_);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function H(C,_){const V=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){zt(V,C,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}const ot={[al]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},ct={[Ye]:i.NEAREST,[pp]:i.NEAREST_MIPMAP_NEAREST,[Va]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},Lt={[vp]:i.NEVER,[bp]:i.ALWAYS,[_p]:i.LESS,[Mc]:i.LEQUAL,[Mp]:i.EQUAL,[yc]:i.GEQUAL,[yp]:i.GREATER,[Sp]:i.NOTEQUAL};function Dt(C,_){if(_.type===kn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Qe||_.magFilter===oo||_.magFilter===Va||_.magFilter===Ki||_.minFilter===Qe||_.minFilter===oo||_.minFilter===Va||_.minFilter===Ki)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ot[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ot[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ot[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ct[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ct[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Lt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ye||_.minFilter!==Va&&_.minFilter!==Ki||_.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Nt(C,_){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",R));const Z=_.source;let tt=d.get(Z);tt===void 0&&(tt={},d.set(Z,tt));const ht=K(_);if(ht!==C.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),tt[ht].usedTimes++;const ft=tt[C.__cacheKey];ft!==void 0&&(tt[C.__cacheKey].usedTimes--,ft.usedTimes===0&&T(_)),C.__cacheKey=ht,C.__webglTexture=tt[ht].texture}return V}function j(C,_,V){return Math.floor(Math.floor(C/V)/_)}function et(C,_,V,Z){const ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,V,Z,_.data);else{ht.sort((Ft,_t)=>Ft.start-_t.start);let ft=0;for(let Ft=1;Ft<ht.length;Ft++){const _t=ht[ft],mt=ht[Ft],kt=_t.start+_t.count,Gt=j(mt.start,_.width,4),qt=j(_t.start,_.width,4);mt.start<=kt+1&&Gt===qt&&j(mt.start+mt.count-1,_.width,4)===Gt?_t.count=Math.max(_t.count,mt.start+mt.count-_t.start):(++ft,ht[ft]=mt)}ht.length=ft+1;const nt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ft=0,_t=ht.length;Ft<_t;Ft++){const mt=ht[Ft],kt=Math.floor(mt.start/4),Gt=Math.ceil(mt.count/4),qt=kt%_.width,F=Math.floor(kt/_.width),gt=Gt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),e.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,qt,F,gt,it,V,Z,_.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ut(C,_,V){let Z=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=i.TEXTURE_3D);const tt=Nt(C,_),ht=_.source;e.bindTexture(Z,C.__webglTexture,i.TEXTURE0+V);const ft=n.get(ht);if(ht.version!==ft.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const it=te.getPrimaries(te.workingColorSpace),xt=_.colorSpace===Ti?null:te.getPrimaries(_.colorSpace),bt=_.colorSpace===Ti||it===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let st=p(_.image,!1,s.maxTextureSize);st=$e(_,st);const pt=a.convert(_.format,_.colorSpace),Ft=a.convert(_.type);let _t=M(_.internalFormat,pt,Ft,_.normalized,_.colorSpace,_.isVideoTexture);Dt(Z,_);let mt;const kt=_.mipmaps,Gt=_.isVideoTexture!==!0,qt=ft.__version===void 0||tt===!0,F=ht.dataReady,gt=S(_,st);if(_.isDepthTexture)_t=y(_.format===Ji,_.type),qt&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,_t,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,_t,st.width,st.height,0,pt,Ft,null));else if(_.isDataTexture)if(kt.length>0){Gt&&qt&&e.texStorage2D(i.TEXTURE_2D,gt,_t,kt[0].width,kt[0].height);for(let it=0,xt=kt.length;it<xt;it++)mt=kt[it],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,mt.width,mt.height,pt,Ft,mt.data):e.texImage2D(i.TEXTURE_2D,it,_t,mt.width,mt.height,0,pt,Ft,mt.data);_.generateMipmaps=!1}else Gt?(qt&&e.texStorage2D(i.TEXTURE_2D,gt,_t,st.width,st.height),F&&et(_,st,pt,Ft)):e.texImage2D(i.TEXTURE_2D,0,_t,st.width,st.height,0,pt,Ft,st.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Gt&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,_t,kt[0].width,kt[0].height,st.depth);for(let it=0,xt=kt.length;it<xt;it++)if(mt=kt[it],_.format!==On)if(pt!==null)if(Gt){if(F)if(_.layerUpdates.size>0){const bt=qh(mt.width,mt.height,_.format,_.type);for(const rt of _.layerUpdates){const Ot=mt.data.subarray(rt*bt/mt.data.BYTES_PER_ELEMENT,(rt+1)*bt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,rt,mt.width,mt.height,1,pt,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,mt.width,mt.height,st.depth,pt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,_t,mt.width,mt.height,st.depth,0,mt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,mt.width,mt.height,st.depth,pt,Ft,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,_t,mt.width,mt.height,st.depth,0,pt,Ft,mt.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Gt&&qt&&e.texStorage2D(i.TEXTURE_2D,gt,_t,kt[0].width,kt[0].height);for(let it=0,xt=kt.length;it<xt;it++)mt=kt[it],_.format!==On?pt!==null?Gt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,_t,mt.width,mt.height,0,mt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,mt.width,mt.height,pt,Ft,mt.data):e.texImage2D(i.TEXTURE_2D,it,_t,mt.width,mt.height,0,pt,Ft,mt.data)}else if(_.isDataArrayTexture)if(Gt){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,_t,st.width,st.height,st.depth),F)if(_.layerUpdates.size>0){const it=qh(st.width,st.height,_.format,_.type);for(const xt of _.layerUpdates){const bt=st.data.subarray(xt*it/st.data.BYTES_PER_ELEMENT,(xt+1)*it/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,st.width,st.height,1,pt,Ft,bt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,Ft,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,st.width,st.height,st.depth,0,pt,Ft,st.data);else if(_.isData3DTexture)Gt?(qt&&e.texStorage3D(i.TEXTURE_3D,gt,_t,st.width,st.height,st.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,Ft,st.data)):e.texImage3D(i.TEXTURE_3D,0,_t,st.width,st.height,st.depth,0,pt,Ft,st.data);else if(_.isFramebufferTexture){if(qt)if(Gt)e.texStorage2D(i.TEXTURE_2D,gt,_t,st.width,st.height);else{let it=st.width,xt=st.height;for(let bt=0;bt<gt;bt++)e.texImage2D(i.TEXTURE_2D,bt,_t,it,xt,0,pt,Ft,null),it>>=1,xt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),st.parentNode!==it){it.appendChild(st),f.add(_),it.onpaint=xt=>{const bt=xt.changedElements;for(const rt of f)bt.includes(rt.image)&&(rt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{const bt=i.RGBA,rt=i.RGBA,Ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,bt,rt,Ot,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Gt&&qt){const it=oe(kt[0]);e.texStorage2D(i.TEXTURE_2D,gt,_t,it.width,it.height)}for(let it=0,xt=kt.length;it<xt;it++)mt=kt[it],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,pt,Ft,mt):e.texImage2D(i.TEXTURE_2D,it,_t,pt,Ft,mt);_.generateMipmaps=!1}else if(Gt){if(qt){const it=oe(st);e.texStorage2D(i.TEXTURE_2D,gt,_t,it.width,it.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Ft,st)}else e.texImage2D(i.TEXTURE_2D,0,_t,pt,Ft,st);g(_)&&w(Z),ft.__version=ht.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function zt(C,_,V){if(_.image.length!==6)return;const Z=Nt(C,_),tt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const ht=n.get(tt);if(tt.version!==ht.__version||Z===!0){e.activeTexture(i.TEXTURE0+V);const ft=te.getPrimaries(te.workingColorSpace),nt=_.colorSpace===Ti?null:te.getPrimaries(_.colorSpace),st=_.colorSpace===Ti||ft===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const pt=_.isCompressedTexture||_.image[0].isCompressedTexture,Ft=_.image[0]&&_.image[0].isDataTexture,_t=[];for(let rt=0;rt<6;rt++)!pt&&!Ft?_t[rt]=p(_.image[rt],!0,s.maxCubemapSize):_t[rt]=Ft?_.image[rt].image:_.image[rt],_t[rt]=$e(_,_t[rt]);const mt=_t[0],kt=a.convert(_.format,_.colorSpace),Gt=a.convert(_.type),qt=M(_.internalFormat,kt,Gt,_.normalized,_.colorSpace),F=_.isVideoTexture!==!0,gt=ht.__version===void 0||Z===!0,it=tt.dataReady;let xt=S(_,mt);Dt(i.TEXTURE_CUBE_MAP,_);let bt;if(pt){F&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,qt,mt.width,mt.height);for(let rt=0;rt<6;rt++){bt=_t[rt].mipmaps;for(let Ot=0;Ot<bt.length;Ot++){const It=bt[Ot];_.format!==On?kt!==null?F?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,0,0,It.width,It.height,kt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,qt,It.width,It.height,0,It.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,0,0,It.width,It.height,kt,Gt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,qt,It.width,It.height,0,kt,Gt,It.data)}}}else{if(bt=_.mipmaps,F&&gt){bt.length>0&&xt++;const rt=oe(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,qt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Ft){F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,_t[rt].width,_t[rt].height,kt,Gt,_t[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,qt,_t[rt].width,_t[rt].height,0,kt,Gt,_t[rt].data);for(let Ot=0;Ot<bt.length;Ot++){const xe=bt[Ot].image[rt].image;F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,0,0,xe.width,xe.height,kt,Gt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,qt,xe.width,xe.height,0,kt,Gt,xe.data)}}else{F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,kt,Gt,_t[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,qt,kt,Gt,_t[rt]);for(let Ot=0;Ot<bt.length;Ot++){const It=bt[Ot];F?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,0,0,kt,Gt,It.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,qt,kt,Gt,It.image[rt])}}}g(_)&&w(i.TEXTURE_CUBE_MAP),ht.__version=tt.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function dt(C,_,V,Z,tt,ht){const ft=a.convert(V.format,V.colorSpace),nt=a.convert(V.type),st=M(V.internalFormat,ft,nt,V.normalized,V.colorSpace),pt=n.get(_),Ft=n.get(V);if(Ft.__renderTarget=_,!pt.__hasExternalTextures){const _t=Math.max(1,_.width>>ht),mt=Math.max(1,_.height>>ht);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,st,_t,mt,_.depth,0,ft,nt,null):e.texImage2D(tt,ht,st,_t,mt,0,ft,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Ie(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,Ft.__webglTexture,0,Ce(_)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,Ft.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(C,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){const Z=_.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,ht=y(_.stencilBuffer,tt),ft=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(_),ht,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(_),ht,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ht,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,C)}else{const Z=_.textures;for(let tt=0;tt<Z.length;tt++){const ht=Z[tt],ft=a.convert(ht.format,ht.colorSpace),nt=a.convert(ht.type),st=M(ht.internalFormat,ft,nt,ht.normalized,ht.colorSpace);Ie(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(_),st,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(_),st,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,st,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(C,_,V){const Z=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=n.get(_.depthTexture);if(tt.__renderTarget=_,(!tt.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,_.depthTexture.addEventListener("dispose",R)),tt.__webglTexture===void 0){tt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,_.depthTexture);const pt=a.convert(_.depthTexture.format),Ft=a.convert(_.depthTexture.type);let _t;_.depthTexture.format===ui?_t=i.DEPTH_COMPONENT24:_.depthTexture.format===Ji&&(_t=i.DEPTH24_STENCIL8);for(let mt=0;mt<6;mt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,_t,_.width,_.height,0,pt,Ft,null)}}else G(_.depthTexture,0);const ht=tt.__webglTexture,ft=Ce(_),nt=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,st=_.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ui)Ie(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,nt,ht,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,st,nt,ht,0);else if(_.depthTexture.format===Ji)Ie(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,nt,ht,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,st,nt,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(C){const _=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){const tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=Z}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(V)for(let Z=0;Z<6;Z++)ye(_.__webglFramebuffer[Z],C,Z);else{const Z=C.texture.mipmaps;Z&&Z.length>0?ye(_.__webglFramebuffer[0],C,0):ye(_.__webglFramebuffer,C,0)}else if(V){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=i.createRenderbuffer(),Ht(_.__webglDepthbuffer[Z],C,!1);else{const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=_.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}}else{const Z=C.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ht(_.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ht)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(C,_,V){const Z=n.get(C);_!==void 0&&dt(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Xt(C)}function se(C){const _=C.texture,V=n.get(C),Z=n.get(_);C.addEventListener("dispose",v);const tt=C.textures,ht=C.isWebGLCubeRenderTarget===!0,ft=tt.length>1;if(ft||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=_.version,r.memory.textures++),ht){V.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[nt]=[];for(let st=0;st<_.mipmaps.length;st++)V.__webglFramebuffer[nt][st]=i.createFramebuffer()}else V.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let nt=0;nt<_.mipmaps.length;nt++)V.__webglFramebuffer[nt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ft)for(let nt=0,st=tt.length;nt<st;nt++){const pt=n.get(tt[nt]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Ie(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let nt=0;nt<tt.length;nt++){const st=tt[nt];V.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[nt]);const pt=a.convert(st.format,st.colorSpace),Ft=a.convert(st.type),_t=M(st.internalFormat,pt,Ft,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),mt=Ce(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,_t,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,V.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,_);for(let nt=0;nt<6;nt++)if(_.mipmaps&&_.mipmaps.length>0)for(let st=0;st<_.mipmaps.length;st++)dt(V.__webglFramebuffer[nt][st],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else dt(V.__webglFramebuffer[nt],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(_)&&w(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let nt=0,st=tt.length;nt<st;nt++){const pt=tt[nt],Ft=n.get(pt);let _t=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Ft.__webglTexture),Dt(_t,pt),dt(V.__webglFramebuffer,C,pt,i.COLOR_ATTACHMENT0+nt,_t,0),g(pt)&&w(_t)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,Z.__webglTexture),Dt(nt,_),_.mipmaps&&_.mipmaps.length>0)for(let st=0;st<_.mipmaps.length;st++)dt(V.__webglFramebuffer[st],C,_,i.COLOR_ATTACHMENT0,nt,st);else dt(V.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,nt,0);g(_)&&w(nt),e.unbindTexture()}C.depthBuffer&&Xt(C)}function Qt(C){const _=C.textures;for(let V=0,Z=_.length;V<Z;V++){const tt=_[V];if(g(tt)){const ht=A(C),ft=n.get(tt).__webglTexture;e.bindTexture(ht,ft),w(ht),e.unbindTexture()}}}const Ee=[],Ve=[];function dn(C){if(C.samples>0){if(Ie(C)===!1){const _=C.textures,V=C.width,Z=C.height;let tt=i.COLOR_BUFFER_BIT;const ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(C),nt=_.length>1;if(nt)for(let pt=0;pt<_.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer);const st=C.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let pt=0;pt<_.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[pt]);const Ft=n.get(_[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,tt,i.NEAREST),l===!0&&(Ee.length=0,Ve.length=0,Ee.push(i.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(Ee.push(ht),Ve.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let pt=0;pt<_.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[pt]);const Ft=n.get(_[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ce(C){return Math.min(s.maxSamples,C.samples)}function Ie(C){const _=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function k(C){const _=r.render.frame;u.get(C)!==_&&(u.set(C,_),C.update())}function $e(C,_){const V=C.colorSpace,Z=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Fr&&V!==Ti&&(te.getTransfer(V)===ce?(Z!==On||tt!==mn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",V)),_}function oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=U,this.getTextureUnits=D,this.setTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=jt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Ie,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function __(i,t){function e(n,s=Ti){let a;const r=te.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cd)return i.BYTE;if(n===hd)return i.SHORT;if(n===wa)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===fd)return i.ALPHA;if(n===pd)return i.RGB;if(n===On)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===as)return i.RG;if(n===vc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Tr||n===Ar||n===Rr||n===Cr)if(r===ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Tr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Tr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ol)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===Ur||n===gl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ul||n===dl)return r===ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===fl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return a.COMPRESSED_R11_EAC;if(n===ml)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return a.COMPRESSED_RG11_EAC;if(n===gl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===vl||n===_l||n===Ml||n===yl||n===Sl||n===bl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===xl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return r===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Il)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ll)return r===ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Nl||n===Nr||n===Fl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ul)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ta?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`;class S_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new bd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new un({vertexShader:M_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b_ extends Ni{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",p=new S_,g={},w=e.getContextAttributes();let A=null,M=null;const y=[],S=[],R=new Ct;let v=null,b=null;const T=new yn;T.viewport=new Ae;const I=new yn;I.viewport=new Ae;const L=[T,I],U=new Cm;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=y[j];return et===void 0&&(et=new mo,y[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=y[j];return et===void 0&&(et=new mo,y[j]=et),et.getGripSpace()},this.getHand=function(j){let et=y[j];return et===void 0&&(et=new mo,y[j]=et),et.getHandSpace()};function Q(j){const et=S.indexOf(j.inputSource);if(et===-1)return;const ut=y[et];ut!==void 0&&(ut.update(j.inputSource,j.frame,c||r),ut.dispatchEvent({type:j.type,data:j.inputSource}))}function K(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",G);for(let j=0;j<y.length;j++){const et=S[j];et!==null&&(S[j]=null,y[j].disconnect(et))}D=null,z=null,p.reset();for(const j in g)delete g[j];if(t.setRenderTarget(A),d=null,h=null,f=null,s=null,M=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(R.width,R.height,!1),b!==null){const j=b.camera;j.fov=b.fov,j.zoom=b.zoom,j.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",K),s.addEventListener("inputsourceschange",G),w.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,zt=null,dt=null;w.depth&&(dt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=w.stencil?Ji:ui,zt=w.stencil?Ta:jn);const Ht={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Sn(h.textureWidth,h.textureHeight,{format:On,type:mn,depthTexture:new Ca(h.textureWidth,h.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ut={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Sn(d.framebufferWidth,d.framebufferHeight,{format:On,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(j){for(let et=0;et<j.removed.length;et++){const ut=j.removed[et],zt=S.indexOf(ut);zt>=0&&(S[zt]=null,y[zt].disconnect(ut))}for(let et=0;et<j.added.length;et++){const ut=j.added[et];let zt=S.indexOf(ut);if(zt===-1){for(let Ht=0;Ht<y.length;Ht++)if(Ht>=S.length){S.push(ut),zt=Ht;break}else if(S[Ht]===null){S[Ht]=ut,zt=Ht;break}if(zt===-1)break}const dt=y[zt];dt&&dt.connect(ut)}}const B=new O,X=new O;function H(j,et,ut){B.setFromMatrixPosition(et.matrixWorld),X.setFromMatrixPosition(ut.matrixWorld);const zt=B.distanceTo(X),dt=et.projectionMatrix.elements,Ht=ut.projectionMatrix.elements,ye=dt[14]/(dt[10]-1),Xt=dt[14]/(dt[10]+1),jt=(dt[9]+1)/dt[5],se=(dt[9]-1)/dt[5],Qt=(dt[8]-1)/dt[0],Ee=(Ht[8]+1)/Ht[0],Ve=ye*Qt,dn=ye*Ee,Ce=zt/(-Qt+Ee),Ie=Ce*-Qt;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ie),j.translateZ(Ce),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),dt[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const k=ye+Ce,$e=Xt+Ce,oe=Ve-Ie,C=dn+(zt-Ie),_=jt*Xt/$e*k,V=se*Xt/$e*k;j.projectionMatrix.makePerspective(oe,C,_,V,k,$e),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ot(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let et=j.near,ut=j.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),U.near=I.near=T.near=et,U.far=I.far=T.far=ut,(D!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,z=U.far),U.layers.mask=j.layers.mask|6,T.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;const zt=j.parent,dt=U.cameras;ot(U,zt);for(let Ht=0;Ht<dt.length;Ht++)ot(dt[Ht],zt);dt.length===2?H(U,T,I):U.projectionMatrix.copy(T.projectionMatrix),b===null&&j.isPerspectiveCamera&&(b={camera:j,fov:j.fov,zoom:j.zoom}),ct(j,U,zt)};function ct(j,et,ut){ut===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(ut.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ra*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(j){return g[j]};let Lt=null;function Dt(j,et){if(u=et.getViewerPose(c||r),m=et,u!==null){const ut=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let zt=!1;ut.length!==U.cameras.length&&(U.cameras.length=0,zt=!0);for(let Xt=0;Xt<ut.length;Xt++){const jt=ut[Xt];let se=null;if(d!==null)se=d.getViewport(jt);else{const Ee=f.getViewSubImage(h,jt);se=Ee.viewport,Xt===0&&(t.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(M))}let Qt=L[Xt];Qt===void 0&&(Qt=new yn,Qt.layers.enable(Xt),Qt.viewport=new Ae,L[Xt]=Qt),Qt.matrix.fromArray(jt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(jt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(se.x,se.y,se.width,se.height),Xt===0&&(U.matrix.copy(Qt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),zt===!0&&U.cameras.push(Qt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const Xt=f.getDepthInformation(ut[0]);Xt&&Xt.isValid&&Xt.texture&&p.init(Xt,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Xt=0;Xt<ut.length;Xt++){const jt=ut[Xt].camera;if(jt){let se=g[jt];se||(se=new bd,g[jt]=se);const Qt=f.getCameraImage(jt);se.sourceTexture=Qt}}}}for(let ut=0;ut<y.length;ut++){const zt=S[ut],dt=y[ut];zt!==null&&dt!==void 0&&dt.update(zt,et,c||r)}Lt&&Lt(j,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}const Nt=new Ad;Nt.setAnimationLoop(Dt),this.setAnimationLoop=function(j){Lt=j},this.dispose=function(){}}}const E_=new ue,Ud=new Wt;Ud.set(-1,0,0,0,1,0,0,0,1);function w_(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ed(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,A,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(p,g):g.isMeshLambertMaterial?(a(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(p,g),f(p,g)):g.isMeshPhongMaterial?(a(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(p,g),h(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(a(p,g),m(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),x(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,w,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===gn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===gn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const w=t.get(g),A=w.envMap,M=w.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ud),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=A*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const w=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T_(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const S=y.program;n.uniformBlockBinding(M,S)}function c(M,y){let S=s[M.id];S===void 0&&(p(M),S=u(M),s[M.id]=S,M.addEventListener("dispose",w));const R=y.program;n.updateUBOMapping(M,R);const v=t.render.frame;a[M.id]!==v&&(h(M),a[M.id]=v)}function u(M){const y=f();M.__bindingPointIndex=y;const S=i.createBuffer(),R=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function f(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const y=s[M.id],S=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,b=S.length;v<b;v++){const T=S[v];if(Array.isArray(T))for(let I=0,L=T.length;I<L;I++)d(T[I],v,I,R);else d(T,v,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,S,R){if(x(M,y,S,R)===!0){const v=M.__offset,b=M.value;if(Array.isArray(b)){let T=0;for(let I=0;I<b.length;I++){const L=b[I],U=g(L);m(L,M.__data,T),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(T+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(b,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,M.__data)}}function m(M,y,S){typeof M=="number"||typeof M=="boolean"?y[0]=M:M.isMatrix3?(y[0]=M.elements[0],y[1]=M.elements[1],y[2]=M.elements[2],y[3]=0,y[4]=M.elements[3],y[5]=M.elements[4],y[6]=M.elements[5],y[7]=0,y[8]=M.elements[6],y[9]=M.elements[7],y[10]=M.elements[8],y[11]=0):ArrayBuffer.isView(M)?y.set(new M.constructor(M.buffer,M.byteOffset,y.length)):M.toArray(y,S)}function x(M,y,S,R){const v=M.value,b=y+"_"+S;if(R[b]===void 0)return typeof v=="number"||typeof v=="boolean"?R[b]=v:ArrayBuffer.isView(v)?R[b]=v.slice():R[b]=v.clone(),!0;{const T=R[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return R[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(M){const y=M.uniforms;let S=0;const R=16;for(let b=0,T=y.length;b<T;b++){const I=Array.isArray(y[b])?y[b]:[y[b]];for(let L=0,U=I.length;L<U;L++){const D=I[L],z=Array.isArray(D.value)?D.value:[D.value];for(let Q=0,K=z.length;Q<K;Q++){const G=z[Q],B=g(G),X=S%R,H=X%B.boundary,ot=X+H;S+=H,ot!==0&&R-ot<B.storage&&(S+=R-ot),D.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=B.storage}}}const v=S%R;return v>0&&(S+=R-v),M.__size=S,M.__cache={},this}function g(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",M),y}function w(M){const y=M.target;y.removeEventListener("dispose",w);const S=r.indexOf(y.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function A(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:l,update:c,dispose:A}}const A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vn=null;function R_(){return Vn===null&&(Vn=new Md(A_,16,16,as,Bn),Vn.name="DFG_LUT",Vn.minFilter=Qe,Vn.magFilter=Qe,Vn.wrapS=ai,Vn.wrapT=ai,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}class C_{constructor(t={}){const{canvas:e=Tp(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=mn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const x=d,p=new Set([_c,vc,xc]),g=new Set([mn,jn,wa,Ta,pc,mc]),w=new Uint32Array(4),A=new Int32Array(4),M=new O;let y=null,S=null;const R=[],v=[];let b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let I=!1,L=null,U=null,D=null,z=null;this._outputColorSpace=cn;let Q=0,K=0,G=null,B=-1,X=null;const H=new Ae,ot=new Ae;let ct=null;const Lt=new Yt(0);let Dt=0,Nt=e.width,j=e.height,et=1,ut=null,zt=null;const dt=new Ae(0,0,Nt,j),Ht=new Ae(0,0,Nt,j);let ye=!1;const Xt=new Tc;let jt=!1,se=!1;const Qt=new ue,Ee=new O,Ve=new Ae,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ce=!1;function Ie(){return G===null?et:1}let k=n;function $e(E,N){return e.getContext(E,N)}let oe,C,_,V,Z,tt,ht,ft,nt,st,pt,Ft,_t,mt,kt,Gt,qt,F,gt,it,xt,bt,rt;try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${uc}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Ln,!1),k===null){const N="webgl2";if(k=$e(N,E),k===null)throw $e(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(E){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ln,!1),ne("WebGLRenderer: "+E.message),E}function Ot(){oe=new Rx(k),oe.init(),xt=new __(k,oe),C=new vx(k,oe,t,xt),_=new x_(k,oe),C.reversedDepthBuffer&&h&&_.buffers.depth.setReversed(!0),U=k.createFramebuffer(),D=k.createFramebuffer(),z=k.createFramebuffer(),V=new Lx(k),Z=new i_,tt=new v_(k,oe,_,Z,C,xt,V),ht=new Ax(T),ft=new Im(k),bt=new gx(k,ft),nt=new Cx(k,ft,V,bt),st=new Ix(k,nt,ft,bt,V),F=new Dx(k,C,tt),kt=new _x(Z),pt=new n_(T,ht,oe,C,bt,kt),Ft=new w_(T,Z),_t=new a_,mt=new u_(oe),qt=new mx(T,ht,_,st,m,l),Gt=new g_(T,st,C),rt=new T_(k,V,C,_),gt=new xx(k,oe,V),it=new Px(k,oe,V),V.programs=pt.programs,T.capabilities=C,T.extensions=oe,T.properties=Z,T.renderLists=_t,T.shadowMap=Gt,T.state=_,T.info=V}x!==mn&&(b=new Nx(x,e.width,e.height,o,s,a));const It=new b_(T,k);this.xr=It,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(Nt,j,!1))},this.getSize=function(E){return E.set(Nt,j)},this.setSize=function(E,N,J=!0){if(It.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=E,j=N,e.width=Math.floor(E*et),e.height=Math.floor(N*et),J===!0&&(e.style.width=E+"px",e.style.height=N+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(Nt*et,j*et).floor()},this.setDrawingBufferSize=function(E,N,J){Nt=E,j=N,et=J,e.width=Math.floor(E*J),e.height=Math.floor(N*J),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(x===mn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(H)},this.getViewport=function(E){return E.copy(dt)},this.setViewport=function(E,N,J,q){E.isVector4?dt.set(E.x,E.y,E.z,E.w):dt.set(E,N,J,q),_.viewport(H.copy(dt).multiplyScalar(et).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,N,J,q){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,N,J,q),_.scissor(ot.copy(Ht).multiplyScalar(et).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(E){_.setScissorTest(ye=E)},this.setOpaqueSort=function(E){ut=E},this.setTransparentSort=function(E){zt=E},this.getClearColor=function(E){return E.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,J=!0){let q=0;if(E){let Y=!1;if(G!==null){const St=G.texture.format;Y=p.has(St)}if(Y){const St=G.texture.type,Tt=g.has(St),yt=qt.getClearColor(),At=qt.getClearAlpha(),Ut=yt.r,$t=yt.g,Jt=yt.b;Tt?(w[0]=Ut,w[1]=$t,w[2]=Jt,w[3]=At,k.clearBufferuiv(k.COLOR,0,w)):(A[0]=Ut,A[1]=$t,A[2]=Jt,A[3]=At,k.clearBufferiv(k.COLOR,0,A))}else q|=k.COLOR_BUFFER_BIT}N&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ln,!1),qt.dispose(),_t.dispose(),mt.dispose(),Z.dispose(),ht.dispose(),st.dispose(),bt.dispose(),rt.dispose(),pt.dispose(),It.dispose(),It.removeEventListener("sessionstart",ih),It.removeEventListener("sessionend",sh),ki.stop()};function xe(E){E.preventDefault(),Mh("WebGLRenderer: Context Lost."),I=!0}function ae(){Mh("WebGLRenderer: Context Restored."),I=!1;const E=V.autoReset,N=Gt.enabled,J=Gt.autoUpdate,q=Gt.needsUpdate,Y=Gt.type;Ot(),V.autoReset=E,Gt.enabled=N,Gt.autoUpdate=J,Gt.needsUpdate=q,Gt.type=Y}function Ln(E){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function zn(E){const N=E.target;N.removeEventListener("dispose",zn),Nf(N)}function Nf(E){Ff(E),Z.remove(E)}function Ff(E){const N=Z.get(E).programs;N!==void 0&&(N.forEach(function(J){pt.releaseProgram(J)}),E.isShaderMaterial&&pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,J,q,Y,St){N===null&&(N=dn);const Tt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=Bf(E,N,J,q,Y);_.setMaterial(q,Tt);let At=J.index,Ut=1;if(q.wireframe===!0){if(At=nt.getWireframeAttribute(J),At===void 0)return;Ut=2}const $t=J.drawRange,Jt=J.attributes.position;let Rt=$t.start*Ut,re=($t.start+$t.count)*Ut;St!==null&&(Rt=Math.max(Rt,St.start*Ut),re=Math.min(re,(St.start+St.count)*Ut)),At!==null?(Rt=Math.max(Rt,0),re=Math.min(re,At.count)):Jt!=null&&(Rt=Math.max(Rt,0),re=Math.min(re,Jt.count));const Ue=re-Rt;if(Ue<0||Ue===1/0)return;bt.setup(Y,q,yt,J,At);let Se,me=gt;if(At!==null&&(Se=ft.get(At),me=it,me.setIndex(Se)),Y.isMesh)q.wireframe===!0?(_.setLineWidth(q.wireframeLinewidth*Ie()),me.setMode(k.LINES)):me.setMode(k.TRIANGLES);else if(Y.isLine){let Ze=q.linewidth;Ze===void 0&&(Ze=1),_.setLineWidth(Ze*Ie()),Y.isLineSegments?me.setMode(k.LINES):Y.isLineLoop?me.setMode(k.LINE_LOOP):me.setMode(k.LINE_STRIP)}else Y.isPoints?me.setMode(k.POINTS):Y.isSprite&&me.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ze=Y._multiDrawStarts,wt=Y._multiDrawCounts,sn=Y._multiDrawCount,ee=At?ft.get(At).bytesPerElement:1,wn=Z.get(q).currentProgram.getUniforms();for(let Gn=0;Gn<sn;Gn++)wn.setValue(k,"_gl_DrawID",Gn),me.render(Ze[Gn]/ee,wt[Gn])}else if(Y.isInstancedMesh)me.renderInstances(Rt,Ue,Y.count);else if(J.isInstancedBufferGeometry){const Ze=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,wt=Math.min(J.instanceCount,Ze);me.renderInstances(Rt,Ue,wt)}else me.render(Rt,Ue)};function nh(E,N,J,q){L!==null&&E.isNodeMaterial&&L.setObject(q,E),jt===!0&&kt.setState(E,J,!1),E.transparent===!0&&E.side===An&&E.forceSinglePass===!1?(E.side=gn,E.needsUpdate=!0,Ha(E,N,q),E.side=is,E.needsUpdate=!0,Ha(E,N,q),E.side=An):Ha(E,N,q)}this.compile=function(E,N,J=null){J===null&&(J=E),L!==null&&L.renderStart(E,N,J),S=mt.get(J),S.init(N),v.push(S),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),E!==J&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),se=this.localClippingEnabled,jt=kt.init(this.clippingPlanes,se),jt===!0&&kt.setGlobalState(this.clippingPlanes,N),L!==null&&Gt.render(S.state.shadowsArray,J,N);const q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const St=Y.material;if(St)if(Array.isArray(St))for(let Tt=0;Tt<St.length;Tt++){const yt=St[Tt];nh(yt,J,N,Y),q.add(yt)}else nh(St,J,N,Y),q.add(St)}),S=v.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(E,N,J=null){const q=this.compile(E,N,J);return new Promise(Y=>{function St(){if(q.forEach(function(Tt){const At=Z.get(Tt).currentProgram;(At===void 0||At.isReady())&&q.delete(Tt)}),q.size===0){Y(E);return}setTimeout(St,10)}oe.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let io=null;function kf(E){io&&io(E)}function ih(){ki.stop()}function sh(){ki.start()}const ki=new Ad;ki.setAnimationLoop(kf),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(E){io=E,It.setAnimationLoop(E),E===null?ki.stop():ki.start()},It.addEventListener("sessionstart",ih),It.addEventListener("sessionend",sh),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(E,N);const J=It.enabled===!0&&It.isPresenting===!0,q=b!==null&&(G===null||J)&&b.begin(T,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(N),N=It.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,N,G),S=mt.get(E,v.length),S.init(N),S.state.textureUnits=tt.getTextureUnits(),v.push(S),Qt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Xt.setFromProjectionMatrix(Qt,Yn,N.reversedDepth),se=this.localClippingEnabled,jt=kt.init(this.clippingPlanes,se),y=_t.get(E,R.length),y.init(),R.push(y),It.enabled===!0&&It.isPresenting===!0){const Tt=T.xr.getDepthSensingMesh();Tt!==null&&so(Tt,N,-1/0,T.sortObjects)}so(E,N,0,T.sortObjects),y.finish(),L!==null&&L.updateLights(S.state.lightsArray),T.sortObjects===!0&&y.sort(ut,zt),Ce=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,Ce&&qt.addToRenderList(y,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),jt===!0&&kt.beginShadows();const Y=S.state.shadowsArray;if(Gt.render(Y,E,N),jt===!0&&kt.endShadows(),(q&&b.hasRenderPass())===!1){const Tt=y.opaque,yt=y.transmissive;if(S.setupLights(),N.isArrayCamera){const At=N.cameras;if(yt.length>0)for(let Ut=0,$t=At.length;Ut<$t;Ut++){const Jt=At[Ut];rh(Tt,yt,E,Jt)}Ce&&qt.render(E);for(let Ut=0,$t=At.length;Ut<$t;Ut++){const Jt=At[Ut];ah(y,E,Jt,Jt.viewport)}}else yt.length>0&&rh(Tt,yt,E,N),Ce&&qt.render(E),ah(y,E,N)}G!==null&&K===0&&(tt.updateMultisampleRenderTarget(G),tt.updateRenderTargetMipmap(G)),q&&b.end(T),E.isScene===!0&&E.onAfterRender(T,E,N),bt.resetDefaultState(),B=-1,X=null,v.pop(),v.length>0?(S=v[v.length-1],tt.setTextureUnits(S.state.textureUnits),jt===!0&&kt.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,R.pop(),R.length>0?y=R[R.length-1]:y=null,L!==null&&L.renderEnd()};function so(E,N,J,q){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLightProbeGrid)S.pushLightProbeGrid(E);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(Xt)){q&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Qt);const Tt=st.update(E),yt=E.material;yt.visible&&y.push(E,Tt,yt,J,Ve.z,null,N)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(Xt))){const Tt=st.update(E),yt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ve.copy(Tt.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(Qt)),Array.isArray(yt)){const At=Tt.groups;for(let Ut=0,$t=At.length;Ut<$t;Ut++){const Jt=At[Ut],Rt=yt[Jt.materialIndex];Rt&&Rt.visible&&y.push(E,Tt,Rt,J,Ve.z,Jt,N)}}else yt.visible&&y.push(E,Tt,yt,J,Ve.z,null,N)}}const St=E.children;for(let Tt=0,yt=St.length;Tt<yt;Tt++)so(St[Tt],N,J,q)}function ah(E,N,J,q){const{opaque:Y,transmissive:St,transparent:Tt}=E;S.setupLightsView(J),jt===!0&&kt.setGlobalState(T.clippingPlanes,J),q&&_.viewport(H.copy(q)),Y.length>0&&Ga(Y,N,J),St.length>0&&Ga(St,N,J),Tt.length>0&&Ga(Tt,N,J),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function rh(E,N,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){const Rt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Sn(1,1,{generateMipmaps:!0,type:Rt?Bn:mn,minFilter:Ki,samples:Math.max(4,C.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}const St=S.state.transmissionRenderTarget[q.id],Tt=q.viewport||H;St.setSize(Tt.z*T.transmissionResolutionScale,Tt.w*T.transmissionResolutionScale);const yt=T.getRenderTarget(),At=T.getActiveCubeFace(),Ut=T.getActiveMipmapLevel();T.setRenderTarget(St),T.getClearColor(Lt),Dt=T.getClearAlpha(),Dt<1&&T.setClearColor(16777215,.5),T.clear(),Ce&&qt.render(J);const $t=T.toneMapping;T.toneMapping=Zn;const Jt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),jt===!0&&kt.setGlobalState(T.clippingPlanes,q),Ga(E,J,q),tt.updateMultisampleRenderTarget(St),tt.updateRenderTargetMipmap(St),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let re=0,Ue=N.length;re<Ue;re++){const Se=N[re],{object:me,geometry:Ze,material:wt,group:sn}=Se;if(wt.side===An&&me.layers.test(q.layers)){const ee=wt.side;wt.side=gn,wt.needsUpdate=!0,oh(me,J,q,Ze,wt,sn),wt.side=ee,wt.needsUpdate=!0,Rt=!0}}Rt===!0&&(tt.updateMultisampleRenderTarget(St),tt.updateRenderTargetMipmap(St))}T.setRenderTarget(yt,At,Ut),T.setClearColor(Lt,Dt),Jt!==void 0&&(q.viewport=Jt),T.toneMapping=$t}function Ga(E,N,J){const q=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,St=E.length;Y<St;Y++){const Tt=E[Y],{object:yt,geometry:At,group:Ut}=Tt;let $t=Tt.material;$t.allowOverride===!0&&q!==null&&($t=q),yt.layers.test(J.layers)&&oh(yt,N,J,At,$t,Ut)}}function oh(E,N,J,q,Y,St){L!==null&&Y.isNodeMaterial&&L.setObject(E,Y),E.onBeforeRender(T,N,J,q,Y,St),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(T,N,J,q,E,St),Y.transparent===!0&&Y.side===An&&Y.forceSinglePass===!1?(Y.side=gn,Y.needsUpdate=!0,T.renderBufferDirect(J,N,q,Y,E,St),Y.side=is,Y.needsUpdate=!0,T.renderBufferDirect(J,N,q,Y,E,St),Y.side=An):T.renderBufferDirect(J,N,q,Y,E,St),E.onAfterRender(T,N,J,q,Y,St)}function Ha(E,N,J){N.isScene!==!0&&(N=dn);const q=Z.get(E),Y=S.state.lights,St=S.state.shadowsArray,Tt=Y.state.version,yt=pt.getParameters(E,Y.state,St,N,J,S.state.lightProbeGridArray),At=pt.getProgramCacheKey(yt);let Ut=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,q.fog=N.fog;const $t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=ht.get(E.envMap||q.environment,$t),q.envMapRotation=q.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",zn),Ut=new Map,q.programs=Ut);let Jt=Ut.get(At);if(Jt!==void 0){if(q.currentProgram===Jt&&q.lightsStateVersion===Tt)return ch(E,yt),Jt}else yt.uniforms=pt.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,J,yt),E.onBeforeCompile(yt,T),Jt=pt.acquireProgram(yt,At),Ut.set(At,Jt),q.uniforms=yt.uniforms;const Rt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Rt.clippingPlanes=kt.uniform),ch(E,yt),q.needsLights=Gf(E),q.lightsStateVersion=Tt,q.needsLights&&(Rt.ambientLightColor.value=Y.state.ambient,Rt.lightProbe.value=Y.state.probe,Rt.sunLights.value=Y.state.sun,Rt.sunLightShadows.value=Y.state.sunShadow,Rt.directionalLights.value=Y.state.directional,Rt.directionalLightShadows.value=Y.state.directionalShadow,Rt.spotLights.value=Y.state.spot,Rt.spotLightShadows.value=Y.state.spotShadow,Rt.rectAreaLights.value=Y.state.rectArea,Rt.ltc_1.value=Y.state.rectAreaLTC1,Rt.ltc_2.value=Y.state.rectAreaLTC2,Rt.pointLights.value=Y.state.point,Rt.pointLightShadows.value=Y.state.pointShadow,Rt.hemisphereLights.value=Y.state.hemi,Rt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Rt.sunShadowCascade.value=Y.state.sunShadowCascade,Rt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Rt.spotLightMatrix.value=Y.state.spotLightMatrix,Rt.spotLightMap.value=Y.state.spotLightMap,Rt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=S.state.lightProbeGridArray.length>0,q.currentProgram=Jt,q.uniformsList=null,Jt}function lh(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=Pr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function ch(E,N){const J=Z.get(E);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function Of(E,N){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;M.setFromMatrixPosition(N.matrixWorld);for(let J=0,q=E.length;J<q;J++){const Y=E[J];if(Y.texture!==null&&Y.boundingBox.containsPoint(M))return Y}return null}function Bf(E,N,J,q,Y){N.isScene!==!0&&(N=dn),tt.resetTextureUnits();const St=N.fog,Tt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?N.environment:null,yt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:te.workingColorSpace,At=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ut=ht.get(q.envMap||Tt,At),$t=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Jt=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Rt=!!J.morphAttributes.position,re=!!J.morphAttributes.normal,Ue=!!J.morphAttributes.color;let Se=Zn;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Se=T.toneMapping);const me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ze=me!==void 0?me.length:0,wt=Z.get(q),sn=S.state.lights;if(jt===!0&&(se===!0||E!==X)){const ve=E===X&&q.id===B;kt.setState(q,E,ve)}let ee=!1;q.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==sn.state.version||wt.outputColorSpace!==yt||Y.isBatchedMesh&&wt.batching===!1||!Y.isBatchedMesh&&wt.batching===!0||Y.isBatchedMesh&&wt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&wt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&wt.instancing===!1||!Y.isInstancedMesh&&wt.instancing===!0||Y.isSkinnedMesh&&wt.skinning===!1||!Y.isSkinnedMesh&&wt.skinning===!0||Y.isInstancedMesh&&wt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&wt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&wt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&wt.instancingMorph===!1&&Y.morphTexture!==null||wt.envMap!==Ut||q.fog===!0&&wt.fog!==St||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==kt.numPlanes||wt.numIntersection!==kt.numIntersection)||wt.vertexAlphas!==$t||wt.vertexTangents!==Jt||wt.morphTargets!==Rt||wt.morphNormals!==re||wt.morphColors!==Ue||wt.toneMapping!==Se||wt.morphTargetsCount!==Ze||!!wt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ee=!0):(ee=!0,wt.__version=q.version);let wn=wt.currentProgram;ee===!0&&(wn=Ha(q,N,Y),L&&q.isNodeMaterial&&L.onUpdateProgram(q,wn,wt));let Gn=!1,fi=!1,us=!1;const de=wn.getUniforms(),Le=wt.uniforms;if(_.useProgram(wn.program)&&(Gn=!0,fi=!0,us=!0),q.id!==B&&(B=q.id,fi=!0),wt.needsLights){const ve=Of(S.state.lightProbeGridArray,Y);wt.lightProbeGrid!==ve&&(wt.lightProbeGrid=ve,fi=!0)}if(Gn||X!==E){_.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),de.setValue(k,"projectionMatrix",E.projectionMatrix),de.setValue(k,"viewMatrix",E.matrixWorldInverse);const mi=de.map.cameraPosition;mi!==void 0&&mi.setValue(k,Ee.setFromMatrixPosition(E.matrixWorld)),C.logarithmicDepthBuffer&&de.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&de.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,fi=!0,us=!0)}if(wt.needsLights&&(sn.state.sunShadowMap.length>0&&de.setValue(k,"sunShadowMap",sn.state.sunShadowMap,tt),sn.state.directionalShadowMap.length>0&&de.setValue(k,"directionalShadowMap",sn.state.directionalShadowMap,tt),sn.state.spotShadowMap.length>0&&de.setValue(k,"spotShadowMap",sn.state.spotShadowMap,tt),sn.state.pointShadowMap.length>0&&de.setValue(k,"pointShadowMap",sn.state.pointShadowMap,tt)),Y.isSkinnedMesh){de.setOptional(k,Y,"bindMatrix"),de.setOptional(k,Y,"bindMatrixInverse");const ve=Y.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),de.setValue(k,"boneTexture",ve.boneTexture,tt))}Y.isBatchedMesh&&(de.setOptional(k,Y,"batchingTexture"),de.setValue(k,"batchingTexture",Y._matricesTexture,tt),de.setOptional(k,Y,"batchingIdTexture"),de.setValue(k,"batchingIdTexture",Y._indirectTexture,tt),de.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&de.setValue(k,"batchingColorTexture",Y._colorsTexture,tt));const pi=J.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&F.update(Y,J,wn),(fi||wt.receiveShadow!==Y.receiveShadow)&&(wt.receiveShadow=Y.receiveShadow,de.setValue(k,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&N.environment!==null&&(Le.envMapIntensity.value=N.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=R_()),fi){if(de.setValue(k,"toneMappingExposure",T.toneMappingExposure),wt.needsLights&&zf(Le,us),St&&q.fog===!0&&Ft.refreshFogUniforms(Le,St),Ft.refreshMaterialUniforms(Le,q,et,j,S.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.lightProbeGrid){const ve=wt.lightProbeGrid;Le.probesSH.value=ve.texture,Le.probesMin.value.copy(ve.boundingBox.min),Le.probesMax.value.copy(ve.boundingBox.max),Le.probesResolution.value.copy(ve.resolution)}Pr.upload(k,lh(wt),Le,tt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Pr.upload(k,lh(wt),Le,tt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&de.setValue(k,"center",Y.center),de.setValue(k,"modelViewMatrix",Y.modelViewMatrix),de.setValue(k,"normalMatrix",Y.normalMatrix),de.setValue(k,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const ve=q.uniformsGroups;for(let mi=0,ds=ve.length;mi<ds;mi++){const uh=ve[mi];rt.update(uh,wn),rt.bind(uh,wn)}}return wn}function zf(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Gf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,N,J){const q=Z.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Z.get(E.texture).__webglTexture=N,Z.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const J=Z.get(E);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,J=0){G=E,Q=N,K=J;let q=null,Y=!1,St=!1;if(E){const yt=Z.get(E);if(yt.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(k.FRAMEBUFFER,yt.__webglFramebuffer),H.copy(E.viewport),ot.copy(E.scissor),ct=E.scissorTest,_.viewport(H),_.scissor(ot),_.setScissorTest(ct),B=-1;return}else if(yt.__webglFramebuffer===void 0)tt.setupRenderTarget(E);else if(yt.__hasExternalTextures)tt.rebindTextures(E,Z.get(E.texture).__webglTexture,Z.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const $t=E.depthTexture;if(yt.__boundDepthTexture!==$t){if($t!==null&&Z.has($t)&&(E.width!==$t.image.width||E.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(E)}}const At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(St=!0);const Ut=Z.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?q=Ut[N][J]:q=Ut[N],Y=!0):E.samples>0&&tt.useMultisampledRTT(E)===!1?q=Z.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?q=Ut[J]:q=Ut,H.copy(E.viewport),ot.copy(E.scissor),ct=E.scissorTest}else H.copy(dt).multiplyScalar(et).floor(),ot.copy(Ht).multiplyScalar(et).floor(),ct=ye;if(J!==0&&(q=U),_.bindFramebuffer(k.FRAMEBUFFER,q)&&_.drawBuffers(E,q),_.viewport(H),_.scissor(ot),_.setScissorTest(ct),Y){const yt=Z.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,J)}else if(St){const yt=N;for(let At=0;At<E.textures.length;At++){const Ut=Z.get(E.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,Ut.__webglTexture,J,yt)}}else if(E!==null&&J!==0){const yt=Z.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,J)}B=-1};function hh(E){const N=Z.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=C.textureFormatReadable(E.format),N.__typeReadable=C.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,J,q,Y,St,Tt,yt=0){if(!(E&&E.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Z.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At){_.bindFramebuffer(k.FRAMEBUFFER,At);try{const Ut=E.textures[yt],$t=Ut.format,Jt=Ut.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);const Rt=hh(Ut);if(Rt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-q&&J>=0&&J<=E.height-Y&&k.readPixels(N,J,q,Y,xt.convert($t),xt.convert(Jt),St)}finally{const Ut=G!==null?Z.get(G).__webglFramebuffer:null;_.bindFramebuffer(k.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,N,J,q,Y,St,Tt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Z.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At)if(N>=0&&N<=E.width-q&&J>=0&&J<=E.height-Y){_.bindFramebuffer(k.FRAMEBUFFER,At);const Ut=E.textures[yt],$t=Ut.format,Jt=Ut.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);const Rt=hh(Ut);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,re),k.bufferData(k.PIXEL_PACK_BUFFER,St.byteLength,k.STREAM_READ),k.readPixels(N,J,q,Y,xt.convert($t),xt.convert(Jt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Ue=G!==null?Z.get(G).__webglFramebuffer:null;_.bindFramebuffer(k.FRAMEBUFFER,Ue);const Se=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ap(k,Se,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,re),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,St),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(re),k.deleteSync(Se),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,J=0){const q=Math.pow(2,-J),Y=Math.floor(E.image.width*q),St=Math.floor(E.image.height*q),Tt=N!==null?N.x:0,yt=N!==null?N.y:0;tt.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Tt,yt,Y,St),_.unbindTexture()},this.copyTextureToTexture=function(E,N,J=null,q=null,Y=0,St=0){let Tt,yt,At,Ut,$t,Jt,Rt,re,Ue;const Se=E.isCompressedTexture?E.mipmaps[St]:E.image;if(J!==null)Tt=J.max.x-J.min.x,yt=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Ut=J.min.x,$t=J.min.y,Jt=J.isBox3?J.min.z:0;else{const Le=Math.pow(2,-Y);Tt=Math.floor(Se.width*Le),yt=Math.floor(Se.height*Le),E.isDataArrayTexture?At=Se.depth:E.isData3DTexture?At=Math.floor(Se.depth*Le):At=1,Ut=0,$t=0,Jt=0}q!==null?(Rt=q.x,re=q.y,Ue=q.z):(Rt=0,re=0,Ue=0);const me=xt.convert(N.format),Ze=xt.convert(N.type);let wt;N.isData3DTexture?(tt.setTexture3D(N,0),wt=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(tt.setTexture2DArray(N,0),wt=k.TEXTURE_2D_ARRAY):(tt.setTexture2D(N,0),wt=k.TEXTURE_2D),_.activeTexture(k.TEXTURE0),_.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),_.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),_.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);const sn=_.getParameter(k.UNPACK_ROW_LENGTH),ee=_.getParameter(k.UNPACK_IMAGE_HEIGHT),wn=_.getParameter(k.UNPACK_SKIP_PIXELS),Gn=_.getParameter(k.UNPACK_SKIP_ROWS),fi=_.getParameter(k.UNPACK_SKIP_IMAGES);_.pixelStorei(k.UNPACK_ROW_LENGTH,Se.width),_.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Se.height),_.pixelStorei(k.UNPACK_SKIP_PIXELS,Ut),_.pixelStorei(k.UNPACK_SKIP_ROWS,$t),_.pixelStorei(k.UNPACK_SKIP_IMAGES,Jt);const us=E.isDataArrayTexture||E.isData3DTexture,de=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const Le=Z.get(E),pi=Z.get(N),ve=Z.get(Le.__renderTarget),mi=Z.get(pi.__renderTarget);_.bindFramebuffer(k.READ_FRAMEBUFFER,ve.__webglFramebuffer),_.bindFramebuffer(k.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let ds=0;ds<At;ds++)us&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Z.get(E).__webglTexture,Y,Jt+ds),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Z.get(N).__webglTexture,St,Ue+ds)),k.blitFramebuffer(Ut,$t,Tt,yt,Rt,re,Tt,yt,k.DEPTH_BUFFER_BIT,k.NEAREST);_.bindFramebuffer(k.READ_FRAMEBUFFER,null),_.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Z.has(E)){const Le=Z.get(E),pi=Z.get(N);_.bindFramebuffer(k.READ_FRAMEBUFFER,D),_.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let ve=0;ve<At;ve++)us?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.__webglTexture,Y,Jt+ve):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Le.__webglTexture,Y),de?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pi.__webglTexture,St,Ue+ve):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pi.__webglTexture,St),Y!==0?k.blitFramebuffer(Ut,$t,Tt,yt,Rt,re,Tt,yt,k.COLOR_BUFFER_BIT,k.NEAREST):de?k.copyTexSubImage3D(wt,St,Rt,re,Ue+ve,Ut,$t,Tt,yt):k.copyTexSubImage2D(wt,St,Rt,re,Ut,$t,Tt,yt);_.bindFramebuffer(k.READ_FRAMEBUFFER,null),_.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else de?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(wt,St,Rt,re,Ue,Tt,yt,At,me,Ze,Se.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(wt,St,Rt,re,Ue,Tt,yt,At,me,Se.data):k.texSubImage3D(wt,St,Rt,re,Ue,Tt,yt,At,me,Ze,Se):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,St,Rt,re,Tt,yt,me,Ze,Se.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,St,Rt,re,Se.width,Se.height,me,Se.data):k.texSubImage2D(k.TEXTURE_2D,St,Rt,re,Tt,yt,me,Ze,Se);_.pixelStorei(k.UNPACK_ROW_LENGTH,sn),_.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ee),_.pixelStorei(k.UNPACK_SKIP_PIXELS,wn),_.pixelStorei(k.UNPACK_SKIP_ROWS,Gn),_.pixelStorei(k.UNPACK_SKIP_IMAGES,fi),St===0&&N.generateMipmaps&&k.generateMipmap(wt),_.unbindTexture()},this.initRenderTarget=function(E){Z.get(E).__webglFramebuffer===void 0&&tt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?tt.setTextureCube(E,0):E.isData3DTexture?tt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?tt.setTexture2DArray(E,0):tt.setTexture2D(E,0),_.unbindTexture()},this.resetState=function(){Q=0,K=0,G=null,_.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}const P_="87分版 測尖速",L_={strength:1,speed:3.8,amplified:!0,directions:[0,1,2,3,4,5,6,7],avoidRepeat:!0,avoidAxis:!0,turnSpeed:10,interval:2.5,autonomous:!0,interactive:!0,petSpeed:1,view:0,audio:{hit:.08,snap:.22,reach:.09,cooldown:1,envelopeFrequency:1.3,priority:"bass"},clips:["long:6","long:8","long:1","long:13"],motionBoost:20,particleBoost:30,clipSizes:{"long:1":{object:25,motion:50},"long:2":{object:50,motion:50},"long:3":{object:50,motion:50},"long:4":{object:50,motion:50},"long:5":{object:50,motion:50},"long:6":{object:50,motion:50},"long:7":{object:50,motion:50},"long:8":{object:50,motion:50},"long:9":{object:50,motion:50},"long:10":{object:50,motion:50},"long:11":{object:50,motion:50},"long:12":{object:50,motion:50},"long:13":{object:50,motion:50},"short:1":{object:50,motion:50},"short:2":{object:50,motion:50},"short:3":{object:50,motion:50},"short:8":{object:50,motion:50},"short:11":{object:50,motion:50},"short:12":{object:50,motion:50}},originalFlow:{enabled:!0,idle:.22,sensitivity:1.5,musicGain:.85,attack:.02,release:.1,overlap:.2,accent:1,threshold:.2,cooldown:.15,roles:{"long:1":"flow","long:2":"accent","long:4":"accent","long:9":"accent","long:12":"accent","long:13":"accent","long:3":"flow","long:5":"flow","long:6":"flow","long:7":"flow","long:8":"flow","long:10":"flow","long:11":"flow"},weights:{"long:8":1.3,"long:11":1.3,"long:1":1,"long:2":1,"long:3":1,"long:4":1,"long:5":1,"long:6":1,"long:7":1,"long:9":1,"long:10":1,"long:12":1,"long:13":1},loudnessSize:{enabled:!0,small:0,medium:.65,large:2,mediumAt:.4,largeAt:.9,transition:.2},backgroundMotion:1,accentSeconds:null}},Nd={name:P_,settings:L_},D_="87分版 尖剌版",I_={strength:1,speed:3.8,amplified:!0,directions:[0,1,2,3,4,5,6,7],avoidRepeat:!0,avoidAxis:!0,turnSpeed:10,interval:2.5,autonomous:!0,interactive:!0,petSpeed:1,view:0,audio:{hit:.08,snap:.22,reach:.09,cooldown:1,envelopeFrequency:1.3,priority:"bass"},clips:["long:4","long:5","long:7","long:12"],motionBoost:20,particleBoost:30,clipSizes:{"long:1":{object:25,motion:50},"long:2":{object:50,motion:50},"long:3":{object:50,motion:50},"long:4":{object:50,motion:50},"long:5":{object:50,motion:50},"long:6":{object:50,motion:50},"long:7":{object:50,motion:50},"long:8":{object:50,motion:50},"long:9":{object:50,motion:50},"long:10":{object:50,motion:50},"long:11":{object:50,motion:50},"long:12":{object:50,motion:50},"long:13":{object:50,motion:50},"short:1":{object:50,motion:50},"short:2":{object:50,motion:50},"short:3":{object:50,motion:50},"short:8":{object:50,motion:50},"short:11":{object:50,motion:50},"short:12":{object:50,motion:50}},originalFlow:{enabled:!0,idle:.22,sensitivity:1.5,musicGain:.85,attack:.02,release:.1,overlap:.2,accent:1,threshold:.2,cooldown:.15,roles:{"long:1":"flow","long:2":"accent","long:4":"accent","long:9":"accent","long:12":"both","long:13":"both","long:3":"flow","long:5":"flow","long:6":"flow","long:7":"both","long:8":"flow","long:10":"flow","long:11":"flow"},weights:{"long:8":1.3,"long:11":1.3,"long:1":1,"long:2":1,"long:3":1,"long:4":1,"long:5":1,"long:6":1,"long:7":1,"long:9":1,"long:10":1,"long:12":1,"long:13":1},loudnessSize:{enabled:!0,small:0,medium:.65,large:2,mediumAt:.4,largeAt:.9,transition:.2},backgroundMotion:1,accentSeconds:null}},Vl={name:D_,settings:I_},zr=[{name:"Pulse",description:"A breath of energy. Expand, soften, return."},{name:"Squash",description:"Weight meets rhythm. Compress and spring back."},{name:"Stretch",description:"Follow the tension. Reach out and recoil."},{name:"Spike Burst",description:"A sharp release. Uneven tendrils break the silhouette."},{name:"Ripple",description:"Small movements. A current across the surface."},{name:"Twist",description:"Turn from within. A fluid, winding gesture."},{name:"Bloom",description:"Open into the moment. Soft lobes unfold."},{name:"Wave",description:"Pass the energy. A rolling wave moves through the body."},{name:"Impact",description:"Gather, strike, release. A moment of maximum energy."},{name:"Flow",description:"Move with the melody. A continuous, trailing gesture."},{name:"Coalesce",description:"Round lobes pull apart, share a liquid bridge, then gather into one body."},{name:"Splash",description:"Heavy drops stretch thin liquid bridges, scatter, then pull back into the body."},{name:"Surge",description:"Heavy liquid lobes open, draw narrow waists, and gather with a scatter of tiny droplets."}],U_=i=>i!=="Ripple";zr.filter(i=>U_(i.name));const ji=Math.PI*2,Li=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),yi=(i,t,e)=>Math.exp(-Math.pow(Math.atan2(Math.sin(i-t),Math.cos(i-t))/e,2));function mu(i){if(i<=0||i>=1)return 0;if(i<.16)return Math.sin(i/.16*Math.PI/2);const t=(i-.16)/.84;return Math.pow(1-t,1.4)*Math.cos(t*Math.PI*.68)}function Fd(i){if(i<=0||i>=1)return 0;if(i<.18)return Math.sin(i/.18*Math.PI/2);if(i<.4)return 1;const t=(i-.4)/.6;return 1-t*t*(3-2*t)}function kd(i,t,e,n=0){const s=Fd(i)*Li(t),a=[],r=[];if(s<=0)return{arms:a,drops:r};for(let c=0;c<2;c++){const u=e+(c===0?0:2.35+.18*Math.sin(n)),f=s*(c===0?1:.74),h=.12*Math.sin(n+i*5+c),d=(m,x)=>{const p=m*f,g=x*s+h*m*f;return`${p*Math.cos(u)-g*Math.sin(u)},${p*Math.sin(u)+g*Math.cos(u)}`};a.push(`M${d(0,-.065)} C${d(.32,-.11)} ${d(.63,-.24)} ${d(.92,-.13)} C${d(1.12,-.055)} ${d(1.24,-.07)} ${d(1.43,-.14)} C${d(1.65,-.26)} ${d(1.77,-.39)} ${d(1.97,-.23)} C${d(2.22,-.03)} ${d(2.05,.29)} ${d(1.84,.26)} C${d(1.6,.23)} ${d(1.58,.08)} ${d(1.4,.065)} C${d(1.08,.025)} ${d(.86,.19)} ${d(.53,.16)} C${d(.3,.11)} ${d(.15,.07)} ${d(0,.065)} C${d(-.08,.065)} ${d(-.08,-.065)} ${d(0,-.065)} Z`)}const o=Li((i-.09)/.83),l=Math.sin(Math.PI*o);for(let c=0;c<7;c++){const u=e+.64+c*.79+.18*Math.sin(n+c*3.1),f=.65+l*(.65+.7*(.5+.5*Math.sin(n+c*7)))*t,h=(c===2?.16:.045+.055*(.5+.5*Math.cos(n+c*4)))*l*t;h>.001&&r.push({x:Math.cos(u)*f,y:Math.sin(u)*f,rx:h*(1.25+l*.3),ry:h,angle:u})}return{arms:a,drops:r}}function N_(i){if(i<=0||i>=1)return 0;if(i<.23)return Math.sin(i/.23*Math.PI/2);if(i<.51)return 1;const t=(i-.51)/.49;return 1-t*t*(3-2*t)}function F_(i,t,e,n=0){const s=kd(i,t,e+.4,n).drops;if(!s.length)return[];const a=Math.round((3+Math.floor((.5+.5*Math.sin(n))*2.99))*1.5);return Array.from({length:a},(r,o)=>{const l=s[o%s.length],c=o>=s.length?.4:0;return{...l,x:(l.x*Math.cos(c)-l.y*Math.sin(c))*1.22,y:(l.x*Math.sin(c)+l.y*Math.cos(c))*1.22,angle:l.angle+c,rx:l.rx*.48*1.3,ry:l.ry*.48*1.3}})}function la(i,t,e,n,s=160,a=0,r=0){const o=mu(t)*e,l=[],c=-.48+.2*Math.sin(r*.19)+.07*Math.sin(r*.43),u=.5+.5*Math.sin(r*.38),f=.5+.5*Math.sin(r*.29-.8);for(let h=0;h<s;h++){const d=h/s*ji;let m=.79-.018*u+.035*Math.cos(d-c-2.6)+(.24+.065*u)*yi(d,c,.48)+(.12-.025*u)*yi(d,c+2.35,.72)+.085*f*f*yi(d,c+.18,.27),x=1,p=1,g=0,w=0;const A=.8+.16*Math.sin(d*3+a)+.09*Math.cos(d*5-a);if(i==="Surge"){const S=N_(t)*Li(e),R=n+S*.22*Math.sin(t*5+a),v=d-R;m*=1+S*(.24*Math.cos(v)+.22*Math.cos(2*v)-.18),m+=S*.06*Math.sin(3*d+a+t*4)}if(i==="Splash"){const S=Fd(t)*e;m-=S*.13;for(let R=0;R<13;R++){const v=n+R*ji/13+.12*Math.sin(a+R*3);m+=S*(.09+.2*(.5+.5*Math.cos(R*5+a)))*yi(d,v,.085)}}if(i==="Coalesce"&&t>0&&t<1){const S=Math.pow(Math.sin(Math.PI*Math.pow(t,.7)),.85),R=Li(e/.85),v=S*R,b=n+.12*Math.sin(t*ji+a)*v,T=d-b,I=1.1*v,L=.88-.72*v,U=I*I+L*L,D=I*I*Math.cos(2*T)+Math.sqrt(Math.max(0,U*U-Math.pow(I,4)*Math.pow(Math.sin(2*T),2))),z=Math.sqrt(Math.max(.001,D)),Q=1+.16*v*Math.cos(T)*Math.sin(a+t*4);m=(1-S)*m+S*z*Q}if(i==="Pulse"&&(m+=o*(.42+.24*Math.cos(d*5+a)*A)),i==="Squash"&&(x+=o*.8,p-=o*.68,m+=.07*o*Math.sin(7*d+a)),i==="Stretch"&&(m+=o*(1.65*yi(d,n,.24)-.14*(1-yi(d,n,.8)))),i==="Spike Burst"||i==="Impact"){const S=i==="Impact",R=S?mu(Li((t-.09)/.91))*e:o;S&&t<.15&&(p-=Math.sin(t/.15*Math.PI)*e*.62,x+=Math.sin(t/.15*Math.PI)*e*.3);for(let v=0;v<9;v++){const b=v/9*ji+.11*Math.sin(v*4+a)+n;m+=R*(.62+.76*(.5+.5*Math.sin(v*8.2+a)))*yi(d,b,.12+.025*Math.sin(v+a))}m-=R*.09}i==="Ripple"&&(m+=o*.18*Math.sin(d*11-t*11+a)*(.5+.5*Math.cos(d-n))),i==="Twist"&&(x-=o*.32,p+=o*.55,g=o*.8*Math.sin(Math.sin(d)*3.2+a*.2),m+=o*.04*Math.sin(5*d)),i==="Bloom"&&(m+=o*(.1+.95*Math.pow(.5+.5*Math.cos(6*d+a+.4*Math.sin(d*3)),2)*A)),i==="Wave"&&(x+=o*.45,w=o*.52*Math.sin(Math.cos(d)*3.5-t*7)),i==="Flow"&&(m+=o*1.4*yi(d,n+.3*Math.sin(t*5),.26),g=o*.3*Math.sin(t*5),w=o*.24*Math.cos(t*6));let M=Math.cos(d)*m*x+g,y=Math.sin(d)*m*p+w;if(i==="Squash"||i==="Wave"||i==="Twist"){const S=Math.cos(d)*m,R=Math.sin(d)*m,v=M-S,b=y-R;M=S+v*Math.cos(n)-b*Math.sin(n),y=R+v*Math.sin(n)+b*Math.cos(n)}l.push({x:M,y})}return l}function gu(i,t,e){const n=i.map((s,a)=>{const r=a*ji/i.length,o=Math.cos(r),l=Math.sin(r),c=s.x*o+s.y*l;let u=0;for(const f of t){const h=Li(f[a].x*o+f[a].y*l,.17,2.4);u+=Math.log(h/c)}return Li(c*Math.exp(u/Math.max(1,e)),.17,2.4)});return n.map((s,a)=>{const r=.76*s+.12*(n[(a+n.length-1)%n.length]+n[(a+1)%n.length]),o=a*ji/n.length;return{x:Math.cos(o)*r,y:Math.sin(o)*r}})}function xu(i,t,e,n){const s=Math.ceil(n/.009),a=n/s;for(let r=0;r<s;r++)for(let o=0;o<i.length;o++){const l=o*ji/i.length,c=Math.cos(l),u=Math.sin(l),f=i[o],h=t[o];let d=f.x*c+f.y*u,m=h.x*c+h.y*u;m+=(e[o].x*c+e[o].y*u-d)*1500*a,m*=Math.exp(-36*a),d+=m*a,(d<.16||d>2.45)&&(d=Li(d,.16,2.45),m=0),f.x=c*d,f.y=u*d,h.x=c*m,h.y=u*m}}const As=(i,t=0,e=1)=>Math.max(t,Math.min(e,Number.isFinite(i)?i:t)),ko=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));class Od{fast=0;bed=0;previous=[0,0,0];flux=0;read(t,e,n,s,a=1){let r=0;for(const c of e)r+=Number.isFinite(c)?c*c:0;const o=n/(t.length*2),l=[[35,220],[220,2200],[2200,1e4]].map(([c,u])=>{let f=0,h=0;for(let d=Math.max(1,Math.ceil(c/o));d<Math.min(t.length,Math.ceil(u/o));d++){const m=Number.isFinite(t[d])?10**(t[d]/20):0;f+=m*m,h++}return Math.sqrt(f/Math.max(1,h))});return this.update(Math.sqrt(r/Math.max(1,e.length)),l,s,a)}update(t,e,n,s=1){n=As(n,.001,.05),t=Math.max(0,Number.isFinite(t)?t:0)*As(s,.3,3);const a=As((t-.0015)/.0045),r=As(Math.log1p(t*32)/Math.log(9))*a;this.fast=ko(this.fast,r,n,r>this.fast?70:22);const o=As((this.fast-this.bed-.025)*2.7);this.bed=ko(this.bed,this.fast,n,3);let l=0,c=0,u=0;for(let f=0;f<3;f++){const h=Math.max(0,Number.isFinite(e[f])?e[f]:0);l+=Math.max(0,h-this.previous[f]),c+=h,u+=h*f/2,this.previous[f]=h}return this.flux=ko(this.flux,As(l*50*(1/60)/n)*a,n,18),{energy:this.fast,contrast:o,flux:this.flux,brightness:c>1e-4?u/c:.5}}}function k_(i,t){const e=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));return i<t.mediumAt?t.small+(t.medium-t.small)*e(i/t.mediumAt):t.medium+(t.large-t.medium)*e((i-t.mediumAt)/(t.largeAt-t.mediumAt))}const Yi=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),vu=(i=50)=>.5+i/100;class Wl{constructor(t=()=>Math.random()){this.random=t}random;voices=[];next=0;energy=0;wait=0;armed=!0;previous="";amplitude=null;step(t,e,n,s,a,r,o,l,c){t=Yi(t,0,.05),this.wait=Math.max(0,this.wait-t);const u=Yi(e.energy),f=u>this.energy?n.attack:n.release;this.energy+=(u-this.energy)*(1-Math.exp(-t/Math.max(.02,f)));const h=n.loudnessSize?.enabled?n.loudnessSize:null;if(h){const b=k_(this.energy,h);this.amplitude??=h.small,this.amplitude+=(b-this.amplitude)*(1-Math.exp(-t/h.transition))}else this.amplitude=null;const d=this.amplitude??1,m=s.filter(b=>(n.weights[b.id]??1)>0),x=new Set(m.map(b=>b.id)),p=b=>n.roles[b.id]??"flow",g=m.filter(b=>p(b)!=="accent"),w=m.filter(b=>p(b)!=="flow");this.voices=this.voices.filter(b=>x.has(b.clip.id)&&b.age<b.duration);const A=b=>{const T=b.filter(U=>U.id!==this.previous),I=T.length?T:b;let L=this.random()*I.reduce((U,D)=>U+(n.weights[D.id]??1),0);return I.find(U=>(L-=n.weights[U.id]??1)<=0)??I.at(-1)},M=(b,T,I)=>{const L={clip:b,age:0,duration:T?n.accentSeconds??.55:l,direction:c(+b.id.split(":")[1]),seed:this.random()*Math.PI*2,accent:T,power:I};return this.voices.push(L),this.previous=b.id,L},y=t*o*(h?1:.55+this.energy*.8);if(this.next-=y,!g.length)this.next=0;else if(this.next<=0||!this.voices.some(b=>!b.accent)){const b=A(g);b&&M(b,!1,1),this.next=Math.max(.12,l*(1-n.overlap))}for(const b of this.voices)b.age+=b.accent?t*(n.accentSeconds==null?o:1):y;e.contrast<n.threshold*.45&&(this.armed=!0);let S;if(this.armed&&this.wait<=0&&e.energy>.04&&e.contrast>n.threshold){this.armed=!1,this.wait=n.cooldown;const b=A(w);if(b&&n.accent>0){const T=M(b,!0,Yi((.35+e.contrast*.65)*n.accent));["Splash","Surge"].includes(b.name)&&(S=T)}}this.voices=this.voices.slice(-7);const R=h?1:Yi(n.idle+this.energy*n.musicGain,0,1);return{layers:this.voices.map(b=>{const T=Yi(b.age/b.duration),I=b.accent?1:Math.sin(Math.PI*T)**.5;return{name:b.clip.name,phase:T,intensity:r*(b.accent?b.power:R),direction:b.direction,seed:b.seed,weight:I*(b.accent?.7:1),motionScale:vu(a[b.clip.id]?.motion)*d*(b.accent?1:n.backgroundMotion??1),objectScale:vu(a[b.clip.id]?.object)}}).filter(b=>b.phase<1),energy:this.energy,amplitude:this.amplitude,spray:S?{name:S.clip.name,intensity:Yi(r*S.power*d),direction:S.direction,seed:S.seed}:null}}}function _u(i,t,e){const n=t.reduce((r,o)=>r+o.weight,0),s=Math.max(1,n),a=i.map(r=>({...r}));for(const r of t){const o=e(r),l=r.weight/s*r.motionScale*Yi(r.intensity/.15);for(let c=0;c<a.length;c++)a[c].x+=(o[c].x-i[c].x)*l,a[c].y+=(o[c].y-i[c].y)*l}return a}class Xl{object=1;motion=1;last=null;step(t,e,n){e&&(this.last=e);const s=this.last?n[this.last]:void 0,a=o=>.5+Math.max(0,Math.min(100,Number.isFinite(o)?o:50))/100,r=1-Math.exp(-Math.max(0,Math.min(.05,t))*12);this.object+=(a(s?.object)-this.object)*r,this.motion+=(a(s?.motion)-this.motion)*r}}const Bd=Nd.settings,Yr={smooth:{name:"圓滑版",source:Nd.name,settings:Bd},spiky:{name:"尖刺版",source:Vl.name,settings:Vl.settings}},pn=160;class zd{constructor(t=Bd,e=Math.random){this.settings=t,this.random=e,this.mixer=new Wl(e),this.points=la("Idle",0,0,0),this.velocity=this.points.map(()=>({x:0,y:0}))}settings;random;analysis=new Od;mixer;sizing=new Xl;lastDirection=-1;axes=new Map;particles=[];velocity;elapsed=0;points;layers=[];features={energy:0,contrast:0,flux:0,brightness:.5};mixEnergy=0;objectScale=1;accent=0;accentDirection=0;tempo=1;setPreset(t){t!==this.settings&&(this.settings=t,this.mixer=new Wl(this.random),this.sizing=new Xl,this.lastDirection=-1,this.axes.clear(),this.layers=[])}choose=t=>{const e=this.settings,n=e.directions.length?e.directions:[0];let s=n.filter(r=>(!e.avoidRepeat||r!==this.lastDirection)&&(!e.avoidAxis||![2,11].includes(t)||r%4!==this.axes.get(t)));s.length||(s=n);const a=s[Math.floor(this.random()*s.length)];return this.lastDirection=a,this.axes.set(t,a%4),a*Math.PI/4};step(t,e){const n=Math.min(t,.045);this.elapsed+=n,this.particles=this.particles.filter(d=>(d.age+=n)<d.duration);const s=this.settings,a=s.originalFlow,r=e?this.analysis.read(e.spectrum,e.wave,e.sampleRate,n,a.sensitivity):this.analysis.update(0,[0,0,0],n,a.sensitivity);this.features=r;const o=s.clips.map(d=>({id:d,name:zr[+d.split(":")[1]-1].name})),l=this.mixer.step(n,r,a,o,s.clipSizes,s.strength,s.speed*this.tempo,s.interval,this.choose);this.layers=l.layers,this.mixEnergy=l.energy,this.accent=0,l.spray&&["Splash","Surge"].includes(l.spray.name)&&(this.particles.push({...l.spray,age:0,duration:.8}),this.particles=this.particles.slice(-4),this.accent=l.spray.intensity,this.accentDirection=l.spray.direction);const c=l.layers.reduce((d,m)=>d+m.weight,0),u=c?l.layers.reduce((d,m)=>d+m.objectScale*m.weight,0)/c:1;this.sizing.step(n,"long:1",{"long:1":{object:(u-.5)*100,motion:50}}),this.objectScale=Math.max(.5,Math.min(1.5,this.sizing.object));const f=la("Idle",0,0,0,pn,0,this.elapsed),h=_u(f,l.layers,d=>la(d.name,d.phase,d.intensity,d.direction,pn,d.seed,this.elapsed));xu(this.points,this.velocity,gu(f,[h],1),n)}stepLayers(t,e){const n=Math.min(t,.045);this.elapsed+=n,this.particles=this.particles.filter(o=>(o.age+=n)<o.duration),this.layers=e.layers,this.accent=0;const s=e.spray;s&&["Splash","Surge"].includes(s.name)&&this.settings.clips.some(o=>zr[+o.split(":")[1]-1].name===s.name)&&(this.particles.push({...s,age:0,duration:.8}),this.particles=this.particles.slice(-4),this.accent=s.intensity,this.accentDirection=s.direction),this.objectScale=Math.max(.5,Math.min(1.5,e.object));const a=la("Idle",0,0,0,pn,0,this.elapsed),r=_u(a,e.layers,o=>la(o.name,o.phase,o.intensity,o.direction,pn,o.seed,this.elapsed));xu(this.points,this.velocity,gu(a,[r],1),n)}radii(t=new Float32Array(pn)){for(let e=0;e<pn;e++)t[e]=Math.hypot(this.points[e].x,this.points[e].y);return t}drops(){const t=[];for(const e of this.particles){const n=e.name==="Surge"?F_(e.age/e.duration,e.intensity,e.direction,e.seed):kd(e.age/e.duration,e.intensity,e.direction,e.seed).drops;t.push(...n)}return t}get activeMotion(){return this.layers.reduce((t,e)=>!t||e.weight>t.weight?e:t,null)?.name??null}}const Pc=3,O_=.5,B_=8;function $r(i){return typeof i=="number"&&Number.isFinite(i)?Math.max(O_,Math.min(B_,i)):Pc}function z_(i,t,e,n=1){let s=0,a=0;for(const f of t)s+=f*f,a=Math.max(a,Math.abs(f));const r=Math.sqrt(s/Math.max(1,t.length)),o=Math.max(0,Math.min(1,(r-8e-4)/.0012)),l=o*o*(3-2*o),c=Math.min($r(e)*n*l,a>0?.95/a:1),u=c>0?20*Math.log10(c):-1/0;for(let f=0;f<t.length;f++)t[f]*=c;for(let f=0;f<i.length;f++)i[f]+=u}const Vi=22050,G_=Math.PI*2,H_=.29,ql=4096,V_=Float32Array.from({length:ql},(i,t)=>Math.sin(G_*t/ql)),fe=i=>V_[(i-Math.floor(i))*ql|0],Ii=i=>440*2**((i-69)/12);function Ui(i){let t=i|0;return()=>(t=Math.imul(t,1664525)+1013904223|0)/2147483648}class js{constructor(t){this.seconds=t}seconds;jobs=[];add(t,e,n,s){this.jobs.push({at:t,length:e,gain:n,voice:s})}async finish(t,e=.25){const n=new Float32Array(Math.round(this.seconds*Vi));let s=performance.now();for(const{at:h,length:d,gain:m,voice:x}of this.jobs){const p=Math.round(h*Vi),g=Math.min(n.length-p,Math.round(d*Vi));for(let w=0;w<g;w+=4096){for(let A=w,M=Math.min(g,w+4096);A<M;A++)n[p+A]+=m*x(A/Vi);performance.now()-s>8&&(await new Promise(A=>setTimeout(A,0)),s=performance.now())}}const a=Math.round(.05*Vi),r=[];for(let h=0;h+a<=n.length;h+=a){let d=0;for(let m=h;m<h+a;m++)d+=n[m]*n[m];r.push(Math.sqrt(d/a))}r.sort((h,d)=>h-d);const o=r[Math.floor(r.length*.95)]||1,l=H_*1.08/o,c=Math.max(1,e*Vi),u=t.createBuffer(1,n.length,Vi),f=u.getChannelData(0);for(let h=0;h<n.length;h++)f[h]=Math.tanh(n[h]*l)*Math.min(1,h/c,(n.length-h)/c);return u}}const Ri=(i=150,t=46,e=9)=>n=>fe(t*n+(i-t)*(1-Math.exp(-30*n))/30)*Math.exp(-e*n);function Qi(i,t=190,e=18){const n=Ui(i);let s=0;return a=>{const r=n(),o=r-s*.6;return s=r,o*.7*Math.exp(-e*a)+fe(t*a)*.4*Math.exp(-35*a)}}function ns(i,t=90){const e=Ui(i);let n=0;return s=>{const a=e();return n+=(a-n)*.35,(a-n)*Math.exp(-t*s)}}const Pa=(i,t=3,e=1)=>{const n=Ii(i);return s=>(fe(n*s)+.3*fe(2*n*s))*Math.min(1,s*200)*Math.exp(-t*s)*Math.min(1,(e-s)*30)},Yl=(i,t=2.2)=>e=>{let n=0;for(const s of i){const a=Ii(s);n+=fe(a*e)+.25*fe(2*a*e)*Math.exp(-4*e)}return n/i.length*Math.min(1,e*120)*Math.exp(-t*e)*(.85+.15*fe(5*e))},Gd=(i,t)=>e=>{let n=0;for(const s of i){const a=Ii(s);n+=fe(a*e)+fe((a+.7)*e)*.6}return n/i.length*Math.min(1,e/.6,(t-e)/.6)},$l=(i,t=9)=>e=>{let n=0;for(const s of i){const a=Ii(s);for(let r=1;r<=4;r++)n+=fe(a*r*e)/r}return n/i.length*.5*Math.min(1,e*300)*Math.exp(-t*e)},Hd=i=>{const t=Ii(i);return e=>(fe(t*e)+.4*fe(3*t*e)*Math.exp(-10*e))*Math.exp(-7*e)};function W_(i,t){const e=Ui(i);let n=0;return s=>{const a=Math.min(1,s/t),r=e();return n+=(r-n)*(.6-.5*a),(r-n)*a*a}}function Vd(i){const n=i.createBuffer(1,Math.round(846720),22050),s=n.getChannelData(0);let a=91;const r=[[130.81,164.81,196],[110,130.81,164.81],[87.31,110,130.81],[98,123.47,146.83]];for(let o=0;o<s.length;o++){const l=o/22050,c=l%.6,u=Math.floor(l/2.4),f=Math.floor(u/4)%4,h=u%16<2,d=u%16>11,m=r[f],x=(h?.2:.65)*Math.exp(-c*24)*Math.sin(2*Math.PI*(43*c+3.8*(1-Math.exp(-c*28)))),p=.19*Math.sin(2*Math.PI*m[0]/2*l)*Math.exp(-c*5),g=m.reduce((M,y)=>M+Math.sin(2*Math.PI*y*l)+.3*Math.sin(2*Math.PI*(y+.6)*l),0)*.025*(.65+.35*Math.sin(l*.6));a=Math.imul(a,1664525)+1013904223|0;const w=a/2147483648*Math.exp(-(l%.3)*95)*(h?.01:d?.11:.055),A=Math.min(1,l*4,(38.4-l)*4);s[o]=Math.tanh((x+p+g+w)*1.3)*A}return n}function X_(i){const t=.4838709677419355,e=t*4,n=36,s=new js(n*e+1.5),a=[[57,60,64],[53,57,60],[55,60,64],[55,59,62]],r=[33,29,36,31],o=l=>l<4?"intro":l<8?"build":l<16?"drop":l<20?"break":l<24?"build":l<32?"drop2":"outro";for(let l=0;l<n;l++){const c=o(l),u=l*e,f=(l>>1)%4,h=c==="drop"||c==="drop2";(c==="break"||c==="build"&&l%4===0||c==="intro")&&s.add(u,e+.6,.18,Gd(a[f],e+.6));for(let d=0;d<4;d++){const m=u+d*t;if(h?s.add(m,.5,1,Ri(160,45,8)):c==="intro"||c==="outro"?s.add(m,.4,.5,Ri(130,46,11)):c==="build"&&l%4<3&&s.add(m,.4,.45,Ri(130,46,11)),h&&d%2===1&&s.add(m,.3,.45,Qi(l*8+d,220,16)),c!=="break"&&s.add(m+t/2,.2,h?.2:.1,ns(l*16+d,h?22:70)),h&&s.add(m+t/2,t/2,.5,Pa(r[f]+12,4,t/2)),h)for(let x=0;x<4;x++)s.add(m+x*t/4,.05,x%2?.05:.08,ns(l*64+d*4+x,130))}if(h&&l%2===1)for(const d of[1.5,3.5])s.add(u+d*t,.3,.3,$l(a[f].map(m=>m+12),10));if(c==="build"){const d=l%4,m=[2,4,8,16][d];for(let x=0;x<m*(d===3?.75:1);x++)s.add(u+x*e/m,.2,.12+.08*d+.1*x/m,Qi(l*100+x,230,24));d===0&&s.add(u,e*4,.18,W_(l,e*4))}if(c==="break"||c==="drop2")for(let d=0;d<16;d++)s.add(u+d*t/4,.4,c==="break"?.22:.12,Hd(a[f][d%3]+12*(1+(d>>2)%2)))}return s.finish(i)}function q_(i){const t=.7894736842105263,e=t*4,n=24,s=new js(n*e+2),a=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],r=[41,40,38,36],o=c=>(c>>1)*t+(c%2?t*.62:0),l=Ui(7);for(let c=0;c<n;c++){const u=c*e,f=c%4,h=c<4,d=c===12||c===13,m=c>=22,x=c>=14&&!m;if(s.add(u,c===n-1?s.seconds-u:e,.006,()=>l()),s.add(u,e,h||m?.32:.26,Yl(a[f],1.1)),s.add(u+t*2.5,e-t*2.5,.14,Yl(a[f].slice(1),2)),h||d||m){if(d)for(let p=0;p<8;p++)s.add(u+o(p),.1,.05,ns(c*8+p,110));continue}for(const p of x?[0,1.75,2.5]:[0,2.5])s.add(u+p*t,.5,.75,Ri(110,44,7));for(const p of[1,3])s.add(u+p*t,.35,.3,Qi(c*4+p,170,14));for(let p=0;p<8;p++)s.add(u+o(p),.1,p%2?.05:.08,ns(c*8+p,100));if(s.add(u,t*2.4,.5,Pa(r[f],1.2,t*2.4)),s.add(u+2.5*t,t*1.4,.42,Pa(x?r[f]+7:r[f],1.6,t*1.4)),x)for(const[p,g]of[[.5,72],[1.5,69],[2,67],[3,64]])s.add(u+p*t,.8,.12,Hd(g+(f===3?-2:0)))}return s.finish(i)}function Y_(i){const t=.5555555555555556,e=t*4,n=t/4,s=33,a=new js(s*e+1.5),r=[[52,55,59,62],[57,61,64,67]],o=[[0,40],[3,52],[6,40],[8,43],[10,45],[11,47],[14,52]];for(let l=0;l<s;l++){const c=l*e,u=(l>>1)%2,f=l<2,h=l>=19&&l<23,d=l===10||l===23,m=l===32,x=l>=11&&!h&&!d;if(m){a.add(c,1.2,1,Ri(160,44,5)),a.add(c,1.2,.5,$l(r[0].map(p=>p+12),3)),a.add(c,1.5,.3,ns(999,6));continue}if(d){for(let p=0;p<16;p++)a.add(c+p*n,.15,.2+p*.02,Qi(l*16+p,260-p*8,20));a.add(c,t,.9,Ri());continue}if(h){a.add(c,.6,1,Ri(140,44,6)),a.add(c+2*t,.5,.5,Qi(l,180,10));for(let p=0;p<8;p++)a.add(c+p*t/2,.08,.06,ns(l*8+p,120));a.add(c,e,.5,Pa(40+(l%2?3:0),.6,e)),a.add(c,e+.4,.2,Gd(r[u],e+.4));continue}for(const p of l%4===3?[0,3,6,10]:[0,6,10])a.add(c+p*n,.4,.9,Ri(150,46,10));for(const p of[4,12])a.add(c+p*n,.3,.55,Qi(l*16+p,200,15));if(!f)for(const p of[7,9,15])a.add(c+p*n,.1,.1,Qi(l*16+p,200,30));for(let p=0;p<16;p++)a.add(c+p*n,.06,p%4===2?.1:.05,ns(l*32+p,p%8===6?30:140));if(!f){for(const[p,g]of o)a.add(c+p*n,n*1.8,.55,Pa(g+(u?5:0),6,n*1.8));if(a.add(c+2*n,t,.14,Yl(r[u],4)),x)for(const p of l>=24?[6,11,14]:[6,14])a.add(c+p*n,.25,l>=24?.32:.24,$l(r[u].map(g=>g+12),12))}}return a.finish(i)}const Zi=10,fa=4;function Oo(i){const t=i%Zi;return t<fa?Math.sin(Math.PI/2*t/fa)**2:Math.cos(Math.PI/2*(t-fa)/(Zi-fa))**2}async function $_(i){const e=new js(120),n=[[62,66,69,73,76],[59,62,66,69,73],[55,59,62,66,73],[57,62,64,69]],s=Ui(5);let a=0,r=0;for(let o=0;o<120;o+=Zi)if(e.add(o,Zi,.22,l=>{const c=o+l,u=Oo(c);return(fe(73.5*c)+.7*fe(73.75*c)+.5*fe(110.25*c))*(.3+.7*u)}),e.add(o,Zi,.35,l=>{const c=s();return a+=(c-a)*.08,r+=(a-r)*.08,r*Oo(o+l)**1.5}),o/Zi%2===1){const l=Ii(74+[0,-5,2,-3][(o/Zi/2|0)%4]);e.add(o+fa-.6,9,.12,c=>(fe(l*c)+.5*fe(2.76*l*c)*Math.exp(-.6*c)+.25*fe(5.4*l*c)*Math.exp(-1.2*c))*Math.min(1,c*60)*Math.exp(-.35*c)*(.9+.1*fe(3.2*c)))}for(let o=0;o*20<120;o++){const l=o*20,c=Math.min(23,120-l),u=n[o%n.length];e.add(l,c,.3,f=>{let h=0;for(const d of u){const m=Ii(d);h+=fe(m*f)+.6*fe((m+.4)*f)}return h/u.length*Math.min(1,f/3,(c-f)/3)*(.1+.9*Oo(l+f))})}return e.finish(i,0)}async function Z_(i){const e=new js(60),n=Ui(19);let s=0,a=0,r=0;e.add(0,60,.42,l=>{const c=n();s=.99*s+c*.055,a=.96*a+c*.11,r=.85*r+c*.18;const u=.82+.18*fe(l/12);return(s+a+r*.7)*u});const o=Ui(43);for(let l=0;l<95;l++){const c=(o()+1)*.5*59.5,u=900+(o()+1)*.5*1400;e.add(c,.12,.045,f=>fe(u*f)*Math.exp(-38*f))}return e.finish(i,0)}function Mu(i){const t=i%19;return t<4?Math.sin(Math.PI/2*(t/4))**2:t<11?1-.08*Math.sin((t-4)/7*Math.PI):Math.cos(Math.PI/2*((t-11)/8))**2}async function K_(i){const n=new js(114),s=Ui(31);let a=0;for(let r=0;r<114;r+=19){n.add(r,19,.28,l=>{const c=r+l,u=Mu(c);return(fe(64*c)+.6*fe(96*c)+.35*fe(128*c))*(.25+.75*u)}),n.add(r,19,.24,l=>(a+=(s()-a)*.05,a*(.2+.8*Mu(r+l))));const o=Ii(67+[0,-2,-5,2,0,-2][r/19|0]);n.add(r+11,7,.09,l=>(fe(o*l)+.3*fe(2*o*l)*Math.exp(-.9*l))*Math.min(1,l*40)*Math.exp(-.45*l))}return n.finish(i,0)}const ze=[{name:"原版",bpm:100,make:async i=>Vd(i)},{name:"電子",bpm:124,make:X_},{name:"慢板",bpm:76,make:q_},{name:"放克",bpm:108,make:Y_},{name:"冥想",loop:!0,listen:.2,tempo:.35,breathCycle:[4,0,6],make:$_},{name:"雨聲",loop:!0,listen:.26,tempo:.4,make:Z_},{name:"深眠",loop:!0,listen:.22,tempo:.3,breathCycle:[4,7,8],make:K_}],J_=.17,j_=.05,Q_=1.5;class tM{context=null;analyser=null;listen=null;output=null;sync=null;syncOffset=0;source=null;stream=null;micGain=Pc;element=null;url=null;demoBuffer=null;demoStartedAt=0;demoOffset=0;demoSongs=new Map;demoTrack=0;onTrack;spectrum=new Float32Array(1024);wave=new Float32Array(2048);volume=.65;kind=null;label="";paused=!1;repeat="all";playlist=[];trackIndex=0;onEnded;get playlistInfo(){return{index:this.trackIndex,total:this.playlist.length}}setRepeat(t){this.repeat=t}async init(){if(!this.context){const t=window.AudioContext??window.webkitAudioContext;this.context=new t,this.analyser=this.context.createAnalyser(),this.analyser.fftSize=2048,this.analyser.smoothingTimeConstant=0,this.listen=this.context.createGain(),this.listen.connect(this.analyser),this.output=this.context.createGain(),this.output.gain.value=this.volume,this.sync=this.context.createDelay(.5),this.output.connect(this.sync),this.sync.connect(this.context.destination)}await this.context.resume(),this.sync.delayTime.value=this.syncDelay()}syncDelay(){const t=this.context,e=t.outputLatency??t.baseLatency??0,n=Math.max(0,(Number.isFinite(e)?e:0)-j_);return Math.max(0,Math.min(.5,J_+this.syncOffset-n))}setSyncOffset(t){this.syncOffset=Number.isFinite(t)?t:0,this.sync&&this.context&&this.sync.delayTime.setTargetAtTime(this.syncDelay(),this.context.currentTime,.05)}read(){return!this.analyser||!this.context||this.context.state!=="running"||this.paused||!this.kind?null:(this.analyser.getFloatFrequencyData(this.spectrum),this.analyser.getFloatTimeDomainData(this.wave),this.kind==="mic"&&z_(this.spectrum,this.wave,this.micGain,Q_),{spectrum:this.spectrum,wave:this.wave,sampleRate:this.context.sampleRate})}release(){if(this.source){try{this.source instanceof AudioBufferSourceNode&&this.source.stop()}catch{}this.source.disconnect()}this.source=null,this.element&&(this.element.pause(),this.element.src="",this.element=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.url&&(URL.revokeObjectURL(this.url),this.url=null),this.kind=null,this.paused=!1}song(t){let e=this.demoSongs.get(t);return e||(e=ze[t].make(this.context),this.demoSongs.set(t,e)),e}startDemo(t){const e=this.context,n=e.createBufferSource();n.buffer=this.demoBuffer,n.loop=!!ze[this.demoTrack].loop||this.repeat==="one",this.listen.gain.value=ze[this.demoTrack].listen??1,n.connect(this.listen),n.connect(this.output),n.start(0,Math.min(t,this.demoBuffer.duration-.01)),n.onended=()=>{if(!(n!==this.source||this.kind!=="demo"||this.paused)){if(this.repeat==="one"){this.playSong(this.demoTrack);return}if(this.repeat==="off"){this.onEnded?.();return}this.playSong(this.followingSong())}},this.source=n,this.demoStartedAt=e.currentTime-t}followingSong(){const t=ze.map((e,n)=>n).filter(e=>!ze[e].loop);return t[(t.indexOf(this.demoTrack)+1)%t.length]??0}async playSong(t){const e=await this.song(t);if(!(this.kind!=="demo"||this.paused)){if(this.source){const n=this.source;this.source=null;try{n.stop()}catch{}n.disconnect()}this.demoTrack=t,this.demoBuffer=e,this.startDemo(0),this.song(this.followingSong()),this.onTrack?.()}}async demo(t){await this.init();const e=t??(this.kind==="demo"?(this.demoTrack+1)%ze.length:this.demoTrack),n=await this.song(e);this.release(),this.demoTrack=e,this.demoBuffer=n,this.startDemo(0),this.kind="demo",this.label="Demo",this.song(this.followingSong())}get demoSong(){return{index:this.demoTrack,total:ze.length,...ze[this.demoTrack]}}async files(t){t.length&&(this.playlist=t,this.trackIndex=0,await this.playPlaylistIndex(0))}async file(t){await this.files([t])}async playPlaylistIndex(t){const e=this.playlist[t];if(!e)return;await this.init(),this.release(),this.trackIndex=t,this.url=URL.createObjectURL(e);const n=new Audio(this.url);n.preload="auto",n.onended=()=>{if(this.kind==="file"){if(this.repeat==="one"){n.currentTime=0,n.play();return}if(this.trackIndex+1<this.playlist.length){this.playPlaylistIndex(this.trackIndex+1).then(()=>this.onTrack?.());return}if(this.repeat==="all"&&this.playlist.length>0){this.playPlaylistIndex(0).then(()=>this.onTrack?.());return}this.onEnded?.()}},this.element=n,this.source=this.context.createMediaElementSource(n),this.listen.gain.value=1,this.source.connect(this.listen),this.source.connect(this.output),await n.play(),this.kind="file",this.label=this.playlist.length>1?`${t+1}/${this.playlist.length} · ${e.name}`:e.name}async nextTrack(){this.kind==="file"&&this.playlist.length>1?(await this.playPlaylistIndex((this.trackIndex+1)%this.playlist.length),this.onTrack?.()):this.kind==="demo"&&(await this.demo((this.demoTrack+1)%ze.length),this.onTrack?.())}async prevTrack(){this.kind==="file"&&this.playlist.length>1?(await this.playPlaylistIndex((this.trackIndex-1+this.playlist.length)%this.playlist.length),this.onTrack?.()):this.kind==="demo"&&(await this.demo((this.demoTrack-1+ze.length)%ze.length),this.onTrack?.())}async microphone(){await this.init();const t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});this.release(),this.stream=t,this.source=this.context.createMediaStreamSource(t),this.listen.gain.value=1,this.source.connect(this.listen),t.getAudioTracks()[0]?.addEventListener("ended",()=>this.onEnded?.()),this.kind="mic",this.label="麥克風"}setMicSensitivity(t){this.micGain=$r(t)}async setPaused(t){if(!(!this.kind||!this.context||t===this.paused)&&(this.paused=t,this.kind==="file"&&this.element&&(t?this.element.pause():(await this.context.resume(),await this.element.play())),this.kind==="mic"&&!t&&await this.context.resume(),this.kind==="demo"))if(t){const e=this.context.currentTime-this.demoStartedAt;this.demoOffset=ze[this.demoTrack].loop?e%this.demoBuffer.duration:e;const n=this.source;n.stop(),n.disconnect(),this.source=null}else await this.context.resume(),this.startDemo(this.demoOffset)}setVolume(t){this.volume=t,this.output&&this.context&&this.output.gain.setTargetAtTime(t,this.context.currentTime,.05)}get playback(){if(this.element)return{position:this.element.currentTime,duration:Number.isFinite(this.element.duration)?this.element.duration:0};if(this.kind==="demo"&&this.context&&this.demoBuffer){const t=this.demoBuffer.duration,e=this.paused?this.demoOffset:this.context.currentTime-this.demoStartedAt;return{position:ze[this.demoTrack].loop||this.repeat==="one"?(e%t+t)%t:Math.max(0,Math.min(t,e)),duration:t}}return{position:0,duration:0}}seek(t){const{duration:e}=this.playback;if(!e)return;const n=Math.max(0,Math.min(e-.01,t));if(this.element)this.element.currentTime=n;else if(this.kind==="demo"){if(this.paused){this.demoOffset=n;return}const s=this.source;s.stop(),s.disconnect(),this.startDemo(n)}}stop(){this.release()}}const yu={type:"change"},Lc={type:"start"},Wd={type:"end"},dr=new wc,Su=new Xn,eM=Math.cos(70*es.DEG2RAD),ke=new O,fn=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bo=1e-6;class nM extends Lm{constructor(t,e=null){super(t,e),this.state=he.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:Ns.ROTATE,TWO:Ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new di,this._lastTargetPosition=new O,this._quat=new di().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zl,this._sphericalDelta=new zl,this._scale=1,this._panOffset=new O,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new O,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sM.bind(this),this._onPointerDown=iM.bind(this),this._onPointerUp=aM.bind(this),this._onContextMenu=dM.bind(this),this._onMouseWheel=lM.bind(this),this._onKeyDown=cM.bind(this),this._onTouchStart=hM.bind(this),this._onTouchMove=uM.bind(this),this._onMouseDown=rM.bind(this),this._onMouseMove=oM.bind(this),this._interceptControlDown=fM.bind(this),this._interceptControlUp=pM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=he.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();const t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yu),this.update(),this.state=he.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fn:n>Math.PI&&(n-=fn),s<-Math.PI?s+=fn:s>Math.PI&&(s-=fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=ke.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(dr.origin.copy(this.object.position),dr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dr.direction))<eM?this.object.lookAt(this.target):(Su.setFromNormalAndCoplanarPoint(this.object.up,this.target),dr.intersectPlane(Su,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Bo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bo||this._lastTargetPosition.distanceToSquared(this.target)>Bo?(this.dispatchEvent(yu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?fn/60*this.autoRotateSpeed*t:fn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ke.copy(s).sub(this.target);let a=ke.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,a=e-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function iM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function aM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wd),this.state=he.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=he.DOLLY;break;case Hs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}break;case Hs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Lc)}function oM(i){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function lM(i){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(i.preventDefault(),this.dispatchEvent(Lc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wd))}function cM(i){this.enabled!==!1&&this._handleKeyDown(i)}function hM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=he.TOUCH_ROTATE;break;case Ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=he.TOUCH_DOLLY_PAN;break;case Ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Lc)}function uM(i){switch(this._trackPointer(i),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=he.NONE}}function dM(i){this.enabled!==!1&&i.preventDefault()}function fM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Si=512,mM=.62,bu={value:.15,width:7},gM=.022,xM=.003,vM=[{azimuth:[-150,-110],elevation:[-4,22],value:.32},{azimuth:[105,140],elevation:[-2,16],value:.22}],zo={azimuth:[-78,-30],elevation:[30,35],value:1.35},fr={azimuth:58,elevation:26,radius:2.2,value:1.6},pr=180/Math.PI,Zl=(i,t)=>{const e=Math.min(1,Math.max(0,t/i+.5));return e*e*(3-2*e)},mr=(i,[t,e],n)=>Zl(n,i-t)*Zl(n,e-i);function _M(i,t,e,n){const s=Math.asin(Math.max(-1,Math.min(1,t)))*pr,a=Math.atan2(i,-e)*pr;let r=s<0?gM:xM;r+=bu.value*Math.exp(-((s/bu.width)**2))*(.55+.45*Math.cos(a/pr));for(const c of vM)r+=c.value*mr(a,c.azimuth,3)*mr(s,c.elevation,3);r+=zo.value*mr(a,zo.azimuth,n)*mr(s,zo.elevation,n);const o=(a-fr.azimuth)*Math.cos(s/pr),l=s-fr.elevation;return r+=fr.value*Zl(n*.6,fr.radius-Math.hypot(o,l)),r}function MM(i,t,e,n){const s=(v,b,T)=>Math.max(0,i*v+t*b+e*T),a=Math.max(.6,Math.min(1.6,2.2/Math.max(.7,n))),r=.5+.5*t,o=.86+.14*(-i*.7+e*.4),l=(.09+.27*Math.pow(r,1.35))*o;let c=l*.92,u=l*.97,f=l*1.05;const h=s(-.54,.72,.44),d=Math.pow(h,3.2)*.55,m=Math.pow(h,20*a)*1.05,x=Math.pow(h,110*a)*1.15;c+=d*.95+(m+x)*.99,u+=d*.99+(m+x)*1,f+=d*1.05+(m+x)*1.03;const p=s(.68,.48,.55),g=Math.pow(p,4.5)*.34,w=Math.pow(p,34*a)*.52;c+=g*.9+w*.94,u+=g*.96+w*.98,f+=g*1.06+w*1.05;const A=s(.16,.86,-.48),M=Math.pow(A,7)*.42,y=Math.pow(A,42*a)*.65;c+=(M+y)*.96,u+=(M+y)*.99,f+=(M+y)*1.04;const S=s(.45,-.62,.64),R=Math.pow(S,3)*.18;return c+=R*1.08,u+=R*.99,f+=R*.88,[c,u,f]}function Go(i,t,e="chrome"){const n=t?.image??document.createElement("canvas");n.width=n.height=Si;const s=n.getContext("2d"),a=s.createImageData(Si,Si),r=Math.min(1,Math.max(0,i)),o=e==="matte"?14-5*r:e==="mercury"?2.4-1.7*r:4-3.4*r,l=e==="matte"?.34:mM,c=f=>{const h=f/(1+f*.22),d=h<=.0031308?12.92*h:1.055*Math.pow(Math.min(1,h),1/2.4)-.055;return Math.round(Math.min(1,Math.max(0,d))*255)};for(let f=0;f<Si;f++)for(let h=0;h<Si;h++){const d=(h+.5)/Si*2-1,m=1-(f+.5)/Si*2,x=d*d+m*m,p=(f*Si+h)*4;if(x>1){a.data[p]=a.data[p+1]=a.data[p+2]=0,a.data[p+3]=255;continue}const g=Math.sqrt(1-x),w=2*g*d,A=2*g*m,M=2*g*g-1;if(e==="mercury"){const[y,S,R]=MM(w,A,M,o),v=.94;a.data[p]=c(Math.max(0,y*v)),a.data[p+1]=c(Math.max(0,S*v)),a.data[p+2]=c(Math.max(0,R*v))}else{let y=_M(w,A,M,o);e==="matte"&&(y=Math.min(.45,y*.42)+.025*(.5+.5*m));const S=Math.max(0,l*y),R=S<=.0031308?12.92*S:1.055*Math.pow(Math.min(1,S),1/2.4)-.055,v=Math.round(Math.min(1,R)*255);a.data[p]=a.data[p+1]=a.data[p+2]=v}a.data[p+3]=255}s.putImageData(a,0,0);const u=t??new Sd(n);return u.colorSpace=cn,u.needsUpdate=!0,u}const Oe=160,Lr=2,_e=Oe*Lr,Wi=30,Rs=Math.PI*2,yM=1/240,SM=.06,bM=24,vt=96,Be=3.6,le=2*Be/vt,Ho=[-1,1,-vt,vt],Xi=.12,Eu=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};class EM{mesh;geometry=new xn;position;ringS=new Float32Array(Wi+1);cos=new Float32Array(_e);sin=new Float32Array(_e);radii=new Float32Array(_e);edgeX=new Float32Array(Oe);edgeZ=new Float32Array(Oe);segX=new Float32Array(Oe);segZ=new Float32Array(Oe);segInv=new Float32Array(Oe);segLen=new Float32Array(Oe);cellStart=new Int32Array(vt*vt+1);cellItems=new Int32Array(Oe*64);fill=new Int32Array(vt*vt);box=new Int32Array(4);lo=0;hi=vt;normal;index;u=new Float32Array(vt*vt);phi=new Float32Array(vt*vt);diag=new Float32Array(vt*vt);band=new Uint8Array(vt*vt);su=new Float64Array(3);se=new Float64Array(3);gy=new Float32Array(vt*vt);gv=new Float32Array(vt*vt);gin=new Uint8Array(vt*vt);tmp=new Float32Array(vt*vt);restArea=0;q=1;vq=0;sx=0;lastH=0;lastRef=1;sz=0;vsx=0;vsz=0;cx=0;cz=0;cvx=0;cvz=0;started=!1;meanRadius=1;maxRadius=1;cost=0;constructor(t){const e=1+_e*Wi;this.position=new Float32Array(e*3);for(let a=0;a<=Wi;a++)this.ringS[a]=Math.sin(Math.PI/2*(a/Wi));for(let a=0;a<_e;a++)this.cos[a]=Math.cos(a/_e*Rs),this.sin[a]=Math.sin(a/_e*Rs);const n=[],s=(a,r)=>1+(r-1)*_e+(a%_e+_e)%_e;for(let a=0;a<_e;a++)n.push(0,s(a+1,1),s(a,1));for(let a=1;a<Wi;a++)for(let r=0;r<_e;r++){const o=s(r,a),l=s(r+1,a),c=s(r,a+1),u=s(r+1,a+1);n.push(o,l,u,o,u,c)}this.index=new Uint32Array(n),this.normal=new Float32Array(e*3),this.geometry.setIndex(new bn(this.index,1)),this.geometry.setAttribute("position",new bn(this.position,3).setUsage(xh)),this.geometry.setAttribute("normal",new bn(this.normal,3).setUsage(xh)),this.mesh=new Te(this.geometry,t),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1}get height(){return this.lastH}swayAt(t,e){const n=Math.min(1.6,Math.max(0,t)/this.lastRef),s=n*Math.sqrt(n);return e.x=this.sx*s,e.z=this.sz*s,e}excite(t,e,n,s=.45){const a=s*s;for(let r=0;r<vt;r++)for(let o=0;o<vt;o++){const l=r*vt+o;if(!this.gin[l])continue;const c=-Be+(o+.5)*le-t,u=-Be+(r+.5)*le-e;this.gv[l]+=n*Math.exp(-(c*c+u*u)/a)}}carried={x:0,z:0};nudge(t,e){this.vq-=t*2.4,this.vsx+=Math.cos(e)*t*1.6,this.vsz+=Math.sin(e)*t*1.6}indexSegments(){const t=this.cellStart,e=this.cellItems,n=Xi+le;t.fill(0);const s=(o,l)=>{const c=(o+1)%Oe;l[0]=Math.max(0,Math.floor((Math.min(this.edgeX[o],this.edgeX[c])-n+Be)/le)),l[1]=Math.min(vt-1,Math.floor((Math.max(this.edgeX[o],this.edgeX[c])+n+Be)/le)),l[2]=Math.max(0,Math.floor((Math.min(this.edgeZ[o],this.edgeZ[c])-n+Be)/le)),l[3]=Math.min(vt-1,Math.floor((Math.max(this.edgeZ[o],this.edgeZ[c])+n+Be)/le))},a=this.box;for(let o=0;o<Oe;o++){s(o,a);for(let l=a[2];l<=a[3];l++)for(let c=a[0];c<=a[1];c++)t[l*vt+c+1]++}for(let o=0;o<vt*vt;o++)t[o+1]+=t[o];const r=this.fill;r.set(t.subarray(0,vt*vt));for(let o=0;o<Oe;o++){s(o,a);for(let l=a[2];l<=a[3];l++)for(let c=a[0];c<=a[1];c++){const u=r[l*vt+c]++;u<e.length&&(e[u]=o)}}}wallDistance(t,e){const n=Math.floor((t+Be)/le),s=Math.floor((e+Be)/le);if(n<0||s<0||n>=vt||s>=vt)return Xi;const a=s*vt+n,r=this.cellStart[a],o=Math.min(this.cellStart[a+1],this.cellItems.length),l=this.edgeX,c=this.edgeZ,u=this.segX,f=this.segZ,h=this.segInv;let d=Xi*Xi;for(let m=r;m<o;m++){const x=this.cellItems[m],p=t-l[x],g=e-c[x],w=u[x],A=f[x];let M=(p*w+g*A)*h[x];M=M<0?0:M>1?1:M;const y=p-w*M,S=g-A*M,R=y*y+S*S;R<d&&(d=R)}return Math.sqrt(d)}solveSurface(t){const{u:e,phi:n,diag:s,band:a,lo:r,hi:o}=this,l=(u,f)=>Math.min(1,Math.max(.1,u/(u-f)));for(let u=r;u<o;u++)for(let f=r;f<o;f++){const h=u*vt+f;if(a[h]=0,n[h]>=0){e[h]=0;continue}let d=4+t;n[h-1]>=0&&(d+=1/l(n[h],n[h-1])-1),n[h+1]>=0&&(d+=1/l(n[h],n[h+1])-1),n[h-vt]>=0&&(d+=1/l(n[h],n[h-vt])-1),n[h+vt]>=0&&(d+=1/l(n[h],n[h+vt])-1),s[h]=d}const c=1.7;for(let u=0;u<bM;u++)for(let f=0;f<2;f++)for(let h=r;h<o;h++)for(let d=r+(h+f+r&1);d<o;d+=2){const m=h*vt+d;if(n[m]>=0)continue;let x=t;n[m-1]<0&&(x+=e[m-1]),n[m+1]<0&&(x+=e[m+1]),n[m-vt]<0&&(x+=e[m-vt]),n[m+vt]<0&&(x+=e[m+vt]),e[m]+=c*(x/s[m]-e[m])}for(let u=r;u<o;u++)for(let f=r;f<o;f++){const h=u*vt+f;if(n[h]<0)continue;let d=0,m=0;for(let x=0;x<4;x++){const p=h+Ho[x];n[p]<0&&(d+=e[p]*(1-1/l(n[p],n[h])),m++)}m&&(e[h]=d/m,a[h]=1)}for(let u=r+1;u<o-1;u++)for(let f=r+1;f<o-1;f++){const h=u*vt+f;if(n[h]<0||a[h])continue;let d=0,m=0;for(let x=0;x<4;x++){const p=Ho[x],g=h+p;a[g]===1&&(d+=2*e[g]-e[g+p],m++)}m&&(e[h]=d/m,a[h]=2)}}smoothGrad(t,e,n,s){const a=(e+Be)/le-.5,r=(n+Be)/le-.5,o=Math.floor(a),l=Math.floor(r);if(o<1||l<1||o>vt-3||l>vt-3){s[0]=this.sample(t,e,n),s[1]=0,s[2]=0;return}const c=a-o,u=r-l,f=gr(c),h=gr(u),d=xr(c,0),m=xr(u,1);let x=0,p=0,g=0;for(let w=0;w<4;w++){const A=(l-1+w)*vt+o-1,M=t[A],y=t[A+1],S=t[A+2],R=t[A+3],v=f[0]*M+f[1]*y+f[2]*S+f[3]*R;x+=h[w]*v,g+=m[w]*v,p+=h[w]*(d[0]*M+d[1]*y+d[2]*S+d[3]*R)}s[0]=x,s[1]=p/le,s[2]=g/le}smoothGrad2(t,e,n,s,a,r){const o=(n+Be)/le-.5,l=(s+Be)/le-.5,c=Math.floor(o),u=Math.floor(l);if(c<1||u<1||c>vt-3||u>vt-3){a[0]=this.sample(t,n,s),a[1]=0,a[2]=0,r[0]=this.sample(e,n,s),r[1]=0,r[2]=0;return}const f=o-c,h=l-u,d=gr(f),m=gr(h),x=xr(f,0),p=xr(h,1);let g=0,w=0,A=0,M=0,y=0,S=0;for(let R=0;R<4;R++){const v=(u-1+R)*vt+c-1,b=t[v],T=t[v+1],I=t[v+2],L=t[v+3],U=e[v],D=e[v+1],z=e[v+2],Q=e[v+3],K=d[0]*b+d[1]*T+d[2]*I+d[3]*L,G=d[0]*U+d[1]*D+d[2]*z+d[3]*Q;g+=m[R]*K,A+=p[R]*K,w+=m[R]*(x[0]*b+x[1]*T+x[2]*I+x[3]*L),M+=m[R]*G,S+=p[R]*G,y+=m[R]*(x[0]*U+x[1]*D+x[2]*z+x[3]*Q)}a[0]=g,a[1]=w/le,a[2]=A/le,r[0]=M,r[1]=y/le,r[2]=S/le}sample(t,e,n){const s=(e+Be)/le-.5,a=(n+Be)/le-.5,r=Math.max(0,Math.min(vt-2,Math.floor(s))),o=Math.max(0,Math.min(vt-2,Math.floor(a))),l=Math.min(1,Math.max(0,s-r)),c=Math.min(1,Math.max(0,a-o)),u=o*vt+r,f=t[u]+(t[u+1]-t[u])*l,h=t[u+vt]+(t[u+vt+1]-t[u+vt])*l;return f+(h-f)*c}update(t,e,n,s){const a=performance.now();t=Math.min(Math.max(t,0),.05);for(let G=0;G<Oe;G++){const B=e[(G+Oe-1)%Oe],X=e[G],H=e[(G+1)%Oe],ot=e[(G+2)%Oe];for(let Lt=0;Lt<Lr;Lt++){const Dt=Lt/Lr,Nt=Dt*Dt,j=Nt*Dt,et=.5*(2*X+(-B+H)*Dt+(2*B-5*X+4*H-ot)*Nt+(-B+3*X-3*H+ot)*j);this.radii[G*Lr+Lt]=Math.min(Be-2*le,Math.max(.05,et*n))}const ct=G/Oe*Rs;this.edgeX[G]=Math.cos(ct)*e[G]*n,this.edgeZ[G]=Math.sin(ct)*e[G]*n}for(let G=0;G<Oe;G++){const B=(G+1)%Oe,X=this.edgeX[B]-this.edgeX[G],H=this.edgeZ[B]-this.edgeZ[G],ot=X*X+H*H;this.segX[G]=X,this.segZ[G]=H,this.segInv[G]=ot>1e-12?1/ot:0,this.segLen[G]=Math.sqrt(ot)}this.indexSegments();let r=0,o=0,l=0,c=0;for(let G=0;G<_e;G++){const B=this.radii[G];r+=B*B,o+=B*B*B*this.cos[G],l+=B*B*B*this.sin[G],c+=B}o=2/3*o/r,l=2/3*l/r,r*=.5*Rs/_e,this.meanRadius=c/_e,this.started||(this.restArea=r,this.cx=o,this.cz=l,this.started=!0);const u=Math.max(1,Math.ceil(t/yM)),f=t/u;if(t>0){const G=(o-this.cx)/t,B=(l-this.cz)/t,X=(G-this.cvx)/t+this.carried.x,H=(B-this.cvz)/t+this.carried.z;this.cx=o,this.cz=l,this.cvx=G,this.cvz=B;const ot=Math.min(1.3,Math.max(.55,Math.pow(this.restArea/r,s.volume))),ct=s.firmness*.55,Lt=s.damping*.7,Dt=s.firmness*.4,Nt=s.damping*.55;for(let ut=0;ut<u;ut++)this.vq+=(ct*(ot-this.q)-Lt*this.vq)*f,this.q+=this.vq*f,this.vsx+=(-Dt*this.sx-Nt*this.vsx-Math.max(-30,Math.min(30,X))*.35)*f,this.vsz+=(-Dt*this.sz-Nt*this.vsz-Math.max(-30,Math.min(30,H))*.35)*f,this.sx+=this.vsx*f,this.sz+=this.vsz*f;this.q=Math.min(1.6,Math.max(.4,this.q));const j=Math.sqrt(this.sx*this.sx+this.sz*this.sz),et=.35;j>et&&(this.sx*=et/j,this.sz*=et/j)}const h=s.thickness*this.q;this.lastH=h,this.lastRef=Math.max(.05,s.thickness);const d=Math.max(.15,.25+.4*s.edge),{gy:m,gv:x,gin:p,tmp:g,u:w,phi:A}=this;let M=0;for(let G=0;G<_e;G++)M=Math.max(M,this.radii[G]);const y=Math.max(1,Math.floor((Be-M)/le)-4),S=Math.min(vt-1,vt-y);this.lo=y,this.hi=S,this.maxRadius=M;for(let G=0;G<vt;G++){const B=-Be+(G+.5)*le,X=G<y||G>=S;for(let H=0;H<vt;H++){const ot=G*vt+H;if(X||H<y||H>=S){A[ot]=1,p[ot]=0,m[ot]=0,x[ot]=0,w[ot]=0,g[ot]=0;continue}const ct=-Be+(H+.5)*le;let Lt=(Math.atan2(B,ct)/Rs+1)%1*_e;const Dt=Math.floor(Lt)%_e;Lt-=Math.floor(Lt);const Nt=this.radii[Dt]*(1-Lt)+this.radii[(Dt+1)%_e]*Lt;A[ot]=Math.sqrt(ct*ct+B*B)-Nt,A[ot]>=0&&p[ot]&&(p[ot]=0,m[ot]=0,x[ot]=0,g[ot]=0)}}this.solveSurface(le*le/(d*d));for(let G=y;G<S;G++){const B=G*vt;for(let X=y;X<S;X++){const H=B+X;if(!(A[H]>=0)&&!p[H]){let ot=0,ct=0,Lt=0;for(let Dt=0;Dt<4;Dt++){const Nt=H+Ho[Dt];p[Nt]&&(ot+=m[Nt],ct+=x[Nt],Lt++)}p[H]=1,m[H]=Lt?ot/Lt:0,x[H]=Lt?ct/Lt:0}}}const R=s.firmness,v=s.damping,b=s.ripple*s.ripple/(le*le);for(let G=0;G<u;G++){for(let B=y;B<S;B++)for(let X=y;X<S;X++){const H=B*vt+X;if(!p[H])continue;const ot=m[H],ct=(p[H-1]?m[H-1]:0)+(p[H+1]?m[H+1]:0)+(p[H-vt]?m[H-vt]:0)+(p[H+vt]?m[H+vt]:0)-4*ot,Lt=x[H-1]+x[H+1]+x[H-vt]+x[H+vt]-4*x[H];x[H]+=(-R*ot-v*x[H]+b*ct)*f+SM*Lt}for(let B=y;B<S;B++){const X=B*vt;for(let H=y;H<S;H++){const ot=X+H;p[ot]&&(m[ot]+=x[ot]*f)}}}for(let G=y;G<S;G++){const B=G*vt;for(let X=y;X<S;X++){const H=B+X;(!Number.isFinite(m[H])||!Number.isFinite(x[H]))&&(m[H]=0,x[H]=0),g[H]=p[H]?m[H]:0}}const T=this.position,I=this.normal,L=Math.max(.05,s.thickness),U=this.su,D=this.se,z=Math.max(0,s.meniscus),Q=(G,B,X,H,ot,ct,Lt,Dt,Nt)=>{if(z>0&&H<z){const zt=z-H,dt=z-Math.sqrt(Math.max(0,z*z-zt*zt));B+=Dt*dt,X+=Nt*dt;let Ht=Dt*(z-dt),ye=zt,Xt=Nt*(z-dt);const jt=Math.sqrt(Ht*Ht+ye*ye+Xt*Xt)||1;Ht/=jt,ye/=jt,Xt/=jt;const se=Eu(.6*z,z,H);ot=Ht+(ot-Ht)*se,ct=ye+(ct-ye)*se,Lt=Xt+(Lt-Xt)*se}const j=Math.min(1.6,H/L),et=j*Math.sqrt(j);T[G*3]=B+this.sx*et,T[G*3+1]=H,T[G*3+2]=X+this.sz*et;const ut=Math.sqrt(ot*ot+ct*ct+Lt*Lt)||1;I[G*3]=ot/ut,I[G*3+1]=ct/ut,I[G*3+2]=Lt/ut},K=(G,B,X,H,ot,ct)=>{const Lt=wM(H),Dt=TM(H),Nt=Math.min(1,H/.45),j=Nt*Nt*(3-2*Nt),et=H<.45?6*Nt*(1-Nt)/.45:0,ut=Math.max(0,h*Lt+D[0]*j),zt=h*Dt*ot+D[1]*j+D[0]*et*ot,dt=h*Dt*ct+D[2]*j+D[0]*et*ct,Ht=Math.sqrt(ot*ot+ct*ct)||1;Q(G,B,X,ut,-zt,1,-dt,-ot/Ht,-ct/Ht)};this.smoothGrad2(w,g,0,0,U,D),K(0,0,0,Math.min(1,Math.max(0,U[0])),U[1],U[2]);for(let G=1;G<=Wi;G++){const B=this.ringS[G];for(let X=0;X<_e;X++){const H=1+(G-1)*_e+X,ot=this.radii[X],ct=B*ot*this.cos[X],Lt=B*ot*this.sin[X];if(G===Wi){const Nt=this.radii[(X+_e-1)%_e],et=(this.radii[(X+1)%_e]-Nt)/(2*Rs/_e),ut=this.cos[X]*ot+this.sin[X]*et,zt=this.sin[X]*ot-this.cos[X]*et,dt=Math.sqrt(ut*ut+zt*zt)||1;Q(H,ct,Lt,0,ut/dt,0,zt/dt,ut/dt,zt/dt);continue}this.smoothGrad2(w,g,ct,Lt,U,D);let Dt=U[0];if(Dt<.3){const Nt=this.wallDistance(ct,Lt);if(Nt<Xi){const j=1-Eu(.35*Xi,Xi,Nt);Dt+=(Nt*Math.sqrt(U[1]*U[1]+U[2]*U[2])-Dt)*j}}K(H,ct,Lt,Math.min(1,Math.max(1e-5,Dt)),U[1],U[2])}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.cost=performance.now()-a}}function wM(i){return Math.sqrt(Math.max(0,i*(2-i)))}function TM(i){return Math.min(60,(1-i)/Math.sqrt(Math.max(1e-6,i*(2-i))))}const AM=[new Float64Array(4),new Float64Array(4)];let RM=0;function gr(i){const t=AM[RM^=1],e=i*i,n=e*i,s=1-i;return t[0]=s*s*s/6,t[1]=(3*n-6*e+4)/6,t[2]=(-3*n+3*e+3*i+1)/6,t[3]=n/6,t}const CM=[new Float64Array(4),new Float64Array(4)];function xr(i,t){const e=CM[t];return e[0]=-((1-i)*(1-i))/2,e[1]=(3*i*i-4*i)/2,e[2]=(-3*i*i+2*i+1)/2,e[3]=i*i/2,e}const PM=i=>.12+.15*Math.min(1,Math.max(0,(i-.616)/(.866-.616))),LM=1.85,Kl={dots:"#ff9a2e",ring:"#38d8ff"};class DM{constructor(t=Math.random){this.random=t}random;uniforms={uEyeOn:{value:0},uEyeStyle:{value:0},uEyeColor:{value:new Yt(Kl.dots)},uEyeCenter:{value:new Ct},uEyeRight:{value:new Ct(1,0)},uEyeUp:{value:new Ct(0,-1)},uEyeSize:{value:.13},uEyeGap:{value:LM},uEyeStretch:{value:1},uBlink:{value:0},uGaze:{value:new Ct},uHappy:{value:0},uShock:{value:0},uSpiral:{value:0},uSpin:{value:0},uHeart:{value:0},uPeek:{value:0},uStar:{value:0}};on=0;blinkAge=-1;nextBlink=2;doubleBlink=!1;pointer=null;wander={x:0,z:.4,next:2};center={x:0,z:0};gaze={x:0,y:0};sway={x:0,z:0};raise=.12;setStyle(t,e){this.uniforms.uEyeStyle.value=t==="dots"?0:1,this.uniforms.uEyeColor.value.set(e||Kl[t])}look(t,e){this.pointer={x:t,z:e,age:0}}update(t,e,n,s,a={x:0,z:0},r=null){const o=this.uniforms;if(this.on+=((e?1:0)-this.on)*(1-Math.exp(-t*6)),o.uEyeOn.value=this.on,this.on<.001)return;const l=s.matrixWorld.elements,c=Math.hypot(l[0],l[2])||1,u=l[0]/c,f=l[2]/c;o.uEyeRight.value.set(u,f),o.uEyeUp.value.set(f,-u);const h=-l[9];if(o.uEyeStretch.value=1+.75*(Math.min(3,1/Math.max(.33,Math.abs(h)))-1),this.raise=PM(Math.abs(h)),r)return this.express(t,n,a,r);o.uHappy.value=o.uShock.value=o.uSpiral.value=o.uHeart.value=o.uPeek.value=o.uStar.value=0,this.nextBlink-=t,this.blinkAge<0&&this.nextBlink<=0&&(this.blinkAge=0,this.doubleBlink=this.random()<.2,this.nextBlink=2.2+this.random()*3.3);let d=0;if(this.blinkAge>=0){this.blinkAge+=t;const U=this.doubleBlink?.42:.16,D=this.blinkAge%.21/.16;d=this.blinkAge<U&&D<1?Math.sin(Math.PI*D):0,this.blinkAge>=U&&(this.blinkAge=-1)}o.uBlink.value=d;const m=Math.max(.3,n.meanRadius);let x,p;if(this.pointer&&(this.pointer.age+=t)<2.5)x=this.pointer.x,p=this.pointer.z;else{if(this.pointer=null,(this.wander.next-=t)<=0){const U=this.random()<.35,D=this.random()*Math.PI*2,z=m*(1.2+this.random()*1.6);this.wander.x=U?-o.uEyeUp.value.x*3:Math.cos(D)*z,this.wander.z=U?-o.uEyeUp.value.y*3:Math.sin(D)*z,this.wander.next=1.4+this.random()*2.8}x=this.wander.x,p=this.wander.z}const g=o.uEyeUp.value.x*this.raise*m,w=o.uEyeUp.value.y*this.raise*m,A=x-g,M=p-w,y=Math.hypot(A,M)||1,S=Math.min(.1*m,y*.12),R=g+A/y*S,v=w+M/y*S,b=1-Math.exp(-t*12);this.center.x+=(R-this.center.x)*b,this.center.z+=(v-this.center.z)*b,n.swayAt(n.height*.85,this.sway),o.uEyeCenter.value.set(a.x+this.center.x+this.sway.x,a.z+this.center.z+this.sway.z);const T=(A*o.uEyeRight.value.x+M*o.uEyeRight.value.y)/y,I=(A*o.uEyeUp.value.x+M*o.uEyeUp.value.y)/y,L=Math.min(1,y/(m*1.5));this.gaze.x+=(T*L-this.gaze.x)*b,this.gaze.y+=(I*L-this.gaze.y)*b,o.uGaze.value.set(this.gaze.x,this.gaze.y),o.uEyeSize.value=.15*m}express(t,e,n,s){const a=this.uniforms,r=Math.max(.3,e.meanRadius),o=Math.cos(s.tilt),l=Math.sin(s.tilt),c=a.uEyeRight.value,u=a.uEyeUp.value,f=c.x*o-c.y*l,h=c.x*l+c.y*o;c.set(f,h),u.set(h,-f),a.uBlink.value=s.blink,a.uHappy.value=s.happy,a.uShock.value=s.shock,a.uSpiral.value=s.spiral,a.uSpin.value=s.spin,a.uHeart.value=s.heart,a.uPeek.value=s.peek,a.uStar.value=s.star??0;const d=1-Math.exp(-t*12),m=(u.x*this.raise+s.gazeX*.1+s.facingX*.26)*r,x=(u.y*this.raise+s.gazeZ*.1+s.facingZ*.26)*r;this.center.x+=(m-this.center.x)*d,this.center.z+=(x-this.center.z)*d,e.swayAt(e.height*.85,this.sway),a.uEyeCenter.value.set(n.x+this.center.x+this.sway.x,n.z+this.center.z+this.sway.z);const p=s.gazeX*c.x+s.gazeZ*c.y,g=s.gazeX*u.x+s.gazeZ*u.y,w=Math.hypot(p,g),A=w>1?1/w:1;this.gaze.x+=(p*A-this.gaze.x)*d,this.gaze.y+=(g*A-this.gaze.y)*d,a.uGaze.value.set(this.gaze.x,this.gaze.y),a.uEyeSize.value=.15*r*(1+.14*s.wide)}}const IM=`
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
`,hn=[{id:"top-left",name:"左上角",x:0,y:0,rx:.38,ry:.4},{id:"top",name:"上方",x:.5,y:0,rx:.36,ry:.36},{id:"top-right",name:"右上角",x:1,y:0,rx:.38,ry:.4},{id:"right",name:"右側",x:1,y:.5,rx:.34,ry:.4},{id:"bottom-right",name:"右下角",x:1,y:1,rx:.38,ry:.4},{id:"bottom",name:"下方",x:.5,y:1,rx:.36,ry:.36},{id:"bottom-left",name:"左下角",x:0,y:1,rx:.38,ry:.4},{id:"left",name:"左側",x:0,y:.5,rx:.34,ry:.4},{id:"center-left",name:"中央左上",x:.43,y:.43,rx:.32,ry:.38},{id:"center-right",name:"中央右上",x:.57,y:.43,rx:.32,ry:.38},{id:"center-bottom",name:"中央下方",x:.5,y:.6,rx:.36,ry:.3}],Zr=[{name:"電光藍",group:"鮮明",color:"#168CFF",brightness:75},{name:"桃紅",group:"鮮明",color:"#EF25DC",brightness:65},{name:"藍紫",group:"鮮明",color:"#6555FF",brightness:80},{name:"青綠",group:"鮮明",color:"#25E8BF",brightness:65},{name:"橘紅",group:"鮮明",color:"#FF7025",brightness:70},{name:"薄荷綠",group:"鮮明",color:"#28DBAC",brightness:65},{name:"淡紫藍",group:"鮮明",color:"#8D9AFF",brightness:75},{name:"冰青藍",group:"鮮明",color:"#25DCEC",brightness:65},{name:"霧灰",group:"柔和",color:"#BDCADB",brightness:70},{name:"柔青",group:"柔和",color:"#83E2E8",brightness:70},{name:"蜜桃",group:"柔和",color:"#FFC5A3",brightness:70},{name:"奶油黃",group:"柔和",color:"#FFF0A1",brightness:65},{name:"柔薄荷",group:"柔和",color:"#A8E8BE",brightness:70},{name:"櫻花粉",group:"柔和",color:"#F6AECA",brightness:70},{name:"天空藍",group:"柔和",color:"#A1C8FF",brightness:75},{name:"淡紫",group:"柔和",color:"#B6BAFF",brightness:75}];function Dc(i="#A1C8FF",t=75,e=!0){return{background:"appearance",enabled:e,brightness:100,zones:Object.fromEntries(hn.map((n,s)=>[n.id,{enabled:!0,color:i,brightness:Math.round(t*(s>=8?1:s%2===0?.8:.9))}]))}}function Xd(i){if(!i||typeof i!="object")return!1;const t=i,e=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<=100;return(t.background===void 0||["appearance","black","white"].includes(t.background))&&typeof t.enabled=="boolean"&&e(t.brightness)&&!!t.zones&&Object.keys(t.zones).length===hn.length&&hn.every(({id:n})=>{const s=t.zones[n];return!!s&&typeof s.enabled=="boolean"&&/^#[0-9a-f]{6}$/i.test(s.color)&&e(s.brightness)})}const UM=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4;function wu(i){return[1,3,5].map(t=>UM(parseInt(i.slice(t,t+2),16)/255))}const NM=[{id:"volume",name:"音量"},{id:"bass",name:"低頻"},{id:"mid",name:"中頻"},{id:"treble",name:"高頻"}];function FM(){return{sources:[],color:"#168CFF",sensitivity:1,strength:.85,release:.6}}function Fn(){return{mode:"fixed",period:4,depth:.6,sensitivity:1.5,beatDepth:.75,zones:{}}}const Dr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));function kM(i,t){const e=Fn();if(!i||typeof i!="object")return e;const n=i,s=(a,r,o,l)=>typeof a=="number"&&Number.isFinite(a)?Dr(a,o,l):r;(n.mode==="breathe"||n.mode==="rhythm")&&(e.mode=n.mode),e.period=s(n.period,4,2,12),e.depth=s(n.depth,.6,0,1),e.sensitivity=s(n.sensitivity,e.sensitivity,.5,3),e.beatDepth=s(n.beatDepth,e.beatDepth,0,1);for(const a of t){const r=n.zones?.[a];if(!r||typeof r!="object")continue;const o=FM();e.zones[a]={sources:NM.map(l=>l.id).filter(l=>Array.isArray(r.sources)&&r.sources.includes(l)),color:typeof r.color=="string"&&/^#[0-9a-f]{6}$/i.test(r.color)?r.color:o.color,sensitivity:s(r.sensitivity,o.sensitivity,.5,3),strength:s(r.strength,o.strength,0,1),release:s(r.release,o.release,.1,3)}}return e}class OM{settings=Fn();phase=0;beat=0;configure(t){t.mode!==this.settings.mode&&this.reset(),this.settings={...Fn(),...structuredClone(t)}}reset(){this.phase=0,this.beat=0}step(t,e){if(!Number.isFinite(t)||t<=0)return;if(t=Math.min(t,.1),this.settings.mode==="breathe"){this.phase=(this.phase+t/this.settings.period)%1;return}if(this.settings.mode!=="rhythm")return;const n=o=>Number.isFinite(o)?Dr(o):0,s=Math.max(n(e.bass),n(e.volume)*.6),a=Dr(.55/this.settings.sensitivity,0,.95),r=Dr((s-a)/(1-a));this.beat+=(r-this.beat)*(1-Math.exp(-t*(r>this.beat?30:7)))}get breatheAlpha(){return this.settings.mode==="breathe"?1-this.settings.depth*(.5-.5*Math.cos(this.phase*Math.PI*2)):1}get beatScale(){return this.settings.mode==="rhythm"?1-this.settings.beatDepth*(1-this.beat):1}}const Wn=hn.length;class BM{uniforms={uResolution:{value:new Ct(1,1)},uViewOffset:{value:new Ct(0,0)},uZoneRect:{value:hn.map(t=>new Ae(t.x,t.y,t.rx*1.4,t.ry*1.4))},uZoneColor:{value:hn.map(()=>new O)},uZoneGain:{value:new Array(Wn).fill(0)},uPulse:{value:new Array(Wn).fill(0)},uPulseColor:{value:hn.map(()=>new O)},uBase:{value:new O},uLightBase:{value:1},uBreathe:{value:0},uLightScale:{value:1},uLightsOn:{value:0}};mesh;lights=null;dynamics=new OM;motion=!1;constructor(){const t=new un({uniforms:this.uniforms,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`${qd}
        void main() {
          vec2 uv = (gl_FragCoord.xy - uViewOffset) / uResolution;
          uv.y = 1.0 - uv.y;
          gl_FragColor = vec4(backdropDisplay(uv), 1.0);
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1});t.toneMapped=!1,this.mesh=new Te(new Kn(2,2),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100}configure(t,e,n){this.lights=t;const s=this.uniforms;s.uBase.value.set(...wu(e)),s.uLightBase.value=n?1:0,hn.forEach((a,r)=>{const o=t.zones[a.id];s.uZoneColor.value[r].set(...wu(o.color)),s.uZoneGain.value[r]=t.enabled&&o.enabled?o.brightness/100*(t.brightness/100):0}),t.enabled||this.dynamics.reset(),this.refreshOn()}refreshOn(){const t=this.uniforms;t.uLightsOn.value=t.uZoneGain.value.some(e=>e>0)||t.uPulse.value.some(e=>e>.001)||t.uBreathe.value>0?1:0,this.mesh.visible=t.uLightsOn.value>0}setMotion(t){this.motion=!!t,t&&this.dynamics.configure(t)}update(t,e){const n=this.uniforms,s=this.lights,a=this.motion&&!!s?.enabled;a&&e&&this.dynamics.step(t,e);const r=this.dynamics,o=a?r.settings.mode:"fixed";n.uBreathe.value=o==="breathe"?(1-r.breatheAlpha)*.32:0,n.uLightScale.value=o==="rhythm"?r.beatScale:1,this.refreshOn()}}const qd=`
uniform vec2 uResolution;
uniform vec2 uViewOffset;
uniform vec4 uZoneRect[${Wn}];
uniform vec3 uZoneColor[${Wn}];
uniform float uZoneGain[${Wn}];
uniform float uPulse[${Wn}];
uniform vec3 uPulseColor[${Wn}];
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
  for (int i = 0; i < ${Wn}; i++) {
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
  for (int i = 0; i < ${Wn}; i++) {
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
  for (int i = 0; i < ${Wn}; i++) {
    if (uPulse[i] <= 0.001) continue;
    light += uPulseColor[i] * clamp(uPulse[i] * pulseShape(uv, i), 0.0, 1.0);
  }
  return light;
}
`;function Sa(i){const t=i,e=(n,s)=>typeof n=="number"&&Number.isFinite(n)?Math.max(0,Math.min(360,n)):s;return{primary:e(t?.primary,200),secondary:e(t?.secondary,40),...typeof t?.opacity=="number"&&Number.isFinite(t.opacity)?{opacity:Math.max(0,Math.min(1,t.opacity))}:{}}}function zM(i,t){if(t%360===0)return i;const[e,n,s]=[1,3,5].map(x=>parseInt(i.slice(x,x+2),16)/255),a=Math.max(e,n,s),r=Math.min(e,n,s),o=a-r,l=(a+r)/2;if(!o)return i;const c=o/(1-Math.abs(2*l-1));let u=(a===e?(n-s)/o+(n<s?6:0):a===n?(s-e)/o+2:(e-n)/o+4)*60;u=((u+t)%360+360)%360;const f=(1-Math.abs(2*l-1))*c,h=f*(1-Math.abs(u/60%2-1)),d=l-f/2;return"#"+(u<60?[f,h,0]:u<120?[h,f,0]:u<180?[0,f,h]:u<240?[0,h,f]:u<300?[h,0,f]:[f,0,h]).map(x=>Math.round((x+d)*255).toString(16).padStart(2,"0")).join("")}const Ci=48,GM=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Tu=["#053458","#035696","#0086e0","#11c9ff","#74f4ff","#e9ffff"],Au=["#58400b","#946015","#df9318","#ffbf38","#ffe5a0","#fff9e9"];class HM{uniforms={uNeonOn:{value:0},uNeonDual:{value:0},uNeonOpacity:{value:1},uNeonPower:{value:0},uNeonSpeed:{value:0},uNeonPhase:{value:0},uNeonAxis:{value:new Ct(1,0)},uNeonLo:{value:0},uNeonSpan:{value:1},uNeonBottom:{value:new Array(Ci+1).fill(0)},uNeonTop:{value:new Array(Ci+1).fill(-1)},uNeonBlue:{value:Tu.map(()=>new O)},uNeonGold:{value:Au.map(()=>new O)},uNeonGlowBlue:{value:new O},uNeonGlowGold:{value:new O},uNeonOrigin:{value:new Ct},uNeonScale:{value:1}};rimColor=new Yt("#ffffff");finish="black";glow=.4;colors={primary:200,secondary:40};previous=[];px=new Float32Array(0);py=new Float32Array(0);interval=0;speed=0;angle=-.25;phase=0;configure(t,e){t!==this.finish&&this.reset(),this.finish=t,this.colors=e;const n=this.uniforms,s=t==="blue-gold";n.uNeonOn.value=t==="black"?0:1,n.uNeonDual.value=s?1:0,n.uNeonOpacity.value=s?e.opacity??1:1;const a=(r,o)=>{const l=new Yt(o);r.set(l.r,l.g,l.b)};Tu.forEach((r,o)=>a(n.uNeonBlue.value[o],this.color(r))),Au.forEach((r,o)=>a(n.uNeonGold.value[o],this.color(r,!0))),a(n.uNeonGlowBlue.value,this.color("#008dff")),a(n.uNeonGlowGold.value,this.color("#ffb12b",!0)),this.rimColor.set(t==="black"?"#ffffff":this.color(s?"#a9efff":"#29d9ff"))}color(t,e=!1){return zM(t,e?this.colors.secondary-40:this.colors.primary-200)}reset(){this.previous=[],this.interval=0,this.speed=0,this.angle=-.25,this.phase=0}update(t,e){if(this.interval+=t,this.interval<1/60)return;const n=this.interval;if(this.interval=0,this.previous.length!==e.length){this.previous=e.map(h=>({x:h.x,y:h.y}));return}let s=0,a=0;for(const h of e)s+=h.x/e.length,a+=h.y/e.length;let r=0,o=0,l=0;const c=Math.cos(this.angle),u=Math.sin(this.angle);for(let h=0;h<e.length;h++){const d=e[h],m=this.previous[h],x=(d.x-m.x)/n,p=(d.y-m.y)/n,g=Math.hypot(x,p),w=Math.max(.001,Math.hypot(d.x-s,d.y-a)),A=Math.max(0,(x*(d.x-s)+p*(d.y-a))/w),M=.7+.3*Math.max(0,(x*c+p*u)/Math.max(.001,g)),y=(A*.8+g*.2)*M;y>r&&(r=y,o=x,l=p)}const f=GM((Math.hypot(o,l)-.08)/3.3);if(this.speed+=(f-this.speed)*(1-Math.exp(-n*(f>this.speed?24:12))),f>.06){const h=Math.atan2(l,o),d=Math.atan2(Math.sin(h-this.angle),Math.cos(h-this.angle));this.angle+=d*(1-Math.exp(-n*9))}this.phase=(this.phase+this.speed*n*.9)%1;for(let h=0;h<e.length;h++)this.previous[h].x=e[h].x,this.previous[h].y=e[h].y}frame(t,e,n){const s=this.uniforms;if(s.uNeonOrigin.value.set(e.x,e.z),s.uNeonScale.value=n,this.finish==="black")return;const a=Math.cos(this.angle),r=Math.sin(this.angle);s.uNeonAxis.value.set(a,r),s.uNeonSpeed.value=this.speed,s.uNeonPhase.value=this.phase,s.uNeonPower.value=1.5*this.glow*(.13+this.speed*.72);const o=t.length;this.px.length<o&&(this.px=new Float32Array(o),this.py=new Float32Array(o));const l=this.px,c=this.py;let u=1/0,f=-1/0;for(let x=0;x<o;x++){const p=t[x];l[x]=p.x*a+p.y*r,c[x]=-p.x*r+p.y*a,u=Math.min(u,l[x]),f=Math.max(f,l[x])}const h=Math.max(1e-4,f-u);s.uNeonLo.value=u,s.uNeonSpan.value=h;const d=[];let m;for(let x=0;x<=Ci;x++){const p=x/Ci,g=u+h*(.06+p*.89);d.length=0;for(let y=0;y<o;y++){const S=(y+1)%o,R=l[y],v=l[S];(R<=g&&v>g||v<=g&&R>g)&&d.push(c[y]+(c[S]-c[y])*(g-R)/(v-R))}if(d.sort((y,S)=>y-S),d.length<2){s.uNeonBottom.value[x]=0,s.uNeonTop.value[x]=-1;continue}let w=d[0],A=d[1],M=1/0;for(let y=0;y+1<d.length;y+=2){const S=d[y],R=d[y+1],v=m===void 0?-(R-S):Math.abs((S+R)*.5-m)-.2*(R-S);v<M&&(M=v,w=S,A=R)}m=(w+A)*.5,s.uNeonBottom.value[x]=w,s.uNeonTop.value[x]=A}}}const Ru=`
uniform float uNeonOn;
uniform float uNeonDual;
uniform float uNeonOpacity;
uniform float uNeonPower;
uniform float uNeonSpeed;
uniform float uNeonPhase;
uniform vec2 uNeonAxis;
uniform float uNeonLo;
uniform float uNeonSpan;
uniform float uNeonBottom[${Ci+1}];
uniform float uNeonTop[${Ci+1}];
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
  float fi = t * ${Ci}.0, f = fract(fi);
  int i0 = int(fi), i1 = min(i0 + 1, ${Ci});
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
`,Jl=1,VM=.62,WM=.5;class XM{mesh;active=!1;length=.25;mask;buffers;halo;haloPass;haloScene=new Ol;white=new si({color:"#ffffff"});fade;quad;ortho=new Wr(-1,1,1,-1,0,1);fadeScene=new Ol;view=new ue;clear=new Yt;uniforms={uTrail:{value:null},uHalo:{value:null},uMask:{value:null},uColor:{value:new Yt("#39FF14")},uResolution:{value:new Ct(1,1)},uOffset:{value:new Ct(0,0)}};constructor(){const t=()=>new Sn(1,1,{type:Bn,depthBuffer:!1});this.mask=new Sn(1,1,{type:mn}),this.buffers=[t(),t()],this.halo=t(),this.white.toneMapped=!1,this.fade=new un({uniforms:{uPrevious:{value:null},uMask:{value:null},uStep:{value:0},uReset:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D uPrevious;
        uniform sampler2D uMask;
        uniform float uStep;
        uniform float uReset;
        varying vec2 vUv;
        void main() {
          float mask = texture2D(uMask, vUv).r;
          float previous = uReset > 0.5 ? 0.0 : texture2D(uPrevious, vUv).r;
          gl_FragColor = vec4(max(previous - uStep, mask), 0.0, 0.0, 1.0);
        }`,depthTest:!1,depthWrite:!1}),this.quad=new Te(new Kn(2,2),this.fade),this.quad.frustumCulled=!1,this.fadeScene.add(this.quad),this.haloPass=new un({uniforms:{uTrail:{value:null},uMask:{value:null},uTexel:{value:new Ct(1,1)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
        }`,depthTest:!1,depthWrite:!1});const e=new Te(new Kn(2,2),this.haloPass);e.frustumCulled=!1,this.haloScene.add(e);const n=new un({uniforms:this.uniforms,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
          float a = clamp(${VM.toFixed(2)} * pow(core, 1.3) + ${WM.toFixed(2)} * halo * (1.0 - now), 0.0, 1.0);
          if (a < 0.003) discard;
          gl_FragColor = vec4(uColor, a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthTest:!1,depthWrite:!1});n.toneMapped=!1,this.mesh=new Te(new Kn(2,2),n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.mesh.visible=!1}configure(t,e,n){t&&!this.active&&(this.reset=!0),this.active=t,this.mesh.visible=t,this.uniforms.uColor.value.set(e),this.length=Math.max(.05,n)}reset=!0;current=0;update(t,e,n,s,a,r){if(!this.active)return;const o=Math.max(1,Math.round(a.x/2)),l=Math.max(1,Math.round(a.y/2));(this.mask.width!==o||this.mask.height!==l)&&(this.mask.setSize(o,l),this.buffers.forEach(p=>p.setSize(o,l)),this.halo.setSize(o,l),this.reset=!0),n.updateMatrixWorld();const c=!this.view.equals(n.matrixWorld);this.view.copy(n.matrixWorld);const u=n.layers.mask,f=e.background,h=e.overrideMaterial,d=t.getClearAlpha();t.getClearColor(this.clear),n.layers.set(Jl),e.overrideMaterial=this.white,e.background=null,t.setRenderTarget(this.mask),t.setClearColor(0,1),t.clear(),t.render(e,n),n.layers.mask=u,e.overrideMaterial=h,e.background=f;const m=this.buffers[this.current],x=this.buffers[1-this.current];this.fade.uniforms.uPrevious.value=m.texture,this.fade.uniforms.uMask.value=this.mask.texture,this.fade.uniforms.uStep.value=Math.min(1,Math.max(0,s)/this.length),this.fade.uniforms.uReset.value=this.reset||c?1:0,t.setRenderTarget(x),t.render(this.fadeScene,this.ortho),this.haloPass.uniforms.uTrail.value=x.texture,this.haloPass.uniforms.uMask.value=this.mask.texture,this.haloPass.uniforms.uTexel.value.set(1/o,1/l),t.setRenderTarget(this.halo),t.render(this.haloScene,this.ortho),t.setRenderTarget(null),t.setClearColor(this.clear,d),this.current=1-this.current,this.reset=!1,this.uniforms.uTrail.value=x.texture,this.uniforms.uMask.value=this.mask.texture,this.uniforms.uHalo.value=this.halo.texture,this.uniforms.uResolution.value.copy(a),this.uniforms.uOffset.value.copy(r)}}const Ic=[{id:"black",name:"黑色亮面",paid:!1},{id:"matte",name:"霧面墨玉",paid:!1},{id:"white-blue",name:"單色流光",paid:!0},{id:"blue-gold",name:"雙色流光",paid:!0},{id:"trail",name:"疾影",paid:!0},{id:"mercury",name:"液態水銀",paid:!0},{id:"iridescent",name:"幻彩油膜",paid:!0},{id:"magma",name:"熔岩餘燼",paid:!0}],Ds={color:"#39FF14",length:.25},ts={enabled:!0,color:"#3a352e",opacity:.22,distance:18,softness:14},pa={primary:200,secondary:40},ma={primary:210,secondary:305,opacity:1};function qM(){return{...Dc(void 0,void 0,!1),background:"white"}}function Uc(){return{finish:"black",colors:{...pa},dualColors:{...ma},trail:{...Ds},lights:qM(),backdrop:null}}const YM=i=>Ic.some(t=>t.id===i);function Cu(i){const t=Uc(),e=i;if(!e||typeof e!="object")return t;if(e.finish==="neon"?t.finish="white-blue":YM(e.finish)&&(t.finish=e.finish),typeof e.backdrop=="string"&&/^#[0-9a-f]{6}$/i.test(e.backdrop)&&(t.backdrop=e.backdrop),e.trail&&typeof e.trail=="object"){const n=e.trail;typeof n.color=="string"&&/^#[0-9a-f]{6}$/i.test(n.color)&&(t.trail.color=n.color),typeof n.length=="number"&&Number.isFinite(n.length)&&(t.trail.length=Math.max(.1,Math.min(.6,n.length)))}if(e.colors&&(t.colors=Sa(e.colors)),e.dualColors){const n=Sa(e.dualColors);t.dualColors={...n,opacity:n.opacity??1}}return Xd(e.lights)&&(t.lights={...e.lights,background:"white"}),t}function Yd(i){return kM(i,hn.map(t=>t.id))}function $M(i){const t=i,e=(n,s,a)=>typeof n=="number"&&Number.isFinite(n)?Math.max(0,Math.min(a,n)):s;return{enabled:typeof t?.enabled=="boolean"?t.enabled:!0,color:typeof t?.color=="string"&&/^#[0-9a-f]{6}$/i.test(t.color)?t.color:ts.color,opacity:e(t?.opacity,ts.opacity,1),distance:e(t?.distance,ts.distance,80),softness:e(t?.softness,ts.softness,32)}}const ZM=i=>i.finish==="blue-gold"?i.dualColors:i.colors,Pu=Math.PI*2,Lu=48,KM=new O(0,1,0),Vo=1,La={music:10,pet:17.2},jl=90;class JM{constructor(t){this.canvas=t;const e=new C_({canvas:t,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=cn,e.toneMapping=dc,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Fs,this.renderer=e,this.scene.add(this.backdrop.mesh),this.matcap=Go(.6),this.material=new bm({matcap:this.matcap}),this.material.toneMapped=!1,this.material.onBeforeCompile=u=>{u.uniforms.uRim=this.rim,u.uniforms.uMeniscus=this.meniscus,u.uniforms.uReference=this.reference,u.uniforms.uRimColor=this.rimColor,u.uniforms.uSurfaceMode=this.surfaceMode,u.uniforms.uSurfaceEnergy=this.surfaceEnergy,u.uniforms.uSurfaceTime=this.surfaceTime,Object.assign(u.uniforms,this.eyes.uniforms,this.backdrop.uniforms,this.neon.uniforms),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying float vHeight;
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
#ifdef USE_INSTANCING
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif
vHeight = vWorld.y;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform float uRim;
uniform vec3 uRimColor;
uniform float uMeniscus;
uniform mat3 uReference;
uniform float uSurfaceMode;
uniform float uSurfaceEnergy;
uniform float uSurfaceTime;
varying float vHeight;
varying vec3 vWorld;
`+IM+qd+Ru).replace("vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;",`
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
          #include <opaque_fragment>`)},this.body=new EM(this.material),this.body.mesh.layers.enable(Jl),this.scene.add(this.body.mesh),this.scene.add(this.trail.mesh);const n=new Br(1,28,18);this.drops=new dm(n,this.material,Lu),this.drops.castShadow=!0,this.drops.count=0,this.drops.layers.enable(Jl),this.drops.frustumCulled=!1,this.scene.add(this.drops),this.toyGroup=new ks;const s=new Te(new Br(.16,24,18),new si({color:"#ffd166"}));s.position.y=.16,s.castShadow=!0,this.toyRing=new Te(new ya(.2,.3,32),new si({color:"#ff9a2e",transparent:!0,opacity:.65,side:An,depthWrite:!1})),this.toyRing.rotation.x=-Math.PI/2,this.toyRing.position.y=.008,this.toyGroup.add(s,this.toyRing),this.toyGroup.visible=!1,this.scene.add(this.toyGroup);const a=new Cc(.11,1),r=new ya(.14,.21,24);for(let u=0;u<3;u++){const f=new ks,h=new Te(a,new si({color:"#ffd166"}));h.position.y=.14,h.castShadow=!0;const d=new Te(r,new si({color:"#5ce1e6",transparent:!0,opacity:.55,side:An,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.009,f.add(h,d),f.visible=!1,this.scene.add(f),this.foodMeshes.push({group:f,core:h,ring:d})}this.careRing=new Te(new ya(.88,1,48),new si({color:"#5ce1e6",transparent:!0,opacity:0,side:An,depthWrite:!1})),this.careRing.rotation.x=-Math.PI/2,this.careRing.position.y=.012,this.careRing.visible=!1,this.scene.add(this.careRing),this.key=new Am("#ffffff",0),this.key.position.set(-3.5,9,4.5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1536,1536),this.key.shadow.radius=14,this.key.shadow.blurSamples=16,this.key.shadow.bias=-4e-4;const o=this.key.shadow.camera;o.left=-7,o.right=7,o.top=7,o.bottom=-7,o.near=1,o.far=24,this.scene.add(this.key),this.scene.add(this.key.target),this.lightOffset.copy(this.key.position);const l=new Te(new Ac(1,64),new mm({color:"#3a352e",opacity:.22}));l.scale.setScalar(6.5),l.rotation.x=-Math.PI/2,l.receiveShadow=!0,this.scene.add(l),this.ground=l;const c=new un({uniforms:this.neon.uniforms,vertexShader:"varying vec3 vWorld; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vWorld;
${Ru}
        void main() {
          vec4 light = neonLight(vWorld.xz);
          if (light.a < 0.002) discard;
          gl_FragColor = vec4(light.rgb / light.a, light.a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1});c.toneMapped=!1,this.glow=new Te(new Kn(13,13),c),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.004,this.glow.visible=!1,this.scene.add(this.glow),this.contact=new Te(new Kn(1,1),new si({map:jM(),transparent:!0,depthWrite:!1,opacity:.55,color:"#1b1814"})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.002,this.contact.renderOrder=-1,this.scene.add(this.contact),this.controls=new nM(this.camera,t),this.controls.enablePan=!1,this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enableZoom=!1,this.controls.minDistance=4,this.controls.maxDistance=24,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2-.12,this.controls.target.set(0,.25,0),this.controls.addEventListener("start",()=>{this.dragging=!0}),this.controls.addEventListener("end",()=>{this.dragging=!1}),this.camera.position.set(0,.25,this.distance),this.setElevation(this.elevation)}canvas;renderer;scene=new Ol;camera=new yn(30,1,.1,100);controls;body;eyes=new DM;backdrop=new BM;neon=new HM;trail=new XM;lastDt=1/60;rimColor={value:new Yt("#ffffff")};ground;glow;material;matcap;matcapVariant="chrome";gloss=-1;rim={value:1};meniscus={value:0};surfaceMode={value:0};surfaceEnergy={value:0};surfaceTime={value:0};reference={value:QM(38)};drops;toyGroup;toyRing;foodMeshes=[];careRing;key;contact;matrix=new ue;quat=new di;dropPos=new O;dropScale=new O;offset=new O;spherical=new zl;lightOffset=new O;region=null;clearAll=!1;width=0;height=0;focus=new O;focusNdc=new O;elevation=jl;azimuth=0;drift=!1;driftTime=0;driftLast={azimuth:0,polar:0};dragging=!1;distance=La.music;distanceTarget=La.music;setElevation(t){this.elevation=t;const e=es.degToRad(Math.min(89.9,t)),n=this.controls?.target??new O(0,.25,0),s=this.camera.position.clone().sub(n);Math.hypot(s.x,s.z)>.001&&(this.azimuth=Math.atan2(s.x,s.z));const a=s.length()>.1?s.length():this.distance;this.camera.position.set(n.x+Math.sin(this.azimuth)*Math.cos(e)*a,n.y+Math.sin(e)*a,n.z+Math.cos(this.azimuth)*Math.cos(e)*a),this.camera.lookAt(n),this.controls?.update()}setDrift(t){t!==this.drift&&(this.drift=t,this.driftTime=0,this.driftLast={azimuth:0,polar:0})}sway(t){if(!this.drift||this.dragging)return;this.driftTime+=t;const e=this.driftTime,n=Math.min(1,e/6),s=n*.45*Math.sin(Pu*e/48),a=n*.38*(1-Math.cos(Pu*e/67))/2,r=s-this.driftLast.azimuth,o=a-this.driftLast.polar;this.driftLast={azimuth:s,polar:a};const l=this.controls.target,c=this.offset.copy(this.camera.position).sub(l);this.spherical.setFromVector3(c),this.spherical.theta+=r,this.spherical.phi=es.clamp(this.spherical.phi+o,Math.max(.05,this.controls.minPolarAngle),this.controls.maxPolarAngle),this.camera.position.copy(l).add(c.setFromSpherical(this.spherical))}setDistance(t){this.distanceTarget=t}resetView(){this.camera.position.set(0,.25,this.distanceTarget),this.setElevation(jl)}setLook(t){this.rim.value=Math.max(0,t.rim);const e=es.clamp(t.gloss,0,1);Math.abs(e-this.gloss)<.005||(this.gloss=e,Go(e,this.matcap,this.matcapVariant))}setFinish(t){const e=t.backdrop??(t.finish==="black"||t.finish==="matte"?"#e9e7e3":"#f2f4f6");this.backdrop.configure(t.lights,e,!0);const n=t.finish==="white-blue"||t.finish==="blue-gold";this.neon.configure(n?t.finish:"black",ZM(t)),this.rimColor.value.copy(t.finish==="magma"?new Yt("#ff8a2b"):t.finish==="mercury"?new Yt("#9bb0c6"):this.neon.rimColor),this.glow.visible=n,this.trail.configure(t.finish==="trail",t.trail.color,t.trail.length);const s=t.finish==="mercury"?"mercury":t.finish==="matte"?"matte":"chrome";s!==this.matcapVariant&&(this.matcapVariant=s,Go(Math.max(0,this.gloss<0?.6:this.gloss),this.matcap,s)),this.surfaceMode.value=t.finish==="iridescent"?1:t.finish==="magma"?2:t.finish==="mercury"?3:0,this.renderer.setClearColor(e)}setSurfaceEnergy(t){this.surfaceEnergy.value=Math.max(0,Math.min(1.5,t))}setToy(t,e=0,n=0){if(this.toyGroup.visible=t,!t)return;const s=1+.16*Math.sin(this.surfaceTime.value*6);this.toyGroup.position.set(e,0,n),this.toyRing.scale.setScalar(s)}setFoods(t){const e=this.surfaceTime.value;for(let n=0;n<this.foodMeshes.length;n++){const s=this.foodMeshes[n],a=t[n];if(s.group.visible=!!a,!a)continue;const r=Math.min(1,a.age/.18),o=.13+.045*Math.sin(e*5.2+n*2.1);s.group.position.set(a.x,0,a.z),s.core.position.y=o,s.core.rotation.set(e*1.4+n,e*2.1+n,0),s.core.scale.setScalar(r*(a.rich?1.18:.94)),s.core.material.color.set(a.rich?"#ff9f43":"#ffd166"),s.ring.material.color.set(a.rich?"#ff9f43":"#5ce1e6"),s.ring.scale.setScalar(r*(1+.14*Math.sin(e*6+n*1.7)))}}setCareRing(t,e=0,n=0,s="#5ce1e6"){if(t<0||t>=1){this.careRing.visible=!1;return}this.careRing.visible=!0,this.careRing.position.set(e,.012,n);const a=1-(1-t)*(1-t);this.careRing.scale.setScalar(.35+a*2.45);const r=this.careRing.material;r.color.set(s),r.opacity=Math.sin(Math.PI*t)*.72}setShadow(t){const e=this.ground.material;e.color.set(t.color),e.opacity=t.opacity,this.ground.visible=t.enabled&&t.opacity>0;const n=Math.hypot(3.5,4.5),s=t.distance/18*n,a=new O(-3.5/n*s,9,4.5/n*s).normalize();this.lightOffset.copy(a.multiplyScalar(Math.hypot(3.5,9,4.5))),this.key.position.copy(this.lightOffset),this.key.shadow.radius=Math.max(1,t.softness),this.key.shadow.blurSamples=t.softness<1?4:16;const r=this.contact.material;r.visible=t.enabled,r.opacity=Math.min(1,.55*t.opacity/.22),r.color.set(t.color).multiplyScalar(.45)}resize(){const t=this.canvas.clientWidth,e=this.canvas.clientHeight;return!t||!e||t===this.width&&e===this.height?!1:(this.width=t,this.height=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=t/e<.8?54:30,this.camera.clearViewOffset(),this.clearAll=!0,!0)}update(t,e,n,s,a,r=null,o){this.lastDt=t,this.surfaceTime.value+=t;const l=r?{x:r.x,z:r.z}:{x:0,z:0};this.body.mesh.position.set(l.x,0,l.z),this.body.carried.x=(r?.ax??0)+(o?.ax??0),this.body.carried.z=(r?.az??0)+(o?.az??0),this.body.update(t,e,n*Vo,a),this.camera.updateMatrixWorld(),this.eyes.update(t,!!r,this.body,this.camera,l,r?.expression??null),this.meniscus.value=Math.max(0,a.meniscus);const c=this.body.meanRadius;this.contact.scale.set(c*2.7,c*2.7,1),this.contact.position.set(l.x,.002,l.z),this.glow.position.set(l.x,.004,l.z);let u=this.body.maxRadius;const f=n*Vo;for(const y of s)u=Math.max(u,Math.hypot(y.x*f-l.x,y.y*f-l.z)+Math.max(y.rx,y.ry)*f*Math.max(.01,a.dropSize/100));this.key.position.set(l.x+this.lightOffset.x,this.lightOffset.y,l.z+this.lightOffset.z),this.key.target.position.set(l.x,0,l.z);const h=this.lightOffset,d=Math.hypot(h.x,h.z),m=this.body.height*1.6*d/Math.max(.1,h.y);this.ground.scale.setScalar(Math.min(6.5,u+m+.6)),this.ground.position.set(l.x,0,l.z),this.focus.set(l.x,.2,l.z);let x=0;const p=n*Vo,g=Math.max(.01,a.dropSize/100);for(const y of s){if(x>=Lu)break;if(y.ry*p<.004)continue;const S=y.rx*p*g,R=y.ry*p*g,v=Math.min(S,R)*.8;this.quat.setFromAxisAngle(KM,-y.angle),this.matrix.compose(this.dropPos.set(y.x*p,v*.72,y.y*p),this.quat,this.dropScale.set(S,v,R)),this.drops.setMatrixAt(x++,this.matrix)}this.drops.count=x,this.drops.instanceMatrix.needsUpdate=!0,this.sway(t);const w=this.controls.target,A=this.offset.copy(this.camera.position).sub(w),M=A.length();if(Math.abs(M-this.distanceTarget)>.001){const y=Math.abs(M-this.distanceTarget)<.01?this.distanceTarget:M+(this.distanceTarget-M)*(1-Math.exp(-t*5));this.camera.position.copy(w).add(A.multiplyScalar(y/M))}this.controls.update()}setRegion(t){t&&this.region&&t.x===this.region.x&&t.y===this.region.y&&t.w===this.region.w&&t.h===this.region.h&&t.zoom===this.region.zoom||!t&&!this.region||(this.region=t,this.clearAll=!0,t||this.camera.clearViewOffset())}render(){const t=this.renderer,e=this.width,n=this.height,s=t.getPixelRatio();if(!e||!n)return;const a=this.backdrop.uniforms.uResolution.value,r=this.backdrop.uniforms.uViewOffset.value;if(this.clearAll&&(t.setScissorTest(!1),t.setViewport(0,0,e,n),t.clear(),this.clearAll=!1),this.region){const o=this.region,l=n-o.y-o.h;this.camera.clearViewOffset(),this.focusNdc.copy(this.focus).project(this.camera);const c=(this.focusNdc.x+1)/2*e,u=(1-this.focusNdc.y)/2*n,f=o.zoom??1;this.camera.setViewOffset(e*f,n*f,c*f-o.w/2,u*f-o.h/2,o.w,o.h),t.setViewport(o.x,l,o.w,o.h),t.setScissor(o.x,l,o.w,o.h),t.setScissorTest(!0),a.set(Math.round(o.w*s),Math.round(o.h*s)),r.set(Math.round(o.x*s),Math.round(l*s))}else t.setScissorTest(!1),t.setViewport(0,0,e,n),t.getDrawingBufferSize(a),r.set(0,0);this.trail.update(t,this.scene,this.camera,this.lastDt,a,r),t.render(this.scene,this.camera)}toNdc(t,e,n){const s=this.canvas.getBoundingClientRect(),a=this.region,r=t-s.left-(a?.x??0),o=e-s.top-(a?.y??0),l=a?.w??s.width,c=a?.h??s.height;return n.set(r/l*2-1,-(o/c)*2+1)}}function jM(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(0,0,0,0.9)"),n.addColorStop(.35,"rgba(0,0,0,0.55)"),n.addColorStop(.62,"rgba(0,0,0,0.12)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new Sd(t);return s.colorSpace=cn,s}function QM(i){const t=es.degToRad(i),e=new yn;return e.position.set(0,Math.sin(t),Math.cos(t)),e.lookAt(0,0,0),e.updateMatrixWorld(!0),new Wt().setFromMatrix4(e.matrixWorldInverse)}const ty={"Idle Breathe":"陪在你身邊","Random Glance":"看看旁邊","Notice User":"注意到你了","Curious Approach":"讓我看看",Recoil:"嚇了一跳","Happy Bounce":"好開心","Sleepy Settle":"打瞌睡中","Wake Up":"醒來陪你"},be=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Mn=i=>(i=be(i),i*i*(3-2*i));class ey{constructor(t=Math.random,e="original"){this.random=t,this.personality=e,this.nextGlance=1+t()}random;personality;state="Idle Breathe";phase="reach";energy=1;autonomousTrip=!1;summoned=!1;get summoning(){return this.summoned}get travelling(){return this.summoned||this.autonomousTrip&&this.state==="Curious Approach"&&this.phase==="follow"}summonFacing={x:0,y:0};summonStyle="call";summon(t=0,e=0,n="call"){this.summoned=!0,this.autonomousTrip=!1,this.pressed=!1,this.taps=[],this.tapReaction=!1,this.pointer={x:t,y:e},this.awakeGrace=Math.max(this.awakeGrace,6),this.summonStyle=n,this.watching=!1,this.sleepTouch=!1,n==="hold"&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"?this.enter("Curious Approach"):this.enter(this.state==="Sleepy Settle"||this.state==="Wake Up"?"Wake Up":"Notice User")}watching=!1;watch(t,e){this.summoned=!1,this.autonomousTrip=!1,this.pointer={x:t,y:e},this.watching=!0,this.awakeGrace=Math.max(this.awakeGrace,6),this.enter(this.state==="Sleepy Settle"?"Wake Up":"Notice User")}unwatch(){this.watching&&(this.watching=!1,this.state==="Notice User"&&this.enter("Idle Breathe"))}stunned=0;stun(t){this.stunned=Math.max(this.stunned,t)}dragDamp=0;sleepTouch=!1;sleepTapAt=-9;peekUntil=0;startleAt=-9;get asleep(){return this.state==="Sleepy Settle"}get peek(){const t=this.peekUntil-this.time;return t<=0?0:Math.min(1,t/.25,(1.4-t)/.15)}get startled(){return this.time-this.startleAt<.55}startleSound(){if(this.summoned=!1,this.autonomousTrip=!1,this.state==="Sleepy Settle"){this.startleAt=this.time,this.enter("Wake Up");return}this.recoilDirection={x:0,y:-1},this.enter("Recoil")}noticeSound(){if(this.state==="Sleepy Settle"){this.peekUntil=this.time+1.4;return}["Idle Breathe","Random Glance"].includes(this.state)&&(this.pointer={x:this.body.x,y:this.body.y+this.body.radius*1.4},this.autonomousTrip=!1,this.enter("Notice User"))}celebrate(){this.summoned=!1,this.autonomousTrip=!1,this.awakeGrace=Math.max(this.awakeGrace,5),this.enter("Happy Bounce")}toggleNap(){return this.summoned=!1,this.autonomousTrip=!1,this.watching=!1,this.sleepTouch=!1,this.state==="Sleepy Settle"?(this.awakeGrace=Math.max(this.awakeGrace,6),this.enter("Wake Up"),!1):(this.energy=Math.min(this.energy,.72),this.enter("Sleepy Settle"),!0)}welcomeBack(){this.state!=="Sleepy Settle"&&(this.summoned=!1,this.autonomousTrip=!1,this.awakeGrace=Math.max(this.awakeGrace,4),this.enter("Happy Bounce"))}trip="walk";nextRun=!1;nextSteps=!0;stepRoute={x:0,y:0,dx:0,dy:0};tripDuration=6;inspectDuration=1;resting=!1;tapReaction=!1;wakeShape={x:1,y:1,bounce:0};awakeGrace=0;get charging(){return this.state==="Sleepy Settle"&&this.age>=4}get running(){return this.state==="Curious Approach"&&this.autonomousTrip&&this.trip==="run"&&this.phase==="follow"}get status(){let t=ty[this.state];return this.summoned&&this.state!=="Wake Up"&&(t="來找你了"),this.state==="Curious Approach"&&this.autonomousTrip&&(t=this.phase==="inspect"?"觀察一下":this.trip==="run"?"小跑一下":this.trip==="steps"?"一步一步走":"散步探索"),this.state==="Sleepy Settle"?t=this.charging?"睡眠充電中":"找個地方睡覺":this.state==="Idle Breathe"&&this.resting&&(t=this.energy<.2?"玩累了，趴一下":"趴著休息"),{label:t,energy:Math.round(this.energy*100),charging:this.charging}}pose={gazeX:0,gazeY:0,facingX:0,facingY:0,openness:1,tilt:0,size:1,squashX:1,squashY:1,bounce:0,excitement:0,reach:.32};time=0;age=0;nextGlance;gaze={x:0,y:0};pointer={x:0,y:0};pressed=!1;downAt=0;downPoint={x:0,y:0};moved=0;onBody=!1;taps=[];recoilUntil=0;happyUntil=0;hoverUntil=0;phaseAge=0;corner={x:1,y:1};anchor={x:0,y:0};recoilDirection={x:0,y:1};wakeSize=.7;body={x:0,y:0,vx:0,vy:0,width:800,height:600,radius:100,autonomous:!0};enter(t){const e=this.state;this.state=t,this.age=0,this.anchor={x:this.body.x,y:this.body.y},t==="Idle Breathe"&&(this.resting=["Curious Approach","Happy Bounce","Recoil"].includes(e),this.nextGlance=this.resting?1.7+this.random()*.6:1+this.random()*.5),t==="Curious Approach"&&(this.phase="reach",this.phaseAge=0),t==="Sleepy Settle"&&(this.corner={x:this.body.x<0?-1:1,y:1},this.autonomousTrip=!1),t==="Wake Up"&&(this.awakeGrace=4,this.wakeSize=this.pose.size,this.wakeShape={x:this.pose.squashX,y:this.pose.squashY,bounce:this.pose.bounce},this.nextRun=!1)}startTrip(){this.autonomousTrip=!0,this.inspectDuration=.8+this.random()*.7,this.trip=this.nextRun&&this.energy>.2?"run":this.nextSteps?"steps":"walk",this.nextRun=!this.nextRun,this.trip!=="run"&&(this.nextSteps=!this.nextSteps),this.tripDuration=this.trip==="steps"?4.8:this.trip==="run"?2.2+this.random():5+this.random()*2;const t=this.body,e=this.pointer.x-t.x,n=this.pointer.y-t.y,s=Math.max(1,Math.hypot(e,n)),a=Math.min(s,t.radius*1.6);this.stepRoute={x:t.x,y:t.y,dx:e/s*a,dy:n/s*a},this.enter("Curious Approach")}pickTarget(){const t=this.body,e=Math.max(0,t.width/2-t.radius*1.55),n=Math.max(0,t.height/2-t.radius*1.65);this.pointer={x:(t.x>0?-1:1)*e*(.6+this.random()*.35),y:(t.y>0?-1:1)*n*(.3+this.random()*.6)}}touch(t,e,n){if(n&&(this.summoned=!1,this.tapReaction=!1),this.pointer={x:t,y:e},this.autonomousTrip=!1,!n){this.moved=Math.max(this.moved,Math.hypot(t-this.downPoint.x,e-this.downPoint.y)),this.sleepTouch&&this.moved>this.body.radius*1.2&&(this.sleepTouch=!1,this.enter("Wake Up"));return}if(this.pressed=!0,this.downAt=this.time,this.downPoint={x:t,y:e},this.moved=0,this.onBody=Math.hypot(t-this.body.x,e-this.body.y)<this.body.radius*this.pose.size*1.3,this.state==="Sleepy Settle"){this.sleepTouch=!0;return}this.state==="Wake Up"||this.state==="Recoil"||this.enter("Notice User")}release(t=!1){if(!this.pressed)return;if(this.pressed=!1,this.sleepTouch){this.sleepTouch=!1,!t&&this.time-this.downAt<.3&&this.moved<10&&this.onBody&&(this.time-this.sleepTapAt<.45?(this.sleepTapAt=-9,this.peekUntil=0,this.startleAt=this.time,this.enter("Wake Up")):(this.sleepTapAt=this.time,this.peekUntil=this.time+1.4));return}if(t){this.taps=[],this.tapReaction=!1,this.state!=="Sleepy Settle"&&this.enter("Idle Breathe");return}if(this.state==="Recoil"||this.state==="Wake Up"){this.taps=[];return}const e=this.time-this.downAt;if(e<.3&&this.moved<10&&this.onBody){if(this.tapReaction=!0,this.taps=this.taps.filter(n=>this.time-n<.85),this.taps.push(this.time),this.taps.length>=3&&this.time>=this.recoilUntil){const n=this.body.x-this.pointer.x,s=this.body.y-this.pointer.y,a=Math.max(1,Math.hypot(n,s));this.recoilDirection={x:n/a,y:Math.hypot(n,s)<1?1:s/a},this.enter("Recoil"),this.recoilUntil=this.time+3,this.taps=[];return}}else this.taps=[],this.tapReaction=!1;e>.55&&Math.hypot(this.body.x-this.pointer.x,this.body.y-this.pointer.y)<this.body.radius*1.25&&this.time>=this.happyUntil&&this.random()<.75&&(this.enter("Happy Bounce"),this.happyUntil=this.time+6)}hover(t,e){this.pressed||this.time<this.hoverUntil||!["Idle Breathe","Random Glance"].includes(this.state)||Math.hypot(t-this.body.x,e-this.body.y)>this.body.radius*2.5||(this.pointer={x:t,y:e},this.autonomousTrip=!1,this.hoverUntil=this.time+6,this.enter("Notice User"))}step(t,e){if(t=be(t,0,.05),this.body=e,this.time+=t,this.age+=t,this.phaseAge+=t,this.awakeGrace=Math.max(0,this.awakeGrace-t),this.charging)this.energy=be(this.energy+t/15);else if(this.state!=="Sleepy Settle"&&this.state!=="Wake Up"){const T=be(Math.hypot(e.vx,e.vy)/Math.max(1,e.radius),0,3),I=this.running?.022+T*.012:this.state==="Curious Approach"?.008+T*.01:this.state==="Happy Bounce"||this.state==="Recoil"?.02:.004;this.energy=be(this.energy-t*I)}if(this.stunned>0&&(this.stunned=Math.max(0,this.stunned-t),!this.pressed&&!this.summoned&&!this.watching&&this.state!=="Sleepy Settle"&&(this.state!=="Idle Breathe"&&this.enter("Idle Breathe"),this.resting=!1,this.age=0,this.autonomousTrip=!1)),!e.autonomous&&!this.pressed&&["Random Glance","Sleepy Settle"].includes(this.state)&&this.enter("Idle Breathe"),!e.autonomous&&this.autonomousTrip&&(this.autonomousTrip=!1,this.enter("Idle Breathe")),e.autonomous&&!this.summoned&&!this.pressed&&this.energy<=0&&this.awakeGrace===0&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&this.state!=="Recoil"&&this.enter("Sleepy Settle"),this.state==="Idle Breathe"&&e.autonomous&&this.age>=this.nextGlance?(this.pickTarget(),this.gaze={x:be((this.pointer.x-e.x)/e.radius,-1,1),y:be((this.pointer.y-e.y)/e.radius,-.6,.6)},this.enter("Random Glance")):this.state==="Random Glance"&&this.age>.32?this.startTrip():this.state==="Notice User"&&this.age>.32&&!this.watching?this.tapReaction?(this.tapReaction=!1,this.time>=this.happyUntil&&this.random()<.65?(this.enter("Happy Bounce"),this.happyUntil=this.time+6):this.enter("Idle Breathe")):this.enter("Curious Approach"):this.state==="Recoil"&&this.age>.65?this.enter(this.pressed?"Notice User":"Idle Breathe"):this.state==="Happy Bounce"&&this.age>.85?this.enter("Idle Breathe"):this.charging&&this.energy>=1?this.enter("Wake Up"):this.state==="Wake Up"&&this.age>.95&&this.enter(this.watching?"Notice User":this.pressed||this.summoned?"Curious Approach":"Idle Breathe"),this.summoned){const T=Math.max(0,e.width/2-e.radius*1.3),I=Math.max(0,e.height/2-e.radius*1.3);this.pointer={x:be(this.pointer.x,-T,T),y:be(this.pointer.y,-I,I)}}const n=e.radius,s=this.pointer.x-e.x,a=this.pointer.y-e.y,r=Math.hypot(s,a);let o=e.x,l=e.y,c=!1,u=.65,f=!1,h=0,d=0,m=0,x=0,p=1,g=0,w=1,A=1,M=1,y=0,S=.03,R=.3;if(this.state==="Idle Breathe"&&!this.pressed&&(f=!0,this.resting)){const T=Mn(this.age/.45)*(1-Mn((this.age-(this.nextGlance-.28))/.28));A=1+.23*T,M=1-.4*T,y=-.32*T,R=.06,h=.38*Math.sin(be((this.age-.4)/1.1)*Math.PI)*T,d=.1*T,p=.94,S=.015}if(this.state==="Random Glance"){const T=Mn(this.age/.22);h=this.gaze.x*T,d=this.gaze.y*T,g=h*.055*Mn((this.age-.18)/.3),o=this.anchor.x,l=this.anchor.y,c=!1,f=!0,u=0}if(["Notice User","Curious Approach","Wake Up"].includes(this.state)&&(h=be(s/(n*1.2),-1,1),d=be(a/(n*1.2),-1,1),g=h*.035),this.state==="Notice User"){const T=Math.sin(Math.PI*be(this.age/.32));A=1+.1*T,M=1-.12*T,y=-.06*T,p=1-.18*T,S=.18,R=.1,f=!0,this.watching&&(g=h*.09,r>n*.12&&(m=s/r*.45,x=a/r*.45))}if(this.summoned&&(r>n*.12&&(this.summonFacing={x:s/r,y:a/r}),m=this.summonFacing.x,x=this.summonFacing.y,h=m,d=x,g=m*.045,f=!0),this.state==="Curious Approach"&&this.summoned){const T=this.summonStyle==="hold";o=this.pointer.x,l=this.pointer.y,c=this.age>=.02,f=!c,u=c?T?1.7:1.1:0,R=T?.12:.35,S=.4,y=T?0:Math.abs(Math.sin(this.age*9))*.025,r<n*.06&&Math.hypot(e.vx,e.vy)<n*.2&&(this.summoned=!1,this.enter(T?"Idle Breathe":"Happy Bounce"),this.awakeGrace=Math.max(this.awakeGrace,3),c=!1,f=!0)}else if(this.state==="Curious Approach")if(this.phase==="reach"&&this.phaseAge>(this.autonomousTrip?.12:.3)&&(this.phase="follow",this.phaseAge=0),this.autonomousTrip&&this.phase==="follow"?(this.phaseAge>this.tripDuration||this.trip!=="steps"&&r<n*.35)&&(this.phase="inspect",this.phaseAge=0):this.phase==="follow"&&(r<n*.4||!this.pressed&&this.phaseAge>1.4)&&(this.phase="inspect",this.phaseAge=0),this.phase==="inspect"&&this.pressed&&r>n*.75&&(this.phase="follow",this.phaseAge=0),this.phase==="inspect"&&!this.pressed&&this.phaseAge>this.inspectDuration)this.autonomousTrip&&this.trip==="run"&&this.energy>.2&&this.time>=this.happyUntil?(this.enter("Happy Bounce"),this.happyUntil=this.time+6):this.enter("Idle Breathe"),this.autonomousTrip=!1;else{const T=this.phase==="inspect"?n*.3:n*.18,I=Math.max(0,1-T/Math.max(1,r));if(o=e.x+s*I,l=e.y+a*I,c=!0,u=this.phase==="reach"?.09:this.phase==="follow"?.72:.1,S=this.phase==="follow"?.32:.1,R=this.phase==="reach"?.5:.75,this.phase==="reach"&&this.autonomousTrip&&(c=!1,f=!0,R=.12),this.phase==="inspect"&&(h=.55*Math.sin(Math.PI*be(this.phaseAge/this.inspectDuration))*(this.gaze.x<0?-1:1),d=-.15,g=h*.035,p=.92,c=!1,f=!0,R=.06),this.autonomousTrip){if(this.phase==="follow"){const L=.5+.5*Mn(this.energy/.25);u=(this.trip==="run"?this.personality==="spiky"?1.25:1:.42)*L,S=(this.trip==="run"?.58:.2)*L,y=this.trip==="run"?Math.abs(Math.sin(this.phaseAge*9))*.035:0,A=.97,M=1.045,r>n*.15&&(m=s/r*.7,x=a/r*.7)}if(R=this.trip==="run"?.45:.28,this.trip==="steps"){const L=Math.min(3,Math.floor(this.phaseAge/1.2)),U=this.phaseAge%1.2,D=(L+Mn(U/.5))/4;if(this.phase==="follow"){o=this.stepRoute.x+this.stepRoute.dx*D,l=this.stepRoute.y+this.stepRoute.dy*D,f=U>=.55,c=!f,u=f?0:2;const z=Math.sin(Math.PI*be(U/.55));y=.035*z,A=1-.035*z,M=1+.045*z,S=f?.04:.16,R=.16,h=be(this.stepRoute.dx/n,-1,1),d=be(this.stepRoute.dy/n,-1,1)}else c=!1,f=!0,R=.08}}}if(this.state==="Recoil"){const T=Math.sin(Math.PI*be(this.age/.65));A=1+.22*T,M=1-.23*T,p=1-.7*T,S=.9*T,o=this.anchor.x+this.recoilDirection.x*n*.15*T,l=this.anchor.y+this.recoilDirection.y*n*.15*T,c=!0,u=.4,R=.1}if(this.state==="Happy Bounce"){const T=be(this.age/.85);y=Math.sin(Math.PI*T)*.16,A=1-.08*Math.sin(Math.PI*T*2),M=1+.1*Math.sin(Math.PI*T*2),S=.65*Math.sin(Math.PI*T),p=.8}if(this.state==="Sleepy Settle"){const T=Mn(this.age/4);A=1+.22*T,M=1-.48*T,y=-.36*T,w=1-.3*T,p=1-Mn(this.age/3),S=0,R=.08,this.peek>0&&(h=be(s/(n*1.2),-1,1)*.6,d=be(a/(n*1.2),-1,1)*.6);const I=Math.max(0,e.width/2-n*1.55),L=Math.max(0,e.height/2-n*1.55);o=this.corner.x*I,l=this.corner.y*L,c=!0,u=.075}if(this.state==="Wake Up"){const T=Mn(this.age/.6),I=Math.sin(Math.PI*be(this.age/.9));w=this.wakeSize+(1-this.wakeSize)*Mn(this.age/.75),A=this.wakeShape.x+(1-this.wakeShape.x)*T-.06*I,M=this.wakeShape.y+(1-this.wakeShape.y)*T+.12*I,y=this.wakeShape.bounce*(1-T),p=1,S=.3;const L=this.time-this.startleAt;if(L<.7){const U=Math.sin(Math.PI*be(L/.7));y+=.45*U,A-=.1*U,M+=.28*U,S=.9*U}}if(this.energy<.2&&this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&!this.pressed){const T=1-Mn(this.energy/.2);A*=1+.08*T,M*=1-.12*T,y-=.07*T,p*=.65+.35*Mn(this.energy/.2),S*=.5+.5*Mn(this.energy/.2)}this.pressed&&this.moved>4&&!this.sleepTouch&&(o=this.pointer.x,l=this.pointer.y,c=!0,f=!1,u=.9*(1-.75*this.dragDamp),R=.95*(1-.7*this.dragDamp),A=1,M=1,y=0,w=1,p=1,m=0,x=0,h=be(s/n,-1,1),d=be(a/n,-1,1),this.tapReaction=!1),this.state!=="Sleepy Settle"&&this.state!=="Wake Up"&&this.time%5.7<.14&&(p*=Math.abs(this.time%5.7-.07)/.07),w*=1+Math.sin(this.time*(this.state==="Sleepy Settle"?1.3:2.2))*.012;const b={gazeX:h,gazeY:d,facingX:m,facingY:x,openness:p,tilt:g,size:w,squashX:A,squashY:M,bounce:y,excitement:S,reach:R};for(const T of Object.keys(b)){const I=T==="facingX"||T==="facingY"?this.summoned?10:3:T==="openness"?24:T==="gazeX"||T==="gazeY"?12:16;this.pose[T]+=(b[T]-this.pose[T])*(1-Math.exp(-t*I))}return{x:o,y:l,drive:c,mobility:u,braking:f}}}class ny{constructor(t=!1,e=Math.random){this.autonomous=t,this.random=e}autonomous;random;mind=null;configureAutonomy(t){this.autonomous=t,t||(this.goalX=this.x,this.goalY=this.y)}behavior="Rest";age=0;duration=2.8;quiet=0;energy=.65;curiosity=.65;recovery=0;dashCooldown=0;originX=0;originY=0;goalX=0;goalY=0;bend=0;edgePhase=0;magnetX=0;magnetY=0;drive=!1;mobility=1;compact=0;breathPhase=0;lifeWeight=0;facing=0;get breath(){return 1+Math.sin(this.breathPhase)*this.lifeWeight*.018}get bodyScale(){return this.mind?.pose.size??1-this.compact*.12}get breathIntensity(){return this.behavior==="Sleepy"&&!this.active?.1:.23}get breathPeriod(){return this.behavior==="Sleepy"&&!this.active?4.8:2.8}enter(t,e){this.behavior=t,this.duration=e,this.age=0,this.originX=this.x,this.originY=this.y,this.bend=(this.random()-.5)*.8}live(t,e,n,s){if(this.drive=!1,this.mobility=1,!this.autonomous)return;if(this.dashCooldown=Math.max(0,this.dashCooldown-t),this.compact+=((this.behavior==="Sleepy"||this.edgePhase===1?1:0)-this.compact)*(1-Math.exp(-t*4)),this.active){this.quiet=0,this.energy=Math.min(1,this.energy+t*.08);return}if(this.quiet+=t,this.recovery>0){this.recovery-=t;return}const a=this.quiet>70;this.energy+=((a?.15:.62)-this.energy)*t*.025,this.curiosity=Math.max(.2,Math.min(.95,this.curiosity+t*(this.behavior==="Rest"?.035:-.01))),this.age+=t;const r=Math.max(0,e/2-s*1.65),o=Math.max(0,n/2-s*1.65);if(this.goalX=Math.max(-r,Math.min(r,this.goalX)),this.goalY=Math.max(-o,Math.min(o,this.goalY)),this.age>=this.duration){const d=this.behavior,m=this.random();if(this.edgePhase===1)this.edgePhase=2,this.goalX=Math.abs(this.x)>r*.75?this.x*.95:(this.random()-.5)*r,this.goalY=Math.abs(this.x)>r*.75?-this.y*.65+(this.random()-.5)*o:this.y*.95,this.enter("Explore",3.5);else if(this.edgePhase===2)this.edgePhase=0,this.goalX=this.x*.4,this.goalY=this.y*.4,this.enter("Drift",4);else if(d==="Dash"||d==="Drift"||d==="Explore"){const x=Math.abs(this.x)>r*.83||Math.abs(this.y)>o*.83;this.edgePhase=x&&r>0&&o>0?1:0,this.enter("Rest",this.edgePhase?1.2:1.5+this.random()*3)}else d==="Curious"?this.enter(this.energy>.45&&m<.4?"Explore":"Drift",3+this.random()*3):a&&d!=="Sleepy"&&m<.35?this.enter("Sleepy",5+this.random()*4):(this.goalX=(this.random()*2-1)*r,this.goalY=(this.random()*2-1)*o,m<.07&&this.energy>.4&&this.dashCooldown===0?(this.goalX=this.x>0?-r*.85:r*.85,this.enter("Dash",1.6+this.random()*.5),this.dashCooldown=30,this.energy-=.14):m<.35?this.enter("Drift",4+this.random()*3):m<.35+this.curiosity*.6?this.enter("Curious",1.4+this.random()*1.4):this.enter("Explore",3+this.random()*2))}const l=this.behavior;if(l==="Rest"||l==="Sleepy")return;this.drive=!0;const c=Math.min(1,this.age/this.duration),u=c*c*(3-2*c),f=this.goalX-this.originX,h=this.goalY-this.originY;if(l==="Curious"){const d=Math.max(1,Math.hypot(f,h)),m=s*.95*Math.sin(Math.PI*c);this.magnetX=this.originX+f/d*m,this.magnetY=this.originY+h/d*m,this.mobility=.07}else{const d=Math.sin(c*Math.PI)*this.bend*(l==="Explore"?1:.35),m=l==="Dash"?Math.min(1,c*2.5):u;this.magnetX=this.originX+f*m-h*d,this.magnetY=this.originY+h*m+f*d,this.mobility=l==="Dash"?1.3:.65}this.magnetX=Math.max(-r,Math.min(r,this.magnetX)),this.magnetY=Math.max(-o,Math.min(o,this.magnetY))}x=0;y=0;vx=0;vy=0;tx=0;ty=0;active=!1;pullX=0;pullY=0;cooldown=0;trailWait=0;trailSequence=0;drops=[];attract(t,e){this.mind?.touch(t,e,!this.active),this.active||(this.edgePhase=0,this.enter("Rest",2.8)),this.tx=t,this.ty=e,this.active=!0}hover(t,e){this.mind?.hover(t,e)}release(t=!1){this.mind?.release(t),this.active&&(this.goalX=this.magnetX=this.x,this.goalY=this.magnetY=this.y,this.edgePhase=0,this.recovery=2.4,this.enter("Rest",1.8)),this.active=!1,this.trailWait=0,this.trailSequence=0}update(t,e,n,s){let a=!1;if(this.mind){const d=this.mind.step(t,{x:this.x,y:this.y,vx:this.vx,vy:this.vy,width:e,height:n,radius:s,autonomous:this.autonomous});this.drive=d.drive,this.magnetX=d.x,this.magnetY=d.y,this.mobility=d.mobility,a=d.braking}else this.live(t,e,n,s);this.breathPhase+=t*Math.PI*2/this.breathPeriod;const r=this.autonomous&&!this.active?this.behavior==="Sleepy"?.5:1:0;this.lifeWeight+=(r-this.lifeWeight)*(1-Math.exp(-t*3));const o=this.autonomous&&!this.active?Math.tanh(this.vx/s)*.22+Math.sin(this.breathPhase*.43)*.035:0;this.facing+=(o-this.facing)*(1-Math.exp(-t*2));const l=this.active&&!this.mind,c=l||this.drive,u=Math.max(1,Math.ceil(t/.008)),f=t/u;for(let d=0;d<u;d++){const m=l?this.tx-this.x:this.drive?this.magnetX-this.x:0,x=l?this.ty-this.y:this.drive?this.magnetY-this.y:0,p=Math.hypot(m,x),g=Math.min(1,s*3/Math.max(1,p));this.vx+=(m*g*25*this.mobility-this.vx*(a?26:c?8:3.8))*f,this.vy+=(x*g*25*this.mobility-this.vy*(a?26:c?8:3.8))*f,this.x+=this.vx*f,this.y+=this.vy*f;const w=Math.min(this.mind?.pose.reach??(this.active?.95:.32),p/s*.45),A=c?m/Math.max(1,p)*w:this.vx/s*.045,M=c?x/Math.max(1,p)*w:this.vy/s*.045,y=this.mind?.travelling&&!this.active?-1:1;this.pullX+=(A*y-this.pullX)*(1-Math.exp(-f*15)),this.pullY+=(M*y-this.pullY)*(1-Math.exp(-f*15));const S=Math.max(0,e/2-s*1.3),R=Math.max(0,n/2-s*1.3);Math.abs(this.x)>S&&(this.x=Math.sign(this.x)*S,this.vx*=this.autonomous&&!this.active?0:-.22),Math.abs(this.y)>R&&(this.y=Math.sign(this.y)*R,this.vy*=this.autonomous&&!this.active?0:-.22);for(const v of this.drops){v.age+=f,v.trail&&(v.r*=Math.exp(-f*1.2));const b=v.age<(v.trail?.25:.35)?0:this.active&&Math.hypot(this.vx,this.vy)>s?v.trail?1.4:2.5:v.trail?12:18;v.vx+=((this.x-v.x)*b-v.vx*5)*f,v.vy+=((this.y-v.y)*b-v.vy*5)*f,v.x+=v.vx*f,v.y+=v.vy*f}}this.cooldown-=t;const h=Math.hypot(this.vx,this.vy);if(this.active&&h>s*.65){this.trailWait+=t;const d=this.trailSequence===0?.18:.18-Math.min(1,h/(s*4))*.06,m=this.drops.filter(A=>A.trail).at(-1),x=this.vx/h,p=this.vy/h,g=this.x-x*s*1.02,w=this.y-p*s*1.02;if(this.trailWait>=d&&this.drops.filter(A=>A.trail).length<=27&&(!m||Math.hypot(g-m.x,w-m.y)>s*.22)){for(const A of[-1,1]){const M=Math.sin(this.trailSequence*1.7+A*.8),y=s*A*(.22+.045*M),S=s*(A<0?.18:.34);this.drops.push({x:g-x*S-p*y,y:w-p*S+x*y,vx:this.vx*.12,vy:this.vy*.12,r:s*(A<0?.12:.095),age:0,life:2.1,trail:!0})}this.drops.push({x:g,y:w,vx:this.vx*.12,vy:this.vy*.12,r:s*.2,age:0,life:2.1,trail:!0}),this.trailSequence++,this.trailWait=0}}else this.trailWait=0;if(!this.active&&(this.mind?.running||this.drive&&this.behavior==="Dash")&&h>s*1.2&&this.cooldown<=0&&this.drops.length<48){const d=this.vx/h,m=this.vy/h,x=Math.min(1,h/(s*4)),p=!!this.mind?.running&&!this.active;for(let g=0;g<(p?2:4)&&this.drops.length<48;g++){const w=Math.sin(this.x*.07+this.y*.09+g*2.4),A=s*(1.02+g*.32),M=s*w*(.15+g*.08);this.drops.push({x:this.x-d*A-m*M,y:this.y-m*A+d*M,vx:this.vx*.08-m*w*s*.45,vy:this.vy*.08+d*w*s*.45,r:s*(p?[.08,.04][g]:[.2,.125,.07,.035][g])*(.8+x*.2)*(.9+.1*Math.abs(w)),age:0,life:1.6+.65*(1-g/4)+.2*Math.abs(w)})}this.cooldown=p?.3:.11-x*.035}this.drops=this.drops.filter(d=>d.age<d.life&&(d.age<.25||Math.hypot(d.x-this.x,d.y-this.y)>s*.8))}}const Bs={energy:0,bass:0,voice:0,air:0,hit:0,reach:0,snap:0,brightness:0},ca=i=>Math.max(0,Math.min(1,i)),Wo=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));class iy{bands=Array.from({length:5},()=>({mean:0,peak:0,previous:0,cooldown:0}));rmsMean=0;rmsPeak=0;levels=[0,0,0,0];read(t,e,n,s){const a=n/(t.length*2),r=[[35,160],[160,500],[500,1600],[1600,4500],[4500,1e4]].map(([l,c])=>{const u=Math.max(1,Math.floor(l/a)),f=Math.min(t.length-1,Math.ceil(c/a));let h=0;for(let d=u;d<=f;d++){const m=10**(t[d]/20);h+=m*m}return Math.sqrt(h/Math.max(1,f-u+1))});let o=0;for(const l of e)o+=l*l;return this.update(r,Math.sqrt(o/Math.max(1,e.length)),s)}update(t,e,n){n=Math.min(.05,Math.max(.001,n));const s=ca((e-.0015)/.0045);this.rmsPeak=Math.max(e,this.rmsPeak*Math.exp(-n*.12)),this.rmsMean=Wo(this.rmsMean,e,n,1.2);const a=[],r=[],o=Math.max(2e-5,...t);for(let f=0;f<5;f++){const h=this.bands[f],d=Math.max(0,t[f]??0),m=ca(d/(o*.22));h.cooldown-=n,h.peak=Math.max(d,h.peak*Math.exp(-n*.14));const x=Math.max(2e-5,h.peak*1.05+h.mean*.1);a.push(ca(d/x)*s*m);const p=(d-h.previous)/Math.max(2e-5,h.peak*.45)*Math.min(2,1/60/n),g=(d-h.mean)/Math.max(2e-5,h.mean+h.peak*.18),w=s&&h.cooldown<=0&&p>.075&&g>.08?ca(p*.7+g*.35)*s*m:0;r.push(w),w>0&&(h.cooldown=f<2?.17:.11),h.mean=Wo(h.mean,d,n,2.4),h.previous=d}const l=[ca(e/Math.max(2e-4,this.rmsPeak*1.05+this.rmsMean*.1))*s,a[0]*.82+a[1]*.18,a[2]*.6+a[3]*.4,a[4]];for(let f=0;f<4;f++)this.levels[f]=Wo(this.levels[f],l[f],n,l[f]>this.levels[f]?90:24);const c=t.reduce((f,h)=>f+h,0),u=t.reduce((f,h,d)=>f+h*d/4,0)/Math.max(1e-5,c);return{energy:this.levels[0],bass:this.levels[1],voice:this.levels[2],air:this.levels[3],hit:Math.max(r[0],r[1]*.8),reach:Math.max(r[2],r[3]*.5),snap:Math.max(r[3]*.65,r[4]),brightness:u}}}class sy{time=0;previous=null;step(t,e){if(e){const o=e.state==="Recoil"?2:e.state==="Happy Bounce"?12:1,l=o!==this.previous;return this.previous=o,{id:o,signal:{...Bs,energy:e.pose.excitement*.35,bass:o===2?.3:0,hit:l&&o===2?.35:0,air:o===12?.12:0,snap:l&&o===12?.25:0,brightness:.5}}}this.time=(this.time+Math.min(.05,Math.max(0,t)))%6.3;const n=this.time<2.4?1:this.time<4.2?2:12,s=n===1?this.time:n===2?this.time-2.4:this.time-4.2,a=n!==this.previous;this.previous=n;const r=.28+.25*(.5-.5*Math.cos(s*Math.PI*2/2.4));return{id:n,signal:{...Bs,energy:r,voice:0,bass:n===2?.6:0,hit:a&&n===2?.7:0,air:n===12?.4:0,snap:a&&n===12?.75:0,brightness:.5}}}}const vr=i=>Math.max(0,Math.min(1,i)),Du={1:.3,2:.28,3:.42,8:.36,11:.44,12:.24};class ay{constructor(t=1.3,e=Math.random){this.envelopeFrequency=t,this.random=e}envelopeFrequency;random;lab=null;configureLab(t){this.lab=t,this.envelopeFrequency=t.audio.envelopeFrequency,this.test1=!0}preview(t,e){const n=this.chooseDirection(t);return this.pulseAngle=n,this.gesture={id:t,strength:vr(e),age:0,angle:n},{...this.gesture}}test1=!1;lastDirection=-1;lastByMotion=new Map;pulseAngle=0;setTest1(t){this.test1=t}chooseDirection(t){const e=this.lastByMotion.get(t),n=t===2||t===11,s=this.lab?.directions.length?this.lab.directions:Array.from({length:8},(o,l)=>l);let a=s.filter(o=>(this.lab?.avoidRepeat===!1||o!==this.lastDirection)&&(e===void 0||(n&&this.lab?.avoidAxis!==!1?o%4!==e%4:this.lab?.avoidRepeat===!1||o!==e)));a.length||(a=s);const r=a[Math.floor(this.random()*a.length)];return this.lastDirection=r,this.lastByMotion.set(t,r),r*Math.PI/4}allowed=new Set([1,2,8,11,12]);setAllowed(t){this.allowed=new Set(t.filter(e=>e!==3||!!this.lab)),this.gesture&&!this.allowed.has(this.gesture.id)&&(this.gesture=null)}gesture=null;cooldown={1:0,2:0,3:0,8:0,11:0,12:0};reachAngle=0;reachDirectionCooldown=0;previousBrightness=.5;phraseAge=0;envelope=0;crest=0;trough=0;sinceFeed=1/60;feed(t){const e=Math.max(.004166666666666667,this.sinceFeed);if(this.sinceFeed=0,t.energy<.025)return null;const n=t.voice*t.energy;this.phraseAge===0&&(this.crest=this.trough=this.envelope=n);const s=(n-this.envelope)/e;if(t.reach>.12&&t.voice>.08&&t.reach>=t.snap*.8&&this.reachDirectionCooldown<=0){const l=this.reachAngle+2.3999632297+(t.brightness-this.previousBrightness)*.7;this.reachAngle=Math.atan2(Math.sin(l),Math.cos(l)),this.previousBrightness=t.brightness,this.reachDirectionCooldown=.2}let a=null,r=0;if(this.lab?.audio.priority==="treble"&&this.allowed.has(12)&&t.snap>this.lab.audio.snap&&t.air>.08?(a=12,r=t.snap):this.allowed.has(2)&&t.hit>(this.lab?.audio.hit??.08)&&t.hit>=t.snap*.75&&t.hit>=t.reach*.8?(a=2,r=t.hit):this.allowed.has(12)&&t.snap>(this.lab?.audio.snap??.22)&&t.air>.08?(a=12,r=t.snap):this.phraseAge>.24&&n>.025&&(this.allowed.has(11)&&this.crest-n>.14/this.envelopeFrequency&&s<-.2/this.envelopeFrequency?(a=11,r=vr((this.crest-n)*3+this.crest*.65)):this.allowed.has(8)&&n-this.trough>.1/this.envelopeFrequency&&s>.12/this.envelopeFrequency&&(a=8,r=vr((n-this.trough)*3+n*.55))),!a&&this.lab&&this.allowed.has(3)&&t.reach>this.lab.audio.reach&&(a=3,r=t.reach),!a&&this.allowed.has(1)&&t.reach>(this.lab?.audio.reach??.09)&&t.voice>.08&&(a=1,r=t.reach),!a||this.cooldown[a]>0||(a===8||a===11)&&this.gesture&&this.gesture.age<.18||this.gesture&&this.gesture.id!==8&&this.gesture.id!==11&&this.gesture.id!==a&&this.gesture.age<.065&&r<this.gesture.strength*1.2)return null;const o=this.test1?this.chooseDirection(a):a===2?0:a===12?-.95+t.brightness*2.3:this.reachAngle;return a===1&&this.test1&&(this.pulseAngle=o),this.gesture={id:a,strength:vr(r),age:0,angle:o},this.cooldown[a]=a===8||a===11?Du[a]/this.envelopeFrequency:a===1?.14:.1,this.cooldown[a]*=this.lab?.audio.cooldown??1,(a===8||a===11)&&(this.crest=this.trough=n),{...this.gesture}}step(t,e){this.sinceFeed+=t;for(const l of[1,2,3,8,11,12])this.cooldown[l]-=t;this.reachDirectionCooldown-=t,this.envelope=e.voice*e.energy,e.energy<.025||e.voice<.06?(this.phraseAge=0,this.crest=this.trough=this.envelope):(this.phraseAge+=t,this.crest=Math.max(this.crest,this.envelope),this.trough=Math.min(this.trough,this.envelope));const n=this.gesture,s=this.allowed.has(1)?e.energy*.55:0,r={id:s>.025?1:null,pulse:s,pulseAngle:this.test1?this.pulseAngle:0,squash:0,stretch:0,splash:0,wave:0,wavePhase:0,coalesce:0,angle:this.reachAngle};if(!n)return r;n.age+=t*(e.energy<.025?1.8:1);const o=Math.min(1,n.age/Du[n.id]);if(o>=1)return this.gesture=null,r;if(r.id=n.id,r.angle=n.angle,n.id===1)r.pulse+=n.strength*Math.exp(-n.age*12)*.45;else if(n.id===2){const l=Math.exp(-Math.max(0,n.age-.04)*24),c=n.age>.1?.22*Math.sin(Math.PI*Math.min(1,(n.age-.1)/.18)):0;r.squash=(l-c)*n.strength,r.stretch*=.12}else n.id===3?r.stretch+=n.strength*Math.exp(-n.age*7)*.9:n.id===8?(r.stretch=0,r.wave=Math.sin(Math.PI*o)*n.strength,r.wavePhase=o*Math.PI*1.4):n.id===11?(r.stretch=0,r.coalesce=Math.sin(Math.PI*Math.pow(o,.65))*n.strength):(r.splash=n.strength*Math.exp(-n.age*13),r.stretch*=.12);return r}}const Me=192,ha=Math.PI*2,qi=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));class ry{constructor(t=1){this.motionScale=t;for(let e=0;e<Me;e++){const n=e/Me*ha,s=.85*(1+.045*Math.cos(n-.7)+.035*Math.sin(3*n+.3));this.points[e].x=this.rest[e*2]=Math.cos(n)*s,this.points[e].y=this.rest[e*2+1]=Math.sin(n)*s}this.baseArea=this.area(this.rest)}motionScale;points=Array.from({length:Me},()=>({x:0,y:0}));droplets=[];rest=new Float64Array(Me*2);target=new Float64Array(Me*2);velocity=new Float64Array(Me*2);motionMap=new ay;motion={id:null,pulse:0,pulseAngle:0,squash:0,stretch:0,splash:0,wave:0,wavePhase:0,coalesce:0,angle:0};pendingSpray=null;seed=2941;signal={...Bs};inputAge=10;gain=.8;sprayCooldown=0;lastHit=0;lastSnap=0;coreX=0;coreY=0;baseArea=0;hasMotions=!0;area(t){let e=0;for(let n=0;n<Me;n++){const s=(n+1)%Me;e+=t[n*2]*t[s*2+1]-t[s*2]*t[n*2+1]}return e*.5}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}feed(t,e=.8){this.continuous=null,this.signal=this.hasMotions?t:Bs,this.gain=qi(e),this.inputAge=0}setTest1(t){this.motionMap.setTest1(t)}lastTriggered=null;clipMotionScale=1;setClipMotionScale(t){this.clipMotionScale=Math.max(.5,Math.min(1.5,t))}continuous=null;feedContinuous(t,e){if(this.continuous=t,this.gain=qi(e),this.signal={...Bs,energy:t.energy,brightness:.5},this.inputAge=0,t.impulse>0){this.strike(3,t.impulse,t.frame.angle);let n=0;for(let s=0;s<Me;s++)n=Math.max(n,Math.hypot(this.velocity[s*2],this.velocity[s*2+1]));t.droplets&&t.impulse>.32&&t.frame.stretch>.12&&t.activity>.2&&n>.65&&this.sprayCooldown<=0&&(this.pendingSpray={angle:t.frame.angle,power:t.impulse*this.gain,age:0},this.sprayCooldown=.4)}}manual=!1;turnSpeed=10;configureLab(t,e,n){this.motionMap.configureLab(t),this.manual=e,this.turnSpeed=n}preview(t,e){this.lastTriggered=t,this.gain=e;const n=this.motionMap.preview(t,e);this.strike(n.id,n.strength,n.angle)}pulseAngle=0;setMotionScale(t){this.motionScale=qi(Number.isFinite(t)?t:1,1,1.5)}setAllowed(t){this.hasMotions=t.length>0,this.motionMap.setAllowed(t),t.includes(12)||(this.pendingSpray=null)}get response(){return{hit:this.lastHit,snap:this.lastSnap,energy:this.signal.energy,motion:this.motion.id}}strike(t,e,n){if(t===1||t===8||t===11)return;const s=e*this.gain*this.clipMotionScale;this.lastHit=Math.max(this.lastHit,e);const a=Math.cos(n),r=Math.sin(n);for(let o=0;o<Me;o++){const l=this.rest[o*2],c=this.rest[o*2+1];if(t===2){const u=l*a+c*r,f=-l*r+c*a;this.velocity[o*2]+=(a*u+r*f)*s*8*this.motionScale,this.velocity[o*2+1]+=(r*u-a*f)*s*8*this.motionScale}else if(t===3){const u=Math.exp(-((l-a*.78)**2+(c-r*.78)**2)/.22)*s*8;this.velocity[o*2]+=a*u*this.motionScale,this.velocity[o*2+1]+=r*u*this.motionScale}}t===12&&s>.18&&this.sprayCooldown<=0&&(this.pendingSpray={angle:n,power:s,age:0},this.sprayCooldown=.16)}makeTarget(t){const e=this.signal,n=this.gain;this.target.set(this.rest);const s=this.motion.pulse*n,a=this.motion.pulseAngle-this.pulseAngle;this.pulseAngle+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-t*this.turnSpeed));for(let L=0;L<Me;L++){const U=L/Me*ha,D=s*(.24+.065*Math.cos((U-this.pulseAngle)*5+.3));this.target[L*2]+=Math.cos(U)*D,this.target[L*2+1]+=Math.sin(U)*D}const r=this.area(this.target);let o=0,l=0;const c=this.motion.stretch*n*2.5,u=this.motion.angle,f=.46,h=(e.brightness-.5)*.5,d=Math.cos(u),m=Math.sin(u);o=d*c,l=m*c;for(let L=0;L<6;L++){const U=(d-m*h)*c/6,D=(m+d*h)*c/6,z=d*.76+U*L,Q=m*.76+D*L;for(let K=0;K<Me;K++){const G=this.target[K*2]-z,B=this.target[K*2+1]-Q,X=Math.exp(-(G*G+B*B)/(f*f));this.target[K*2]+=U*X,this.target[K*2+1]+=D*X}}const x=this.motion.wave*n*.6,p=qi(this.motion.coalesce*n*1.45),g=1.1*p,w=.85-.57*p,A=g*g+w*w;for(let L=0;L<Me;L++){const U=this.target[L*2],D=this.target[L*2+1],z=U*d+D*m,Q=x*Math.sin(z*2.6-this.motion.wavePhase);if(this.target[L*2]-=m*Q,this.target[L*2+1]+=d*Q,p>1e-4){const K=L/Me*ha-u,G=g*g*Math.cos(2*K)+Math.sqrt(Math.max(0,A*A-g**4*Math.sin(2*K)**2)),B=Math.sqrt(Math.max(.001,G))/.85*(1+.12*p*Math.cos(K));this.target[L*2]*=B,this.target[L*2+1]*=B}}const y=1+this.motion.squash*n*.85,S=1/y,R=this.motion.splash*n;for(let L=0;L<Me;L++){const U=L/Me*ha;let D=0;for(let B=0;R>1e-4&&B<9;B++){const X=u+B*ha/9+.13*Math.sin(B*3),H=Math.atan2(Math.sin(U-X),Math.cos(U-X));D+=Math.exp(-((H/.12)**2))*(.25+.32*(.5+.5*Math.cos(B*5)))}const z=this.target[L*2],Q=this.target[L*2+1],K=(z*d+Q*m)*y,G=(-z*m+Q*d)*S;this.target[L*2]=K*d-G*m+Math.cos(U)*D*R,this.target[L*2+1]=K*m+G*d+Math.sin(U)*D*R}let v=0,b=0;for(let L=0;L<Me;L++)v+=this.target[L*2],b+=this.target[L*2+1];v/=Me,b/=Me;const T=Math.sqrt(r*(1+e.bass*n*.08)/Math.max(.5,this.area(this.target))),I=1-Math.exp(-t*9);this.coreX+=(qi(o*.17,-.3,.3)-this.coreX)*I,this.coreY+=(qi(l*.17,-.3,.3)-this.coreY)*I;for(let L=0;L<Me;L++){const U=(this.target[L*2]-v)*T+this.coreX,D=(this.target[L*2+1]-b)*T+this.coreY;this.target[L*2]=this.rest[L*2]+(U-this.rest[L*2])*this.motionScale*this.clipMotionScale,this.target[L*2+1]=this.rest[L*2+1]+(D-this.rest[L*2+1])*this.motionScale*this.clipMotionScale}}step(t){t=qi(t,0,.05),this.inputAge+=t,this.inputAge>.08&&(this.signal={...Bs});const e=this.signal,n=this.manual||this.continuous?null:this.motionMap.feed(e);n&&(this.lastTriggered=n.id,this.strike(n.id,n.strength,n.angle)),this.lastSnap=Math.max(this.lastSnap,e.snap),this.signal={...e,hit:0,reach:0,snap:0};const s=Math.max(1,Math.ceil(t/(1/240))),a=t/s;for(let r=0;r<s;r++){this.sprayCooldown-=a,this.lastHit*=Math.exp(-a*9),this.lastSnap*=Math.exp(-a*16),this.motion=this.continuous?this.continuous.frame:this.motionMap.step(a,e),this.pendingSpray&&(this.pendingSpray.age+=a),this.makeTarget(a);for(let o=0;o<Me;o++){const l=(o+Me-1)%Me,c=(o+1)%Me;for(let u=0;u<2;u++){const f=u===0?"x":"y",h=o*2+u,d=this.target[h]-this.points[o][f],m=(this.target[l*2+u]-this.points[l][f]+(this.target[c*2+u]-this.points[c][f]))*.5;this.velocity[h]+=(d*1100+(m-d)*65-this.velocity[h]*58)*a}}for(let o=0;o<Me;o++){const l=Math.hypot(this.velocity[o*2],this.velocity[o*2+1]),c=6*this.motionScale;l>c&&(this.velocity[o*2]*=c/l,this.velocity[o*2+1]*=c/l),this.points[o].x+=this.velocity[o*2]*a,this.points[o].y+=this.velocity[o*2+1]*a}this.moveDroplets(a)}return this.pendingSpray&&this.pendingSpray.age>=.035&&(this.spray(this.pendingSpray),this.pendingSpray=null),this.points}spray(t){const e=4+Math.floor(t.power*5);for(let n=0;n<e&&this.droplets.length<24;n++){const s=t.angle+n*2.399+(this.random()-.5)*.35;let a=this.points[0];const r=Math.cos(s),o=Math.sin(s);for(const u of this.points)u.x*r+u.y*o>a.x*r+a.y*o&&(a=u);const l=.016+(1-n/e)**2*.043,c=.55+this.random()*.85;this.droplets.push({x:a.x+Math.cos(s)*.018,y:a.y+Math.sin(s)*.018,vx:Math.cos(s)*c,vy:Math.sin(s)*c,radius:l,age:0,life:.45+this.random()*.5})}}moveDroplets(t){for(let e=this.droplets.length-1;e>=0;e--){const n=this.droplets[e];if(n.age+=t,n.age>=n.life){this.droplets.splice(e,1);continue}n.vx*=Math.exp(-t*1.5),n.vy*=Math.exp(-t*1.5),n.x+=n.vx*t,n.y+=n.vy*t}}}const Iu={settings:Vl.settings};class oy{constructor(t=Math.random){this.random=t,this.mixer=new Wl(t)}random;mixer;analysis=new Od;sizing=new Xl;time=0;nextBurst=2;burst=0;previous=-1;axes=new Map;choose=t=>{const e=Iu.settings,n=e.directions.length?e.directions:[0];let s=n.filter(r=>(!e.avoidRepeat||r!==this.previous)&&(!e.avoidAxis||![2,11].includes(t)||r%4!==this.axes.get(t)));s.length||(s=n);const a=s[Math.floor(this.random()*s.length)];return this.previous=a,this.axes.set(t,a%4),a*Math.PI/4};step(t,e){t=Math.max(0,Math.min(.05,t)),this.time+=t,this.nextBurst-=t,this.burst=Math.max(0,this.burst-t*2.4);const n=Iu.settings,s=n.originalFlow;e.excitement===void 0&&n.autonomous&&this.nextBurst<=0&&(this.burst=1,this.nextBurst=2.2+this.random()*2.3);const a=Math.min(1,Math.max(0,e.speed)/3),r=e.excitement===void 0?.026+.012*(.5+.5*Math.sin(this.time*2.1))+.11*this.burst+.09*a:.006+e.excitement*.16+(e.dragging?.09*a:0),o=this.analysis.update(r,[r,r*.65,r*.3],t,s.sensitivity),l=this.mixer.step(t,o,s,n.clips.map(f=>({id:f,name:zr[+f.split(":")[1]-1].name})),n.clipSizes,n.strength,n.speed,n.interval,this.choose);if(e.excitement!==void 0){const f=Math.min(1,.08+e.excitement*1.6+(e.dragging?a*.3:0));l.layers=l.layers.map(h=>({...h,weight:h.weight*f})),f<.3&&(l.spray=null)}const c=l.layers.reduce((f,h)=>f+h.weight,0),u=c?l.layers.reduce((f,h)=>f+h.objectScale*h.weight,0)/c:1;return this.sizing.step(t,"long:1",{"long:1":{object:(u-.5)*100,motion:50}}),{...l,object:this.sizing.object}}}const ge={passMin:.3,turnBack:.15,straight:1.35,shakePassMax:.2,shakePasses:5,shakeWindow:1.6,dizzyTime:2.6,dizzyAfter:1.6,strokePassMin:.2,strokePassMax:1.2,strokePasses:4,strokeWindow:5,strokeReach:1.8,loveTime:2.2,loveCooldown:60,dashStretch:.42,arriveSquash:.3,holdNotice:.4,holdStare:1,holdSlop:10};class ly{dizzy=0;love=0;stroking=0;purr=0;time=0;held=!1;down={x:0,z:0,t:0};start={x:0,z:0,t:0};far={x:0,z:0,t:0,d:0};path=0;last={x:0,z:0,t:0};shakes=[];strokes=[];overHead=!1;dizzyUntil=-1;loveUntil=-1;loveReady=0;fired=null;get dizzyActive(){return this.time<this.dizzyUntil}get loving(){return this.time<this.loveUntil}press(t,e,n,s,a,r){const o=r??this.time,l={x:t,z:e,t:o};if(this.time,n){this.held=!0,this.down=l,this.start=l,this.far={...l,d:0},this.path=0,this.last=l,this.shakes=[],this.strokes=[],this.overHead=!1;return}if(!this.held)return;this.r=s,this.asleep=a,this.path+=Math.hypot(t-this.last.x,e-this.last.z),this.last=l;const c=Math.hypot(t-this.start.x,e-this.start.z);if(c>=this.far.d){this.far={...l,d:c};return}if(Math.hypot(t-this.far.x,e-this.far.z)<ge.turnBack*s)return;if(this.far.d<ge.passMin*s){this.start={x:this.far.x,z:this.far.z,t:this.far.t},this.path=Math.hypot(t-this.far.x,e-this.far.z),this.far={...l,d:this.path};return}const u=Math.hypot(t-this.far.x,e-this.far.z);this.count(this.path-u,Math.max(Math.hypot(this.far.x-this.down.x,this.far.z-this.down.z),Math.hypot(t-this.down.x,e-this.down.z)),o,s,a),this.start={x:this.far.x,z:this.far.z,t:this.far.t},this.far={...l,d:u},this.path=u,this.r=s,this.asleep=a}r=1;asleep=!1;count(t,e,n,s,a){const r=this.far.t-this.start.t,o=this.time,l=t<=this.far.d*ge.straight;l&&r<ge.shakePassMax?(this.strokes=[],this.overHead=!1,this.shakes=this.shakes.filter(c=>n-c<ge.shakeWindow),this.shakes.push(n),this.shakes.length>=ge.shakePasses&&!a&&(this.dizzyActive||(this.fired="dizzy"),this.dizzyUntil=o+ge.dizzyTime,this.shakes=[])):l&&r<=ge.strokePassMax&&r>=ge.strokePassMin&&e<=ge.strokeReach*s?(this.shakes=[],this.overHead=!0,this.strokes=this.strokes.filter(c=>n-c<ge.strokeWindow),this.strokes.push(n),this.strokes.length>=ge.strokePasses&&(this.strokes=[],a?(this.purr=3,this.fired="purr"):o>=this.loveReady&&!this.dizzyActive&&(this.loveUntil=o+ge.loveTime,this.loveReady=o+ge.loveCooldown,this.fired="love"))):(this.shakes=[],this.strokes=[],this.overHead=!1)}release(){this.held&&this.far.d>=ge.passMin*this.r&&this.strokes.length===ge.strokePasses-1&&this.count(this.path,Math.hypot(this.far.x-this.down.x,this.far.z-this.down.z),this.far.t,this.r,this.asleep),this.held&&this.dizzyActive&&(this.dizzyUntil=Math.max(this.dizzyUntil,this.time+ge.dizzyAfter)),this.held=!1,this.overHead=!1,this.shakes=[],this.strokes=[]}triggerDizzy(t){t||(this.dizzyActive||(this.fired="dizzy"),this.dizzyUntil=Math.max(this.dizzyUntil,this.time+ge.dizzyTime))}step(t){this.time+=t;const e=(n,s,a)=>n+(s-n)*(1-Math.exp(-t*a));this.dizzy=e(this.dizzy,this.dizzyActive?1:0,this.dizzyActive?10:3),this.love=e(this.love,this.loving?1:0,this.loving?6:4),this.stroking=e(this.stroking,this.held&&this.overHead?1:0,8),this.purr=Math.max(0,this.purr-t)}}const Is=Math.PI*2,bi=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),cy={original:.205/.185,spiky:1};class Nc{constructor(t,e=Math.random){this.variant=t,this.magnet=new ny(!0,e),this.mind=new ey(e,t),this.magnet.mind=this.mind,t==="original"?(this.amoeba=new ry,this.amoeba.setTest1(!0)):(this.driver=new oy(e),this.core=new zd(Yr.spiky.settings,e),this.magnet.configureAutonomy(!0))}variant;mind;magnet;loop=new sy;amoeba=null;driver=null;core=null;k=100;width=800;height=600;userScale=1;outline=[];raw=[];velocity={x:0,z:0};accel={x:0,z:0};expressionState={happy:0,shock:0,wide:0,star:0,heart:0};tricks=new ly;reaction=null;time=0;starUntil=-1;happyUntil=-1;heartUntil=-1;eatAge=-1;groomAge=-1;careTrick=null;spin=0;wasSummoning=!1;arriveAge=-1;stretch={x:1,z:0,amount:0};state="";stateAge=0;radii=new Float32Array(pn);scale=1;lift=1;get status(){const t=this.mind.status;return this.tricks.dizzyActive?{...t,label:"頭好暈"}:this.tricks.loving?{...t,label:"好喜歡你"}:this.time<this.starUntil?{...t,label:"超興奮！"}:this.mind.peek>0?{...t,label:"偷看一眼"}:this.tricks.purr>0&&this.mind.asleep?{...t,label:"被摸得好舒服"}:this.mind.startled?{...t,label:"嚇醒了！"}:t}setView(t,e,n){this.k=t,this.width=e,this.height=n}setScale(t){this.userScale=t}get radiusWorld(){return cy[this.variant]*this.userScale}get radiusPx(){return this.radiusWorld*this.k}get x(){return this.magnet.x/this.k}get z(){return this.magnet.y/this.k}get radius(){return this.radiusWorld}hit(t,e){const n=t-this.x,s=e-this.z,a=Math.hypot(n,s);if(a<1e-6)return!0;let r=Math.atan2(s,n);r<0&&(r+=Is);const o=r/Is*pn,l=Math.floor(o)%pn,c=o-Math.floor(o),u=(this.radii[l]*(1-c)+this.radii[(l+1)%pn]*c)*this.scale;return a<u*1.12+.08}touch(t,e,n){const s=!this.magnet.active;this.magnet.attract(t*this.k,e*this.k),this.tricks.press(t,e,s,this.radiusWorld,this.mind.asleep,n)}hover(t,e){this.magnet.hover(t*this.k,e*this.k)}release(t=!1){this.magnet.release(t),this.tricks.release()}summon(t,e,n="call"){this.magnet.release(!0),this.tricks.release(),this.mind.summon(t*this.k,e*this.k,n)}watch(t,e){this.mind.watch(t*this.k,e*this.k)}unwatch(){this.mind.unwatch()}shake(){this.tricks.triggerDizzy(this.mind.asleep)}reactSound(t){t==="clap"?this.mind.startleSound():this.mind.noticeSound()}celebrateToy(){this.starUntil=Math.max(this.starUntil,this.time+1.6),this.mind.celebrate()}eatPulse(){this.eatAge=0,this.happyUntil=Math.max(this.happyUntil,this.time+.95)}groomPulse(){this.groomAge=0,this.happyUntil=Math.max(this.happyUntil,this.time+1.55)}performTrick(t){this.mind.asleep&&this.mind.toggleNap(),this.mind.stun(1.7),this.careTrick={kind:t,age:0,dur:1.55},t==="jump"?(this.mind.celebrate(),this.happyUntil=Math.max(this.happyUntil,this.time+1.45)):t==="spin"||t==="bloom"?this.starUntil=Math.max(this.starUntil,this.time+1.65):t==="pulse"&&(this.heartUntil=Math.max(this.heartUntil,this.time+1.8))}napToggle(){return this.mind.toggleNap()}step(t){const e=this.magnet,n=this.mind.pose,s=this.tricks;this.time+=t,s.step(t),this.reaction=s.fired,s.fired=null,this.reaction==="dizzy"&&this.mind.stun(ge.dizzyTime+.6),this.reaction==="love"&&this.mind.stun(ge.loveTime),(s.dizzyActive||s.loving)&&this.mind.stun(.3),this.mind.dragDamp=s.stroking;let a,r;if(this.variant==="original"){const d=Math.min(.05,t);e.update(d,this.width,this.height,this.radiusPx);const m=this.loop.step(d,this.mind),x=this.amoeba;x.setAllowed(m.id===1?[1]:[1,m.id]),x.setMotionScale(1.2),x.feed(m.signal,1),x.step(d),a=x.points,r=this.radiusWorld*n.size}else{const d=Math.min(t,.045),m=this.radiusPx,x=this.driver.step(d,{dragging:e.active,excitement:n.excitement,speed:Math.hypot(e.vx,e.vy)/Math.max(1,m)});e.update(d,this.width,this.height,m),this.core.stepLayers(d,x),a=this.core.points,r=this.radiusWorld*this.core.objectScale*e.bodyScale}this.raw=a,this.footprint(a),this.scale=r,this.lift=bi(n.squashY*(1+n.bounce),.3,1.6),this.actions(t);const o=Math.max(.001,Math.min(.05,t)),l=e.vx/this.k,c=e.vy/this.k,u=(l-this.velocity.x)/o,f=(c-this.velocity.z)/o;this.velocity.x=l,this.velocity.z=c;const h=1-Math.exp(-o*20);return this.accel.x+=(u-this.accel.x)*h,this.accel.z+=(f-this.accel.z)*h,{x:this.x,z:this.z,ax:this.accel.x,az:this.accel.z,expression:this.express(t)}}actions(t){const e=this.tricks,n=this.mind,s=this.magnet,a=this.time,r=n.summoning;this.wasSummoning&&!r&&n.summonStyle==="call"&&n.state==="Happy Bounce"&&(this.arriveAge=0,this.reaction=this.reaction??"arrive"),this.wasSummoning=r;let o=1;if(this.arriveAge>=0){this.arriveAge+=t;const b=this.arriveAge,T=Math.exp(-5*b)*Math.cos(13*b);o*=1+ge.arriveSquash*.6*T,this.lift*=1-ge.arriveSquash*T,b>1.2&&(this.arriveAge=-1)}if(this.eatAge>=0){this.eatAge+=t;const b=this.eatAge,T=Math.exp(-4.2*b);o*=1+.14*T*Math.sin(b*18),this.lift*=1+.24*T*Math.sin(Math.PI*bi(b/.45)),b>.7&&(this.eatAge=-1)}let l=0,c=0,u=0,f=0;if(this.groomAge>=0){this.groomAge+=t;const b=bi(this.groomAge/1.25),T=Math.sin(Math.PI*b);o*=1+.06*T*Math.sin(this.groomAge*14),l+=Math.sin(this.groomAge*10)*.045*T,this.lift*=1+.1*T,this.groomAge>=1.25&&(this.groomAge=-1)}if(this.careTrick){this.careTrick.age+=t;const b=bi(this.careTrick.age/this.careTrick.dur),T=Math.sin(Math.PI*b);if(this.careTrick.kind==="jump"){const I=Math.abs(Math.sin(b*Math.PI*2));this.lift*=1+.44*I,o*=1-.13*I+.1*Math.cos(b*Math.PI*4)*T}else if(this.careTrick.kind==="spin")u=T*Is*1.25,l+=Math.cos(b*Is*2.5)*.08*T,c+=Math.sin(b*Is*2.5)*.08*T,this.lift*=1+.16*T;else if(this.careTrick.kind==="bloom")f=.32*T,this.lift*=1+.2*T;else if(this.careTrick.kind==="pulse"){const I=Math.pow(Math.abs(Math.sin(b*Math.PI*3)),3);o*=1+.18*I,this.lift*=1+.28*I}this.careTrick.age>=this.careTrick.dur&&(this.careTrick=null)}const h=Math.hypot(s.vx,s.vy)/Math.max(1,this.radiusPx),m=r&&n.summonStyle==="call"&&n.state==="Curious Approach"?ge.dashStretch*bi(h/4):0,x=this.stretch;if(x.amount+=(m-x.amount)*(1-Math.exp(-t*(m>x.amount?10:7))),h>.2){const b=Math.hypot(s.vx,s.vy);x.x=s.vx/b,x.z=s.vy/b}const p=e.dizzy,g=e.love,w=Math.cos(a*6.5)*.1*p+Math.sin(a*7)*.08*g+l,A=Math.sin(a*6.5)*.1*p+c;if(this.lift*=(1-.08*p*(.5+.5*Math.sin(a*13)))*(1+.12*g*Math.abs(Math.sin(a*7))),e.purr>0&&n.asleep&&(this.lift*=1+.06*Math.min(1,e.purr)*Math.sin(a*4)),this.lift=bi(this.lift,.3,1.6),x.amount<.001&&Math.abs(o-1)<1e-4&&Math.abs(w)+Math.abs(A)<1e-4&&Math.abs(u)<1e-4&&f<1e-4)return;const M=1+x.amount,y=1/Math.sqrt(M),S=Math.cos(u),R=Math.sin(u),v=this.outline;for(let b=0;b<v.length;b++){const T=v[b],I=T.x*x.x+T.y*x.z,L=-T.x*x.z+T.y*x.x;let U=I*M*o*x.x-L*y*o*x.z,D=I*M*o*x.z+L*y*o*x.x;if(u){const z=U*S-D*R,Q=U*R+D*S;U=z,D=Q}if(f>0){const z=Math.atan2(D,U),Q=1+f*Math.cos(6*z+a*5);U*=Q,D*=Q}v[b]={x:U+w,y:D+A}}Uu(v,this.radii)}drops(){const t=[],e=Math.max(.001,this.scale),n=this.magnet,s=this.radiusPx,a=this.x,r=this.z;for(const o of n.drops){const l=bi((o.life-o.age)/.7),c=Math.hypot(o.x-n.x,o.y-n.y)/s,f=(o.trail?Math.min(o.r/s,.2/Math.max(1,c)**1.4):o.r/s)*l*l*(3-2*l)*this.radiusWorld;f<=0||t.push({x:o.x/this.k/e,y:o.y/this.k/e,rx:f/e,ry:f*.9/e,angle:Math.atan2(o.vy,o.vx)})}if(this.amoeba)for(const o of this.amoeba.droplets){const l=Math.max(0,o.radius*Math.min(1,(o.life-o.age)/.22)*1.3)*this.scale;l>0&&t.push({x:(a+o.x*this.scale)/e,y:(r+o.y*this.scale)/e,rx:l/e,ry:l/e,angle:0})}if(this.core)for(const o of this.core.drops())t.push({x:a/e+o.x,y:r/e+o.y,rx:o.rx,ry:o.ry,angle:o.angle});return t}footprint(t){const e=this.mind.pose,n=this.magnet,s=this.outline;s.length=t.length;const a=e.squashX;if(this.variant==="original"){const r=n.pullX,o=n.pullY,l=Math.max(.001,Math.hypot(r,o));for(let c=0;c<t.length;c++){const u=t[c],f=(1+Math.tanh((u.x*r+u.y*o)/l*2.5))*.35;s[c]={x:u.x*a+r*f,y:u.y*a+o*f}}}else{const r=Math.min(1,Math.hypot(n.pullX,n.pullY)),o=Math.atan2(n.pullY,n.pullX),l=Math.cos(o),c=Math.sin(o);for(let u=0;u<t.length;u++){const f={x:t[u].x*a,y:t[u].y*a},h=f.x*l+f.y*c,d=-f.x*c+f.y*l,m=h+r*.95*(1+Math.tanh(h*2.5))/2,x=d*(1-r*.42*Math.exp(-(((h-.45)/.25)**2)));s[u]={x:m*l-x*c,y:m*c+x*l}}}Uu(s,this.radii)}express(t){const e=this.mind,n=e.pose,s=this.expressionState;e.state!==this.state?(this.state=e.state,this.stateAge=0):this.stateAge+=t;const a=(m,x,p)=>m+(x-m)*(1-Math.exp(-t*p)),r=e.state==="Happy Bounce"||this.time<this.happyUntil;s.happy=a(s.happy,r?1:0,r?18:6);const o=e.state==="Recoil"||e.startled;s.shock=a(s.shock,o?1:0,o?30:8),s.wide=a(s.wide,e.state==="Notice User"||e.state==="Wake Up"&&this.stateAge>.6?1:0,12);let l=1-n.openness;if(e.state==="Wake Up")for(const m of[.12,.42]){const x=(this.stateAge-m)/.18;x>0&&x<1&&(l=Math.max(l,Math.sin(Math.PI*x)))}const c=this.tricks,u=c.dizzy;s.heart=a(s.heart,this.time<this.heartUntil?1:0,14);const f=Math.max(c.love,s.heart),h=this.time<this.starUntil;s.star=a(s.star,h?1:0,h?16:6),this.spin+=t*7*u;const d=n.tilt+Math.sin(this.time*5)*.12*u+Math.sin(this.time*7)*.1*f;return l*=1-Math.max(s.happy,s.shock,u,f,s.star),{blink:bi(l),gazeX:n.gazeX,gazeZ:n.gazeY,facingX:n.facingX,facingZ:n.facingY,tilt:d,happy:s.happy,shock:s.shock,wide:s.wide,spiral:u,spin:this.spin,heart:f,peek:e.peek,star:s.star}}}function Uu(i,t){const e=i.length;for(let n=0;n<pn;n++){const s=n/pn*Is,a=Math.cos(s),r=Math.sin(s);let o=-1;for(let l=0;l<e;l++){const c=i[l],u=i[(l+1)%e],f=u.x-c.x,h=u.y-c.y,d=a*h-r*f;if(Math.abs(d)<1e-9)continue;const m=(c.x*h-c.y*f)/d,x=(c.x*r-c.y*a)/d;m>0&&x>=0&&x<=1&&m>o&&(o=m)}o>0?t[n]=o:t[n]>0||(t[n]=.85)}}class hy{enabled=!0;volume=.65;ctx=null;ensure(){if(!this.enabled||this.volume<=.01||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext??window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}play(t){const e=this.ensure();if(!e)return;const n=e.currentTime,s=Math.min(1,Math.max(0,this.volume))*.16,a=(r,o,l,c=0,u="sine",f=1)=>{const h=e.createOscillator(),d=e.createGain();h.type=u,h.frequency.setValueAtTime(r,n+c),o!==r&&h.frequency.exponentialRampToValueAtTime(Math.max(30,o),n+c+l),d.gain.setValueAtTime(1e-4,n+c),d.gain.linearRampToValueAtTime(s*f,n+c+Math.min(.018,l*.25)),d.gain.exponentialRampToValueAtTime(1e-4,n+c+l),h.connect(d),d.connect(e.destination),h.start(n+c),h.stop(n+c+l+.02)};switch(t){case"touch":a(340,520,.075,0,"sine",.65);break;case"peek":a(420,560,.09,0,"sine",.45);break;case"arrive":a(220,390,.12,0,"sine",.75),a(390,290,.09,.08,"sine",.45);break;case"happy":a(440,480,.12,0,"sine",.75),a(660,700,.18,.09,"sine",.8);break;case"love":a(523.25,523.25,.14,0,"sine",.7),a(659.25,659.25,.16,.09,"sine",.75),a(783.99,800,.24,.18,"triangle",.65);break;case"purr":a(110,96,.35,0,"triangle",.55),a(165,148,.32,.06,"sine",.35);break;case"shock":a(740,310,.13,0,"triangle",.9);break;case"dizzy":a(560,320,.14,0,"sine",.7),a(460,260,.14,.12,"sine",.65),a(380,210,.18,.24,"sine",.6);break;case"wake":a(280,440,.22,0,"sine",.6),a(440,587,.18,.14,"sine",.5);break;case"eat":a(260,510,.085,0,"sine",.75),a(540,780,.11,.075,"triangle",.6);break;case"groom":a(392,415,.28,0,"sine",.45),a(523.25,554,.28,.06,"sine",.45),a(659.25,698,.32,.12,"triangle",.4),a(783.99,880,.36,.18,"sine",.4);break;case"trick":a(440,466,.1,0,"sine",.7),a(587.33,622,.11,.08,"sine",.75),a(880,932,.2,.16,"triangle",.7);break;case"levelup":a(523.25,523.25,.13,0,"triangle",.75),a(659.25,659.25,.13,.1,"triangle",.8),a(783.99,783.99,.15,.2,"triangle",.85),a(1046.5,1080,.36,.3,"sine",.9);break;case"refuse":a(260,210,.09,0,"sine",.55),a(215,175,.11,.1,"sine",.5);break}}}class uy{active=!1;x=0;z=0;vx=0;vz=0;age=0;catches=0;cooldown=0;caught=!1;toss(t,e,n,s){const a=Math.atan2(-e,-t)+(Math.random()-.5)*1.4,r=1.4+Math.random()*.9;this.x=Math.max(-n,Math.min(n,t+Math.cos(a)*r)),this.z=Math.max(-s,Math.min(s,e+Math.sin(a)*r));const o=2.4+Math.random()*1.2;this.vx=Math.cos(a+.5)*o,this.vz=Math.sin(a+.5)*o,this.active=!0,this.age=0,this.catches=0,this.cooldown=.25,this.caught=!1}clear(){this.active=!1,this.caught=!1}step(t,e,n,s,a,r){if(this.caught=!1,!this.active)return;t=Math.min(.05,Math.max(0,t)),this.age+=t,this.cooldown=Math.max(0,this.cooldown-t);const o=Math.exp(-t*2.2);this.vx*=o,this.vz*=o,this.x+=this.vx*t,this.z+=this.vz*t,Math.abs(this.x)>a&&(this.x=Math.sign(this.x)*a,this.vx*=-.7),Math.abs(this.z)>r&&(this.z=Math.sign(this.z)*r,this.vz*=-.7);const l=this.x-e,c=this.z-n,u=Math.hypot(l,c);if(this.cooldown<=0&&u<s*.95+.22){if(this.catches++,this.caught=!0,this.cooldown=.9,this.catches>=4){this.active=!1;return}const f=u>1e-4?l/u:Math.cos(this.age*3),h=u>1e-4?c/u:Math.sin(this.age*3),d=3.6+Math.random()*1.4;this.vx=f*d+(Math.random()-.5)*1.2,this.vz=h*d+(Math.random()-.5)*1.2}this.age>30&&(this.active=!1)}}class dy{active=!1;level=0;ctx=null;analyser=null;stream=null;wave=new Float32Array(1024);baseline=.01;cooldown=0;async start(){if(this.active)return!0;try{const t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!1}}),e=window.AudioContext??window.webkitAudioContext,n=new e;await n.resume();const s=n.createAnalyser();return s.fftSize=1024,s.smoothingTimeConstant=.2,n.createMediaStreamSource(t).connect(s),this.ctx=n,this.analyser=s,this.stream=t,this.active=!0,this.baseline=.015,this.cooldown=.6,!0}catch{return this.stop(),!1}}stop(){this.active=!1,this.level=0,this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.analyser=null}step(t){if(!this.active||!this.analyser)return null;this.cooldown=Math.max(0,this.cooldown-t),this.analyser.getFloatTimeDomainData(this.wave);let e=0;for(let a=0;a<this.wave.length;a++)e+=this.wave[a]*this.wave[a];const n=Math.sqrt(e/this.wave.length);this.level=Math.min(1,n*4);const s=n/Math.max(.008,this.baseline);return this.baseline+=(n-this.baseline)*(1-Math.exp(-t*1.4)),this.cooldown>0?null:n>.14&&s>3.2?(this.cooldown=1.6,"clap"):n>.045&&s>2?(this.cooldown=2.2,"call"):null}}const Ei=[{level:1,name:"幼生磁滴",minBond:0,scale:.86,trick:"jump",trickName:"跳躍打招呼"},{level:2,name:"靈動磁團",minBond:25,scale:.96,trick:"spin",trickName:"旋轉水花"},{level:3,name:"共鳴磁靈",minBond:65,scale:1.07,trick:"bloom",trickName:"磁刺開花"},{level:4,name:"結晶磁獸",minBond:130,scale:1.16,trick:"pulse",trickName:"愛心脈動"}],fy={curious:"好奇寶寶",clingy:"黏人撒嬌",playful:"活潑好動",zen:"沉穩療癒"},an=(i,t=0,e=100)=>Math.max(t,Math.min(e,i));class py{hunger=72;mood=78;clean=80;bond=0;affection=0;play=0;calm=0;feeds=0;grooms=0;tricks=0;foods=[];nextFoodId=1;trickCursor=0;ringAge=-1;ringColor="#5ce1e6";note=null;noteTime=0;praiseWindow=0;ate=!1;leveledUp=!1;welcomed=!1;lastLevel=1;maxLevel=Ei.length;lockedNotified=!1;get stage(){let t=Ei[0];for(const e of Ei)e.level<=this.maxLevel&&this.bond>=e.minBond&&(t=e);return t}get nextStage(){const t=Ei.findIndex(e=>e.level===this.stage.level);return t>=0&&t+1<Ei.length?Ei[t+1]:null}get evolutionLocked(){const t=this.nextStage;return!!t&&t.level>this.maxLevel&&this.bond>=t.minBond}get unlockedTricks(){return Ei.filter(t=>t.level<=this.maxLevel&&this.bond>=t.minBond)}setProUnlocked(t){const e=this.stage.level;this.maxLevel=t?Ei.length:2,t&&(this.lockedNotified=!1),this.stage.level>e?(this.lastLevel=this.stage.level,this.leveledUp=!0,this.ringAge=0,this.ringColor="#ffd166",this.mood=an(this.mood+20),this.say("進化成長為{name}！",3.4,{name:this.stage.name})):this.lastLevel=this.stage.level}get personality(){return this.affection+this.play+this.calm<4?"curious":this.affection>=this.play&&this.affection>=this.calm?"clingy":this.play>=this.affection&&this.play>=this.calm?"playful":"zen"}get personalityLabel(){return fy[this.personality]}get growthScale(){return this.stage.scale}get statusOverride(){return this.noteTime>0&&this.note?this.note:this.foods.length>0?{key:"發現磁粉點心！"}:this.hunger<26?{key:"肚子餓了，想吃磁粉"}:this.clean<30?{key:"毛刺亂亂的，想梳理"}:this.mood<30?{key:"有點無聊，陪我玩嘛"}:null}say(t,e=2.4,n){this.note={key:t,vars:n},this.noteTime=e}addBond(t){const e=this.stage.level;this.bond=Math.max(0,Math.round(this.bond+t)),this.stage.level>e?(this.lastLevel=this.stage.level,this.leveledUp=!0,this.ringAge=0,this.ringColor="#ffd166",this.mood=an(this.mood+20),this.say("進化成長為{name}！",3.4,{name:this.stage.name})):this.evolutionLocked&&!this.lockedNotified&&(this.lockedNotified=!0,this.say("羈絆已滿！解鎖 PRO 繼續進化",3.4))}reset(){this.hunger=72,this.mood=78,this.clean=80,this.bond=0,this.affection=0,this.play=0,this.calm=0,this.feeds=0,this.grooms=0,this.tricks=0,this.foods=[],this.ringAge=-1,this.note=null,this.noteTime=0,this.praiseWindow=0,this.lastLevel=1,this.lockedNotified=!1}restore(t){if(!t||typeof t!="object")return;const e=(n,s,a=0,r=1e9)=>typeof n=="number"&&Number.isFinite(n)?Math.max(a,Math.min(r,n)):s;if(this.hunger=e(t.hunger,72,0,100),this.mood=e(t.mood,78,0,100),this.clean=e(t.clean,80,0,100),this.bond=e(t.bond,0,0,99999),this.affection=e(t.affection,0),this.play=e(t.play,0),this.calm=e(t.calm,0),this.feeds=e(t.feeds,0),this.grooms=e(t.grooms,0),this.tricks=e(t.tricks,0),this.lastLevel=this.stage.level,typeof t.at=="number"&&Number.isFinite(t.at)){const n=Math.max(0,(Date.now()-t.at)/1e3);this.hunger=Math.max(18,this.hunger-n*.004),this.mood=Math.max(40,this.mood-n*.002),n>180&&(this.welcomed=!0,this.say("好久不見，想你了！",3.2))}}snapshot(){return{hunger:+this.hunger.toFixed(1),mood:+this.mood.toFixed(1),clean:+this.clean.toFixed(1),bond:this.bond,affection:this.affection,play:this.play,calm:this.calm,feeds:this.feeds,grooms:this.grooms,tricks:this.tricks,at:Date.now()}}dropFood(t,e,n,s){if(this.hunger>=96&&this.foods.length===0)return this.say("吃飽了，吃不下囉",2),!1;const a=Math.random()*Math.PI*2,r=Math.max(1,3-this.foods.length);for(let o=0;o<r;o++){const l=a+o*Math.PI*2/3+(Math.random()-.5)*.45,c=1.25+Math.random()*.75,u=Math.max(-n,Math.min(n,t+Math.cos(l)*c)),f=Math.max(-s,Math.min(s,e+Math.sin(l)*c));this.foods.push({id:this.nextFoodId++,x:u,z:f,vx:Math.cos(l)*.65,vz:Math.sin(l)*.65,age:0,rich:o===0&&this.hunger<65})}return this.say("撒下磁粉點心！",1.8),!0}groom(){this.clean=100,this.mood=an(this.mood+14),this.affection+=1,this.grooms+=1,this.ringAge=0,this.ringColor="#5ce1e6";const t=this.praiseWindow>0?5:0;this.praiseWindow=0,this.addBond(7+t),this.leveledUp||this.say(t?"被稱讚又梳理，超開心！":"磁化梳理中，亮晶晶！",2.4)}recordPet(t){this.affection+=1,this.mood=an(this.mood+(t?8:14)),t&&(this.calm+=1);const e=!t&&this.praiseWindow>0?6:0;e&&(this.praiseWindow=0),this.addBond((t?4:8)+e),e&&!this.leveledUp&&this.say("最喜歡被稱讚了！",2.4)}recordToyCatch(){this.play+=1,this.mood=an(this.mood+10),this.hunger=an(this.hunger-2.2),this.clean=an(this.clean-3.5),this.addBond(5)}triggerTrick(){const t=this.unlockedTricks,e=t[this.trickCursor%t.length];return this.trickCursor=(this.trickCursor+1)%t.length,this.play+=1,this.tricks+=1,this.mood=an(this.mood+9),this.hunger=an(this.hunger-2.5),this.praiseWindow=7,this.addBond(6),this.leveledUp||this.say("表演特技：{name}！",2.6,{name:e.trickName}),{id:e.trick,name:e.trickName}}recordNap(){this.calm+=1,this.say("找個舒服的角落充電…",2.2)}nearestFood(t,e){let n=null,s=1/0;for(const a of this.foods){const r=Math.hypot(a.x-t,a.z-e);r<s&&(s=r,n=a)}return n}clearFoods(){this.foods=[]}step(t,e,n,s,a){this.ate=!1,this.leveledUp=!1,t=Math.min(.05,Math.max(0,t)),this.noteTime>0&&(this.noteTime=Math.max(0,this.noteTime-t)),this.praiseWindow>0&&(this.praiseWindow=Math.max(0,this.praiseWindow-t)),this.ringAge>=0&&(this.ringAge+=t/1.15,this.ringAge>=1&&(this.ringAge=-1)),this.hunger=an(this.hunger-t*(a?.015:.055)),this.clean=an(this.clean-t*(a?.005:.03));const r=this.hunger<25?25:this.clean<25?45:65;this.mood>r&&(this.mood=an(this.mood-t*.035)),a&&(this.mood=an(this.mood+t*.06));const o=[];for(const l of this.foods){l.age+=t;const c=Math.exp(-t*4.2);l.vx*=c,l.vz*=c;const u=e-l.x,f=n-l.z,h=Math.hypot(u,f);if(h<s*2.15&&h>1e-4){const d=(1-h/(s*2.15))*18;l.vx+=u/h*d*t,l.vz+=f/h*d*t}if(l.x+=l.vx*t,l.z+=l.vz*t,h<s*.8+.16&&l.age>.18){this.ate=!0,this.feeds+=1,this.affection+=1,this.hunger=an(this.hunger+(l.rich?20:13)),this.mood=an(this.mood+7);const d=this.praiseWindow>0?4:0;d&&(this.praiseWindow=0),this.addBond(5+d),this.leveledUp||this.say(this.hunger>=95?"吃得好滿足！":"好好吃！",1.8);continue}l.age<28&&o.push(l)}this.foods=o}}var Gr;(function(i){i.Heavy="HEAVY",i.Medium="MEDIUM",i.Light="LIGHT"})(Gr||(Gr={}));var Ql;(function(i){i.Success="SUCCESS",i.Warning="WARNING",i.Error="ERROR"})(Ql||(Ql={}));const Xo=Zu("Haptics",{web:()=>Ku(()=>import("./web-Dr7-0a3z.js"),__vite__mapDeps([0,1]),import.meta.url).then(i=>new i.HapticsWeb)});function qe(i){if(!Ju)return;(i==="happy"?Xo.notification({type:Ql.Success}):i==="shock"?Xo.impact({style:Gr.Heavy}):Xo.impact({style:Gr.Light})).catch(()=>{})}function Qs(i){const t=navigator.audioSession;if(t)try{t.type=i}catch{}}const Nu=Zu("ScreenOrientation",{web:()=>Ku(()=>import("./web-CWmPmE_L.js"),__vite__mapDeps([2,1]),import.meta.url).then(i=>new i.ScreenOrientationWeb)});function $d(i){Ju&&(i?Nu.lock({orientation:"portrait"}):Nu.unlock()).catch(()=>{})}let Fc=!1,zs=null,Fu=!1;async function Zd(){if(!Fc||document.hidden)return;const i=navigator.wakeLock;if(!(!i||zs&&!zs.released))try{zs=await i.request("screen")}catch{zs=null}}async function Kd(){const i=zs;if(zs=null,i&&!i.released)try{await i.release()}catch{}}function my(){Fu||(Fu=!0,document.addEventListener("visibilitychange",()=>{document.hidden?Kd():Fc&&Zd()}))}function gy(i){Fc=i,my(),i?Zd():Kd()}class xy{enabled=!1;ax=0;az=0;onShake;targetX=0;targetZ=0;listening=!1;shakeHits=[];lastShake=0;async setEnabled(t){if(!t)return this.enabled=!1,this.targetX=this.targetZ=this.ax=this.az=0,!1;if(typeof window>"u")return!1;try{const e=window.DeviceMotionEvent;if(e?.requestPermission&&await e.requestPermission()!=="granted")return!1;const n=window.DeviceOrientationEvent;if(n?.requestPermission&&await n.requestPermission()!=="granted")return!1}catch{return!1}return this.enabled=!0,this.bind(),!0}bind(){this.listening||typeof window>"u"||(this.listening=!0,window.addEventListener("deviceorientation",t=>{if(!this.enabled)return;const e=t.gamma??0,n=t.beta??0,s=a=>Math.max(-1,Math.min(1,a));this.targetX=s(e/45)*14,this.targetZ=s((n-35)/45)*14}),window.addEventListener("devicemotion",t=>{if(!this.enabled)return;const e=t.acceleration??t.accelerationIncludingGravity;if(!e)return;const n=Math.hypot(e.x??0,e.y??0,e.z??0),s=t.acceleration?16:25,a=performance.now();n>s&&a-this.lastShake>140&&(this.lastShake=a,this.shakeHits=this.shakeHits.filter(r=>a-r<1200),this.shakeHits.push(a),this.shakeHits.length>=4&&(this.shakeHits=[],this.onShake?.()))}))}step(t){const e=1-Math.exp(-Math.min(.05,t)*10);if(!this.enabled){this.ax+=(0-this.ax)*e,this.az+=(0-this.az)*e;return}this.ax+=(this.targetX-this.ax)*e,this.az+=(this.targetZ-this.az)*e}}function Jd(){const i=new Date,t=e=>String(e).padStart(2,"0");return`${i.getFullYear()}${t(i.getMonth()+1)}${t(i.getDate())}-${t(i.getHours())}${t(i.getMinutes())}${t(i.getSeconds())}`}function jd(i,t){const e=URL.createObjectURL(i),n=document.createElement("a");n.href=e,n.download=t,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),4e3)}async function vy(i,t){try{t();const e=await new Promise(n=>i.toBlob(n,"image/png"));return e?(jd(e,`ferrokin-${Jd()}.png`),!0):!1}catch{return!1}}class _y{recording=!1;recorder=null;chunks=[];timer=0;tickTimer=0;remaining=0;onTick;onDone;get supported(){return typeof MediaRecorder<"u"&&typeof HTMLCanvasElement<"u"&&"captureStream"in HTMLCanvasElement.prototype}start(t,e=10){if(this.recording||!this.supported)return!1;try{const n=t.captureStream(30),a=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4"].find(o=>MediaRecorder.isTypeSupported(o))??"",r=a?new MediaRecorder(n,{mimeType:a,videoBitsPerSecond:4e6}):new MediaRecorder(n);return this.chunks=[],r.ondataavailable=o=>{o.data.size>0&&this.chunks.push(o.data)},r.onstop=()=>{clearTimeout(this.timer),clearInterval(this.tickTimer),this.recording=!1;const o=this.chunks.length>0;if(o){const l=(r.mimeType||"").includes("mp4")?"mp4":"webm";jd(new Blob(this.chunks,{type:r.mimeType||"video/webm"}),`ferrokin-${Jd()}.${l}`)}this.chunks=[],this.recorder=null,this.onDone?.(o)},this.recorder=r,this.recording=!0,this.remaining=e,this.onTick?.(this.remaining),r.start(250),this.tickTimer=window.setInterval(()=>{this.remaining=Math.max(0,this.remaining-1),this.onTick?.(this.remaining)},1e3),this.timer=window.setTimeout(()=>this.stop(),e*1e3),!0}catch{return this.recording=!1,this.recorder=null,!1}}stop(){!this.recording||!this.recorder||(clearTimeout(this.timer),clearInterval(this.tickTimer),this.recorder.state!=="inactive"&&this.recorder.stop())}}let Qd="zh";function My(i){return i!=="auto"?i:(navigator.languages?.length?navigator.languages:[navigator.language]).some(e=>/^zh\b/i.test(e))?"zh":"en"}function yy(i){Qd=i,document.documentElement.lang=i==="zh"?"zh-Hant":"en"}function W(i,t){let e=Qd==="en"?tc[i]??i:i;return t&&(e=e.replace(/\{(\w+)\}/g,(n,s)=>s in t?String(t[s]):n)),e}const ku=new WeakMap,Ou=new WeakMap,Sy=["aria-label","placeholder","title"];function by(i=document.body){const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:e=>e instanceof Element&&(e.hasAttribute("data-i18n-skip")||e.tagName==="SCRIPT"||e.tagName==="STYLE")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});for(let e=t.nextNode();e;e=t.nextNode())if(e.nodeType===Node.TEXT_NODE){const n=ku.get(e)??e.textContent??"",s=n.trim();if(!s||!(s in tc))continue;ku.set(e,n),e.textContent=n.replace(s,W(s))}else{const n=e,s=Ou.get(n)??{};for(const a of Sy){const r=s[a]??n.getAttribute(a);!r||!(r in tc)||(s[a]=r,n.setAttribute(a,W(r)))}Ou.set(n,s)}}const tc={音樂:"Music",寵物:"Pet",設定:"Settings",隱藏介面:"Hide controls",顯示介面:"Show controls",模式:"Mode","調整你的 ferrokin":"Make ferrokin yours",關閉:"Close",關閉設定:"Close settings",設定模式:"Settings for",聲音輸入:"Sound input",拾音敏感度:"Mic sensitivity","只影響麥克風拾音，音樂檔案和 Demo 的表現維持原樣。":"Only affects the microphone; music files and the Demo play as they are.",畫面變化:"Variety",緩慢自轉:"Slow turn",鏡頭漫遊:"Roaming camera","磁流體整團慢慢轉向，同樣的動作會從不同方向出現。":"The whole body slowly turns, so the same moves come from new directions.","鏡頭緩慢左右擺動、高低起伏，換個角度看。拖動畫面時暫停。":"The camera slowly sways side to side and up and down for a new angle. Pauses while you drag the view.",電子:"Electronic",慢板:"Lo-fi",放克:"Funk",冥想:"Meditation",雨聲:"Rain",深眠:"Sleep 4-7-8","Demo 歌曲":"Demo songs",丟磁珠:"Toss bead",拍照:"Snap",錄影:"Rec",拍照截圖:"Save snapshot",錄製短片:"Record clip","超興奮！":"Starry-eyed!","已儲存截圖。":"Snapshot saved.","已儲存短片。":"Clip saved.","此瀏覽器不支援錄影功能。":"Video recording is not supported in this browser.","聲音互動（麥克風）":"Voice interaction (mic)","拍手會嚇牠一跳，輕聲叫喚會轉頭看你（只在裝置上分析）。":"Claps startle it; gentle calls make it look up (processed on-device only).",隱藏介面時顯示時鐘:"Desk clock in hidden mode","進入隱藏介面後在左上角顯示極簡時鐘，適合當桌面擺飾。":"Show a minimal clock when controls are hidden.","冥想／深眠呼吸引導":"Breath guide","播放冥想或深眠音景時顯示吸氣、屏息與吐氣節奏提示。":"Show inhale, hold and exhale cues for Meditation and Sleep.",吸氣:"Inhale",屏息:"Hold",吐氣:"Exhale","相伴第 {days} 天 · 摸頭 {pets} 次 · 玩磁珠 {toys} 次":"Day {days} together · {pets} head pats · {toys} bead catches",動作款式:"Motion style",圓滑版:"Smooth",尖刺版:"Spiky",原版:"Original","Pet 名字":"Pet name",款式:"Style",眼睛:"Eyes","點陣 LED":"LED dots",發光圓環:"Glowing rings",眼睛顏色:"Eye colour","點陣與圓環皆可自訂發光顏色。":"Both LED dots and glowing rings can use any glow colour.",琥珀橘:"Amber",天青光:"Cyan glow",液體質感:"Liquid feel",結實果凍:"Firm jelly",標準磁流體:"Standard",稀薄液體:"Fluid","調整磁流體的 Q 彈度與流動感。":"Adjust how bouncy or fluid the surface feels.",螢幕與視角:"Screen & view",保持螢幕常亮:"Keep screen awake","觀看音樂或寵物時不自動關閉螢幕。":"Prevent the screen from dimming while watching.",重設視角與大小:"Reset view & size","已重設視角與大小。":"View and size reset.",畫面更新率:"Frame rate","越高越流暢、越耗電。":"Higher is smoother but uses more battery.","目前約 {n} fps · 每幀運算 {ms} ms":"Now about {n} fps · {ms} ms of work per frame",再看一次操作說明:"Show the tips again",重設此模式設定:"Reset this mode","確定還原？":"Reset?",確認重設:"Reset",取消:"Cancel",全部恢復初始值:"Reset all to defaults","確定全部恢復初始值？":"Clear all saved settings and reset?",確認恢復:"Reset all",設定會自動保存於此裝置:"Settings are saved on this device automatically","此瀏覽器無法保存設定；目前的調整仍會立即套用。":"Settings cannot be saved here; changes still apply right away.","已還原 {scope} 的預設設定。":"{scope} settings are back to their defaults.",知道了:"Got it",音源與播放:"Sound source and playback",匯入音檔:"Import audio",麥克風:"Microphone","倒退 10 秒":"Back 10 seconds",播放或暫停:"Play or pause",停止:"Stop",播放位置:"Position",音量:"Volume",選擇音源開始:"Pick a sound source to start","無法播放此檔案：請選「檔案」App 裡未加密的音檔":"Can’t play this file: pick an unprotected audio file from the Files app","無法使用麥克風：請允許麥克風權限後再試一次":"Microphone unavailable: allow microphone access and try again",音樂模式:"Music",選音源:"Pick a sound","播放 Demo、匯入音檔，或打開麥克風聽身邊的音樂。":"Play the Demo, import an audio file, or turn on the microphone to follow the music around you.","只能選「檔案」App 裡的音檔；Apple Music 的歌曲有版權保護，無法匯入。":"Pick audio files from the Files app. Apple Music songs are copy-protected and can’t be imported.",轉視角:"Look around","在畫面上拖曳。":"Drag on the screen.",調整大小:"Resize","雙指捏合。":"Pinch with two fingers.","右上角：外觀、背景燈光、陰影、畫面更新率。":"Top right: finish, background lights, shadow, frame rate.",寵物模式:"Pet","按住牠拖曳，牠會跟著你的手指走。":"Hold and drag it; it follows your finger.",逗牠開心:"Make it happy","按住牠約半秒再放開。":"Hold it for about half a second, then let go.",帶著走:"Lead it",摸頭:"Pet its head","在牠身上慢慢來回滑四下，牠會冒出愛心眼。":"Slowly stroke back and forth over it four times for heart eyes.",甩暈牠:"Make it dizzy","按住牠快速來回甩，牠會頭暈眼花。":"Hold it and shake quickly back and forth.",盯著再衝:"Stare, then dash","長按空白處，牠會盯著看一秒，再衝過去。":"Press and hold an empty spot: it stares for a second, then dashes over.","玩累了會自己去睡覺充電。睡著時點一下會偷看，點兩下會嚇醒。":"When tired it naps to recharge. Tap once while it sleeps and it peeks; tap twice and it wakes with a start.",嚇牠一跳:"Startle it","很快地連點牠三下。":"Tap it three times quickly.",叫牠過來:"Call it over","在任何地方點兩下。":"Double-tap anywhere.","轉視角、調大小":"Look around, resize","拖曳空白處轉視角，雙指捏合調整大小。":"Drag empty space to look around; pinch to resize.",休息:"Rest","雙擊任意位置叫我過去，也可以拖動我。":"Double-tap anywhere to call me, or drag me around.","休息充電中，雙擊想讓我過去的位置。":"Recharging. Double-tap where you want me to go.",陪在你身邊:"Right here with you",看看旁邊:"Looking around",注意到你了:"Noticed you",讓我看看:"Let me see",音畫同步:"A/V sync",音畫同步說明:"About A/V sync","覺得動作比音樂慢，往右調；比音樂快，往左調。每支手機的效能不同，耳機（尤其藍牙）也會有延遲，可依自己的感覺微調。只影響 Demo 和音樂檔案；麥克風是即時的聲音，不受影響。":"If the motion trails the music, slide right; if it runs ahead, slide left. Phones differ in speed and headphones (Bluetooth especially) add their own delay, so adjust it by feel. Affects the Demo and music files only; the microphone is live sound and is not affected.",怎麼和牠互動:"How to play with it",敏感度:"Sensitivity","燈光跟著低頻（鼓、貝斯）一亮一暗，顏色沿用上面的燈光設定。播放 Demo、音樂檔案或開啟麥克風即可看到。":"The lights pulse with the low end (drums, bass), in the colours set above. Play the Demo, a music file or the microphone to see it.",頭好暈:"So dizzy…",好喜歡你:"Love you!",偷看一眼:"Just peeking",被摸得好舒服:"Comfy…","嚇醒了！":"Woke with a start!",嚇了一跳:"Startled!",好開心:"So happy",打瞌睡中:"Dozing",醒來陪你:"Awake for you",來找你了:"Coming to you",觀察一下:"Taking a look",小跑一下:"A little run",一步一步走:"Step by step",散步探索:"Exploring",睡眠充電中:"Sleeping · recharging",找個地方睡覺:"Finding a place to sleep","玩累了，趴一下":"Tired, lying down",趴著休息:"Resting",語言:"Language",自動:"Auto",色相:"Hue",飽和度:"Saturation",明度:"Lightness",柔和色系:"Soft colours",鮮明色系:"Vivid colours",我的顏色:"My colours","用下方「自訂顏色」調好、放開滑桿後，最近 5 個顏色會記在這裡。":"Mix a colour under “Custom colour”; when you let go of a slider, your last 5 colours are kept here.",自訂顏色:"Custom colour","組合 {n}":"Preset {n}",組合名稱:"Preset name","刪除{name}":"Delete {name}","還沒有存檔。":"Nothing saved yet.",儲存目前設定:"Save current settings","最多 {n} 組，再存會取代最舊的一組。":"Up to {n}; saving another replaces the oldest.",光區:"Light zones",中央:"Centre",左上:"Upper left",右上:"Upper right",下方:"Bottom","解鎖 PRO 後可儲存組合。":"Unlock PRO to save presets.","預覽中：關閉設定後恢復。":"Preview: goes back when you close the settings.","：單色流光、雙色流光、疾影、背景燈光（含呼吸、節奏），一次買斷，之後新增的 PRO 功能也包含在內。":": Mono Flow, Duo Flow, Afterimage and background lights (with breathe and rhythm), one purchase, including PRO features added later.",模擬免費版:"Try the free version","網頁預覽：恢復 PRO 全開":"Web preview: open all PRO again",點畫面空白處關閉設定:"Tap the empty preview to close settings","PRO 預覽中・只能用 Demo・關閉設定後恢復":"PRO preview · Demo only · ends when you close settings","PRO 預覽只能搭配 Demo":"PRO preview plays with the Demo only","解鎖 {price}":"Unlock {price}","▶ 用 Demo 預覽":"▶ Preview with the Demo","開了背景燈光時，這是燈光底下的底色。":"With background lights on, this is the colour under them.","已解鎖全部 PRO 外觀，謝謝支持！":"All PRO finishes unlocked. Thank you!","沒有完成購買。":"The purchase wasn’t completed.","網頁預覽版：PRO 外觀全部開放。":"Web preview: all PRO finishes are open.","已解鎖全部 PRO 外觀。":"All PRO finishes are unlocked.","解鎖 PRO":"Unlock PRO","：單色流光、雙色流光、疾影，一次買斷，之後新增的 PRO 外觀也包含在內。":": Mono Flow, Duo Flow and Afterimage, one purchase, including PRO finishes added later.","開啟購買…":"Opening purchase…","解鎖全部 PRO · {price}":"Unlock all PRO · {price}","查詢購買紀錄…":"Checking purchases…",恢復購買:"Restore purchase",精選主題:"Curated scenes","一鍵套用外觀、背景燈光、陰影與動作風格。":"Apply finish, lights, shadow and motion style in one tap.",極簡白瓷:"Minimal porcelain",深夜冥想:"Midnight calm",賽博雙光:"Cyber duo",熔岩律動:"Molten pulse",外觀:"Finish",黑色亮面:"Black gloss",霧面墨玉:"Matte obsidian",單色流光:"Mono Flow",雙色流光:"Duo Flow",疾影:"Afterimage",液態水銀:"Liquid mercury",幻彩油膜:"Iridescent oil",熔岩餘燼:"Magma ember","磁流體本身不變；付費外觀在它上面加上流動的光、殘影或特殊材質。":"The liquid stays the same; PRO finishes add flowing light, afterimage or special materials.","低光澤絲絨霧面黑，呈現柔和低調的墨玉質感。":"Soft velvet matte black with a subtle obsidian sheen.","高反光銀白液態金屬質感，搭配深色底色更有未來感。":"Mirror-like silver liquid metal; pairs well with a dark backdrop.","依視角與液體曲面折射出幻彩薄膜光澤，尖刺與波紋更立體。":"Thin-film rainbow shimmer across curves, ripples and spikes.","冷卻黑曜石表面在邊緣與劇烈律動處透出橘紅熔岩餘燼。":"Dark obsidian crust glowing with molten orange embers along rims and motion.",寵物互動音效:"Pet sound effects","輕柔的合成物理音效，摸頭、彈跳、嚇醒時發聲。":"Gentle synthesized sounds for touches, bounces and reactions.","傾斜感應（陀螺儀）":"Tilt sensor (gyroscope)","傾斜手機時液體隨重力晃動；搖晃手機可把寵物甩暈。":"Tilting sways the liquid; shaking your phone makes the pet dizzy.",上一首:"Previous track",下一首:"Next track",循環模式:"Repeat mode","循環：列表":"Repeat: all","循環：單曲":"Repeat: one","循環：關閉":"Repeat: off","無法啟用傾斜感應：請允許動作與方向權限":"Tilt sensor unavailable: allow motion & orientation access","已套用主題：{name}":"Applied scene: {name}","預覽中：關閉設定後會回到黑色亮面。":"Preview: closing the settings goes back to Black gloss.",螢光綠:"Neon green","快速甩出的部分會留下會淡掉的彩色殘影；不動時沒有。轉動視角時暫停。":"Fast-moving parts leave a fading coloured afterimage; none when still. Paused while you turn the view.",殘影顏色:"Afterimage colour",殘影長度:"Afterimage length","{n} 秒":"{n} s",我的疾影:"My afterimages","光效顏色 1":"Light colour 1",光效顏色:"Light colour","光效顏色 2":"Light colour 2",透明度:"Opacity","光只在液體流動時跑動，靜止時幾乎看不見。":"The light only travels while the liquid moves; at rest it is barely visible.",我的雙色流光:"My Duo Flows",我的單色流光:"My Mono Flows",背景燈光:"Background lights",開啟背景燈光:"Background lights on","套用到全部光區：":"Apply to all zones:",全部光區顏色:"All zones colour",燈光總亮度:"Overall brightness",個別光區設定:"Individual zones","{n} 個已開啟":"{n} on","正在調整：{zone}":"Editing: {zone}","先點一個位置，再選它的顏色。":"Tap a position first, then pick its colour.","{zone}顏色":"{zone} colour",開啟此光區:"Zone on",光區亮度:"Zone brightness",未觸發時的底色:"Base colour between beats","總亮度 {n}%":"Brightness {n}%",背景底色:"Background colour","燈光也會映在磁流體的邊緣。":"The lights also reflect along the liquid’s edge.",我的燈光組合:"My light presets",背景燈光模式:"Light mode",固定:"Steady",呼吸:"Breathe",節奏:"Rhythm",呼吸週期:"Breath period","{n} 秒／次":"{n} s per breath",明暗幅度:"Depth","背景底色緩慢呼吸，不跟隨節拍；週期越短，呼吸越快。":"The background slowly breathes, not with the beat; a shorter period breathes faster.","1. 選擇觸發顏色":"1. Pick the flash colour","改色會套用到「{source}」已綁定的 {n} 個光區。":"A new colour applies to the {n} zones linked to “{source}”.","之後點的光區會用這個顏色亮起。":"Zones you tap next will light up in this colour.",觸發顏色:"Flash colour","2. 選擇音訊來源":"2. Pick a sound source",燈光音訊來源:"Light sound source","3. 點選光區，可複選":"3. Tap zones (several allowed)","點到的光區會跟著{source}亮起，再點一次取消。":"Tapped zones light up with the {source}; tap again to remove.","先選上面的音量、低頻、中頻或高頻。":"First pick volume, bass, mids or treble above.",未綁定:"Not linked",反應細節:"Response","敏感度 {n}×":"Sensitivity {n}×",觸發敏感度:"Sensitivity",亮光強度:"Flash strength",淡出時間:"Fade-out","取較強的來源控制亮度，不相加；淡出後回到底色。":"The stronger source sets the brightness (they don’t add up); it fades back to the base colour.","播放 Demo、音樂檔案或開啟麥克風，即可看到反應。":"Play the Demo, a music file or the microphone to see it react.",低頻:"Bass",中頻:"Mids",高頻:"Treble",純白:"White",石墨:"Graphite",預設:"Default","寵物模式只用單一底色，不開背景燈光，省電也更順。":"Pet mode uses one plain colour (no background lights): smoother and easier on the battery.",左上角:"Top left",上方:"Top",右上角:"Top right",右側:"Right",右下角:"Bottom right",左下角:"Bottom left",左側:"Left",中央左上:"Centre upper left",中央右上:"Centre upper right",中央下方:"Centre bottom",電光藍:"Electric blue",桃紅:"Magenta",藍紫:"Violet blue",青綠:"Teal",橘紅:"Orange red",薄荷綠:"Mint",淡紫藍:"Periwinkle",冰青藍:"Ice cyan",霧灰:"Mist grey",柔青:"Soft cyan",蜜桃:"Peach",奶油黃:"Cream",柔薄荷:"Soft mint",櫻花粉:"Sakura pink",天空藍:"Sky blue",淡紫:"Lavender",陰影:"Shadow",顯示陰影:"Show shadow",陰影細節:"Shadow details","透明度 {n}%":"Opacity {n}%",陰影顏色:"Shadow colour",陰影透明度:"Shadow opacity",陰影距離:"Shadow distance",邊緣柔化:"Softness","距離越長，燈光越低、影子拉得越長；柔化 0 時輪廓清晰。":"Longer distance means a lower light and a longer shadow; softness 0 gives a crisp edge.",寵物養成互動:"Pet care actions",餵食:"Feed",梳理:"Groom",特技:"Trick",小睡:"Nap",叫醒:"Wake",飽足:"Full",心情:"Mood",整潔:"Clean",羈絆:"Bond",幼生磁滴:"Ferro Sprout",靈動磁團:"Lively Orb",共鳴磁靈:"Resonant Spirit",結晶磁獸:"Crystal Beast",跳躍打招呼:"Joyful Hop",旋轉水花:"Swirl Spin",磁刺開花:"Spike Bloom",愛心脈動:"Heart Pulse",好奇寶寶:"Curious",黏人撒嬌:"Affectionate",活潑好動:"Playful",沉穩療癒:"Zen","發現磁粉點心！":"Spotted magnetic treats!","肚子餓了，想吃磁粉":"Hungry for magnetic dust…","毛刺亂亂的，想梳理":"Feeling scruffy — groom me!","有點無聊，陪我玩嘛":"A bit bored — play with me!","進化成長為{name}！":"Evolved into {name}!","好久不見，想你了！":"Missed you! Welcome back!","吃飽了，吃不下囉":"Full already!","撒下磁粉點心！":"Dropped magnetic treats!","被稱讚又梳理，超開心！":"Praised & groomed — so happy!","磁化梳理中，亮晶晶！":"Magnetic grooming — shiny!","最喜歡被稱讚了！":"Loves being praised!","表演特技：{name}！":"Trick: {name}!","找個舒服的角落充電…":"Finding a cosy spot to nap…","吃得好滿足！":"So full & satisfied!","好好吃！":"Yum!","趁現在摸摸牠或餵牠，可以加倍提升羈絆！":"Pet or feed it now to praise the trick for bonus bond!",餵食與成長:"Feed & grow","點擊底部「餵食」撒下磁粉點心，累積羈絆會長大並進化、解鎖新特技。":"Tap Feed to drop magnetic treats; building bond grows your pet and unlocks new tricks.",梳理與稱讚:"Groom & praise","「梳理」能恢復光澤與心情；表演「特技」後馬上摸頭或餵食會有額外羈絆！":"Groom restores sheen and mood; pet or feed right after a Trick for bonus bond!",性格養成:"Personality","多摸頭會變黏人、多玩特技磁珠會更活潑、常陪牠小睡會變沉穩療癒。":"Pats make it affectionate, play makes it lively, and cosy naps make it zen.","在任何地方點兩下，或長按空白處讓牠盯著再衝過去。":"Double-tap anywhere to call it, or press and hold empty space to make it stare and dash over.","玩累了會自己去睡覺，也能點底部「小睡」陪牠充電。":"When tired it naps to recharge, or tap Nap at the bottom anytime.","Lv.{lv} {stage} · {trait}":"Lv.{lv} {stage} · {trait}","羈絆 {bond}/{next}":"Bond {bond}/{next}","羈絆 {bond} · MAX":"Bond {bond} · MAX","Lv.{lv} · PRO":"Lv.{lv} · PRO","羈絆已滿！解鎖 PRO 繼續進化":"Ready to evolve! Unlock PRO for Lv.3–4","已達 Lv.{lv} 進化門檻，解鎖 PRO 繼續成長與解鎖進階特技":"Lv.{lv} milestone reached — unlock PRO to evolve & unlock advanced tricks","聲音互動為 PRO 功能，請至設定解鎖 PRO。":"Voice interaction is a PRO feature. Unlock PRO below.","桌面時鐘為 PRO 功能，請至設定解鎖 PRO。":"Desk clock is a PRO feature. Unlock PRO below.","10 秒短片錄影為 PRO 功能，請至設定解鎖 PRO。":"10s clip recording is a PRO feature. Unlock PRO below.","已解鎖全部 PRO 功能，謝謝支持！":"All PRO features unlocked. Thank you!","網頁預覽版：PRO 功能全部開放。":"Web preview: all PRO features are open.","已解鎖全部 PRO 功能。":"All PRO features are unlocked.","：進階材質與流光、背景燈光、精選主題、寵物進化 Lv.3–4 與聲音互動、桌面時鐘與 10 秒短片錄影，一次買斷，之後新增的 PRO 功能（含更多寵物眼睛造型）也包含在內。":": Premium finishes & flow lights, background lights, curated scenes, Pet Lv.3–4 evolution & voice interaction, desk clock and 10s clip recording — one-time purchase, including future PRO additions (like more pet eye styles).","已解鎖特技：{tricks}":"Unlocked tricks: {tricks}","相伴第 {days} 天 · 餵食 {feeds} · 梳理 {grooms} · 特技 {tricks} · 摸頭 {pets} · 磁珠 {toys}":"Day {days} · {feeds} feeds · {grooms} grooms · {tricks} tricks · {pets} pats · {toys} beads"};function _r(i,t=85){const e=Dc("#A1C8FF",75,!0);e.brightness=t;for(const n of hn){const s=i[n.id]??i.default;s?e.zones[n.id]={enabled:!0,color:s,brightness:80}:e.zones[n.id]={enabled:!1,color:"#168CFF",brightness:0}}return e}const Ey=[{id:"minimal",name:"極簡白瓷",paid:!1,swatch:"linear-gradient(135deg,#e9e7e3 50%,#1c1b19 50%)",preset:"smooth",look:{finish:"black",colors:{...pa},dualColors:{...ma},trail:{...Ds},lights:{...Dc("#A1C8FF",75,!1),background:"white"},backdrop:"#E9E7E3"},lighting:Fn(),shadow:{...ts}},{id:"midnight",name:"深夜冥想",paid:!0,swatch:"linear-gradient(135deg,#0f1724,#1d8cff)",preset:"smooth",look:{finish:"white-blue",colors:{primary:198,secondary:230},dualColors:{...ma},trail:{...Ds},lights:_r({default:"#1A3B6E","center-left":"#168CFF","center-right":"#25DCEC","center-bottom":"#2A4D8F"},55),backdrop:"#11151B"},lighting:{...Fn(),mode:"breathe",period:8,depth:.55},shadow:{enabled:!0,color:"#060a10",opacity:.35,distance:22,softness:18}},{id:"cyber",name:"賽博雙光",paid:!0,swatch:"linear-gradient(135deg,#168cff,#ef25dc)",preset:"spiky",look:{finish:"blue-gold",colors:{...pa},dualColors:{primary:196,secondary:316,opacity:1},trail:{...Ds},lights:_r({"top-left":"#168CFF",top:"#6555FF","top-right":"#EF25DC",left:"#25DCEC",right:"#EF25DC","bottom-left":"#168CFF",bottom:"#6555FF","bottom-right":"#FF45A8","center-left":"#25DCEC","center-right":"#EF25DC","center-bottom":"#6555FF"},72),backdrop:"#12121A"},lighting:{...Fn(),mode:"rhythm",sensitivity:1.7,beatDepth:.72},shadow:{enabled:!0,color:"#090612",opacity:.42,distance:26,softness:16}},{id:"oil",name:"幻彩油膜",paid:!0,swatch:"linear-gradient(135deg,#25e8bf,#6555ff,#ef25dc)",preset:"spiky",look:{finish:"iridescent",colors:{...pa},dualColors:{...ma},trail:{...Ds},lights:_r({"top-left":"#25E8BF","top-right":"#8D9AFF","bottom-left":"#6555FF","bottom-right":"#EF25DC","center-left":"#25DCEC","center-right":"#B6BAFF"},50),backdrop:"#15181F"},lighting:{...Fn(),mode:"breathe",period:6,depth:.45},shadow:{enabled:!0,color:"#0b0d14",opacity:.32,distance:20,softness:14}},{id:"lava",name:"熔岩律動",paid:!0,swatch:"linear-gradient(135deg,#1f120d,#ff5a1f,#ffb32c)",preset:"spiky",look:{finish:"magma",colors:{...pa},dualColors:{...ma},trail:{...Ds},lights:_r({"center-left":"#FF7025","center-right":"#FF451A","center-bottom":"#FFB025","bottom-left":"#C43210",bottom:"#FF7025","bottom-right":"#C43210"},65),backdrop:"#16110F"},lighting:{...Fn(),mode:"rhythm",sensitivity:1.6,beatDepth:.8},shadow:{enabled:!0,color:"#0d0604",opacity:.45,distance:24,softness:12}}];function wy(i){const[t,e,n]=[1,3,5].map(c=>parseInt(i.slice(c,c+2),16)/255),s=Math.max(t,e,n),a=Math.min(t,e,n),r=s-a,o=(s+a)/2;return{h:r?((s===t?(e-n)/r:s===e?(n-t)/r+2:(t-e)/r+4)*60+360)%360:0,s:r?r/(1-Math.abs(2*o-1))*100:0,l:o*100}}function Bu({h:i,s:t,l:e}){const n=(i%360+360)%360/60,s=Math.max(0,Math.min(100,t))/100,a=Math.max(0,Math.min(100,e))/100,r=(1-Math.abs(2*a-1))*s,o=r*(1-Math.abs(n%2-1)),l=a-r/2;return"#"+(n<1?[r,o,0]:n<2?[o,r,0]:n<3?[0,r,o]:n<4?[0,o,r]:n<5?[o,0,r]:[r,0,o]).map(u=>Math.round((u+l)*255).toString(16).padStart(2,"0")).join("").toUpperCase()}const tf=5,ga=8,zu=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i);function Mr(i,t){if(!Array.isArray(i))return[];const e=[];for(const n of i.slice(0,ga)){const s=typeof n?.name=="string"?n.name.trim().slice(0,20):"",a=t(n?.value);s&&a&&e.push({name:s,value:a})}return e}function Ty(i){const t=i??{};return{colors:Array.isArray(t.colors)?t.colors.filter(zu).slice(0,tf):[],lights:Mr(t.lights,e=>{const n=e;return n&&Xd(n.lights)?{lights:n.lights,lighting:Yd(n.lighting)}:null}),mono:Mr(t.mono,e=>e?Sa(e):null),dual:Mr(t.dual,e=>e?{...Sa(e),opacity:Sa(e).opacity??1}:null),trail:Mr(t.trail,e=>{const n=e;return n&&zu(n.color)&&typeof n.length=="number"?{color:n.color,length:Math.max(.1,Math.min(.6,n.length))}:null})}}function Ay(i,t){const e=t.toUpperCase();return[e,...i.filter(n=>n.toUpperCase()!==e)].slice(0,tf)}let Di={colors:[],lights:[],mono:[],dual:[],trail:[]},ef=()=>{};function Ry(i,t){Di=i,ef=t}const ec=i=>{Di={...Di,...i},ef(Di)};function at(i,t={},...e){const n=document.createElement(i);for(const[s,a]of Object.entries(t))a==null||a===!1||(s==="class"?n.className=String(a):s==="style"?n.setAttribute("style",String(a)):s.startsWith("on")?n.addEventListener(s.slice(2),a):s in n&&s!=="list"?n[s]=a:n.setAttribute(s,String(a)));for(const s of e)s!==null&&s!==!1&&n.append(s);return n}function je(i,t,e,n,s,a,r,o,l){const c=at("output",{},a(t)),u=at("input",{type:"range",min:e,max:n,step:s,value:t,"aria-label":i,style:o?`background:${o}`:void 0,oninput:f=>{const h=+f.target.value;c.textContent=a(h),r(h)},onchange:l});return at("label",{class:"row"},at("span",{},i),c,u)}function nc(i,t,e){return at("label",{class:"toggle"},at("span",{},i),at("input",{type:"checkbox",role:"switch",checked:t,onchange:n=>e(n.target.checked)}))}function nf(i,t,e,n){return at("div",{class:"chips",role:"group","aria-label":i},...t.map(s=>at("button",{type:"button","aria-pressed":String(s.id===e),onclick:()=>n(s.id)},s.name,s.tag?at("small",{class:"pro"},s.tag):null)))}function Cy(i,t,e,n){const s=wy(t),a=at("i",{class:"swatch",style:`background:${t}`}),r=at("output",{},t.toUpperCase()),o=()=>{const c=Bu(s);a.setAttribute("style",`background:${c}`),r.textContent=c,e(c)},l=()=>{const c=Bu(s);ec({colors:Ay(Di.colors,c)}),n?.(c)};return at("div",{class:"hsl",role:"group","aria-label":i},at("div",{class:"hsl-head"},at("span",{},i),a,r),je(W("色相"),s.h,0,359,1,c=>`${Math.round(c)}°`,c=>{s.h=c,o()},"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)",l),je(W("飽和度"),s.s,0,100,1,c=>`${Math.round(c)}%`,c=>{s.s=c,o()},void 0,l),je(W("明度"),s.l,0,100,1,c=>`${Math.round(c)}%`,c=>{s.l=c,o()},void 0,l))}const qo=new Set;function Da(i,t,e,n={}){const s=(c,u)=>!!c&&c.toLowerCase()===u.toLowerCase(),a=c=>{e(c),n.redraw?.()},r=c=>at("button",{type:"button",disabled:n.disabled,"aria-pressed":String(s(t,c.color)),title:c.color,onclick:()=>a(c.color)},at("i",{style:`background:${c.color}`}),W(c.name)),o=n.presets?[at("div",{class:"swatches"},...n.presets.map(r))]:["柔和","鮮明"].map(c=>at("div",{},at("strong",{},W(`${c}色系`)),at("div",{class:"swatches"},...Zr.filter(u=>u.group===c).map(r)))),l=at("div",{},at("strong",{},W("我的顏色")),Di.colors.length?at("div",{class:"swatches"},...Di.colors.map(c=>r({name:c.toUpperCase(),color:c}))):at("p",{class:"note"},W("用下方「自訂顏色」調好、放開滑桿後，最近 5 個顏色會記在這裡。")));return at("div",{class:"picker",role:"group","aria-label":i},...o,l,n.disabled?null:at("details",{class:"more",open:qo.has(i)},at("summary",{onclick:c=>{!c.currentTarget.parentElement.open?qo.add(i):qo.delete(i)}},W("自訂顏色"),at("small",{},(t??"—").toUpperCase())),Cy(i,t??"#A1C8FF",e,()=>n.redraw?.())))}function Ir(i,t,e,n,s){if(!Pe.unlocked)return at("details",{class:"more saved"},at("summary",{},i,at("small",{class:"pro"},"PRO")),at("p",{class:"note"},W("解鎖 PRO 後可儲存組合。")));const a=Di[t],r=at("input",{type:"text",maxLength:20,placeholder:W("組合 {n}",{n:a.length+1}),"aria-label":W("組合名稱")}),o=()=>{const l=r.value.trim()||W("組合 {n}",{n:a.length+1}),c=[...a.filter(u=>u.name!==l),{name:l,value:structuredClone(e())}].slice(-ga);ec({[t]:c}),s()};return at("details",{class:"more saved",open:a.length>0},at("summary",{},i,at("small",{},`${a.length} / ${ga}`)),a.length?at("div",{class:"saved-list"},...a.map((l,c)=>at("span",{class:"saved-item"},at("button",{type:"button",onclick:()=>{n(structuredClone(l.value)),s()}},l.name),at("button",{type:"button",class:"remove","aria-label":W("刪除{name}",{name:l.name}),onclick:()=>{ec({[t]:a.filter((u,f)=>f!==c)}),s()}},"×")))):at("p",{class:"note"},W("還沒有存檔。")),at("div",{class:"saved-new"},r,at("button",{type:"button",onclick:o},W("儲存目前設定"))),a.length>=ga?at("p",{class:"note"},W("最多 {n} 組，再存會取代最舊的一組。",{n:ga})):null)}const Yo=i=>W(hn.find(t=>t.id===i).name);function Py(i){return at("div",{class:"zone-grid",role:"group","aria-label":W("光區")},i("top-left"),i("top"),i("top-right"),i("left"),at("div",{class:"zone-centre"},at("span",{},W("中央")),i("center-left",W("左上")),i("center-right",W("右上")),i("center-bottom",W("下方"))),i("right"),i("bottom-left"),i("bottom"),i("bottom-right"))}function kc(i,t=!1){const e=at("p",{class:"note"}),n=async(s,a)=>{e.textContent=a;const r=await s();e.textContent=W(r?"已解鎖全部 PRO 功能，謝謝支持！":"沒有完成購買。"),i()};return Pe.unlocked?at("div",{class:"pro-box done"},at("p",{class:"note"},Pe.webPreview?W("網頁預覽版：PRO 功能全部開放。"):W("已解鎖全部 PRO 功能。")),Pe.webPreview&&!t?at("button",{type:"button",onclick:()=>dh(!0)},W("模擬免費版")):null):at("div",{class:"pro-box"},t?null:at("p",{},at("strong",{},W("解鎖 PRO")),W("：進階材質與流光、背景燈光、精選主題、寵物進化 Lv.3–4 與聲音互動、桌面時鐘與 10 秒短片錄影，一次買斷，之後新增的 PRO 功能（含更多寵物眼睛造型）也包含在內。")),at("div",{class:"pro-actions"},at("button",{type:"button",class:"primary",onclick:()=>n(ju,W("開啟購買…"))},W("解鎖全部 PRO · {price}",{price:Pe.price})),at("button",{type:"button",onclick:()=>n(Hf,W("查詢購買紀錄…"))},W("恢復購買"))),e,Pe.web&&!t?at("button",{type:"button",onclick:()=>dh(!1)},W("網頁預覽：恢復 PRO 全開")):null)}function Ly(i){const t=at("section",{class:"group"});return t.append(at("h3",{},W("精選主題")),at("div",{class:"swatches"},...Ey.map(e=>at("button",{type:"button",onclick:()=>i(e)},at("i",{style:`background:${e.swatch}`}),W(e.name),e.paid&&!Pe.unlocked?at("small",{class:"pro"},"PRO"):null))),at("p",{class:"note"},W("一鍵套用外觀、背景燈光、陰影與動作風格。"))),t}function Gu(i,t){const e=at("section",{class:"group"}),n=()=>{if(e.replaceChildren(at("h3",{},W("外觀")),nf(W("外觀"),Ic.map(l=>({id:l.id,name:W(l.name),tag:l.paid?"PRO":void 0})),i.finish,l=>{i={...i,finish:l},t(i),n()})),i.finish==="black"){e.append(at("p",{class:"note"},W("磁流體本身不變；付費外觀在它上面加上流動的光、殘影或特殊材質。")));return}if(i.finish==="matte"){e.append(at("p",{class:"note"},W("低光澤絲絨霧面黑，呈現柔和低調的墨玉質感。")));return}if(Pe.unlocked||e.append(at("p",{class:"note preview"},W("預覽中：關閉設定後恢復。")),kc(n,!0)),i.finish==="mercury"){e.append(at("p",{class:"note"},W("高反光銀白液態金屬質感，搭配深色底色更有未來感。")));return}if(i.finish==="iridescent"){e.append(at("p",{class:"note"},W("依視角與液體曲面折射出幻彩薄膜光澤，尖刺與波紋更立體。")));return}if(i.finish==="magma"){e.append(at("p",{class:"note"},W("冷卻黑曜石表面在邊緣與劇烈律動處透出橘紅熔岩餘燼。")));return}if(i.finish==="trail"){const l=u=>{i={...i,trail:{...i.trail,...u}},t(i)},c=[{name:"螢光綠",color:"#39FF14"},...Zr];e.append(at("p",{class:"note"},W("快速甩出的部分會留下會淡掉的彩色殘影；不動時沒有。轉動視角時暫停。")),at("h4",{},W("殘影顏色")),Da(W("殘影顏色"),i.trail.color,u=>l({color:u}),{presets:c,redraw:n}),je(W("殘影長度"),i.trail.length,.1,.6,.05,u=>W("{n} 秒",{n:u.toFixed(2)}),u=>l({length:u})),Ir(W("我的疾影"),"trail",()=>i.trail,u=>{i={...i,trail:u},t(i)},n));return}const s=i.finish==="blue-gold",a=s?i.dualColors:i.colors,r=l=>{const c={...a,...l};Object.assign(a,c),i=s?{...i,dualColors:c}:{...i,colors:c},t(i)},o=l=>`hsl(${l} 100% 55%)`;e.append(je(W(s?"光效顏色 1":"光效顏色"),a.primary,0,360,1,l=>`${Math.round(l)}°`,l=>r({primary:l}),"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)")),s&&(e.append(je(W("光效顏色 2"),a.secondary,0,360,1,l=>`${Math.round(l)}°`,l=>r({secondary:l}),"linear-gradient(to right,#f33,#ff3,#3f3,#3ff,#33f,#f3f,#f33)")),e.append(je(W("透明度"),Math.round((a.opacity??1)*100),0,100,1,l=>`${Math.round(l)}%`,l=>r({opacity:l/100})))),e.append(at("p",{class:"note"},W("光只在液體流動時跑動，靜止時幾乎看不見。"),at("i",{class:"swatch",style:`background:${o(a.primary)}`})),s?Ir(W("我的雙色流光"),"dual",()=>i.dualColors,l=>{i={...i,dualColors:l},t(i)},n):Ir(W("我的單色流光"),"mono",()=>i.colors,l=>{i={...i,colors:l},t(i)},n))};return n(),e}function Dy(i,t,e,n){const s=at("section",{class:"group"});let a=null,r=!1;const o=d=>{i=d,t(d)},l=(d,m)=>{e=d,m&&(i=m),n(d,m)},c=d=>{if(r&&!a)return;const m={...i.zones};for(const{id:x}of hn)(!r||x===a)&&(m[x]={...m[x],color:d,enabled:!0});o({...i,enabled:!0,zones:m})},u=()=>{const d=i.zones[hn[0].id].color;return hn.every(m=>i.zones[m.id].color.toLowerCase()===d.toLowerCase())?d:null},f=()=>{s.replaceChildren(at("h3",{},W("背景燈光"),Pe.unlocked?null:at("small",{class:"pro"},"PRO")),nc(W("開啟背景燈光"),i.enabled,x=>{o({...i,enabled:x}),f()})),!Pe.unlocked&&i.enabled&&s.append(at("p",{class:"note preview"},W("預覽中：關閉設定後恢復。")),kc(f,!0)),e&&n&&s.append(h());const d=[];r||d.push(at("p",{class:"note"},W("套用到全部光區：")),Da(W("全部光區顏色"),u(),c,{redraw:f})),d.push(je(W("燈光總亮度"),i.brightness,0,100,1,x=>`${x}%`,x=>o({...i,brightness:x})));const m=at("details",{class:"more",open:r,ontoggle:x=>{const p=x.target.open;p!==r&&(r=p,f())}},at("summary",{},W("個別光區設定"),at("small",{},W("{n} 個已開啟",{n:hn.filter(x=>i.zones[x.id].enabled).length}))));if(r&&(m.append(at("p",{class:"note"},a?W("正在調整：{zone}",{zone:Yo(a)}):W("先點一個位置，再選它的顏色。")),Py((x,p)=>at("button",{type:"button",class:"zone","aria-pressed":String(a===x),onclick:()=>{a=x,f()}},at("i",{style:`background:${i.zones[x].color};opacity:${i.zones[x].enabled?1:.25}`}),p??Yo(x)))),a)){const x=a,p=i.zones[x];m.append(Da(W("{zone}顏色",{zone:Yo(x)}),p.color,g=>o({...i,enabled:!0,zones:{...i.zones,[x]:{...i.zones[x],color:g,enabled:!0}}}),{redraw:f}),nc(W("開啟此光區"),p.enabled,g=>{o({...i,zones:{...i.zones,[x]:{...i.zones[x],enabled:g}}}),f()}),je(W("光區亮度"),p.brightness,0,100,1,g=>`${g}%`,g=>o({...i,zones:{...i.zones,[x]:{...i.zones[x],brightness:g}}})))}d.push(m),s.append(at("h4",{},W("背景底色")),...d),s.append(at("p",{class:"note"},W("燈光也會映在磁流體的邊緣。")),Ir(W("我的燈光組合"),"lights",()=>({lights:i,lighting:e??Fn()}),x=>{r=!1,a=null,e&&n?l(x.lighting,x.lights):o(x.lights),i=x.lights},f))},h=()=>{const d={...Fn(),...e},m=at("div",{class:"lighting"});return m.append(nf(W("背景燈光模式"),[{id:"fixed",name:W("固定")},{id:"breathe",name:W("呼吸")},{id:"rhythm",name:W("節奏")}],d.mode,x=>{r=!1,l({...d,mode:x},{...i,enabled:!0}),f()})),d.mode==="breathe"&&m.append(je(W("呼吸週期"),d.period,2,12,.5,x=>W("{n} 秒／次",{n:x}),x=>l({...e,period:x})),je(W("明暗幅度"),Math.round(d.depth*100),0,100,1,x=>`${x}%`,x=>l({...e,depth:x/100})),at("p",{class:"note"},W("背景底色緩慢呼吸，不跟隨節拍；週期越短，呼吸越快。"))),d.mode==="rhythm"&&m.append(je(W("敏感度"),d.sensitivity,.5,3,.1,x=>`${x.toFixed(1)}×`,x=>l({...e,sensitivity:x})),je(W("明暗幅度"),Math.round(d.beatDepth*100),0,100,1,x=>`${x}%`,x=>l({...e,beatDepth:x/100})),at("p",{class:"note"},W("燈光跟著低頻（鼓、貝斯）一亮一暗，顏色沿用上面的燈光設定。播放 Demo、音樂檔案或開啟麥克風即可看到。"))),m};return f(),s}function Hu(i,t,e="寵物模式只用單一底色，不開背景燈光，省電也更順。"){const n=at("section",{class:"group"}),s=[{name:"純白",color:"#FFFFFF"},...Zr.filter(r=>r.group==="柔和"),{name:"石墨",color:"#2B2E33"}],a=()=>{n.replaceChildren(at("h3",{},W("背景底色")),at("div",{class:"swatches"},at("button",{type:"button","aria-pressed":String(i===null),onclick:()=>{i=null,t(null),a()}},at("i",{style:"background:#e9e7e3"}),W("預設"))),Da(W("背景底色"),i,r=>{i=r,t(r)},{presets:s,redraw:a}),at("p",{class:"note"},W(e)))};return a(),n}function Iy(i,t,e){const n=at("section",{class:"group"}),s=[{name:"琥珀橘",color:"#FF9A2E"},{name:"天青光",color:"#38D8FF"},...Zr.filter(r=>r.group==="鮮明")],a=()=>{n.replaceChildren(at("h3",{},W("眼睛顏色")),at("div",{class:"swatches"},at("button",{type:"button","aria-pressed":String(i===null),onclick:()=>{i=null,e(null),a()}},at("i",{style:`background:${t}`}),W("預設"))),Da(W("眼睛顏色"),i,r=>{i=r,e(r)},{presets:s,redraw:a}),at("p",{class:"note"},W("點陣與圓環皆可自訂發光顏色。")))};return a(),n}function Uy(i,t){const e=at("section",{class:"group"}),n=a=>{i={...i,...a},t(i)},s=()=>{e.replaceChildren(at("h3",{},W("陰影")),nc(W("顯示陰影"),i.enabled,a=>{n({enabled:a}),s()})),i.enabled&&e.append(at("details",{class:"more"},at("summary",{},W("陰影細節"),at("small",{},W("透明度 {n}%",{n:Math.round(i.opacity*100)}))),at("label",{class:"row color"},at("span",{},W("陰影顏色")),at("input",{type:"color",value:i.color,"aria-label":W("陰影顏色"),oninput:a=>n({color:a.target.value})})),je(W("陰影透明度"),Math.round(i.opacity*100),0,100,1,a=>`${a}%`,a=>n({opacity:a/100})),je(W("陰影距離"),i.distance,0,80,1,a=>`${a}`,a=>n({distance:a})),je(W("邊緣柔化"),i.softness,0,32,1,a=>`${a}`,a=>n({softness:a})),at("p",{class:"note"},W("距離越長，燈光越低、影子拉得越長；柔化 0 時輪廓清晰。"))))};return s(),e}const Cs=(i,t,e)=>i+(t-i)*e,Kr=i=>({firmness:Math.round(Cs(340,95,i)),damping:+Cs(17,7.5,i).toFixed(1),thickness:+Cs(.86,.5,i).toFixed(2),edge:+Cs(.62,1.05,i).toFixed(2),ripple:+Cs(1.1,2.4,i).toFixed(2),volume:+Cs(.25,.6,i).toFixed(2)}),Jr={fluid:.5,...Kr(.5),jolt:.7,gloss:.6,rim:1,meniscus:0,dropSize:200,elevation:jl},ls="ferrokin-ii-params-v8";let ic=!1;const $s=i=>{try{return JSON.parse(localStorage.getItem(i)??"null")}catch{return null}},Fi=(i,t)=>{const e=JSON.stringify(t);Wf(i,e);try{localStorage.setItem(i,e),ic=!1}catch{ic=!0}},Ny=()=>({...Jr,...$s(ls)??{}}),sf={jelly:.15,standard:.5,fluid:.88},af="ferrokin-ii-user-v1",Fy=()=>({preset:"smooth",mic:Pc,sync:0,scale:1,drift:!1,spin:!0,look:Uc(),lighting:Fn(),shadow:{...ts}}),ky=()=>({name:"ferrokin",variant:"original",eyes:"dots",eyeColor:null,sfx:!0,voice:!1,scale:1,look:Uc(),stats:{firstMet:Date.now(),pets:0,toys:0}}),sc=i=>typeof i=="number"&&Number.isFinite(i)?Math.max(.6,Math.min(1.8,i)):1,Oy=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i)?i:null;function By(){const i=$s(af),t=$s("ferrokin-ii-pet-v1"),e=(i?.mode??t?.mode)==="pet"?"pet":"music",n=["jelly","standard","fluid"].includes(i?.texture)?i.texture:"standard",s=["all","one","off"].includes(i?.repeat)?i.repeat:"all",a=i?.pet?.stats,r={firstMet:typeof a?.firstMet=="number"&&Number.isFinite(a.firstMet)?a.firstMet:Date.now(),pets:typeof a?.pets=="number"&&Number.isFinite(a.pets)?Math.max(0,Math.floor(a.pets)):0,toys:typeof a?.toys=="number"&&Number.isFinite(a.toys)?Math.max(0,Math.floor(a.toys)):0};return{version:1,mode:e,lang:["zh","en"].includes(i?.lang)?i.lang:"auto",tips:{music:!!i?.tips?.music,pet:!!i?.tips?.pet},fps:[30,60,90,120].includes(i?.fps)?i.fps:60,texture:n,keepAwake:i?.keepAwake!==!1,tilt:i?.tilt===!0,showClock:i?.showClock!==!1,showBreath:i?.showBreath!==!1,repeat:s,library:Ty(i?.library),volume:typeof i?.volume=="number"?Math.max(0,Math.min(1,i.volume)):.65,music:{preset:i?.music?.preset==="spiky"?"spiky":"smooth",mic:$r(i?.music?.mic),sync:typeof i?.music?.sync=="number"&&Number.isFinite(i.music.sync)?Math.max(-.1,Math.min(.3,i.music.sync)):0,scale:sc(i?.music?.scale),drift:i?.music?.drift===!0,spin:i?.music?.spin!==!1,look:Cu(i?.music?.look),lighting:Yd(i?.music?.lighting),shadow:$M(i?.music?.shadow)},pet:{name:typeof i?.pet?.name=="string"&&i.pet.name.trim()?i.pet.name.trim().slice(0,24):"ferrokin",variant:i?.pet?.variant==="spiky"?"spiky":"original",eyes:(i?.pet?.eyes??t?.eyes)==="ring"?"ring":"dots",eyeColor:Oy(i?.pet?.eyeColor),sfx:i?.pet?.sfx!==!1,voice:i?.pet?.voice===!0,scale:sc(i?.pet?.scale),look:Cu(i?.pet?.look),stats:r}}}const $=i=>document.getElementById(i),Fe=$("stage"),Et=new JM(Fe),Pt=new tM,Xs=new xy,we=new hy,ln=new uy,hi=new dy,Bt=new py,ba=new _y;let ie=Ny(),P=By();if(!$s(ls)){const i=sf[P.texture];ie={...ie,fluid:i,...Kr(i)}}const Xe=new zd(Yr[P.music.preset].settings);let lt=new Nc(P.pet.variant);Xs.onShake=()=>{P.mode==="pet"&&lt.shake()};const rf="ferrokin-ii-pet-state-v1",of="ferrokin-ii-care-v1";let ac=-1;function lf(i){const t=$s(rf);if(!t||typeof t.energy!="number"||typeof t.at!="number")return;const e=Math.max(0,(Date.now()-t.at)/1e3);i.mind.energy=Math.max(0,Math.min(1,t.energy+e/600)),ac=+i.mind.energy.toFixed(3)}function ri(){Fi(of,Bt.snapshot())}function jr(i=!1){const t=+lt.mind.energy.toFixed(3);!i&&t===ac||(ac=t,Fi(rf,{energy:t,at:Date.now()}),ri())}lf(lt);Bt.restore($s(of));Bt.setProUnlocked(Pe.unlocked);let rc=Bt.growthScale;setInterval(()=>{P.mode==="pet"&&!document.hidden&&jr()},5e3);const pe=()=>{Fi(af,P),$("saveState").textContent=W(ic?"此瀏覽器無法保存設定；目前的調整仍會立即套用。":"設定會自動保存於此裝置")};function cf(){document.body.classList.toggle("pro-unlocked",Pe.unlocked),Bt.setProUnlocked(Pe.unlocked),!Pe.unlocked&&hi.active&&hi.stop()}function Oc(i){En.hidden&&xf(),$("saveState").textContent=W(i),$("proCard").scrollIntoView({behavior:"smooth",block:"center"})}const hf=()=>document.body.classList.toggle("dev",/(^|[?&#])dev\b/.test(location.search+location.hash));hf();window.addEventListener("hashchange",hf);const uf=["fluid","firmness","damping","thickness","edge","ripple","volume","jolt","dropSize","gloss","rim","meniscus","elevation"],zy=(i,t)=>i==="elevation"?`${t}°`:i==="dropSize"?`${Math.round(t)}%`:i==="firmness"?String(Math.round(t)):i==="meniscus"?t.toFixed(3):t.toFixed(2);function cs(){for(const i of uf)$(i).value=String(ie[i]),$("o-"+i).textContent=zy(i,ie[i]);Et.setLook({gloss:ie.gloss,rim:ie.rim,elevation:ie.elevation})}for(const i of uf)$(i).addEventListener("input",t=>{const e=+t.target.value;ie={...ie,[i]:e},i==="fluid"&&(ie={...ie,...Kr(e)}),i==="elevation"&&Et.setElevation(e),cs(),Fi(ls,ie)});$("nudge").addEventListener("click",()=>{Et.body.nudge(.8,Math.random()*Math.PI*2),Et.body.excite(0,0,2.2,.7)});$("resetView").addEventListener("click",()=>{ie={...ie,elevation:Jr.elevation},Et.resetView(),cs(),Fi(ls,ie)});$("resetParams").addEventListener("click",()=>{ie={...Jr},Et.setElevation(ie.elevation),cs(),Fi(ls,ie)});const df=$("panel");$("panelToggle").addEventListener("click",()=>{const i=df.classList.toggle("collapsed");$("panelToggle").setAttribute("aria-expanded",String(!i))});window.innerWidth<640&&df.classList.add("collapsed");const Gy=()=>{$("preset").textContent=`Motion preset · ${Yr[P.music.preset].source}（V52 原值）`};function Bc(){const i=P.pet.name.trim();$("brandTitle").textContent=P.mode==="pet"&&i&&i.toLowerCase()!=="ferrokin"?i:"Ferrokin"}function Pi(){const i=Math.max(1,Math.floor((Date.now()-P.pet.stats.firstMet)/864e5)+1),t=Bt.stage,e=Bt.nextStage,n=document.createElement("strong");n.textContent=W("Lv.{lv} {stage} · {trait}",{lv:t.level,stage:W(t.name),trait:W(Bt.personalityLabel)});const s=document.createElement("span");s.textContent=e?W("羈絆 {bond}/{next}",{bond:Bt.bond,next:e.minBond}):W("羈絆 {bond} · MAX",{bond:Bt.bond});const a=document.createElement("span");a.textContent=W("已解鎖特技：{tricks}",{tricks:Bt.unlockedTricks.map(o=>W(o.trickName)).join(" / ")});const r=[n,s,a];if(Bt.evolutionLocked&&e){const o=document.createElement("span");o.className="pro-hint",o.textContent=W("已達 Lv.{lv} 進化門檻，解鎖 PRO 繼續成長與解鎖進階特技",{lv:e.level});const l=document.createElement("button");l.type="button",l.className="primary",l.textContent=W("解鎖 PRO"),l.addEventListener("click",()=>{$("proCard").scrollIntoView({behavior:"smooth",block:"center"})}),r.push(o,l)}$("petGrowthInfo").replaceChildren(...r),$("petStats").textContent=W("相伴第 {days} 天 · 餵食 {feeds} · 梳理 {grooms} · 特技 {tricks} · 摸頭 {pets} · 磁珠 {toys}",{days:i,feeds:Bt.feeds,grooms:Bt.grooms,tricks:Bt.tricks,pets:P.pet.stats.pets,toys:P.pet.stats.toys})}function ff(){const i=new Date,t=e=>String(e).padStart(2,"0");$("deskClock").textContent=`${t(i.getHours())}:${t(i.getMinutes())}`}ff();setInterval(ff,1e4);async function Qr(i){P.mode==="pet"&&i!=="pet"&&(jr(!0),ln.clear(),Bt.clearFoods(),Et.setToy(!1),Et.setFoods([]),Et.setCareRing(-1),$("careToy").classList.remove("active"),hi.stop()),P={...P,mode:i},pe(),document.body.classList.toggle("mode-pet",i==="pet"),Et.setDrift(i==="music"&&P.music.drift),$("modeMusic").setAttribute("aria-selected",String(i==="music")),$("modePet").setAttribute("aria-selected",String(i==="pet")),i!=="pet"&&Zc(),Et.setDistance(La[i]),Bc(),Vc(),eh(),P.tips[i]||zc(i),i==="pet"&&Bt.welcomed&&(Bt.welcomed=!1,lt.mind.welcomeBack(),we.play("happy"),qe("happy")),i==="pet"&&Pt.kind&&!Pt.paused&&(await Pt.setPaused(!0),$("play").textContent="▶"),i==="pet"&&Pe.unlocked&&P.pet.voice&&!hi.active&&hi.start()}$("modeMusic").addEventListener("click",()=>Qr("music"));$("modePet").addEventListener("click",()=>Qr("pet"));function pf(){yy(My(P.lang)),by(),hc=""}for(const i of document.querySelectorAll("#langChoice button"))i.addEventListener("click",()=>{P={...P,lang:i.dataset.lang},pe(),pf(),Re(),nn(Kc),pe()});const Hy={music:{title:"音樂模式",items:[["選音源","播放 Demo、匯入音檔，或打開麥克風聽身邊的音樂。"],["匯入音檔","只能選「檔案」App 裡的音檔；Apple Music 的歌曲有版權保護，無法匯入。"],["轉視角","在畫面上拖曳。"],["調整大小","雙指捏合。"],["設定","右上角：外觀、背景燈光、陰影、畫面更新率。"]]},pet:{title:"寵物模式",items:[["餵食與成長","點擊底部「餵食」撒下磁粉點心，累積羈絆會長大並進化、解鎖新特技。"],["梳理與稱讚","「梳理」能恢復光澤與心情；表演「特技」後馬上摸頭或餵食會有額外羈絆！"],["性格養成","多摸頭會變黏人、多玩特技磁珠會更活潑、常陪牠小睡會變沉穩療癒。"],["帶著走","按住牠拖曳，牠會跟著你的手指走。"],["摸頭","在牠身上慢慢來回滑四下，牠會冒出愛心眼。"],["甩暈牠","按住牠快速來回甩，牠會頭暈眼花。"],["叫牠過來","在任何地方點兩下，或長按空白處讓牠盯著再衝過去。"],["休息","玩累了會自己去睡覺，也能點底部「小睡」陪牠充電。"]]}};function zc(i){const t=Hy[i];$("tipsTitle").textContent=W(t.title),$("tipsList").replaceChildren(...t.items.map(([e,n])=>{const s=document.createElement("li"),a=document.createElement("strong");return a.textContent=W(e),s.append(a,W(n)),s})),$("tips").hidden=!1,$("tipsOk").focus(),P={...P,tips:{...P.tips,[i]:!0}},pe()}$("tipsOk").addEventListener("click",()=>{$("tips").hidden=!0});$("petHelp").addEventListener("click",()=>zc("pet"));$("replayTips").addEventListener("click",()=>{Ba(),zc(P.mode)});const En=$("settings");let oc="music";function Gc(i){oc=i,$("scopeMusic").setAttribute("aria-pressed",String(i==="music")),$("scopePet").setAttribute("aria-pressed",String(i==="pet")),En.querySelector(".scope-music").hidden=i!=="music",En.querySelector(".scope-pet").hidden=i!=="pet",to(!1)}function Re(){for(const e of document.querySelectorAll('input[name="preset"]'))e.checked=e.value===P.music.preset;for(const e of document.querySelectorAll('input[name="eyeStyle"]'))e.checked=e.value===P.pet.eyes;for(const e of document.querySelectorAll('input[name="petVariant"]'))e.checked=e.value===P.pet.variant;lt.variant!==P.pet.variant&&(jr(!0),lt=new Nc(P.pet.variant),lf(lt)),$("mic").value=String(P.music.mic),$("o-mic").textContent=`${P.music.mic.toFixed(1)}×`,$("sync").value=String(P.music.sync),$("drift").checked=P.music.drift,$("spin").checked=P.music.spin,Et.setDrift(P.mode==="music"&&P.music.drift),$("o-sync").textContent=W("{n} 秒",{n:(P.music.sync>0?"+":"")+P.music.sync.toFixed(2)}),Pt.setSyncOffset(P.music.sync);const i=$("name");document.activeElement!==i&&(i.value=P.pet.name),Bc(),Pi(),$("vol").value=String(P.volume),Et.eyes.setStyle(P.pet.eyes,P.pet.eyeColor),$("petSfx").checked=P.pet.sfx,we.enabled=P.pet.sfx,we.volume=P.volume,$("petVoice").checked=P.pet.voice&&hi.active,Pt.setMicSensitivity(P.music.mic),Pt.setVolume(P.volume),Pt.setRepeat(P.repeat),mf(),Xe.setPreset(Yr[P.music.preset].settings),Gy(),Vc(),vf(),$("keepAwake").checked=P.keepAwake,gy(P.keepAwake),$("tiltSensor").checked=P.tilt&&Xs.enabled;const t=Pe.unlocked&&P.showClock;$("showClock").checked=t,document.body.classList.toggle("show-clock",t),$("showBreath").checked=P.showBreath,cf();for(const e of document.querySelectorAll("#textureChoice button"))e.setAttribute("aria-pressed",String(e.dataset.texture===P.texture));for(const e of document.querySelectorAll("#langChoice button"))e.setAttribute("aria-pressed",String(e.dataset.lang===P.lang));for(const e of document.querySelectorAll("#fpsChoice button"))e.setAttribute("aria-pressed",String(Number(e.dataset.fps)===P.fps))}function mf(){const i=$("repeatMode");i.textContent=P.repeat==="one"?"↻1":P.repeat==="all"?"↻":"→",i.setAttribute("aria-pressed",String(P.repeat!=="off")),i.setAttribute("aria-label",W("循環模式")),i.title=W(P.repeat==="one"?"循環：單曲":P.repeat==="all"?"循環：列表":"循環：關閉")}for(const i of document.querySelectorAll("#fpsChoice button"))i.addEventListener("click",()=>{P={...P,fps:Number(i.dataset.fps)},pe(),Re()});for(const i of document.querySelectorAll("#textureChoice button"))i.addEventListener("click",()=>{const t=i.dataset.texture,e=sf[t];P={...P,texture:t},ie={...ie,fluid:e,...Kr(e)},cs(),Fi(ls,ie),pe(),Re()});$("keepAwake").addEventListener("change",i=>{P={...P,keepAwake:i.target.checked},pe(),Re()});$("tiltSensor").addEventListener("change",async i=>{const t=i.target,e=await Xs.setEnabled(t.checked);if(t.checked&&!e){t.checked=!1,$("saveState").textContent=W("無法啟用傾斜感應：請允許動作與方向權限");return}P={...P,tilt:e},pe(),Re()});$("showClock").addEventListener("change",i=>{const t=i.target;if(t.checked&&!Pe.unlocked){t.checked=!1,Oc("桌面時鐘為 PRO 功能，請至設定解鎖 PRO。");return}P={...P,showClock:t.checked},pe(),Re()});$("showBreath").addEventListener("change",i=>{P={...P,showBreath:i.target.checked},pe(),Re()});$("petSfx").addEventListener("change",i=>{P={...P,pet:{...P.pet,sfx:i.target.checked}},pe(),Re()});$("petVoice").addEventListener("change",async i=>{const t=i.target;if(t.checked&&!Pe.unlocked){t.checked=!1,Oc("聲音互動為 PRO 功能，請至設定解鎖 PRO。");return}if(t.checked){if(Qs("play-and-record"),!await hi.start()){t.checked=!1,$("saveState").textContent=W("無法使用麥克風：請允許麥克風權限後再試一次");return}}else hi.stop();P={...P,pet:{...P.pet,voice:t.checked}},pe(),Re()});const Hc=()=>{const i=Fe.clientWidth||800,t=Fe.clientHeight||600,e=La.pet*Math.tan(es.degToRad(Et.camera.fov/2));return{bx:Math.max(1.4,e*(i/t)*.72),bz:Math.max(1.2,e*.68)}};$("careFeed").addEventListener("click",()=>{if(P.mode!=="pet")return;const{bx:i,bz:t}=Hc();if(Bt.dropFood(lt.x,lt.z,i,t)){const e=Bt.nearestFood(lt.x,lt.z);e&&lt.summon(e.x,e.z,"call"),we.play("touch"),qe("touch"),ri()}else we.play("refuse")});$("careToy").addEventListener("click",()=>{if(P.mode!=="pet")return;const{bx:i,bz:t}=Hc();ln.toss(lt.x,lt.z,i,t),$("careToy").classList.add("active"),lt.summon(ln.x,ln.z,"call"),we.play("touch"),qe("touch")});$("careGroom").addEventListener("click",()=>{P.mode==="pet"&&(Bt.groom(),lt.groomPulse(),Et.body.excite(0,0,1.6,.9),Bt.leveledUp?(lt.celebrateToy(),we.play("levelup")):we.play("groom"),qe("happy"),Pi(),ri())});$("careTrick").addEventListener("click",()=>{if(P.mode!=="pet")return;const i=Bt.triggerTrick();lt.performTrick(i.id),Et.body.excite(0,0,2,.65),Bt.leveledUp?(lt.celebrateToy(),we.play("levelup")):we.play("trick"),qe("happy"),Pi(),ri()});$("careNap").addEventListener("click",()=>{if(P.mode!=="pet")return;lt.napToggle()?(Bt.recordNap(),we.play("purr")):we.play("wake"),qe("touch"),Pi(),ri()});$("snapBtn").addEventListener("click",async()=>{await vy(Fe,()=>Et.render())&&($("saveState").textContent=W("已儲存截圖。"))});const lc=$("recBtn"),gf=$("recLabel");ba.onTick=i=>{gf.textContent=`● ${i}s`};ba.onDone=i=>{lc.classList.remove("recording"),gf.textContent=W("錄影"),i&&($("saveState").textContent=W("已儲存短片。"))};lc.addEventListener("click",()=>{if(ba.recording){ba.stop();return}if(!Pe.unlocked){Oc("10 秒短片錄影為 PRO 功能，請至設定解鎖 PRO。");return}if(!ba.start(Fe,10)){$("saveState").textContent=W("此瀏覽器不支援錄影功能。");return}lc.classList.add("recording")});$("resetViewUser").addEventListener("click",()=>{ie={...ie,elevation:Jr.elevation},Et.resetView(),$c(1),cs(),Fi(ls,ie),pe(),$("saveState").textContent=W("已重設視角與大小。")});function Vc(){const i=P.mode==="music",t=i?P.music.look:P.pet.look;Et.setFinish(i?t:{...t,lights:{...t.lights,enabled:!1}});const e=new Yt(t.backdrop??(t.finish==="black"||t.finish==="matte"?"#e9e7e3":"#f2f4f6")),n=i&&t.lights.enabled&&t.lights.brightness>0&&Object.values(t.lights.zones).some(s=>s.enabled&&s.brightness>0);document.body.classList.toggle("dark",!n&&.2126*e.r+.7152*e.g+.0722*e.b<.18),Et.backdrop.setMotion(i?P.music.lighting:null),Et.setShadow(i?P.music.shadow:ts)}let Ia=0;const wi=()=>{Vc(),hs(),clearTimeout(Ia),Ia=window.setTimeout(pe,250)},xa=i=>!!Ic.find(t=>t.id===i.finish)?.paid,Vy=()=>!Pe.unlocked&&(xa(P.mode==="music"?P.music.look:P.pet.look)||P.mode==="music"&&P.music.look.lights.enabled);function Wc(){if(Pe.unlocked)return;const i=P.music.look.lights.enabled;!xa(P.music.look)&&!xa(P.pet.look)&&!i||(P={...P,music:{...P.music,look:{...P.music.look,finish:xa(P.music.look)?"black":P.music.look.finish,lights:{...P.music.look.lights,enabled:!1}}},pet:{...P.pet,look:{...P.pet.look,finish:xa(P.pet.look)?"black":P.pet.look.finish}}},pe(),Re())}Pe.onChange(()=>{cf(),Re(),En.hidden?Wc():hs()});const Wy=.3,Xy=()=>matchMedia("(orientation: landscape) and (max-height: 520px)").matches;function Xc(){if(En.hidden){Et.setRegion(null);return}const i=Fe.getBoundingClientRect(),t=En.getBoundingClientRect(),e=Math.round(i.height*Wy);let n=0,s,a,r;if(Xy()){const o=$("previewBar");s=Math.round($("safeTop").getBoundingClientRect().top)+8,a=Math.max(200,Math.round(t.left-i.left-12)),r=(o.hidden?Math.round(i.height)-16:Math.round(o.getBoundingClientRect().top)-8)-s}else if(window.innerWidth<=640){s=Math.round($("safeTop").getBoundingClientRect().top),a=Math.round(i.width);const o=$("previewBar");r=(o.hidden?e:Math.round(o.getBoundingClientRect().top)-8)-s}else s=Math.round(Math.max(document.querySelector(".modes").getBoundingClientRect().bottom,document.querySelector(".title .logo").getBoundingClientRect().bottom))+8,a=Math.max(200,Math.round(t.left-i.left-12)),r=e-s;r=Math.max(60,r),Et.setRegion({x:n,y:s,w:a,h:r,zoom:Math.min(1,r/(i.height*.33))})}function xf(){$d(!0),En.hidden=!1,document.body.classList.add("previewing"),Gc(P.mode),hs(),$("closeSettings").focus()}function Ba(){$d(!1),En.hidden=!0,document.body.classList.remove("previewing"),Wc(),hs(),$("openSettings").focus()}function hs(){const i=$("previewBar"),t=!En.hidden,e=t&&Vy();Qy(e),i.hidden=!t,qy(t,e),Xc()}function qy(i,t){if(!i)return;if($("previewHint").textContent=W("點畫面空白處關閉設定"),$("previewHint").hidden=t,$("previewBuy").hidden=!t,$("previewText").hidden=!t,!t){$("previewDemo").hidden=!0;return}$("previewText").textContent=W("PRO 預覽中・只能用 Demo・關閉設定後恢復"),$("previewBuy").textContent=W("解鎖 {price}",{price:Pe.price});const e=$("previewDemo");e.textContent=W("▶ 用 Demo 預覽"),e.hidden=P.mode!=="music"||!!Pt.kind&&!Pt.paused}$("previewBuy").addEventListener("click",()=>{ju()});$("previewDemo").addEventListener("click",async()=>{Qs("playback"),await Pt.demo(),nn(Pt.label),hs()});function Yy(i){P={...P,music:{...P.music,preset:i.preset,look:structuredClone(i.look),lighting:structuredClone(i.lighting),shadow:structuredClone(i.shadow)}},pe(),Re(),hs(),$("saveState").textContent=W("已套用主題：{name}",{name:W(i.name)})}function vf(){$("proCard").replaceChildren(kc(vf)),Ry(P.library,i=>{P={...P,library:i},clearTimeout(Ia),Ia=window.setTimeout(pe,250)}),$("musicLook").replaceChildren(Ly(Yy),Gu(P.music.look,i=>{P={...P,music:{...P.music,look:i}},wi()}),Hu(P.music.look.backdrop,i=>{P={...P,music:{...P.music,look:{...P.music.look,backdrop:i}}},wi()},"開了背景燈光時，這是燈光底下的底色。"),Dy(P.music.look.lights,i=>{P={...P,music:{...P.music,look:{...P.music.look,lights:i}}},wi()},P.music.lighting,(i,t)=>{P={...P,music:{...P.music,lighting:i,look:t?{...P.music.look,lights:t}:P.music.look}},wi()}),Uy(P.music.shadow,i=>{P={...P,music:{...P.music,shadow:i}},wi()})),$("petLook").replaceChildren(Iy(P.pet.eyeColor,Kl[P.pet.eyes],i=>{P={...P,pet:{...P.pet,eyeColor:i}},Et.eyes.setStyle(P.pet.eyes,i),wi()}),Gu(P.pet.look,i=>{P={...P,pet:{...P.pet,look:i}},wi()}),Hu(P.pet.look.backdrop,i=>{P={...P,pet:{...P.pet,look:{...P.pet.look,backdrop:i}}},wi()}))}$("openSettings").addEventListener("click",xf);$("closeSettings").addEventListener("click",Ba);$("scopeMusic").addEventListener("click",()=>Gc("music"));$("scopePet").addEventListener("click",()=>Gc("pet"));for(const i of document.querySelectorAll('input[name="preset"]'))i.addEventListener("change",()=>{P={...P,music:{...P.music,preset:i.value}},pe(),Re()});for(const i of document.querySelectorAll('input[name="petVariant"]'))i.addEventListener("change",()=>{P={...P,pet:{...P.pet,variant:i.value}},pe(),Re()});for(const i of document.querySelectorAll('input[name="eyeStyle"]'))i.addEventListener("change",()=>{P={...P,pet:{...P.pet,eyes:i.value}},pe(),Re()});for(const i of["drift","spin"])$(i).addEventListener("change",t=>{P={...P,music:{...P.music,[i]:t.target.checked}},pe(),Re()});$("sync").addEventListener("input",i=>{P={...P,music:{...P.music,sync:Math.max(-.1,Math.min(.3,+i.target.value||0))}},pe(),Re()});$("syncHelp").addEventListener("click",()=>{const i=$("syncNote");i.hidden=!i.hidden,$("syncHelp").setAttribute("aria-expanded",String(!i.hidden))});$("mic").addEventListener("input",i=>{P={...P,music:{...P.music,mic:$r(+i.target.value)}},pe(),Re()});$("name").addEventListener("input",i=>{const t=i.target.value.slice(0,24);P={...P,pet:{...P.pet,name:t.trim()||"ferrokin"}},Bc(),pe()});$("name").addEventListener("blur",()=>Re());const _f=En.querySelector(".confirm"),$y=$("resetAllConfirm");function to(i){_f.hidden=!i,$("resetScope").hidden=i,i&&qc(!1)}function qc(i){$y.hidden=!i,$("resetAll").hidden=i,i&&(_f.hidden=!0,$("resetScope").hidden=!1)}$("resetScope").addEventListener("click",()=>to(!0));$("resetNo").addEventListener("click",()=>to(!1));$("resetYes").addEventListener("click",()=>{P=oc==="music"?{...P,music:Fy()}:{...P,pet:ky()},pe(),Re(),to(!1),$("saveState").textContent=W("已還原 {scope} 的預設設定。",{scope:W(oc==="music"?"音樂":"寵物")})});$("resetAll").addEventListener("click",()=>qc(!0));$("resetAllNo").addEventListener("click",()=>qc(!1));$("resetAllYes").addEventListener("click",async()=>{clearTimeout(Ia),clearTimeout(cc),await Vf(),location.reload()});async function Zy(){document.body.classList.add("immersive");try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"})}catch{}}function Mf(){document.body.classList.remove("immersive"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}$("fullscreen").addEventListener("click",Zy);$("exitFullscreen").addEventListener("click",Mf);document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||document.body.classList.remove("immersive")});document.addEventListener("keydown",i=>{i.key==="Escape"&&(document.body.classList.contains("immersive")?Mf():En.hidden||Ba())});const Yc=()=>P.mode==="pet"?P.pet.scale:P.music.scale;function $c(i){const t=sc(i);P=P.mode==="pet"?{...P,pet:{...P.pet,scale:t}}:{...P,music:{...P.music,scale:t}}}let cc=0;const Ua=()=>{clearTimeout(cc),cc=window.setTimeout(pe,300)},Pn=new Map;let Gs=null,za=!1;const yf=()=>{const[i,t]=[...Pn.values()];return i&&t?Math.hypot(i.x-t.x,i.y-t.y):0};Fe.addEventListener("pointerdown",i=>{Pn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Pn.size===2&&(Gs={distance:yf(),scale:Yc()},za=!0,Et.controls.enabled=!1)});Fe.addEventListener("pointermove",i=>{Pn.has(i.pointerId)&&Pn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Gs&&Pn.size===2&&Gs.distance>0&&($c(Gs.scale*yf()/Gs.distance),Ua())});const Sf=i=>{Pn.delete(i.pointerId),Pn.size<2&&(Gs=null),Pn.size===0&&setTimeout(()=>{za=!1,Et.controls.enabled=!0},0)};Fe.addEventListener("pointerup",Sf);Fe.addEventListener("pointercancel",Sf);Fe.addEventListener("wheel",i=>{i.preventDefault(),$c(Yc()*Math.exp(-i.deltaY*.0015)),Ua()},{passive:!1});const Hr=new Pm,Vu=new Xn(new O(0,1,0),0),$o=new O,bf=i=>Et.toNdc(i.clientX,i.clientY,new Ct);function eo(i,t=0){return Hr.setFromCamera(bf(i),Et.camera),Vu.constant=-t,Hr.ray.intersectPlane(Vu,$o)?{x:$o.x,z:$o.z}:null}let $i=null;Fe.addEventListener("pointerdown",i=>{$i={x:i.clientX,y:i.clientY,t:performance.now()}});Fe.addEventListener("pointerup",i=>{if(!$i||za||P.mode==="pet"){$i=null;return}const t=Math.hypot(i.clientX-$i.x,i.clientY-$i.y),e=performance.now()-$i.t<350;if($i=null,t>6||!e)return;Hr.setFromCamera(bf(i),Et.camera);const n=Hr.intersectObject(Et.body.mesh)[0];if(!n&&!En.hidden){Ba();return}const s=eo(i);n?(Et.body.excite(n.point.x,n.point.z,-3.2,.42),Et.body.nudge(.35,Math.atan2(-n.point.z,-n.point.x))):s&&Math.hypot(s.x,s.z)<3&&Et.body.excite(s.x*.5,s.z*.5,1.2,.5)});const Ef=i=>eo(i,Et.body.height*.45);let Jn=null,oi=null,Ai=null;const Ky=Fe.parentElement;let Rn=null;function no(){Rn&&(Rn.timers.forEach(clearTimeout),Rn.watching&&lt.unwatch(),Rn=null)}function Jy(i){const t=eo(i);if(!t)return;const e={id:i.pointerId,x:i.clientX,y:i.clientY,timers:[],watching:!1};Rn=e,e.timers.push(window.setTimeout(()=>{e.watching=!0,Et.controls.enabled=!1,lt.watch(t.x,t.z),qe("touch")},ge.holdNotice*1e3),window.setTimeout(()=>{e.watching=!1,lt.summon(t.x,t.z,"hold")},(ge.holdNotice+ge.holdStare)*1e3))}Ky.addEventListener("pointerdown",i=>{if(i.target!==Fe||P.mode!=="pet"||i.button!==0)return;if(no(),Pn.size>=1&&Jn!==null){lt.release(!0),Jn=null,oi=Ai=null,Et.controls.enabled=!1;return}oi={x:i.clientX,y:i.clientY,t:i.timeStamp};const t=Ef(i);if(t&&lt.hit(t.x,t.z)){Jn=i.pointerId,Et.controls.enabled=!1,lt.touch(t.x,t.z,i.timeStamp/1e3),qe("touch"),we.play("touch");const e={x:t.x-lt.x,z:t.z-lt.z};Et.body.excite(e.x,e.z,-1.6,.4)}else Pn.size===0&&Jy(i)},{capture:!0});Fe.addEventListener("pointermove",i=>{if(P.mode!=="pet")return;if(Rn&&Rn.id===i.pointerId&&Math.hypot(i.clientX-Rn.x,i.clientY-Rn.y)>ge.holdSlop){const e=Rn.watching;no(),e&&!za&&Jn===null&&(Et.controls.enabled=!0)}oi&&Math.hypot(i.clientX-oi.x,i.clientY-oi.y)>14&&(oi=Ai=null);const t=Ef(i);t&&(Jn===i.pointerId?lt.touch(t.x,t.z,i.timeStamp/1e3):!Pn.size&&i.pointerType==="mouse"&&lt.hit(t.x,t.z)&&lt.hover(t.x,t.z))});function wf(i,t=!1){if(P.mode!=="pet")return;Rn&&Rn.id===i.pointerId&&no();const e=Jn===i.pointerId;e&&(lt.release(t),Jn=null);const n=oi;if(oi=null,t||za||e||!n||i.timeStamp-n.t>300||Math.hypot(i.clientX-n.x,i.clientY-n.y)>14){Ai=null;return}if(!En.hidden){Ai=null,Ba();return}const s=Ai;if(s&&i.timeStamp-s.t<=380&&Math.hypot(i.clientX-s.x,i.clientY-s.y)<=48){Ai=null;const a=eo(i);a&&lt.summon(a.x,a.z)}else Ai={x:i.clientX,y:i.clientY,t:i.timeStamp}}Fe.addEventListener("pointerup",i=>wf(i));Fe.addEventListener("pointercancel",i=>wf(i,!0));const Zc=()=>{no(),Jn!==null&&(lt.release(!0),Jn=null),oi=Ai=null};window.addEventListener("blur",Zc);const Na=$("play"),Fa=$("seek"),Tf=$("back10"),Af=$("stop"),Rf=$("prevTrack"),Cf=$("nextTrack"),jy=$("repeatMode");let Kc="選擇音源開始";function nn(i){Kc=i;const t=Pt.demoSong;$("source").textContent=i==="Demo"&&Pt.kind==="demo"?`Demo ${t.index+1}/${t.total} · ${W(t.name)}${t.bpm?` · ${t.bpm} BPM`:""}`:W(i);const e=Pt.kind!=="mic"&&!!Pt.kind,n=Pt.kind==="demo"||Pt.kind==="file"&&Pt.playlistInfo.total>1;Na.disabled=!Pt.kind,Af.disabled=!Pt.kind,Fa.disabled=!e,Tf.disabled=!e,Rf.disabled=!n,Cf.disabled=!n,Na.textContent=Pt.paused?"▶":"❚❚",$("micSource").setAttribute("aria-pressed",String(Pt.kind==="mic")),Lf.forEach((s,a)=>{s.setAttribute("aria-pressed",String(Pt.kind==="demo"&&t.index===a)),s.setAttribute("aria-label",`Demo ${a+1} · ${W(ze[a].name)}`)})}function Qy(i){document.body.classList.toggle("demo-only",i),i&&(Pt.kind==="file"||Pt.kind==="mic")&&(Pt.stop(),nn("PRO 預覽只能搭配 Demo"))}const Pf=()=>document.body.classList.contains("demo-only");$("demo").addEventListener("click",async()=>{Qs("playback"),await Pt.demo(),nn(Pt.label)});const Lf=ze.map((i,t)=>{const e=document.createElement("button");return e.type="button",e.textContent=String(t+1),e.addEventListener("click",async()=>{Qs("playback"),await Pt.demo(t),nn(Pt.label)}),e});$("demoSongs").append(...Lf);$("file").addEventListener("change",async i=>{const t=Array.from(i.target.files??[]);if(t.length){if(Pf()){i.target.value="",nn("PRO 預覽只能搭配 Demo");return}Qs("playback");try{await Pt.files(t),nn(Pt.label)}catch{nn("無法播放此檔案：請選「檔案」App 裡未加密的音檔")}i.target.value=""}});$("micSource").addEventListener("click",async()=>{if(Pf()){nn("PRO 預覽只能搭配 Demo");return}Qs("play-and-record");try{await Pt.microphone(),nn(Pt.label)}catch{nn("無法使用麥克風：請允許麥克風權限後再試一次")}});Na.addEventListener("click",async()=>{await Pt.setPaused(!Pt.paused),Na.textContent=Pt.paused?"▶":"❚❚"});Rf.addEventListener("click",async()=>{await Pt.prevTrack(),nn(Pt.label)});Cf.addEventListener("click",async()=>{await Pt.nextTrack(),nn(Pt.label)});jy.addEventListener("click",()=>{const i=["all","one","off"];P={...P,repeat:i[(i.indexOf(P.repeat)+1)%i.length]},Pt.setRepeat(P.repeat),mf(),pe()});Tf.addEventListener("click",()=>Pt.seek(Pt.playback.position-10));Af.addEventListener("click",()=>{Pt.stop(),nn("選擇音源開始")});$("vol").addEventListener("input",i=>{P={...P,volume:+i.target.value},Pt.setVolume(P.volume),we.volume=P.volume,Ua()});Pt.onTrack=()=>nn(Pt.label||"Demo");Pt.onEnded=()=>{Na.textContent="▶",Pt.paused=!0,hs()};let Jc=!1;Fa.addEventListener("input",()=>{Jc=!0});Fa.addEventListener("change",()=>{Pt.seek(+Fa.value*Pt.playback.duration),Jc=!1});const tS=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,eS=$("fpsNow"),nS=$("motion"),iS=$("energy"),sS=$("fps"),aS=$("time");let Us=0,yr=0,Sr=0,Zo=0,$n=0,Ko=0;const rS=new Float32Array(160);function oS(){const i=Fe.clientWidth||800,t=Fe.clientHeight||600,e=La.pet*Math.tan(es.degToRad(Et.camera.fov/2));lt.setView(t/(2*e),i,t*1.2),lt.setScale(P.pet.scale*rc)}const lS=new iy;let ua="",Wu=!1,br=0,Er=0;function jc(i,t){if(Xs.step(i),P.mode==="pet"){rc+=(Bt.growthScale-rc)*(1-Math.exp(-i*2.4)),oS();const r=hi.step(i);r&&lt.reactSound(r);const{bx:o,bz:l}=Hc();if(ln.step(i,lt.x,lt.z,lt.radius,o,l),Et.setToy(ln.active,ln.x,ln.z),$("careToy").classList.toggle("active",ln.active),Bt.step(i,lt.x,lt.z,lt.radius,lt.mind.asleep),Et.setFoods(Bt.foods),Et.setCareRing(Bt.ringAge,lt.x,lt.z,Bt.ringColor),Bt.ate)lt.eatPulse(),Et.body.excite(0,0,-1.8,.5),qe("touch"),we.play(Bt.leveledUp?"levelup":"eat"),Bt.leveledUp&&(lt.celebrateToy(),qe("happy")),Pi(),ri(),Er=.25;else if(Bt.foods.length>0&&Jn===null){Er-=i;const f=Bt.nearestFood(lt.x,lt.z);f&&Er<=0&&!lt.mind.summoning&&Math.hypot(f.x-lt.x,f.z-lt.z)>lt.radius*.75&&(lt.summon(f.x,f.z,"call"),Er=.85)}ln.caught?(lt.celebrateToy(),qe("happy"),Bt.recordToyCatch(),we.play(Bt.leveledUp?"levelup":"love"),P={...P,pet:{...P.pet,stats:{...P.pet.stats,toys:P.pet.stats.toys+1}}},Pi(),Ua(),ri(),br=.9):ln.active&&Bt.foods.length===0&&(br-=i,br<=0&&!lt.mind.summoning&&Math.hypot(ln.x-lt.x,ln.z-lt.z)>lt.radius*1.1&&(lt.summon(ln.x,ln.z,"call"),br=1.2));const c=lt.step(i);lt.mind.state!==ua&&(ua=lt.mind.state,ua==="Recoil"?(qe("shock"),we.play("shock")):ua==="Happy Bounce"?(qe("happy"),we.play("happy")):ua==="Wake Up"&&(qe("wake"),we.play("wake")));const u=lt.mind.peek>.1;u&&!Wu&&we.play("peek"),Wu=u,lt.reaction==="dizzy"?(qe("shock"),we.play("dizzy")):lt.reaction==="love"?(qe("happy"),Bt.recordPet(!1),we.play(Bt.leveledUp?"levelup":"love"),Bt.leveledUp&&lt.celebrateToy(),P={...P,pet:{...P.pet,stats:{...P.pet.stats,pets:P.pet.stats.pets+1}}},Pi(),Ua(),ri()):lt.reaction==="purr"?(Bt.recordPet(!0),we.play(Bt.leveledUp?"levelup":"purr"),Pi(),ri()):lt.reaction==="arrive"&&(qe("touch"),we.play("arrive")),Et.setSurfaceEnergy(lt.mind.pose.excitement),Et.neon.update(i,lt.raw),Et.neon.frame(lt.outline,{x:c.x,z:c.z},lt.scale),Et.backdrop.update(i,null),Et.update(i,lt.radii,lt.scale,lt.drops(),{...ie,thickness:ie.thickness*lt.lift},c,Xs);return}Et.setToy(!1),Et.setFoods([]),Et.setCareRing(-1);const e=Pt.kind==="demo"?ze[Pt.demoTrack].tempo??1:1;Xe.tempo+=(e-Xe.tempo)*(1-Math.exp(-i*1.5)),Xe.step(i,t),P.music.spin&&(Cn=(Cn+i*cS)%Qc),CS();const n=t?lS.read(t.spectrum,t.wave,t.sampleRate,i):null;Et.backdrop.update(i,{volume:n?.energy??0,bass:n?.bass??0,mid:n?.voice??0,treble:n?.air??0}),Et.setSurfaceEnergy(Xe.mixEnergy);const s=Xe.objectScale*Yc(),a=hS(Xe.points);Et.neon.update(i,a),Et.neon.frame(a,{x:0,z:0},s),Et.update(i,uS(Xe.radii(rS)),s,dS(Xe.drops()),ie,null,Xs)}const Qc=Math.PI*2,cS=Qc/150;let Cn=0;const Xu=Array.from({length:pn},()=>({x:0,y:0})),qu=new Float32Array(pn);function hS(i){if(!Cn)return i;const t=Math.cos(Cn),e=Math.sin(Cn);for(let n=0;n<i.length;n++){const s=i[n],a=Xu[n];a.x=s.x*t-s.y*e,a.y=s.x*e+s.y*t}return Xu}function uS(i){if(!Cn)return i;const t=i.length,e=Cn/Qc*t;for(let n=0;n<t;n++){const s=n-e,a=Math.floor(s),r=s-a,o=i[(a%t+t)%t],l=i[((a+1)%t+t)%t];qu[n]=o+(l-o)*r}return qu}function dS(i){if(!Cn)return i;const t=Math.cos(Cn),e=Math.sin(Cn);return i.map(n=>({...n,x:n.x*t-n.y*e,y:n.x*e+n.y*t,angle:n.angle+Cn}))}const Yu=$("petStatus"),fS=$("petHint"),Jo=$("breathGuide"),pS=$("petStageBadge"),mS=$("petBondBadge"),gS=$("barHunger"),xS=$("barMood"),vS=$("barClean"),_S=$("vitalHunger"),MS=$("vitalMood"),yS=$("vitalClean"),SS=$("lblHunger"),bS=$("lblMood"),ES=$("lblClean"),wS=$("careFeed"),TS=$("careGroom"),$u=$("careNap");let hc="";function AS(i){if(!i.vars)return W(i.key);const t={};for(const[e,n]of Object.entries(i.vars))t[e]=typeof n=="string"?W(n):n;return W(i.key,t)}function Df(){const i=lt.status,t=Bt.statusOverride,e=Bt.stage,n=Bt.nextStage,s=Bt.evolutionLocked,a=Math.round(Bt.hunger),r=Math.round(Bt.mood),o=Math.round(Bt.clean),l=Bt.praiseWindow>0,c=lt.mind.asleep,u=t?AS(t):"",f=`${u||i.label}|${i.energy}|${i.charging}|${e.level}|${s}|${Bt.personality}|${Bt.bond}|${a}|${r}|${o}|${l}|${c}`;f!==hc&&(hc=f,Yu.textContent=u||W(i.label),Yu.parentElement.classList.toggle("charging",i.charging),fS.textContent=W(l?"趁現在摸摸牠或餵牠，可以加倍提升羈絆！":i.charging?"休息充電中，雙擊想讓我過去的位置。":"雙擊任意位置叫我過去，也可以拖動我。"),pS.textContent=W("Lv.{lv} {stage} · {trait}",{lv:e.level,stage:W(e.name),trait:W(Bt.personalityLabel)}),mS.textContent=s&&n?W("Lv.{lv} · PRO",{lv:n.level}):n?W("羈絆 {bond}/{next}",{bond:Bt.bond,next:n.minBond}):W("羈絆 {bond} · MAX",{bond:Bt.bond}),SS.textContent=W("飽足"),bS.textContent=W("心情"),ES.textContent=W("整潔"),gS.style.width=`${a}%`,xS.style.width=`${r}%`,vS.style.width=`${o}%`,_S.classList.toggle("low",a<30),MS.classList.toggle("low",r<30),yS.classList.toggle("low",o<30),wS.classList.toggle("need",a<30),TS.classList.toggle("need",o<30),$u.textContent=W(c?"叫醒":"小睡"),$u.classList.toggle("active",c))}function RS(i){const t=P.mode==="music"&&P.showBreath&&Pt.kind==="demo"&&!Pt.paused?ze[Pt.demoTrack].breathCycle:void 0;if(!t){Jo.hidden=!0;return}const[e,n,s]=t,a=e+n+s,r=(i%a+a)%a,o=r<e?W("吸氣"):r<e+n?W("屏息"):W("吐氣"),l=Math.ceil(r<e?e-r:r<e+n?e+n-r:a-r);Jo.textContent=`${o} · ${l}s`,Jo.hidden=!1}function th(i){if($n=requestAnimationFrame(th),Us&&i-Us<1e3/P.fps*.9)return;const t=Us?(i-Us)/1e3:1/60;Us=i;const e=performance.now();if(Et.resize()&&Xc(),jc(t,Pt.read()),Et.render(),Ko+=performance.now()-e,yr++,Sr+=t,Zo+=t,Sr>=.5){const n=Math.round(yr/Sr);sS.textContent=String(n),eS.textContent=W("目前約 {n} fps · 每幀運算 {ms} ms",{n,ms:(Ko/Math.max(1,yr)).toFixed(1)}),yr=0,Sr=0,Ko=0}if(Zo>=.05){Zo=0,nS.textContent=P.mode==="pet"?lt.mind.state:Xe.activeMotion??"Idle",P.mode==="pet"&&Df(),iS.style.width=`${Math.round(Xe.mixEnergy*100)}%`;const n=Pt.playback;n.duration&&!Jc&&(Fa.value=String(n.position/n.duration)),aS.textContent=Pt.kind==="mic"?"LIVE":tS(n.position),RS(n.position)}}const If=()=>{Et.resize(),Xc(),eh()};function eh(){const i=document.querySelector(".transport");if(i){const e=i.getBoundingClientRect().height;e&&document.documentElement.style.setProperty("--transport-h",`${Math.round(e)}px`)}const t=document.querySelector(".pet-dock");if(t){const e=t.getBoundingClientRect().height;e&&document.documentElement.style.setProperty("--pet-dock-h",`${Math.round(e)}px`)}}const Uf=new ResizeObserver(eh);Uf.observe(document.querySelector(".transport"));Uf.observe(document.querySelector(".pet-dock"));window.addEventListener("resize",If);document.addEventListener("contextmenu",i=>{i.target instanceof HTMLInputElement&&i.target.type==="text"||i.preventDefault()});document.addEventListener("visibilitychange",()=>{document.hidden?(jr(!0),Zc(),cancelAnimationFrame($n),$n=0):$n||(Us=0,$n=requestAnimationFrame(th))});pf();Wc();cs();Re();nn(Kc);If();Et.setElevation(ie.elevation);Qr(P.mode);$n=requestAnimationFrame(th);function CS(){if(Xe.accent>0&&ie.jolt>0){const i=Xe.accentDirection+Cn,t=Et.body.meanRadius*.55;Et.body.nudge(Xe.accent*.45*ie.jolt,i),Et.body.excite(Math.cos(i)*t,Math.sin(i)*t,Xe.accent*1.8*ie.jolt,.5)}}function PS(i,t=0,e){cancelAnimationFrame($n),$n=0;const n=e??Vd(new OfflineAudioContext(1,1,22050)).getChannelData(0),s=22050,a=Math.round(2048/48e3*s),r=new Float32Array(a),o=new Float32Array(1024).fill(-100),l=Math.round(t*60);for(let c=l;c<l+Math.round(i*60);c++){const u=Math.round(c/60*s)%n.length;for(let f=0;f<a;f++)r[f]=n[(u-a+f+n.length)%n.length];jc(1/60,{spectrum:o,wave:r,sampleRate:48e3}),P.music.look.finish==="trail"&&c>=l+Math.round(i*60)-30&&Et.render()}return Et.render(),{motion:Xe.activeMotion,energy:Xe.mixEnergy,cost:Et.body.cost}}function LS(i,t={}){if(cancelAnimationFrame($n),$n=0,t.seed!==void 0){let n=t.seed;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;lt=new Nc(t.variant??P.pet.variant,s)}const e=Math.round(i*60);for(let n=0;n<e;n++)t.script?.(n,lt),jc(1/60,null),P.pet.look.finish==="trail"&&n>=e-30&&Et.render();return Df(),Et.render(),{state:lt.mind.state,status:lt.status,x:lt.x,z:lt.z,pose:{...lt.mind.pose},uniforms:Object.fromEntries(Object.entries(Et.eyes.uniforms).map(([n,s])=>[n,s.value.toArray?.()??s.value]))}}window.ferrokin={core:Xe,stage:Et,audio:Pt,offline:PS,offlinePet:LS,setMode:Qr,demoSong:async i=>(await ze[i].make(new OfflineAudioContext(1,1,22050))).getChannelData(0).map(t=>t*(ze[i].listen??1)),get pet(){return lt},setEyes:i=>{P={...P,pet:{...P.pet,eyes:i}},Re()},setPreset:i=>{P={...P,music:{...P.music,preset:i}},Re()},setParams:i=>{ie={...ie,...i},cs()},editUser:i=>{P=i(structuredClone(P)),pe(),Re()}};const IS=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));export{Gr as I,Ql as N,IS as m};
