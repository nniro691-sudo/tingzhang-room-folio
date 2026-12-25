(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xu=0,Nl=1,yu=2;var yo=1,_u=2,Tr=3,Hi=0,ln=1,pt=2,Pi=0,Is=1,hn=2,zl=3,Ul=4,bu=5;var hs=100,Mu=101,wu=102,Su=103,Tu=104,Au=200,Eu=201,Cu=202,Pu=203,ha=204,ua=205,Ru=206,Iu=207,Du=208,Lu=209,Fu=210,Nu=211,zu=212,Uu=213,ku=214,fa=0,da=1,pa=2,Ds=3,ma=4,ga=5,va=6,xa=7,kl=0,Bu=1,Ou=2,vi=0,Bl=1,Ol=2,Vl=3,Gl=4,Hl=5,Wl=6,ql=7;var Xl=300,ms=301,ks=302,Wa=303,qa=304,_o=306,gn=1e3,ei=1001,ya=1002,dn=1003,Vu=1004;var bo=1005;var Et=1006,Xa=1007;var cn=1008,Yl=1008,Pn=1009,jl=1010,Zl=1011,Ar=1012,Ya=1013,Rn=1014,Wn=1015,Ri=1016,ja=1017,Za=1018,Er=1020,Jl=35902,$l=35899,Kl=1021,Ql=1022,un=1023,Ei=1026,gs=1027,ni=1028,Ja=1029,Bs=1030,$a=1031;var Ka=1033,Mo=33776,wo=33777,So=33778,To=33779,Qa=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37488,ac=37489,cc=37490,lc=37491,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,vc=37815,xc=37816,yc=37817,_c=37818,bc=37819,Mc=37820,wc=37821,Sc=36492,Tc=36494,Ac=36495,Ec=36283,Cc=36284,Pc=36285,Rc=36286;var Zr=2300,_a=2301,ca=2302,wl=2303,Sl=2400,Tl=2401,Al=2402;var Gu=3200;var Hu=0,Wu=1,ji="",en="srgb",Ls="srgb-linear",Jr="linear",Gt="srgb";var Ps=7680;var El=519,qu=512,Xu=513,Yu=514,Ic=515,ju=516,Zu=517,Dc=518,Ju=519,Cl=35044,ii=35048;var eh="300 es",mi=2e3,$r=2001;function Zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $u(){let i=dr("canvas");return i.style.display="block",i}var qh={},pr=null;function th(...i){let e="THREE."+i.shift();pr?pr("log",e,...i):console.log(e,...i)}function Ku(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function bt(...i){i=Ku(i);let e="THREE."+i.shift();if(pr)pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=Ku(i);let e="THREE."+i.shift();if(pr)pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kr(...i){let e=i.join(" ");e in qh||(qh[e]=!0,bt(...i))}function Qu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ef={[fa]:da,[pa]:va,[ma]:xa,[Ds]:ga,[da]:fa,[va]:pa,[xa]:ma,[ga]:Ds},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,qr=Math.PI/180,mr=180/Math.PI;function Os(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function nh(i,e){return(i%e+e)%e}function $d(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kd(i,e,t){return i!==e?(t-i)/(e-i):0}function Xr(i,e,t){return(1-t)*i+t*e}function Qd(i,e,t,n){return Xr(i,e,1-Math.exp(-t*n))}function ep(i,e=1){return e-Math.abs(nh(i,e*2)-e)}function tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ip(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sp(i,e){return i+Math.random()*(e-i)}function rp(i){return i*(.5-Math.random())}function op(i){i!==void 0&&(Xh=i);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ap(i){return i*qr}function cp(i){return i*mr}function lp(i){return(i&i-1)===0&&i!==0}function hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function up(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ur(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt={DEG2RAD:qr,RAD2DEG:mr,generateUUID:Os,clamp:Dt,euclideanModulo:nh,mapLinear:$d,inverseLerp:Kd,lerp:Xr,damp:Qd,pingpong:ep,smoothstep:tp,smootherstep:np,randInt:ip,randFloat:sp,randFloatSpread:rp,seededRandom:op,degToRad:ap,radToDeg:cp,isPowerOfTwo:lp,ceilPowerOfTwo:hp,floorPowerOfTwo:up,setQuaternionFromProperEuler:fp,normalize:Un,denormalize:ur},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(d!==g||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*g;m<0&&(u=-u,f=-f,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);x=Math.sin(x*_)/S,a=Math.sin(a*_)/S,l=l*x+u*a,c=c*x+f*a,h=h*x+p*a,d=d*x+g*a}else{l=l*x+u*a,c=c*x+f*a,h=h*x+p*a,d=d*x+g*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oe=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new oe,Yh=new St,Pt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],g=s[0],m=s[3],x=s[6],_=s[1],S=s[4],E=s[7],A=s[2],M=s[5],w=s[8];return r[0]=o*g+a*_+l*A,r[3]=o*m+a*S+l*M,r[6]=o*x+a*E+l*w,r[1]=c*g+h*_+d*A,r[4]=c*m+h*S+d*M,r[7]=c*x+h*E+d*w,r[2]=u*g+f*_+p*A,r[5]=u*m+f*S+p*M,r[8]=u*x+f*E+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=u*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(el.makeScale(e,t)),this}rotate(e){return this.premultiply(el.makeRotation(-e)),this}translate(e,t){return this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new Pt,jh=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Kr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Kr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:jh,fromXYZ:Zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:jh,fromXYZ:Zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Nt=dp();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=dr("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pp=0,gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tl(s[o].image)):r.push(tl(s[o]))}else r=tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(bt("Texture: Unable to serialize Texture."),{})}var mp=0,nl=new oe,En=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ei,s=ei,r=Et,o=cn,a=un,l=Pn,c=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Os(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){bt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){bt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Xl;En.DEFAULT_ANISOTROPY=1;var Ft=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,E=(f+1)/2,A=(x+1)/2,M=(h+u)/4,w=(d+g)/4,v=(p+m)/4;return S>E&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=w/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=v/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-g)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new En(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ci=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mt=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,p,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,p,g,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,p=a*h,g=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-g*c,t[9]=-a*l,t[2]=g-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,g=c*d;t[0]=u+g*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=g+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,g=c*d;t[0]=u-g*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=g-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,p=a*h,g=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-g*d}else if(e.order==="XZY"){let u=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+g,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gp,e,vp)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),ss.crossVectors(n,Yn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),ss.crossVectors(n,Yn)),ss.normalize(),zo.crossVectors(Yn,ss),s[0]=ss.x,s[4]=zo.x,s[8]=Yn.x,s[1]=ss.y,s[5]=zo.y,s[9]=Yn.y,s[2]=ss.z,s[6]=zo.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],g=n[6],m=n[10],x=n[14],_=n[3],S=n[7],E=n[11],A=n[15],M=s[0],w=s[4],v=s[8],y=s[12],P=s[1],b=s[5],C=s[9],D=s[13],L=s[2],U=s[6],V=s[10],R=s[14],z=s[3],B=s[7],Z=s[11],se=s[15];return r[0]=o*M+a*P+l*L+c*z,r[4]=o*w+a*b+l*U+c*B,r[8]=o*v+a*C+l*V+c*Z,r[12]=o*y+a*D+l*R+c*se,r[1]=h*M+d*P+u*L+f*z,r[5]=h*w+d*b+u*U+f*B,r[9]=h*v+d*C+u*V+f*Z,r[13]=h*y+d*D+u*R+f*se,r[2]=p*M+g*P+m*L+x*z,r[6]=p*w+g*b+m*U+x*B,r[10]=p*v+g*C+m*V+x*Z,r[14]=p*y+g*D+m*R+x*se,r[3]=_*M+S*P+E*L+A*z,r[7]=_*w+S*b+E*U+A*B,r[11]=_*v+S*C+E*V+A*Z,r[15]=_*y+S*D+E*R+A*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],g=e[7],m=e[11],x=e[15],_=l*f-c*u,S=a*f-c*d,E=a*u-l*d,A=o*f-c*h,M=o*u-l*h,w=o*d-a*h;return t*(g*_-m*S+x*E)-n*(p*_-m*A+x*M)+s*(p*S-g*A+x*w)-r*(p*E-g*M+m*w)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],g=e[13],m=e[14],x=e[15],_=t*a-n*o,S=t*l-s*o,E=t*c-r*o,A=n*l-s*a,M=n*c-r*a,w=s*c-r*l,v=h*g-d*p,y=h*m-u*p,P=h*x-f*p,b=d*m-u*g,C=d*x-f*g,D=u*x-f*m,L=_*D-S*C+E*b+A*P-M*y+w*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(a*D-l*C+c*b)*U,e[1]=(s*C-n*D-r*b)*U,e[2]=(g*w-m*M+x*A)*U,e[3]=(u*M-d*w-f*A)*U,e[4]=(l*P-o*D-c*y)*U,e[5]=(t*D-s*P+r*y)*U,e[6]=(m*E-p*w-x*S)*U,e[7]=(h*w-u*E+f*S)*U,e[8]=(o*C-a*P+c*v)*U,e[9]=(n*P-t*C-r*v)*U,e[10]=(p*M-g*E+x*_)*U,e[11]=(d*E-h*M-f*_)*U,e[12]=(a*y-o*b-l*v)*U,e[13]=(t*b-n*y+s*v)*U,e[14]=(g*S-p*A-m*_)*U,e[15]=(h*A-d*S+u*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,g=o*h,m=o*d,x=a*d,_=l*c,S=l*h,E=l*d,A=n.x,M=n.y,w=n.z;return s[0]=(1-(g+x))*A,s[1]=(f+E)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(f-E)*M,s[5]=(1-(u+x))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+S)*w,s[9]=(m-_)*w,s[10]=(1-(u+g))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ks.set(s[0],s[1],s[2]).length(),a=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,h=1/a,d=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===mi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===$r)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===mi)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===$r)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new oe,fi=new Mt,gp=new oe(0,0,0),vp=new oe(1,1,1),ss=new oe,zo=new oe,Yn=new oe,Jh=new Mt,$h=new St,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xp=0,Kh=new oe,Qs=new St,Ui=new Mt,Uo=new oe,kr=new oe,yp=new oe,_p=new St,Qh=new oe(1,0,0),eu=new oe(0,1,0),tu=new oe(0,0,1),nu={type:"added"},bp={type:"removed"},er={type:"childadded",child:null},il={type:"childremoved",child:null},Kt=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new oe,t=new ti,n=new St,s=new oe(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Pt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Qh,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return Kh.copy(e).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qh,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(kr,Uo,this.up):Ui.lookAt(Uo,kr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),er.child=e,this.dispatchEvent(er),er.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,_p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new oe(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},ko={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var wt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Nt.workingColorSpace){if(e=nh(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=sl(o,r,e+1/3),this.g=sl(o,r,e),this.b=sl(o,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&bt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:bt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);bt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):bt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Nt.workingToColorSpace(Ln.copy(this),e),Math.round(Dt(Ln.r*255,0,255))*65536+Math.round(Dt(Ln.g*255,0,255))*256+Math.round(Dt(Ln.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=en){Nt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(ko);let n=Xr(rs.h,ko.h,t),s=Xr(rs.s,ko.s,t),r=Xr(rs.l,ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new wt;wt.NAMES=tf;var vn=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new oe,ki=new oe,rl=new oe,Bi=new oe,tr=new oe,nr=new oe,iu=new oe,ol=new oe,al=new oe,cl=new oe,ll=new Ft,hl=new Ft,ul=new Ft,Ai=class i{constructor(e=new oe,t=new oe,n=new oe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),ki.subVectors(n,t),rl.subVectors(e,t);let o=di.dot(di),a=di.dot(ki),l=di.dot(rl),c=ki.dot(ki),h=ki.dot(rl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ll.setScalar(0),hl.setScalar(0),ul.setScalar(0),ll.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(hl,r.y),o.addScaledVector(ul,r.z),o}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),ki.subVectors(e,t),di.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),di.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,n),nr.subVectors(r,n),ol.subVectors(e,n);let l=tr.dot(ol),c=nr.dot(ol);if(l<=0&&c<=0)return t.copy(n);al.subVectors(e,s);let h=tr.dot(al),d=nr.dot(al);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(tr,o);cl.subVectors(e,r);let f=tr.dot(cl),p=nr.dot(cl);if(p>=0&&f<=p)return t.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(nr,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return iu.subVectors(r,s),a=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(iu,a);let x=1/(m+g+u);return o=g*x,a=u*x,t.copy(n).addScaledVector(tr,o).addScaledVector(nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),Oo.subVectors(this.max,Br),ir.subVectors(e.a,Br),sr.subVectors(e.b,Br),rr.subVectors(e.c,Br),os.subVectors(sr,ir),as.subVectors(rr,sr),Ts.subVectors(ir,rr);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Ts.z,Ts.y,os.z,0,-os.x,as.z,0,-as.x,Ts.z,0,-Ts.x,-os.y,os.x,0,-as.y,as.x,0,-Ts.y,Ts.x,0];return!fl(t,ir,sr,rr,Oo)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,ir,sr,rr,Oo))?!1:(Vo.crossVectors(os,as),t=[Vo.x,Vo.y,Vo.z],fl(t,ir,sr,rr,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],pi=new oe,Bo=new kn,ir=new oe,sr=new oe,rr=new oe,os=new oe,as=new oe,Ts=new oe,Br=new oe,Oo=new oe,Vo=new oe,As=new oe;function fl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){As.fromArray(i,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var fn=new oe,Go=new tt,wp=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ur(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array),s=Un(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}};var Vn=class extends Tt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var to=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var no=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sp=new kn,Or=new oe,dl=new oe,Sn=class{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(dl)),this.expandByPoint(Or.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tp=0,Qn=new Mt,pl=new Kt,or=new oe,jn=new kn,Vr=new kn,wn=new oe,gt=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zd(e)?no:to)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(jn.min,Vr.min),jn.expandByPoint(wn),wn.addVectors(jn.max,Vr.max),jn.expandByPoint(wn)):(jn.expandByPoint(Vr.min),jn.expandByPoint(Vr.max))}jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(e,c),wn.add(or)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new oe,l[v]=new oe;let c=new oe,h=new oe,d=new oe,u=new tt,f=new tt,p=new tt,g=new oe,m=new oe;function x(v,y,P){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,P),u.fromBufferAttribute(r,v),f.fromBufferAttribute(r,y),p.fromBufferAttribute(r,P),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let b=1/(f.x*p.y-p.x*f.y);isFinite(b)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(b),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(b),a[v].add(g),a[y].add(g),a[P].add(g),l[v].add(m),l[y].add(m),l[P].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let v=0,y=_.length;v<y;++v){let P=_[v],b=P.start,C=P.count;for(let D=b,L=b+C;D<L;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new oe,E=new oe,A=new oe,M=new oe;function w(v){A.fromBufferAttribute(s,v),M.copy(A);let y=a[v];S.copy(y),S.sub(A.multiplyScalar(A.dot(y))).normalize(),E.crossVectors(M,y);let b=E.dot(l[v])<0?-1:1;o.setXYZW(v,S.x,S.y,S.z,b)}for(let v=0,y=_.length;v<y;++v){let P=_[v],b=P.start,C=P.count;for(let D=b,L=b+C;D<L;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new oe,r=new oe,o=new oe,a=new oe,l=new oe,c=new oe,h=new oe,d=new oe;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let x=0;x<h;x++)u[p++]=c[f++]}return new Tt(u,h,d)}if(this.index===null)return bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ap=0,us=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Is,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){bt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){bt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vi=new oe,ml=new oe,Ho=new oe,cs=new oe,gl=new oe,Wo=new oe,vl=new oe,io=class{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ho),a=cs.dot(this.direction),l=-cs.dot(Ho),c=cs.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let g=1/h;d*=g,u*=g,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ml).addScaledVector(Ho,u),f}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){gl.subVectors(t,e),Wo.subVectors(n,e),vl.crossVectors(gl,Wo);let o=this.direction.dot(vl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,e);let l=a*this.direction.dot(Wo.crossVectors(cs,Wo));if(l<0)return null;let c=a*this.direction.dot(gl.cross(cs));if(c<0||l+c>o)return null;let h=-a*cs.dot(vl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},su=new Mt,Es=new io,qo=new Sn,ru=new oe,Xo=new oe,Yo=new oe,jo=new oe,xl=new oe,Zo=new oe,ou=new oe,Jo=new oe,ct=class extends Kt{constructor(e=new gt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(xl.fromBufferAttribute(d,e),o?Zo.addScaledVector(xl,h):Zo.addScaledVector(xl.sub(t),h))}t.add(Zo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(qo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(qo,ru)===null||Es.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(su.copy(r).invert(),Es.copy(e.ray).applyMatrix4(su),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],x=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=_,A=S;E<A;E+=3){let M=a.getX(E),w=a.getX(E+1),v=a.getX(E+2);s=$o(this,x,e,n,c,h,d,M,w,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let _=a.getX(m),S=a.getX(m+1),E=a.getX(m+2);s=$o(this,o,e,n,c,h,d,_,S,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],x=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=_,A=S;E<A;E+=3){let M=E,w=E+1,v=E+2;s=$o(this,x,e,n,c,h,d,M,w,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let _=m,S=m+1,E=m+2;s=$o(this,o,e,n,c,h,d,_,S,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ep(i,e,t,n,s,r,o,a){let l;if(e.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Hi,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:i}}function $o(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Xo),i.getVertexPosition(l,Yo),i.getVertexPosition(c,jo);let h=Ep(i,e,t,n,Xo,Yo,jo,ou);if(h){let d=new oe;Ai.getBarycoord(ou,Xo,Yo,jo,d),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,l,c,d,new tt)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,d,new tt)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,d,new oe),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new oe,materialIndex:0};Ai.getNormal(Xo,Yo,jo,u.normal),h.face=u,h.barycoord=d}return h}var on=class extends En{constructor(e=null,t=1,n=1,s,r,o,a,l,c=dn,h=dn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kt=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new Mt,au=new Mt,Ko=[],cu=new kn,Cp=new Mt,Gr=new ct,Hr=new Sn,Tn=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kt(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),cu.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Hr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),au.multiplyMatrices(n,ar),Gr.matrixWorld=au,Gr.raycast(e,Ko);for(let o=0,a=Ko.length;o<a;o++){let l=Ko[o];l.instanceId=r,l.object=this,t.push(l)}Ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new on(new Float32Array(s*this.count),s,this.count,ni,Wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yl=new oe,Pp=new oe,Rp=new Pt,Ti=class{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yl.subVectors(n,t).cross(Pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new Sn,Ip=new tt(.5,.5),Qo=new oe,so=class{constructor(e=new Ti,t=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],g=r[9],m=r[10],x=r[11],_=r[12],S=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,x-p,A-_).normalize(),s[1].setComponents(c+o,f+h,x+p,A+_).normalize(),s[2].setComponents(c+a,f+d,x+g,A+S).normalize(),s[3].setComponents(c-a,f-d,x-g,A-S).normalize(),n)s[4].setComponents(l,u,m,E).normalize(),s[5].setComponents(c-l,f-u,x-m,A-E).normalize();else if(s[4].setComponents(c-l,f-u,x-m,A-E).normalize(),t===mi)s[5].setComponents(c+l,f+u,x+m,A+E).normalize();else if(t===$r)s[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=Ip.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qo.x=s.normal.x>0?e.max.x:e.min.x,Qo.y=s.normal.y>0?e.max.y:e.min.y,Qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wa=class extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lu=new Mt,Pl=new io,ea=new Sn,ta=new oe,Zn=class extends Kt{constructor(e=new gt,t=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;lu.copy(s).invert(),Pl.copy(e.ray).applyMatrix4(lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,g=f;p<g;p++){let m=c.getX(p);ta.fromBufferAttribute(d,m),hu(ta,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,g=f;p<g;p++)ta.fromBufferAttribute(d,p),hu(ta,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hu(i,e,t,n,s,r,o){let a=Pl.distanceSqToPoint(i);if(a<t){let l=new oe;Pl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fs=class extends En{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=dn,this.minFilter=dn,this.generateMipmaps=!1,this.needsUpdate=!0}};var ro=class extends En{constructor(e=[],t=ms,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},an=class extends En{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class extends En{constructor(e,t,n=Rn,s,r,o,a=dn,l=dn,c,h=Ei,d=1){if(h!==Ei&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sa=class extends Gn{constructor(e,t=Rn,n=ms,s,r,o=dn,a=dn,l,c=Ei){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oo=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bn=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function p(g,m,x,_,S,E,A,M,w,v,y){let P=E/w,b=A/v,C=E/2,D=A/2,L=M/2,U=w+1,V=v+1,R=0,z=0,B=new oe;for(let Z=0;Z<V;Z++){let se=Z*b-D;for(let he=0;he<U;he++){let fe=he*P-C;B[g]=fe*_,B[m]=se*S,B[x]=L,c.push(B.x,B.y,B.z),B[g]=0,B[m]=0,B[x]=M>0?1:-1,h.push(B.x,B.y,B.z),d.push(he/w),d.push(1-Z/v),R+=1}}for(let Z=0;Z<v;Z++)for(let se=0;se<w;se++){let he=u+se+U*Z,fe=u+se+U*(Z+1),_e=u+(se+1)+U*(Z+1),Ie=u+(se+1)+U*Z;l.push(he,fe,Ie),l.push(fe,_e,Ie),z+=6}a.addGroup(f,z,y),f+=z,u+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qi=class i extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new oe,h=new tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cn=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,g=[],m=n/2,x=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function _(){let E=new oe,A=new oe,M=0,w=(t-e)/n;for(let v=0;v<=r;v++){let y=[],P=v/r,b=P*(t-e)+e;for(let C=0;C<=s;C++){let D=C/s,L=D*l+a,U=Math.sin(L),V=Math.cos(L);A.x=b*U,A.y=-P*n+m,A.z=b*V,d.push(A.x,A.y,A.z),E.set(U,w,V).normalize(),u.push(E.x,E.y,E.z),f.push(D,1-P),y.push(p++)}g.push(y)}for(let v=0;v<s;v++)for(let y=0;y<r;y++){let P=g[y][v],b=g[y+1][v],C=g[y+1][v+1],D=g[y][v+1];(e>0||y!==0)&&(h.push(P,b,D),M+=3),(t>0||y!==r-1)&&(h.push(b,C,D),M+=3)}c.addGroup(x,M,0),x+=M}function S(E){let A=p,M=new tt,w=new oe,v=0,y=E===!0?e:t,P=E===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,m*P,0),u.push(0,P,0),f.push(.5,.5),p++;let b=p;for(let C=0;C<=s;C++){let L=C/s*l+a,U=Math.cos(L),V=Math.sin(L);w.x=y*V,w.y=m*P,w.z=y*U,d.push(w.x,w.y,w.z),u.push(0,P,0),M.x=U*.5+.5,M.y=V*.5*P+.5,f.push(M.x,M.y),p++}for(let C=0;C<s;C++){let D=A+C,L=b+C;E===!0?h.push(L,L+1,D):h.push(L+1,L,D),v+=3}c.addGroup(x,v,E===!0?1:2),x+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xr=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new oe,E=new oe,A=new oe;for(let M=0;M<t.length;M+=3)f(t[M+0],S),f(t[M+1],E),f(t[M+2],A),l(S,E,A,_)}function l(_,S,E,A){let M=A+1,w=[];for(let v=0;v<=M;v++){w[v]=[];let y=_.clone().lerp(E,v/M),P=S.clone().lerp(E,v/M),b=M-v;for(let C=0;C<=b;C++)C===0&&v===M?w[v][C]=y:w[v][C]=y.clone().lerp(P,C/b)}for(let v=0;v<M;v++)for(let y=0;y<2*(M-v)-1;y++){let P=Math.floor(y/2);y%2===0?(u(w[v][P+1]),u(w[v+1][P]),u(w[v][P])):(u(w[v][P+1]),u(w[v+1][P+1]),u(w[v+1][P]))}}function c(_){let S=new oe;for(let E=0;E<r.length;E+=3)S.x=r[E+0],S.y=r[E+1],S.z=r[E+2],S.normalize().multiplyScalar(_),r[E+0]=S.x,r[E+1]=S.y,r[E+2]=S.z}function h(){let _=new oe;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let E=m(_)/2/Math.PI+.5,A=x(_)/Math.PI+.5;o.push(E,1-A)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){let S=o[_+0],E=o[_+2],A=o[_+4],M=Math.max(S,E,A),w=Math.min(S,E,A);M>.9&&w<.1&&(S<.2&&(o[_+0]+=1),E<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,S){let E=_*3;S.x=e[E+0],S.y=e[E+1],S.z=e[E+2]}function p(){let _=new oe,S=new oe,E=new oe,A=new oe,M=new tt,w=new tt,v=new tt;for(let y=0,P=0;y<r.length;y+=9,P+=6){_.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),E.set(r[y+6],r[y+7],r[y+8]),M.set(o[P+0],o[P+1]),w.set(o[P+2],o[P+3]),v.set(o[P+4],o[P+5]),A.copy(_).add(S).add(E).divideScalar(3);let b=m(A);g(M,P+0,_,b),g(w,P+2,S,b),g(v,P+4,E,b)}}function g(_,S,E,A){A<0&&_.x===1&&(o[S]=_.x-1),E.x===0&&E.z===0&&(o[S]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ao=class i extends xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){bt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new tt:new oe);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new oe,s=[],r=[],o=[],a=new oe,l=new Mt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new oe)}r[0]=new oe,o[0]=new oe;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new tt){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ta=class extends yr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var na=new oe,_l=new ih,bl=new ih,Ml=new ih,_r=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new oe){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),c=na);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),_l.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,g,m),bl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,g,m),Ml.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),bl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ml.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(_l.calc(l),bl.calc(l),Ml.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Dp(i,e){let t=1-i;return t*t*e}function Lp(i,e){return 2*(1-i)*i*e}function Fp(i,e){return i*i*e}function Yr(i,e,t,n){return Dp(i,e)+Lp(i,t)+Fp(i,n)}function Np(i,e){let t=1-i;return t*t*t*e}function zp(i,e){let t=1-i;return 3*t*t*i*e}function Up(i,e){return 3*(1-i)*i*i*e}function kp(i,e){return i*i*i*e}function jr(i,e,t,n,s){return Np(i,e)+zp(i,t)+Up(i,n)+kp(i,s)}var co=class extends Jn{constructor(e=new tt,t=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new tt){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},br=class extends Jn{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y),jr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends Jn{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Jn{constructor(e=new oe,t=new oe){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Jn{constructor(e=new tt,t=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new tt){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(e,s.x,r.x,o.x),Yr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends Jn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(e,s.x,r.x,o.x),Yr(e,s.y,r.y,o.y),Yr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(uu(a,l.x,c.x,h.x,d.x),uu(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new tt().fromArray(s))}return this}},Rl=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:_r,CubicBezierCurve:co,CubicBezierCurve3:br,EllipseCurve:yr,LineCurve:lo,LineCurve3:Aa,QuadraticBezierCurve:ho,QuadraticBezierCurve3:Ea,SplineCurve:uo}),Ca=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Rl[s.type]().fromJSON(s))}return this}},fo=class extends Ca{constructor(e){super(),this.type="Path",this.currentPoint=new tt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new tt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ho(this.currentPoint.clone(),new tt(e,t),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new co(this.currentPoint.clone(),new tt(e,t),new tt(n,s),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new yr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xi=class extends fo{constructor(e){super(e),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fo().fromJSON(s))}return this}};function Bp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=nf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return po(r,o,t,a,l,c,0),o}function nf(i,e,t,n,s){let r;if(s===t0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=fu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=fu(o/n|0,i[o],i[o+1],r);return r&&Mr(r,r.next)&&(go(r),r=r.next),r}function Ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mr(t,t.next)||tn(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function po(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vp(i,n,s,r):Op(i)){e.push(l.i,i.i,c.i),go(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Gp(Ns(i),e),po(i,e,t,n,s,r,2)):o===2&&Hp(i,e,t,n,s,r):po(Ns(i),e,t,n,s,r,1);break}}}function Op(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Wr(s,a,r,l,o,c,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Vp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),g=Math.max(a,l,c),m=Math.max(h,d,u),x=Il(f,p,e,t,n),_=Il(g,m,e,t,n),S=i.prevZ,E=i.nextZ;for(;S&&S.z>=x&&E&&E.z<=_;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Wr(a,h,l,d,c,u,S.x,S.y)&&tn(S.prev,S,S.next)>=0||(S=S.prevZ,E.x>=f&&E.x<=g&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Wr(a,h,l,d,c,u,E.x,E.y)&&tn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;S&&S.z>=x;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Wr(a,h,l,d,c,u,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;E&&E.z<=_;){if(E.x>=f&&E.x<=g&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Wr(a,h,l,d,c,u,E.x,E.y)&&tn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Gp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mr(n,s)&&rf(n,t,t.next,s)&&mo(n,s)&&mo(s,n)&&(e.push(n.i,t.i,s.i),go(t),go(t.next),t=i=s),t=t.next}while(t!==i);return Ns(t)}function Hp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kp(o,a)){let l=of(o,a);o=Ns(o,o.next),l=Ns(l,l.next),po(o,e,t,n,s,r,0),po(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=nf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($p(c))}s.sort(qp);for(let r=0;r<s.length;r++)t=Xp(s[r],t);return t}function qp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Xp(i,e){let t=Yp(i,e);if(!t)return e;let n=of(t,i);return Ns(n,n.next),Ns(t,t.next)}function Yp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Mr(i,t))return t;do{if(Mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&sf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);mo(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&jp(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function jp(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function Zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Il(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jp(s)}function Jp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Il(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $p(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Wr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&sf(i,e,t,n,s,r,o,a)}function Kp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qp(i,e)&&(mo(i,e)&&mo(e,i)&&e0(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||Mr(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mr(i,e){return i.x===e.x&&i.y===e.y}function rf(i,e,t,n){let s=sa(tn(i,e,t)),r=sa(tn(i,e,n)),o=sa(tn(t,n,i)),a=sa(tn(t,n,e));return!!(s!==r&&o!==a||s===0&&ia(i,t,e)||r===0&&ia(i,n,e)||o===0&&ia(t,i,n)||a===0&&ia(t,e,n))}function ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sa(i){return i>0?1:i<0?-1:0}function Qp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mo(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function e0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function of(i,e){let t=Dl(i.i,i.x,i.y),n=Dl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fu(i,e,t,n){let s=Dl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ll=class{static triangulate(e,t,n=2){return Bp(e,t,n)}},Rs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];du(e),pu(n,e);let o=e.length;t.forEach(du);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,pu(n,t[l]);let a=Ll.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function du(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wr=class i extends gt{constructor(e=new Xi([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:n0,S,E=!1,A,M,w,v;if(x){S=x.getSpacedPoints(h),E=!0,u=!1;let O=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,O),M=new oe,w=new oe,v=new oe}u||(m=0,f=0,p=0,g=0);let y=a.extractPoints(c),P=y.shape,b=y.holes;if(!Rs.isClockWise(P)){P=P.reverse();for(let O=0,H=b.length;O<H;O++){let j=b[O];Rs.isClockWise(j)&&(b[O]=j.reverse())}}function D(O){let j=10000000000000001e-36,Q=O[0];for(let N=1;N<=O.length;N++){let ee=N%O.length,J=O[ee],ae=J.x-Q.x,te=J.y-Q.y,I=ae*ae+te*te,T=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(Q.x),Math.abs(Q.y)),q=j*T*T;if(I<=q){O.splice(ee,1),N--;continue}Q=J}}D(P),b.forEach(D);let L=b.length,U=P;for(let O=0;O<L;O++){let H=b[O];P=P.concat(H)}function V(O,H,j){return H||_t("ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(H,j)}let R=P.length;function z(O,H,j){let Q,N,ee,J=O.x-H.x,ae=O.y-H.y,te=j.x-O.x,I=j.y-O.y,T=J*J+ae*ae,q=J*I-ae*te;if(Math.abs(q)>Number.EPSILON){let re=Math.sqrt(T),Me=Math.sqrt(te*te+I*I),F=H.x-ae/re,K=H.y+J/re,le=j.x-I/Me,Re=j.y+te/Me,xe=((le-F)*I-(Re-K)*te)/(J*I-ae*te);Q=F+J*xe-O.x,N=K+ae*xe-O.y;let ce=Q*Q+N*N;if(ce<=2)return new tt(Q,N);ee=Math.sqrt(ce/2)}else{let re=!1;J>Number.EPSILON?te>Number.EPSILON&&(re=!0):J<-Number.EPSILON?te<-Number.EPSILON&&(re=!0):Math.sign(ae)===Math.sign(I)&&(re=!0),re?(Q=-ae,N=J,ee=Math.sqrt(T)):(Q=J,N=ae,ee=Math.sqrt(T/2))}return new tt(Q/ee,N/ee)}let B=[];for(let O=0,H=U.length,j=H-1,Q=O+1;O<H;O++,j++,Q++)j===H&&(j=0),Q===H&&(Q=0),B[O]=z(U[O],U[j],U[Q]);let Z=[],se,he=B.concat();for(let O=0,H=L;O<H;O++){let j=b[O];se=[];for(let Q=0,N=j.length,ee=N-1,J=Q+1;Q<N;Q++,ee++,J++)ee===N&&(ee=0),J===N&&(J=0),se[Q]=z(j[Q],j[ee],j[J]);Z.push(se),he=he.concat(se)}let fe;if(m===0)fe=Rs.triangulateShape(U,b);else{let O=[],H=[];for(let j=0;j<m;j++){let Q=j/m,N=f*Math.cos(Q*Math.PI/2),ee=p*Math.sin(Q*Math.PI/2)+g;for(let J=0,ae=U.length;J<ae;J++){let te=V(U[J],B[J],ee);we(te.x,te.y,-N),Q===0&&O.push(te)}for(let J=0,ae=L;J<ae;J++){let te=b[J];se=Z[J];let I=[];for(let T=0,q=te.length;T<q;T++){let re=V(te[T],se[T],ee);we(re.x,re.y,-N),Q===0&&I.push(re)}Q===0&&H.push(I)}}fe=Rs.triangulateShape(O,H)}let _e=fe.length,Ie=p+g;for(let O=0;O<R;O++){let H=u?V(P[O],he[O],Ie):P[O];E?(w.copy(A.normals[0]).multiplyScalar(H.x),M.copy(A.binormals[0]).multiplyScalar(H.y),v.copy(S[0]).add(w).add(M),we(v.x,v.y,v.z)):we(H.x,H.y,0)}for(let O=1;O<=h;O++)for(let H=0;H<R;H++){let j=u?V(P[H],he[H],Ie):P[H];E?(w.copy(A.normals[O]).multiplyScalar(j.x),M.copy(A.binormals[O]).multiplyScalar(j.y),v.copy(S[O]).add(w).add(M),we(v.x,v.y,v.z)):we(j.x,j.y,d/h*O)}for(let O=m-1;O>=0;O--){let H=O/m,j=f*Math.cos(H*Math.PI/2),Q=p*Math.sin(H*Math.PI/2)+g;for(let N=0,ee=U.length;N<ee;N++){let J=V(U[N],B[N],Q);we(J.x,J.y,d+j)}for(let N=0,ee=b.length;N<ee;N++){let J=b[N];se=Z[N];for(let ae=0,te=J.length;ae<te;ae++){let I=V(J[ae],se[ae],Q);E?we(I.x,I.y+S[h-1].y,S[h-1].x+j):we(I.x,I.y,d+j)}}}Y(),ie();function Y(){let O=s.length/3;if(u){let H=0,j=R*H;for(let Q=0;Q<_e;Q++){let N=fe[Q];be(N[2]+j,N[1]+j,N[0]+j)}H=h+m*2,j=R*H;for(let Q=0;Q<_e;Q++){let N=fe[Q];be(N[0]+j,N[1]+j,N[2]+j)}}else{for(let H=0;H<_e;H++){let j=fe[H];be(j[2],j[1],j[0])}for(let H=0;H<_e;H++){let j=fe[H];be(j[0]+R*h,j[1]+R*h,j[2]+R*h)}}n.addGroup(O,s.length/3-O,0)}function ie(){let O=s.length/3,H=0;pe(U,H),H+=U.length;for(let j=0,Q=b.length;j<Q;j++){let N=b[j];pe(N,H),H+=N.length}n.addGroup(O,s.length/3-O,1)}function pe(O,H){let j=O.length;for(;--j>=0;){let Q=j,N=j-1;N<0&&(N=O.length-1);for(let ee=0,J=h+m*2;ee<J;ee++){let ae=R*ee,te=R*(ee+1),I=H+Q+ae,T=H+N+ae,q=H+N+te,re=H+Q+te;$(I,T,q,re)}}}function we(O,H,j){l.push(O),l.push(H),l.push(j)}function be(O,H,j){ue(O),ue(H),ue(j);let Q=s.length/3,N=_.generateTopUV(n,s,Q-3,Q-2,Q-1);X(N[0]),X(N[1]),X(N[2])}function $(O,H,j,Q){ue(O),ue(H),ue(Q),ue(H),ue(j),ue(Q);let N=s.length/3,ee=_.generateSideWallUV(n,s,N-6,N-3,N-2,N-1);X(ee[0]),X(ee[1]),X(ee[3]),X(ee[1]),X(ee[2]),X(ee[3])}function ue(O){s.push(l[O*3+0]),s.push(l[O*3+1]),s.push(l[O*3+2])}function X(O){r.push(O.x),r.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return i0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Rl[s.type]().fromJSON(s)),new i(n,e.options)}},n0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new tt(r,o),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],g=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new tt(o,1-l),new tt(c,1-d),new tt(u,1-p),new tt(g,1-x)]:[new tt(a,1-l),new tt(h,1-d),new tt(f,1-p),new tt(m,1-x)]}};function i0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zs=class i extends xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gi=class i extends gt{constructor(e=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new oe,u=new tt,f=new oe,p=new oe,g=new oe,m=0,x=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-m,f.z=x*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let _=0;_<=t;_++){let S=n+_*h*s,E=Math.sin(S),A=Math.cos(S);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*E,d.y=e[M].y,d.z=e[M].x*A,o.push(d.x,d.y,d.z),u.x=_/t,u.y=M/(e.length-1),a.push(u.x,u.y);let w=l[3*M+0]*E,v=l[3*M+1],y=l[3*M+0]*A;c.push(w,v,y)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let E=S+_*e.length,A=E,M=E+e.length,w=E+e.length+1,v=E+1;r.push(A,M,v),r.push(w,v,M)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Yi=class i extends xr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Wt=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let _=x*u-o;for(let S=0;S<c;S++){let E=S*d-r;p.push(E,-_,0),g.push(0,0,1),m.push(S/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let S=_+c*x,E=_+c*(x+1),A=_+1+c*(x+1),M=_+1+c*x;f.push(S,E,M),f.push(E,A,M)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pn=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new oe,u=new oe,f=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let _=[],S=x/n,E=0;x===0&&o===0?E=.5/t:x===n&&l===Math.PI&&(E=-.5/t);for(let A=0;A<=t;A++){let M=A/t;d.x=-e*Math.cos(s+M*r)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(s+M*r)*Math.sin(o+S*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(M+E,1-S),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let S=h[x][_+1],E=h[x][_],A=h[x+1][_],M=h[x+1][_+1];(x!==0||o>0)&&f.push(S,E,M),(x!==n-1||l<Math.PI)&&f.push(E,A,M)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hn=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new oe,f=new oe,p=new oe;for(let g=0;g<=n;g++){let m=o+g/n*a;for(let x=0;x<=s;x++){let _=x/s*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(x/s),d.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){let x=(s+1)*g+m-1,_=(s+1)*(g-1)+m-1,S=(s+1)*(g-1)+m,E=(s+1)*g+m;l.push(x,_,E),l.push(_,S,E)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function s0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var af={clone:Vs,merge:Fn},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,at=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Pa=class extends at{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Da=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,a=2*t-n;break;case Al:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:o=e,l=2*n-t;break;case Al:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),g=p*p,m=g*p,x=-u*m+2*u*g-u*p,_=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,S=(-1-f)*m+(1.5+f)*g+.5*p,E=f*m-f*g;for(let A=0;A!==a;++A)r[A]=x*o[h+A]+_*o[c+A]+S*o[l+A]+E*o[d+A];return r}},La=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Fa=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.settings||this.DefaultSettings_,d=h.inTangents,u=h.outTangents;if(!d||!u){let g=(n-t)/(s-t),m=1-g;for(let x=0;x!==a;++x)r[x]=o[c+x]*m+o[l+x]*g;return r}let f=a*2,p=e-1;for(let g=0;g!==a;++g){let m=o[c+g],x=o[l+g],_=p*f+g*2,S=u[_],E=u[_+1],A=e*f+g*2,M=d[A],w=d[A+1],v=(n-t)/(s-t),y,P,b,C,D;for(let L=0;L<8;L++){y=v*v,P=y*v,b=1-v,C=b*b,D=C*b;let V=D*t+3*C*v*S+3*b*y*M+P*s-n;if(Math.abs(V)<1e-10)break;let R=3*C*(S-t)+6*b*v*(M-S)+3*y*(s-M);if(Math.abs(R)<1e-10)break;v=v-V/R,v=Math.max(0,Math.min(1,v))}r[g]=D*m+3*C*v*E+3*b*y*w+P*x}return r}},$n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case _a:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break;case wl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return bt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){_t("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Jd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ca,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let g=t[d+p];if(g!==t[u+p]||g!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=_a;var ds=class extends $n{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Zr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="color";var Ua=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="number";var ka=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)St.slerpFlat(r,0,o,c-a,o,c,l);return r}},vo=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends $n{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Zr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="vector";var la={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(mu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!mu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new Oa,Sr=class{constructor(e){this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=new WeakMap,Va=class extends Sr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=la.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=cr.get(o);d===void 0&&(d=[],cr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=dr("img");function l(){h(),t&&t(this);let d=cr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}cr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),la.remove(`image:${e}`);let u=cr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),la.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Us=class extends Sr{constructor(e){super(e)}load(e,t,n,s){let r=new En,o=new Va(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var oa=new oe,aa=new St,Si=new oe,xo=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oa,aa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,aa,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(oa,aa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,aa,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new oe,gu=new tt,vu=new tt,Yt=class extends xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,gu,vu),t.subVectors(vu,gu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var On=class extends xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var nn=class extends gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var lr=-90,hr=1,Ga=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(lr,hr,e,t);s.layers=this.layers,this.add(s);let r=new Yt(lr,hr,e,t);r.layers=this.layers,this.add(r);let o=new Yt(lr,hr,e,t);o.layers=this.layers,this.add(o);let a=new Yt(lr,hr,e,t);a.layers=this.layers,this.add(a);let l=new Yt(lr,hr,e,t);l.layers=this.layers,this.add(l);let c=new Yt(lr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ha=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var rh="\\[\\]\\.:\\/",a0=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",c0="[^"+rh.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",oh),h0=/(WCOD+)?/.source.replace("WCOD",c0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),f0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),d0=new RegExp("^"+l0+h0+u0+f0+"$"),p0=["material","materials","bones","map"],Fl=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Fl;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bv=new Float32Array(1);function ah(i,e,t,n){let s=m0(n);switch(t){case Kl:return i*e;case ni:return i*e/s.components*s.byteLength;case Ja:return i*e/s.components*s.byteLength;case Bs:return i*e*2/s.components*s.byteLength;case $a:return i*e*2/s.components*s.byteLength;case Ql:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Ka:return i*e*4/s.components*s.byteLength;case Mo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case tc:return Math.max(i,8)*Math.max(e,8)/2;case ic:case sc:case oc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:case cc:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sc:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ec:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(i){switch(i){case Pn:case jl:return{byteLength:1,components:1};case Ar:case Zl:case Ri:return{byteLength:2,components:1};case ja:case Za:return{byteLength:2,components:4};case Rn:case Ya:case Wn:return{byteLength:4,components:1};case Jl:case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function If(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function v0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],g=d[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,d[u]=g)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let g=d[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l1=`uniform bool receiveShadow;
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
#endif`,h1=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,u1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m1=`PhysicalMaterial material;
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
#endif`,g1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,v1=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:x0,alphahash_pars_fragment:y0,alphamap_fragment:_0,alphamap_pars_fragment:b0,alphatest_fragment:M0,alphatest_pars_fragment:w0,aomap_fragment:S0,aomap_pars_fragment:T0,batching_pars_vertex:A0,batching_vertex:E0,begin_vertex:C0,beginnormal_vertex:P0,bsdfs:R0,iridescence_fragment:I0,bumpmap_pars_fragment:D0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:z0,color_fragment:U0,color_pars_fragment:k0,color_pars_vertex:B0,color_vertex:O0,common:V0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:H0,displacementmap_pars_vertex:W0,displacementmap_vertex:q0,emissivemap_fragment:X0,emissivemap_pars_fragment:Y0,colorspace_fragment:j0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:$0,envmap_pars_fragment:K0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:h1,envmap_vertex:e1,fog_vertex:t1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:s1,gradientmap_pars_fragment:r1,lightmap_pars_fragment:o1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:c1,lights_pars_begin:l1,lights_toon_fragment:u1,lights_toon_pars_fragment:f1,lights_phong_fragment:d1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:v1,lights_fragment_maps:x1,lights_fragment_end:y1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:b1,logdepthbuf_pars_vertex:M1,logdepthbuf_vertex:w1,map_fragment:S1,map_pars_fragment:T1,map_particle_fragment:A1,map_particle_pars_fragment:E1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:P1,morphinstance_vertex:R1,morphcolor_vertex:I1,morphnormal_vertex:D1,morphtarget_pars_vertex:L1,morphtarget_vertex:F1,normal_fragment_begin:N1,normal_fragment_maps:z1,normal_pars_fragment:U1,normal_pars_vertex:k1,normal_vertex:B1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:G1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:W1,opaque_fragment:q1,packing:X1,premultiplied_alpha_fragment:Y1,project_vertex:j1,dithering_fragment:Z1,dithering_pars_fragment:J1,roughnessmap_fragment:$1,roughnessmap_pars_fragment:K1,shadowmap_pars_fragment:Q1,shadowmap_pars_vertex:em,shadowmap_vertex:tm,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:cm,tonemapping_fragment:lm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:fm,uv_pars_fragment:dm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:vm,background_frag:xm,backgroundCube_vert:ym,backgroundCube_frag:_m,cube_vert:bm,cube_frag:Mm,depth_vert:wm,depth_frag:Sm,distance_vert:Tm,distance_frag:Am,equirect_vert:Em,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Rm,meshbasic_vert:Im,meshbasic_frag:Dm,meshlambert_vert:Lm,meshlambert_frag:Fm,meshmatcap_vert:Nm,meshmatcap_frag:zm,meshnormal_vert:Um,meshnormal_frag:km,meshphong_vert:Bm,meshphong_frag:Om,meshphysical_vert:Vm,meshphysical_frag:Gm,meshtoon_vert:Hm,meshtoon_frag:Wm,points_vert:qm,points_frag:Xm,shadow_vert:Ym,shadow_frag:jm,sprite_vert:Zm,sprite_frag:Jm},ft={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Di={basic:{uniforms:Fn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Fn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Fn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Fn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Fn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new wt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Fn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Fn([ft.points,ft.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Fn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Fn([ft.common,ft.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Fn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Fn([ft.sprite,ft.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:Fn([ft.common,ft.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:Fn([ft.lights,ft.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Di.physical={uniforms:Fn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var Lc={r:0,b:0,g:0},Gs=new ti,$m=new Mt;function Km(i,e,t,n,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let E=_.backgroundBlurriness>0;S=e.get(S,E)}return S}function p(_){let S=!1,E=f(_);E===null?m(o,a):E&&E.isColor&&(m(E,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,S){let E=f(S);E&&(E.isCubeTexture||E.mapping===_o)?(c===void 0&&(c=new ct(new Bn(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:Vs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Gs.copy(S.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),c.material.uniforms.envMap.value=E,c.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(Gs)),c.material.toneMapped=Nt.getTransfer(E.colorSpace)!==Gt,(h!==E||d!==E.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ct(new Wt(2,2),new at({name:"BackgroundMaterial",uniforms:Vs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(E.colorSpace)!==Gt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(Lc,sh(i)),t.buffers.color.setClear(Lc.r,Lc.g,Lc.b,S,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:g,dispose:x}}function Qm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,C,D,L,U){let V=!1,R=d(b,L,D,C);r!==R&&(r=R,c(r.object)),V=f(b,L,D,U),V&&p(b,L,D,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,E(b,C,D,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,C,D,L){let U=L.wireframe===!0,V=n[C.id];V===void 0&&(V={},n[C.id]=V);let R=b.isInstancedMesh===!0?b.id:0,z=V[R];z===void 0&&(z={},V[R]=z);let B=z[D.id];B===void 0&&(B={},z[D.id]=B);let Z=B[U];return Z===void 0&&(Z=u(l()),B[U]=Z),Z}function u(b){let C=[],D=[],L=[];for(let U=0;U<t;U++)C[U]=0,D[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,C,D,L){let U=r.attributes,V=C.attributes,R=0,z=D.getAttributes();for(let B in z)if(z[B].location>=0){let se=U[B],he=V[B];if(he===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;R++}return r.attributesNum!==R||r.index!==L}function p(b,C,D,L){let U={},V=C.attributes,R=0,z=D.getAttributes();for(let B in z)if(z[B].location>=0){let se=V[B];se===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let he={};he.attribute=se,se&&se.data&&(he.data=se.data),U[B]=he,R++}r.attributes=U,r.attributesNum=R,r.index=L}function g(){let b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function m(b){x(b,0)}function x(b,C){let D=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;D[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),U[b]!==C&&(i.vertexAttribDivisor(b,C),U[b]=C)}function _(){let b=r.newAttributes,C=r.enabledAttributes;for(let D=0,L=C.length;D<L;D++)C[D]!==b[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function S(b,C,D,L,U,V,R){R===!0?i.vertexAttribIPointer(b,C,D,U,V):i.vertexAttribPointer(b,C,D,L,U,V)}function E(b,C,D,L){g();let U=L.attributes,V=D.getAttributes(),R=C.defaultAttributeValues;for(let z in V){let B=V[z];if(B.location>=0){let Z=U[z];if(Z===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let se=Z.normalized,he=Z.itemSize,fe=e.get(Z);if(fe===void 0)continue;let _e=fe.buffer,Ie=fe.type,Y=fe.bytesPerElement,ie=Ie===i.INT||Ie===i.UNSIGNED_INT||Z.gpuType===Ya;if(Z.isInterleavedBufferAttribute){let pe=Z.data,we=pe.stride,be=Z.offset;if(pe.isInstancedInterleavedBuffer){for(let $=0;$<B.locationSize;$++)x(B.location+$,pe.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let $=0;$<B.locationSize;$++)m(B.location+$);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let $=0;$<B.locationSize;$++)S(B.location+$,he/B.locationSize,Ie,se,we*Y,(be+he/B.locationSize*$)*Y,ie)}else{if(Z.isInstancedBufferAttribute){for(let pe=0;pe<B.locationSize;pe++)x(B.location+pe,Z.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let pe=0;pe<B.locationSize;pe++)m(B.location+pe);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let pe=0;pe<B.locationSize;pe++)S(B.location+pe,he/B.locationSize,Ie,se,he*Y,he/B.locationSize*pe*Y,ie)}}else if(R!==void 0){let se=R[z];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(B.location,se);break;case 3:i.vertexAttrib3fv(B.location,se);break;case 4:i.vertexAttrib4fv(B.location,se);break;default:i.vertexAttrib1fv(B.location,se)}}}}_()}function A(){y();for(let b in n){let C=n[b];for(let D in C){let L=C[D];for(let U in L){let V=L[U];for(let R in V)h(V[R].object),delete V[R];delete L[U]}}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let D in C){let L=C[D];for(let U in L){let V=L[U];for(let R in V)h(V[R].object),delete V[R];delete L[U]}}delete n[b.id]}function w(b){for(let C in n){let D=n[C];for(let L in D){let U=D[L];if(U[b.id]===void 0)continue;let V=U[b.id];for(let R in V)h(V[R].object),delete V[R];delete U[b.id]}}}function v(b){for(let C in n){let D=n[C],L=b.isInstancedMesh===!0?b.id:0,U=D[L];if(U!==void 0){for(let V in U){let R=U[V];for(let z in R)h(R[z].object),delete R[z];delete U[V]}delete D[L],Object.keys(D).length===0&&delete n[C]}}}function y(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function eg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g]*u[g];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==un&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let v=w===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Pn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Wn&&!v)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:E,maxSamples:A,samples:M}}function ng(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ti,a=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,S=_*4,E=x.clippingState||null;l.value=E,E=h(p,u,S,f);for(let A=0;A!==S;++A)E[A]=t[A];x.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=f+g*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,E=f;S!==g;++S,E+=4)o.copy(d[S]).applyMatrix4(_,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var vs=4,lf=[.125,.215,.35,.446,.526,.582],Ws=20,ig=256,Ao=new On,hf=new wt,ch=null,lh=0,hh=0,uh=!1,sg=new oe,Nc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sg}=r;ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,lh,hh),this._renderer.xr.enabled=uh,e.scissorTest=!1,Cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:Ri,format:un,colorSpace:Ls,depthBuffer:!1},s=uf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=rg(r)),this._blurMaterial=ag(r,e,t),this._ggxMaterial=og(r,e,t)}return s}_compileMaterial(e){let t=new ct(new gt,e);this._renderer.compile(t,Ao)}_sceneToCubeUV(e,t,n,s,r){let l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(hf),d.toneMapping=vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ct(new Bn,new rn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,x=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,x=!0):(m.color.copy(hf),x=!0);for(let S=0;S<6;S++){let E=S%3;E===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):E===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let A=this._cubeSize;Cr(s,E*A,S>2?A:0,A,A),d.setRenderTarget(s),x&&d.render(g,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ms||e.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Cr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ao)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=0+c*1.25,f=d*u,{_lodMax:p}=this,g=this._sizeLods[n],m=3*g*(n>p-vs?n-p+vs:0),x=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=p-t,Cr(r,m,x,3*g,2*g),s.setRenderTarget(r),s.render(a,Ao),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,Cr(e,m,x,3*g,2*g),s.setRenderTarget(e),s.render(a,Ao)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&_t("blur direction must be either latitudinal or longitudinal!");let h=3,d=this._lodMeshes[s];d.material=c;let u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ws-1),g=r/p,m=isFinite(r)?1+Math.floor(h*g):Ws;m>Ws&&bt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);let x=[],_=0;for(let w=0;w<Ws;++w){let v=w/g,y=Math.exp(-v*v/2);x.push(y),w===0?_+=y:w<m&&(_+=2*y)}for(let w=0;w<x.length;w++)x[w]=x[w]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=x,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=p,u.mipInt.value=S-n;let E=this._sizeLods[s],A=3*E*(s>S-vs?s-S+vs:0),M=4*(this._cubeSize-E);Cr(t,A,M,3*E,2*E),l.setRenderTarget(t),l.render(d,Ao)}};function rg(i){let e=[],t=[],n=[],s=i,r=i-vs+1+lf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-vs?l=lf[o-i+vs-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,g=3,m=2,x=1,_=new Float32Array(g*p*f),S=new Float32Array(m*p*f),E=new Float32Array(x*p*f);for(let M=0;M<f;M++){let w=M%3*2/3-1,v=M>2?0:-1,y=[w,v,0,w+2/3,v,0,w+2/3,v+1,0,w,v,0,w+2/3,v+1,0,w,v+1,0];_.set(y,g*p*M),S.set(u,m*p*M);let P=[M,M,M,M,M,M];E.set(P,x*p*M)}let A=new gt;A.setAttribute("position",new Tt(_,g)),A.setAttribute("uv",new Tt(S,m)),A.setAttribute("faceIndex",new Tt(E,x)),n.push(new ct(A,null)),s>vs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function uf(i,e,t){let n=new $t(i,e,t);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function og(i,e,t){return new at({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ig,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ag(i,e,t){let n=new Float32Array(Ws),s=new oe(0,1,0);return new at({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ff(){return new at({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function df(){return new at({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}var zc=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new at({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Pi});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===cn&&(t.minFilter=Et),new Ga(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function cg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Wa||f===qa)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new zc(p.height);return g.fromEquirectangularTexture(i,u),e.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,p=f===Wa||f===qa,g=f===ms||f===ks;if(p||g){let m=t.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Nc(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||g&&_&&l(_)?(n===null&&(n=new Nc(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Wa?u.mapping=ms:f===qa&&(u.mapping=ks),u}function l(u){let f=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function lg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kr("WebGLRenderer: "+n+" extension not supported."),s}}}function hg(i,e,t,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,p=d.attributes.position,g=0;if(p===void 0)return;if(f!==null){let _=f.array;g=f.version;for(let S=0,E=_.length;S<E;S+=3){let A=_[S+0],M=_[S+1],w=_[S+2];u.push(A,M,M,w,w,A)}}else{let _=p.array;g=p.version;for(let S=0,E=_.length/3-1;S<E;S+=3){let A=S+0,M=S+1,w=S+2;u.push(A,M,M,w,w,A)}}let m=new(p.count>=65535?no:to)(u,1);m.version=g;let x=r.get(d);x&&e.remove(x),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function ug(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),t.update(f,n,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x];t.update(m,n,1)}function d(u,f,p,g){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<u.length;x++)c(u[x]/o,f[x],g[x]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,g,0,p);let x=0;for(let _=0;_<p;_++)x+=f[_]*g[_];t.update(x,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function fg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:_t("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dg(i,e,t){let n=new WeakMap,s=new Ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let E=a.attributes.position.count*S,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let M=new Float32Array(E*A*4*d),w=new Qr(M,E,A,d);w.type=Wn,w.needsUpdate=!0;let v=S*4;for(let P=0;P<d;P++){let b=m[P],C=x[P],D=_[P],L=E*A*4*P;for(let U=0;U<b.count;U++){let V=U*v;f===!0&&(s.fromBufferAttribute(b,U),M[L+V+0]=s.x,M[L+V+1]=s.y,M[L+V+2]=s.z,M[L+V+3]=0),p===!0&&(s.fromBufferAttribute(C,U),M[L+V+4]=s.x,M[L+V+5]=s.y,M[L+V+6]=s.z,M[L+V+7]=0),g===!0&&(s.fromBufferAttribute(D,U),M[L+V+8]=s.x,M[L+V+9]=s.y,M[L+V+10]=s.z,M[L+V+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new tt(E,A)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function pg(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var mg={[Bl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function gg(i,e,t,n,s){let r=new $t(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new $t(e,t,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),a=new gt;a.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let l=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ct(a,l),h=new On(-1,1,1,-1,0,1),d=null,u=null,f=!1,p,g=null,m=[],x=!1;this.setSize=function(_,S){r.setSize(_,S),o.setSize(_,S);for(let E=0;E<m.length;E++){let A=m[E];A.setSize&&A.setSize(_,S)}},this.setEffects=function(_){m=_,x=m.length>0&&m[0].isRenderPass===!0;let S=r.width,E=r.height;for(let A=0;A<m.length;A++){let M=m[A];M.setSize&&M.setSize(S,E)}},this.begin=function(_,S){if(f||_.toneMapping===vi&&m.length===0)return!1;if(g=S,S!==null){let E=S.width,A=S.height;(r.width!==E||r.height!==A)&&this.setSize(E,A)}return x===!1&&_.setRenderTarget(r),p=_.toneMapping,_.toneMapping=vi,!0},this.hasRenderPass=function(){return x},this.end=function(_,S){_.toneMapping=p,f=!0;let E=r,A=o;for(let M=0;M<m.length;M++){let w=m[M];if(w.enabled!==!1&&(w.render(_,A,E,S),w.needsSwap!==!1)){let v=E;E=A,A=v}}if(d!==_.outputColorSpace||u!==_.toneMapping){d=_.outputColorSpace,u=_.toneMapping,l.defines={},Nt.getTransfer(d)===Gt&&(l.defines.SRGB_TRANSFER="");let M=mg[u];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,_.setRenderTarget(g),_.render(c,h),g=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var Df=new En,ph=new Gn(1,1),Lf=new Qr,Ff=new Ci,Nf=new ro,pf=[],mf=[],gf=new Float32Array(16),vf=new Float32Array(9),xf=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bc(i,e){let t=mf[e];t===void 0&&(t=new Int32Array(e),mf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),yn(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),yn(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),yn(t,e)}}function bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),yn(t,n)}}function Mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),yn(t,n)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),yn(t,n)}}function Sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),yn(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),yn(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),yn(t,e)}}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),yn(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),yn(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),yn(t,e)}}function Dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ph.compareFunction=t.isReversedDepthBuffer()?Dc:Ic,r=ph):r=Df,t.setTexture2D(e||r,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ff,s)}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Nf,s)}function Ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lf,s)}function zg(i){switch(i){case 5126:return vg;case 35664:return xg;case 35665:return yg;case 35666:return _g;case 35674:return bg;case 35675:return Mg;case 35676:return wg;case 5124:case 35670:return Sg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Eg;case 5125:return Cg;case 36294:return Pg;case 36295:return Rg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Ug(i,e){i.uniform1fv(this.addr,e)}function kg(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function Bg(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vg(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gg(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hg(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wg(i,e){i.uniform1iv(this.addr,e)}function qg(i,e){i.uniform2iv(this.addr,e)}function Xg(i,e){i.uniform3iv(this.addr,e)}function Yg(i,e){i.uniform4iv(this.addr,e)}function jg(i,e){i.uniform1uiv(this.addr,e)}function Zg(i,e){i.uniform2uiv(this.addr,e)}function Jg(i,e){i.uniform3uiv(this.addr,e)}function $g(i,e){i.uniform4uiv(this.addr,e)}function Kg(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ph:o=Df;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Qg(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ff,r[o])}function e2(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Nf,r[o])}function t2(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lf,r[o])}function n2(i){switch(i){case 5126:return Ug;case 35664:return kg;case 35665:return Bg;case 35666:return Og;case 35674:return Vg;case 35675:return Gg;case 35676:return Hg;case 5124:case 35670:return Wg;case 35667:case 35671:return qg;case 35668:case 35672:return Xg;case 35669:case 35673:return Yg;case 5125:return jg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return e2;case 36289:case 36303:case 36311:case 36292:return t2}}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zg(t.type)}},gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n2(t.type)}},vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function yf(i,e){i.seq.push(e),i.map[e.id]=e}function i2(i,e,t){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),o=fh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yf(t,c===void 0?new mh(a,i,e):new gh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new vh(a),yf(t,d)),t=d}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);i2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _f(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var s2=37297,r2=0;function o2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bf=new Pt;function a2(i){Nt._getMatrix(bf,Nt.workingColorSpace,i);let e=`mat3( ${bf.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(i)){case Jr:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return bt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+o2(i.getShaderSource(e),a)}else return r}function c2(i,e){let t=a2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var l2={[Bl]:"Linear",[Ol]:"Reinhard",[Vl]:"Cineon",[Gl]:"ACESFilmic",[Wl]:"AgX",[ql]:"Neutral",[Hl]:"Custom"};function h2(i,e){let t=l2[e];return t===void 0?(bt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fc=new oe;function u2(){Nt.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),e=Fc.y.toFixed(4),t=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function d2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Co(i){return i!==""}function wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m2=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(m2,v2)}var g2=new Map;function v2(i,e){let t=It[e];if(t===void 0){let n=g2.get(e);if(n!==void 0)t=It[n],bt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xh(t)}var x2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(x2,y2)}function y2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _2={[yo]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function b2(i){return _2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M2={[ms]:"ENVMAP_TYPE_CUBE",[ks]:"ENVMAP_TYPE_CUBE",[_o]:"ENVMAP_TYPE_CUBE_UV"};function w2(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":M2[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var S2={[ks]:"ENVMAP_MODE_REFRACTION"};function T2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A2={[kl]:"ENVMAP_BLENDING_MULTIPLY",[Bu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function E2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A2[i.combine]||"ENVMAP_BLENDING_NONE"}function C2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function P2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=b2(t),c=w2(t),h=T2(t),d=E2(t),u=C2(t),f=f2(t),p=d2(r),g=s.createProgram(),m,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),x.length>0&&(x+=`
`)):(m=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),x=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?It.tonemapping_pars_fragment:"",t.toneMapping!==vi?h2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,c2("linearToOutputTexel",t.outputColorSpace),u2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=xh(o),o=wf(o,t),o=Sf(o,t),a=xh(a),a=wf(a,t),a=Sf(a,t),o=Tf(o),a=Tf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=_+m+o,E=_+x+a,A=_f(s,s.VERTEX_SHADER,S),M=_f(s,s.FRAGMENT_SHADER,E);s.attachShader(g,A),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(b){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(M)||"",U=C.trim(),V=D.trim(),R=L.trim(),z=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,M);else{let Z=Mf(s,A,"vertex"),se=Mf(s,M,"fragment");_t("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+Z+`
`+se)}else U!==""?bt("WebGLProgram: Program Info Log:",U):(V===""||R==="")&&(B=!1);B&&(b.diagnostics={runnable:z,programLog:U,vertexShader:{log:V,prefix:m},fragmentShader:{log:R,prefix:x}})}s.deleteShader(A),s.deleteShader(M),v=new Pr(s,g),y=p2(s,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,s2)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=M,this}var R2=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _h(e),t.set(e,n)),n}},_h=class{constructor(e){this.id=R2++,this.code=e,this.usedTimes=0}};function I2(i,e,t,n,s,r){let o=new eo,a=new yh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,y,P,b,C){let D=b.fog,L=C.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,R=e.get(v.envMap||U,V),z=R&&R.mapping===_o?R.image.height:null,B=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&bt("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,se=Z!==void 0?Z.length:0,he=0;L.morphAttributes.position!==void 0&&(he=1),L.morphAttributes.normal!==void 0&&(he=2),L.morphAttributes.color!==void 0&&(he=3);let fe,_e,Ie,Y;if(B){let Fe=Di[B];fe=Fe.vertexShader,_e=Fe.fragmentShader}else fe=v.vertexShader,_e=v.fragmentShader,a.update(v),Ie=a.getVertexShaderID(v),Y=a.getFragmentShaderID(v);let ie=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),we=C.isInstancedMesh===!0,be=C.isBatchedMesh===!0,$=!!v.map,ue=!!v.matcap,X=!!R,O=!!v.aoMap,H=!!v.lightMap,j=!!v.bumpMap,Q=!!v.normalMap,N=!!v.displacementMap,ee=!!v.emissiveMap,J=!!v.metalnessMap,ae=!!v.roughnessMap,te=v.anisotropy>0,I=v.clearcoat>0,T=v.dispersion>0,q=v.iridescence>0,re=v.sheen>0,Me=v.transmission>0,F=te&&!!v.anisotropyMap,K=I&&!!v.clearcoatMap,le=I&&!!v.clearcoatNormalMap,Re=I&&!!v.clearcoatRoughnessMap,xe=q&&!!v.iridescenceMap,ce=q&&!!v.iridescenceThicknessMap,Ee=re&&!!v.sheenColorMap,We=re&&!!v.sheenRoughnessMap,Ze=!!v.specularMap,qe=!!v.specularColorMap,ot=!!v.specularIntensityMap,Te=Me&&!!v.transmissionMap,je=Me&&!!v.thicknessMap,$e=!!v.gradientMap,nt=!!v.alphaMap,Ye=v.alphaTest>0,He=!!v.alphaHash,k=!!v.extensions,me=vi;v.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(me=i.toneMapping);let ge={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:fe,fragmentShader:_e,defines:v.defines,customVertexShaderID:Ie,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:be,batchingColor:be&&C._colorsTexture!==null,instancing:we,instancingColor:we&&C.instanceColor!==null,instancingMorph:we&&C.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ls,alphaToCoverage:!!v.alphaToCoverage,map:$,matcap:ue,envMap:X,envMapMode:X&&R.mapping,envMapCubeUVHeight:z,aoMap:O,lightMap:H,bumpMap:j,normalMap:Q,displacementMap:N,emissiveMap:ee,normalMapObjectSpace:Q&&v.normalMapType===Wu,normalMapTangentSpace:Q&&v.normalMapType===Hu,metalnessMap:J,roughnessMap:ae,anisotropy:te,anisotropyMap:F,clearcoat:I,clearcoatMap:K,clearcoatNormalMap:le,clearcoatRoughnessMap:Re,dispersion:T,iridescence:q,iridescenceMap:xe,iridescenceThicknessMap:ce,sheen:re,sheenColorMap:Ee,sheenRoughnessMap:We,specularMap:Ze,specularColorMap:qe,specularIntensityMap:ot,transmission:Me,transmissionMap:Te,thicknessMap:je,gradientMap:$e,opaque:v.transparent===!1&&v.blending===Is&&v.alphaToCoverage===!1,alphaMap:nt,alphaTest:Ye,alphaHash:He,combine:v.combine,mapUv:$&&p(v.map.channel),aoMapUv:O&&p(v.aoMap.channel),lightMapUv:H&&p(v.lightMap.channel),bumpMapUv:j&&p(v.bumpMap.channel),normalMapUv:Q&&p(v.normalMap.channel),displacementMapUv:N&&p(v.displacementMap.channel),emissiveMapUv:ee&&p(v.emissiveMap.channel),metalnessMapUv:J&&p(v.metalnessMap.channel),roughnessMapUv:ae&&p(v.roughnessMap.channel),anisotropyMapUv:F&&p(v.anisotropyMap.channel),clearcoatMapUv:K&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:le&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:We&&p(v.sheenRoughnessMap.channel),specularMapUv:Ze&&p(v.specularMap.channel),specularColorMapUv:qe&&p(v.specularColorMap.channel),specularIntensityMapUv:ot&&p(v.specularIntensityMap.channel),transmissionMapUv:Te&&p(v.transmissionMap.channel),thicknessMapUv:je&&p(v.thicknessMap.channel),alphaMapUv:nt&&p(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Q||te),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&($||nt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Q===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:he,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:$&&v.map.isVideoTexture===!0&&Nt.getTransfer(v.map.colorSpace)===Gt,decodeVideoTextureEmissive:ee&&v.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(v.emissiveMap.colorSpace)===Gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pt,flipSided:v.side===ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:k&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&v.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function m(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)y.push(P),y.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(x(y,v),_(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function x(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function _(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function S(v){let y=f[v.type],P;if(y){let b=Di[y];P=af.clone(b.uniforms)}else P=v.uniforms;return P}function E(v,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new P2(i,y,v,s),c.push(P),h.set(y,P)),P}function A(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:E,releaseProgram:A,releaseShaderCache:M,programs:c,dispose:w}}function D2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,g,m,x){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:x},i[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=o(u),_.groupOrder=g,_.renderOrder=u.renderOrder,_.z=m,_.group=x),e++,_}function l(u,f,p,g,m,x){let _=a(u,f,p,g,m,x);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(u,f,p,g,m,x){let _=a(u,f,p,g,m,x);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||L2),n.length>1&&n.sort(f||Ef),s.length>1&&s.sort(f||Ef)}function d(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function F2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Cf,i.set(n,[o])):s>=r.length?(o=new Cf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function N2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new oe,color:new wt};break;case"SpotLight":t={position:new oe,direction:new oe,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return i[e.id]=t,t}}}function z2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U2=0;function k2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function B2(i){let e=new N2,t=z2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new oe);let s=new oe,r=new Mt,o=new Mt;function a(c){let h=0,d=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,p=0,g=0,m=0,x=0,_=0,S=0,E=0,A=0,M=0,w=0;c.sort(k2);for(let y=0,P=c.length;y<P;y++){let b=c[y],C=b.color,D=b.intensity,L=b.distance,U=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Bs?U=b.shadow.map.texture:U=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=C.r*D,d+=C.g*D,u+=C.b*D;else if(b.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(b.sh.coefficients[V],D);w++}else if(b.isDirectionalLight){let V=e.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let R=b.shadow,z=t.get(b);z.shadowIntensity=R.intensity,z.shadowBias=R.bias,z.shadowNormalBias=R.normalBias,z.shadowRadius=R.radius,z.shadowMapSize=R.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=b.shadow.matrix,_++}n.directional[f]=V,f++}else if(b.isSpotLight){let V=e.get(b);V.position.setFromMatrixPosition(b.matrixWorld),V.color.copy(C).multiplyScalar(D),V.distance=L,V.coneCos=Math.cos(b.angle),V.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),V.decay=b.decay,n.spot[g]=V;let R=b.shadow;if(b.map&&(n.spotLightMap[A]=b.map,A++,R.updateMatrices(b),b.castShadow&&M++),n.spotLightMatrix[g]=R.matrix,b.castShadow){let z=t.get(b);z.shadowIntensity=R.intensity,z.shadowBias=R.bias,z.shadowNormalBias=R.normalBias,z.shadowRadius=R.radius,z.shadowMapSize=R.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=U,E++}g++}else if(b.isRectAreaLight){let V=e.get(b);V.color.copy(C).multiplyScalar(D),V.halfWidth.set(b.width*.5,0,0),V.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=V,m++}else if(b.isPointLight){let V=e.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),V.distance=b.distance,V.decay=b.decay,b.castShadow){let R=b.shadow,z=t.get(b);z.shadowIntensity=R.intensity,z.shadowBias=R.bias,z.shadowNormalBias=R.normalBias,z.shadowRadius=R.radius,z.shadowMapSize=R.mapSize,z.shadowCameraNear=R.camera.near,z.shadowCameraFar=R.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=b.shadow.matrix,S++}n.point[p]=V,p++}else if(b.isHemisphereLight){let V=e.get(b);V.skyColor.copy(b.color).multiplyScalar(D),V.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[x]=V,x++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let v=n.hash;(v.directionalLength!==f||v.pointLength!==p||v.spotLength!==g||v.rectAreaLength!==m||v.hemiLength!==x||v.numDirectionalShadows!==_||v.numPointShadows!==S||v.numSpotShadows!==E||v.numSpotMaps!==A||v.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=x,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=E+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,v.directionalLength=f,v.pointLength=p,v.spotLength=g,v.rectAreaLength=m,v.hemiLength=x,v.numDirectionalShadows=_,v.numPointShadows=S,v.numSpotShadows=E,v.numSpotMaps=A,v.numLightProbes=w,n.version=U2++)}function l(c,h){let d=0,u=0,f=0,p=0,g=0,m=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let S=c[x];if(S.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(S.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let E=n.rectArea[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Pf(i){let e=new B2(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function O2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pf(i),e.set(s,[a])):r>=o.length?(a=new Pf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var V2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G2=`uniform sampler2D shadow_pass;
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
}`,H2=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],W2=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],Rf=new Mt,Eo=new oe,dh=new oe;function q2(i,e,t){let n=new so,s=new tt,r=new tt,o=new Ft,a=new Ra,l=new Ia,c={},h=t.maxTextureSize,d={[Hi]:ln,[ln]:Hi,[pt]:pt},u=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:V2,fragmentShader:G2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ct(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let x=this.type;this.render=function(M,w,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===_u&&(bt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=yo);let y=i.getRenderTarget(),P=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Pi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=x!==this.type;D&&w.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=M.length;L<U;L++){let V=M[L],R=V.shadow;if(R===void 0){bt("WebGLShadowMap:",V,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let z=R.getFrameExtents();s.multiply(z),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,R.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=B,R.map===null||D===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Tr){if(V.isPointLight){bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new $t(s.x,s.y,{format:Bs,type:Ri,minFilter:Et,magFilter:Et,generateMipmaps:!1}),R.map.texture.name=V.name+".shadowMap",R.map.depthTexture=new Gn(s.x,s.y,Wn),R.map.depthTexture.name=V.name+".shadowMapDepth",R.map.depthTexture.format=Ei,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=dn,R.map.depthTexture.magFilter=dn}else V.isPointLight?(R.map=new zc(s.x),R.map.depthTexture=new Sa(s.x,Rn)):(R.map=new $t(s.x,s.y),R.map.depthTexture=new Gn(s.x,s.y,Rn)),R.map.depthTexture.name=V.name+".shadowMap",R.map.depthTexture.format=Ei,this.type===yo?(R.map.depthTexture.compareFunction=B?Dc:Ic,R.map.depthTexture.minFilter=Et,R.map.depthTexture.magFilter=Et):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=dn,R.map.depthTexture.magFilter=dn);R.camera.updateProjectionMatrix()}let Z=R.map.isWebGLCubeRenderTarget?6:1;for(let se=0;se<Z;se++){if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,se),i.clear();else{se===0&&(i.setRenderTarget(R.map),i.clear());let he=R.getViewport(se);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),C.viewport(o)}if(V.isPointLight){let he=R.camera,fe=R.matrix,_e=V.distance||he.far;_e!==he.far&&(he.far=_e,he.updateProjectionMatrix()),Eo.setFromMatrixPosition(V.matrixWorld),he.position.copy(Eo),dh.copy(he.position),dh.add(H2[se]),he.up.copy(W2[se]),he.lookAt(dh),he.updateMatrixWorld(),fe.makeTranslation(-Eo.x,-Eo.y,-Eo.z),Rf.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Rf,he.coordinateSystem,he.reversedDepth)}else R.updateMatrices(V);n=R.getFrustum(),E(w,v,R.camera,V,this.type)}R.isPointLightShadow!==!0&&this.type===Tr&&_(R,v),R.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(y,P,b)};function _(M,w){let v=e.update(g);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new $t(s.x,s.y,{format:Bs,type:Ri})),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,v,u,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,v,f,g,null)}function S(M,w,v,y){let P=null,b=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(b!==void 0)P=b;else if(P=v.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let C=P.uuid,D=w.uuid,L=c[C];L===void 0&&(L={},c[C]=L);let U=L[D];U===void 0&&(U=P.clone(),L[D]=U,w.addEventListener("dispose",A)),P=U}if(P.visible=w.visible,P.wireframe=w.wireframe,y===Tr?P.side=w.shadowSide!==null?w.shadowSide:w.side:P.side=w.shadowSide!==null?w.shadowSide:d[w.side],P.alphaMap=w.alphaMap,P.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,P.map=w.map,P.clipShadows=w.clipShadows,P.clippingPlanes=w.clippingPlanes,P.clipIntersection=w.clipIntersection,P.displacementMap=w.displacementMap,P.displacementScale=w.displacementScale,P.displacementBias=w.displacementBias,P.wireframeLinewidth=w.wireframeLinewidth,P.linewidth=w.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let C=i.properties.get(P);C.light=v}return P}function E(M,w,v,y,P){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Tr)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let D=e.update(M),L=M.material;if(Array.isArray(L)){let U=D.groups;for(let V=0,R=U.length;V<R;V++){let z=U[V],B=L[z.materialIndex];if(B&&B.visible){let Z=S(M,B,y,P);M.onBeforeShadow(i,M,w,v,D,Z,z),i.renderBufferDirect(v,null,D,Z,M,z),M.onAfterShadow(i,M,w,v,D,Z,z)}}}else if(L.visible){let U=S(M,L,y,P);M.onBeforeShadow(i,M,w,v,D,U,null),i.renderBufferDirect(v,null,D,U,M,null),M.onAfterShadow(i,M,w,v,D,U,null)}}let C=M.children;for(let D=0,L=C.length;D<L;D++)E(C[D],w,v,y,P)}function A(M){M.target.removeEventListener("dispose",A);for(let v in c){let y=c[v],P=M.target.uuid;P in y&&(y[P].dispose(),delete y[P])}}}function X2(i,e){function t(){let Te=!1,je=new Ft,$e=null,nt=new Ft(0,0,0,0);return{setMask:function(Ye){$e!==Ye&&!Te&&(i.colorMask(Ye,Ye,Ye,Ye),$e=Ye)},setLocked:function(Ye){Te=Ye},setClear:function(Ye,He,k,me,ge){ge===!0&&(Ye*=me,He*=me,k*=me),je.set(Ye,He,k,me),nt.equals(je)===!1&&(i.clearColor(Ye,He,k,me),nt.copy(je))},reset:function(){Te=!1,$e=null,nt.set(-1,0,0,0)}}}function n(){let Te=!1,je=!1,$e=null,nt=null,Ye=null;return{setReversed:function(He){if(je!==He){let k=e.get("EXT_clip_control");He?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),je=He;let me=Ye;Ye=null,this.setClear(me)}},getReversed:function(){return je},setTest:function(He){He?ie(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(He){$e!==He&&!Te&&(i.depthMask(He),$e=He)},setFunc:function(He){if(je&&(He=ef[He]),nt!==He){switch(He){case fa:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=He}},setLocked:function(He){Te=He},setClear:function(He){Ye!==He&&(Ye=He,je&&(He=1-He),i.clearDepth(He))},reset:function(){Te=!1,$e=null,nt=null,Ye=null,je=!1}}}function s(){let Te=!1,je=null,$e=null,nt=null,Ye=null,He=null,k=null,me=null,ge=null;return{setTest:function(Fe){Te||(Fe?ie(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Fe){je!==Fe&&!Te&&(i.stencilMask(Fe),je=Fe)},setFunc:function(Fe,Be,Se){($e!==Fe||nt!==Be||Ye!==Se)&&(i.stencilFunc(Fe,Be,Se),$e=Fe,nt=Be,Ye=Se)},setOp:function(Fe,Be,Se){(He!==Fe||k!==Be||me!==Se)&&(i.stencilOp(Fe,Be,Se),He=Fe,k=Be,me=Se)},setLocked:function(Fe){Te=Fe},setClear:function(Fe){ge!==Fe&&(i.clearStencil(Fe),ge=Fe)},reset:function(){Te=!1,je=null,$e=null,nt=null,Ye=null,He=null,k=null,me=null,ge=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,g=!1,m=null,x=null,_=null,S=null,E=null,A=null,M=null,w=new wt(0,0,0),v=0,y=!1,P=null,b=null,C=null,D=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,R=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=R>=1):z.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=R>=2);let B=null,Z={},se=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),fe=new Ft().fromArray(se),_e=new Ft().fromArray(he);function Ie(Te,je,$e,nt){let Ye=new Uint8Array(4),He=i.createTexture();i.bindTexture(Te,He),i.texParameteri(Te,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Te,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let k=0;k<$e;k++)Te===i.TEXTURE_3D||Te===i.TEXTURE_2D_ARRAY?i.texImage3D(je,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,Ye):i.texImage2D(je+k,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ye);return He}let Y={};Y[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Ds),j(!1),Q(Nl),ie(i.CULL_FACE),O(Pi);function ie(Te){h[Te]!==!0&&(i.enable(Te),h[Te]=!0)}function pe(Te){h[Te]!==!1&&(i.disable(Te),h[Te]=!1)}function we(Te,je){return d[Te]!==je?(i.bindFramebuffer(Te,je),d[Te]=je,Te===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=je),Te===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=je),!0):!1}function be(Te,je){let $e=f,nt=!1;if(Te){$e=u.get(je),$e===void 0&&($e=[],u.set(je,$e));let Ye=Te.textures;if($e.length!==Ye.length||$e[0]!==i.COLOR_ATTACHMENT0){for(let He=0,k=Ye.length;He<k;He++)$e[He]=i.COLOR_ATTACHMENT0+He;$e.length=Ye.length,nt=!0}}else $e[0]!==i.BACK&&($e[0]=i.BACK,nt=!0);nt&&i.drawBuffers($e)}function $(Te){return p!==Te?(i.useProgram(Te),p=Te,!0):!1}let ue={[hs]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};ue[Su]=i.MIN,ue[Tu]=i.MAX;let X={[Au]:i.ZERO,[Eu]:i.ONE,[Cu]:i.SRC_COLOR,[ha]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Du]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Pu]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function O(Te,je,$e,nt,Ye,He,k,me,ge,Fe){if(Te===Pi){g===!0&&(pe(i.BLEND),g=!1);return}if(g===!1&&(ie(i.BLEND),g=!0),Te!==bu){if(Te!==m||Fe!==y){if((x!==hs||E!==hs)&&(i.blendEquation(i.FUNC_ADD),x=hs,E=hs),Fe)switch(Te){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",Te);break}else switch(Te){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",Te);break}_=null,S=null,A=null,M=null,w.set(0,0,0),v=0,m=Te,y=Fe}return}Ye=Ye||je,He=He||$e,k=k||nt,(je!==x||Ye!==E)&&(i.blendEquationSeparate(ue[je],ue[Ye]),x=je,E=Ye),($e!==_||nt!==S||He!==A||k!==M)&&(i.blendFuncSeparate(X[$e],X[nt],X[He],X[k]),_=$e,S=nt,A=He,M=k),(me.equals(w)===!1||ge!==v)&&(i.blendColor(me.r,me.g,me.b,ge),w.copy(me),v=ge),m=Te,y=!1}function H(Te,je){Te.side===pt?pe(i.CULL_FACE):ie(i.CULL_FACE);let $e=Te.side===ln;je&&($e=!$e),j($e),Te.blending===Is&&Te.transparent===!1?O(Pi):O(Te.blending,Te.blendEquation,Te.blendSrc,Te.blendDst,Te.blendEquationAlpha,Te.blendSrcAlpha,Te.blendDstAlpha,Te.blendColor,Te.blendAlpha,Te.premultipliedAlpha),o.setFunc(Te.depthFunc),o.setTest(Te.depthTest),o.setMask(Te.depthWrite),r.setMask(Te.colorWrite);let nt=Te.stencilWrite;a.setTest(nt),nt&&(a.setMask(Te.stencilWriteMask),a.setFunc(Te.stencilFunc,Te.stencilRef,Te.stencilFuncMask),a.setOp(Te.stencilFail,Te.stencilZFail,Te.stencilZPass)),ee(Te.polygonOffset,Te.polygonOffsetFactor,Te.polygonOffsetUnits),Te.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(Te){P!==Te&&(Te?i.frontFace(i.CW):i.frontFace(i.CCW),P=Te)}function Q(Te){Te!==xu?(ie(i.CULL_FACE),Te!==b&&(Te===Nl?i.cullFace(i.BACK):Te===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),b=Te}function N(Te){Te!==C&&(V&&i.lineWidth(Te),C=Te)}function ee(Te,je,$e){Te?(ie(i.POLYGON_OFFSET_FILL),(D!==je||L!==$e)&&(D=je,L=$e,o.getReversed()&&(je=-je),i.polygonOffset(je,$e))):pe(i.POLYGON_OFFSET_FILL)}function J(Te){Te?ie(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function ae(Te){Te===void 0&&(Te=i.TEXTURE0+U-1),B!==Te&&(i.activeTexture(Te),B=Te)}function te(Te,je,$e){$e===void 0&&(B===null?$e=i.TEXTURE0+U-1:$e=B);let nt=Z[$e];nt===void 0&&(nt={type:void 0,texture:void 0},Z[$e]=nt),(nt.type!==Te||nt.texture!==je)&&(B!==$e&&(i.activeTexture($e),B=$e),i.bindTexture(Te,je||Y[Te]),nt.type=Te,nt.texture=je)}function I(){let Te=Z[B];Te!==void 0&&Te.type!==void 0&&(i.bindTexture(Te.type,null),Te.type=void 0,Te.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function re(){try{i.texSubImage2D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function Me(){try{i.texSubImage3D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function le(){try{i.texStorage2D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function Re(){try{i.texStorage3D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function xe(){try{i.texImage2D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function ce(){try{i.texImage3D(...arguments)}catch(Te){_t("WebGLState:",Te)}}function Ee(Te){fe.equals(Te)===!1&&(i.scissor(Te.x,Te.y,Te.z,Te.w),fe.copy(Te))}function We(Te){_e.equals(Te)===!1&&(i.viewport(Te.x,Te.y,Te.z,Te.w),_e.copy(Te))}function Ze(Te,je){let $e=c.get(je);$e===void 0&&($e=new WeakMap,c.set(je,$e));let nt=$e.get(Te);nt===void 0&&(nt=i.getUniformBlockIndex(je,Te.name),$e.set(Te,nt))}function qe(Te,je){let nt=c.get(je).get(Te);l.get(je)!==nt&&(i.uniformBlockBinding(je,nt,Te.__bindingPointIndex),l.set(je,nt))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,Z={},d={},u=new WeakMap,f=[],p=null,g=!1,m=null,x=null,_=null,S=null,E=null,A=null,M=null,w=new wt(0,0,0),v=0,y=!1,P=null,b=null,C=null,D=null,L=null,fe.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:pe,bindFramebuffer:we,drawBuffers:be,useProgram:$,setBlending:O,setMaterial:H,setFlipSided:j,setCullFace:Q,setLineWidth:N,setPolygonOffset:ee,setScissorTest:J,activeTexture:ae,bindTexture:te,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:q,texImage2D:xe,texImage3D:ce,updateUBOMapping:Ze,uniformBlockBinding:qe,texStorage2D:le,texStorage3D:Re,texSubImage2D:re,texSubImage3D:Me,compressedTexSubImage2D:F,compressedTexSubImage3D:K,scissor:Ee,viewport:We,reset:ot}}function Y2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,T){return f?new OffscreenCanvas(I,T):dr("canvas")}function g(I,T,q){let re=1,Me=te(I);if((Me.width>q||Me.height>q)&&(re=q/Math.max(Me.width,Me.height)),re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let F=Math.floor(re*Me.width),K=Math.floor(re*Me.height);d===void 0&&(d=p(F,K));let le=T?p(F,K):d;return le.width=F,le.height=K,le.getContext("2d").drawImage(I,0,0,F,K),bt("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+F+"x"+K+")."),le}else return"data"in I&&bt("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),I;return I}function m(I){return I.generateMipmaps}function x(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,q,re,Me=!1){if(I!==null){if(i[I]!==void 0)return i[I];bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let F=T;if(T===i.RED&&(q===i.FLOAT&&(F=i.R32F),q===i.HALF_FLOAT&&(F=i.R16F),q===i.UNSIGNED_BYTE&&(F=i.R8)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(F=i.R8UI),q===i.UNSIGNED_SHORT&&(F=i.R16UI),q===i.UNSIGNED_INT&&(F=i.R32UI),q===i.BYTE&&(F=i.R8I),q===i.SHORT&&(F=i.R16I),q===i.INT&&(F=i.R32I)),T===i.RG&&(q===i.FLOAT&&(F=i.RG32F),q===i.HALF_FLOAT&&(F=i.RG16F),q===i.UNSIGNED_BYTE&&(F=i.RG8)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(F=i.RG8UI),q===i.UNSIGNED_SHORT&&(F=i.RG16UI),q===i.UNSIGNED_INT&&(F=i.RG32UI),q===i.BYTE&&(F=i.RG8I),q===i.SHORT&&(F=i.RG16I),q===i.INT&&(F=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(F=i.RGB8UI),q===i.UNSIGNED_SHORT&&(F=i.RGB16UI),q===i.UNSIGNED_INT&&(F=i.RGB32UI),q===i.BYTE&&(F=i.RGB8I),q===i.SHORT&&(F=i.RGB16I),q===i.INT&&(F=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),q===i.UNSIGNED_INT&&(F=i.RGBA32UI),q===i.BYTE&&(F=i.RGBA8I),q===i.SHORT&&(F=i.RGBA16I),q===i.INT&&(F=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),T===i.RGBA){let K=Me?Jr:Nt.getTransfer(re);q===i.FLOAT&&(F=i.RGBA32F),q===i.HALF_FLOAT&&(F=i.RGBA16F),q===i.UNSIGNED_BYTE&&(F=K===Gt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function E(I,T){let q;return I?T===null||T===Rn||T===Er?q=i.DEPTH24_STENCIL8:T===Wn?q=i.DEPTH32F_STENCIL8:T===Ar&&(q=i.DEPTH24_STENCIL8,bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Rn||T===Er?q=i.DEPTH_COMPONENT24:T===Wn?q=i.DEPTH_COMPONENT32F:T===Ar&&(q=i.DEPTH_COMPONENT16),q}function A(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==dn&&I.minFilter!==Et?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function M(I){let T=I.target;T.removeEventListener("dispose",M),v(T),T.isVideoTexture&&h.delete(T)}function w(I){let T=I.target;T.removeEventListener("dispose",w),P(T)}function v(I){let T=n.get(I);if(T.__webglInit===void 0)return;let q=I.source,re=u.get(q);if(re){let Me=re[T.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&y(I),Object.keys(re).length===0&&u.delete(q)}n.remove(I)}function y(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let q=I.source,re=u.get(q);delete re[T.__cacheKey],o.memory.textures--}function P(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let Me=0;Me<T.__webglFramebuffer[re].length;Me++)i.deleteFramebuffer(T.__webglFramebuffer[re][Me]);else i.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)i.deleteFramebuffer(T.__webglFramebuffer[re]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=I.textures;for(let re=0,Me=q.length;re<Me;re++){let F=n.get(q[re]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(q[re])}n.remove(I)}let b=0;function C(){b=0}function D(){let I=b;return I>=s.maxTextures&&bt("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function L(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function U(I,T){let q=n.get(I);if(I.isVideoTexture&&J(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let re=I.image;if(re===null)bt("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,I,T);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function V(I,T){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){Y(q,I,T);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function R(I,T){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){Y(q,I,T);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function z(I,T){let q=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&q.__version!==I.version){ie(q,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let B={[gn]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},Z={[dn]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[Et]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},se={[qu]:i.NEVER,[Ju]:i.ALWAYS,[Xu]:i.LESS,[Ic]:i.LEQUAL,[Yu]:i.EQUAL,[Dc]:i.GEQUAL,[ju]:i.GREATER,[Zu]:i.NOTEQUAL};function he(I,T){if(T.type===Wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Et||T.magFilter===Xa||T.magFilter===bo||T.magFilter===cn||T.minFilter===Et||T.minFilter===Xa||T.minFilter===bo||T.minFilter===cn)&&bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,B[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,B[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,B[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Z[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dn||T.minFilter!==bo&&T.minFilter!==cn||T.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function fe(I,T){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",M));let re=T.source,Me=u.get(re);Me===void 0&&(Me={},u.set(re,Me));let F=L(T);if(F!==I.__cacheKey){Me[F]===void 0&&(Me[F]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),Me[F].usedTimes++;let K=Me[I.__cacheKey];K!==void 0&&(Me[I.__cacheKey].usedTimes--,K.usedTimes===0&&y(T)),I.__cacheKey=F,I.__webglTexture=Me[F].texture}return q}function _e(I,T,q){return Math.floor(Math.floor(I/q)/T)}function Ie(I,T,q,re){let F=I.updateRanges;if(F.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,re,T.data);else{F.sort((ce,Ee)=>ce.start-Ee.start);let K=0;for(let ce=1;ce<F.length;ce++){let Ee=F[K],We=F[ce],Ze=Ee.start+Ee.count,qe=_e(We.start,T.width,4),ot=_e(Ee.start,T.width,4);We.start<=Ze+1&&qe===ot&&_e(We.start+We.count-1,T.width,4)===qe?Ee.count=Math.max(Ee.count,We.start+We.count-Ee.start):(++K,F[K]=We)}F.length=K+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),xe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ce=0,Ee=F.length;ce<Ee;ce++){let We=F[ce],Ze=Math.floor(We.start/4),qe=Math.ceil(We.count/4),ot=Ze%T.width,Te=Math.floor(Ze/T.width),je=qe,$e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,ot,Te,je,$e,q,re,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Y(I,T,q){let re=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=i.TEXTURE_3D);let Me=fe(I,T),F=T.source;t.bindTexture(re,I.__webglTexture,i.TEXTURE0+q);let K=n.get(F);if(F.version!==K.__version||Me===!0){t.activeTexture(i.TEXTURE0+q);let le=Nt.getPrimaries(Nt.workingColorSpace),Re=T.colorSpace===ji?null:Nt.getPrimaries(T.colorSpace),xe=T.colorSpace===ji||le===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ce=g(T.image,!1,s.maxTextureSize);ce=ae(T,ce);let Ee=r.convert(T.format,T.colorSpace),We=r.convert(T.type),Ze=S(T.internalFormat,Ee,We,T.colorSpace,T.isVideoTexture);he(re,T);let qe,ot=T.mipmaps,Te=T.isVideoTexture!==!0,je=K.__version===void 0||Me===!0,$e=F.dataReady,nt=A(T,ce);if(T.isDepthTexture)Ze=E(T.format===gs,T.type),je&&(Te?t.texStorage2D(i.TEXTURE_2D,1,Ze,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ze,ce.width,ce.height,0,Ee,We,null));else if(T.isDataTexture)if(ot.length>0){Te&&je&&t.texStorage2D(i.TEXTURE_2D,nt,Ze,ot[0].width,ot[0].height);for(let Ye=0,He=ot.length;Ye<He;Ye++)qe=ot[Ye],Te?$e&&t.texSubImage2D(i.TEXTURE_2D,Ye,0,0,qe.width,qe.height,Ee,We,qe.data):t.texImage2D(i.TEXTURE_2D,Ye,Ze,qe.width,qe.height,0,Ee,We,qe.data);T.generateMipmaps=!1}else Te?(je&&t.texStorage2D(i.TEXTURE_2D,nt,Ze,ce.width,ce.height),$e&&Ie(T,ce,Ee,We)):t.texImage2D(i.TEXTURE_2D,0,Ze,ce.width,ce.height,0,Ee,We,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Ze,ot[0].width,ot[0].height,ce.depth);for(let Ye=0,He=ot.length;Ye<He;Ye++)if(qe=ot[Ye],T.format!==un)if(Ee!==null)if(Te){if($e)if(T.layerUpdates.size>0){let k=ah(qe.width,qe.height,T.format,T.type);for(let me of T.layerUpdates){let ge=qe.data.subarray(me*k/qe.data.BYTES_PER_ELEMENT,(me+1)*k/qe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ye,0,0,me,qe.width,qe.height,1,Ee,ge)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ye,0,0,0,qe.width,qe.height,ce.depth,Ee,qe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ye,Ze,qe.width,qe.height,ce.depth,0,qe.data,0,0);else bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ye,0,0,0,qe.width,qe.height,ce.depth,Ee,We,qe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ye,Ze,qe.width,qe.height,ce.depth,0,Ee,We,qe.data)}else{Te&&je&&t.texStorage2D(i.TEXTURE_2D,nt,Ze,ot[0].width,ot[0].height);for(let Ye=0,He=ot.length;Ye<He;Ye++)qe=ot[Ye],T.format!==un?Ee!==null?Te?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ye,0,0,qe.width,qe.height,Ee,qe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ye,Ze,qe.width,qe.height,0,qe.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?$e&&t.texSubImage2D(i.TEXTURE_2D,Ye,0,0,qe.width,qe.height,Ee,We,qe.data):t.texImage2D(i.TEXTURE_2D,Ye,Ze,qe.width,qe.height,0,Ee,We,qe.data)}else if(T.isDataArrayTexture)if(Te){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Ze,ce.width,ce.height,ce.depth),$e)if(T.layerUpdates.size>0){let Ye=ah(ce.width,ce.height,T.format,T.type);for(let He of T.layerUpdates){let k=ce.data.subarray(He*Ye/ce.data.BYTES_PER_ELEMENT,(He+1)*Ye/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ce.width,ce.height,1,Ee,We,k)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ee,We,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ze,ce.width,ce.height,ce.depth,0,Ee,We,ce.data);else if(T.isData3DTexture)Te?(je&&t.texStorage3D(i.TEXTURE_3D,nt,Ze,ce.width,ce.height,ce.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ee,We,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ze,ce.width,ce.height,ce.depth,0,Ee,We,ce.data);else if(T.isFramebufferTexture){if(je)if(Te)t.texStorage2D(i.TEXTURE_2D,nt,Ze,ce.width,ce.height);else{let Ye=ce.width,He=ce.height;for(let k=0;k<nt;k++)t.texImage2D(i.TEXTURE_2D,k,Ze,Ye,He,0,Ee,We,null),Ye>>=1,He>>=1}}else if(ot.length>0){if(Te&&je){let Ye=te(ot[0]);t.texStorage2D(i.TEXTURE_2D,nt,Ze,Ye.width,Ye.height)}for(let Ye=0,He=ot.length;Ye<He;Ye++)qe=ot[Ye],Te?$e&&t.texSubImage2D(i.TEXTURE_2D,Ye,0,0,Ee,We,qe):t.texImage2D(i.TEXTURE_2D,Ye,Ze,Ee,We,qe);T.generateMipmaps=!1}else if(Te){if(je){let Ye=te(ce);t.texStorage2D(i.TEXTURE_2D,nt,Ze,Ye.width,Ye.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,We,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ze,Ee,We,ce);m(T)&&x(re),K.__version=F.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ie(I,T,q){if(T.image.length!==6)return;let re=fe(I,T),Me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let F=n.get(Me);if(Me.version!==F.__version||re===!0){t.activeTexture(i.TEXTURE0+q);let K=Nt.getPrimaries(Nt.workingColorSpace),le=T.colorSpace===ji?null:Nt.getPrimaries(T.colorSpace),Re=T.colorSpace===ji||K===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let xe=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,Ee=[];for(let He=0;He<6;He++)!xe&&!ce?Ee[He]=g(T.image[He],!0,s.maxCubemapSize):Ee[He]=ce?T.image[He].image:T.image[He],Ee[He]=ae(T,Ee[He]);let We=Ee[0],Ze=r.convert(T.format,T.colorSpace),qe=r.convert(T.type),ot=S(T.internalFormat,Ze,qe,T.colorSpace),Te=T.isVideoTexture!==!0,je=F.__version===void 0||re===!0,$e=Me.dataReady,nt=A(T,We);he(i.TEXTURE_CUBE_MAP,T);let Ye;if(xe){Te&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,ot,We.width,We.height);for(let He=0;He<6;He++){Ye=Ee[He].mipmaps;for(let k=0;k<Ye.length;k++){let me=Ye[k];T.format!==un?Ze!==null?Te?$e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,k,0,0,me.width,me.height,Ze,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,k,ot,me.width,me.height,0,me.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,k,0,0,me.width,me.height,Ze,qe,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,k,ot,me.width,me.height,0,Ze,qe,me.data)}}}else{if(Ye=T.mipmaps,Te&&je){Ye.length>0&&nt++;let He=te(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,ot,He.width,He.height)}for(let He=0;He<6;He++)if(ce){Te?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Ee[He].width,Ee[He].height,Ze,qe,Ee[He].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,ot,Ee[He].width,Ee[He].height,0,Ze,qe,Ee[He].data);for(let k=0;k<Ye.length;k++){let ge=Ye[k].image[He].image;Te?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,k+1,0,0,ge.width,ge.height,Ze,qe,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,k+1,ot,ge.width,ge.height,0,Ze,qe,ge.data)}}else{Te?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Ze,qe,Ee[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,ot,Ze,qe,Ee[He]);for(let k=0;k<Ye.length;k++){let me=Ye[k];Te?$e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,k+1,0,0,Ze,qe,me.image[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,k+1,ot,Ze,qe,me.image[He])}}}m(T)&&x(i.TEXTURE_CUBE_MAP),F.__version=Me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function pe(I,T,q,re,Me,F){let K=r.convert(q.format,q.colorSpace),le=r.convert(q.type),Re=S(q.internalFormat,K,le,q.colorSpace),xe=n.get(T),ce=n.get(q);if(ce.__renderTarget=T,!xe.__hasExternalTextures){let Ee=Math.max(1,T.width>>F),We=Math.max(1,T.height>>F);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,F,Re,Ee,We,T.depth,0,K,le,null):t.texImage2D(Me,F,Re,Ee,We,0,K,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ee(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Me,ce.__webglTexture,0,N(T)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,Me,ce.__webglTexture,F),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(I,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let re=T.depthTexture,Me=re&&re.isDepthTexture?re.type:null,F=E(T.stencilBuffer,Me),K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(T),F,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(T),F,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,F,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,I)}else{let re=T.textures;for(let Me=0;Me<re.length;Me++){let F=re[Me],K=r.convert(F.format,F.colorSpace),le=r.convert(F.type),Re=S(F.internalFormat,K,le,F.colorSpace);ee(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(T),Re,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(T),Re,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Re,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(I,T,q){let re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Me=n.get(T.depthTexture);if(Me.__renderTarget=T,(!Me.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),re){if(Me.__webglInit===void 0&&(Me.__webglInit=!0,T.depthTexture.addEventListener("dispose",M)),Me.__webglTexture===void 0){Me.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),he(i.TEXTURE_CUBE_MAP,T.depthTexture);let xe=r.convert(T.depthTexture.format),ce=r.convert(T.depthTexture.type),Ee;T.depthTexture.format===Ei?Ee=i.DEPTH_COMPONENT24:T.depthTexture.format===gs&&(Ee=i.DEPTH24_STENCIL8);for(let We=0;We<6;We++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ee,T.width,T.height,0,xe,ce,null)}}else U(T.depthTexture,0);let F=Me.__webglTexture,K=N(T),le=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Re=T.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ei)ee(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,le,F,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,Re,le,F,0);else if(T.depthTexture.format===gs)ee(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,le,F,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,Re,le,F,0);else throw new Error("Unknown depthTexture format")}function $(I){let T=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let Me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",Me)};re.addEventListener("dispose",Me),T.__depthDisposeCallback=Me}T.__boundDepthTexture=re}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let re=0;re<6;re++)be(T.__webglFramebuffer[re],I,re);else{let re=I.texture.mipmaps;re&&re.length>0?be(T.__webglFramebuffer[0],I,0):be(T.__webglFramebuffer,I,0)}else if(q){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=i.createRenderbuffer(),we(T.__webglDepthbuffer[re],I,!1);else{let Me=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=T.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,F)}}else{let re=I.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),we(T.__webglDepthbuffer,I,!1);else{let Me=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,F)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,T,q){let re=n.get(I);T!==void 0&&pe(re.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&$(I)}function X(I){let T=I.texture,q=n.get(I),re=n.get(T);I.addEventListener("dispose",w);let Me=I.textures,F=I.isWebGLCubeRenderTarget===!0,K=Me.length>1;if(K||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=T.version,o.memory.textures++),F){q.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[le]=[];for(let Re=0;Re<T.mipmaps.length;Re++)q.__webglFramebuffer[le][Re]=i.createFramebuffer()}else q.__webglFramebuffer[le]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)q.__webglFramebuffer[le]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(K)for(let le=0,Re=Me.length;le<Re;le++){let xe=n.get(Me[le]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ee(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let le=0;le<Me.length;le++){let Re=Me[le];q.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[le]);let xe=r.convert(Re.format,Re.colorSpace),ce=r.convert(Re.type),Ee=S(Re.internalFormat,xe,ce,Re.colorSpace,I.isXRRenderTarget===!0),We=N(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Ee,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,q.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),we(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),he(i.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)pe(q.__webglFramebuffer[le][Re],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re);else pe(q.__webglFramebuffer[le],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(T)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){for(let le=0,Re=Me.length;le<Re;le++){let xe=Me[le],ce=n.get(xe),Ee=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ee=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ce.__webglTexture),he(Ee,xe),pe(q.__webglFramebuffer,I,xe,i.COLOR_ATTACHMENT0+le,Ee,0),m(xe)&&x(Ee)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,re.__webglTexture),he(le,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)pe(q.__webglFramebuffer[Re],I,T,i.COLOR_ATTACHMENT0,le,Re);else pe(q.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,le,0);m(T)&&x(le),t.unbindTexture()}I.depthBuffer&&$(I)}function O(I){let T=I.textures;for(let q=0,re=T.length;q<re;q++){let Me=T[q];if(m(Me)){let F=_(I),K=n.get(Me).__webglTexture;t.bindTexture(F,K),x(F),t.unbindTexture()}}}let H=[],j=[];function Q(I){if(I.samples>0){if(ee(I)===!1){let T=I.textures,q=I.width,re=I.height,Me=i.COLOR_BUFFER_BIT,F=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(I),le=T.length>1;if(le)for(let xe=0;xe<T.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer);let Re=I.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[xe]);let ce=n.get(T[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,q,re,0,0,q,re,Me,i.NEAREST),l===!0&&(H.length=0,j.length=0,H.push(i.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(H.push(F),j.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let xe=0;xe<T.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,K.__webglColorRenderbuffer[xe]);let ce=n.get(T[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function N(I){return Math.min(s.maxSamples,I.samples)}function ee(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function J(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function ae(I,T){let q=I.colorSpace,re=I.format,Me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Ls&&q!==ji&&(Nt.getTransfer(q)===Gt?(re!==un||Me!==Pn)&&bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",q)),T}function te(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=U,this.setTexture2DArray=V,this.setTexture3D=R,this.setTextureCube=z,this.rebindTextures=ue,this.setupRenderTarget=X,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ee,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function j2(i,e){function t(n,s=ji){let r,o=Nt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===Kl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===un)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===ni)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===Mo||n===wo||n===So||n===To)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cc)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===_c||n===bc||n===Mc||n===wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===Tc||n===Ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Cc||n===Pc||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J2=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new at({vertexShader:Z2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends Wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new bh,x={},_=t.getContextAttributes(),S=null,E=null,A=[],M=[],w=new tt,v=null,y=new Yt;y.viewport=new Ft;let P=new Yt;P.viewport=new Ft;let b=[y,P],C=new Ha,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=A[Y];return ie===void 0&&(ie=new vr,A[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=A[Y];return ie===void 0&&(ie=new vr,A[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=A[Y];return ie===void 0&&(ie=new vr,A[Y]=ie),ie.getHandSpace()};function U(Y){let ie=M.indexOf(Y.inputSource);if(ie===-1)return;let pe=A[ie];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,c||o),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",R);for(let Y=0;Y<A.length;Y++){let ie=M[Y];ie!==null&&(M[Y]=null,A[Y].disconnect(ie))}D=null,L=null,m.reset();for(let Y in x)delete x[Y];e.setRenderTarget(S),f=null,u=null,d=null,s=null,E=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",R),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,we=null,be=null;_.depth&&(be=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?gs:Ei,we=_.stencil?Er:Rn);let $={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new $t(u.textureWidth,u.textureHeight,{format:un,type:Pn,depthTexture:new Gn(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new $t(f.framebufferWidth,f.framebufferHeight,{format:un,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function R(Y){for(let ie=0;ie<Y.removed.length;ie++){let pe=Y.removed[ie],we=M.indexOf(pe);we>=0&&(M[we]=null,A[we].disconnect(pe))}for(let ie=0;ie<Y.added.length;ie++){let pe=Y.added[ie],we=M.indexOf(pe);if(we===-1){for(let $=0;$<A.length;$++)if($>=M.length){M.push(pe),we=$;break}else if(M[$]===null){M[$]=pe,we=$;break}if(we===-1)break}let be=A[we];be&&be.connect(pe)}}let z=new oe,B=new oe;function Z(Y,ie,pe){z.setFromMatrixPosition(ie.matrixWorld),B.setFromMatrixPosition(pe.matrixWorld);let we=z.distanceTo(B),be=ie.projectionMatrix.elements,$=pe.projectionMatrix.elements,ue=be[14]/(be[10]-1),X=be[14]/(be[10]+1),O=(be[9]+1)/be[5],H=(be[9]-1)/be[5],j=(be[8]-1)/be[0],Q=($[8]+1)/$[0],N=ue*j,ee=ue*Q,J=we/(-j+Q),ae=J*-j;if(ie.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ae),Y.translateZ(J),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let te=ue+J,I=X+J,T=N-ae,q=ee+(we-ae),re=O*X/I*te,Me=H*X/I*te;Y.projectionMatrix.makePerspective(T,q,re,Me,te,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function se(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ie=Y.near,pe=Y.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),C.near=P.near=y.near=ie,C.far=P.far=y.far=pe,(D!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,L=C.far),C.layers.mask=Y.layers.mask|6,y.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;let we=Y.parent,be=C.cameras;se(C,we);for(let $=0;$<be.length;$++)se(be[$],we);be.length===2?Z(C,y,P):C.projectionMatrix.copy(y.projectionMatrix),he(Y,C,we)};function he(Y,ie,pe){pe===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=mr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Y){return x[Y]};let fe=null;function _e(Y,ie){if(h=ie.getViewerPose(c||o),p=ie,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let we=!1;pe.length!==C.cameras.length&&(C.cameras.length=0,we=!0);for(let X=0;X<pe.length;X++){let O=pe[X],H=null;if(f!==null)H=f.getViewport(O);else{let Q=d.getViewSubImage(u,O);H=Q.viewport,X===0&&(e.setRenderTargetTextures(E,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(E))}let j=b[X];j===void 0&&(j=new Yt,j.layers.enable(X),j.viewport=new Ft,b[X]=j),j.matrix.fromArray(O.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(O.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(H.x,H.y,H.width,H.height),X===0&&(C.matrix.copy(j.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),we===!0&&C.cameras.push(j)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let X=d.getDepthInformation(pe[0]);X&&X.isValid&&X.texture&&m.init(X,s.renderState)}if(be&&be.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let X=0;X<pe.length;X++){let O=pe[X].camera;if(O){let H=x[O];H||(H=new oo,x[O]=H);let j=d.getCameraImage(O);H.sourceTexture=j}}}}for(let pe=0;pe<A.length;pe++){let we=M[pe],be=A[pe];we!==null&&be!==void 0&&be.update(we,ie,c||o)}fe&&fe(Y,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let Ie=new If;Ie.setAnimationLoop(_e),this.setAnimationLoop=function(Y){fe=Y},this.dispose=function(){}}},Hs=new ti,$2=new Mt;function K2(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,sh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,S,E){x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&f(m,x,E)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,_,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===ln&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===ln&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=e.get(x),S=_.envMap,E=_.envMapRotation;S&&(m.envMap.value=S,Hs.copy(E),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),m.envMapRotation.value.setFromMatrix4($2.makeRotationFromEuler(Hs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=S*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,_){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ln&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let _=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){let E=S.program;n.uniformBlockBinding(_,E)}function c(_,S){let E=s[_.id];E===void 0&&(p(_),E=h(_),s[_.id]=E,_.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(_,A);let M=e.render.frame;r[_.id]!==M&&(u(_),r[_.id]=M)}function h(_){let S=d();_.__bindingPointIndex=S;let E=i.createBuffer(),A=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,E),E}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return _t("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let S=s[_.id],E=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,w=E.length;M<w;M++){let v=Array.isArray(E[M])?E[M]:[E[M]];for(let y=0,P=v.length;y<P;y++){let b=v[y];if(f(b,M,y,A)===!0){let C=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],L=0;for(let U=0;U<D.length;U++){let V=D[U],R=g(V);typeof V=="number"||typeof V=="boolean"?(b.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,C+L,b.__data)):V.isMatrix3?(b.__data[0]=V.elements[0],b.__data[1]=V.elements[1],b.__data[2]=V.elements[2],b.__data[3]=0,b.__data[4]=V.elements[3],b.__data[5]=V.elements[4],b.__data[6]=V.elements[5],b.__data[7]=0,b.__data[8]=V.elements[6],b.__data[9]=V.elements[7],b.__data[10]=V.elements[8],b.__data[11]=0):(V.toArray(b.__data,L),L+=R.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,S,E,A){let M=_.value,w=S+"_"+E;if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:A[w]=M.clone(),!0;{let v=A[w];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return A[w]=M,!0}else if(v.equals(M)===!1)return v.copy(M),!0}return!1}function p(_){let S=_.uniforms,E=0,A=16;for(let w=0,v=S.length;w<v;w++){let y=Array.isArray(S[w])?S[w]:[S[w]];for(let P=0,b=y.length;P<b;P++){let C=y[P],D=Array.isArray(C.value)?C.value:[C.value];for(let L=0,U=D.length;L<U;L++){let V=D[L],R=g(V),z=E%A,B=z%R.boundary,Z=z+B;E+=B,Z!==0&&A-Z<R.storage&&(E+=A-Z),C.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=E,E+=R.storage}}}let M=E%A;return M>0&&(E+=A-M),_.__size=E,_.__cache={},this}function g(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):bt("WebGLRenderer: Unsupported uniform value type.",_),S}function m(_){let S=_.target;S.removeEventListener("dispose",m);let E=o.indexOf(S.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:x}}var e3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function t3(){return Ii===null&&(Ii=new on(e3,16,16,Bs,Ri),Ii.name="DFG_LUT",Ii.minFilter=Et,Ii.magFilter=Et,Ii.wrapS=ei,Ii.wrapT=ei,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Uc=class{constructor(e={}){let{canvas:t=$u(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=f,m=new Set([Ka,$a,Ja]),x=new Set([Pn,Rn,Ar,Er,ja,Za]),_=new Uint32Array(4),S=new Int32Array(4),E=null,A=null,M=[],w=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,P=!1;this._outputColorSpace=en;let b=0,C=0,D=null,L=-1,U=null,V=new Ft,R=new Ft,z=null,B=new wt(0),Z=0,se=t.width,he=t.height,fe=1,_e=null,Ie=null,Y=new Ft(0,0,se,he),ie=new Ft(0,0,se,he),pe=!1,we=new so,be=!1,$=!1,ue=new Mt,X=new oe,O=new Ft,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function Q(){return D===null?fe:1}let N=n;function ee(G,Ce){return t.getContext(G,Ce)}try{let G={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",k,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let Ce="webgl2";if(N=ee(Ce,G),N===null)throw ee(Ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(G){throw _t("WebGLRenderer: "+G.message),G}let J,ae,te,I,T,q,re,Me,F,K,le,Re,xe,ce,Ee,We,Ze,qe,ot,Te,je,$e,nt;function Ye(){J=new lg(N),J.init(),je=new j2(N,J),ae=new tg(N,J,e,je),te=new X2(N,J),ae.reversedDepthBuffer&&u&&te.buffers.depth.setReversed(!0),I=new fg(N),T=new D2,q=new Y2(N,J,te,T,ae,je,I),re=new cg(y),Me=new v0(N),$e=new Qm(N,Me),F=new hg(N,Me,I,$e),K=new pg(N,F,Me,$e,I),qe=new dg(N,ae,q),Ee=new ng(T),le=new I2(y,re,J,ae,$e,Ee),Re=new K2(y,T),xe=new F2,ce=new O2(J),Ze=new Km(y,re,te,K,p,l),We=new q2(y,K,ae),nt=new Q2(N,I,ae,te),ot=new eg(N,J,I),Te=new ug(N,J,I),I.programs=le.programs,y.capabilities=ae,y.extensions=J,y.properties=T,y.renderLists=xe,y.shadowMap=We,y.state=te,y.info=I}Ye(),g!==Pn&&(v=new gg(g,t.width,t.height,s,r));let He=new Mh(y,N);this.xr=He,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let G=J.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){let G=J.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(G){G!==void 0&&(fe=G,this.setSize(se,he,!1))},this.getSize=function(G){return G.set(se,he)},this.setSize=function(G,Ce,Ve=!0){if(He.isPresenting){bt("WebGLRenderer: Can't change size while VR device is presenting.");return}se=G,he=Ce,t.width=Math.floor(G*fe),t.height=Math.floor(Ce*fe),Ve===!0&&(t.style.width=G+"px",t.style.height=Ce+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,G,Ce)},this.getDrawingBufferSize=function(G){return G.set(se*fe,he*fe).floor()},this.setDrawingBufferSize=function(G,Ce,Ve){se=G,he=Ce,fe=Ve,t.width=Math.floor(G*Ve),t.height=Math.floor(Ce*Ve),this.setViewport(0,0,G,Ce)},this.setEffects=function(G){if(g===Pn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(G){for(let Ce=0;Ce<G.length;Ce++)if(G[Ce].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(G||[])},this.getCurrentViewport=function(G){return G.copy(V)},this.getViewport=function(G){return G.copy(Y)},this.setViewport=function(G,Ce,Ve,Ge){G.isVector4?Y.set(G.x,G.y,G.z,G.w):Y.set(G,Ce,Ve,Ge),te.viewport(V.copy(Y).multiplyScalar(fe).round())},this.getScissor=function(G){return G.copy(ie)},this.setScissor=function(G,Ce,Ve,Ge){G.isVector4?ie.set(G.x,G.y,G.z,G.w):ie.set(G,Ce,Ve,Ge),te.scissor(R.copy(ie).multiplyScalar(fe).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(G){te.setScissorTest(pe=G)},this.setOpaqueSort=function(G){_e=G},this.setTransparentSort=function(G){Ie=G},this.getClearColor=function(G){return G.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(G=!0,Ce=!0,Ve=!0){let Ge=0;if(G){let ze=!1;if(D!==null){let Qe=D.texture.format;ze=m.has(Qe)}if(ze){let Qe=D.texture.type,dt=x.has(Qe),ht=Ze.getClearColor(),mt=Ze.getClearAlpha(),vt=ht.r,At=ht.g,Rt=ht.b;dt?(_[0]=vt,_[1]=At,_[2]=Rt,_[3]=mt,N.clearBufferuiv(N.COLOR,0,_)):(S[0]=vt,S[1]=At,S[2]=Rt,S[3]=mt,N.clearBufferiv(N.COLOR,0,S))}else Ge|=N.COLOR_BUFFER_BIT}Ce&&(Ge|=N.DEPTH_BUFFER_BIT),Ve&&(Ge|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ge!==0&&N.clear(Ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",k,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ze.dispose(),xe.dispose(),ce.dispose(),T.dispose(),re.dispose(),K.dispose(),$e.dispose(),nt.dispose(),le.dispose(),He.dispose(),He.removeEventListener("sessionstart",ve),He.removeEventListener("sessionend",de),ye.stop()};function k(G){G.preventDefault(),th("WebGLRenderer: Context Lost."),P=!0}function me(){th("WebGLRenderer: Context Restored."),P=!1;let G=I.autoReset,Ce=We.enabled,Ve=We.autoUpdate,Ge=We.needsUpdate,ze=We.type;Ye(),I.autoReset=G,We.enabled=Ce,We.autoUpdate=Ve,We.needsUpdate=Ge,We.type=ze}function ge(G){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function Fe(G){let Ce=G.target;Ce.removeEventListener("dispose",Fe),Be(Ce)}function Be(G){Se(G),T.remove(G)}function Se(G){let Ce=T.get(G).programs;Ce!==void 0&&(Ce.forEach(function(Ve){le.releaseProgram(Ve)}),G.isShaderMaterial&&le.releaseShaderCache(G))}this.renderBufferDirect=function(G,Ce,Ve,Ge,ze,Qe){Ce===null&&(Ce=H);let dt=ze.isMesh&&ze.matrixWorld.determinant()<0,ht=Je(G,Ce,Ve,Ge,ze);te.setMaterial(Ge,dt);let mt=Ve.index,vt=1;if(Ge.wireframe===!0){if(mt=F.getWireframeAttribute(Ve),mt===void 0)return;vt=2}let At=Ve.drawRange,Rt=Ve.attributes.position,xt=At.start*vt,Ot=(At.start+At.count)*vt;Qe!==null&&(xt=Math.max(xt,Qe.start*vt),Ot=Math.min(Ot,(Qe.start+Qe.count)*vt)),mt!==null?(xt=Math.max(xt,0),Ot=Math.min(Ot,mt.count)):Rt!=null&&(xt=Math.max(xt,0),Ot=Math.min(Ot,Rt.count));let Zt=Ot-xt;if(Zt<0||Zt===1/0)return;$e.setup(ze,Ge,ht,Ve,mt);let Jt,Vt=ot;if(mt!==null&&(Jt=Me.get(mt),Vt=Te,Vt.setIndex(Jt)),ze.isMesh)Ge.wireframe===!0?(te.setLineWidth(Ge.wireframeLinewidth*Q()),Vt.setMode(N.LINES)):Vt.setMode(N.TRIANGLES);else if(ze.isLine){let Qt=Ge.linewidth;Qt===void 0&&(Qt=1),te.setLineWidth(Qt*Q()),ze.isLineSegments?Vt.setMode(N.LINES):ze.isLineLoop?Vt.setMode(N.LINE_LOOP):Vt.setMode(N.LINE_STRIP)}else ze.isPoints?Vt.setMode(N.POINTS):ze.isSprite&&Vt.setMode(N.TRIANGLES);if(ze.isBatchedMesh)if(ze._multiDrawInstances!==null)Kr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Vt.renderMultiDrawInstances(ze._multiDrawStarts,ze._multiDrawCounts,ze._multiDrawCount,ze._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Vt.renderMultiDraw(ze._multiDrawStarts,ze._multiDrawCounts,ze._multiDrawCount);else{let Qt=ze._multiDrawStarts,yt=ze._multiDrawCounts,Xn=ze._multiDrawCount,Ut=mt?Me.get(mt).bytesPerElement:1,ui=T.get(Ge).currentProgram.getUniforms();for(let wi=0;wi<Xn;wi++)ui.setValue(N,"_gl_DrawID",wi),Vt.render(Qt[wi]/Ut,yt[wi])}else if(ze.isInstancedMesh)Vt.renderInstances(xt,Zt,ze.count);else if(Ve.isInstancedBufferGeometry){let Qt=Ve._maxInstanceCount!==void 0?Ve._maxInstanceCount:1/0,yt=Math.min(Ve.instanceCount,Qt);Vt.renderInstances(xt,Zt,yt)}else Vt.render(xt,Zt)};function W(G,Ce,Ve){G.transparent===!0&&G.side===pt&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,Oe(G,Ce,Ve),G.side=Hi,G.needsUpdate=!0,Oe(G,Ce,Ve),G.side=pt):Oe(G,Ce,Ve)}this.compile=function(G,Ce,Ve=null){Ve===null&&(Ve=G),A=ce.get(Ve),A.init(Ce),w.push(A),Ve.traverseVisible(function(ze){ze.isLight&&ze.layers.test(Ce.layers)&&(A.pushLight(ze),ze.castShadow&&A.pushShadow(ze))}),G!==Ve&&G.traverseVisible(function(ze){ze.isLight&&ze.layers.test(Ce.layers)&&(A.pushLight(ze),ze.castShadow&&A.pushShadow(ze))}),A.setupLights();let Ge=new Set;return G.traverse(function(ze){if(!(ze.isMesh||ze.isPoints||ze.isLine||ze.isSprite))return;let Qe=ze.material;if(Qe)if(Array.isArray(Qe))for(let dt=0;dt<Qe.length;dt++){let ht=Qe[dt];W(ht,Ve,ze),Ge.add(ht)}else W(Qe,Ve,ze),Ge.add(Qe)}),A=w.pop(),Ge},this.compileAsync=function(G,Ce,Ve=null){let Ge=this.compile(G,Ce,Ve);return new Promise(ze=>{function Qe(){if(Ge.forEach(function(dt){T.get(dt).currentProgram.isReady()&&Ge.delete(dt)}),Ge.size===0){ze(G);return}setTimeout(Qe,10)}J.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let ne=null;function Ae(G){ne&&ne(G)}function ve(){ye.stop()}function de(){ye.start()}let ye=new If;ye.setAnimationLoop(Ae),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(G){ne=G,He.setAnimationLoop(G),G===null?ye.stop():ye.start()},He.addEventListener("sessionstart",ve),He.addEventListener("sessionend",de),this.render=function(G,Ce){if(Ce!==void 0&&Ce.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;let Ve=He.enabled===!0&&He.isPresenting===!0,Ge=v!==null&&(D===null||Ve)&&v.begin(y,D);if(G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ce.parent===null&&Ce.matrixWorldAutoUpdate===!0&&Ce.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(He.cameraAutoUpdate===!0&&He.updateCamera(Ce),Ce=He.getCamera()),G.isScene===!0&&G.onBeforeRender(y,G,Ce,D),A=ce.get(G,w.length),A.init(Ce),w.push(A),ue.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),we.setFromProjectionMatrix(ue,mi,Ce.reversedDepth),$=this.localClippingEnabled,be=Ee.init(this.clippingPlanes,$),E=xe.get(G,M.length),E.init(),M.push(E),He.enabled===!0&&He.isPresenting===!0){let dt=y.xr.getDepthSensingMesh();dt!==null&&De(dt,Ce,-1/0,y.sortObjects)}De(G,Ce,0,y.sortObjects),E.finish(),y.sortObjects===!0&&E.sort(_e,Ie),j=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,j&&Ze.addToRenderList(E,G),this.info.render.frame++,be===!0&&Ee.beginShadows();let ze=A.state.shadowsArray;if(We.render(ze,G,Ce),be===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ge&&v.hasRenderPass())===!1){let dt=E.opaque,ht=E.transmissive;if(A.setupLights(),Ce.isArrayCamera){let mt=Ce.cameras;if(ht.length>0)for(let vt=0,At=mt.length;vt<At;vt++){let Rt=mt[vt];Pe(dt,ht,G,Rt)}j&&Ze.render(G);for(let vt=0,At=mt.length;vt<At;vt++){let Rt=mt[vt];Ue(E,G,Rt,Rt.viewport)}}else ht.length>0&&Pe(dt,ht,G,Ce),j&&Ze.render(G),Ue(E,G,Ce)}D!==null&&C===0&&(q.updateMultisampleRenderTarget(D),q.updateRenderTargetMipmap(D)),Ge&&v.end(y),G.isScene===!0&&G.onAfterRender(y,G,Ce),$e.resetDefaultState(),L=-1,U=null,w.pop(),w.length>0?(A=w[w.length-1],be===!0&&Ee.setGlobalState(y.clippingPlanes,A.state.camera)):A=null,M.pop(),M.length>0?E=M[M.length-1]:E=null};function De(G,Ce,Ve,Ge){if(G.visible===!1)return;if(G.layers.test(Ce.layers)){if(G.isGroup)Ve=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(Ce);else if(G.isLight)A.pushLight(G),G.castShadow&&A.pushShadow(G);else if(G.isSprite){if(!G.frustumCulled||we.intersectsSprite(G)){Ge&&O.setFromMatrixPosition(G.matrixWorld).applyMatrix4(ue);let dt=K.update(G),ht=G.material;ht.visible&&E.push(G,dt,ht,Ve,O.z,null)}}else if((G.isMesh||G.isLine||G.isPoints)&&(!G.frustumCulled||we.intersectsObject(G))){let dt=K.update(G),ht=G.material;if(Ge&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),O.copy(G.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),O.copy(dt.boundingSphere.center)),O.applyMatrix4(G.matrixWorld).applyMatrix4(ue)),Array.isArray(ht)){let mt=dt.groups;for(let vt=0,At=mt.length;vt<At;vt++){let Rt=mt[vt],xt=ht[Rt.materialIndex];xt&&xt.visible&&E.push(G,dt,xt,Ve,O.z,Rt)}}else ht.visible&&E.push(G,dt,ht,Ve,O.z,null)}}let Qe=G.children;for(let dt=0,ht=Qe.length;dt<ht;dt++)De(Qe[dt],Ce,Ve,Ge)}function Ue(G,Ce,Ve,Ge){let{opaque:ze,transmissive:Qe,transparent:dt}=G;A.setupLightsView(Ve),be===!0&&Ee.setGlobalState(y.clippingPlanes,Ve),Ge&&te.viewport(V.copy(Ge)),ze.length>0&&Le(ze,Ce,Ve),Qe.length>0&&Le(Qe,Ce,Ve),dt.length>0&&Le(dt,Ce,Ve),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Pe(G,Ce,Ve,Ge){if((Ve.isScene===!0?Ve.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Ge.id]===void 0){let xt=J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Ge.id]=new $t(1,1,{generateMipmaps:!0,type:xt?Ri:Pn,minFilter:cn,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let Qe=A.state.transmissionRenderTarget[Ge.id],dt=Ge.viewport||V;Qe.setSize(dt.z*y.transmissionResolutionScale,dt.w*y.transmissionResolutionScale);let ht=y.getRenderTarget(),mt=y.getActiveCubeFace(),vt=y.getActiveMipmapLevel();y.setRenderTarget(Qe),y.getClearColor(B),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),j&&Ze.render(Ve);let At=y.toneMapping;y.toneMapping=vi;let Rt=Ge.viewport;if(Ge.viewport!==void 0&&(Ge.viewport=void 0),A.setupLightsView(Ge),be===!0&&Ee.setGlobalState(y.clippingPlanes,Ge),Le(G,Ve,Ge),q.updateMultisampleRenderTarget(Qe),q.updateRenderTargetMipmap(Qe),J.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Ot=0,Zt=Ce.length;Ot<Zt;Ot++){let Jt=Ce[Ot],{object:Vt,geometry:Qt,material:yt,group:Xn}=Jt;if(yt.side===pt&&Vt.layers.test(Ge.layers)){let Ut=yt.side;yt.side=ln,yt.needsUpdate=!0,Ne(Vt,Ve,Ge,Qt,yt,Xn),yt.side=Ut,yt.needsUpdate=!0,xt=!0}}xt===!0&&(q.updateMultisampleRenderTarget(Qe),q.updateRenderTargetMipmap(Qe))}y.setRenderTarget(ht,mt,vt),y.setClearColor(B,Z),Rt!==void 0&&(Ge.viewport=Rt),y.toneMapping=At}function Le(G,Ce,Ve){let Ge=Ce.isScene===!0?Ce.overrideMaterial:null;for(let ze=0,Qe=G.length;ze<Qe;ze++){let dt=G[ze],{object:ht,geometry:mt,group:vt}=dt,At=dt.material;At.allowOverride===!0&&Ge!==null&&(At=Ge),ht.layers.test(Ve.layers)&&Ne(ht,Ce,Ve,mt,At,vt)}}function Ne(G,Ce,Ve,Ge,ze,Qe){G.onBeforeRender(y,Ce,Ve,Ge,ze,Qe),G.modelViewMatrix.multiplyMatrices(Ve.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),ze.onBeforeRender(y,Ce,Ve,Ge,G,Qe),ze.transparent===!0&&ze.side===pt&&ze.forceSinglePass===!1?(ze.side=ln,ze.needsUpdate=!0,y.renderBufferDirect(Ve,Ce,Ge,ze,G,Qe),ze.side=Hi,ze.needsUpdate=!0,y.renderBufferDirect(Ve,Ce,Ge,ze,G,Qe),ze.side=pt):y.renderBufferDirect(Ve,Ce,Ge,ze,G,Qe),G.onAfterRender(y,Ce,Ve,Ge,ze,Qe)}function Oe(G,Ce,Ve){Ce.isScene!==!0&&(Ce=H);let Ge=T.get(G),ze=A.state.lights,Qe=A.state.shadowsArray,dt=ze.state.version,ht=le.getParameters(G,ze.state,Qe,Ce,Ve),mt=le.getProgramCacheKey(ht),vt=Ge.programs;Ge.environment=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?Ce.environment:null,Ge.fog=Ce.fog;let At=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap;Ge.envMap=re.get(G.envMap||Ge.environment,At),Ge.envMapRotation=Ge.environment!==null&&G.envMap===null?Ce.environmentRotation:G.envMapRotation,vt===void 0&&(G.addEventListener("dispose",Fe),vt=new Map,Ge.programs=vt);let Rt=vt.get(mt);if(Rt!==void 0){if(Ge.currentProgram===Rt&&Ge.lightsStateVersion===dt)return Xe(G,ht),Rt}else ht.uniforms=le.getUniforms(G),G.onBeforeCompile(ht,y),Rt=le.acquireProgram(ht,mt),vt.set(mt,Rt),Ge.uniforms=ht.uniforms;let xt=Ge.uniforms;return(!G.isShaderMaterial&&!G.isRawShaderMaterial||G.clipping===!0)&&(xt.clippingPlanes=Ee.uniform),Xe(G,ht),Ge.needsLights=ut(G),Ge.lightsStateVersion=dt,Ge.needsLights&&(xt.ambientLightColor.value=ze.state.ambient,xt.lightProbe.value=ze.state.probe,xt.directionalLights.value=ze.state.directional,xt.directionalLightShadows.value=ze.state.directionalShadow,xt.spotLights.value=ze.state.spot,xt.spotLightShadows.value=ze.state.spotShadow,xt.rectAreaLights.value=ze.state.rectArea,xt.ltc_1.value=ze.state.rectAreaLTC1,xt.ltc_2.value=ze.state.rectAreaLTC2,xt.pointLights.value=ze.state.point,xt.pointLightShadows.value=ze.state.pointShadow,xt.hemisphereLights.value=ze.state.hemi,xt.directionalShadowMatrix.value=ze.state.directionalShadowMatrix,xt.spotLightMatrix.value=ze.state.spotLightMatrix,xt.spotLightMap.value=ze.state.spotLightMap,xt.pointShadowMatrix.value=ze.state.pointShadowMatrix),Ge.currentProgram=Rt,Ge.uniformsList=null,Rt}function ke(G){if(G.uniformsList===null){let Ce=G.currentProgram.getUniforms();G.uniformsList=Pr.seqWithValue(Ce.seq,G.uniforms)}return G.uniformsList}function Xe(G,Ce){let Ve=T.get(G);Ve.outputColorSpace=Ce.outputColorSpace,Ve.batching=Ce.batching,Ve.batchingColor=Ce.batchingColor,Ve.instancing=Ce.instancing,Ve.instancingColor=Ce.instancingColor,Ve.instancingMorph=Ce.instancingMorph,Ve.skinning=Ce.skinning,Ve.morphTargets=Ce.morphTargets,Ve.morphNormals=Ce.morphNormals,Ve.morphColors=Ce.morphColors,Ve.morphTargetsCount=Ce.morphTargetsCount,Ve.numClippingPlanes=Ce.numClippingPlanes,Ve.numIntersection=Ce.numClipIntersection,Ve.vertexAlphas=Ce.vertexAlphas,Ve.vertexTangents=Ce.vertexTangents,Ve.toneMapping=Ce.toneMapping}function Je(G,Ce,Ve,Ge,ze){Ce.isScene!==!0&&(Ce=H),q.resetTextureUnits();let Qe=Ce.fog,dt=Ge.isMeshStandardMaterial||Ge.isMeshLambertMaterial||Ge.isMeshPhongMaterial?Ce.environment:null,ht=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ls,mt=Ge.isMeshStandardMaterial||Ge.isMeshLambertMaterial&&!Ge.envMap||Ge.isMeshPhongMaterial&&!Ge.envMap,vt=re.get(Ge.envMap||dt,mt),At=Ge.vertexColors===!0&&!!Ve.attributes.color&&Ve.attributes.color.itemSize===4,Rt=!!Ve.attributes.tangent&&(!!Ge.normalMap||Ge.anisotropy>0),xt=!!Ve.morphAttributes.position,Ot=!!Ve.morphAttributes.normal,Zt=!!Ve.morphAttributes.color,Jt=vi;Ge.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Jt=y.toneMapping);let Vt=Ve.morphAttributes.position||Ve.morphAttributes.normal||Ve.morphAttributes.color,Qt=Vt!==void 0?Vt.length:0,yt=T.get(Ge),Xn=A.state.lights;if(be===!0&&($===!0||G!==U)){let Mn=G===U&&Ge.id===L;Ee.setState(Ge,G,Mn)}let Ut=!1;Ge.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==Xn.state.version||yt.outputColorSpace!==ht||ze.isBatchedMesh&&yt.batching===!1||!ze.isBatchedMesh&&yt.batching===!0||ze.isBatchedMesh&&yt.batchingColor===!0&&ze.colorTexture===null||ze.isBatchedMesh&&yt.batchingColor===!1&&ze.colorTexture!==null||ze.isInstancedMesh&&yt.instancing===!1||!ze.isInstancedMesh&&yt.instancing===!0||ze.isSkinnedMesh&&yt.skinning===!1||!ze.isSkinnedMesh&&yt.skinning===!0||ze.isInstancedMesh&&yt.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&yt.instancingColor===!1&&ze.instanceColor!==null||ze.isInstancedMesh&&yt.instancingMorph===!0&&ze.morphTexture===null||ze.isInstancedMesh&&yt.instancingMorph===!1&&ze.morphTexture!==null||yt.envMap!==vt||Ge.fog===!0&&yt.fog!==Qe||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Ee.numPlanes||yt.numIntersection!==Ee.numIntersection)||yt.vertexAlphas!==At||yt.vertexTangents!==Rt||yt.morphTargets!==xt||yt.morphNormals!==Ot||yt.morphColors!==Zt||yt.toneMapping!==Jt||yt.morphTargetsCount!==Qt)&&(Ut=!0):(Ut=!0,yt.__version=Ge.version);let ui=yt.currentProgram;Ut===!0&&(ui=Oe(Ge,Ce,ze));let wi=!1,Ss=!1,Zs=!1,Xt=ui.getUniforms(),An=yt.uniforms;if(te.useProgram(ui.program)&&(wi=!0,Ss=!0,Zs=!0),Ge.id!==L&&(L=Ge.id,Ss=!0),wi||U!==G){te.buffers.depth.getReversed()&&G.reversedDepth!==!0&&(G._reversedDepth=!0,G.updateProjectionMatrix()),Xt.setValue(N,"projectionMatrix",G.projectionMatrix),Xt.setValue(N,"viewMatrix",G.matrixWorldInverse);let is=Xt.map.cameraPosition;is!==void 0&&is.setValue(N,X.setFromMatrixPosition(G.matrixWorld)),ae.logarithmicDepthBuffer&&Xt.setValue(N,"logDepthBufFC",2/(Math.log(G.far+1)/Math.LN2)),(Ge.isMeshPhongMaterial||Ge.isMeshToonMaterial||Ge.isMeshLambertMaterial||Ge.isMeshBasicMaterial||Ge.isMeshStandardMaterial||Ge.isShaderMaterial)&&Xt.setValue(N,"isOrthographic",G.isOrthographicCamera===!0),U!==G&&(U=G,Ss=!0,Zs=!0)}if(yt.needsLights&&(Xn.state.directionalShadowMap.length>0&&Xt.setValue(N,"directionalShadowMap",Xn.state.directionalShadowMap,q),Xn.state.spotShadowMap.length>0&&Xt.setValue(N,"spotShadowMap",Xn.state.spotShadowMap,q),Xn.state.pointShadowMap.length>0&&Xt.setValue(N,"pointShadowMap",Xn.state.pointShadowMap,q)),ze.isSkinnedMesh){Xt.setOptional(N,ze,"bindMatrix"),Xt.setOptional(N,ze,"bindMatrixInverse");let Mn=ze.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Xt.setValue(N,"boneTexture",Mn.boneTexture,q))}ze.isBatchedMesh&&(Xt.setOptional(N,ze,"batchingTexture"),Xt.setValue(N,"batchingTexture",ze._matricesTexture,q),Xt.setOptional(N,ze,"batchingIdTexture"),Xt.setValue(N,"batchingIdTexture",ze._indirectTexture,q),Xt.setOptional(N,ze,"batchingColorTexture"),ze._colorsTexture!==null&&Xt.setValue(N,"batchingColorTexture",ze._colorsTexture,q));let ns=Ve.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&qe.update(ze,Ve,ui),(Ss||yt.receiveShadow!==ze.receiveShadow)&&(yt.receiveShadow=ze.receiveShadow,Xt.setValue(N,"receiveShadow",ze.receiveShadow)),(Ge.isMeshStandardMaterial||Ge.isMeshLambertMaterial||Ge.isMeshPhongMaterial)&&Ge.envMap===null&&Ce.environment!==null&&(An.envMapIntensity.value=Ce.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=t3()),Ss&&(Xt.setValue(N,"toneMappingExposure",y.toneMappingExposure),yt.needsLights&&st(An,Zs),Qe&&Ge.fog===!0&&Re.refreshFogUniforms(An,Qe),Re.refreshMaterialUniforms(An,Ge,fe,he,A.state.transmissionRenderTarget[G.id]),Pr.upload(N,ke(yt),An,q)),Ge.isShaderMaterial&&Ge.uniformsNeedUpdate===!0&&(Pr.upload(N,ke(yt),An,q),Ge.uniformsNeedUpdate=!1),Ge.isSpriteMaterial&&Xt.setValue(N,"center",ze.center),Xt.setValue(N,"modelViewMatrix",ze.modelViewMatrix),Xt.setValue(N,"normalMatrix",ze.normalMatrix),Xt.setValue(N,"modelMatrix",ze.matrixWorld),Ge.isShaderMaterial||Ge.isRawShaderMaterial){let Mn=Ge.uniformsGroups;for(let is=0,Js=Mn.length;is<Js;is++){let Wh=Mn[is];nt.update(Wh,ui),nt.bind(Wh,ui)}}return ui}function st(G,Ce){G.ambientLightColor.needsUpdate=Ce,G.lightProbe.needsUpdate=Ce,G.directionalLights.needsUpdate=Ce,G.directionalLightShadows.needsUpdate=Ce,G.pointLights.needsUpdate=Ce,G.pointLightShadows.needsUpdate=Ce,G.spotLights.needsUpdate=Ce,G.spotLightShadows.needsUpdate=Ce,G.rectAreaLights.needsUpdate=Ce,G.hemisphereLights.needsUpdate=Ce}function ut(G){return G.isMeshLambertMaterial||G.isMeshToonMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isShadowMaterial||G.isShaderMaterial&&G.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(G,Ce,Ve){let Ge=T.get(G);Ge.__autoAllocateDepthBuffer=G.resolveDepthBuffer===!1,Ge.__autoAllocateDepthBuffer===!1&&(Ge.__useRenderToTexture=!1),T.get(G.texture).__webglTexture=Ce,T.get(G.depthTexture).__webglTexture=Ge.__autoAllocateDepthBuffer?void 0:Ve,Ge.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(G,Ce){let Ve=T.get(G);Ve.__webglFramebuffer=Ce,Ve.__useDefaultFramebuffer=Ce===void 0};let et=N.createFramebuffer();this.setRenderTarget=function(G,Ce=0,Ve=0){D=G,b=Ce,C=Ve;let Ge=null,ze=!1,Qe=!1;if(G){let ht=T.get(G);if(ht.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(N.FRAMEBUFFER,ht.__webglFramebuffer),V.copy(G.viewport),R.copy(G.scissor),z=G.scissorTest,te.viewport(V),te.scissor(R),te.setScissorTest(z),L=-1;return}else if(ht.__webglFramebuffer===void 0)q.setupRenderTarget(G);else if(ht.__hasExternalTextures)q.rebindTextures(G,T.get(G.texture).__webglTexture,T.get(G.depthTexture).__webglTexture);else if(G.depthBuffer){let At=G.depthTexture;if(ht.__boundDepthTexture!==At){if(At!==null&&T.has(At)&&(G.width!==At.image.width||G.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(G)}}let mt=G.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(Qe=!0);let vt=T.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(Array.isArray(vt[Ce])?Ge=vt[Ce][Ve]:Ge=vt[Ce],ze=!0):G.samples>0&&q.useMultisampledRTT(G)===!1?Ge=T.get(G).__webglMultisampledFramebuffer:Array.isArray(vt)?Ge=vt[Ve]:Ge=vt,V.copy(G.viewport),R.copy(G.scissor),z=G.scissorTest}else V.copy(Y).multiplyScalar(fe).floor(),R.copy(ie).multiplyScalar(fe).floor(),z=pe;if(Ve!==0&&(Ge=et),te.bindFramebuffer(N.FRAMEBUFFER,Ge)&&te.drawBuffers(G,Ge),te.viewport(V),te.scissor(R),te.setScissorTest(z),ze){let ht=T.get(G.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ht.__webglTexture,Ve)}else if(Qe){let ht=Ce;for(let mt=0;mt<G.textures.length;mt++){let vt=T.get(G.textures[mt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+mt,vt.__webglTexture,Ve,ht)}}else if(G!==null&&Ve!==0){let ht=T.get(G.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ht.__webglTexture,Ve)}L=-1},this.readRenderTargetPixels=function(G,Ce,Ve,Ge,ze,Qe,dt,ht=0){if(!(G&&G.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=T.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt){te.bindFramebuffer(N.FRAMEBUFFER,mt);try{let vt=G.textures[ht],At=vt.format,Rt=vt.type;if(G.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ht),!ae.textureFormatReadable(At)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Rt)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Ce>=0&&Ce<=G.width-Ge&&Ve>=0&&Ve<=G.height-ze&&N.readPixels(Ce,Ve,Ge,ze,je.convert(At),je.convert(Rt),Qe)}finally{let vt=D!==null?T.get(D).__webglFramebuffer:null;te.bindFramebuffer(N.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(G,Ce,Ve,Ge,ze,Qe,dt,ht=0){if(!(G&&G.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=T.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt)if(Ce>=0&&Ce<=G.width-Ge&&Ve>=0&&Ve<=G.height-ze){te.bindFramebuffer(N.FRAMEBUFFER,mt);let vt=G.textures[ht],At=vt.format,Rt=vt.type;if(G.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ht),!ae.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.bufferData(N.PIXEL_PACK_BUFFER,Qe.byteLength,N.STREAM_READ),N.readPixels(Ce,Ve,Ge,ze,je.convert(At),je.convert(Rt),0);let Ot=D!==null?T.get(D).__webglFramebuffer:null;te.bindFramebuffer(N.FRAMEBUFFER,Ot);let Zt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Qu(N,Zt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Qe),N.deleteBuffer(xt),N.deleteSync(Zt),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(G,Ce=null,Ve=0){let Ge=Math.pow(2,-Ve),ze=Math.floor(G.image.width*Ge),Qe=Math.floor(G.image.height*Ge),dt=Ce!==null?Ce.x:0,ht=Ce!==null?Ce.y:0;q.setTexture2D(G,0),N.copyTexSubImage2D(N.TEXTURE_2D,Ve,0,0,dt,ht,ze,Qe),te.unbindTexture()};let it=N.createFramebuffer(),rt=N.createFramebuffer();this.copyTextureToTexture=function(G,Ce,Ve=null,Ge=null,ze=0,Qe=0){let dt,ht,mt,vt,At,Rt,xt,Ot,Zt,Jt=G.isCompressedTexture?G.mipmaps[Qe]:G.image;if(Ve!==null)dt=Ve.max.x-Ve.min.x,ht=Ve.max.y-Ve.min.y,mt=Ve.isBox3?Ve.max.z-Ve.min.z:1,vt=Ve.min.x,At=Ve.min.y,Rt=Ve.isBox3?Ve.min.z:0;else{let An=Math.pow(2,-ze);dt=Math.floor(Jt.width*An),ht=Math.floor(Jt.height*An),G.isDataArrayTexture?mt=Jt.depth:G.isData3DTexture?mt=Math.floor(Jt.depth*An):mt=1,vt=0,At=0,Rt=0}Ge!==null?(xt=Ge.x,Ot=Ge.y,Zt=Ge.z):(xt=0,Ot=0,Zt=0);let Vt=je.convert(Ce.format),Qt=je.convert(Ce.type),yt;Ce.isData3DTexture?(q.setTexture3D(Ce,0),yt=N.TEXTURE_3D):Ce.isDataArrayTexture||Ce.isCompressedArrayTexture?(q.setTexture2DArray(Ce,0),yt=N.TEXTURE_2D_ARRAY):(q.setTexture2D(Ce,0),yt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Ce.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ce.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Ce.unpackAlignment);let Xn=N.getParameter(N.UNPACK_ROW_LENGTH),Ut=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ui=N.getParameter(N.UNPACK_SKIP_PIXELS),wi=N.getParameter(N.UNPACK_SKIP_ROWS),Ss=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Jt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Jt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vt),N.pixelStorei(N.UNPACK_SKIP_ROWS,At),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Rt);let Zs=G.isDataArrayTexture||G.isData3DTexture,Xt=Ce.isDataArrayTexture||Ce.isData3DTexture;if(G.isDepthTexture){let An=T.get(G),ns=T.get(Ce),Mn=T.get(An.__renderTarget),is=T.get(ns.__renderTarget);te.bindFramebuffer(N.READ_FRAMEBUFFER,Mn.__webglFramebuffer),te.bindFramebuffer(N.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let Js=0;Js<mt;Js++)Zs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,T.get(G).__webglTexture,ze,Rt+Js),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,T.get(Ce).__webglTexture,Qe,Zt+Js)),N.blitFramebuffer(vt,At,dt,ht,xt,Ot,dt,ht,N.DEPTH_BUFFER_BIT,N.NEAREST);te.bindFramebuffer(N.READ_FRAMEBUFFER,null),te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ze!==0||G.isRenderTargetTexture||T.has(G)){let An=T.get(G),ns=T.get(Ce);te.bindFramebuffer(N.READ_FRAMEBUFFER,it),te.bindFramebuffer(N.DRAW_FRAMEBUFFER,rt);for(let Mn=0;Mn<mt;Mn++)Zs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,An.__webglTexture,ze,Rt+Mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,An.__webglTexture,ze),Xt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ns.__webglTexture,Qe,Zt+Mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ns.__webglTexture,Qe),ze!==0?N.blitFramebuffer(vt,At,dt,ht,xt,Ot,dt,ht,N.COLOR_BUFFER_BIT,N.NEAREST):Xt?N.copyTexSubImage3D(yt,Qe,xt,Ot,Zt+Mn,vt,At,dt,ht):N.copyTexSubImage2D(yt,Qe,xt,Ot,vt,At,dt,ht);te.bindFramebuffer(N.READ_FRAMEBUFFER,null),te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Xt?G.isDataTexture||G.isData3DTexture?N.texSubImage3D(yt,Qe,xt,Ot,Zt,dt,ht,mt,Vt,Qt,Jt.data):Ce.isCompressedArrayTexture?N.compressedTexSubImage3D(yt,Qe,xt,Ot,Zt,dt,ht,mt,Vt,Jt.data):N.texSubImage3D(yt,Qe,xt,Ot,Zt,dt,ht,mt,Vt,Qt,Jt):G.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Qe,xt,Ot,dt,ht,Vt,Qt,Jt.data):G.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Qe,xt,Ot,Jt.width,Jt.height,Vt,Jt.data):N.texSubImage2D(N.TEXTURE_2D,Qe,xt,Ot,dt,ht,Vt,Qt,Jt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Xn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ui),N.pixelStorei(N.UNPACK_SKIP_ROWS,wi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ss),Qe===0&&Ce.generateMipmaps&&N.generateMipmap(yt),te.unbindTexture()},this.initRenderTarget=function(G){T.get(G).__webglFramebuffer===void 0&&q.setupRenderTarget(G)},this.initTexture=function(G){G.isCubeTexture?q.setTextureCube(G,0):G.isData3DTexture?q.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?q.setTexture2DArray(G,0):q.setTexture2D(G,0),te.unbindTexture()},this.resetState=function(){b=0,C=0,D=null,te.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var Nn=oe,yi=Math.PI/180,{sin:_n,cos:si,min:zf,max:Po}=Math,{clamp:xi,lerp:Ir,smoothstep:mn}=lt,sn=(i,e,t,n,s)=>mn(i,e,t)*(1-mn(i,n,s)),Zi=23;function Ro(i){let e=i.map((t,n)=>t.map((s,r)=>{let o=i[Po(n-1,0)],a=i[zf(n+1,i.length-1)];if(!n||n===i.length-1)return(a[r]-o[r])/(a[0]-o[0]);let l=(s-o[r])/(t[0]-o[0]),c=(a[r]-s)/(a[0]-t[0]);return l*c>0?2*l*c/(l+c):0}));return t=>{let n=0;for(;n<i.length-2&&t>i[n+1][0];)n++;let s=i[n],r=i[n+1],o=r[0]-s[0],a=xi((t-s[0])/o,0,1);return s.slice(1).map((l,c)=>Ir(l,r[c+1],a*a*(3-2*a))+o*a*(1-a)*((1-a)*e[n][c+1]-a*e[n+1][c+1]))}}var wh=Ro([[0,0,-43,8,0,-9.4,0,0],[1.55,-1.1,-21,5.7,5,-8.2,-4,0],[2.66,2,-5,5.6,5,-6.8,2,0],[3.72,4,10,7.6,2,-7.8,5,0],[4.34,2.5,18,9.3,5,-8.2,3,0],[5.06,.1,28,11.6,6,-6.8,2,0],[5.62,-1.4,35,12.3,10,-5.6,6,2],[5.98,-3.5,40,10.7,15,-5.7,15,7],[6.32,-6.5,45,6.2,9,-18,23,8],[6.86,-9.5,54,.1,1,-21,9,3],[7.32,-9,63,-1.55,12,-10,-8,0],[8.19,-4.5,81,-.56,14,-8.2,-12,0],[8.78,-1,92,4.8,6,-6.1,-4,0],[9.22,-1.6,99,9.5,10,-6.8,5,13],[9.71,-4.3,106,13.1,58,-7.4,8,63],[10.48,-6.5,115,14.6,139,-7,2,142],[11.04,-6.8,121,15.3,143,-6.9,-3,143],[11.69,-6.3,128.5,16.4,126,-7.8,-6,125],[12.31,-6.7,137,16.2,102,-8.5,-7,103],[12.93,-9,147,12.9,67,-11,6,73],[13.52,-9.6,156,5.75,26,-22,16,26],[13.96,-7.4,164,.28,15,-17,3,4],[14.43,-3.6,174,-1.68,18,-9.2,-12,0],[14.97,.6,185,1.1,14,-6.8,-14,0],[15.63,5.1,197,8.9,1,-6.5,-4,0],[16.41,7.1,209,14.2,-20,-7.7,5,-10],[17.07,5.1,218,16.5,-32,-7,9,-21],[17.62,4.3,225.5,17,-39,-7.3,2,-26],[18.02,6.3,231,15.4,-43,-9.4,-14,-34],[18.45,9.5,238.5,9.2,-27,-24,-24,-21],[18.96,8.3,249,.5,-15,-24,-9,-3],[19.44,4.7,259,-1.06,-16,-10.8,14,0],[19.98,1.3,269,2.7,-8,-7,12,0],[20.84,-2.7,283,12.4,1,-6.8,4,0],[21.54,-1.8,293,16.8,5,-8.3,-5,0],[23,0,313,17.2,0,-10.1,0,0]]),n3=Ro([[0,10.6,64,9.5,-153,6,0,.97],[3.5,10.6,64,9.5,-153,6,0,.95],[4.03,10,63.5,8.9,-154,4,3,.68],[4.77,8,62.4,12.1,-159,14,5,.04],[5.45,5.6,60.7,15.3,-164,5,4,0],[6.11,3.4,55.6,16.3,-169,-3,10,.12],[6.95,2.2,44,16.9,-195,0,32,.24],[7.55,6.2,37.4,17.6,-242,5,55,.33],[8.12,13.9,38.8,18.7,-308,9,51,.23],[8.83,15.7,50.4,20,-365,4,21,.08],[9.75,10.1,68,19.8,-374,-6,-5,0],[10.55,6.75,83,17.9,-365,-4,-6,.09],[11.16,7.9,96,17.3,-354,-1,-9,.07],[11.92,11.9,114,17.5,-352,2,-6,.08],[12.54,14.1,129,17.8,-359,1,6,.02],[13.33,14,150,17.3,-364,-3,12,.12],[14.42,10,181,15.7,-371,2,13,.21],[15.36,3.4,209,18.1,-376,7,20,.1],[16.05,-4,229,19.6,-388,2,31,.01],[16.82,-14.7,243,19,-456,-5,39,.28],[17.24,-17.2,243.3,18.6,-523,-1,21,.12],[17.59,-14.4,242.1,18.4,-563,-.5,10,.09],[18.07,-10.6,240.6,18.7,-598,0,6,0],[18.76,1.9,240,19.4,-624,12,-17,.15],[19.54,14.2,248,23.2,-684,14,-35,.36],[20.42,14.9,266,22.1,-745,0,-28,.29],[21.6,5,284,23,-747,3,16,.22],[23,1,296,23,-717,7,8,.34]]),Oc=(i,e)=>{let t=i*yi,n=e*yi;return new Nn(_n(t)*si(n),si(t)*si(n),_n(n))};function Vc(i){let e=i*Zi,[t,n,s,r,o,a,l]=wh(e),c=new Nn(t,n,s),h=Oc(r,o).multiplyScalar(20).add(c);return{pos:c.toArray(),target:h.toArray(),roll:a*yi,glance:l*yi}}function Sh(i){let e=mn(i,3.96,5.06),t=sn(i,5.25,5.83,6.39,6.94),n=sn(i,11.24,11.98,13.33,13.88),s=sn(i,16.96,17.56,18.31,18.89),r=t+n+s,o=sn(i,3.72,4.2,4.41,5.02)+sn(i,10.01,10.34,10.62,11.33)+sn(i,16.07,16.45,16.57,17.22),a=sn(i,5.82,6.48,7.1,7.96)+sn(i,12.45,13.55,14,14.82)+sn(i,17.7,18.39,19.14,19.89),l=sn(i,4.91,5.16,6.16,6.46)+sn(i,10.95,11.26,12.95,13.27)+sn(i,16.42,16.72,18.11,18.45);return{phase:(i-4.31)*4.91+.34*_n((i-4.31)*1.71)+.77*_n((i-4.31)*.82),lift:e,fire:r,dive:a,roar:o,warning:l,time:i}}function i3(){let i=new Nn,e=new Nn,t=new Nn,n=0,s=0,r=0,o=0,a=!1,l,c,h=-1,d=u=>u+Math.PI/2+Math.atan2(16*_n(u)*si(u),13+16*_n(u)**2);return function(f,p,g,m,x){if(!x)return a=!1,null;t.set(xi(p.x*.27,-3,3),xi(p.y,54,239),xi(p.z+6,16.7,22)),a||(a=!0,l=g,c={...m},n=s=f,i.copy(t),e.copy(p),h=-1,r=Math.atan2((g[0]-i.x)/13,(g[1]-i.y)/29),o=Math.round((g[3]*yi-d(r))/(2*Math.PI))*2*Math.PI);let _=xi(f-s,0,.105),S=f-n;s=f,i.lerp(t,1-Math.exp(-_*1.52));let E=mn(S,0,1.9),A=r+S*.636,M=_n(A),w=si(A),v=Math.floor(A/Math.PI),y=A-v*Math.PI,P=i.z+2*si(2*A+.5),b=12+22*w*w,C=[i.x+13*M,i.y+29*w,P,(d(A)+o)/yi,-6*_n(2*A+.5),b,.13+.17*w*w];for(let V=0;V<7;V++)g[V]=Ir(l[V],C[V],E);let D=1-mn(p.distanceTo(i),24,47);(v!==h||y<.49)&&(e.copy(p),e.z+=1.05,h=v);let L=sn(y,0,.21,.31,.56),U=sn(y,.45,.78,1.09,1.42)*D;return m.phase=c.phase+4.72*S+.24*_n(2.37*S),m.time=f,m.warning=0,m.dive=0,m.lift=Ir(c.lift,1,E),m.fire=Math.min(1,c.fire*(1-mn(S,.1,.82))+U*E),m.roar=Ir(c.roar,L,E),{transition:E,mark:e,attack:sn(y,.31,.53,1.4,1.8)}}}function Uf({root:i,head:e,jaw:t,body:n,U:s,firelight:r,updateFire:o}){let a=new St,l=new Nn,c=new Nn,h=new Nn,d=new Nn,u=new Nn,f=new Nn,p=new Nn,g=new Nn,m=new Nn,x=new Nn,_=new Nn,S=.53;i.scale.setScalar(S),e.scale.setScalar(.71);let E={},A=i3();function M(w,v,y,P=!1,b=null){let C=b?.signals.time??v*Zi,D=b?.signals||Sh(C),L=b?.flight||n3(C),U=A(w,y?.position,L,D,P&&!b),{phase:V,lift:R,fire:z,roar:B}=D,[Z,se,he,fe,_e,Ie,Y]=L,ie=-.54*si(V-.65)*R*(1-Y);i.position.set(Z,se,he+ie+.17*_n(2.6*w)*(1-R)),i.rotation.set((_e+2.44*_n(V-.47)*R)*yi,Ie*yi,-fe*yi,"ZXY"),a.copy(i.quaternion).invert();let pe=y?.position||p.set(...wh(C));if(b)u.copy(b.aim),p.copy(u);else{let[q,re,Me]=wh(C);p.set(q,re,Me),C<8?u.set(1.56-3.8*mn(C,5.6,6.7),zf(re+.72,36.7),11.77+.39*_n(3*C)):C<15?u.set(-4.6+4.7*mn(C,11.93,13.47),re+6+12*mn(C,11.28,13.43),16.1-6.9*mn(C,12.31,13.69)):u.set(10+5*mn(C,17.56,18.49),231+8*mn(C,17.03,18.52),15.6-1.1*mn(C,17.54,18.43));let F=sn(C,4.73,5.49,6.82,7.8)+sn(C,10.76,11.73,13.95,14.6)+sn(C,16.45,17.23,18.83,19.67);p.lerp(u,F)}U&&(u.lerp(U.mark,U.transition),p.lerp(m.lerpVectors(pe,U.mark,U.attack),U.transition)),f.copy(p).sub(i.position).applyQuaternion(a);let we=1-sn(C,6.25,7.18,8.35,9.85)-sn(C,13.86,14.72,16.89,17.39)-mn(C,18.45,19.52);b&&(we=b.attention),U&&(we=Ir(we,mn(f.y,-9,6),U.transition));let be=xi(Math.atan2(f.x,Math.max(4.8,f.y)),-1.33,1.33)*we,$=1.15+2.4*(1-R)+1.21*B+.64*_n(2.55*w)+.4*si(V)*R,ue=be*.51;e.position.set(17.8*_n(ue),17.8*si(ue),$+xi(f.z*.37,-3.4,2.36)*we),f.addScaledVector(e.position,-S);let X=xi(Math.atan2(f.x,Po(2.3,f.y)),-1.62,1.62)*we,O=xi(Math.atan2(f.z,Po(3.7,Math.hypot(f.y,f.x))),-.72,.6)*we,H=.046+.4*z+.32*B+.019*(1+_n(w*4.3))+.042*R;e.rotation.set(O+.14*H+.012*si(3.4*w)+.08*B,-Ie*yi*.59+.043*_n(2.45*w),-X+.018*_n(2.03*w),"ZXY");let j=z*(.982+.018*si(w*26.4)),Q=Po(B*.72,D.warning||0)*(1-z),N=.26*_n(w*2.08+.28*_n(.89*w))+.13*si(V-.14)*R+.89*Q-.21*z,ee=H+.176*Q*(1-B);t.rotation.x=-ee,s.time.value=w,s.jawAngle.value=-ee,s.blast.value=j,s.charge.value=Q,r.position.z=-.53-5.81*ee,r.scale.setScalar(1.45+j*12.3+Q*5.2),e.localToWorld(c.set(0,13.95,-.46-H*5.81)),e.localToWorld(_.set(0,8.1,-.53-H*3.84)),s.tip.value.lerpVectors(c,_,.25),e.getWorldPosition(g),s.throatPoint.value.copy(_),e.worldToLocal(m.copy(pe));for(let q=-1;q<=1;q+=2){f.set(q*m.x-3.94,m.y-5.88,m.z-2.24).normalize();let re=mn(f.y,-.47,.19),Me=.67488*f.x-.73793*f.y;s.gaze.value.setComponent(q+1,Ir(-.24,.65*Me,re)),s.gaze.value.setComponent(q+2,.74*f.z*re)}let J=w%12.74,ae=sn(J,1.53,1.616,1.66,1.81)+sn(J,7.66,7.753,7.78,7.95)+sn(J,11.42,11.5,11.535,11.69);s.blink.value=ae*(1-Po(Q,z))+.12*z,d.set(0,1,-H*.18).applyQuaternion(e.quaternion).applyQuaternion(i.quaternion).normalize(),l.copy(u).sub(c).normalize();let te=l.dot(d);l.lerp(d,b?1-mn(te,.17,.75):1-.97*mn(te,.48,.94)).normalize();let I=xi(c.distanceTo(u)*1.15+5.2,12,b?64:43);s.fireEnd.value.copy(x.copy(l).multiplyScalar(I*j).add(c)),o({time:P?w:C,origin:c,throat:_,direction:l,length:I,power:j,scale:S}),n({phase:V,fold:Y,bank:Ie*yi,turn:be,lift:R,time:w,breath:N,inhale:Q});let T=c.distanceTo(pe);return h.set(1,0,0),y&&h.applyQuaternion(y.quaternion),m.copy(c).sub(pe).normalize(),Object.assign(E,{outside:!1,impact:0,impactPan:0,skim:0,overhead:0,escaped:0,arch:0,bank:0,rush:0,sunset:0,breach:0,climb:0,hold:0,pull:0,shade:0,hush:0,origin:c,tip:s.fireEnd.value,contact:b?.contact},D,{phase:V,fold:Y,pan:xi(m.dot(h),-1,1),near:1-mn(T,5,50),warmth:j*(1-mn(T,5,b?50:36)),position:g}),E}return{animate:M,state:E}}var{smoothstep:xs,clamp:Th,lerp:s3}=lt,kf=Math.PI/180,bn=(i,e,t,n,s)=>xs(i,e,t)*(1-xs(i,n,s)),Li=60,Ah=[["\u5317\u5EAD\u82B1\u56ED",0,.62],["\u5854\u95F4\u8FFD\u9010",3.1,4.83],["\u949F\u697C\u6025\u8F6C",9.5,10.65],["\u53CC\u5854\u7A81\u56F4",14.3,16.55],["\u5854\u697C\u4E0A\u7A7A",20.1,21.82],["\u5E06\u8239\u4E0A\u7A7A",24,24.5],["\u9ED1\u6E56\u4FEF\u51B2",24.95,25.24],["\u8D34\u6E56\u63A0\u5F71",29.14,29.4],["\u6E56\u9762\u907F\u706B",30.37,31.05],["\u7130\u4E0B\u75BE\u9A70",34.36,35.36],["\u6865\u4E0B\u7A7F\u884C",36.03,36.46],["\u56DE\u671B\u77F3\u6865",37.44,39.67],["\u5DE8\u9F99\u8D8A\u6865",40.64,42.63],["\u5CED\u58C1\u5347\u7A7A",44.12,46.64],["\u7A7F\u8D8A\u4E91\u6D77",47.74,48.58],["\u66AE\u5149\u57CE\u5821",50.75,54.8],["\u6E56\u4E0A\u5168\u666F",58.5,Li]],Bf=Ro([[0,0,64,15.8,0,-8.8,0,0],[1.02,-2,84,26.5,-18,-7.6,13,-3],[2,-13,103,33,-52,-9.2,22,-4],[2.91,-29,108,35,-89,-11,24,23],[3.65,-35,98,37,-111,-8.3,8,52],[4.3,-33,85,38.5,-120,-6,2,64],[4.94,-30,73,38.5,-122,-6.6,-3,63],[5.46,-29,64,35.4,-141,-12,-19,40],[6.13,-32,52,33.5,-156,-10.5,-8,-6],[7.14,-44,37,39,-170,-8.6,18,-4],[8.06,-45,17,41,-207,-13,26,-5],[8.89,-34,3,40,-250,-15,19,-6],[9.85,-12,0,37,-291,-11,17,-6],[10.72,3,12,39.5,-309,-9.4,-10,0],[11.38,12,23,41.7,-290,-6.9,-9,-4],[12.12,25,24,39,-276,-6.2,-11,-23],[12.91,40,18,33,-202,-14,-32,9],[13.72,41,2,32,-137,-11.6,-27,10],[14.48,30,-7,34,-98,-10.3,-14,0],[15.22,14,-6,34,-102,-9.8,12,-4],[15.95,0,-14,32,-152,-12,24,-5],[16.68,-1,-29,30,-213,-9.5,19,-12],[17.44,10,-41,32.5,-258,-7,7,-18],[18.13,24,-46,33.7,-238,-6.3,-4,18],[18.73,37,-45,27,-241,-14,15,36],[19.45,54,-37,26,-307,-10,28,1],[20.5,66,-12,46,-389,-6.8,17,-43],[21.48,61,12,68,-399,-8.4,8,-19],[22.25,51,28,80,-397,-14,-12,-15],[23.15,49,43,84,-361,-19,-24,-25],[24.03,62,51,87,-283,-15,-25,-7],[24.95,84,35,90,-188,-8,-15,32],[25.36,90,25,91,-163,-6.2,-5,34],[25.95,91,23,91.4,-162,-9.5,2,28],[26.26,95,15,87,-176,-21,8,14],[26.72,102,-1,73,-196,-52,14,3],[27.47,112,-26,41,-203,-65,5,0],[28.25,126,-55,-1,-203,-51,-7,0],[28.83,135,-78,-21,-187,-27,-14,0],[29.22,139,-94,-27.32,-186,-7.6,-10,0],[29.47,141,-104,-26.92,-184,-6.8,-8,0],[30.1,143,-130,-27.24,-166,-9.5,-19,1],[30.72,131,-151,-27.32,-133,-7.2,-21,-6],[31.45,104,-163,-27.13,-115,-6.8,-13,-22],[32.05,82,-154,-27.3,-43,-10.3,-26,5],[32.57,71,-136,-27.26,-9,-9.5,-9,2],[33.31,70,-105,-27.22,12,-5.8,9,29],[33.93,55,-83,-27.37,-23,-8.4,23,31],[34.58,39,-76,-27.13,-110,-9,34,5],[34.99,32,-86,-27.22,-183,-6.5,19,-11],[35.43,31,-102,-27.27,-196,-5.7,4,-19],[35.79,30.7,-116,-27.39,-185,-6.4,-4,-8],[36.02,29.8,-124,-27.42,-156,-9,-24,8],[36.3,24.6,-133,-27.34,-112,-7.5,-39,5],[36.53,16,-135.6,-27.24,-94,-6.8,-20,1],[36.9,0,-135.93,-27.31,-89,-7,-3,0],[37.18,-12,-135.6,-27.27,-86,-8.9,4,0],[37.61,-31,-134,-27.13,-88,-9.3,-3,-2],[38.18,-51,-131,-24.9,-68,-8,-10,11],[38.85,-62,-128,-18.8,-7,-6.8,-10,75],[39.64,-68,-126,-13.5,78,-6,-2,151],[40.56,-70,-125,-6.8,83,-6.7,0,148],[41.36,-72,-124,5.8,83,-6.3,2,138],[42.14,-73,-122,16.5,84,-6.1,1,125],[42.88,-74,-119,22.2,81,-14.8,6,107],[43.38,-74,-115,24.4,70,-30,8,83],[43.95,-72,-107,26,39,-18,17,30],[44.58,-65,-87,26.7,28,-12,12,0],[45.35,-64,-56,26.4,25,-10.6,-4,0],[46.11,-67,-27,29,39,-8,-8,2],[46.86,-69,-11,38,49,-9,8,0],[47.6,-68,0,59,52,-13,15,1],[48.4,-64,9,90,47,-19,10,6],[49.22,-60,22,119,50,-26,-23,9],[49.88,-58,33,136,62,-36,-26,22],[50.88,-67,38,139,96,-55,-8,14],[52.16,-89,31,131,96,-45,7,11],[53.8,-111,3,116,76,-32,9,7],[55.54,-118,-45,99,57,-21,6,4],[57.4,-110,-96,87,42,-14,3,2],[58.9,-97,-126,80,32,-11,1,1],[60,-88,-137,78,26,-10,0,0]]);function Of(i){let[e,t,n,s,r,o,a]=Bf(i),l=new oe(e,t,n),c=Oc(s,r),h=Ah.reduce((d,[u,f])=>i>=f?u:d,"");return{p:l,target:c.multiplyScalar(18).add(l),roll:o*kf,glance:a*kf*s3(.6,1,xs(Math.abs(a),50,130)),name:h}}var r3=Ro([[0,9,54,57,-22,-11,-15,.13],[1,-11,104,45,-32,-14,-19,.03],[2,-36,127,40,-75,-4,-27,0],[2.98,-61,120,38,-129,2,-31,.08],[3.92,-63,91,40,-175,1,-24,.07],[4.54,-58,73,43,-210,-6,-18,.04],[5.18,-53,59,43,-250,-6,-13,.14],[5.97,-42,51,59,-216,25,21,.29],[6.92,-39,37,84,-169,16,24,.21],[7.95,-50,16,91,-191,3,-33,0],[8.98,-31,-5,84,-247,-11,-31,.03],[10,4,7,83,-304,-22,-26,.07],[10.91,36,33,67,-273,-20,17,.18],[11.55,58,36,52,-188,-15,33,.08],[12.17,61,27,47,-117,-12,21,.12],[12.89,64,18,49,-154,-1,-26,.24],[13.67,78,12,53,-263,12,-37,.1],[14.51,95,24,60,-318,13,-23,.02],[15.56,103,36,63,-232,-11,34,.02],[16.67,79,-13,47,-161,-14,28,.1],[17.46,66,-42,41,-140,-10,11,.07],[18.22,50,-68,39,-73,-9,24,.08],[18.98,32,-65,37,-15,1,27,.06],[19.81,31,-42,46,7,24,23,.13],[20.71,35,-4,73,8,24,12,.18],[21.95,37,43,79,3,-3,-8,.02],[23.03,46,65,82,89,7,30,0],[24.04,61,43,95,172,4,19,.07],[25,57,4,97,161,-10,-23,.18],[25.71,72,-7,94,105,-13,-19,.09],[26.44,90,-20,90,88,-14,15,.08],[27.37,99,-42,55,168,-42,21,.23],[28.49,107,-78,21,170,-36,11,.15],[29.34,87,-113,4,208,-18,11,.06],[30.05,78,-152,-5,192,-8,-14,.06],[30.68,84,-181,-11,100,-11,-31,.07],[31.35,102,-190,-12,33,-11,-29,.12],[32.14,117,-158,8,7,17,-24,.19],[32.93,114,-108,12,-25,-11,-21,.07],[33.47,98,-78,-6,-64,-16,-18,.06],[34.03,78,-70,-7,-118,-11,-27,.09],[34.54,65,-89,2,-159,-3,-17,.2],[35.11,57,-121,-5,-165,-17,3,.09],[35.64,50,-144,-12,-123,-13,22,.07],[36.05,44,-149,-12,-65,-5,23,.09],[36.51,37,-144,-2,-36,32,31,.19],[37.15,38,-124,8,14,11,26,.24],[38.13,57,-99,16,36,2,8,.11],[38.94,77,-101,12,136,-14,32,.19],[39.75,64,-131,1,231,-17,30,.25],[40.52,34,-119,-10,279,13,6,.48],[41.17,20,-118,5,267,51,-4,.36],[41.85,4,-118,20,268,12,-7,.09],[42.55,-22,-117,17,270,-16,-8,.01],[43.22,-55,-114,6,269,-8,2,.02],[43.82,-86,-111,4,285,13,15,.03],[44.78,-122,-84,21,333,27,21,.12],[46.1,-126,-24,62,377,31,14,.04],[47.85,-102,34,85,361,8,-15,.16],[49.8,-121,94,90,327,11,-17,.08],[53,-211,147,128,288,19,-9,0],[60,-439,232,198,289,14,-2,.02]]),Vf=[[4.4,5.86,[-34,72,39],[-27,49,39],1],[11.45,12.82,[26,19,41],[46,13,39],-1],[17.54,19.08,[18,-47,33],[48,-43,34],-1],[25.18,26.77,[94,20,85],[114,-12,84],1],[30.5,31.76,[121,-168,-28],[87,-170,-28],1],[32.97,34.32,[72,-92,-28],[41,-72,-28],-1],[35.14,36.49,[26,-113,-23.8],[22,-135,-23.75],1]],Eh=i=>Vf.find(([e,t])=>i>=e-.8&&i<t)?.[4]||1,o3=Sh(Zi).phase;function Gf(i){let e=null,t=r3(i),[n,s,r,,,o]=Bf(i),a=1-xs(r,-26.62,-23.9),l=a*bn(i,28.88,29.47,37.85,39.51),c=bn(i,35.34,35.79,36.18,36.64),h=bn(i,36.47,36.76,37.04,37.37),d=bn(i,37.52,38.68,40.48,41.23),u=Math.max(bn(i,36.86,38.28,40.45,41.12),xs(i,44.25,47.75)),f=bn(i,24.94,25.39,25.95,26.48),p=bn(i,28.74,29.19,29.34,29.92),g=bn(i,40.52,41.73,43.55,44.34),m=bn(i,45.86,46.92,48.69,50.03),x=xs(i,47.1,50.78),_=bn(i,43.09,43.43,43.62,44.05),S=new oe(n,s,r),E={outside:!0,time:Zi+i,phase:o3+4.63*i+.51*Math.sin(i*1.86),lift:1,hold:f,pull:p,breach:g,climb:m,sunset:x,shade:_,hush:d,backlight:xs(i,37,38.16),cloudPass:bn(i,44.92,46.97,49.22,50.76),fire:0,roar:bn(i,40.53,41.31,42.84,43.88),warning:0,impact:0,skim:a,rush:l,overhead:c,arch:h,escaped:u,bank:Th(o/37,-1,1),dive:bn(i,25.9,26.98,28.96,29.71)};for(let[w,v,y,P]of Vf){if(i<w-1.35||i>v+.9)continue;E.roar=bn(i,w-1.25,w-.74,w-.49,w+.01),E.fire=bn(i,w,w+.44,v-.42,v),E.warning=bn(i,w-.61,w-.26,v-.67,v-.38);let b=Th((i-w)/(v-w),0,1),C=new oe().fromArray(y).lerp(new oe().fromArray(P),b);S.lerp(C,bn(i,w-1.23,w-.08,v,v+.69)),y[2]===-28?(E.impact=bn(i,w+.29,w+.78,v-.14,v+.26),e=new oe(...y).lerp(new oe(...P),Th((i-w-.21)/(v-w),0,1))):E.dive=Math.max(E.dive,bn(i,w+.13,w+.74,v-.04,v+.69))}let A=Oc(t[3],t[4]),M=xs(A.dot(S.clone().sub(new oe(t[0],t[1],t[2])).normalize()),-.6,.44);return E.dive=Math.max(E.dive,c),{flight:t,signals:E,aim:S,attention:M,contact:e}}var ys=Math.PI,Gc=ys*2;function Hf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new an(n);return s.anisotropy=4,s}function a3(){return Hf(768,1024,i=>{i.fillStyle="#000",i.fillRect(0,0,768,1024);for(let e=0;e<24;e++){i.save(),i.translate(e%6*128,Math.floor(e/6)*256);let t=e%5;i.fillStyle=t===3?"#040":"#0b0",i.fillRect(9,49,110,70),i.strokeStyle=i.fillStyle=t===2?"#8a0000":t===4?"#b50000":"#ed0000",i.lineWidth=2,t!==2&&i.strokeRect(11,49,106,70);let n=(s,r=2)=>i.fillRect(9,s,110,r);for(let s of t===2?[18,42,124,236]:[12,18,42,124,217,236,241])n(s,s===42||s===217?3:1.7);if(e%3)for(let s of[34,132,207])n(s);if(i.textAlign="center",i.font="bold 15px Georgia,serif",i.fillText(["ASTRA","HISTORIA","HERBAE","LUMEN","NOCTIS","AURUM","LIBER","SYLVA"][e%8],64,70,92),i.font="bold 24px Georgia,serif",i.fillText(["V","VI","III","XII","II","XIV","IV","IX","XI"][e%9],64,102),i.translate(64,170),t===4)i.rotate(-ys/2),i.font="bold 20px Georgia,serif",i.fillText("CODEX",0,6,63);else if(t===1)i.beginPath(),i.moveTo(0,-25),i.lineTo(26,0),i.lineTo(0,25),i.lineTo(-26,0),i.closePath(),i.stroke(),i.fillRect(-5,-5,10,10);else if(t!==2){e%4<2&&i.strokeRect(-42,-30,84,60);for(let s=0;s<4+e%6;s++)i.rotate(Gc/(4+e%6)),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(-11,9,0,25),i.quadraticCurveTo(11,9,0,0),i.stroke();i.fillRect(-4,-4,8,8)}i.restore()}})}function c3(i){let e=new gt,t=[],n=[],s=[],r=(l,c,h,d,u,f)=>{let p=t.length/3;t.push(...l,...c,...h,...d),n.push(u,0,f,0,f,1,u,1),s.push(p,p+1,p+2,p,p+2,p+3)},o=[[.05,.5],[0,.29],[0,-.29],[.05,-.5]];for(let l=0;l<3;l++){let c=o[l],h=o[l+1];r([...c,0],[...h,0],[...h,1],[...c,1],.5-c[1],.5-h[1])}for(let l of[-.5,.5])r([.05,l,0],[1,l,0],[1,l,1],[.05,l,1],2,3);for(let l of[0,1])r([.04,.5,l],[.04,-.5,l],[1,-.5,l],[1,.5,l],4,5);e.setAttribute("position",new Ke(t,3)),e.setAttribute("uv",new Ke(n,2)),e.setIndex(s);let a=new at({side:pt,uniforms:{stamp:{value:a3()},grain:{value:i}},vertexShader:`
      varying vec2 st;
      varying vec3 world,base,die;
      void main(){
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        st=uv;world=p.xyz;
        vec2 axis=normalize(instanceMatrix[0].xy);
        float y=dot(p.xy,vec2(-axis.y,axis.x));
        float clearance=.75-abs(mod(y+.75,1.5)-.75);
        base=instanceColor*(.56+.44*smoothstep(.045,.24,clearance));
        float n=floor(24.*fract(dot(instanceMatrix[3].xy,vec2(3.835,5.124))));
        die=vec3(mod(n,6.),floor(n/6.),length(instanceMatrix[2].xyz));
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D stamp,grain;
      varying vec2 st;
      varying vec3 world,base,die;
      void main(){
        vec3 V=cameraPosition-world;
        float dist=length(V);
        float corner=.314159265*floor(atan(world.y,world.x)/.314159265+.5);
        vec3 lamp=vec3(12.61*cos(corner),12.61*sin(corner),6.*floor(world.z/6.)+2.23)-world;
        float light=10./(2.+dot(lamp,lamp));
        float farShade=smoothstep(5.,29.,dist);
        vec3 glow=vec3(.094,.135,.23)+vec3(.84,.486,.265)*light;
        float band=.57+.43*sin(3.14159*fract(world.z/6.));
        glow*=band*(.76+.24*cos(corner*4.+world.z*.26));
        glow=mix(glow,vec3(.066,.124,.241)+glow*.27,farShade*.9);
        vec3 col=base;
        float h=st.y;
        float g=texture2D(grain,vec2(dot(world.xy,vec2(1.73,2.17)),world.z*2.33)).r;
        if(st.x<1.5){
          float u=st.x;
          vec2 plate=texture2D(stamp,(die.xy+vec2(.038+u*.924,.019+h*.962))/vec2(6.,4.)).rg;
          float roll=sin(3.14159*u);
          float band=min(abs(h-.51),min(abs(h-.164),abs(h-.845)));
          float ridge=1.+.36*exp(-180.*abs(band-.012))-.43*exp(-142.*band);
          float spec=pow(max(0.,1.-abs(u-.32-.12*dot(normalize(V.xy),vec2(-sin(corner),cos(corner))))),9.);
          col*=1.-.81*plate.g;
          col=mix(col,vec3(.88,.545,.218),plate.r*.87);
          col*=ridge*(.45+.65*roll);
          col+=vec3(.1,.07,.04)*spec;
          col*=.42+.58*smoothstep(0.,.111,h);
          col*=1.-.74*smoothstep(.336,.651,h*die.z);
        }else if(st.x<3.5){
          col*=.77-.5*(st.x-2.);
        }else{
          float x=st.x-4.;
          if(x>.08&&x<.92&&h>.04&&h<.98)
            col=vec3(.48,.333,.17)*(.91+.09*cos(173.*x));
          col*=.66-.36*h;
        }
        col*=glow*(.704+.641*g)*(1.-.38*farShade);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`});return[e,a]}var Wf=[[-1.3,3.42],[0,3.86],[1.3,3.42]],qf=[[-1.31,4.15,.463],[0,4.585,.631],[1.31,4.15,.463]];function l3(){let i=Hf(912,1080,t=>{t.translate(456,1144),t.scale(200,-200);let n=(l,c,h,d,u,f=.014)=>{t.beginPath(),t.arc(l,c,h,0,Gc),d&&(t.fillStyle=d,t.fill()),u&&(t.lineWidth=f,t.strokeStyle=u,t.stroke())},s=["#346387","#5395a5","#22496f","#458398","#4d91a2","#709ead","#284c72","#37738b","#337292"],r="#122039",o="#b59960";t.fillStyle="#111827",t.fillRect(-2.3,.31,4.6,5.44);for(let[l,c]of Wf){t.save(),t.translate(l,0),t.beginPath(),t.moveTo(-.56,.58),t.lineTo(-.56,c-.86),t.quadraticCurveTo(-.54,c-.405,0,c),t.quadraticCurveTo(.54,c-.405,.56,c-.86),t.lineTo(.56,.58),t.closePath(),t.clip();for(let h=0;h<23;h++)for(let d=-3;d<4;d++){let u=d*.245+h%2*.1225,f=.47+h*.164;t.beginPath(),t.moveTo(u-.1225,f),t.lineTo(u,f+.164),t.lineTo(u+.1225,f),t.lineTo(u,f-.164),t.closePath(),t.fillStyle=s[(d*d+h*13+h*d+90)%9],t.fill(),t.lineWidth=.012,t.strokeStyle=r,t.stroke(),d===0&&h%4===2&&n(u,f,.045,"#e6c887",r)}for(let h of[-1,1])t.fillStyle=o,t.fillRect(.47*h,.55,.022,c-1.31),t.fillStyle=r,t.fillRect(.445*h,.55,.014,c-1.38);for(let h of[1.28,2.265]){n(0,h,.287,"#18304c",o,.024);for(let d=0;d<8;d++){let u=d*Gc/8;n(Math.cos(u)*.152,h+Math.sin(u)*.152,.079,d%2?"#a1dee0":"#518bb3",o,.012)}n(0,h,.084,"#e1ca8a",r)}t.restore()}for(let[l,c,h]of qf){n(l,c,h,"#183958",o,.028);for(let d=0;d<12;d++)t.save(),t.translate(l,c),t.rotate(d*Gc/12),t.beginPath(),t.moveTo(0,h*.21),t.bezierCurveTo(-h*.24,h*.42,-h*.17,h*.78,0,h*.92),t.bezierCurveTo(h*.17,h*.78,h*.24,h*.42,0,h*.21),t.fillStyle=d%2?"#5fa0b8":"#9ccfd0",t.fill(),t.strokeStyle="#17233c",t.lineWidth=.018,t.stroke(),n(0,h*.67,h*.063,"#ffe0a2",r,.009),t.restore();n(l,c,h*.255,"#447e9b",o,.024),n(l,c,h*.14,"#fbe7b6",r)}let a=t.createRadialGradient(0,3.3,.2,0,3.3,3.2);a.addColorStop(0,"#71d7ed30"),a.addColorStop(.68,"#0b294411"),a.addColorStop(1,"#020918c0"),t.fillStyle=a,t.fillRect(-2.28,.32,4.56,5.4)});i.colorSpace=en;let e=new Wt(4.56,5.4);return e.rotateX(ys/2),e.rotateZ(-ys/2),[e,new rn({map:i,side:pt})]}function Xf({scene:i,wood:e,metal:t,light:n,grainTex:s,put:r,beam:o,flare:a,cube:l,ball:c,xyz:h,v:d}){let E=[6498344,9652012,5582885,3428434,4150885,8533041,7349546,7490357,3942453,11498821,2642005,7488559,9197106,5784882],A=9795,M=()=>(A=Math.imul(1664525,A)+1013904223>>>0)/4294967296,w=()=>E[Math.floor(M()*E.length)],v=[1,1,1],y=ys/10,P=Math.tan(y/2),[b,C]=l3(),[D,L]=c3(s);C.color.setRGB(1.09,1.39,1.65);let U=new Tn(D,L,560*3*16),V=new Kt,R=new wt,z=0,B=(O,H=8)=>new gi(O.map(j=>new tt(...j)),H).rotateX(ys/2),Z=B([[.044,.39],[.018,.555],[.053,.866],[.023,.94],[.026,1.12],[.048,1.175]],5),se=B([[.224,.168],[.224,.335],[.149,.47],[.125,.635],[.116,3.28],[.162,3.38],[.186,3.55],[.235,3.63],[.235,3.79]],10),he=B([[.18,0],[.203,.041],[.153,.078],[.053,.188],[.022,.255],[0,.27]]),fe=B([[.236,0],[.236,.032],[.118,.201],[.118,.224],[0,.223]],12),_e=new Yi(1),Ie=new Hn(1,.056,4,20).rotateY(ys/2),Y=new Mt().makeBasis(d(0,1,0),d(0,0,1),d(1,0,0));function ie(O,H){return new wr(O,{depth:H,curveSegments:8,bevelEnabled:!1}).applyMatrix4(Y)}let pe=13.04*P,we=ie(new Xi().moveTo(-pe,5.91).lineTo(-pe,3.67).bezierCurveTo(-1.9,4.53,-1.34,5.19,0,5.62).bezierCurveTo(1.34,5.19,1.9,4.53,pe,3.67).lineTo(pe,5.91).closePath(),.29),be=ie(new Xi().moveTo(-pe,3.67).bezierCurveTo(-1.9,4.53,-1.34,5.19,0,5.62).bezierCurveTo(1.34,5.19,1.9,4.53,pe,3.67).lineTo(pe,3.96).bezierCurveTo(1.88,4.77,1.28,5.37,0,5.72).bezierCurveTo(-1.28,5.37,-1.88,4.77,-pe,3.96).closePath(),.042),$=ie(new Xi().moveTo(-.615,-.865).quadraticCurveTo(-.59,-.4,0,.068).quadraticCurveTo(.59,-.4,.615,-.865).lineTo(.55,-.865).quadraticCurveTo(.54,-.405,0,0).quadraticCurveTo(-.54,-.405,-.55,-.865).closePath(),.142),ue=new Xi().moveTo(12.69,-12.69*P).lineTo(15.86,-15.86*P).lineTo(15.86,15.86*P).lineTo(12.69,12.69*P).closePath(),X=new wr(ue,{depth:.314,bevelEnabled:!1});for(let O=0;O<20;O++)for(let H=0;H<5;H++){let j=O*y,Q=j+y/2,N=H*6,ee=Math.cos(Q),J=Math.sin(Q),ae=(F,K,le)=>d(F*ee-K*J,F*J+K*ee,N+le),te=(F,K,le,Re,xe,ce,Ee=v)=>r(i,F,K,ae(le,Re,xe),Ee,ce,Q),I=(F,K,le,Re,xe,ce,Ee,We=e)=>te(l,We,F,K,le,Ee,[Re,xe,ce]),T=(F,K,le,Re,xe=t)=>o(i,ae(...F),ae(...K),le,Re,xe),q=(F,K)=>h(j,F,N+K),re=(F,K,le,Re,xe=e,ce=v)=>r(i,F,xe,q(K,le),ce,Re,j),Me=(O+2*H)%5===2;te(X,e,0,0,-.13,8998962);for(let[F,K,le,Re,xe,ce]of[[12.704,.025,.22,.31,3284507,e],[12.645,.156,.207,.066,8998962,e],[12.619,.104,.127,.021,13013586,t],[12.641,-.091,.154,.047,8606515,t],[12.732,.333,.132,.129,5385762,e],[12.732,.4,.108,.04,8606515,t],[12.732,1.178,.11,.051,8606515,t],[12.732,1.263,.151,.127,8998962,e],[12.732,1.325,.134,.033,13013586,t]])I(F,0,K,le,2*F*P+.015,Re,xe,ce);for(let F=1;F<12;F++){let K=(F/6-1)*12.732*P;te(Z,F%3?t:e,12.732,K,0,F%3?4076331:8998962,F%3?v:[1.65,1.65,1]),F%3===0&&(I(12.732,K,.248,.156,.153,.172,5385762),te(_e,t,12.732,K,.857,13013586,[.095,.095,.137]))}te(we,e,12.927,0,0,5385762),te(be,t,12.889,0,0,8606515);for(let F of[-1,1])te(Ie,t,12.903,F*1.604,5.325,8606515,[1,.232,.232]),te(_e,t,12.91,F*1.604,5.325,13013586,[.063,.127,.166]);re(se,13.194,0,5385762);for(let[F,K]of[[.415,.187],[.632,.15],[3.31,.154],[3.585,.226]])o(i,q(13.194,F),q(13.194,F+.054),K,8606515);re(l,13.194,3.732,8998962,e,[.47,.48,.159]),re(l,14.369,5.703,5385762,e,[2.78,.236,.39]),o(i,q(12.61,.18),q(12.61,1.983),.053,8606515),re(l,12.851,1.249,5385762,e,[.55,.144,.135]),o(i,q(12.61,1.72),q(13.19,1.38),.039,8606515),o(i,q(12.61,1.916),q(12.61,1.985),.177,13013586),re(he,12.61,2.487,8606515,t),re(c,12.61,2.232,16768922,n,[.127,.127,.287]);for(let F=0;F<4;F++){let K=h(j+F*ys/2,.143,0);o(i,q(12.61,1.97).add(K),q(12.61,2.49).add(K),.013,4076331)}if(a(q(12.444,2.23),16752963,1.21),I(15.87,0,3,.206,5.082,6,3284507),re(l,15.61,3,5385762,e,[.649,.293,5.88]),I(15.477,0,5.567,.686,4.84,.38,5385762),I(15.095,0,5.448,.119,4.814,.076,8998962),Me){te(b,C,15.702,0,3.02,16777215),I(15.42,0,.511,.76,4.65,.159,5385762);for(let[F,K]of Wf){te($,t,15.532,F,K,8606515);for(let le of[-1,1])I(15.582,F+le*.581,(K-.86+.58)*.5,.18,.072,K-.86-.58,8606515,t)}for(let[F,K,le]of qf)te(Ie,t,15.635,F,K,13013586,[1,le,le]);for(let F of[-1,1])I(15.384,F*2.115,2.997,.63,.244,4.94,5385762);a(ae(15.15,0,3.17),4684184,3.25)}else{for(let F of[-2.25,-.75,.75,2.25]){I(15.415,F,2.96,.66,.102,5.04,5385762),I(15.084,F,3.014,.049,.062,4.983,8998962);for(let K of[.55,5.293])I(15.057,F,K,.081,.148,.148,8606515,t)}I(15.411,0,.353,.702,4.555,.295,5385762);for(let F=0;F<=7;F++){let K=.472+F*.694;if(I(15.459,0,K,.61,4.575,.064,5385762),I(15.146,0,K,.045,4.574,.042,8998962),F===7)break;for(let le of[-1.5,0,1.5]){let Re=-.687,xe=.687,ce=(H+F+O)%2?1:-1;for(;Re<xe-.083;){let Ee=.085+M()*.084,We=.391+M()*.203,Ze=M()<.35?2+Math.floor(M()*4):1,qe=w(),ot=M()*.106;for(let Te=0;Te<Ze&&Re+Ee<xe;Te++){let je=Ze===1&&M()<.144&&xe-Re>Ee+.235?(.134+.198*M())*ce:0,$e=Math.abs(Math.sin(je))*We;V.position.copy(ae(15.251+ot+M()*.026,le+ce*(Re+Ee/2+$e),K+.032+Math.abs(Ee*Math.sin(je))*.5)),V.rotation.set(je,0,Q,"ZYX"),V.scale.set(.367+M()*.035,Ee,We+.015*M()),V.updateMatrix(),U.setMatrixAt(z,V.matrix),U.setColorAt(z++,R.setHex(qe).multiplyScalar(.84+.31*M())),Re+=Ee+.006+$e}if(Re+=M()<.085?.084+M()*.099:.009,Re+Ee>=xe&&xe-Re<.126)break}}}}if(!Me&&(O+H*3)%4===0){let F=-1.17+M()*2.34;T([14.965,-2.25,4.81],[14.965,2.25,4.81],.031,8606515);for(let K of[-2.25,2.25])I(15.081,K,4.81,.264,.075,.074,8606515,t);for(let K of[-1,1]){let le=F+K*.308;T([13.852,le,.21],[14.965,le,4.917],.054,8998962,e),T([14.94,le-.07,4.81],[14.94,le+.07,4.81],.078,8606515),r(i,c,t,ae(13.852,le,.244),[.071,.071,.071],8606515)}for(let K=0;K<14;K++)I(13.852+(K*.31+.21)*.236,F,.42+K*.31,.118,.636,.046,8998962)}if(Me){I(14.481,0,1.013,.83,2.555,.096,8998962),I(14.48,0,.889,.73,2.291,.175,5385762);for(let K of[-1,1])for(let le of[-1,1])I(14.48+K*.31,le*1.046,.514,.084,.084,.667,5385762),I(13.66+K*.227,le*.241,.414,.061,.057,.457,5385762);I(13.66,0,.65,.582,.578,.111,2442565),I(13.412,0,1.01,.095,.566,.623,5385762),I(13.353,0,1.046,.052,.452,.438,2442565);for(let K of[-1,1])I(13.411,K*.282,.982,.095,.059,.756,8998962);for(let K=0;K<3;K++){let le=.777+M()*.126,Re=14.455+M()*.109;I(Re,le,1.118+K*.116,.424,.499,.101,w()),I(Re-.131,le,1.118+K*.116,.18,.462,.072,15190936)}I(14.418,0,1.073,.411,.523,.024,15190936);for(let K=0;K<7;K++)for(let le of[-1,1])I(14.542-K*.043,.125*le,1.086,.006,K===6?.104:.184,.002,5385762);T([14.513,-.398,1.101],[14.227,-.314,1.101],.016,8606515);let F=[14.593,-.811];T([...F,1.063],[...F,1.119],.173,8606515),T([...F,1.116],[...F,1.681],.028,13013586),te(fe,e,...F,1.542,2442565),te(c,n,...F,1.539,16767881,[.168,.168,.093]),a(ae(14.415,-.811,1.495),16756052,.85)}}U.count=z,U.name="Bound volumes",i.add(U)}function Yf({scene:i,metal:e,light:t,dial:n,put:s,beam:r,ring:o,flare:a,cube:l,ball:c,xyz:h,v:d,frame:u,sheet:f}){let p=Math.PI,g=2*p,{sin:m,cos:x}=Math,_=14855779,S=16768144,E=11364656,A=6501144,M=1457478,w=(k,me,ge=0)=>new St().setFromEuler(new ti(k,me,ge,"ZYX")),v=[],y=351513;function P(){return y=Math.imul(y,1664525)+1013904223>>>0,y/4294967296}function b(k,me,ge){let Fe=document.createElement("canvas");Fe.width=k,Fe.height=me,ge(Fe.getContext("2d"),k,me);let Be=new an(Fe);return Be.colorSpace=en,Be.anisotropy=4,Be}let C=new Map,D=new WeakMap,L=[],U=new Kt,V=new Mt;function R(k,me){let ge=u(k,me),Fe=k===i?null:D.get(k),Be={G:ge,parent:Fe,local:new Mt,height:Fe?Fe.height:me.z};return D.set(ge,Be),L.push(Be),ge}function z(k,me,ge,Fe,Be,Se,W=0){if(k===i)return s(k,me,ge,Fe,Be,Se,W);let ne=D.get(k),Ae=Math.floor(ne.height/11),ve=Ae+":"+me.id+":"+ge.id;C.has(ve)||C.set(ve,{geo:me,m:ge,level:Ae,items:[]}),U.position.copy(Fe),U.scale.set(...Be),typeof W=="number"?U.rotation.set(0,0,W):U.quaternion.copy(W),U.updateMatrix(),C.get(ve).items.push({row:ne,matrix:U.matrix.clone(),c:Se})}function B(){for(let k of C.values()){let{geo:me,m:ge,level:Fe,items:Be}=k,Se=k.mesh=new Tn(me,ge,Be.length);Se.instanceMatrix.setUsage(ii),Se.boundingSphere=new Sn(d(0,0,5.5+11*Fe),9);for(let W=0;W<Be.length;W++)Se.setColorAt(W,new wt(Be[W].c));i.add(Se)}}function Z(){for(let{G:k,parent:me,local:ge}of L)k.updateMatrix(),me?ge.multiplyMatrices(me.local,k.matrix):ge.copy(k.matrix);for(let{items:k,mesh:me}of C.values()){for(let ge=0;ge<k.length;ge++){let{row:Fe,matrix:Be}=k[ge];me.setMatrixAt(ge,V.multiplyMatrices(Fe.local,Be))}me.instanceMatrix.needsUpdate=!0}}let se=(k,me,ge,Fe,Be)=>z(k,l,e,me,ge,Fe,Be),he=new pn(1,7,4);function fe(k,me,ge,Fe,Be=e){z(k,ge<.13?he:c,Be,me,[ge,ge,ge],Fe)}let _e=new Hn(1,.006,4,76),Ie=new Hn(1,.021,6,76);function Y(k,me,ge,Fe,Be=!1,Se=0){if(k===i)return o(k,me,ge,Fe,Be);z(k,Be?_e:Ie,e,d(0,0,me),[ge,ge,ge],Fe,Se)}function ie(k,me,ge=0){return v.push([k,me,ge]),k}let pe=new Hn(1,.036,6,72);function we(k,me,ge,Fe,Be=.065){z(k,pe,e,d(0,0,me),[ge,ge,Be/.036],Fe)}function be(k,me,ge,Fe,Be,Se=!1){let W=ie(R(k,d(0,0,me)),Be);we(W,0,ge*.936,E,.068*ge),we(W,0,ge*.883,A,.051*ge),Y(W,.057*ge,.944*ge,S,!0),Y(W,-.057*ge,.944*ge,_,!0),Se||(we(W,0,ge*.255,_,.057*ge),we(W,0,ge*.215,A,.04*ge));for(let ne=0;ne<Fe;ne++){let Ae=g*ne/Fe;if(se(W,h(Ae,.997*ge,0),[.116*ge,p*ge/Fe,.074*ge],ne%3?_:E,Ae),ne%8===0){if(!Se)for(let ve of[-1,1]){let de=Ae+ve*.062;se(W,h(de,.56*ge,0),[.66*ge,.026*ge,.058*ge],_,de+ve*.092)}se(W,h(Ae,.902*ge,0),[.127*ge,.062*ge,.124*ge],A,Ae),fe(W,h(Ae,.906*ge,.061*ge),.032*ge,S),fe(W,h(Ae,.906*ge,-.061*ge),.032*ge,_)}}return W}let $=R(i,d(0,0,5.52));$.rotation.set(p/2,0,.43,"ZYX"),f($,new qi(2.49,96),n,0,0,.044),be($,0,2.84,96,-.048,!0),we($,.08,2.432,_,.064),Y($,.136,2.11,S,!0);for(let k=0;k<60;k++){let me=k*g/60;se($,h(me,2.237,.1),[k%5?.088:.213,k%5?.018:.048,.085],k%5?_:S,me),k%5||fe($,h(me,2.328,.152),.057,M)}for(let k of[-1,1]){let me=R($,d(3.18*k,-1.39,-.014));be(me,0,.765,24,.192),fe(me,d(),.154,E)}function ue(k,me,ge,Fe,Be){let Se=ie(R($,d(0,0,me)),ge,Fe);se(Se,d(0,k*.34,0),[Be,1.16*k,.034],_,0),se(Se,d(0,k*.34,.021),[Be*.32,1.14*k,.014],S,0);for(let W of[-1,1])se(Se,d(W*Be*.68,.79*k,0),[Be*.45,.23*k,.047],S,W*.41),se(Se,d(W*Be*.68,.6*k,0),[Be*.45,.22*k,.047],E,-W*.41);fe(Se,d(0,-.233*k,0),Be*1.53,_)}ue(1.42,.18,-.017,.95,.09),ue(2.037,.246,-.204,-1.06,.066),fe($,d(0,0,.29),.169,S),fe($,d(0,0,.38),.117,M);for(let[k,me,ge,Fe]of[[1.04,3.27,72,.072],[9.52,3.74,96,-.069],[21.05,3.5,88,.076],[28.64,3.29,80,-.082],[33.76,2.61,72,.064]])be(i,k,me,ge,Fe),Y(i,k-.29,me*.79,_,!0);for(let k=0;k<6;k++){let me=(k+.5)*g/6;for(let[ge,Fe,Be]of[[.14,9.49,2.78],[21.03,28.7,2.78],[28.68,33.78,2.06]]){if(ge<1&&Math.cos(me+.5*p-.43)>.16)continue;let Se=h(me,Be,ge),W=h(me,Be,Fe);r(i,Se,W,.034,E);for(let ne of[ge+.33,Fe-.35])fe(i,h(me,Be,ne),.109,_),r(i,h(me,Be,ne-.17),h(me,Be,ne+.16),.066,A)}}let X=b(4096,128,(k,me,ge)=>{let Fe=k.createLinearGradient(0,0,0,ge);for(let[Be,Se]of[[0,"#846338"],[.15,"#293631"],[.5,"#17313a"],[.85,"#182427"],[1,"#9a7037"]])Fe.addColorStop(Be,Se);k.fillStyle=Fe,k.fillRect(0,0,me,ge),k.fillStyle="#efcf8b";for(let Be=0;Be<360;Be++){let Se=Be*me/360,W=Be%5?12:25;k.fillRect(Se,6,Be%5?2:4,W),k.fillRect(Se,ge-6-W,Be%5?2:4,W)}k.textAlign="center",k.font="bold 38px Georgia,serif",["ARIES","TAURUS","GEMINI","CANCER","LEO","VIRGO","LIBRA","SCORPIO","SAGITTARIUS","CAPRICORN","AQUARIUS","PISCES"].forEach((Be,Se)=>{k.fillText("\u2727",me*Se/12,77),k.fillText(Be,me*(Se+.5)/12,77,264)})}),O=new Cn(1,1,1,128,1,!0);O.rotateX(p/2);let H=new rn({map:X,side:pt});function j(k,me,ge){let Fe=new ct(O,H);Fe.scale.set(me,me,ge),k.add(Fe);for(let Be of[-1,1])Y(k,ge*Be*.5,me,_,!0);for(let Be=0;Be<24;Be++){let Se=Be*p/12;se(k,h(Se,me,0),[.094,.044,ge*1.14],_,Se),fe(k,h(Se,me,ge*.53),.049,S)}}let Q=ie(R(i,d(0,0,15.04)),.106);r(i,d(0,0,9.31),d(0,0,21.21),.129,E);for(let k of[-1,1]){for(let[me,ge]of[[4.39,.16],[4.65,.29],[5.07,.21],[5.35,.46]])fe(Q,d(0,0,me*k),ge,_);r(Q,d(0,0,4.62*k),d(0,0,5.52*k),.186,A)}let N=R(Q,d());N.rotation.x=.38,j(ie(R(N,d()),-.161),4.09,.378);for(let k=0;k<4;k++){let me=[4.015,3.73,3.19,2.29][k],ge=R(Q,d());ge.rotation.set([p*.5,1.16,-.81,.56][k],0,[0,1.61,1.03,-.67][k],"ZYX");let Fe=ie(R(ge,d()),[0,-.153,.288,-.403][k],k*1.67);Y(Fe,0,me,k%2?E:_),Y(Fe,0,me-.131,S,!0);let Be=k?48:96;for(let Se=0;Se<Be;Se++){let W=Se*g/Be;se(Fe,h(W,me-.069,0),[Se%4?.146:.283,.034,.057],Se%4?E:S,W)}if(k){let Se=[0,.264,.455,.315][k];fe(Fe,h(0,me-.085,0),Se,[0,10569772,4559006,15183477][k]),fe(Fe,h(p,me,0),.135,_);let W=R(Fe,d(me-.085,0,0));Y(W,0,Se*1.25,S,!1,w(.37,.45))}}let ee=new pn(1,48,32),J=new at({uniforms:{phase:{value:0}},vertexShader:`varying vec3 N,P;
      void main(){N=normalMatrix*normal;P=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 N,P;
      uniform float phase;
      float hash(vec3 p){
        p=fract(p*.1031);p+=dot(p,p.zyx+31.32);
        return fract((p.x+p.y)*p.z);
      }
      float field(vec3 x){
        vec3 i=floor(x),u=fract(x);u=u*u*(3.-2.*u);
        vec3 d=vec3(1.,0.,0.);
        vec4 a=vec4(hash(i),hash(i+d.yxy),hash(i+d.yyx),hash(i+d.yxx));
        vec4 b=vec4(hash(i+d.xyy),hash(i+d.xxy),hash(i+d.xyx),hash(i+d.xxx));
        vec4 v=mix(a,b,u.x);
        return mix(mix(v.x,v.y,u.y),mix(v.z,v.w,u.y),u.z);
      }
      void main(){
        vec3 n=normalize(N),p=normalize(P);
        float t=phase*.093;
        vec3 uv=p*3.62+vec3(t,0.,-t);
        float cells=field(uv);
        float curl=field(uv.yzx*2.51+cells*2.2+vec3(0.,t,0.));
        float web=field(uv*6.61-2.21*curl);
        float vein=1.-smoothstep(.017,.216,abs(web-.54));
        float f=clamp(.15+.39*n.z+.67*cells+.52*curl-.58+.18*vein,.0,1.);
        vec3 c=mix(vec3(.74,.085,.005),vec3(1.,.47,.065),smoothstep(.06,.62,f));
        c=mix(c,vec3(1.,.89,.413),smoothstep(.55,1.1,f));
        c+=vec3(.072,.045,.011)*vein;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),ae=new ct(ee,J);ae.scale.setScalar(.841),Q.add(ae);for(let k=0;k<32;k++){let me=k*g/32,ge=k%4?1.21:1.59;r(Q,h(me,.873,0),h(me,ge,0),k%4?.023:.045,_),fe(Q,h(me,ge,0),k%4?.035:.064,16769952,t)}Y(Q,0,1.066,_,!1,w(p/2,0)),Y(Q,0,1.007,S),a(d(0,0,15.04),16760690,4.15);let te=b(1024,512,(k,me,ge)=>{k.fillStyle="#16486b",k.fillRect(0,0,me,ge),k.strokeStyle="#f4d490",k.lineWidth=2,k.fillStyle="#8eb49a";for(let Fe of[[-169,66,-152,71,-132,69,-118,76,-86,71,-83,61,-68,65,-51,48,-70,43,-80,29,-82,24,-88,30,-96,27,-96,19,-83,15,-78,8,-89,14,-105,19,-114,32,-124,40,-129,55,-155,60],[-81,8,-70,12,-60,8,-51,3,-49,-1,-35,-6,-41,-20,-50,-29,-64,-41,-67,-55,-74,-50,-75,-22,-81,-5],[-54,60,-65,73,-74,79,-40,84,-13,78,-23,68],[-17,15,-16,28,-5,36,11,37,22,32,34,31,43,13,52,12,44,1,41,-14,32,-23,25,-34,17,-35,11,-19,12,-6,8,4,0,5,-8,4],[-10,36,-9,44,0,44,4,51,13,56,7,61,17,70,28,72,39,65,60,70,76,73,99,75,116,72,129,69,151,72,177,66,164,60,159,51,142,54,141,45,130,43,121,36,122,25,110,20,106,11,103,2,93,21,88,23,77,8,69,23,58,26,55,17,44,12,35,32,29,39,23,37,18,41,16,39,11,45,5,43,1,37],[113,-23,123,-14,132,-11,139,-17,144,-11,154,-27,151,-37,143,-39,134,-32,115,-35],[48,-12,50,-18,45,-26,43,-24],[130,32,139,37,143,44,141,34],[95,6,107,-5,118,-8,111,-10,100,-6],[111,6,119,6,118,-3,109,-2],[-8,58,0,51,-5,50],[-24,64,-15,67,-13,64],[167,-48,174,-41,178,-37,175,-44]]){k.beginPath();for(let Be=0;Be<Fe.length;Be+=2)k.lineTo((180+Fe[Be])*me/360,(90-Fe[Be+1])*ge/180);k.closePath(),k.fill(),k.stroke()}k.fillStyle="#f7ddb566";for(let Fe=0;Fe<5400;Fe++)k.fillRect(me*P(),ge*P(),P()*1.6,P()*1.7);k.fillStyle="#fdde9a69";for(let Fe=0;Fe<24;Fe++)k.fillRect(Fe*me/24,0,1,ge),Fe<12&&k.fillRect(0,Fe*ge/12,me,Fe===6?3:1)}),I=R(i,d(0,0,24.98)),T=R(I,d());T.rotation.set(.47,.29,.38),j(ie(R(T,d()),.117),2.087,.224);let q=ie(R(T,d()),-.241),re=new ct(ee,new at({uniforms:{chart:{value:te}},vertexShader:`varying vec2 UV;varying vec3 N;
      void main(){N=normalMatrix*normal;UV=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D chart;varying vec2 UV;varying vec3 N;
      void main(){
        vec3 n=normalize(N),key=normalize(vec3(-.45,.77,.54));
        vec3 albedo=texture2D(chart,UV).rgb;
        vec3 c=albedo*(.28+1.13*max(dot(n,key),0.));
        c+=vec3(.20,.51,.82)*pow(1.-max(0.,n.z),3.);
        c+=vec3(1.,.94,.77)*.59*pow(max(0.,dot(n,normalize(key+vec3(0.,0.,1.)))),46.);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));re.rotation.x=p/2,re.scale.setScalar(1.58),q.add(re),Y(T,0,1.8,_,!1,w(p/2,0)),r(T,d(0,0,-2.49),d(0,0,2.49),.066,_);for(let k of[-1,1])fe(T,d(0,0,k*1.83),.148,_);let Me=new pn(1,18,12),F=ie(R(I,d()),.24);Y(F,0,2.753,_),Y(F,.063,2.799,S,!0);let K=new Tn(Me,new at({vertexShader:`varying vec3 N,L;
      void main(){
        N=normalMatrix*normal;L=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec3 N,L;
      void main(){vec3 n=normalize(N);
        float l=dot(n,L);
        vec3 c=mix(vec3(.024,.036,.073),vec3(.98,.82,.51),smoothstep(-.05,.09,l)*(.43+.57*max(l,0.)));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),8);F.add(K);for(let k=0;k<8;k++){let me=g*k/8;r(F,h(me,2.753,0),h(me,2.753,.46),.033,E),fe(F,h(me,2.753,.18),.079,_),K.setMatrixAt(k,new Mt().makeScale(.237,.237,.237).setPosition(h(me,2.753,.485))),K.setColorAt(k,new wt(m(me),.15,x(me)))}let le=b(1024,768,(k,me,ge)=>{k.fillStyle="#fce7b7",k.fillRect(0,0,512,ge);let Fe=k.createLinearGradient(0,0,510,0);Fe.addColorStop(0,"#64351eae"),Fe.addColorStop(.16,"#bd8d4020"),Fe.addColorStop(.86,"#fff7d117"),Fe.addColorStop(1,"#9469405f"),k.fillStyle=Fe,k.fillRect(0,0,512,ge),k.strokeStyle="#995334",k.lineWidth=3,k.strokeRect(51,56,407,648),k.strokeRect(58,63,393,634),k.font="bold 102px Georgia,serif",k.fillStyle="#ae3e28",k.fillText("M",72,167),k.fillStyle="#4a291a";for(let Be=0;Be<35;Be++){if(Be>10&&Be<23)continue;let Se=Be<5?173:76;for(;Se<409;){let W=8+P()*39;k.fillRect(Se,95+Be*17,W,3+P()*3),Se+=W+10}}k.save(),k.translate(256,377),k.strokeStyle="#884c29";for(let Be=0;Be<16;Be++)k.rotate(p/8),k.beginPath(),k.ellipse(0,42,16,39,0,0,g),k.stroke();for(let Be of[19,84,92])k.beginPath(),k.arc(0,0,Be,0,g),k.stroke();k.restore(),k.fillStyle="#dadada",k.fillRect(512,0,512,ge),k.strokeStyle="#ffe5a3";for(let Be of[24,33,49])k.strokeRect(512+Be,Be,512-2*Be,ge-2*Be);k.save(),k.translate(768,384);for(let Be=0;Be<8;Be++)k.rotate(p/4),k.lineWidth=6,k.beginPath(),k.ellipse(0,68,31,62,0,0,g),k.stroke();k.restore();for(let Be=0;Be<6100;Be++)k.fillStyle=P()<.5?"#47180024":"#fffac629",k.fillRect(me*P(),ge*P(),2,3)});function Re(k){let me=[],ge=[],Fe=[],Be=[],Se=[1,1,1],W=[.83,.57,.229],ne=[.71,.49,.254];function Ae(ye,De,Ue,Pe,Le,Ne){let Oe=me.length/3;me.push(...ye,...De,...Ue,...Pe),ge.push(...Le);for(let ke=0;ke<4;ke++)Be.push(...Ne);Fe.push(Oe,Oe+1,Oe+2,Oe,Oe+2,Oe+3)}let ve=[.01,.99,.01,.99,.01,.99,.01,.99];for(let ye=0;ye<14;ye++){let De=ye/14,Ue=(ye+1)/14,Pe=Ne=>.044+(.04+(k?.069:0))*m(p*Ne*.94)+(k?.041*Ne:0),Le=(Ne,Oe,ke)=>[Ne*.434,Oe*.293,ke];if(Ae(Le(De,-1,Pe(De)),Le(Ue,-1,Pe(Ue)),Le(Ue,1,Pe(Ue)),Le(De,1,Pe(De)),[De*.49,0,Ue*.49,0,Ue*.49,1,De*.49,1],Se),!k){for(let Ne of[-1,1])Ae(Le(De,Ne,.005),Le(Ue,Ne,.005),Le(Ue,Ne,Pe(Ue)),Le(De,Ne,Pe(De)),ve,ne);if(ye===13){let Ne=(Oe,ke)=>Le(1,Oe,.005+ke*(Pe(1)-.005)/6);for(let Oe=0;Oe<6;Oe++)Ae(Ne(-1,Oe),Ne(1,Oe),Ne(1,Oe+1),Ne(-1,Oe+1),ve,Oe%2?ne:W)}}}let de=new gt;return de.setAttribute("position",new Ke(me,3)),de.setAttribute("uv",new Ke(ge,2)),de.setAttribute("color",new Ke(Be,3)),de.setIndex(Fe),de}let xe=new rn({map:le,side:pt,vertexColors:!0}),ce=l.clone(),Ee=ce.getAttribute("uv");for(let k=0;k<Ee.count;k++)Ee.setX(k,.502+.496*Ee.getX(k));let We=32,Ze=[],qe=new Tn(ce,new rn({map:le,side:pt}),We*2),ot=new Tn(Re(!1),xe,We*2),Te=new Tn(Re(!0),xe,We),je=new Tn(l,e,We*6),$e=[ot,qe,Te,je];for(let k of $e)k.frustumCulled=!1,k.instanceMatrix.setUsage(ii),i.add(k);for(let k=0;k<We;k++){let me=g*P(),ge=k%2===0;Ze.push({a:me,r:ge?11.8:5.62+.42*P(),z:2.5+k*.852,s:(ge?-.12:.138)*(.6+P()),phase:me,size:.82+.47*P()});for(let Fe=0;Fe<2;Fe++)qe.setColorAt(k*2+Fe,new wt([9185574,1590608,2704439,6305843,3225702][k%5]));for(let Fe=0;Fe<6;Fe++)je.setColorAt(k*6+Fe,new wt(_))}let nt=new Kt,Ye=new Kt,He=new Kt;return B(),(k,me,ge)=>{for(let[Fe,Be,Se]of v)Fe.rotation.z=Se+Be*k;J.uniforms.phase.value=k,ae.rotation.z=k*.081,Z();for(let Fe=0;Fe<We;Fe++){let Be=Ze[Fe],{r:Se,z:W,s:ne,phase:Ae,size:ve}=Be,de=Be.a+ne*k,ye=Ae+k*3.48;nt.position.set(Se*x(de),Se*m(de),W+.371*m(Ae+k*.9)),nt.rotation.set(.23+.15*x(ye),.33*m(Ae+k*.77),de+(ne<0?p:0),"ZYX"),nt.scale.setScalar(ve),nt.updateMatrix();for(let De=0;De<2;De++){let Ue=De?1:-1,Pe=Fe*2+De,Le=.341+.293*m(ye)+Ue*.038*x(ye);Ye.rotation.set(0,-Le,Ue<0?p:0,"ZYX"),Ye.updateMatrix(),Ye.matrix.premultiply(nt.matrix),ot.setMatrixAt(Pe,Ye.matrix),He.position.set(.222,0,-.012),He.scale.set(.471,.626,.035),He.updateMatrix(),qe.setMatrixAt(Pe,He.matrix.premultiply(Ye.matrix));for(let Ne=0;Ne<3;Ne++)He.position.set(Ne===2?.439:.222,Ne===2?0:Ne===1?.275:-.275,-.032),He.scale.set(Ne===2?.012:.443,Ne===2?.566:.011,.009),He.updateMatrix(),je.setMatrixAt(Pe*3+Ne,He.matrix.premultiply(Ye.matrix))}Ye.position.z=.025,Ye.rotation.set(0,-p*.5-(p*.5-.415-.292*m(ye))*m(.67*ye),0),Ye.updateMatrix(),Te.setMatrixAt(Fe,Ye.matrix.premultiply(nt.matrix)),Ye.position.z=0}for(let Fe of $e)Fe.instanceMatrix.needsUpdate=!0}}function jf(){let i=new vn,e=Math.PI,t=2*e,{sin:n,cos:s}=Math;i.background=new wt(1056052);let r=(...F)=>new oe(...F),o=r(0,1,0),a=(F,K,le)=>r(K*s(F),K*n(F),le),l=82040,c=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296,h=(F,K)=>F+(K-F)*c(),d=F=>F[Math.floor(c()*F.length)],u=13207619,f=15776873,p=8934190,g=7553321,m=4597277;function x(F,K,le){let Re=document.createElement("canvas");Re.width=F,Re.height=K;let xe=Re.getContext("2d");le(xe,F,K);let ce=new an(Re);return ce.colorSpace=en,ce.anisotropy=4,ce}let _=(F,K,le,Re=1)=>{F.beginPath(),F.strokeStyle=le,F.lineWidth=Re;for(let xe=0;xe<K.length;xe+=2)xe?F.lineTo(K[xe],K[xe+1]):F.moveTo(K[xe],K[xe+1]);F.stroke()};function S(F,K,le,Re,xe,ce=0){F.beginPath(),F.arc(K,le,Re,0,t),ce?(F.lineWidth=ce,F.strokeStyle=xe,F.stroke()):(F.fillStyle=xe,F.fill())}function E(F,K,le,Re,xe,ce,Ee){let We=F.createRadialGradient(K,le,0,K,le,Re);return We.addColorStop(0,xe),We.addColorStop(.56,ce),We.addColorStop(1,Ee),We}let A=x(1536,1536,(F,K)=>{F.translate(K/2,K/2),F.fillStyle=E(F,0,0,910,"#354954","#172939","#10181b"),F.fillRect(-768,-768,1536,1536);for(let le=0;le<3800;le++)S(F,h(-750,750),h(-750,750),h(.3,2),d(["#ad916b77","#0f132064","#9ad8d634"]));for(let le of[95,101,113,200,204,301,385,392,456,469,491,532,605,613,647,690,708,721,737])S(F,0,0,le,"#ae844c",le%2?2:5);for(let le=0;le<180;le++)F.rotate(t/180),_(F,[0,617,0,le%5?630:647],"#e9bd74",le%5?1.8:3.5),le%15===0&&(S(F,0,561,21,"#a97c40",3),S(F,0,561,7,"#f4cc80"),F.font="35px Georgia",F.textAlign="center",F.fillStyle="#e6c790",F.fillText(["VI","V","IV","III","II","I","XII","XI","X","IX","VIII","VII"][le/15],0,-551),S(F,0,-210,176,"#cd9b54",3),_(F,[-48,85,0,447,48,85],"#d4a761",5),_(F,[0,115,0,395],"#c5873d",8),S(F,0,312,12,"#f0cb8b"))}),M=x(512,512,(F,K)=>{F.fillStyle="#aaa",F.fillRect(0,0,K,K);for(let le=0;le<6500;le++){let Re=h(-100,490),xe=h(0,512);_(F,[Re,xe,Re+90,xe+h(-1,1),Re+h(120,280),xe+h(-2,2)],c()<.47?"#ffffff34":"#00000025",h(.5,2.1))}});M.wrapS=M.wrapT=gn;let w=`
  varying vec3 W,N,C;
  void main(){
    vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
    mat3 m=mat3(modelMatrix*instanceMatrix);
    N=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
    W=p.xyz;C=instanceColor;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,v=`
  uniform sampler2D grain;
  varying vec3 W,N,C;
  void main(){
    vec3 n=normalize(N); vec3 view=normalize(cameraPosition-W);
    if(dot(n,view)<0.)n=-n;
    vec3 r=reflect(-view,n);
    float radius=length(W.xy);
    float a=atan(W.y,W.x);
    const float da=.314159265;
    float level=clamp(floor(W.z/6.),0.,4.);
    float seg=da*floor(a/da+.5);
    vec3 toLamp=vec3(12.61*cos(seg),12.61*sin(seg),level*6.+2.23)-W;
    float falloff=1./(.44+dot(toLamp,toLamp)*.41);
    vec3 bulb=normalize(toLamp);
    float lamp=max(0.,dot(n,bulb));
    vec3 hue=vec3(1.,.55,.21);
    // Below each balcony the cornice occludes the sky. Opposite the
    // lancets, the polished brass catches a very different, cold highlight.
    float slot=da*(2.5+5.*round((a/da-2.5+2.*level)/5.)-2.*level);
    vec3 vent=vec3(15.12*cos(slot),15.12*sin(slot),level*6.+3.44)-W;
    vec3 windowDir=normalize(vent);
    float windowLight=19./(12.+dot(vent,vent));
    vec3 sun=vec3(.29,.62,1.);
    float band=pow(max(.0,sin(3.14159*fract(W.z/6.))),.69);
    float ao=mix(1.,.28+.72*band,smoothstep(12.4,14.7,radius));
    float top=smoothstep(5.,32.,W.z);
    float wash=.27+.73*(.5+.5*cos(a*4.+W.z*.26));
    float canopy=clamp(.48+.51*n.z,0.,1.);
    vec3 L=vec3(.058,.067,.086)+vec3(.116,.26,.61)*(.21+.97*top)*(.27+canopy)*wash;
    L+=sun*windowLight*(.21+1.17*max(0.,dot(n,windowDir)));
    L+=hue*(.19+2.33*lamp)*falloff;
    vec3 fire=vec3(-W.xy,15.44-W.z);
    float power=19./(6.+dot(fire,fire));
    L+=vec3(1.,.433,.138)*(.22+.79*max(0.,dot(n,normalize(fire))))*power;
    vec3 keyDir=normalize(vec3(-.61,.37,.61));
    L+=vec3(.85,.68,.46)*(.17+.094*wash)*max(0.,dot(n,keyDir));
    float fres=pow(1.-clamp(dot(n,view),0.,1.),3.);
    vec2 uv=vec2(W.x*.27+W.y*.39,W.z*.75+W.x*.031);
    float g=texture2D(grain,uv).r;
    float mottled=texture2D(grain,uv.yx*.45+.1*g).r;
    vec3 col=C*L;
    #ifdef METAL
    float key=pow(max(0.,dot(r,keyDir)),28.);
    float glint=pow(max(0.,dot(r,bulb)),21.)*min(2.,falloff*3.);
    float win=pow(max(0.,dot(r,windowDir)),15.);
    float star=pow(max(0.,dot(r,normalize(fire))),24.)*min(2.,power*2.);
    float env=smoothstep(.15,.91,r.z+g*.31);
    float reflected=pow(max(0.,cos(10.*atan(r.y,r.x))*cos(7.*r.z)),5.);
    col+=C*vec3(.46,.57,.83)*reflected*max(0.,r.z+.27);
    col*=.47+.43*g+.65*mottled;
    col+=C*(.034+.19*fres+.18*env)*(.73+.44*wash)
       +vec3(1.,.74,.394)*(glint*1.4+key*.78+.96*star)+sun*win*(.19+.95*windowLight);
    #else
    col*=.48+g*.79+mottled*.45;
    col+=vec3(.044,.035,.024)*fres+vec3(.24,.145,.064)*pow(max(0.,dot(r,bulb)),16.)*falloff;
    #endif
    float dist=distance(W,cameraPosition);
    float depthFactor=smoothstep(7.,25.,dist);
    float shade=1.-.31*smoothstep(.85,5.,abs(W.z-cameraPosition.z));
    float reveal=1.-.44*smoothstep(13.,15.,radius)*(1.-band);
    col*=ao*shade*reveal*mix(vec3(.86,.91,.99),vec3(.37,.58,.94),depthFactor);
    col+=vec3(.003,.007,.016)*depthFactor*(.3+.7*canopy);
    col=col/(1.+.39*col);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }`;function y(F){return new at({uniforms:{grain:{value:M}},defines:F?{METAL:1}:{},vertexShader:w,fragmentShader:v,side:pt})}let P=y(!1),b=y(!0),C=new rn({color:16777215}),D=new Bn(1,1,1),L=new Cn(1,1,1,8),U=new pn(1,12,8),V=new Hn(1,.021,6,72),R=new Hn(1,.006,5,96),z=new Map,B=new Kt,Z=new St;function se(F,K,le,Re,xe,ce,Ee=0){let We=F.id+":"+K.id+":"+le.id;z.has(We)||z.set(We,{parent:F,geo:K,mat:le,items:[]}),B.position.copy(Re),B.scale.set(...xe),typeof Ee=="number"?B.rotation.set(0,0,Ee):B.quaternion.copy(Ee),B.updateMatrix(),z.get(We).items.push([B.matrix.clone(),new wt(ce)])}function he(F,K,le,Re,xe,ce=b){let Ee=le.clone().sub(K);se(F,L,ce,K.clone().lerp(le,.5),[Re,Ee.length(),Re],xe,new St().setFromUnitVectors(o,Ee.normalize()))}function fe(F,K,le,Re,xe=!1,ce=Z){se(F,xe?R:V,b,r(0,0,K),[le,le,le],Re,ce)}function _e(F,K){let le=new Ht;return le.position.copy(K),F.add(le),le}function Ie(F,K,le,Re,xe,ce,Ee=0){let We=new ct(K,new rn({map:le,side:pt}));return F.add(We),We.position.set(Re,xe,ce),We.rotation.z=Ee,We}function Y(){for(let{parent:F,geo:K,mat:le,items:Re}of z.values()){let xe=new Tn(K,le,Re.length);for(let ce=0;ce<Re.length;ce++)xe.setMatrixAt(ce,Re[ce][0]),xe.setColorAt(ce,Re[ce][1]);F.add(xe)}z.clear()}let ie=[],pe=[],we=[],be=(F,K,le)=>{ie.push(...F.toArray()),pe.push(...new wt(K).toArray()),we.push(le)},$=Ie(i,new qi(15.9,112),A,0,0,.025);$.material=new at({uniforms:{dial:{value:A},grain:{value:M}},vertexShader:`varying vec3 W; varying vec2 st;
      void main(){vec4 p=modelMatrix*vec4(position,1.);W=p.xyz;st=uv;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 W;varying vec2 st;uniform sampler2D dial,grain;
    void main(){
      float a=atan(W.y,W.x),r=length(W.xy);
      float u=.314159*round(a/.314159);
      vec2 pt=vec2(r-12.65,12.7*(a-u));
      float lamp=1./(1.+dot(pt,pt)*.67);
      float column=exp(-4.*pow(sin(2.*a+.24),2.))*smoothstep(1.,11.,r);
      vec3 L=vec3(.22,.29,.37)+vec3(.184,.387,.59)*column+vec3(1.71,.94,.35)*lamp;
      float g=texture2D(grain,W.xy*.27).r;
      vec3 base=texture2D(dial,st).rgb;
      float rim=pow(clamp(1.-normalize(cameraPosition-W).z,0.,1.),3.);
      vec3 c=(L*base*(.82+.6*g)+vec3(.08,.13,.16)*rim*column)
         *smoothstep(.6,5.2,r)*(1.-.7*smoothstep(11.6,13.8,r));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}),Xf({scene:i,wood:P,metal:b,light:C,grainTex:M,put:se,beam:he,flare:be,cube:D,tube:L,ball:U,xyz:a,v:r});for(let F=0;F<20;F++){let K=F*t/20,le=(ce,Ee=0,We=0)=>a(K+Ee,(15.96-We)*s(ce*e/24),30+(10.83-We)*n(ce*e/24));for(let ce=0;ce<12;ce++){he(i,le(ce),le(ce+1),.183,m,P);for(let Ee of[-1,1])he(i,le(ce,Ee*.012,.123),le(ce+1,Ee*.012,.123),.045,f);ce%2===0&&se(i,U,b,le(ce,0,.19),[.174,.174,.232],u)}let Re=ce=>a(K+ce*e/10,15.43-.64*n(e*ce),30.12+3.21*n(e*ce));for(let ce=0;ce<12;ce++)he(i,Re(ce/12),Re((ce+1)/12),.072,u);let xe=K+e/20;he(i,a(xe,14.79,30.21),a(xe,14.79,33.29),.041,u);for(let ce=0;ce<8;ce++){let Ee=ce*e/4;he(i,a(xe,14.67,31.86),a(xe+.042*s(Ee),14.67,31.86+.65*n(Ee)),ce%2?.018:.034,f)}se(i,U,C,a(xe,14.66,31.86),[.104,.104,.104],16767626),be(a(xe,14.45,31.86),16758112,1.32)}let ue=x(2048,768,(F,K,le)=>{let Re=F.createLinearGradient(0,0,0,le);Re.addColorStop(0,"#0b142b"),Re.addColorStop(.72,"#164060"),Re.addColorStop(1,"#477689"),F.fillStyle=Re,F.fillRect(0,0,K,le);for(let xe=0;xe<2500;xe++){let ce=c()*K,Ee=c()*le;S(F,ce,Ee,h(.24,1.55),d(["#cacfde","#ffffc8","#84bdd5"])),xe%27===0&&(_(F,[ce-7,Ee,ce+7,Ee],"#f9e4b9",1),_(F,[ce,Ee-7,ce,Ee+7],"#f9e4b9",1),S(F,ce,Ee,21,E(F,ce,Ee,21,"#fff7bbad","#8ed4ff22","#a9ebff00")))}for(let xe=0;xe<25;xe++){let ce=h(50,K-50),Ee=h(140,le-70);for(let We=0;We<6;We++){let Ze=ce+h(-20,40),qe=Ee+h(-35,36);_(F,[ce,Ee,Ze,qe],"#c6bb847a",1),S(F,ce,Ee,2.1,"#f9d586"),ce=Ze,Ee=qe}}}),X=Ie(i,new pn(16.12,80,28,0,t,0,e*.5),ue,0,0,30);X.rotation.x=e/2,X.scale.y=.685;for(let F=0;F<5;F++)fe(i,30+10.8*n(F*e/10),15.9*s(F*e/10),f,!0);fe(i,30,15.6,p);let O=[],H=Yf({scene:i,wood:P,metal:b,light:C,grainTex:M,dial:A,put:se,beam:he,ring:fe,flare:be,cube:D,tube:L,ball:U,xyz:a,v:r,frame:_e,sheet:Ie}),j=new gi([[.076,0],[.076,.084],[.041,.111],[.026,.197],[.034,.34],[.067,.397],[.071,.43],[.034,.49],[.022,.641],[.047,.779],[.05,.84]].map(([F,K])=>new tt(F,K)),7).rotateX(e/2),Q=new St().setFromAxisAngle(o,Math.atan(.2/.317)),N=new Yi(.102);for(let F=0;F<5;F++){let K=_e(i,r(0,0,F*6+.18)),le=-e/2+(F*6+.4)/30*t*1.12+2.08;O.push([K,le]);for(let xe=0;xe<30;xe++){let ce=12.96-xe*.317,Ee=xe*.2;se(K,D,P,r(ce,0,Ee),[.334,1.98,.214],xe%3?m:4860447),se(K,D,P,r(ce+.013,0,Ee+.097),[.37,2.05,.053],g),se(K,D,b,r(ce+.192,0,Ee+.107),[.019,2.053,.022],u);for(let We of[-.92,.92])if(se(K,j,b,r(ce,We,Ee+.12),[1,1,1],xe%5?p:u),xe%5===0||xe===29){se(K,D,P,r(ce,We,Ee+.55),[.127,.127,1.09],m);for(let Ze of[.24,.81,.96,1.11])se(K,D,b,r(ce,We,Ee+Ze),[.161,.161,.041],u);se(K,N,b,r(ce,We,Ee+1.237),[1,1,1.43],f)}}for(let xe of[-.923,.923])se(K,D,P,r(8.367,xe,3.922),[11.32,.142,.121],g,Q),se(K,D,b,r(8.367,xe,3.847),[11.28,.131,.039],f,Q),se(K,D,P,r(8.367,xe,2.745),[11.43,.192,.354],m,Q),se(K,D,b,r(8.367,xe,2.594),[11.42,.207,.043],u,Q),he(K,r(13,xe,.33),r(3.57,xe,6.28),.023,u);for(let xe of[.17,.49,.83]){let ce=12.96-9.2*xe;se(K,D,P,r(ce,0,xe*5.8-.3),[.173,1.982,.138],m,Q)}let Re=5.86;for(let xe=-6;xe<=6;xe++){let ce=xe*e/30;se(K,D,P,a(ce,3.691,Re),[.934,.445,.164],xe%2?g:6569515,ce),se(K,D,P,a(ce,3.838,Re-.146),[.512,.411,.216],m,ce);for(let[Ee,We]of[[3.653,-.26],[4.159,-.033],[3.595,.086],[3.644,.086]])se(K,D,b,a(ce,Ee,Re+We),[.047,Ee*.106,.033],u,ce);if(xe%2||he(K,a(ce,3.913,Re-.195),a(ce,3.282,Re-.836),.061,p),xe!==6){let Ee=ce+e/30;for(let We of[3.29,4.082]){if(We>4&&xe>=-2&&xe<2)continue;let Ze=(qe,ot)=>a(qe,We,Re+ot);he(K,Ze(ce,.136),Ze(ce,.95),.026,p),he(K,Ze(ce,.94),Ze(Ee,.94),.045,u),he(K,Ze(ce,.32),Ze(Ee,.32),.022,u),se(K,N,b,Ze(ce,.69),[.58,.58,1.22],f)}}}for(let xe of[-1,1]){let ce=xe*e*.2;he(K,a(ce,3.29,Re+.94),a(ce,4.082,Re+.94),.046,u),he(K,a(ce,3.32,Re-.22),a(ce,3.32,Re+1.16),.065,p),se(K,U,C,a(ce,3.32,Re+1.21),[.094,.094,.139],16765064)}}function ee(F,K,le,Re){let xe=new gt;xe.setAttribute("position",new Ke(F,3)),xe.setAttribute("tint",new Ke(K,3)),xe.setAttribute("size",new Ke(le,1));let ce=new at({uniforms:{time:{value:0}},transparent:!0,blending:hn,depthWrite:!1,vertexShader:`attribute vec3 tint;attribute float size;uniform float time;varying vec3 clr;
        void main(){vec3 p=position;clr=tint;
        ${Re?"p.z+=sin(time*.64+p.x*1.45)*.53;p.xy+=vec2(cos(time+p.z),sin(time*.7+p.y))*.37;clr*=.68+.32*sin(time*1.5+p.x);":""}
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(size*862./max(.1,-mv.z),1.,360.);
        }`,fragmentShader:`varying vec3 clr;void main(){float r=length(gl_PointCoord-.5)*2.;float q=max(0.,1.-r);
      gl_FragColor=vec4(clr,${Re?"q*q":".43*q*q*q"}); 
      #include <colorspace_fragment>
      }`});return i.add(new Zn(xe,ce)),ce}ee(ie,pe,we,!1);let J=[],ae=[],te=[];for(let F=0;F<1250;F++)J.push(...a(c()*t,h(3,13),h(.68,35)).toArray()),ae.push(1,h(.46,.97),h(.05,.25)),te.push(h(.015,.077));let I=ee(J,ae,te,!0);Y();let T=(F,K,le)=>lt.smoothstep(F,K,le);function q(F){let K=(ot,Te)=>Math.exp(-(((F-ot)/Te)**2)),le=-e/2+t*1.12*F,Re=3.67+F*29.31+.58*n(F*t*2.13),xe=9.15+1.38*n(F*t*2.15)-1.9*T(F,.82,1)+.89*K(.43,.104),ce=a(le,xe,Re),Ee=1.292+.139*s(F*t*2.08)-.84*K(.232,.106)+.116*K(.431,.093)-.61*K(.565,.074)+.226*K(.722,.116)-.51*T(F,.84,.99),We=-.108+.127*K(.026,.103)-.262*K(.247,.105)+.028*K(.384,.084)-.264*K(.485,.081)-.625*K(.751,.105)+.144*T(F,.865,1),Ze=a(le+e/2+Ee,8,8*Math.tan(We)),qe=ce.clone().add(Ze);return{pos:ce.toArray(),target:qe.toArray(),roll:-.065+.082*n(F*t*2.45)-.043*K(.738,.088)}}function re(F,K,le){H(F,K,le);for(let Re=0;Re<O.length;Re++){let[xe,ce]=O[Re];xe.rotation.z=ce+n(Re*1.12+F*.37)*.48}I.uniforms.time.value=F}re(0,0,null);function Me(F){F.z=lt.clamp(F.z,1,34.4);let K=Math.max(.001,Math.hypot(F.x,F.y)),le=lt.clamp(K,4.97,11.94)/K;F.x*=le,F.y*=le;for(let Re=0;Re<O.length;Re++){let xe=O[Re][0].rotation.z,ce=s(xe),Ee=n(xe),We=F.x*ce+F.y*Ee,Ze=F.y*ce-F.x*Ee;if(We<4||Math.abs(Ze)>1.42)continue;let qe=F.z-(6*Re+.18+(12.96-We)*.2/.317);if(qe<-.84||qe>1.55)continue;let ot=1.42-Math.abs(Ze),Te=qe+.84,je=1.55-qe;if(ot<Math.min(je,Te)){let $e=Ze<0?-ot:ot;F.x-=Ee*$e,F.y+=ce*$e}else F.z+=Te<je?-Te:je}}return{scene:i,update:re,duration:14,path:q,constrain:Me}}function Zf({bend:i,width:e,routeX:t,batch:n,wood:s,tube:r,twig:o,V:a}){let l=346942,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,{cos:h,sin:d,PI:u}=Math,f=n();for(let p of[27,64,93,123])for(let g=0;g<6;g++){let m=g%2?-1:1,x=p+g*13.29,_=p+g*.69,S=t(_)+m*(-2.9+.31*d(x)),E=.927+.33*h(x);r(s,[a(S-m*2.1,_-.58,-.48),a(S-m*1.3,_-.21,E*.82),a(S,_,E),a(S+m*.33,_+.09,E-.08)],[.29,.21,.061,.018],[.25,.205,.147],6)}for(let p=0;p<21;p++){let g=p%2?1:-1,m=5+p*6.44+c()*1.85,x=e(m)+1.2+c()*.5;for(let _=0;_<5;_++){let S=2.4*_+c(),E=2.2+c()*4.6,A=[],M=[],w=1.57+c()*.83;for(let v=0;v<=21;v++){let y=v/21,P=d(y*u),b=2.68*(1-y)**3+.97*P*P+.25*d(3*u*y+S)*P-.34*y,C=m+E*y+.44*d(S+5*y),D=x*(1-y)**2+w*(2-y)*y+.46*h(S+4.7*y)*P;A.push(a(i(C)+g*D,C,b+.13*h(7.2*y+S))),M.push((.035+.43*(1-y)**1.55)*(.82+.18*h(2.3*y+S)))}if(r(s,A,M,_===1?[.135,.243,.094]:[.25,.184,.127],8),_%2===0)for(let v=4;v<17;v+=4){let y=A[v].clone();y.z+=M[v]*.62,o(y,a(.47*g,.84,.37),.55+c()*.45,[.18,.41,.172])}}}for(let[p,g]of[[19,4.9],[43,4.37],[72,5.15],[100,4.5],[134,5.05]])for(let m of[-1,1])for(let x=0;x<13;x++){let _=1.42+c()*(g-1.74),S=2.76+Math.sqrt(g*g-_*_),E=i(p)+m*_,A=.36*c()-.2,M=(_<2.2?3.86:1.25)+c()*1.8,w=[],v=[],y=c()*6,P=Math.max(.42,S-M),b=Math.ceil(P*5.1);for(let C=0;C<=b;C++){let D=C/b,L=a(E+.11*d(7*D+y)+m*.12*D,p+A+.087*h(y+D*9),S+.14-P*D);if(w.push(L),v.push(.027-.018*D),C!==0)for(let U of[-1,1]){let V=y+C*2.4+U*1.36,R=(.16+.14*c())*(1-.42*D),z=h(V),B=d(V),Z=[.124+.091*c(),.31+.18*c(),.16+.075*c()],se=f.add(L,Z,.58,0,0),he=f.add(a(L.x+R*(.46*z-B*.38),L.y+R*(.46*B+z*.38),L.z-R*.26),Z,1.2,0,.54),fe=f.add(a(L.x+R*.55*z,L.y+R*.55*B,L.z-R*.12),Z,1.39,.48,.49),_e=f.add(a(L.x+R*(.46*z+B*.38),L.y+R*(.46*B-z*.38),L.z-R*.22),Z,.9,1,.5),Ie=f.add(a(L.x+R*z,L.y+R*B,L.z-R*.68),Z,.66,.5,1);f.idx.push(se,he,fe,he,Ie,fe,fe,Ie,_e,se,fe,_e)}}r(s,w,v,[.152,.283,.113],5)}f.draw("c*=vec3(.66,.84,.92)*(.77+.46*texture2D(grain,world.yz).r+.62*pool(world)); c+=vec3(.021,.059,.097)*st.y;","Ivy \u2022 folded leaves",!0)}function Jf(i,e){let t=[],n=[],s=[],r=[],{sin:o,cos:a}=Math;for(let f of[27,64,93,123])for(let p=0;p<6;p++){let g=p%2?-1:1,m=f+p*13.29,x=t.length/3,_=(S,E,A,M)=>{t.push(S,E,A),n.push(M*.58,M*.8,M)};for(let S of[-1,1]){for(let[A,M,w,v]of[[0,-.2,0,.078],[.068,-.024,0,.132],[0,.205,.01,.154],[0,0,.087,.238],[.119,-.287,0,.141],[0,-.243,0,.094]])_(A*S,M,w,v);let E=t.length/3-6;r.push(E,E+1,E+3,E+3,E+1,E+2,E,E+4,E+5,E,E+2,E+1);for(let A=0;A<5;A++){let M=A*.25,w=M*.51;_(S*w,.056-.071*M*M,.02,.22-.068*M),_(S*w,-.142+.063*M,.008,.087+.036*M);let v=t.length/3-2;A&&r.push(v-2,v,v+1,v-2,v+1,v-1)}for(let A=0;A<5;A++){let M=t.length/3;_(S*.454,-.087+A*.025,.012,.12),_(S*(.556+.071*Math.sin(.62*A)),-.21+.048*A,.012,.166),_(S*.49,-.051+.025*A,.012,.11),r.push(M,M+1,M+2)}}s.push({y:f+p*.69,seed:m,s:g,start:x,finish:t.length/3})}let l=new gt,c=new Ke(t,3);c.setUsage(ii),l.setIndex(r),l.setAttribute("position",c),l.setAttribute("color",new Ke(n,3));let h=new ct(l,new rn({side:pt,vertexColors:!0,toneMapped:!1}));h.frustumCulled=!1,h.name="Jackdaws \u2022 creek passage",i.add(h);let d=-1,u=-100;return(f,p)=>{let g=Math.abs(p.y-u)>6||f<d||f-d>.25;u=p.y,d=f;for(let m of s){let{y:x,seed:_,s:S,start:E,finish:A}=m,M=p.y-x+17+1.8*o(_);g||M<-9?m.startTime=M>=0?f-M*.102:null:m.startTime==null&&M>=0&&(m.startTime=f);let w=m.startTime==null?0:f-m.startTime,v=Math.min(1,w/1.86),y=v*v*(3-2*v),P=S*(.63-1.53*y+.18*a(_)),b=e(x)+S*(-2.9+5.53*y+.31*o(_)),C=.98+.33*a(_)+y*(6.78+1.2*o(_))+.81*Math.sin(Math.PI*v)+Math.max(0,w-1.86)*3.6,D=x+y*(6.1+o(_)),L=.59+.105*a(_),U=f*26.8+_,V=lt.smoothstep(w,0,.21),R=.36*S*o(v*6),z=a(P),B=o(P);for(let Z=E;Z<A;Z++){let se=3*Z,he=t[se],fe=t[se+1],_e=Math.abs(he),Ie=R+Math.sign(he)*V*(.14+.93*o(U-_e*1.3)),Y=Math.max(0,_e-.25)*.92*(1+a(U)),ie=L*(he*a(Ie)-(1-V)*he*.81),pe=L*(fe-.55*_e*(1-V)-.11*Y),we=L*(t[se+2]+he*o(Ie)-Y*.32*V);c.setXYZ(Z,b+z*ie+B*pe,D-B*ie+z*pe,C+we)}}c.needsUpdate=!0}}function $f(){let i=new vn,e={value:0},t=Math.PI,n=t*2,{sin:s,cos:r,sqrt:o,abs:a,min:l,max:c,pow:h}=Math,d=lt.clamp,u=39343,f=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,p=(W,ne)=>W+(ne-W)*f(),g=(W,ne,Ae)=>new oe(W,ne,Ae),m=W=>4.2*s(W*.074-.39)+1.33*s(.142*W+.46),x=W=>3.64+.47*s(.135*W)+.28*r(.33*W)+1.68*Math.exp(-((W-109)**2)/170),_=W=>1.92+.49*r(W*.095)+.29*r(.19*W-.3)+1.25*Math.exp(-((W-112)**2)/290),S=W=>m(W)+.32*s(W*.182);function E(W){let ne=W*140;return{pos:[S(ne),ne,_(ne)],target:[S(ne+8.3),ne+8.3,_(ne+8.3)-.12+.29*s(ne*.1)],roll:-.078*s(.074*ne-.39)-.058*s(.142*ne+.46)}}function A(W){return W.y=d(W.y,-4,145),W.x=d(W.x,m(W.y)-2.55,m(W.y)+2.55),W.z=d(W.z,.75,5.4),W}let M=(W,ne)=>{let Ae=a(W-m(ne))-x(ne);return Ae<=0?Ae*.69-.04:.58*(1-Math.exp(-Ae*1.12))+Ae*.107+l(Ae*.38,1)*(.41*s(.54*W+.18*ne)+.21*s(W*.41-ne*.77)+.084*s(2.53*W+1.71*ne))-.04},w=(()=>{let ne=new Uint8Array(262144),Ae=new Float32Array(256*256);for(let de=4;de<=256;de*=2){let ye=Float32Array.from({length:de*de},f),De=h(de/4,-.51);for(let Ue=0;Ue<256*256;Ue++){let Pe=Ue%256*de/256,Le=(Ue>>8)*de/256,Ne=Pe|0,Oe=Le|0,ke=(Ne+1)%de,Xe=(Oe+1)%de,Je=Pe-Ne,st=Le-Oe;Ae[Ue]+=De*((1-st)*(ye[Oe*de+Ne]*(1-Je)+ye[Oe*de+ke]*Je)+st*(ye[Xe*de+Ne]*(1-Je)+ye[Xe*de+ke]*Je)-.5)}}for(let de=0;de<256*256;de++){let ye=Ae[de],De=Ae[(de>>8<<8)+(de+1)%256];ne[4*de]=d(128+ye*111,0,255),ne[4*de+1]=d(126+280*(De-ye)+ye*46,0,255),ne[4*de+2]=d(110+105*s(de%256*.38+ye*3.45)+ye*37,0,255),ne[4*de+3]=255}let ve=new on(ne,256,256);return ve.wrapS=ve.wrapT=gn,ve.generateMipmaps=!0,ve.magFilter=Et,ve.minFilter=Yl,ve.needsUpdate=!0,{value:ve}})(),v=(()=>{let W=document.createElement("canvas");W.width=W.height=512;let ne=W.getContext("2d");ne.lineCap="round";function Ae(de,ye,De,Ue,Pe,Le){let Ne=de+Ue*r(De),Oe=ye+Ue*s(De);if(ne.strokeStyle="#344348",ne.lineWidth=Pe,ne.beginPath(),ne.moveTo(de,ye),ne.quadraticCurveTo((de+Ne)/2+3,(ye+Oe)/2,Ne,Oe),ne.stroke(),Le>0)for(let ke=0;ke<4;ke++){let Xe=.4+.195*ke;Ae(de+(Ne-de)*Xe,ye+(Oe-ye)*Xe,De+p(.34,1.05)*(ke%2?1:-1),Ue*p(.41,.69),Pe*.56,Le-1)}else for(let ke=0;ke<10;ke++){let Xe=f(),Je=De+p(-1.3,1.3),st=p(7,18),ut=de+(Ne-de)*Xe+st*.57*r(Je),et=ye+(Oe-ye)*Xe+st*.57*s(Je),it=p(.41,1.14);ne.fillStyle="rgb("+160*it+","+210*it+","+195*it+")",ne.beginPath(),ne.ellipse(ut,et,st,st*.36,Je,0,n),ne.fill()}}for(let de=0;de<5;de++)Ae(253,485,-t/2+(de-2)*.36,p(144,223),6,3);let ve=new an(W);return ve.anisotropy=2,{value:ve}})(),y=(()=>{let ne=new Float32Array(262144),Ae=new Uint8Array(4*512*512),ve=(ke,Xe)=>{let Je=Float32Array.from({length:ke*Xe},f);return(st,ut)=>{let et=(st%1+1)%1*ke,it=(ut%1+1)%1*Xe,rt=et|0,G=it|0,Ce=et-rt,Ve=it-G;Ce*=Ce*(3-2*Ce),Ve*=Ve*(3-2*Ve);let Ge=(rt+1)%ke,ze=(G+1)%Xe*ke,Qe=G*ke;return(Je[Qe+rt]*(1-Ce)+Je[Qe+Ge]*Ce)*(1-Ve)+(Je[ze+rt]*(1-Ce)+Je[ze+Ge]*Ce)*Ve}},de=ve(8,6),ye=ve(16,18),De=ve(20,4),Ue=ve(51,9),Pe=ve(120,22),Le=ve(228,82),Ne=ve(42,54);for(let ke=0;ke<512;ke++)for(let Xe=0;Xe<512;Xe++){let Je=ke*512+Xe,st=ke/512,ut=Xe/512+.034*de(Xe/512,st)+.009*ye(Xe/512,st),et=De(ut,st),it=Ue(ut,st),rt=Pe(ut,st),G=Le(ut,st),Ce=.56*et+.29*it+.15*rt,Ve=c(0,1-a(Ce-.32)*10)**2;ne[Je]=.11+Ce*.58+.16*rt+.14*G-.26*Ve-.17*c(0,1-a(it-.4)*11),Ae[4*Je+2]=255*d(.51*Ne(ut,st)+.29*ye(ut,st)+.2*G,0,1),Ae[4*Je+3]=255}for(let ke=0;ke<ne.length;ke++){let Xe=ke%512;Ae[4*ke]=255*d(ne[ke],0,1),Ae[4*ke+1]=255*d(.5+1.7*(ne[ke-Xe+(Xe+1)%512]-ne[ke-Xe+(Xe+512-1)%512]),0,1)}let Oe=new on(Ae,512,512);return Oe.wrapS=Oe.wrapT=gn,Oe.generateMipmaps=!0,Oe.magFilter=Et,Oe.minFilter=cn,Oe.anisotropy=4,Oe.needsUpdate=!0,{value:Oe}})(),P=(()=>{let W=document.createElement("canvas");W.width=256,W.height=512;let ne=W.getContext("2d");ne.lineCap="round",ne.lineWidth=4,ne.strokeStyle="#b1ca84",ne.beginPath(),ne.moveTo(128,512),ne.lineTo(128,4),ne.stroke();for(let ve=0;ve<23;ve++)for(let de of[-1,1]){let ye=(ve+(de>0?.52:0))/23,De=467-448*ye,Ue=(.16+.84*h(s(t*(.19+.8*ye)),.73))*(92+17*f()),Pe=(23+36*ye)*(.82+.23*f()),Le=.7+.26*f();ne.fillStyle="rgb("+Math.round(182*Le)+","+Math.round(240*Le)+","+Math.round(165*Le)+")",ne.beginPath(),ne.moveTo(127,De+3),ne.quadraticCurveTo(128+Ue*de*.52,De+7-Pe*.44,128+de*Ue,De-Pe);for(let Ne=9;Ne>=0;Ne--){let Oe=Ne/10;ne.lineTo(128+de*Ue*Oe,De-Oe*Pe-(4+16*s(Oe*t))*(.8+.26*f())),ne.lineTo(128+de*Ue*c(0,Oe-.045),De-Oe*Pe-(4+8*s(Oe*t)))}ne.fill(),ne.strokeStyle="rgba(205,255,161,.69)",ne.lineWidth=1,ne.beginPath(),ne.moveTo(128,De),ne.quadraticCurveTo(128+de*Ue*.56,De-Pe*.49,128+de*Ue,De-Pe),ne.stroke()}let Ae=new an(W);return Ae.anisotropy=4,{value:Ae}})(),b={value:g(0,-100,0)},C={value:0},D=`
 uniform vec3 wakeEye;
 uniform float wakeForce;
 attribute vec3 tint;varying vec3 world,shade;varying vec2 st;
 void main(){st=uv;shade=tint;world=position;
  #ifdef LEAF_WIND
   float tip=uv.y*uv.y;
   world.xy+=tip*vec2(.065,.032)*sin(t*.72+position.x*.77+position.y*.64+position.z*.48);
   vec3 q=world-wakeEye;
   float push=(1.-smoothstep(1.,5.1,length(q*vec3(1.,.76,.89))))*wakeForce;
   world.xy+=tip*push*vec2(.14*q.x,-.28+.069*sin(t*13.+world.z*3.));
   world.z-=tip*push*.13;
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,L=`
 uniform float t;uniform sampler2D grain,treeMap,barkMap,fernMap;
 varying vec3 world,shade;varying vec2 st;
 float pool(vec3 p){
  vec2 q=p.xy+vec2(.54,-.26)*p.z;
  float k=floor((q.y-5.)/18.),y=14.+18.*k;
  float x=4.2*sin(y*.074-.39)+1.33*sin(.142*y+.46)+1.9*sin(3.77*k+.82);
  vec2 delta=(q-vec2(x,y))/vec2(3.45,3.95);
  return max(0.,1.-dot(delta,delta)*.62);
 }
 void main(){vec3 c=shade;
 `,U=`
  float depth=distance(world,cameraPosition);
  // Leave nearby detail crisp, then separate the silhouettes of the far bank.
  c=mix(c,c*vec3(.42,.53,.67)+vec3(.038,.093,.17),smoothstep(10.,48.,depth));
  c=mix(c,vec3(.052,.126,.204),smoothstep(47.,123.,depth)*.79);
  gl_FragColor=vec4(c,1.);
 }`,V=[];function R(){let W=[],ne=[],Ae=[],ve=[];return{add:(Ue,Pe,Le=1,Ne=0,Oe=0)=>(W.push(Ue.x,Ue.y,Ue.z),ne.push(Le*Pe[0],Le*Pe[1],Le*Pe[2]),Ae.push(Ne,Oe),W.length/3-1),quad:(Ue,Pe,Le,Ne)=>ve.push(Ue,Pe,Le,Ue,Le,Ne),idx:ve,draw:(Ue,Pe,Le=!1)=>{let Ne=new gt;for(let[et,it,rt]of[["position",W,3],["tint",ne,3],["uv",Ae,2]])Ne.setAttribute(et,new Ke(it,rt));let Oe=new Uint32Array(34),ke=new Uint8Array(ve.length/3);for(let et=0;et<ve.length;et+=3){let it=d(Math.floor((W[3*ve[et]+1]+40)/8),0,32);ke[et/3]=it,Oe[it+1]+=3}for(let et=1;et<Oe.length;et++)Oe[et]+=Oe[et-1];let Xe=Oe.slice(),Je=W.length/3>=65535?new Uint32Array(ve.length):new Uint16Array(ve.length);for(let et=0;et<ve.length;et+=3){let it=ke[et/3],rt=Xe[it];Je[rt]=ve[et],Je[rt+1]=ve[et+1],Je[rt+2]=ve[et+2],Xe[it]+=3}Ne.setIndex(new Tt(Je,1)),V.push({g:Ne,offsets:Oe});let st=new at({defines:Le?{LEAF_WIND:1}:{},uniforms:{grain:w,treeMap:v,barkMap:y,fernMap:P,t:e,wakeEye:b,wakeForce:C},side:pt,vertexShader:"uniform float t;"+D,fragmentShader:L+Ue+U}),ut=new ct(Ne,st);ut.name=Pe,i.add(ut),W.length=ne.length=Ae.length=ve.length=0}}}let z=[],B=[],Z=[],se=R(),he=R(),fe=R(),_e=R(),Ie=R(),Y=R(),ie=R(),pe=R(),we=R(),be=[.225,.172,.155],$=[.14,.306,.187],ue=[.156,.399,.258],X=[.29,.353,.392],O=[.31,.802,1.02],H=[1,.64,.26],j=(W,ne)=>.8+.105*s(W*.61+ne*.47)+.16*s(ne*.36-W*.23);function Q(W,ne,Ae,ve,de=7,ye=1){let De,Ue=0;for(let Pe=0;Pe<ne.length;Pe++){let Le=ne[Pe],Ne=ne[l(Pe+1,ne.length-1)].clone().sub(ne[c(0,Pe-1)]).normalize();Pe&&(Ue+=Le.distanceTo(ne[Pe-1])),De||(De=a(Ne.x)>.88?g(0,1,0):g(1,0,0)),De.addScaledVector(Ne,-De.dot(Ne)).normalize();let Oe=Ne.clone().cross(De);for(let ke=0;ke<=de;ke++){let Xe=n*ke/de,Je=De.clone().multiplyScalar(r(Xe)).addScaledVector(Oe,s(Xe)),st=Ae[Pe]*(1+ye*.089*s(5*Xe+.32*Pe)+ye*.064*s(3*Xe-.43*Pe)+ye*.029*r(8*Xe+.23*Pe)),ut=Le.clone().addScaledVector(Je,st),et=ye?(.68+.43*Je.z+.22*Je.y-.21*Je.x)*j(Le.x,Le.y):1;ye&&W===se&&(et+=.42*c(0,r(Xe*4+.62*Pe))*.34+.17*c(0,-Je.y));let it=W.add(ut,ve,c(.21,et),ke/de*c(1,Math.round(Ae[0]*2.3)),Ue*.229);Pe&&ke&&W.quad(it-de-2,it-de-1,it,it-1)}}}function N(W,ne,Ae,ve){let de=s(W.y*19.37+W.z*3.64+ne.x*8.12),ye=g(-ne.y,ne.x,.28*de+.11*ne.z).normalize().multiplyScalar(.62*Ae),De=a(ne.z)<.23?ne.z<0?-.31:.31:ne.z;for(let Ue=0;Ue<=2;Ue++){let Pe=Ue*.5,Le=W.clone().addScaledVector(ne,Ae*Pe);Le.z+=Ae*((De-ne.z)*Pe+.128*s(Pe*t));for(let Ne=-1;Ne<=1;Ne++){let Oe=Le.clone().addScaledVector(ye,Ne);Oe.z-=Ae*a(Ne)*(.104+.112*Pe),a(Oe.x-m(Oe.y))<3.32&&W.z>5.7&&(Oe.z=c(5.72,Oe.z));let ke=fe.add(Oe,ve,(.49+.68*Pe)*(Ne===0?1.13:.88+.07*Ne),(Ne+1)*.5,Pe);Ue&&Ne>-1&&fe.quad(ke-4,ke-3,ke,ke-1)}}}for(let W of[-1,1])for(let ne=0;ne<=430;ne++){let Ae=-34+ne*.5;for(let ve=0;ve<=42;ve++){let de=-1.8+ve*.342+.022*c(0,ve-10)**2,ye=m(Ae)+W*(x(Ae)+de),De=M(ye,Ae),Ue=j(ye,Ae)*(.63+.36*c(0,r(ye*.43-Ae*.51))+.19*s(ye*1.83+Ae*1.28))*(.45+.55*d(De*3,0,1)),Pe=_e.add(g(ye,Ae,De),$,Ue,ye,Ae);ve&&ne&&_e.quad(Pe-44,Pe-43,Pe,Pe-1)}}_e.draw(`vec3 m=texture2D(grain,world.xy*.193).rgb;
  c*=(.54+m.r*.75+m.g*.4)*(.58+.81*texture2D(grain,world.xy*.84).r);
  c+=vec3(.04,.097,.173)*exp(-2.7*abs(world.z)); c*=.78+pool(world)*.74;`,"Moss banks");let ee=new zs(1,1).attributes.position;function J(W,ne,Ae,ve,de,ye,De){let Ue=p(0,n);for(let Pe=0;Pe<ee.count;Pe++){let Le=ee.getX(Pe),Ne=ee.getY(Pe),Oe=ee.getZ(Pe),ke=1+.13*s(3*Le+4*Ne+Ae)+.095*s(6*Ne+Oe*.5+Ue),Xe=g(W+ke*ve*(Le*r(Ue)-Ne*s(Ue)),ne+ke*de*(Le*s(Ue)+Ne*r(Ue)),Ae+Oe*ke*ye),Je=.62+.38*Oe+.23*Ne-.14*Le,st=he.add(Xe,Oe>.56&&Ae>.14?$:De,Je);Pe%3===2&&he.idx.push(st-2,st-1,st)}}for(let W=0;W<290;W++){let ne=p(-10,161),Ae=m(ne)+(W%2?1:-1)*(x(ne)+p(-.87,3)),ve=.16+.96*f()**3;J(Ae,ne,M(Ae,ne)+ve*.04,ve,ve*p(.74,1.45),ve*p(.65,1.13),X)}for(let W of[-1,1])for(let ne=0;ne<4;ne++)for(let Ae=0;Ae<48+ne*10;Ae++){let ve=-25+(Ae+f()*.74)*200/(48+ne*10),de=m(ve)+W*(x(ve)+1.93+p(.02,3.95)+ne*p(4.5,8.6)),ye=M(de,ve)-.34,De=p(.32,1.14)*(ne===0?1.12:.87),Ue=p(15,29),Pe=f()*n,Le=p(-3.45,2.8),Ne=p(.75,1.24),Oe=ne<2?be.map(Xe=>Xe*Ne):[.111,.164,.207],ke=[];for(let Xe=0;Xe<=8;Xe++){let Je=Xe/8;ke.push(g(de+W*(Je*Le+.61*(r(Je*8+Pe)-r(Pe))),ve+Je*1.73*s(Pe)+.41*s(Je*12+Pe),ye+Ue*h(Je,1.43)))}if(ke[0].z-=.15+.23*ne,Q(se,ke,[1.62,1.2,.99,.84,.72,.58,.49,.34,.126].map(Xe=>Xe*De),Oe,ne===0?20:ne===1?12:6),ne===0){let Xe=(Je,st,ut)=>{let et=l(6,Je|0),it=Je-et,rt=([1.62,1.2,.99,.84,.72,.58,.49,.34][et]*(1-it)+[1.2,.99,.84,.72,.58,.49,.34,.126][et]*it)*De;return ke[et].clone().lerp(ke[et+1],it).add(g(rt*ut*r(st),rt*ut*s(st),0))};for(let Je=0;Je<4;Je++){let st=(W>0?t:0)+p(-1.63,1.63),ut=p(.34,.85),et=[],it=[];for(let rt=0;rt<=14;rt++){let G=.07+rt*.265,Ce=st+.23*s(G*2.32+Je)+ut*G*.46;et.push(Xe(G,Ce,.94+.055*s(2.4*G+Pe))),it.push(De*(.23-.014*rt)*(.73+.28*r(rt*.78))),rt>1&&rt<6&&f()<.48&&T(et[rt],Ce,p(.48,.94),.14)}Q(se,et,it,Je===2?[.165,.231,.139]:Oe,5)}if(f()<.66){let Je=.67+f()*.97,st=(W>0?t:0)+p(-.75,.75);for(let ut=0;ut<6;ut++){let et=st+s(ut*1.83)*.42,it=Xe(Je+ut*.099,et,.87),rt=(.46-.044*ut)*p(.71,1.32)*(.55+.62*De);I(it,et,rt)}}if(f()<.83){let Je=(W>0?t:0)+p(-1.32,1.32),st=Xe(p(1.25,2.18),Je,.93),ut=p(1.04,3.1),et=g(r(Je)*ut,s(Je)*ut,p(-.12,1.18)),it=[];for(let rt=0;rt<6;rt++){let G=st.clone().addScaledVector(et,rt/5);if(G.z+=.42*s(rt*.98)+rt*rt*.045,G.x=m(G.y)+W*c(3.82,a(G.x-m(G.y))),it.push(G),rt>1)for(let Ce=0;Ce<3;Ce++){let Ve=Je+p(-1.77,1.77);N(G,g(.8*r(Ve),.8*s(Ve),p(.17,.81)),p(.67,1.93),[.21,.492,.247])}}Q(se,it,[.23,.184,.134,.098,.073,.016],Oe,7)}}if(ne<2)for(let Xe=0;Xe<(ne===0?6:3);Xe++){let Je=n*(Xe+f()*.7)/6,st=p(1.75,4.6)*De,ut=[];for(let et=0;et<6;et++){let it=et/5,rt=de+r(Je)*st*it+.31*s(et),G=ve+s(Je)*st*it-.19*r(et*1.27),Ce=d(a(rt-m(G)),3.14,100),Ve=m(G)+W*Ce;ut.push(g(Ve,G,M(Ve,G)+(1.92*(1-it)**4+.35*s(t*it)-.14*it)*De))}Q(se,ut,[.64,.59,.41,.247,.15,.029].map(et=>et*De),be,7)}for(let Xe=0;Xe<(ne===0?5:ne===1?3:1);Xe++){let Je=ke[3+Xe%4],st=p(0,n),ut=p(2.2,7.8),et=[Je];for(let it=1;it<=5;it++){let rt=it/5,G=ut*r(st)*rt,Ce=ut*s(st)*rt+.36*s(it),Ve=Je.x+G,Ge=Je.y+Ce;et.push(g(Ve,Ge,c(a(Ve-m(Ge))<3.6?7.8:2.7,Je.z+rt*p(2.3,4.3)+.53*s(it))))}Q(se,et,[.53,.4,.29,.2,.107,.012].map(it=>it*De),Oe,ne<2?7:4);for(let it=0;it<4;it++){let rt=p(0,n),G=g(r(rt),s(rt),p(-.71,.89)).normalize();N(et[3+it%3],G,p(2.9,5.7),ne===0?ue:[.105,.248,.251])}}}function ae(W,ne,Ae,ve,de){z.push(W,ne,Ae),B.push(...ve),Z.push(de)}function te(W,ne,Ae,ve,de){let ye=[[-.9,-.53],[-.84,-.73],[-.71,-.83],[-.62,-.83],[-.56,-.755],[.51,-.755],[.58,-.83],[.81,-.83],[.89,-.7],[.89,.67],[.73,.79],[-.78,.79],[-.9,.53]],De=[.59,.87,.67,.91,.61,.76,1.12,.81,.69,1.08,.73,.58,.52],Ue=de?[.43,.404,.323]:X,Pe=(ke,Xe)=>W((ke?Ae:ne)+(ke?-.0035:.0035),ye[Xe][0]*ve,ye[Xe][1]*ve);for(let ke=0;ke<ye.length;ke++){let Xe=(ke+1)%ye.length,Je=ke===2||ke===6?[.57,.41,.206]:Ue,st=Pe(0,ke),ut=Pe(1,ke),et=Pe(0,Xe),it=Pe(1,Xe);he.quad(he.add(st,Je,De[ke]*.75),he.add(ut,Je,De[ke]*.79),he.add(it,Je,De[ke]),he.add(et,Je,De[ke]*1.06));for(let rt=0;rt<2;rt++){let G=he.add(W(rt?Ae-.0035:ne+.0035),Ue,.32);he.idx.push(G,he.add(rt?ut:st,Ue,.41),he.add(rt?it:et,Ue,.36))}}for(let ke of[-.695,.675]){let Xe=[W(ne,ke*ve,-.855*ve),W((ne+Ae)*.5,ke*ve,-.878*ve),W(Ae,ke*ve,-.855*ve)];Q(he,Xe,[.042,.053,.042],[.63,.465,.23],6,0)}let Le=W((ne+Ae)*.5,0,-ve*.817),Ne=g(r((ne+Ae)*.5),0,s((ne+Ae)*.5)),Oe=g(-Ne.z,0,Ne.x);for(let[ke,Xe,Je]of[[.37,.192,[.56,.383,.142]],[.235,.102,de?[1,.83,.36]:O]]){let st=[Ne,Oe,Ne,Oe].map((et,it)=>Le.clone().addScaledVector(et,[ke,Xe,-ke,-Xe][it])),ut=Le.clone().add(g(0,-.105,0));for(let et=0;et<4;et++)Y.idx.push(Y.add(ut,Je,1.15),Y.add(st[et],Je,.74),Y.add(st[(et+1)%4],Je,.52+et*.115));Le.y-=.081}ae(Le.x,Le.y-.1,Le.z,de?H:O,de?2.03:1.12)}for(let[W,ne,Ae]of[[19,4.9,!1],[43,4.37,!0],[72,5.15,!1],[100,4.5,!0],[134,5.05,!1]]){let de=function(ye,De=0,Ue=0){return g(ve+(ne+De)*r(ye),W+Ue,2.76+(ne+De)*s(ye))},ve=m(W);for(let ye of[-1,1]){let De=ve+ye*ne;if(Ae){Q(he,[g(De,W,-.52),g(De,W,1),g(De,W,2.8)],[1.44,1.02,1.06],X,9);for(let Ue of[.31,2.25])Q(he,[0,.056,.115,.245,.306,.359,.413].map(Le=>g(De,W,Ue+Le)),[1.13,1.24,1.3,1.3,1.2,1.145,1.08],X,14,0),Q(he,[g(De,W,Ue+.087),g(De,W,Ue+.126)],[1.311,1.311],[.48,.338,.155],14,0);for(let Ue=0;Ue<14;Ue++){let Pe=n*Ue/14,Le=De+1.027*r(Pe),Ne=W+1.027*s(Pe);Q(he,[g(Le,Ne,.65),g(Le,Ne,.89),g(Le,Ne,2.11),g(Le,Ne,2.31)],[.136,.097,.092,.137],[.316,.386,.412],6)}for(let Ue=0;Ue<17;Ue++){let Pe=n*Ue/17,Le=g(De+.372*r(Pe),W-1.145,1.51+.62*s(Pe)),Ne=g(De+.372*r(Pe+n/17),W-1.145,1.51+.62*s(Pe+n/17));Q(he,[Le,Ne],[.037,.037],[.67,.501,.227],5,0)}for(let Ue=0;Ue<3;Ue++){let Pe=g(De,W-1.175,1.13+Ue*.38),Le=Ue===1?[1,.73,.314]:O,Ne=g(0,0,.183),Oe=g(.104,0,0);Y.quad(Y.add(Pe.clone().sub(Ne),Le,.61),Y.add(Pe.clone().add(Oe),Le,.79),Y.add(Pe.clone().add(Ne),Le),Y.add(Pe.clone().sub(Oe),Le,.84)),ae(De,W-1.21,Pe.z,Le,1.33)}}else Q(se,[g(De+ye*1.41,W,.05),g(De+ye*.35,W+.09,1),g(De,W,2.9)],[1.42,.91,.75],be,10)}for(let ye=0;ye<17;ye++){let De=ye*t/17,Ue=(ye+1)*t/17;if(Ae){let Le=p(.955,1.012)*(ye===8?1.295:1);te(de,De,Ue,Le,ye===8)}let Pe=de(De,.2,p(-.7,.7));for(let Le=0;Le<4;Le++)N(Pe,g(p(-.62,.62),p(-.73,.73),p(.61,1.36)),p(1.35,3.4),ue);for(let Le=0;Le<3;Le++){let Ne=p(De,Ue),Oe=p(.64,2.82),ke=de(Ne,0,-.5),Xe=[ke];for(let Je=1;Je<6;Je++){let st=ke.clone().add(g(.115*s(Je*1.4),.14*r(Je),-Oe*Je/5));if(a(st.x-m(st.y))<3.3&&st.z<5.8)break;Xe.push(st),N(st,g(Je%2?.6:-.6,.23,-1).normalize(),.56,ue)}Xe.length>1&&Q(se,Xe,Xe.map(()=>.026),$,4)}}for(let ye=0;ye<5;ye++){let De=[],Ue=[];for(let Pe=0;Pe<41;Pe++){let Le=t*Pe/40,Ne=Le*6+n*ye/5;De.push(de(Le,(Ae?.87:.53)*r(Ne),(Ae?.87:.52)*s(Ne))),Ue.push(Ae?.058:.39+.11*r(Ne))}Q(se,De,Ue,Ae?$:be,7)}}function I(W,ne,Ae){for(let de=0;de<5;de++){let ye=[.02,.43,.8,1,.95][de],De=[.03,.22,.14,.019,-.08][de],Ue=[[.39,.16,.061],[.68,.331,.099],[.84,.408,.111],[1,.763,.318],[.82,.37,.057]];for(let Pe=0;Pe<=11;Pe++){let Le=Pe/11,Ne=ne+(Le-.5)*2.86,Oe=Ae*ye*(.84+.18*s(Le*t)+.05*s(16*Le+ne)),ke=W.clone().add(g(r(Ne)*Oe,s(Ne)*Oe,Ae*(De+.072*s(Le*8+ne)))),Xe=pe.add(ke,Ue[de],.95+.07*s(Le*23+ne),Le,ye);de&&Pe&&pe.quad(Xe-11-2,Xe-11-1,Xe,Xe-1)}}ae(W.x+Ae*r(ne),W.y+Ae*s(ne),W.z+.033,H,Ae*1.86)}function T(W,ne,Ae,ve){let de=f()<.5?[.31,.62,.319]:[.21,.531,.346],ye=g(r(ne),s(ne),0),De=g(-s(ne),r(ne),0),Ue=p(-.21,.21);for(let Pe=0;Pe<=5;Pe++){let Le=Pe*.2,Ne=W.clone().addScaledVector(ye,Ae*Le*(.59+.35*Le)).addScaledVector(De,Ue*Le*Le);Ne.z+=Ae*(ve*Le+.386*s(2.99*Le));let Oe=Ae*(.19+.05*s(t*Le));for(let ke of[-1,1]){let Xe=Ne.clone().addScaledVector(De,ke*Oe);Xe.z+=ke*Oe*.25*s(ne+Le*2);let Je=ie.add(Xe,de,.52+.68*o(Le),(ke+1)/2,Le);Pe&&ke>0&&ie.quad(Je-3,Je-2,Je,Je-1)}}}function q(W,ne,Ae,ve,de=1){for(let ye=0;ye<de;ye++)for(let De=0;De<Ae;De++){let Ue=De*n/Ae+W.y+.56*ye,Pe=ne*(1-ye*.26),Le=g(r(Ue),s(Ue),0),Ne=g(-s(Ue),r(Ue),0),Oe=p(.86,1.14),ke=Y.add(W,[1,.83,.49]),Xe=W.clone().addScaledVector(Le,Pe*.51);Xe.z+=Pe*(.15+.27*ye);let Je=Pe*.33,st=Xe.clone().addScaledVector(Ne,-Je),ut=Xe.clone().addScaledVector(Ne,Je);st.z+=Pe*.1,ut.z+=Pe*.11;let et=W.clone().addScaledVector(Le,Pe*Oe);et.z+=Pe*(.4+ye*.48+.24*s(Ue+.34*W.y));let it=Y.add(st,ve,.81),rt=Y.add(Xe,ve,1.12),G=Y.add(ut,ve,.76),Ce=Y.add(et,ve,.94);Y.idx.push(ke,it,rt,ke,rt,G,it,Ce,rt,rt,Ce,G)}ae(W.x,W.y,W.z+.018,ve,ne*6.8)}let re=[[.36,.77,.99],[.61,.45,.98],[.43,.59,.95],[.86,.54,.82]];for(let W=0;W<1220;W++){let ne=p(-8,162),Ae=W%2?1:-1,ve=m(ne)+Ae*(x(ne)+.045+3.14*f()**2),de=M(ve,ne),ye=g(ve,ne,de-.034),De=p(.32,.91),Ue=f()>.5?ue:$,Pe=s(ne*.54+Ae*.95)+s(ne*.17-Ae*1.32);if(W%3===0)for(let Le=0;Le<6;Le++)T(ye,Le*n/6+p(-.36,.36),De*p(.84,1.68),p(.12,.72));else for(let Le=0;Le<7;Le++){let Ne=p(0,n),Oe=p(.46,1.21)*De,ke=g(r(Ne),s(Ne),0),Xe=g(-s(Ne),r(Ne),0),Je=p(.16,.62),st=Oe*p(.05,.127);for(let ut=0;ut<=3;ut++){let et=ut/3,it=ye.clone().addScaledVector(ke,Oe*(.34*et+.47*et*et));it.z+=Oe*(Je*et+.34*s(2.61*et));for(let rt=-1;rt<=1;rt++){let G=it.clone().addScaledVector(Xe,rt*st*(.023+s(et*t)));G.z-=a(rt)*st*.37*s(et*t);let Ce=Ie.add(G,Ue,(.31+et*.94)*(rt===0?1.39:rt<0?.76:.97),(rt+1)/2,et);ut&&rt>-1&&Ie.quad(Ce-4,Ce-3,Ce,Ce-1)}}}if(f()<.19+.31*c(0,Pe)){let Le=p(.29,.83),Ne=ve+.21*s(ne*3),Oe=re[Math.floor(2+1.94*s(ne*.28+f()*.68+Ae))],ke=g(Ne,ne,de+Le);Q(Ie,[ye,ye.clone().lerp(ke,.61).add(g(.071,.06,.02)),ke],[.015,.011,.006],ue,3),q(ke,p(.059,.133),6,Oe)}}for(let W=0;W<49;W++){let ne=p(-5,155),Ae=W%2?1:-1,ve=m(ne)+Ae*(x(ne)-p(.45,1.58));for(let de=0;de<7;de++){let ye=n*(de*.383+ne),De=.38*o(de),Ue=ve+De*r(ye),Pe=ne+De*s(ye),Le=.025+.005*de,Ne=p(.124,.332);if(a(Ue-m(Pe))>x(Pe)-.04)continue;let Oe=g(Ue,Pe,Le),ke=f()<.5?[.194,.425,.245]:[.153,.324,.281];for(let Xe=0;Xe<=18;Xe++){let Je=Xe/18,st=ye+Je*(n-.223),ut=Ne*(.97+.045*s(st*7)+.05*r(st*3)),et=g(Ue+ut*r(st),Pe+ut*s(st),Le+.013+.013*s(st*3.76+ye)),it=we.add(Oe,ke,.57,0,Je);we.add(et,ke,.88+.13*s(st*5.7),1,Je),Xe&&we.idx.push(it-2,it-1,it+1)}(de===0||de===4&&W%4===0)&&q(g(Ue,Pe,Le+.055),Ne*.72,8,[.99,.72,.83],2)}}{let W=u;u=122386;for(let ne=0;ne<805;ne++){let Ae=p(-17,171),ve=ne%2?1:-1,de=p(3.22,21),ye=m(Ae)+ve*(x(Ae)+de),De=M(ye,Ae),Ue=p(.82,2.17),Pe=g(ye,Ae,De-.19),Le=de>10?[.082,.198,.156]:[.139,.338,.222];for(let Ne=0;Ne<3;Ne++){let Oe=(Ne+ne*.17)*2.09;N(Pe,g(.66*r(Oe),.66*s(Oe),p(.64,1.18)),Ue,Le)}if(ne%6===0){let Ne=g(ye,Ae,De-.18),Oe=g(ye+p(-.67,.67),Ae+p(-.56,.56),De+Ue*1.5);Q(se,[Ne,Oe],[.094,.026],be,4);for(let ke=0;ke<4;ke++){let Xe=ke*1.57+ne;N(Oe,g(.81*r(Xe),.81*s(Xe),.56),1.46*Ue,Le)}}}u=W}Zf({bend:m,width:x,routeX:S,batch:R,wood:se,tube:Q,twig:N,V:g});let Me=Jf(i,S);se.draw(`vec3 b=texture2D(barkMap,st).rgb;
 vec3 fleck=texture2D(grain,world.xy*.42+world.z*vec2(.24,.7)).rgb;
 float scatter=texture2D(grain,(world.xy+vec2(.54,-.26)*world.z)*.22).r;
 float crevice=smoothstep(.14,.68,b.r);
 float albedo=(.37+.86*crevice+.34*b.g)*(.65+.63*fleck.r);
 vec3 base=c*vec3(1.,1.07,1.22)*albedo;
 float mossy=smoothstep(.52,.78,b.b*.56+fleck.r*.35+(1.-smoothstep(.7,4.,world.z))*.17);
 c=mix(base,vec3(.087,.243,.103)*(.33+crevice)*fleck.g*2.,mossy);
 float moon=pool(world)*(.29+smoothstep(.27,.78,scatter));
 c=c*vec3(.64,.8,.99)+vec3(.012,.028,.052)*albedo;
 c+=vec3(.097,.214,.261)*moon*albedo;
 c+=vec3(.023,.052,.054)*exp(-abs(world.z-.93)*.94)*crevice;
 vec2 coarse=vec2(st.x*.43,st.y*.87)+fleck.r*.035;
 vec3 scar=texture2D(barkMap,coarse).rgb;
 c*=.78+.44*scar.r;
 c+=vec3(.021,.021,.027)*smoothstep(.47,.91,scar.b+.23*b.g);
 `,"Cedar bark, moss and climbing roots"),he.draw(`vec2 uv1=(world.xy+world.zz*vec2(.31,.95))*.32;
 vec3 b=texture2D(grain,uv1).rgb;
 float groove=abs(texture2D(grain,uv1*1.74).r-.49);
 c*=(.39+.63*b.r+.46*b.g)*(.45+1.06*texture2D(grain,uv1*3.).r)*(.77+.23*smoothstep(.003,.034,groove));
 vec3 lichen=vec3(.12,.29,.199)*(.41+b.r);
 c=mix(c,lichen,smoothstep(.584,.837,b.r+.14*(b.g-.5))*.71);
 c*=vec3(.81,.92,1.)*(.92+pool(world)*.93);
 c+=vec3(.02,.064,.09)*exp(-2.*abs(world.z));`,"Lichen covered moon gates and river stones"),fe.draw(`vec4 l=texture2D(treeMap,st);if(l.a<.46)discard;
 c*=l.rgb*(.57+.62*texture2D(grain,world.xy*.21).r);
 c+=vec3(.006,.021,.04);
 c*=vec3(.84,.94,1.02)+vec3(.87,1.02,1.12)*pool(world);`,"Canopy and hanging ivy",!0),pe.draw(`float line=sin(st.y*39.+sin(8.*st.x)+.68*sin(27.*st.x));
 float gills=.5+.5*sin(st.x*114.+5.*sin(st.x*13.)+st.y*2.);
 c*=(.66+.149*line+.26*texture2D(grain,world.xy*1.97).r)*(.71+.16*gills+.19*st.y);
 c=mix(c,vec3(.42,.19,.075),.16*(1.-st.y));
 c+=vec3(.104,.072,.023)*smoothstep(.88,.99,st.y);`,"Amber bracket fungi"),ie.draw(`vec4 f=texture2D(fernMap,st);if(f.a<.41)discard;
 c*=f.rgb*vec3(.72,.82,.98)*(.76+.68*pool(world));c+=vec3(.012,.034,.066);`,"Lacy feather ferns",!0),Ie.draw(`c*=.68+.21*texture2D(grain,world.xy).r+.61*pool(world);
 c+=vec3(.008,.019,.042);`,"Folded hosta leaves"),we.draw(`float vein=pow(abs(cos(st.y*54.)),28.)*.17;
 c*=.67+.29*texture2D(grain,world.xy*1.6).r+vein+.61*pool(world);
 c+=vec3(.064,.085,.129)*smoothstep(.91,1.,st.x);`,"Water lily rafts"),Y.draw("c*=.82+.12*sin(world.y*2.73+world.x*3.2+t*.74);","Starflowers and pale water lilies");let F=[],K=[],le=[];for(let W=-1;W<10;W++){let ne=14+18*W,Ae=m(ne)+1.9*s(3.77*W+.82);for(let ve=0;ve<7;ve++){let de=Ae+p(-1.64,1.64),ye=ne+p(-1.2,1.2),De=ve?p(.105,.49):1.85,Ue=ve?p(.065,.18):.113,Pe=p(8.4,13.8);for(let Le=0;Le<=12;Le++)for(let Ne=0;Ne<=1;Ne++){let Oe=Le*n/12,ke=Ne*Pe,Xe=De*(Ne?.59:1),Je=F.length/3;F.push(de-.54*ke+Xe*r(Oe),ye+.26*ke+Xe*s(Oe),ke),K.push(r(Oe),s(Oe),Ue,Ne),Le&&Ne&&le.push(Je-3,Je-1,Je,Je-3,Je,Je-2)}}}let Re=new gt;Re.setAttribute("position",new Ke(F,3)),Re.setAttribute("shape",new Ke(K,4)),Re.setIndex(le);let xe=new ct(Re,new at({transparent:!0,depthWrite:!1,blending:hn,uniforms:{grain:w,t:e},vertexShader:`attribute vec4 shape;varying vec4 profile;varying vec3 p;
  void main(){profile=shape;p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform sampler2D grain;uniform float t;varying vec4 profile;varying vec3 p;
  void main(){
   vec3 v=cameraPosition-p;
   float d=length(v);
   vec3 n=vec3(profile.xy,dot(profile.xy,vec2(.54,-.26)));
   float rim=max(0.,dot(normalize(n),normalize(v)));
   float fall=smoothstep(.01,.29,profile.w)*(1.-smoothstep(.54,1.,profile.w));
   float depth=smoothstep(1.2,4.,d)*(1.-smoothstep(14.,45.,d));
   float noise=texture2D(grain,(p.xy+vec2(.54,-.26)*p.z)*.32+vec2(t*.008,.0)).r;
   gl_FragColor=vec4(.44,.84,1.,profile.z*depth*rim*rim*fall*(.55+noise));
  }`}));xe.name="Silver shafts through the canopy",i.add(xe);let ce=new ct(new pn(370,32,16),new at({side:ln,depthWrite:!1,uniforms:{grain:w},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D grain;void main(){
   vec3 d=normalize(v);float z=max(0.,d.z);
   float r=distance(d,normalize(vec3(-.185,1.,.151)));
   vec3 c=mix(vec3(.16,.325,.428),vec3(.019,.039,.136),pow(z,.52));
   vec2 uv=d.xy/(.16+z);
   c+=(texture2D(grain,uv*.136).r-.44)*.12;
   c+=vec3(.36,.64,.9)*exp(-r*9.)+vec3(.19,.27,.33)*exp(-r*3.);
   c=mix(c,vec3(.94,.99,1.)*(.77+.39*texture2D(grain,d.xz*7.).r),1.-smoothstep(.059,.060,r));
   float star=fract(sin(dot(floor(uv*121.),vec2(41.2,18.8)))*381.37);
   if(star>.969)c+=vec3(.48,.74,.91)*(1.-smoothstep(.01,.17,length(fract(uv*121.)-.5)));
   float az=atan(d.x,d.y);
   for(int i=0;i<3;++i){
    float j=float(i),angle=az+j*1.65;
    float horizon=.072-.028*j+.031*sin(angle*13.)+.013*cos(angle*27.)+.008*sin(angle*91.);
    float pine=fract(293.*angle);
    float peak=(1.-abs(2.*pine-1.))*(.83+.37*sin(floor(293.*angle)*11.));
    horizon+=.016*peak*(.74+.23*cos(2371.*angle))+.003*sin(1782.*angle);
    vec3 ridge=mix(vec3(.08,.185,.281),vec3(.029,.079,.118),j*.46);
    c=mix(c,ridge,1.-smoothstep(horizon-.002,horizon+.002,d.z));
   }
   gl_FragColor=vec4(c,1.);
  }`}));ce.name="Moon over the forest",ce.frustumCulled=!1,ce.renderOrder=-100,i.add(ce);for(let W=0;W<730;W++){let ne=p(-6,167),Ae=m(ne)+p(-7,7);ae(Ae,ne,p(.52,7.3),W%4===1?O:H,-p(.25,.8))}let Ee=new gt;Ee.setAttribute("position",new Ke(z,3)),Ee.setAttribute("tint",new Ke(B,3)),Ee.setAttribute("size",new Ke(Z,1));let We={value:850},Ze=new Zn(Ee,new at({transparent:!0,depthWrite:!1,blending:hn,uniforms:{t:e,res:We},vertexShader:`uniform float t,res;attribute float size;attribute vec3 tint;varying vec3 c;
   void main(){float a=position.y*3.287+position.x;vec3 p=position;
    if(size<0.)p+=vec3(.42*sin(a+t),.32*cos(.6*t+a),.35*cos(.87*t+a));
    vec4 q=viewMatrix*vec4(p,1.);q.z+=.045;gl_Position=projectionMatrix*q;
    float s=(size<0.?.69+.3*sin(t*2.32+a):.4);
    c=tint*s*smoothstep(.45,1.8,-q.z);gl_PointSize=clamp(abs(size)*res/max(.2,-q.z),2.,174.);
   }`,fragmentShader:`varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;
   gl_FragColor=vec4(c,(exp(-r*r*6.)*.21+exp(-r*r*29.)*.27+exp(-r*r*340.))*(1.-smoothstep(.7,1.,r)));}`}));i.add(Ze);let qe=new Yt,ot=new Mt,Te=new $t(600,354),je=new ct(new Wt(45,210),new at({uniforms:{t:e,grain:w,reflection:{value:Te.texture},vp:{value:ot}},vertexShader:`uniform mat4 vp;varying vec4 mirrorCoord;varying vec3 P;
    void main(){P=(modelMatrix*vec4(position,1.)).xyz;mirrorCoord=vp*vec4(P,1.);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`uniform sampler2D reflection,grain;uniform float t;varying vec4 mirrorCoord;varying vec3 P;
    void main(){
     vec2 uv=.5+.5*mirrorCoord.xy/mirrorCoord.w;
     vec3 V=normalize(cameraPosition-P);
     vec2 a=texture2D(grain,P.xy*vec2(.17,.62)+vec2(t*.011,t*.091)).rg-.5;
     vec2 b=texture2D(grain,P.xy*vec2(.083,.33)-vec2(t*.008,t*.047)).rg-.5;
     vec2 fine=texture2D(grain,P.xy*vec2(.49,1.15)+vec2(-t*.043,t*.141)).rg-.5;
     vec2 d=(a+b+fine*.24)*vec2(.019,.046)*(.38+V.z);
     vec3 ref=texture2D(reflection,clamp(uv+d,.003,.997)).rgb;
     float f=.32+.61*pow(1.-max(0.,V.z),2.);
     float y=P.y,xx=4.2*sin(y*.074-.39)+1.33*sin(.142*y+.46);
     float w=3.64+.47*sin(.135*y)+.28*cos(.33*y)+1.68*exp(-pow(abs(y-109.),2.)/170.);
     float bank=w-abs(P.x-xx);
     float reach=smoothstep(-.13,1.74,bank);
     float k=floor((y-5.)/18.),Y=14.+18.*k;
     float X=4.2*sin(Y*.074-.39)+1.33*sin(.142*Y+.46)+1.9*sin(3.77*k+.82);
     vec2 delta=(P.xy-vec2(X,Y))/vec2(3.45,3.95);
     float pool=max(0.,1.-dot(delta,delta)*.62);
     float detail=texture2D(grain,P.xy*.54+a*.047).r;
     float caustic=pow(max(0.,1.-abs(a.x+b.x*.76+fine.x*.33)*11.),3.);
     vec3 bed=vec3(.011,.09,.131)+vec3(.034,.125,.14)*(a.x+b.x+.42);
     bed+=vec3(.019,.182,.184)*pool*(.39+.94*detail+caustic*.42);
     bed=mix((.47+.76*detail)*vec3(.076,.157,.146),bed,reach);
     vec3 col=mix(bed,ref*vec3(.82,.97,1.08),f)*(.54+reach*.46);
     vec3 N=normalize(vec3(d*4.,1.));
     float h=dot(reflect(-V,N),normalize(vec3(-.185,1.,.151)));
     col+=vec3(.56,.87,1.)*pow(max(0.,h),1140.)*(.54+pool*.37);
     col+=vec3(.27,.61,.65)*smoothstep(.43,.64,a.y+fine.y*.86)*(.23+.62*pool);
     col+=vec3(.13,.25,.28)*exp(-abs(bank+.075*sin(y*8.)+fine.x*.14)*11.)*detail;
     gl_FragColor=vec4(col,1.);
    }`}));je.position.y=73,je.name="Moonwater",i.add(je);let $e=g(0,0,0),nt=g(0,0,0);i.onBeforeRender=(W,ne,Ae)=>{if(Ae===qe)return;We.value=W.domElement.height,qe.position.copy(Ae.position),qe.position.z*=-1,Ae.getWorldDirection($e),$e.z*=-1;let ve=Ae.aspect<2.35&&Ae.fov<68,de=ve&&$e.y>.83?18:71,ye=ve&&$e.y<-.83?18:71,De=d(Math.floor((Ae.position.y+40-de)/8),0,33),Ue=d(Math.ceil((Ae.position.y+40+ye)/8),0,33);for(let{g:Oe,offsets:ke}of V)Oe.setDrawRange(ke[De],ke[Ue]-ke[De]);nt.set(0,1,0).applyQuaternion(Ae.quaternion),nt.z*=-1,qe.up.copy(nt),qe.lookAt($e.add(qe.position)),qe.updateMatrixWorld(),qe.projectionMatrix.copy(Ae.projectionMatrix),qe.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ot.multiplyMatrices(qe.projectionMatrix,qe.matrixWorldInverse);let Pe=W.getRenderTarget(),Le=W.autoClear,Ne=Ae.visible;je.visible=!1,Ae.visible=!1,We.value=Te.height,W.setRenderTarget(Te),W.autoClear=!0;try{W.render(i,qe)}finally{je.visible=!0,Ae.visible=Ne,W.setRenderTarget(Pe),W.autoClear=Le,We.value=W.domElement.height}};let Ye=new gt,He=[],k=[],me=[],ge=[];for(let W=0;W<61;W++){ge.push([f()*n,p(.068,.159),p(3.5,5.4),p(-3,168),p(-2.78,2.78),p(.68,3.44)]);for(let ne of[-1,1])for(let Ae=0;Ae<=12;Ae++){let ve=-1.24+Ae*2.56/12,de=.79+.18*s(3.6*ve+.46)+.1*r(ve*4.5)+.19*s(ve),ye=He.length/3;He.push(0,0,0,ne*de*r(ve),de*s(ve)*.84,0),k.push(0,Ae/12,1,Ae/12),Ae&&me.push(ye-2,ye-1,ye+1,ye-2,ye+1,ye)}}let Fe=new Ke(He,3);Ye.setAttribute("position",Fe),Ye.setAttribute("uv",new Ke(k,2)),Ye.setIndex(me);let Be=new ct(Ye,new at({side:pt,transparent:!0,depthWrite:!1,blending:hn,vertexShader:`varying vec2 st;varying float opacity;
   void main(){st=uv;float d=distance(cameraPosition,position);
    opacity=smoothstep(1.6,4.,d)*(1.-smoothstep(14.,30.,d));
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;varying float opacity;void main(){
   float vein=abs(sin((st.y+.025*sin(st.x*4.))*24.));
   vec3 c=mix(vec3(.23,.56,.99),vec3(.62,.98,1.),st.y);
   c*=.59+.41*smoothstep(.03,.36,vein);
   c+=vec3(.74,.62,.34)*smoothstep(.88,.98,st.x);
   c+=vec3(.81,.49,.19)*pow(max(0.,1.-abs(st.x-.73)*9.),2.)*pow(vein,4.);
   gl_FragColor=vec4(c,.86*opacity);
  }`}));Be.frustumCulled=!1,i.add(Be);function Se(W,ne,Ae){let ve=W-e.value;if(Ae){let de=b.value.distanceTo(Ae.position);de>5||ve>.25||ve<0?C.value=0:ve>0&&(C.value+=(l(1,de/(10*ve))-C.value)*(1-Math.exp(-ve*8))),b.value.copy(Ae.position),Me(W,b.value)}e.value=W;for(let de=0;de<ge.length;de++){let[ye,De,Ue,Pe,Le,Ne]=ge[de],Oe=Pe+1.91*s(ye+W*.77)+.36*r(1.42*W+ye),ke=m(Oe)+Le+.62*s(W*.65+ye)+.27*r(2.23*W+ye),Xe=Ne+.43*s(1.45*W+ye)+.23*s(2.22*W-de),Je=.23+s(W*Ue*5.2+ye)*.94;for(let st=0;st<52;st++){let ut=de*52+st,et=He[ut*3]*De,it=He[ut*3+1]*De,rt=s(ye+.69*W)*1.24,G=et*r(Je),Ce=it*.86;Fe.setXYZ(ut,ke+G*r(rt)-Ce*s(rt),Oe+G*s(rt)+Ce*r(rt),Xe+a(et)*s(Je)+it*.59)}}Fe.needsUpdate=!0}return Se(0,0),{scene:i,update:Se,duration:14,path:E,constrain:A}}function Kf({scene:i,root:e,U:t}){let s=new Gn(1024,1024,Rn),r=new $t(1024,1024,{depthTexture:s}),o=new On(-22,22,22,-22,1,96),a=new oe(-.55,-.19,.83).normalize().multiplyScalar(45);o.up.set(0,0,1),o.layers.set(4);let l=new Mt;t.shadowDepth={value:s},t.lightSpace={value:l},t.shadowReady={value:0};let c=-1,h=-1,d=[],u=new Map;e.traverse(p=>{if(!p.isMesh||p.material.transparent)return;let g=p.material;p.layers.enable(4),g.uniforms!==t&&Object.assign(g.uniforms,{shadowDepth:t.shadowDepth,lightSpace:t.lightSpace,shadowReady:t.shadowReady});let m=u.get(g);m||(m=new at({vertexShader:g.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:pt,uniforms:g.uniforms,colorWrite:!1}),u.set(g,m)),d.push({mesh:p,original:g,depthOnly:m})});function f(p,g,m){if(c===g&&m===h)return;c=g,h=m,t.outside.value&&t.dragonSun?(a.copy(t.dragonSun.value),f.sunlight&&a.lerp(f.sunlight.value,f.backlight.value),a.setLength(45)):a.set(-.55,-.19,.83).setLength(45),o.position.copy(e.position).add(a),o.lookAt(e.position),o.updateMatrixWorld(),l.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let x=p.getRenderTarget();for(let _ of d)_.mesh.material=_.depthOnly;p.setRenderTarget(r),p.clear(),p.render(i,o),p.setRenderTarget(x);for(let _ of d)_.mesh.material=_.original;t.shadowReady.value=1}return Object.assign(f,{depth:s,matrix:l})}var Qf=`
  uniform sampler2D shadowDepth;
  uniform mat4 lightSpace;
  uniform float shadowReady;
  float litFraction(vec3 p,vec3 n){
    if(shadowReady<.5)return 1.;
    vec3 s=(lightSpace*vec4(p+.043*n,1.)).xyz*.5+.5;
    if(any(lessThan(s,vec3(.002)))||any(greaterThan(s,vec3(.998))))return 1.;
    float z=s.z-.00045;
    vec4 taps=vec4(texture2D(shadowDepth,s.xy+vec2(-.8,.24)/1024.).r,
                   texture2D(shadowDepth,s.xy+vec2(.24,.8)/1024.).r,
                   texture2D(shadowDepth,s.xy+vec2(.8,-.24)/1024.).r,
                   texture2D(shadowDepth,s.xy+vec2(-.24,-.8)/1024.).r);
    return dot(smoothstep(vec4(z-.00064),vec4(z+.00021),taps),vec4(.25));
  }`,Hc=`
uniform float wingCast;
uniform sampler2D wingDepth;
uniform mat4 wingMatrix;
// Reuse the animated vertebrae and individual wing membranes from the
// actor's orthographic pass. The projection continues beyond the far plane.
float wingShadow(vec3 p){
 if(wingCast<.5)return 0.;
 vec3 v=(wingMatrix*vec4(p,1.)).xyz*.5+.5;
 vec2 edge=abs(v.xy-.5);
 if(max(edge.x,edge.y)>.498||v.z<=.04)return 0.;
 float d=min(.9989,v.z-.002);
 float radius=.0014+.0038*clamp(v.z-.43,0.,1.);
 float occlusion=0.;
 for(int i=0;i<7;i++){
   float w=float(i);
   vec2 s=vec2(cos(w*2.4),sin(w*2.4))*sqrt(w)*radius;
   occlusion+=step(texture2D(wingDepth,v.xy+s).r,d);
 }
 return occlusion*(1.-smoothstep(.473,.498,max(edge.x,edge.y)))/7.;
}
`;var{sin:Lt,cos:Bt,PI:ri,abs:ed,pow:qs}=Math,{lerp:_s,clamp:Io,smoothstep:td}=lt,Fi=(...i)=>new oe(...i),Wc=ri*2;function nd({root:i,head:e,batch:t,surface:n,scaleMat:s,horn:r,choose:o,scaleColors:a}){let l=n("IVORY"),c=t(i,s),h=()=>o(a),d=[],u=[];function f(A,M,w,v,y,P=0){A.grid(10,6,h(),(b,C)=>{let D=Wc*b,L=Lt(ri*C)**.68*(.62+.74*C),U=.64*L*Lt(D);return[w+y*(.77*L*Bt(D)+P*U*.71),M+(2.5*C-1.51)*y,v+y*(U*(1-ed(P)*.4)+.36*(1-C)),.63+.41*C+.12*Lt(D)]})}function p(A,M,w,v,y){A.grid(10,10,"987052",(P,b)=>{let C=Wc*P+.37*b,D=v*.235*qs(1-b,.84)*(1+.077*Bt(C*6)+.066*Bt(b*37));return[D*Bt(C),M-y*v*b*(.5+.52*b)+D*Lt(C)*1.85,w+v*(b-.13*b*b-.095),(.57+.66*Lt(ri*b)-.18*b)*(.91+.051*Lt(C*5)+.085*Bt(b*37))]})}let g=[[-15,1,.06,1.05],[-13.7,2.28,.21,2.48],[-12,2.94,.34,2.8],[-10.1,3.22,.21,2.93],[-8.2,3.38,-.06,3.31],[-5.5,4.15,-.32,4.24],[-3.5,4.83,-.29,4.57],[-1.4,5.02,0,4.67],[.95,4.62,.1,4.23],[2.68,3.62,.2,3.56],[4.57,2.87,.24,2.86],[5.7,2.38,.24,2.26]];c.grid(40,g.length-1,"4d3e43",(A,M,w,v)=>{let y=Wc*A,[P,b,C,D]=g[v],L=.036*Bt(9*y+P*.32)+.019*Bt(13*y);return[b*Bt(y)*(1+L),P,C+D*Lt(y)*(1+L),.93+.1*Bt(8*y)+.029*Bt(19*y)]});for(let A=1;A<g.length-1;A++){let[M,w,v,y]=g[A];p(c,M,v+y-.11,2.96+.34*Lt(A*2.4),1.07);for(let P of[-1,1])f(c,M,P*w*.45,v+y*.855,1.19,P*.5),f(c,M-.56,P*w*.81,v+y*.51,1.12,P);c.grid(18,5,"996246",(P,b)=>{let C=(P-.5)*1.89,D=1.026+.043*Lt(b*ri);return[w*D*Lt(C),M-1.7+b*2.53-.6*Bt(C*2),v-y*D*Bt(C),.57+.39*b+.11*Bt(C*7)]})}for(let A of[-1,1]){c.oval([A*3.6,-.78,.62],[2.13,3.57,2.77],"4d4141",24,A*.24),c.oval([A*2.02,.03,-2.02],[2.58,4.63,2.72],"533f3c",21,-A*.29);for(let b=0;b<6;b++){let C=1.2-b*1.39;c.tube([[A*3.1,C,2.17],[A*4.44,C-.53,1.27],[A*4.65,C-1.22,-.4],[A*3.37,C-1.8,-2.27]],[.74,.87,.64,.29],h(),11,.042)}let M=new Ht,w=new Ht;i.add(M),M.add(w),d.push({leg:M,foot:w,d:A}),M.position.set(A*2.04,-10,.04),w.position.set(A*1.58,-4.08,-5.21);let v=t(M,s),y=t(w,s),P=t(w,l);v.tube([[0,-.9,.65],[A*.84,.07,-.55],[A*1.42,1.19,-1.91],[A*1.61,1.72,-3.53],[A*1.58,.84,-4.15],[A*1.57,-.64,-4.13],[A*1.56,-2.14,-4.41],[A*1.58,-4.08,-5.21]],[1.83,2.34,2.13,1.57,1.28,1.39,1.17,.71],"554044",18,.045),v.oval([A*1.58,1.49,-3.42],[1.41,1.69,1.29],"64473a",17);for(let b=0;b<4;b++)f(v,-b*1.02,A*(2.98-.19*b),-3.98-b*.2,.68,A);r(v,[[A*1.73,-3.3,-4.87],[A*1.92,-4.42,-4.62],[A*2.15,-5.73,-4.18]],.38,"805639",!1),y.oval([0,0,0],[.83,1.04,.91],"533d3c",14),y.tube([[0,0,0],[.1*A,.01,-.94],[A*.11,.42,-2.19],[A*.12,.72,-2.87]],[.72,.68,.63,.92],"634535",14,.06),y.oval([A*.13,.79,-2.85],[1.08,1.19,.65],"674435",15);for(let b=-1;b<=1;b++){let C=b*.68,D=2.35-.31*ed(b);y.tube([[C*.62,.72,-2.75],[C,.99,-2.98],[C*1.37,D-.45,-3.17],[C*1.68,D,-3.42]],[.48,.48,.39,.29],"785543",11,.081),r(P,[[C*1.68,D,-3.42],[C*1.82,D+.38,-3.62],[C*1.87,D+.56,-4.16],[C*1.91,D+.49,-4.59]],.34,"b0916a",!1,10)}r(P,[[0,-.01,-2.61],[A*.13,-.78,-2.82],[A*.22,-1.26,-3.54]],.38,"b0916a",!1,9),v.finish("Kera \u2022 haunch and folded shin"),y.finish("Kera \u2022 articulated hock"),P.finish("Kera \u2022 hooked talons")}let m=c.finish("Kera \u2022 pectoral girdle and plated sternum");function x(A){let M=A?22:32,w=A?1:-11,v=A?17:-34,y=Array.from({length:M+1},()=>new Mt),P=n("HIDE");A&&(P.defines.NECK=1),P.uniforms={...P.uniforms,bones:{value:y}},P.vertexShader=`
      attribute vec3 tint;attribute vec2 bind;
      uniform mat4 bones[${M+1}];
      varying vec3 P,N,C,obj,restN;
      void main(){
        int i=int(bind.x);
        mat4 pose=bones[i]*(1.-bind.y)+bones[i+1]*bind.y;
        vec4 world=modelMatrix*pose*vec4(position,1.);
        P=world.xyz;N=mat3(modelMatrix)*mat3(pose)*normal;
        obj=position;restN=normal;C=tint;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`;let b=t(i,P),C=_e=>A?2.15+1.32*(1-td(_e,0,.61))+.31*td(_e,.68,1):.053+2.61*qs(1-_e,1.27);b.grid(28,2*M,"483940",(_e,Ie)=>{let Y=Wc*_e,ie=C(Ie)*(1+.024*Bt(Y*8+Ie*4));return[ie*Bt(Y),w+v*Ie,ie*Lt(Y)*1.065,.89+.083*Lt(Y*9)]});let D=A?12:23;for(let _e=0;_e<D;_e++){let Ie=(_e+.24)/D,Y=C(Ie),ie=w+Ie*v,pe=A?.84:Math.min(.91,Y*.5);p(b,ie,Y*1.012,Y*(.95+.12*Bt(_e*1.39)),.93);for(let we=-2;we<=2;we++){let be=we*.57;f(b,ie+we%2*.24,Y*Lt(be),Y*1.016*Bt(be),pe,Lt(be))}b.grid(18,5,"936143",(we,be)=>{let $=(we-.5)*2.37,ue=Y*(1.054+.053*Lt(be*ri));return[ue*Lt($),ie+1.79*(be-.5)-.39*Bt($*2),-ue*Bt($),.55+.38*be+.088*Bt($*9)]})}if(!A)for(let _e of[-1,1])b.grid(9,21,"815042",(Ie,Y)=>{let ie=qs(Lt(ri*Y),.76)*(1.19+Y*.46);return[_e*Ie*ie,-37.4-7.68*Y-Ie*ie*.85,(1-Ie)*.14+ie*Ie*.36,.82-.34*Ie+.082*Bt(Y*36)]});let L=b.finish(A?"Kera \u2022 flexible armoured neck":"Kera \u2022 rudder tail");L.frustumCulled=!1;let U=L.geometry.attributes.position,V=[];for(let _e=0;_e<U.count;_e++){let Ie=Io((U.getY(_e)-w)/v,0,1)*M,Y=Math.min(Math.floor(Ie),M-1);V.push(Y,Ie-Y)}L.geometry.setAttribute("bind",new Ke(V,2));let R=Array.from({length:M+1},()=>Fi()),z=Fi(),B=Fi(),Z=Fi(),se=Fi(),he=Fi(),fe=new br(Fi(0,w,0),Fi(),Fi(),Fi());return({time:_e,phase:Ie,turn:Y,lift:ie,bank:pe,breath:we,inhale:be})=>{if(A){he.set(0,1,0).applyQuaternion(e.quaternion),fe.v1.set(.37*e.position.x,7.7,1.38+.53*Lt(Ie-.6)+1.08*(1-ie)),fe.v2.copy(e.position).addScaledVector(he,-5.42),fe.v2.z+=1.09,fe.v3.copy(e.position).addScaledVector(he,.34);for(let $=0;$<=M;$++)fe.getPoint($/M,R[$])}else{R[0].set(0,w,.07);for(let $=1;$<=M;$++){let ue=$/M,X=.61*Lt(1.84*_e-5.5*ue)*ue-.89*Io(Y,-1,1)*ue+.22*Lt(Ie*.5-3*ue)*ue,O=.18*Lt(Ie-4.2*ue)*ue-.45*(1-ie)*(1-ue)+.17*Bt(1.49*_e-6*ue)*ue-.082;z.set(Lt(X)*Bt(O),-Bt(X)*Bt(O),Lt(O)),R[$].copy(R[$-1]).addScaledVector(z,-v/M)}}Z.set(0,0,1);for(let $=0;$<=M;$++){z.subVectors(R[Math.min($+1,M)],R[Math.max($-1,0)]).normalize().multiplyScalar(A?1:-1),B.crossVectors(z,Z).normalize(),Z.crossVectors(B,z).normalize();let ue=w+v*$/M;if(se.copy(R[$]).addScaledVector(z,-ue),A){let X=$/M,O=Lt(ri*X)*(.026*we+.057*be*X);B.multiplyScalar(1+O),Z.multiplyScalar(1+O*1.38)}y[$].makeBasis(B,z,Z).setPosition(se)}}}let _=x(!0),S=x(!1),E=`
    attribute vec3 tint;
    uniform vec4 beat;
    uniform vec4 flex;
    varying vec3 P,N,C,obj,restN;
    float elbow(float x,float y){ float a=clamp((x-y)*.5+.5,0.,1.);return max(0.,x-y-1.)+a*a; }
    vec3 hinge(float a,float sweep){return vec3(cos(a)*cos(sweep),-sin(sweep),sin(a)*cos(sweep));}
    vec3 articulate(vec3 point){
      float p=point.x, y=point.y, z=point.z;
      float x=elbow(p,3.25), fore=elbow(p,10.9), hand=elbow(p,17.4);
      float sweep=flex.x, pulse=flex.y, t=flex.z, folded=flex.w;
      vec3 shoulder=hinge(beat.x,.18*folded);
      vec3 elbowDir=hinge(beat.y,-.17*folded);
      vec3 finger=hinge(beat.z,sweep);
      vec3 k=vec3(p-x,y,0.)+(x-fore)*shoulder+(fore-hand)*elbowDir+hand*finger;
      float angle=mix(beat.x,beat.y,smoothstep(9.3,12.5,p));
      angle=mix(angle,beat.z,smoothstep(15.,19.8,p));
      float trailing=smoothstep(1.,19.,-y)*smoothstep(2.1,11.,p);
      // Cupping and chordwise torsion lag behind the powerful downstroke.
      k.y+=smoothstep(4.,17.,p)*(-1.65*folded+1.27*pulse);
      float cup=trailing*(1.27*sin(t-.61-p*.022)+.19*sin(p*1.17+t*2.8));
      float stretch=(.37+.63*smoothstep(5.,26.,p));
      float zeta=z+cup*(1.-folded)+beat.w*stretch*trailing;
      k.x-=sin(angle)*zeta;
      k.z+=cos(angle)*zeta;
      k.y-=trailing*.17*cup;
      return k;
    }
    void main(){
      vec3 q=articulate(position);
      vec3 dx=articulate(position+vec3(.022,0.,0.))-q;
      vec3 dy=articulate(position+vec3(0.,.022,0.))-q;
      vec3 dz=articulate(position+vec3(0.,0.,.022))-q;
      vec3 n=normal.x*cross(dy,dz)+normal.y*cross(dz,dx)+normal.z*cross(dx,dy);
      vec4 world=modelMatrix*vec4(q,1.);
      P=world.xyz;N=mat3(modelMatrix)*normalize(n);obj=position;restN=normal;C=tint;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`;for(let A of[-1,1]){let y=function(Z){let se=n(Z);return se.uniforms={...se.uniforms,beat:{value:w},flex:{value:v}},se.vertexShader=E,se},z=function(Z,se){let he=R[Z],fe=Lt(se*ri),_e=Z===0?1.54:Z<5?.41:-.09;return[_s(L[0],he[0],se)+(Z<4?.68:.09)*fe,_s(L[1],he[1],se)+_e*fe,_s(L[2],he[2],se)+(Z>5?.22:1.15)*fe]},M=new Ht;M.scale.x=A,i.add(M);let w=new Ft,v=new Ft;u.push({beat:w,flex:v,d:A});let P=y("SAIL"),b=y("HIDE");P.fragmentShader=`
      varying vec3 P,N,C,obj;
      uniform sampler2D shoal;
      uniform float time,blast,outside,skyDay,skyExposure,sunset,skyShade;
      uniform vec3 tip,dragonSun;
      float grit(vec2 p){return texture2D(shoal,(p+.5)/256.).g;}
      void main(){
        vec3 v=normalize(cameraPosition-P),n=normalize(N);
        if(dot(n,v)<0.)n=-n;
        vec2 d=obj.xy-vec2(17.4,4.1);
        float radius=length(d),a=atan(d.y,d.x);
        float mottling=grit(d*1.2)+.54*grit(d*3.7)+.32*grit(d*9.7)-.93;
        float fibre=grit(vec2(a*155.+1.65*mottling,radius*.77));
        float sat=clamp(C.r*1.84-.22,0.,1.);
        float soft=clamp(.55+.49*mottling+.15*fibre,.14,1.);
        float facing=max(0.,dot(n,v)), rim=pow(1.-facing,2.7);
        vec3 key=outside>.5?dragonSun:normalize(vec3(-.54,-.27,.81));
        float blue=max(0.,dot(n,key));
        float warm=clamp(.29+.63*abs(n.z)+.33*n.y,0.,1.);
        float under=.94+.04*sin(P.y*.47+time*2.9)+.02*sin(P.x*.33+time*3.8);
        vec3 b=tip-P;
        float breath=blast*156./(dot(b,b)+91.);
        vec3 colour=C*vec3(.49,.39,.43)*(.76+.57*soft);
        colour+=vec3(.63,.119,.027)*sat*(.21+.79*soft)*(warm*under+breath)*(.39+.61*facing);
        colour+=vec3(.058,.085,.17)*blue*(.6+.4*soft);
        colour+=vec3(.19,.115,.081)*pow(max(0.,dot(n,normalize(v+key))),24.)*fibre;
        colour+=mix(vec3(.27,.057,.018),vec3(.14,.19,.28),blue)*rim*.86;
        float fog=1.-exp(-pow(length(cameraPosition-P)*.0093,1.8));
        vec3 cave=mix(vec3(.32,.10,.055),vec3(.09,.113,.176),smoothstep(-4.,24.,P.z));
        if(outside>.5){
          colour+=C*vec3(.36,.48,.61)*(.68+.52*blue)+vec3(.09,.15,.23)*rim;
          // Transmitted sunlight shows the thin, stretched panels. The dark
          // radial veins are denser and transmit much less of the orange key.
          float transmission=max(0.,-dot(n,key))*(.26+.74*sat)*(.49+.51*soft);
          colour*=mix(vec3(1.),vec3(.91,.73,.68),sunset);
          colour+=vec3(1.,.325,.068)*sunset*(.72*transmission+rim*(.3+.56*blue));
          colour*=1.-.34*skyShade;
          colour*=mix(vec3(.62,.67,.81),vec3(1.),skyDay)*skyExposure;
          cave=mix(vec3(.23,.27,.39),vec3(.62,.76,.9),skyDay);
          fog=smoothstep(28.,215.,length(cameraPosition-P))*.66;
        }
        gl_FragColor=vec4(mix(colour,cave,fog),1.);
      }`;let C=t(M,b),D=t(M,P),L=[17.4,4.1,3.17],U=[10.9,-2.66,2.34],V=[3.6,.68,1.11];C.tube([V,[5.06,-.14,1.58],[6.83,-.86,1.97],[9.34,-2.29,2.27],U],[1.94,1.93,1.57,1.07,1.09],"503d3e",16,.047),C.oval(U,[1.27,1.3,1.13],"644135",18),C.tube([U,[12,-1.36,2.66],[13.35,.15,3.04],[15.57,2.71,3.27],L],[1.05,1.29,1.16,.74,.72],"493940",16,.036),C.tube([[10.89,-2.02,2.47],[12.42,.02,3.14],[14.44,2.05,3.6],[16.77,3.72,3.54]],[.51,.46,.36,.26],"845344",10,.052),C.oval(L,[1.16,1.17,1.04],"624134",20),r(C,[[10.9,-2.79,2.74],[10.48,-4.45,3.14],[10.84,-5.93,3.74]],.61,"a97448",!1,12),r(C,[[17.25,4.13,3.2],[17.68,5.27,3.77],[18.35,6.34,4.64],[19.18,6.47,5.53]],.71,"c39a69",!1,18),r(C,[[16.54,3.53,3.84],[16.67,4.41,4.84],[17.13,4.83,5.9]],.46,"a37353",!1,10);for(let Z=0;Z<5;Z++)f(C,1.16-Z*.73,4.51+Z*.88,2.72+.12*Z,.8-Z*.06,.4);let R=[[36.84,-.64,.16],[32.55,-9.62,.02],[26.36,-15.75,-.23],[18.19,-19.46,-.42],[10.21,-19.15,-.33],[3.21,-16.44,.15],[1.96,-11.67,.31],[2.08,-5.31,.91],V],B=(Z,se,he)=>Z.map((fe,_e)=>_s(fe,se[_e],he));for(let Z=0;Z<R.length;Z++){let _e=function(Ie,Y){let ie=qs(Math.max(0,Lt(ri*Ie)),.77),pe=.21*fe*ie*qs(Y,3.1)/(Z<6?24:26),we=Y-(pe+.007*ie*Lt(Ie*27+Z)*qs(Y,7)),be=B(z(Z-1,we),z(Z,we),Ie),$=Lt(ri*we)*ie;return be[2]+=(Z<6?.97:.32)*$+.128*Lt(31*Ie+3*Y+Z)*$*Y,be};if(Z<6||Z===8){let Ie=[],Y=[];for(let ie=0;ie<=26;ie++){let pe=ie/26,we=z(Z,pe);we[2]+=.036,Ie.push(we),Y.push((Z===0?.81:Z===8?.38:.425)*qs(1-pe,.83)+.042+.074*Math.exp(-((pe-.58)**2)*430))}if(C.tube(Ie,Y,Z===0?"684138":"855442",Z===0?13:9,.026),Z<5){let ie=z(Z,.965),pe=z(Z,1),we=pe.map((be,$)=>be+(be-ie[$])*1.57+[.24,-.31,-.28][$]);r(C,[ie,pe,we],.148,"c29a71",!1,7)}}if(!Z)continue;let se=R[Z-1],he=R[Z],fe=Math.hypot(se[0]-he[0],se[1]-he[1]);if(D.grid(Z<6?24:12,22,"9c3729",(Ie,Y)=>{let ie=_e(Ie,Y),pe=Math.max(0,Lt(ri*Ie))**.4;return ie.push((.53+.42*pe+.082*Lt(31*Ie+Z+3*Y)+.064*Bt(Y*17+Z))*(.55+.42*Y+.2*Lt(ri*Y))),ie}),!(Z>5))for(let Ie=1;Ie<=6;Ie++){let Y=.81*Z+.38*Ie,ie=(be,$=0)=>{let ue=Ie/7+.026*Lt(be*6+Y)+.009*Bt(be*22+Ie)+$;return _e(ue,be)},pe=[],we=[];for(let be=0;be<=16;be++){let $=.13+.84*be/16;pe.push(ie($)),we.push(.058*(1-$)+.009)}D.tube(pe,we,"47171a",5);for(let be=0;be<2;be++){let $=.39+.27*be+.07*Lt(Y),ue=(Z+Ie+be)%2?1:-1;D.tube([ie($),ie($+.054,.054*ue),ie($+.129,.077*ue),ie($+.19,.102*ue)],[.032,.023,.015,.006],"602020",4)}}}C.finish("Kera \u2022 radial bones and thumb hooks").frustumCulled=!1,D.finish("Kera \u2022 scalloped wing membrane").frustumCulled=!1}return function({phase:M=0,fold:w=0,bank:v=0,turn:y=0,lift:P=1,time:b=0,breath:C=0,inhale:D=0}={}){w=Io(w,0,1),P=Io(P,0,1),m.scale.set(1+.042*C,1,1+.056*C),m.position.z=-.12*C;let L={phase:M,time:b,turn:y,lift:P,bank:v,breath:C,inhale:D};_(L),S(L);for(let{leg:U,foot:V,d:R}of d)U.rotation.x=P*(-.52+.09*Bt(M-.36+R*.22))+.053*Lt(b*2.4+R),U.rotation.y=R*(-.17+.071*P+.06*Lt(M+R*.54)),V.rotation.x=P*(-.88+.13*Bt(M-.71+R*.16)),V.rotation.z=R*(.19+.17*P);for(let{beat:U,flex:V,d:R}of u){let z=M+R*(.024+.13*y),B=Io(R*(.19*v+.23*y),-.25,.25),Z=Math.max(0,-Lt(z)),se=Math.max(0,Lt(z)),he=.22+.71*Bt(z+.13)+B,fe=.12+.87*Bt(z-.19)-.41*Z+B,_e=.06+.79*Bt(z-.61)-.54*Z+.085*se+B*.65;U.set(_s(he,1.19,w),_s(fe,.63,w),_s(_e,-1.02,w),-.73*se+.59*Z),V.set(_s(.065+.31*Z+.047*R*y,1.05,w),Lt(z-.17)*(1-w),z,w)}}}var h3=`
  attribute vec4 centerRadius, flowReach, fuel;
  varying vec2 q;
  varying vec4 parcel;
  varying float waterHeight;
  void main() {
    vec4 c=viewMatrix*vec4(centerRadius.xyz,1.);
    vec3 v=mat3(viewMatrix)*flowReach.xyz;
    float s=length(v.xy);
    vec2 f=s<.0001?vec2(0.,1.):v.xy/s;
    q=position.xy;
    float r=centerRadius.w;
    float d=-c.z;
    // A nearly head-on view sees a compact cross section rather than the
    // entire length of a spark. Limit a near miss to a warm peripheral flash.
    float reach=mix(r,flowReach.w,min(s,1.));
    parcel=fuel;
    parcel.x*=smoothstep(.22+min(.65,r*.32),1.32+min(3.5,r*.93),d);
    if(fuel.w>1.5 && fuel.w<2.5)r=max(r,d*.00092);
    vec2 xy=q.x*r*vec2(f.y,-f.x)+q.y*reach*f;
    // Clip the world-space fragment at the water surface, including the
    // mirrored camera. Centre-based depth alone cuts bands across the spray.
    waterHeight=centerRadius.z+28.+dot(xy,viewMatrix[2].xy);
    c.xy+=xy;
    gl_Position=projectionMatrix*c;
    if(parcel.x<.001)gl_Position=vec4(2.,2.,2.,1.);
  }`,u3=`
  uniform sampler2D shoal;
  uniform float clockTime;
  varying vec2 q;
  varying vec4 parcel;
  varying float waterHeight;
  vec3 field(vec2 p){return texture2D(shoal,(p+.5)/256.).rgb;}
  void main(){
    float rr=dot(q,q);
    if(rr>=1.)discard;
    float weight=parcel.x*smoothstep(.02,.89,waterHeight),heat=parcel.y,seed=parcel.z;
    if(parcel.w>2.5){
      // A broad, dim halo follows the air column and respects scene depth.
      float v=1.-rr;
      gl_FragColor=vec4(vec3(1.,.245,.028)*weight*v*v*v*v,0.);
      return;
    }
    if(parcel.w>1.5){
      float v=(1.-rr);
      vec3 c=mix(vec3(1.,.12,.012),vec3(1.,.89,.43),heat*v);
      gl_FragColor=vec4(c*weight*v*v*(1.+q.y*.66),0.);
      return;
    }
    // Domain-warp two scales of curls, then stretch fine eddies downwind.
    vec2 z=vec2(seed,seed*.431)+vec2(q.x*2.1,q.y*1.67-clockTime*2.78);
    vec3 e=field(z+vec2(.36*clockTime,0.));
    vec2 p=z+(e.gb-.5)*1.29;
    vec3 a=field(p*2.23+vec2(clockTime*.4,-clockTime*1.8));
    vec3 b=field(p*4.73+a.rg*1.43+vec2(0.,-clockTime*4.3));
    vec3 h=field(p*vec2(12.8,7.31)+b.br*1.4+vec2(0.,-clockTime*9.4));
    float f=dot(vec4(e.r,a.g,b.b,h.r)-.5,vec4(.52,.31,.19,.11));
    float puff=1.-rr+f*1.58-.20*q.y+.055*(b.g-.5);
    float falloff=1.-smoothstep(.56,1.,rr);
    float opacity=smoothstep(.095,.66,puff)*falloff*weight;
    float k=heat-.38*rr+f*1.14+.114*(a.r-.5)-.074*q.y;
    // Soot at the perimeter, incandescent yellow at the root, and only a
    // sliver of near-white in freshly ejected gas. Colour is premultiplied.
    vec3 c=mix(vec3(.081,.059,.070),vec3(.51,.058,.006),smoothstep(-.36,.11,k));
    c=mix(c,vec3(1.,.19,.011),smoothstep(.018,.29,k));
    c=mix(c,vec3(1.,.64,.046),smoothstep(.27,.64,k));
    c=mix(c,vec3(1.,.936,.53),smoothstep(.59,.94,k));
    c=mix(c,vec3(1.,.988,.907),smoothstep(.89,1.19,k));
    c+=vec3(.078,.025,.008)*a.g*smoothstep(.14,.6,k);
    gl_FragColor=vec4(c*opacity,opacity*(1.-.115*smoothstep(.08,.51,k)));
  }`;function id({scene:i,U:e}){let t=new nn;t.setAttribute("position",new Ke([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let n=384,s=R=>{let z=new kt(new Float32Array(n*4),4).setUsage(ii);return t.setAttribute(R,z),z},r=s("centerRadius"),o=s("flowReach"),a=s("fuel"),l={value:0},c=new at({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:{shoal:e.shoal,clockTime:l},vertexShader:h3,fragmentShader:u3}),h=new ct(t,c);h.name="Kera \u2022 fire, drifting soot and windborne coals",h.frustumCulled=!1,h.visible=!1,h.renderOrder=3,i.add(h);let d=oe,{sin:u,cos:f,PI:p}=Math,g=lt.clamp,m=(R,z,B)=>lt.smoothstep(B,R,z),x=R=>R-Math.floor(R),_=32622,S=()=>(_=Math.imul(_,1664525)+1013904223>>>0)/4294967296,E=Array.from({length:n},()=>({phase:S(),speed:.68+S()*.52,angle:S()*2*p,width:S(),flare:S(),noise:S()*238})),A=Array.from({length:128},()=>({o:new d,d:new d,t:0,p:0,l:0})),M=0,w=0,v=-1/0,y=new d,P=new d,b=new d,C=new d,D=new d(0,0,1),L=new d,U=0;function V(R,z,B,Z,se,he){B<=.002||(r.setXYZW(U,y.x,y.y,y.z,R),o.setXYZW(U,P.x,P.y,P.z,z),a.setXYZW(U,B,Z,se,he),U++)}return function({time:z,origin:B,throat:Z,direction:se,length:he,power:fe,scale:_e=.5}){let Ie=A[M],Y=z-Ie.t;(Y<-1e-4||Y>.19||Ie.o.distanceToSquared(B)>100)&&(w=0,v=-1/0),w&&Y>1e-4&&(M=(M+1)%A.length),(!w||Y>1e-4)&&(w=Math.min(A.length,w+1));let ie=A[M];if(ie.o.copy(B),ie.d.copy(se).normalize(),ie.t=z,ie.p=g(fe,0,1),ie.l=g(he,1,75),fe>.001&&(v=z),h.visible=!1,z-v>.87)return;l.value=z,U=0;let pe=g(ie.l/78,.19,.52),we,be;function $(ue,X){let O=z-ue*X*pe,H=ie,j=ie;for(let ae=1;ae<w&&H.t>O;ae++)j=H,H=A[(M+A.length-ae)%A.length];let Q=j.t>H.t?g((O-H.t)/(j.t-H.t),0,1):0;if(be=H.p+(j.p-H.p)*Q,be<.002)return!1;let N=ue*(H.l+(j.l-H.l)*Q),ee=g(1.18-.65*X,0,.7)*m(0,.24,ie.p);P.lerpVectors(H.d,j.d,Q).lerp(ie.d,ee).normalize(),y.lerpVectors(H.o,j.o,Q).lerp(B,ee).addScaledVector(P,N),b.crossVectors(P,D),b.lengthSq()<1e-5?b.set(1,0,0):b.normalize(),C.crossVectors(b,P),we=(1.12*_e+N*.101)*(.56+.44*be);let J=17*ue-14*z;return y.addScaledVector(b,we*(.18*u(J)+.081*f(J*2.1))),y.addScaledVector(C,we*(.15*f(J*.91)+.086*u(J*1.37))),y.z+=ue*ue*(.7+X*.62),!0}for(let ue=0;ue<38;ue++){let X=E[ue],O=x(ue/38+z*X.speed*.82);if(!$(O,1.54))continue;let H=X.angle+O*(X.flare-.5)*3.9,j=we*(.55+.83*X.flare)*m(0,.26,O);y.addScaledVector(b,f(H)*j).addScaledVector(C,u(H)*j),y.z+=O*O*(1.2+X.flare*1.9);let Q=be*m(0,.17,O)*(1-m(.71,1,O)),N=we*(.69+.75*X.width);V(N,1.27*N,Q*.53,.41-.59*O-.2*X.flare,X.noise,0)}for(let ue=26;ue>=0;ue--){let X=(Math.exp(1.84*ue/26)-1)/5.29654;if(!$(X,.86))continue;let O=E[38+ue],H=u(31*X-z*19.2)+.49*f(64*X-z*29),j=we*(1.01+.16*H+.19*X),Q=be*(1-m(.67,1.015,X));V(j,1.31*j+.24,Q*.89,1.03-.75*X+.049*H,O.noise,1),ue%3||V(j*2.91,j*3.59,Q*.112,0,O.noise,3)}for(let ue=0;ue<32;ue++){let X=E[72+ue],O=x(X.phase+z*(1.22+X.speed*.83));if(!$(O,1.06))continue;let H=X.angle+(X.flare-.49)*O*5.1,j=we*(.54+.66*X.width)*m(.01,.22,O);y.addScaledVector(b,f(H)*j).addScaledVector(C,u(H)*j);let Q=be*m(0,.09,O)*(1-m(.65,1,O)),N=we*(.28+.47*X.flare);V(N,N*(2.64-.96*O),Q*.78,.73-.49*O-.17*X.width,X.noise,1)}for(let ue=104;ue<334;ue++){let X=E[ue],O=x(X.phase+z*(.52+1.25*X.speed));if(!$(O,1.36))continue;let H=X.angle+.55*u(O*5.4+X.noise),j=we*(.83+1.88*X.flare)*m(0,.31,O),Q=L.copy(b).multiplyScalar(f(H)).addScaledVector(C,u(H));y.addScaledVector(Q,j),y.z+=O*O*X.width*2.6,P.addScaledVector(Q,.28*X.flare),P.z+=O*.136,P.normalize();let N=be*m(.015,.19,O)*(1-m(.73,1,O)),ee=_e*(.02+.075*X.width*X.width);V(ee,ee*(3.52+X.speed*4.73),N*(.81+.37*u(z*24+X.noise)),1.33-.75*O,X.noise,2)}if(Z&&fe>.012){P.copy(B).sub(Z).normalize();let ue=.53*_e+fe*.53*_e;for(let X=0;X<12;X++){let O=X/11;y.lerpVectors(Z,B,O);let H=ue*(.75+.28*O+.09*u(18*z-X*1.4));V(H,1.41*H,fe*.91,.79+.17*O,E[X].noise,1),X%3===0&&V(H*2.7,H*2.9,fe*.36,0,0,3)}}U&&(t.instanceCount=U,r.needsUpdate=o.needsUpdate=a.needsUpdate=!0,h.visible=!0)}}var sd=`
varying vec3 restN;
// Two staggered rows of overlapping, beveled shields. Three projections avoid
// stretching the scales along the underside of the chin and around the cheek.
vec3 plates(vec2 p){
  vec2 row=vec2(1.,1.56);
  vec2 a=mod(p,row)-.5*row, b=mod(p+.5*row,row)-.5*row;
  vec2 q=dot(a,a)<dot(b,b)?a:b;
  float k=texture2D(shoal,(floor((p-q)*vec2(1.7,2.3))+.5)/256.).g;
  float edge=max(abs(q.x)*.98,dot(abs(q),vec2(.54,.825))-.06*q.y);
  float face=1.-smoothstep(.342+.048*k,.474+.012*k,edge);
  float crest=.58+.29*q.y+.18*(1.-smoothstep(.02,.17,abs(q.x+.052*q.y)));
  // Worn, raised leading edge. A narrower lip on one side keeps the
  // surface from reading as a uniform field of shiny hexagons.
  float lip=face*smoothstep(.16,.4,edge)*(.43-.61*q.y+.23*k);
  return vec3(face*(crest+.31*k),k,lip);
}
void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  if(dot(v,n)<0.)n=-n;
  vec3 a=abs(normalize(restN));a=a*a*a*a;a/=max(.001,a.x+a.y+a.z);
  vec2 uv=vec2(obj.x+.62*obj.y,obj.z-.53*obj.y);
  vec3 fine=texture2D(shoal,uv*.26).rgb-.5;
  vec3 broad=texture2D(shoal,uv*.0098+.21).rgb;
  float grain=texture2D(shoal,uv*.047).g;
  float weather=.28*broad.r+.42*grain+.30*broad.b;
  vec3 rho=C,glint=vec3(.18,.22,.28);
  float rough=.69;
  #ifdef HIDE
    vec3 q=(obj+.23*(broad-.5)+.064*(texture2D(shoal,uv*.034).gbr-.5))*2.37;
    vec3 sh=plates(q.yz)*a.x+plates(q.xz+15.4)*a.y+plates(q.xy+8.5)*a.z;
    float detail=1.-smoothstep(.21,.83,length(fwidth(q)));
    float H=.011*sh.x+.0032*sh.z+.0027*grain+.00032*fine.b;
    vec3 x=cross(dFdy(P),n),y=cross(n,dFdx(P));
    float det=dot(dFdx(P),x);
    n=normalize(n-detail*sign(det)*(x*dFdx(H)+y*dFdy(H))/max(abs(det),.00000001));
    sh=mix(vec3(.54,.48,.08),sh,detail);
    float face=.64+.53*sh.x+.14*sh.y+.23*sh.z;
    rho=pow(rho,vec3(1.13,1.13,1.1))*face*(.51+weather*.88+fine.r*.15);
    rho*=mix(vec3(.72,.81,1.04),vec3(1.19,.81,.58),smoothstep(.29,.73,weather+.09*sh.y));
    glint*=.38+.36*sh.x+.52*sh.z;
    rough=.44+.37*sh.y-.18*sh.z;
    rho+=vec3(.052,.032,.015)*sh.z;
  #elif defined(IVORY)
    float stria=texture2D(shoal,vec2(obj.x*55.+obj.y*32.,obj.z*5.)/256.).b;
    rho*=.66+weather*.47+.14*stria+.07*fine.b;
    glint=vec3(.34,.29,.23);rough=.43;
  #elif defined(GULLET)
    rho*=.52+weather*.68+.24*grain;
    glint=vec3(.31,.19,.19);rough=.27;
  #else
    float crease=texture2D(shoal,vec2(obj.x*.019+obj.y*.03,obj.z*.008)).g;
    rho*=.61+weather*.43+.25*crease;
    glint=vec3(.12,.074,.055);
  #endif
  n=normalize(n+fine*.065);
  vec3 b=tip-P;
  float range2=dot(b,b);
  vec3 l=b*inversesqrt(range2+.0001);
  vec3 key=outside>.5?dragonSun:normalize(vec3(-.55,-.19,.83)),back=normalize(vec3(.54,.83,.3));
  float h=clamp(dot(n,v),0.,1.);
  float rim=pow(1.-h,3.);
  float shade=.22+.78*litFraction(P,n);
  float lambert=max(dot(n,key),0.)*shade;
  float heat=(.078+.92*blast)*12./(range2+9.)*(.93+.07*sin(time*29.));
  vec3 ember=throatPoint-P;
  float preheat=charge*6./(dot(ember,ember)+4.)*(.91+.09*sin(21.*time));
  vec3 base=vec3(.19,.185,.24)*(.77+.23*shade)+vec3(.66,.87,1.22)*lambert;
  base+=vec3(.84,.235,.055)*(.095+.67*max(0.,.08-n.z));
  base+=vec3(1.05,.39,.072)*(.11+.82*max(0.,dot(n,l)))*heat;
  base+=vec3(.7,.22,.084)*max(0.,dot(n,back));
  if(outside>.5){
    vec3 daylight=vec3(.40,.48,.63)*(.78+.22*n.z)*(.68+.32*shade);
    daylight*=mix(vec3(1.),vec3(.91,.72,.72),sunset);
    daylight+=mix(vec3(1.24,1.05,.84),vec3(1.72,.79,.285),sunset)*lambert;
    daylight+=vec3(.48,.26,.14)*max(0.,dot(n,back))*(1.-.5*sunset);
    base=daylight*mix(vec3(.53,.60,.81),vec3(1.),skyDay)*(1.-.39*skyShade);
    base+=vec3(1.46,.45,.07)*(.19+max(0.,dot(n,l)))*heat;
  }
  base+=vec3(1.61,.374,.035)*preheat*(.21+.82*max(0.,dot(n,ember)*inversesqrt(dot(ember,ember)+.01)));
  #ifdef GULLET
    base*=vec3(.76,.57,.47);
    base+=vec3(1.13,.31,.05)*blast*(.34+.56*max(0.,dot(n,l)));
  #endif
  vec3 c=rho*base;
  #ifdef GULLET
    c+=vec3(.68,.101,.008)*preheat*(.68+.41*grain);
  #endif
  #ifdef NECK
    // Heat travels under the ventral scutes. The seams transmit more
    // light than the opaque centre of each shield.
    float ventral=smoothstep(.43,1.82,-obj.z)*smoothstep(3.2,8.5,obj.y);
    float pulse=smoothstep(-1.,4.6,12.*charge+10.*blast+5.-obj.y);
    c+=vec3(.61,.109,.014)*ventral*pulse*(charge+.63*blast)*(.96-.66*sh.x)*(.52+.66*grain);
  #endif
  float spec=pow(clamp(dot(n,normalize(v+key)),0.,1.),mix(112.,19.,rough));
  float fireSpec=pow(clamp(dot(n,normalize(v+l)),0.,1.),mix(170.,23.,rough));
  c+=glint*(.92*spec*shade+vec3(2.7,.91,.29)*heat*fireSpec);
  c+=rim*(vec3(.16,.29,.43)*max(0.,n.z)+vec3(.27,.063,.018)*(.3+.76*max(0.,-n.z)))*(.55+grain*.7);
  if(outside>.5){
    c+=vec3(.09,.15,.23)*rim*(.55+.45*skyDay)+glint*spec*shade*.45;
    float grazing=smoothstep(-.2,.62,dot(n,key))*(.38+.62*shade);
    c+=vec3(1.,.425,.105)*sunset*(1.-skyShade)*grazing*(rim*.71+spec*.19);
  }
  #ifdef SAIL
    float scatter=.24+.49*weather;
    c+=vec3(.42,.076,.018)*scatter*pow(h,1.5)*(.42+blast*.59);
  #endif
  // Soft shoulder on the backlit enamel preserves the shape of individual teeth.
  c=c/(.94+.42*c);
  gl_FragColor=vec4(mist(c),1.);
}`,rd=`
uniform vec4 gaze;
void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  if(dot(n,v)<0.)n=-n;
  vec3 key=outside>.5?dragonSun:normalize(vec3(-.55,-.19,.83));
  if(C.r<.5){
    float grain=texture2D(shoal,obj.xz*.21).b;
    vec3 skin=C*(.51+.22*grain+.54*max(0.,dot(n,key)));
    skin+=vec3(.145,.032,.008)*(.6*charge+blast)*max(0.,-n.z);
    gl_FragColor=vec4(mist(skin),1.);
    return;
  }
  vec2 a=vec2(abs(obj.x)-3.94,obj.y-5.88);
  vec3 globe=normalize(vec3(dot(a,vec2(.67488,-.73793))/1.03,(obj.z-2.24)/.573,
                             dot(a,vec2(.73793,.67488))/.586));
  vec2 aim=obj.x<0.?gaze.xy:gaze.zw;
  vec3 axis=vec3(aim,sqrt(max(.01,1.-dot(aim,aim))));
  vec3 right=normalize(vec3(axis.z,0.,-axis.x));
  vec2 q=vec2(dot(globe,right),dot(globe,cross(axis,right)))*vec2(1.32,1.04);
  float r=length(q),theta=atan(q.y,q.x+.00001),aa=clamp(length(fwidth(q))*.35,.014,.11);
  float spoke=texture2D(shoal,vec2(theta*12.,r*1.9)/256.).b;
  float b=texture2D(shoal,vec2(theta*34.,r*6.)/256.).r;
  float iris=(1.-smoothstep(.67-aa,.81+aa,r))*smoothstep(.02,.28,dot(globe,axis));
  vec3 gold=mix(vec3(1.,.24,.009),vec3(1.1,.90,.25),.16+.56*spoke+.28*b);
  vec3 c=mix(vec3(.114,.028,.011),gold,iris);
  c*=.79+.29*(1.-smoothstep(.12,.65,globe.y))+.11*charge;
  float slit=abs(q.x)+.24*pow(abs(q.y),1.6);
  float width=.183-.072*max(charge,blast)-.03*outside*skyDay;
  c*=.94-.31*smoothstep(.26,.79,r)+.09*sin(theta*36.+spoke*6.);
  c=mix(vec3(.012,.006,.015),c,smoothstep(width-aa,width+aa,slit));
  vec3 reflected=reflect(-v,n);
  float glint=pow(max(0.,dot(reflected,key)),58.);
  float bounce=pow(max(0.,dot(reflected,normalize(throatPoint-P))),22.);
  c+=mix(vec3(.91,1.,1.03),vec3(1.,.68,.29),sunset)*glint;
  c+=vec3(.11,.16,.21)*smoothstep(.25,.81,reflected.z)*iris;
  c+=vec3(1.,.37,.06)*bounce*(.65*charge+blast);
  gl_FragColor=vec4(mist(c),1.);
}`,od=`
void main(){
  vec2 s=vec2(C.x/2.22,C.z);
  float radial=length(s);
  float a=atan(s.y,s.x+.00001);
  float d=clamp((obj.y-6.42)*.401,0.,1.);
  float folds=sin(18.*a+2.6*radial+sin(a*5.));
  vec2 uv=vec2(a*1.23+sin(radial*3.)*.13,radial*1.3-time*2.6);
  float fire=fbm(uv+fbm(uv*.74-.83*time)*1.73);
  float heat=.09+.91*blast+.78*charge;
  float f=heat*(1.-smoothstep(.08,.97,d+.36*(fire-.5)));
  vec3 c=vec3(.217,.049,.049)*(.71+.47*fire+.18*folds);
  c+=vec3(.82,.126,.009)*charge*(1.-smoothstep(.05,.84,radial))*(.72+.32*fire);
  c+=vec3(.89,.19,.008)*f*fire*2.4;
  c=mix(c,vec3(1.,.65,.055),smoothstep(.36,.72,f*fire));
  c=mix(c,vec3(1.,.98,.66),smoothstep(.64,.87,f*fire));
  float floorShade=smoothstep(.54,1.14,-s.y);
  vec3 lining=vec3(.24,.050,.052)*(.78+.37*folds+.36*fire+.57*floorShade);
  lining+=vec3(.51,.072,.007)*charge*(.58+.37*fire+.17*folds);
  c=mix(c,lining,smoothstep(.52,.96,d));
  gl_FragColor=vec4(mist(c),1.);
}`;function qc(i,e){let s=new Float32Array(288);for(let h=0;h<s.length;h++)s[h]=.12+.76*i();let r=new Uint8Array(512*512*4),o=new Float32Array(512*512);function a(h,d,u=256,f=0){let p=u-1,g=Math.floor(h),m=Math.floor(d),x=f+(g+1&p),_=(m+1&p)*256,S=(m&p)*256,E=f+(g&p),A=h-g,M=d-m;return A*=A*(3-2*A),M*=M*(3-2*M),((1-M)*(e[4*(E+S)]*(1-A)+e[4*(x+S)]*A)+M*(e[4*(E+_)]*(1-A)+e[4*(x+_)]*A))/255}let l=h=>Math.min(1,Math.max(0,h));for(let h=0,d=0;h<512;h++)for(let u=0;u<512;u++,d++){let f=u/512,p=h/512,g=a(16*f,16*p,16),m=a(64*f,64*p,64),x=a(256*f,256*p),_=f*12+.39*g+.118*m+.045*x,S=p*12+.45*a(16*f,16*p,16,46)+.115*a(64*f,64*p,64,19)+.064*a(128*f,128*p,128),E=Math.floor(_),A=Math.floor(S),M=10,w=10,v=0;for(let b=A-1;b<=A+1;b++)for(let C=E-1;C<=E+1;C++){let D=2*((C+12)%12+12*((b+12)%12)),L=C+s[D]-_,U=b+s[D+1]-S,V=L*L+U*U;V<M?(w=M,M=V,v=s[D]):V<w&&(w=V)}let y=Math.sqrt(w)-Math.sqrt(M),P=.38*g+.25*m+.17*x+.2*v-.17*l(1-y*9);r[4*d]=255*l(P),r[4*d+1]=255*l(y*1.85),o[d]=P}for(let h=0,d=0;h<512;h++)for(let u=0;u<512;u++,d++){let f=o[h*512+(u+512-1)%512]-o[h*512+(u+1)%512],p=o[(h+512-1)%512*512+u]-o[(h+1)%512*512+u];r[4*d+2]=255*l(.5+f*1.96),r[4*d+3]=255*l(.5+p*1.96)}let c=new on(r,512,512,un);return c.wrapS=c.wrapT=gn,c.magFilter=Et,c.minFilter=cn,c.generateMipmaps=!0,c.needsUpdate=!0,c}function f3(){let s=new Float32Array(2228224);function r(a,l,c,h,d){let u=(a+48)/1.5-.5,f=(l+66)/1.5-.5,p=(c+9)/1.5-.5,g=h/1.5,m=x=>Math.max(0,Math.floor(x-g));for(let x=m(p);x<=Math.min(31,p+g);x++)for(let _=m(f);_<=Math.min(271,f+g);_++)for(let S=m(u);S<=Math.min(63,u+g);S++){let E=u-S,A=f-_,M=p-x,w=E*E+A*A+M*M;if(w>g*g)continue;let v=1-w/(g*g),y=d*v*v/(1+.28*w),P=y/Math.sqrt(.13+w),b=4*(S+64*(_+272*x));s[b]+=E*P,s[b+1]+=A*P,s[b+2]+=M*P,s[b+3]+=y}}function o(){let a=new Uint8ClampedArray(s.length);for(let c=0;c<s.length;c+=4){let h=120/Math.max(.001,s[c+3]);a[c]=128+s[c]*h,a[c+1]=128+s[c+1]*h,a[c+2]=128+s[c+2]*h,a[c+3]=Math.sqrt(s[c+3])*108}let l=new Ci(a,64,272,32);return l.format=un,l.type=Pn,l.magFilter=l.minFilter=Et,l.needsUpdate=!0,l}return{add:r,bake:o}}var d3=`
  precision highp sampler3D;
  uniform sampler3D forgeLight;
  uniform sampler2D crust;
  void main(){
    vec3 v=normalize(cameraPosition-P);
    vec3 geom=normalize(cross(dFdx(P),dFdy(P)));
    vec3 n=normalize(N);
    if(dot(n,v)<0.)n=-n;
    n=normalize(mix(n,geom,.31));
    vec3 w=pow(abs(n),vec3(4.));w/=max(.001,dot(w,vec3(1.)));
    vec3 q=P*vec3(.043,.043,.064);
    q.z+=.015*sin(P.x*.51+P.y*.32)+.009*sin(P.y*.67-P.x*.31);
    vec4 a=texture2D(crust,q.yz),b=texture2D(crust,q.xz+.41),c=texture2D(crust,q.xy+.71);
    vec4 mineral=w.x*a+w.y*b+w.z*c;
    vec3 grit=texture2D(shoal,vec2(P.y+.58*P.x,P.z+.34*P.y-.42*P.x)*.129).rgb-.5;
    vec3 slope=vec3(w.y*b.b+w.z*c.b,w.x*a.b+w.z*c.a,w.x*a.a+w.y*b.a)-.5*(1.-w);
    float rough=clamp((C.b-C.r)*8.+.86,.22,1.);
    float bed=P.z*.73+P.x*.052+.32*sin(.38*P.y)+.26*(mineral.r-.5);
    float joint=exp(-18.*abs(fract(bed)-.5))*(1.-w.z)*rough;
    n=normalize(n+(.72*slope+.26*grit+vec3(0.,0.,joint*.32))*rough);
    float cracks=1.-smoothstep(.02,.22,mineral.g);
    float flakes=clamp(1.+(mineral.r-.47)*1.74+grit.x*.35,.41,1.56);
    vec3 albedo=C*mix(1.,flakes,rough)*(1.-rough*.27*cracks-.23*joint);
    if(C.r>C.b*1.78&&C.r<.64&&P.z<7.){
      vec2 timber=abs(P.y+17.)<21.?P.xy:P.yx;
      float rings=fbm(timber*vec2(1.1,8.13)+.28*mineral.r);
      albedo*=.62+.72*rings+.054*sin(timber.y*76.+13.1*rings);
    }
    vec4 lamp=texture(forgeLight,(P+vec3(48.,66.,9.))/vec3(96.,408.,48.));
    vec3 L=lamp.xyz*2.-1.;
    float e=lamp.w*lamp.w*5.57;
    float warm=(.23+.94*max(0.,dot(n,L)))*e*(.94+.06*sin(4.2*time+P.y));
    float open=.64+.26*cos(P.y*.21+P.x*.11)+.10*sin(P.x*.43-P.y*.06);
    vec3 sky=normalize(vec3(-.39,-.41,.92));
    float top=max(0.,dot(n,sky));
    float up=smoothstep(-8.,22.,P.z);
    float shimmer=.87+.115*sin(P.y*.72+time*2.74+2.*grit.r)+.084*cos(P.x*1.21-P.y*.4-time*2.02);
    float pool=12./max(3.,P.z+10.)*(.28+.87*max(0.,-n.z+.21))*shimmer;
    vec3 hot=vec3(1.,.274,.061);
    float lightVis=litFraction(P,n);
    vec3 sunlight=vec3(.56,.75,1.03)*(.21+1.32*top*open*(.26+.74*lightVis))*(.67+.55*up);
    vec3 segment=fireEnd-tip;
    vec3 snout=tip-P+segment*clamp(dot(P-tip,segment)/max(.01,dot(segment,segment)),0.,1.);
    float jet=blast*min(1.45,89./(dot(snout,snout)+1.))*(.33+.8*max(0.,dot(n,normalize(snout))));
    vec3 col=albedo*(sunlight+hot*(pool+warm*2.3+jet*1.4)+vec3(.065,.047,.058));
    vec3 reflected=reflect(-v,n);
    float glaze=pow(max(0.,dot(reflected,sky)),10.)*.27*open;
    float glint=pow(max(0.,dot(reflected,L)),7.)*.62*e;
    col+=(vec3(.38,.59,.82)*glaze+hot*(glint+.18*pool*max(0.,-reflected.z)))*flakes;
    float lip=1.-smoothstep(-6.6,-5.44,P.z+.58*(mineral.r-.5));
    col+=hot*(.72*lip+.36*lip*cracks+.21*cracks*max(0.,e-.5));
    col+=hot*min(1.,e)*(.104+.23*max(0.,dot(n,L)))*shimmer;
    col=col/(1.+.35*max(vec3(0.),col-.52));
    gl_FragColor=vec4(mist(col),1.);
  }`,p3=`
  void refractHeat(vec3 p,inout vec4 clip){
    float zone=1.-smoothstep(-6.,6.,p.z);
    if(zone<=0.||clip.w<=0.)return;
    float ray=zone*smoothstep(4.,23.,clip.w);
    vec2 air=(p.xy-cameraPosition.xy)*min(1.,10./clip.w)+cameraPosition.xy;
    float q=dot(air,vec2(1.45,2.66))+time*2.45;
    clip.xy+=clip.w*ray*vec2(.00165*sin(q+1.61*cos(.72*q+time*2.8)),.0013*cos(q*2.1-time*5.1));
  }`,m3=`
  uniform float time;
  uniform sampler2D shoal,upwelling;
  attribute vec3 tint;
  varying vec3 P,N,C,obj;
  #ifdef CASCADE
   attribute vec3 flow;
   varying vec3 ribbon;
  #endif
  ${p3}
  void main(){
    P=position;C=tint;N=normal;obj=position;
    #ifdef BASALT
      P=(modelMatrix*vec4(P,1.)).xyz;
      N=mat3(modelMatrix)*normal;
    #elif defined(CASCADE)
      ribbon=flow;
      float f=sin(flow.y*17.-time*4.7+flow.z);
      float e=sin(flow.y*39.-time*7.+flow.x*3.);
      float stretch=smoothstep(.025,.32,flow.y);
      P.y+=stretch*(.15*f+.069*e+.081*sin(flow.y*23.-time*3.8+flow.z)*flow.x);
      P.x+=stretch*(.073*e+.12*cos(flow.y*28.-time*6.2+flow.z));
    #else
      if(P.z< -4.){
        vec2 uv=P.xy;
        vec2 flow=texture2D(shoal,(uv+vec2(.31,-.47)*time)*.00138).rg-.5;
        float s=uv.x+uv.y*.49+.84*flow.y;
        float t=uv.y*.87+1.37*flow.x;
        float vent=texture2D(upwelling,(uv+vec2(49.,66.))/vec2(98.,410.)).r;
        P.z+=.18*sin(s*1.03+time*1.18)*cos(t*1.42-time*.78)+.064*sin(2.66*t+time*1.91);
        P.z+=vent*(.16+.26*cos(vent*9.+time*4.1)+.11*sin(t*4.-time*6.));
        C.r=vent;
      }else C.r=0.;
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    refractHeat(P,gl_Position);
  }`,ad=`
  uniform sampler2D crust;
  #ifdef CASCADE
    varying vec3 ribbon;
  #endif
  vec3 melt(float h){
    vec3 rock=mix(vec3(.066,.038,.052),vec3(.292,.053,.032),smoothstep(.015,.31,h));
    vec3 red=mix(rock,vec3(.99,.169,.014),smoothstep(.23,.53,h));
    vec3 gold=mix(red,vec3(1.,.654,.086),smoothstep(.50,.89,h));
    return mix(gold,vec3(1.,.949,.619),smoothstep(.83,1.17,h));
  }
  void main(){
  #ifdef CASCADE
    // Flight time along a ballistic arc makes ochre striations stretch
    // progressively on the way down. The banks cool before the core.
    vec2 uv=vec2(ribbon.x+1.51*ribbon.z,ribbon.y-.372*time);
    vec2 swash=texture2D(shoal,uv*vec2(.009,.025)).rg-.5;
    uv.x+=.124*swash.x+.057*sin(13.*uv.y+5.38*uv.x);
    vec4 stream=texture2D(crust,uv*vec2(.56,.62)+swash*.043);
    float vein=fbm(uv*vec2(8.9,17.)+1.58*swash);
    float core=1.-smoothstep(.32,1.04,abs(ribbon.x)+.21*swash.y);
    float heat=.28+.42*core+.76*(vein-.46)+.57*(stream.r-.36)+.39*swash.x;
    float fluid=smoothstep(.21,.76,vein+.46*swash.y);
    heat+=.22*(1.-smoothstep(-6.65,-4.1,P.z))-.21*(1.-fluid)+.10*(C.r-.5);
    vec3 col=melt(heat)+vec3(.095,.028,.0)*core;
  #else
    vec2 uv=P.xy+vec2(.09,-.17)*time;
    vec2 broad=texture2D(shoal,uv*.00074+vec2(-.00023,.00023)*time).rg-.5;
    vec2 twist=texture2D(shoal,uv*.00212+.003*broad+vec2(.00037,.00015)*time).ba-.5;
    vec2 q=uv+3.75*broad+1.03*twist;
    vec2 grain=texture2D(shoal,q*.0132+vec2(.00014,-.00088)*time).rg-.5;
    q+=grain*.158;
    vec4 plate=texture2D(crust,q*vec2(.019,.0105));
    vec4 folds=texture2D(crust,q*vec2(.068,.097)+broad*.055);
    vec4 slag=texture2D(crust,q*.19+twist*.071+vec2(.0,time*.0033));
    float skin=.69*plate.r+.39*folds.r+.34*broad.r-.18*twist.y+.074*grain.r;
    float seam=1.-smoothstep(.011,.235,plate.g+.102*grain.x);
    float tongues=1.-smoothstep(.022,.178,folds.g);
    float vein=seam*smoothstep(.31,.6,folds.r+.34*twist.x);
    float heat=.34+.55*(.53-skin)+.25*(slag.r-.36)+.22*grain.y;
    heat+=.36*(1.-smoothstep(.26,.57,skin))+.38*vein+.17*tongues*(1.-smoothstep(.32,.63,skin));
    heat+=.21*(.5-plate.r)+C.r*(.74+.16*sin(time*4.1+9.*C.r));
    float cooled=smoothstep(.49,.725,skin-.17*seam);
    heat-=cooled*.11;
    vec3 normal=normalize(cross(dFdx(P),dFdy(P)));
    vec3 v=normalize(cameraPosition-P);
    normal=normalize(normal+vec3(.66*(folds.ba-.5)+.33*(slag.ba-.5),0.));
    float glaze=pow(1.-clamp(dot(normal,v),0.,1.),3.);
    vec3 col=melt(heat);
    col+=cooled*(vec3(.011,.049,.084)*(.34+slag.r)+vec3(.09,.108,.135)*glaze);
    col+=vec3(.13,.047,.006)*smoothstep(.28,.73,heat);
  #endif
    gl_FragColor=vec4(mist(col),1.);
  }`;function g3(i,e,t,n,s){let r=[],o=[],a=[],l=[],c=[],h=2*Math.PI;function d(A,M,w,v,y,P,b,C,D,L,U=0){r.push(A,M,w,b),o.push(v,y,P,U),a.push(C,D,L,s(0,h))}function u(A,M,w,v,y,P,b,C){for(let D=0;D<b;D++){let L=s(0,h),U=Math.cos(L),V=Math.sin(L),R=s(0,.72),z=s(2.61,6.84)*v,B=s(.87,3.35)*v,Z=s(.021,.086)*(1.25-.09*z)*v;d(A+U*R,M+V*R,w+.08,U*B,V*B,z,Z,y,P+s(0,C?y:.19),2*z/9.81+.025)}l.push(A,M,w+.44,v*(C?6.4:5.1)),c.push(y,P,C?1:0)}for(let[A,M,w,v,y,P]of t)P===0?u(A,M,w,.86+.15*v,1.52,s(0,1.52),26,!0):u(A,M,w,.52+.52*y,P,s(0,P),11,!1);for(let[A,M,w,v,y,P,b,C]of n){let D=Math.sqrt(2*(v-b)/9.81);for(let L=0;L<23;L++){let U=s(-.58,.58)*C;d(M-.26*A,w+U,v,(y-M)/D-A*s(-.15,.44),(P-w)/D+s(-.37,.37),s(-.42,.38),s(.022,.086),D+.46,s(0,D+.46),D+.063)}}for(let A=0;A<21;A++){let M=A%2?-1:1,w=-21+A*14.6+s(-2,2),v=M*s(10.2,15.6),y=s(41,48),P=s(6.6,10.5),b=s(0,P),C=Math.sqrt(2*(y+6.57)/9.81);for(let D=0;D<6;D++){let L=s(.38,1.17)*M,U=s(-.66,.66);d(v+C*L,w+U*C,y,-L,-U,0,D===0?s(.36,.62):s(.08,.27),P,b-C+s(-.06,.06),C+.033,1)}u(v,w,-6.39,1.35,P,b,23,!1)}let f=new nn,p=new zs(1,0);f.setAttribute("position",p.attributes.position),f.setAttribute("normal",p.attributes.normal);for(let[A,M]of[["launch",r],["velocity",o],["clock",a]])f.setAttribute(A,new kt(new Float32Array(M),4));f.instanceCount=r.length/4;let g=new at({uniforms:e,vertexShader:`
    attribute vec4 launch,velocity,clock;
    uniform float time;
    varying vec3 colour;
    void main(){
      float t=mod(time-clock.y,clock.x);
      float span=abs(launch.y-cameraPosition.y);
      if(t>clock.z||span>128.){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 p=launch.xyz+t*velocity.xyz-vec3(0.,0.,4.905*t*t);
      vec3 v=velocity.xyz-vec3(0.,0.,9.81*t);
      vec3 local=position;
      float phase=clock.w+time*2.34;
      float r=launch.w*(1.-smoothstep(69.,128.,span));
      vec3 rgb;
      if(velocity.w>.5){
        mat2 spin=mat2(cos(phase),sin(phase),-sin(phase),cos(phase));
        local*=vec3(1.36,.88,.76);
        local.xz=spin*local.xz;
        local.xy=spin*local.xy;
        vec3 n=normal;n.xz=spin*n.xz;n.xy=spin*n.xy;
        float lit=.4+.6*max(0.,dot(n,vec3(-.49,.31,.81)));
        float red=(1.-smoothstep(-6.,22.,p.z))*(.45-.42*n.z);
        rgb=vec3(.22,.215,.27)*lit+vec3(.61,.13,.026)*red;
      }else{
        vec3 axis=normalize(v+vec3(.001));
        local+=axis*dot(local,axis)*min(2.3,length(v)*.19);
        float bright=.83-.53*t/clock.z+.23*sin(clock.w)+.18*normal.z;
        rgb=vec3(1.,max(.10,bright),.043+.28*max(0.,bright-.52));
      }
      float farAir=1.-exp(-pow(length(cameraPosition-p)*.0105,1.8));
      colour=mix(rgb,vec3(.23,.094,.068),farAir);
      gl_Position=projectionMatrix*viewMatrix*vec4(p+local*r,1.);
    }`,fragmentShader:`
    varying vec3 colour;
    void main(){gl_FragColor=vec4(colour,1.);}
  `}),m=new ct(f,g);m.name="Gravity-fed droplets, rockfalls and fumarole spatter",m.frustumCulled=!1,i.add(m);let x=new nn,_=new Wt(1,1);x.setAttribute("position",_.attributes.position),x.setIndex(_.index),x.setAttribute("source",new kt(new Float32Array(l),4)),x.setAttribute("cycle",new kt(new Float32Array(c),3)),x.instanceCount=l.length/4;let S=new at({uniforms:e,blending:hn,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 source;attribute vec3 cycle;
      uniform float time;varying vec2 st;varying float power;
      void main(){
        float t=mod(time-cycle.y,cycle.x);
        float splash=smoothstep(0.,.13,t)*(1.-smoothstep(.18,1.22,t));
        vec3 p=source.xyz;
        p.z+=.72*splash;
        vec4 q=viewMatrix*vec4(p,1.);
        float activeHeat=mix(splash,.71+.16*sin(7.*time+p.x)+.11*cos(time*4.+p.y),cycle.z);
        power=(1.-smoothstep(19.,108.,-q.z))*activeHeat;
        st=position.xy*2.;
        q.xy+=position.xy*source.w*vec2(1.27,.82);
        gl_Position=projectionMatrix*q;
      }`,fragmentShader:`varying vec2 st;varying float power;
      void main(){
        float m=max(0.,1.-dot(st,st));
        gl_FragColor=vec4(1.,.292,.035,.53*power*m*m*m);
      }`}),E=new ct(x,S);E.frustumCulled=!1,E.name="Molten splash light",i.add(E)}function cd({scene:i,U:e,batch:t,shader:n,unlit:s}){let{PI:r,sin:o,cos:a,max:l,min:c,abs:h,floor:d}=Math,u=2*r,f=1423078465,p=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,g=(ee,J)=>ee+(J-ee)*p(),m=ee=>ee[d(p()*ee.length)],x=(ee,J,ae)=>lt.smoothstep(ae,ee,J),_=f3();e.crust={value:qc(p,e.shoal.value.image.data)};let S=n(d3),E=n(ad),A=n(ad);S.vertexShader=E.vertexShader=A.vertexShader=m3,S.defines={BASALT:1},E.defines={CASCADE:1};let M=t(i,S),w=t(i,A),v=t(i,E),y=t(i,s),P=t(i,S),b=["484650","494956","4a4448","383848","43404e","524b50","3d3942","55505a"],C=ee=>16+17*x(-13,24,ee)+9*x(24,61,ee)-24*x(260,294,ee)+2.75*o(ee*.1),D=ee=>1.53*o(ee*.073)-2.52*x(48,77,ee)+2.49*x(85,113,ee);M.grid(97,276,"48424c",(ee,J)=>{let ae=ee*u,te=-68+J*410,I=C(te),T=1+.047*o(7*ae+te*.39)+.059*a(15*ae-te*.33)+.094*o(3*ae-te*.16)+g(-.049,.049);return[D(te)+a(ae)*I*T,te,11+o(ae)*(I*.72+10)*T,g(.56,.98)]});function L(ee,J,ae,te,I,T=0,q=1,re=!1){let Me=re?5:d(g(5,9)),F=g(0,u),K=g(-.21,.21)*te,le=re?[[0,1.08],[.81,.82],[1,.055]]:[[0,1.21],[.4,1.065],[.81,1],[.958,.92],[1,.71],[1.011,.018]],Re=Array.from({length:Me},(ce,Ee)=>{let We=F+u*(Ee+g(-.17,.17))/Me,Ze=te*g(.8,1.21);return[Ze*a(We),Ze*q*o(We),g(-.22,.18)*c(te,h(I)),g(.68,1.07)]}),xe=g(.75,1.08);M.grid(Me,le.length-1,m(b),(ce,Ee,We,Ze)=>{let[qe,ot,Te,je]=Re[We%Me],[$e,nt]=le[Ze],Ye=nt*(1+.075*o(We%Me*9+$e*6)+.063*o(4*ee+Ee*5.32+J*.73)),He=.081*c(te,2.71)*o(J*2.21+qe+3.44*$e);return[ee+T*$e+Ye*qe+He,J+K*$e+Ye*ot+.6*He,ae+I*$e+Te*$e+He*.39,xe*je*(.64+.41*$e)]})}for(let ee of[-1,1]){for(let J=-55;J<335;J+=g(2.12,3.55)){let ae=C(J),te=D(J)+ee*ae*.94,I=g(13,31)+3.61*o(J*.31);L(te,J,-8.3,g(2.83,5.02),I,-ee*g(.3,2.2),g(.73,1.42));let T=D(J)+ee*ae*.76;for(let F=0;F<3;F++){let K=g(.71,2.11);L(T+ee*g(-1.6,2.4),J+g(-.92,.88),-7.4,K,g(5.4,13)+.24*I,-ee*g(.13,1.22))}let q=D(J)+ee*ae*g(.41,.8),re=21+ae*.63,Me=g(4.5,11.9);for(let F=0;F<3;F++){let K=g(-2,2),le=g(-1.4,1.4),Re=Me*g(.57,1.17),xe=g(1.25,3.07);M.tube([[q+K,J+le,re+4],[q+K,J+le,re-Re*.27],[q+K*.93,J+le,re-Re*.69],[q+K*.9,J+le,re-Re]],[xe*1.62,xe,xe*.42,.03],m(b),6,.13)}}for(let J=0;J<190;J++){let ae=g(-49,332),te=D(ae)+ee*g(2.1,C(ae)*.77),I=g(.52,2.76),T=g(1.27,5.13)*(.83+.21*o(ae*.37+te)),q=h(ae-67)<25||h(ae-164)<28||h(ae-250)<24;L(te,ae,-7.43,I,q&&h(te)<15?c(T,2.82):T,g(-1.32,1.32),g(.52,1.68));for(let re=0;re<4;re++){let Me=g(0,u),F=g(.85,1.87)*I;L(te+F*a(Me),ae+F*o(Me),-6.97,g(.23,.85),g(.48,1.43),g(-.2,.2),g(.62,1.47),!0)}}}w.grid(132,510,"ffffff",(ee,J)=>{let ae=(ee-.5)*98,te=-66+J*410;return[ae,te,-6.5+.079*o(ae*.72+te)+.048*o(te*2.37-ae*.84)]});let U=[[-1,-35,13,2.1],[1,-27,16,2.3],[-1,-12,15,1.3],[1,-5,10,1.7],[-1,8,20,3.05],[1,22,15,2.3],[-1,33,23,3.9],[1,46,22,3.28],[-1,61,11,1.95],[1,69,27,2.26],[-1,87,23,3.35],[1,89,19,2.75],[-1,106,19,1.6],[1,101,25,2.45],[-1,125,26,1.9],[1,130,20,2.4],[-1,142,33,3.2],[1,162,28,4.45],[-1,181,12,2.58],[1,196,24,2.61],[-1,207,24,2.38],[-1,215,31,4.4],[1,230,21,2.72],[1,252,27,3.45],[-1,258,26,4.2],[1,273,18,3.5],[-1,285,19,1.6],[1,301,24,1.8],[-1,320,22,1.6]],V=[],R=[],z=[],B=new Uint8Array(256*1024);function Z(ee,J,ae,te,I,T=0){if(R.push([ee,J,ae,te,I,T]),ae>-5.8)return;let q=(ee+49)*256/98,re=(J+66)*1024/410,Me=te*256/98;for(let F=l(0,d(re-Me));F<c(1024,re+Me);F++)for(let K=l(0,d(q-Me));K<c(256,q+Me);K++){let le=Math.hypot(F-re,K-q)/Me,Re=F*256+K;le<1&&(B[Re]=c(255,B[Re]+226*(1-x(0,1,le))*I))}}function se(ee,J,ae,te,I,T,q,re,Me){let F=[[-.095,.743,0],[.369,.274,.14],[-.496,.139,.28],[.61,.078,.44]];for(let K=0;K<F.length;K++){let[le,Re,xe]=F[K],ce=Me+K*3.72,Ee=.67*o(ce*3.46),We=1+.53*a(ce*2.84);v.grid(K===0?14:6,32,"ffffff",(Ze,qe)=>{let ot=qe*qe,Te=2*h(Ze-.5),je=x(.84,1,qe),$e=o(qe*9+ce)+.42*o(qe*19+ce),nt=x(0,.085,qe),Ye=(1.17-.57*qe+.92*je)*(.94+.16*$e),He=(.12+.08*xe)*o(5*qe+ce),k=(Ze-.5)*re*Re*Ye,me=J+(I-J)*qe+ee*((1-nt)*1.8+xe+.068*o(Ze*16+qe*19)+(.076+.15*Re)*Te*Te-.41*je*We)+He*k,ge=ae+(T-ae)*qe+le*re*(1+.37*qe*o(ce))+.12*$e+k+Ee*ot,Fe=te+.11-(te-q+.46)*ot+.089*a(Ze*21+qe*8+ce);return V.push(2*Ze-1,qe,ce),[me,ge,Fe,.92+.114*a(Ze*23+xe)-.23*Te**4]})}for(let K=0;K<8;K++){let le=K/7;_.add(J+(I-J)*le-ee*.53,ae+(T-ae)*le,te-(te-q)*le*le,10.7,.49+.22*re)}z.push([ee,J,ae,te,I,T,q,re]),Z(I,T,q,1.37+re*.58,1),_.add(I-ee*.61,T,q+.56,7.1,2.9)}let he=0;for(let[ee,J,ae,te]of U){let I=D(J)+ee*C(J)*.69;L(I+ee*2.84,J,-8,3.36,ae+8,-ee*.21,1.24);for(let F=0;F<9;F++){let K=F%2?1:-1;L(I+ee*g(-.85,1.92),J+K*(.55*te+g(.4,2.17)),-7.64,g(.6,1.43),g(4.2,ae+9.5),g(-.55,.55))}let T=++he*2.399,q=2.19*o(T*.71),re=ae>15&&he%3!==0,Me=I-ee*((re?6.4:3.45)+.91*o(T*1.23));if(re){let F=ae-(ae+6.5)*(.422+.19*a(T)),K=I-ee*2.14,le=J+q*.43,Re=f;L(K+ee*.45,le,-7.6,2.62,F+7.68,-ee*.17,1.14);for(let xe=0;xe<6;xe++)L(K+ee*g(-1.34,1.78),le+g(-2.89,2.68),-7.8,g(.42,1.05),g(.65,.997)*(F+7.76),g(-.37,.32));f=Re,se(ee,I,J,ae,K,le,F,te*.94,T),se(ee,K-ee*1.83,le,F+.23,Me,J+q,-6.49,te*(1.13+.18*o(T)),T+4.2)}else se(ee,I,J,ae,Me,J+q,-6.49,te,T);for(let F=0;F<15;F++){let K=g(.085,.53),le=g(0,u),Re=g(.45,te*.8);L(Me+a(le)*Re,J+q+o(le)*Re,-6.84,K,g(.51,1.19),g(-.17,.17),1,!0)}}let fe=f;for(let ee=0;ee<94;ee++){let J=-43+ee*3.77+g(-1.73,1.73),ae=(ee%2?-1:1)*g(2.2,C(J)*.62),te=g(.69,2.83);Z(ae,J,-6.51,te,g(.34,.93),g(2.3,5.1)),_.add(ae,J,-5.93,te*2.7,.81)}let _e=new on(B,256,1024,ni);_e.magFilter=_e.minFilter=Et,_e.needsUpdate=!0,e.upwelling={value:_e},g3(i,e,R,z,g),f=fe;let Ie="aa7142",Y="514448",ie="665951";function pe(ee,J,ae,te,I,T,q=12){P.tube([[ee,J,ae-I*.5],[ee,J,ae-I*.36],[ee,J,ae+I*.36],[ee,J,ae+I*.5]],[te*.9,te,te,te*.9],T,q)}function we(ee,J,ae,te){let I=T=>[ee,J,ae+T*te];P.tube([I(-.41),I(-.15),I(.035),I(.12)],[.12*te,.35*te,.46*te,.43*te],Y,10),pe(ee,J,ae+.112*te,.47*te,.078*te,Ie,12),y.oval(I(.34),[.306*te,.306*te,.51*te],"ffac38",10),y.oval(I(.18),[.337*te,.337*te,.28*te],"fff2b4",10);for(let T=0;T<6;T++){let q=u*T/6;P.tube([0,.5,.77,.97].map((re,Me)=>[ee+te*a(q)*[.42,.34,.22,.03][Me],J+te*o(q)*[.42,.34,.22,.03][Me],ae+te*re]),.039*te,Ie,5)}P.tube([I(.91),I(1.14),I(1.38)],[.19*te,.12*te,.008*te],Y,7),_.add(ee,J,ae+.38*te,3.76*te,1.83*te)}function be(ee,J,ae,te,I=!1){function T(re,Me,F){let K=ee+(J-ee)*re;return I?[K,ae+Me,F+te-4.4*o(r*re)]:[ae+Me,K,F+te-4.4*o(r*re)]}let q=d((J-ee)/.58);for(let re=0;re<q;re++){let Me=re/q,F=g(2.21,2.54);if(re%17===6||re%24===4)continue;let K=g(-.09,.065),le=g(-.054,.054),Re=m(["855438","613831","a2633d","75422d"]);if(P.grid(8,2,Re,(xe,ce,Ee)=>T(Me+.9/q*[.04,.96,1,1,.96,.04,0,0,.04][Ee],(ce-.5)*F*2,K+le*(ce-.5)+[0,0,-.035,-.2,-.246,-.246,-.21,-.034,0][Ee])),re%2===0)for(let xe of[-1,1])P.oval(T(Me+.42/q,xe*1.91,K+.012),[.064,.064,.042],Ie,5)}for(let re of[-1,1]){for(let Me of[0,1.45,1.58]){let F=Array.from({length:47},(K,le)=>T(le/46,re*2.06,Me-.08));P.tube(F,Me?.054:.133,Me?"a47448":"5c3c2f",7)}for(let Me=0;Me<=q;Me+=3){let F=Me/q;P.beam(T(F,re*2.06,-.19),T(F,re*2.06,1.61),.07,"80563a",5);for(let K of[.1,1.45])P.beam(T(F,re*2.06,K-.093),T(F,re*2.06,K+.093),.105,"b09160",7);P.beam(T(F,re*2.06,.15),T(c(1,F+3/q),re*2.06,1.4),.034,"967348",5)}for(let Me of[0,1]){let F=T(Me,re*2.07,-.35);L(F[0],F[1],-10,1.5,F[2]+10.29),P.beam(T(Me,re*2.07,-.67),T(Me,re*2.07,3.26),.237,"633e2e",9);for(let K of[.35,.54,1.9,2.1,3.45])pe(F[0],F[1],F[2]+K,.312,.145,Ie);we(...T(Me,re*2.07,3.31),.92)}}}be(-38,4,0,2),be(-26,26,18,6.7,!0),be(-25,22,81,7.5,!0),L(13.3,70,-8,6.1,12.35,.28,1.21);for(let ee=0;ee<15;ee++){let J=u*ee/15;L(13.3+a(J)*5.48,70+o(J)*6.39,-8,g(1.32,2.24),g(8.8,12.28),-.42,1.12)}for(let[ee,J,ae,te]of[[-18,58,10,3.8],[18,98,11,4.8],[-17,116,16,3.55],[-18,145,17,3.4],[21,158,7,3.2],[-19,174,14,4.6],[15,190,11,3.7],[-18,204,21,3.1],[18,219,15,4],[19,252,12,3.2],[-15,271,14,4.8]]){for(let I=0;I<7;I++){let T=u*I/7;L(ee+te*.67*a(T),J+te*.89*o(T),-8,te*g(.42,.68),8+ae*g(.53,1),-.35,1.17)}L(ee,J,-7.3,te*.79,ae+7.4,0,1.09),we(ee,J,ae,1.35)}function $(ee,J,ae){let I=(T,q,re)=>[(T-.5)*J,ee+re,ae-3.5*a(r*(T-.5))+q];for(let T=0;T<43;T++){let q=(T+.004)/43,re=(T+.996)/43,Me=[[1.86,-1.68],[1.97,-1.5],[1.97,1.5],[1.86,1.68],[.1,1.68],[0,1.57],[0,-1.57],[.1,-1.68],[1.86,-1.68]];P.grid(8,1,T%3?"655453":"786453",(F,K,le)=>I(q+(re-q)*K,...Me[le]))}for(let T of[-1,1]){for(let[q,re]of[[.18,.105],[1.78,.16],[3.21,.09]])P.tube(Array.from({length:55},(Me,F)=>I(F/54,q,T*1.71)),re,Ie,8);for(let q=0;q<=20;q++){let re=q/20;P.beam(I(re,1.88,T*1.65),I(re,3.26,T*1.65),.123,Y,8),q%4===0&&we(...I(re,3.23,T*1.66),1.4)}for(let q of[.02,.98]){let re=I(q,0,T*1.15);L(re[0],re[1],-8,2.9,8+re[2],0,1.4)}}}$(175,44,6.4),be(-21,23,260,7.86,!0);function ue(ee,J,ae){for(let T of[-1,1]){let q=T*(J+1.18);L(q,ee,-9,2.43,ae+9.2);for(let Me=-1;Me<=1;Me++){let F=q+.79*Me,K=ee-1.91+.21*h(Me);P.beam([F,K,-7],[F,K,ae],.49,ie,9);for(let le=-4.5;le<ae-.55;le+=3.85)pe(F,K,le,.56,.17,Ie,9)}for(let Me=0;Me<4;Me++)pe(q,ee,ae-.88+Me*.38,2.47+.18*Me,.41,Me%2?ie:Ie,10);let re=q-T*.8;P.beam([re,ee-1.92,ae-4.9],[re,ee-3.04,ae-3.1],.28,Y,8),we(re,ee-3.04,ae-2.91,1.76)}let te=(T,q,re)=>[q*a(T),ee+re,ae+q*o(T)],I=33;for(let T=0;T<I;T++){let q=(T+.025)*r/I,re=(T+.975)*r/I,Me=g(1.83,2.36)+(T===16?.9:0),F=[[0,-1.23],[.19,-1.43],[Me-.21,-1.43],[Me,-1.19],[Me,1.19],[Me-.21,1.43],[.19,1.43],[0,1.23],[0,-1.23]];P.grid(8,1,T%4?"766459":"9a734b",(xe,ce,Ee)=>te(q+(re-q)*ce,J+F[Ee][0],F[Ee][1]));let K=(q+re)/2,le=(xe,ce)=>te(K+xe*(re-q),J+ce,-1.51),Re=[le(0,.43),le(-.27,1),le(0,1.58),le(.27,1),le(0,.43)];P.tube(Re,.082,Ie,5),T%3===1&&(y.tube([le(0,.55),le(0,1.05),le(0,1.43)],[.012,.119,.012],"ffae36",6),_.add(...le(0,1),4.17,.65))}for(let T of[.13,.29,1.72]){let q=Array.from({length:67},(re,Me)=>te(Me*r/66,J+T,-1.43));P.tube(q,.11,Ie,7)}}ue(-22,9.6,8.9),ue(285,12.8,13.8),ue(308,10.9,13.8);let X=t(i,n(`
    void main(){
      vec2 uv=(P.xz-vec2(0.,16.))*.065;
      float d=length(uv);
      float a=.8*d-.25*time;
      vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*uv*2.84;
      float s=fbm(p+vec2(.13*time,-.39*time)+.61*fbm(p*1.95));
      vec2 eddy=vec2(fbm(p*1.27+vec2(.0,-.34*time)),fbm(p*1.73+.72*time))-.5;
      float cloud=fbm(p*3.2+2.1*eddy+vec2(.22*time,-.58*time));
      float plume=fbm(p*9.3+4.73*eddy+vec2(.14*time,-1.22*time));
      float heat=.82-.74*d+.66*(s-.47)+.91*(cloud-.41)+.46*(plume-.51);
      vec3 col=mix(vec3(.12,.052,.076),vec3(.93,.204,.018),smoothstep(-.08,.65,heat));
      col=mix(col,vec3(1.,.67,.13),smoothstep(.49,.91,heat));
      col+=vec3(.1,.22,.55)*smoothstep(.89,1.31,heat);
      gl_FragColor=vec4(mist(col),1.);
    }`));X.grid(1,1,"ffffff",(ee,J)=>[(ee-.5)*84,341,16+(J-.5)*92]);for(let ee=0;ee<47;ee++){let J=ee/47*u,ae=a(J),te=o(J),I=g(7.26,11.89)+2.67*o(J*3+.61)+1.54*a(5*J),T=g(326,334);M.tube([[ae*22,T+2,16+te*22],[ae*15,T,16+te*15],[ae*(I+1.9),T-1.32,16+te*(I+1.9)],[ae*I+.81*o(8*J),T-1.9,16+te*I],[ae*(I-.25)+.81*o(8*J),T-2.1,16+te*(I-.25)]],[4.5,3.01,2.13,.83+.72*o(17*J),.001],m(b),7,.13),ee%3===0&&_.add(ae*8,T-.85,16+te*8,12,1.2)}let O=t(i,n(`
    uniform sampler2D crust;
    void main(){
      vec3 v=normalize(cameraPosition-P),n=normalize(N);
      if(dot(n,v)<0.)n=-n;
      vec2 uv=vec2(P.x+.58*P.y,P.z+.32*P.y);
      vec4 s=texture2D(crust,uv*vec2(.113,.126));
      vec3 grain=texture2D(shoal,uv*.18).rgb-.5;
      n=normalize(n+.12*grain+.21*vec3(s.ba-.5,0.));
      float fres=pow(1.-max(0.,dot(n,v)),2.4);
      float gloss=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.73,-.45,.84)))),14.);
      float shine=pow(max(0.,dot(reflect(-v,n),normalize(vec3(.78,.22,-.37)))),6.);
      float warm=1.-smoothstep(.5,3.7,P.z);
      float f=fbm(uv*1.27+.38*s.r);
      float vein=1.-smoothstep(.0,.105,s.g);
      vec3 edge=mix(vec3(.41,.57,.82),vec3(1.,.35,.043),warm);
      vec3 col=C*(.35+s.r+.32*n.z)+edge*(.83*fres+.69*gloss);
      col+=vec3(1.,.228,.023)*(.41*warm+.58*shine);
      col+=vec3(1.,.52,.053)*(vein+.19*(1.-smoothstep(.06,.31,s.g)))*smoothstep(.35,.65,f+.095*warm)*(.92+.08*sin(time*2.1));
      gl_FragColor=vec4(mist(col),1.);
    }`)),H=7.16,j=39.3,Q=.54;L(H,j,-8.2,4.94,8.02,.15,.91);for(let ee=0;ee<26;ee++){let J=ee*u/26,ae=g(3.38,4.42),te=H+a(J)*ae,I=j+o(J)*ae*.86,T=.5+.5*o(J);L(te,I,-7.6,g(.72,1.31),g(7.68,8.51)+T*.86,.23*a(J),.83);let q=g(.61,1.35)+T*.67;M.tube([[te,I,-.37],[te+.22*a(J),I+.22*o(J),.42],[te+.59*a(J),I+.6*o(J),q],[te+.94*a(J),I+.89*o(J),q+.31]],[.68,.51,.21,.012],m(["74442c","543840","815746"]),7,.117)}w.grid(44,5,"ffffff",(ee,J)=>[H+3.84*J*a(u*ee),j+3.25*J*o(u*ee),Q-.09*J+.06*o(4*u*ee)*J]);for(let ee=0;ee<103;ee++){let J=g(0,u),ae=g(2.17,3.62);L(H+ae*a(J),j+.85*ae*o(J),.1,g(.12,.49),g(.47,.86),.12*a(J),1,!0)}for(let[ee,J,ae,te,I]of[[-.07,.85,1.34,.06,"4e4059"],[-1.57,-.86,.99,-.22,"503844"],[1.67,-.79,.97,.26,"5c3940"]])O.grid(44,29,I,(T,q)=>{let re=u*T,Me=r*(q-.5),F=ae*o(Me)*1.48,K=ae*a(Me)*(1-.171*o(Me))*(1+.024*a(11*re+q*3.1));return[H+ee+a(re)*K+te*F,j+J+o(re)*K,Q+F+ae*1.19,.89+.086*a(11*re+q*3.1)]}),_.add(H+ee,j+J,.83,5.5,1.4);O.finish("Hatchery \u2022 obsidian eggs with glowing shell fissures"),M.grid(42,40,"433f4c",(ee,J)=>{let ae=54*(ee-.5),te=58*J-15;return[ae,-63+1.8*a(ae*.57+te*.13)+.6*o(ae*.4-te)+g(-.85,.85),te,g(.64,1)]});for(let ee=0;ee<20;ee++){let J=-20+ee*2;L(J,-60+g(-1.15,1.61),-8,g(1.15,3.4),g(11,31),g(-1.11,1.31))}e.forgeLight={value:_.bake()},M.finish("Caldera \u2022 sheared basalt and talus"),P.finish("Foundry \u2022 bronze gates, bridge timbers and beacon cages"),w.finish("Molten crust and glowing fissures"),v.finish("Split lava curtains").geometry.setAttribute("flow",new Ke(V,3)),X.finish("Vortex in the rock chimney"),y.finish("Beacon coals and keystone inlays")}function ld(){let i=new vn,e=oe,{PI:t,sin:n,cos:s,sqrt:r,pow:o,abs:a,max:l,min:c}=Math,h=2*t;i.background=new wt(1511193);let d=281105,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,f=(k,me)=>k+(me-k)*u(),p=(k,me,ge)=>lt.smoothstep(ge,k,me),g={outside:{value:0},skyDay:{value:1},skyExposure:{value:1},time:{value:0},airflow:{value:new e},rush:{value:0},blast:{value:0},jawAngle:{value:0},tip:{value:new e},fireEnd:{value:new e},shoal:{value:null},gaze:{value:new Ft},blink:{value:0},charge:{value:0},throatPoint:{value:new e},sunset:{value:0},skyShade:{value:0},dragonSun:{value:new e(-.92,-.66,.68).normalize()}},m=g.dragonSun.value.clone(),x=new e(.63,.78,.1).normalize(),_=new Uint8Array(256*256*4);for(let k=0;k<_.length;k++)_[k]=u()*256;let S=g.shoal.value=new on(_,256,256,un);S.wrapS=S.wrapT=gn,S.magFilter=Et,S.minFilter=cn,S.generateMipmaps=!0,S.needsUpdate=!0;let E=`
    attribute vec3 tint;
    varying vec3 P,N,C,obj,restN;
    void main(){
      vec4 wp=modelMatrix*vec4(position,1.);
      P=wp.xyz; N=mat3(modelMatrix)*normal; C=tint;obj=position;restN=normal;
      gl_Position=projectionMatrix*viewMatrix*wp;
    }`,A=`${Qf}
    uniform sampler2D shoal;
    uniform float time,blast,outside,skyDay,skyExposure,charge,sunset,skyShade;
    uniform vec3 tip,fireEnd,throatPoint,dragonSun;
    varying vec3 P,N,C,obj;
    float hash(vec2 p){return texture2D(shoal,p/256.).r;}
    float fbm(vec2 p){return .53*hash(p)+.26*hash(p*2.17+33.)+.14*hash(p*4.73)+.07*hash(p*10.1);}
    vec3 mist(vec3 col){
      float h=length(cameraPosition-P);
      if(outside>.5)return mix(col*skyExposure,mix(vec3(.23,.27,.39),vec3(.62,.76,.9),skyDay),smoothstep(28.,215.,h)*.66);
      float f=1.-exp(-pow(h*.0093,1.8));
      return mix(col,mix(vec3(.32,.10,.055),vec3(.09,.113,.176),smoothstep(-4.,24.,P.z)),f);
    }`;function M(k){return new at({uniforms:g,vertexShader:E,fragmentShader:A+k,side:pt})}function w(k){let me=M(sd);return me.defines={[k]:1},me}let v=w("HIDE"),y=w("IVORY"),P=w("GULLET"),b=v,C=M("void main(){gl_FragColor=vec4(mist(C),1.);}"),D={};function L(k=i,me=b){let ge=[],Fe=[],Be=[];function Se(de,ye,De,Ue){let Pe=ge.length/3,Le=D[De]||(D[De]=[parseInt(De.slice(0,2),16)/255,parseInt(De.slice(2,4),16)/255,parseInt(De.slice(4,6),16)/255]);for(let Ne=0;Ne<=ye;Ne++)for(let Oe=0;Oe<=de;Oe++){let ke=Ue(Oe/de,Ne/ye,Oe,Ne),Xe=ke[3]??1;if(ge.push(ke[0],ke[1],ke[2]),Be.push(Le[0]*Xe,Le[1]*Xe,Le[2]*Xe),Oe&&Ne){let Je=Pe+Ne*(de+1)+Oe;Fe.push(Je-de-2,Je-de-1,Je,Je-de-2,Je,Je-1)}}}function W(de,ye,De,Ue=16,Pe=0){Se(Ue,Math.max(5,Math.floor(Ue*.61)),De,(Le,Ne)=>{let Oe=Le*h,ke=(Ne-.5)*3.1398,Xe=ye[0]*s(ke)*s(Oe),Je=ye[1]*s(ke)*n(Oe);return[de[0]+Xe*s(Pe)-Je*n(Pe),de[1]+Je*s(Pe)+Xe*n(Pe),de[2]+ye[2]*n(ke)]})}function ne(de,ye,De,Ue=9,Pe=0){let Le,Ne,Oe=new e(0,0,1),ke=de.map(Xe=>new e(...Xe));Se(Ue,de.length-1,De,(Xe,Je,st,ut)=>{if(st===0){let Ve=ke[c(ut+1,ke.length-1)].clone().sub(ke[l(0,ut-1)]).normalize();a(Oe.dot(Ve))>.985&&Oe.set(0,1,0),Le=new e().crossVectors(Oe,Ve).normalize(),Ne=new e().crossVectors(Ve,Le).normalize(),Oe=Ne}let et=ke[ut],it=typeof ye=="number"?ye:ye[ut],rt=Xe*h,G=s(rt)*it,Ce=n(rt)*it*(1+Pe*s(5*rt));return[et.x+G*Le.x+Ce*Ne.x,et.y+G*Le.y+Ce*Ne.y,et.z+G*Le.z+Ce*Ne.z,1+Pe*n(rt*7)]})}function Ae(de,ye,De,Ue,Pe=6){ne([de,ye],De,Ue,Pe)}function ve(de){if(!ge.length)return;let ye=new gt;ye.setAttribute("position",new Ke(ge,3)),ye.setAttribute("tint",new Ke(Be,3)),ye.setIndex(Fe),ye.computeVertexNormals(),ye.computeBoundingSphere();let De=new ct(ye,me);return De.name=de,k.add(De),ge.length=Fe.length=Be.length=0,De}return{grid:Se,oval:W,tube:ne,beam:Ae,finish:ve}}let U=k=>k[Math.floor(k.length*u())];cd({scene:i,U:g,batch:L,shader:M,unlit:C});let V=new Ht,R=new Ht,z=new Ht,B=new Ht;R.name="Kera \u2022 airborne wyvern",i.add(V),V.add(R),R.add(z),z.add(B);let Z=L(z,v),se=L(B,v),he=M(od);he.vertexShader=`
    uniform float jawAngle;
    varying vec3 P,N,C,obj;
    void main(){
      float lower=position.y*sin(jawAngle)-.2;
      vec3 p=vec3(position.xy,(-.49+lower)*.5+(.56+(-.49-lower)*.5)*position.z);
      vec4 wp=modelMatrix*vec4(p,1.);
      P=wp.xyz;obj=p;N=normal;C=position;
      gl_Position=projectionMatrix*viewMatrix*wp;
    }`;let fe=M(rd);fe.vertexShader=`
    attribute vec3 tint;
    attribute float lidArc;
    uniform float blink;
    varying vec3 P,N,C,obj;
    vec3 roll(vec3 p,vec3 front,vec2 a){
      vec2 q=vec2(dot(p,front),p.z);
      vec2 delta=mat2(a.x-1.,a.y,-a.y,a.x-1.)*q;
      return p+front*delta.x+vec3(0.,0.,delta.y);
    }
    void main(){
      float d=sign(position.x);
      vec3 center=vec3(d*3.94,5.88,2.24),front=vec3(d*.73793,.67488,0.);
      vec2 a=vec2(cos(lidArc*blink),sin(lidArc*blink));
      obj=center+roll(position-center,front,a);
      N=mat3(modelMatrix)*roll(normal,front,a);
      C=tint;P=(modelMatrix*vec4(obj,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`;let _e=L(z,fe),Ie=L(z,he),Y=L(z,y),ie=L(B,y),pe=L(z,P),we=L(B,P),be=["443c46","50454a","383946","38303b","543e36","4d3937","3b3033"],$="986d4c";function ue(k,me,ge,Fe,Be=!0,Se=15){let W=new _r(me.map(Le=>new e(...Le)));if(!Be){let Le=W.getPoints(Se).map(Ne=>Ne.toArray());k.tube(Le,Le.map((Ne,Oe)=>ge*o(1-Oe/Se,.78)+.008),Fe,10,.034);return}let ne=k===Z?Y:k,Ae=ge>.9?68:ge>.5?38:24,ve=ge>.9?24:16,{normals:de,binormals:ye}=W.computeFrenetFrames(Ae,!1),De=W.getSpacedPoints(Ae),Ue=f(0,t),Pe=f(6,11);ne.grid(ve,Ae,Fe,(Le,Ne,Oe,ke)=>{let Xe=Le*h+.51*Ne,Je=s(Xe*6+Ne*.4),st=o(.5+.5*s(Ne*Pe*h+.47*Je+.21*n(Xe*3)),3)*(1-Ne),ut=ge*o(1-Ne,.74)*(1+.093*st+.038*Je+.049*n(Xe*3+Ue))+.006,et=De[ke].clone().addScaledVector(de[ke],ut*s(Xe)).addScaledVector(ye[ke],ut*n(Xe)),it=(.52+.53*p(.05,.48,Ne)-.32*p(.69,.97,Ne))*(.93+.12*Je-.29*st+.043*n(Xe*13+Ne*6));return[et.x,et.y,et.z,it]})}function X(k,me,ge,Fe=40){k.grid(Fe,me.length-1,ge,(Be,Se,W,ne)=>{let[Ae,ve,de,ye]=me[ne],De=Be*h,Ue=s(De),Pe=n(De);return[Math.sign(Ue)*o(a(Ue),.8)*ve,Ae,de+Math.sign(Pe)*o(a(Pe),.83)*ye,.9+.08*s(7*De)]})}X(Z,[[-5,.06,1,.1],[-4,2.86,1,2.67],[-2.1,4.12,.88,3.84],[.2,4.53,.75,4.04],[2.5,4.31,.99,3.61],[4.7,3.91,1.33,2.85],[6.3,3.04,1.36,2.2],[8,2.55,1.12,1.57],[10.2,2.38,1.02,1.43],[11.9,2.6,1.15,1.56],[13.2,2.52,1.02,1.34],[13.96,1.97,.76,1.12],[14.37,.09,.48,.09]],"483c40"),X(se,[[-1,.1,-.94,.24],[.2,3.66,-1,1.95],[2.6,3.6,-1.48,1.68],[4.8,3.16,-1.68,1.45],[7.1,2.32,-1.75,1.01],[10.8,1.98,-1.55,.84],[12.5,2.14,-1.31,.57],[13.8,1.36,-1.22,.53],[14,.01,-1.1,.04]],"634231"),pe.grid(32,64,"692128",(k,me)=>{let ge=2*k-1,Fe=ge*ge,Be=5.47+me*8.42,Se=.087*s((me+.11*Fe)*78)*(1-Fe)*n(t*me);return[(2.61-.69*me-.31*n(me*t))*ge,Be,-.64+.48*Fe+.23*me+Se,.7+.21*s(2*me+Se)+.12*n(me*96)]}),we.grid(36,37,"70252c",(k,me)=>{let ge=2*k-1;return[(2.55-.72*me-.26*n(t*me))*(1-.31*p(.88,1,me))*ge,4.78+8.96*me,-.48-.13*ge*ge+.042*n(me*47)*(1-ge*ge),.88-.13*ge*ge+.08*n(me*29)]}),we.grid(36,44,"8b2f32",(k,me)=>{let ge=2*k-1;return[(1.66-.54*me)*o(l(0,1-me**6),.45)*ge,4.82+8.59*me-.059*s(t*ge*2)*me**5,-.1-.46*ge*ge-.11*Math.exp(-46*ge*ge)+.085*n(t*me*2)-.41*me**7+.017*s(62*me+5*ge*ge),.67+.25*n(me*2.91)+.04*a(ge)-.17*Math.exp(-100*ge*ge)]}),Ie.grid(64,32,"612128",(k,me)=>{let ge=k*h,Fe=o(me,.76)*(1+.033*s(9*ge+me)+.021*s(48*me));return[2.22*Fe*s(ge),6.42+2.73*me-.44*s(ge)**2*me,Fe*n(ge)]});function O(k,me,ge,Fe,Be,Se,W=-1){let ne=f(-.054,.054)-.1*Math.sign(me),Ae=f(.19,.36);k.grid(14,10,U(["d4bb91","ccac80","d3b08d","c3a77e"]),(ve,de)=>{let ye=ve*h,De=Be*o(1-de,.69)*(1+.042*s(5*ye+de)+.14*n(6*de));return[me+De*s(ye)+ne*de*de,ge+.84*De*n(ye)+.12*n(t*de)-Ae*de*de,Fe+W*Se*de,(.47+.56*p(.045,.43,de))*(.93+.06*s(7*ye+de))]})}for(let k of[-1,1]){let me=k*.83;Z.oval([k*3.12,4.99,2.19],[1.46,1.33,1.08],"201720",28,-me),Z.oval([k*3.8,5.71,2.23],[1.27,.63,.81],"180f13",25,-me),_e.oval([k*3.94,5.88,2.24],[1.03,.586,.573],"ffd465",39,-me);for(let W of[-1,1]){let ne=[],Ae=[];for(let ve=0;ve<=13;ve++){let de=ve/13,ye=n(de*t),De=(de-.5)*2.16;ne.push([k*(4.06+De*.675+.33*ye),5.99-De*.738+.28*ye,2.24+W*(.445*ye)+.14*De]),Ae.push(.06+.067*ye)}Z.tube(ne,Ae,"2f181a",10)}Z.tube([[5.08*k,4.89,3.07],[4.54*k,5.62,2.96],[3.8*k,6.13,2.85],[3.15*k,6.54,2.62],[2.62*k,6.89,2.49]],[.18,.56,.55,.48,.16],"654439",14,.06),Z.tube([[4.76*k,5.22,2.19],[4.33*k,5.99,1.86],[3.87*k,6.27,1.64],[3.29*k,6.45,1.74],[2.76*k,6.68,2.13]],[.14,.24,.25,.28,.13],"724332",12),ue(Z,[[2.67*k,6.29,2.71],[3.78*k,4.03,3.87],[4.48*k,2.04,4.7],[4.56*k,-.58,5.28]],.78,"6b5348"),Z.oval([k*1.53,12.52,2.1],[.96,1.43,.69],"654237",24,-k*.31),Z.oval([k*1.65,13.07,2.49],[.516,.93,.338],"1d1113",21,-k*.36);let ge=[];for(let W=0;W<=25;W++){let ne=W/25*h;ge.push([k*(1.62+.5*s(ne)+.14*n(ne)),13.42+.66*n(ne),2.35-.43*n(ne)+.12*s(ne)])}Z.tube(ge,.143,"674137",10,.035),pe.grid(24,8,"1e0a0d",(W,ne)=>{let Ae=W*h;return[k*(1.62+.51*ne*s(Ae)+.14*ne*n(Ae)),13.42+.67*ne*n(Ae)+.13*(1-ne),2.35-.43*ne*n(Ae)+.12*ne*s(Ae)+.02*(1-ne),.39+ne*.43]});for(let W=0;W<5;W++){let ne=.28+W*.44,Ae=.14*n(W*1.22),ve=14.26-.072*W*W*.34;Z.tube([[k*(ne+.18),ve-.78,1.63+Ae],[k*ne,ve-.19,1.26+Ae],[k*(ne-.09),ve+.01,.71+Ae],[k*(ne-.12),ve+.02,.36+Ae]],[.23,.25,.205,.13],U(be),12,.023)}ue(Z,[[k*1.88,11.67,2.15],[k*2.19,11.1,3.39],[k*2.07,10.31,4.03]],.48,$),ue(Z,[[k*2.78,.2,3.27],[k*4.4,-1.4,5.09],[k*5.48,-4.63,7.38],[k*5.21,-7.35,8.17],[k*4.8,-9.05,9.94]],1.34,"b28c64",!0,32),ue(Z,[[k*3.28,1.45,1.47],[k*5.88,-.22,2.25],[k*8.05,-3.45,3.77],[k*8.38,-5.57,4.28]],1.21,"785442",!0,18);for(let W=0;W<5;W++){let ne=3.37-W*1.2,Ae=.59-W*.49;ue(Z,[[k*3.8,ne,Ae],[k*(5.7+W*.19),ne-1.7,Ae-.21],[k*(7.31-W*.16),ne-3.74,Ae+1.67-W*.61]],.76-W*.04,U(be)),Z.oval([k*3.93,ne+.25,Ae+.03],[1.14,1.71,1.31],U(be),15,-k*.36)}let Fe=[],Be=[];for(let W=0;W<=13;W++){let ne=W/13,Ae=5.56+ne*8.06,ve=k*(2.73-.74*ne-.28*n(ne*t)),de=-.26+.27*ne-.13*n(t*ne),ye=W===2||W===11?f(1.54,1.87):f(.89,1.37);Fe.push([ve,Ae,de+.12]),Be.push([ve*.924,Ae,-.68]),O(Y,ve,Ae,de+.19,ye>1.48?.347:f(.205,.276),ye),W<13&&O(ie,ve*.908,Ae+.27,-.78,f(.152,.225),W===10?1.17:f(.68,.99),1)}pe.tube(Fe,.283,"7e3833",12,.067),we.tube(Be,.245,"6d3030",11,.063),we.oval(Be.at(-1),[.258,.23,.26],"6d3030",14),Z.tube(Fe.map(([W,ne,Ae])=>[W+k*.17,ne,Ae+.27]),.321,"4f3837",14,.074);let Se=Be.map(([W,ne,Ae])=>[W+k*.14,ne,Ae-.34]);se.tube(Se,.32,"563737",14,.054),se.oval(Se.at(-1),[.325,.29,.32],"563737",15);for(let W=0;W<10;W++){let ne=3.3+W*.97;ue(se,[[k*(3.16-.139*W),ne,-1.46],[k*(3.53-.12*W),ne-.26,-2.31],[k*(3.68-.13*W),ne-.88,-2.72]],.34,U(be),!1,6)}for(let W=0;W<9;W++)for(let ne=0;ne<3;ne++){let Ae=5.97+W*.85+.33*(ne%2),ve=2.43+.58*(1-p(6,8.68,Ae))+.04*s(2*Ae),de=.56+ne*.54+.08*n(W*1.5),ye=f(.25,.43),De=f(.4,.54),Ue=f(.66,.93);Z.grid(12,7,U(be),(Pe,Le)=>{let Ne=Pe*h,Oe=o(n(t*Le),.67)*(.71+.54*Le);return[k*(ve+ye*s(Ne)*Oe+.14*Le-.17*a(ne-1)),Ae+Ue*(2*Le-1),de+De*Oe*n(Ne)+.24*(1-Le),.54+.5*Le+.13*s(Ne)]})}for(let W=0;W<4;W++)for(let ne=0;ne<5;ne++)Z.oval([k*(.59+ne*.63),W*1.03+.43*(ne%2),4.59-.13*ne-.13*W],[.61,.85,.44],U(be),12)}for(let k=0;k<8;k++){let me=2.7+k*1.13,ge=4.33-k*.32;ue(Z,[[0,me,ge-.49],[0,me-.3,ge+.6],[0,me-.91,ge+f(.92,1.54)]],.56,"946441",!0,8)}let H=w("GULLET");H.vertexShader="uniform float jawAngle;attribute float hinge;"+E.replace("vec4 wp=modelMatrix*vec4(position,1.);","float a=jawAngle*hinge;vec3 flesh=position;flesh.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*position.yz;vec4 wp=modelMatrix*vec4(flesh,1.);");let j=L(z,H),Q=[];for(let k of[-1,1])j.grid(16,19,"662934",(me,ge)=>{let Fe=Math.sin(me*40+ge*1.7),Be=n(t*ge);return Q.push(ge),[k*(2.92-.61*me+.21*(1-ge)-.44*Be+.057*Fe*Be),4.18+3.89*me-1.16*Be*me*me,-.27-.5*ge+.058*Fe*Be,.42+.46*me+.12*Fe]});j.finish("Kera \u2022 folds at the jaw hinge").geometry.setAttribute("hinge",new Ke(Q,1));let ee=[];for(let k=0;k<7;k++){let me=(k-3)*.498,ge=14.05-.13*me*me;ee.push([me,ge,.19-.042*me*me]),O(Y,me,ge,.19,.225+f(-.022,.02),k===0||k===6?1.41:f(.8,1.07)),k<6&&O(ie,me+.24,ge-.35,-.96,.16,f(.64,.97),1)}pe.tube(ee,.247,"673335",12,.067),we.tube(ee.map(([k,me])=>[k*1.095,me-.33,-.762]),.237,"6d3030",13,.06),se.tube(ee.map(([k,me])=>[k*1.178,me-.17,-1.115]),.298,"563737",14,.046),Z.tube(ee.map(([k,me,ge])=>[k,me+.015,ge+.205]),.22,"4a3030",13,.046),Z.finish("Kera \u2022 crown, horns and plated muzzle"),se.finish("Kera \u2022 hinged jaw");let J=[];for(let k of[-1,1])for(let me of[-1,1])_e.grid(26,9,"492c2a",(ge,Fe)=>{let Be=n((ge-.5)*t),Se=s((ge-.5)*t),W=me>0,ne=.21*Be+me*(.87-.22*Be*Be),Ae=.21*Be-.14-.035*me,ve=ne*(1-Fe)+1.76*me*Fe,de=.038*Math.exp(-((Fe-.1)**2)*86),ye=Se*((W?.612:.605)+de),De=ye*s(ve),Ue=Be*1.08;return J.push((Ae-ne)*(1-Fe)),[k*(3.94+.67488*Ue+.73793*De),5.88-.73793*Ue+.67488*De,2.24+ye*n(ve),.67+.29*n(t*Fe)+de*8+.064*s(Fe*29+Be*2)]});let ae=_e.finish("Kera \u2022 watchful irises"),te=new Float32Array(ae.geometry.attributes.position.count);te.set(J,te.length-J.length),ae.geometry.setAttribute("lidArc",new Tt(te,1)),Ie.finish("Furnace"),Y.finish("Kera \u2022 ridged horn and recurved fangs"),ie.finish("Kera \u2022 lower fangs"),pe.finish("Kera \u2022 palatal folds"),we.finish("Kera \u2022 tongue and gums");let I=nd({root:R,head:z,batch:L,surface:w,scaleMat:v,horn:ue,choose:U,scaleColors:be});function T(k,me){let ge=new gt,Fe=[],Be=[];for(let ne=0;ne<me;ne++)Fe.push(f(-23,23),f(-48,326),f(-6,31)),Be.push(u(),u(),u());ge.setAttribute("position",new Ke(Fe,3)),ge.setAttribute("seed",new Ke(Be,3));let Se=new at({uniforms:g,transparent:!0,depthWrite:!1,blending:hn,vertexShader:`
      attribute vec3 seed; uniform float time,blast; varying vec3 flame;
      void main(){
        vec3 p=position;float r;
          p.z=-6.+mod(p.z+6.+time*(1.+seed.x*2.3),37.);
          p.x+=sin(time*1.65+seed.z*50.)*.59;
          p.y+=.24*cos(time+seed.y*90.);
          r=.019+seed.y*seed.y*.12;
          flame=vec3(1.,.27+.57*seed.z,.068)*(.69+.31*sin(7.*time+seed.y*40.));
        vec4 q=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*q;
        gl_PointSize=clamp(r*950./max(.1,-q.z),1.,270.);
      }`,fragmentShader:"varying vec3 flame;void main(){vec2 a=gl_PointCoord-.5;float b=max(0.,1.-4.*dot(a,a));gl_FragColor=vec4(flame,pow(b,3.));}"}),W=new Zn(ge,Se);return W.frustumCulled=!1,k.add(W),W}let q=id({scene:V,U:g});T(i,4850);let re=new at({transparent:!0,depthWrite:!1,blending:hn,side:pt,uniforms:{blink:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz)),0.,0.));}",fragmentShader:"uniform float blink;varying vec2 q;void main(){float a=clamp(1.-4.*dot(q,q),0.,1.);gl_FragColor=vec4(1.,.30,.035,.19*pow(a,4.)*(1.-blink));}"}),Me=new Wt(1,1);function F(k,me,ge,Fe,Be){let Se=new ct(Me,re);return Se.position.set(me,ge,Fe),Se.scale.set(Be,Be,1),k.add(Se),Se}let K=F(z,0,14.9,-1.59,12),le=re.clone();le.uniforms.blink=g.blink;for(let k of[-1,1])F(z,k*4.38,6.38,2.18,2.52).material=le;let Re=Kf({scene:V,root:R,U:g}),xe=Uf({root:R,head:z,jaw:B,body:I,U:g,firelight:K,updateFire:q}),ce=new nn;ce.setAttribute("position",new Ke([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),ce.setIndex([0,1,2,0,2,3]);let Ee=[];for(let k=0;k<4500;k++){let me=Vc(u()).pos;Ee.push(me[0]+f(-9.7,9.7),me[1]+f(-3,3),me[2]+f(-7,7),u())}ce.setAttribute("seed",new kt(new Float32Array(Ee),4)),ce.instanceCount=Ee.length/4;let We=new at({uniforms:g,side:pt,transparent:!0,depthWrite:!1,blending:hn,forceSinglePass:!0,vertexShader:`
    uniform vec3 airflow;uniform float time,rush;
    attribute vec4 seed;varying vec2 q;varying float heat;
    void main(){
      float h=time*(.62+2.8*seed.w)+seed.y;
      vec3 p=seed.xyz+vec3(.31*sin(h*1.6),.13*cos(h*.49),1.8*sin(h*.57));
      vec4 v=viewMatrix*vec4(p,1.);
      float depth=-v.z;
      vec3 travel=mat3(viewMatrix)*(airflow-vec3(.5*cos(h),0.,1.2+seed.w*2.))*.0192;
      vec2 direction=travel.xy+travel.z*v.xy/max(depth,.2);
      vec2 side=normalize(vec2(-direction.y,direction.x)+vec2(.00001));
      q=position.xy;
      float width=(.0035+.013*seed.w)*smoothstep(.34,2.,depth);
      heat=smoothstep(.4,2.4,depth)*(1.-smoothstep(7.,19.,depth))*(.14+.86*seed.w)*rush*(.62+.32*sin(h*2.9));
      v.xyz+=travel*q.y;v.xy+=side*q.x*width;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`varying vec2 q;varying float heat;
    void main(){
      gl_FragColor=vec4(1.,.52,.146,heat*(1.-abs(q.x))*(1.-q.y*q.y));
    }`}),Ze=new ct(ce,We);i.add(Ze),Ze.frustumCulled=!1;let qe=new e,ot=new e,Te=-100;function je(k=i){V.parent!==k&&k.add(V),g.outside.value=k===i?0:1}function $e(k,me,ge,Fe,Be,Se){return je(k),g.skyDay.value=Be,g.skyExposure.value=Math.sqrt(Se/.86),g.sunset.value=Fe.signals.sunset||0,g.skyShade.value=Fe.signals.shade||0,g.dragonSun.value.lerpVectors(m,x,g.sunset.value).normalize(),xe.animate(me,1,ge,!1,Fe)}let nt=(k,me,ge,Fe)=>{je(),g.sunset.value=g.skyShade.value=0,g.dragonSun.value.copy(m);let Be=xe.animate(k,me,ge,Fe==="free"),Se=k-Te;return ge&&(Se>0&&Se<.14&&ge.position.distanceTo(qe)<5?(ot.subVectors(ge.position,qe).multiplyScalar(1/Se),g.airflow.value.lerp(ot,1-Math.exp(-Se*14))):(Se!==0||ge.position.distanceTo(qe)>2)&&g.airflow.value.setScalar(0),qe.copy(ge.position)),Te=k,g.rush.value=p(10,20,g.airflow.value.length())*(.19+.89*Be.dive+.37*Be.fire),Ze.visible=g.rush.value>.001,Be};nt(0,0);let Ye=Array.from({length:Zi*30+1},(k,me)=>{let ge=new e(...Vc(me/(Zi*30)).pos),Fe=c(1.85+a(ge.y-81)*.25,2.15+a(ge.y-175)*.25,2.1+a(ge.y-260)*.25),Be=c(5.2,Fe,1.35+.2*a(ge.y-18),ge.y<7?2.6:6,ge.y>=33&&ge.y<50?3.25:6,Math.max(1.2,ge.z+1.57));return{v:ge,r:Be}});function He(k){let me=1/0,ge;for(let Fe of Ye){let Be=k.distanceTo(Fe.v)-Fe.r;if(Be<=0)return k;Be<me&&(me=Be,ge=Fe)}return k.sub(ge.v).setLength(ge.r).add(ge.v)}return{scene:i,update:nt,shadow:Re,outside:$e,moveActor:je,state:xe.state,duration:Zi,path:Vc,constrain:He}}var Ji=(...i)=>new oe(...i),hd=Ji(0,0,1),v3=Ji(0,0,1),Ch=(i,e,t)=>new St().setFromRotationMatrix(new Mt().lookAt(i,e,hd)).multiply(new St().setFromAxisAngle(v3,t)),Ph=lt.clamp,Do=42,Dr=lt.degToRad(-10.5);function Xc(i,e,t=1){let n=Ji(0,0,-1).applyQuaternion(i.q),s=Math.asin(Ph(n.z,-1,1)),r=n.cross(hd).normalize();i.q.premultiply(new St().setFromAxisAngle(r,(e-s)*t))}function x3(i,e){let{smoothstep:t,degToRad:n}=lt;for(let s=0;s<e;s++){let r=i[s],o=r.u;if(r.area==="castle"&&s<92)r.p.z+=12.4*(1-t(s,0,91)),Xc(r,Dr+.029*t(s,58,108)+.01*Math.sin(s*.056));else if(r.area==="castle"||r.area==="library"){let a=Math.asin(Ph(Ji(0,0,-1).applyQuaternion(r.q).z,-1,1)),l=n(r.area==="castle"?-8.2:-9.2),c=n(2.45);Xc(r,l-c*Math.log1p(Math.exp((l-a)/c)),t(s,92,116))}else r.area==="forest"&&Xc(r,Dr+.018*Math.sin(o*14),.93)}}function ud(i){let e={library:jf(),forest:$f(),dragon:ld()},t=[],n=[],s=[];function r(u,f){n.push({name:u,i:f})}function o(){let u=lt.smoothstep;for(let f=0;f<282;f++){if(f<92){t.push({p:i[f].p.clone(),q:i[f].q.clone(),area:"castle",u:f/527});continue}let p=Ph((f-100)/181,0,1),g=f-72*(p-Math.sin(2*Math.PI*p)/(2*Math.PI)),m=Math.floor(g),x=i[m],_=i[m+1],S=u(g,92,116),E=x.p.clone().lerp(_.p,g-m),A=x.q.clone().slerp(_.q,g-m),M=E.y,w=(b,C)=>Math.exp(-(((M-b)/C)**2));E.x+=(-1.95*w(16.5,7.2)+1.29*w(30.7,7.15))*S,E.z+=(.72*w(8,5)-1.35*w(19.4,6.25)+.46*w(33.2,7.1))*S;let v=-.325*w(11.3,5.65)+.426*w(27.2,6.88)-.24*w(39.7,6.24),y=-.09-.113*w(12.6,4.9)+.06*w(21,4)-.141*w(35.5,6.13),P=.059*w(8,6)-.116*w(20.6,6.5)+.114*w(34,5.8)-.041*w(44.5,4);S<1&&Xc({q:A},Dr+.029*u(g,58,108)+.01*Math.sin(g*.056)),A.slerp(Ch(E,E.clone().add(Ji(Math.sin(v),Math.cos(v),Math.tan(y))),P),S),t.push({p:E,q:A,area:"castle",u:g/527})}}function a(u,f,p,g){s.push(t.length);let m=e[u],x=Math.round(m.duration*24);r(f,t.length+Math.round((x-1)*p));let _=g?[g].flat():[];for(let S of _)r(S.name,t.length+Math.round((x-1)*S.at));for(let S=0;S<x;S++){let E=S/(x-1),{pos:A,target:M,roll:w=0,glance:v=0}=m.path(E),y=Ji(...A),P=Ch(y,Ji(...M),w),b=_.find(C=>E>=C.from&&E<C.to)?.name||f;t.push({p:y,q:P,area:u,name:b,u:E,glance:v})}}r("\u77F3\u6865\u5165\u53E3",0),r("\u57CE\u5821\u5927\u95E8",84),r("\u70DB\u5149\u793C\u5802",129),o(),a("library","\u60AC\u7A7A\u85CF\u4E66\u5854",.43),a("forest","\u6708\u5F71\u5BC6\u6797",.27,{name:"\u6708\u77F3\u62F1\u95E8",at:.607,from:.568,to:.662});let l=e.dragon.duration;a("dragon","\u7194\u706B\u9F99\u5DE2",4.02/l,[{name:"\u5DE8\u9F99\u8D77\u98DE",at:4.72/l,from:4.4/l,to:5.41/l},{name:"\u5DE8\u9F99\u5410\u606F",at:5.7/l,from:5.41/l,to:8.85/l},{name:"\u9F99\u7FFC\u8FFD\u51FB",at:10.84/l,from:8.85/l,to:15.54/l},{name:"\u70C8\u7130\u4FEF\u51B2",at:17.51/l,from:15.54/l,to:1.01}]),s.push(t.length);let c=t.length;for(let[u,,f]of Ah)r(u,c+Math.round(f*24));for(let u=0;u<=Li*24;u++){let f=u/24,{p,target:g,roll:m,glance:x,name:_}=Of(f);t.push({p,q:Ch(p,g,m),area:"castle",u:1,name:_,outdoor:f,glance:x})}x3(t,c);let h=(u,f)=>{let p=1/0,g=0;for(let m=0;m<t.length;m++)if(t[m].area===f){let x=u.distanceToSquared(t[m].p);x<p&&(p=x,g=m)}return g},d=new Map;for(let u of s){let f=t[u],p=t[u+1],g=Ji().subVectors(p.p,f.p).multiplyScalar(24),m=f.q.clone().invert().multiply(p.q);m.w<0&&m.set(-m.x,-m.y,-m.z,-m.w);let x=Ji(m.x,m.y,m.z).normalize(),_=48*Math.atan2(Math.hypot(m.x,m.y,m.z),m.w),S={library:.72,forest:.99,dragon:.82,castle:.325}[f.area],E=new St,A={i:u,start:f,speed:g.length(),pose(M,w){let v=S*Math.tanh((M-u)/(24*S));w.position.copy(f.p).addScaledVector(g,v),w.quaternion.copy(f.q).multiply(E.setFromAxisAngle(x,_*v))}};for(let M=u-Do;M<u;M++)d.set(M,A)}return{worlds:e,frames:t,stops:n,portals:d,nearest:h,dive:c,crossings:s}}function fd(i,e,t,n,s){if(e.area==="castle")return s(t,n);let r=i.worlds[e.area];if(t.add(n),r.constrain)return r.constrain(t);let o=i.frames[i.nearest(t,e.area)].p;t.distanceTo(o)>4&&t.sub(o).setLength(4).add(o)}function dd(i){let e=new $t(1,1,{depthTexture:new Gn(1,1,Rn),samples:Math.min(4,i.capabilities.maxSamples),minFilter:Et,magFilter:Et}),t={colorMap:{value:e.texture},depthMap:{value:e.depthTexture},texel:{value:new tt},frustum:{value:new tt},focal:{value:new tt},archive:{value:0},weight:{value:0}},n=new vn,s=new On(-1,1,1,-1,0,2),r=new at({uniforms:t,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    uniform sampler2D colorMap,depthMap;
    uniform vec2 texel,frustum,focal;
    uniform float archive,weight;
    varying vec2 st;
    float depth(vec2 uv){
      float z=texture2D(depthMap,uv).r;
      return frustum.x/(frustum.y-z);
    }
    vec3 point(vec2 uv){
      float d=depth(uv);
      return vec3((2.*uv-1.)*focal,-1.)*d;
    }
    vec3 slope(vec3 P,vec2 axis){
      vec3 a=point(st+axis)-P,b=P-point(st-axis);
      return abs(a.z)<abs(b.z)?a:b;
    }
    vec3 display(vec3 c){
      if(archive>.5)return max(1.055*pow(max(c,vec3(0.)),vec3(.41667))-.055,vec3(0.));
      return c;
    }
    void main(){
      vec3 raw=display(texture2D(colorMap,st).rgb);
      vec3 P=point(st);
      vec3 N=normalize(cross(slope(P,vec2(texel.x,0.)),slope(P,vec2(0.,texel.y))));
      float phi=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      vec2 unit=vec2(cos(phi),sin(phi));
      float scale=clamp(.34/(-P.z*focal.y),.005,.084);
      vec2 span=vec2(texel.x/texel.y,1.)*scale;
      float shade=0.;
      vec3 scatter=vec3(0.);
      for(int i=0;i<16;i++){
        float k=(float(i)+1.)/16.;
        vec2 offset=unit*span*(.074+.926*k*k);
        vec3 D=point(st+offset)-P;
        float d2=max(.000001,dot(D,D));
        float dark=max(0.,dot(N,D)*inversesqrt(d2)-.115);
        shade+=dark*(1.-smoothstep(.03,1.17,d2));
        vec3 light=texture2D(colorMap,st+offset*.52).rgb;
        scatter+=light*smoothstep(.57,.98,light.r)*(1.-.48*k);
        unit=mat2(-.73737,.67549,-.67549,-.73737)*unit;
      }
      float edge=dot(st-.5,st-.5);
      vec3 lum=vec3(.299,.587,.114);
      float occlusion=clamp(shade*.11,0.,.61)*(1.-smoothstep(29.,48.,-P.z));
      float glow=dot(raw,lum);
      vec3 c=raw*(1.-occlusion*(1.-smoothstep(.65,.92,glow)));
      c+=scatter*mix(.018,.029,archive)*vec3(1.,.79,.6);
      c=mix(c,c*vec3(.94,.996,1.085),.55*(1.-smoothstep(.1,.37,glow)));
      c*=1.045-.39*edge;
      gl_FragColor=vec4(mix(raw,c,weight),1.);
    }`});return n.add(new ct(new Wt(2,2),r)),(o,a,l=!1)=>{let c=a.position,h=lt.smoothstep,d=l?1:(1-h(Math.abs(c.x),9,12))*(1-h(c.z,12,18))*(1-h(Math.abs(c.y-29),25,32));if(d===0){i.render(o,a);return}let{width:u,height:f}=i.domElement;e.setSize(u,f),t.texel.value.set(1/u,1/f);let p=a.projectionMatrix.elements;t.focal.value.set(1/p[0],1/p[5]);let g=a.far/(a.far-a.near);t.frustum.value.set(g*a.near,g),t.archive.value=l?1:0,t.weight.value=d,i.setRenderTarget(e),i.clear(),i.render(o,a),i.setRenderTarget(null),i.render(n,s)}}var Lr=`
uniform vec3 eyePoint,wakeVelocity;
vec3 candleLean(vec3 wick){
  float speed=length(wakeVelocity);
  vec3 dp=wick-eyePoint;
  if(speed<.12||dot(dp,dp)>324.)return vec3(0.);
  vec3 dir=wakeVelocity/max(.12,speed);
  float ahead=dot(dir,dp);
  vec3 side=dp-dir*ahead;
  float beam=1.-smoothstep(1.15,5.85,length(side));
  float peak=(1.-smoothstep(1.,5.8,ahead))*smoothstep(-3.9,.03,ahead);
  float age=max(0.,-ahead)/max(3.6,speed);
  float eddy=sin(age*8.)*(1.-smoothstep(.0,1.09,age));
  vec2 fan=side.xy/max(.74,length(side.xy));
  float force=beam*smoothstep(.12,6.7,speed)*(1.-smoothstep(11.,17.,-ahead));
  vec2 push=force*(fan*(.79*peak-.37*eddy)+dir.xy*(.44*peak+.27*eddy));
  push*=min(1.,.89/max(.01,length(push)));
  return vec3(push,-.55*dot(push,push));
}
vec3 flameOffset(vec3 lean,float z,float height){
  return lean*z*(.28+.72*clamp(z/height,0.,1.));
}`,y3=`
attribute vec4 finish;
varying vec4 f;
varying vec3 p,n,local;
void main(){
  f=finish;
  local=position;
  vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
  mat3 basis=mat3(modelMatrix*instanceMatrix);
  n=normalize(basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]))));
  p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,_3=`
varying vec4 f;
varying vec3 p,n,local;
uniform sampler2D grain;
uniform float time,day,exposure;
${Lr}
const vec3 amber=vec3(1.,.66,.35);
float line(float x,float extent){
  float fw=max(.0002,.66*fwidth(x));
  return 1.-smoothstep(extent-fw,extent+fw,abs(x));
}
void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p);
  float kind=f.w;
  vec3 albedo=f.rgb;
  float centre=sign(p.x)*(abs(p.x)<5.9?3.93:7.94);
  float u=p.x-centre;
  float by=5.68+2.666667*clamp(floor((p.y-5.68)/2.666667+.5),0.,17.);
  vec3 ray=vec3(-u,by-p.y,1.93+.11*sin(by*3.12+centre)-p.z);
  ray+=flameOffset(candleLean(p+ray),.061,.126);
  vec3 L=normalize(ray);
  float power=(1.+.048*sin(by+time*5.1+centre))/(.62+dot(ray,ray));
  float lambert=max(dot(N,L),0.);
  float up=max(0.,N.z);
  vec3 R=reflect(-V,N);
  float rim=pow(1.-clamp(dot(V,N),0.,1.),3.);
  vec3 noise=texture2D(grain,p.xy*.97+p.z*vec2(.061,.92)).rgb;
  float window=.5+.5*cos((p.y+.7*p.x)*.966);
  vec3 light=vec3(.24,.21,.21)+vec3(.38,.39,.44)*(.75+.25*day)*(.40+.60*window)*(.26+.74*up);
  light+=amber*power*(.19+.98*lambert);
  float height=smoothstep(.09,1.07,p.z);
  float shade=.51+.49*height;
  vec3 shine=vec3(0.);
  if(kind<.5){
    // Long sawn grain, growth rings, inset joints and a burnished upper arris.
    vec2 st=vec2(p.x+p.z*.93,p.y+p.z*.07);
    float grainA=texture2D(grain,st*vec2(.92,.075)).r;
    float grainB=texture2D(grain,st*vec2(3.6,.16)+grainA*.08).r;
    float band=sin(st.x*114.+grainA*16.+grainB*2.);
    albedo*=.57+.36*grainA+.44*grainB+.055*band;
    float top=step(.992,p.z)*step(abs(u),.76);
    float joint=abs(fract(u/.38+.5)-.5);
    albedo*=1.-.33*line(joint,.014)*top;
    float edge=abs(local.x);
    albedo*=1.+.19*smoothstep(.477,.50,edge)*up;
    shine=vec3(.103,.064,.038)*up*(.15+rim)*(.5+window);
    shade*=.64+.36*smoothstep(.77,1.018,p.z)+.24*smoothstep(.565,.612,p.z)*(1.-smoothstep(.613,.635,p.z));
  }else if(kind<1.5){
    // Two rows of gold thread, braided diamond border and a jacquard field.
    float s=abs(u),t=p.y-p.z;
    float motif=abs(fract(t*3.9)-.5)*.135;
    float braid=line(abs(s-.178)+motif-.038,.004);
    float diamonds=line(abs(fract(t*2.28)-.5)*.24+s-.102,.0055);
    vec2 cell=vec2(u,(fract(t*2.28)-.5)*.37);
    float petal=.032+.011*cos(6.*atan(cell.y,cell.x));
    float star=line(length(cell)-petal,.005)*.62;
    float border=max(star,max(max(line(s-.212,.006),line(s-.144,.003)),max(.85*braid,.32*diamonds)));
    albedo=mix(albedo,vec3(.79,.56,.279),border)*(.72+.49*noise.r);
    shine=vec3(.15,.093,.044)*rim*border;
  }else if(kind<3.5){
    // A tarnished alloy reflects the dark walls between narrow bands of light.
    float brass=step(2.5,kind);
    float patina=clamp(.66+.46*noise.x+.11*noise.y,0.,1.);
    vec3 tint=albedo*patina;
    float sill=smoothstep(-.31,.23,R.z)*(1.-smoothstep(.44,.91,R.z));
    float bay=.5+.5*sin(12.*atan(R.x,R.y)+p.y*.73);
    float panes=pow(bay,4.)*sill;
    float catchLight=max(dot(N,normalize(L+V)),0.);
    float high=pow(catchLight,43.)+.73*pow(catchLight,123.);
    float strip=pow(max(0.,dot(R,normalize(vec3(-sign(p.x)*.87,.14,.44)))),32.);
    vec3 env=vec3(.13,.115,.108)+vec3(.18,.195,.219)*up+vec3(.36,.31,.267)*rim;
    env+=vec3(.63,.62,.63)*panes+vec3(.47,.43,.39)*strip;
    if(kind>2.1&&kind<2.9){
      float etch=max(line(local.z-.217,.003),line(local.z-.208,.0014));
      tint=mix(tint,vec3(.97,.71,.32),etch);
      env+=vec3(.38,.28,.19)*etch+.13*vec3(1.,.68,.35)*bay;
    }
    shine=tint*env+amber*power*(high*.79+.07*lambert)*mix(vec3(1.),tint,brass*.41);
    albedo*=.32;
  }else if(kind<4.5){
    // Candle wax grows warmer towards the wick.
    shade*=.87+.14*noise.r;
    shine=vec3(.73,.33,.082)*pow(max(0.,local.z),4.);
  }else if(kind<6.5){
    albedo*=.79+.38*noise.x;
    if(kind>5.5){
      float cut=abs(fract(local.x*1.79+.42*local.y+.53)-.5);
      float score=line(cut,.079)*smoothstep(.45,.85,local.z);
      albedo=mix(albedo,vec3(.97,.754,.452),score*.84);
      albedo*=.74+.26*smoothstep(-.4,.59,local.z);
    }else {
      shine=amber*.33*power*pow(max(dot(N,normalize(L+V)),0.),23.)+vec3(.09,.074,.052)*rim;
    }
  }else if(kind>7.5){
    shine=vec3(.32,.29,.236)*pow(max(0.,R.z),12.)+vec3(.085,.095,.11)*rim;
  }
  vec3 rgb=(albedo*light+shine)*shade;
  gl_FragColor=vec4(clamp(rgb*pow(max(.15,exposure)/.86,.55),0.,1.),1.);
}`,b3=`
uniform float time;
${Lr}
varying vec2 uv0,aura;
varying float flutter,curve;
vec2 projectNear(vec3 point,vec4 centre){
  vec4 p=viewMatrix*vec4(point,1.);
  return p.xy*(centre.z/min(-.01,p.z))-centre.xy;
}
void main(){
  vec3 wick=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
  float phase=instanceMatrix[3].y*4.33+instanceMatrix[3].x*1.29;
  flutter=.53*sin(8.8*time+phase)+.47*sin(5.21*time-phase);
  float height=.126+.011*flutter;
  vec3 lean=candleLean(wick)+vec3(.08*flutter,.05*sin(phase+6.9*time),0.);
  vec3 mid=wick+vec3(0.,0.,height*.5)+flameOffset(lean,.5*height,height);
  vec4 c=viewMatrix*vec4(mid,1.);
  // Project both ends relative to the moving halo, keeping the foot on
  // the wick even during a bank or at the edge of a wide-angle view.
  vec2 base=projectNear(wick,c);
  vec2 axis=projectNear(wick+height*(vec3(0.,0.,1.)+lean),c)-base;
  float len=length(axis);
  axis=len>.001?axis/len:vec2(0.,1.);
  vec2 side=vec2(axis.y,-axis.x);
  aura=position.xy*.97;
  uv0=vec2(dot(aura-base,side),dot(aura-base,axis)/max(.032,len));
  curve=dot(-base,side);
  c.xyz*=1.-.009/max(.10,-c.z);
  c.xy+=aura;
  gl_Position=projectionMatrix*c;
}`,M3=`
varying vec2 uv0,aura;
varying float flutter,curve;
void main(){
  vec2 st=uv0;
  float l=length(aura);
  float halo=exp(-l*10.6)*.42+exp(-l*32.)*.47;
  float h=clamp(st.y,0.,1.);
  st.x-=4.*h*(1.-h)*curve;
  float a=length(vec2(st.x*(42.+h*36.),(st.y-.5)*2.));
  float aa=clamp(fwidth(a)*.6,.08,1.);
  float wick=1.-smoothstep(.96-aa,1.08+aa,a);
  vec3 c=vec3(1.,.45,.102)*halo*(1.+.088*flutter);
  c+=vec3(1.,.80,.42)*wick+vec3(1.,.92,.67)*max(0.,1.-a*1.33);
  gl_FragColor=vec4(c,1.);
}`;function $i(i,e){let t=[];for(let n=0;n<e.length;n+=2)t.push(new tt(e[n],e[n+1]));return new gi(t,i).rotateX(Math.PI/2)}function pd(i,{grain:e,time:t,day:n,exposure:s,eyePoint:r,wakeVelocity:o}){let a=8924711,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=Y=>Y[Math.floor(l()*Y.length)],h=(Y,ie)=>Y+(ie-Y)*l(),d={grain:e,time:t,day:n,exposure:s,eyePoint:r,wakeVelocity:o},u=new at({uniforms:d,vertexShader:y3,fragmentShader:_3}),f=new at({uniforms:d,transparent:!0,depthWrite:!1,blending:hn,vertexShader:b3,fragmentShader:M3}),p=new at({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=position.xy*2.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){float d=dot(st,st);gl_FragColor=vec4(.028,.009,.005,.73*(1.-smoothstep(.11,1.,d)));}"}),g=[];function m(Y,ie,pe=u){let we=[],be=[];return g.push({name:Y,geo:ie,material:pe,rows:we,colors:be}),($,ue,X,O,H,j=1,Q=1,N=1,ee=0)=>{let J=Math.cos(ee),ae=Math.sin(ee);we.push(J*j,ae*j,0,0,-ae*Q,J*Q,0,0,0,0,N,0,$,ue,X,1),pe===u&&be.push((O>>16)/255,(O>>8&255)/255,(O&255)/255,H)}}let x=m("Joinery and inlays",new Bn),_=m("Orchard fruit and scored rolls",new pn(1,9,5).rotateX(Math.PI/2)),S=m("Chased pewter",$i(16,[.004,0,.125,0,.19,.025,.226,.03,.23,.041,.216,.046,.198,.04,.182,.038,.154,.015,0,.014])),E=m("Stemmed goblets",$i(12,[0,0,.069,0,.066,.009,.028,.016,.013,.034,.011,.083,.023,.103,.058,.118,.085,.17,.088,.23,.093,.239,.086,.243,.078,.23,.076,.176,0,.13])),A=m("Outer pewter",$i(11,[0,0,.151,0,.23,.03,.228,.045,.181,.036,.148,.014,0,.014])),M=m("Outer goblets",$i(8,[0,0,.068,0,.02,.016,.012,.086,.067,.128,.092,.237,.079,.241,0,.156])),w=m("Wine and engraved bands",new Cn(1,1,1,9).rotateX(Math.PI/2).translate(0,0,.5)),v=m("Footed serving dishes",$i(14,[0,0,.109,.002,.113,.018,.065,.032,.053,.068,.138,.085,.206,.139,.237,.18,.241,.198,.22,.195,.18,.157,0,.103])),y=m("Spun brass candle stands",$i(12,[.001,0,.148,0,.155,.016,.142,.036,.092,.041,.052,.083,.045,.109,.072,.135,.075,.166,.043,.187,.03,.31,.056,.325,.048,.353,.127,.378,.131,.403,.119,.413,.08,.394,.057,.398,.054,.447,0,.448])),P=m("Hand dipped tapers",$i(10,[0,0,.041,0,.04,.95,.036,1,.022,.976,0,.97])),b=m("Stoppered glass",$i(11,[0,0,.074,.001,.086,.024,.083,.202,.073,.234,.033,.284,.028,.368,.037,.369,.037,.395,0,.395])),C=m("Turned oak legs",$i(8,[.084,0,.101,.04,.09,.106,.07,.143,.059,.38,.084,.43,.08,.473,.059,.499,.071,.706,.108,.739,.108,.79])),D=m("Contact shadows",new Wt,p),L=m("Candlelight",new Wt,f),U=12813638,V=14003560,R=12235432,z=()=>c([7619370,7881510,6830113,7948334,6436128]),B=()=>c([U,12220480,12421192,13932368]),Z=()=>c([R,12301997,10590348,12433318,12102547]);function se(Y,ie,pe,we,be=1){P(Y,ie,pe,15058843,4,be,be,we),w(Y,ie,pe+we-.007,4400400,7,.005,.005,.033),L(Y,ie,pe+we+.004)}function he(Y,ie,pe){let we=pe?1.31:h(.81,1.08),be=1.033;if(D(Y,ie,1.035,0,0,.54,.54),y(Y,ie,be,B(),3,1,1,we),se(Y,ie,be+.444*we,h(.285,.51)),pe)for(let $ of[-1,1]){let ue=ie+.25*$;x(Y,ie+.125*$,be+.365,U,3,.033,.265,.034),w(Y,ue,be+.352,U,3,.024,.024,.095),w(Y,ue,be+.442,V,3,.079,.079,.022),w(Y,ue,be+.465,U,3,.047,.047,.046),se(Y,ue,be+.51,h(.224,.293),.89)}}function fe(Y,ie,pe){if(D(Y,ie,1.035,0,0,.51,.55),pe===2){b(Y-.051,ie,1.033,2310968,8,1.05,1.05,1.16),w(Y-.051,ie,1.033+.447,U,3,.044,.044,.033),b(Y+.053,ie+.158,1.033,4728874,8,.83,.83,.879),w(Y+.053,ie+.158,1.033+.341,V,3,.033,.033,.022);return}if(v(Y,ie,1.033,pe===1?B():Z(),pe===1?3:2),pe===1)for(let be=0;be<3;be++)_(Y+.024*(be-1),ie+.1*(be-1),1.033+.225+(be===1?.068:0),c([12809781,13535550,11428136]),6,.169,.083,.089,h(-.4,.46));else{let be=[10167838,14382882,9182236,13124896,9605690,7939380],$=l()*6.28;for(let ue=0;ue<7;ue++){let X=$+ue*1.0472,O=ue===6?0:.134,H=Y+O*Math.cos(X),j=ie+O*Math.sin(X),Q=1.033+(ue===6?.3:h(.196,.234)),N=h(.065,.082);_(H,j,Q,c(be),5,N,N*.95,N*1.03),ue%2===0&&_(H+.017,j,Q+N*.97,5726250,7,.043,.015,.009,X)}}}function _e(Y,ie,pe){let we=Y+pe*h(.467,.505),be=ie+h(-.056,.056);D(we,be,1.023,0,0,.619,.602);let $=Math.abs(Y)>6,ue=$?A:S,X=$?M:E;ue(we,be,1.025,Z(),2);let O=Y+pe*h(.323,.37),H=be+pe*h(.308,.4);D(O,H,1.023,0,0,.24,.24);let j=h(.96,1.11),Q=l()<.39;if(X(O,H,1.025,Q?B():Z(),Q?2.75:2.25,1,1,j),w(O,H,1.025+.216*j,5707554,8,.079,.079,.006),l()<.52){let N=h(-.95,1.05);_(we,be,1.105,c([12282416,13007928,14918226]),6,.136,.085,.068,N)}if(x(we-.066*pe,be-.282*pe,1.032,R,2,.177,.032,.014),x(we+.105*pe,be-.282*pe,1.034,4007198,0,.17,.032,.024),x(we+.006*pe,be-.282*pe,1.035,V,3,.035,.041,.025),l()>.42){let N=h(-.13,.13);x(we+.038*pe,be+.31*pe,1.037,11966578,7,.205,.112,.028,N),x(we+.046*pe,be+.31*pe,1.054,14401429,7,.19,.083,.011,N),x(we+.011*pe,be+.31*pe,1.06,10185019,3,.028,.102,.015,N)}}let Ie=[7484968,2117700,8068138,2703447];for(let[Y,ie]of[-7.94,-3.93,3.93,7.94].entries()){let pe=Ie[Y];for(let we=0;we<6;we++){let be=9+8*we;x(ie,be,.918,z(),0,1.51,7.979,.133);for(let $ of[-.57,-.19,.19,.57])x(ie+$,be,1.001,z(),0,.378,7.973,.04);x(ie,be,1.027,pe,1,.468,7.98,.011);for(let $ of[-1,1]){let ue=ie+1.19*$;x(ie+$*.741,be,.962,10248763,0,.054,7.974,.049),x(ie+$*.73,be,.86,4793623,0,.052,7.977,.042),x(ie+$*.634,be,.784,z(),0,.076,7.87,.146),x(ue,be,.538,5976350,0,.411,7.947,.086);for(let X of[-1,1])x(ue+X*.105,be,.595,z(),0,.207,7.953,.038),x(ue+X*.195,be,.561,9920053,0,.026,7.957,.026);x(ue,be,.255,5253913,0,.056,5.72,.081);for(let X of[-1,1]){let O=be+X*2.76;C(ie+$*.518,O,.101,z(),0),x(ie+$*.518,O,.8,z(),0,.198,.218,.153),x(ue,O,.3,z(),0,.231,.119,.399),x(ue,O,.16,z(),0,.363,.148,.115),x(ue,O,.456,z(),0,.374,.142,.09),x(ie+$*.736,O,.925,U,3,.047,.088,.073),$===1&&x(ie,O,.307,z(),0,1.242,.122,.127)}}for(let $=0;$<6;$++){let ue=be-3.32+$*4/3;for(let X of[-1,1])_e(ie,ue,X);$%2===0?he(ie,ue,(we*3+$/2+Y)%4===0):fe(ie,ue+h(-.05,.05),c([0,0,1,1,2]))}}for(let we of[-1,1]){let be=29+we*24;x(ie,be,.735,pe,1,.468,.024,.58);for(let $=-9;$<=9;$++)x(ie+$*.024,be,.424,V,3,.013,.021,.049+l()*.021)}}for(let{name:Y,geo:ie,material:pe,rows:we,colors:be}of g){let $=new Tn(ie,pe,we.length/16);$.name="Banquet | "+Y,$.instanceMatrix.array.set(we),be.length&&ie.setAttribute("finish",new kt(new Float32Array(be),4)),$.computeBoundingSphere(),i.add($)}}var zn=Math.PI,Xs=2*zn,{sin:_i,cos:bi}=Math,Ct=(...i)=>new oe(...i);function w3(i){let e=document.createElement("canvas");e.width=768,e.height=1728;let t=e.getContext("2d"),n=951+i,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r="#161824",o="#f2b963",a="#fff3c6",l=["#37619b","#4a8caf","#60a7c4","#8cccd5","#286080","#95bcc5","#224668"],c=["#d6792e","#f2b555","#f8d381","#f3cb92","#ffecba","#9e4227"],h=["#9c3031","#da6040","#b83923","#ed9241","#6e2536"],d=_=>_[Math.floor(s()*_.length)];function u(_,S=r,E=3){_&&(t.fillStyle=_,t.fill()),S&&(t.strokeStyle=S,t.lineWidth=E,t.stroke())}function f(_,S,E,A,M,w){t.beginPath(),t.arc(_,S,E,0,Xs),u(A,M,w)}function p(_,S,E,A,M){t.beginPath(),t.moveTo(_-E,S+A),t.lineTo(_-E,S+M),t.quadraticCurveTo(_-E,S+M*.41,_,S),t.quadraticCurveTo(_+E,S+M*.41,_+E,S+M),t.lineTo(_+E,S+A),t.closePath()}function g(_,S,E,A){t.save(),t.translate(_,S),t.scale(E/100,E/100),f(0,0,99,r,o,2.2),f(0,0,93,null,"#a56437",2);for(let M=0;M<A;M++){t.rotate(Xs/A),t.save(),t.scale(12/A,1),t.beginPath(),t.moveTo(0,19),t.bezierCurveTo(-21,45,-15,71,0,86),t.bezierCurveTo(15,71,21,45,0,19),u(d(M%3===1?c:l),"#deae6a",1.2),t.beginPath(),t.moveTo(0,33),t.lineTo(-6,57),t.lineTo(0,75),t.lineTo(6,57),t.closePath(),u(M%2?a:d(h),r,1.2),f(0,56,3.9,d(c),r,1),t.restore();let w=zn/A;f(74*_i(w),74*bi(w),6,d(h),o,1.2),f(86*_i(w),86*bi(w),3.8,a,null)}f(0,0,23,d(h),o,3);for(let M=0;M<8;M++)t.rotate(zn/4),f(0,14,4,d(c),null);f(0,0,9,a,o,2),t.restore()}t.fillStyle="#14141b",t.fillRect(0,0,768,1728);for(let _=0;_<5;_++){let S=384+(_-2)*145,E=[615,717,745,717,615][_],A=65;t.save(),p(S,E,A,1701-E,153),u(r,o,5),t.clip();let M=(_+i)%4===2?c:l;for(let w=0;w<35;w++)for(let v=-3;v<=3;v++){let y=S+v*31+w%2*15.5,P=E+w*37;t.beginPath(),t.moveTo(y-15.5,P),t.lineTo(y,P-37),t.lineTo(y+15.5,P),t.lineTo(y,P+37),t.closePath(),u(d(M),r,2.4)}for(let w of[-1,1]){t.fillStyle=r,t.fillRect(S+w*54-9,E,18,1200),t.fillStyle=o,t.fillRect(S+w*46-1,E,2,1200);for(let v=0;v<35;v++)f(S+w*54,E+v*32,6,d(v%3?c:h),null)}for(let w=0;w<4;w++){let v=1569-w*206;t.fillStyle=r,t.fillRect(S-A,v+98,2*A,7),t.beginPath(),t.moveTo(S-38,v),t.lineTo(S,v-88),t.lineTo(S+38,v),t.lineTo(S,v+88),t.closePath(),u(d(h),o,3),g(S,v,35,7);for(let y of[-1,1])f(S,v+y*63,5.2,a,null)}t.restore()}g(384,494,222,16);for(let _ of[-1,1])g(384+_*259,534,74,8),g(384+_*183,339,49,6),g(384+_*198,663,52,6),g(384+_*80,226,37,6);g(384,166,66,8);let m=t.createRadialGradient(382,769,110,382,766,1010);m.addColorStop(0,"#e9fff91c"),m.addColorStop(.68,"#381c210a"),m.addColorStop(1,"#1a0d1b8e"),t.fillStyle=m,t.fillRect(0,0,768,1728);let x=new an(e);return x.colorSpace=en,x.anisotropy=8,x}function S3(i,e){let t=new $t(576,320,{minFilter:cn,generateMipmaps:!0}),n=new Yt,s=Ct(),r=Ct(),o=new Mt,a=new at({uniforms:{grain:e.grain,limestone:e.limestone,day:e.day,time:e.time,exposure:e.exposure,reflected:{value:t.texture},floorMatrix:{value:o},fade:{value:0}},vertexShader:"varying vec3 W; void main(){ vec4 p=modelMatrix*vec4(position,1.); W=p.xyz;gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`
   varying vec3 W; uniform sampler2D grain,limestone,reflected;uniform mat4 floorMatrix;
   uniform float time,day,exposure,fade;
   float sq(float x){return x*x;}
   float ink(float d,float b){float w=max(.0007,.6*fwidth(d));return 1.-smoothstep(b-w,b+w,abs(d));}
   void main(){
    vec2 P=W.xy;float x=abs(P.x),y=P.y-3.;
    vec3 v=normalize(cameraPosition-W);
    vec3 grainy=texture2D(grain,P*.475).rgb;
    float stone=texture2D(limestone,P*vec2(.137,.158)).g;
    float grit=grainy.g-.47;
    vec2 tile=vec2(P.x/1.02+.5,y/1.3);
    vec2 q=(fract(tile)-.5)*vec2(1.02,1.3);
    vec2 joint=vec2(.51,.65)-abs(q);
    float edge=min(joint.x,joint.y)+.012*grit;
    float wear=.73+stone*.39+.15*grit+.14*sin(dot(floor(tile),vec2(31.87,42.19)));
    float pad=1.-smoothstep(1.49,1.54,x);
    vec3 base=mix(vec3(.113,.1,.092),vec3(.092,.108,.125),pad)*wear;
    base*=1.-.54*step(1.53,x)*(1.-step(1.97,x));
    float seam=ink(edge,.009);
    float stripe=ink(x-1.55,.024)+ink(x-1.64,.012)+ink(x-1.92,.022)+ink(x-1.964,.008);
    float d=abs(mod(y+.1625,.325)-.1625);
    stripe+=ink(abs(x-1.782)+.71*d-.103,.009)+ink(length(vec2(x-1.782,d)),.027);
    vec2 rose=vec2(P.x,mod(y,6.5)-3.25);
    float a=atan(rose.y,rose.x),r=length(rose);
    float med=1.-smoothstep(.88,.9,r);
    float petals=abs(fract(a*2.546479+.5)-.5);
    float filigree=ink(r-.89,.019)+ink(r-.811,.011)+ink(r-.775,.012)+ink(r-.247,.019)+ink(r-.149,.009)
       +ink(r+.43*petals-.72,.013)+ink(r-.43*petals-.255,.009)+ink(abs(r-.851)+.025*sin(64.*a),.007);
    base=mix(base,vec3(.043,.055,.063)*wear*(.85+.26*cos(16.*a)),med);
    float inlay=clamp(stripe+filigree,0.,1.);
    base=mix(base,vec3(.51,.285,.092)*(.68+grit+.45*stone),inlay);
    float grout=seam*(1.-med)*(1.-inlay);
    float bay=mod(y-.32*P.x,6.5)-3.25;
    float skylight=exp(-.49*sq(bay))*(.73+.27*cos(8.64*bay));
    float col=abs(mod(y+3.25,6.5)-3.25);
    float pool=exp(-.46*sq(col)-.23*sq(x-3.7));
    float k=abs(x-(x>5.93?7.94:3.93));
    float places=smoothstep(1.5,2.6,y)*smoothstep(1.5,2.6,52.-y);
    float legs=abs(abs(mod(y,8.)-4.)-2.76);
    float bench=abs(k-1.19);
    float ao=1.-places*(.59*exp(-1.24*sq(k))+.41*exp(-7.*sq(bench)));
    ao*=1.-places*.87*exp(-26.*sq(legs)-48.*min(sq(bench),sq(k-.518)));
    ao*=1.-.64*smoothstep(8.9,10.42,x);
    vec3 light=vec3(.52,.374,.28)+vec3(.25,.55,.79)*skylight*(.44+.56*day)
      +vec3(1.25,.57,.16)*(.72*pool+.41*exp(-.44*sq(k)));
    vec3 shade=base*light+vec3(.039,.028,.016)*ink(edge-.015,.005)*(1.-med);
    shade=pow(max(shade,vec3(0.)),vec3(.49));
    vec4 clip=floorMatrix*vec4(W,1.);
    vec2 offset=(grainy.rg-.52)*vec2(.011,.029)+vec2(0.,.011*(stone-.55));
    vec2 st=.5+.5*clip.xy/max(.0001,clip.w);
    vec3 reflection=textureLod(reflected,st+offset,1.19+1.06*stone).rgb;
    float fres=pow(clamp(1.-v.z,0.,1.),3.);
    shade+=reflection*(.162+.318*fres)*fade*(.72+.36*stone);
    shade+=vec3(.16,.077,.019)*inlay*pool;
    gl_FragColor=vec4(shade*ao*(1.-grout*.69)*pow(exposure/.86,.69),1.);
   }`}),l=new ct(new Wt(21.19,51.72),a);return l.position.set(0,29,.117),i.add(l),(c,h,d)=>{let u=d.position;a.uniforms.fade.value=1-lt.smoothstep(Math.abs(u.y-29),26,46),!(!a.uniforms.fade.value||u.z>16||Math.abs(u.x)>12)&&(n.copy(d,!1),n.layers.set(1),n.position.z=2*l.position.z-u.z,d.getWorldDirection(s),s.z*=-1,n.up.set(0,1,0).applyQuaternion(d.quaternion),n.up.z*=-1,n.lookAt(r.copy(n.position).add(s)),n.updateMatrixWorld(),o.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),e.mirrored.value=2,c.setRenderTarget(t),c.clear(),c.render(h,n),c.setRenderTarget(null),e.mirrored.value=0)}}function md(i,e,t,n,s){function r(X,O,H,j,Q){let N=new Cn(j,j,Q,10).rotateX(zn/2).translate(X,O,H);s.push({name:"Piers and chandeliers",geometry:N})}let o=new Ht;o.name="Refectory \u2022 lantern gallery",i.add(o);let a=14263382,l=9790009,c=4469552,h=3416873,d=6305576,u=10323311,f=7561302,p=5522232,g=16768932,m=16774076,x={eyePoint:e.eyePoint,wakeVelocity:e.wakeVelocity},_=new at({side:pt,uniforms:{grain:e.grain,rock:e.limestone,day:e.day,time:e.time,exposure:e.exposure,...x},vertexShader:`varying vec3 W,N,C; attribute float finish;varying float F;
   ${Lr}
   void main(){
    vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
    if(finish>2.5){
      vec3 wick=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
      p.xyz+=flameOffset(candleLean(wick),position.z,.218);
    }
    mat3 b=mat3(modelMatrix*instanceMatrix);
    N=normalize(b*(normal/vec3(dot(b[0],b[0]),dot(b[1],b[1]),dot(b[2],b[2]))));
    W=p.xyz;C=instanceColor;F=finish;gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`uniform sampler2D grain,rock;uniform float time,day,exposure;varying vec3 W,N,C;varying float F;
   ${Lr}
   void main(){
    vec3 V=normalize(cameraPosition-W),n=normalize(N);if(dot(n,V)<0.)n=-n;
    vec3 R=reflect(-V,n);
    float u=abs(W.x),bay=mod(W.y-3.,6.5)-3.25;
    vec3 lamp=vec3(sign(W.x)*4.02,9.5+13.*round((W.y-9.5)/13.),5.35)-W;
    vec3 wall=vec3(sign(W.x)*8.91,3.+6.5*round((W.y-3.)/6.5),4.1)-W;
    vec3 bulb=dot(lamp,lamp)<dot(wall,wall)?lamp:wall;
    bulb+=flameOffset(candleLean(W+bulb),.079,.218);
    float k=1./(.6+.4*dot(bulb,bulb));
    float warm=max(0.,dot(normalize(bulb),n));
    vec3 Lt=normalize(vec3(sign(W.x)*(10.6-u),-bay,7.-W.z));
    float sky=(.43+.57*day)*(.45+.55*exp(-bay*bay*.27));
    float f=pow(1.-max(0.,dot(n,V)),3.);
    float grainy=texture2D(grain,vec2(W.x*.38+W.y*.59,W.z*.28)).r;
    vec3 L=vec3(.22,.166,.154)*(.78+.3*n.z);
    L+=vec3(.42,.69,1.2)*sky*(.072+.71*max(0.,dot(n,Lt)));
    L+=vec3(1.,.53,.204)*((.32+2.7*warm)*k+.20*max(0.,-n.z+.28));
    L+=vec3(.5,.26,.1)*max(0.,dot(n,normalize(vec3(sign(W.x)*(4.-u),-bay,1.8-W.z))))/(.75+.22*abs(W.z-2.));
    vec3 col=C*L*(.55+.77*grainy);
    if(F<.5){
      vec3 textureStone=texture2D(rock,vec2(W.x*.23+W.y*.41,W.z*.24)).rgb;
      float seam=abs(fract((W.z-.476)/.826)-.5);
      float pillar=1.-smoothstep(.28,.64,abs(u-5.94));
      float chiselled=.63+.7*textureStone.r+.09*grainy;
      col*=chiselled*mix(1.,.75+.25*smoothstep(.003,.013,seam),pillar);
      col*=1.-.34*exp(-3.*abs(W.z-5.33));
    }
    if(F>.5){
      float a=pow(max(0.,dot(R,Lt)),8.);
      float b=pow(max(0.,dot(R,normalize(bulb))),11.);
      col+=C*(.12+.62*f)*(.43+.57*grainy)+vec3(.68,.75,.85)*a*.57+vec3(1.,.62,.23)*b*(.47+1.3*k);
    }
    if(F>1.5)col=C*vec3(1.1,.93,.77)*(.59+.35*n.z+.21*n.x);
    if(F>2.5)col=vec3(3.,1.85,.69)*(.93+.12*sin(W.y*36.+W.x*4.+time*6.));
    col*=smoothstep(-.4,.92,W.z)*.63+.37;
    gl_FragColor=vec4(pow(max(vec3(0.),col*exposure),vec3(.455)),1.);
   }`}),S=new Bn,E=new Cn(1,1,1,10),A=new Cn(.55,1,1,10),M=new pn(1,8,6),w=new Yi(1),v=new Hn(1,.035,6,48),y=new gi([[.003,0],[.029,.017],[.038,.049],[.033,.086],[.022,.123],[.012,.165],[.004,.201],[0,.218]].map(([X,O])=>new tt(X,O)),8).rotateX(zn/2),P=new Cn(1,1,1,6),b=[],C=new Map,D=new Kt,L=Ct(0,1,0),U=new St().setFromUnitVectors(L,Ct(0,0,1));function V(X,O,H,j,Q=0,N=null){D.position.copy(O),D.scale.set(...H),N?D.quaternion.copy(N):D.quaternion.identity(),D.updateMatrix(),C.has(X)||C.set(X,[]),C.get(X).push([D.matrix.clone(),new wt(j),Q])}function R(X,O,H,j,Q=0){let N=O.clone().sub(X);V(H<.09?P:E,X.clone().lerp(O,.5),[H,N.length()+.009,H],j,Q,new St().setFromUnitVectors(L,N.normalize()))}let z=(X,O,H,j,Q,N,ee=0,J=E)=>V(J,Ct(X,O,H),[j,Q,j],N,ee,U);function B(X,O,H,j,Q=0){let N=X(0);for(let ee=1;ee<=O;ee++){let J=X(ee/O);R(N,J,H,j,Q),N=J}}let Z=[0,1,2].map(X=>new at({side:pt,uniforms:{pane:{value:w3(X)},day:e.day,exposure:e.exposure},vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 coord;uniform sampler2D pane;uniform float day,exposure;
     void main(){vec3 c=texture2D(pane,coord).rgb;
      c*=vec3(.64+.6*day,.81+.55*day,1.16+.48*day)*exposure/.86;
      gl_FragColor=vec4(1.055*pow(max(c,vec3(.001)),vec3(.416667))-.055,1.);
     }`}));function se(X,O,H,j,Q,N){let ee=[],J=[],ae=[];for(let T=0;T<=32;T++){let q=T/16-1,re=j+Math.sqrt(Math.max(0,4-(1+Math.abs(q))**2))*Q/Math.sqrt(3);for(let F of[H,re])ee.push(...X(O*q,F,0).toArray()),J.push(T/32,(F-H)/(j+Q-H));let Me=T*2;T&&ae.push(Me-2,Me-1,Me,Me,Me-1,Me+1)}let te=new gt;te.setAttribute("position",new Ke(ee,3)),te.setAttribute("uv",new Ke(J,2)),te.setIndex(ae),o.add(new ct(te,Z[N%3]));for(let T of[-1,1]){for(let[q,re,Me,F]of[[.048,.048,.13,f],[-.076,.17,.041,l]]){let K=le=>X(T*(O+q)*(2*bi(le*zn/3)-1),j+(Q+q)*2*_i(le*zn/3)/Math.sqrt(3),re);R(X(T*(O+q),H,re),K(0),Me,F,re>.1?1:0),B(K,13,Me,F,re>.1?1:0)}for(let q of[1,3]){let re=q*.189*O*T;R(X(re,H,.058),X(re,H+(j+Q-H)*(q===1?.578:.635),.058),.062,p)}}let I=H+(j+Q-H)*.714;B(T=>X(O*.578*bi(T*Xs),I+(j+Q-H)*.129*_i(T*Xs),.095),30,.067,p)}for(let X of[-1,1]){for(let O=0;O<8;O++){let H=6.25+6.5*O;se((j,Q,N)=>Ct(X*(10.421-N),H+j,Q),2.34,2.474,9.55,3.45,O+(X+1))}for(let O of[-1,1])se((H,j,Q)=>Ct(X*7.47+H,29+O*(25.346-Q),j),1.85,2.56,9.3,3.64,1)}function he(X,O,H,j,Q){z(X,O,H+j*.5,Q,j,g,2),V(y,Ct(X,O,H+j),[1,1,1],m,3),b.push(X,O,H+j)}function fe(X,O,H,j,Q){r(X,O,H+.07,j+.045,1.02),r(X,O,H-.18,.32,2.19);let N=(ee,J,ae)=>Ct(X+bi(ee)*j*J,O+_i(ee)*j*J,H+ae);for(let[ee,J,ae]of[[1,0,l],[.98,.145,a],[.97,-.115,c],[.5,.86,l],[.36,-.54,a]])V(v,Ct(X,O,H+J),[j*ee,j*ee,1.23],ae,1);for(let ee=0;ee<Q;ee++){let J=Xs*ee/Q,ae=N(J,1,.19);R(N(J,.34,-.55),N(J,1,-.09),.027,l,1),R(N(J,.97,-.145),ae,.043,c,1),z(ae.x,ae.y,ae.z,.128,.085,a,1,A),he(ae.x,ae.y,ae.z+.033,ee%2?.275:.42,.051),V(w,N(J,.98,-.257),[.057,.057,ee%2?.14:.21],a,1),ee%3||(R(N(J,1,.08),N(J,.5,.88),.029,a,1),R(N(J,.5,.88),Ct(X,O,H+2.36),.022,c,1),R(N(J,.5,.83),Ct(X,O,H+.35),.019,l,1))}z(X,O,H+.85,.089,3.07,l,1);for(let ee of[-.59,.13,.77,2.19])V(M,Ct(X,O,H+ee),[.166,.166,.193],a,1);V(w,Ct(X,O,H-.9),[.116,.116,.345],a,1),R(Ct(X,O,H+2.28),Ct(X,O,17.35),.028,c,1)}for(let X=1;X<=7;X++){let O=3+6.5*X;for(let H of[-1,1]){let j=H*5.94;r(j,O,2.89,.404,5.61),z(j,O,2.82,.292,5.32,f);for(let Q=0;Q<8;Q++){let N=Q*zn/4;z(j+.273*bi(N),O+.273*_i(N),2.925,Q%2?.062:.111,4.79,Q%2?p:u)}for(let[Q,N,ee,J]of[[.238,.56,.28,p],[.46,.489,.16,u],[.57,.417,.066,l],[1.13,.409,.134,p],[1.23,.415,.045,a],[4.73,.423,.059,a],[4.87,.43,.182,p],[5.09,.48,.23,u],[5.27,.561,.129,d],[5.372,.573,.054,l],[5.49,.62,.176,h]])z(j,O,Q,N,ee,J,J===l||J===a?1:0);for(let Q of[-1,1])if(!(X===1&&Q<0||X===7&&Q>0))for(let[N,ee,J]of[[0,.164,d],[-.19,.06,l]])B(ae=>Ct(j,O+Q*(6.5-6.5*bi(zn*ae/3)),5.47+4.27*_i(ae*zn/3)+N),10,ee,J,J===l?1:0);for(let[Q,N,ee]of[[-1,5.61,6.12],[1,4.9,3.52]]){let J=ae=>Ct(j+H*Q*ee*(1-bi(ae*zn/3))*2,O,5.44+N*_i(ae*zn/3)*1.1547);B(J,18,.206,h);for(let ae of[-1,1])B(te=>J(te).add(Ct(0,ae*.157,-.11)),14,.061,l,1);for(let ae=0;ae<7;ae++){let te=J((ae+1)/8);Q===-1&&R(te,Ct(te.x,O,11.69),.072,d),V(M,te.clone().add(Ct(0,-.21,0)),[.08,.074,.115],a,1)}}for(let Q of[-1,1])R(Ct(H*9.72,O+Q*.17,2.81),Ct(H*8.92,O,3.69),.051,c,1),R(Ct(H*9.72,O+Q*.17,3.68),Ct(H*8.92,O,3.69),.035,a,1);z(H*8.92,O,3.716,.29,.16,l,1,A);for(let Q=-1;Q<=1;Q++)he(H*8.92,O+Q*.16,3.78,Q?.28:.451,.062);X%2&&fe(4.02*H,O,5.04+X%3*.18,.96,12)}(X===2||X===6)&&fe(0,O,8.38,2.06,21)}let _e=52.77,Ie=9.55,Y=new qi(1.958,80),ie=Y.attributes.uv;for(let X=0;X<ie.count;X++)ie.setXY(X,.5+(ie.getX(X)-.5)*.575,1-494/1728+(ie.getY(X)-.5)*.256);let pe=new ct(Y,Z[1]);pe.rotation.x=zn*.5,pe.position.set(0,_e,Ie),o.add(pe);let we=(X,O=0)=>H=>Ct(X*bi(H*Xs),_e-O,Ie+X*_i(H*Xs));for(let[X,O,H,j]of[[2.07,.04,.172,d],[2.195,.088,.043,a],[1.91,.12,.062,l],[.44,.12,.047,a]])B(we(X,O),56,H,j,j===d?0:1);for(let X=0;X<16;X++){let O=X/16;R(we(.437,.122)(O),we(1.9,.122)(O),.029,l,1),V(M,we(2.047,.206)(O),[.078,.073,.078],a,1)}s.push({name:"Organ screen",geometry:new Cn(2.18,2.18,.24,24).translate(0,_e,Ie)});for(let X of[-1,1]){let O=X*3.51;r(O,_e,3.724,.24,7.4),z(O,_e,3.79,.184,7.5,d);for(let H=0;H<6;H++){let j=H*zn/3;z(O+.17*bi(j),_e+.17*_i(j),3.625,.042,6.9,l,1)}for(let H of[.35,.56,2.75,2.91,4.72,4.91,7.27])z(O,_e,H,.274,.102,l,1);for(let[H,j,Q,N]of[[3.27,.33,1.19,d],[3.89,.36,.1,a],[4.21,.29,.51,h],[4.5,.322,.063,l]])V(S,Ct(4.942*X,_e,H),[3.04,j*2,Q],N,N===a||N===l?1:0);s.push({name:"Organ case",geometry:new Bn(2.98,.67,6.48).translate(X*4.94,_e,5.966)});for(let H=0;H<7;H++){let j=X*(3.741+H*.399),Q=_e-.36;V(S,Ct(j,Q,3.246),[.348,.046,.965],h);for(let N of[-1,1])z(j+N*.156,Q-.035,3.2,.021,.866,l,1),R(Ct(j+N*.155,Q-.035,3.606),Ct(j,Q-.035,3.803),.021,a,1);V(w,Ct(j,Q-.068,3.23),[.079,.052,.26],a,1),z(j,Q,2.68,.079,.141,l,1),V(w,Ct(j,Q,2.485),[.071,.054,.151],a,1),H%2===0&&R(Ct(j,Q+.34,2.67),Ct(4.41*X,_e+.81,1.65),.081,d)}for(let H=0;H<15;H++){let j=X*(3.641+.18*H),Q=3.25+Math.pow(Math.abs(H-7)/7,1.69)*3.6;z(j,_e,4.54+Q/2,.085,Q,H%2?13277015:15386247,1);for(let N of[4.63,4.87,4.43+Q])z(j,_e,N,.093,.044,l,1);V(S,Ct(j,_e-.081,5.16),[.113,.023,.184],h),V(S,Ct(j,_e-.099,5.06),[.122,.035,.036],a,1)}for(let[H,j,Q]of[[0,.19,d],[.245,.042,a],[-.143,.031,l]])B(N=>Ct(X*3.51*(2*bi(N*zn/3)-1),_e-.064,4.824+2.879*_i(N*zn/3)+H),18,j,Q,j<.1?1:0);for(let H=0;H<6;H++){let j=X*(1.29+.374*H),Q=4.824+2.879*Math.sqrt(1-((1+Math.abs(j)/3.51)/2)**2);R(Ct(j,_e,Q),Ct(j,_e,10.21+Math.abs(j)*.27),.062,H%2?d:l,H%2?0:1)}for(let H=0;H<7;H++)he(X*(3.8+.399*H),_e-.37,4.54,.29+.12*(H%2),.043);R(Ct(0,_e,12.24),Ct(3.55*X,_e,11.05),.126,d),R(Ct(0,_e,12.09),Ct(3.55*X,_e,10.9),.041,a,1)}for(let[X,O]of C){let H=new Tn(X,_,O.length);X.setAttribute("finish",new kt(new Float32Array(O.map(j=>j[2])),1));for(let j=0;j<O.length;j++)H.setMatrixAt(j,O[j][0]),H.setColorAt(j,O[j][1]);o.add(H)}let be=new gt;be.setAttribute("position",new Ke(b,3));let $=new at({transparent:!0,blending:hn,depthWrite:!1,uniforms:{time:e.time,res:n.material.uniforms.res,...x},vertexShader:`uniform float res,time; varying float pulse;
    ${Lr}
    void main(){
      vec3 wick=(modelMatrix*vec4(position,1.)).xyz;
      vec3 centre=wick+vec3(0.,0.,.079)+flameOffset(candleLean(wick),.079,.218);
      vec4 p=viewMatrix*vec4(centre,1.);
      p.xyz*=1.-.075/max(.1,-p.z);
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(res*projectionMatrix[1][1]*.56/max(.5,-p.z),3.,160.);
      pulse=.9+.1*sin(time*4.2+position.y*3.6+position.x*2.8);
    }`,fragmentShader:n.material.fragmentShader});o.add(new Zn(be,$)),pd(o,e);for(let X of t)X.name.includes("Refectory")&&X.layers.enable(1);n.layers.enable(1),o.traverse(X=>X.layers.enable(1));let ue=S3(o,e);return(X,O,H)=>{let j=O.position;o.visible=H&&j.z<27&&Math.abs(j.x)<28&&Math.abs(j.y-29)<93,o.visible&&ue(X,i,O)}}var gd=`
uniform float sunset,backlight,shade;
uniform highp sampler3D skyNoise;
uniform vec3 sunlight;
vec3 evening(vec3 v, vec3 base, float c, float luminance){
  float separation=length(v-sunlight);
  float sunward=1.-smoothstep(.04,1.31,separation);
  float air=exp(-3.7*max(0.,v.z-.09));
  vec3 rays=vec3(1.,.73,.42)*(.065/(.039+separation*separation)+.32*exp(-8.*separation));
  vec3 midday=base+backlight*rays*(1.-.36*c);
  vec3 disk=vec3(8.,5.7,3.)*(1.-smoothstep(.024,.027,separation));
  if(sunset<.001)return (midday+disk*backlight)*(1.-.17*shade);
  // Thin cirrus catching the last light across the upper edge of the valley.
  vec3 q=vec3(v.xy*.78,v.z*3.6+.34);
  float curl=texture(skyNoise,q*.58).r;
  q.z+=curl*.3;
  float cirrus=texture(skyNoise,q).r+.31*texture(skyNoise,q*2.63).r+.125*texture(skyNoise,q*6.3).r;
  float streak=smoothstep(.597,1.075,cirrus)*smoothstep(.082,.28,v.z);
  float high=smoothstep(.105,.448,v.z);
  vec3 sky=mix(vec3(.043,.092,.25),vec3(.44,.155,.15),air);
  vec3 horizon=mix(vec3(1.48,.37,.076),vec3(2.54,.71,.128),sunward);
  sky=mix(sky,horizon,air*air*(1.-.75*high));
  float lit=clamp(.23+smoothstep(.045,.94,luminance)*.66+.12*sunward,0.,1.);
  vec3 cloud=mix(vec3(.13,.075,.153),vec3(.71,.22,.112),lit);
  cloud+=vec3(1.15,.423,.103)*sunward*air*(.21+.73*lit);
  sky=mix(sky,cloud,clamp(.6*c+.82*streak,0.,.91));
  float path=exp(-8.*separation);
  sky+=rays*vec3(.95,.41,.16)*(.35+.65*air)+vec3(2.,1.01,.23)*path;
  return mix(midday,sky,sunset)+disk*vec3(1.,.92,.76);
}`;function T3(){let e=new Float32Array(262144),t=new Uint8Array(64**3),n=5852;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}let r=(a,l,c)=>a+(l-a)*c;for(let a=4;a<=64;a*=2){let l=a/64,c=a-1,h=a*a,d=.54*(4/a)**.86,u=Float32Array.from({length:a**3},s),f=Array.from({length:64},(g,m)=>{let x=m*l%1;return x*x*(3-2*x)}),p=0;for(let g=0;g<64;g++){let m=g*l|0,x=m*h,_=(m+1&c)*h;for(let S=0;S<64;S++){let E=S*l|0,A=E*a,M=(E+1&c)*a,w=x+A,v=x+M,y=_+A,P=_+M;for(let b=0;b<64;b++){let C=b*l|0,D=C+1&c,L=r(r(u[w+C],u[w+D],f[b]),r(u[v+C],u[v+D],f[b]),f[S]),U=r(r(u[y+C],u[y+D],f[b]),r(u[P+C],u[P+D],f[b]),f[S]);e[p++]+=d*(r(L,U,f[g])-.5)}}}}for(let a=0;a<t.length;a++)t[a]=Math.max(0,Math.min(255,128+e[a]*396));let o=new Ci(t,64,64,64);return o.format=ni,o.minFilter=o.magFilter=Et,o.wrapS=o.wrapT=o.wrapR=gn,o.needsUpdate=!0,o}var A3=`
 varying vec3 farPoint;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   farPoint=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,E3=`
 precision highp sampler3D;
 uniform sampler3D volume; uniform mat4 projectionMatrix;
 uniform vec3 centre,extent,sunlight;
 uniform float time,day,exposure,sunset,weight,mirrored,localBank;
 varying vec3 farPoint;
 float vapour(vec3 q,vec3 p){
    float edge=1.-dot(q.xy,q.xy)-q.z*q.z*.75;
    if(edge<=0.)return 0.;
    float n=texture(volume,p).r+.35*texture(volume,p*3.71+vec3(.2,.6,.46)).r;
    float billow=texture(volume,p*.532+vec3(.1,.3,.4)).r;
    float cloud=n+.41*billow-.53*abs(q.z+.26*(billow-.5))+.15*edge;
    float edgeFade=smoothstep(.0,.54,edge)*(1.-smoothstep(.65,.99,abs(q.z)));
    // Two wind-scoured lips, divided by a sloping cleft. The shape lives
    // in the valley, so a look over the shoulder sees the same opening.
    float lane=abs(.78*q.x-.68*q.y+.15+.075*q.z+.2*(billow-.5));
    float shoulder=mix(1.,.04+.96*smoothstep(.073,.34,lane),localBank);
    return smoothstep(.857-.075*localBank,1.31,cloud)*edgeFade*shoulder;
 }
 void main(){
   if(mirrored>.5)discard;
   vec3 v=normalize(farPoint-cameraPosition);
   vec3 r=(centre-cameraPosition)/v;
   vec3 w=extent/abs(v);
   vec3 lo=r-w,hi=r+w;
   float entry=max(.05,max(lo.x,max(lo.y,lo.z)));
   float len=min(hi.x,min(hi.y,hi.z))-entry;
   if(len<=0.)discard;
   float stepLength=len/float(STEPS);
   float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float along=entry+stepLength*(.385+.23*jitter);
   vec3 coord=(cameraPosition-centre)/extent,delta=v/extent;
   vec3 wind=vec3(time*.007,time*.0021,0.);
   vec3 scale=mix(vec3(1.43,1.03,.438),vec3(1.06,1.21,.42),localBank);
   float silver=pow(max(dot(v,sunlight),0.),8.);
   vec3 cool=mix(vec3(.29,.42,.62),vec3(.326,.29,.42),sunset);
   vec3 bright=mix(vec3(.963,.94,.88),vec3(1.,.726,.477),sunset);
   float a=0.,dist=entry;
   vec3 light=vec3(0.);
   for(int k=0;k<STEPS;k++,along+=stepLength){
     vec3 q=coord+along*delta;
     vec3 p=q*scale+centre*.0023-wind;
     float density=vapour(q,p)*smoothstep(.6,7.4,along);
     if(density<.004)continue;
     vec3 s=normalize(sunlight+vec3(.0,.0,.41))*.186;
     float sh=vapour(q+s,p+s*scale);
     float transmit=clamp(.47+.49*q.z+.31*(density-sh)+.18*(1.-sh),.0,1.);
     vec3 c=mix(cool,bright,transmit)+vec3(.18,.115,.061)*silver*(1.-sh);
     if(localBank>.5){
       // Project the mottled shadow of the upper layer along the solar
       // vector, separating shafts of warm light from the blue underside.
       vec3 roof=q+sunlight*((.8-q.z)/max(.36,sunlight.z));
       float slot=texture(volume,roof*vec3(.74,.92,.43)+wind).r;
       float ray=smoothstep(.49,.69,slot)*silver*(1.-sh);
       c+=vec3(.29,.18,.069)*ray;
     }
     float da=(1.-a)*(1.-exp(-density*stepLength*(1.61+.39*localBank)/extent.z));
     if(a<.09)dist=along;
     a+=da;light+=da*c;
     if(a>.985)break;
   }
   if(a<.005)discard;
   vec4 clip=projectionMatrix*viewMatrix*vec4(cameraPosition+v*dist,1.);
   gl_FragDepth=.5+.5*clip.z/clip.w;
   light/=a;
   light*=sqrt(exposure/.86)*mix(vec3(.49,.52,.71),vec3(1.),day);
   gl_FragColor=vec4(light,a*weight);
 }`;function vd(i,e){let t=e.skyNoise,n=[],s=new Bn(2,2,2);t.value=T3();function r(a,l,c,h,d,u,f=!1){let p=new oe(a,l,c),g=new oe(h,d,u),m={...e,volume:t,localBank:{value:+f},centre:{value:p},extent:{value:g},weight:{value:0}},x=new at({uniforms:m,vertexShader:A3,fragmentShader:E3,defines:{STEPS:f?25:17},side:ln,transparent:!0,depthWrite:!1}),_=new ct(s,x);_.name=f?"West ridge \u2022 cloud passage":"High valley \u2022 drifting cumulus",_.position.copy(p),_.scale.copy(g),_.renderOrder=f?8:6,_.visible=!1,i.add(_),n.push({mesh:_,local:f,weight:m.weight})}r(-55,5,89,63,54,18,!0),r(-37,55,58,45,24,11),r(14,-13,47,38,19,8),r(-141,151,48,153,83,25),r(12,225,47,267,92,32),r(173,105,74,105,123,27),r(194,-66,40,142,115,35),r(-124,63,27,84,58,19),r(106,-74,13,60,29,12);let o=lt.smoothstep;return function(l,c){for(let h of n)h.weight.value=h.local?.82*l:.66*o(c,.12,.94),h.mesh.visible=h.weight.value>.003}}function C3(i,e){return new at({side:pt,uniforms:i,vertexShader:`
    attribute vec4 sill;
    attribute vec4 room;
    attribute vec3 resident;
    varying vec3 passer;
    varying vec4 localPane,well;
    varying vec3 W;
    void main(){
      localPane=sill;well=room;W=position;passer=resident;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,fragmentShader:`
   uniform float time,day,exposure,sunset;
   uniform sampler2D grain;
   varying vec4 localPane,well;
   varying vec3 W,passer;
   ${e}
   float lineAt(float d,float width,float aa){
     return 1.-smoothstep(max(0.,width-aa),width+aa,abs(d));
   }
   void main(){
     vec3 view=normalize(cameraPosition-W);
     vec3 n=vec3(well.xy,0.),t=vec3(-n.y,n.x,0.);
     float width=localPane.z,h=localPane.w;
     vec2 p=localPane.xy;float seed=well.z,light=well.w;
     float edge=width*.5-abs(p.x);
     float scale=clamp(width*.25,.108,.245);
     float aa=max(.001,length(fwidth(p))*.52);
     float clarity=1.-smoothstep(.041,.145,aa);
     float facing=max(dot(view,n),.016);
     vec2 ray=vec2(dot(view,t),view.z)/facing;
     // Intersect the recess, back panel and first two cross beams.
     vec2 back=p-ray*(.51+seed*.31);
     float returnWall=smoothstep(width*.52,width*.81,abs(back.x));
     float outsideBook=1.-returnWall*.49;
     float flicker=.974+.046*sin(seed*55.+time*4.3)+.022*sin(9.31*time);
     vec2 q=back+vec2((seed-.5)*.6,-h*(.27+.33*seed));
     float lamp=1./(1.+19.*q.x*q.x+9.*q.y*q.y);
     vec3 amber=mix(vec3(.99,.483,.126),vec3(1.15,.95,.605),seed);
     vec3 inside=amber*(.64+.46*light+lamp*.55)*flicker;
     float shelf=smoothstep(.07,.115,fract(back.y/.49));
     float wood=.63+.37*shelf*mix(.52,1.,fract(floor(back.x/.085)*.37+floor(back.y/.49)*.85));
     inside*=mix(1.,wood,clarity*.76);
     vec3 dark=vec3(.045,.062,.093)+vec3(.09,.059,.042)*lamp;
     vec3 col=mix(dark,inside,light)*mix(1.13,1.,day)*mix(1.,1.14,sunset);
     col*=mix(1.27,outsideBook,.83*clarity);
     vec2 uv=p/scale;
     vec2 lead=vec2(uv.x+.72*uv.y,uv.x-.72*uv.y);
     vec2 lattice=abs(fract(lead)-.5);
     float filigree=lineAt(min(lattice.x,lattice.y),.044,aa/scale);
     vec2 cell=floor(lead);
     float tint=fract(sin(dot(cell,vec2(34.41,31.53))+seed)*2182.72);
     vec3 blue=vec3(.06,.264,.515)+vec3(.021,.18,.32)*light;
     vec3 red=vec3(.434,.081,.116)+vec3(.37,.09,.02)*light;
     vec3 jewel=mix(blue,red,step(.45,seed));
     col*=1.+(tint-.5)*.39*clarity;
     vec2 bloom=vec2(p.x,p.y-h+width*.93)/width;
     float r=length(bloom);
     float a=atan(bloom.y,bloom.x);
     float quatre=.19+.054*cos(4.*a);
     float ring=lineAt(r-.31,.012,aa/width);
     float inset=lineAt(edge-width*.082,.046*width,aa);
     float band=lineAt(fract((h-p.y)/.97)-.5,.017,aa/1.3);
     float ridge=max(ring,max(lineAt(r-quatre,.018,aa/width),lineAt(r-.071,.018,aa/width)));
     float petals=1.-smoothstep(quatre-.04,quatre+.02,r);
     float ribbon=1.-smoothstep(.04,.116,abs(edge/width-.101));
     float lancet=1.-smoothstep(.13,.17,abs(abs(p.x/width)-.26)+.055*cos(9.*p.y/width));
     col=mix(col,jewel,.75*max(max(inset,petals),band)*clarity);
     col=mix(col,jewel,clarity*(.14*lancet+.29*ribbon));
     col=mix(col,vec3(.94,.63,.225),ridge*clarity*.8);
     float scatter=texture2D(grain,p*vec2(.43,.29)).r;
     vec3 sky=mix(vec3(.105,.155,.22),vec3(.46,.61,.78),
       smoothstep(-.4,.8,-view.z+.42*(scatter-.5)));
     sky=mix(sky,sky*vec3(1.27,.59,.4),sunset);
     col=mix(col,sky*(.31+.69*day),.12+.27*pow(1.-facing,2.)+.039*scatter);
     float bracing=max(lineAt(p.x,.017,aa)*step(.58,width),
       lineAt(fract(p.y/.825)-.5,.016,aa*1.19));
     col*=1.-clarity*.68*max(.85*filigree,bracing);
     col*=.55+.45*smoothstep(.0,.092,min(edge,p.y));
     col*=1.-.89*occupant(passer,time);
     gl_FragColor=vec4(col*sqrt(exposure/.86),1.);
   }`})}function xd(i,e,t,n,s,r,o){let a=[],l=[],c=[],h=[],d=[],u=[],f=[],p=[],g=[],m=b=>e.materials.findIndex(C=>C.name===b),x=m("trim"),_=m("dark"),S=m("brass"),E=m("shadow"),A=m("red"),M=e.materials.map(b=>b.name==="glass"||b.name.startsWith("+")||b.name==="68462d"||b.name==="shadow");for(let{geometry:b,name:C}of i){let D=C.includes("Watch roofs");if(!D&&!C.includes(" College |"))continue;let{position:L,normal:U,surface:V}=b.attributes,R=r(b,M),z=new Map,B=(fe,_e,Ie)=>[fe,_e,Ie].map(Y=>Math.round(Y*12)).join("/");for(let fe of R){let _e=fe.vertices[0];if(V.getX(_e)===E)continue;let Y=Math.sign(U.getX(_e)*fe.v-U.getY(_e)*fe.u),ie=fe.v*Y,pe=-fe.u*Y;z.set(B(fe.x-.031*ie,fe.y-.031*pe,fe.z-.135),fe)}for(let fe of R){let Re=function(xe,ce,Ee,We,Ze,qe){re(Ze,qe,N(-le,xe,ce),N(le,xe,ce),N(le,Ee,We),N(-le,Ee,We))},_e=fe.vertices[0],Ie=V.getX(_e);if(!D&&Ie!==E||fe.vertices.length!==5)continue;let Y=Math.sign(U.getX(_e)*fe.v-U.getY(_e)*fe.u),ie=fe.v*Y,pe=-fe.u*Y,we=D?fe:z.get(B(fe.x,fe.y,fe.z)),be=we?V.getX(we.vertices[0]):void 0,$=be===void 0||be===E?0:e.materials[be].name==="68462d"?.39:1,ue=fe.z+(D?0:.135),X=fe.width*(D?1:.718),O=L.getZ(fe.vertices.at(-1))-ue-(D?0:.135),H=L.getZ(fe.vertices[2])-ue,j=Math.sin(4.17*fe.x-19.73*fe.y+2.92*fe.z)*3242.36,Q=j-Math.floor(j),N=(xe,ce,Ee)=>[fe.x-pe*xe+ie*Ee,fe.y+ie*xe+pe*Ee,ue+ce],ee=a.length/3,J=X*.5,ae=b.attributes.pane,te=we?.vertices[0],I=we?.vertices[1],T=we&&ae?ae.getZ(te):0,q=we?Math.sign(ie*we.v-pe*we.u):1;for(let[xe,ce]of[[-J,0],[J,0],[J,H],[0,O],[-J,H]])if(a.push(...N(xe,ce,D?.008:.041)),l.push(xe,ce,X,O),c.push(ie,pe,Q,$),T){let Ee=.5+q*xe/X;h.push(lt.lerp(ae.getX(te),ae.getX(I),Ee),ce,T)}else h.push(0,0,0);for(let xe=1;xe<4;xe++)d.push(ee,ee+xe,ee+xe+1);if(D||X<.52)continue;let re=(xe,ce,Ee,We,Ze,qe)=>{for(let ot of[Ee,We,Ze,Ee,Ze,qe])u.push(...ot),p.push(ce),f.push(xe)},Me=Math.min(.102,.092*X),F=(xe,ce,Ee)=>[N(-xe,-.03,ce),N(-xe,H,ce),N(-xe*.68,H+(O-H)*.48+Ee*.52,ce),N(0,O+Ee,ce),N(xe*.68,H+(O-H)*.48+Ee*.52,ce),N(xe,H,ce),N(xe,-.03,ce)],K=F(J,.04,0);for(let[xe,ce,Ee,We]of[[.37,.079,_,149],[.95,.14,x,218],[1.21,.13,x,249],[1.58,.049,_,218]]){let Ze=F(J+xe*Me,ce,xe*Me*1.36);for(let qe=0;qe<6;qe++)re(Ee,We,K[qe],K[qe+1],Ze[qe+1],Ze[qe]);K=Ze}let le=J+Me*1.77;if(Re(0,.035,-.047,.186,x,253),Re(-.047,.186,-.105,.186,_,209),Re(-.105,.186,-.169,.04,x,170),X>.86){let xe=.072*X;for(let ce of[-1,1]){let Ee=ce*(J+Me*.95);re(x,222,N(Ee-xe,H-.053,.102),N(Ee,H-.124,.166),N(Ee+xe,H-.053,.102),N(Ee,H+.061,.166))}re(S,218,N(-xe*.72,O+.083,.143),N(0,O-.025,.17),N(xe*.72,O+.083,.143),N(0,O+.203,.112))}}let Z=b.index.array,se=[],he=[];for(let fe=0;fe<Z.length;fe+=3){let _e=Z[fe];V.getX(_e)===A&&L.getZ(_e)>24?he.push([L.getX(_e),L.getY(_e),L.getZ(_e)]):se.push(_e,Z[fe+1],Z[fe+2])}if(he.length)if(b.setIndex(se),D)for(let fe of[-9.88,9.88])g.push([fe,-15.18,37.27,2.97]);else{let fe=[];for(let _e=0;_e<L.count;_e++)if(V.getX(_e)===A&&L.getZ(_e)>24){let Ie=L.getX(_e),Y=L.getY(_e),ie=L.getZ(_e);fe.some(pe=>Math.abs(pe[0]-Ie)<3&&Math.abs(pe[1]-Y)<2)||fe.push([Ie,Y,ie,2.46])}g.push(...fe)}}let w=new gt;w.setAttribute("position",new Ke(a,3)),w.setAttribute("sill",new Ke(l,4)),w.setAttribute("room",new Ke(c,4)),w.setAttribute("resident",new Ke(h,3)),w.setIndex(d);let v=new ct(w,C3(s,o));v.name="Tower lancets \u2022 leading and painted glass",n.add(v);let y=new gt;y.setAttribute("position",new Ke(u,3)),y.setAttribute("surface",new Vn(f,1)),y.setAttribute("occlusion",new Vn(p,1,!0)),y.computeVertexNormals();let P=new ct(y,t);P.name="Hand-cut hood moulds and ogee sills",n.add(P),P3(g,n,s)}function P3(i,e,t){let n=[],s=[],r=[];for(let[c,h,d,u]of i)for(let f=0;f<=6;f++)for(let p=0;p<=26;p++){let g=n.length/3;n.push(c,h,d),s.push(p/26,f/6,u),p&&f&&r.push(g-28,g-27,g,g-28,g,g-1)}let o=new gt;o.setAttribute("position",new Ke(n,3)),o.setAttribute("cloth",new Ke(s,3)),o.setIndex(r),o.computeBoundingSphere(),o.boundingSphere.radius+=4;let a=new at({side:pt,uniforms:t,vertexShader:`
   uniform float time;
   attribute vec3 cloth;
   varying vec2 tex;
   varying vec3 W;
   void main(){
     float u=cloth.x,v=cloth.y,t=time,span=cloth.z;
     float seed=position.x*.43+position.y*.27;
     float a=u*8.-5.3*t+seed-.73*v;
     float b=2.1*a+1.3*sin(2.1*t+seed)+v;
     float gust=.56+.43*sin(seed*.8+t*1.72);
     float drag=.23*gust+.29;
     float r=span*u;
     vec3 q=vec3(r*(.973-.039*gust),r*(.095+.045*gust),
          -v*(.93-u*.64)-u*.09);
     q.y+=u*drag*(sin(a)+.22*sin(b));
     q.z+=u*(.12*sin(a-.3)+.048*sin(b*.81)-.084*gust);
     W=position+q;
     tex=cloth.xy;
     gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
   }`,fragmentShader:`
   uniform float day,exposure,sunset;
   varying vec2 tex;
   varying vec3 W;
   void main(){
     vec3 n=normalize(cross(dFdx(W),dFdy(W)));
     float edge=min(min(tex.y,1.-tex.y),tex.x*3.);
     float seam=1.-smoothstep(.016,.038,abs(edge-.063));
     float rose=length((tex-vec2(.23,.5))*vec2(2.9,1.));
     float star=1.-smoothstep(.018,.041,abs(rose-.194));
     vec3 ink=mix(vec3(.59,.028,.066),vec3(.98,.61,.18),max(seam,star));
     float light=.61+.6*abs(dot(n,normalize(vec3(-.92,-.66,.68))));
     gl_FragColor=vec4(ink*light*(.57+.43*day)*sqrt(exposure/.86)*mix(vec3(1.),vec3(1.1,.75,.65),sunset),1.);
   }`}),l=new ct(o,a);l.name="Silk pennants \u2022 west and east keeps",e.add(l)}function yd(i,e){let{position:t,surface:n}=i.attributes,s=i.index.array,r=new Map;function o(c){let h=c;for(;r.has(h)&&r.get(h)!==h;)h=r.get(h);return r.set(c,h),h}for(let c=0;c<s.length;c+=3){let h=s[c],d=s[c+1],u=s[c+2];if(!e[n.getX(h)])continue;let f=o(h);r.set(o(d),f),r.set(o(u),f)}let a=new Map,l=[];for(let c of r.keys()){let h=o(c);a.has(h)||a.set(h,[]),a.get(h).push(c)}for(let c of a.values()){if(c.length!==5&&c.length!==13)continue;c.sort((x,_)=>t.getZ(x)-t.getZ(_));let[h,d]=c,u=t.getZ(h),f=t.getZ(c.at(-1))-u;if(t.getZ(d)-u>.005||f<1.45||u<1.75)continue;let p=t.getX(d)-t.getX(h),g=t.getY(d)-t.getY(h),m=Math.hypot(p,g);m<.255||m>1.87||f<m*1.8||l.push({vertices:c,x:t.getX(h)+p*.5,y:t.getY(h)+g*.5,z:u,u:p/m,v:g/m,width:m})}return l}function R3(i){for(let e=0;e<i.length;e++){let t=i[e];for(let n=e+1;n<i.length;n++){let s=i[n],r=s.x-t.x,o=s.y-t.y;if(Math.abs(s.z-t.z)>.005||Math.abs(t.width-s.width)>.005||Math.abs(r*t.v-o*t.u)>.005)continue;let a=Math.abs(r*t.u+o*t.v);if(!(Math.abs(a-1.375*t.width)>.01)){t.x+=r*.5,t.y+=o*.5,t.width+=a,t.vertices.push(...s.vertices),i.splice(n,1);break}}}}var I3=[[-7.45,-18.8,5.19,.885],[12.8,77.5,7.1,.432],[-32.7,35.8,28.1,.212],[-38.4,20.8,32.8,.749],[17.7,10.1,28.1,.903],[30.4,15.2,41.7,.532]];function _d(i,e,t,n,s){t.defaultAttributeValues.pane=[0,0,0];let r=e.materials.map(a=>a.name==="glass"||a.name.startsWith("+")),o=0;for(let{name:a,geometry:l}of i){let c=a.includes("Watch roofs");if(!c&&!a.includes(" College |")&&!a.includes("Portal, traceries"))continue;let h=yd(l,r);c&&R3(h);let d=l.attributes.position,u;for(let{x:f,y:p,z:g,u:m,v:x,width:_,vertices:S}of h){let E=Math.sin(12.73*f+35.31*p+4.67*g)*43758.5453,A=E-Math.floor(E),M=c?.41:_<.5?.21:.34,w=I3.find(([b,C,D])=>(b-f)**2+(C-p)**2+(D-g)**2<.04);if(!w&&A>=M)continue;u||(u=new Tt(new Float32Array(d.count*3),3));let v=w?w[3]:A/M,y=v>.5?1:-1,P=Math.round(_*100)+.02+.96*v;for(let b of S){let C=(d.getX(b)-f)*m+(d.getY(b)-p)*x;u.setXYZ(b,y*C,d.getZ(b)-g,P)}o++}u&&l.setAttribute("pane",u)}return xd(i,e,t,n,s,yd,Rh),o}var Rh=`
// Shingles are laid in staggered courses. Only the downward edge catches
// the light, with a narrow contact shadow immediately under the next course.
void slateCourses(inout vec3 base,inout vec3 N,vec3 p,float d){
  if(d>126.||abs(N.z)>.96)return;
  vec3 s=normalize(vec3(-N.y,N.x,0.));
  vec3 k=normalize(cross(N,s));
  vec2 tile=vec2(dot(s,p)/.345,p.z/(.231*max(.49,length(N.xy))));
  vec2 fp=vec2(fwidth(tile.x),fwidth(tile.y));
  float detail=1.-smoothstep(.22,.85,max(fp.x,fp.y));
  if(detail<.001)return;
  tile.x+=.5*mod(floor(tile.y),2.);
  vec2 id=floor(tile),u=fract(tile);
  float seed=fract(sin(dot(id,vec2(48.7,113.4)))*1244.52);
  float heel=min(u.x,1.-u.x);
  float v=fract(u.y-.12*max(0.,1.-4.8*heel)-.025*seed+.035);
  float side=1.-smoothstep(.018,.034+.5*fp.x,heel);
  float gap=1.-smoothstep(.01,.081+.48*fp.y,min(v,1.-v));
  float bevel=smoothstep(.0,.084,v)*(1.-smoothstep(.09,.21+.37*fp.y,v));
  float varTone=.79+.42*seed;
  vec3 tone=mix(vec3(.76,.86,1.02),vec3(1.17,1.09,1.03),seed);
  base*=mix(vec3(1.),tone*varTone*(1.08-.55*gap-.4*side+.23*bevel),detail);
  N=normalize(N+detail*(k*(.31*bevel-.27*gap+.048*(v-.5))+.081*s*side*sign(.5-u.x)));
}

float paneLimb(vec2 p,vec2 a,vec2 b,float radius){
  vec2 axis=b-a;
  return length(p-a-axis*clamp(dot(p-a,axis)/dot(axis,axis),0.,1.))-radius;
}
float occupant(vec3 paneData,float clock){
  if(paneData.z<1.||paneData.y>1.55)return 0.;
  float span=floor(paneData.z)*.01,seed=fract(paneData.z);
  float period=7.9+5.4*fract(seed*7.32);
  float t=mod(clock+period*seed,period);
  float look=step(.38,fract(seed*13.17));
  float stop=1.08+look*(1.47+1.3*fract(seed*3.56));
  if(t>stop+1.22)return 0.;
  // Some pass straight by. Others linger on one side of the mullion,
  // crane their neck, lift an arm and withdraw back into the same room.
  float enter=smoothstep(0.,1.08,t),leave=smoothstep(stop,stop+1.22,t);
  float pause=look*enter*(1.-leave);
  float peek=pause*smoothstep(.95,1.53,t)*(1.-smoothstep(stop-.46,stop+.08,t));
  float edge=.5*span+.48,rest=mix(0.,-.28*span,look);
  float walk=mix(mix(-edge,rest,enter),edge*(1.-2.*look),leave);
  float stride=sin(6.7*t+seed*5.)*(1.-pause);
  float sway=.016*sin(2.4*t+seed*7.);
  vec2 p=paneData.xy-vec2(walk,.08+.17*fract(seed*4.6)+.02*stride*stride);
  float lean=sway+peek*.082;
  vec2 chest=vec2(lean*.45,.574),head=vec2(lean+.031,.84-.052*peek+.008*stride);
  vec2 q=p-head;
  q.x+=q.y*(.14+.19*peek);
  // A domed hood, nose in profile, jaw, collar, shoulders and the hanging
  // folds of a robe. Only what rises above the stone sill is ever drawn.
  float d=length((q+vec2(.012,-.035))*vec2(1.,.88))-.124;
  d=min(d,length((q-vec2(.025,-.033))*vec2(1.,.9))-.09);
  d=min(d,length((q-vec2(.102,-.018))*vec2(.8,1.))-.028);
  d=min(d,paneLimb(p,chest,head-vec2(.026,.087),.078));
  vec2 shoulder=p-chest;
  d=min(d,length(shoulder*vec2(.62,1.))-.142);
  float waist=abs(p.x-lean*clamp(p.y,0.,.57)+.028*stride);
  d=min(d,max(waist-(.191-.04*p.y+.023*pause),p.y-.56));
  vec2 elbow=chest+vec2(.164+.084*stride,-.28+.084*peek);
  vec2 hand=elbow+vec2(.044-.073*stride+.072*peek,-.227+.442*peek);
  d=min(d,paneLimb(p,chest+vec2(.12,0.),elbow,.081));
  d=min(d,paneLimb(p,elbow,hand,.052));
  float footprint=length(fwidth(paneData.xy));
  float penumbra=.016+.39*min(footprint,.22);
  return (1.-smoothstep(-penumbra,penumbra,d))*(1.-smoothstep(.16,.42,footprint));
}`;var Ki=`
 vec3 lakeSwell(vec2 p, float seconds){
   vec4 x=vec4(.58,-.33,1.27, .89);
   vec4 y=vec4(.29, .82, .47,-1.84);
   vec4 a=vec4(.058,.033,.019,.011);
   vec4 phase=p.x*x+p.y*y-vec4(2.52,2.95,3.64,4.48)*seconds;
   vec4 slope=a*cos(phase);
   vec3 u=vec3(.142,.063,.305),v=vec3(.076,-.218,.137);
   vec3 phi=p.x*u+p.y*v-vec3(1.26,1.51,1.81)*seconds+vec3(0.,.73,0.);
   vec3 b=vec3(.132,.081,.041)*.57;
   vec3 tilt=b*cos(phi);
   return vec3(-dot(slope,x)-dot(tilt,u),-dot(slope,y)-dot(tilt,v),dot(a,sin(phase))+dot(b,sin(phi)));
 }`;function bd(i){let e=[-1600,-520,-325,-230,-175],t=[-1600,-440,-320,-250,-212];for(let h=-156;h<=176;h+=1.25)e.push(h);for(let h=-193;h<=-42;h+=1)t.push(h);for(let h=-39;h<=165;h+=3)t.push(h);e.push(190,225,315,520,1600),t.push(195,255,310,460,1600);let n=e.length,s=n*t.length,r=new Float32Array(3*s),o=new Int8Array(3*s),a=new Uint32Array((n-1)*(t.length-1)*6),l=0;for(let h=0;h<t.length;h++)for(let d=0;d<n;d++){let u=h*n+d;r.set([e[d],t[h],-28],3*u),o[3*u+2]=127,!(!d||!h)&&(a.set([u-n-1,u-n,u,u-n-1,u,u-1],l),l+=6)}let c=new gt;return c.setAttribute("position",new Tt(r,3)),c.setAttribute("normal",new Tt(o,3,!0)),c.setAttribute("surface",new Tt(new Uint8Array(s).fill(i),1)),c.setAttribute("occlusion",new Tt(new Uint8Array(s).fill(255),1,!0)),c.setIndex(new Tt(a,1)),c}var Fr=-145+63.5/7;function Md(i,e){let{PI:t,sin:n,cos:s}=Math,r=Object.fromEntries(i.map((A,M)=>[A.name,M])),o=[],a=[],l=[],c=[],h=-24.76,d=5.06;function u(A,M,w,v,y,P=1){let b=l.length;for(let C of[A,M,w,v])o.push(C[0],C[1]+Fr,C[2]),l.push(r[y]),c.push(Math.round(255*P));a.push(b,b+1,b+2,b,b+2,b+3)}function f(A,M,w,v,y=1){let P=w.map(C=>[A,...C]),b=w.map(C=>[M,...C]);u(...P,v,y),u(...b,v,y);for(let C=0;C<4;C++){let D=(C+1)%4;u(P[C],P[D],b[D],b[C],v,y)}}function p(A,M,w,v,y,P,b,C){let D=M-y/2,L=M+y/2,U=w-P/2,V=w+P/2;f(A-v/2,A+v/2,[[D,U],[L,U],[L,V],[D,V]],b,C)}let g=(A,M)=>[A*s(M),h+A*n(M)];function m(A,M,w,v,y,P,b=.005){for(let C=0;C<y;C++){let D=C*t/y+b*.5,L=(C+1)*t/y-b*.5,U=C===(y-1)*.5,V=v+(U?.15:0),R=w-(U?.042:0),z=M+C%3*.018+(U?.14:0);f(A-z/2,A+z/2,[g(R,D),g(V,D),g(V,L),g(R,L)],P,.68+.29*(.5+.5*n(C*41.9)))}}let x=-18.54;for(let A=0;A<32;A++){let M=g(d,A*t/32),w=g(d,(A+1)*t/32);f(-6.62,6.62,[M,w,[w[0],x],[M[0],x]],"stone",.51)}for(let A of[-1,1]){p(0,A*6.63,-23.9,13.24,3.14,10.72,"stone",.68);for(let M of[-6.62,-3.31,0,3.31,6.62])p(M,A*5.02,-26.9,.72,.68,4.28,"dark",.74),p(M,A*5,-24.8,1,.96,.28,"trim",.8),p(M,A*5,-25.1,.86,.8,.24,"stone",.7),p(M,A*5,-27.65,1,.91,.86,"dark",.47);m(A*6.68,.76,4.73,5.54,23,"trim"),m(A*6.72,.5,5.56,5.8,29,"dark"),m(A*6.75,.62,5.82,5.94,39,"trim",.002);for(let M of[-1,1])for(let w=0;w<13;w++)p(A*6.76,M*7.43,-28.46+w*.773,.69+w%2*.09,1.15,.749,w%3?"stone":"trim",.6)}for(let A of[-3.31,0,3.31])m(A,.7,4.74,5.19,19,"dark");p(0,0,-18.56,13.96,16.32,.36,"dark"),p(0,0,-18.25,14.26,16.42,.26,"trim");for(let A of[-1,1]){p(A*6.71,0,-17.91,.61,16.2,.48,"stone");for(let M=-5;M<=5;M++){let w=M*1.46;p(A*6.77,w,-17.43,.64,.78,.52,"stone"),p(A*6.77,w,-17.14,.77,.9,.12,"trim"),p(A*6.8,w,-18.97,.46,.34,.52,"dark")}}function _(A,M,w){let v=(y,P,b,C,D)=>{for(let L=0;L<8;L++){let U=L*t/4,V=(L+1)*t/4,R=(z,B,Z)=>[A+z*s(B),M+z*n(B),w+Z];u(R(y,U,b),R(y,V,b),R(P,V,b+C),R(P,U,b+C),D)}};v(.1,.3,-.59,.19,"iron"),v(.3,.26,-.4,.09,"brass"),v(.21,.25,-.31,.64,"fire"),v(.33,.34,.33,.07,"brass"),v(.37,.055,.4,.34,"iron"),v(.067,.022,.74,.19,"brass");for(let y=0;y<6;y++)p(A+.245*s(y*t/3),M+.245*n(y*t/3),w,.041,.041,.69,"iron")}for(let A of[-1,1])for(let M of[-1,1])p(7.18*A,M*6.24,-24.62,1.36,.72,.26,"dark"),p(7.18*A,M*6.24,-24.38,1.54,.82,.22,"trim"),_(7.49*A,M*6.24,-23.68),p(3.31*A,M*4.45,-25.17,.55,.78,.19,"iron"),_(3.31*A,M*4.13,-24.49);let S=new gt;S.setAttribute("position",new Ke(o,3)),S.setAttribute("surface",new Vn(l,1)),S.setAttribute("occlusion",new Vn(c,1,!0)),S.setIndex(a),S.computeVertexNormals();let E=new ct(S,e);return E.name="Water gate \u2022 ribbed undercroft and guiding lamps",D3(E,e.uniforms),E}function D3(i,e){let{sin:t,cos:n,PI:s,abs:r,max:o}=Math,a=612877,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=(M,w,v)=>new oe(M,w+Fr,v),h=(M,w,v,y)=>new oe(M.x+w,M.y+v,M.z+y),d=[],u=[],f=[],p=[],g=[];function m(M,w,v){let y=d.length/3;return d.push(M.x,M.y,M.z),u.push(...w),f.push(v),y}function x(M,w,v){let y=w*(.37+.26*l()),P=d.length/3,b=.74+.54*l();for(let C=0;C<=3;C++)for(let D=0;D<9;D++){let L=2*s*D/9,U=C/3,V=w*(1.12-.91*U*U)*(.87+.26*l()),R=(.31+.67*U)*b*(.68+.4*l()),z=h(M,V*n(L),V*t(L)*.69,y*(U-.25+.19*l())),B=m(z,[.189*R,.254*R,.079*R],0),Z=P+9*C+(D+1)%9;C&&p.push(B-9,Z-9,B,B,Z-9,Z)}for(let C=1;C<8;C++)p.push(P+27,P+27+C,P+28+C);for(let C=0;C<17;C++){let D=6.283*l(),L=w*(.15+.51*l()),U=(.24+.99*l())*w,V=h(M,L*n(D),L*t(D)*.5,y*.34),R=m(V,[.043,.086,.026],0);m(h(V,.037,0,.012),[.067,.125,.044],0),m(h(V,U*.44*n(D),U*(.52*t(D)-.48*v),U*.8),[.21,.31,.107],.16),p.push(R,R+1,R+2)}}function _(M,w,v,y,P,b){let C=Math.max(3,Math.ceil(v/.122)),D=6.28*l(),L=.13*(.5-l()),U=.13+.24*l(),V;for(let R=0;R<=C;R++){let z=R/C,B=z*z,Z=h(M,(.049*t(D+8*z)+L)*z,-w*z*(U+.054*n(z*7)),-v*z),se=m(Z,[.132,.114,.061],B);if(m(h(Z,.022*(1-.64*z),-.009*w,0),[.204,.18,.081],B),R&&p.push(se-2,se-1,se,se,se-1,se+1),R===C){V=Z;break}let he=R%2===0?1:-1,fe=P+he*.51+b*z+.65*(l()-.5),_e=y*(.69+.47*l())*(1-.52*z),Ie=n(fe),Y=t(fe),ie=.37+.62*l(),pe=.57+.49*l(),we=l()**6,be=[(.145+.157*we)*pe,(.255+.069*we)*pe,.093*pe],$=(X,O,H,j)=>m(h(Z,_e*(Ie*O*he-Y*X),_e*(Y*O*he+Ie*X),_e*(-ie*O+H)),be.map(Q=>Q*j),B),ue=$(0,.36,.121,1.21);$(0,0,0,.72),$(.37,-.059,-.06,.78),$(.49,.32,-.055,.88),$(.25,.39,-.02,1.06),$(0,1,-.02,1.37),$(-.25,.39,-.06,.92),$(-.49,.32,-.07,.76),$(-.37,-.059,-.05,.65);for(let X=0;X<8;X++)p.push(ue,ue+1+X,ue+1+(X+1)%8)}l()<.17&&g.push(V)}for(let M of[-1,1]){for(let w of[-6.68,-3.31,0,3.31,6.68]){let v=w>=0?1:-1;for(let y=0;y<6;y++){let P=.093+.22*l(),b=c(w+(l()-.5)*.88,M*(4.57+l()*.19),-24.685);x(b,P,M),y<3&&_(h(b,0,-M*.11,0),M,.41+1.52*l()**2,.17+.094*l(),.47*v,1.13)}for(let y=0;y<4;y++){let P=.43+1.03*l(),b=4.76*n(P),C=-24.76+4.76*t(P),D=.32+(.46+l())*(1.25+.26*r(w))*(.37+.83*n(P)),L=c(w+v*(.26+.14*l()),M*b,C);for(let U=0;U<3;U++)_(h(L,(l()-.5)*.16,M*l()*.29,0),M,D*(.49+l()*.64),.154+l()*.141,v*.69,1.41);y===0&&g.push(h(L,0,0,-.091))}for(let y=0;y<6;y++){let P=c(w+(l()-.5)*.96,M*(4.64+.15*l()),-27.28+.084*l());x(P,.125+.23*l(),M)}}for(let w of[-6.82,6.82])for(let v=0;v<5;v++){let y=c(w+(l()-.5)*.4,M*(5.75+.97*l()),-24.28);x(y,.175+.25*l(),M),_(h(y,Math.sign(w)*.25,0,0),M,.63+1.92*l(),.26,.81,1.14)}}let S=new gt;S.setAttribute("position",new Ke(d,3)),S.setAttribute("tint",new Ke(u,3)),S.setAttribute("flex",new Ke(f,1)),S.setIndex(p),S.computeVertexNormals();let E=new at({uniforms:e,side:pt,vertexShader:`attribute vec3 tint;attribute float flex;
    uniform float time;uniform vec3 eyePoint;
    varying vec3 albedo,world,N;
    void main(){
      vec3 p=position,d=p-eyePoint;
      float air=1.-smoothstep(1.,9.,length(d));
      float sway=sin(time*2.61+.97*p.y+.41*p.x);
      p.xy+=flex*(vec2(.075,.032)*sway+air*vec2(-.27,.02*d.y));
      p.z+=flex*air*.064;
      world=p;albedo=tint;N=normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
     varying vec3 albedo,world,N;
     uniform float day,exposure,time,sunset;uniform sampler2D grain;
     void main(){
       vec3 p=vec3(abs(world.x),abs(world.y-(${Fr.toFixed(5)})),world.z);
       vec3 L=vec3(3.31,4.13,-24.49)-p,G=vec3(7.49,6.24,-23.68)-p;
       float lamp=(1.78/(.42+dot(L,L))+2.15/(.46+dot(G,G)))*(.97+.046*sin(time*6.+p.y));
       float sky=.55+.54*smoothstep(1.6,7.7,p.x);
       vec3 light=vec3(.69,.8,.97)*sky*(.62+.42*day)+vec3(1.,.579,.208)*lamp;
       float veins=texture2D(grain,world.xz*2.3+world.y*.83).r;
       vec3 col=albedo*(.68+.68*veins)*light*(.65+.48*abs(dot(N,vec3(-.68,-.31,.65))));
       col+=vec3(.073,.061,.018)*lamp*max(.0,N.z);
       gl_FragColor=vec4(col*sqrt(exposure/.86)*mix(vec3(1.),vec3(1.12,.83,.68),sunset),1.);
     }`}),A=new ct(S,E);A.name="Trailing ivy and moss on the water gate",i.add(A),L3(i,e,g)}function L3(i,e,t){let n=[],s=[],r=[],o=[];t.forEach((h,d)=>{for(let u=0;u<2;u++){let f=n.length/3;for(let p=0;p<4;p++)n.push(h.x,h.y,h.z),s.push(d*.85317%1,d*.27183%1,u),r.push(p<2?-1:1,p%2?1:-1);o.push(f,f+1,f+2,f+2,f+1,f+3)}});let a=new gt;a.setAttribute("position",new Ke(n,3)),a.setAttribute("uv",new Ke(r,2)),a.setAttribute("cycle",new Ke(s,3)),a.setIndex(o),a.computeBoundingSphere(),a.boundingSphere.radius+=9;let l=new at({uniforms:e,transparent:!0,side:pt,depthWrite:!1,vertexShader:`
     attribute vec3 cycle;
     varying vec2 q;
     varying float alpha,ripple;
     uniform float time;
     ${Ki}
     void main(){
       q=uv;ripple=cycle.z;
       float fall=sqrt(max(.001,position.z+28.)/4.905);
       float duration=fall+.76+.79*cycle.y;
       float age=mod(time+duration*cycle.x,duration);
       if(ripple<.5){
         vec3 wp=position-vec3(0.,0.,4.905*age*age);
         vec4 eye=viewMatrix*vec4(wp,1.);
         eye.xy+=uv*vec2(.015,.024+.079*age);
         gl_Position=projectionMatrix*eye;
         alpha=1.-step(fall,age);
       }else{
         float t=clamp(age-fall,0.,.73);
         vec2 wp=position.xy+uv*(.031+.55*t);
         float z=-27.959+lakeSwell(wp,time).z;
         gl_Position=projectionMatrix*viewMatrix*vec4(wp,z,1.);
         alpha=step(fall,age)*(1.-smoothstep(.03,.73,t));
       }
     }`,fragmentShader:`
     varying vec2 q;
     varying float alpha,ripple;
     uniform float mirrored,exposure;
     void main(){
       if(mirrored>.5||alpha<.001)discard;
       float r=length(q);
       float drop=(1.-smoothstep(.25,1.,r))*(.56-.27*q.y);
       float crest=1.-smoothstep(.013,.094,abs(r-.84));
       float echo=1.-smoothstep(.006,.088,abs(r-.53));
       float a=mix(drop,.53*crest+.19*echo,ripple)*alpha;
       gl_FragColor=vec4(vec3(.67,.838,.94)*sqrt(exposure/.86),a);
     }`});l.forceSinglePass=!0;let c=new ct(a,l);c.name="Seepage and concentric impact ripples",i.add(c)}function wd(i){let e=new vn,t=new On(-1,1,1,-1,0,2),n=new tt,s=new tt,r=new Ft,o={frame:{value:null},resolution:{value:n},axis:{value:s},flow:{value:r},clock:{value:0}},a=new ct(new Wt(2,2),new at({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    uniform sampler2D frame;
    uniform vec2 resolution,axis;
    uniform vec4 flow;
    uniform float clock;
    varying vec2 st;
    void main(){
      vec2 d=st-axis;
      float edge=smoothstep(.22,.62,length((st-.5)*vec2(1.11,.93)));
      // A short, symmetric shutter around the travel vanishing point. Keep the
      // route directly ahead and the grip below it sharp during the bank.
      float fade=flow.x*edge*(.45+.55*(1.-smoothstep(.39,.85,st.y)));
      vec2 dv=d*fade*.031;
      vec3 c=texture2D(frame,st).rgb;
      if(fade>.005){
        vec3 tap=texture2D(frame,st+dv).rgb+texture2D(frame,st-dv).rgb;
        tap+=texture2D(frame,st+dv*.44).rgb+texture2D(frame,st-dv*.44).rgb;
        c=mix(c,tap*.25,fade*.67);
      }
      float heat=flow.y*smoothstep(.59,1.02,st.y);
      c+=vec3(.22,.062,.009)*heat*(.89+.11*sin(clock*45.));
      c*=1.-.16*flow.z*edge;
      gl_FragColor=vec4(c,1.);
    }`}));a.frustumCulled=!1,e.add(a);let l=new nn;l.setAttribute("position",new Ke([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=[],h=711,d=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296;for(let g=0;g<90;g++)c.push(d(),d(),d(),g%2===0?1:-1);l.setAttribute("seed",new kt(new Float32Array(c),4)),l.instanceCount=c.length/4;let u=new ct(l,new at({uniforms:o,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`
    uniform vec2 resolution;
    uniform float clock;
    uniform vec4 flow;
    attribute vec4 seed;
    varying vec2 q;
    varying float alpha,radius,runoff;
    float hash(float x){return fract(sin(x*43.19)*4631.779);}
    void main(){
      float phase=clock*(.73+.77*seed.x)+seed.z;
      float key=floor(phase)+511.*seed.y;
      float u=fract(phase), life=smoothstep(0.,.033,u)*(1.-smoothstep(.54,.92,u));
      float size=hash(key+31.2);
      float side=seed.w;
      // First impact, surface tension pinning the drop, then gravity winning.
      float kick=1.-exp(-u*31.);
      float slip=smoothstep(.13+.23*seed.z,1.,u);
      float drift=.033*kick+.075*slip;
      float off=.105+.355*hash(key+16.)+drift;
      float y=.12+.69*hash(key+18.6)+kick*.068-(.11+.29*size)*slip;
      float weave=.004*sin(28.*u+key)*slip+.003*sin(42.*u)*exp(-10.*u);
      vec2 centre=vec2(.5+side*off+.041*flow.w*slip+weave,y);
      radius=(.0024+.014*pow(size,3.))*(.7+.35*flow.x)*(.75+.32*life);
      runoff=smoothstep(.2,.58,u)*smoothstep(.28,.9,size);
      q=position.xy;
      q.y+=1.22*(q.y+1.)*runoff;
      vec2 tangent=normalize(vec2(side*(.48-.8*kick)+.22*flow.w,1.));
      vec2 stretch=tangent*q.y*(1.05+.51*exp(-u*23.)+.32*slip)+vec2(tangent.y,-tangent.x)*q.x;
      vec2 pos=centre+stretch*radius*vec2(resolution.y/resolution.x,1.);
      alpha=life*flow.x*(.44+.39*seed.y);
      gl_Position=alpha<.003?vec4(2.,2.,2.,1.):vec4(pos*2.-1.,0.,1.);
    }`,fragmentShader:`
    uniform sampler2D frame;
    uniform vec2 resolution;
    uniform vec4 flow;
    varying vec2 q;
    varying float alpha,radius,runoff;
    void main(){
      vec2 n=q;
      float track=runoff*smoothstep(.36,1.29,q.y);
      n.x+=sin(6.*q.y)*.052*track;
      n.x*=1.+.21*n.y+track*2.9;
      n.y=mix(n.y,.67+.085*sin(8.7*q.y),min(1.,track*1.65));
      if(q.y>1. && track>.3)n.y=min(n.y,.7+.13*sin(q.y*7.));
      n.y+=.8*smoothstep(2.77,3.4,q.y);
      float d=dot(n,n);
      if(d>1.)discard;
      vec2 uv=gl_FragCoord.xy/resolution;
      vec2 slope=normalize(n+vec2(.0001))*sqrt(d)*vec2(resolution.y/resolution.x,1.);
      float rim=smoothstep(.44,.87,d);
      vec3 b=texture2D(frame,uv-slope*radius*(1.7+rim*1.6)+vec2(.0,radius*.47)).rgb;
      vec3 spec=mix(vec3(.83,.94,1.),vec3(1.,.74,.32),flow.y);
      float gleam=exp(-42.*dot(n-vec2(-.35,.48),n-vec2(-.35,.48)));
      float cusp=exp(-39.*abs(d-.65))*(.34-.28*n.y);
      b*=.91-.3*rim;
      b+=spec*(gleam*.86+cusp+.42*max(0.,-n.y)*rim);
      gl_FragColor=vec4(b,alpha*(1.-.56*track)*(1.-smoothstep(.68,1.,d)));
    }`}));u.frustumCulled=!1,u.renderOrder=1,e.add(u);let f,p=new oe;return function(m,x,_,S,E,A,M){S<.004||(i.getDrawingBufferSize(n),(!f||f.image.width!==n.x||f.image.height!==n.y)&&(f?.dispose(),f=o.frame.value=new Fs(n.x,n.y),f.minFilter=f.magFilter=Et),i.copyFramebufferToTexture(f),p.copy(_).normalize().transformDirection(x.matrixWorldInverse),p.z<-.3?(p.applyMatrix4(x.projectionMatrix),s.set(.5+.5*p.x,.5+.5*p.y).clampScalar(.26,.74)):s.set(.5,.5),r.set(S,E,A,M),o.clock.value=m,i.render(e,t))}}var Ih=-28,Ys=(i,e,t)=>lt.smoothstep(t,i,e),{sin:Yc,cos:F3,PI:Sd,floor:Td}=Math,Ad=`
  ${Ki}
  uniform float clockTime;
  attribute vec4 patchCenter, patchAxis;
  varying vec2 p, lake;
  varying vec3 state;
  void main() {
    p = position.xy * patchAxis.zw;
    vec2 a = patchAxis.xy;
    lake = patchCenter.xy + a*p.x + vec2(-a.y,a.x)*p.y;
    state = vec3(patchCenter.zw,patchAxis.z);
    gl_Position = projectionMatrix*viewMatrix*vec4(lake,-27.965+lakeSwell(lake,clockTime).z,1.);
  }`,N3=`
  uniform sampler2D eddies;
  uniform float clockTime;
  varying vec2 p, lake;
  varying vec3 state;
  void main() {
    float age=state.x, power=state.y;
    vec3 cold=vec3(.63,.86,.96);
    if(age<0.) {
      float aft=4.4-p.y;
      float x=abs(p.x);
      float front=.33+.41*aft+.041*aft*aft;
      float width=.067+.082*aft;
      float cut=x-front;
      if(abs(cut)>width*3.7) discard;
      vec3 swell=texture2D(eddies,.022*lake+clockTime*vec2(.008,-.005)).rgb-.5;
      vec3 curl=texture2D(eddies,.096*lake+swell.xy*.031).rgb-.5;
      vec3 bubbles=texture2D(eddies,.37*lake+curl.yz*.043).rgb;
      float d=cut/width+swell.r*1.27+curl.g*.68;
      float rim=1.-smoothstep(.05,1.15,abs(d));
      float lace=1.-smoothstep(.02,1.45,abs(d+1.13));
      float seam=1.-smoothstep(.05,.42,abs(d-1.58+curl.x));
      float threads=smoothstep(.27,.84,bubbles.g+.42*curl.g)
          *(1.-smoothstep(.19,1.88,abs(d+1.45+.5*swell.r)));
      float crest=rim*(.46+.22*swell.b+curl.r*.47)+lace*.32+seam*.25+threads*.31;
      float fleck=smoothstep(.47,.91,bubbles.x+curl.b*.41);
      float a=(crest*(.24+fleck*1.24)+rim*rim*.15)
             *smoothstep(.02,.79,aft)*(1.-smoothstep(3.6,8.75,aft))*power;
      gl_FragColor=vec4(mix(cold,vec3(.95,1.,1.),fleck),min(.86,a));
    } else {
      float r=length(p);
      if(r>state.z) discard;
      vec3 roll=texture2D(eddies,lake*.031+vec2(-.012,.013)*clockTime).rgb-.5;
      vec3 froth=texture2D(eddies,lake*.139+roll.rg*.04).rgb;
      float d=r+.36*roll.x+.11*froth.g;
      float radius=.42+age*(4.6-age*.84);
      float w=.18+.125*age;
      float ring=1.-smoothstep(.01,w,abs(d-radius));
      float back=1.-smoothstep(.01,w*.52,abs(d-radius*.75+.13));
      float foam=(ring+.44*back)*(.22+.78*froth.b+roll.y*.42);
      float boil=(1.-smoothstep(.06,1.87,d))*(1.-smoothstep(0.,.52,age));
      float ember=boil*(.67+.53*froth.r);
      vec3 col=mix(cold,vec3(1.,.54,.20),clamp(ember*1.75,0.,1.));
      gl_FragColor=vec4(col,(foam*.48+boil*.46)*power*(1.-smoothstep(.25,1.52,age)));
    }
  }`,z3=`
  ${Ki}
  uniform float clockTime;
  uniform vec3 anchor;
  uniform vec2 heading;
  uniform vec4 flow;
  varying vec3 pattern;
  varying float force;
  void main(){
    float u=position.x, v=position.y, side=position.z;
    float aft=.12+u*3.84;
    float advect=aft-flow.x;
    float drive=flow.y*(1.+flow.z*side*.28);
    float w=sin(advect*3.81+side*2.8);
    float crest=.57+.19*w+.15*sin(advect*7.1+side*3.7)
                    +.09*sin(advect*14.5+v*2.3);
    float envelope=smoothstep(0.,.32,u)*(1.-smoothstep(.67,1.,u));
    float h=drive*envelope*crest;
    float x=.33+.41*aft+.041*aft*aft;
    x+=.049*w+.09*sin(advect*5.15+side)*u;
    x+=(v-.5)*(.22+.29*u)+v*v*(.12+.35*h);
    float z=.013+h*(.30+.19*flow.w)*v*(1.34-.34*v);
    vec2 right=vec2(heading.y,-heading.x);
    vec2 p=anchor.xy+heading*(4.4-aft)+right*(side*x);
    pattern=vec3(advect*.31+side*.34, v, crest);
    force=envelope*drive;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,anchor.z+z+lakeSwell(p,clockTime).z,1.);
  }`,U3=`
  uniform sampler2D eddies;
  varying vec3 pattern;
  varying float force;
  void main(){
    vec2 coord=pattern.xy;
    vec3 a=texture2D(eddies,coord*vec2(.27,.054)).rgb;
    vec3 b=texture2D(eddies,coord*vec2(.73,.15)+.042*a.rg).rgb;
    float v=coord.y;
    float torn=1.-smoothstep(.5,1.08,v+.54*(a.r-.5)+.45*(b.b-.5));
    float white=smoothstep(.28,.8,b.r*.65+a.g*.35+.11*v);
    float alpha=force*torn*(.18+.67*white)*smoothstep(0.,.22,v);
    vec3 c=mix(vec3(.26,.54,.66),vec3(.93,.99,1.),.32+.6*white+.14*v);
    gl_FragColor=vec4(c,alpha);
  }`,k3=`
  attribute vec4 dropSize, driftAlpha, detail;
  uniform vec3 riderSpeed;
  varying vec2 q;
  varying vec4 parcel;
  varying float glint;
  void main() {
    q=position.xy;
    vec4 c=viewMatrix*vec4(dropSize.xyz,1.);
    float d=-c.z;
    float mist=step(1.5,detail.x);
    float wake=step(.001,detail.w);
    glint=detail.w;
    float fade=smoothstep(.35+mist*.78,1.07+mist*1.87,d);
    vec2 ndc=c.xy*vec2(projectionMatrix[0][0],projectionMatrix[1][1])/max(.1,d);
    // Retain the opening in the middle even when looking back at the pursuer.
    fade*=1.-wake*.91*(1.-smoothstep(.10,.45,abs(ndc.x)))*smoothstep(-.46,-.035,ndc.y);
    parcel=vec4(detail.xyz,driftAlpha.w*fade);
    // Project relative velocity as well as position. Streaks point away from
    // the focus of expansion and grow at the periphery as the rider dives.
    vec3 v=mat3(viewMatrix)*(driftAlpha.xyz-riderSpeed);
    vec2 motion=v.xy+c.xy*v.z/max(.5,d);
    float speed=length(motion);
    vec2 dir=speed>.0001?motion/speed:vec2(0.,1.);
    float r=max(dropSize.w,d*.00087);
    float shutter=mix(.00165,.0032,wake);
    float len=r+min(r*(5.8+3.4*wake),speed*shutter)*(1.-mist)*(1.-.86*glint);
    float depth=dropSize.z+28.;
    parcel.w*=smoothstep(.0,.035,depth);
    vec2 xy=q.x*r*vec2(dir.y,-dir.x)+q.y*len*dir;
    parcel.w*=smoothstep(-.035,.018,depth+dot(xy,viewMatrix[2].xy));
    c.xy+=xy;
    gl_Position=projectionMatrix*c;
    if(parcel.w<.001)gl_Position=vec4(2.,2.,2.,1.);
  }`,B3=`
  uniform sampler2D eddies;
  uniform float clockTime;
  varying vec2 q;
  varying vec4 parcel;
  varying float glint;
  void main() {
    float rr=dot(q,q);
    if(rr>=1.) discard;
    float kind=parcel.x, hot=parcel.y, id=parcel.z, alpha=parcel.w;
    if(kind>1.5) {
      vec2 a=vec2(id,id*.776)+q*.031-vec2(.002,.012)*clockTime;
      vec3 n=texture2D(eddies,a).rgb-.5;
      vec3 f=texture2D(eddies,a*2.65+n.xy*.024).rgb-.5;
      float puff=1.-smoothstep(.04,.98,rr+.48*n.r+.28*f.g);
      float amount=puff*(1.-rr)*(.76+.41*f.b+.36*n.g);
      vec3 smoke=mix(vec3(.68,.82,.90),vec3(1.,.62,.34),hot);
      gl_FragColor=vec4(smoke,alpha*amount);
    } else if(kind>.5) {
      vec3 ember=mix(vec3(1.,.32,.058),vec3(1.,.94,.62),hot*(1.-rr));
      gl_FragColor=vec4(ember,alpha*(1.-rr));
    } else {
      float core=1.-smoothstep(.03,.63,rr);
      vec3 c=mix(vec3(.56,.81,.93),vec3(1.,.75,.42),hot);
      vec3 foam=mix(c,vec3(1.),core*.82);
      float amount=(.28+.72*core)*(1.-rr*rr);
      if(glint>.001){
        // A bright shoulder and dark meniscus keep the occasional larger
        // bead legible against both the bright sky and the blue reflections.
        float rim=smoothstep(.36,.78,rr);
        float shine=1.-smoothstep(.02,.36,dot(q-vec2(-.24,.31),q-vec2(-.24,.31)));
        float spec=clamp(.56*rim+shine+.45*smoothstep(.1,.68,-q.y),0.,1.);
        vec3 lens=mix(vec3(.09,.3,.46),vec3(1.),spec);
        foam=mix(foam,lens,glint);
        amount=mix(amount,(.26+.71*spec)*(1.-smoothstep(.64,1.,rr)),glint);
        amount*=.89+.11*q.y;
      }
      gl_FragColor=vec4(foam,alpha*amount);
    }
  }`;function Ed(i){let e=new Ht;e.name="Black Lake \u2022 pressure wake and scalding spray",e.visible=!1,i.add(e);let t=82191,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=new Uint8Array(16384*4);for(let Ie=0;Ie<s.length;Ie++)s[Ie]=n()*256;let r=new on(s,128,128);r.wrapS=r.wrapT=gn,r.magFilter=Et,r.minFilter=cn,r.generateMipmaps=!0,r.needsUpdate=!0;let o={value:0},a=new oe,l=new oe,c=new tt,h=new Ft,d={eddies:{value:r},clockTime:o,riderSpeed:{value:a},anchor:{value:l},heading:{value:c},flow:{value:h}},u=new gt,f=[],p=[];for(let Ie of[-1,1])for(let Y=0;Y<=56;Y++)for(let ie=0;ie<=4;ie++){let pe=f.length/3;f.push(Y/56,ie/4,Ie),Y&&ie&&p.push(pe-6,pe-5,pe,pe-6,pe,pe-1)}u.setAttribute("position",new Ke(f,3)),u.setIndex(p);let g=new ct(u,new at({uniforms:d,vertexShader:z3,fragmentShader:U3,side:pt,transparent:!0,depthWrite:!1,forceSinglePass:!0}));g.name="Black Lake \u2022 torn bow crests",g.frustumCulled=!1,g.renderOrder=2,e.add(g);function m(Ie,Y,ie,pe,we,be){let $=new nn,ue=pe===Ad?12:1,X=new Wt(2,2,ue,ue);$.setAttribute("position",X.attributes.position),$.setIndex(X.index);let O=ie.map(Q=>{let N=new kt(new Float32Array(Y*4),4);return N.setUsage(ii),$.setAttribute(Q,N),N}),H=new at({uniforms:d,vertexShader:pe,fragmentShader:we,transparent:!0,depthWrite:!1}),j=new ct($,H);return j.name=Ie,j.frustumCulled=!1,j.renderOrder=be,e.add(j),{data:O,finish(Q){if(j.visible=Q>0,$.instanceCount=Q,Q)for(let N of O)N.needsUpdate=!0}}}let x=.06,_=26,S=29,E=328,A=m("Breaking crests",_+1,["patchCenter","patchAxis"],Ad,N3,1),M=m("Spindrift and steam",2*E+_*S,["dropSize","driftAlpha","detail"],k3,B3,4),[w,v]=A.data,[y,P,b]=M.data,C=Array.from({length:E*2},(Ie,Y)=>({side:Y%2?1:-1,delay:n(),speed:.77+.36*n(),scatter:n()-.5,height:n()**1.65,size:n(),id:n(),mist:Y%13===0,bead:Y%11===0,close:Y%5===0})),D=Array.from({length:_},()=>({t:-1/0,x:0,y:0,power:0,particles:Array.from({length:S},(Ie,Y)=>{let ie=Y<5?2:Y<10?1:0,pe=n()*2*Sd,we=(ie===2?1.9:ie===1?6.2:4.7)*(.3+.7*n());return{kind:ie,c:F3(pe),s:Yc(pe),v:we,h:n(),size:n(),id:n(),radius:.08+.58*n()}})})),L=0,U=0;function V(Ie,Y,ie,pe,we,be,$,ue,X,O,H,j=0){ue<.003||ie<-.06||(y.setXYZW(L,Ie,Y,Ih+ie,pe),P.setXYZW(L,we,be,$,ue),b.setXYZW(L++,X,O,H,j))}function R(Ie,Y,ie,pe,we,be,$,ue){w.setXYZW(U,Ie,Y,ie,pe),v.setXYZW(U++,we,be,$,ue)}let z=new oe,B=new oe,Z=-1/0,se=0,he=-1/0,fe=0;function _e({time:Ie,position:Y,velocity:ie,impact:pe,heat:we=0,active:be,camera:$,rush:ue=0,bank:X=0,duck:O=0}){if(e.visible=!1,!be){Z=-1/0;return}let H=Ie-Z,j=H<-1e-5||H>.28||z.distanceToSquared(Y)>225;if(j){for(let ae of D)ae.t=-1/0;se=0,he=-1/0}(j||H>1e-5||ie.lengthSq()>.01)&&a.copy(ie),o.value=Ie,L=U=0;let Q=Math.hypot(a.x,a.y);j?fe=Ie*32:H>0&&(fe+=Q*H);let N=(1-Ys(1.18,3.15,Y.z-Ih))*Ys(7,26,Q);if(g.visible=N>.002,g.visible){let ae=a.x/Q,te=a.y/Q,I=lt.clamp(.62*ue+.38*Ys(23,42,Q)+.24*O,0,1),T=lt.clamp(X,-1,1),q=$?Math.tan($.fov*Sd/360)*$.aspect:1,re=lt.clamp(q,.48,1.12),Me=.86+.092*Yc(fe*.49)+.059*Yc(fe*1.37);l.set(Y.x,Y.y,Ih),c.set(ae,te),h.set(fe,N*Me,T,I),R(Y.x,Y.y,-1,N,te,-ae,4.8,4.4);for(let F of C){let K=fe*.192*F.speed+F.delay,le=K-Td(K),Re=K-le,xe=F.side,ce=(1+xe*T*.24)*(Me+.14*Yc(Re*1.73+F.id*13)),Ee=.18+4.26*le,We=.33+Ee*(.41+.041*Ee)+F.scatter*(.36+.81*le),Ze=xe*(F.close?(.26+.39*le+F.scatter*.34)*re:We),qe=4.4-Ee+F.scatter*.41,ot=4*le*(1-le),je=(F.close?.37+.81*F.height:.1+.93*F.height)*(.78+.33*I)*ce*N,$e=.025+ot*je,nt=Ys(.018,.18,le)*(1-Ys(.68,.97,le))*N,Ye=F.mist?.072+F.size*.12:F.bead?.009+F.size*.016:.0034+F.size*F.size*.011,He=xe*(F.close?.28+F.id:2.7+5.6*F.id),k=4*(1-2*le)*je*Q*.192*F.speed,me=F.mist?.092:(.36+.5*F.id)*(F.close?.73:1);V(Y.x+ae*qe+te*Ze,Y.y+te*qe-ae*Ze,$e,Ye,te*He,-ae*He,k,nt*me,F.mist?2:0,0,F.id,F.bead?.97:.045)}}let ee=pe?lt.clamp(we,0,1):0,J=Td(Ie/x);if(ee>.01){let ae=se>.01&&B.distanceToSquared(pe)<225,te=ae?Math.max(J-4,he+1):J;for(let I=te;I<=J;I++){let T=D[(I%_+_)%_],q=ae&&H>0?lt.clamp((I*x-Z)/H,0,1):1;T.t=I*x,T.x=B.x+(pe.x-B.x)*q,T.y=B.y+(pe.y-B.y)*q,T.power=se+(ee-se)*q}B.copy(pe)}z.copy(Y),Z=Ie,se=ee,he=J;for(let ae of D){let te=Ie-ae.t;if(te<0||te>=1.52)continue;let I=ae.power,T=1.3+te*4.5;R(ae.x,ae.y,te,I,1,0,T,T);for(let q of ae.particles){let re=q.kind===2,Me=q.kind===1,F=re?.8+q.h*.71:Me?.29+q.h*.48:.34+q.h*.67;if(te>=F)continue;let K=te/F,le=(1-Ys(.31,1,K))*I,Re=q.radius+q.v*te*(1-.28*K),xe=q.c*q.v,ce=q.s*q.v,Ee=re?.14+te*(1.8+q.h*2.24):.041+te*(F-te)*(Me?10:7.9),We=re?.29+q.size*.49+te*.89:Me?.017+q.size*.031:.024+q.size*.062,Ze=re?.156:Me?.95:.69;V(ae.x+Re*q.c+(re?te*te*.86:0),ae.y+Re*q.s,Ee,We,xe,ce,re?2:(F-2*te)*7.9,Ze*le,q.kind,1-Ys(.01,.44,te),q.id)}}A.finish(U),M.finish(L),e.visible=U+L>0}return _e.group=e,_e}function Cd(i){let{position:e,occlusion:t,surface:n}=i.attributes,s=e.array,r=i.index.array,o=new Uint32Array(e.count),a=new Map,l=new Map,c=e.count+r.length,h=new Float32Array(c*3),d=new Float32Array(c),u=new Uint8Array(c),f=new Uint8Array(e.count),p=new Float32Array(3*e.count),g=new Uint32Array(4*r.length),m=0,x=0;for(let w=0;w<e.count;w++){let v=s[3*w],y=s[3*w+1],P=s[3*w+2],b=v+","+y+","+P,C=a.get(b);C===void 0&&(C=m++,a.set(b,C),h[C*3]=v,h[C*3+1]=y,h[C*3+2]=P,u[C]=n.array[w]),d[C]+=t.array[w],f[C]++,o[w]=C}let _=m;for(let w=0;w<m;w++)d[w]/=f[w],f[w]=0;function S(w,v,y){let P=Math.min(w,v)*_+Math.max(w,v),b=l.get(P);if(b===void 0){b=m++,l.set(P,b);for(let C=0;C<3;C++){let D=h[3*w+C],L=h[3*v+C];h[3*b+C]=(D+L)*.5,p[3*w+C]+=L,p[3*v+C]+=D}f[w]++,f[v]++,d[b]=(d[w]+d[v])*.5,u[b]=u[w]}for(let C=0;C<3;C++)h[b*3+C]+=.088*(h[y*3+C]-.5*(h[w*3+C]+h[v*3+C]));return b}function E(w,v,y){g[x++]=w,g[x++]=v,g[x++]=y}for(let w=0;w<r.length;w+=3){let v=o[r[w]],y=o[r[w+1]],P=o[r[w+2]],b=S(v,y,P),C=S(y,P,v),D=S(P,v,y);E(v,b,D),E(y,C,b),E(P,D,C),E(b,C,D)}for(let w=0;w<_;w++){let v=.31/f[w];for(let y=0;y<3;y++)h[3*w+y]=h[3*w+y]*.69+v*p[3*w+y]}let{sin:A,cos:M}=Math;for(let w=0;w<m;w++){let v=h[3*w],y=h[3*w+1],P=h[3*w+2],b=.89*P+.13*v-.25*y+.45*A(.8*v+.64*y),C=A(b+.34*M(1.65*P+.42*y)),D=.25*A(v*1.3+y*.52+.4*P)+.16*C+.073*M(v*2.61-y*1.49+P*2.07);h[3*w]+=D+.11*A(1.2*y+.63*P),h[3*w+1]+=.32*M(v*.76-y*.94+P*.46)+.12*C+.09*A(b*2.67+v),h[3*w+2]+=.19*M(v*1.36+y*.7)+.13*A(y*2.12+v*.29+P*.7)}i.setAttribute("position",new Tt(h.slice(0,3*m),3)),i.setAttribute("occlusion",new Vn(d.subarray(0,m),1,!0)),i.setAttribute("surface",new Tt(u.slice(0,m),1)),i.setIndex(new Tt(g,1)),i.deleteAttribute("normal"),i.computeVertexNormals()}var bs=`
 uniform float time;
 float gustAt(vec2 p){
   vec2 q=vec2(dot(p,vec2(.093,.047)),dot(p,vec2(.042,-.116)));
   float front=sin(q.x-time*1.18+.51*sin(q.y-time*.32));
   return .67*front+.33*sin(q.x*2.17+q.y*.49-time*2.57);
 }
`;function js(i,e,t){return .132*Math.sin(.142*i+.076*e-1.26*t)+.081*Math.sin(.063*i-.218*e-1.51*t+.73)+.041*Math.sin(.305*i+.137*e-1.81*t)}var{abs:Dh,cos:oi,sin:Qi,min:O3,max:jc,floor:Ms,sqrt:Pd}=Math,{lerp:Lh,smoothstep:ai,clamp:V3}=lt;function Kn(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var G3=Kn(71981),Zc=Float32Array.from({length:256*256},G3);function In(i,e){let t=Ms(i),n=Ms(e),s=i-t,r=e-n,o=t&255,a=t+1&255,l=(n&255)<<8,c=(n+1&255)<<8;return Lh(Lh(Zc[o+l],Zc[a+l],s*s*(3-2*s)),Lh(Zc[o+c],Zc[a+c],s*s*(3-2*s)),r*r*(3-2*r))}function H3(i,e,t){let n=(a,l)=>1-2*Dh(In(a,l)-.5),s=i.length/3,r=new Float32Array(s),o=new Float32Array(s);for(let a=0;a<s;a++)r[a]=i[a*3+2];for(let a=0;a<4;a++){for(let c=0;c<s;c++){let h=c%e,d=h?c-1:c+e-1,u=h===e-1?c-e+1:c+1,f=c>=e?c-e:c,p=c+e<s?c+e:c;o[c]=r[c]*.36+(r[d]+r[u])*.18+(r[f]+r[p])*.14}let l=r;r=o,o=l}for(let a=0;a<s;a++){let l=a*3,c=i[l],h=i[l+1],d=r[a],u=ai(d,-25,65),f=In(c*.012,h*.013)-.5,p=Math.sqrt(c*c+h*h),g=1/(1+t*.32),m=c*g,x=h*g,_=m*(.56+109/p)+24*f,S=x*(.56+109/p)+16*(In(.009*m,.015*x)-.5),E=1-2*Dh(In(_*.023,S*.022)-.5),A=1-2*Dh(In(_*.048+.15*f,S*.048)-.5),M=In(c*.006,h*.005),w=c*(310/p+.175),v=h*(310/p+.175),y=In(.049*w+f*.46,.05*v-.28*f)-.5,b=(1-Math.sqrt(.004+y*y)*2-.51)*(.49+M),C=(E-.55)*(6.4+t*7.9)+(A-.54)*(1.62+t*1.3)+b*(4.75+t*4.23),D=n(.012*w+f*.28,.013*v+M*.52),L=n(.027*w+.61*f,.031*v+.007*d),U=ai(h/p,.75,.985),V=.67+.49*In(.006*w,.006*v+4),R=t*ai(d,8,75)*(V*((D-.38)*30+(L-.53)*14+4.6*b)-U*9);i[l+2]=d+u*(C+t*(6+24*M))+R}}var W3=`
 attribute vec3 meadow;
 varying vec3 P,N,w;
 void main(){
   P=position;N=normal;w=meadow;
   gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,q3=`
 uniform sampler2D grain,rootsMap,rockVeins;
 uniform float exposure,day,mirrored,sunset;
 uniform vec3 sun,sunlight;
 varying vec3 P,N,w;
 void main(){
  if(mirrored>.5&&P.z< -27.99)discard;
  vec3 normal=normalize(N);
  vec2 uv=vec2(P.x-.41*P.y,.68*P.y+.67*P.z);
  vec3 wgt=pow(abs(normal),vec3(2.8));wgt/=dot(wgt,vec3(1.));
  vec3 r=P*vec3(.0052,.0052,.0098);
  vec3 patches=wgt.x*texture2D(grain,r.yz).rgb+wgt.y*texture2D(grain,r.xz+.34).rgb+wgt.z*texture2D(grain,r.xy+.68).rgb;
  vec3 Q=P*vec3(.009,.009,.014)+patches.r*.076;
  vec4 cx=texture2D(rockVeins,Q.yz+.7);
  vec4 cy=texture2D(rockVeins,Q.xz+.28);
  vec4 cz=texture2D(rockVeins,Q.xy);
  vec4 joints=cx*wgt.x+cy*wgt.y+cz*wgt.z;
  vec3 facet=vec3(0.,cx.ba-.5)*wgt.x+vec3(cy.b-.5,0.,cy.a-.5)*wgt.y+vec3(cz.ba-.5,0.)*wgt.z;
  // Quartz seams and warped, oblique bedding continue across steep faces.
  vec2 fold=vec2(P.x-.72*P.y,P.z+.165*P.x+.078*P.y);
  vec4 ledge=texture2D(rockVeins,fold*vec2(.0038,.011)+.033*patches.r);
  vec4 grit=texture2D(rockVeins,uv*.034+.082*patches.r);
  vec3 strata=texture2D(grain,vec2(P.x+.44*P.y,P.z-.12*P.x+2.2*patches.r)*vec2(.021,.078)).rgb;
  vec3 rock=texture2D(grain,uv*.082+patches.r*.074).rgb;
  float broken=.14*strata.r+.19*rock.r+.34*joints.r+.14*grit.r+.19*ledge.r;
  float cracks=(1.-smoothstep(.015,.175,joints.g))*.23+(1.-smoothstep(.02,.27,ledge.g))*.24;
  float height=P.z+16.*(patches.r-.45)+17.*(broken-.5)+7.*(joints.r-.5);
  float cliff=1.-smoothstep(.47,.9,normal.z+broken*.55-.28);
  float scree=smoothstep(30.,95.,height);
  float exposed=max(scree,cliff);
  vec3 worn=facet*.77+vec3(ledge.b-.5,.5-ledge.b,ledge.a-.5)*.41;
  vec3 k=normalize(normal+worn*(.19+.75*exposed)+vec3((strata.gb-.5)*.68+(rock.gb-.5)*.61,.26*(broken-.5)));

  float sunward=dot(k,sun);
  float lit=smoothstep(-.27,.86,sunward)*(.15+.85*w.y);
  float shade=texture2D(rootsMap,P.xy/1024.+.5).r;
  float g=(.8+.26*patches.r+.48*(broken-.43))*(1.-shade*.48)*(.71+.29*w.y);
  // Surface-scale grit and damp streaks stay in place as the eye
  // descends from the towers to just above the water.
  float close=1.-smoothstep(85.,325.,distance(cameraPosition,P));
  vec2 bankUV=vec2(P.x-.57*P.y,.72*P.y+P.z);
  vec3 silt=texture2D(grain,bankUV*.29+.038*joints.r).rgb;
  float scuff=texture2D(grain,fold*vec2(.089,.025)+.041*ledge.r).r;
  g*=1.+close*((silt.r-.46)*.54+(scuff-.46)*.42);
  vec3 moor=mix(vec3(.222,.292,.165),vec3(.449,.405,.227),smoothstep(.28,.78,w.z+.33*(patches.r-.5)));
  vec3 heath=mix(moor,vec3(.137,.229,.131),max(0.,w.x)*.94);
  vec3 granite=mix(vec3(.159,.173,.19),vec3(.52,.489,.446),smoothstep(.24,.731,broken));
  granite*=1.-cracks;
  vec3 base=mix(heath,granite,exposed);
  if(w.x<0.){
    float moss=smoothstep(.32,.84,normal.z+(patches.r-.45)*1.7+.45*(silt.r-.45));
    base=mix(granite*vec3(.82,.86,.9),moor*.71,moss*.83);
  }
  // Snow persists in gullies and sheltered shelves, with thin dark ribs
  // breaking the snow line. Low banks expose a narrow strip of wet shingle.
  float bank=P.z+28.+.93*(grit.r-.46)+1.9*(patches.r-.5);
  float gravel=(1.-smoothstep(.35,2.25,bank))*smoothstep(.27,.81,normal.z);
  vec3 beach=mix(vec3(.194,.172,.128),vec3(.54,.502,.398),smoothstep(.09,1.67,bank));
  if(w.x>=0.)base=mix(base,beach*(.56+.94*grit.r),gravel);
  base*=.56+.44*smoothstep(-.25,.91,bank);
  float ice=smoothstep(114.,144.,height+27.*normal.z+18.*(1.-w.y)+36.*(ledge.r-.51))
     *smoothstep(.63,1.02,normal.z+.32*broken+.15*ledge.r-.52*cracks);
  base=mix(base,vec3(.89,.933,.988),ice);
  vec3 col=base*mix(vec3(.38,.475,.62),vec3(1.24,1.11,.95),lit)*g;
  col+=vec3(.022,.045,.08)*(.88-.65*lit);
  float d=length(cameraPosition-P);
  float air=.05+.32*smoothstep(95.,665.,d)+.15*smoothstep(370.,900.,d);
  col=mix(col,vec3(.344,.47,.61)+.094*max(normal.z,0.),air);
  float lightCone=pow(max(0.,dot(normalize(P-cameraPosition),sunlight)),11.);
  float farAir=smoothstep(140.,610.,d);
  float bronze=lit*(.35+.65*k.z);
  vec3 dusk=col*mix(vec3(.85,.68,.84),vec3(1.51,.87,.56),bronze);
  dusk=mix(dusk,vec3(.42,.263,.331)+vec3(.36,.143,.03)*lightCone,farAir*.58);
  dusk+=vec3(.28,.119,.05)*lightCone*farAir+vec3(.053,.014,.023);
  col=mix(col,dusk,sunset);
  col*=mix(vec3(.46,.53,.71),vec3(1.),day)*sqrt(exposure/.86);
  gl_FragColor=vec4(col,1.);
 }`;function X3(i){let e=document.createElement("canvas");e.width=1536,e.height=512;let t=e.getContext("2d");t.lineCap="round";let n=(r,o,a,l,c,h)=>{let d=V3(Ms(h*255),12,255);t.strokeStyle="rgb("+d+","+d+","+d+")",t.lineWidth=c,t.beginPath(),t.moveTo(r,o),t.lineTo(a,l),t.stroke()};for(let r=0;r<8;r++){let o=(r+.5)*192,a=(i()-.5)*20;if(t.save(),t.beginPath(),t.rect(o-94,2,188,508),t.clip(),n(o,501,o+a,12,5,.17),r<6){let l=14+r%4;for(let c=l;c>=0;c--){let h=c/l,d=20+h*(374+14*oi(r*3)),u=(78+7*Qi(r*3))*h**(.71+.15*oi(r));for(let f=0;f<7;f++){let p=6.283*(f+i()*.56)/7+c*2.399,g=o+a*(1-d/512),m=d+(i()-.5)*19,x=(.62+i()*.4)*u,_=oi(p)*x,S=(.28+.32*i())*x+Qi(p)*7,E=.47-.15*oi(p)+.1*Qi(p)+.19*(1-h)+.13*(i()-.5);n(g,m,g+_,m+S,2.7,E*.52);for(let A=0;A<17;A++){let M=(A+i())/17,w=g+_*M,v=m+S*M+5*Qi(3.14*M),y=(.64+.45*i())*(1-.64*M)*(10+x*.23),P=E*(.77+.43*M+.22*i());n(w,v,w+y*(.49*oi(p)+i()-.5),v+y*i()*.78,2.4+i()*2.9,P*.67),n(w,v,w+y*(.63*oi(p)+i()-.5),v-y*(.3+i()*.52),2+i()*2.7,P),A%2===0&&n(w,v,w+y*(.65*oi(p)+i()-.5),v-y*.72,1.6,P*1.2)}}}}else{let l=[];for(let c=0;c<52;c++){let h=c*2.399,d=Pd(i()),u=o+oi(h)*d*63,f=212+Qi(h)*d*139,p=o+(u-o)*.38,g=351+(f-250)*.46;n(o,414,p,g,3.3,.24),n(p,g,u,f,2.2,.33),l.push([u,f,14+i()*17])}l.sort((c,h)=>h[1]-c[1]);for(let[c,h,d]of l){let u=.46+.16*i()-.15*(c-o)/72-.21*(h-218)/140;for(let f=0;f<80;f++){let p=i()*6.283,g=Pd(i()),m=c+d*g*oi(p),x=h+d*g*Qi(p),_=u+.3*(i()-.5)-.13*g*oi(p)-.24*g*Qi(p);n(m,x,m+i()*5-2,x+i()*7,2.4+i()*6,_)}}}t.restore()}let s=new an(e);return s.anisotropy=2,s}function Y3(i,e,t){let n=Kn(72561),s=i.attributes.position.array,r=i.index.array,o=i.attributes.normal.array,a=i.attributes.meadow.array,l=[],c=[],h=[];for(let f=0;f<r.length;f+=3){let p=r[f]*3,g=r[f+1]*3,m=r[f+2]*3;if(s[p+2]<-31||s[p+2]>58)continue;let x=n(),_=(1-x)*n(),S=1-x-_,E=s[p+2]*x+s[g+2]*_+s[m+2]*S;if(E<-28.65)continue;let A=E<-24.5;if(!A&&(o[p+2]>.8||a[p]>.51))continue;let M=s[p]*x+s[g]*_+s[m]*S,w=s[p+1]*x+s[g+1]*_+s[m+1]*S,v=In(M*.061,w*.061);if(n()>(A?.34:.1)*ai(v,.26,.7))continue;let y=(A?.42:.89)+(A?1.66:3.25)*n()**2,P=Math.atan2(o[p+1],o[p])+(n()-.5)*.77,b=oi(P),C=Qi(P),D=y*(.38+n()*.63),L=l.length/3;for(let U=0;U<3;U++)for(let V=0;V<6;V++){let R=V*1.04719755+.31*n(),z=y*(U===0?1.06:U===1?.94:.64)*(.81+.31*n()),B=z*oi(R)*(A?1:1.48),Z=z*Qi(R)*.56;if(l.push(M-B*C+Z*b,w+B*b+Z*C,E+(U===0?-y*1.18:U===1?D*.29:D*.72)+D*(n()-.5)*.36-Z*.24),h.push(-1,(U===0?.34:U===1?.73:1)*a[p+1],a[p+2]),U===0)continue;let se=L+U*6+V,he=L+U*6+(V+1)%6;c.push(se-6,se,he,he,he-6,se-6)}for(let U=1;U<5;U++)c.push(L+12,L+13+U,L+12+U);t(M,w,y*1.55,y*1.68)}let d=new gt;d.setAttribute("position",new Ke(l,3)),d.setAttribute("meadow",new Ke(h,3)),d.setIndex(c),d.computeVertexNormals();let u=new ct(d,e);return u.name="Highland outcrops and water-worn shelves",u}function j3(i){let e=i.geometry,t=e.attributes.position,n=e.index.array,s=Array.from({length:16},()=>({indices:[],box:new kn})),r=new oe;for(let o=0;o<n.length;o+=3){r.fromBufferAttribute(t,n[o]);let a=s[Ms(Math.atan2(r.y,r.x)*8/Math.PI+8)%16];a.indices.push(n[o],n[o+1],n[o+2]),a.box.expandByPoint(r),a.box.expandByPoint(r.fromBufferAttribute(t,n[o+1])),a.box.expandByPoint(r.fromBufferAttribute(t,n[o+2]))}for(let o=0;o<s.length;o++){let{indices:a,box:l}=s[o],c=new gt;for(let[h,d]of Object.entries(e.attributes))c.setAttribute(h,d);c.setIndex(a),c.boundingSphere=l.getBoundingSphere(new Sn),o===0?i.geometry=c:i.add(new ct(c,i.material))}}function Rd(i,e){let t=Kn(83110),n=[],s=[],r=[],o=1536,a=new Uint8Array(o*o);function l(v,y,P,b){let C=o/1024,D=(v+512)*C,L=(y+512)*C,U=(P*.69+.24)*C,V=(b*.47+.39)*C,R=Math.ceil(U+V);if(!(D<R||D>=o-R||L<R||L>=o-R))for(let z=-R;z<=R;z++)for(let B=-R;B<=R;B++){let Z=(B*.812+z*.584)/V-.52,se=(B*.584-z*.812)/U,he=1-Z*Z-se*se;if(he>0){let fe=(Ms(L)+z)*o+Ms(D)+B;a[fe]=O3(245,a[fe]+he*208)}}}let c=new on(a,o,o,ni);c.generateMipmaps=!0,c.minFilter=cn,c.magFilter=Et,c.needsUpdate=!0,e.rootsMap={value:c};let h=new at({vertexShader:W3,fragmentShader:q3,side:pt,uniforms:e}),d=i.filter(v=>v.name.includes("Distant ranges"));d.forEach(({geometry:v},y)=>{let P=v.attributes.position.array,b=P.length/3,C=v.index.array,D=new Float32Array(P.length),L=[1e3,860,740][y];H3(P,L,y);for(let z=0;z<b;z++){let B=z*3,Z=P[B],se=P[B+1],he=P[B+2],fe=In(Z*.017,se*.018)-.5,_e=.57*In(Z*.034,se*.035)+.24*In(Z*.088+18,se*.08)+.19*In(Z*.011,se*.012);D[B]=ai(_e,.19,.685)*(1-ai(he+16*fe,16,59))*(1-ai(z/L,46,70)),D[B+2]=.6*In(.019*Z+8,.018*se)+.4*In(.042*Z,.045*se)}v.attributes.position.needsUpdate=!0,v.deleteAttribute("normal"),v.computeVertexNormals();let U=v.attributes.normal.array,V=new Float32Array(512*512).fill(-100),R=(z,B)=>(B*.25+256|0)*512+(z*.25+256|0);for(let z=0;z<P.length;z+=3){let B=R(P[z],P[z+1]);V[B]=jc(P[z+2],V[B])}for(let z=0;z<P.length;z+=3){let B=0;for(let pe=7;pe<=105;pe+=7){let we=V[R(P[z]-.92*pe,P[z+1]-.66*pe)]??-100;B=jc(B,(we-P[z+2]-.68*pe)/pe)}let Z=z/3,se=Z%L,he=4,fe=P[z+(se<he?L-he:-he)*3+2],_e=P[z+(se+he>=L?he-L:he)*3+2],Ie=P[z-3*he*L+2]??P[z+2],Y=P[z+3*he*L+2]??P[z+2],ie=((fe+_e+Ie+Y)*.25-P[z+2])/(3+y*1.5);D[z+1]=(1-.8*ai(B,.02,.49))*(1-.48*ai(ie,-.12,1.3)),D[z]*=ai(U[z+2],.38,.77)}if(v.setAttribute("meadow",new Tt(D,3)),d[y].material=h,!(y>1))for(let z=0;z<C.length;z+=3){let B=C[z]*3,Z=C[z+1]*3,se=C[z+2]*3,he=P[B+2],fe=D[B];if(he<-27.7||fe<.03||t()>(y?.26:.8)*fe)continue;let _e=t(),Ie=(1-_e)*t(),Y=1-_e-Ie,ie=P[B]*_e+P[Z]*Ie+P[se]*Y,pe=P[B+1]*_e+P[Z+1]*Ie+P[se+1]*Y,we=he*_e+P[Z+2]*Ie+P[se+2]*Y;if(we<-27.72)continue;let be=In(ie*.047,pe*.053),$=t()<(we<8?.085+.34*be:.095)?6+(t()*2|0):t()*6|0,ue=($>=6?4.15:5.77)*(.43+t()*.97)*(.79+fe*.47)*(1-ai(we,18,49)*.49),X=ue*($>=6?.63+t()*.32:.38+t()*.224),O=jc(0,-.71*U[B]-.51*U[B+1]+.52*U[B+2])*D[B+1],H=t()*.53+be*.47,j=D[B+2],Q=$<6?[.107+.093*H,.205+.098*H,.166-.066*H]:[.156+.144*j,.239+.125*H,.106+.045*H];y||l(ie,pe,X,ue),n.push(ie,pe,we-.31),s.push(X,ue,$,O);let N=.78+.31*t();if(r.push(Q[0]*N,Q[1]*N,Q[2]*N),!y&&we>-27.3&&t()<.24){let ee=.12+t()*.7,J=(1-ee)*t(),ae=1-ee-J,te=P[B+2]*ee+P[Z+2]*J+P[se+2]*ae;if(te<-27.6)continue;let I=P[B]*ee+P[Z]*J+P[se]*ae,T=P[B+1]*ee+P[Z+1]*J+P[se+1]*ae,q=.96+t()*1.68;n.push(I,T,te-.16),s.push(q*(.85+.5*t()),q,6+Ms(t()*2),O*.81),r.push(.174+.04*j,.259+.045*H,.092+.042*H),l(I,T,q,q)}}});let u=Kn(13457),f=d[0].geometry,p=f.index.array,g=f.attributes.position.array,m=f.attributes.normal.array,x=f.attributes.meadow.array;for(let v=0;v<p.length;v+=3){let y=3*p[v],P=3*p[v+1],b=3*p[v+2];if(g[y+2]<-29||g[y+2]>-15||m[y+2]<.52)continue;let C=In(g[y]*.084,g[y+1]*.097);if(u()>ai(C,.28,.78)*.65)continue;let D=jc(0,-.71*m[y]-.51*m[y+1]+.52*m[y+2])*x[y+1];for(let L=0;L<3;L++){let U=u(),V=(1-U)*u(),R=1-U-V,z=g[y]*U+g[P]*V+g[b]*R,B=g[y+1]*U+g[P+1]*V+g[b+1]*R,Z=g[y+2]*U+g[P+2]*V+g[b+2]*R;if(Z<-27.62)continue;let se=.64+u()**2*2.14;n.push(z,B,Z-se*.18),s.push(se*(1.12+.52*u()),se,6+(u()*2|0),D),r.push(.136+C*.083,.228+u()*.06,.094+C*.04),l(z,B,se*1.32,se*1.04)}}let _=[],S=[];for(let v=0;v<2;v++){let y=v*4;_.push(-.5,0,v,.5,0,v,.5,1,v,-.5,1,v),S.push(y,y+1,y+2,y+2,y+3,y)}let E=new at({side:pt,alphaToCoverage:!0,uniforms:{...e,crowns:{value:X3(t)}},vertexShader:`
   ${bs}
   uniform float sunset;uniform vec3 sunlight;
   attribute vec3 centre,tint;
   attribute vec4 form;
   varying vec2 st;varying vec3 leaf;varying float air;varying vec2 tintAir;
   void main(){
    float angle=dot(centre.xy,vec2(2.13,5.61))+position.z*1.57079633;
    vec2 side=vec2(cos(angle),sin(angle));
    float x=position.x;
    vec3 p=centre+vec3(side*x*form.x,position.y*form.y);
    float d=length(centre-cameraPosition);
    float wind=gustAt(centre.xy);
    float sway=(.008+.031*wind)*(1.-smoothstep(145.,420.,d));
    p.xy+=vec2(.9,.44)*sway*position.y*form.y;
    air=.037+.41*smoothstep(95.,665.,d)+.18*smoothstep(370.,900.,d);
    float edge=clamp(.5+position.x*dot(side,vec2(-.81,-.58)),0.,1.);
    leaf=tint*(.42+.84*position.y)*(.76+.66*form.w)*(.66+.65*edge);
    leaf*=mix(vec3(.88,.964,1.08),vec3(1.09,1.,.84),form.w);
    leaf*=mix(vec3(1.),vec3(1.24,.98,.82),sunset*form.w);
    tintAir=vec2(smoothstep(140.,610.,d),pow(max(0.,dot(normalize(centre-cameraPosition),sunlight)),11.));
    float species=form.z<6.?mod(form.z+position.z*3.,6.):6.+mod(form.z+position.z,2.);
    st=vec2((.5+x+species)/8.,position.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   uniform sampler2D crowns;uniform float exposure,day,sunset;
   varying vec2 st;varying vec3 leaf;varying float air;varying vec2 tintAir;
   void main(){
    vec4 tree=texture2D(crowns,st,-.28);if(tree.a<.24)discard;
    vec3 col=leaf*(.34+1.38*tree.r/max(tree.a,.37))+vec3(.017,.034,.051);
    col=mix(col,vec3(dot(col,vec3(.23,.61,.16))),.22);
    col=mix(col,vec3(.395,.52,.65),air);
    vec3 dusk=mix(col*vec3(1.16,.77,.78),vec3(.42,.263,.331)+vec3(.36,.143,.03)*tintAir.y,tintAir.x*.58);
    dusk+=vec3(.28,.119,.05)*tintAir.y*tintAir.x+vec3(.053,.014,.023);
    col=mix(col,dusk,sunset);
    col*=mix(vec3(.46,.53,.71),vec3(1.),day)*sqrt(exposure/.86);
    gl_FragColor=vec4(col,smoothstep(.24,.51,tree.a));
   }`}),A=new Ht,M=Array.from({length:16},()=>[]);A.add(Y3(d[0].geometry,h,l)),d.forEach(j3),A.name="Highland woods \u2022 spruce, alder and birch";for(let v=0;v<n.length/3;v++){let y=Math.atan2(n[3*v+1],n[3*v]);M[Ms(y*8/Math.PI+8)%16].push(v)}let w=new oe;for(let v of M){if(!v.length)continue;let y=new nn;y.setAttribute("position",new Ke(_,3)),y.setIndex(S),y.instanceCount=v.length;for(let[b,C,D]of[["centre",n,3],["form",s,4],["tint",r,3]]){let L=new Float32Array(v.length*D),U=0;for(let V of v)for(let R=0;R<D;R++)L[U++]=C[V*D+R];y.setAttribute(b,new kt(L,D))}let P=new kn;for(let b of v)P.expandByPoint(w.fromArray(n,3*b));y.boundingSphere=P.expandByScalar(12).getBoundingSphere(new Sn),A.add(new ct(y,E))}return A}var{abs:Ni,min:zr,max:Nr,cos:ws,sin:zi,floor:Nh,ceil:Id,sqrt:Z3,PI:J3}=Math,Lo=2*J3,Fh=new WeakMap;function zh(i,e){if(Fh.has(e))return Fh.get(e);let t=768,n=t/256,s=new Float32Array(t*t).fill(-40);for(let l of i.filter(c=>/^(Talus|Weathered basalt)/.test(c.name))){let c=l.geometry,h=c.attributes.position.array,d=c.index.array;for(let u=0;u<d.length;u+=3){let f=3*d[u],p=3*d[u+1],g=3*d[u+2],m=(h[f]+128)*n,x=(h[f+1]+91)*n,_=(h[p]-h[f])*n,S=(h[p+1]-h[f+1])*n,E=(h[g]-h[f])*n,A=(h[g+1]-h[f+1])*n,M=_*A-E*S;if(Ni(M)<1e-4)continue;let w=Nr(0,Nh(m+zr(0,_,E))),v=zr(t-1,Id(m+Nr(0,_,E))),y=Nr(0,Nh(x+zr(0,S,A))),P=zr(t-1,Id(x+Nr(0,S,A)));for(let b=y;b<=P;b++)for(let C=w;C<=v;C++){let D=((C-m)*A-(b-x)*E)/M,L=((b-x)*_-(C-m)*S)/M;if(D<0||L<0||D+L>1)continue;let U=C+t*b;s[U]=Nr(s[U],h[f+2]*(1-D-L)+h[p+2]*D+h[g+2]*L)}}}let r=new Uint8Array(s.length);for(let l=0;l<r.length;l++)r[l]=s[l]>-28?255:0;for(let l of[1,-1])for(let c=t+1;c<r.length-t-1;c++){let h=l>0?c:r.length-1-c;r[h]=Nr(r[h],r[h-l]-13,r[h-t*l]-13,r[h-t*l-1]-18,r[h-t*l+1]-18)}let o=new on(r,t,t,ni);o.magFilter=Et,o.minFilter=cn,o.generateMipmaps=!0,o.needsUpdate=!0,e.shore.value=o;let a=(l,c)=>s[Math.round((c+91)*n)*t+Math.round((l+128)*n)]??-40;return Fh.set(e,a),a}function $3(){let i=Kn(681),e=document.createElement("canvas");e.width=1024,e.height=384;let t=e.getContext("2d");function n(r,o,a,l,c,h=!1){let d=zr(255,c*255|0);t.fillStyle="rgb("+d+","+(h?255:0)+",0)",t.beginPath(),t.ellipse(r,o,a,a*(h?.67:.35),l,0,Lo),t.fill()}for(let r=0;r<4;r++){let o=r*256+128;t.save(),t.beginPath(),t.rect(r*256+2,2,252,380),t.clip();for(let a=0;a<18;a++){let l=o+(i()-.5)*195,c=23+i()*143+.65*Ni(l-o),h=(i()-.5)*66;t.lineWidth=2.4,t.strokeStyle="rgb(95,0,0)",t.beginPath(),t.moveTo(o,384),t.quadraticCurveTo((l+o)*.5+h,c+138,l,c),t.stroke();for(let d=0;d<57;d++){let u=.12+.88*i(),f=o+(l-o)*u+2*u*(1-u)*h,p=384+(c-384)*u,g=i()>.5?1:-1,m=(.38+i())*(1-.61*u)*35;n(f+g*m,p-m*.91,m*.41+2.8,-g*(.38+i()*.79),.17+.41*u+.4*i())}if(r===1||r===2)for(let d=0;d<16;d++){let u=d*2.4,f=Z3(i())*13;n(l+ws(u)*f,c+zi(u)*f-d*.67,3+4*i(),u,.6+.4*i(),!0)}}t.restore()}let s=new an(e);return s.anisotropy=2,s.premultiplyAlpha=!0,s}var K3=`
 ${bs}
 attribute vec4 patchRoot;
 attribute vec4 crop;
 varying vec2 st;
 varying vec3 tint;
 varying float type;
 varying vec4 sunPos;
 uniform mat4 sunMatrix;
 uniform vec3 eyePoint;
 uniform float sunset;
 void main(){
  vec3 p=position;
  float h=patchRoot.w,angle=crop.x;
  float gust=gustAt(patchRoot.xy);
  float tip=uv.y*uv.y;
  float flick=sin(4.42*time+angle+patchRoot.x+patchRoot.y*.74+2.*p.x);
  p.xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xy*crop.y;
  vec3 v=patchRoot.xyz-eyePoint;
  float slip=1.-smoothstep(.25,32.,dot(v,v));
  p.xy+=tip*(vec2(.88,.48)*(.023+.105*gust+.037*flick)+.049*slip*v.xy)*(h<0.?.58:1.);
  p.z-=tip*(.025*gust*gust+.06*slip);
  p.z*=h<0.?-1.:1.;
  vec3 world=patchRoot.xyz+abs(h)*p;
  float l=.39+.72*uv.y+.026*tip*flick-.115*dot(p.xy,vec2(.8,.6));
  tint=mix(vec3(.115,.205,.122),vec3(.305,.335,.139),crop.w)*l;
  tint*=mix(vec3(1.),vec3(1.19,.95,.82),sunset);
  type=crop.z;
  st=vec2((crop.z+.006+.988*uv.x)*.25,.003+.994*uv.y);
  sunPos=sunMatrix*vec4(world,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`,Q3=`
 uniform sampler2D sprays,depthMap;
 uniform float exposure,day;
 varying vec2 st;varying vec3 tint;varying float type;varying vec4 sunPos;
 void main(){
  vec4 m=texture2D(sprays,st);float fw=min(.155,.024+.46*fwidth(m.a));
  float alpha=smoothstep(.22-fw,.22+fw,m.a);
  if(alpha<.015)discard;
  vec3 c=mix(tint,type<1.5?vec3(.717,.467,.154):vec3(.617,.313,.438),smoothstep(.07,.68,m.g));
  vec3 sun=sunPos.xyz*.5+.5;
  float lit=.52+.48*smoothstep(-.003,0.,texture2D(depthMap,clamp(sun.xy,.001,.999)).r-sun.z+.00066);
  c*=lit*(.39+1.14*m.r/max(m.a,.33));
  c+=vec3(.008,.026,.037);
  gl_FragColor=vec4(c*mix(vec3(.48,.53,.7),vec3(1.),day)*sqrt(exposure/.86),alpha);
 }`;function ev(i,e){let t=new nn,n=[],s=[],r=[];for(let o=0;o<6;o++){let a=o*2.399,l=ws(a),c=zi(a),h=o%2?.64:.31;for(let u of[0,1])for(let f of[-1,1])n.push(u*h*l-f*.41*c,u*h*c+f*.41*l,u*(.97-.24*h)-.06),s.push(f*.5+.5,u);let d=4*o;r.push(d,d+1,d+2,d+2,d+1,d+3)}return t.setIndex(r),t.setAttribute("position",new Ke(n,3)),t.setAttribute("uv",new Ke(s,2)),t.setAttribute("patchRoot",new kt(new Float32Array(i),4)),t.setAttribute("crop",new kt(new Float32Array(e),4)),t.instanceCount=i.length/4,t.boundingSphere=new Sn(new oe(0,-62,-9),217),t}function Dd(i,e,t,n){let s=Kn(42037),r=zh(e,t),o=[],a=[],l=[];function c(w,v,y,P,b=0,C=1){o.push(w,v,y,P),a.push(s()*Lo,C*(.73+.56*s()),b,s())}for(let w=0;w<8300;w++){let v=s()*Lo,y=.78+.47*s(),P=ws(v),b=zi(v),C=73*y*P,D=39+82*y*b,L=r(C,D);if(L<-27.9||Ni(C)<7.9&&D<0||Ni(C)<16&&D>79)continue;let U=r(C+.74*P,D+.74*b),V=r(C-.53*P,D-.53*b),R=L-U;if(L<-1.6&&R>.34&&s()<.82){let Z=.18+s()**2*1.17;l.push([C,D,L,Z]),R>3.2&&L>-19&&s()<.66&&c(C+.34*P,D+.34*b,L+.065,-zr(3.2,R)*(.28+s()*.58),3,.38)}if(L<-20.8||Ni(V-L)>1.65||R<-1||R>4||s()>.79)continue;let z=(.26+s()**2*1.65)*(L<-14?.59:1),B=s()>.86?1:0;if(c(C,D,L,z,B),z>.89)for(let Z=0;Z<3;Z++){let se=C+s()*1.55-.75,he=D+s()*1.55-.75,fe=r(se,he);Ni(fe-L)<1.08&&c(se,he,fe,z*s()*.68+.23,B)}}for(let w of[-1,1]){for(let v=0;v<329;v++){let y=55.21+55.3*s(),P=w*(6.32+s()*.97),b=.34+.29*s()+.1*zi(y*2.12);c(P,y,.817,b,s()<.63?0:zi(y*1.21)>.15?1:2)}for(let v=0;v<107;v++){let y=w*(6.3+s()*23),P=-23-s()*12,b=r(y,P);b>-.8&&b<.25&&c(y,P,b,.42+.94*s(),s()<.16?1:0)}}let h=Kn(78111);for(let w of n.children){if(!w.name.startsWith("Silver firs"))continue;let v=w.geometry.attributes.root.array;for(let y=0;y<v.length;y+=4){let P=v[y],b=v[y+1],C=v[y+3],D=b<-121;if(!D&&Ni(P)<12.5||h()>.71)continue;let L=2+Nh(h()*5);for(let U=0;U<L;U++){let V=h()*Lo,R=.27+h()*C*.235,z=P+ws(V)*R,B=b+zi(V)*R,Z=D?0:r(z,B);(D?Ni(z)<3.94||B>-146.5||Ni(z)>4.5+(-B-145)*.26:Ni(Z-v[y+2])>1.08)||c(z,B,Z-.045,.27+h()**2*.81,h()<.93?0:2,.87+h()*.6)}}}let d=new ct(ev(o,a),new at({vertexShader:K3,fragmentShader:Q3,uniforms:{...t,sprays:{value:$3()}},side:pt,alphaToCoverage:!0}));d.name="Heather, gorse and trailing ivy",n.add(d);let u=[],f=[],p=[],g=new ao(1,0),m=new oe,x=new oe,_=new oe,S=g.attributes.position,E=g.attributes.normal;for(let[w,v,y,P]of l){let b=s()*Lo;x.set(P,P*(.66+.68*s()),P*(.37+.46*s()));for(let C=0;C<S.count;C++){m.fromBufferAttribute(S,C).multiply(x);let D=m.x*ws(b)-m.y*zi(b),L=m.y*ws(b)+m.x*zi(b);u.push(w+D,v+L,y+m.z+.19*D-.07*L),_.fromBufferAttribute(E,C).divide(x).normalize(),f.push(_.x*ws(b)-_.y*zi(b),_.y*ws(b)+_.x*zi(b),_.z),p.push(p.length)}}g.dispose();let A=new gt;A.setAttribute("position",new Ke(u,3)),A.setAttribute("normal",new Ke(f,3)),A.setAttribute("surface",new Vn(new Uint8Array(p.length).fill(47),1)),A.setAttribute("occlusion",new Vn(new Uint8Array(p.length).fill(183),1,!0));let M=new ct(A,e.find(w=>w.name.startsWith("Talus")).material);M.name="Loose basalt on the lower ledges",n.add(M)}function Ld(i,e,{underSeat:t=!1}={}){let n=[],s=[],r=[],o=[],a=[],l=2*Math.PI,{sin:c,cos:h,pow:d,sqrt:u,max:f,min:p}=Math,g=3598461,m=()=>(g=Math.imul(1664525,g)+1013904223>>>0)/4294967296,x=(R,z)=>R+(z-R)*m(),_=R=>Math.max(0,R-.56),S=R=>.062*_(R)+.143*_(R)**2,E=R=>.021+.037*lt.smoothstep(R,.569,.71)+.078*lt.smoothstep(R,.732,1.34)+f(0,R-.92)*.033,A=[.62,.4,.19],M=[.86,.63,.33],w=[.35,.185,.084],v=[.189,.085,.048];function y(R,z,B,Z,se,he,fe,_e,Ie=0){n.push(R,z,B),s.push(Z[0]*se,Z[1]*se,Z[2]*se),r.push(he,fe),o.push(_e,Ie)}function P(R,z,B,Z=!0){let se=n.length/3,he=R+(Z?0:1);for(let fe=0;fe<=z;fe++)for(let _e=0;_e<he;_e++)if(B(_e/R,fe/z,_e,fe),fe&&_e<R){let Ie=se+(fe-1)*he+_e,Y=se+(fe-1)*he+(_e+1)%he;a.push(Ie,Y,Y+he,Ie,Y+he,Ie+he)}}function b(R,z,B=1,Z=0,se=64){P(se,R.length-1,(he,fe,_e,Ie)=>{let Y=he*l,[ie,pe,we=1]=R[Ie],be=pe*(1+Z*h(Y*16));y(h(Y)*be,S(ie)+c(Y)*be,ie,z,we,Y,ie,B)})}function C(R,z,B,Z=M){let se=p(z*.27,.0019);b([[R,B-.0028,.57],[R+se,B-15e-5,1],[R+z*.5,B,1.09],[R+z-se,B-15e-5,.98],[R+z,B-.0027,.53]],Z)}t&&b([[.128,.0218],[.17,.0225],[.33,.0226],[.464,.0231],[.515,.0235]],[.43,.208,.104],0),b([[.502,.0234],[.507,.0256],[.536,.026],[.549,.029],[.56,.034],[.572,.0355],[.588,.0364],[.615,.045],[.637,.058],[.655,.062],[.67,.063]],A,1,.018);for(let[R,z,B]of[[.509,.005,.0268],[.537,.008,.0285],[.562,.008,.0369],[.58,.004,.0376],[.618,.006,.05],[.643,.011,.0628]])C(R,z,B);b([[.65,.061],[.66,.0635],[.72,.065],[.748,.0655],[.761,.061]],v,2);for(let R=0;R<15;R++)C(.661+R*.00595,.0051,.065+95e-6*R,R%4===2?w:v);b([[.674,.0656],[.677,.0675],[.689,.0676],[.71,.0681],[.716,.0667]],A);for(let R of[.676,.683,.706,.714,.742,.75])C(R,.0046,.0693);for(let R=0;R<22;R++){let z=l*R/22;P(7,8,(B,Z)=>{let se=z+(B-.5)*.24*c(Math.PI*Z),he=.687+.0187*Z,fe=.0685+93e-5*c(Math.PI*Z)*c(B*Math.PI);y(h(se)*fe,S(he)+c(se)*fe,he,R%2?w:M,.93+.12*h(Z*l),se,he,1)},!1)}P(50,21,(R,z)=>{let B=l*R,Z=.58+z*.77,se=E(Z)*(.79+.046*c(B*11+4*z))*(1-.9*lt.smoothstep(z,.71,1));y(se*h(B),S(Z)+se*c(B),Z,v,.74+.18*h(B*13),B,Z,2)});function D(R,z,B,Z,se){let he;P(5,z,(fe,_e,Ie)=>{Ie||(he=R(_e));let Y=l*fe,ie=B*(1-.9*d(_e,2.35));y(he[0]+ie*h(Y),he[1]+ie*c(Y),he[2],Z,se*(.92+.077*c(_e*13)+.19*_e),fe,_e,2,_e*_e*.35)})}for(let R=0;R<324;R++){let z=R*2.39996323,B=m()*l,Z=u(m()),se=x(-.08,.08),he=.705+x(-.13,.128)-.05*Z,fe=x(-.03,.034),_e=x(-.024,.036),Ie=x(.58,1.29)*(.63+.4*Z),Y=.692+m()*.018,ie=we=>{let be=Y+we*he,$=z+.17*we+se*we*we,ue=E(be)*Z+fe*we*we+.0034*c(we*10+B)*we;return[h($)*ue+.006*c(B+14*we)*we,S(be)+c($)*ue+_e*we*we,be]},pe=[[.32,.161,.075],[.235,.12,.056],[.39,.215,.11],[.42,.246,.127],[.28,.125,.07]][R%5];if(D(ie,12,x(.0028,.0057),pe,Ie),R%3===1){let we=x(.44,.75),be=x(-.043,.043);D($=>{let ue=ie(we+$*(1-we)*.82);return ue[0]+=$*be*h(B),ue[1]+=$*be*c(B),ue},5,.0021,pe,Ie*1.08)}}for(let R=0;R<6;R++){let z=.804+R*.0043;C(z,.0049,E(z)+.005,R===1||R===4?A:v)}for(let R of[-1,1])P(12,35,(z,B,Z)=>{let se=R>0?.76:2.48,he=.797+(.419+.028*R)*B-.023*(1-Math.abs(2*z-1))*d(B,8),fe=(z-.5)*.029*(1-.37*B),_e=se+.15*c(6*B+R)+fe/.114,Ie=E(he)+.005+.028*c(B*4.8)**2+.027*B+.006*c(B*20),Y=Z===1||Z===11;y(Ie*h(_e),S(he)+Ie*c(_e),he,Y?A:[.425,.057,.049],.92+.12*h(z*6),z,B,Y?1:3,1.7*B*B)},!1);let L=new gt;for(let[R,z,B]of[["position",n,3],["tone",s,3],["uv",r,2],["kind",o,2]])L.setAttribute(R,new Ke(z,B));L.setIndex(a),L.computeVertexNormals();let U=new at({uniforms:{tint:e.tint,time:e.time},side:pt,vertexShader:`
      uniform float time;attribute vec2 kind;attribute vec3 tone;
      varying vec3 N,V,P,C;varying vec2 coord;varying float metal;
      void main(){
        vec3 pos=position;
        pos.xy+=kind.y*vec2(.009*sin(pos.z*17.-time*4.3),.006*cos(pos.z*24.-time*7.1));
        P=position;C=tone;N=normal;coord=uv;
        V=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-pos;
        metal=1.-step(.25,abs(kind.x-1.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      }`,fragmentShader:`
      uniform vec3 tint;varying vec3 N,V,P,C;varying vec2 coord;varying float metal;
      float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){
        vec3 n=normalize(N),v=normalize(V);
        if(dot(n,v)<0.)n=-n;
        vec3 light=normalize(vec3(-.62,.85,-.52));
        float gr=sin(coord.x*49.+sin(coord.x*11.+coord.y*7.)*2.7+coord.y*10.);
        float noise=hash(floor(1470.*vec2(P.x+P.y*.65,P.z+.12*P.y)))-.5;
        float diffuse=.49+.59*max(0.,dot(n,light))+.15*n.y;
        float spec=pow(max(dot(n,normalize(light+v)),0.),mix(22.,49.,metal));
        float rim=pow(1.-max(0.,dot(n,v)),3.);
        vec3 c=C*diffuse*(1.+noise*.14+gr*mix(.073,.024,metal));
        c+=vec3(1.,.79,.49)*(spec*mix(.074,.68,metal)+rim*mix(.044,.23,metal));
        c+=metal*vec3(.115,.087,.055)*smoothstep(.44,.89,cos(5.*n.x+2.*n.y));
        gl_FragColor=vec4(c*tint,1.);
      }`}),V=new ct(L,U);return V.name="Chestnut \u2022 brass ferrule and hand-bound birch twigs",t&&(V.position.y=-.285),i.add(V),V}var{clamp:Mi,smoothstep:ci}=lt;function Fo(i){let e=0,t=0;return(n,s,r)=>{r&&(e=n,t=0);let o=e-n,a=t+i*o,l=Math.exp(-i*s);return t=(t-i*a*s)*l,e=n+(o+a*s)*l}}var tv=[[[809,342,37,29],[822,390,21,20],[820,425,18,19],[815,459,15,19]],[[713,591,46,35],[695,651,28,24],[699,702,25,26],[704,749,23,28]]];function nv(i,e){let t=316+(e-546)/1.395,n=ci(t,396,530),s=769-.011*(e-550),r=767+.019*(t-323),o=i-s,a=r-(o-13*n*ci(o,48,148))/(1.33+.095*n),l=t-.038*o*n+16e-5*Math.min(0,o)**2;return[a,l]}function iv(){let i=new Wt(1,1,224,168),e=i.attributes.position,t=i.attributes.uv,n=new Tt(new Float32Array(e.count*4),4),s=new Tt(new Float32Array(e.count*4),4),r=new Tt(new Float32Array(e.count*2),2),o=2*Math.tan(25*Math.PI/180);for(let a=0;a<e.count;a++){let l=t.getX(a)-.5,c=1-t.getY(a),h=Math.abs(l),d=c<.515,u=d?-1:1,f=(l+.5)*1536,p=c*1024,[g,m]=nv(f,p);r.setXY(a,g,m);let x=0,_=0;for(let[B,Z,se,he]of tv[d?0:1]){let fe=(f-B)/se,_e=(p-Z)/he;if(Math.abs(fe)>3||Math.abs(_e)>3)continue;let Ie=Math.exp(-fe*fe-_e*_e);x+=Ie,_+=Ie*(1-.19*u*fe)}let S=d?Math.exp(-(((f-729)/67)**2+((p-384)/54)**2)):Math.exp(-(((f-821)/87)**2+((p-643)/83)**2))*ci(c,.515,.556);n.setXYZW(a,u*(.0042*_-.0015*S),.0036*S-.0019*x,.0022*x-.003*S,Math.min(1,x+S));let E=l<0,A=E?Math.min(.52+1.19*h,.715+Math.max(0,h-.21)*.84):Math.min(.46+1.72*h,.817),M=E?1-ci(c,A-.04,A+.04):ci(c,A-.05,A+.05),w=ci(h,.043,.188)*M,v=Math.exp(E?-(((f-585)/70)**2+((p-556)/112)**2):-(((g-585)/70)**2+((m-556)/112)**2)),y=Math.exp(E?-(((f-657)/33)**2+((p-456)/27)**2):-(((g-657)/33)**2+((m-456)/27)**2));s.setXYZW(a,E?-1:1,w,v*M,y);let P=.126+.389*c+.34*Math.pow(Math.max(0,(c-.664)/.336),2.4),b=ci(h,.305,.52),C=ci(c,.959,1.005),D=Math.exp(-((l+.027)**2*112+(c-.413)**2*82))+Math.exp(-((l-.044)**2*86+(c-.647)**2*67)),L=Math.exp(-((l-.247)**2*89+(c-.74)**2*34))+Math.exp(-((l+.18)**2*138+(c-.827)**2*45)),U=.013+.028*c,V=.227+.061*ci(c,0,.55)-.033*D-.016*L-.004*x-.006*v-.002*y-.015*Math.sqrt(Math.max(0,1-(l/U)**2)),R=V/(P*o),z=R-(R+.178)*Math.max(C,b);e.setXYZ(a,l*o*.792*R,-V,-z)}return i.setAttribute("leather",r),i.setAttribute("curl",n),i.setAttribute("cloth",s),i.computeVertexNormals(),i}async function Fd(i){let e=await new Us().loadAsync(i);e.anisotropy=6;let t=new vn,n=new Yt(50,1,.008,8),s=new Ht,r=new Ht;t.add(s),s.add(r);let o=new oe(1,1,1),a=new oe(-.7,.7,.6),l=new tt,c=new Ft,h=new oe,d={worldFromHead:{value:new Mt},wingCast:{value:0},wingDepth:{value:null},wingMatrix:{value:new Mt},map:{value:e},tint:{value:o},sunlight:{value:a},flare:{value:0},time:{value:0},pressure:{value:l},load:{value:c},spill:{value:h}},u=new at({uniforms:d,transparent:!0,depthWrite:!0,side:pt,vertexShader:`attribute vec4 curl,cloth;attribute vec2 leather;varying vec2 rear;
  uniform mat4 worldFromHead;
  varying vec3 worldGrip;
  uniform vec2 pressure;
  uniform vec4 load;
  uniform float time;
  varying vec2 coord,detail;
  varying vec3 N;
  void main(){
    float grip=mix(pressure.y,pressure.x,smoothstep(.46,.51,uv.y));
    float side=cloth.x,arm=cloth.y;
    float ripple=sin(uv.x*39.+uv.y*18.+time*18.1+side)*load.w*cloth.z;
    vec3 p=position+curl.xyz*grip;
    // A fixed palm, a yielding elbow and a travelling fold along the cuff.
    p.x+=arm*(.012*load.x-side*.006*load.z);
    p.y+=arm*(.016*load.y-.009*side*load.x+.004*load.z)+.0016*ripple;
    p.z+=arm*(.017*load.z+.006*side*load.x)+.0023*ripple;
    vec3 bend=vec3(arm*(side*.13*load.y-.055*load.x),.046*ripple,arm*.065*load.z);
    N=normalize(normalMatrix*(normal+bend));
    coord=uv;rear=leather;
    detail=vec2(curl.w*grip,cloth.w);
    vec4 point=modelViewMatrix*vec4(p,1.);
    worldGrip=(worldFromHead*point).xyz;
    gl_Position=projectionMatrix*point;
  }`,fragmentShader:`uniform sampler2D map;uniform vec3 tint,sunlight,spill;uniform float flare;
   ${Hc}
   varying vec2 coord,detail,rear;varying vec3 N,worldGrip;
   void main(){
     vec4 s=texture2D(map,coord);
     vec2 px=vec2(coord.x,1.-coord.y)*vec2(1536.,1024.);
     // The thumb runs over the crest, with the fingertips coming up
     // underneath. Beyond the heel, reveal the continuation of the wood.
     if(px.y>532. && px.x>clamp(692.-(px.y-540.)*.92,630.,700.)){
       vec4 g=texture2D(map,vec2(rear.x/1536.,1.-rear.y/1024.));
       float freeEdge=724.-.79*max(0.,rear.y-523.);
       float palm=1.-smoothstep(freeEdge-2.,freeEdge+1.,rear.x);
       float gauntlet=1.-smoothstep(477.,525.,rear.y);
       float thumb=smoothstep(307.,316.,rear.y);
       float lift=thumb*mix(palm,1.,gauntlet);
       vec4 below=vec4(0.);
       if(px.x>1018.||px.x<655.||px.y<554.) below=s;
       else if(px.y>759. && px.x<842.){
          float v=.912+.000327*(px.y-759.);
          float hw=54.+.053*(px.y-759.);
          float dx=(px.x-766.)/hw;
          below=texture2D(map,vec2((765.+dx*63.)/1536.,1.-v));
          below.a*=1.-smoothstep(.96,1.,abs(dx));
          below.rgb*=.9+.1*smoothstep(799.,901.,px.y);
       }
       // The near glove faces away from the key light.
       g.rgb*=vec3(.925,.929,.943);
       s=mix(below,g,lift*(1.-step(1018.,px.x)*(1.-g.a)));
     }
     if(s.a<.23)discard;
     vec3 n=normalize(N);float glint=pow(max(0.,dot(n,normalize(sunlight+vec3(0.,0.,1.)))),12.);
     vec3 c=s.rgb*(.954+.13*max(dot(n,sunlight),0.)+.038*detail.x);
     c+=(.073+.095*detail.x+.34*detail.y)*glint*sqrt(max(s.rgb,vec3(0.)));
     float light=pow(1.-min(abs(n.z),1.),1.25);
     // Cool bounce off the lake and a directional flash on the raised seams.
     // Let the actual wing silhouette occlude daylight. Firelight and
     // water bounce remain visible as the shadow crosses the wrist.
     c*=1.-vec3(.48,.43,.36)*wingShadow(worldGrip);
     c=c*tint+vec3(.13,.066,.017)*flare*light;
     c+=s.rgb*(vec3(.015,.081,.15)*spill.x*(.6-.4*n.y)
       +vec3(.32,.11,.015)*spill.y*max(0.,n.x*spill.z+.3*n.y));
     gl_FragColor=vec4(c,smoothstep(.23,.92,s.a));
   }`}),f=new ct(iv(),u);f.frustumCulled=!1,f.renderOrder=3,r.add(f),Ld(r,d,{underSeat:!0});let p=new oe,g=new oe(1,0,0),m=new St,x=new St,_=new St,S=new St,E=new St,A=Fo(31),M=Fo(22),w=Fo(14),v=Fo(11),y=Fo(17),P=new oe,b=new oe,C=new oe,D=new St,L=new St,U=new St,V=null,R=0,z=0,B=0,Z="",se=-1,he=new oe,fe=new oe;return function(Ie,Y,ie,pe,we,be,$,ue,X,O,H,j,Q,N){d.wingCast.value=O?.outside&&!j?1:0,d.wingDepth.value=N.depth,d.wingMatrix.value=N.matrix,d.worldFromHead.value=Y.matrixWorld;let ee=Mi(ie-se,0,.11);E.copy(Y.quaternion).invert(),_.multiplyQuaternions(E,X);let J=j?.mix||0;j&&(D.copy(j.camera.quaternion).invert(),_.slerp(L.multiplyQuaternions(D,j.body),J)),p.set(0,0,-1).applyQuaternion(S.copy(_).invert());let ae=Math.min(0,Math.asin(Mi(p.y,-1,1)));m.setFromAxisAngle(g,ae-.19*Math.tanh(ae/.19)),s.quaternion.multiplyQuaternions(m,_),S.copy(x).invert().multiply(X);let te=1-Math.exp(-ee*7.5),I=V?.start.area===pe&&Y.position.distanceToSquared(V.start.p)<9;I?S.copy(U).invert().multiply(X):j&&V===j.link&&(L.copy(U).invert().multiply(j.body),S.slerp(L,J));let T=ie<se||ie-se>.25||Math.abs(S.w)<.975||!I&&(Z!==pe||Y.position.distanceToSquared(P)>144);if(V=j?.link,j&&U.copy(j.body),T)R=z=0;else if(ee>1e-4){let Se=S.w<0?-1:1;R+=(Mi(Se*(-S.y*.23+S.z*.18)/ee,-.096,.096)-R)*te,z+=(Mi(Se*S.x*.032/ee,-.017,.012)-z)*te}x.copy(X),P.copy(Y.position),se=ie,Z=pe,n.aspect=Y.aspect;let q=1-ci(n.aspect,.55,1.28),{hold:re=0,pull:Me=0,breach:F=0,climb:K=0,sunset:le=0,shade:Re=0,rush:xe=0,overhead:ce=0,bank:Ee=0}=O?.outside?O:{},{warning:We=0,pan:Ze=0,warmth:qe=0}=O||{},ot=O?Mi((O.dive||0)+.71*(H||0),0,1)*(1-.85*re):0,Te=ci(be,1,34)*(1-.89*re),je=Math.max(ot,Te,.72*K);T||be===0?B=je:B+=(je-B)*(1-Math.exp(-ee*(je>B?5:3.8)));let $e=Mi(.7*R/.096+.48*Ee,-1,1),nt=.17+.18*Te+.3*ot+.29*xe+.48*Me+.36*K+.26*F+.26*We+.15*Math.abs($e)-.085*re;l.set(A(Mi(nt+.12*$e,0,1),ee,T),M(Mi(nt-.12*$e+.08*ce,0,1),ee,T));let Ye=Mi(Me+.62*K+.33*F-.77*re+.2*ot,-1,1),He=y(Ye,ee,T),k=Mi(.88*re-.84*Me-.54*K-.38*F+.34*ot-23*z,-1,1);c.set(w($e,ee,T),v(k,ee,T),.42*B+.58*He,Math.max(Te,xe)),n.fov=51+q*5+B*1.6,n.updateProjectionMatrix();let me=ci(p.z,-.05,.91),ge=.0025*Math.sin(ie*1.87)*(1-.72*re-.2*xe);r.position.set(-.032+.003*Math.sin(ie*1.48),lt.lerp(.112+.024*B,-.31,me)+ge-.009*q,(.068+.035*B)*(1-me)+.0014*Math.sin(ie*2.04)),r.rotation.set(lt.lerp(-.114-.033*B,-.02,me)+z,-.053+.013*q+.34*R,-.005+R*.78+.005*Math.sin(ie*1.53),"YXZ");let Fe=Y.position,Be=pe==="castle"&&Math.abs(Fe.x)<11&&Fe.y>2&&Fe.y<56&&Fe.z<19;if(h.set(xe,0,0),O){let Se=(qe+.58*ce)*(1+.072*Math.sin(ie*39.5)),W=1-me;r.rotation.x+=W*(-.024*xe-.051*ot-.013*K+.011*He),r.rotation.z+=W*xe*(.052*Ee+.004*Math.sin(ie*27.1)),r.position.y+=W*(xe*(.009+.0024*Math.sin(ie*17.7)+.0017*Math.sin(ie*32.4))+.015*ce+.013*ot+.009*He-.006*re),r.position.z+=W*(.015*ot+.018*He-.009*re-.011*K),h.set(xe,Se,Mi(Ze*2.1,-1,1)),O.outside?he.set(.68+we*.52+Se*1.13,.58+we*.6+Se*.24,.67+we*.43-Se*.16):he.set(1.43+.088*Math.sin(ie*6.8)+Se*1.14,.8+.37*Se,.55+.07*Se),O.outside&&(he.x+=.19*le,he.y+=.06*le,he.z-=.075*le,he.multiplyScalar((1-.35*(O.arch||0))*(1-.1*Re))),$+=1.35*Se}else pe==="forest"?he.set(.58,.97,1.27):pe==="library"||Be?he.set(1.24,.98,.76):he.set(.68+we*.52,.58+we*.6,.67+we*.43);if(he.multiplyScalar(Math.sqrt(ue/.86)),j){let Se=j.link.start.area;Se==="library"?b.set(1.24,.98,.76):Se==="forest"?b.set(.58,.97,1.27):Se==="dragon"?b.set(1.43+.088*Math.sin(ie*6.8),.8,.55):b.set(.68+we*.52,.58+we*.6,.67+we*.43).multiplyScalar(Math.sqrt(Q/.86)),he.lerp(b,J)}o.lerp(he,T?1:1-Math.exp(-Math.max(1/60,ee)*10)),fe.set(-.74,-.53,.6).applyQuaternion(E),j&&fe.lerp(C.set(-.74,-.53,.6).applyQuaternion(D),J),a.lerp(fe,Math.max(.08,te)),d.flare.value=$,d.time.value=ie,Ie.clearDepth(),Ie.render(t,n)}}function Nd(i){let e=new vn,t=new On(-1,1,1,-1,0,4),n=new tt,s={radius:{value:0},source:{value:null},ratio:{value:1},amount:{value:0},clock:{value:0},manual:{value:0},gain:{value:1}},r=new ct(new Wt(2,2),new at({uniforms:s,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float clock,ratio,amount,manual,gain,radius;
   varying vec2 st;
   float hash(float n){return fract(sin(n*516.316)*1134.47);}
   void main(){
     float x=clamp(amount,0.,1.);
     if(manual>.5){
       float alpha=1.-smoothstep(0.,1.,x);
       gl_FragColor=vec4(texture2D(source,st).rgb*gain*alpha,alpha);
       return;
     }
     vec2 p=(st-.5)*vec2(ratio,1.);
     float d=length(p),a=atan(p.y,p.x),t=clock;
     // A single accelerating approach. The sides disappear before the
     // actual world change. No dwell or second acceleration midway.
     float k=clamp(x/.915,0.,1.);
     float power=smoothstep(0.,.16,x)*(1.-smoothstep(.72,.92,x));
     float warp=.004*sin(5.*a+t*3.9)+.002*sin(13.*a-6.*t);
     float e=d-radius-warp*power;
     if(e>.35){gl_FragColor=vec4(texture2D(source,st).rgb*gain,1.);return;}
     if(e<-.35){gl_FragColor=vec4(0.);return;}
     float w=.017+.047*k*k;
     float old=mix(1.,smoothstep(-w,w,e),smoothstep(0.,.095,x));
     float edge=exp(-abs(e)*16.)*power;
     vec2 uv=.5+(st-.5)*(1.-.026*edge);
     vec3 color=texture2D(source,uv).rgb;
     vec3 taps=texture2D(source,uv+(st-.5)*.026*edge).rgb+
               texture2D(source,uv-(st-.5)*.026*edge).rgb;
     color=mix(color,.5*taps,.55*edge);
     float fine=e-.011*sin(a*8.+t*4.+.9);
     float strand=exp(-abs(e)*227.)+.45*exp(-abs(fine)*356.);
     float flare=exp(-abs(e)*54.);
     float arc=.64+.23*cos(4.*a-4.6*t)+.13*cos(11.*a+3.*t);
     float sparks=0.;
     for(int i=0;i<3;i++){
       float b=(a/6.2831853+.5)*float(82+37*i)+12.*float(i)+t*(1.8+float(i));
       float seed=hash(mod(floor(b),float(82+37*i)));
       float age=fract(t*(.6+seed)+seed*9.);
       sparks+=exp(-abs(fract(b)-.5)*24.-abs(e-(.14*age-.015)*seed)*174.)*(1.-age)*2.;
     }
     vec3 halo=vec3(1.,.54,.18)*(.32*flare+.078*exp(-abs(e)*16.));
     halo+=vec3(1.,.72,.36)*(strand*.91+sparks);
     gl_FragColor=vec4(color*gain*old+halo*arc*power,old);
   }`}));r.frustumCulled=!1,e.add(r);let o,a,l=null,c=1;function h(u){if(i.getDrawingBufferSize(n),u&&u.image.width===n.x&&u.image.height===n.y)return u;u?.dispose();let f=new Fs(n.x,n.y);return f.minFilter=f.magFilter=Et,f}function d(u,f,p,g,m){s.source.value=u,s.amount.value=f,s.clock.value=p,s.gain.value=g,s.ratio.value=n.x/n.y,s.manual.value=m,i.render(e,t)}return{capture(u){o=h(o),i.copyFramebufferToTexture(o);let f=Math.min(1,u/.915),p=.5*Math.hypot(n.x/n.y,1),g=s.radius.value=lt.lerp(.46*f,p+.13,f**3.65),m=n.x/i.getPixelRatio(),x=n.y/i.getPixelRatio(),_=Math.max(0,Math.floor(m*.5-(g+.085)*x)),S=Math.max(0,Math.floor(x*(.415-g)));i.setScissor(_,S,Math.ceil(m-2*_),Math.ceil(x-2*S)),i.setScissorTest(!0)},draw(u,f,p){d(o,u,f,p,0)},bookmark(u){a=h(a),i.copyFramebufferToTexture(a),c=u,l=-1},dissolve(u,f){if(l===null)return;l===-1&&(l=u);let p=(u-l)/380;if(p>=1){l=null;return}d(a,p,0,c/f,1)},prepare(){o=h(o),s.source.value=o,i.initTexture(o),i.compile(e,t)}}}function zd(i){let e=document.createElement("canvas");e.width=512,e.height=1536;let t=e.getContext("2d"),n=Math.PI,s=(c,h)=>{t.fillStyle=h,t.beginPath(),t.moveTo(c,c),t.lineTo(512-c,c),t.lineTo(512-c,1516-c*1.6),t.lineTo(256,1334-c),t.lineTo(c,1516-c*1.6),t.closePath(),t.fill()};s(0,"#6d301e"),s(7,"#d3a052"),s(15,"#3c0e12"),s(29,"#cc8a39"),s(33,"#711a20");let r=(c,h,d)=>{t.save(),t.translate(c,h),t.strokeStyle="#f1c57a",t.lineWidth=2;for(let u of[.46,.49,.8,.875])t.beginPath(),t.arc(0,0,d*u,0,n*2),t.stroke();for(let u=0;u<16;u++){let f=d*(u%4===0?1.13:u%2===0?.8:.45);t.beginPath(),t.moveTo(-d*.08,-d*.29),t.lineTo(0,-f),t.lineTo(d*.08,-d*.29),t.closePath(),t.fillStyle=u%2?"#c28740":"#f5cb76",t.fill(),t.fillStyle="#9c5726",t.beginPath(),t.moveTo(0,-f),t.lineTo(d*.08,-d*.29),t.lineTo(0,-d*.23),t.fill(),t.rotate(n/8)}t.fillStyle="#ffdd99",t.beginPath(),t.arc(0,0,d*.13,0,n*2),t.fill(),t.restore()};r(256,624,182),r(256,205,44),r(256,1102,44);for(let c=0;c<96;c++)for(let h of[46,466])t.fillStyle="#dba550",t.beginPath(),t.arc(h,42+c*14,2.5,0,7),t.fill();for(let c=0;c<512;c++)t.fillStyle="rgba(12,0,0,"+(.21+.15*Math.sin(c*.05)+.055*Math.cos(c*.15))+")",t.globalCompositeOperation="source-atop",t.fillRect(c,0,1,1536);let o=new an(e);o.colorSpace=en,o.anisotropy=8;let a=[],l=new rn({map:o,side:pt,alphaTest:.4});for(let c of[-1,1]){let h=new ct(new Wt(3.58,11.2,26,32),l);h.rotation.x=n/2,h.position.set(c*9.87,-20.21,12.83),i.add(h),a.push(h);let d=new ct(new Cn(.095,.095,4.64,10),new rn({color:11765060}));d.rotation.z=n/2,d.position.set(c*9.87,-20.24,18.45),i.add(d);for(let u of[-2.29,2.29]){let f=new ct(new pn(.166,12,10),new rn({color:15452033}));f.position.copy(d.position),f.position.x+=u,i.add(f)}}return c=>{for(let h of a){let d=h.geometry.attributes.position;for(let u=0;u<d.count;u++){let f=d.getX(u),p=d.getY(u);d.setZ(u,.12*Math.sin(f*5)+(.5-p/11.2)*(.17+.18*Math.sin(p*1.8+f*2.1+c*2.85)))}d.needsUpdate=!0}}}var{cos:Ur,sin:es,pow:Ud,PI:Uh,min:kd,max:Bd,abs:sv,sqrt:Rb}=Math,rv=2*Uh;function ov(){let i=Kn(74431),e=document.createElement("canvas");e.width=2048,e.height=512;let t=e.getContext("2d");t.lineCap="round";let n=Array.from({length:64},(o,a)=>"rgb("+[a*4,a*4,a*4].join(",")+")");function s(o,a,l,c,h,d){t.lineWidth=h,t.strokeStyle=n[Bd(2,kd(63,d*64|0))],t.beginPath(),t.moveTo(o,a),t.lineTo(l,c),t.stroke()}for(let o=0;o<4;o++){let a=o*512+256;t.save(),t.beginPath(),t.rect(a-255,1,510,510),t.clip();let l=(i()-.5)*31,c=d=>a+l*d+es(d*5+o*2)*7,h=[.93,.77,1,.82][o];for(let d=0;d<18;d++)s(c(d/18),509-d*27,c((d+1)/18),482-d*27,9.7-d*.39,.22+.011*d);for(let d of[-1,1])for(let u=0;u<11;u++){let f=(u+.86*i())/11,p=c(f),g=473-f*423,m=(12+173*Ud(1-f,.7))*(.56+.55*i())*h,x=m*d,_=-m*(.42+.41*i())-12,S=.26+.21*f+.15*i();s(p,g,p+x,g+_,4.2,S);let E=6+Math.floor(m*.041);for(let A=0;A<E;A++){let M=(A+i())/E,w=p+x*M,v=g+_*M,y=(.33+.67*i())*(.34*m+16)*(1-.52*M),P=(A%2?1.01:-.36)+i()*.54,b=Ur(P)*y*d,C=-es(P)*y,D=S+.07+.23*M+.17*i();s(w,v,w+b,v+C,2.7,D*.79);for(let L=0;L<23;L++){let U=(L+i())/23,V=(.46+i()*.58)*(13-5*U),R=P+(L%2?1:-1)*(.56+i()*.54)*(1-.69*U),z=w+b*U,B=v+C*U;s(z,B,z+d*Ur(R)*V,B-es(R)*V,1.4+i()*2.1,D*(.68+.57*i())+.095*U)}}}t.restore()}let r=new an(e);return r.anisotropy=4,r.premultiplyAlpha=!0,r}function av(i,e){let t=[],n=[],s=[],r=[];function o(f,p,g,m,x,_,S){return t.push(f,p,g),n.push(m,x),s.push(_,S),t.length/3-1}let a=(e()-.5)*.071,l=f=>a*f*f+.005*es(f*8+i),c=[[-.24,.035],[.02,.022],[.09,.015],[.28,.012],[.58,.008],[.81,.0042],[1,9e-4]];for(let f=0;f<c.length;f++){let[p,g]=c[f];for(let m=0;m<=8;m++){let x=m*Uh/4,_=o(Ur(x)*g+l(p),es(x)*g,p,m/8,p,.56+.31*Ur(x)+.11*es(x*3),-1);m&&f&&r.push(_-10,_-9,_,_-10,_,_-1)}}let h=[97,108,118,106][i],d=[.13,.19,.105,.22][i];for(let f=0;f<h;f++){let p=(f+e()*.8)/h,g=f*2.399963+e()*.56,m=d+p*(1-d),x=Ur(g),_=es(g),S=(.015+[.254,.221,.267,.234][i]*Ud(1-p,.76))*(.67+e()*.51)*(.79+.21*kd(1,p*10)),E=S*(.46+.28*e()),A=(.36+e()*.47)*(1-p)-.19*p,M=.11+.22*e(),w=.65+e()*.56,v=e()*4|0,y=(e()-.5)*.77,P=(e()-.5)*.23,b=D=>m+S*(-A*D+M*D*D*D+.15*p*D),C=l(m);for(let D=0;D<3;D++){let L=D*.5,U=S*L;for(let V of[-1,0,1]){let R=E*(.55+.47*es(Uh*L)+.15*L),z=V*R+P*L*L*S,B=sv(V)*R*(.73+V*y),Z=o(C+x*U-_*z,_*U+x*z,b(L)-B,(v+.5+V*.495)*.25,.005+L*.99,w*(.43+.58*L+.25*p)*(V?.88:1.14),L);D&&V!==-1&&r.push(Z-4,Z-3,Z,Z-4,Z,Z-1)}}if(f%5!==0){let D=f%2?1:-1,L=g+D*(.36+.5*e()),U=.19+.39*e(),V=S*(.37+.31*e()),R=C+x*S*U,z=_*S*U,B=b(U),Z=(e()-.68)*1.53+.11*p,se=Ur(L),he=es(L),fe=V*.57;for(let _e=0;_e<2;_e++)for(let Ie of[-1,1]){let Y=Ie*fe*(_e?1:.33),ie=o(R+_e*V*se-he*Y,z+_e*V*he+se*Y,B+_e*V*Z+D*Y*.82,(3-v+.5+Ie*.495)*.25,.005+.989*_e,w*(.57+.53*_e+.17*p),U+_e*.44);_e&&Ie===1&&r.push(ie-3,ie-2,ie,ie-3,ie,ie-1)}}}let u=new nn;return u.setAttribute("position",new Ke(t,3)),u.setAttribute("uv",new Ke(n,2)),u.setAttribute("lightCurve",new Ke(s,2)),u.setIndex(r),u}var cv=`
 ${bs}
 attribute vec4 root;
 attribute vec4 habit;
 attribute vec2 lightCurve;
 uniform mat4 sunMatrix;
 uniform vec3 eyePoint,beast;
 uniform float sunset;
 varying vec2 st;
 varying vec3 tint,world;
 varying vec4 shadow;
 varying float branch;
 void main(){
   float a=habit.x,scale=root.w,leader=max(position.z,0.);
   mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
   vec2 offset=spin*position.xy*habit.y;
   st=uv;branch=lightCurve.y;
   float gust=gustAt(root.xy);
   float flex=leader*leader;
   float tip=max(branch,0.);
   float flit=sin(time*4.26+root.x*.54+root.y*.31+leader*5.+dot(offset,vec2(-9.,14.)));
   vec2 drift=vec2(.9,.44)*(.009+.027*gust+.004*flit)*flex;
   // A passing wing pushes the crown down and out. The root stays fixed
   // and fine outer shoots respond more quickly than the leader.
   vec3 crown=root.xyz+vec3(0.,0.,scale*.77);
   vec3 v=crown-beast,w=crown-eyePoint;
   float downwash=1.-smoothstep(36.,529.,dot(v,v));
   float slip=1.-smoothstep(2.,64.,dot(w,w));
   drift+=flex*(v.xy*(.005*downwash)+w.xy*(.007*slip));
   drift+=tip*tip*vec2(.0045,.0025)*(gust+flit);
   float bend=tip*tip*(.006*flit+.004*gust-.018*downwash-.008*slip);
   world=root.xyz+scale*vec3(offset+drift,position.z+bend);
   float light=clamp(dot(normalize(offset+vec2(.0001)),vec2(-.81,-.58))*.5+.5,0.,1.);
   vec3 leaf=mix(vec3(.086,.166,.141),vec3(.217,.276,.153),habit.z);
   leaf=mix(leaf,vec3(.16,.225,.205),smoothstep(.84,1.,habit.z));
   float brightness=lightCurve.x*habit.w*(.6+.64*light+.29*leader+tip*flit*.032);
   tint=branch<0.?vec3(.237,.173,.125)*(.48+.65*light):leaf*brightness;
   tint*=mix(vec3(1.),vec3(1.29,.96,.79),sunset*light);
   shadow=sunMatrix*vec4(world,1.);
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`,lv=`
 uniform sampler2D fronds,grain,depthMap;
 uniform float day,exposure,mirrored;
 varying vec2 st; varying vec3 tint,world; varying vec4 shadow; varying float branch;
 void main(){
   if(mirrored>.5&&world.z< -27.995)discard;
   vec3 rgb=tint;float coverage=1.;
   if(branch>=0.){
    vec4 ink=texture2D(fronds,st);
    float w=min(.19,.024+.48*fwidth(ink.a));
    coverage=smoothstep(.285-w,.285+w,ink.a);
    if(coverage<.02)discard;
    float needle=clamp(ink.r/max(ink.a,.09),.15,1.);
    rgb*=.26+needle*1.18;
    rgb+=vec3(.045,.038,.009)*smoothstep(.47,.92,needle)*branch;
   }else{
    float flutes=texture2D(grain,st*vec2(1.7,.41)).r;
    rgb*=(.54+.84*flutes)*(.7+.3*smoothstep(.0,.18,st.y));
   }
   vec3 sm=shadow.xyz*.5+.5;
   float light=1.;
   if(max(abs(sm.x-.5),abs(sm.y-.5))<.496)
     light=.55+.45*smoothstep(-.004,.0,texture2D(depthMap,sm.xy).x-sm.z+.00088);
   rgb=rgb*light+vec3(.009,.024,.032);
   float d=distance(world,cameraPosition);
   rgb=mix(rgb,vec3(.346,.469,.581),.18*smoothstep(55.,285.,d));
   gl_FragColor=vec4(rgb*mix(vec3(.54,.59,.74),vec3(1.),day)*sqrt(exposure/.86),coverage);
 }`;function hv(i,e,t){for(let n of i.filter(s=>/^(Firs|North terrace|South promontory)/.test(s.name))){let s=n.geometry,r=s.attributes.position.array,o=s.attributes.surface.array,a=new Uint8Array(o.length);for(let l=0;l<o.length;l++){if(o[l]!==71||o[l+30]===71)continue;let c=l*3,h=(r[c+47]-r[c+2])/.95;if(!(h>3&&h<17))continue;let d=r[c]-.018*h,u=r[c+1],f=Bd(-.68,r[c+2]),p=h-.63;if(n.name.startsWith("Firs")){let g=d*.005,m=(u-39)*.005;for(let x=0;x<16&&t(d,u)<-3.6;x++)d-=g,u-=m;f=t(d,u)-.085,p*=1-.28*lt.smoothstep(-f,.8,4.5)}f>-10&&e(d,u,f,p),a.fill(1,l,l+954),l+=953}if(!n.name.startsWith("Firs")){let l=s.index.array.filter(c=>!a[c]);s.setIndex(new Tt(l,1))}}}function Od(i,e){let t=new Ht,n=Kn(17175);t.name="The lake basin and mountain woods",t.add(Rd(i,e));let s=new Map;function r(l,c,h,d){let u=n()*4|0,p=Math.floor((l+84)/42)+":"+Math.floor((c+155)/40)+" "+u,g=s.get(p);g||(g={style:u,roots:[],traits:[]},s.set(p,g)),g.roots.push(l,c,h,d),g.traits.push(n()*rv,.78+n()*.48,n(),.83+.37*n())}hv(i,r,zh(i,e));let o=new at({uniforms:{...e,fronds:{value:ov()}},vertexShader:cv,fragmentShader:lv,side:pt,alphaToCoverage:!0}),a=Array.from({length:4},(l,c)=>av(c,n));for(let[l,{style:c,roots:h,traits:d}]of s){let u=new nn,f=a[c],p=h.length/4;for(let[_,S]of Object.entries(f.attributes))u.setAttribute(_,S);u.setIndex(f.index),u.setAttribute("root",new kt(new Float32Array(h),4)),u.setAttribute("habit",new kt(new Float32Array(d),4)),u.instanceCount=p;let g=new ct(u,o);g.name="Silver firs \u2022 "+l;let m=new kn,x=new oe;for(let _=0;_<h.length;_+=4)m.expandByPoint(x.fromArray(h,_)),x.z+=h[_+3],m.expandByPoint(x);m.expandByScalar(6),u.boundingSphere=m.getBoundingSphere(new Sn),t.add(g)}return t}var{sin:li,cos:ts,atan2:kh,exp:uv,PI:fv}=Math,{smoothstep:No,clamp:dv}=lt,Bh=2*fv;function Vd(i,e){let t=[],n=[],s=[],r=[],o=197,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;function l(M,w,v,y){t.push(...M,...w,...v),n.push(y,y,y)}for(let M of[-1,1]){let w=[[.02,.21,-.2,.02],[.25,.24,-.13,.09],[.56,.15,-.095,.15],[.81,-.02,-.18,.12],[1.02,-.29,-.31,.075]];for(let v=1;v<w.length;v++){let[y,P,b,C]=w[v-1],[D,L,U,V]=w[v],R=[M*y,P,C],z=[M*y,b,C-.037],B=[M*D,L,V],Z=[M*D,U,V-.024];l(R,z,B,v===4?.28:.93),l(z,Z,B,v===4?.38:.7);for(let se=0;se<4;se++){let he=se/4,fe=M*(y+(D-y)*he);l([fe,b+(U-b)*he+.02,C+(V-C)*he-.02],[fe+M*(D-y)*.31,b+(U-b)*(he+.23)+.03,C+(V-C)*he-.02],[fe+M*.085,b+(U-b)*he-.081,C+(V-C)*he-.025],.62-v*.071)}}l([M*.108,.17,.033],[0,.44,-.013],[0,-.38,.025],.92),l([M*.108,.17,.033],[0,.44,-.013],[0,-.06,-.088],.66),l([M*.108,.17,.033],[0,-.06,-.088],[0,-.38,.025],.55),l([M*.09,-.18,.015],[0,-.22,.001],[M*.152,-.57,.054],.52),l([M*.076,.31,.003],[0,.29,.119],[0,.45,.067],.93),l([M*.076,.31,.003],[0,.45,.067],[0,.44,-.013],.75),l([M*.042,.41,.029],[0,.45,.067],[0,.56,.015],-.74)}let c=new nn;c.setAttribute("position",new Ke(t,3)),c.setAttribute("value",new Ke(n,1));function h(M,w,v,y,P,b,C,D){let L=a()*Bh;s.push({x:M,y:w,z:v,rad:y,speed:P,angle:b,phase:L,rest:y===0,turn:a()<.5?1:-1,scatter:.56+.72*a(),radius:7.1+3.8*a(),height:6.8+5.5*a(),delay:a()*.12,duration:7.1+2.8*a(),start:-100,armed:!0}),r.push(C,D,L)}for(let[M,w,v,y,P,b,C]of[[-38,-42,35,15,.34,9,.19],[41,-26,33,13,.32,6,.16],[85,-100,4,28,.28,12,1],[-48,-92,-9,24,.34,8,.96],[6,73,55,25,.33,11,.33]]){let D=a()*Bh;for(let L=0;L<b;L++)h(M,w,v+a()*6,y*(.79+.31*a()),P,D+L*.15+a()*.17,.57+.36*a(),C)}for(let[M,w,v]of[[144,-130,6],[71,-130,7],[-44,-134,6]])for(let y=0;y<v;y++){let P=y*2.4+a()*.55,b=1.5+.83*y;h(M+ts(P)*b,w+li(P)*b,-27.9,0,0,P,.51+.23*a(),.89+.11*a())}c.instanceCount=s.length,c.setAttribute("plumage",new kt(new Float32Array(r),3));function d(M,w){let v=new kt(new Float32Array(s.length*w),w);return v.setUsage(ii),c.setAttribute(M,v),v}let u=d("centre",3),f=d("pose",4),p=d("wings",3),g=new at({side:pt,uniforms:{time:e.time,day:e.day,exposure:e.exposure,sunset:e.sunset??{value:0}},vertexShader:`attribute vec3 centre,plumage,wings;
   attribute vec4 pose;
   attribute float value;
   uniform float time;
   varying vec3 colour;
   void main(){
     float span=abs(position.x),g=plumage.z,openWing=wings.x,effort=wings.y;
     float glide=smoothstep(-.54,.47,sin(time*1.54+g));
     float beat=time*(9.8+sin(g)*1.7)+g+wings.z*6.981317;
     float stroke=sin(beat-span*1.33)*mix(glide,1.,effort);
     float flex=.09+stroke*(.68+.31*effort);
     vec3 b=position;
     // Fold the primaries back along the body before touchdown.
     float fold=(1.-openWing)*smoothstep(.09,.55,span);
     b.x*=mix(cos(flex),.105,fold);
     b.y-=fold*span*.48;
     b.z+=span*sin(flex)*openWing+pose.w*b.y+pose.z*b.x;
     vec2 f=pose.xy,side=vec2(f.y,-f.x);
     vec3 p=centre+plumage.x*vec3(side*b.x+f*b.y,b.z);
     float shade=plumage.y*(.91+.09*sin(g+time*2.4)+.09*stroke*span);
     colour=(value<0.?vec3(.82,.49,.16):vec3(1.,.966,.928)*value)*shade;
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`varying vec3 colour;uniform float day,exposure,sunset;
   void main(){
     vec3 tint=mix(vec3(.51,.60,.79),vec3(1.06),day)*mix(vec3(1.),vec3(1.07,.89,.71),sunset);
     gl_FragColor=vec4(colour*tint*sqrt(exposure/.86),1.);
   }`}),m=new ct(c,g);m.name="Rooks and lake gulls",m.frustumCulled=!1,i.add(m);let x=new oe(1e4,1e4,1e4),_=x.clone(),S=new oe,E=-1;function A(M){let w=e.eyePoint?.value??x,v=e.beast?.value??x,y=M<E||M-E>1||w.distanceToSquared(_)>900;if(!(M===E&&!y)){_.copy(w),E=M;for(let P=0;P<s.length;P++){let b=s[P],C=b.angle+b.speed*M,D=b.phase,L=b.x+b.rad*ts(C),U=b.y+.74*b.rad*li(C),V=b.z,R=kh(.74*ts(C),-li(C)),z=.19,B=.025*ts(C*2+D);b.rest?(L+=.35*li(.48*M+D),U+=.24*ts(.57*M+D),V+=.24*js(L,U,M),R=b.angle+.12*li(.51*M+D),z=.03*li(M*1.36+D),B=0):V+=li(C*2+D)*1.6,S.set(L,U,V);let Z=S.distanceToSquared(w),se=S.distanceToSquared(v),he=b.rest?23:16;if(y&&(b.start=-100,b.armed=!0),M>b.start+b.duration&&(Z>(he+5)**2&&se>39**2&&(b.armed=!0),b.armed&&(Z<he*he||se<32**2))){let ie=se/1024<Z/(he*he)?v:w;b.heading=kh(U-ie.y,L-ie.x)+b.turn*b.scatter,b.start=M+b.delay,b.armed=!1}let fe=M-b.start,_e=fe/b.duration,Ie=b.rest?0:1,Y=0;if(_e>=0&&_e<1){let ie=No(fe,0,.25),pe=1-No(_e,.82,1),we=Bh*_e,be=b.heading+b.turn*we,$=b.radius*(b.rest?1:.68);L+=b.turn*$*(li(be)-li(b.heading)),U-=b.turn*$*(ts(be)-ts(b.heading)),V+=b.height*(1-uv(-fe*.89))*(1-No(_e,.39,1));let ue=be-R,X=ie*pe;R+=kh(li(ue),ts(ue))*X,Y=ie*(1-No(fe,.69,2.7)),z+=X*(.34*b.turn+.09*li(D+fe*2.6)-z),B+=.34*Y-.13*No(_e,.49,.85)*pe,b.rest&&(Ie=X)}u.setXYZ(P,L,U,V),f.setXYZW(P,ts(R),li(R),z,B),p.setXYZ(P,Ie,Y,dv(fe,0,2.7))}u.needsUpdate=f.needsUpdate=p.needsUpdate=!0}}return A(e.time.value),A}var Jc=[[90,-108,27,.49],[54,-103,17,-.36],[118,-135,21,.84],[-40,-105,23,2.92]],pv=[[.57,.086,.083],[.054,.32,.286],[.082,.196,.399],[.46,.076,.157]];function Gd(i,e={}){let t=(...$)=>new oe(...$),{sin:n,cos:s,PI:r,abs:o,max:a,min:l}=Math,c={value:1},h={value:.86},d={value:0},u={side:pt,uniforms:{day:c,exposure:h,time:d,grain:e.grain,sunset:e.sunset,mirrored:e.mirrored},vertexShader:`
 ${bs}
 attribute vec3 dye,cloth;
 attribute float finish;
 uniform vec3 livery;
 varying vec3 col,P,canvasUV,local,sheetN;
 varying float kind;
 void main(){
   vec3 q=position;
   local=position;canvasUV=cloth;kind=finish;
   col=dye.r<0.?livery:dye;
   sheetN=vec3(0.);
   if(cloth.z>.5){
     vec2 anchor=modelMatrix[3].xy;
     float wind=gustAt(anchor);
     float u=cloth.x,v=cloth.y;
     float phase=dot(anchor,vec2(.071,.032))+.31*position.z;
     if(cloth.z<1.5||cloth.z>3.5){
       // The upper edge is tied to the yard. The lower corners are
       // held by the sheets. The unrestrained foot snaps in the gusts.
       float belly=4.*v*(1.-v)*(1.-.78*u*u);
       float foot=(1.-v)*(1.-u*u);
       float A=4.62*time+phase+6.3*u-3.47*v;
       float B=18.6*u+v*3.2+.72*sin(A);
       float C=30.4*u+2.1*sin(v*3.+.55*A);
       float ripple=sin(A);
       q.x+=belly*(.25*wind+.094*ripple)+foot*(.15*wind+.114*ripple);
       q.x+=(.062*sin(B)+.047*sin(C))*(belly+.71*foot);
       q.z+=foot*(.117*wind+.095*ripple+.028*sin(B));
       q.y+=u*belly*.065*ripple;
       vec3 tangent=vec3(1.,-.232+u*.48*sin(v*3.14159)-.12*cos(B)-.11*cos(C),
         -1.04*cos(v*3.14159)*(1.-.74*u*u)+.12*sin(B)+.04*wind);
       sheetN=mat3(modelMatrix)*tangent;
     }else if(cloth.z<2.5){
       float flutter=5.74*time+phase-8.92*u;
       q.y+=u*(.44*wind+.54*sin(flutter)+.15*sin(1.93*flutter+.66*v));
       q.z+=u*(.16*sin(flutter+.76)+.05*wind);
     }else{
       float tension=sin(3.14159*v)*sin(3.14159*u);
       q.y+=tension*(.25*wind+.081*sin(phase+time*3.68+u*8.));
       sheetN=mat3(modelMatrix)*vec3(.58*cos(3.14159*u)*sin(3.14159*v),1.,.26*cos(3.14159*v));
     }
   }
   vec4 p=modelMatrix*vec4(q,1.);
   P=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,fragmentShader:`
 varying vec3 col,P,canvasUV,local,sheetN;
 varying float kind;
 uniform float day,exposure,sunset,mirrored,time;
 uniform sampler2D grain;
 uniform vec3 livery;
 float band(float d,float radius){
   float aa=max(.0001,fwidth(d)*.65);
   return 1.-smoothstep(radius-aa,radius+aa,abs(d));
 }
 float seam(float x,float r){
   return band(fract(x+.5)-.5,r)*(1.-smoothstep(.26,.69,fwidth(x)));
 }
 void main(){
   if(mirrored>.5&&P.z< -27.995)discard;
   vec3 n=normalize(cross(dFdx(P),dFdy(P))),eye=normalize(cameraPosition-P);
   vec3 sun=normalize(mix(vec3(-.92,-.66,.68),vec3(.63,.78,.27),sunset));
   vec3 base=col;
   float ao=1.,gleam=0.;
   if(canvasUV.z>.5){
     vec2 uv=canvasUV.xy;
     bool jib=canvasUV.z>2.5&&canvasUV.z<3.5;
     if(canvasUV.z<1.5||canvasUV.z>2.5){
       n=normalize(sheetN);if(dot(n,eye)<0.)n=-n;
       float u=uv.x,v=uv.y;
       float panels=jib?u*6.:u*6.5;
       float border=jib?min(min(u,1.-u),min(v,1.-v)):min((1.-abs(u))*.84,min(v,1.-v));
       float stitch=seam(panels,.024);
       float light=texture2D(grain,uv*vec2(.75,.42)+local.z*.013).r;
       float wrinkle=sin(panels*6.283+.73*cos(v*6.+u*3.));
       float edge=1.-smoothstep(.035,.34,border);
       base*=.95+.25*(light-.43)-.23*stitch+.046*wrinkle-.12*edge;
       // Reinforced hems, a narrow gold braid and thin linen panel seams.
       float piping=jib?.024:.059;
       base=mix(base,base*mix(livery,vec3(.3,.19,.095),jib?.79:.06),1.-smoothstep(piping-.008,piping+.008,border));
       base=mix(base,vec3(.786,.545,.247),band(border-piping*.63,.0048)*.92);
       if(!jib){
         base=mix(base,livery*.84,band(border-.082,.005)*.77);
         base*=1.-.13*band(v-.087,.005);
         if(canvasUV.z>3.5){
           // Eight-point compass and bearing marks, printed directly onto
           // the curved sail instead of floating on a separate surface.
           vec2 d=(uv-vec2(0.,.49))/vec2(.263,.36);
           float r=length(d),a=atan(d.y,d.x);
           float sector=a*1.2732395;
           float theta=(fract(sector+.5)-.5)*.785398;
           float lengthScale=mix(.73,1.,step(.5,cos(4.*a)));
           float e=r*(cos(theta)+3.92*abs(sin(theta)))/lengthScale;
           float blur=max(.012,fwidth(e)*.52);
           vec3 ink=mix(livery*.78,vec3(.74,.47,.189),step(0.,theta));
           base=mix(base,livery,band(r-.73,.025)+.46*band(r-.808,.015));
           base=mix(base,ink,1.-smoothstep(1.-blur,1.+blur,e));
           base=mix(base,livery,band(r,.128));
           base=mix(base,vec3(.89,.58,.22),band(r-.113,.029));
         }
       }
       ao=.95-.22*smoothstep(.83,1.,v)-.12*edge;
       // Thin linen transmits the light from behind.
       base*=.79+.32*abs(dot(n,sun))+.19*max(dot(-n,sun),0.);
     }
   }else if(kind<1.5){
     bool deck=kind>.5;
     vec2 uv=vec2(local.x,deck?local.y:local.z-.81*pow(abs(local.x)/13.5,4.)+.026*local.x);
     float strip=uv.y*(deck?3.41:4.21);
     float board=floor(strip);
     float offset=fract(sin(board*146.31)*3742.1);
     float x=uv.x+.05*sin(uv.y*.91);
     float oak=texture2D(grain,vec2(x*.044,uv.y*.61)+offset).r;
     float rings=texture2D(grain,vec2(x*.22,uv.y*2.51)+.14*oak).r;
     float join=seam(strip,.043),butt=seam((x+offset*15.)*.195,.0045);
     base*=.68+.39*oak+.26*rings+.17*offset-.35*join-.27*butt;
     base*=1.+.1*seam(strip-.11,.043);
     if(deck){
       float mast=length(vec2(mod(x+3.95,7.76)-3.95,local.y));
       ao=.56+.37*smoothstep(.25,2.55,mast);
       ao*=.77+.23*smoothstep(-7.91,-5.6,x);
       ao*=1.-.26*smoothstep(2.3,4.1,abs(local.y));
     }else{
       ao*=.53+.47*smoothstep(-.3,1.7,local.z);
       base=mix(base,base*vec3(.41,.71,.69),1.-smoothstep(.03,.75,local.z+.19*oak));
       float caustic=texture2D(grain,P.xy*.083+vec2(P.z*.68,time*.081)).r;
       base+=vec3(.02,.088,.095)*smoothstep(.51,.75,caustic)*(1.-smoothstep(.26,1.93,local.z));
     }
   }else if(kind<2.5){
     gleam=.5*pow(max(dot(n,normalize(sun+eye)),0.),21.)+.23*pow(1.-abs(dot(eye,n)),3.);
     base*=.77+.36*texture2D(grain,local.xz*.36+local.y*.11).r;
   }
   float diffuse=max(dot(n,sun),0.);
   vec3 ambient=mix(vec3(.43,.48,.57),vec3(.72,.76,.82),n.z*.5+.5);
   if(canvasUV.z>.5)ambient+=.12;
   vec3 color=base*ao*(ambient+diffuse*vec3(.56,.47,.33))+vec3(1.,.82,.56)*gleam;
   color*=mix(vec3(.45,.54,.69),vec3(1.04,1.017,.98),day);
   color*=mix(vec3(1.),vec3(1.22,.89,.71),sunset);
   color*=.65+.35*smoothstep(-28.,-27.42,P.z);
   if(kind>3.5)color=col*(1.15+.11*sin(5.2*time+P.x)-.29*day);
   gl_FragColor=vec4(color*sqrt(exposure/.86),1.);
 }`},f=[],p=[],g=[],m=[],x=[0,0,0],_=[.349,.199,.123],S=[.259,.124,.076],E=[.096,.109,.125],A=[.165,.131,.103],M=[.786,.537,.238],w=[.565,.338,.165],v=[.935,.84,.662],y=[1,.69,.292],P=[.564,.373,.22],b=[.057,.075,.076],C=[-1,0,0],D=[.388,.263,.128];function L($,ue,X,O){return $.cloth=[ue,X,O],$}function U($,ue,X,O){let H=O===y?4:O===M||O===D?2:O===P?1:O===E||O===A||O===b?3:0;for(let j of[$,ue,X])f.push(j.x,j.y,j.z),p.push(...O),g.push(H),m.push(...j.cloth??x)}function V($,ue,X,O,H){U($,ue,X,H),U($,X,O,H)}function R($,ue,X,O,H=5,j=X){let Q=ue.clone().sub($).normalize(),N=Q.clone().cross(o(Q.z)>.92?t(0,1,0):t(0,0,1)).normalize(),ee=Q.clone().cross(N),J=(ae,te,I)=>ae.clone().addScaledVector(N,I*s(te*2*r/H)).addScaledVector(ee,I*n(te*2*r/H));for(let ae=0;ae<H;ae++)V(J($,ae,X),J($,ae+1,X),J(ue,ae+1,j),J(ue,ae,j),O)}let z=($,ue,X,O,H,j,Q=O,N=8)=>R(t($,ue,X),t($,ue,X+H),O,j,N,Q),B=($,ue,X,O)=>t($.x+ue,$.y+X,$.z+O);function Z($,ue,X,O,H,j,Q){let N=t($-O*.5,ue-H*.5,X),ee=B(N,O,0,0),J=B(ee,0,H,0),ae=B(N,0,H,0),te=I=>B(I,0,0,j);for(let[I,T]of[[N,ee],[ee,J],[J,ae],[ae,N]])V(I,T,te(T),te(I),Q);V(te(N),te(ee),te(J),te(ae),Q)}let se=$=>3.59*a(.001,1-Math.pow(o($),2.45))**.69*(1-$*.135)+.53*(1-$),he=$=>3.14+1.41*$**4-.44*$,fe=($,ue,X)=>t($*(12.45+X*1.05),ue*se($)*(.43+.63*n(X*1.86)),-1.35+X*(he($)+1.35)),_e=[0,.225,.275,.333,.396,.459,.493,.559,.626,.694,.729,.919,.952,.983,1],Ie=[b,S,_,S,_,D,S,_,S,M,E,C,D,M],Y=[0,0,0,.017,.024,.018,.046,.017,.023,.015,.041,0,.015,.032,.051];for(let $=0;$<48;$++){let ue=$/24-1,X=ue+1/24;V(fe(ue,-1,1),fe(X,-1,1),fe(X,1,1),fe(ue,1,1),P);for(let O of[-1,1]){let H=(J,ae)=>B(fe(J,O,_e[ae]),0,O*Y[ae],0);for(let J=0;J<_e.length-1;J++){let ae=H(ue,J),te=H(X,J);if(J>=3&&J<=9){let I=B(ae,0,-O*.042,.034),T=B(te,0,-O*.042,.034);V(ae,te,T,I,b),V(I,T,H(X,J+1),H(ue,J+1),Ie[J])}else V(ae,te,H(X,J+1),H(ue,J+1),Ie[J])}let j=fe(ue,O,1),Q=fe(X,O,1),N=B(j,0,0,.71),ee=B(Q,0,0,.71);if(R(j,N,.054,_,5,.036),R(N,ee,.072,w),R(B(N,0,0,-.38),B(ee,0,0,-.38),.038,S,4),$%3===0&&(R(B(j,0,0,.59),B(j,0,0,.76),.074,M),R(B(j,0,O*.064,-.085),B(j,0,O*.058,-.51),.048,D)),$%3===2&&$<46){let J=fe(ue,O,.834),ae=B(J,0,O*.122,0);R(B(J,0,-O*.17,0),ae,.248,D,12);let te=$%5===0||$%2===1;for(let I=0;I<12;I++){let T=(q,re)=>B(ae,re*s(q*r/6),0,re*n(q*r/6));V(T(I,.248),T(I+1,.248),T(I+1,.181),T(I,.181),M),U(ae,T(I,.181),T(I+1,.181),te?y:b)}te&&R(B(ae,0,O*.006,-.177),B(ae,0,O*.006,.177),.019,E,4)}}}for(let $ of[-1,1])V(fe($,-1,0),fe($,-1,1),fe($,1,1),fe($,1,0),S);Z(-10.18,0,3.52,4.68,4.56,2.27,S);for(let $ of[-1,1]){for(let ue of[-.88,-.58,.31,.74]){let X=fe(ue,$,1);z(X.x,X.y,X.z,.078,1.19,_),z(X.x,X.y,X.z+1.11,.225,.13,D,.248),z(X.x,X.y,X.z+1.24,.208,.43,y,.252),z(X.x,X.y,X.z+1.67,.326,.315,E,.045),z(X.x,X.y,X.z+1.94,.056,.1,M);for(let O=0;O<4;O++){let H=O*r*.5;R(B(X,.205*s(H),.205*n(H),1.19),B(X,.259*s(H),.259*n(H),1.69),.025,D,4)}}for(let ue of[4.56,5.57])Z(-10.18,$*2.32,ue,4.83,.18,.112,w);for(let ue=0;ue<6;ue++){let X=-12.37+ue*.748,O=$*2.31;Z(X+.35,O,4.73,.57,.096,.81,ue%3?y:b),Z(X+.35,O+$*.061,5.12,.6,.055,.047,_),Z(X+.35,O+$*.061,4.72,.05,.055,.84,_),z(X,O,4.49,.088,1.34,w),z(X,O,5.49,.118,.1,M)}for(let[ue,X]of[[-12.536,y],[-7.77,b]])for(let O=0;O<3;O++){let H=$*(.41+.65*O);Z(ue,H,4.73,.09,.49,.72,X),Z(ue-.065,H,5.05,.06,.53,.05,_),Z(ue-.065,H,4.72,.06,.042,.74,_)}for(let ue=0;ue<7;ue++){let X=(O,H)=>t(O,$*(2.665-H*.38),5.78+.61*n(H*r/14));V(X(-12.83,ue),X(-7.58,ue),X(-7.58,ue+1),X(-12.83,ue+1),ue%2?E:b),R(X(-12.83,ue),X(-12.83,ue+1),.055,D),R(X(-7.58,ue),X(-7.58,ue+1),.055,D);for(let O of[-12.54,-7.83])U(t(O,0,5.76),X(O,ue),X(O,ue+1),_)}Z(-10.2,$*2.65,5.73,5.29,.156,.134,M);for(let ue=0;ue<5;ue++)Z(-7.62+ue*.31,$*2.77,4.48-ue*.203,.34,.81,.16,w);for(let ue of[2.34,3.2])R(t(-7.9,$*ue,4.5),t(-6.19,$*ue,3.4),.094,_)}R(t(-12.8,0,6.41),t(-7.58,0,6.41),.096,D);let ie=($,ue)=>t(-6.32,ue*s($*r/12),4.53+ue*n($*r/12));Z(-6.56,0,3.33,.38,.31,1.28,_),R(t(-6.71,0,4.53),t(-6.19,0,4.53),.148,M,9);for(let $=0;$<24;$++)R(ie($,.68),ie($+1,.68),.063,w),$%3||(R(ie($,.1),ie($,.89),.043,_),R(ie($,.82),ie($,.91),.058,M));for(let $ of[-3.4,3.84]){let ue=he($/13.5);Z($,0,ue-.06,2.42,2.25,.26,_),Z($,0,ue+.21,2.17,1.95,.053,b);for(let X=-4;X<=4;X++)Z($+X*.235,0,ue+.26,.083,1.92,.055,w);for(let X=-2;X<=2;X++)Z($,X*.39,ue+.31,2.19,.064,.04,S);for(let X of[-1,1]){let O=X*2.49;for(let j=0;j<2;j++){let Q=$+j*.87-.43,N=.78+.16*j;z(Q,O,ue,.31,N*.5,_,.39),z(Q,O,ue+N*.5,.39,N*.5,_,.316);for(let ee=0;ee<3;ee++)z(Q,O,ue+N*(.09+.38*ee),ee===1?.406:.359,.061,E);for(let ee=0;ee<10;ee++){let J=ae=>t(Q+.316*s(ae*r*.2),O+.316*n(ae*r*.2),ue+N);U(t(Q,O,ue+N),J(ee),J(ee+1),w)}}let H=j=>t($+1.37+(.24+j*.004)*s(j*.65),X*1.69+(.22+j*.004)*n(j*.65),ue+.11);for(let j=0;j<38;j++)R(H(j),H(j+1),.032,D,3)}}R(t(10,0,3.22),t(17.9,0,6.58),.2,_,8,.077),R(t(14.93,0,5.33),t(14.93,0,2.69),.083,_,6,.05),R(t(12.96,0,1.65),t(14.93,0,2.69),.043,A),R(t(14.93,0,2.69),t(17.84,0,6.54),.042,A),R(t(7.1,0,18.45),t(17.84,0,6.54),.042,A);for(let[$,ue,X,O,H]of[[-7.92,16.9,3.7,6.51,2],[.04,22.61,5.94,5.04,3],[7.1,18.76,4.56,5.41,3]]){z($,0,3,.235,ue-3,_,.073),z($,0,ue-.03,.157,.43,M,.021),z($,0,ue*.64,.33,.44,S,.77),z($,0,ue*.64+.44,.79,.128,D);let j=Q=>t($+.74*s(Q*r/6),.74*n(Q*r/6),ue*.64+1.11);for(let Q=0;Q<12;Q++){let N=j(Q);z(N.x,N.y,N.z-.63,.032,.64,_,.034,4),R(N,j(Q+1),.043,w,4)}for(let Q of[-1,1]){for(let N of[-1,0,1]){let ee=($+1.69*N)/13.5,J=fe(ee,Q,1);R(t($,0,ue-1.36),J,.034,A,4),R(t($,0,ue*.64),J,.042,A,4),z(J.x,J.y,J.z+.64,.097,.258,_)}for(let N=0;N<12;N++){let ee=.1+N*.067,J=ae=>fe(($+1.69*ae)/13.5,Q,1).lerp(t($,0,ue*.64),ee);R(J(-1),J(1),.023,A,3)}}for(let Q=0;Q<H;Q++){let N=(ue-O-1.26)/H,ee=X*(1-.206*Q),J=O+Q*N,ae=N-.34,te=(I,T)=>L(t($+.23*ee*I+l(1.58,.33*ee)*n(T*r)*(1-.77*I*I),ee*I*(1-.13*T-.082*n(r*T)),J+T*ae+.49*I*I*(1-T)),I,T,Q===0?4:1);R(te(-1.28,1),te(1.28,1),.103,w,7);for(let I of[-1,1]){let T=te(I*1.21,1),q=fe(($-1.53)/13.5,I,1);R(T,t($,0,ue-.48),.032,A,4),R(te(I,0),q,.036,A,4),R(T,fe(($-2.3)/13.5,I,1),.022,A,3),R(te(I*1.15,1),te(I*1.245,1),.132,D,6);for(let re=1;re<5;re++){let Me=te(I*re*.215,1);z(Me.x,Me.y,Me.z-.15,.037,.272,A,.037,4)}}for(let I=0;I<24;I++)for(let T=0;T<11;T++){let q=I/12-1,re=T/11,Me=(F,K)=>te(q+F/12,re+K/11);V(Me(0,0),Me(1,0),Me(1,1),Me(0,1),v)}}for(let Q=0;Q<12;Q++){let N=(ee,J)=>L(t($-.345*ee,0,ue-.13-J*(1.18-.093*ee)),ee/12,J,2);V(N(Q,0),N(Q,1),N(Q+1,1),N(Q+1,0),Q===2?M:C)}}R(t(-7.92,0,16.36),t(.04,0,22.06),.035,A),R(t(.04,0,22.06),t(7.1,0,18.5),.035,A);for(let[$,ue,X,O]of[[8.1,17.11,14.76,5.57],[11.39,13.47,17.68,6.63]]){let H=(j,Q)=>L(t($+(X-$)*j*(1-Q),-.62*n(j*r)*n(Q*r),5.46+j*(O-5.46)*(1-Q)+(ue-5.46)*Q),j,Q,3);for(let j=0;j<10;j++)for(let Q=0;Q<10;Q++)V(H(j/10,Q/10),H((j+1)/10,Q/10),H((j+1)/10,(Q+1)/10),H(j/10,(Q+1)/10),v);R(H(0,1),H(1,0),.043,A),R(H(0,1),H(0,0),.032,A),R(H(0,0),t($-1,-1,3.8),.032,A)}let pe=new gt;for(let[$,ue,X]of[["position",f,3],["dye",p,3],["finish",g,1],["cloth",m,3]])pe.setAttribute($,new Ke(ue,X));let we=mv(d,c,h,e),be=Jc.map(([$,ue,X,O],H)=>{let j=new at({...u,uniforms:{...u.uniforms,livery:{value:t(...pv[H])}}}),Q=new ct(pe,j);return Q.position.set($,ue,-28),Q.scale.setScalar(X/27),Q.rotation.order="ZYX",Q.rotation.z=O,Q.name="Lake fleet "+(H+1),Q.add(new ct(we.geometry,we.material)),i.add(Q),Q});return($,ue,X)=>{c.value=ue,h.value=X,d.value=$;for(let O=0;O<be.length;O++){let H=be[O],[j,Q,N,ee]=Jc[O],J=O*2.36,ae=ee+.024*n($*.31+J)+.008*n($*.71+J),te=j+.39*n($*.37+J),I=Q+.24*s($*.42-J),T=s(ae),q=n(ae),re=N*.13,Me=N*.38,F=js(te+T*Me,I+q*Me,$),K=js(te-T*Me,I-q*Me,$),le=js(te-q*re,I+T*re,$),Re=js(te+q*re,I-T*re,$);H.position.set(te,I,-28+(F+K)*.16+(le+Re)*.34),H.rotation.set((le-Re)/(.9*re*2)+.009*n($*.76+J),(K-F)/(Me*2),ae,"ZYX"),e.fleetPose?.value[O]?.set(te,I,N,ae)}}}function mv(i,e,t,n){let s=[],r=[],o=[],a=[];for(let h of[-1,1])for(let d=0;d<=38;d++){let u=d/38,f=1-.83*u,p=3.59*Math.max(.001,1-f**2.45)**.69*(1-f*.135)+.53*(1-f);for(let g=0;g<=4;g++){let m=g*.25,x=s.length/3;s.push(12.93*f+.029,p*h*.74+h*m*(.38+u*1.8),0),r.push(u,m),a.push(0,0,0),d&&g&&o.push(x-6,x-1,x,x-6,x,x-5)}}for(let h=0;h<144;h++){let d=h%2?1:-1,u=.035+.58*(h*.61803%1)**1.6,f=1-.83*u,p=3.59*Math.max(.001,1-f**2.45)**.69*(1-f*.135)+.53*(1-f),g=s.length/3;for(let m=0;m<4;m++)s.push(12.93*f,d*(p*.761+.15+.57*u),0),r.push(m<2?-1:1,m%2?1:-1),a.push(d,h*.41421%1,h*.82897%1);o.push(g,g+1,g+2,g+2,g+1,g+3)}let l=new gt;l.setAttribute("position",new Ke(s,3)),l.setAttribute("uv",new Ke(r,2)),l.setIndex(o),l.setAttribute("spray",new Ke(a,3));let c=new at({transparent:!0,depthWrite:!1,side:pt,uniforms:{time:i,day:e,exposure:t,grain:n.grain,mirrored:n.mirrored},vertexShader:`
   ${Ki}
   varying vec2 st;
   varying float bead;
   attribute vec3 spray;
   uniform float time;
   void main(){
     st=uv;bead=0.;
     if(spray.x!=0.){
       float flight=.33+.34*spray.z,age=fract(time/flight+spray.y),dt=age*flight;
       vec3 drift=vec3(-1.98*dt,spray.x*(.46+1.14*spray.y)*dt,0.);
       vec4 b=modelMatrix*vec4(position+drift,1.);
       b.z=-27.912+lakeSwell(b.xy,time).z+4.905*dt*(flight-dt);
       vec4 centre=viewMatrix*b;
       centre.xy+=st*vec2(.023,.038)*(.62+spray.z);
       bead=.12+.86*sin(3.14159*age);
       gl_Position=projectionMatrix*centre;
       return;
     }
     vec4 a=modelMatrix*vec4(position,1.);
     float crest=sin(3.14159*st.y)*(1.-st.x)*smoothstep(.0,.24,st.x);
     float phase=st.x*39.-time*4.7+st.y*4.1+dot(a.xy,vec2(.27,.54));
     a.z=-27.943+lakeSwell(a.xy,time).z+crest*(.39+.155*sin(phase)+.09*sin(phase*1.71));
     gl_Position=projectionMatrix*viewMatrix*a;
   }`,fragmentShader:`
   uniform float time,exposure,day,mirrored;
   uniform sampler2D grain;
   varying vec2 st;
   varying float bead;
   void main(){
     if(mirrored>.5)discard;
     if(bead>0.){
       gl_FragColor=vec4(vec3(.81,.93,.98)*(.44+.56*day)*sqrt(exposure/.86),
         bead*(1.-smoothstep(.19,1.,dot(st,st))));
       return;
     }
     float q=texture2D(grain,st*vec2(.83,.142)-vec2(.083,.031)*time).r;
     float grit=texture2D(grain,st*vec2(4.3,.72)-time*.19+q*.54).r;
     float line=1.-smoothstep(.02,.42,abs(st.y-.47+.54*(q-.5)));
     float alpha=smoothstep(.23,.59,.51*q+.49*grit)*line*(1.-smoothstep(.44,1.,st.x))*smoothstep(0.,.13,st.x);
     vec3 col=mix(vec3(.23,.53,.62),vec3(.93,.988,1.),smoothstep(.21,.69,grit));
     gl_FragColor=vec4(col*(.49+day*.51)*sqrt(exposure/.86),alpha*.88);
   }`});return c.forceSinglePass=!0,{geometry:l,material:c}}function Hd(i){let l=new Uint32Array(842401),c=[];for(let A of i)/^(Blackwater|Glen |Forested banks|Firs |Refectory \| (Levitation|Embroidered))/.test(A.name)||c.push({p:A.geometry.attributes.position.array,i:A.geometry.index.array});function h(A,M){for(let w=0;w<c.length;w++){let{p:v,i:y}=c[w];for(let P=0;P<y.length;P+=3){let b=3*y[P],C=3*y[P+1],D=3*y[P+2],L=Math.max(0,Math.floor((Math.min(v[b],v[C],v[D])+161-.43)/3)),U=Math.min(107,Math.floor((Math.max(v[b],v[C],v[D])+161+.43)/3)),V=Math.max(0,Math.floor((Math.min(v[b+1],v[C+1],v[D+1])+186-.43)/3)),R=Math.min(119,Math.floor((Math.max(v[b+1],v[C+1],v[D+1])+186+.43)/3)),z=Math.max(0,Math.floor((Math.min(v[b+2],v[C+2],v[D+2])+30-.43)/3)),B=Math.min(64,Math.floor((Math.max(v[b+2],v[C+2],v[D+2])+30+.43)/3)),Z=w<<24|P;for(let se=z;se<=B;se++)for(let he=V;he<=R;he++){let fe=se*12960+he*108;for(let _e=fe+L;_e<=fe+U;_e++)A?A[M[_e]++]=Z:l[_e+1]++}}}}h(null,null);for(let A=1;A<l.length;A++)l[A]+=l[A-1];let d=new Uint32Array(l[l.length-1]);h(d,l.slice());let u=new Ai,f=new oe,p=new oe,g=new oe,m=new oe,x=new oe,_=new oe(-160,-185,-27.49),S=new oe(160,170,160);function E(){let A=0,M=Math.floor((g.x+161)/3)+108*Math.floor((g.y+186)/3)+12960*Math.floor((g.z+30)/3),w=l[M+1];for(let v=l[M];v<w;v++){let y=d[v],{p:P,i:b}=c[y>>>24],C=y&16777215,D=b[C]*3,L=b[C+1]*3,U=b[C+2]*3;if(g.z-.43>Math.max(P[D+2],P[L+2],P[U+2])||g.z+.43<Math.min(P[D+2],P[L+2],P[U+2])||g.x-.43>Math.max(P[D],P[L],P[U])||g.x+.43<Math.min(P[D],P[L],P[U])||g.y-.43>Math.max(P[D+1],P[L+1],P[U+1])||g.y+.43<Math.min(P[D+1],P[L+1],P[U+1]))continue;u.a.fromArray(P,D),u.b.fromArray(P,L),u.c.fromArray(P,U),u.closestPointToPoint(g,f),f.subVectors(g,f);let V=f.lengthSq();if(!(V<.43*.43))continue;let R=Math.sqrt(V);R<1e-8?(u.getNormal(f),f.dot(x)>0&&f.negate()):f.multiplyScalar(1/R),.43-R>A&&(A=.43-R,p.copy(f))}return A>1e-5&&g.addScaledVector(p,A+1e-4).clamp(_,S),A}return function(M,w){let v=w.length();if(!Number.isFinite(v)||(M.clamp(_,S),v===0))return M;let y=Math.ceil(v/.19);x.copy(w).divideScalar(y);for(let P=0;P<y;P++){m.copy(M),g.addVectors(m,x).clamp(_,S);let b=0;for(let C=0;C<5&&(b=E(),!(b<=1e-5));C++);if(b>.025&&g.distanceToSquared(m)>.09)break;M.copy(g)}return M}}var Wd=`
uniform sampler2D clouds;
${gd}
uniform float day;
uniform float exposure;
const float PI=3.14159265;
vec3 skyColor(vec3 v){
 float z=clamp(v.z,0.,1.);
 vec2 uv=vec2(.5-atan(v.y,v.x)/(2.*PI),asin(z)*.63662);
 // Suppress the one-pixel mip seam at the longitude wrap.
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
 vec3 h=textureGrad(clouds,uv,dx,dy).rgb;
 vec3 light=h*h/max(vec3(.03),1.-h*h);
 vec3 blue=mix(vec3(.53,.735,1.0),vec3(.025,.125,.43),smoothstep(0.,.56,z));
 float lum=dot(light,vec3(.42,.43,.15));
 float c=smoothstep(.015,.24,lum-.07-.32*exp(-z*4.8));
 vec3 sky=mix(blue,vec3(1.,.91,.8)*(1.+lum*.6),c*.69);
 float disk=pow(max(0.,dot(v,normalize(vec3(-.505,.827,.249)))),580.);
 sky+=vec3(1.,.74,.4)*(disk*.45+smoothstep(.82,.98,disk)*2.)*(1.-backlight);
 sky=evening(v,sky,c,lum);
 return mix(light*vec3(.61,.61,.79),sky,day);
}
vec3 displayColor(vec3 hdr){
 vec3 x=max(vec3(0.),hdr*exposure);
 vec3 c=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);
 return pow(clamp(c,0.,1.),vec3(.45455));
}`,Oh=`
#ifdef LAKE_SURFACE
 uniform float time;
 ${Ki}
#endif
attribute float surface;
attribute float occlusion;
attribute vec3 pane;
varying vec3 paneData;
uniform mat4 sunMatrix;
varying vec4 sunCoord;
varying vec3 pos, norm, local;
varying float occ;
flat varying int id;
void main(){
 vec4 p=modelMatrix*vec4(position,1.);
 paneData=pane;local=position;
 norm=mat3(modelMatrix)*normal;id=int(surface+.5);occ=occlusion;
 #ifdef LAKE_SURFACE
 vec3 swell=lakeSwell(p.xy,time);
 p.z+=swell.z;
 norm=vec3(swell.xy,1.);
 #endif
 pos=p.xyz;
 sunCoord=sunMatrix*p;
 gl_Position=projectionMatrix*viewMatrix*p;
}`,Vh=`
precision highp sampler3D;
uniform sampler2D palette,grain,masonry,limestone,depthMap;
uniform sampler2D lakeImage,rockVeins,shore;
uniform mat4 lakeProjection;
uniform float reflection,mirrored,jetHeat;
uniform vec3 jetStart,jetEnd;
varying vec3 paneData;
${Rh}
${Hc}
vec3 breathLight(vec3 p){
 if(jetHeat<.001)return vec3(0.);
 vec3 ray=jetEnd-jetStart;
 vec3 delta=p-jetStart;
 float t=clamp(dot(delta,ray)/max(.001,dot(ray,ray)),0.,1.);
 vec3 d=delta-ray*t;
 return vec3(1.,.28,.039)*jetHeat*(.57+.63*t)*66./(13.+dot(d,d));
}
uniform vec4 fleetPose[4];
uniform sampler3D lamps;
uniform vec3 sun;
uniform float time,rig;
uniform vec2 pixel;
varying vec4 sunCoord;
varying vec3 pos,norm,local;
varying float occ;
flat varying int id;
${Wd}
float visibility(float n){
 vec3 p=sunCoord.xyz*.5+.5;
 if(any(greaterThan(abs(p.xy-.5),vec2(.498)))||p.z>1.||p.z<0.)return 1.;
 float bias=.000075+.00032*(1.-n);
 float sum=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 delta=vec2(float(i),float(j))*.91;
  sum+=step(p.z-bias,texture2D(depthMap,p.xy+delta*pixel).r);
 }
 return sum/9.;
}
vec2 hull(vec2 p,vec4 boat,float n){
 float co=cos(boat.w),si=sin(boat.w);
 vec2 q=(p-boat.xy)*mat2(co,si,-si,co)/boat.z;
 if(abs(q.y)>.79||q.x>.84||q.x< -1.96)return vec2(0.);
 float hullDist=length(q*vec2(2.13,8.3));
 float shade=1.-smoothstep(.68,1.48,length((q-vec2(.024,.021))*vec2(2.04,6.55))+.048*n);
 // Crests break into flecks at the cutwater. Two displaced fans run out
 // from the quarters and decay with distance from the rolling hull.
 vec2 ripple=texture2D(grain,vec2(q.x*1.4+.084*time,q.y*4.6)+boat.y*.063).rg;
 float froth=smoothstep(.24,.71,ripple.x+.19*n);
 float edge=abs(q.y)+.021*(ripple.y-.5)+.019*n;
 float bow=exp(-abs(hullDist-1.-n*.16)*10.)*(.23+.74*froth);
 float aft=.18-q.x;
 float spread=.106+.305*max(0.,aft-.37);
 float crest=edge-spread-.012*sin(38.*aft-3.3*time+3.*n);
 float crest2=edge-spread*.78-.012*sin(25.*aft-2.1*time+7.*ripple.x);
 float foam=exp(-abs(crest)*54.)+.6*exp(-abs(crest2)*68.);
 float wake=(.09+.91*froth)*foam*smoothstep(.18,.58,aft)*(1.-smoothstep(.67,2.06,aft));
 return vec2(shade,.43*bow+.34*wake);
}
void main(){
 if(mirrored>.5&&pos.z<(mirrored>1.5?.13:-27.995))discard;
 vec4 albedo=texelFetch(palette,ivec2(id,0),0);
 vec3 base=albedo.rgb;
 int kind=int(albedo.a+.5);
 vec3 emit=texelFetch(palette,ivec2(id,1),0).rgb;
 vec3 view=normalize(cameraPosition-pos);
 vec3 N=normalize(norm);
 if(dot(view,N)<0.)N=-N;
 vec3 A=abs(N);
 float dist=distance(cameraPosition,pos);
 if(kind==6){
  vec2 uv=pos.xy*vec2(.007,.023);
  vec2 slope=texture2D(grain,uv+time*.007).gb+texture2D(grain,uv*1.87-time*.011).gb-1.;
  // Two ripple scales in world metres give the near field enough parallax
  // to read the acceleration even while the distant sky is nearly stationary.
  float nearLake=(1.-smoothstep(3.,18.,dist))*(1.-smoothstep(.9,4.,cameraPosition.z+28.));
  vec2 chop=vec2(0.);
  if(nearLake>.001){
    vec2 w=pos.xy*vec2(.32,.63)+time*vec2(-.038,.047);
    chop=texture2D(grain,w).rg+texture2D(grain,vec2(w.y,-w.x)*1.41+.09*time).gb-1.;
    slope+=.64*nearLake*chop;
  }
  float crest=smoothstep(.016,.097,pos.z+28.);
  slope+=N.xy*(1.26+1.92*nearLake);
  vec3 ray=reflect(-view,normalize(vec3(slope*.16,1.)));
  vec3 c=mix(vec3(.006,.048,.093),skyColor(ray)*vec3(.32,.57,.73),.24+.63*pow(1.-abs(view.z),2.));
  float sparkle=pow(max(0.,dot(ray,normalize(vec3(-.50,.827,.25)))),500.);
  vec3 water=displayColor(c);
  if(reflection>0.){
   vec4 h=lakeProjection*vec4(pos,1.);
   vec2 sampleAt=.5+.5*h.xy/h.w;
   vec2 ripples=texture2D(grain,pos.xy*vec2(.058,.20)+vec2(time*.024,0.)).gb-.5;
   vec2 bend=vec2(.018,.043)*(slope+vec2(.37,.7)*ripples);
   vec3 image=texture2D(lakeImage,clamp(sampleAt+bend,.001,.999)).rgb;
   float cap=smoothstep(.21,.58,chop.x+.27*chop.y)*nearLake;
   image+=cap*vec3(.17,.22,.24);
   float grazing=1.-clamp(abs(view.z),0.,1.);
   float f=reflection*(.4+.54*grazing*grazing);
   float pattern=texture2D(grain,pos.xy*vec2(.012,.032)+vec2(.23,time*.009)).r;
   float eddy=texture2D(grain,pos.xy*vec2(.035,.13)+.011*time+.055*pattern).r;
   vec3 deep=water*vec3(.41,.74,.70)+vec3(.017,.085,.075)*(pattern*.88+eddy*.78);
   water=mix(deep,image*vec3(.79,.90,.97),f);
   water+=vec3(.09,.14,.17)*smoothstep(.23,.59,slope.y+ripples.x*.7)*(.47+.6*grazing);
   float shimmer=texture2D(grain,pos.xy*vec2(.117,.253)-.022*time).r;
   float white=crest*smoothstep(.53,.82,shimmer*.58+eddy*.42+chop.g*.23+abs(N.y)*1.58);
   water+=mix(vec3(.18,.30,.36),vec3(.47,.59,.61),day)*white*(.31+.69*nearLake);
   water+=vec3(.16,.22,.26)*smoothstep(.605,.84,eddy*.52+shimmer*.48+.4*slope.y)*(.2+.73*day);
  }
  if(pos.y< -74.&&pos.y> -185.&&abs(pos.x)<166.){
   vec2 edge=vec2(0.);
   for(int j=0;j<4;j++)edge+=hull(pos.xy,fleetPose[j],slope.y*2.);
   water*=1.-edge.x*.53;
   water+=edge.y*(.55+.75*slope.x)*vec3(.74,.91,.94)*(.4+.6*day);
  }
  vec2 shoal=(pos.xy-vec2(0.,37.))/256.+.5;
  {
   vec2 uv=shoal+slope*.0031;
   float distanceField=texture2D(shore,uv).r*(1.-smoothstep(.415,.48,max(abs(uv.x-.5),abs(uv.y-.5))));
   float froth=texture2D(grain,pos.xy*vec2(.26,.42)+.034*time).r;
   float line=smoothstep(.08,.77,distanceField);
   water=mix(water,water*vec3(.67,.95,.91)+vec3(.03,.16,.12),line*.66);
   water+=vec3(.64,.78,.75)*smoothstep(.66,.93,.73*froth+.48*distanceField)*line*.44;
  }
  float bridge=(1.-smoothstep(4.2,11.2,abs(pos.x)))*smoothstep(-146.,-143.,pos.y)*(1.-smoothstep(-28.,-18.,pos.y));
  float channel=1.-smoothstep(4.9,6.,abs(pos.y-(${Fr.toFixed(5)})));
  water*=1.-(.37+.19*channel)*bridge;
  water+=vec3(.08,.028,.006)*channel*bridge*(.4+.6*abs(slope.x));
  float shadow=wingShadow(pos+vec3(slope*.18,0.));
  water*=1.-.57*shadow;
  float goldPath=pow(max(0.,dot(normalize(vec3(ray.xy,0.)),normalize(vec3(sunlight.xy,0.)))),58.);
  vec3 eveningLake=water*vec3(.52,.64,.71)+vec3(.0,.052,.092);
  water=mix(water,eveningLake,sunset);
  water+=sunset*goldPath*vec3(.97,.39,.116)*(.11+.8*smoothstep(.03,.41,slope.y+.06))*day;
  if(jetHeat>.001)water+=breathLight(pos+vec3(slope*3.,0.))*(.23+.18*slope.y);
  gl_FragColor=vec4(water+vec3(1.,.77,.45)*sparkle*(1.-backlight),1.);return;
 }
 vec2 uv=A.z>.79?local.xy:vec2(A.x>A.y?local.y:local.x,local.z);
 vec3 tex=texture2D(grain,uv*.084).rgb;
 float bump=.27;
 if(kind==1||kind==2||kind==3){
  vec2 brickUV=uv*(kind==2?vec2(.34,.33):vec2(.129,.15));
  if(kind==2&&A.z>.2)brickUV.y=local.z*.32;
  vec3 stone=texture2D(masonry,brickUV).rgb;
  float lichen=texture2D(grain,uv*.45).r;
  base*=mix(.53,1.41,tex.r)*stone.r*2.26*mix(.71,1.31,lichen);
  if(kind==1||kind==3){
   vec3 rock=texture2D(limestone,uv*(kind==1?vec2(.184,.210):vec2(.098,.11))).rgb;
   vec3 tint=mix(vec3(.61,.71,.78),vec3(1.2,1.18,1.03),rock);
   base=albedo.rgb*tint*pow(max(vec3(.01),rock*vec3(1.42,1.57,1.88)),vec3(1.65))*(.6+.74*tex.r)*(.76+.46*lichen);
   base=mix(base,base*vec3(.61,.72,.69),smoothstep(.64,.85,tex.r)*.55);
  }
  tex.gb=stone.gb;bump=.46;
  if(kind==2)slateCourses(base,N,pos,dist);
 }else if(kind==5||kind==4){
  vec2 wood=rig>.5?vec2(local.x*6.+local.y*7.,local.z*.38):uv*vec2(.7,.13);
  float g=texture2D(grain,wood).r;
  base*=.56+.81*g; if(rig>.5)base*=vec3(.72,.74,.72)*(.58+.72*texture2D(grain,uv*7.).r);
  if(rig>.5){tex=texture2D(grain,uv*8.).rgb;bump=.24;}
 }else if(kind==7){
  // Talus: narrow bedding joints cross the fractured basalt. Joint masks,
  // lichen and the tideline all follow world space across adjacent stones.
  vec3 w=pow(A,vec3(3.));w/=max(.0001,dot(w,vec3(1.)));
  vec3 q=pos*vec3(.037,.037,.069);
  q.z+=.012*sin(.45*pos.x+.51*pos.y)+.006*cos(pos.x+pos.y*.78);
  vec4 vx=texture2D(rockVeins,q.yz),vy=texture2D(rockVeins,q.xz+.62),vz=texture2D(rockVeins,q.xy+.25);
  vec4 veins=w.x*vx+w.y*vy+w.z*vz;
  vec3 pebble=texture2D(grain,vec2(pos.x+.61*pos.y,pos.z+.48*pos.y)*.24).rgb;
  vec3 large=texture2D(grain,vec2(pos.x-.7*pos.y,pos.z+.33*pos.y)*.027).rgb;
  vec3 joint=vec3(w.y*vy.b+w.z*vz.b,w.x*vx.b+w.z*vz.a,w.x*vx.a+w.y*vy.a)-.5*(1.-w);
  // Mineral streaks run down the face, while feldspar and pockets of
  // soil follow the broken, sloping shelves. Fade small cracks at distance.
  vec2 crossBed=vec2(pos.x-.47*pos.y,pos.z+.17*pos.x-.095*pos.y);
  vec3 wash=texture2D(grain,crossBed*vec2(.121,.024)+veins.r*.025).rgb;
  float seam=1.-smoothstep(.022,.224,veins.g);
  float slope=crossBed.y*.41+1.16*large.r+.37*veins.r+.13*wash.r;
  float cleft=exp(-15.*abs(fract(slope)-.5))*(1.-w.z)*smoothstep(.23,.64,wash.r);
  float mineral=clamp(.91+1.23*(veins.r-.5)+.59*(pebble.r-.5)+.6*(large.r-.5)+.52*(wash.r-.5),.29,1.61);
  float mottle=smoothstep(.31,.79,.54*large.r+.42*wash.r+.13*veins.r);
  vec3 rock=mix(vec3(.021,.026,.034),vec3(.102,.088,.068),mottle);
  float soil=large.r*.43+pebble.r*.19+veins.r*.21+wash.r*.17;
  float green=smoothstep(.35,.83,N.z+1.58*(soil-.5)+.13*seam);
  green=max(green,.71*smoothstep(.57,.73,soil+.14*seam)*smoothstep(-25.,-4.,pos.z));
  base=mix(rock,mix(vec3(.009,.022,.009),vec3(.077,.095,.027),smoothstep(.3,.74,soil)),green);
  if(id==50 && N.z>.91){
   base=mix(vec3(.012,.023,.008),vec3(.068,.083,.025),pebble.r*.61+.39*large.r);
   seam=0.;cleft=0.;joint*=.28;
  }
  float waterline=smoothstep(-28.,-25.90,pos.z+pebble.r*.78);
  base*=mineral*(1.-.4*seam-.31*cleft)*(.38+.62*waterline);
  N=normalize(N+joint*.77+vec3(0.,0.,.28*cleft));
  tex.gb=mix(pebble.gb,wash.gb,.25);bump=.38;
 }else if(kind==8){
  base*=.68+.47*tex.r;
 }else{base*=.73+.52*tex.r;}
 vec2 dp=(tex.gb-.5)*bump;
 N=normalize(N+(A.z>.79?vec3(dp,0.):A.x>A.y?vec3(0.,dp):vec3(dp.x,0.,dp.y)));
 float facing=max(0.,dot(N,sun));
 float shadow=wingShadow(pos);
 float vis=rig>.5?1.:visibility(facing)*(1.-.975*shadow);
 float slope=N.z*.5+.5;
 float inside=(1.-smoothstep(10.4,11.,abs(pos.x)))*smoothstep(2.6,4.,pos.y)*(1.-smoothstep(54.,55.3,pos.y))*(1.-smoothstep(12.,15.,pos.z));
 if(rig>.5)inside=(1.-smoothstep(10.,11.,abs(cameraPosition.x)))*smoothstep(2.5,4.,cameraPosition.y)*(1.-smoothstep(54.,55.5,cameraPosition.y))*(1.-smoothstep(13.,16.,cameraPosition.z));
 float ambient=(.39+.61*sqrt(occ))*(.62+.64*slope);
 vec3 hemi=mix(vec3(.17,.22,.36),vec3(.55,.65,.79),day)*ambient;
 vec3 lit=mix(vec3(1.06,.52,.235),vec3(2.76,2.09,1.4),day);
 hemi*=1.-.39*shadow;
 hemi*=mix(vec3(1.),vec3(.83,.59,.72),sunset);
 lit*=mix(vec3(1.),vec3(1.12,.58,.29),sunset);
 vec3 direct=lit*facing*vis;
 // Grazing gold on roofs and the edge of the rock, preserving recesses.
 float rim=max(0.,dot(N,sunlight));
 direct+=sunset*vec3(2.55,.79,.18)*rim*rim*sqrt(occ);
 direct+=sunset*vec3(.88,.34,.135)*pow(1.-clamp(dot(view,N),0.,1.),3.)*rim;
 vec3 vol=texture(lamps,(pos+vec3(24.5,154.5,1.5))/vec3(48.,272.,28.)).rgb;
 vec3 warm=vol*vol*4.*step(abs(pos.x),23.)*step(abs(pos.y+18.),134.)*step(-1.,pos.z)*step(pos.z,25.);
 float metal=kind==4?1.:0.;
 float gloss=metal>.5?56.:kind==5?28.:18.;
 float spec=pow(max(0.,dot(N,normalize(sun+view))),gloss)*vis;
 // Lanterns inside the last bay. The nearest pair of sconces is
 // sufficient here since they are well separated down the vaulted channel.
 vec3 gatePos=pos-vec3(0.,${Fr.toFixed(5)},0.);
 vec3 gate=abs(gatePos),wetLight=vec3(0.);
 if(gate.x<13.&&gate.y<10.&&pos.z< -14.){
   vec3 a=gate-vec3(7.49,6.24,23.68),b=gate-vec3(3.31,4.13,24.49);
   float shine=2.17/(.3+dot(a,a))+1.42/(.36+dot(b,b));
   warm+=vec3(1.17,.43,.084)*shine*(.93+.07*sin(time*8.2+pos.x));
   float cover=(1.-smoothstep(5.8,7.1,gate.x))*(1.-smoothstep(-21.,-18.,pos.z));
   direct*=1.-.95*cover;hemi*=1.-.37*cover;
   // Runoff clings to vertical joints. Wet highlights track the eye,
   // stone and fixed lamps while the lake throws rippling light upwards.
   float h=pos.z+28.;
   vec2 seep=vec2(pos.x+gatePos.y*.746,pos.z);
   vec3 cracks=texture2D(grain,seep*vec2(.56,.048)+tex.gb*.017).rgb;
   float drip=smoothstep(.53,.79,cracks.r+.12*tex.y);
   float tide=1.-smoothstep(.07,1.49,h+cracks.g*.42-.58*drip);
   float dark=tide+.53*drip*(1.-tide)*(1.-smoothstep(3.,7.,h));
   float moss=smoothstep(.41,.81,cracks.b+.31*tex.g)*dark;
   base*=mix(vec3(1.),vec3(.41,.53,.55),dark)*mix(vec3(1.),vec3(.59,.89,.44),moss);
   vec3 L=normalize((dot(a,a)<dot(b,b)?-a:-b)*sign(gatePos)+vec3(.0001));
   vec3 face=normalize(N+vec3(cracks.gb-.5,0.)*.16);
   float glints=pow(max(0.,dot(face,normalize(L+view))),39.);
   float bounce=texture2D(grain,seep*vec2(.18,.31)+time*vec2(-.043,.081)).r;
   float net=1.-smoothstep(.014,.083,abs(bounce-.49+.11*(cracks.g-.5)));
   wetLight=vec3(.21,.45,.62)*(.23+.77*day)*(.03+.17*net)*cover*(1.-smoothstep(.1,5.,h));
   wetLight+=vec3(1.,.58,.215)*glints*(.21+1.7*dark)*min(shine,1.7);
 }
 vec3 env=hemi+direct+breathLight(pos)*1.84;
 env=mix(env,vec3(.37,.24,.16)*(.76+.45*occ)+.18*hemi,inside)+warm*mix(.88,1.1,inside);
 if(rig>.5)env+=vec3(.25,.22,.18);
 if(rig>.5)env*=.74;
 vec3 color=base*env+wetLight+mix(vec3(.052),base*2.6,metal)*spec*lit*(1.-inside*.88);
 if(metal>.5)color+=base*.2+base*pow(1.-max(0.,dot(view,N)),3.)*.46;
 if(inside>.001&&rig<.5){
   float mid=3.+6.5*round((pos.y-3.)/6.5);
   float ax=abs(pos.x);
   vec3 sconce=vec3(8.92*sign(pos.x),mid,4.07)-pos;
   vec3 chandelier=vec3(4.02*sign(pos.x),9.5+13.*round((pos.y-9.5)/13.),5.45)-pos;
   vec3 src=dot(sconce,sconce)<dot(chandelier,chandelier)?sconce:chandelier;
   float bulb=(.9+.06*sin(time*4.8+mid)+.05*sin(time*7.3+ax))/(.58+.34*dot(src,src));
   float peak=3.25-abs(mid-pos.y);
   float glass=exp(-.28*peak*peak)*(.46+.54*day);
   vec3 src2=vec3(sign(pos.x)*10.5,pos.y+sign(pos.y-mid)*peak,7.)-pos;
   float cool=max(0.,dot(N,normalize(src2)));
   vec3 reflected=vec3(.105,.095,.11)*(.8+.35*slope)+vec3(.22,.43,.76)*glass*(.2+.74*cool);
   vec3 lit=vec3(1.41,.65,.21)*bulb*(.31+1.9*max(0.,dot(N,normalize(src))));
   vec3 chamber=(lit+reflected+warm*.38)*(.37+.76*occ);
   vec3 gilding=base*(.08+.24*metal)*pow(1.-clamp(dot(view,N),0.,1.),3.);
   vec3 luster=vec3(.66,.4,.2)*pow(max(0.,dot(reflect(-view,N),normalize(src))),15.)*min(1.,bulb);
   color=mix(color,base*chamber+gilding+metal*(base*.072+luster),inside);
 }
 if(kind==9){
   float facet=texture2D(grain,uv*.32).r;
   color=emit*(.49+.87*facet)*mix(1.23,.93,day);
   color*=1.+.36*sunset;
   color*=1.-.43*inside;
   color*=1.-.92*occupant(paneData,time);
 }
 if(kind==10)color=emit*(.78+.19*sin(time*6.+pos.x*13.+pos.y*3.));
 if(rig<.5&&length(pos.xy)>185.&&kind!=6){
   color=mix(color*.68,vec3(.038,.072,.121)*mix(.43,1.18,day),.48);
 }
 if(sunset>.001&&kind!=9&&kind!=10){
   float air=smoothstep(155.,540.,dist);
   vec3 direction=normalize(pos-cameraPosition);
   float glow=pow(max(0.,dot(direction,sunlight)),15.);
   color=mix(color,vec3(.155,.083,.18)+vec3(.55,.149,.035)*glow,air*sunset*.81);
   color+=vec3(.44,.134,.029)*glow*sunset*smoothstep(180.,460.,dist);
 }
 gl_FragColor=vec4(displayColor(color),1.);
}`;function gv(i){let e=i.name;return e==="fire"?10:e.startsWith("+")||e==="glass"?9:["stone","trim","dark"].includes(e)?1:e==="roof"?2:e==="floor"?3:["gold","brass","iron"].includes(e)?4:["wood","shaft","oak","skin","hide","cloth"].includes(e)?5:e==="water"?6:["cliff","slate","earth","highland"].includes(e)?7:0}async function qd(i,e,t){let n=new Uc({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.autoClear=!0;let s=new vn,r=new Yt(48,1,.04,1800);r.up.set(0,0,1),s.add(r);let o=e.json,a=o.frames.map(({p:ve,q:de})=>({p:new oe(...ve),q:new St(...de)}));for(let ve=0;ve<64;ve++){let de=a[ve],ye=lt.smoothstep(ve,0,46),De=1-lt.smoothstep(ve,0,64);de.p.x*=ye,de.p.y-=21*De,de.p.z+=1.4*De,de.q.slerp(new St().setFromAxisAngle(new oe(1,0,0),Math.PI*.5),1-ye)}let l=new Us,[c,h,d,u,f]=await Promise.all([...["sky","grain","ashlar","limestone"].map(ve=>l.loadAsync(e[ve])),Fd(e.astride)]);for(let ve of[c,h,d,u])ve.wrapS=ve.wrapT=gn,ve.flipY=!1,ve.anisotropy=2,ve.needsUpdate=!0;c.wrapT=ei;let p=new Float32Array(o.materials.length*8);o.materials.forEach((ve,de)=>{p.set([...ve.color,gv(ve)],de*4),p.set(ve.emission,(o.materials.length+de)*4)});let g=new on(p,o.materials.length,2,un,Wn);g.needsUpdate=!0;let m=new Ci(new Uint8Array(e.lights),48,272,28);m.format=un,m.type=Pn,m.minFilter=m.magFilter=Et,m.needsUpdate=!0;let x=new oe(-.92,-.66,.68).normalize(),_=n.capabilities.maxTextureSize>=4096&&!matchMedia("(pointer:coarse)").matches?4096:2048,S=new $t(_,_,{depthTexture:new Gn(_,_,Rn)}),E=new On(-132,132,133,-133,1,490);E.up.set(0,0,1),E.position.copy(x).multiplyScalar(235).add(new oe(0,6,16)),E.lookAt(0,6,16),E.updateMatrixWorld();let A=Kn(38461),M=qc(A,Uint8Array.from({length:256*256*4},()=>A()*256)),w={clouds:c,grain:h,masonry:d,limestone:u,rockVeins:M,shore:null,palette:g,lamps:m,day:1,exposure:.86,sun:x,sunMatrix:new Mt().multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),depthMap:S.depthTexture,pixel:new tt(1/_,1/_),time:0,rig:0},v=new Yt,y=new $t(768,448),P=Jc.map(ve=>new Ft(...ve));Object.assign(w,{skyNoise:null,sunlight:new oe,backlight:0,sunset:0,eyePoint:r.position,wakeVelocity:new oe,beast:new oe,shade:0,wingDepth:null,wingMatrix:null,wingCast:0,jetHeat:0,jetStart:new oe,jetEnd:new oe,lakeProjection:new Mt,lakeImage:null,mirrored:0,reflection:0,fleetPose:P});let b=Object.fromEntries(Object.entries(w).map(([ve,de])=>[ve,{value:de}])),C=new at({vertexShader:Oh,fragmentShader:Vh,side:pt,uniforms:b}),D=new at({vertexShader:Oh,fragmentShader:Vh,side:pt,uniforms:{...b,rig:{value:1}}}),L=[],U=[],V=0,R=0;for(let ve of o.meshes){let De=function(Le,Ne){let Oe=new Le(e.model,V,Ne);return V+=Oe.byteLength,Oe},de=new gt,ye=ve.count;if(de.setAttribute("position",new Tt(De(Float32Array,ye*3),3)),de.setAttribute("normal",new Tt(De(Int8Array,ye*3),3,!0)),de.setAttribute("surface",new Tt(De(Uint8Array,ye),1)),de.setAttribute("occlusion",new Tt(new Uint8Array(e.ao,R,ye),1,!0)),R+=ye,de.setIndex(new Tt(De(Uint32Array,ve.indexCount),1)),ve.name.includes("Banquet tables and goblets")){U.push({name:ve.name,geometry:de});continue}ve.name.includes("Talus")&&Cd(de);let Pe=ve.name.includes("Lake surface")?new ct(bd(de.attributes.surface.getX(0)),new at({vertexShader:Oh,fragmentShader:Vh,uniforms:b,defines:{LAKE_SURFACE:1}})):new ct(de,ve.rig?D:C);Pe.name=ve.name,!ve.rig&&(s.add(Pe),L.push(Pe))}if(V!==e.model.byteLength||R!==e.ao.byteLength)throw Error("\u51E0\u4F55\u6570\u636E\u4E0D\u5B8C\u6574");let z=Md(o.materials,C);s.add(z),L.push(z),_d(L,o,C,s,b),t("\u8BA1\u7B97\u65E5\u7167");let B=new rn({side:pt,colorWrite:!1}),Z=L.filter(ve=>/Distant|Lake surface|Forested banks/.test(ve.name));function se(){Z.forEach(ve=>ve.visible=!1),s.overrideMaterial=B,n.setRenderTarget(S),n.render(s,E),n.setRenderTarget(null),s.overrideMaterial=null,Z.forEach(ve=>ve.visible=!0)}se();let he=new ct(new pn(1260,48,30),new at({uniforms:b,side:ln,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:"varying vec3 ray;"+Wd+"void main(){gl_FragColor=vec4(displayColor(skyColor(normalize(ray))),1.);}"}));he.frustumCulled=!1,he.renderOrder=10,s.add(he);let fe=[],_e=o.materials.findIndex(ve=>ve.name==="fire"),Ie=new Map;for(let ve of L.filter(de=>de===z||de.name.includes("Refectory"))){let de=ve.geometry,ye=de.attributes.position.array,De=de.attributes.surface.array;for(let Ue=0;Ue<De.length;Ue++)if(De[Ue]===_e){let Pe=ye[Ue*3],Le=ye[Ue*3+1],Ne=ye[Ue*3+2],Oe=Math.floor(Pe*3)+","+Math.floor(Le*3)+","+Math.floor(Ne*2);Ie.has(Oe)||Ie.set(Oe,[Pe,Le,Ne,0,0,0,0]);let ke=Ie.get(Oe);ke[3]+=Pe,ke[4]+=Le,ke[5]+=Ne,ke[6]++}}for(let ve of Ie.values())ve[6]>=12&&fe.push(ve[3]/ve[6],ve[4]/ve[6],ve[5]/ve[6]);let Y=new gt;Y.setAttribute("position",new Ke(fe,3));let ie=new Zn(Y,new at({transparent:!0,blending:hn,depthWrite:!1,uniforms:{time:b.time,res:{value:1}},vertexShader:`uniform float res,time;varying float pulse;void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);p.z+=.075;
  gl_Position=projectionMatrix*p;gl_PointSize=clamp(res*projectionMatrix[1][1]*.56/max(.5,-p.z),3.,160.);
  pulse=.9+.1*sin(time*4.2+position.y*3.6+position.x*2.8);}`,fragmentShader:`varying float pulse;void main(){
   float d=length(gl_PointCoord-.5)*2.;
   gl_FragColor=vec4(1.,.51,.126,(exp(-d*4.)*.59+.45*exp(-d*10.))*pulse);
  }`}));s.add(ie);let pe=md(s,b,L,ie,U),we=dd(n),be=Od(L,b);s.add(be),Dd(s,L,b,be);let $=vd(s,b),ue=new oe(.765,.074,.64).normalize(),X=new oe(.63,.78,.168).normalize(),O=Vd(s,b),H=Gd(s,b),j=Hd([...L,...U]),Q=zd(s),N=Nd(n);t("\u5F00\u542F\u661F\u95E8");let ee=ud(a),J=ee.worlds.dragon;b.wingDepth.value=J.shadow.depth,b.wingMatrix.value=J.shadow.matrix,Object.assign(J.shadow,{sunlight:b.sunlight,backlight:b.backlight});let ae=wd(n),te=Ed(s),I=new oe,T=new oe,q=new oe,re=new oe,Me=new St,F=new oe,K=-1,le=null;function Re(ve,de,ye,De,Ue,Pe){let Le=ye==="free",Ne=Pe.position;Le?le===null&&(le=ve):le=null;let Oe=(de-ee.dive)/24+(Le?ve-le:0),ke=Gf(Math.min(Oe,Li));if(ke.signals.free=Le,Le&&(ke.signals.dive=ke.signals.warning=ke.signals.overhead=ke.signals.bank=0,ke.signals.arch=(1-lt.smoothstep(Math.abs(Ne.x),4,12))*(Ne.y<-25&&Ne.y>-144&&Ne.z<-13?1:0),ke.signals.time=J.duration+Oe,ke.signals.skim=(1-lt.smoothstep(Ne.z,-26.62,-23.9))*lt.smoothstep(I.length(),2,14),ke.signals.rush=ke.signals.skim*lt.smoothstep(I.length(),6,27),Oe>Li&&(ke.flight[0]-=(Oe-Li)*24,ke.flight[1]+=(Oe-Li)*31,ke.flight[2]+=(Oe-Li)*8,ke.signals.phase+=(Oe-Li)*4.63)),Le)for(let st of["hold","pull","climb","shade","hush"])ke.signals[st]=0;let Xe=J.outside(s,ve,Pe,ke,De,Ue),Je=q.subVectors(Xe.origin,Ne);return Xe.distance=Je.length(),Xe.audioPosition=F.copy(Je).normalize().applyQuaternion(Me.copy(Pe.quaternion).invert()),Xe.rear=lt.smoothstep(F.z,.12,.9),Xe.contact&&(q.subVectors(Xe.contact,Ne),Xe.impactPan=q.normalize().dot(re.set(1,0,0).applyQuaternion(Pe.quaternion))),b.jetStart.value.copy(Xe.origin),b.jetEnd.value.copy(Xe.tip),b.jetHeat.value=Xe.fire,Xe}n.autoClear=!1;let xe=L.find(ve=>ve.name.includes("Lake surface")),ce=new oe,Ee=new oe,We=-1,Ze=0,qe=new Mt,ot=new Mt;function Te(ve,de){let ye=b.day.value+b.exposure.value*2;if(ve>=We&&ve-We<1/35&&Ze===ye&&qe.equals(de.matrixWorld)&&ot.equals(de.projectionMatrix))return;We=ve,Ze=ye,qe.copy(de.matrixWorld),ot.copy(de.projectionMatrix),v.copy(de,!1),v.position.z=-56-de.position.z,de.getWorldDirection(ce),ce.z*=-1,v.up.set(0,1,0).applyQuaternion(de.quaternion),v.up.z*=-1,v.lookAt(Ee.copy(v.position).add(ce)),v.updateMatrixWorld(),b.lakeProjection.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse);let De=te.group.visible;te.group.visible=!1,xe.visible=!1,b.mirrored.value=1,b.lakeImage.value=null,n.setRenderTarget(y),n.clear(),n.render(s,v),n.setRenderTarget(null),te.group.visible=De,xe.visible=!0,b.mirrored.value=0,b.lakeImage.value=y.texture}let je=48;function $e(ve=1){let de=innerWidth,ye=innerHeight;r.aspect=de/ye,r.fov=je=Math.max(46,Math.min(79,2*Math.atan(.71/r.aspect)*180/Math.PI)),r.updateProjectionMatrix(),n.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(24e5/de/ye),1.65)*ve),n.setSize(de,ye,!1),ie.material.uniforms.res.value=i.height;let De=Math.min(.66,930/Math.max(de,ye));y.setSize(Math.max(1,Math.round(de*De)),Math.max(1,Math.round(ye*De))),We=-1}let nt={},Ye={},He={library:63,forest:46,dragon:55,castle:58};function k(ve,de,ye,De,Ue,Pe,Le,Ne,Oe,ke,Xe=!0){let Je=Math.floor(Le),st=ee.frames[Je],ut=ee.worlds[st.area];b.eyePoint.value=de.position;let et=Math.min(1,Pe/34),it=de.position,rt=lt.smoothstep,G=ut?0:(1-rt(it.y,-136,-28))*(1-rt(Math.abs(it.x),10,52))*(1-rt(it.z,22,41)),Ce=ut?0:(1-rt(Math.abs(it.x),13,28))*(1-rt(it.z-12*G,9,28))*(1-rt(it.y,55,80)),Ve=ee.frames[Je+1],Ge=Ve?.area===st.area?lt.lerp(st.u,Ve.u,Le-Je):st.u,ze=st.outdoor!=null;ze||(J.moveActor(),le=null,b.jetHeat.value=0);let Qe=st.area==="dragon"?ut.update(ye,Ge,de,Ne):ze?Re(ye,Le,Ne,De,Ue,de):null;b.wingCast.value=ze?1:0,b.sunset.value=ze?Qe.sunset:0,b.shade.value=ze?Qe.shade:0,b.backlight.value=ze?Qe.backlight:0,b.sunlight.value.lerpVectors(ue,X,b.sunset.value).normalize();let dt=ze?Qe.cloudPass:0;$(dt,b.sunset.value),ze?b.beast.value.copy(Qe.position):b.beast.value.setScalar(1e4);let ht=ze?Qe.rush:ut?0:(1-rt(it.z,-26.6,-24))*rt(Pe,6,27),mt=ze?Qe.bank:0,vt=ze?Qe.overhead:0,At=ze?Qe.arch:0,Rt=ze?1-rt(Qe.sunset,.12,1):0,xt=ze?Math.max(je,47+Rt*11)-6*Qe.hold-5.2*Qe.hush+6.5*Qe.climb-3.6*Qe.pull+Qe.dive*(8.7-5*vt)+Qe.skim*4+7.1*ht+3.6*Oe:Qe?Math.max(je,55)+4*Qe.lift+7*Qe.dive+4.1*Oe:Math.max(je,st.area==="library"?63:46+Ce*(9+6*rt(it.y,-11,6))+G*15.5),Ot=ke?lt.lerp(xt,Math.max(je,He[ke.link.start.area]),ke.mix):xt,Zt=Ne==="tour"||Ne==="pause"?et*4.5*(1-G):0;if(de.fov!==Ot+Zt&&(de.fov=Ot+Zt,de.updateProjectionMatrix()),de.updateMatrixWorld(),Object.assign(ve,{camera:de,sample:st,chase:Qe,rush:ht,heat:vt,arch:At,bank:mt,gain:st.area==="castle"?1:Math.pow(Ue/.86,.74)*(.82+De*.18)}),!!Xe){if(n.clear(),ut)Qe||ut.update(ye,Ge,de),ut.shadow?.(n,ye,Ge);else{te({time:ye,position:it,velocity:I,impact:Qe?.contact,heat:Qe?.impact||0,active:it.z<-16,camera:de,rush:ht,bank:mt,duck:Math.max(vt,Oe)}),Q(ye),O?.(ye),H(ye,De,Ue),b.time.value=ye,b.day.value=De,b.exposure.value=Ue;let Jt=Math.abs(it.x)<9.3&&it.y>4.8&&it.y<53&&it.z<13;for(let Qt of L){if(/^(Forested banks|Firs )/.test(Qt.name)){Qt.visible=!1;continue}Jt?Qt.visible=!/Talus|Firs|South promontory|West College|East College|Gate • Seven|Forested banks/.test(Qt.name):Qt.visible=!(it.z>32&&/tables and goblets|Levitation|Embroidered/.test(Qt.name))}pe(n,de,!0),ze&&J.shadow(n,ye,Le);let Vt=it.z<0||Math.abs(it.x)>38||it.z>35||it.y<-35;b.reflection.value=Vt?1:0,Vt&&Te(ye,de)}me(st,de)}}function me(ve,de){let ye=ee.worlds[ve.area];ve.area==="library"?we(ye.scene,de,!0):ye?n.render(ye.scene,de):ve.outdoor==null?we(s,de):n.render(s,de)}let ge=null,Fe=1,Be=0,Se=0;function W(){ge&&(n.clear(),me(ge.sample,ge.camera),Be&&N.draw(Be,Se,nt.gain/Fe),N.dissolve(performance.now(),Fe),N.bookmark(Fe))}async function ne(ve){N.prepare();let de=new Yt;de.copy(r,!1);let ye=ee.stops.find(Pe=>Pe.name==="\u70DB\u5149\u793C\u5802"),De=ee.stops.find(Pe=>Pe.name==="\u8D34\u6E56\u63A0\u5F71").i,Ue=ee.frames.findIndex(Pe=>Pe.p.y>-57);for(let Pe of[Ue,ye.i,...ee.crossings,De]){let Le=ee.frames[Pe];if(ve("\u51C6\u5907"+(Le.name||(Pe===Ue?"\u77F3\u6865\u5165\u53E3":"\u70DB\u5149\u793C\u5802"))),de.position.copy(Le.p),de.quaternion.copy(Le.q),Pe===De&&I.subVectors(ee.frames[Pe+1].p,Le.p).multiplyScalar(24),k(Ye,de,0,1,.86,0,Pe,"pause",0,null),Pe===De)ae(0,de,I,Ye.rush,Ye.heat,Ye.arch,Ye.bank),I.setScalar(0),te({active:!1});else if(Le.outdoor!=null){let Ne=Pe-Do;ee.portals.get(Ne).pose(Ne,de),N.capture(.02),k(Ye,de,0,1,.86,0,Pe,"pause",0,null),n.setScissorTest(!1),N.draw(.02,0,1)}await new Promise(Ne=>setTimeout(Ne,0))}J.moveActor(),b.eyePoint.value=r.position}function Ae(ve,de,ye,De,Ue,Pe,Le,Ne,Oe){let ke=Math.floor(Ue),Xe=ee.frames[ke],Je=ee.frames[ke+1],st=r.position,ut=Xe.outdoor!=null,et=ve-K;et>0&&et<.14&&T.distanceToSquared(st)<100?I.subVectors(st,T).divideScalar(et):(et!==0||T.distanceToSquared(st)>.01)&&(ut&&Pe!=="free"&&Je?I.subVectors(Je.p,Xe.p).multiplyScalar(24):I.setScalar(0));let it=b.wakeVelocity.value;et<0||et>.14||T.distanceToSquared(st)>16||Xe.area!=="castle"||ut?it.setScalar(0):et>0&&it.lerp(I,1-Math.exp(-et*13)).clampLength(0,28),T.copy(st),K=ve;let rt=Oe?.progress||0,G=rt>0&&rt<.925;Be=G?rt:0,Se=ve,k(nt,r,ve,de,ye,De,Ue,Pe,Ne,Oe,rt<.925),ge=nt,Fe=nt.gain;let{rush:Ce,heat:Ve,arch:Ge,bank:ze}=nt,Qe=nt.chase;return rt>0&&(G&&N.capture(rt),Qe&&(Qe={...Qe}),k(Ye,Oe.camera,ve,de,ye,De,Oe.link.i,Pe,0,null),Fe=lt.lerp(nt.gain,Ye.gain,Oe.mix),ge=Ye,G&&(n.setScissorTest(!1),N.draw(rt,ve,nt.gain/Fe))),i.style.filter=Math.abs(Fe-1)<.001?"none":"brightness("+Fe.toFixed(3)+")",N.dissolve(performance.now(),Fe),f(n,r,ve,Xe.area,de,De,Math.sin(rt*Math.PI)*.76,Xe.area==="castle"?ye:.86,Le,Qe,Ne,Oe,ye,J.shadow),ae(ve,r,I,Ce,Ve,Ge,ze),Qe}return{camera:r,frames:ee.frames,route:ee,draw:Ae,move:j,resize:$e,prepare:ne,bookmark:W}}function Xd(i){let t=Math.round(75631.5),n=2048,s=i.createBuffer(1,t,22050),r=s.getChannelData(0),o=(m,x)=>{let _=Math.exp(-Math.PI*x/22050),S=2*_*Math.cos(2*Math.PI*m/22050),E=_*_,A=Math.sin(2*Math.PI*m/22050)*(1-_),M=0,w=0;return v=>{let y=v*A+S*w-E*M;return M=w,w=y,y}},a=o(104,73),l=o(348,159),c=o(1140,440),h=0,d=52,u=1,f=-1,p=0,g=0;for(let m=0;m<t+n;++m){let x=m/22050,_=Math.random()*2-1;h+=d/22050,h>=1&&(h-=1,f=-f,d=47+8.4*Math.sin(7.1*x)+4.8*Math.sin(34*x)+13*Math.random(),u=.79+.18*f+.21*_),p=.63*p+.37*_,g=.993*g+.007*_;let S=Math.max(0,1-7*h),E=(S*S*u*2.8-.11)*(1+3*g),A=(.63+S)*p,M=1.6*a(E+.34*A)+1.05*l(E+A)+.48*c(E+.88*A),w=M*2.75/(1+Math.abs(M)*2.75);if(m<t)r[m]=w;else{let v=m-t,y=v/n;r[v]=r[v]*y+w*(1-y)}}return s}function vv(i){let t=Math.round(60196.5),n=i.createBuffer(1,t,22050),s=n.getChannelData(0);for(let r=0;r<870;r++){let o=Math.floor(Math.random()*t),a=Math.round(22050*(.005+Math.random()*.035)),l=(620+Math.random()**2*3400)*2*Math.PI/22050,c=.14+.43*Math.random();for(let h=0;h<a;h++){let d=h/a,u=c*Math.min(1,d*25)*(1-d)**3;s[(o+h)%t]+=u*(Math.random()*2-1+.48*Math.sin(l*h*(1+.22*d)))}}return n}var xv=[[2.33,-.83,.46,.25],[4.4,.58,.52,.29],[5.66,-.89,.6,.24],[6.94,.91,.57,.22],[7.95,-.96,.97,.26],[8.41,.84,.55,.18],[9.54,-.78,.59,.29],[11.72,.88,.6,.21],[12.54,.94,.77,.24],[13.36,-.94,.95,.26],[14.17,.93,.8,.25],[15.04,.76,.64,.19],[15.55,-.96,1,.21],[16.11,.94,.94,.25]],Yd=i=>i.time-23;function yv(i,e,t,n,s){let r=i.createGain();r.connect(e);let o=(b,C,D,L,U=r,V=1240)=>{let R=i.createDelay(.4),z=i.createBiquadFilter(),B=i.createGain();R.delayTime.value=C,z.type="lowpass",z.frequency.value=V,z.Q.value=-4,B.gain.value=L,b.connect(R).connect(z).connect(B);let Z=i.createStereoPanner?.();Z?(Z.pan.value=D,B.connect(Z).connect(U)):B.connect(U)},a=i.createPanner?.()||i.createStereoPanner?.()||i.createGain();a.positionX&&(a.panningModel="HRTF",a.rolloffFactor=0);let l=i.createStereoPanner?.()||i.createGain();a.connect(e),l.connect(e),o(a,.114,-.59,.21),o(a,.209,.69,.13),o(l,.163,-.29,.12);let c=[],h=[a,l,r];function d(b,C,D,L,U){let V=i.createBufferSource(),R=i.createBiquadFilter(),z=i.createGain();return V.buffer=b,V.loop=!0,R.type=L,R.Q.value=U,z.gain.value=0,V.connect(R).connect(z).connect(D),V.start(0,C),c.push({source:V,level:z}),(B,Z,se,he,fe)=>{z.gain.setTargetAtTime(B,se,he),R.frequency.setTargetAtTime(Z,se,.051),fe&&V.playbackRate.setTargetAtTime(fe,se,.081)}}let u=d(n,0,a,"lowpass",-2),f=d(t,.31,a,"bandpass",.81),p=d(t,.84,a,"bandpass",1.08),g=d(t,1.38,l,"bandpass",.7),m=d(t,1.72,l,"bandpass",.57),x=d(t,1.15,a,"bandpass",.58),_=d(t,.56,l,"bandpass",1.14),S,E,A,M,w,v=0;function y(){let b=i.createStereoPanner?.()||i.createGain();b.connect(e),h.push(b);let C=d(t,.22,b,"bandpass",1.44),D=d(t,1.27,b,"bandpass",.83),L=!1;return(U,V,R,z)=>{let B=0,Z=0,se=0;for(let[Ie,Y,ie,pe]of xv){let we=(U-Ie)/pe;if(Math.abs(we)>2.8)continue;let be=ie*Math.exp(-we*we*(we<0?1.44:.8));be>B&&(B=be,Z=we,se=Y)}if(!B&&!L)return;L=B>0;let he=Math.min(1,V/18),fe=Math.tanh(Z),_e=z?.009:.027;b.pan?.setTargetAtTime(se*(1-.31*fe*fe),R,_e),C(.234*he*B*(1-.52*fe),1710-975*fe,R,_e,1-.18*fe),D(.38*he*B*(1+.45*fe),332-181*fe,R,_e,1-.09*fe)}}function P(){let b=s(),C=Z=>{let se=i.createStereoPanner?.()||i.createGain();return se.pan&&(se.pan.value=Z),se.connect(e),h.push(se),se},D=C(0),L=C(-.83),U=C(.83),V=C(0),R=C(0),z=i.createGain(),B=i.createGain();z.gain.value=B.gain.value=0,B.connect(e);for(let Z of[L,U,V,R,D,l])Z.connect(z);return o(z,.024,-.81,.51,B,3650),o(z,.046,.87,.44,B,3150),o(z,.079,-.18,.35,B,2520),o(z,.136,.54,.29,B,2160),o(z,.223,-.61,.23,B,1690),o(z,.361,.32,.17,B,1240),h.push(z,B),{left:d(b,.13,L,"bandpass",.65),right:d(b,1.28,U,"bandpass",.65),gust:d(t,.12,V,"bandpass",.92),sweep:d(t,1.53,R,"bandpass",.63),crash:d(t,.63,D,"bandpass",.72),steam:d(t,1.1,D,"bandpass",.53),vault:d(t,.95,V,"bandpass",1.32),strike:D,arch:z,returns:B,wind:V,pass:R}}return{stop(){let b=i.currentTime;r.gain.setTargetAtTime(0,b,.035),S?.returns.gain.setTargetAtTime(0,b,.021);let C=c.length;for(let{source:D,level:L}of c)L.gain.setTargetAtTime(0,b,.024),D.onended=()=>{if(D.disconnect(),!--C)for(let U of h)U.disconnect()},D.stop(b+.14)},follow(b,C,D){let L=i.currentTime,{time:U,phase:V=0,fold:R=0,lift:z=1,near:B=0,pan:Z=0,roar:se=0,fire:he=0,dive:fe=0,outside:_e=!1,escaped:Ie=0,arch:Y=0,bank:ie=0,overhead:pe=0}=b,we=U-A,be=A===void 0||we<0||we>.35,$=_e&&!b.free?Yd(b):-1;$>1.3&&$<17&&(E||=y()),E?.($,C,L,be);let ue=we>0&&we<.23?Math.min(1,Math.max(-1,(B-M)/we)):0,X=!be&&we>0?Math.max(-1,Math.min(1,(pe-v)*.21/we)):0;A=U,M=B,v=pe,r.gain.setTargetAtTime(_e?.055+.57*Y:1-.945*D,L,be?.012:.063);let O=_e&&b.rear||0,H=_e&&b.audioPosition,j=_e?b.distance:null,Q=!be&&we>0&&w!=null&&j!=null?Math.min(85,Math.max(-85,(w-j)/we)):0;w=j;let N=343/(343-Q*.81);if(a.positionX){let je=be?.01:.029;a.positionX.setTargetAtTime(H?H.x:Z,L,je),a.positionY.setTargetAtTime(H?H.y:0,L,je),a.positionZ.setTargetAtTime(H?H.z:-Math.sqrt(Math.max(.001,1-Z*Z)),L,je)}let ee=1-.98*Ie,J=(.29+.71*B)*(_e?1.1:1)*ee;a.pan?.setTargetAtTime(.87*Z,L,.04),l.pan?.setTargetAtTime(Z*(.62-.46*fe)*(1-pe),L,.064);let ae=J*(1-.86*R)*(.48+.52*z),te=Math.max(0,Math.sin(V-.24))**3,I=Math.max(0,-Math.sin(V-.36))**4,T=(.5-.5*Math.cos(V+.38))**10;f(ae*(.51*te+.14*I),95+145*te+190*I,L,.064),p(ae*(.093*T+.046*I),420+1090*T+480*I,L,.044);let q=_e&&b.shade||0,re=_e&&b.climb||0,Me=_e&&b.pull||0;x(.65*q+.19*ae*O,143+241*N+108*T,L,.041,N),_(.23*Me+.109*re,282+1230*Me+520*re,L,.068,1+.18*re);let F=.09*z+.14*he+.77*se+.29*(_e&&b.breach||0);u(J*F*.32,(350+1540*se+430*he)*(1-.52*Ie)*(1-.31*O),L,.052,(.75+.37*se+.06*ue+.028*Math.sin(U*14.6))*N);let K=.9+.071*Math.sin(32*U)+.053*Math.sin(46.3*U),le=he*(.54+.46*B+.13*pe)*K*ee;g(.59*le,180+196*he+71*Math.sin(U*16.3),L,.081),m(.157*le,1440+786*he+490*Math.sin(U*23.1),L,.027);let Re=_e&&b.skim||0,xe=_e&&b.impact||0;if((Re||xe||pe||Y)&&(S||=P()),!S)return;let ce=b.rush??Math.min(1,C/44),Ee=Re*(.2+.8*ce)*(1-.22*xe-.26*pe),We=Math.sin(U*12.3)*Math.sin(U*7.7),Ze=be||!_e?.015:.037,qe=(.5+.5*Math.sin(U*15.7+We))**5,ot=(.5+.5*Math.sin(U*18.8-We))**5;S.left(Ee*(.242+.142*qe)*(1+.39*ie),1420+1170*ce+1020*qe,L,Ze,.79+.49*ce),S.right(Ee*(.232+.152*ot)*(1-.39*ie),1720+1080*ce+850*ot,L,Ze,.84+.54*ce);let Te=Math.abs(ie);S.wind.pan?.setTargetAtTime(.52*ie+.24*We,L,.055),S.gust(Ee*(.084+.137*Te+.061*Y),285+435*ce+218*We+390*Te,L,Ze,.79+.36*ce),S.pass.pan?.setTargetAtTime(.64*X,L,.025),S.sweep(.177*pe*ee,1910+1150*X+780*pe,L,be||X>0?.018:.073,1+.24*X),S.vault(.33*Y*Ee,179+215*Y+67*We,L,be?.01:.037),S.arch.gain.setTargetAtTime(Y,L,be||Y?.016:.045),S.returns.gain.setTargetAtTime(Y?1:0,L,be?.009:Y?.025:.31),xe&&S.strike.pan?.setTargetAtTime(b.impactPan??Z*.78,L,.035),S.crash(.39*xe**2,132+270*xe,L,.024),S.steam(.157*Math.sqrt(xe),2030+2400*xe+375*We,L,xe||be||!_e?.031:.29)}}}var $c=class{constructor(){this.enabled=!1,this.paused=!1,this.speed=0,this.indoors=0,this.caveExit=0,this.dive=0,this.quiet=0,this.cloud=0,this.scoreVolume=.76,this.outside=!1,this.ctx=null,this.music=null,this.layers=[],this.fade=0,this.generation=0}_createWind(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=this.master=t.createGain();n.gain.value=0,n.connect(t.destination);let s=(r,o,a,l,c)=>{let h=t.createBuffer(2,Math.round(t.sampleRate*r),t.sampleRate),d=h.getChannelData(0),u=h.getChannelData(1),f=()=>Math.random()*2-1;for(let A=0;A<h.length;A++){let M=o*f();d[A]=M+(1-o)*f(),u[A]=M+(1-o)*f()}let p=t.createBufferSource();p.buffer=h,p.loop=!0;let g=t.createBiquadFilter();g.type="highpass",g.frequency.value=a,g.Q.value=-3;let m=t.createBiquadFilter();m.type="lowpass",m.Q.value=-3;let x=t.createGain(),_=t.createGain();x.gain.value=0;let S=t.createOscillator(),E=t.createGain();S.frequency.value=l,E.gain.value=c,S.connect(E).connect(_.gain),p.connect(g).connect(m).connect(_).connect(x).connect(n),p.start(),S.start(),this.layers.push({level:x.gain,tone:m.frequency})};s(6.13,.7,48,.227,.18),s(8.41,.29,370,.413,.13)}_speedTargets(){if(this.layers.length!==2)return;let[e,t]=this.layers,n=this.dive,s=Math.min(1,this.speed/38+n*.51),r=this.outside?Math.max(0,Math.min(1,(this.speed-24)/24)):0,o=this.ctx.currentTime,a=(1-.78*this.indoors)*(1-.97*this.quiet)*(1-.22*this.cloud);e.level.setTargetAtTime((.012+.36*Math.pow(s,1.18))*a,o,.19),e.tone.setTargetAtTime((208+580*s+245*n+185*r)*(1-.34*this.indoors),o,.23),t.level.setTargetAtTime((.102*s*s+.09*n+.047*r)*a,o,.15),t.tone.setTargetAtTime((790+2150*s+1550*n+1650*r)*(1-.42*this.indoors)*(1-.51*this.cloud),o,.24)}async _sync(){if(!this.music)return;let e=++this.generation,t=this.enabled&&!this.paused,n=this.music,s=this.ctx,r=[];cancelAnimationFrame(this.fade),clearTimeout(this.sleepTimer),this.master&&this.master.gain.setTargetAtTime(t?1:0,s.currentTime,t?.105:.036),t&&(s&&s.state!=="running"&&r.push(s.resume()),n.paused&&r.push(n.play()),this._speedTargets());let o=performance.now(),a=t?420:135,l=n.volume,c=h=>{if(e!==this.generation)return;let d=Math.max(0,Math.min(1,(h-o)/a)),u=t?this.scoreVolume:0;n.volume=l+(u-l)*(.5-.5*Math.cos(Math.PI*d)),this.fade=d<1?requestAnimationFrame(c):0};this.fade=requestAnimationFrame(c),t||(this.sleepTimer=setTimeout(()=>{e===this.generation&&(cancelAnimationFrame(this.fade),n.volume=0,n.pause(),s&&s.state==="running"&&s.suspend().catch(()=>{}))},165)),await Promise.allSettled(r)}async enable(e){if(this.enabled=!!e,this.enabled||this._chase(null),this.enabled&&!this.music){let t=this.music=new Audio;t.loop=!0,t.volume=0,t.preload="auto",t.src=window.musicURL||new URL("./flight.mp3",document.baseURI).href;try{this._createWind()}catch{}}await this._sync()}_noise(){if(this.noise)return this.noise;let e=this.ctx;this.noise=e.createBuffer(1,Math.ceil(e.sampleRate*2),e.sampleRate);let t=this.noise.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return this.noise}_chase(e){let t=this.ctx;e&&this.enabled&&!this.paused&&t&&this.master?(this.mix||=yv(t,this.master,this._noise(),this.throat||=Xd(t),()=>this.spray||=vv(t)),this.mix.follow(e,this.speed,this.caveExit)):this.mix&&(this.mix.stop(),this.mix=null)}scene(e,t,n=0,s){let r=this.ctx;if(!this.enabled||this.paused||!e||!this.master||!r||r.state!=="running")return;let o=r.currentTime,a=e.area,l=e.u,c=t&&a==="dragon"?Math.max(0,Math.min(1,(n-.38)/.59)):0;if(this.caveExit=c*c*(3-2*c),a==="forest"&&!this.throat&&!this.warmingVoice){this.warmingVoice=!0;let m=()=>{this.warmingVoice=!1,this.enabled&&!this.paused&&this._cue?.area==="forest"&&(this.throat||=Xd(r))};window.requestIdleCallback?window.requestIdleCallback(m,{timeout:1e3}):setTimeout(m,80)}let h=this._cue||={area:"",portal:!1,next:0,voices:new Set};(a!==h.area||Math.abs(l-h.p)>.15)&&((a!==h.preview||l>.15)&&(h.next=o),h.area=a,h.preview=null),h.p=l;let u=t&&!h.portal;h.portal=!!t;let f=!t&&o>=h.next?a:null;if(t&&n>=.82&&!h.preview&&(s==="library"||s==="forest")&&(f=h.preview=s),!u&&f!=="forest"&&f!=="library")return;let p=(m,x,_,S,E,A,M=0,w=0)=>{if(h.voices.size>=22)return;let v=o+M,y=v+A,P,b,C;m==="air"?(P=r.createBufferSource(),P.buffer=this._noise(),C=r.createBiquadFilter(),C.type="bandpass",C.Q.value=.79,b=C.frequency,P.connect(C)):(P=r.createOscillator(),P.type=m,b=P.frequency),b.setValueAtTime(x,v),b.exponentialRampToValueAtTime(_,y);let D=r.createGain();D.gain.setValueAtTime(0,v),D.gain.linearRampToValueAtTime(S,v+E),D.gain.exponentialRampToValueAtTime(25e-6,y),(C||P).connect(D);let L=r.createStereoPanner?.();L?(L.pan.value=w,D.connect(L).connect(this.master)):D.connect(this.master),h.voices.add(P),P.onended=()=>{h.voices.delete(P),P.disconnect(),C?.disconnect(),D.disconnect(),L?.disconnect()},C?P.start(v,Math.random()*(1.98-A)):P.start(v),P.stop(y+.015)},g=(m,x,_,S)=>{p("sine",m,m*.997,S,.021,1.34,x,_),p("sine",m*2.013,m*2,S*.26,.014,.64,x,_)};if(u&&o>=(h.portalAt||0)){let m=n*1.75;h.portalAt=o+1.75-m,m<.11&&p("air",245,1880,.105,1.01,1.72,0,-.31),m<=.78&&p("air",1160,176,.121,.56,1.1,.78-m,.35),[523.25,784,1046.5,1318.51].forEach((x,_)=>{let S=.08+_*.26-m;S>=0&&g(x,S,-.46+.29*_,.022-.002*_)})}if(f==="forest"){let m=Math.random()*1.5-.75,x=1420+Math.random()*770;p("sine",x,x*1.52,.009,.038,.16,0,m),p("sine",x*1.4,x*.84,.011,.049,.24,.145,m),Math.random()>.46&&p("sine",x,x*1.3,.007,.028,.17,.39,m),h.next=o+1.7+Math.random()*1.84}if(f==="library"){let m=Math.random()>.5?-1:1;for(let x=0;x<5;x++)p("air",910+x*158,3230,.029,.038,.146,.078*x,m*(.55-.1*x));g([659.25,784,987.77][Math.floor(Math.random()*3)],.33,-.36*m,.013),h.next=o+2.4+Math.random()*1.5}}update(e,t,n,s=null){let r=s?.dive||0,o=!!s?.outside,a=Number.isFinite(e)?Math.abs(e):0,l=o?Math.max(s.hush||0,.65*(s.hold||0),.28*(s.shade||0)):0,c=o&&!s.free&&s.cloudPass||0,h=o&&!s.free&&s.sunset?s.sunset*(1-c)*Math.exp(-(Math.max(0,Yd(s)-50.76)**2)/9):0,d=.76*(1-.96*l)*(1-.26*c+.115*h);this.music&&!this.fade&&this.enabled&&!n&&!this.paused&&d!==this.scoreVolume&&(this.music.volume=d),this.scoreVolume=d;let u=Math.max(0,Math.min(1,Number(t)||0)),f=l!==this.quiet||c!==this.cloud||Math.abs(a-this.speed)>=.055||this.indoors!==u||this.outside!==o||Math.abs(r-this.dive)>=.003;f&&(this.quiet=l,this.cloud=c,this.dive=r,this.outside=o,this.speed=a,this.indoors=u),this.paused!==!!n?(this.paused=!!n,this.enabled&&this._sync()):f&&this.enabled&&!this.paused&&this._speedTargets(),this._chase(s)}};var qt=i=>document.getElementById(i),qn=i=>document.querySelector(i),hi=qn("canvas"),Hh=qt("loading"),Kc=i=>qn("#loading span").textContent=i;
async function _v(){
  let {data:i,model:e,lightMap:t,ambient:n,urls:maps}=await flightPackage;
  flightPackage=null;
  Kc("\u6B63\u5728\u5C55\u5F00\u98DE\u884C\u5730\u56FE");let s=Se=>maps[Se],r=await qd(hi,{json:i,model:e,lights:t,ao:n,sky:s("sky.jpg"),grain:s("grain.jpg"),ashlar:s("ashlar.jpg"),limestone:s("limestone.png"),astride:s("astride.png")},Kc).finally(()=>Object.values(maps).forEach(url=>URL.revokeObjectURL(url))),{camera:o,frames:a,route:l}=r,c=a.length-1,h=new $c,d=document.body,u=()=>a[Math.floor(z)],f=qt("places");f.innerHTML="<h2>\u98DE\u884C\u8DEF\u7EBF</h2>";for(let{name:Se,i:W}of l.stops){let ne=document.createElement("button");ne.textContent=Se,ne.dataset.stop=W,f.appendChild(ne)}let p=new oe,g=new oe,m=new oe,x=new oe,_=new oe,S=new oe,E=new St,A=new St,M=new oe(0,0,1),w=new oe(1,0,0),v=new St,y=new St,P={camera:new Yt,body:new St,progress:0,mix:0},b=matchMedia("(prefers-reduced-motion: reduce)"),C=null,D=0,L=0,U=lt.clamp,V=lt.lerp,R=new Set,z=0,B="start",Z=0,se=0,he=0,fe=0,_e=!1,Ie=1,Y=1,ie=1,pe=performance.now(),we=0,be=null,$=null,ue=0,X=0,O=1,H=0,j=null,Q=!1,N=()=>{document.hidden&&(nt(),B==="tour"&&Re("pause"),h.update(0,!1,!0)),pe=performance.now()},ee,J=0,ae=-100,te=0,I=qt("duck"),T=l.worlds.dragon,q=new St,re=()=>u().area==="dragon"||u().outdoor!=null,Me=I.querySelector("span"),F=I.querySelector("svg");function K(){B!=="tour"||!re()||T.state.warning<.025||T.state.time-ae<2||te>.02||(ae=T.state.time)}I.onclick=()=>{K(),hi.focus()};function le(){clearTimeout(ee),d.classList.remove("immersed"),B==="tour"&&(ee=setTimeout(()=>{!j&&B==="tour"&&!d.matches(":has(button:focus-visible)")&&d.classList.add("immersed")},2700))}for(let Se of["pointerdown","pointermove","keydown","focusin"])window.addEventListener(Se,le,{passive:!0});function Re(Se){B=Se,d.dataset.mode=B,le(),qn("#start span").textContent={start:"\u5F00\u59CB\u98DE\u884C",tour:"\u6682\u505C\u98DE\u884C",pause:"\u7EE7\u7EED\u98DE\u884C",free:"\u81EA\u52A8\u98DE\u884C",end:"\u518D\u6B21\u98DE\u884C"}[Se],qn("#hint span").textContent=B==="free"&&!matchMedia("(pointer:coarse)").matches?"WASD \u79FB\u52A8 \xB7 E/Q \u5347\u964D":"\u62D6\u52A8\u73AF\u987E",innerWidth<1200&&B==="free"&&(qn("#hint span").textContent="WASD \u79FB\u52A8"),Se!=="free"&&(R.clear(),x.setScalar(0),k())}function xe(){if(B==="tour"){Re("pause");return}B==="free"&&(z=l.nearest(o.position,u().area)),(B==="end"||z>=c-1)&&Ee(0),B!=="pause"&&(he=fe=0),Re("tour")}function ce(){B!=="free"&&(C&&!b.matches&&r.bookmark(),C&&C.mix>=.5&&(o.position.copy(C.camera.position),o.quaternion.copy(C.camera.quaternion),v.copy(C.body),z=C.link.i),C=null,o.getWorldDirection(p),Z=Math.atan2(p.x,p.y),se=Math.asin(U(p.z,-1,1)),p.set(0,0,-1).applyQuaternion(v),D=Math.atan2(p.x,p.y),L=Math.asin(U(p.z,-1,1)),ae=-100,he=fe=0,Re("free"))}function Ee(Se,W=!1){W&&!b.matches&&Math.abs(Se-z)>.5&&r.bookmark(),C=null,ae=-100,te=0,z=Se,he=fe=J=0,Re(Se===0?"start":Se===c?"end":"pause"),We(),qe(),ot()}function We(){let Se=Math.floor(z),W=a[Se],ne=a[Math.min(Se+1,c)],Ae=ne.area===W.area?z-Se:0;o.position.lerpVectors(W.p,ne.p,Ae),o.quaternion.slerpQuaternions(W.q,ne.q,Ae);let ve=V(W.glance||0,ne.glance||0,Ae);if(te=0,W.area==="dragon"){let ye=V(W.u,ne.u,Ae)*T.duration,De=ye-ae,Ue=lt.smoothstep(o.position.z,.4,6);te=lt.smoothstep(De,0,.37)*(1-lt.smoothstep(De,.69,1.58))*Ue;let Pe=ye<15?-1:1;o.position.z-=3.05*te,o.position.x+=Pe*te*1.62;let Le=-.124*te*Math.cos(Math.min(1,Math.max(0,De-.36)/1.15)*Math.PI);o.quaternion.multiply(q.setFromAxisAngle(w,Le)).multiply(q.setFromAxisAngle(M,-.139*Pe*te))}else if(W.outdoor!=null){let ye=T.duration+(z-l.dive)/24-ae;if(te=lt.smoothstep(ye,0,.36)*(1-lt.smoothstep(ye,.7,1.46)),te>0){let De=Eh(ae-T.duration),Ue=o.position.z<-22,Pe=Ue&&ae-T.duration>34.45;g.set(0,0,-1).applyQuaternion(o.quaternion).applyAxisAngle(M,ve),m.crossVectors(g,M).normalize(),o.position.addScaledVector(m,De*te*(Pe?.84:Ue?2.05:1.5)),o.position.z=Math.max(-27.49,o.position.z-(Ue?.16:2.7)*te);let Le=(Pe?-.082:Ue?-.042:-.124)*te*Math.cos(U((ye-.34)/1.04,0,1)*Math.PI);o.quaternion.multiply(q.setFromAxisAngle(w,Le)).multiply(q.setFromAxisAngle(M,-(Pe?.11:Ue?.209:.163)*De*te))}}Ze(o,v,W,ve);let de=l.portals.get(Se);if(C=de?P:null,de){let ye=1-(de.i-z)/Do;P.link=de,P.progress=ye,P.mix=lt.smoothstep(ye,.24,.91),P.camera.copy(o,!1),de.pose(z,P.camera),Ze(P.camera,P.body,de.start,de.start.glance||0)}}function Ze(Se,W,ne,Ae){if(W.copy(Se.quaternion),ne.outdoor!=null||ne.area==="dragon"){let ve=p.copy(M).applyQuaternion(E.copy(W).invert()),de=U(Math.atan2(ve.x,Math.max(.12,ve.y))/.62,-1,1);Se.position.addScaledVector(m.set(1,0,0).applyQuaternion(W),-.061*de),Se.position.z=Math.max(-27.49,Se.position.z-.015*de*de),Se.rotateZ(.054*de)}Ae&&W.premultiply(q.setFromAxisAngle(M,Ae)),Se.quaternion.premultiply(E.setFromAxisAngle(M,-he)).multiply(A.setFromAxisAngle(w,fe))}function qe(){let{x:Se,y:W,z:ne}=o.position,Ae=ne>35?W<-72?"\u6E56\u4E0A\u5168\u666F":"\u5854\u697C\u4E0A\u7A7A":W<-25?Math.abs(Se)<10?"\u77F3\u6865\u5165\u53E3":"\u9ED1\u6E56\u6E56\u7554":Math.abs(Se)<11&&W>2.5&&W<55.4&&ne<19?"\u70DB\u5149\u793C\u5802":W<3.1&&Math.abs(Se)<29?"\u57CE\u5821\u5927\u95E8":W>=55&&W<110&&Math.abs(Se)<15?"\u5317\u5EAD\u82B1\u56ED":Math.abs(Se)>63||W>110?"\u9ED1\u6E56\u6E56\u7554":Se>0?"\u4E1C\u4FA7\u949F\u697C":"\u897F\u4FA7\u5EAD\u9662";if(u().name&&(B!=="free"||u().area!=="castle")&&(Ae=u().name),B==="free"&&u().area==="castle"&&ne<0&&Math.abs(Se)<7&&W<-25&&(Ae="\u6865\u4E0B\u7A7F\u884C"),qn("#where span").textContent!==Ae){qn("#where span").textContent=Ae;for(let ve of f.querySelectorAll("button"))ve.classList.toggle("active",ve.textContent===Ae)}}function ot(){j&&(qt(j[0]).hidden=!0,qt(j[1]).setAttribute("aria-expanded","false"),j=null,le()),Q&&B==="pause"&&Re("tour"),Q=!1}for(let[Se,W]of[["guide","help"],["lighting","light"],["places","where"]])qt(W).onclick=()=>{let ne=qt(Se).hidden;ot(),ne&&(B==="tour"&&Se!=="lighting"&&(Re("pause"),Q=!0),qt(Se).hidden=!1,qt(W).setAttribute("aria-expanded","true"),j=[Se,W],Se==="places"&&f.querySelector(".active")?.scrollIntoView({block:"center"}))};qn(".ok").onclick=ot;for(let Se of document.querySelectorAll("[data-stop]"))Se.onclick=()=>{Q=!1,Ee(Number(Se.dataset.stop),!0)};for(let Se of document.querySelectorAll("[data-day]"))Se.onclick=()=>{Y=+Se.dataset.day,document.querySelectorAll("[data-day]").forEach(W=>W.classList.toggle("selected",W===Se))};qt("exposure").oninput=Se=>{ie=Number(Se.target.value)*.01,qn("output").textContent=Se.target.value+"%"},qt("audio").onclick=()=>{_e=!_e,h.enable(_e);let Se=_e?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3";qt("audio").title=Se,qt("audio").setAttribute("aria-label",Se),qt("audio").setAttribute("aria-pressed",String(_e)),qn("#audio use").setAttribute("href",_e?"#speaker":"#muted")};function Te(){let Se=!!document.fullscreenElement||!!document.webkitFullscreenElement||d.classList.contains("clean");qn("#full use").setAttribute("href",Se?"#shrink":"#expand"),qt("full").title=Se?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",qt("full").setAttribute("aria-label",qt("full").title)}qt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.documentElement.webkitRequestFullscreen?document.documentElement.webkitRequestFullscreen():je()}catch{je()}},document.addEventListener("fullscreenchange",Te),document.addEventListener("webkitfullscreenchange",Te);function je(){ot(),qt("restore").hidden=!d.classList.toggle("clean"),Te()}qt("restore").onclick=je,qt("start").onclick=()=>{ot(),xe(),hi.focus()},qt("free").onclick=()=>{ot(),ce(),hi.focus()},qt("reset").onclick=()=>{Q=!1,Ee(0)};let $e=["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","ArrowLeft","ArrowDown","ArrowRight","ArrowUp"];window.addEventListener("keydown",Se=>{if(Se.metaKey||Se.altKey||Se.ctrlKey)return;let W=Se.code;if(B==="tour"&&re()&&(W==="KeyQ"||W==="ArrowDown")){Se.preventDefault(),Se.repeat||K();return}if(W==="Escape"){d.classList.contains("clean")?je():ot();return}if(!(Se.target.type==="range"&&W.startsWith("Arrow"))&&!(W==="Space"&&Se.target.tagName==="BUTTON"&&Se.target.matches(":focus-visible"))&&((W==="Space"||$e.includes(W))&&Se.preventDefault(),!Se.repeat)){if(W==="KeyR"){Q=!1,Ee(0);return}if(W==="KeyH"){je();return}if(W==="Space"){ot(),B==="free"?(R.clear(),x.setScalar(0)):xe();return}$e.includes(W)&&(ot(),ce(),hi.focus()),R.add(W)}}),addEventListener("keyup",Se=>R.delete(Se.code));function nt(){R.clear(),be=null,k(),x.setScalar(0)}addEventListener("blur",nt),document.addEventListener("visibilitychange",N),hi.onpointerdown=Se=>{if(j){ot();return}be||(hi.setPointerCapture(Se.pointerId),be={x:Se.clientX,y:Se.clientY,id:Se.pointerId})},hi.onpointermove=Se=>{if(be?.id!==Se.pointerId)return;let W=2.1/Math.max(400,Math.min(innerWidth,innerHeight*1.6)),ne=(be.x-Se.clientX)*W,Ae=(Se.clientY-be.y)*W;B==="free"?(Z+=ne,se=U(se+Ae,-1.48,1.48)):(he+=ne,fe=U(fe+Ae,-1.17,1.17)),be.x=Se.clientX,be.y=Se.clientY},hi.onlostpointercapture=()=>be=null,hi.ondblclick=()=>{B==="free"?(Z=D,se=L=Dr):he=fe=0};let Ye=0;hi.addEventListener("wheel",Se=>{Se.preventDefault(),ce(),Ye=U(Ye-Se.deltaY*.015,-5,5)},{passive:!1});function He(Se){let W=qt("pad").getBoundingClientRect(),ne=Se.clientX-W.left-W.width/2,Ae=Se.clientY-W.top-W.height/2,ve=Math.max(31,Math.hypot(ne,Ae));ue=ne/ve,X=-Ae/ve,qn("#pad i").style.transform="translate("+ue*30+"px,"+-X*30+"px)"}function k(){$=null,ue=X=0,qn("#pad i").style.transform=""}qt("pad").onpointerdown=Se=>{$=Se.pointerId,Se.currentTarget.setPointerCapture($),He(Se)},qt("pad").onpointermove=Se=>{$===Se.pointerId&&He(Se)},qt("pad").onlostpointercapture=k;for(let Se of document.querySelectorAll("[data-key]"))Se.onpointerdown=W=>{Se.setPointerCapture(W.pointerId),R.add(Se.dataset.key)},Se.onlostpointercapture=()=>R.delete(Se.dataset.key);function me(Se){let W=(...Le)=>Number(Le.some(Ne=>R.has(Ne))),ne=W("KeyW","ArrowUp")-W("KeyS","ArrowDown")+X,Ae=W("KeyD","ArrowRight")-W("KeyA","ArrowLeft")+ue,ve=W("KeyE")-W("KeyQ"),de=se-Dr,ye=Math.sign(de)*Math.max(0,Math.abs(de)-.23),De=W("ShiftLeft","ShiftRight")?31:12;g.set(Math.sin(Z)*Math.cos(ye),Math.cos(Z)*Math.cos(ye),Math.sin(ye)),m.set(Math.cos(Z),-Math.sin(Z),0),_.copy(g).multiplyScalar(ne).addScaledVector(m,Ae).addScaledVector(M,ve).clampLength(0,1).multiplyScalar(De),x.lerp(_,1-Math.exp(-Se*8.6));let Ue=Ye*(1-Math.exp(-Se*11));Ye-=Ue;let Pe=u().area;if(fd(l,u(),o.position,p.copy(x).multiplyScalar(Se).addScaledVector(g,Ue),r.move),Pe!=="castle"&&(z=l.nearest(o.position,Pe)),o.quaternion.setFromAxisAngle(M,-Z).multiply(A.setFromAxisAngle(w,Math.PI/2+se)),o.rotateZ(-m.dot(x)*.0042),ne||Ae||Math.abs(Ue)>.002){let Le=1-Math.exp(-Se*7);D+=Math.atan2(Math.sin(Z-D),Math.cos(Z-D))*Le,L=V(L,se,Le)}v.setFromAxisAngle(M,-D).multiply(y.setFromAxisAngle(w,Math.PI/2+L)),v.multiply(y.setFromAxisAngle(M,-m.dot(x)*.0042))}addEventListener("resize",()=>r.resize(O));let ge={hall:"\u70DB\u5149\u793C\u5802",library:"\u60AC\u7A7A\u85CF\u4E66\u5854",forest:"\u6708\u5F71\u5BC6\u6797",arch:"\u6708\u77F3\u62F1\u95E8",lair:"\u7194\u706B\u9F99\u5DE2",dragon:"\u5DE8\u9F99\u5410\u606F",takeoff:"\u5DE8\u9F99\u8D77\u98DE",chase:"\u9F99\u7FFC\u8FFD\u51FB",dive:"\u70C8\u7130\u4FEF\u51B2",gardens:"\u5317\u5EAD\u82B1\u56ED",towers:"\u5854\u95F4\u8FFD\u9010",turn:"\u949F\u697C\u6025\u8F6C",gate:"\u53CC\u5854\u7A81\u56F4",plunge:"\u9ED1\u6E56\u4FEF\u51B2",skim:"\u8D34\u6E56\u63A0\u5F71",bridge:"\u6865\u4E0B\u7A7F\u884C",overhead:"\u7130\u4E0B\u75BE\u9A70",escape:"\u56DE\u671B\u77F3\u6865",breach:"\u5DE8\u9F99\u8D8A\u6865",climb:"\u5CED\u58C1\u5347\u7A7A",clouds:"\u7A7F\u8D8A\u4E91\u6D77",sunset:"\u66AE\u5149\u57CE\u5821",spray:"\u6E56\u9762\u907F\u706B",lake:"\u6E56\u4E0A\u5168\u666F"},Fe=Se=>{let W=location.hash.slice(1),ne=W==="portal"?l.crossings[0]-22:l.stops.find(Ae=>Ae.name===ge[W])?.i;Ee(ne??0,!!Se)};r.resize(),await r.prepare(Kc),Fe(),pe=performance.now(),addEventListener("hashchange",Fe),hi.addEventListener("webglcontextlost",Se=>{Se.preventDefault(),jd("\u56FE\u5F62\u8BBE\u5907\u5DF2\u6682\u505C\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u3002")});function Be(Se){if(document.hidden){pe=Se,requestAnimationFrame(Be);return}let W=(Se-pe)*.001,ne=U(W,0,.105);pe=Se,B!=="pause"&&(we+=ne),S.copy(o.position);let Ae=u().area;B==="tour"&&(z=Math.min(c,z+ne*24),be||(fe*=Math.exp(-ne*1.5),he*=Math.exp(-ne*1.5)),z>=c&&Re("end")),B==="free"?me(ne):We();let ve=S.distanceTo(o.position)/Math.max(.001,ne);if(B==="tour"||B==="free"){if(Ae===u().area){let ke=C?V(ve,C.link.speed,C.mix):ve;J=V(J,Math.min(ke,48),1-Math.exp(-ne*7))}}else B!=="pause"&&(J=0);let de=J,ye=o.position;qe(),Ie=V(Ie,Y,1-Math.exp(-ne*6)),we>1&&W>.045&&W<1?H++:H=Math.max(0,H-1),H>14&&O>.69&&(O-=.16,r.resize(O),H=0);let De=B==="free"?0:te,Ue=r.draw(we,Ie,ie*.86,de,z,B,v,De,C),Pe=B==="tour"||B==="free"?Ue:null;if(I.hidden=B!=="tour"||!Pe||Pe.warning<.025||Pe.time-ae<2,!I.hidden){let ke=Pe.outside&&ye.z<-22,Xe=ke?Pe.time-T.duration>34.45?"\u4FEF\u8EAB":"\u4FA7\u95EA":"\u4FEF\u51B2";Me.textContent!==Xe&&(Me.textContent=Xe,I.setAttribute("aria-label",Xe+"\u8EB2\u907F"));let Je=Xe==="\u4FA7\u95EA"?Eh(Pe.time-T.duration)>0?"rotate(-90deg)":"rotate(90deg)":"";F.style.transform!==Je&&(F.style.transform=Je)}let Le=u().area==="library"||u().area==="castle"&&Math.abs(ye.x)<11&&ye.y>3&&ye.y<55&&ye.z<15,Ne=C?.link.start.area,Oe=C?V(+Le,+(Ne==="library"),C.mix):+Le;h.update(de,Oe,B==="pause",Pe),(B==="tour"||B==="pause")&&(qt("progress").style.transform="scaleX("+z/c+")"),h.scene(u(),!!C&&B==="tour",C?.progress||0,Ne),Hh.hidden||(Hh.hidden=!0,d.dataset.ready="true"),requestAnimationFrame(Be)}requestAnimationFrame(Be)}function jd(i){Hh.hidden=!1,Kc(i),qn("#loading button").hidden=!1}_v().catch(i=>{console.error(i),jd(i.name==="FlightResourceError"?i.message:"\u65E0\u6CD5\u52A0\u8F7D\u4E09\u7EF4\u573A\u666F\uFF0C\u8BF7\u4F7F\u7528\u5DF2\u542F\u7528\u786C\u4EF6\u52A0\u901F\u7684\u65B0\u7248\u6D4F\u89C8\u5668\u91CD\u8BD5\u3002")});})();
