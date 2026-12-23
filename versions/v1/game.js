(()=>{var Jf=0,ru=1,jf=2;var Cs=1,Qf=2,Sr=3,Ji=0,rn=1,Me=2,Pi=0,wr=1,ou=2,au=3,lu=4,Il=5;var Li=100,tp=101,ep=102,np=103,ip=104,sp=200,rp=201,op=202,ap=203,cu=204,hu=205,Uo=206,ko=207,lp=208,cp=209,hp=210,up=211,dp=212,fp=213,pp=214,$a=0,Ya=1,lr=2,cr=3,Za=4,Ka=5,Ja=6,ja=7,Pl=0,mp=1,gp=2,pi=0,uu=1,du=2,fu=3,zo=4,pu=5,mu=6,gu=7,Yh="attached",xp="detached",xu=300,Di=301,ji=302,Oo=303,Bo=304,Wi=1e3,un=1001,Qa=1002,Ee=1003,Ll=1004;var vu=1005;var Le=1006,vp=1007;var An=1008;var Be=1009,_u=1010,yu=1011,Er=1012,Dl=1013,ei=1014,Rn=1015,kn=1016,Nl=1017,Fl=1018,Is=1020,bu=35902,Mu=35899,Su=1021,wu=1022,je=1023,ui=1026,mi=1027,Qi=1028,Ul=1029,ts=1030,kl=1031;var zl=1033,Ho=33776,Vo=33777,Go=33778,Wo=33779,Ol=35840,Bl=35841,Hl=35842,Vl=35843,Gl=36196,Wl=37492,Xl=37496,ql=37488,$l=37489,Xo=37490,Yl=37491,Zl=37808,Kl=37809,Jl=37810,jl=37811,Ql=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,lc=37821,cc=36492,hc=36494,uc=36495,dc=36283,fc=36284,qo=36285,pc=36286;var eo=2300,tl=2301,Xa=2302,Zh=2303,Kh=2400,Jh=2401,jh=2402;var _p=3200,Eu=3201;var $o=0,yp=1,Cn="",_n="srgb",no="srgb-linear",io="linear",be="srgb";var qa=7680;var bp=519,Mp=512,Sp=513,wp=514,Tu=515,Ep=516,Tp=517,Au=518,Ru=519,Cu=35044,Ni=35048;var Tr="300 es",Bn=2e3,hr=2001;function ag(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var lg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lg.Float16Array=Float16Array);function cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){let i=so("canvas");return i.style.display="block",i}var of={},ur=null;function ro(...i){let t="THREE."+i.shift();ur?ur("log",t,...i):console.log(t,...i)}function Rp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=Rp(i);let t="THREE."+i.shift();if(ur)ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=Rp(i);let t="THREE."+i.shift();if(ur)ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hi(...i){let t=i.join(" ");t in of||(of[t]=!0,ee(...i))}function Cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ip={[$a]:$a,[lr]:Ja,[Za]:Za,[cr]:Ka,[Ya]:Ya,[Ja]:lr,[ja]:ja,[Ka]:cr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vh=Math.PI/180,el=180/Math.PI;function Fi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function hg(i,t){return(i%t+t)%t}function _h(i,t,e){return(1-e)*i+e*t}function mc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(f!==x||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new H,af=new qe,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],y=s[7],S=s[2],b=s[5],v=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*m+a*M+l*b,r[6]=o*g+a*y+l*v,r[1]=c*x+h*_+f*S,r[4]=c*m+h*M+f*b,r[7]=c*g+h*y+f*v,r[2]=d*x+u*_+p*S,r[5]=d*m+u*M+p*b,r[8]=d*g+u*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,p=e*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bh=new oe,lf=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ug(){let i={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[no]:{primaries:t,whitePoint:n,transfer:io,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:be,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var ge=ug();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=so("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var fg=0,Sh=new H,Tn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=un,s=un,r=Le,o=An,a=je,l=Be,c=i.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Fi(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=xu;Tn.DEFAULT_ANISOTROPY=1;var ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(u+1)/2,S=(g+1)/2,b=(h+d)/4,v=(f+x)/4,w=(p+m)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=v/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oo=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,u,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),o=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Bi.crossVectors(n,Ln),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Bi.crossVectors(n,Ln)),Bi.normalize(),pa.crossVectors(Ln,Bi),s[0]=Bi.x,s[4]=pa.x,s[8]=Ln.x,s[1]=Bi.y,s[5]=pa.y,s[9]=Ln.y,s[2]=Bi.z,s[6]=pa.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],S=n[15],b=s[0],v=s[4],w=s[8],E=s[12],T=s[1],A=s[5],R=s[9],C=s[13],P=s[2],L=s[6],N=s[10],I=s[14],D=s[3],k=s[7],z=s[11],G=s[15];return r[0]=o*b+a*T+l*P+c*D,r[4]=o*v+a*A+l*L+c*k,r[8]=o*w+a*R+l*N+c*z,r[12]=o*E+a*C+l*I+c*G,r[1]=h*b+f*T+d*P+u*D,r[5]=h*v+f*A+d*L+u*k,r[9]=h*w+f*R+d*N+u*z,r[13]=h*E+f*C+d*I+u*G,r[2]=p*b+x*T+m*P+g*D,r[6]=p*v+x*A+m*L+g*k,r[10]=p*w+x*R+m*N+g*z,r[14]=p*E+x*C+m*I+g*G,r[3]=_*b+M*T+y*P+S*D,r[7]=_*v+M*A+y*L+S*k,r[11]=_*w+M*R+y*N+S*z,r[15]=_*E+M*C+y*I+S*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*u-c*d,M=a*u-c*f,y=a*d-l*f,S=o*u-c*h,b=o*d-l*h,v=o*f-a*h;return e*(x*_-m*M+g*y)-n*(p*_-m*S+g*b)+s*(p*M-x*S+g*v)-r*(p*y-x*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*a-n*o,M=e*l-s*o,y=e*c-r*o,S=n*l-s*a,b=n*c-r*a,v=s*c-r*l,w=h*x-f*p,E=h*m-d*p,T=h*g-u*p,A=f*m-d*x,R=f*g-u*x,C=d*g-u*m,P=_*C-M*R+y*A+S*T-b*E+v*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(a*C-l*R+c*A)*L,t[1]=(s*R-n*C-r*A)*L,t[2]=(x*v-m*b+g*S)*L,t[3]=(d*b-f*v-u*S)*L,t[4]=(l*T-o*C-c*E)*L,t[5]=(e*C-s*T+r*E)*L,t[6]=(m*y-p*v-g*M)*L,t[7]=(h*v-d*y+u*M)*L,t[8]=(o*R-a*T+c*w)*L,t[9]=(n*T-e*R-r*w)*L,t[10]=(p*b-x*y+g*_)*L,t[11]=(f*y-h*b-u*_)*L,t[12]=(a*E-o*A-l*w)*L,t[13]=(e*A-n*E+s*w)*L,t[14]=(x*M-p*S-m*_)*L,t[15]=(h*S-f*M+d*_)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,p=r*f,x=o*h,m=o*f,g=a*f,_=l*c,M=l*h,y=l*f,S=n.x,b=n.y,v=n.z;return s[0]=(1-(x+g))*S,s[1]=(u+y)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(u-y)*b,s[5]=(1-(d+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+M)*v,s[9]=(m-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ys.set(s[0],s[1],s[2]).length(),a=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let c=1/o,h=1/a,f=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,e.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Bn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===hr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Bn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===hr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ys=new H,Yn=new Yt,pg=new H(0,0,0),mg=new H(1,1,1),Bi=new H,pa=new H,Ln=new H,hf=new Yt,uf=new qe,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gg=0,df=new H,Zs=new qe,Si=new Yt,ma=new H,Gr=new H,xg=new H,vg=new qe,ff=new H(1,0,0),pf=new H(0,1,0),mf=new H(0,0,1),gf={type:"added"},_g={type:"removed"},Ks={type:"childadded",child:null},wh={type:"childremoved",child:null},Eh=!0,Th=!0,$e=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Mn,n=new qe,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new oe}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Eh,this.matrixWorldAutoUpdate=Th,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Gr,ma,this.up):Si.lookAt(ma,Gr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Si),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_g),wh.child=t,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th=t}};$e.DEFAULT_UP=new H(0,1,0);var ke=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Ah(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=hg(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ah(o,r,t+1/3),this.g=Ah(o,r,t),this.b=Ah(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=Dp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ge.workingToColorSpace(hn.copy(this),t),Math.round(pe(hn.r*255,0,255))*65536+Math.round(pe(hn.g*255,0,255))*256+Math.round(pe(hn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=_n){ge.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(xs),Zn.s===0&&(Zn.h=xs.h),xs.s===0&&(xs.h=Zn.h);let n=_h(Zn.h,xs.h,e),s=_h(Zn.s,xs.s,e),r=_h(Zn.l,xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ht;Ht.NAMES=Dp;var lo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ms=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new H,wi=new H,Rh=new H,Ei=new H,Js=new H,js=new H,xf=new H,Ch=new H,Ih=new H,Ph=new H,Lh=new ae,Dh=new ae,Nh=new ae,co=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),wi.subVectors(n,e),Rh.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(wi),l=Kn.dot(Rh),c=wi.dot(wi),h=wi.dot(Rh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),wi.subVectors(t,e),Kn.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Kn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),js.subVectors(r,n),Ch.subVectors(t,n);let l=Js.dot(Ch),c=js.dot(Ch);if(l<=0&&c<=0)return e.copy(n);Ih.subVectors(t,s);let h=Js.dot(Ih),f=js.dot(Ih);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Js,o);Ph.subVectors(t,r);let u=Js.dot(Ph),p=js.dot(Ph);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(js,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return xf.subVectors(r,s),a=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(xf,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(Js,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wr),xa.subVectors(this.max,Wr),Qs.subVectors(t.a,Wr),tr.subVectors(t.b,Wr),er.subVectors(t.c,Wr),!Fh(bg,Qs,tr,er,xa)))return!1;Hi.subVectors(tr,Qs),Vi.subVectors(er,tr),vs.subVectors(Qs,er);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-vs.z,vs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,vs.z,0,-vs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-vs.y,vs.x,0];return Fh(e,Qs,tr,er,xa)?(va.crossVectors(Hi,Vi),e=[va.x,va.y,va.z],Fh(e,Qs,tr,er,xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new H,new H,new H,new H,new H,new H,new H,new H],Jn=new H,ga=new Qn,Qs=new H,tr=new H,er=new H,Hi=new H,Vi=new H,vs=new H,Wr=new H,xa=new H,va=new H,_s=new H,bg=[1,0,0,0,1,0,0,0,1];function Fh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new H,_a=new At,Mg=0,dn=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cu,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lp(t,this.array)}};var Ss=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sg=new Qn,Xr=new H,Uh=new H,ti=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Uh)),this.expandByPoint(Xr.copy(t.center).sub(Uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wg=0,On=new Yt,kh=new $e,nr=new H,Dn=new Qn,qr=new Qn,li=new H,ya=new H,ba=new H,Se=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ag(t)?ws:Ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ya.addVectors(this.boundingBox.min,Dn.min),ba.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(ya),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(ya.addVectors(Dn.min,qr.min),ba.addVectors(Dn.max,qr.max),Dn.expandByPoint(ya),Dn.expandByPoint(ba)):(Dn.expandByPoint(qr.min),Dn.expandByPoint(qr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)li.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(t,c),li.add(nr)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new H,l[E]=new H;let h=new H,f=new H,d=new H,u=new At,p=new At,x=new At,m=new H,g=new H;function _(E,T,A){c[E]=c[T]=c[A]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),d.fromBufferAttribute(n,A),u.fromBufferAttribute(r,E),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(R),a[E].add(m),a[T].add(m),a[A].add(m),l[E].add(g),l[T].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,T=M.length;E<T;++E){let A=M[E],R=A.start,C=A.count;for(let P=R,L=Math.min(t.count,R+C);P<L;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new H,S=new H,b=new H,v=new H;function w(E){b.fromBufferAttribute(s,E),v.copy(b);let T=a[E];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),S.crossVectors(v,T);let R=S.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,T=n.count;E<T;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,f=new H;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new dn(d,h,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cu,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new H,Sn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?gc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lp(t,this.data.array)}},zh=new H,Eg=new H,Tg=new oe,jn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zh.subVectors(n,e).cross(Eg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tg.getNormalMatrix(t),s=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ag=0,fi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=wr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=hu,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ai=new H,Oh=new H,Ma=new H,Sa=new H,pr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oh.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ma),a=Sa.dot(this.direction),l=-Sa.dot(Ma),c=Sa.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oh).addScaledVector(Ma,d),u}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(l),S=Math.abs(c),b=Math.abs(h),v,w,E,T,A,R,C,P,L,N,I,D;if(y>=S&&y>=b?(E=l,R=f,L=p,D=g,l>=0?(v=c,w=h,T=d,A=u,C=x,P=m,N=_,I=M):(v=h,w=c,T=u,A=d,C=m,P=x,N=M,I=_)):S>=b?(E=c,R=d,L=x,D=_,c>=0?(v=h,w=l,T=u,A=f,C=m,P=p,N=M,I=g):(v=l,w=h,T=f,A=u,C=p,P=m,N=g,I=M)):(E=h,R=u,L=m,D=M,h>=0?(v=l,w=c,T=f,A=d,C=p,P=x,N=g,I=_):(v=c,w=l,T=d,A=f,C=x,P=p,N=_,I=g)),E===0)return null;let k=v/E,z=w/E,G=1/E,X=T-k*R,q=A-z*R,B=C-k*L,Z=P-z*L,tt=N-k*D,et=I-z*D,nt=tt*Z-et*B,mt=X*et-q*tt,Et=B*q-Z*X;if(s){if(nt<0||mt<0||Et<0)return null}else if((nt<0||mt<0||Et<0)&&(nt>0||mt>0||Et>0))return null;let rt=nt+mt+Et;if(rt===0)return null;let ht=G*(nt*R+mt*L+Et*D);return(rt>0?ht<0:ht>0)?null:this.at(ht/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rl=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_f=new Yt,ys=new pr,wa=new ti,yf=new H,Ea=new H,Ta=new H,Aa=new H,bf=new H,Mf=new H,Sf=new H,Ra=new At,Ca=new At,Ia=new At,Bh=new ae,Pa=new ae,wf=new H,La=new H,xe=class extends $e{constructor(t=new Se,e=new rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Pa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Bh.fromBufferAttribute(o[c],e),a?Pa.addScaledVector(Bh,f):Pa.addScaledVector(Bh.sub(n),f))}n.add(Pa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(wa.containsPoint(ys.origin)===!1&&(ys.intersectSphere(wa,yf)===null||ys.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),ys.copy(t.ray).applyMatrix4(_f),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,S=M;y<S;y+=3){let b=a.getX(y),v=a.getX(y+1),w=a.getX(y+2);s=Da(this,g,t,n,c,h,f,b,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Da(this,o,t,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,S=M;y<S;y+=3){let b=y,v=y+1,w=y+2;s=Da(this,g,t,n,c,h,f,b,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,y=m+2;s=Da(this,o,t,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rg(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ji,a),l===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:i}}function Da(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ea),i.getVertexAttribute("position",l,Ta),i.getVertexAttribute("position",c,Aa);let h=Rg(i,t,e,n,Ea,Ta,Aa,wf);if(h){let f=new H;co.getBarycoord(wf,Ea,Ta,Aa,f),s&&(i.getVertexAttribute("uv",a,Ra),i.getVertexAttribute("uv",l,Ca),i.getVertexAttribute("uv",c,Ia),h.uv=new At().addScaledVector(Ra,f.x).addScaledVector(Ca,f.y).addScaledVector(Ia,f.z)),r&&(i.getVertexAttribute("uv1",a,Ra),i.getVertexAttribute("uv1",l,Ca),i.getVertexAttribute("uv1",c,Ia),h.uv1=new At().addScaledVector(Ra,f.x).addScaledVector(Ca,f.y).addScaledVector(Ia,f.z)),o&&(i.getVertexAttribute("normal",a,bf),i.getVertexAttribute("normal",l,Mf),i.getVertexAttribute("normal",c,Sf),h.normal=new H().addScaledVector(bf,f.x).addScaledVector(Mf,f.y).addScaledVector(Sf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};co.getNormal(Ea,Ta,Aa,d.normal),h.face=d,h.barycoord=f}return h}var $r=new ae,Ef=new ae,Tf=new ae,Af=new ae,Yr=new ae,Na=new H,Hh=new ti,Rf=new Yt,Vh=new pr,ho=class extends xe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Na),this.boundingBox.expandByPoint(Na)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Na),this.boundingSphere.expandByPoint(Na)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(s),t.ray.intersectsSphere(Hh)!==!1&&(Rf.copy(s).invert(),Vh.copy(t.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&Vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Vh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Yr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Yr),n.x=Yr.x,n.y=Yr.y,n.z=Yr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ef.fromBufferAttribute(s.attributes.skinIndex,t),Tf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?($r.copy(e),e.set(0,0,0,0)):($r.set(e.x,e.y,e.z,1),e.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Tf.getComponent(r);if(o!==0){let a=Ef.getComponent(r);Af.copy($r).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Af,o)}}return e.isVector4&&(e.w=$r.w),e.applyMatrix4(this.bindMatrixInverse)}},ol=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},fn=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ee,h=Ee,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new Yt,Cg=new Yt,uo=class i{constructor(t=[],e=[]){this.uuid=Fi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Cg;Cf.multiplyMatrices(a,e[r]),Cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new fn(e,t,t,je,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(ee("Skeleton: No bone found with UUID:",r),o=new ol),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},wn=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Yt,If=new Yt,Fa=[],Pf=new Qn,Ig=new Yt,Zr=new xe,Kr=new ti,pn=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Pf.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(Pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Kr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),If.multiplyMatrices(n,ir),Zr.matrixWorld=If,Zr.raycast(t,Fa);for(let o=0,a=Fa.length;o<a;o++){let l=Fa[o];l.instanceId=r,l.object=this,e.push(l)}Fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fn(new Float32Array(s*this.count),s,this.count,Qi,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new ti,Pg=new At(.5,.5),Ua=new H,qi=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,u-h,g-p,S-_).normalize(),s[1].setComponents(c+o,u+h,g+p,S+_).normalize(),s[2].setComponents(c+a,u+f,g+x,S+M).normalize(),s[3].setComponents(c-a,u-f,g-x,S-M).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,u-d,g-m,S-y).normalize();else if(s[4].setComponents(c-l,u-d,g-m,S-y).normalize(),e===Bn)s[5].setComponents(c+l,u+d,g+m,S+y).normalize();else if(e===hr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=Pg.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lf=new Yt,al=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var mr=class extends fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ll=new H,cl=new H,Df=new Yt,Jr=new pr,ka=new ti,Gh=new H,Nf=new H,hl=class extends $e{constructor(t=new Se,e=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ll.fromBufferAttribute(e,s-1),cl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ll.distanceTo(cl);t.setAttribute("lineDistance",new ne(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;Df.copy(s).invert(),Jr.copy(t.ray).applyMatrix4(Df);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=h.getX(x),_=h.getX(x+1),M=za(this,t,Jr,l,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=za(this,t,Jr,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=za(this,t,Jr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=za(this,t,Jr,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function za(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ll.fromBufferAttribute(a,s),cl.fromBufferAttribute(a,r),e.distanceSqToSegment(ll,cl,Gh,Nf)>n)return;Gh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gh);if(!(c<t.near||c>t.far))return{distance:c,point:Nf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ff=new H,Uf=new H,fo=class extends hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ff.fromBufferAttribute(e,s),Uf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ff.distanceTo(Uf);t.setAttribute("lineDistance",new ne(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var po=class extends Tn{constructor(t=[],e=Di,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ci=class extends Tn{constructor(t,e,n=ei,s,r,o,a=Ee,l=Ee,c,h=ui,f=1){if(h!==ui&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mo=class extends Ci{constructor(t,e=ei,n=Di,s,r,o=Ee,a=Ee,l,c=ui){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},go=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gr=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function p(x,m,g,_,M,y,S,b,v,w,E){let T=y/v,A=S/w,R=y/2,C=S/2,P=b/2,L=v+1,N=w+1,I=0,D=0,k=new H;for(let z=0;z<N;z++){let G=z*A-C;for(let X=0;X<L;X++){let q=X*T-R;k[x]=q*_,k[m]=G*M,k[g]=P,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[g]=b>0?1:-1,h.push(k.x,k.y,k.z),f.push(X/v),f.push(1-z/w),I+=1}}for(let z=0;z<w;z++)for(let G=0;G<v;G++){let X=d+G+L*z,q=d+G+L*(z+1),B=d+(G+1)+L*(z+1),Z=d+(G+1)+L*z;l.push(X,q,Z),l.push(q,B,Z),D+=6}a.addGroup(u,D,E),u+=D,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ul=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function _(){let y=new H,S=new H,b=0,v=(e-t)/n;for(let w=0;w<=r;w++){let E=[],T=w/r,A=T*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,P=C*l+a,L=Math.sin(P),N=Math.cos(P);S.x=A*L,S.y=-T*n+m,S.z=A*N,f.push(S.x,S.y,S.z),y.set(L,v,N).normalize(),d.push(y.x,y.y,y.z),u.push(C,1-T),E.push(p++)}x.push(E)}for(let w=0;w<s;w++)for(let E=0;E<r;E++){let T=x[E][w],A=x[E+1][w],R=x[E+1][w+1],C=x[E][w+1];(t>0||E!==0)&&(h.push(T,A,C),b+=3),(e>0||E!==r-1)&&(h.push(A,R,C),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let S=p,b=new At,v=new H,w=0,E=y===!0?t:e,T=y===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*T,0),d.push(0,T,0),u.push(.5,.5),p++;let A=p;for(let R=0;R<=s;R++){let P=R/s*l+a,L=Math.cos(P),N=Math.sin(P);v.x=E*N,v.y=m*T,v.z=E*L,f.push(v.x,v.y,v.z),d.push(0,T,0),b.x=L*.5+.5,b.y=N*.5*T+.5,u.push(b.x,b.y),p++}for(let R=0;R<s;R++){let C=S+R,P=A+R;y===!0?h.push(P,P+1,C):h.push(P+1,P,C),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xo=class i extends ul{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vo=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new H,y=new H,S=new H;for(let b=0;b<e.length;b+=3)u(e[b+0],M),u(e[b+1],y),u(e[b+2],S),l(M,y,S,_)}function l(_,M,y,S){let b=S+1,v=[];for(let w=0;w<=b;w++){v[w]=[];let E=_.clone().lerp(y,w/b),T=M.clone().lerp(y,w/b),A=b-w;for(let R=0;R<=A;R++)R===0&&w===b?v[w][R]=E:v[w][R]=E.clone().lerp(T,R/A)}for(let w=0;w<b;w++)for(let E=0;E<2*(b-w)-1;E++){let T=Math.floor(E/2);E%2===0?(d(v[w][T+1]),d(v[w+1][T]),d(v[w][T])):(d(v[w][T+1]),d(v[w+1][T+1]),d(v[w+1][T]))}}function c(_){let M=new H;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new H;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(y,1-S)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],S=o[_+4],b=Math.max(M,y,S),v=Math.min(M,y,S);b>.9&&v<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function u(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let _=new H,M=new H,y=new H,S=new H,b=new At,v=new At,w=new At;for(let E=0,T=0;E<r.length;E+=9,T+=6){_.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),b.set(o[T+0],o[T+1]),v.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),S.copy(_).add(M).add(y).divideScalar(3);let A=m(S);x(b,T+0,_,A),x(v,T+2,M,A),x(w,T+4,y,A)}}function x(_,M,y,S){S<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new At:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Yt;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(pe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends xr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Iu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var kf=new H,zf=new H,Wh=new Iu,Xh=new Iu,qh=new Iu,vr=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zf.subVectors(s[0],s[1]).add(s[0]),c=zf);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Wh.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,m),Xh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,m),qh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Xh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),qh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Wh.calc(l),Xh.calc(l),qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Of(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Lg(i,t){let e=1-i;return e*e*t}function Dg(i,t){return 2*(1-i)*i*t}function Ng(i,t){return i*i*t}function Qr(i,t,e,n){return Lg(i,t)+Dg(i,e)+Ng(i,n)}function Fg(i,t){let e=1-i;return e*e*e*t}function Ug(i,t){let e=1-i;return 3*e*e*i*t}function kg(i,t){return 3*(1-i)*i*i*t}function zg(i,t){return i*i*i*t}function to(i,t,e,n,s){return Fg(i,t)+Ug(i,e)+kg(i,n)+zg(i,s)}var _o=class extends Nn{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends Nn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y),to(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends Nn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Nn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends Nn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Nn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(t,s.x,r.x,o.x),Qr(t,s.y,r.y,o.y),Qr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Of(a,l.x,c.x,h.x,f.x),Of(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},Bf=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:vr,CubicBezierCurve:_o,CubicBezierCurve3:fl,EllipseCurve:xr,LineCurve:yo,LineCurve3:pl,QuadraticBezierCurve:bo,QuadraticBezierCurve3:ml,SplineCurve:Mo}),gl=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},So=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yo(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new bo(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new _o(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new xr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_r=class extends So{constructor(t){super(t),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new So().fromJSON(s))}return this}};function Og(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Np(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let d=e;d<s;d+=e){let u=i[d],p=i[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return wo(r,o,e,a,l,c,0),o}function Np(i,t,e,n,s){let r;if(s===ex(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Hf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Hf(o/n|0,i[o],i[o+1],r);return r&&yr(r,r.next)&&(To(r),r=r.next),r}function Es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(yr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(To(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Hg(i,n,s,r):Bg(i)){t.push(l.i,i.i,c.i),To(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vg(Es(i),t),wo(i,t,e,n,s,r,2)):o===2&&Gg(i,t,e,n,s,r):wo(Es(i),t,e,n,s,r,1);break}}}function Bg(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&jr(s,a,r,l,o,c,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(h,f,d),x=Math.max(a,l,c),m=Math.max(h,f,d),g=Qh(u,p,t,e,n),_=Qh(x,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&jr(a,h,l,f,c,d,M.x,M.y)&&Ue(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&jr(a,h,l,f,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&jr(a,h,l,f,c,d,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=u&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&jr(a,h,l,f,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!yr(n,s)&&Up(n,e,e.next,s)&&Eo(n,s)&&Eo(s,n)&&(t.push(n.i,e.i,s.i),To(e),To(e.next),e=i=s),e=e.next}while(e!==i);return Es(e)}function Gg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jg(o,a)){let l=kp(o,a);o=Es(o,o.next),l=Es(l,l.next),wo(o,t,e,n,s,r,0),wo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Np(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jg(c))}s.sort(Xg);for(let r=0;r<s.length;r++)e=qg(s[r],e);return e}function Xg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qg(i,t){let e=$g(i,t);if(!e)return t;let n=kp(e,i);return Es(n,n.next),Es(e,e.next)}function $g(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(yr(i,e))return e;do{if(yr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Fp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Eo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Yg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Yg(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function Zg(i,t,e,n){let s=i;do s.z===0&&(s.z=Qh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Qh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function jr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Fp(i,t,e,n,s,r,o,a)}function jg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qg(i,t)&&(Eo(i,t)&&Eo(t,i)&&tx(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||yr(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function yr(i,t){return i.x===t.x&&i.y===t.y}function Up(i,t,e,n){let s=Ba(Ue(i,t,e)),r=Ba(Ue(i,t,n)),o=Ba(Ue(e,n,i)),a=Ba(Ue(e,n,t));return!!(s!==r&&o!==a||s===0&&Oa(i,e,t)||r===0&&Oa(i,n,t)||o===0&&Oa(e,i,n)||a===0&&Oa(e,t,n))}function Oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ba(i){return i>0?1:i<0?-1:0}function Qg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Up(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Eo(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function tx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kp(i,t){let e=tu(i.i,i.x,i.y),n=tu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hf(i,t,e,n){let s=tu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ex(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var eu=class{static triangulate(t,e,n=2){return Og(t,e,n)}},Hn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vf(t),Gf(n,t);let o=t.length;e.forEach(Vf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Gf(n,e[l]);let a=eu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ts=class i extends vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ao=class i extends vo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ii=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,y=_+c*(g+1),S=_+1+c*(g+1),b=_+1+c*g;u.push(M,y,b),u.push(y,S,b)}this.setIndex(u),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ro=class i extends Se{constructor(t=new _r([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;Hn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Hn.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=Hn.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];u=u.concat(_)}for(let m=0,g=u.length;m<g;m++){let _=u[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],M=_[0]+f,y=_[1]+f,S=_[2]+f;n.push(M,y,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return nx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function nx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Co=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new H,d=new H,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=o+M*a,S=t*Math.cos(y),b=Math.sqrt(t*t-S*S),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let E=w/e,T=s+E*r;f.x=-b*Math.cos(T),f.y=S,f.z=b*Math.sin(T),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=h[g][_+1],y=h[g][_],S=h[g+1][_],b=h[g+1][_+1];(g!==0||o>0)&&u.push(M,y,b),(g!==n-1||l<Math.PI)&&u.push(y,S,b)}this.setIndex(u),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wf(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Ps(i[e]);for(let s in n)t[s]=n[s]}return t}function Wf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ix(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var zp={clone:Ps,merge:mn},sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sx,this.fragmentShader=rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=ix(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},As=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$i=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ze=class extends fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},br=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,a=2*e-n;break;case jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,l=2*n-e;break;case jh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-u)*m+(1.5+u)*x+.5*p,y=u*m-u*x;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+_*o[c+S]+M*o[l+S]+y*o[f+S];return r}},_l=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},yl=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bl=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=u*d+p*2,_=f[g],M=f[g+1],y=t*d+p*2,S=h[y],b=h[y+1],v=ax(n,e,_,S,s);r[p]=Op(v,x,M,b,m)}return r}};function Op(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ox(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ax(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Op(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ox(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ha(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ha(this.settings)&&(Xf(this.settings.inTangents,t),Xf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ha(this.settings)&&(qf(this.settings.inTangents,t),qf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=tl;var Zi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=eo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="color";var Sl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";var wl=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Io=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Fn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=eo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bp=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lo=class extends Po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$h=new Yt,$f=new H,Yf=new H,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Be,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$f.setFromMatrixPosition(t.matrixWorld),e.position.copy($f),Yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Va=new H,Ga=new qe,ci=new H,Do=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Ga,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ga,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Va,Ga,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ga,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new H,Zf=new At,Kf=new At,yn=class extends Do{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Zf,Kf),e.subVectors(Kf,Zf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rs=class extends Do{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends Rl{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Un=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Fo=class extends Xi{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var rr=-90,or=1,Mr=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new yn(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new yn(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new yn(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new yn(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new yn(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lu="\\[\\]\\.:\\/",lx=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",cx="[^"+Lu.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",Du),ux=/(WCOD+)?/.source.replace("WCOD",cx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),px=new RegExp("^"+hx+ux+dx+fx+"$"),mx=["material","materials","bones","map"],Wa=["__proto__","constructor","prototype"],iu=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(t){let e=px.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wa.includes(n)||Wa.includes(e.objectIndex)||Wa.includes(s)||Wa.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=iu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);var su=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Nu(i,t,e,n){let s=gx(n);switch(e){case Su:return i*t;case Qi:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case ts:return i*t*2/s.components*s.byteLength;case kl:return i*t*2/s.components*s.byteLength;case wu:return i*t*3/s.components*s.byteLength;case je:return i*t*4/s.components*s.byteLength;case zl:return i*t*4/s.components*s.byteLength;case Ho:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:case Vl:return Math.max(i,16)*Math.max(t,8)/4;case Ol:case Hl:return Math.max(i,8)*Math.max(t,8)/2;case Gl:case Wl:case ql:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xl:case Xo:case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cc:case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qo:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gx(i){switch(i){case Be:case _u:return{byteLength:1,components:1};case Er:case yu:case kn:return{byteLength:2,components:1};case Nl:case Fl:return{byteLength:2,components:4};case ei:case Dl:case Rn:return{byteLength:4,components:1};case bu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function l0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vx(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let x=d[u],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++u,d[u]=m)}d.length=u+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var _x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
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
#endif`,Dx=`#ifdef USE_BUMPMAP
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Gx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_FOG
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,h1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,u1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f1=`BlinnPhongMaterial material;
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
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,x1=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,Z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iv=`float getShadowMask() {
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
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,ov=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,Tv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`uniform float scale;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Nv=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,kv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,Wv=`#define TOON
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
}`,Xv=`#define TOON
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
}`,qv=`uniform float size;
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
}`,$v=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,Zv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:_x,alphahash_pars_fragment:yx,alphamap_fragment:bx,alphamap_pars_fragment:Mx,alphatest_fragment:Sx,alphatest_pars_fragment:wx,aomap_fragment:Ex,aomap_pars_fragment:Tx,batching_pars_vertex:Ax,batching_vertex:Rx,begin_vertex:Cx,beginnormal_vertex:Ix,bsdfs:Px,iridescence_fragment:Lx,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Ux,clipping_planes_vertex:kx,color_fragment:zx,color_pars_fragment:Ox,color_pars_vertex:Bx,color_vertex:Hx,common:Vx,defaultnormal_vertex:Gx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:$x,colorspace_fragment:Yx,colorspace_pars_fragment:Zx,envmap_fragment:Kx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:jx,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:h1,envmap_vertex:t1,fog_vertex:e1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:s1,gradientmap_pars_fragment:r1,lightmap_pars_fragment:o1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:l1,lights_pars_begin:c1,lights_toon_fragment:u1,lights_toon_pars_fragment:d1,lights_phong_fragment:f1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:x1,lights_fragment_maps:v1,lights_fragment_end:_1,lightprobes_pars_fragment:y1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:w1,map_fragment:E1,map_pars_fragment:T1,map_particle_fragment:A1,map_particle_pars_fragment:R1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:I1,morphinstance_vertex:P1,morphcolor_vertex:L1,morphnormal_vertex:D1,morphtarget_pars_vertex:N1,morphtarget_vertex:F1,normal_fragment_begin:U1,normal_fragment_maps:k1,normal_pars_fragment:z1,normal_pars_vertex:O1,normal_vertex:B1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:G1,clearcoat_pars_fragment:W1,iridescence_pars_fragment:X1,opaque_fragment:q1,packing:$1,premultiplied_alpha_fragment:Y1,project_vertex:Z1,dithering_fragment:K1,dithering_pars_fragment:J1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:tv,shadowmap_pars_vertex:ev,shadowmap_vertex:nv,shadowmask_pars_fragment:iv,skinbase_vertex:sv,skinning_pars_vertex:rv,skinning_vertex:ov,skinnormal_vertex:av,specularmap_fragment:lv,specularmap_pars_fragment:cv,tonemapping_fragment:hv,tonemapping_pars_fragment:uv,transmission_fragment:dv,transmission_pars_fragment:fv,uv_pars_fragment:pv,uv_pars_vertex:mv,uv_vertex:gv,worldpos_vertex:xv,background_vert:vv,background_frag:_v,backgroundCube_vert:yv,backgroundCube_frag:bv,cube_vert:Mv,cube_frag:Sv,depth_vert:wv,depth_frag:Ev,distance_vert:Tv,distance_frag:Av,equirect_vert:Rv,equirect_frag:Cv,linedashed_vert:Iv,linedashed_frag:Pv,meshbasic_vert:Lv,meshbasic_frag:Dv,meshlambert_vert:Nv,meshlambert_frag:Fv,meshmatcap_vert:Uv,meshmatcap_frag:kv,meshnormal_vert:zv,meshnormal_frag:Ov,meshphong_vert:Bv,meshphong_frag:Hv,meshphysical_vert:Vv,meshphysical_frag:Gv,meshtoon_vert:Wv,meshtoon_frag:Xv,points_vert:qv,points_frag:$v,shadow_vert:Yv,shadow_frag:Zv,sprite_vert:Kv,sprite_frag:Jv},Ko=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gr(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Pi});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===An&&(e.minFilter=Le),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_c=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new xe(new gr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yc(i,t,e){return new Ko(i,{minFilter:An,generateMipmaps:t,type:kn,colorSpace:no,depthBuffer:e})}function Rr(i,t,e){return new Ye({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:rn,blending:Pi,depthTest:!1,depthWrite:!1})}function Hp(i){return Rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vp(i){return Rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jv=256,Gp=256,Qv=512,ku=class{constructor(t){this._cubeMapGenerator=new _c(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(mc(6/r),16),jv),a=Math.min(2*o,Gp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=yc(o,!1,!1),n.texture.minFilter=Le);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t_());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mc(s),Gp),Qv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t_(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ut={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},xi={basic:{uniforms:mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:mn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:mn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:mn([Ut.points,Ut.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:mn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:mn([Ut.common,Ut.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:mn([Ut.sprite,Ut.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:mn([Ut.common,Ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:mn([Ut.lights,Ut.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};xi.physical={uniforms:mn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var xc={r:0,b:0,g:0},e_=new Yt,c0=new oe;c0.set(-1,0,0,0,1,0,0,0,1);function n_(i,t,e,n,s,r){let o=new Ht(0),a=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Di||v===ji||v===Oo||v===Bo)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(S):b=t.get(b)}return b}function m(S){let b=S.background,v=u.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(S,v));let w=S.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==w){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new ku(i)),v.renderTarget=p.fromTexture(b,w,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function g(S){let b=!1,v=x(S);v===null?M(o,a):v&&v.isColor&&(M(v,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new xe(new gr(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Ps(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(c0),c.material.toneMapped=ge.getTransfer(v.colorSpace)!==be,(h!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xe(new Ii(2,2),new Ye({name:"BackgroundMaterial",uniforms:Ps(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ge.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(xc,Pu(i)),e.buffers.color.setClear(xc.r,xc.g,xc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:g,addToRenderList:_,dispose:y}}function i_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(A,R,C,P,L){let N=!1,I=f(A,P,C,R);r!==I&&(r=I,c(r.object)),N=u(A,P,C,L),N&&p(A,P,C,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(A,R,C,P),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,R,C,P){let L=P.wireframe===!0,N=n[R.id];N===void 0&&(N={},n[R.id]=N);let I=A.isInstancedMesh===!0?A.id:0,D=N[I];D===void 0&&(D={},N[I]=D);let k=D[C.id];k===void 0&&(k={},D[C.id]=k);let z=k[L];return z===void 0&&(z=d(l()),k[L]=z),z}function d(A){let R=[],C=[],P=[];for(let L=0;L<e;L++)R[L]=0,C[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:P,object:A,attributes:{},index:null}}function u(A,R,C,P){let L=r.attributes,N=R.attributes,I=0,D=C.getAttributes();for(let k in D)if(D[k].location>=0){let G=L[k],X=N[k];if(X===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),G===void 0||G.attribute!==X||X&&G.data!==X.data)return!0;I++}return r.attributesNum!==I||r.index!==P}function p(A,R,C,P){let L={},N=R.attributes,I=0,D=C.getAttributes();for(let k in D)if(D[k].location>=0){let G=N[k];G===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(G=A.instanceColor));let X={};X.attribute=G,G&&G.data&&(X.data=G.data),L[k]=X,I++}r.attributes=L,r.attributesNum=I,r.index=P}function x(){let A=r.newAttributes;for(let R=0,C=A.length;R<C;R++)A[R]=0}function m(A){g(A,0)}function g(A,R){let C=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;C[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),L[A]!==R&&(i.vertexAttribDivisor(A,R),L[A]=R)}function _(){let A=r.newAttributes,R=r.enabledAttributes;for(let C=0,P=R.length;C<P;C++)R[C]!==A[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function M(A,R,C,P,L,N,I){I===!0?i.vertexAttribIPointer(A,R,C,L,N):i.vertexAttribPointer(A,R,C,P,L,N)}function y(A,R,C,P){x();let L=P.attributes,N=C.getAttributes(),I=R.defaultAttributeValues;for(let D in N){let k=N[D];if(k.location>=0){let z=L[D];if(z===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),z!==void 0){let G=z.normalized,X=z.itemSize,q=t.get(z);if(q===void 0)continue;let B=q.buffer,Z=q.type,tt=q.bytesPerElement,et=Z===i.INT||Z===i.UNSIGNED_INT||z.gpuType===Dl;if(z.isInterleavedBufferAttribute){let nt=z.data,mt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,Et=z.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)g(k.location+rt,nt.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let rt=0;rt<k.locationSize;rt++)M(k.location+rt,X/k.locationSize,Z,G,mt*tt,(Et+X/k.locationSize*rt)*tt,et)}else{if(z.isInstancedBufferAttribute){for(let nt=0;nt<k.locationSize;nt++)g(k.location+nt,z.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let nt=0;nt<k.locationSize;nt++)m(k.location+nt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let nt=0;nt<k.locationSize;nt++)M(k.location+nt,X/k.locationSize,Z,G,X*tt,X/k.locationSize*nt*tt,et)}}else if(I!==void 0){let G=I[D];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(k.location,G);break;case 3:i.vertexAttrib3fv(k.location,G);break;case 4:i.vertexAttrib4fv(k.location,G);break;default:i.vertexAttrib1fv(k.location,G)}}}}_()}function S(){E();for(let A in n){let R=n[A];for(let C in R){let P=R[C];for(let L in P){let N=P[L];for(let I in N)h(N[I].object),delete N[I];delete P[L]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let C in R){let P=R[C];for(let L in P){let N=P[L];for(let I in N)h(N[I].object),delete N[I];delete P[L]}}delete n[A.id]}function v(A){for(let R in n){let C=n[R];for(let P in C){let L=C[P];if(L[A.id]===void 0)continue;let N=L[A.id];for(let I in N)h(N[I].object),delete N[I];delete L[A.id]}}}function w(A){for(let R in n){let C=n[R],P=A.isInstancedMesh===!0?A.id:0,L=C[P];if(L!==void 0){for(let N in L){let I=L[N];for(let D in I)h(I[D].object),delete I[D];delete L[N]}delete C[P],Object.keys(C).length===0&&delete n[R]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function s_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function r_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==je&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Be&&v!==Rn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:b}}function o_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=h(p,d,M,u);for(let S=0;S!==M;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=u;M!==x;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Wp=256,a_=3,l_=20,h0=256,u0=16,c_=3,h_=new H,u_=new Ht,bc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _c(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=h_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(u_));let m=new Mr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wp,mc(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===ji?this._setSize(t.image.length===0?Wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yc(t,!1,!1),n=Math.log2(t)-a_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d_(),this._integrationMaterial=f_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/u0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-c_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(h0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function d_(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function f_(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function p_(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function m_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Oo||u===Bo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ko(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===Oo||u===Bo,x=u===Di||u===ji;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new bc(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new bc(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===Oo?d.mapping=Di:u===Bo&&(d.mapping=ji),d}function l(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function g_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function x_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,M=m.count>=65535?ws:Ss,y=new M(Math.ceil(_/3)*6,1),S=y.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,E=0;w<_;w+=3){let T=v[w+0],A=v[w+1],R=v[w+2];S[E++]=T,S[E++]=A,S[E++]=A,S[E++]=R,S[E++]=R,S[E++]=T}}else{g=m.version;for(let v=0,w=0;v<_;v+=3){let E=v+0,T=v+1,A=v+2;S[w++]=E,S[w++]=T,S[w++]=T,S[w++]=A,S[w++]=A,S[w++]=E}}y.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function v_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*o,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function __(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y_(i,t,e){let n=new WeakMap,s=new ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let E=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;u===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*f),v=new oo(b,y,S,f);v.type=Rn,v.needsUpdate=!0;let w=M*4;for(let T=0;T<f;T++){let A=m[T],R=g[T],C=_[T],P=y*S*4*T;for(let L=0;L<A.count;L++){let N=L*w;u===!0&&(s.fromBufferAttribute(A,L),b[P+N+0]=s.x,b[P+N+1]=s.y,b[P+N+2]=s.z,b[P+N+3]=0),p===!0&&(s.fromBufferAttribute(R,L),b[P+N+4]=s.x,b[P+N+5]=s.y,b[P+N+6]=s.z,b[P+N+7]=0),x===!0&&(s.fromBufferAttribute(C,L),b[P+N+8]=s.x,b[P+N+9]=s.y,b[P+N+10]=s.z,b[P+N+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new At(y,S)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function b_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var M_={[uu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[zo]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function S_(i,t,e,n,s,r){let o=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Se;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let f=new As({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xe(h,f),u=new Rs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],y=!1,S=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let w=0;w<M.length;w++){let E=M[w];E.setSize&&E.setSize(b,v)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let v=o.width,w=o.height;M.length>0&&a===null&&(a=new bn(v,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(v,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ci(v,w),r===!0&&(c.format=mi,c.type=Is)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<M.length;T++){let A=M[T];A.setSize&&A.setSize(v,w),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===pi&&M.length===0)return!1;if(_=v,v!==null){let w=v.width,E=v.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=pi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,m=!0;let v=performance.now(),w=(v-S)/1e3;S=v;let E=o,T=a;for(let A=0;A<M.length;A++){let R=M[A];R.enabled!==!1&&(R.render(b,T,E,w),R.needsSwap!==!1&&(E=T,T=T===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},ge.getTransfer(p)===be&&(f.defines.SRGB_TRANSFER="");let A=M_[x];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(_),b.render(d,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var d0=new Tn,f0=new Ci(1,1),p0=new mo(1),m0=new oo,g0=new sl,x0=new po,Xp=[],qp=[],$p=new Float32Array(16),Yp=new Float32Array(9),Zp=new Float32Array(4);function Cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xp[s];if(r===void 0&&(r=new Float32Array(s),Xp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sc(i,t){let e=qp[t];e===void 0&&(e=new Int32Array(t),qp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Zp.set(n),i.uniformMatrix2fv(this.addr,!1,Zp),tn(e,n)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Yp.set(n),i.uniformMatrix3fv(this.addr,!1,Yp),tn(e,n)}}function I_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),tn(e,n)}}function P_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function wc(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wc(f0):r=d0,e.setTexture2D(t||r,s)}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||g0,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wc(p0):r=x0,e.setTextureCube(t||r,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||m0,s)}function G_(i){switch(i){case 5126:return w_;case 35664:return E_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return F_;case 36294:return U_;case 36295:return k_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return V_}}function W_(i,t){i.uniform1fv(this.addr,t)}function X_(i,t){let e=Cr(t,this.size,2);i.uniform2fv(this.addr,e)}function q_(i,t){let e=Cr(t,this.size,3);i.uniform3fv(this.addr,e)}function $_(i,t){let e=Cr(t,this.size,4);i.uniform4fv(this.addr,e)}function Y_(i,t){let e=Cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z_(i,t){let e=Cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function K_(i,t){let e=Cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J_(i,t){i.uniform1iv(this.addr,t)}function j_(i,t){i.uniform2iv(this.addr,t)}function Q_(i,t){i.uniform3iv(this.addr,t)}function ty(i,t){i.uniform4iv(this.addr,t)}function ey(i,t){i.uniform1uiv(this.addr,t)}function ny(i,t){i.uniform2uiv(this.addr,t)}function iy(i,t){i.uniform3uiv(this.addr,t)}function sy(i,t){i.uniform4uiv(this.addr,t)}function ry(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=wc(f0):o=d0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function oy(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||g0,r[o])}function ay(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=wc(p0):o=x0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ly(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||m0,r[o])}function cy(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return $_;case 35674:return Y_;case 35675:return Z_;case 35676:return K_;case 5124:case 35670:return J_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ly}}var zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G_(e.type)}},Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}},Bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function Kp(i,t){i.seq.push(t),i.map[t.id]=t}function hy(i,t,e){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),o=Fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kp(e,c===void 0?new zu(a,i,t):new Ou(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Bu(a),Kp(e,f)),e=f}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);hy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var uy=37297,dy=0;function fy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jp=new oe;function py(i){ge._getMatrix(jp,ge.workingColorSpace,i);let t=`mat3( ${jp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fy(i.getShaderSource(t),a)}else return r}function my(i,t){let e=py(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gy={[uu]:"Linear",[du]:"Reinhard",[fu]:"Cineon",[zo]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function xy(i,t){let e=gy[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vc=new H;function vy(){ge.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function yy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function by(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Zo(i){return i!==""}function t0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(My,Sy)}function Sy(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hu(e)}var wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(i){return i.replace(wy,Ey)}function Ey(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function i0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ty={[Cs]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Ay(i){return Ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ry={[ji]:"ENVMAP_MODE_REFRACTION"};function Cy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ry[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iy={[Pl]:"ENVMAP_BLENDING_MULTIPLY",[mp]:"ENVMAP_BLENDING_MIX",[gp]:"ENVMAP_BLENDING_ADD"};function Py(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Iy[i.combine]||"ENVMAP_BLENDING_NONE"}function Ly(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ay(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cy(e),f=Py(e),d=_y(e),u=yy(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Zo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Zo).join(`
`),m.length>0&&(m+=`
`)):(x=[i0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),m=[i0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ue.tonemapping_pars_fragment:"",e.toneMapping!==pi?xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,my("linearToOutputTexel",e.outputColorSpace),vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zo).join(`
`)),o=Hu(o),o=t0(o,e),o=e0(o,e),a=Hu(a),a=t0(a,e),a=e0(a,e),o=n0(o),a=n0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Tr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,y=Jp(s,s.VERTEX_SHADER,_),S=Jp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(S)||"",P=A.trim(),L=R.trim(),N=C.trim(),I=!0,D=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let k=Qp(s,y,"vertex"),z=Qp(s,S,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+k+`
`+z)}else P!==""?ee("WebGLProgram: Program Info Log:",P):(L===""||N==="")&&(D=!1);D&&(T.diagnostics={runnable:I,programLog:P,vertexShader:{log:L,prefix:x},fragmentShader:{log:N,prefix:m}})}s.deleteShader(y),s.deleteShader(S),v=new Ar(s,p),w=by(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,uy)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var Dy=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gu(t),e.set(t,n)),n}},Gu=class{constructor(t){this.id=Dy++,this.code=t,this.usedTimes=0}};function Ny(i){return i===ts||i===Xo||i===qo}function Fy(i,t,e,n,s,r){let o=new ao,a=new Vu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,E,T,A,R){let C=T.fog,P=A.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,I=t.get(v.envMap||L,N),D=d[v.type],k=n.precision;v.precision!==null&&(k=n.getMaxPrecision(v.precision),k!==v.precision&&ee("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,G=z!==void 0?z.length:0,X=0;P.morphAttributes.position!==void 0&&(X=1),P.morphAttributes.normal!==void 0&&(X=2),P.morphAttributes.color!==void 0&&(X=3);let q,B,Z,tt;if(D){let Ft=xi[D];q=Ft.vertexShader,B=Ft.fragmentShader}else{q=v.vertexShader,B=v.fragmentShader;let Ft=a.getVertexShaderStage(v),he=a.getFragmentShaderStage(v);a.update(v,Ft,he),Z=Ft.id,tt=he.id}let et=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),mt=A.isInstancedMesh===!0,Et=A.isBatchedMesh===!0,rt=!!v.map,ht=!!v.matcap,_t=!!I,vt=_t&&I.isPMREMTexture===!0,Wt=!!v.aoMap,Bt=!!v.lightMap,wt=!!v.bumpMap&&v.wireframe===!1,j=!!v.normalMap,Mt=!!v.displacementMap,It=!!v.emissiveMap,ft=!!v.metalnessMap,Xt=!!v.roughnessMap,Pt=v.anisotropy>0,V=v.clearcoat>0,Zt=v.diffuseRoughness>0,zt=v.dispersion>0,Dt=v.retroreflectivity>0,dt=v.iridescence>0,jt=v.sheen>0,Tt=v.transmission>0,Gt=Pt&&!!v.anisotropyMap,O=V&&!!v.clearcoatMap,F=V&&!!v.clearcoatNormalMap,K=V&&!!v.clearcoatRoughnessMap,ut=Zt&&!!v.diffuseRoughnessMap,ct=dt&&!!v.iridescenceMap,yt=dt&&!!v.iridescenceThicknessMap,bt=jt&&!!v.sheenColorMap,st=jt&&!!v.sheenRoughnessMap,at=!!v.specularMap,pt=!!v.specularColorMap,kt=!!v.specularIntensityMap,W=Tt&&!!v.transmissionMap,lt=Tt&&!!v.thicknessMap,gt=!!v.gradientMap,St=!!v.alphaMap,Lt=v.alphaTest>0,Nt=!!v.alphaHash,ie=!!v.extensions,xt=pi;v.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(xt=i.toneMapping);let ce=vt?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Jt={shaderID:D,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:B,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Et,batchingColor:Et&&A._colorsTexture!==null,instancing:mt,instancingColor:mt&&A.instanceColor!==null,instancingMorph:mt&&A.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:rt,matcap:ht,envMap:_t,envMapMode:_t&&I.mapping,envMapPMREM:vt,envMapMaxLod:vt?ce.length-1:null,envMapSize:vt?ce[0].width:null,aoMap:Wt,lightMap:Bt,bumpMap:wt,normalMap:j,displacementMap:Mt,emissiveMap:It,normalMapObjectSpace:j&&v.normalMapType===yp,normalMapTangentSpace:j&&v.normalMapType===$o,packedNormalMap:j&&v.normalMapType===$o&&Ny(v.normalMap.format),metalnessMap:ft,roughnessMap:Xt,anisotropy:Pt,anisotropyMap:Gt,clearcoat:V,clearcoatMap:O,clearcoatNormalMap:F,clearcoatRoughnessMap:K,diffuseRoughness:Zt,diffuseRoughnessMap:ut,dispersion:zt,retroreflection:Dt,iridescence:dt,iridescenceMap:ct,iridescenceThicknessMap:yt,sheen:jt,sheenColorMap:bt,sheenRoughnessMap:st,specularMap:at,specularColorMap:pt,specularIntensityMap:kt,transmission:Tt,transmissionMap:W,thicknessMap:lt,gradientMap:gt,opaque:v.transparent===!1&&v.blending===wr&&v.alphaToCoverage===!1,alphaMap:St,alphaTest:Lt,alphaHash:Nt,combine:v.combine,mapUv:rt&&u(v.map.channel),aoMapUv:Wt&&u(v.aoMap.channel),lightMapUv:Bt&&u(v.lightMap.channel),bumpMapUv:wt&&u(v.bumpMap.channel),normalMapUv:j&&u(v.normalMap.channel),displacementMapUv:Mt&&u(v.displacementMap.channel),emissiveMapUv:It&&u(v.emissiveMap.channel),metalnessMapUv:ft&&u(v.metalnessMap.channel),roughnessMapUv:Xt&&u(v.roughnessMap.channel),anisotropyMapUv:Gt&&u(v.anisotropyMap.channel),clearcoatMapUv:O&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:F&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:st&&u(v.sheenRoughnessMap.channel),specularMapUv:at&&u(v.specularMap.channel),specularColorMapUv:pt&&u(v.specularColorMap.channel),specularIntensityMapUv:kt&&u(v.specularIntensityMap.channel),transmissionMapUv:W&&u(v.transmissionMap.channel),thicknessMapUv:lt&&u(v.thicknessMap.channel),alphaMapUv:St&&u(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(j||Pt),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(rt||St),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&j===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:X,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:rt&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:It&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Me,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)w.push(E),w.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let w=d[v.type],E;if(w){let T=xi[w];E=zp.clone(T.uniforms)}else E=v.uniforms;return E}function M(v,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new Ly(i,w,v,s),c.push(E),h.set(w,E)),E}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:b}}function Uy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ky(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function s0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function r0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,x,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=p,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,u,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(d,u,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(d,u,p,x,m,g){let _=a(d,u,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,u){e.length>1&&e.sort(d||ky),n.length>1&&n.sort(u||s0),s.length>1&&s.sort(u||s0)}function f(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function zy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new r0,i.set(n,[o])):s>=r.length?(o=new r0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Oy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ht};break;case"SpotLight":e={position:new H,direction:new H,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function By(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hy=0;function Vy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gy(i){let t=new Oy,e=By(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Yt,o=new Yt;function a(c){let h=0,f=0,d=0,u=0,p=0,x=0,m=0,g=0,_=0,M=0,y=0,S=0,b=0,v=0,w=0,E=0;c.sort(Vy);for(let A=0,R=c.length;A<R;A++){let C=c[A],P=C.color,L=C.intensity,N=C.distance,I=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ts?I=C.shadow.map.texture:I=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*L,f+=P.g*L,d+=P.b*L;else if(C.isSunLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=I;let G=k.getViewportCount();for(let X=0;X<G;X++)n.sunShadowMatrix[x+X]=k.getMatrix(X),n.sunShadowCascade[x+X]=k._cascadeData[X];x+=G,p++}n.sun[u]=D,u++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=I,n.directionalShadowMatrix[m]=C.shadow.matrix,S++}n.directional[m]=D,m++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(P).multiplyScalar(L),D.distance=N,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[_]=D;let k=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,k.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=k.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=I,v++}_++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(P).multiplyScalar(L),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=D,M++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let k=C.shadow,z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=D,g++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(L),D.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[y]=D,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.sunLength!==u||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==w)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,T.sunLength=u,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=w,n.version=Hy++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function o0(i){let t=new Gy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Wy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new o0(i),t.set(s,[a])):r>=o.length?(a=new o0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$y=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Yy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],a0=new Yt,Yo=new H,Uu=new H;function Zy(i,t,e){let n=new qi,s=new At,r=new At,o=new ae,a=new br,l=new xl,c={},h=e.maxTextureSize,f={[Ji]:rn,[rn]:Ji,[Me]:Me},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let g=this.type;this.render=function(b,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Qf&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Pi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=g!==this.type;C&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(L=>L.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,L=b.length;P<L;P++){let N=b[P],I=N.shadow;if(I===void 0){ee("WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let D=I.getFrameExtents();s.multiply(D),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,I.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=k,I.map===null||C===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Sr){if(N.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new bn(s.x,s.y,{format:ts,type:kn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),I.map.texture.name=N.name+".shadowMap",I.map.depthTexture=new Ci(s.x,s.y,Rn),I.map.depthTexture.name=N.name+".shadowMapDepth",I.map.depthTexture.format=ui,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ee,I.map.depthTexture.magFilter=Ee}else N.isPointLight?(I.map=new Ko(s.x),I.map.depthTexture=new mo(s.x,ei)):(I.map=new bn(s.x,s.y),I.map.depthTexture=new Ci(s.x,s.y,ei)),I.map.depthTexture.name=N.name+".shadowMap",I.map.depthTexture.format=ui,this.type===Cs?(I.map.depthTexture.compareFunction=k?Au:Tu,I.map.depthTexture.minFilter=Le,I.map.depthTexture.magFilter=Le):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ee,I.map.depthTexture.magFilter=Ee);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();N.isPointLight!==!0&&I.updateMatrices(N,w);let G=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:w.layers;for(let X=0;X<z;X++){let q=I.getCamera(X);if(N.isPointLight){let B=I.camera,Z=I.matrix,tt=N.distance||B.far;tt!==B.far&&(B.far=tt,B.updateProjectionMatrix()),Yo.setFromMatrixPosition(N.matrixWorld),B.position.copy(Yo),Uu.copy(B.position),Uu.add($y[X]),B.up.copy(Yy[X]),B.lookAt(Uu),B.updateMatrixWorld(),Z.makeTranslation(-Yo.x,-Yo.y,-Yo.z),a0.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I._frustum.setFromProjectionMatrix(a0,B.coordinateSystem,B.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,X),i.clear();else{X===0&&(i.setRenderTarget(I.map),i.clear());let B=I.getViewport(X);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),R.viewport(o)}n=I.getFrustum(X),y(v,w,q,N,G,this.type)}I.isPointLightShadow!==!0&&this.type===Sr&&_(I,w),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(E,T,A)};function _(b,v){let w=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new bn(s.x,s.y,{format:ts,type:kn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,w,d,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,w,u,x,null)}function M(b,v,w,E){let T=null,A=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)T=A;else if(T=w.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=T.uuid,C=v.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let L=P[C];L===void 0&&(L=T.clone(),P[C]=L,v.addEventListener("dispose",S)),T=L}if(T.visible=v.visible,T.wireframe=v.wireframe,E===Sr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:f[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=w}return T}function y(b,v,w,E,T,A){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Sr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let P=t.update(b),L=b.material;if(Array.isArray(L)){let N=P.groups;for(let I=0,D=N.length;I<D;I++){let k=N[I],z=L[k.materialIndex];if(z&&z.visible){let G=M(b,z,E,A);b.onBeforeShadow(i,b,v,w,P,G,k),i.renderBufferDirect(w,null,P,G,b,k),b.onAfterShadow(i,b,v,w,P,G,k)}}}else if(L.visible){let N=M(b,L,E,A);b.onBeforeShadow(i,b,v,w,P,N,null),i.renderBufferDirect(w,null,P,N,b,null),b.onAfterShadow(i,b,v,w,P,N,null)}}let C=b.children;for(let P=0,L=C.length;P<L;P++)y(C[P],v,w,E,T,A)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let E=c[w],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function Ky(i,t){function e(){let W=!1,lt=new ae,gt=null,St=new ae(0,0,0,0);return{setMask:function(Lt){gt!==Lt&&!W&&(i.colorMask(Lt,Lt,Lt,Lt),gt=Lt)},setLocked:function(Lt){W=Lt},setClear:function(Lt,Nt,ie,xt,ce){ce===!0&&(Lt*=xt,Nt*=xt,ie*=xt),lt.set(Lt,Nt,ie,xt),St.equals(lt)===!1&&(i.clearColor(Lt,Nt,ie,xt),St.copy(lt))},reset:function(){W=!1,gt=null,St.set(-1,0,0,0)}}}function n(){let W=!1,lt=!1,gt=null,St=null,Lt=null;return{setReversed:function(Nt){if(lt!==Nt){let ie=t.get("EXT_clip_control");Nt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),lt=Nt;let xt=Lt;Lt=null,this.setClear(xt)}},getReversed:function(){return lt},setTest:function(Nt){Nt?nt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Nt){gt!==Nt&&!W&&(i.depthMask(Nt),gt=Nt)},setFunc:function(Nt){if(lt&&(Nt=Ip[Nt]),St!==Nt){switch(Nt){case $a:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case lr:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Nt}},setLocked:function(Nt){W=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,lt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){W=!1,gt=null,St=null,Lt=null,lt=!1}}}function s(){let W=!1,lt=null,gt=null,St=null,Lt=null,Nt=null,ie=null,xt=null,ce=null;return{setTest:function(Jt){W||(Jt?nt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Jt){lt!==Jt&&!W&&(i.stencilMask(Jt),lt=Jt)},setFunc:function(Jt,Ft,he){(gt!==Jt||St!==Ft||Lt!==he)&&(i.stencilFunc(Jt,Ft,he),gt=Jt,St=Ft,Lt=he)},setOp:function(Jt,Ft,he){(Nt!==Jt||ie!==Ft||xt!==he)&&(i.stencilOp(Jt,Ft,he),Nt=Jt,ie=Ft,xt=he)},setLocked:function(Jt){W=Jt},setClear:function(Jt){ce!==Jt&&(i.clearStencil(Jt),ce=Jt)},reset:function(){W=!1,lt=null,gt=null,St=null,Lt=null,Nt=null,ie=null,xt=null,ce=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,y=null,S=null,b=null,v=null,w=new Ht(0,0,0),E=0,T=!1,A=null,R=null,C=null,P=null,L=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,D=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(k)[1]),I=D>=1):k.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),I=D>=2);let z=null,G={},X=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),B=new ae().fromArray(X),Z=new ae().fromArray(q);function tt(W,lt,gt,St){let Lt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(W,Nt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<gt;ie++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(lt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Nt}let et={};et[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(cr),j(!1),Mt(ru),nt(i.CULL_FACE),Bt(Pi);function nt(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function mt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function Et(W,lt){return W===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===lt&&d[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),d[i.DRAW_FRAMEBUFFER]=lt,d[i.READ_FRAMEBUFFER]=lt,!0):d[W]===lt?!1:(i.bindFramebuffer(W,lt),d[W]=lt,!0)}function rt(W){return W===i.FRAMEBUFFER&&(W=i.DRAW_FRAMEBUFFER),d[W]||null}function ht(W,lt){let gt=p,St=!1;if(W){gt=u.get(lt),gt===void 0&&(gt=[],u.set(lt,gt));let Lt=W.textures;if(gt.length!==Lt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,ie=Lt.length;Nt<ie;Nt++)gt[Nt]=i.COLOR_ATTACHMENT0+Nt;gt.length=Lt.length,St=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,St=!0);St&&i.drawBuffers(gt)}function _t(W){return x!==W?(i.useProgram(W),x=W,!0):!1}let vt={[Li]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};vt[np]=i.MIN,vt[ip]=i.MAX;let Wt={[sp]:i.ZERO,[rp]:i.ONE,[op]:i.SRC_COLOR,[cu]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[Uo]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[hu]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[ko]:i.ONE_MINUS_DST_ALPHA,[up]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(W,lt,gt,St,Lt,Nt,ie,xt,ce,Jt){if(W===Pi){m===!0&&(mt(i.BLEND),m=!1);return}if(m===!1&&(nt(i.BLEND),m=!0),W!==Il){if(W!==g||Jt!==T){if((_!==Li||S!==Li)&&(i.blendEquation(i.FUNC_ADD),_=Li,S=Li),Jt)switch(W){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",W);break}else switch(W){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case au:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",W);break}M=null,y=null,b=null,v=null,w.set(0,0,0),E=0,g=W,T=Jt}return}Lt=Lt||lt,Nt=Nt||gt,ie=ie||St,(lt!==_||Lt!==S)&&(i.blendEquationSeparate(vt[lt],vt[Lt]),_=lt,S=Lt),(gt!==M||St!==y||Nt!==b||ie!==v)&&(i.blendFuncSeparate(Wt[gt],Wt[St],Wt[Nt],Wt[ie]),M=gt,y=St,b=Nt,v=ie),(xt.equals(w)===!1||ce!==E)&&(i.blendColor(xt.r,xt.g,xt.b,ce),w.copy(xt),E=ce),g=W,T=!1}function wt(W,lt){W.side===Me?mt(i.CULL_FACE):nt(i.CULL_FACE);let gt=W.side===rn;lt&&(gt=!gt),j(gt),W.blending===wr&&W.transparent===!1?Bt(Pi):Bt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let St=W.stencilWrite;a.setTest(St),St&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ft(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(W){A!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),A=W)}function Mt(W){W!==Jf?(nt(i.CULL_FACE),W!==R&&(W===ru?i.cullFace(i.BACK):W===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),R=W}function It(W){W!==C&&(I&&i.lineWidth(W),C=W)}function ft(W,lt,gt){W?(nt(i.POLYGON_OFFSET_FILL),(P!==lt||L!==gt)&&(P=lt,L=gt,o.getReversed()&&(lt=-lt,gt=-gt),i.polygonOffset(lt,gt))):mt(i.POLYGON_OFFSET_FILL)}function Xt(W){W?nt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function Pt(W){W===void 0&&(W=i.TEXTURE0+N-1),z!==W&&(i.activeTexture(W),z=W)}function V(W,lt,gt){gt===void 0&&(z===null?gt=i.TEXTURE0+N-1:gt=z);let St=G[gt];St===void 0&&(St={type:void 0,texture:void 0},G[gt]=St),(St.type!==W||St.texture!==lt)&&(z!==gt&&(i.activeTexture(gt),z=gt),i.bindTexture(W,lt||et[W]),St.type=W,St.texture=lt)}function Zt(){let W=G[z];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(W){se("WebGLState:",W)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(W){se("WebGLState:",W)}}function dt(){try{i.texSubImage2D(...arguments)}catch(W){se("WebGLState:",W)}}function jt(){try{i.texSubImage3D(...arguments)}catch(W){se("WebGLState:",W)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){se("WebGLState:",W)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){se("WebGLState:",W)}}function O(){try{i.texStorage2D(...arguments)}catch(W){se("WebGLState:",W)}}function F(){try{i.texStorage3D(...arguments)}catch(W){se("WebGLState:",W)}}function K(){try{i.texImage2D(...arguments)}catch(W){se("WebGLState:",W)}}function ut(){try{i.texImage3D(...arguments)}catch(W){se("WebGLState:",W)}}function ct(W){return f[W]!==void 0?f[W]:i.getParameter(W)}function yt(W,lt){f[W]!==lt&&(i.pixelStorei(W,lt),f[W]=lt)}function bt(W){B.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),B.copy(W))}function st(W){Z.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function at(W,lt){let gt=c.get(lt);gt===void 0&&(gt=new WeakMap,c.set(lt,gt));let St=gt.get(W);St===void 0&&(St=i.getUniformBlockIndex(lt,W.name),i.uniformBlockBinding(lt,St,St),gt.set(W,St))}function pt(W,lt,gt){let Lt=c.get(lt).get(W);l[Lt]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,gt),l[Lt]=gt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,G={},d={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,y=null,S=null,b=null,v=null,w=new Ht(0,0,0),E=0,T=!1,A=null,R=null,C=null,P=null,L=null,B.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:mt,bindFramebuffer:Et,getBoundFramebuffer:rt,drawBuffers:ht,useProgram:_t,setBlending:Bt,setMaterial:wt,setFlipSided:j,setCullFace:Mt,setLineWidth:It,setPolygonOffset:ft,setScissorTest:Xt,activeTexture:Pt,bindTexture:V,unbindTexture:Zt,compressedTexImage2D:zt,compressedTexImage3D:Dt,texImage2D:K,texImage3D:ut,pixelStorei:yt,getParameter:ct,updateUBOMapping:at,uniformBlockBinding:pt,texStorage2D:O,texStorage3D:F,texSubImage2D:dt,texSubImage3D:jt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Gt,scissor:bt,viewport:st,reset:kt}}function Jy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(O=>p.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,F){return m?new OffscreenCanvas(O,F):so("canvas")}function _(O,F,K){let ut=1,ct=Gt(O);if((ct.width>K||ct.height>K)&&(ut=K/Math.max(ct.width,ct.height)),ut<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let yt=Math.floor(ut*ct.width),bt=Math.floor(ut*ct.height);d===void 0&&(d=g(yt,bt));let st=F?g(yt,bt):d;return st.width=yt,st.height=bt,st.getContext("2d").drawImage(O,0,0,yt,bt),ee("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+yt+"x"+bt+")."),st}else return"data"in O&&ee("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),O;return O}function M(O){return O.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function y(O){i.generateMipmap(O)}function S(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(O,F,K,ut,ct,yt=!1){if(O!==null){if(i[O]!==void 0)return i[O];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let bt;ut&&(bt=t.get("EXT_texture_norm16"),bt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=F;if(F===i.RED&&(K===i.FLOAT&&(st=i.R32F),K===i.HALF_FLOAT&&(st=i.R16F),K===i.UNSIGNED_BYTE&&(st=i.R8),K===i.UNSIGNED_SHORT&&bt&&(st=bt.R16_EXT),K===i.SHORT&&bt&&(st=bt.R16_SNORM_EXT)),F===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(st=i.R8UI),K===i.UNSIGNED_SHORT&&(st=i.R16UI),K===i.UNSIGNED_INT&&(st=i.R32UI),K===i.BYTE&&(st=i.R8I),K===i.SHORT&&(st=i.R16I),K===i.INT&&(st=i.R32I)),F===i.RG&&(K===i.FLOAT&&(st=i.RG32F),K===i.HALF_FLOAT&&(st=i.RG16F),K===i.UNSIGNED_BYTE&&(st=i.RG8),K===i.UNSIGNED_SHORT&&bt&&(st=bt.RG16_EXT),K===i.SHORT&&bt&&(st=bt.RG16_SNORM_EXT)),F===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(st=i.RG8UI),K===i.UNSIGNED_SHORT&&(st=i.RG16UI),K===i.UNSIGNED_INT&&(st=i.RG32UI),K===i.BYTE&&(st=i.RG8I),K===i.SHORT&&(st=i.RG16I),K===i.INT&&(st=i.RG32I)),F===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(st=i.RGB8UI),K===i.UNSIGNED_SHORT&&(st=i.RGB16UI),K===i.UNSIGNED_INT&&(st=i.RGB32UI),K===i.BYTE&&(st=i.RGB8I),K===i.SHORT&&(st=i.RGB16I),K===i.INT&&(st=i.RGB32I)),F===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),K===i.UNSIGNED_INT&&(st=i.RGBA32UI),K===i.BYTE&&(st=i.RGBA8I),K===i.SHORT&&(st=i.RGBA16I),K===i.INT&&(st=i.RGBA32I)),F===i.RGB&&(K===i.UNSIGNED_SHORT&&bt&&(st=bt.RGB16_EXT),K===i.SHORT&&bt&&(st=bt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),F===i.RGBA){let at=yt?io:ge.getTransfer(ct);K===i.FLOAT&&(st=i.RGBA32F),K===i.HALF_FLOAT&&(st=i.RGBA16F),K===i.UNSIGNED_BYTE&&(st=at===be?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&bt&&(st=bt.RGBA16_EXT),K===i.SHORT&&bt&&(st=bt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function v(O,F){let K;return O?F===null||F===ei||F===Is?K=i.DEPTH24_STENCIL8:F===Rn?K=i.DEPTH32F_STENCIL8:F===Er&&(K=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===ei||F===Is?K=i.DEPTH_COMPONENT24:F===Rn?K=i.DEPTH_COMPONENT32F:F===Er&&(K=i.DEPTH_COMPONENT16),K}function w(O,F){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ee&&O.minFilter!==Le?Math.log2(Math.max(F.width,F.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?F.mipmaps.length:1}function E(O){let F=new WeakRef(O);n.get(O).__ref=F,p.add(F),x.register(O,F,F)}function T(O){let F=n.get(O).__ref;F!==void 0&&(p.delete(F),x.unregister(F))}function A(O){C(O.target)}function R(O){P(O.target)}function C(O){O.removeEventListener("dispose",A),T(O),N(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&f.delete(O)}function P(O){O.removeEventListener("dispose",R),T(O),D(O)}function L(){for(let O of p){let F=O.deref();F!==void 0&&(F.isRenderTarget===!0?P(F):C(F))}p.clear(),f.clear()}function N(O){let F=n.get(O);if(F.__webglInit===void 0)return;let K=O.source,ut=u.get(K);if(ut){let ct=ut[F.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&I(O),Object.keys(ut).length===0&&u.delete(K)}n.remove(O)}function I(O){let F=n.get(O);i.deleteTexture(F.__webglTexture);let K=O.source,ut=u.get(K);delete ut[F.__cacheKey],o.memory.textures--}function D(O){let F=n.get(O);F.__depthDisposeCallback&&F.__depthDisposeCallback();let K=O.depthTexture;if(K&&K.renderTarget===O&&C(K),O.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(F.__webglFramebuffer[ct]))for(let yt=0;yt<F.__webglFramebuffer[ct].length;yt++)i.deleteFramebuffer(F.__webglFramebuffer[ct][yt]);else i.deleteFramebuffer(F.__webglFramebuffer[ct]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[ct])}else{if(Array.isArray(F.__webglFramebuffer))for(let ct=0;ct<F.__webglFramebuffer.length;ct++)i.deleteFramebuffer(F.__webglFramebuffer[ct]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let ct=0;ct<F.__webglColorRenderbuffer.length;ct++)F.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[ct]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let ut=O.textures;for(let ct=0,yt=ut.length;ct<yt;ct++){let bt=n.get(ut[ct]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(ut[ct])}n.remove(O)}let k=0;function z(){k=0}function G(){return k}function X(O){k=O}function q(){let O=k;return O>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,O}function B(O){let F=[];return F.push(O.wrapS),F.push(O.wrapT),F.push(O.wrapR||0),F.push(O.magFilter),F.push(O.minFilter),F.push(O.anisotropy),F.push(O.internalFormat),F.push(O.format),F.push(O.type),F.push(O.generateMipmaps),F.push(O.mipmapsAutoUpdate),F.push(O.premultiplyAlpha),F.push(O.flipY),F.push(O.unpackAlignment),F.push(O.colorSpace),F.join()}function Z(O,F){let K=n.get(O);if(O.isVideoTexture&&jt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&K.__version!==O.version){let ut=O.image;if(ut===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(K,O,F);return}}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+F)}function tt(O,F){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){Bt(K,O,F);return}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+F)}function et(O,F){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){Bt(K,O,F);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+F)}function nt(O,F){let K=n.get(O);if(O.version>0&&K.__version!==O.version){wt(K,O,F);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+F)}let mt={[Wi]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},Et={[Ee]:i.NEAREST,[Ll]:i.NEAREST_MIPMAP_NEAREST,[vu]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[vp]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},rt={[Mp]:i.NEVER,[Ru]:i.ALWAYS,[Sp]:i.LESS,[Tu]:i.LEQUAL,[wp]:i.EQUAL,[Au]:i.GEQUAL,[Ep]:i.GREATER,[Tp]:i.NOTEQUAL};function ht(O,F){let K=F.magFilter,ut=F.minFilter;if(F.type===Rn&&F.format!==ui&&F.format!==mi&&t.has("OES_texture_float_linear")===!1&&((K!==Ee||ut!==Ee&&ut!==Ll)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ee,ut=ut!==Ee&&ut!==Le&&F.mipmaps.length>0?Ll:Ee),i.texParameteri(O,i.TEXTURE_WRAP_S,mt[F.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,mt[F.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,mt[F.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Et[K]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Et[ut]),F.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,rt[F.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===Ee||F.minFilter!==vu&&F.minFilter!==An||F.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function _t(O,F){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,F.addEventListener("dispose",A),E(F));let ut=F.source,ct=u.get(ut);ct===void 0&&(ct={},u.set(ut,ct));let yt=B(F);if(yt!==O.__cacheKey){ct[yt]===void 0&&(ct[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ct[yt].usedTimes++;let bt=ct[O.__cacheKey];bt!==void 0&&(ct[O.__cacheKey].usedTimes--,bt.usedTimes===0&&I(F)),O.__cacheKey=yt,O.__webglTexture=ct[yt].texture}return K}function vt(O,F,K){return Math.floor(Math.floor(O/K)/F)}function Wt(O,F,K,ut){let yt=O.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,K,ut,F.data);else{yt.sort((kt,W)=>kt.start-W.start);let bt=0;for(let kt=1;kt<yt.length;kt++){let W=yt[bt],lt=yt[kt],gt=W.start+W.count,St=vt(lt.start,F.width,4),Lt=vt(W.start,F.width,4);lt.start<=gt+1&&St===Lt&&vt(lt.start+lt.count-1,F.width,4)===St?W.count=Math.max(W.count,lt.start+lt.count-W.start):(++bt,yt[bt]=lt)}yt.length=bt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let kt=0,W=yt.length;kt<W;kt++){let lt=yt[kt],gt=Math.floor(lt.start/4),St=Math.ceil(lt.count/4),Lt=gt%F.width,Nt=Math.floor(gt/F.width),ie=St,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Nt,ie,xt,K,ut,F.data)}O.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Bt(O,F,K){let ut=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(ut=i.TEXTURE_3D);let ct=_t(O,F),yt=F.source;e.bindTexture(ut,O.__webglTexture,i.TEXTURE0+K);let bt=n.get(yt);if(yt.version!==bt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let xt=ge.getPrimaries(ge.workingColorSpace),ce=F.colorSpace===Cn?null:ge.getPrimaries(F.colorSpace),Jt=F.colorSpace===Cn||xt===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment);let at=_(F.image,!1,s.maxTextureSize);at=Tt(F,at);let pt=r.convert(F.format,F.colorSpace),kt=r.convert(F.type),W=b(F.internalFormat,pt,kt,F.normalized,F.colorSpace,F.isVideoTexture);ht(ut,F);let lt,gt=F.mipmaps,St=F.isVideoTexture!==!0,Lt=bt.__version===void 0||ct===!0,Nt=yt.dataReady,ie=w(F,at);if(F.isDepthTexture)W=v(F.format===mi,F.type),Lt&&(St?e.texStorage2D(i.TEXTURE_2D,1,W,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,W,at.width,at.height,0,pt,kt,null));else if(F.isDataTexture)if(gt.length>0){St&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,W,gt[0].width,gt[0].height);for(let xt=0,ce=gt.length;xt<ce;xt++)lt=gt[xt],St?Nt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,lt.width,lt.height,pt,kt,lt.data):e.texImage2D(i.TEXTURE_2D,xt,W,lt.width,lt.height,0,pt,kt,lt.data);F.generateMipmaps=!1}else St?(Lt&&e.texStorage2D(i.TEXTURE_2D,ie,W,at.width,at.height),Nt&&Wt(F,at,pt,kt)):e.texImage2D(i.TEXTURE_2D,0,W,at.width,at.height,0,pt,kt,at.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){St&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,W,gt[0].width,gt[0].height,at.depth);for(let xt=0,ce=gt.length;xt<ce;xt++)if(lt=gt[xt],F.format!==je)if(pt!==null)if(St){if(Nt)if(F.layerUpdates.size>0){let Jt=Nu(lt.width,lt.height,F.format,F.type);for(let Ft of F.layerUpdates){let he=lt.data.subarray(Ft*Jt/lt.data.BYTES_PER_ELEMENT,(Ft+1)*Jt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Ft,lt.width,lt.height,1,pt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,lt.width,lt.height,at.depth,pt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,W,lt.width,lt.height,at.depth,0,lt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,lt.width,lt.height,at.depth,pt,kt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,W,lt.width,lt.height,at.depth,0,pt,kt,lt.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{St&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,W,gt[0].width,gt[0].height);for(let xt=0,ce=gt.length;xt<ce;xt++)lt=gt[xt],F.format!==je?pt!==null?St?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,lt.width,lt.height,pt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,W,lt.width,lt.height,0,lt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Nt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,lt.width,lt.height,pt,kt,lt.data):e.texImage2D(i.TEXTURE_2D,xt,W,lt.width,lt.height,0,pt,kt,lt.data)}else if(F.isDataArrayTexture)if(St){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,W,at.width,at.height,at.depth),Nt)if(F.layerUpdates.size>0){let xt=Nu(at.width,at.height,F.format,F.type);for(let ce of F.layerUpdates){let Jt=at.data.subarray(ce*xt/at.data.BYTES_PER_ELEMENT,(ce+1)*xt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,at.width,at.height,1,pt,kt,Jt)}F.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,pt,kt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,W,at.width,at.height,at.depth,0,pt,kt,at.data);else if(F.isData3DTexture)St?(Lt&&e.texStorage3D(i.TEXTURE_3D,ie,W,at.width,at.height,at.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,pt,kt,at.data)):e.texImage3D(i.TEXTURE_3D,0,W,at.width,at.height,at.depth,0,pt,kt,at.data);else if(F.isFramebufferTexture){if(Lt)if(St)e.texStorage2D(i.TEXTURE_2D,ie,W,at.width,at.height);else{let xt=at.width,ce=at.height;for(let Jt=0;Jt<ie;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,W,xt,ce,0,pt,kt,null),xt>>=1,ce>>=1}}else if(F.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==xt){xt.appendChild(at),f.add(F),xt.onpaint=he=>{let We=he.changedElements;for(let qn of f)We.includes(qn.image)&&(qn.needsUpdate=!0)},xt.requestPaint();return}let ce;try{ce=xt.getElementImageDefaultSize(at)}catch(he){if(he.name!=="InvalidStateError")throw he;xt.requestPaint();return}let Jt=Math.ceil(ce.width),Ft=Math.ceil(ce.height);if(Jt===0||Ft===0)return;(Lt||O.__width!==Jt||O.__height!==Ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Ft,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=Jt,O.__height=Ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Jt,height:Ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(St&&Lt){let xt=Gt(gt[0]);e.texStorage2D(i.TEXTURE_2D,ie,W,xt.width,xt.height)}for(let xt=0,ce=gt.length;xt<ce;xt++)lt=gt[xt],St?Nt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,pt,kt,lt):e.texImage2D(i.TEXTURE_2D,xt,W,pt,kt,lt);F.generateMipmaps=!1}else if(St){if(Lt){let xt=Gt(at);e.texStorage2D(i.TEXTURE_2D,ie,W,xt.width,xt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,kt,at)}else e.texImage2D(i.TEXTURE_2D,0,W,pt,kt,at);M(F)&&F.mipmapsAutoUpdate===!0&&y(ut),bt.__version=yt.version,F.onUpdate&&F.onUpdate(F)}O.__version=F.version}function wt(O,F,K){if(F.image.length!==6)return;let ut=_t(O,F),ct=F.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+K);let yt=n.get(ct);if(ct.version!==yt.__version||ut===!0){e.activeTexture(i.TEXTURE0+K);let bt=ge.getPrimaries(ge.workingColorSpace),st=F.colorSpace===Cn?null:ge.getPrimaries(F.colorSpace),at=F.colorSpace===Cn||bt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let pt=F.isCompressedTexture||F.image[0].isCompressedTexture,kt=F.image[0]&&F.image[0].isDataTexture,W=[];for(let Ft=0;Ft<6;Ft++)!pt&&!kt?W[Ft]=_(F.image[Ft],!0,s.maxCubemapSize):W[Ft]=kt?F.image[Ft].image:F.image[Ft],W[Ft]=Tt(F,W[Ft]);let lt=W[0],gt=r.convert(F.format,F.colorSpace),St=r.convert(F.type),Lt=b(F.internalFormat,gt,St,F.normalized,F.colorSpace),Nt=F.isVideoTexture!==!0,ie=yt.__version===void 0||ut===!0,xt=ct.dataReady,ce=w(F,lt);ht(i.TEXTURE_CUBE_MAP,F);let Jt;if(F.isDepthTexture){if(Lt=v(F.format===mi,F.type),ie)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,lt.width,lt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Lt,lt.width,lt.height,0,gt,St,null)}else if(pt){Nt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Lt,lt.width,lt.height);for(let Ft=0;Ft<6;Ft++){Jt=W[Ft].mipmaps;for(let he=0;he<Jt.length;he++){let We=Jt[he];F.format!==je?gt!==null?Nt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,0,0,We.width,We.height,gt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,Lt,We.width,We.height,0,We.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,0,0,We.width,We.height,gt,St,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,Lt,We.width,We.height,0,gt,St,We.data)}}}else{if(Jt=F.mipmaps,Nt&&ie){Jt.length>0&&ce++;let Ft=Gt(W[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Lt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(kt){Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,W[Ft].width,W[Ft].height,gt,St,W[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Lt,W[Ft].width,W[Ft].height,0,gt,St,W[Ft].data);for(let he=0;he<Jt.length;he++){let qn=Jt[he].image[Ft].image;Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,0,0,qn.width,qn.height,gt,St,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,Lt,qn.width,qn.height,0,gt,St,qn.data)}}else{Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,gt,St,W[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Lt,gt,St,W[Ft]);for(let he=0;he<Jt.length;he++){let We=Jt[he];Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,0,0,gt,St,We.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,Lt,gt,St,We.image[Ft])}}}M(F)&&F.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),yt.__version=ct.version,F.onUpdate&&F.onUpdate(F)}O.__version=F.version}function j(O,F,K,ut,ct,yt){let bt=r.convert(K.format,K.colorSpace),st=r.convert(K.type),at=b(K.internalFormat,bt,st,K.normalized,K.colorSpace),pt=n.get(F),kt=n.get(K);if(kt.__renderTarget=F,!pt.__hasExternalTextures){let W=Math.max(1,F.width>>yt),lt=Math.max(1,F.height>>yt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,yt,at,W,lt,F.depth,0,bt,st,null):e.texImage2D(ct,yt,at,W,lt,0,bt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),dt(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ct,kt.__webglTexture,0,Dt(F)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ct,kt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(O,F,K){if(i.bindRenderbuffer(i.RENDERBUFFER,O),F.depthBuffer){let ut=F.depthTexture,ct=ut&&ut.isDepthTexture?ut.type:null,yt=v(F.stencilBuffer,ct),bt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(F),yt,F.width,F.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(F),yt,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,yt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,O)}else{let ut=F.textures;for(let ct=0;ct<ut.length;ct++){let yt=ut[ct],bt=r.convert(yt.format,yt.colorSpace),st=r.convert(yt.type),at=b(yt.internalFormat,bt,st,yt.normalized,yt.colorSpace);dt(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(F),at,F.width,F.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(F),at,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,at,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(O,F,K){let ut=F.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(F.depthTexture);ct.__renderTarget=F;let yt=ut?F.depthTexture.image[0]:F.depthTexture.image;(!ct.__webglTexture||yt.width!==F.width||yt.height!==F.height)&&(yt.width=F.width,yt.height=F.height,F.depthTexture.needsUpdate=!0),ut?nt(F.depthTexture,0):Z(F.depthTexture,0);let bt=ct.__webglTexture,st=Dt(F),at=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,pt=F.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(F.depthTexture.format===ui)dt(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,at,bt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,pt,at,bt,0);else if(F.depthTexture.format===mi)dt(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,at,bt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,pt,at,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(O){let F=n.get(O),K=O.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==O.depthTexture){let ut=O.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),ut){let ct=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,ut.removeEventListener("dispose",ct)};ut.addEventListener("dispose",ct),F.__depthDisposeCallback=ct}F.__boundDepthTexture=ut}if(O.depthTexture&&!F.__autoAllocateDepthBuffer)if(K)for(let ut=0;ut<6;ut++)It(F.__webglFramebuffer[ut],O,ut);else O.texture.mipmaps.length>0?It(F.__webglFramebuffer[0],O,0):It(F.__webglFramebuffer,O,0);else if(K){F.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[ut]),F.__webglDepthbuffer[ut]===void 0)F.__webglDepthbuffer[ut]=i.createRenderbuffer(),Mt(F.__webglDepthbuffer[ut],O,!1);else{let ct=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=F.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,yt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),Mt(F.__webglDepthbuffer,O,!1);else{let ct=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(O,F,K){let ut=n.get(O);F!==void 0&&j(ut.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ft(O)}function Pt(O){let F=O.texture,K=n.get(O),ut=n.get(F);O.addEventListener("dispose",R),E(O);let ct=O.textures,yt=O.isWebGLCubeRenderTarget===!0,bt=ct.length>1;if(bt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=F.version,o.memory.textures++),yt){K.__webglFramebuffer=[];for(let st=0;st<6;st++)if(F.mipmaps.length>0){K.__webglFramebuffer[st]=[];for(let at=0;at<F.mipmaps.length;at++)K.__webglFramebuffer[st][at]=i.createFramebuffer()}else K.__webglFramebuffer[st]=i.createFramebuffer()}else{if(F.mipmaps.length>0){K.__webglFramebuffer=[];for(let st=0;st<F.mipmaps.length;st++)K.__webglFramebuffer[st]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(bt)for(let st=0,at=ct.length;st<at;st++){let pt=n.get(ct[st]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&dt(O)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let st=0;st<ct.length;st++){let at=ct[st];K.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[st]);let pt=r.convert(at.format,at.colorSpace),kt=r.convert(at.type),W=b(at.internalFormat,pt,kt,at.normalized,at.colorSpace,O.isXRRenderTarget===!0),lt=Dt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,W,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,K.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(K.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),ht(i.TEXTURE_CUBE_MAP,F);for(let st=0;st<6;st++)if(F.mipmaps.length>0)for(let at=0;at<F.mipmaps.length;at++)j(K.__webglFramebuffer[st][at],O,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else j(K.__webglFramebuffer[st],O,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);M(F)?y(i.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let st=0,at=ct.length;st<at;st++){let pt=ct[st],kt=n.get(pt),W=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(W=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,kt.__webglTexture),ht(W,pt),j(K.__webglFramebuffer,O,pt,i.COLOR_ATTACHMENT0+st,W,0),M(pt)&&y(W)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(st=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,ut.__webglTexture),ht(st,F),F.mipmaps.length>0)for(let at=0;at<F.mipmaps.length;at++)j(K.__webglFramebuffer[at],O,F,i.COLOR_ATTACHMENT0,st,at);else j(K.__webglFramebuffer,O,F,i.COLOR_ATTACHMENT0,st,0);M(F)?y(st):F.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&ft(O)}function V(O){let F=O.textures;for(let K=0,ut=F.length;K<ut;K++){let ct=F[K];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let yt=S(O),bt=n.get(ct).__webglTexture;e.bindTexture(yt,bt),y(yt),e.unbindTexture()}}}let Zt=[];function zt(O){if(O.samples>0){if(dt(O)===!1){let F=O.textures,K=O.width,ut=O.height,ct=i.COLOR_BUFFER_BIT,yt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(O),st=F.length>1;if(st)for(let pt=0;pt<F.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let pt=0;pt<F.length;pt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);let kt=n.get(F[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,K,ut,0,0,K,ut,ct,i.NEAREST),l===!0&&(Zt.length=0,Zt.push(i.COLOR_ATTACHMENT0+pt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Zt.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let pt=0;pt<F.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);let kt=n.get(F[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let F=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function Dt(O){return Math.min(s.maxSamples,O.samples)}function dt(O){let F=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function jt(O){let F=o.render.frame;h.get(O)!==F&&(h.set(O,F),O.update())}function Tt(O,F){let K=O.colorSpace,ut=O.format,ct=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==no&&K!==Cn&&(ge.getTransfer(K)===be?(ut!==je||ct!==Be)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",K)),F}function Gt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=z,this.getTextureUnits=G,this.setTextureUnits=X,this.setTexture2D=Z,this.setTexture2DArray=tt,this.setTexture3D=et,this.setTextureCube=nt,this.rebindTextures=Xt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=j,this.useMultisampledRTT=dt,this.dispose=L}function jy(i,t){function e(n,s=Cn){let r,o=ge.getTransfer(s);if(n===Be)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===yu)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===wu)return i.RGB;if(n===je)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Qi)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Ho||n===Vo||n===Go||n===Wo)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===Hl||n===Vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Wl||n===Xl||n===ql||n===$l||n===Xo||n===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Wl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return r.COMPRESSED_R11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xo)return r.COMPRESSED_RG11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===Kl||n===Jl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cc||n===hc||n===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===fc||n===qo||n===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:Qy,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Wu,g={},_=e.getContextAttributes(),M=null,y=null,S=[],b=[],v=new At,w=null,E=null,T=new yn;T.viewport=new ae;let A=new yn;A.viewport=new ae;let R=[T,A],C=new Cl,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=S[B];return Z===void 0&&(Z=new fr,S[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=S[B];return Z===void 0&&(Z=new fr,S[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=S[B];return Z===void 0&&(Z=new fr,S[B]=Z),Z.getHandSpace()};function N(B){let Z=b.indexOf(B.inputSource);if(Z===-1)return;let tt=S[Z];tt!==void 0&&(tt.update(B.inputSource,B.frame,c||o),tt.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",D);for(let B=0;B<S.length;B++){let Z=b[B];Z!==null&&(b[B]=null,S[B].disconnect(Z))}P=null,L=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(M),u=null,d=null,f=null,s=null,y=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),E!==null){let B=E.camera;B.fov=E.fov,B.zoom=E.zoom,B.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",I),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,et=null,nt=null;_.depth&&(nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?mi:ui,et=_.stencil?Is:ei);let mt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new bn(d.textureWidth,d.textureHeight,{format:je,type:Be,depthTexture:new Ci(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new bn(u.framebufferWidth,u.framebufferHeight,{format:je,type:Be,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(B){for(let Z=0;Z<B.removed.length;Z++){let tt=B.removed[Z],et=b.indexOf(tt);et>=0&&(b[et]=null,S[et].disconnect(tt))}for(let Z=0;Z<B.added.length;Z++){let tt=B.added[Z],et=b.indexOf(tt);if(et===-1){for(let mt=0;mt<S.length;mt++)if(mt>=b.length){b.push(tt),et=mt;break}else if(b[mt]===null){b[mt]=tt,et=mt;break}if(et===-1)break}let nt=S[et];nt&&nt.connect(tt)}}function k(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Z=B.near,tt=B.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),C.near=A.near=T.near=Z,C.far=A.far=T.far=tt,(P!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,L=C.far),C.layers.mask=B.layers.mask|6,T.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let et=B.parent,nt=C.cameras;k(C,et);for(let mt=0;mt<nt.length;mt++)k(nt[mt],et);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&B.isPerspectiveCamera&&(E={camera:B,fov:B.fov,zoom:B.zoom}),z(B,C,et)};function z(B,Z,tt){tt===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(tt.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=el*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(B){return g[B]};let G=null;function X(B,Z){if(h=Z.getViewerPose(c||o),p=Z,h!==null){let tt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let et=!1;tt.length!==C.cameras.length&&(C.cameras.length=0,et=!0);for(let rt=0;rt<tt.length;rt++){let ht=tt[rt],_t=null;if(u!==null)_t=u.getViewport(ht);else{let Wt=f.getViewSubImage(d,ht);_t=Wt.viewport,rt===0&&(t.setRenderTargetTextures(y,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(y))}let vt=R[rt];vt===void 0&&(vt=new yn,vt.layers.enable(rt),vt.viewport=new ae,R[rt]=vt),vt.matrix.fromArray(ht.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(ht.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(_t.x,_t.y,_t.width,_t.height),rt===0&&(C.matrix.copy(vt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),et===!0&&C.cameras.push(vt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let rt=f.getDepthInformation(tt[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,s.renderState)}if(nt&&nt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let rt=0;rt<tt.length;rt++){let ht=tt[rt].camera;if(ht){let _t=g[ht];_t||(_t=new go,g[ht]=_t);let vt=f.getCameraImage(ht);_t.sourceTexture=vt}}}}for(let tt=0;tt<S.length;tt++){let et=b[tt],nt=S[tt];et!==null&&nt!==void 0&&nt.update(et,Z,c||o)}G&&G(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let q=new l0;q.setAnimationLoop(X),this.setAnimationLoop=function(B){G=B},this.dispose=function(){}}},eb=new Yt,v0=new oe;v0.set(-1,0,0,0,1,0,0,0,1);function nb(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Pu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(v0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ib(i,t,e,n){let s={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,v=y.length;b<v;b++){let w=y[b];if(Array.isArray(w))for(let E=0,T=w.length;E<T;E++)h(w[E],b,E,S);else h(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,S){if(d(_,M,y,S)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let E=0;E<v.length;E++){let T=v[E],A=x(T,!0);f(T,_.__data,w),w+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,S){let b=_.value,v=M+"_"+y;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let w=S[v],E=!1;for(let T=0;T<b.length;T++)u(b[T],w,T)===!0&&(E=!0);return E}return u(b,S,v)}function u(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let S=M[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,S=16;for(let v=0,w=M.length;v<w;v++){let E=Array.isArray(M[v])?M[v]:[M[v]];for(let T=0,A=E.length;T<A;T++){let R=E[T],C=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(M[v])||Array.isArray(R.value),L=y;for(let I=0,D=C.length;I<D;I++){let k=C[I],z=x(k,P),G=y%S,X=G%z.boundary,q=G+X;y+=X,q!==0&&S-q<z.storage&&(y+=S-q),I===0&&(L=y),y+=z.storage}let N=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new N((y-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let b=y%S;return b>0&&(y+=S-b),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function rb(){return gi===null&&(gi=new fn(sb,16,16,ts,kn),gi.name="DFG_LUT",gi.minFilter=Le,gi.magFilter=Le,gi.wrapS=un,gi.wrapT=un,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Mc=class{constructor(t={}){let{canvas:e=Ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Be}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=u,m=new Set([zl,kl,Ul]),g=new Set([Be,ei,Er,Is,Nl,Fl]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,v=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,R=null,C=null,P=null,L=null;this._outputColorSpace=_n;let N=0,I=0,D=null,k=-1,z=null,G=new ae,X=new ae,q=null,B=new Ht(0),Z=0,tt=e.width,et=e.height,nt=1,mt=null,Et=null,rt=new ae(0,0,tt,et),ht=new ae(0,0,tt,et),_t=!1,vt=new qi,Wt=new al,Bt=!1,wt=!1,j=new Yt,Mt=new H,It=new ae,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function Pt(){return D===null?nt:1}let V=n;function Zt(U,$){return e.getContext(U,$)}let zt,Dt,dt,jt,Tt,Gt,O,F,K,ut,ct,yt,bt,st,at,pt,kt,W,lt,gt,St,Lt,Nt;try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),V===null){let $="webgl2";if(V=Zt($,U),V===null)throw Zt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(U){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),se("WebGLRenderer: "+U.message),U}function ie(){zt=new g_(V),zt.init(),St=new jy(V,zt),Dt=new r_(V,zt,t,St),dt=new Ky(V,zt),Dt.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),C=V.createFramebuffer(),P=V.createFramebuffer(),L=V.createFramebuffer(),jt=new __(V),Tt=new Uy,Gt=new Jy(V,zt,dt,Tt,Dt,St,jt),O=new m_(T),F=new vx(V),Lt=new i_(V,F),K=new x_(V,F,jt,Lt),ut=new b_(V,K,F,Lt,jt),W=new y_(V,Dt,Gt),at=new o_(Tt),ct=new Fy(T,O,zt,Dt,Lt,at),yt=new nb(T,Tt),bt=new zy,st=new Wy(zt),kt=new n_(T,O,dt,ut,p,l),pt=new Zy(T,ut,Dt),Nt=new ib(V,jt,Dt,dt),lt=new s_(V,zt,jt),gt=new v_(V,zt,jt),jt.programs=ct.programs,T.capabilities=Dt,T.extensions=zt,T.properties=Tt,T.renderLists=bt,T.shadowMap=pt,T.state=dt,T.info=jt}x!==Be&&(E=new S_(x,e.width,e.height,a,s,r));let xt=new Xu(T,V);this.xr=xt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let U=zt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=zt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(U){U===void 0||U===nt||(nt=U,this.setSize(tt,et,!1))},this.getSize=function(U){return U.set(tt,et)},this.setSize=function(U,$,it=!0){if(xt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=U,et=$,e.width=Math.floor(U*nt),e.height=Math.floor($*nt),it===!0&&(e.style.width=U+"px",e.style.height=$+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,U,$)},this.getDrawingBufferSize=function(U){return U.set(tt*nt,et*nt).floor()},this.setDrawingBufferSize=function(U,$,it){tt=U,et=$,nt=it,e.width=Math.floor(U*it),e.height=Math.floor($*it),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,U,$)},this.setEffects=function(U){if(x===Be){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let $=0;$<U.length;$++)if(U[$].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(G)},this.getViewport=function(U){return U.copy(rt)},this.setViewport=function(U,$,it,J){U.isVector4?rt.set(U.x,U.y,U.z,U.w):rt.set(U,$,it,J),dt.viewport(G.copy(rt).multiplyScalar(Pt()).round())},this.getScissor=function(U){return U.copy(ht)},this.setScissor=function(U,$,it,J){U.isVector4?ht.set(U.x,U.y,U.z,U.w):ht.set(U,$,it,J),dt.scissor(X.copy(ht).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(U){dt.setScissorTest(_t=U)},this.setOpaqueSort=function(U){mt=U},this.setTransparentSort=function(U){Et=U},this.getClearColor=function(U){return U.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(U=!0,$=!0,it=!0){let J=0;if(U){let Q=!1;if(D!==null){let Rt=D.texture.format;Q=m.has(Rt)}if(Q){let Rt=D.texture.type,qt=g.has(Rt),Ct=kt.getClearColor(),Ot=kt.getClearAlpha(),te=Ct.r,re=Ct.g,me=Ct.b;qt?(_[0]=te,_[1]=re,_[2]=me,_[3]=Ot,V.clearBufferuiv(V.COLOR,0,_)):(M[0]=te,M[1]=re,M[2]=me,M[3]=Ot,V.clearBufferiv(V.COLOR,0,M))}else J|=V.COLOR_BUFFER_BIT}$&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),R=U},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),E!==null&&E.dispose(),kt.dispose(),bt.dispose(),st.dispose(),Gt.dispose(),Tt.dispose(),O.dispose(),ut.dispose(),K.dispose(),Lt.dispose(),Nt.dispose(),ct.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Zd),xt.removeEventListener("sessionend",Kd),ps.stop()};function ce(U){U.preventDefault(),ro("WebGLRenderer: Context Lost."),A=!0}function Jt(){ro("WebGLRenderer: Context Restored."),A=!1;let U=jt.autoReset,$=pt.enabled,it=pt.autoUpdate,J=pt.needsUpdate,Q=pt.type;ie(),jt.autoReset=U,pt.enabled=$,pt.autoUpdate=it,pt.needsUpdate=J,pt.type=Q}function Ft(U){se("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function he(U){let $=U.target;$.removeEventListener("dispose",he),We($)}function We(U){qn(U),Tt.remove(U)}function qn(U){let $=Tt.get(U).programs;$!==void 0&&($.forEach(function(it){ct.releaseProgram(it)}),(U.isShaderMaterial||U.isNodeMaterial)&&ct.releaseShaderCache(U))}this.renderBufferDirect=function(U,$,it,J,Q,Rt){$===null&&($=ft);let qt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ct=sg(U,$,it,J,Q);dt.setMaterial(J,qt);let Ot=it.index,te=1;if(J.wireframe===!0){if(Ot=K.getWireframeAttribute(it),Ot===void 0)return;te=2}let re=it.drawRange,me=it.attributes.position,Kt=re.start*te,fe=(re.start+re.count)*te;Rt!==null&&(Kt=Math.max(Kt,Rt.start*te),fe=Math.min(fe,(Rt.start+Rt.count)*te)),Ot!==null?(Kt=Math.max(Kt,0),fe=Math.min(fe,Ot.count)):me!=null&&(Kt=Math.max(Kt,0),fe=Math.min(fe,me.count));let Oe=fe-Kt;if(Oe<0||Oe===1/0)return;Lt.setup(Q,J,Ct,it,Ot);let Ae,Te=lt;if(Ot!==null&&(Ae=F.get(Ot),Te=gt,Te.setIndex(Ae)),Q.isMesh)J.wireframe===!0?(dt.setLineWidth(J.wireframeLinewidth*Pt()),Te.setMode(V.LINES)):Te.setMode(V.TRIANGLES);else if(Q.isLine){let an=J.linewidth;an===void 0&&(an=1),dt.setLineWidth(an*Pt()),Q.isLineSegments?Te.setMode(V.LINES):Q.isLineLoop?Te.setMode(V.LINE_LOOP):Te.setMode(V.LINE_STRIP)}else Q.isPoints?Te.setMode(V.POINTS):Q.isSprite&&Te.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Te.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let an=Q._multiDrawStarts,$t=Q._multiDrawCounts,xn=Q._multiDrawCount,ye=Ot?F.get(Ot).bytesPerElement:1,ms=Tt.get(J).currentProgram.getUniforms();for(let ln=0;ln<xn;ln++)ms.setValue(V,"_gl_DrawID",ln),Te.render(an[ln]/ye,$t[ln])}else if(Q.isInstancedMesh)Te.renderInstances(Kt,Oe,Q.count);else if(it.isInstancedBufferGeometry){let an=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,$t=Math.min(it.instanceCount,an);Te.renderInstances(Kt,Oe,$t)}else Te.render(Kt,Oe)};function Yd(U,$,it,J){R!==null&&U.isNodeMaterial&&R.setObject(J,U),Bt===!0&&at.setState(U,it,!1),U.transparent===!0&&U.side===Me&&U.forceSinglePass===!1?(U.side=rn,U.needsUpdate=!0,Vr(U,$,J),U.side=Ji,U.needsUpdate=!0,Vr(U,$,J),U.side=Me):Vr(U,$,J)}this.compile=function(U,$,it=null){it===null&&(it=U),R!==null&&R.renderStart(U,$,it),b=st.get(it),b.init($),w.push(b),it.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),U!==it&&U.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),wt=this.localClippingEnabled,Bt=at.init(this.clippingPlanes,wt),Bt===!0&&at.setGlobalState(this.clippingPlanes,$),R!==null&&pt.render(b.state.shadowsArray,it,$);let J=new Set;return U.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Rt=Q.material;if(Rt)if(Array.isArray(Rt))for(let qt=0;qt<Rt.length;qt++){let Ct=Rt[qt];Yd(Ct,it,$,Q),J.add(Ct)}else Yd(Rt,it,$,Q),J.add(Rt)}),b=w.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(U,$,it=null){let J=this.compile(U,$,it);return new Promise(Q=>{function Rt(){if(J.forEach(function(qt){let Ot=Tt.get(qt).currentProgram;(Ot===void 0||Ot.isReady())&&J.delete(qt)}),J.size===0){Q(U);return}setTimeout(Rt,10)}zt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let gh=null;function ng(U){gh&&gh(U)}function Zd(){ps.stop()}function Kd(){ps.start()}let ps=new l0;ps.setAnimationLoop(ng),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(U){gh=U,xt.setAnimationLoop(U),U===null?ps.stop():ps.start()},xt.addEventListener("sessionstart",Zd),xt.addEventListener("sessionend",Kd),this.render=function(U,$){if($!==void 0&&$.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(U,$);let it=xt.enabled===!0&&xt.isPresenting===!0,J=E!==null&&(D===null||it)&&E.begin(T,D);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera($),$=xt.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,$,D),b=st.get(U,w.length),b.init($),b.state.textureUnits=Gt.getTextureUnits(),w.push(b),j.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Wt.setFromArrayCamera($):vt.setFromProjectionMatrix(j,Bn,$.reversedDepth),wt=this.localClippingEnabled,Bt=at.init(this.clippingPlanes,wt),S=bt.get(U,v.length),S.init(),v.push(S),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let qt=T.xr.getDepthSensingMesh();qt!==null&&xh(qt,$,-1/0,T.sortObjects)}xh(U,$,0,T.sortObjects),S.finish(),R!==null&&R.updateLights(b.state.lightsArray),T.sortObjects===!0&&S.sort(mt,Et),Xt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Xt&&kt.addToRenderList(S,U),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&at.beginShadows();let Q=b.state.shadowsArray;if(pt.render(Q,U,$),Bt===!0&&at.endShadows(),(J&&E.hasRenderPass())===!1){let qt=S.opaque,Ct=S.transmissive;if(b.setupLights(),$.isArrayCamera){let Ot=$.cameras;if(Ct.length>0)for(let te=0,re=Ot.length;te<re;te++){let me=Ot[te];jd(qt,Ct,U,me)}Xt&&kt.render(U);for(let te=0,re=Ot.length;te<re;te++){let me=Ot[te];Jd(S,U,me,me.viewport)}}else Ct.length>0&&jd(qt,Ct,U,$),Xt&&kt.render(U),Jd(S,U,$)}D!==null&&I===0&&(Gt.updateMultisampleRenderTarget(D),Gt.updateRenderTargetMipmap(D)),J&&E.end(T),U.isScene===!0&&U.onAfterRender(T,U,$),Lt.resetDefaultState(),k=-1,z=null,w.pop(),w.length>0?(b=w[w.length-1],Gt.setTextureUnits(b.state.textureUnits),Bt===!0&&at.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,R!==null&&R.renderEnd()};function xh(U,$,it,J){if(U.visible===!1)return;if(U.layers.test($.layers)){if(U.isGroup)it=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update($);else if(U.isLight)b.pushLight(U),U.castShadow&&b.pushShadow(U);else if(U.isSprite){let qt=$.isArrayCamera?Wt:vt;if(!U.frustumCulled||U.intersectsFrustum(qt)){J&&It.setFromMatrixPosition(U.matrixWorld).applyMatrix4(j);let Ct=ut.update(U),Ot=U.material;Ot.visible&&S.push(U,Ct,Ot,it,It.z,null,$)}}else if(U.isMesh||U.isLine||U.isPoints){let qt=$.isArrayCamera?Wt:vt;if(!U.frustumCulled||U.intersectsFrustum(qt)){let Ct=ut.update(U),Ot=U.material;if(J&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),It.copy(U.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),It.copy(Ct.boundingSphere.center)),It.applyMatrix4(U.matrixWorld).applyMatrix4(j)),Array.isArray(Ot)){let te=Ct.groups;for(let re=0,me=te.length;re<me;re++){let Kt=te[re],fe=Ot[Kt.materialIndex];fe&&fe.visible&&S.push(U,Ct,fe,it,It.z,Kt,$)}}else Ot.visible&&S.push(U,Ct,Ot,it,It.z,null,$)}}}let Rt=U.children;for(let qt=0,Ct=Rt.length;qt<Ct;qt++)xh(Rt[qt],$,it,J)}function Jd(U,$,it,J){let{opaque:Q,transmissive:Rt,transparent:qt}=U;b.setupLightsView(it),Bt===!0&&at.setGlobalState(T.clippingPlanes,it),J&&dt.viewport(G.copy(J)),Q.length>0&&da(Q,$,it),Rt.length>0&&da(Rt,$,it),qt.length>0&&da(qt,$,it),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function jd(U,$,it,J){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let Kt=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new bn(1,1,{generateMipmaps:!0,type:Kt?kn:Be,minFilter:An,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Rt=b.state.transmissionRenderTarget[J.id],qt=J.viewport||G;Rt.setSize(qt.z*T.transmissionResolutionScale,qt.w*T.transmissionResolutionScale);let Ct=T.getRenderTarget(),Ot=T.getActiveCubeFace(),te=T.getActiveMipmapLevel();T.setRenderTarget(Rt),T.getClearColor(B),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),Xt&&kt.render(it);let re=T.toneMapping;T.toneMapping=pi;let me=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),Bt===!0&&at.setGlobalState(T.clippingPlanes,J),da(U,it,J),Gt.updateMultisampleRenderTarget(Rt),Gt.updateRenderTargetMipmap(Rt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let fe=0,Oe=$.length;fe<Oe;fe++){let Ae=$[fe],{object:Te,geometry:an,material:$t,group:xn}=Ae;if($t.side===Me&&Te.layers.test(J.layers)){let ye=$t.side;$t.side=rn,$t.needsUpdate=!0,Qd(Te,it,J,an,$t,xn),$t.side=ye,$t.needsUpdate=!0,Kt=!0}}Kt===!0&&(Gt.updateMultisampleRenderTarget(Rt),Gt.updateRenderTargetMipmap(Rt))}T.setRenderTarget(Ct,Ot,te),T.setClearColor(B,Z),me!==void 0&&(J.viewport=me),T.toneMapping=re}function da(U,$,it){let J=$.isScene===!0?$.overrideMaterial:null;for(let Q=0,Rt=U.length;Q<Rt;Q++){let qt=U[Q],{object:Ct,geometry:Ot,group:te}=qt,re=qt.material;re.allowOverride===!0&&J!==null&&(re=J),Ct.layers.test(it.layers)&&Qd(Ct,$,it,Ot,re,te)}}function Qd(U,$,it,J,Q,Rt){R!==null&&Q.isNodeMaterial&&R.setObject(U,Q),U.onBeforeRender(T,$,it,J,Q,Rt),U.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Q.onBeforeRender(T,$,it,J,U,Rt),Q.transparent===!0&&Q.side===Me&&Q.forceSinglePass===!1?(Q.side=rn,Q.needsUpdate=!0,T.renderBufferDirect(it,$,J,Q,U,Rt),Q.side=Ji,Q.needsUpdate=!0,T.renderBufferDirect(it,$,J,Q,U,Rt),Q.side=Me):T.renderBufferDirect(it,$,J,Q,U,Rt),U.onAfterRender(T,$,it,J,Q,Rt)}function tf(U){let $=0;for(let it of U)it.texture!==null&&$++;return $}function Vr(U,$,it){$.isScene!==!0&&($=ft);let J=Tt.get(U),Q=b.state.lights,Rt=b.state.shadowsArray,qt=Q.state.version,Ct=ct.getParameters(U,Q.state,Rt,$,it,b.state.lightProbeGridArray),Ot=ct.getProgramCacheKey(Ct),te=J.programs;J.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?$.environment:null,J.fog=$.fog;let re=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;J.envMap=O.get(U.envMap||J.environment,re),J.envMapRotation=J.environment!==null&&U.envMap===null?$.environmentRotation:U.envMapRotation,te===void 0&&(U.addEventListener("dispose",he),te=new Map,J.programs=te,J.programVariants=new Map);let me=te.get(Ot);if(me!==void 0){if(J.currentProgram===me&&J.lightsStateVersion===qt)return nf(U,Ct),me}else Ct.uniforms=ct.getUniforms(U),R!==null&&U.isNodeMaterial&&R.build(U,it,Ct),U.onBeforeCompile(Ct,T),me=ct.acquireProgram(Ct,Ot),te.set(Ot,me),J.uniforms=Ct.uniforms;let Kt=J.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Kt.clippingPlanes=at.uniform),nf(U,Ct),J.needsLights=og(U),J.lightsStateVersion=qt,J.needsLights&&(Kt.ambientLightColor.value=Q.state.ambient,Kt.sunLights.value=Q.state.sun,Kt.sunLightShadows.value=Q.state.sunShadow,Kt.directionalLights.value=Q.state.directional,Kt.directionalLightShadows.value=Q.state.directionalShadow,Kt.spotLights.value=Q.state.spot,Kt.spotLightShadows.value=Q.state.spotShadow,Kt.rectAreaLights.value=Q.state.rectArea,Kt.ltc_1.value=Q.state.rectAreaLTC1,Kt.ltc_2.value=Q.state.rectAreaLTC2,Kt.pointLights.value=Q.state.point,Kt.pointLightShadows.value=Q.state.pointShadow,Kt.hemisphereLights.value=Q.state.hemi,Kt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Kt.sunShadowCascade.value=Q.state.sunShadowCascade,Kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Kt.spotLightMatrix.value=Q.state.spotLightMatrix,Kt.spotLightMap.value=Q.state.spotLightMap,Kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=tf(b.state.lightProbeGridArray),J.currentProgram=me,J.uniformsList=null,me}function ig(U,$,it,J,Q){let Rt=Tt.get(U),qt=Rt.currentProgram.id+","+J+","+Q,Ct=Rt.programVariants.get(qt);return Ct===void 0?(Ct=Vr(U,$,it),Rt.programVariants.set(qt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=J,Rt.toneMapping=Q),Ct}function ef(U){if(U.uniformsList===null){let $=U.currentProgram.getUniforms();U.uniformsList=Ar.seqWithValue($.seq,U.uniforms)}return U.uniformsList}function nf(U,$){let it=Tt.get(U);it.outputColorSpace=$.outputColorSpace,it.batching=$.batching,it.batchingColor=$.batchingColor,it.instancing=$.instancing,it.instancingColor=$.instancingColor,it.instancingMorph=$.instancingMorph,it.skinning=$.skinning,it.morphTargets=$.morphTargets,it.morphNormals=$.morphNormals,it.morphColors=$.morphColors,it.morphTargetsCount=$.morphTargetsCount,it.numClippingPlanes=$.numClippingPlanes,it.numIntersection=$.numClipIntersection,it.vertexAlphas=$.vertexAlphas,it.vertexTangents=$.vertexTangents,it.toneMapping=$.toneMapping}function sg(U,$,it,J,Q){$.isScene!==!0&&($=ft),Gt.resetTextureUnits();let Rt=$.fog,qt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?$.environment:null,Ct=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ge.workingColorSpace,Ot=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,te=O.get(J.envMap||qt,Ot),re=J.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,me=!!it.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Kt=!!it.morphAttributes.position,fe=!!it.morphAttributes.normal,Oe=!!it.morphAttributes.color,Ae=pi;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ae=T.toneMapping);let Te=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,an=Te!==void 0?Te.length:0,$t=Tt.get(J),xn=b.state.lights;if(Bt===!0&&(wt===!0||U!==z)){let Ie=U===z&&J.id===k;at.setState(J,U,Ie)}let ye=!1,ms=!1;J.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==xn.state.version||Q.isBatchedMesh&&$t.batching===!1||!Q.isBatchedMesh&&$t.batching===!0||Q.isBatchedMesh&&$t.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&$t.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&$t.instancing===!1||!Q.isInstancedMesh&&$t.instancing===!0||Q.isSkinnedMesh&&$t.skinning===!1||!Q.isSkinnedMesh&&$t.skinning===!0||Q.isInstancedMesh&&$t.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&$t.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&$t.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&$t.instancingMorph===!1&&Q.morphTexture!==null||$t.envMap!==te||J.fog===!0&&$t.fog!==Rt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==at.numPlanes||$t.numIntersection!==at.numIntersection)||$t.vertexAlphas!==re||$t.vertexTangents!==me||$t.morphTargets!==Kt||$t.morphNormals!==fe||$t.morphColors!==Oe||$t.morphTargetsCount!==an||$t.numLightProbeGrids!==tf(b.state.lightProbeGridArray)?ye=!0:($t.outputColorSpace!==Ct||$t.toneMapping!==Ae)&&(ms=!0):(ye=!0,$t.__version=J.version);let ln=$t.currentProgram;(ye===!0||ms===!0)&&(ln=ms===!0?ig(J,$,Q,Ct,Ae):Vr(J,$,Q),R&&J.isNodeMaterial&&R.onUpdateProgram(J,ln,$t));let fa=!1,Oi=!1,gs=!1,_e=ln.getUniforms(),en=$t.uniforms;if(dt.useProgram(ln.program)&&(fa=!0,Oi=!0,gs=!0),J.id!==k&&(k=J.id,Oi=!0),fa||z!==U){dt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),_e.setValue(V,"projectionMatrix",U.projectionMatrix),_e.setValue(V,"viewMatrix",U.matrixWorldInverse);let Je=_e.map.cameraPosition;Je!==void 0&&Je.setValue(V,Mt.setFromMatrixPosition(U.matrixWorld)),Dt.logarithmicDepthBuffer&&_e.setValue(V,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_e.setValue(V,"isOrthographic",U.isOrthographicCamera===!0),z!==U&&(z=U,Oi=!0,gs=!0)}if($t.needsLights&&(xn.state.sunShadowMap.length>0&&_e.setValue(V,"sunShadowMap",xn.state.sunShadowMap,Gt),xn.state.directionalShadowMap.length>0&&_e.setValue(V,"directionalShadowMap",xn.state.directionalShadowMap,Gt),xn.state.spotShadowMap.length>0&&_e.setValue(V,"spotShadowMap",xn.state.spotShadowMap,Gt),xn.state.pointShadowMap.length>0&&_e.setValue(V,"pointShadowMap",xn.state.pointShadowMap,Gt)),Q.isSkinnedMesh){_e.setOptional(V,Q,"bindMatrix"),_e.setOptional(V,Q,"bindMatrixInverse");let Ie=Q.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),_e.setValue(V,"boneTexture",Ie.boneTexture,Gt))}Q.isBatchedMesh&&(_e.setOptional(V,Q,"batchingTexture"),_e.setValue(V,"batchingTexture",Q._matricesTexture,Gt),_e.setOptional(V,Q,"batchingIdTexture"),_e.setValue(V,"batchingIdTexture",Q._indirectTexture,Gt),_e.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&_e.setValue(V,"batchingColorTexture",Q._colorsTexture,Gt));let $n=it.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&W.update(Q,it,ln),(Oi||$t.receiveShadow!==Q.receiveShadow)&&($t.receiveShadow=Q.receiveShadow,_e.setValue(V,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&$.environment!==null&&(en.envMapIntensity.value=$.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=rb()),Oi){if(_e.setValue(V,"toneMappingExposure",T.toneMappingExposure),$t.needsLights&&rg(en,gs),Rt&&J.fog===!0&&yt.refreshFogUniforms(en,Rt),yt.refreshMaterialUniforms(en,J,nt,et,b.state.transmissionRenderTarget[U.id]),$t.needsLights&&$t.numLightProbeGrids>0){let Ie=y,Je=0;for(let ai of b.state.lightProbeGridArray)ai.texture!==null&&(Ie.textures[Je]=ai.texture,Ie.min[Je]=ai.boundingBox.min,Ie.max[Je]=ai.boundingBox.max,Ie.resolution[Je]=ai.resolution,Ie.intensity[Je]=ai.intensity,Je++);for(let ai in Ie)Ie[ai].length=Je;en.probesSH.value=Ie.textures,en.probesMin.value=Ie.min,en.probesMax.value=Ie.max,en.probesResolution.value=Ie.resolution,en.probesIntensity.value=Ie.intensity}Ar.upload(V,ef($t),en,Gt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ar.upload(V,ef($t),en,Gt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_e.setValue(V,"center",Q.center),_e.setValue(V,"modelViewMatrix",Q.modelViewMatrix),_e.setValue(V,"normalMatrix",Q.normalMatrix),_e.setValue(V,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let Ie=J.uniformsGroups;for(let Je=0,ai=Ie.length;Je<ai;Je++){let rf=Ie[Je];Nt.update(rf,ln),Nt.bind(rf,ln)}}return ln}function rg(U,$){U.ambientLightColor.needsUpdate=$,U.sunLights.needsUpdate=$,U.sunLightShadows.needsUpdate=$,U.directionalLights.needsUpdate=$,U.directionalLightShadows.needsUpdate=$,U.pointLights.needsUpdate=$,U.pointLightShadows.needsUpdate=$,U.spotLights.needsUpdate=$,U.spotLightShadows.needsUpdate=$,U.rectAreaLights.needsUpdate=$,U.hemisphereLights.needsUpdate=$}function og(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(U,$,it){let J=Tt.get(U);J.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Tt.get(U.texture).__webglTexture=$,Tt.get(U.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:it,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,$){let it=Tt.get(U);it.__webglFramebuffer=$,it.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(U,$=0,it=0){D=U,N=$,I=it;let J=null,Q=!1,Rt=!1;if(U){let Ct=Tt.get(U);if(Ct.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(V.FRAMEBUFFER,Ct.__webglFramebuffer),G.copy(U.viewport),X.copy(U.scissor),q=U.scissorTest,dt.viewport(G),dt.scissor(X),dt.setScissorTest(q),k=-1;return}else if(Ct.__webglFramebuffer===void 0)Gt.setupRenderTarget(U);else if(Ct.__hasExternalTextures)Gt.rebindTextures(U,Tt.get(U.texture).__webglTexture,Tt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let re=U.depthTexture;if(Ct.__boundDepthTexture!==re){if(re!==null&&Tt.has(re)&&(U.width!==re.image.width||U.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(U)}}let Ot=U.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Rt=!0);let te=Tt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(te[$])?J=te[$][it]:J=te[$],Q=!0):U.samples>0&&Gt.useMultisampledRTT(U)===!1?J=Tt.get(U).__webglMultisampledFramebuffer:Array.isArray(te)?J=te[it]:J=te,G.copy(U.viewport),X.copy(U.scissor),q=U.scissorTest}else G.copy(rt).multiplyScalar(nt).round(),X.copy(ht).multiplyScalar(nt).round(),q=_t;if(it!==0&&(J=C),dt.bindFramebuffer(V.FRAMEBUFFER,J)&&dt.drawBuffers(U,J),dt.viewport(G),dt.scissor(X),dt.setScissorTest(q),Q){let Ct=Tt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ct.__webglTexture,it)}else if(Rt){let Ct=$;for(let Ot=0;Ot<U.textures.length;Ot++){let te=Tt.get(U.textures[Ot]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ot,te.__webglTexture,it,Ct)}}else if(U!==null&&it!==0){let Ct=Tt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ct.__webglTexture,it)}k=-1};function sf(U){let $=Tt.get(U);return($.__readFormat!==U.format||$.__readType!==U.type)&&($.__readFormat=U.format,$.__readType=U.type,$.__formatReadable=Dt.textureFormatReadable(U.format),$.__typeReadable=Dt.textureTypeReadable(U.type)),$}this.readRenderTargetPixels=function(U,$,it,J,Q,Rt,qt,Ct=0){if(!(U&&U.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qt!==void 0&&(Ot=Ot[qt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let te=dt.getBoundFramebuffer(V.READ_FRAMEBUFFER);dt.bindFramebuffer(V.READ_FRAMEBUFFER,Ot);try{let re=U.textures[Ct],me=re.format,Kt=re.type;U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ct);let fe=sf(re);if(fe.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=U.width-J&&it>=0&&it<=U.height-Q&&V.readPixels($,it,J,Q,St.convert(me),St.convert(Kt),Rt)}finally{dt.bindFramebuffer(V.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(U,$,it,J,Q,Rt,qt,Ct=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qt!==void 0&&(Ot=Ot[qt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if($>=0&&$<=U.width-J&&it>=0&&it<=U.height-Q){let te=dt.getBoundFramebuffer(V.READ_FRAMEBUFFER);dt.bindFramebuffer(V.READ_FRAMEBUFFER,Ot);let re=U.textures[Ct],me=re.format,Kt=re.type;U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ct);let fe=sf(re);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.bufferData(V.PIXEL_PACK_BUFFER,Rt.byteLength,V.STREAM_READ),V.readPixels($,it,J,Q,St.convert(me),St.convert(Kt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(V.READ_FRAMEBUFFER,te);let Ae=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Cp(V,Ae,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Rt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Oe),V.deleteSync(Ae),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,$=null,it=0){let J=Math.pow(2,-it),Q=Math.floor(U.image.width*J),Rt=Math.floor(U.image.height*J),qt=$!==null?$.x:0,Ct=$!==null?$.y:0;Gt.setTexture2D(U,0),dt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,it,0,0,qt,Ct,Q,Rt),dt.unbindTexture()},this.copyTextureToTexture=function(U,$,it=null,J=null,Q=0,Rt=0){let qt,Ct,Ot,te,re,me,Kt,fe,Oe,Ae=U.isCompressedTexture?U.mipmaps[Rt]:U.image;if(it!==null)qt=it.max.x-it.min.x,Ct=it.max.y-it.min.y,Ot=it.isBox3?it.max.z-it.min.z:1,te=it.min.x,re=it.min.y,me=it.isBox3?it.min.z:0;else{let _e=Math.pow(2,-Q);qt=Math.floor(U.width*_e),Ct=Math.floor(U.height*_e),U.isDataArrayTexture?Ot=Ae.depth:U.isData3DTexture?Ot=Math.floor(Ae.depth*_e):Ot=1,te=0,re=0,me=0}J!==null?(Kt=J.x,fe=J.y,Oe=J.z):(Kt=0,fe=0,Oe=0);let Te=St.convert($.format),an=St.convert($.type),$t;$.isData3DTexture?(Gt.setTexture3D($,0),$t=V.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Gt.setTexture2DArray($,0),$t=V.TEXTURE_2D_ARRAY):(Gt.setTexture2D($,0),$t=V.TEXTURE_2D),dt.activeTexture(V.TEXTURE0),dt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),dt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),dt.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment);let xn=dt.getParameter(V.UNPACK_ROW_LENGTH),ye=dt.getParameter(V.UNPACK_IMAGE_HEIGHT),ms=dt.getParameter(V.UNPACK_SKIP_PIXELS),ln=dt.getParameter(V.UNPACK_SKIP_ROWS),fa=dt.getParameter(V.UNPACK_SKIP_IMAGES);dt.pixelStorei(V.UNPACK_ROW_LENGTH,Ae.width),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ae.height),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,te),dt.pixelStorei(V.UNPACK_SKIP_ROWS,re),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,me);let Oi=U.isDataArrayTexture||U.isData3DTexture,gs=$.isDataArrayTexture||$.isData3DTexture;if(U.isDepthTexture){let _e=Tt.get(U),en=Tt.get($),$n=Tt.get(_e.__renderTarget),Ie=Tt.get(en.__renderTarget);dt.bindFramebuffer(V.READ_FRAMEBUFFER,$n.__webglFramebuffer),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Je=0;Je<Ot;Je++)Oi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,Q,me+Je),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tt.get($).__webglTexture,Rt,Oe+Je)),V.blitFramebuffer(te,re,te+qt,re+Ct,Kt,fe,Kt+qt,fe+Ct,V.DEPTH_BUFFER_BIT,V.NEAREST);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||U.isRenderTargetTexture||Tt.has(U)){let _e=Tt.get(U),en=Tt.get($);dt.bindFramebuffer(V.READ_FRAMEBUFFER,P),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,L);for(let $n=0;$n<Ot;$n++)Oi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_e.__webglTexture,Q,me+$n):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_e.__webglTexture,Q),gs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,en.__webglTexture,Rt,Oe+$n):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,en.__webglTexture,Rt),Q!==0?V.blitFramebuffer(te,re,te+qt,re+Ct,Kt,fe,Kt+qt,fe+Ct,V.COLOR_BUFFER_BIT,V.NEAREST):gs?V.copyTexSubImage3D($t,Rt,Kt,fe,Oe+$n,te,re,qt,Ct):V.copyTexSubImage2D($t,Rt,Kt,fe,te,re,qt,Ct);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else gs?U.isDataTexture||U.isData3DTexture?V.texSubImage3D($t,Rt,Kt,fe,Oe,qt,Ct,Ot,Te,an,Ae.data):$.isCompressedArrayTexture?V.compressedTexSubImage3D($t,Rt,Kt,fe,Oe,Ae.width,Ae.height,Ot,Te,Ae.data):V.texSubImage3D($t,Rt,Kt,fe,Oe,qt,Ct,Ot,Te,an,Ae):U.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Rt,Kt,fe,qt,Ct,Te,an,Ae.data):U.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Rt,Kt,fe,Ae.width,Ae.height,Te,Ae.data):V.texSubImage2D(V.TEXTURE_2D,Rt,Kt,fe,qt,Ct,Te,an,Ae);dt.pixelStorei(V.UNPACK_ROW_LENGTH,xn),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ye),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,ms),dt.pixelStorei(V.UNPACK_SKIP_ROWS,ln),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,fa),Rt===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&V.generateMipmap($t),dt.unbindTexture()},this.initRenderTarget=function(U){Tt.get(U).__webglFramebuffer===void 0&&Gt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Gt.setTextureCube(U,0):U.isData3DTexture?Gt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Gt.setTexture2DArray(U,0):Gt.setTexture2D(U,0),dt.unbindTexture()},this.resetState=function(){N=0,I=0,D=null,dt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var qu=[{id:"verdant",name:"Verdant 370",tag:"All-rounder",blurb:"Balanced row-crop power. Planted, precise, forgiving.",colors:{body:"#19c52a",dark:"#0d5a1c",accent:"#ffd21f",rim:"#ffd21f",cab:"#10161a"},drive:"wheels",articulated:!1,duals:!1,length:5.6,width:2.6,wheelbase:3.05,rearAxleToHitch:1.25,frontOverhang:1.3,maxSpeed:12.5,workSpeed:9,reverseSpeed:4.5,mass:12500,power:272,maxSteer:.62,steerRate:1.7,steerReturn:2.4},{id:"bluebell",name:"Bluebell 120",tag:"Nimble",blurb:"Light, eager and quick to turn. Struggles with the wide gear.",colors:{body:"#2f6fe0",dark:"#173a80",accent:"#f3f6fa",rim:"#f3f6fa",cab:"#141a22"},drive:"wheels",articulated:!1,duals:!1,length:4.3,width:2.2,wheelbase:2.45,rearAxleToHitch:1,frontOverhang:.95,maxSpeed:11,workSpeed:8,reverseSpeed:4.5,mass:5600,power:110,maxSteer:.78,steerRate:2.4,steerReturn:3.2},{id:"goliath",name:"Goliath 620 Artic",tag:"Heavyweight",blurb:"Bends in the middle. Enormous pull, enormous momentum.",colors:{body:"#e8b21a",dark:"#5b4408",accent:"#1d1d1d",rim:"#2a2a2a",cab:"#15130c"},drive:"wheels",articulated:!0,duals:!0,length:7.4,width:3.9,wheelbase:3.9,rearAxleToHitch:1.55,frontOverhang:2,maxSpeed:11.5,workSpeed:9.5,reverseSpeed:4,mass:25500,power:462,maxSteer:.7,steerRate:1.05,steerReturn:1.2},{id:"rustler",name:"Rustler 450 Trac",tag:"Tracks",blurb:"Rubber tracks. Glued to its line, turns with calm authority.",colors:{body:"#d8322a",dark:"#5d120e",accent:"#e9e4da",rim:"#33302c",cab:"#17110f"},drive:"tracks",articulated:!1,duals:!1,length:6.1,width:3,wheelbase:3,rearAxleToHitch:1.35,frontOverhang:1.2,maxSpeed:11,workSpeed:9.5,reverseSpeed:4.5,mass:19e3,power:336,maxSteer:.58,steerRate:1.35,steerReturn:1.7}];var $u=[{id:"talon16",name:"Talon 16",kind:"cultivator",tag:"Folding cultivator",blurb:"16 m folding tine cultivator. Two wings flip out over the top.",color:"#c81e5a",dark:"#6d0f31",hitch:"mounted",width:16,transportWidth:7.2,hitchToWork:1.15,draft:.62,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.35},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.95,dur:1.35}],lowerTime:.75,furrow:{spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},minPower:160},{id:"ripsaw10",name:"Ripsaw 10",kind:"disc",tag:"Trailed disc",blurb:"Trailed disc harrow. It follows you, so plan your corners.",color:"#1f8f6a",dark:"#0f4735",hitch:"trailed",width:10,transportWidth:4.4,hitchToWork:4.2,draft:.5,sections:[{id:"C",a:-2.2,b:2.2},{id:"R",a:2.2,b:5,hinge:2.2,foldAngle:1.72,delay:0,dur:1.5},{id:"L",a:-5,b:-2.2,hinge:-2.2,foldAngle:1.72,delay:.25,dur:1.5}],lowerTime:.9,furrow:{spacing:.32,depth:.08,sharp:.3,clod:.55,tint:"#40302a"},minPower:100},{id:"heritage5",name:"Heritage 5",kind:"plow",tag:"Reversible plough",blurb:"Five big mouldboards. Rolls over at every headland, lays deep glossy furrows.",color:"#2458c9",dark:"#132e69",hitch:"mounted",width:4,transportWidth:2.2,hitchToWork:1.8,draft:.75,sections:[{id:"C",a:-2,b:2}],reversible:!0,flipTime:1.6,lowerTime:.8,furrow:{spacing:.8,depth:.26,sharp:.85,clod:.35,tint:"#2b1f1a"},minPower:80},{id:"featherbed6",name:"Featherbed 6",kind:"tiller",tag:"Power harrow",blurb:"6 m power harrow and roller. Tight, velvety finish for detail work.",color:"#e07b1c",dark:"#7a3f08",hitch:"mounted",width:6,transportWidth:3,hitchToWork:.95,draft:.4,sections:[{id:"C",a:-1.5,b:1.5},{id:"R",a:1.5,b:3,hinge:1.5,foldAngle:1.57,delay:0,dur:1},{id:"L",a:-3,b:-1.5,hinge:-1.5,foldAngle:1.57,delay:0,dur:1}],lowerTime:.6,furrow:{spacing:.2,depth:.035,sharp:.2,clod:.15,tint:"#4a382f"},minPower:70},{id:"leviathan24",name:"Leviathan 24",kind:"cultivator",tag:"Monster",blurb:"24 m of steel in five sections. Wants the big tractors.",color:"#d43a1e",dark:"#6b1a0c",hitch:"mounted",width:24,transportWidth:7.2,hitchToWork:1.1,draft:.95,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.4},{id:"R2",a:8,b:12,hinge:8,foldAngle:2.9,parent:"R",delay:1,dur:1.2},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.5,dur:1.4},{id:"L2",a:-12,b:-8,hinge:-8,foldAngle:2.9,parent:"L",delay:1.5,dur:1.2}],lowerTime:.95,furrow:{spacing:.65,depth:.16,sharp:.6,clod:.3,tint:"#33251e"},minPower:300}];var Ec=[{id:"windrow",name:"Turbine Row",blurb:"Six turbines beside a farm track. Orbit every one.",size:"Large",polygon:[[-50,145],[-50,-145],[50,-145],[50,145]],start:{x:-42,z:144.2,yaw:0},obstacles:[105,63,21,-21,-63,-105].map((i,t)=>({type:"turbine",x:-30.5,z:i,towerR:1.5,keepR:3.5,pad:4.6,bushy:[1,0,1,1,0,1][t]})),crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"wheat",north:"village",south:"ripe"}}},{id:"paddock",name:"Home Paddock",blurb:"A small square with one pole in the middle. Learn the orbit here.",size:"Small",polygon:[[-40,32],[-40,-32],[40,-32],[40,32]],start:{x:-32,z:31.2,yaw:0},obstacles:[{type:"turbine",x:0,z:0,towerR:1.5,keepR:3.5,pad:4.6,bushy:1}],crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"ripe",north:"soil",south:"grass"}}},{id:"dogleg",name:"Dogleg Hollow",blurb:"Angled corners, a kinked edge, two pylons and an old oak.",size:"Medium",polygon:[[-70,60],[-70,-20],[-38,-72],[44,-72],[72,-34],[72,60]],start:{x:-62,z:59.2,yaw:0},obstacles:[{type:"pylon",x:-18,z:-14,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"pylon",x:34,z:-30,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"oak",x:30,z:26,towerR:1.3,keepR:5,pad:5.6,bushy:1}],crop:"stubble",cropAngle:0,scenery:{trackSide:"south",neighbours:{west:"ripe",east:"orange",north:"soil",south:"orange"}}}];var Yu=.008333333333333333,Ui=Math.PI*2,le=(i,t,e)=>i<t?t:i>e?e:i;var es=(i,t,e)=>{let n=le((e-i)/(t-i),0,1);return n*n*(3-2*n)};var vi=i=>(i=(i+Math.PI)%Ui,i<0&&(i+=Ui),i-Math.PI),Ls=(i,t)=>1-Math.exp(-i/t);var ob=9.81,ab={powerK:1.25,vPowerFloor:1,govKp:1/1.1,govKi:.9,tauUp:.26,tauDown:.1,thrustTau:.11,roll0:.22,roll1:.018,eng0:.32,eng1:.085,retard:1.6,brake:6.8,brakeTau:.07,shiftBeat:.2,holdTime:.42,rate0:.3,relaxLen:.9,relaxLenTracks:1.35,relaxTau0:.28,pitchPerAccel:.0125,rollPerLat:.0058,bodyW:9.5,bodyZeta:.38},De=ab,Jo=class{constructor(t){this.def=t,this.tracked=t.drive==="tracks",this.articulated=!!t.articulated,this.L=t.wheelbase,this.mu=this.tracked?.8:t.duals?.68:.6,this.pm=t.power*1e3*De.powerK/t.mass,this.draftRef=this.pm/t.workSpeed,this.relax=this.tracked?De.relaxLenTracks:De.relaxLen,this.wheelR=t.rearWheelR||(this.tracked?.6:.95),this._hitch={x:0,z:0},this.prev={x:0,z:0,yaw:0,steer:0,artic:0,pitch:0,roll:0,wheelAngle:0,v:0},this.reset({x:0,z:0,yaw:0})}reset(t){this.x=t.x,this.z=t.z,this.yaw=t.yaw||0,this.v=0,this.steer=0,this.yawRate=0,this.artic=0,this.kappa=0,this.rpm=.22,this.throttle=0,this.load=0,this.slip=0,this.pitch=0,this.roll=0,this.pitchV=0,this.rollV=0,this.wheelAngle=0,this.accel=0,this.gear=1,this.dist=0,this.power=0,this.demand=0,this.braking=0,this._gi=0,this._aDrive=0,this._beat=0,this._hold=0,this._holdSign=0,this._brake=0,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.steer=this.steer,t.artic=this.artic,t.pitch=this.pitch,t.roll=this.roll,t.wheelAngle=this.wheelAngle,t.v=this.v}lockAt(t){let e=this.def,n=this.tracked?.14:.27;return e.maxSteer*(1-n*es(4,e.maxSpeed+1,Math.abs(t)))}curvatureFor(t){return this.articulated?Math.tan(t*.5)/(this.L*.5):Math.tan(t)/this.L}steerFor(t){return this.articulated?2*Math.atan(t*this.L*.5):Math.atan(t*this.L)}minRadius(t){return 1/this.curvatureFor(this.lockAt(t))}hitch(){let t=this._hitch,e=this.def.rearAxleToHitch;return t.x=this.x+Math.sin(this.yaw)*e,t.z=this.z+Math.cos(this.yaw)*e,t}step(t,e,n){this._savePrev();let s=this.def,r=le(+t.throttle||0,-1,1),o=le(+t.steer||0,-1,1),a=le(+t.brake||0,0,1);e=e>0?e:0;let l=Math.abs(this.v),c=this.lockAt(l),h=o*c,f=o>.05?1:o<-.05?-1:0;f!==0&&f===this._holdSign?this._hold=Math.min(1,this._hold+n/De.holdTime):f!==0?(this._holdSign=f,this._hold=0):(this._hold=Math.max(0,this._hold-n/.15),this._hold===0&&(this._holdSign=0));let d=h-this.steer,u=this.steer;if(d!==0){let rt=Math.abs(h)>Math.abs(this.steer)&&h*this.steer>=0,ht;if(rt){let vt=1/(1+l/15*(l/15)),Wt=!t.analog&&Math.abs(o)>=.999;ht=s.steerRate*vt*(Wt?De.rate0+(1-De.rate0)*this._hold:1)}else{let vt=.3+.7*Math.min(1,Math.abs(d)/.1);ht=s.steerReturn*(.55+.45*Math.min(1,l/3))*vt}let _t=ht*n;this.steer=Math.abs(d)<=_t?h:this.steer+(d>0?_t:-_t)}this.articulated&&(this.artic=this.steer);let p=a,x=r>.02?1:r<-.02?-1:0;x!==0&&x!==this.gear?this.v*this.gear>.05?(p=Math.max(p,Math.abs(r)),this._beat=0):(p=Math.max(p,.6),this._beat+=n,this._beat>=De.shiftBeat&&(this.gear=x,this._beat=0)):this._beat=0;let m=this.gear,g=p<.02&&Math.abs(r)>.02&&r*m>0,_=this.v*m,M=m>0?t.boost?s.maxSpeed:s.workSpeed:s.reverseSpeed,y=g?Math.abs(r)*M:0,S=0,b=0;if(g){b=y-_;let rt=De.govKp*b;(rt<1||b<0)&&(this._gi=le(this._gi+De.govKi*b*n,0,1)),S=le(rt+this._gi,0,1)}else this._gi=0;this.demand=S,this.power+=(S-this.power)*Ls(n,S>this.power?De.tauUp:De.tauDown),this.power<1e-4&&S===0&&(this.power=0);let v=this.power,w=this.mu*ob,E=v*this.pm/Math.max(_,De.vPowerFloor);this._aDrive+=(Math.min(w,E)-this._aDrive)*Ls(n,De.thrustTau),v===0&&this._aDrive<1e-4&&(this._aDrive=0);let T=this._aDrive;this._brake+=(p-this._brake)*Ls(n,De.brakeTau),p===0&&this._brake<.001&&(this._brake=0);let A=Math.abs(this.kappa),R=(this.tracked?.07:.028)*l*l*A,C=e*this.draftRef*(.45+.55*l/s.workSpeed),P=De.roll0+De.roll1*l+(De.eng0+De.eng1*l)*(1-v)+R+C+De.brake*this._brake;g&&b<-.3&&(P+=De.retard*le((-b-.3)/1.2,0,1));let L=this.v+m*T*n,N=P*n;L>N?L-=N:L<-N?L+=N:L=0,this.accel=(L-this.v)/n,this.v=L,this.throttle=r,this.load=e,this.braking=this._brake,this.slip=le((E>w?.35+.65*es(1,4,E/w):.35*E/w)*(this.tracked?.5:1)*(v>.02?1:0),0,1);let I=S>=1&&b>.4&&_>1.5?le((b-.4)/2.5,0,1):0,D=.22+.36*Math.abs(r)+.34*v+(t.boost&&g?.06:0)-.26*le(S-v,0,1)*Math.min(1,_/2+e)-.2*I;this.rpm+=(le(D,.16,1)-this.rpm)*Ls(n,.16);let k=this.curvatureFor(this.steer),z=Math.abs(this.v);this.kappa+=(k-this.kappa)*(1-Math.exp(-n*(z/this.relax+1/De.relaxTau0))),k===0&&Math.abs(this.kappa)<1e-9&&(this.kappa=0);let G=-this.v*this.kappa;if(this.articulated){let rt=(this.steer-u)/n,ht=this.L*.5;G+=.3*(ht*rt)/(ht*Math.cos(this.steer)+ht)}let X=G*n,q=X*.5,B=Math.abs(q)<1e-6?1-q*q/6:Math.sin(q)/q,Z=this.v*n*B,tt=this.yaw+q;this.x-=Math.sin(tt)*Z,this.z-=Math.cos(tt)*Z,this.yaw+=X,this.yawRate=G,this.dist+=z*n,this.wheelAngle+=this.v*n/this.wheelR;let et=De.bodyW,nt=De.bodyZeta,mt=le(De.pitchPerAccel*this.accel+.012*Math.min(e,1.5),-.09,.09),Et=le(-De.rollPerLat*this.v*this.v*this.kappa,-.075,.075);this.pitchV+=(et*et*(mt-this.pitch)-2*nt*et*this.pitchV)*n,this.pitch+=this.pitchV*n,this.rollV+=(et*et*(Et-this.roll)-2*nt*et*this.rollV)*n,this.roll+=this.rollV*n}};var lb={strokeDist:.15,strokeAngle:.0175,clockAccel:6,flexW:13,flexZeta:.2,flexC:.2,downAt:.985,minCutSpeed:.2},_i=lb,_0=Object.freeze([]),Ir=128,Zu=(()=>{let i=new Float64Array(Ir+1),t=0,e=n=>.03+Math.pow(n,1.25)*Math.pow(1-n,.4)+.3*n*n*n;for(let n=1;n<=Ir;n++)t+=.5*(e((n-1)/Ir)+e(n/Ir)),i[n]=t;for(let n=0;n<=Ir;n++)i[n]/=t;return i})();function cb(i){if(i<=0)return 0;if(i>=1)return 1;let t=i*Ir,e=t|0;return Zu[e]+(Zu[e+1]-Zu[e])*(t-e)}var Ds=class{constructor(t){this.def=t,this.trailed=t.hitch==="trailed",this.secs=t.sections.map((e,n)=>({id:e.id,a:e.a,b:e.b,hinged:e.hinge!=null,foldAngle:e.foldAngle||0,delay:e.delay||0,dur:e.dur||1,parent:e.parent||null,bit:1<<n,def:e}));for(let e of this.secs)e.parentSec=e.parent?this.secs.find(n=>n.id===e.parent):null;this.T=0;for(let e of this.secs)e.hinged&&(this.T=Math.max(this.T,e.delay+e.dur));this.wings={};for(let e of this.secs)this.wings[e.id]={t:0,angle:0,flex:0,flexV:0,ref:0,refV:0};this._segCache=new Map,this._strokes=[],this.prev={x:0,z:0,yaw:0,lower:0,flip:1},this.passId=0,this.x=0,this.z=0,this.yaw=0,this._resetState()}_resetState(){this.clock=0,this.clockV=0,this.targetUnfold=this.T>0?0:1,this.unfolded=this.T===0,this.folded=this.T>0,this.lower=0,this.lowerV=0,this.targetLower=0,this.side=1,this.flip=1,this._flipArmed=!1,this._cutSinceFlip=!1,this.working=!1,this.load=0,this.cutWidth=0,this._cut=!1,this._cutKey=-1,this._cutSegs=_0,this.s=0,this._lx=0,this._lz=0,this._lyaw=0,this._flatKey=0,this._wasDown=!1,this._strokes.length=0;for(let t of this.secs){let e=this.wings[t.id];e.t=t.hinged?0:1,e.flex=0,e.flexV=0,e.ref=t.hinged?t.foldAngle:0,e.refV=0,e.angle=e.ref}this._updateFlatKey()}reset(t){this._resetState();let e=t.hitch(),n=this.def.hitchToWork;this.yaw=t.yaw,this.x=e.x+Math.sin(this.yaw)*n,this.z=e.z+Math.cos(this.yaw)*n,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.lower=this.lower,t.flip=this.flip}toggleFold(){this.T>0&&(this.targetUnfold=this.targetUnfold?0:1)}toggleLower(){this.targetLower=this.targetLower?0:1}setFold(t){this.T>0&&(this.targetUnfold=t?1:0)}setLower(t){this.targetLower=t?1:0}flipNow(){this.def.reversible&&(this._flipArmed=!0)}_updateFlatKey(){let t=0;for(let e of this.secs)(!e.hinged||this.wings[e.id].t>=1&&(!e.parentSec||this.wings[e.parentSec.id].t>=1))&&(t|=e.bit);this._flatKey=t}flatSegments(){let t=this._flatKey,e=this._segCache.get(t);if(!e){let n=this.secs.filter(s=>t&s.bit).map(s=>({a:Math.min(s.a,s.b),b:Math.max(s.a,s.b)})).sort((s,r)=>s.a-r.a);e=[];for(let s of n){let r=e[e.length-1];r&&s.a<=r.b+1e-6?r.b=Math.max(r.b,s.b):e.push({a:s.a,b:s.b})}this._segCache.set(t,e)}return e}segments(){return this.lower>=_i.downAt&&this.flip>=1?this.flatSegments():_0}strokes(){return this._strokes}step(t,e,n,s){this._savePrev();let r=this.def,o=null;if(this.T>0){let w=this.targetUnfold*this.T,E=this.lower<=.02,T=0;if(E&&w!==this.clock&&(T=w>this.clock?1:-1),T!==0&&this.clockV===0&&s){s.push({type:"unfold-start",x:this.x,z:this.z,dir:T});for(let R of this.secs)R.hinged&&(this.wings[R.id].flexV+=T>0?-.5:.35)}let A=_i.clockAccel*n;this.clockV+=le(T-this.clockV,-A,A),this.clockV!==0&&(this.clock+=this.clockV*n,this.clock>=this.T&&this.clockV>0?(this.clock=this.T,this.clockV=0,o="unfold-done"):this.clock<=0&&this.clockV<0&&(this.clock=0,this.clockV=0,o="fold-done")),this.unfolded=this.clock>=this.T,this.folded=this.clock<=0}let a=this.T>0&&(this.clockV!==0||this.clock!==this.targetUnfold*this.T),l=_i.flexW,c=_i.flexZeta,h=!1;for(let w of this.secs){let E=this.wings[w.id];if(w.hinged){let T=this.clock>=this.T?1:this.clock<=0?0:le((this.clock-w.delay)/w.dur,0,1),A=w.foldAngle*(1-cb(T)),R=(A-E.ref)/n;E.flexV-=_i.flexC*(R-E.refV),T!==E.t&&(T>=1?(h=!0,s&&s.push({type:"wing-down",x:this.x,z:this.z,section:w.id,speed:Math.abs(E.refV)})):E.t>=1&&(h=!0)),E.t=T,E.ref=A,E.refV=R}E.flexV+=(-l*l*E.flex-2*c*l*E.flexV)*n,E.flex+=E.flexV*n,w.hinged&&E.t<=0&&E.flex>.015&&(E.flex=.015,E.flexV>0&&(E.flexV*=-.25)),E.flex>.22?E.flex=.22:E.flex<-.22&&(E.flex=-.22),E.angle=E.ref+E.flex}h&&this._updateFlatKey(),o&&s&&s.push({type:o,x:this.x,z:this.z}),r.reversible&&(this._flipArmed&&this.flip>=1&&this.lower<=.35&&(this._flipArmed=!1,this.side=-this.side,this.flip=0,s&&s.push({type:"flip",x:this.x,z:this.z,side:this.side})),this.flip<1&&(this.flip=Math.min(1,this.flip+n/(r.flipTime||1.5))));let f=t.v<-.15,d=this.targetLower&&!a&&this.flip>=1?f?.5:1:0,u=1.2/r.lowerTime,p=u/(.3*r.lowerTime),x=d-this.lower,m=x>0?u:Math.max(-u,x*9);this.lowerV+=le(m-this.lowerV,-p*n,p*n);let g=this.lower>=_i.downAt;if(this.lower+=this.lowerV*n,this.lower>=d&&this.lowerV>0){let w=this.lowerV;if(this.lower=d,this.lowerV=0,d>=1){s&&s.push({type:"lower",x:this.x,z:this.z,speed:w});for(let E of this.secs)this.wings[E.id].flexV-=.35*(E.hinged?1:.3)}}else this.lower<=0&&(this.lower=0,this.lowerV<0&&(this.lowerV=0));g&&this.lower<_i.downAt&&(s&&s.push({type:"lift",x:this.x,z:this.z}),r.reversible&&this._cutSinceFlip&&!this.targetLower&&(this._flipArmed=!0,this._cutSinceFlip=!1));let _=t.hitch(),M=r.hitchToWork;if(!this.trailed)this.yaw=t.yaw,this.x=_.x+Math.sin(this.yaw)*M,this.z=_.z+Math.cos(this.yaw)*M;else{let w=_.x-this.x,E=_.z-this.z;if(Math.hypot(w,E)>1e-9){let A=this.yaw+vi(Math.atan2(-w,-E)-this.yaw),R=vi(A-t.yaw);R>1.25?A=t.yaw+1.25+(A-t.yaw-R):R<-1.25&&(A=t.yaw-1.25+(A-t.yaw-R)),this.yaw=A,this.x=_.x+Math.sin(A)*M,this.z=_.z+Math.cos(A)*M}}let y=this.segments(),S=y.length>0&&t.v>_i.minCutSpeed;this._strokes.length=0,S?(!this._cut||this._flatKey!==this._cutKey?(this._cut&&this._flush(!0,t.v),this.passId++,this.s=0,this._cut=!0,this._cutKey=this._flatKey,this._cutSegs=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw):this._flush(!1,t.v),this._cutSinceFlip=!0):this._cut&&(this._flush(!0,t.v),this._cut=!1),S!==this.working&&(this.working=S,s&&s.push({type:S?"soil-enter":"soil-exit",x:this.x,z:this.z}));let b=0,v=this.flatSegments();for(let w=0;w<v.length;w++)b+=v[w].b-v[w].a;this.cutWidth=S?b:0,this.load=es(.55,1,this.lower)*(b/r.width)}_flush(t,e){let n=this.x-this._lx,s=this.z-this._lz,r=Math.hypot(n,s),o=Math.abs(this.yaw-this._lyaw);if(!t&&r<_i.strokeDist&&o<_i.strokeAngle||r<1e-5&&o<1e-5)return;let a=this._lyaw,l=this.yaw,c=Math.cos(a),h=-Math.sin(a),f=Math.cos(l),d=-Math.sin(l),u=(a+l)*.5,p=-Math.sin(u),x=-Math.cos(u),m=n*p+s*x,g=(f-c)*p+(d-h)*x,_=Math.abs(g)>1e-12?-m/g:1/0,M=this.s,y=this.s+r,S=this._cutSegs;for(let b=0;b<S.length;b++){let v=S[b].a,w=S[b].b;_>v+.02&&_<w-.02?(this._push(v,_,c,h,f,d,M,y,e,m+v*g<0),this._push(_,w,c,h,f,d,M,y,e,m+w*g<0)):this._push(v,w,c,h,f,d,M,y,e,m+(v+w)*.5*g<0)}this.s=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw}_push(t,e,n,s,r,o,a,l,c,h){this._strokes.push({l0:{x:this._lx+t*n,z:this._lz+t*s},r0:{x:this._lx+e*n,z:this._lz+e*s},l1:{x:this.x+t*r,z:this.z+t*o},r1:{x:this.x+e*r,z:this.z+e*o},a:t,b:e,s0:a,s1:l,passId:this.passId,side:this.side,def:this.def,v:c,back:h})}};var Ac=class{constructor(){this.cap=4096,this.px=new Float64Array(this.cap),this.pz=new Float64Array(this.cap),this.ps=new Float32Array(this.cap),this.pass=new Int32Array(this.cap),this.nxt=new Int32Array(this.cap),this.prv=new Int32Array(this.cap),this.buckets=new Map,this.reset()}reset(){this.n=0,this.buckets.clear(),this._last=[-1,-1],this._lastPass=[-1,-1]}_grow(){let t=this.cap*2;for(let e of["px","pz","ps","pass","nxt","prv"]){let n=new this[e].constructor(t);n.set(this[e]),this[e]=n}this.cap=t}add(t,e,n,s,r,o){let a=this._last[e];if(this._lastPass[e]!==t&&(a=-1),a>=0){let c=n-this.px[a],h=s-this.pz[a];if(c*c+h*h<(o?.0025:.16))return}this.n>=this.cap&&this._grow();let l=this.n++;if(this.px[l]=n,this.pz[l]=s,this.ps[l]=r,this.pass[l]=t,this.nxt[l]=-1,this.prv[l]=a,a>=0){this.nxt[a]=l;let c=Math.floor(this.px[a]/4)+4096<<13|Math.floor(this.pz[a]/4)+4096,h=this.buckets.get(c);h||(h=[],this.buckets.set(c,h)),h.push(a)}this._last[e]=l,this._lastPass[e]=t}};function Tc(){return{valid:!1,kind:"line",eTip:0,ov:0,dev:0,kff:0,eR:0,sinPsi:0,c:0,Ra:0,pole:-1,r:0,ahead:0,dT:0,sinT:0}}function y0(){return{L:{line:Tc(),orbit:Tc()},R:{line:Tc(),orbit:Tc()}}}var Pr={overlap:.1,ringOverlap:.1,boundaryOverlap:.1};function b0(i,t,e,n,s,r=-1,o=-1){let a=e.flatSegments(),l=a[0].a,c=a[a.length-1].b,h=t.yaw,f=t.x,d=t.z,u=-Math.sin(h),p=-Math.cos(h),x=Math.cos(h),m=-Math.sin(h),g=e.yaw,_=Math.cos(g),M=-Math.sin(g),y=-Math.sin(g),S=-Math.cos(g),b=t.def.rearAxleToHitch,v=e.def.hitchToWork,w=b+v,E=e.trailed,T=t.minRadius(0)*1.02,A=i.passEdges,R=e._cut?e.passId:-1,C=e.s;for(let P=0;P<2;P++){let L=P?c:l,N=P?1:-1,I=Math.abs(L),D=P?s.R:s.L,k=D.line,z=D.orbit;k.valid=!1,z.valid=!1;let G=e.x+L*_,X=e.z+L*M,q=N*_,B=N*M,Z=(rt,ht,_t,vt,Wt,Bt,wt,j)=>{let Mt=_t*x+vt*m>=0?1:-1,It=(f-Wt)*_t+(d-Bt)*vt-(wt-I);rt.valid=!0,rt.kind=ht,rt.eTip=j,rt.ov=wt,rt.dev=j-wt,rt.kff=0,rt.eR=It*Mt,rt.sinPsi=Mt*(u*_t+p*vt),rt.c=0,rt.Ra=0,rt.pole=-1},tt=(rt,ht,_t,vt,Wt,Bt,wt,j,Mt)=>{let It=(_t-f)*x+(vt-d)*m>0?1:-1,ft=Wt-wt*Bt,Xt=N===It,Pt;if(E){let Dt=Xt?ft+I:ft-I,dt=Dt*Dt+v*v-b*b;if(Dt<=0||dt<=0)return!1;Pt=Math.sqrt(dt)}else{let Dt=ft*ft-w*w;if(Dt<=0)return!1;Pt=Xt?I+Math.sqrt(Dt):Math.sqrt(Dt)-I}if(!(Pt>=T))return!1;let V=_t-f,Zt=vt-d,zt=Math.hypot(V,Zt);return zt<1e-6?!1:(rt.valid=!0,rt.kind=ht,rt.eTip=j,rt.ov=wt,rt.dev=j-wt,rt.kff=It/Pt,rt.eR=-It*(zt-Pt),rt.sinPsi=It*(u*V+p*Zt)/zt,rt.c=It,rt.Ra=Pt,rt.pole=Mt,rt.r=zt,rt.ahead=u*V+p*Zt,zt>Pt?(rt.dT=Math.sqrt(zt*zt-Pt*Pt),rt.sinT=Math.sin(Math.atan2(-V,-Zt)+It*Math.asin(Pt/zt)-h)):(rt.dT=0,rt.sinT=rt.sinPsi),!0)},et=n,nt=i.edges;for(let rt=0;rt<nt.length;rt++){let ht=nt[rt];if(q*ht.nx+B*ht.nz<.8)continue;let _t=(G-ht.x0)*ht.dx+(X-ht.z0)*ht.dz;if(_t<0||_t>ht.len)continue;let vt=(G-ht.x0)*ht.nx+(X-ht.z0)*ht.nz,Wt=Math.abs(vt-Pr.boundaryOverlap);Wt<et&&(et=Wt,Z(k,"edge",ht.nx,ht.nz,G-vt*ht.nx,X-vt*ht.nz,Pr.boundaryOverlap,vt))}if(A.n>1){let rt=n+.6,ht=Math.floor((G-rt)/4),_t=Math.floor((G+rt)/4),vt=Math.floor((X-rt)/4),Wt=Math.floor((X+rt)/4),Bt=-1,wt=0,j=0,Mt=0,It=0,ft=0,Xt=Pr.overlap;for(let Pt=ht;Pt<=_t;Pt++)for(let V=vt;V<=Wt;V++){let Zt=A.buckets.get(Pt+4096<<13|V+4096);if(Zt)for(let zt=0;zt<Zt.length;zt++){let Dt=Zt[zt],dt=A.nxt[Dt];if(A.pass[Dt]===R&&A.ps[Dt]>C-8)continue;let jt=A.px[dt]-A.px[Dt],Tt=A.pz[dt]-A.pz[Dt],Gt=jt*jt+Tt*Tt;if(Gt<1e-8)continue;let O=((G-A.px[Dt])*jt+(X-A.pz[Dt])*Tt)/Gt;if(O<0||O>1)continue;let F=1/Math.sqrt(Gt),K=Tt*F,ut=-jt*F,ct=K*q+ut*B;if(ct<0&&(K=-K,ut=-ut,ct=-ct),ct<.85)continue;let yt=A.px[Dt]+O*jt,bt=A.pz[Dt]+O*Tt,st=(G-yt)*K+(X-bt)*ut,at=Math.abs(st-Xt);if(at>=et)continue;let pt=(jt*y+Tt*S)*F>=0?F:-F,kt=yt+jt*pt*1.2,W=bt+Tt*pt*1.2,lt=i.stateAt(kt+K*.4,W+ut*.4);lt!==2&&lt!==4||i.stateAt(kt-K*.5,W-ut*.5)===1&&(et=at,Bt=Dt,wt=K,j=ut,Mt=yt,It=bt,ft=st)}}if(Bt>=0){let Pt=Bt,V=Bt;for(let zt=0;zt<5;zt++)A.prv[Pt]>=0&&(Pt=A.prv[Pt]),A.nxt[V]>=0&&(V=A.nxt[V]);let Zt=!1;if(Pt!==Bt&&V!==Bt){let zt=A.px[Pt],Dt=A.pz[Pt],dt=A.px[Bt],jt=A.pz[Bt],Tt=A.px[V],Gt=A.pz[V],O=(dt-zt)*(Gt-Dt)-(jt-Dt)*(Tt-zt),F=Math.hypot(dt-zt,jt-Dt),K=Math.hypot(Tt-dt,Gt-jt),ut=Math.hypot(Tt-zt,Gt-Dt),ct=2*O/(F*K*ut+1e-12);if(Math.abs(ct)>1/150){let yt=2*(zt*(jt-Gt)+dt*(Gt-Dt)+Tt*(Dt-jt)),bt=zt*zt+Dt*Dt,st=dt*dt+jt*jt,at=Tt*Tt+Gt*Gt,pt=(bt*(jt-Gt)+st*(Gt-Dt)+at*(Dt-jt))/yt,kt=(bt*(Tt-dt)+st*(zt-Tt)+at*(dt-zt))/yt,W=Math.hypot(Mt-pt,It-kt),lt=wt*(pt-Mt)+j*(kt-It)>0?1:-1;Zt=tt(k,"line",pt,kt,W,lt,Xt,ft,-1)}}Zt||Z(k,"line",wt,j,Mt,It,Xt,ft)}}let mt=i.obstacles,Et=24;for(let rt=0;rt<mt.length;rt++){let ht=mt[rt],_t=ht.x-G,vt=ht.z-X,Wt=Math.hypot(_t,vt);if(Wt<1e-6)continue;let Bt=ht.keepR-Wt,wt=Math.abs(Bt-Pr.ringOverlap);if(r===rt&&o===P){if(wt<26&&tt(z,"orbit",ht.x,ht.z,ht.keepR,1,Pr.ringOverlap,Bt,rt))break;continue}Wt>ht.keepR+Et+1||q*_t+B*vt<=0||wt<Et&&tt(z,"orbit",ht.x,ht.z,ht.keepR,1,Pr.ringOverlap,Bt,rt)&&(Et=wt)}}return s}var Ku=0,En=1,Ju=2,ju=3,hb=4,ub=5,ve=16,Rc=.08,Ke=1e-9,Cc=2,Ic=class{constructor(t){this.def=t,this.cell=.25;let e=t.polygon,n=1/0,s=-1/0,r=1/0,o=-1/0;for(let[h,f]of e)h<n&&(n=h),h>s&&(s=h),f<r&&(r=f),f>o&&(o=f);this.bounds={minX:n,maxX:s,minZ:r,maxZ:o};let a=this.cell;this.minX=Math.floor(n/a)*a-a,this.minZ=Math.floor(r/a)*a-a,this.nx=Math.ceil((s-this.minX)/a)+1,this.nz=Math.ceil((o-this.minZ)/a)+1,this.state=new Uint8Array(this.nx*this.nz),this.bnx=Math.ceil(this.nx/ve),this.bnz=Math.ceil(this.nz/ve),this.blocks=new Int32Array(this.bnx*this.bnz);let l=0;for(let h=0;h<e.length;h++){let f=e[h],d=e[(h+1)%e.length];l+=f[0]*d[1]-d[0]*f[1]}let c=l>0?1:-1;this.edges=[];for(let h=0;h<e.length;h++){let f=e[h],d=e[(h+1)%e.length],u=Math.hypot(d[0]-f[0],d[1]-f[1]),p=(d[0]-f[0])/u,x=(d[1]-f[1])/u;this.edges.push({x0:f[0],z0:f[1],x1:d[0],z1:d[1],dx:p,dz:x,len:u,nx:x*c,nz:-p*c})}this.obstacles=t.obstacles||[],this.passEdges=new Ac,this._res={fresh:0,overlap:0,optional:0},this._init=null,this.dirtyRegion={x0:0,z0:0,x1:0,z1:0},this.reset()}reset(){let{nx:t,nz:e,cell:n,state:s}=this;if(this._init)s.set(this._init);else{let a=this.def.polygon,l=a.length,c=[];for(let h=0;h<e;h++){let f=this.minZ+(h+.5)*n;c.length=0;for(let d=0;d<l;d++){let u=a[d],p=a[(d+1)%l];u[1]>f!=p[1]>f&&c.push(u[0]+(f-u[1])/(p[1]-u[1])*(p[0]-u[0]))}c.sort((d,u)=>d-u);for(let d=0;d+1<c.length;d+=2){let u=Math.max(0,Math.ceil((c[d]-this.minX)/n-.5)),p=Math.min(t-1,Math.floor((c[d+1]-this.minX)/n-.5-1e-12));for(let x=u;x<=p;x++)s[h*t+x]=En}}for(let h of this.obstacles){let f=h.keepR,d=Math.max(0,Math.floor((h.x-f-this.minX)/n)),u=Math.min(t-1,Math.ceil((h.x+f-this.minX)/n)),p=Math.max(0,Math.floor((h.z-f-this.minZ)/n)),x=Math.min(e-1,Math.ceil((h.z+f-this.minZ)/n));for(let m=p;m<=x;m++)for(let g=d;g<=u;g++){let _=this.minX+(g+.5)*n-h.x,M=this.minZ+(m+.5)*n-h.z,y=_*_+M*M,S=m*t+g;s[S]!==Ku&&(y<h.towerR*h.towerR?s[S]=ub:y<f*f&&(s[S]=ju))}}this._init=s.slice()}this.blocks.fill(0);let r=0;for(let a=0;a<e;a++)for(let l=0;l<t;l++)s[a*t+l]===En&&(r++,this.blocks[(a/ve|0)*this.bnx+(l/ve|0)]++);this.required=r,this.remaining=r,this.requiredArea=r*n*n,this.version=0,this._patchVersion=-1,this._patches=[],this._coreVersion=-1,this._core=!0,this.dirty=!0;let o=this.dirtyRegion;o.x0=0,o.z0=0,o.x1=t-1,o.z1=e-1,this.passEdges.reset()}clearDirty(){this.dirty=!1;let t=this.dirtyRegion;t.x0=this.nx,t.z0=this.nz,t.x1=-1,t.z1=-1}get progress(){return this.required?1-this.remaining/this.required:1}get remainingArea(){return this.remaining*this.cell*this.cell}stateAt(t,e){let n=Math.floor((t-this.minX)/this.cell),s=Math.floor((e-this.minZ)/this.cell);return n<0||s<0||n>=this.nx||s>=this.nz?Ku:this.state[s*this.nx+n]}tillable(t,e){let n=this.stateAt(t,e);return n===En||n===ju}inside(t,e){let n=this.def.polygon,s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r][0],l=n[r][1],c=n[o][0],h=n[o][1];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s)}return s}paint(t){let e=this._res;e.fresh=0,e.overlap=0,e.optional=0;let n=this.cell,s=this.nx,r=this.nz,o=this.minX,a=this.minZ,l=this.state,c=t.l0.x,h=t.l0.z,f=t.r0.x,d=t.r0.z,u=t.r1.x,p=t.r1.z,x=t.l1.x,m=t.l1.z,g=f-c,_=d-h,M=Math.hypot(g,_);M>1e-9&&(g*=Rc/M,_*=Rc/M,c-=g,h-=_,f+=g,d+=_),g=u-x,_=p-m,M=Math.hypot(g,_),M>1e-9&&(g*=Rc/M,_*=Rc/M,x-=g,m-=_,u+=g,p+=_);let y=Math.min(h,d,p,m),S=Math.max(h,d,p,m),b=Math.ceil((y-a)/n-.5-Ke),v=Math.floor((S-a)/n-.5+Ke);b<0&&(b=0),v>r-1&&(v=r-1);let w=0,E=0,T=0,A=s,R=-1;for(let P=b;P<=v;P++){let L=a+(P+.5)*n,N=1/0,I=-1/0,D;if(h<=L+Ke&&d>=L-Ke||d<=L+Ke&&h>=L-Ke)if(Math.abs(d-h)<1e-12)c<N&&(N=c),c>I&&(I=c),f<N&&(N=f),f>I&&(I=f);else{let B=(L-h)/(d-h);B=B<0?0:B>1?1:B,D=c+B*(f-c),D<N&&(N=D),D>I&&(I=D)}if(d<=L+Ke&&p>=L-Ke||p<=L+Ke&&d>=L-Ke)if(Math.abs(p-d)<1e-12)f<N&&(N=f),f>I&&(I=f),u<N&&(N=u),u>I&&(I=u);else{let B=(L-d)/(p-d);B=B<0?0:B>1?1:B,D=f+B*(u-f),D<N&&(N=D),D>I&&(I=D)}if(p<=L+Ke&&m>=L-Ke||m<=L+Ke&&p>=L-Ke)if(Math.abs(m-p)<1e-12)u<N&&(N=u),u>I&&(I=u),x<N&&(N=x),x>I&&(I=x);else{let B=(L-p)/(m-p);B=B<0?0:B>1?1:B,D=u+B*(x-u),D<N&&(N=D),D>I&&(I=D)}if(m<=L+Ke&&h>=L-Ke||h<=L+Ke&&m>=L-Ke)if(Math.abs(h-m)<1e-12)x<N&&(N=x),x>I&&(I=x),c<N&&(N=c),c>I&&(I=c);else{let B=(L-m)/(h-m);B=B<0?0:B>1?1:B,D=x+B*(c-x),D<N&&(N=D),D>I&&(I=D)}if(I<N)continue;let k=Math.ceil((N-o)/n-.5-Ke),z=Math.floor((I-o)/n-.5+Ke);if(k<0&&(k=0),z>s-1&&(z=s-1),z<k)continue;let G=P*s,X=(P/ve|0)*this.bnx,q=!1;for(let B=k;B<=z;B++){let Z=l[G+B];Z===En?(l[G+B]=Ju,w++,this.blocks[X+(B/ve|0)]--,q=!0):Z===Ju?E++:Z===ju&&(l[G+B]=hb,T++,q=!0)}if(q){k<A&&(A=k),z>R&&(R=z);let B=this.dirtyRegion;P<B.z0&&(B.z0=P),P>B.z1&&(B.z1=P)}}if(w||T){this.remaining-=w,this.version++,this.dirty=!0;let P=this.dirtyRegion;A<P.x0&&(P.x0=A),R>P.x1&&(P.x1=R)}let C=n*n;return e.fresh=w*C,e.overlap=E*C,e.optional=T*C,e}remainingPatches(){if(this._patchVersion===this.version)return this._patches;this._patchVersion=this.version;let{bnx:t,bnz:e,blocks:n,cell:s,nx:r,nz:o,state:a}=this,l=[];if(this.remaining>0){let c=this.remaining<this.required*.25,h=[];if(c){let f=r+1>>1,d=o+1>>1,u=this._occ||(this._occ=new Uint8Array(f*d));u.fill(0);for(let p=0;p<n.length;p++){if(!n[p])continue;let x=p%t,m=p/t|0,g=Math.min(r,(x+1)*ve),_=Math.min(o,(m+1)*ve);for(let M=m*ve;M<_;M++)for(let y=x*ve;y<g;y++)a[M*r+y]===En&&(u[(M>>1)*f+(y>>1)]=1)}for(let p=0;p<u.length;p++){if(u[p]!==1)continue;let x=0,m=0,g=0,_=1/0,M=-1/0,y=1/0,S=-1/0;for(h.push(p),u[p]=2;h.length;){let b=h.pop(),v=b%f,w=b/f|0;for(let E=w*2;E<w*2+2&&E<o;E++)for(let T=v*2;T<v*2+2&&T<r;T++)a[E*r+T]===En&&(x++,m+=T,g+=E,T<_&&(_=T),T>M&&(M=T),E<y&&(y=E),E>S&&(S=E));for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){let A=v+T,R=w+E;if(A<0||R<0||A>=f||R>=d)continue;let C=R*f+A;u[C]===1&&(u[C]=2,h.push(C))}}l.push({x:this.minX+(m/x+.5)*s,z:this.minZ+(g/x+.5)*s,area:x*s*s,minX:this.minX+_*s,maxX:this.minX+(M+1)*s,minZ:this.minZ+y*s,maxZ:this.minZ+(S+1)*s})}}else{let f=new Uint8Array(t*e);for(let d=0;d<n.length;d++){if(!n[d]||f[d])continue;let u=0,p=0,x=0,m=1/0,g=-1/0,_=1/0,M=-1/0;for(h.push(d),f[d]=1;h.length;){let y=h.pop(),S=y%t,b=y/t|0,v=n[y];u+=v,p+=v*(S*ve+ve/2-.5),x+=v*(b*ve+ve/2-.5),S*ve<m&&(m=S*ve),S*ve+ve-1>g&&(g=S*ve+ve-1),b*ve<_&&(_=b*ve),b*ve+ve-1>M&&(M=b*ve+ve-1);for(let w=-1;w<=1;w++)for(let E=-1;E<=1;E++){let T=S+E,A=b+w;if(T<0||A<0||T>=t||A>=e)continue;let R=A*t+T;n[R]&&!f[R]&&(f[R]=1,h.push(R))}}l.push({x:this.minX+(p/u+.5)*s,z:this.minZ+(x/u+.5)*s,area:u*s*s,minX:this.minX+m*s,maxX:this.minX+(g+1)*s,minZ:this.minZ+_*s,maxZ:this.minZ+(M+1)*s})}}l.sort((f,d)=>d.area-f.area)}return this._patches=l,l}hasCore(){if(this._coreVersion===this.version)return this._core;this._coreVersion=this.version;let{nx:t,nz:e,state:n,bnx:s,blocks:r}=this,o=!1;t:for(let a=0;a<r.length;a++){if(!r[a])continue;let l=a%s,c=a/s|0,h=Math.min(t,(l+1)*ve),f=Math.min(e,(c+1)*ve);for(let d=c*ve;d<f;d++)for(let u=l*ve;u<h;u++){if(n[d*t+u]!==En)continue;let p=!0;for(let x=-Cc;x<=Cc&&p;x++){let m=d+x;if(!(m<0||m>=e))for(let g=-Cc;g<=Cc;g++){let _=u+g;if(_<0||_>=t)continue;let M=n[m*t+_];if(M!==En&&M!==Ku){p=!1;break}}}if(p){o=!0;break t}}}return this._core=o,o}canFinish(){return this.remaining===0||this.progress>=.995&&!this.hasCore()}finishSlivers(){let{nx:t,nz:e,state:n,bnx:s,blocks:r,cell:o}=this,a=[];for(let l=0;l<r.length;l++){if(!r[l])continue;let c=l%s,h=l/s|0,f=Math.min(t,(c+1)*ve),d=Math.min(e,(h+1)*ve);for(let u=h*ve;u<d;u++){let p=-1;for(let x=c*ve;x<=f;x++)if(x<f&&n[u*t+x]===En)n[u*t+x]=Ju,p<0&&(p=x);else if(p>=0){let g=this.minX+p*o,_=this.minX+x*o,M=this.minZ+u*o,y=M+o;a.push({l0:{x:g,z:y},r0:{x:_,z:y},l1:{x:g,z:M},r1:{x:_,z:M},a:0,b:_-g,s0:0,s1:o,passId:-1,side:1,def:null,v:0,sliver:!0}),p=-1}}r[l]=0}if(a.length){this.remaining=0,this.version++,this.dirty=!0;let l=this.dirtyRegion;l.x0=0,l.z0=0,l.x1=t-1,l.z1=e-1}return a}};var ni={soft:{capE:.9,capPsi:Math.sin(8*Math.PI/180),Ld:4.5,trim:.3,inLo:.1,inHi:.3,orbE:1,orbPsi:Math.sin(16*Math.PI/180),orbAhead:14,orbIn:1.2,orbOut:2,landE:2.5,landPsi:Math.sin(22*Math.PI/180),landTrim:.55,rise:.22},gps:{capE:2.5,capPsi:Math.sin(25*Math.PI/180),Ld:3.6,trim:.75,inLo:.35,inHi:.7,orbE:2.2,orbPsi:Math.sin(28*Math.PI/180),orbAhead:22,orbIn:2,orbOut:4,landE:0,landPsi:0,landTrim:.75,rise:.15},zeta:1,lockout:.35,hyst:1.6,orbitHold:.14,landMemory:3,orbitFb:.55},Pc=class{constructor(t){this.field=t,this.mode="soft",this.sense=y0(),this.state={engaged:!1,side:"L",kind:"line",error:0,strength:0,dev:0,tracking:!1,ready:!1},this.reset()}reset(){this._lock=0,this._orbAbeam=!1,this._inSign=0,this._inT=99,this._orbJoined=!1,this._orbHold=0,this._orbPole=-1,this._orbLatch=!1,this._cmd=0,this._side="",this._kind="";let t=this.state;t.engaged=!1,t.strength=0,t.error=0,t.dev=0,t.tracking=!1}step(t,e,n,s){let r=this.state,o=this.mode,a=o==="gps"?ni.gps:ni.soft,l=this._kind==="orbit"&&r.strength>.3,c=b0(this.field,e,n,Math.max(a.capE*ni.hyst,a.landE+.3),this.sense,l?this._orbPole:-1,l?this._side==="R"?1:0:-1),h=le(+t.steer||0,-1,1),f=Math.abs(h),d=o!=="off"&&e.v>.5&&!t.pilot,u=null,p="",x=!1,m=!1;for(let A=0;A<2;A++){let R=A?"R":"L",C=c[R].orbit;if(!C.valid)continue;let P=this._kind==="orbit"&&this._orbPole===C.pole&&r.strength>.3,L=Math.sqrt(Math.max(0,C.r*C.r-C.ahead*C.ahead))-C.Ra,N=C.ahead>0&&C.r>C.Ra,I=L>-a.orbIn&&L<a.orbOut,D=Math.abs(e.steer)<1.5*Math.abs(e.steerFor(C.kff))+.03,k=P?Math.abs(C.eR)<3.5&&Math.abs(C.sinPsi)<.5||N&&C.ahead<a.orbAhead*1.3&&L>-2.5&&L<4.5:(Math.abs(C.dev)<a.orbE||Math.abs(C.eR)<a.orbE)&&Math.abs(C.sinPsi)<a.orbPsi||N&&D&&I&&C.ahead<a.orbAhead,z=h*C.c;z>.12&&(m=!0);let G=z>.12&&(P||this._orbHold>=ni.orbitHold)||o==="gps"&&P&&this._orbLatch&&z>-.1;k&&G&&(!u||Math.abs(C.eR)<Math.abs(u.eR))&&(u=C,p=R,x=!0)}this._orbHold=m?this._orbHold+s:0;let g=null,_="",M=!1;f>.3?(this._inSign=h>0?1:-1,this._inT=0):this._inT+=s;for(let A=0;A<2;A++){let R=A?"R":"L",C=c[R].line;C.valid&&(!g||Math.abs(C.dev)<Math.abs(g.dev)*(this._side===_?.6:1))&&(g=C,_=R)}if(!u&&g){let A=this._kind!=="orbit"&&this._side===_&&r.strength>.3,R=A?ni.hyst:1;Math.abs(g.eR)<a.capE*R&&Math.abs(g.sinPsi)<a.capPsi*R&&Math.abs(g.dev)<a.capE*R?(u=g,p=_):g.eR*g.sinPsi<0&&Math.abs(g.eR)<a.landE&&Math.abs(g.sinPsi)<a.landPsi&&Math.abs(g.sinPsi)>Math.abs(g.eR)/16&&(A||this._inT<ni.landMemory&&this._inSign*g.eR<0)&&(u=g,p=_,M=!0)}f>a.inHi&&!x?this._lock=ni.lockout:this._lock>0&&(this._lock-=s);let y=0;d&&u&&(x?y=1:(this._lock<=0||M)&&(y=1-es(a.inLo,a.inHi,f)));let S=u?x?"orbit":u.kind:this._kind,b=u?p:this._side;u&&r.strength>0&&(S!==this._kind||b!==this._side)&&S==="orbit"!=(this._kind==="orbit")&&(r.strength=0);let v=r.strength;r.strength+=(y-v)*Ls(s,y>v?x||M?.1:a.rise:this._kind==="orbit"?.12:.05),r.strength<.001&&y===0&&(r.strength=0);let w=h;if(u){let A=a.Ld,R=(x?.3:.6)*A,C=le(u.eR,-R,R)/(A*A)+2*ni.zeta*u.sinPsi/A,P=u.kff-(x?le(C,-ni.orbitFb*Math.abs(u.kff),ni.orbitFb*Math.abs(u.kff)):C);if(x){(this._kind!=="orbit"||this._orbPole!==u.pole)&&(this._orbJoined=!1,this._orbAbeam=!1);let D=Math.abs(e.v),k=e.def.steerRate/(1+D/15*(D/15)),z=D*(.1+.5*Math.abs(e.steerFor(u.kff))/k),G=Math.abs(u.sinT)*14>u.dT,X=G?u.ahead:u.dT;u.ahead>0&&u.r>u.Ra+.02&&X>.5*z||(this._orbJoined=!0),this._orbJoined||(P=u.kff*(1-es(.5*z,1.5*z,X))-(G?0:le(2*ni.zeta*u.sinT/A,-.07,.07)))}let L=e.lockAt(e.v),N=e.steerFor(P)/L,I=M?a.landTrim:a.trim;this._cmd=x?le(N,-1,1):le(N,-I,I),this._side=p,this._kind=x?"orbit":u.kind,x&&(this._orbPole=u.pole,this._orbLatch=!0)}else r.strength===0&&(this._kind="",this._side="",this._orbLatch=!1);!x&&this._kind==="orbit"&&o!=="gps"&&(this._orbLatch=!1),r.strength>0&&(this._kind==="orbit"?w=h+(this._cmd-h)*r.strength:w=le(h+this._cmd*r.strength,-1,1),t.steer=w,t.analog=!0);let E=A=>A.valid&&Math.abs(A.dev)<2,T=x?u:g||(E(c.L.orbit)?c.L.orbit:E(c.R.orbit)?c.R.orbit:null);return r.engaged=r.strength>.5,r.ready=o!=="off"&&!!u,r.tracking=!!T&&Math.abs(T.dev)<1.5,T?(r.side=x?p:g?_:T===c.L.orbit?"L":"R",r.kind=T.kind,r.error=T.eTip,r.dev=T.dev):(r.error=0,r.dev=0),w}};var Lr={lineLen:20,lineTol:.45,streakAt:.8,orbitTouch:1.2,orbitKeep:4,ringBand:.75,cornerR:3,cornerRun:12,cornerLeave:14},Qu=[.25,.5,.75,.9];var M0=i=>i>=.92?"PERFECT":i>=.78?"GREAT":i>=.55?"GOOD":"OK",Lc=class{constructor(t){this.field=t,this.stats={area:0,overlapArea:0,efficiency:1,lineAccuracy:1,streak:0,bestStreak:0,multiplier:1,points:0,corners:0,orbits:0,time:0,distance:0,lines:0,bumps:0};let e=t,n=e.cell,s=Lr.cornerR,r=e.edges,o=r.length;this.corners=e.def.polygon.map(([a,l],c)=>{let h=r[c],f=r[(c+o-1)%o],d=[],u=Math.max(0,Math.floor((a-2*s-e.minX)/n)),p=Math.min(e.nx-1,Math.ceil((a+2*s-e.minX)/n)),x=Math.max(0,Math.floor((l-2*s-e.minZ)/n)),m=Math.min(e.nz-1,Math.ceil((l+2*s-e.minZ)/n));for(let g=x;g<=m;g++)for(let _=u;_<=p;_++){let M=e.minX+(_+.5)*n,y=e.minZ+(g+.5)*n,S=-((M-h.x0)*h.nx+(y-h.z0)*h.nz),b=-((M-f.x0)*f.nx+(y-f.z0)*f.nz);S>0&&S<s&&b>0&&b<s&&e.state[g*e.nx+_]===En&&d.push(g*e.nx+_)}return{x:a,z:l,cells:d,eA:h,eB:f,done:d.length===0,sum:[0,0],len:[0,0],at:[-9,-9],best:[1/0,1/0],filled:!1}}),this.orb=e.obstacles.map(a=>{let l=[],c=a.keepR+Lr.ringBand,h=Math.max(0,Math.floor((a.x-c-e.minX)/n)),f=Math.min(e.nx-1,Math.ceil((a.x+c-e.minX)/n)),d=Math.max(0,Math.floor((a.z-c-e.minZ)/n)),u=Math.min(e.nz-1,Math.ceil((a.z+c-e.minZ)/n));for(let p=d;p<=u;p++)for(let x=h;x<=f;x++)Math.hypot(e.minX+(x+.5)*n-a.x,e.minZ+(p+.5)*n-a.z)<c&&e.state[p*e.nx+x]===En&&l.push(p*e.nx+x);return{ang:0,last:0,on:!1,gap:0,started:!1,n:0,k:0,dev:new Float32Array(1024),cells:l}}),this.reset()}reset(){let t=this.stats;t.area=0,t.overlapArea=0,t.efficiency=1,t.lineAccuracy=1,t.streak=0,t.bestStreak=0,t.multiplier=1,t.points=0,t.corners=0,t.orbits=0,t.time=0,t.distance=0,t.lines=0,t.bumps=0,this._workD=0,this._lineD=0,this._lineGap=0,this._lineAbs=0,this._lineSigned=0,this._qSum=0,this._qLen=0,this._mile=0,this._cornerT=0;for(let e of this.corners)e.done=e.cells.length===0,e.filled=!1,e.sum[0]=e.sum[1]=e.len[0]=e.len[1]=0,e.at[0]=e.at[1]=-9,e.best[0]=e.best[1]=1/0;for(let e of this.orb)e.ang=0,e.on=!1,e.gap=0,e.n=0,e.k=0,e.started=!1}_endLine(t,e,n,s){let r=Lr,o=this.stats;if(this._lineD>=(s?r.lineLen*.5:r.lineLen)){let a=this._lineAbs/this._lineD,l=le(1-a/r.lineTol,0,1);this._qSum+=l*this._lineD,this._qLen+=this._lineD,o.lineAccuracy=this._qSum/this._qLen,o.lines++,l>=r.streakAt?(o.streak++,o.streak>o.bestStreak&&(o.bestStreak=o.streak)):o.streak=0,o.multiplier=1+Math.min(o.streak,10)*.1,o.points+=Math.round(40*l*o.multiplier),t.push({type:"line",x:e,z:n,quality:l,error:this._lineSigned/this._lineD,streak:o.streak}),this._lineD=0,this._lineAbs=0,this._lineSigned=0}else s&&(this._lineD=0,this._lineAbs=0,this._lineSigned=0)}step(t,e,n){let s=this.stats,r=this.field,o=t.vehicle,a=t.implement,l=Lr;s.time+=e;let c=Math.abs(o.v)*e;s.distance+=c,(t.fresh||t.overlap)&&(s.area+=t.fresh,s.overlapArea+=t.overlap,s.efficiency=s.area/(s.area+s.overlapArea||1),s.points+=t.fresh*s.multiplier);let h=a.working,f=t.assist.sense,d=null;if(h){let _=f.L.line,M=f.R.line;_.valid&&Math.abs(_.dev)<1&&(d=_),M.valid&&Math.abs(M.dev)<1&&(!d||Math.abs(M.dev)<Math.abs(d.dev))&&(d=M)}d?(this._lineD+=c,this._lineAbs+=Math.abs(d.dev)*c,this._lineSigned+=d.dev*c,this._lineGap=0,this._lineD>=l.lineLen&&this._endLine(n,a.x,a.z,!1)):this._lineD>0&&(this._lineGap+=e,(this._lineGap>.6||!h)&&this._endLine(n,a.x,a.z,!0));let u=r.obstacles;for(let _=0;_<u.length;_++){let M=u[_],y=this.orb[_],S=o.x-M.x,b=o.z-M.z;if(!y.on&&S*S+b*b>1600)continue;let v=f.L.orbit.valid&&f.L.orbit.pole===_?f.L.orbit:f.R.orbit.valid&&f.R.orbit.pole===_?f.R.orbit:null,w=v?Math.abs(v.dev):1/0,E=y.on||(M.x-a.x)*-Math.sin(a.yaw)+(M.z-a.z)*-Math.cos(a.yaw)<o.def.rearAxleToHitch+a.def.hitchToWork+1,T=h&&E&&(y.on?w<l.orbitKeep:w<l.orbitTouch),A=Math.atan2(b,S);T?(y.on?y.ang+=vi(A-y.last):(y.on=!0,y.ang=0,y.n=0,y.k=0,y.started=!1),y.gap=0,(y.k++&3)===0&&y.n<y.dev.length&&(y.dev[y.n++]=w),!y.started&&Math.abs(y.ang)>.5&&(y.started=!0,n.push({type:"orbit-start",x:M.x,z:M.z,pole:_})),Math.abs(y.ang)>=2*Math.PI+1.2&&this._endOrbit(_,n)):y.on&&(y.gap+=e,y.ang+=vi(A-y.last),y.gap>.5&&this._endOrbit(_,n)),y.last=A}this._cornerT-=e;let p=this._cornerT<=0;p&&(this._cornerT=.25);let x=a.flatSegments(),m=Math.cos(a.yaw),g=-Math.sin(a.yaw);for(let _=0;_<this.corners.length;_++){let M=this.corners[_];if(M.done)continue;let y=a.x-M.x,S=a.z-M.z,b=y*y+S*S;if(b>1600){M.filled&&p&&this._cornerDone(M,1,n);continue}if(h&&c>0)for(let v=0;v<2;v++){let w=v?x[x.length-1].b:x[0].a,E=a.x+w*m,T=a.z+w*g;for(let A=0;A<2;A++){let R=A?M.eB:M.eA,C=A?R.len-((E-R.x0)*R.dx+(T-R.z0)*R.dz):(E-R.x0)*R.dx+(T-R.z0)*R.dz;if(C<-1.5||C>l.cornerRun)continue;let P=Math.abs((E-R.x0)*R.nx+(T-R.z0)*R.nz-.1);P<1.5&&(s.time-M.at[A]>1&&this._cornerVisit(M,A),M.sum[A]+=P*c,M.len[A]+=c,M.at[A]=s.time)}}if(p){if(!M.filled){let v=0;for(let w=0;w<M.cells.length;w++)r.state[M.cells[w]]===En&&v++;v<=M.cells.length*.03&&(M.filled=!0)}M.filled&&(!h||b>l.cornerLeave*l.cornerLeave)&&this._cornerDone(M,1,n)}}for(;this._mile<Qu.length&&r.progress>=Qu[this._mile];)n.push({type:"milestone",x:o.x,z:o.z,pct:Math.round(Qu[this._mile]*100)}),this._mile++}_cornerDone(t,e,n){let s=this.stats;t.done=!0,this._cornerVisit(t,0),this._cornerVisit(t,1);let r=Math.min(t.best[0],t.best[1])===1/0?null:Math.min(t.best[0],t.best[1]),o=r===null?.25:le(1-(r-.05)/.45,0,1),a=e*(.3+.7*o);s.corners++,s.points+=Math.round(100*a*s.multiplier),n.push({type:"corner",x:t.x,z:t.z,quality:a,label:M0(a),fill:e,flush:r})}_cornerVisit(t,e){if(t.len[e]>=4){let n=t.sum[e]/t.len[e];n<t.best[e]&&(t.best[e]=n)}t.sum[e]=0,t.len[e]=0}finalCorners(t){let e=this.field;for(let n of this.corners){if(n.done)continue;let s=0;for(let o=0;o<n.cells.length;o++)e.state[n.cells[o]]===En&&s++;let r=1-s/n.cells.length;if(r<.4){n.done=!0;continue}this._cornerDone(n,n.filled?1:r,t)}}_endOrbit(t,e){let n=this.orb[t],s=this.field.obstacles[t],r=this.stats,o=this.field,a=Math.abs(n.ang)/(2*Math.PI);if(a>=.4&&n.n>4){let l=n.dev.subarray(0,n.n).slice().sort(),c=0,h=0,f=Math.max(1,Math.floor(n.n*.8));for(let y=0;y<n.n;y++)c+=l[y]*l[y],y<f&&(h+=l[y]*l[y]);let d=Math.sqrt(c/n.n),u=Math.sqrt(h/f),p=a>=.97,x=le(1-(u-.03)/.5,0,1),m=le(1-d/1.2,0,1),g=1;if(n.cells.length){let y=0;for(let S=0;S<n.cells.length;S++)o.state[n.cells[S]]===En&&y++;g=1-y/n.cells.length}let _=le((g-.85)/.145,0,1),M=p?.45*x+.35*_+.2*m:.7*x+.3*m;p&&r.orbits++,r.points+=Math.round(300*M*Math.min(1,a)*r.multiplier),e.push({type:"orbit",x:s.x,z:s.z,pole:t,quality:M,label:p?M0(M):"ARC",turns:Math.min(1,a),rms:d,ring:g})}n.on=!1,n.ang=0,n.gap=0,n.started=!1,n.n=0}};var ns=25,Dc=class{constructor(t){this.field=t,this._cool=0,this.contact=!1}reset(){this._cool=0,this.contact=!1}step(t,e,n,s){let r=this.field.obstacles,o=t.def;this._cool>0&&(this._cool-=n);let a=!1,l=0,c=0,h=0,f=t.yaw,d=-Math.sin(f),u=-Math.cos(f),p=o.width*.5,x=o.wheelbase+o.frontOverhang-p,m=Math.min(0,p-o.rearAxleToHitch);for(let y=0;y<r.length;y++){let S=r[y],b=S.x-t.x,v=S.z-t.z;if(b*b+v*v>1600)continue;{let B=le(b*d+v*u,m,x),Z=t.x+d*B,tt=t.z+u*B,et=Z-S.x,nt=tt-S.z,mt=Math.hypot(et,nt),Et=S.towerR+p-mt;if(Et>0&&mt>1e-6){let rt=et/mt,ht=nt/mt;t.x+=rt*Et,t.z+=ht*Et;let _t=-(d*rt+u*ht)*t.v,vt=B*(u*rt-d*ht);Math.abs(vt)>.5&&(t.yaw+=le(.3*Et/vt,-.02,.02)),_t>0&&(t.v*=Math.max(0,1-4*n*Math.min(1,_t/Math.max(.5,Math.abs(t.v))))),a=!0,l=Math.max(l,_t),c=Z,h=tt}}let w=e.flatSegments(),E=w[0].a,T=w[w.length-1].b,A=e.def.transportWidth*.5;E>-A&&(E=-A),T<A&&(T=A);let R=e.trailed?e.yaw:t.yaw,C=Math.cos(R),P=-Math.sin(R),L,N;if(e.trailed)L=e.x,N=e.z;else{let B=o.rearAxleToHitch+e.def.hitchToWork;L=t.x-d*B,N=t.z-u*B}let I=le((S.x-L)*C+(S.z-N)*P,E,T),D=L+C*I,k=N+P*I,z=D-S.x,G=k-S.z,X=Math.hypot(z,G),q=S.towerR+.3-X;if(q>0&&X>1e-6){let B=z/X,Z=G/X,tt=D-t.x,et=k-t.z,nt=t.yawRate,mt=d*t.v+nt*et,Et=u*t.v-nt*tt,rt=-(mt*B+Et*Z),ht=et*B-tt*Z,_t=0;Math.abs(ht)>1.5&&(_t=le(.6*q/ht,-.012,.012),t.yaw+=_t);let vt=q-_t*ht;t.x+=B*vt,t.z+=Z*vt,e.trailed&&(e.x+=B*q,e.z+=Z*q),rt>0&&(t.v*=Math.max(0,1-3*n)),a=!0,l=Math.max(l,rt),c=D,h=k}}a&&!this.contact&&this._cool<=0&&l>.3&&(s.push({type:"bump",x:c,z:h,speed:l}),this._cool=.5),this.contact=a;let g=this.field.bounds,_=0,M=0;if(t.x<g.minX-ns?_=g.minX-ns-t.x:t.x>g.maxX+ns&&(_=g.maxX+ns-t.x),t.z<g.minZ-ns?M=g.minZ-ns-t.z:t.z>g.maxZ+ns&&(M=g.maxZ+ns-t.z),_!==0||M!==0){let y=1-Math.exp(-5*n),S=Math.hypot(_,M);t.x+=_*y,t.z+=M*y;let b=-(d*_+u*M)/S*Math.sign(t.v||1);b>0&&(t.v*=Math.max(0,1-Math.min(1,S/4)*5*n*b))}}};var S0=["off","soft","gps"],db=1.1,td=class{constructor(){this.reset()}reset(){this.cap=1024,this.n=0,this.steps=0,this.dt=Yu,this.at=new Uint32Array(this.cap),this.thr=new Float32Array(this.cap),this.steer=new Float32Array(this.cap),this.brake=new Float32Array(this.cap),this.flags=new Uint8Array(this.cap),this.teleports=[]}push(t,e,n,s){let r=this.n-1;if(r<0||this.thr[r]!==t||this.steer[r]!==e||this.brake[r]!==n||this.flags[r]!==s){if(this.n>=this.cap){let a=this.cap*2;for(let l of["at","thr","steer","brake","flags"]){let c=new this[l].constructor(a);c.set(this[l]),this[l]=c}this.cap=a}let o=this.n++;this.at[o]=this.steps,this.thr[o]=t,this.steer[o]=e,this.brake[o]=n,this.flags[o]=s}this.steps++}get duration(){return this.steps*this.dt}get bytes(){return this.n*17+this.teleports.length*32}},jo=class{constructor({fieldDef:t,tractorDef:e,implementDef:n,record:s=!0}){this.fieldDef=t,this.tractorDef=e,this.implementDef=n,this.vehicle=new Jo(e),this.implement=new Ds(n),this.field=new Ic(t),this.assist=new Pc(this.field),this.score=new Lc(this.field),this.collider=new Dc(this.field),this.events=[],this.strokes=[],this.recorder=s?new td:null,this.loadScale=le(n.minPower/e.power*db,0,3),this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1},this._ctx={vehicle:this.vehicle,implement:this.implement,assist:this.assist,field:this.field,fresh:0,overlap:0},this._pendFold=!1,this._pendLower=!1;let r=this,o=this.implement,a=this.vehicle,l=Ds.prototype,c=Jo.prototype;o.toggleFold=()=>{r._pendFold=!r._pendFold},o.toggleLower=()=>{r._pendLower=!r._pendLower},o.setFold=h=>{!!h!=!!(o.targetUnfold^(r._pendFold?1:0))&&(r._pendFold=!r._pendFold)},o.setLower=h=>{!!h!=!!(o.targetLower^(r._pendLower?1:0))&&(r._pendLower=!r._pendLower)},a.reset=h=>{c.reset.call(a,h),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"vehicle",x:h.x,z:h.z,yaw:h.yaw||0})},o.reset=h=>{l.reset.call(o,h||a),r.assist.reset(),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"implement"})},this.reset()}reset(){this._quiet=!0,this.field.reset(),this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle),this._quiet=!1,this.assist.reset(),this.score.reset(),this.collider.reset(),this.events.length=0,this.strokes.length=0,this.time=0,this.stepCount=0,this.finished=!1,this._finCheck=0,this._freshT=0,this._pendFold=!1,this._pendLower=!1,this.recorder&&this.recorder.reset()}toggleFold(){this.implement.toggleFold()}toggleLower(){this.implement.toggleLower()}respawn(){this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle)}step(t,e=Yu){let n=this._c,s=this.implement,r=this.vehicle,o=this.events;n.throttle=Math.fround(le(+t.throttle||0,-1,1)),n.steer=Math.fround(le(+t.steer||0,-1,1)),n.brake=Math.fround(le(+t.brake||0,0,1)),n.boost=!!t.boost,n.analog=!!t.analog,n.pilot=!!t.pilot;let a=this._pendFold!==!!t.fold,l=this._pendLower!==!!t.lower;this._pendFold=!1,this._pendLower=!1,this.recorder&&(this.recorder.steps===0&&(this.recorder.dt=e),this.recorder.push(n.throttle,n.steer,n.brake,(n.boost?1:0)|(a?2:0)|(l?4:0)|(n.analog?8:0)|Math.max(0,S0.indexOf(this.assist.mode))<<4|(n.pilot?64:0))),a&&Ds.prototype.toggleFold.call(s),l&&Ds.prototype.toggleLower.call(s),this.assist.step(n,r,s,e),r.step(n,s.load*this.loadScale,e),this.collider.step(r,s,e,o),s.step(r,n,e,o);let c=0,h=0,f=s.strokes();if(f.length){let u=s._cutSegs,p=u[0].a,x=u[u.length-1].b,m=this.field.passEdges;for(let g=0;g<f.length;g++){let _=f[g],M=this.field.paint(_);c+=M.fresh,h+=M.overlap,_.a===p&&(_.s0===0&&m.add(_.passId,0,_.l0.x,_.l0.z,0,!0),m.add(_.passId,0,_.l1.x,_.l1.z,_.s1,!1)),_.b===x&&(_.s0===0&&m.add(_.passId,1,_.r0.x,_.r0.z,0,!0),m.add(_.passId,1,_.r1.x,_.r1.z,_.s1,!1)),this.strokes.push(_)}}let d=this._ctx;if(d.fresh=c,d.overlap=h,!this.finished){this.score.step(d,e,o);for(let u=o.length-1;u>=0&&o[u].type==="bump"&&!o[u]._n;u--)o[u]._n=1,this.score.stats.bumps++;if(c>0?this._freshT=0:this._freshT+=e,this.field.progress>=.995&&(this._freshT>.4||this.field.remaining===0)&&--this._finCheck<=0&&(this._finCheck=24,this.field.canFinish())){let u=this.field.remainingArea;this.score.finalCorners(o);let p=this.field.finishSlivers();for(let x=0;x<p.length;x++)p[x].def=this.implementDef,this.strokes.push(p[x]);this.score.stats.area+=u,this.finished=!0,o.push({type:"complete",x:r.x,z:r.z,stats:{...this.score.stats},slivers:u})}}this.time+=e,this.stepCount++}makeReplay(){return new ed(this)}},ed=class{constructor(t){let e=t.recorder;this.rec=e,this.sim=new jo({fieldDef:t.fieldDef,tractorDef:t.tractorDef,implementDef:t.implementDef,record:!1}),this.total=e.steps,this.dt=e.dt,this.duration=e.steps*e.dt,this._i=0,this._k=0,this._t=0,this._acc=0,this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,fold:!1,lower:!1}}get vehicle(){return this.sim.vehicle}get implement(){return this.sim.implement}get field(){return this.sim.field}get assist(){return this.sim.assist}get score(){return this.sim.score}get events(){return this.sim.events}get strokes(){return this.sim.strokes}get time(){return this.sim.time}get finished(){return this.sim.finished}get done(){return this._i>=this.total}get progress(){return this.total?this._i/this.total:1}step(t){this._acc+=t;let e=this.rec,n=this.sim,s=this._c;for(;this._acc>=this.dt-1e-12&&this._i<this.total;){for(this._acc-=this.dt;this._t<e.teleports.length&&e.teleports[this._t].step===this._i;){let l=e.teleports[this._t++];l.kind==="vehicle"?n.vehicle.reset(l):n.implement.reset(n.vehicle)}for(;this._k+1<e.n&&e.at[this._k+1]<=this._i;)this._k++;let r=this._k,o=e.flags[r],a=e.at[r]===this._i;s.throttle=e.thr[r],s.steer=e.steer[r],s.brake=e.brake[r],s.boost=!!(o&1),s.fold=!!(o&2),s.lower=!!(o&4),s.analog=!!(o&8),s.pilot=!!(o&64),n.assist.mode=S0[o>>4&3],n.step(s,this.dt),this._i++}this._i>=this.total&&(this._acc=0)}};var nn=i=>(i%=Ui,i<0?i+Ui:i);function fb(i,t,e){let n=Math.sin(t),s=Math.sin(e),r=Math.cos(t),o=Math.cos(e),a=Math.cos(t-e),l=[],c=2+i*i-2*a+2*i*(n-s);if(c>=0){let f=Math.atan2(o-r,i+n-s);l.push(["L",nn(-t+f),"S",Math.sqrt(c),"L",nn(e-f)])}if(c=2+i*i-2*a+2*i*(s-n),c>=0){let f=Math.atan2(r-o,i-n+s);l.push(["R",nn(t-f),"S",Math.sqrt(c),"R",nn(-e+f)])}if(c=-2+i*i+2*a+2*i*(n+s),c>=0){let f=Math.sqrt(c),d=Math.atan2(-r-o,i+n+s)-Math.atan2(-2,f);l.push(["L",nn(-t+d),"S",f,"R",nn(-nn(e)+d)])}if(c=i*i-2+2*a-2*i*(n+s),c>=0){let f=Math.sqrt(c),d=Math.atan2(r+o,i-n-s)-Math.atan2(2,f);l.push(["R",nn(t-d),"S",f,"L",nn(e-d)])}let h=(6-i*i+2*a+2*i*(n-s))/8;if(Math.abs(h)<=1){let f=nn(Ui-Math.acos(h)),d=nn(t-Math.atan2(r-o,i-n+s)+f/2);l.push(["R",d,"L",f,"R",nn(t-e-d+f)])}if(h=(6-i*i+2*a+2*i*(s-n))/8,Math.abs(h)<=1){let f=nn(Ui-Math.acos(h)),d=nn(-t-Math.atan2(r-o,i+n-s)+f/2);l.push(["L",d,"R",f,"L",nn(nn(e)-t-d+f)])}return l}var Nc=class i{constructor(t,e,n){this.x=t,this.z=e,this.yaw=n,this.prims=[]}line(t,e=!1){return t<=1e-6?this:(this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:t,dir:0,r:1/0,work:e}),this.x-=Math.sin(this.yaw)*t,this.z-=Math.cos(this.yaw)*t,this)}arc(t,e,n,s=!1){if(n<=1e-6)return this;let r=Math.cos(this.yaw),o=-Math.sin(this.yaw),a=this.x+t*e*r,l=this.z+t*e*o;return this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:e*n,dir:t,r:e,cx:a,cz:l,phi0:Math.atan2(this.z-l,this.x-a),work:s}),this.yaw-=t*n,this.x=a-t*e*Math.cos(this.yaw),this.z=l+t*e*Math.sin(this.yaw),this}dubinsTo(t,e,n,s,r){let o=this.x,a=-this.z,l=this.yaw+Math.PI/2,c=t,h=-e,f=n+Math.PI/2,d=c-o,u=h-a,p=Math.hypot(d,u),x=Math.atan2(u,d),m=fb(p/s,nn(l-x),nn(f-x)),g=null,_=1/0;for(let M of m){let y=new i(this.x,this.z,this.yaw),S=0;for(let v=0;v<6;v+=2){let w=M[v],E=M[v+1];S+=E*s,w==="S"?y.line(E*s):y.arc(w==="R"?1:-1,s,E)}if(Math.hypot(y.x-t,y.z-e)>.05||Math.abs(vi(y.yaw-n))>.01)continue;let b=S+(r?r(y.prims):0);b<_&&(_=b,g=y)}if(!g)return!1;for(let M of g.prims)this.prims.push(M);return this.x=g.x,this.z=g.z,this.yaw=g.yaw,this.cost=_,!0}};function pb(i,t,e){if(i.dir===0)e.x=i.x0-Math.sin(i.yaw0)*t,e.z=i.z0-Math.cos(i.yaw0)*t;else{let n=i.phi0+i.dir*t/i.r;e.x=i.cx+i.r*Math.cos(n),e.z=i.cz+i.r*Math.sin(n)}return e}function Fc(i,t={}){return new nd(i,t)}var nd=class{constructor(t,e={}){this.sim=t,this.opts=e,this.done=!1,this.phase="prep",this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0,pilot:!0,fold:!1,lower:!1},this.route=[],this.idx=0,this.s=0,this.cleanups=0,this.skip=[],this.tried=[],this._target=null,this._stuck=0,this._wait=0;let n=t.vehicle,s=t.implement,r=n.def,o=s.def;this.half=o.width/2,this.h=r.rearAxleToHitch,this.d=o.hitchToWork,this.D=this.h+this.d,this.vWork=r.workSpeed,this.Rslow=n.minRadius(4.5)*(r.maxSteer/r.steerRate>.4?1.5:1.22),this.Rfillet=Math.max(n.minRadius(this.vWork)*(r.maxSteer/r.steerRate>.4?1.55:1.3),6),this.Ld=r.articulated?5.2:r.drive==="tracks"?4.6:4,this.lowerLead=this.vWork*o.lowerTime*1.25+2.5,this.preview=.15+.3*r.maxSteer/r.steerRate,this.slowSteer=r.maxSteer/r.steerRate>.4,this._tmp={x:0,z:0}}orbitRadius(t){let e;if(this.sim.implement.trailed){let n=t+this.half;e=Math.sqrt(Math.max(0,n*n+this.d*this.d-this.h*this.h))}else{let n=t*t-this.D*this.D;e=n>.04?this.half+Math.sqrt(n):NaN}return e}speedFor(t){let e=this.sim.vehicle;for(let n of[this.vWork,7.5,6,4.8])if(e.minRadius(n)*(this.slowSteer?1.5:1.18)<=t)return n;return 3.6}clearance(){return Math.hypot(this.half,this.D)+.8}avoidCost(t){let e=this.sim.field.obstacles,n=this.clearance(),s=this._tmp,r=0;for(let o of t)for(let a=0;a<=o.len;a+=1.5){pb(o,a,s);for(let l of e)Math.hypot(s.x-l.x,s.z-l.z)-l.towerR-n<0&&(r+=60)}return r}spanAt(t,e,n,s){let r=this.sim.fieldDef.polygon,o=1/0,a=-1/0;for(let l of[e,(e+n)/2,n])for(let c=0;c<r.length;c++){let h=r[c],f=r[(c+1)%r.length],d=s?h[0]:h[1],u=s?f[0]:f[1],p=s?h[1]:h[0],x=s?f[1]:f[0];if(d<=l&&u>=l||u<=l&&d>=l)if(Math.abs(u-d)<1e-9)o=Math.min(o,p,x),a=Math.max(a,p,x);else{let m=p+(l-d)/(u-d)*(x-p);o=Math.min(o,m),a=Math.max(a,m)}}return[o,a]}planLanes(){let t=this.sim,e=t.field,n=e.bounds,s=t.vehicle,r=this.half*2,o=.15,a=r-.12,l=n.maxX-n.minX+2*o-r,c=l<=0?1:Math.ceil(l/a-1e-6)+1,h=a,f=[];for(let _=0;_<c;_++)f.push(c>1?Math.min(n.minX-o+this.half+_*h,n.maxX+o-this.half):(n.minX+n.maxX)/2);Math.abs(s.x-f[c-1])<Math.abs(s.x-f[0])&&f.reverse();let d=s.z>(n.minZ+n.maxZ)/2,u=Math.max(this.Rslow,Math.min(h/2,s.minRadius(this.vWork)*1.3)),p=t.implement.trailed?10:this.slowSteer?9:5,x=new Nc(s.x,s.z,s.yaw),m=new Set,g=_=>_.keepR-.1;for(let _=0;_<c;_++){let M=f[_],[y,S]=this.spanAt(M,M-this.half,M+this.half,!0),b=d?-1:1,v=d?0:Math.PI,w=(d?S:y)-b*(this.D+1.2),E=(d?y:S)+b*(this.D+1),T=(x.z-w)*b,A=Math.abs(x.x-M),R=w;_===0&&A<2&&Math.abs(vi(x.yaw-v))<.2&&T>-40&&(x.z-(d?S:y))*b<this.D-.3?(R=x.z,x.x=M,x.yaw=v):(x.dubinsTo(M,w-b*p,v,u,P=>this.avoidCost(P))||(x.x=M,x.z=w-b*p,x.yaw=v),x.line(p)),this.buildLane(x,M,R,E,b,m,g),d=!d}return x.prims}buildLane(t,e,n,s,r,o,a){let l=this.sim.field.obstacles,c=this.sim.vehicle,h=r<0?1:-1,f=0,d=(s-n)*r,u=l.map((p,x)=>({o:p,k:x,tp:(p.z-n)*r,yp:(p.x-e)*h})).sort((p,x)=>p.tp-x.tp);for(let p of u){let x=p.o,m=this.orbitRadius(a(x)),g=Math.max(this.Rslow,x.towerR+c.def.width/2+.9),_=m>=g;if(_||(m=Math.max(g,x.towerR+this.half+2.2)),!(Math.abs(p.yp)<Math.min(m,this.half+x.keepR-.05))||p.tp<0||p.tp>d)continue;let y=Math.abs(p.yp),S=p.yp<=0?1:-1,b=this.Rfillet;if(_)for(;b>this.Rslow+.5;b-=.5){let L=m+1,N=Math.sqrt(Math.max(0,(L+b)*(L+b)-(y+b)*(y+b)));if(Math.hypot(this.half+.3,N)<Math.hypot(m+this.half,this.sim.implement.trailed?0:this.D)-.5)break}let v=L=>L+b-Math.hypot(b+this.half,this.D),w=_?le(x.towerR+1-v(m),0,2):0,E=m+w,T=Math.sqrt(Math.max(0,(E+b)*(E+b)-(y+b)*(y+b))),A=Math.atan2(T,y+b);if(p.tp-T<f+.5||p.tp+T>d-.5)continue;let R=o.has(p.k)?0:1;o.add(p.k);let C=2*A+R*Ui;t.line(p.tp-T-f,!0);let P=t.prims.length;if(t.arc(S,b,A,!0),w>.05&&R){let L=Math.min(.2,C*.1),N=Math.min(A,8/E);t.arc(-S,E,L,!0),t.x+=(t.x-x.x)*(m/E-1),t.z+=(t.z-x.z)*(m/E-1),t.arc(-S,m,C-L-N,!0),t.x+=(t.x-x.x)*(E/m-1),t.z+=(t.z-x.z)*(E/m-1),t.arc(-S,E,N,!0)}else t.arc(-S,E,C,!0);t.arc(S,b,A,!0),this.slowSteer&&(t.prims[P].vmax=5.5,t.prims[P+1].vEntry=5.5,t.prims[t.prims.length-1].vmax=5.5),f=p.tp+T}t.line(d-f,!0)}planCleanup(){let t=this.sim,e=t.field,n=t.vehicle;if(t.finished||this.cleanups>=60)return null;let s=e.remainingPatches().filter(u=>!this.skip.some(p=>Math.hypot(p.x-u.x,p.z-u.z)<2.5));if(!s.length)return null;let r=s[0],o=this.half*2,a=e.cell,l=u=>u.keepR-.1+this.half,c=[],h=u=>{let p=u?r.minX:r.minZ,x=u?r.maxX:r.maxZ,m=(p+x)/2,g=x-p<=o-.6?[m,x-this.half+.3,p+this.half-.3]:[p+this.half-.3,x-this.half+.3];for(let _ of e.obstacles){let M=u?_.x:_.z;g.push(M+l(_),M-l(_))}for(let _ of g)this.tried.some(M=>M.axisZ===u&&Math.abs(M.u-_)<.6&&Math.hypot(M.x-r.x,M.z-r.z)<5)||c.push({axisZ:u,u:_})};h(!0),h(!1);let f=null;for(let u of c){let p=0,x=1/0,m=-1/0,g=Math.max(0,Math.floor((r.minX-e.minX)/a)),_=Math.min(e.nx-1,Math.ceil((r.maxX-e.minX)/a)),M=Math.max(0,Math.floor((r.minZ-e.minZ)/a)),y=Math.min(e.nz-1,Math.ceil((r.maxZ-e.minZ)/a));for(let w=M;w<=y;w++)for(let E=g;E<=_;E++){if(e.state[w*e.nx+E]!==1)continue;let T=e.minX+(E+.5)*a,A=e.minZ+(w+.5)*a,R=u.axisZ?T:A,C=u.axisZ?A:T;Math.abs(R-u.u)>this.half-.1||(p++,C<x&&(x=C),C>m&&(m=C))}if(!p)continue;let S=!0,b=this.D+this.lowerLead+1,v=this.D+2.5;for(let w of e.obstacles){let E=Math.abs((u.axisZ?w.x:w.z)-u.u),T=u.axisZ?w.z:w.x;E<this.half+w.towerR+.7&&T>x-b-3&&T<m+b+3&&(S=!1)}S&&(!f||p>f.n)&&(f={...u,n:p,a0:x,a1:m,lead:b,tail:v})}if(this._target={x:r.x,z:r.z,area:r.area},!f)return this.skip.push({x:r.x,z:r.z}),this.planCleanup();let d=null;for(let u of[1,-1]){let p=new Nc(n.x,n.z,n.yaw),x=f.axisZ?u>0?Math.PI:0:u>0?-Math.PI/2:Math.PI/2,m=u>0?f.a0-f.lead:f.a1+f.lead,g=f.a1-f.a0+f.lead+f.tail,_=f.axisZ?f.u:m,M=f.axisZ?m:f.u;if(!p.dubinsTo(_,M,x,this.Rslow*1.15,S=>this.avoidCost(S)))continue;let y=p.cost;p.line(this.lowerLead,!1),p.line(g-this.lowerLead,!0),(!d||y<d.cost)&&(d={prims:p.prims,cost:y})}return d?(this.cleanups++,this.tried.push({axisZ:f.axisZ,u:f.u,x:r.x,z:r.z}),d.prims):(this.skip.push({x:r.x,z:r.z}),this.planCleanup())}controls(t){let e=this.sim,n=e.vehicle,s=e.implement,r=this.out;if(r.fold=!1,r.lower=!1,r.throttle=0,r.steer=0,r.brake=0,this.phase==="prep"){if(!s.unfolded)return s.targetUnfold||(r.fold=!0),r.brake=1,r;this.route=this.planLanes(),this.idx=0,this.s=0,this.phase="route"}if(e.finished&&this.phase!=="stop"&&(this.phase="stop"),this.phase==="stop")return s.targetLower&&(r.lower=!0),r.brake=1,Math.abs(n.v)<.05&&(this.done=!0),r;let o=this.route[this.idx],a=o?this.measure(o):null;for(;o&&this.s>=o.len;)this.idx++,this.s=0,o=this.route[this.idx],a=o?this.measure(o):null;if(!o){if(this._target){let y=this._target,S=e.field.remainingPatches().find(b=>Math.hypot(b.x-y.x,b.z-y.z)<2.5);this._target=null}if((this._idle=(this._idle||0)+t)<.8)return s.targetLower&&(r.lower=!0),r.throttle=.3,r;this._idle=0;let M=this.planCleanup();return M?(this.route=M,this.idx=0,this.s=0,this.controls(t)):(this.phase="stop",this.controls(t))}let l=Math.abs(n.v),c=o.dir===0?0:o.dir/o.r,h=this.route[this.idx+1];if(h){let M=h.dir===0?0:h.dir/h.r,y=n.def.steerRate/(1+l/15*(l/15)),S=.08+.5*Math.abs(n.steerFor(M)-n.steerFor(c))/y;o.len-this.s<l*S&&(c=M)}let f=this.Ld+Math.max(0,l-6)*.25,d=c-le(a.eR,-.6*f,.6*f)/(f*f)-2*a.sinPsi/f;r.steer=le(n.steerFor(d)/n.lockAt(n.v),-1,1);let u=this.vWork,p=0,x=this.idx,m=this.s,g=3+l*l/6;for(;x<this.route.length&&p<g;){let M=this.route[x];M.dir!==0&&(u=Math.min(u,this.speedFor(M.r))),M.vmax&&(u=Math.min(u,M.vmax)),M.vEntry&&(x>this.idx||this.s<8)&&(u=Math.min(u,M.vEntry)),p+=M.len-m,m=0,x++}(Math.abs(a.eR)>2.5||Math.abs(a.sinPsi)>.5)&&(u=Math.min(u,5)),r.throttle=le(u/this.vWork,0,1),r.brake=l>u+.4?le((l-u-.4)/1.2,0,1):0,r.brake>0&&(r.throttle=0);let _=o.work;if(!_){let M=o.len-this.s,y=this.idx+1,S=l*s.def.lowerTime*1.3+1.5;for(;y<this.route.length&&!this.route[y].work&&M<S;)M+=this.route[y].len,y++;y<this.route.length&&this.route[y].work&&M<S&&(_=!0)}return!!s.targetLower!==_&&(r.lower=!0),l<.3&&r.throttle>.3?this._stuck+=t:l>1&&(this._stuck=0),this._stuck>3&&(this._wait=1.6,this._stuck=0),this._wait>0&&(this._wait-=t,r.throttle=-.7,r.brake=0,r.steer=-r.steer),r}measure(t){let e=this.sim.vehicle,n=this._m||(this._m={eR:0,sinPsi:0}),s=-Math.sin(e.yaw),r=-Math.cos(e.yaw);if(t.dir===0){let o=-Math.sin(t.yaw0),a=-Math.cos(t.yaw0),l=Math.cos(t.yaw0),c=-Math.sin(t.yaw0),h=e.x-t.x0,f=e.z-t.z0;this.s=h*o+f*a,n.eR=h*l+f*c,n.sinPsi=s*l+r*c}else{let o=e.x-t.cx,a=e.z-t.cz,l=Math.hypot(o,a)||1e-6,c=t.dir*(Math.atan2(a,o)-t.phi0),h=this.s/t.r;c=h+vi(c-h),c<-1&&(c+=Ui),this.s=c*t.r,n.eR=-t.dir*(l-t.r),n.sinPsi=-t.dir*(s*o+r*a)/l}return n}};var is=16,ss=8;function mb(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function w0(i=256){let t=mb(1337),e=p=>{let x=new Float32Array(p*p);for(let m=0;m<x.length;m++)x[m]=t();return{g:x,freq:p}},n=(p,x,m)=>{let g=p.freq,_=x*g,M=m*g,y=Math.floor(_),S=Math.floor(M),b=_-y,v=M-S,w=b*b*(3-2*b),E=v*v*(3-2*v),T=(y%g+g)%g,A=(S%g+g)%g,R=(T+1)%g,C=(A+1)%g,P=p.g[A*g+T],L=p.g[A*g+R],N=p.g[C*g+T],I=p.g[C*g+R];return(P+(L-P)*w)*(1-E)+(N+(I-N)*w)*E},s=[4,8,16,32].map(e),r=[24,48,96].map(e),o=[64,128].map(e),a=(p,x,m)=>{let g=0,_=.5,M=0;for(let y of p)g+=n(y,x,m)*_,M+=_,_*=.5;return g/M},l=new Float32Array(i*i),c=new Float32Array(i*i),h=new Float32Array(i*i);for(let p=0;p<i;p++)for(let x=0;x<i;x++){let m=(x+.5)/i,g=(p+.5)/i,_=p*i+x,M=a(r,m,g);M=Math.pow(Math.min(1,Math.max(0,(M-.28)*2.2)),1.5),l[_]=M,c[_]=a(s,m,g),h[_]=a(o,m,g)}let f=p=>{let x=1e9,m=-1e9;for(let g of p)x=Math.min(x,g),m=Math.max(m,g);for(let g=0;g<p.length;g++)p[g]=(p[g]-x)/(m-x)};f(l),f(c),f(h);let d=new Uint8Array(i*i*4);for(let p=0;p<i;p++)for(let x=0;x<i;x++){let m=p*i+x,g=p*i+(x+i-1)%i,_=p*i+(x+1)%i,M=(p+i-1)%i*i+x,y=(p+1)%i*i+x;d[m*4]=Math.max(0,Math.min(255,127.5+(l[_]-l[g])*420)),d[m*4+1]=Math.max(0,Math.min(255,127.5+(l[y]-l[M])*420)),d[m*4+2]=c[m]*255,d[m*4+3]=(.6*h[m]+.4*l[m])*255}let u=new fn(d,i,i,je,Be);return u.wrapS=u.wrapT=Wi,u.minFilter=An,u.magFilter=Le,u.generateMipmaps=!0,u.anisotropy=4,u.colorSpace=Cn,u.needsUpdate=!0,u}function gb(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l>0?((i-e)*o+(t-n)*a)/l:0;return c=c<0?0:c>1?1:c,Math.hypot(i-e-o*c,t-n-a*c)}function xb(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var id=4,vb=4,sd=8;function E0(i,t,e=5){let n=Math.ceil(t.sizeX*e),s=Math.ceil(t.sizeZ*e),r=new Uint8Array(n*s*4),o=i.polygon,a=i.obstacles??[];for(let c=0;c<s;c++)for(let h=0;h<n;h++){let f=t.minX+(h+.5)/n*t.sizeX,d=t.minZ+(c+.5)/s*t.sizeZ,u=(c*n+h)*4,p=1e9;for(let M=0,y=o.length-1;M<o.length;y=M++)p=Math.min(p,gb(f,d,o[y][0],o[y][1],o[M][0],o[M][1]));let x=xb(o,f,d),m=-1e9,g=0,_=1e9;for(let M of a){let y=(M.pad??0)-Math.max(Math.abs(f-M.x),Math.abs(d-M.z));y>m&&(m=y,g=M.bushy?1:0),_=Math.min(_,Math.hypot(f-M.x,d-M.z))}r[u]=x?Math.max(1,Math.min(255,p/id*255)):0,r[u+1]=Math.max(0,Math.min(255,(.5+m/vb)*255)),r[u+2]=g*255,r[u+3]=Math.min(255,_/sd*255)}let l=new fn(r,n,s,je,Be);return l.minFilter=An,l.magFilter=Le,l.generateMipmaps=!0,l.wrapS=l.wrapT=un,l.colorSpace=Cn,l.needsUpdate=!0,l}function T0(i,t=2){let e=1e9,n=1e9,s=-1e9,r=-1e9;for(let[o,a]of i.polygon)e=Math.min(e,o),s=Math.max(s,o),n=Math.min(n,a),r=Math.max(r,a);return e-=t,n-=t,s+=t,r+=t,{minX:e,minZ:n,maxX:s,maxZ:r,sizeX:s-e,sizeZ:r-n}}var Dr=i=>{let t=new Ht(i);return new H(t.r,t.g,t.b)},rd={wheat:{farA:"#bb8a4e",farB:"#ab7a44",under:"#6b4b2b",top:"#b98f5c",base:"#5e4124",height:.62,size:.44,lean:.3,wind:.05,row:.5,rowContrast:.13},stubble:{farA:"#d0b47c",farB:"#bfa06a",under:"#7d6642",top:"#d8c08c",base:"#86704a",height:.32,size:.5,lean:.42,wind:.02,row:.5,rowContrast:.2}};function A0(){let i=t=>Array.from({length:t},()=>new ae);return{uMask:{value:null},uData:{value:null},uCover:{value:null},uNoise:{value:null},uMap:{value:new ae},uMapPx:{value:new At},uTime:{value:0},uWind:{value:0},uPulse:{value:0},uImplA:{value:i(is)},uImplB:{value:i(is)},uHi:{value:i(ss)},uCropP:{value:new ae(.5,1,0,0)},uCropGrid:{value:new ae(0,0,100,50)},uCrop3D:{value:new H},uCropShape:{value:new ae(1,1,.3,.05)},uCropFarA:{value:new H},uCropFarB:{value:new H},uCropUnder:{value:new H},uCropTop:{value:new H},uCropBase:{value:new H},uTune:{value:new ae(1.25,1,1,1)},uTune2:{value:new ae(.13,2.4,1,1)}}}var Nr=`
uniform sampler2D uMask; uniform sampler2D uData; uniform sampler2D uCover; uniform sampler2D uNoise;
uniform vec4 uMap; uniform vec2 uMapPx; uniform float uTime; uniform float uWind; uniform float uPulse;
uniform vec4 uHi[${ss}];
uniform vec4 uCropP; uniform vec4 uCropGrid; uniform vec3 uCrop3D; uniform vec4 uCropShape;
uniform vec3 uCropFarA; uniform vec3 uCropFarB; uniform vec3 uCropUnder; uniform vec3 uCropTop; uniform vec3 uCropBase;
uniform vec4 uTune; uniform vec4 uTune2;
`;var Qo=10,Uc=6,od={spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},kc=class{constructor(t,e,n,s,r=4096){this.renderer=t,this.bounds=e,this.uniforms=s,this.capacity=r;let o=Math.min(4096,t.capabilities.maxTextureSize);n=Math.min(n,o/e.sizeX,o/e.sizeZ),this.ppm=n,this.w=Math.round(e.sizeX*n),this.h=Math.round(e.sizeZ*n);let a=this.rt=new bn(this.w,this.h,{count:2,depthBuffer:!1,stencilBuffer:!1,format:je,type:Be,minFilter:An,magFilter:Le,generateMipmaps:!0,colorSpace:Cn});this.mask=a.textures[0],this.data=a.textures[1],this.mask.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.mask.name="surface.mask",this.data.type=kn,this.data.minFilter=this.data.magFilter=Ee,this.data.generateMipmaps=!1,this.data.name="surface.data",s.uMask.value=this.mask,s.uData.value=this.data,s.uMap.value.set(e.minX,e.minZ,1/e.sizeX,1/e.sizeZ),s.uMapPx.value.set(this.w,this.h),this.buf=new Float32Array(r*Uc*Qo),this.n=0;let l=this.ib=new Xi(this.buf,Qo);l.setUsage(Ni);let c=this.geo=new Se;c.setAttribute("aPos",new Sn(l,2,0)),c.setAttribute("aU",new Sn(l,1,2)),c.setAttribute("aAcross",new Sn(l,2,3)),c.setAttribute("aExt",new Sn(l,2,5)),c.setAttribute("aMeta",new Sn(l,3,7)),this.mat=new As({glslVersion:Tr,depthTest:!1,depthWrite:!1,side:Me,blending:Pi,uniforms:{uMap:s.uMap},vertexShader:`precision highp float;
        in vec2 aPos; in float aU; in vec2 aAcross; in vec2 aExt; in vec3 aMeta; uniform vec4 uMap;
        out float vU; out vec2 vAcross; flat out vec2 vExt; flat out vec3 vMeta;
        void main(){ vU = aU; vAcross = aAcross; vExt = aExt; vMeta = aMeta; gl_Position = vec4((aPos - uMap.xy) * uMap.zw * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in float vU; in vec2 vAcross; flat in vec2 vExt; flat in vec3 vMeta;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          float e = min(vU - vExt.x, vExt.y - vU);
          o0 = vec4(1.0, 1.0 - smoothstep(0.0, 0.42, e), (vMeta.y * 16.0 + vMeta.z + 0.25) / 255.0, 1.0);
          o1 = vec4(vU, atan(vAcross.y, vAcross.x), vMeta.x, 1.0);
        }`}),this.mesh=new xe(c,this.mat),this.mesh.frustumCulled=!1,this.scene=new Ms,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,this.cam=new Rs(-1,1,1,-1,0,1),this.fillMat=new As({glslVersion:Tr,depthTest:!1,depthWrite:!1,blending:Il,blendEquation:Li,blendSrc:ko,blendDst:Uo,blendSrcAlpha:ko,blendDstAlpha:Uo,uniforms:{uState:{value:null},uRect:{value:new ae},uMap:s.uMap,uGen:{value:new ae},uAll:{value:0}},vertexShader:`precision highp float; in vec3 position; out vec2 vP; uniform vec4 uMap;
        void main(){ vP = (position.xy * 0.5 + 0.5) / uMap.zw + uMap.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; precision highp sampler2D; in vec2 vP; uniform sampler2D uState; uniform vec4 uRect; uniform vec4 uGen; uniform float uAll;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          if (uAll < 0.5) { vec2 c = (vP - uRect.xy) * uRect.zw; if (c.x < 0.0 || c.y < 0.0 || c.x >= 1.0 || c.y >= 1.0) discard;
            float s = texelFetch(uState, ivec2(c * vec2(textureSize(uState, 0))), 0).r * 255.0; if (!(abs(s - 2.0) < 0.5 || abs(s - 4.0) < 0.5)) discard; }
          vec2 ax = vec2(cos(uGen.x), sin(uGen.x));
          o0 = vec4(1.0, 0.0, (uGen.y * 16.0 + 3.25) / 255.0, 1.0);
          o1 = vec4(dot(vP, ax), uGen.x, uGen.z, 1.0);
        }`}),this.fillMesh=new xe(new Ii(2,2),this.fillMat),this.fillMesh.frustumCulled=!1,this.fillMesh.visible=!1,this.scene.add(this.fillMesh),this.slots=new Map,this.nSlots=1,this.lastSlot=1,this.time=0,this.dirty=!1,this.total=0,this.flushes=0,this._prevClear=new Ht,this._setSlot(0,od,0),this.clear()}_setSlot(t,e,n){let s=new Ht(e.tint??od.tint);this.uniforms.uImplA.value[t].set(e.spacing??.6,e.depth??.14,e.sharp??.5,e.clod??.25),this.uniforms.uImplB.value[t].set(s.r,s.g,s.b,n)}slotFor(t,e){let n=t?(t.id??t.name??"x")+"|"+(t.reversible?e<0?-1:1:0):"?",s=this.slots.get(n);if(s===void 0){s=this.nSlots<is?this.nSlots++:is-1,this.slots.set(n,s);let r=t?.kind;this._setSlot(s,t?.furrow??od,r==="plow"?e<0?-1:1:r==="disc"?.35:0)}return this.lastSlot=s}add(t,e=this.time){this.n>=this.capacity&&this.flush(!1);let n=t.l0,s=t.r0,r=t.l1,o=t.r1,a=t.a??-.5*Math.hypot(s.x-n.x,s.z-n.z),l=t.b??-a,c=this.slotFor(t.def,t.side??1),h=((t.passId??0)*7+3)%16,f=s.x-n.x,d=s.z-n.z,u=o.x-r.x,p=o.z-r.z,x=Math.hypot(f,d)||1,m=Math.hypot(u,p)||1;f/=x,d/=x,u/=m,p/=m;let g=this.buf,_=this.n*Uc*Qo,M=(A,R,C,P,L)=>{g[_]=A,g[_+1]=R,g[_+2]=C,g[_+3]=P,g[_+4]=L,g[_+5]=a,g[_+6]=l,g[_+7]=e,g[_+8]=c,g[_+9]=h,_+=Qo},y=s.x-n.x,S=s.z-n.z,b=o.x-r.x,v=o.z-r.z,w=y*v-S*b,E=-1,T=-1;if(Math.abs(w)>1e-12){let A=r.x-n.x,R=r.z-n.z;E=(A*v-R*b)/w,T=(A*S-R*y)/w}if(E>0&&E<1&&T>0&&T<1){let A=n.x+y*E,R=n.z+S*E,C=a+(l-a)*(E+T)*.5,P=(f+u)*.5,L=(d+p)*.5,N=.15;M(n.x,n.z,a,f,d),M(r.x,r.z,a,u,p),M(A+P*N,R+L*N,C+N,P,L),M(s.x,s.z,l,f,d),M(o.x,o.z,l,u,p),M(A-P*N,R-L*N,C-N,P,L)}else M(n.x,n.z,a,f,d),M(s.x,s.z,l,f,d),M(r.x,r.z,a,u,p),M(s.x,s.z,l,f,d),M(o.x,o.z,l,u,p),M(r.x,r.z,a,u,p);this.n++,this.total++}_render(t){let e=this.renderer,n=e.getRenderTarget(),s=e.autoClear;this.mask.mipmapsAutoUpdate=t,e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(n),e.autoClear=s,this.flushes++}flush(t=!0){if(this.n===0&&!(t&&this.dirty))return!1;let e=this.n*Uc*Qo;return this.ib.clearUpdateRanges(),e>0&&(this.ib.addUpdateRange(0,e),this.ib.needsUpdate=!0),this.geo.setDrawRange(0,this.n*Uc),this.mesh.visible=this.n>0,this._render(t),this.n=0,this.dirty=!t,!0}clear(){let t=this.renderer,e=t.getRenderTarget(),n=t.getClearAlpha();t.getClearColor(this._prevClear),t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),t.setClearColor(this._prevClear,n),this.n=0,this.total=0,this.dirty=!0,this.flush(!0)}fillFromGrid(t,e,n,s,r,o,a=0,l=-1e3){this.flush(!1),(!this.stateTex||this.stateTex.image.width!==e||this.stateTex.image.height!==n)&&(this.stateTex?.dispose(),this.stateTex=new fn(new Uint8Array(e*n),e,n,Qi,Be),this.stateTex.minFilter=this.stateTex.magFilter=Ee,this.stateTex.unpackAlignment=1),this.stateTex.image.data.set(t),this.stateTex.needsUpdate=!0;let c=this.fillMat.uniforms;c.uState.value=this.stateTex,c.uRect.value.set(s,r,1/(e*o),1/(n*o)),c.uGen.value.set(a,this.lastSlot,l,0),c.uAll.value=0,this._fill()}fillAll(t=0,e=-1e3){this.flush(!1);let n=this.fillMat.uniforms;n.uGen.value.set(t,this.lastSlot,e,0),n.uAll.value=1,this._fill()}_fill(){this.mesh.visible=!1,this.fillMesh.visible=!0,this._render(!0),this.fillMesh.visible=!1,this.dirty=!1}sample(t,e){let n=Math.floor((t-this.bounds.minX)/this.bounds.sizeX*this.w),s=Math.floor((e-this.bounds.minZ)/this.bounds.sizeZ*this.h);if(n<0||s<0||n>=this.w||s>=this.h)return null;let r=new Uint8Array(4),o=new Float32Array(4);return this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,r,void 0,0),this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,o,void 0,1),{tilled:r[0]>127,berm:r[1]/255,slot:r[2]>>4,u:o[0],angle:o[1],time:o[2]}}dispose(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose(),this.fillMat.dispose(),this.fillMesh.geometry.dispose(),this.stateTex?.dispose()}};var _b=`
varying vec3 vFsWorld;
${Nr}
uniform vec4 uImplA[${is}]; uniform vec4 uImplB[${is}];
float fsHash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec3 fsNormalW; float fsRough; vec3 fsEmit;
`,yb=`
{
  vec2 fp = vFsWorld.xz;
  vec2 fuv = (fp - uMap.xy) * uMap.zw;
  vec4 fM = texture2D(uMask, fuv);
  vec4 fC = texture2D(uCover, fuv);
  // dither the nearest-texel pick by under a texel: furrows are rebuilt exactly from any neighbour, so only pass seams change (stairs -> soft crumbly line)
  vec2 fJit = (texture2D(uNoise, fp * 2.9).ag - 0.5) * 1.7;
  ivec2 ftc = ivec2(clamp(floor(fuv * uMapPx + fJit), vec2(0.0), uMapPx - 1.0));
  vec4 fD = texelFetch(uData, ftc, 0);
  float fIdS = texelFetch(uMask, ftc, 0).b * 255.0;
  float till = smoothstep(0.42, 0.58, fM.r);
  vec2 dpx = dFdx(fp), dpy = dFdy(fp);
  float pix = max(length(dpx), length(dpy));                 // metres per pixel on the ground
  vec4 nz1 = texture2D(uNoise, fp * 0.83);                   // 1.2 m tile: clods
  vec4 nz2 = texture2D(uNoise, fp.yx * 0.041 + 0.37);        // 24 m tile: patchiness
  vec4 nz3 = texture2D(uNoise, fp * 0.113 + 0.11);           // 9 m tile

  // ---------------- soil ----------------
  vec3 soilCol; vec3 nW = vec3(0.0, 1.0, 0.0); float rough = 0.96;
  {
    float painted = step(0.5, fD.a);
    int id = int(floor(fIdS / 16.0 + 0.001)) * int(painted);
    float seed = mod(floor(fIdS), 16.0) / 16.0;
    vec4 IA = uImplA[id]; vec4 IB = uImplB[id];
    vec2 ctr = (vec2(ftc) + 0.5) / uMapPx / uMap.zw + uMap.xy;
    vec2 Ax = vec2(cos(fD.g), sin(fD.g));
    float u = fD.r + dot(fp - ctr, Ax);
    float ph = u / IA.x;
    ph += IB.a * 0.09 * sin(6.28318 * ph);                    // plough: lean the ridge to one side
    float fw = length(vec2(dot(dpx, Ax), dot(dpy, Ax))) / IA.x; // furrow cycles per pixel
    float amp = (1.0 - smoothstep(0.15, 0.48, fw)) * painted;
    float k = mix(1.0 + 2.6 * IA.z, 1.0, smoothstep(0.05, 0.3, fw));
    float sn = sin(6.28318 * ph), t0 = 0.5 - 0.5 * cos(6.28318 * ph);   // t0 = 1 in the trough
    float tr = pow(t0, k);
    float hbar = 1.0 - 0.5 * inversesqrt(k);
    float h = mix(hbar, 1.0 - tr, amp);
    float dh = -k * pow(max(t0, 1e-4), k - 1.0) * 3.14159 * sn;
    float slope = clamp(IA.y * dh / IA.x, -1.6, 1.6) * amp * uTune.w;
    nW = vec3(-slope * Ax.x, 1.0, -slope * Ax.y);
    float ridge = floor(ph + 0.5);
    float fr = fsHash(ridge * 1.37 + seed * 91.7) - 0.5;      // every ridge a little different
    float fine = 1.0 - smoothstep(0.04, 0.14, fw);
    float streak = 1.0 + (0.07 * sin(ph * 6.28318 * 3.0 + fr * 5.0) + 0.05 * sin(ph * 6.28318 * 7.0 + seed * 40.0)) * fine * painted;
    float ao = mix(0.72 - 0.2 * IA.z, 1.0, h) * (1.0 + 0.10 * smoothstep(0.7, 1.0, h) * amp);   // dark trough, dried crest
    float clodAmt = (0.55 + 1.8 * IA.w) * (1.0 - smoothstep(0.02, 0.07, pix));
    float clods = mix(1.0, 0.78 + 0.44 * nz1.a, clamp(clodAmt, 0.0, 1.0));
    float var = (0.84 + 0.32 * nz2.b) * (0.9 + 0.2 * nz3.b) * (1.0 + fr * 0.16 * amp) * streak * clods * (0.95 + 0.1 * seed);
    float age = uTime - fD.b;
    float wet = (0.55 * (1.0 - smoothstep(0.0, 4.5, age)) + 0.45 * (1.0 - smoothstep(0.0, 26.0, age))) * painted * uTune.z;   // quick surface dry, slow deep dry
    soilCol = IB.rgb * vec3(1.07, 0.97, 0.9) * uTune.x * ao * var;
    soilCol *= mix(vec3(1.0), vec3(0.74, 0.66, 0.60), wet);  // damp: darker and redder
    soilCol *= 1.0 + 0.30 * fM.g * fM.g;                      // berm thrown up at the pass edge
    rough = mix(1.0, 0.66, wet);
    nW.xz += (nz1.rg - 0.5) * clodAmt * 0.7 * (0.6 + 0.4 * h);
    nW.xz += Ax * (fM.g * (1.0 - fM.g)) * 0.0;
  }

  // ---------------- untilled ground ----------------
  vec3 baseCol;
  {
    vec2 q = vec2(uCropP.y * fp.x + uCropP.z * fp.y, -uCropP.z * fp.x + uCropP.y * fp.y);
    float rp = q.x / uCropP.x, cp = q.y / (uCropP.x * 2.6);
    float rfw = length(vec2(dFdx(rp), dFdy(rp))), cfw = length(vec2(dFdx(cp), dFdy(cp)));
    float rows = cos(6.28318 * rp) * (1.0 - smoothstep(0.12, 0.45, rfw)) + 0.3 * cos(6.28318 * cp + 6.0 * nz3.b) * (1.0 - smoothstep(0.12, 0.45, cfw));
    // beyond the pixel-resolvable rows keep a soft, mip-safe mottling so the far crop is not a flat card
    vec3 far = mix(uCropFarB, uCropFarA, smoothstep(0.25, 0.75, nz2.b)) * (0.90 + 0.2 * nz3.b) * (0.93 + 0.14 * nz1.b);
    far *= 1.0 - uTune2.x * rows;
    far *= 0.9 + 0.2 * texture2D(uNoise, vec2(q.x * 0.9, q.y * 0.07)).a;   // drill-row streaks that survive into the distance (mip filtered)
    float near3 = uCropP.w * (1.0 - smoothstep(uCrop3D.z * 0.4, uCrop3D.z * 0.92, distance(fp, uCrop3D.xy)));
    vec3 under = uCropUnder * (0.7 + 0.6 * nz1.a) * (1.0 - 0.25 * cos(6.28318 * rp + 3.14159) * (1.0 - smoothstep(0.12, 0.45, rfw)));
    baseCol = mix(far, under, near3) * uTune.y;

    // verge: ragged strip of grass just inside the boundary
    float vd = fC.r * ${id.toFixed(1)};
    float verge = 1.0 - smoothstep(0.25, 0.75, vd + (nz1.b - 0.5) * 0.9 + (nz3.a - 0.5) * 0.5);
    vec3 grass = mix(vec3(0.115, 0.36, 0.035), vec3(0.24, 0.52, 0.06), nz1.b) * (0.8 + 0.4 * nz3.b) * uTune2.z;
    baseCol = mix(baseCol, grass * 0.8, verge * 0.85);

    // pole pads
    float pad = smoothstep(0.49, 0.51, fC.g);
    float bushy = step(0.5, fC.b);
    float poleD = fC.a * ${sd.toFixed(1)};
    vec3 padCol = mix(grass * (0.9 + 0.5 * nz1.a), vec3(0.035, 0.11, 0.02) * (0.7 + 0.6 * nz1.b), bushy);
    float gravel = (1.0 - smoothstep(uTune2.y - 0.12, uTune2.y + 0.12, poleD + (nz1.b - 0.5) * 0.25)) * (1.0 - bushy);
    padCol = mix(padCol, vec3(0.50, 0.47, 0.42) * (0.75 + 0.5 * nz1.a), gravel);
    baseCol = mix(baseCol, padCol, pad);
  }

  vec3 alb = mix(baseCol, soilCol, till);
  // contact shade where standing crop meets the soil
  alb *= 1.0 - 0.25 * (1.0 - abs(fM.r * 2.0 - 1.0)) * step(pix, 0.2);
  fsNormalW = normalize(mix(vec3(0.0, 1.0, 0.0), nW, till));
  fsRough = mix(1.0, rough, till);

  // leftover highlight
  fsEmit = vec3(0.0);
  float glow = 0.0, ring = 0.0;
  for (int i = 0; i < ${ss}; i++) {
    vec4 hl = uHi[i]; if (hl.z <= 0.0) continue;
    float d = distance(fp, hl.xy);
    glow = max(glow, 1.0 - smoothstep(hl.z * 0.45, hl.z, d));
    float rw = max(0.12, pix * 1.5);
    ring = max(ring, 1.0 - smoothstep(0.0, rw, abs(d - hl.z * (1.0 + 0.08 * uPulse))));
  }
  glow *= 1.0 - till;
  alb = mix(alb, vec3(1.0, 0.86, 0.25), glow * (0.25 + 0.45 * uPulse));
  fsEmit = vec3(1.0, 0.78, 0.2) * (glow * 0.35 * uPulse + ring * (0.35 + 0.4 * uPulse));
  diffuseColor.rgb = alb;
}
`;function R0(i,t){let e=new _r(i.polygon.map(([c,h])=>new At(c,h))),n=new Ro(e),s=n.attributes.position;for(let c=0;c<s.count;c++){let h=s.getX(c),f=s.getY(c);s.setXYZ(c,h,0,f)}let r=n.attributes.normal;for(let c=0;c<r.count;c++)r.setXYZ(c,0,1,0);let o=n.index;if(o){let c=o.getX(0),h=o.getX(1),f=o.getX(2);if((s.getZ(h)-s.getZ(c))*(s.getX(f)-s.getX(c))-(s.getX(h)-s.getX(c))*(s.getZ(f)-s.getZ(c))<0)for(let u=0;u<o.count;u+=3){let p=o.getX(u+1);o.setX(u+1,o.getX(u+2)),o.setX(u+2,p)}}n.computeBoundingSphere(),n.computeBoundingBox();let a=new $i({color:16777215,roughness:1,metalness:0});a.onBeforeCompile=c=>{Object.assign(c.uniforms,t),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFsWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vFsWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+_b).replace("#include <map_fragment>",yb).replace("#include <roughnessmap_fragment>","float roughnessFactor = fsRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(fsNormalW, 0.0)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fsEmit;")},a.customProgramCacheKey=()=>"fauramin-ground-v1";let l=new xe(n,a);return l.receiveShadow=!0,l.name="surface.ground",l.matrixAutoUpdate=!1,{mesh:l,dispose(){n.dispose(),a.dispose()}}}function C0(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bb(i,t=7){let e=C0(t),n=[],s=[],r=[];for(let a=0;a<i;a++){let l=(a+.2+.6*e())/i*Math.PI*2,c=i>1?.2+.3*e():0,h=Math.cos(l)*c,f=Math.sin(l)*c,d=e()*Math.PI*2,u=Math.cos(d),p=Math.sin(d),x=d+1.2+e()*.8,m=Math.cos(x),g=Math.sin(x),_=.68+.32*e(),M=.16+.26*e(),y=.07,S=.1+.05*e(),b=n.length/3,v=.8+.4*e(),w=(E,T,A,R)=>{n.push(h+u*E+m*A*R,T,f+p*E+g*A*R),r.push(v,1,0)};w(0,0,-1,y),w(0,0,1,y),w(M,_,-1,S),w(M,_,1,S),s.push(b,b+1,b+2,b+1,b+3,b+2)}let o=new Se;return o.setAttribute("position",new ne(n,3)),o.setIndex(s),o.setAttribute("normal",new ne(r,3)),o}var Mb=`
attribute vec2 iPos; attribute vec4 iRnd;
${Nr}
varying vec3 vCropCol;
`,Sb=`
  vec2 cLp = mod(iPos - uCropGrid.xy + 0.5 * uCropGrid.z, uCropGrid.z) - 0.5 * uCropGrid.z;
  vec2 cQ = uCropGrid.xy + cLp;
  vec2 cBase = vec2(uCropP.y * cQ.x - uCropP.z * cQ.y, uCropP.z * cQ.x + uCropP.y * cQ.y);
  float cFade = 1.0 - smoothstep(uCropGrid.w * 0.7, uCropGrid.w * 0.98, length(cLp));
  float cCF = 1.0 - smoothstep(uCropGrid.w * 0.4, uCropGrid.w * 0.92, length(cLp));
  float cVis = step(iRnd.x * 0.9 + 0.02, cFade);
  vec2 cUv = (cBase - uMap.xy) * uMap.zw;
  cVis *= step(0.0, cUv.x) * step(cUv.x, 1.0) * step(0.0, cUv.y) * step(cUv.y, 1.0);
  vec4 cC = textureLod(uCover, cUv, 0.0);
  cVis *= step(0.045, cC.r) * step(cC.g, 0.5);
  vec4 cD = texelFetch(uData, ivec2(clamp(floor(cUv * uMapPx), vec2(0.0), uMapPx - 1.0)), 0);
  float cKnock = 0.0; vec2 cFwd = vec2(0.0);
  if (cD.a > 0.5) { cKnock = clamp((uTime - cD.b) / (0.035 + 0.05 * iRnd.y), 0.0, 1.0); cFwd = vec2(sin(cD.g), -cos(cD.g)); }
  cVis *= step(cKnock, 0.999);
  float cY = position.y;
  float cH = uCropShape.x * (0.72 + 0.56 * iRnd.y) * mix(0.3, 1.0, cFade);
  float cS = uCropShape.y * (0.8 + 0.55 * iRnd.z);
  float cAng = iRnd.w * 6.28318; float cCa = cos(cAng), cSa = sin(cAng);
  vec2 cXZ = vec2(cCa * position.x - cSa * position.z, cSa * position.x + cCa * position.z);
  cXZ *= cS;
  float cWv = sin(uWind * 1.6 + cBase.x * 0.19 + cBase.y * 0.13) + 0.5 * sin(uWind * 2.7 + cBase.x * 0.47 - cBase.y * 0.36 + iRnd.w * 3.0);
  float cK2 = cKnock * cKnock;
  vec3 transformed = vec3(cBase.x + cXZ.x, cY * cH * (1.0 - 0.92 * cK2), cBase.y + cXZ.y);
  transformed.xz += vec2(0.8, 0.6) * (cWv * uCropShape.w * cY * cY * cH) + cFwd * (cK2 * cY * cH * 0.9);
  transformed = mix(vec3(cBase.x, -0.5, cBase.y), transformed, cVis);
  float cG = smoothstep(0.1, 0.55, cY); float cTip = smoothstep(0.55, 0.8, cY);
  vCropCol = mix(uCropBase, uCropTop * (0.72 + 0.5 * cTip) * (0.84 + 0.3 * iRnd.z) * normal.x * mix(vec3(1.0), vec3(1.04, 0.97, 0.88), iRnd.x), cG) * (1.0 + 0.05 * cWv * cG) * uTune.y;
  vec3 cFar = mix(uCropFarB, uCropFarA, smoothstep(0.25, 0.75, textureLod(uNoise, cBase.yx * 0.041 + 0.37, 1.0).b)) * uTune.y;
  vCropCol = mix(cFar, vCropCol, cCF);
  float cGlow = 0.0;
  for (int i = 0; i < ${ss}; i++) { vec4 hl = uHi[i]; if (hl.z > 0.0) cGlow = max(cGlow, 1.0 - smoothstep(hl.z * 0.45, hl.z, distance(cBase, hl.xy))); }
  vCropCol = mix(vCropCol, vec3(1.0, 0.86, 0.25) * 1.3, cGlow * (0.25 + 0.5 * uPulse));
`;function I0(i,{spacing:t,grid:e,blades:n}){let s=Math.round(e/t),r=s*t,o=s*s,a=C0(99),l=new Un,c=bb(n);l.setAttribute("position",c.attributes.position),l.setAttribute("normal",c.attributes.normal),l.setIndex(c.index);let h=new Float32Array(o*2),f=new Float32Array(o*4);for(let p=0,x=0;p<s;p++)for(let m=0;m<s;m++,x++)h[x*2]=(m+.5+(a()-.5)*.22)*t,h[x*2+1]=(p+.5+(a()-.5)*.7)*t,f[x*4]=a(),f[x*4+1]=a(),f[x*4+2]=a(),f[x*4+3]=a();l.setAttribute("iPos",new wn(h,2)),l.setAttribute("iRnd",new wn(f,4)),l.instanceCount=o;let d=new Ze({color:16777215,side:Me});d.onBeforeCompile=p=>{Object.assign(p.uniforms,i),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
`+Mb).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",Sb),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCropCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vCropCol;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},d.customProgramCacheKey=()=>"fauramin-crop-v1";let u=new xe(l,d);return u.frustumCulled=!1,u.receiveShadow=!0,u.castShadow=!1,u.name="surface.crop",u.matrixAutoUpdate=!1,{mesh:u,G:r,radius:r/2,count:o,tris:o*n*2,dispose(){l.dispose(),c.dispose(),d.dispose()}}}function ad(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zc(i,t,{depth:e=!1,grow:n=.3,tuft:s=!1,leaf:r=!1}={}){return i.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vPadW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vPadW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`),(s||r)&&(o.vertexShader=o.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"));let a=`
      vec2 pUv = (vPadW.xz - uMap.xy) * uMap.zw;
      if (textureLod(uMask, pUv, 0.0).r > 0.5) discard;
      if (textureLod(uCover, pUv, 0.0).g < ${(.5-n/4).toFixed(4)}) discard;`;o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;
`+Nr),e?o.fragmentShader=o.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+a):o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a}
      float pN = texture2D(uNoise, vPadW.xz * 0.9 + vPadW.y * 0.37).b;
      diffuseColor.rgb *= ${r?"mix(0.6, 1.12, smoothstep(0.1, 1.1, vPadW.y))":`mix(0.42, 1.2, smoothstep(0.05, ${s?"0.3":"1.0"}, vPadW.y))`} * (0.82 + 0.36 * pN) * uTune2.z;
      ${s||r?"":"diffuseColor.rgb *= 0.55 + 0.9 * smoothstep(0.35, 0.75, texture2D(uNoise, vPadW.xz * 2.3 + vPadW.y * 1.7).a); if (!gl_FrontFacing) diffuseColor.rgb *= 0.28;"}`),(s||r)&&(o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`))},i.customProgramCacheKey=()=>"fauramin-pad-"+(e?"d":"c")+n+s+r,i}function P0(i,t,e){let n=new ke;n.name="surface.pads";let s=ad(4242),r=i.obstacles??[],o=[],a=[];for(let d of r){if(!d.bushy||!d.pad)continue;let u=e==="low"?.95:.72,p=Math.ceil(d.pad*2/u);for(let x=0;x<p;x++)for(let m=0;m<p;m++){let g=d.x-d.pad+(m+.5+(s()-.5)*.7)*u,_=d.z-d.pad+(x+.5+(s()-.5)*.7)*u,M=Math.hypot(g-d.x,_-d.z),y=(.5+.3*s())*(e==="low"?1.2:1);M<(d.towerR??1.5)+y*.55||a.push({x:g,z:_,rad:y,sy:.85+.6*s(),rot:s()*6.283,tone:s(),lift:.25+.3*s()})}}let l=0,c=0;if(a.length){let d=new Ts(1,2),u=d.attributes.position,p=ad(5),x=new Map;for(let z=0;z<u.count;z++){let G=u.getX(z).toFixed(3)+u.getY(z).toFixed(3)+u.getZ(z).toFixed(3),X=x.get(G);X===void 0&&(X=.86+.28*p(),x.set(G,X)),u.setXYZ(z,u.getX(z)*X,u.getY(z)*X,u.getZ(z)*X)}for(let z=0;z<u.count;z++){let G=Math.hypot(u.getX(z),u.getY(z),u.getZ(z));d.attributes.normal.setXYZ(z,u.getX(z)/G,u.getY(z)/G,u.getZ(z)/G)}let m=zc(new Ze({color:16777215,side:Me}),t),g=new pn(d,m,a.length),_=new Yt,M=new qe,y=new Mn,S=new Ht,b=new H,v=new H;a.forEach((z,G)=>{y.set((s()-.5)*.6,z.rot,(s()-.5)*.6),M.setFromEuler(y),b.set(z.rad,z.rad*z.sy,z.rad),v.set(z.x,z.rad*z.sy*z.lift+.12,z.z),_.compose(v,M,b),g.setMatrixAt(G,_),S.setRGB(.022+.02*z.tone,.075+.05*z.tone,.012+.01*z.tone),g.setColorAt(G,S),z.q=M.clone(),z.cy=v.y}),g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.castShadow=!0,g.receiveShadow=!0,g.frustumCulled=!1,g.name="surface.bushes",g.customDepthMaterial=zc(new br({depthPacking:Eu,side:Me}),t,{depth:!0}),n.add(g),l=a.length,o.push(d,m,g.customDepthMaterial,g);let w=e==="low"?26:60,E=[],T=[],A=ad(77);for(let z=0;z<4;z++){let G=z/4*Math.PI*2+A(),X=Math.cos(G),q=Math.sin(G),B=E.length/3,Z=.8+.4*A(),tt=.35+.5*A(),et=.26;E.push(0,0,0,X*Z*.5-q*et,tt*.6,q*Z*.5+X*et,X*Z*.5+q*et,tt*.6,q*Z*.5-X*et,X*Z,tt,q*Z),T.push(B,B+1,B+2,B+1,B+3,B+2)}let R=new Se;R.setAttribute("position",new ne(E,3)),R.setIndex(T),R.computeVertexNormals();let C=zc(new Ze({color:16777215,side:Me}),t,{leaf:!0}),P=new pn(R,C,a.length*w),L=new H,N=new H(0,1,0),I=new qe,D=new qe,k=0;for(let z of a)for(let G=0;G<w;G++){let X=A()*1.25-.25,q=A()*Math.PI*2,B=Math.sqrt(Math.max(0,1-X*X));L.set(B*Math.cos(q),X,B*Math.sin(q)),v.set(L.x*z.rad,L.y*z.rad*z.sy,L.z*z.rad).multiplyScalar(.97).applyQuaternion(z.q),v.x+=z.x,v.y+=z.cy,v.z+=z.z,v.y<.03&&(v.y=.03),L.applyQuaternion(z.q),L.y+=.9,L.normalize(),I.setFromUnitVectors(N,L),D.setFromAxisAngle(N,A()*6.283),I.multiply(D);let Z=.15+.12*A();b.set(Z,Z,Z),_.compose(v,I,b),P.setMatrixAt(k,_);let tt=A(),et=A()<.22?1:0;S.setRGB(.05+.06*tt+.07*et,.15+.15*tt+.13*et,.024+.014*tt+.02*et),P.setColorAt(k++,S)}P.instanceMatrix.needsUpdate=!0,P.instanceColor.needsUpdate=!0,P.receiveShadow=!0,P.frustumCulled=!1,P.name="surface.leaves",n.add(P),c=k,o.push(R,C,P)}let h=[];for(let d of r){if(d.bushy||!d.pad)continue;let u=e==="low"?.5:.3,p=Math.ceil(d.pad*2/u);for(let x=0;x<p;x++)for(let m=0;m<p;m++){let g=d.x-d.pad+(m+s())*u,_=d.z-d.pad+(x+s())*u;Math.hypot(g-d.x,_-d.z)<(d.towerR??1.5)+1||h.push({x:g,z:_,s:.22+.2*s(),h:.16+.2*s(),rot:s()*6.283,tone:s()})}}let f=0;if(h.length){let d=new xo(1,1,5,1,!0);d.translate(0,.5,0),d.rotateX(Math.PI),d.translate(0,1,0);let u=zc(new Ze({color:16777215,side:Me}),t,{grow:.05,tuft:!0}),p=new pn(d,u,h.length),x=new Yt,m=new qe,g=new Mn,_=new Ht,M=new H,y=new H;h.forEach((S,b)=>{g.set(0,S.rot,0),m.setFromEuler(g),M.set(S.s,S.h,S.s),y.set(S.x,0,S.z),x.compose(y,m,M),p.setMatrixAt(b,x),_.setRGB(.1+.09*S.tone,.36+.16*S.tone,.03+.03*S.tone),p.setColorAt(b,_)}),p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,p.receiveShadow=!0,p.frustumCulled=!1,p.name="surface.padgrass",n.add(p),f=h.length,o.push(d,u,p)}return{group:n,bushCount:l,leafCount:c,tuftCount:f,dispose(){for(let d of o)d.dispose?.()}}}var L0={high:{ppm:14,cropSpacing:.37,cropGrid:104,blades:7,coverPpm:6},low:{ppm:8,cropSpacing:.6,cropGrid:90,blades:6,coverPpm:4}};function D0({renderer:i,scene:t,fieldSim:e=null,fieldDef:n,quality:s="high"}){let r=L0[s]??L0.high,o=A0(),a=T0(n,2),l=w0(256),c=E0(n,a,r.coverPpm);o.uNoise.value=l,o.uCover.value=c;let h=new kc(i,a,r.ppm,o),f=rd[n.crop]??rd.wheat,d=n.cropAngle??0,u=Math.cos(d),p=Math.sin(d);o.uCropP.value.set(f.row,u,p,1),o.uCropShape.value.set(f.height,f.size*r.cropSpacing/.37,f.lean,f.wind),o.uCropFarA.value.copy(Dr(f.farA)),o.uCropFarB.value.copy(Dr(f.farB)),o.uCropUnder.value.copy(Dr(f.under)),o.uCropTop.value.copy(Dr(f.top)),o.uCropBase.value.copy(Dr(f.base)),o.uTune2.value.x=f.rowContrast;let x=Math.max(1.2,...(n.obstacles??[]).map(E=>E.towerR??1.5));o.uTune2.value.y=x+.9;let m=new ke;m.name="surface";let g=R0(n,o);m.add(g.mesh);let _=r.cropSpacing;o.uCropP.value.x=_;let M=I0(o,{spacing:_,grid:r.cropGrid,blades:r.blades});m.add(M.mesh),o.uCropGrid.value.set(0,0,M.G,M.radius),o.uCrop3D.value.set(0,0,M.radius);let y=P0(n,o,s);m.add(y.group),t.add(m);let S=new H,b=new H,v=0,w={group:m,map:h,quality:s,paint(E){h.add(E)},paintMany(E,{dry:T=!1}={}){let A=T?-1e3:h.time;for(let R=0;R<E.length;R++)h.add(E[R],A)},update({dt:E=0,time:T=0,camera:A,focus:R}={}){v++,h.time=T,o.uTime.value=T,h.flush(!0);let C=performance.now()*.001;o.uWind.value=C%3600,o.uPulse.value=.5+.5*Math.sin(C*5.2);let P=R?.x??0,L=R?.z??0;if(A){A.getWorldPosition(b),A.getWorldDirection(S);let N=Math.hypot(S.x,S.z),D=M.radius*.6;S.y<-.001&&N>.001?D=Math.min(D,Math.max(0,b.y)*N/-S.y):N<=.001&&(D=0),P=b.x+(N>.001?S.x/N:0)*D,L=b.z+(N>.001?S.z/N:0)*D}o.uCrop3D.value.set(P,L,M.radius),o.uCropGrid.value.x=u*P+p*L,o.uCropGrid.value.y=-p*P+u*L},reset(){h.clear(),w.setHighlight(null)},syncFromSim(){let E=e;E?.state&&h.fillFromGrid(E.state,E.nx,E.nz,E.minX,E.minZ,E.cell??.25,Math.atan2(p,u))},fillAll(){h.fillAll(Math.atan2(p,u))},setHighlight(E){let T=o.uHi.value;for(let A=0;A<ss;A++){let R=E?.[A];R?T[A].set(R.x,R.z,Math.min(7,Math.max(1.6,Math.sqrt((R.area??1)/Math.PI)*1.5+1.3)),0):T[A].set(0,0,0,0)}},tune(E={}){let T=o.uTune.value,A=o.uTune2.value;E.soilGain!==void 0&&(T.x=E.soilGain),E.cropGain!==void 0&&(T.y=E.cropGain),E.wet!==void 0&&(T.z=E.wet),E.relief!==void 0&&(T.w=E.relief),E.rowContrast!==void 0&&(A.x=E.rowContrast),E.grassGain!==void 0&&(A.z=E.grassGain),E.crop3D!==void 0&&(o.uCropP.value.w=E.crop3D?1:0,M.mesh.visible=!!E.crop3D)},stats(){return{quality:s,map:[h.w,h.h],ppm:+h.ppm.toFixed(2),strokes:h.total,flushes:h.flushes,cropInstances:M.count,cropTris:M.tris,cropRadius:M.radius,bushInstances:y.bushCount,leafInstances:y.leafCount,padTufts:y.tuftCount}},sampleDebug(E,T){try{return h.sample(E,T)}catch{return null}},dispose(){t.remove(m),g.dispose(),M.dispose(),y.dispose(),h.dispose(),l.dispose(),c.dispose()}};return w}var ld=70*Math.PI/180,ud=[.62,-.785],N0=Math.hypot(...ud),Vn=new H(ud[0]/N0*Math.cos(ld),Math.sin(ld),ud[1]/N0*Math.cos(ld)).normalize(),dd=new Ht("#fff2df"),fd=3,pd=new Ht("#d5e0ff"),F0=new Ht("#a8896c"),md=1,ta="#a5afda",U0="#2f74d6",k0=i=>new oe().set(...i).invert(),wb=k0([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),Eb=k0([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),rs=new H,cd=i=>{i=Math.min(Math.max(i,0),.98);let t=1-.983729*i,e=.0245786-.432951*i,n=-90537e-9-.238081*i;return(-e+Math.sqrt(Math.max(e*e-4*t*n,0)))/(2*t)};function z0(i,t=new Ht){return t.set(i),rs.set(t.r,t.g,t.b).applyMatrix3(Eb),rs.set(cd(rs.x),cd(rs.y),cd(rs.z)).applyMatrix3(wb).multiplyScalar(.6),t.setRGB(Math.max(rs.x,4e-4),Math.max(rs.y,4e-4),Math.max(rs.z,4e-4))}var hd=["r","g","b"].map(i=>(dd[i]*fd*Vn.y+pd[i]*md)/Math.PI);function Qt(i,t=1){let e=z0(i);return e.setRGB(e.r/hd[0]*t,e.g/hd[1]*t,e.b/hd[2]*t)}function sn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Tb={},Oc=(i,t)=>Tb[i]??=t();function Ab(i,t){let e=sn(t),n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=e();return n}function Ns(i,t,e,n=.5){let s=[],r=1,o=0;for(let a=0;a<t;a++)s.push({n:i<<a,a:Ab(i<<a,e+a*17),amp:r}),o+=r,r*=n;return(a,l)=>{let c=0;for(let{n:h,a:f,amp:d}of s){let u=(a-Math.floor(a))*h,p=(l-Math.floor(l))*h,x=Math.floor(u)%h,m=Math.floor(p)%h,g=u-Math.floor(u),_=p-Math.floor(p);g=g*g*(3-2*g),_=_*_*(3-2*_);let M=(x+1)%h,y=(m+1)%h;c+=d*((f[m*h+x]*(1-g)+f[m*h+M]*g)*(1-_)+(f[y*h+x]*(1-g)+f[y*h+M]*g)*_)}return c/o}}function Bc(i,t,e,{wrap:n=Wi,aniso:s=8,mips:r=!0}={}){let o=new fn(i,t,e,je,Be);return o.wrapS=o.wrapT=n,o.magFilter=Le,o.minFilter=r?An:Le,o.generateMipmaps=r,o.anisotropy=s,o.needsUpdate=!0,o}function O0(){let t=Oc("noise",()=>{let e=new Uint8Array(1048576),n=52,s=sn(5),r=new Float32Array(n*n),o=new Float32Array(n*n),a=new Float32Array(n*n);for(let m=0;m<n*n;m++)r[m]=s(),o[m]=s(),a[m]=s();let l=Ns(8,5,11,.6),c=Ns(110,2,23,.7),h=Ns(4,5,37,.5),f=new Float32Array(512*512),d=new Float32Array(512*512),u=new Float32Array(512*512),p=new Float32Array(512*512);for(let m=0;m<512;m++)for(let g=0;g<512;g++){let _=g/512,M=m/512,y=m*512+g,S=_*n,b=M*n,v=Math.floor(S),w=Math.floor(b),E=9,T=0;for(let A=-1;A<2;A++)for(let R=-1;R<2;R++){let C=(w+A+n)%n*n+(v+R+n)%n,P=v+R+r[C]-S,L=w+A+o[C]-b,N=P*P+L*L;N<E&&(E=N,T=a[C])}f[y]=l(_,M),d[y]=c(_,M),u[y]=h(_,M),p[y]=(1-Math.sqrt(E))*.62+T*.28+d[y]*.35}let x=(m,g)=>{let _=0,M=0;for(let y of m)_+=y;_/=m.length;for(let y of m)M+=(y-_)**2;M=Math.sqrt(M/m.length);for(let y=0;y<m.length;y++)e[y*4+g]=Math.max(0,Math.min(255,128+(m[y]-_)/M*48))};return x(p,0),x(f,1),x(d,2),x(u,3),e});return Bc(t,512,512)}function B0(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});r.fillStyle=`rgb(${e},0,0)`,r.fillRect(0,0,i,t),n(r);let o=r.getImageData(0,0,i,t).data,a=new Uint8Array(i*t*4);for(let l=0;l<t;l++)for(let c=0;c<i;c++){let h=((t-1-l)*i+c)*4,f=(l*i+c)*4;a[h]=a[h+1]=a[h+2]=o[f],a[h+3]=o[f+1]}return a}var ea=i=>`rgb(${Math.max(0,Math.min(255,i|0))},255,0)`;function H0(){let i=Oc("leaf",()=>B0(512,256,150,t=>{let e=sn(77);t.save(),t.beginPath(),t.rect(0,0,254,256),t.clip();for(let n=0;n<330;n++){let s=e()*6.283,r=Math.sqrt(e())*(92+26*Math.sin(s*5+1)),o=128+Math.cos(s)*r,a=128+Math.sin(s)*r;t.save(),t.translate(o,a),t.rotate(e()*6.283),t.fillStyle=ea(95+n/330*90+e()*70),t.beginPath(),t.ellipse(0,0,11+e()*6,5+e()*3,0,0,7),t.fill(),t.restore()}t.restore(),t.fillStyle="rgb(255,255,0)",t.fillRect(256,0,256,256)}));return Bc(i,512,256,{wrap:un,aniso:4})}function V0(){let i=Oc("tuft",()=>B0(512,512,140,t=>{let e=sn(31);t.lineCap="round";for(let n of[128,384]){t.save(),t.beginPath(),t.rect(n-126,2,252,252),t.clip();let s=n>200,r=s?11:10;for(let o=0;o<r;o++){let a=o*2.4+e()*.5,l=Math.sqrt((o+.3)/r)*88,c=n+Math.cos(a)*l,h=128+Math.sin(a)*l,f=e()*90,d=(s?20:25)+e()*14;for(let u=0;u<17;u++){let p=u/17,x=e()*6.283,m=s?d*(.55+e()*.75)*(1-p*.4):13+e()*14,g=s?0:d*Math.sqrt(e())*1.15,_=e()*6.283,M=c+Math.cos(_)*g,y=h+Math.sin(_)*g;t.strokeStyle=ea(40+f+p*95+e()*45),t.lineWidth=s?5:8+e()*5,t.beginPath(),t.moveTo(M,y),t.lineTo(M+Math.cos(x)*m,y+Math.sin(x)*m),t.stroke()}}t.restore()}t.translate(0,256),t.save(),t.beginPath(),t.rect(2,0,252,256),t.clip();for(let n=0;n<74;n++){let s=34+e()*188,r=120+e()*100,o=(e()-.5)*60+(s-128)*.22,a=n/74;t.strokeStyle=ea(70+a*80+e()*30),t.lineWidth=3+e()*3,t.beginPath(),t.moveTo(s,256),t.quadraticCurveTo(s,256-r*.6,s+o,256-r),t.stroke(),t.strokeStyle=ea(135+a*80+e()*50),t.lineWidth=8+e()*5;let l=s+o,c=256-r;t.beginPath(),t.moveTo(l,c),t.lineTo(l+o*.22,Math.max(8,c-20-e()*12)),t.stroke()}t.restore(),t.save(),t.beginPath(),t.rect(258,0,252,256),t.clip();for(let n=0;n<80;n++){let s=300+e()*168,r=70+e()*150,o=(e()-.5)*120+(s-384)*.4,a=n/80;t.fillStyle=ea(90+a*100+e()*50);let l=5+e()*5;t.beginPath(),t.moveTo(s-l,256),t.quadraticCurveTo(s-l*.5,256-r*.7,s+o,256-r),t.quadraticCurveTo(s+l,256-r*.6,s+l,256),t.fill()}t.restore()}));return Bc(i,512,512,{wrap:un,aniso:4})}function G0(){let s=Oc("cloud",()=>{let r=new Uint8Array(1310720),o=Ns(4,5,91,.6),a=Ns(4,5,191,.6),l=sn(1234);for(let c=0;c<8;c++){let h=c>=5,f=h?12:17,d=[],u=c%4*256,p=(c>>2)*160;for(let x=0;x<f;x++){let m=l()*2-1,g=1-Math.abs(m)**1.7,_=(h?9:12)+g*(h?14:24)*(.5+l()*.6);d.push([128+m*(h?88:74),48+(h?3:8)*l()+l()*g*(h?12:42),_])}for(let x=0;x<160;x++)for(let m=0;m<256;m++){let g=m/256*.8+c*.137,_=x/160*.5+c*.31,M=m+(o(g,_)-.5)*46,y=x+(a(g,_)-.5)*38,S=0,b=0,v=0;for(let[P,L,N]of d){let I=(M-P)/N,D=(y-L)/N,k=1-I*I-D*D;if(k>-.35){let z=Math.max(0,k+.35);S=Math.max(S,z);let G=z*z*z;b+=G*(.5+.5*Math.max(-1,Math.min(1,D*1.1-I*.25))),v+=G}}let w=Math.max(0,Math.min(1,(y-34)/16)),E=Math.max(0,Math.min(1,S*1.9-.12))*w,T=Math.max(0,Math.min(1,(y-40)/60)),A=v>0?.55*(b/v)+.45*T:0,R=Math.min(1,m/12,(255-m)/12,x/8,(159-x)/8),C=((p+x)*1024+u+m)*4;r[C]=r[C+1]=r[C+2]=Math.min(255,(A*1.05+(a(g*2.3,_*2.3)-.5)*.35)*255|0)<0?0:Math.max(0,Math.min(255,(A*1.05+(a(g*2.3,_*2.3)-.5)*.35)*255)),r[C+3]=E*E*(3-2*E)*R*255}}return r});return Bc(s,1024,320,{wrap:un,aniso:1})}var Fr={grass:0,wheat:1,ripe:2,orange:3,soil:4,village:5,green:6,stubble:7,wood:8},Re=1536,Gn=1024,W0=[["#45662c","#83a148"],["#976638","#d3a963"],["#8a5019","#d2943a"],["#9a4f2d","#de9060"],["#231a18","#4b3a33"],["#6a8042","#a9a486"],["#4f7a2a","#93bd4e"],["#a98a55","#dcc48e"],["#2c4f22","#56803a"]];function Rb(i,t,e){let n=1e12,s=1;for(let r=0,o=i.length-1;r<i.length;o=r++){let a=i[o][0]-i[r][0],l=i[o][1]-i[r][1],c=t-i[r][0],h=e-i[r][1],f=Math.max(0,Math.min(1,(c*a+h*l)/(a*a+l*l))),d=c-a*f,u=h-l*f;n=Math.min(n,d*d+u*u);let p=e>=i[r][1],x=e<i[o][1],m=a*h>l*c;(p&&x&&m||!p&&!x&&!m)&&(s=-s)}return s*Math.sqrt(n)}function X0(i){let t=i.polygon,e=t.map(L=>L[0]),n=t.map(L=>L[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n),l=i.scenery,c=l.neighbours,h=sn([...i.id].reduce((L,N)=>L*31+N.charCodeAt(0),7)),f=[],d=(s+r)/2,u=9,p=(L,N,I,D,k)=>{let z=[];for(let G=0;G<L.length;G++){let X=L[G],q=L[(G+1)%L.length],B=(X[0]*N+X[1]*I-D)*k,Z=(q[0]*N+q[1]*I-D)*k;if(B<=0&&z.push(X),B*Z<0){let tt=B/(B-Z);z.push([X[0]+(q[0]-X[0])*tt,X[1]+(q[1]-X[1])*tt])}}return z},x=L=>N=>{let I={type:Fr[L]??0,tint:h(),ang:h(),poly:N};return f.push(I),{leaf:I}},m=(L,N,I,D,k,z=!1)=>G=>{let X=p(G,L,N,I,1),q=p(G,L,N,I,-1);return{nx:L,nz:N,d:I,hid:z,a:D(X),b:k(q)}},g=(L,N,I,D)=>m(1,0,L,N,I,D),_=(L,N,I,D)=>m(0,1,L,N,I,D),M=["wheat","wheat","ripe","orange","soil","soil","grass","green","stubble","wheat","wood"],y=L=>N=>{let I=1e9,D=-1e9,k=1e9,z=-1e9,G=0,X=0;for(let[vt,Wt]of N)I=Math.min(I,vt),D=Math.max(D,vt),k=Math.min(k,Wt),z=Math.max(z,Wt),G+=vt,X+=Wt;if(N.length<3)return x("grass")(N);G/=N.length,X/=N.length;let q=D-I,B=z-k,Z=Math.hypot(G,X),tt=150+Z*.22+h()*130;if(Math.max(q,B)<tt)return x(L??M[h()*M.length|0])(N);let et=(h()-.5)*.34,nt=Math.cos(et),mt=Math.sin(et),Et=.36+h()*.28,rt,ht,_t;return q>B?(rt=nt,ht=mt,_t=(I+q*Et)*nt+X*mt):(rt=-mt,ht=nt,_t=-G*mt+(k+B*Et)*nt),m(rt,ht,_t,y(),y())(N)},S=[],b,v=(L,N,I,D,k)=>S.push({axis:L,pos:N,a:I,b:D,w:k}),w=c.north,E=c.south,T=g(r+130,_(o-215,y(),x(w)),y()),A=g(r+185,x(c.east),y());if(l.trackSide==="west"){let L=s-3,N=a+u+6;v(0,L,-Re,Re,2),v(1,N,-Re,L,2.7),v(1,o-232,-Re,Re,2.6),v(1,a+190,L,Re,2.4),b=g(L,_(o-62,_(o-150,y(),g(L-90,x("grass"),x("wood"))),_(N,g(s-290,y(),x(c.west)),g(L-170,y(),_(a+190,x(E==="grass"?"wheat":"soil"),y())))),_(o-2.4,T,_(a+u-1.5,A,_(a+190,g(r+70,x(E),y()),g(r+160,x("soil"),y())))))}else{let L=a+u+3;v(1,L,-Re,Re,2),v(0,s-16,L,Re,2.5),v(0,r+200,-Re,Re,2.4),v(1,o-240,-Re,Re,2.6),b=_(L,_(o-2.4,g(s-40,y(),T),_(a+2,g(d,g(s-210,y(),x(c.west)),g(r+200,x(c.east),y()),!0),x("grass"))),g(s-16,g(s-220,y(),x("ripe")),_(L+180,g(r+90,x(E),x("soil")),y())))}let R=b([[-Re,-Re],[Re,-Re],[Re,Re],[-Re,Re]]),C=(L,N)=>{let I=R,D=1e9;for(;!I.leaf;){let k=I.nx*L+I.nz*N-I.d;I.hid||(D=Math.min(D,Math.abs(k))),I=k<0?I.a:I.b}return C.d=D,I.leaf};return{def:i,poly:t,x0:s,x1:r,z0:o,z1:a,headZ:a,H:u,leaves:f,roads:S,find:C,roadDist:(L,N)=>{let I=1e9;for(let D of S){let k=D.axis?N:L,z=D.axis?L:N,G=Math.max(D.a-z,z-D.b,0);I=Math.min(I,Math.hypot(k-D.pos,G)-D.w)}return I},dist:(L,N)=>Rb(t,L,N)}}var q0=i=>`
#define NP ${i.poly.length}
#define NR ${i.roads.length}
uniform sampler2D uLandA, uLandD, uNoise; uniform vec2 uPoly[NP]; uniform vec4 uRoad[NR]; uniform float uRoadW[NR]; uniform vec4 uHead; uniform vec3 uLo[9], uHi[9]; uniform float uTime;
float polyD(vec2 p){ float d=1e12,s=1.; for(int i=0;i<NP;i++){ int j=i==0?NP-1:i-1; vec2 e=uPoly[j]-uPoly[i],w=p-uPoly[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=uPoly[i].y,p.y<uPoly[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
float roadD(vec2 p){ float d=1e4; for(int i=0;i<NR;i++){ vec4 r=uRoad[i]; vec2 q=r.x<.5?p:p.yx; float al=max(max(r.z-q.y,q.y-r.w),0.),e=length(vec2(q.x-r.y,al))-uRoadW[i],k=9.,h=max(k-abs(d-e),0.)/k; d=min(d,e)-h*h*k*.25; } return d; }
vec2 landUV(vec2 p){ return p/${(2*Re).toFixed(1)}+.5; }
`,Cb=`
varying vec3 vW; float gH = 0.;
uniform vec3 uDirt, uDirtLo, uVerge, uVergeLo; uniform float uTuft; uniform vec3 uTuftC;
vec3 groundColor(vec2 p, float dist){
  vec4 a = texture2D(uNoise, p*.0427), b = texture2D(uNoise, mat2(.8,-.6,.6,.8)*p*.0157+.37), m = texture2D(uNoise, p*.0031);
  float dp = polyD(p), dr = roadD(p); vec4 la = texture2D(uLandA, landUV(p)); int t = int(la.r*255.+.5);
  float dq = texture2D(uLandD, landUV(p)).r*25.5, ed = (b.g-.5)*1.5+(a.g-.5)*1.1, px = max(fwidth(p.x)+fwidth(p.y),.02), pr = clamp(fwidth(dr),.03,3.), pq = clamp(fwidth(dq),.03,3.), pp = clamp(fwidth(dp),.03,3.);
  if(max(abs(p.x),abs(p.y))>${(Re-8).toFixed(1)}) { t=0; dq=20.; }
  // parcel surface
  float h = a.r*.62+b.r*.38; h = mix(h, .5+(h-.5)*1.25, .6); float relief=0.; vec3 c;
  float th = la.b*3.14159; vec2 rd = t==1||t==2||t==3 ? (la.b<.5?vec2(1.,0.):vec2(0.,1.)) : vec2(cos(th),sin(th)); float row = dot(p,rd);
  if(t==4){ float f=1.-smoothstep(.12,.5,px*.8), w=abs(fract(row/.8)-.5)*2.; h=mix(.5,w,f*.8)*.75+(a.b-.5)*.5+(m.g-.5)*.5+.08; relief=w*.13*f+a.b*.07; }
  else if(t==5){ h=smoothstep(.40,.60,b.a+(a.g-.5)*.35)*.8+a.b*.25; relief=a.b*.04; }
  else if(t==0||t==8){ h=h*.42+(b.g-.5)*.7+.29+(m.a-.5)*.5; relief=a.r*.16; }
  else { float w=.5+.5*sin(row*7.85), f=1.-smoothstep(.25,.7,px); h=mix(h,h*(.72+.5*w),.55*f); h=(h-.5)*1.25+.5+(m.g-.5)*.34+(b.a-.5)*.22; relief=a.r*.34+w*.1*f; }
  c = mix(uLo[t], uHi[t], clamp(h,0.,1.15)); c *= .9+.2*la.g; c = mix(c, c*vec3(1.06,.97,.9), (m.a-.5)*1.2);
  if(t!=5 && t!=8) c *= 1. + .1*smoothstep(40.,300.,dist);
  if(uTuft>0. && t!=4 && t!=5) c *= 1.-.4*uTuft*(1.-smoothstep(.26,.46,length(p-uTuftC.xy)/uTuftC.z));
  // grass verges
  vec3 g = mix(uLo[0], uHi[0], clamp(a.r*.55+(b.g-.5)*.9+.28,0.,1.1)), v = mix(uVergeLo, uVerge, clamp(a.b*.8+(a.g-.5)*.9+.1,0.,1.1));
  float gr = 1.-smoothstep(1.55-pq,1.55+pq, dq+ed*.7); gr = max(gr, 1.-smoothstep(1.7-pp,1.7+pp, dp+ed*.5));
  if(p.y>uHead.x-.5 && p.x>uHead.z) gr = max(gr, 1.-smoothstep(uHead.y-pp,uHead.y+pp, dp+ed));
  float rv = 1.-smoothstep(.95-pr,.95+pr, dr+ed*.75); c = mix(c, g, max(gr,rv)); c = mix(c, v, rv*(.35+.65*smoothstep(1.1,.2,dr+ed*.5))*(.55+.45*smoothstep(.35,.65,b.g)));
  relief = mix(relief, a.r*.13, max(gr,rv));
  // dirt track
  float cd = abs(dr + 2.), rut = exp(-pow((cd-.9)/.3,2.)), rd2 = 1.-smoothstep(-.12-pr,.12+pr, dr+ed*.28);
  vec3 dirt = mix(uDirtLo, uDirt, clamp(.52+(b.g-.5)*1.1+(a.g-.5)*.8+(a.b-.5)*.6+(m.g-.5)*.5-rut*.26+.16*smoothstep(.5,0.,cd),0.,1.2)); dirt = mix(dirt, dirt*vec3(1.05,.95,.96), smoothstep(.45,.7,b.a));
  vec4 f1 = texture2D(uNoise, mat2(.6,.8,-.8,.6)*p*.17), f2 = texture2D(uNoise, p*.43+.2); float nearK = 1.-smoothstep(18.,70.,dist); dirt *= .9+.2*b.r; dirt *= 1.+nearK*((f1.g-.5)*.55+(f2.b-.5)*.4); dirt = mix(dirt, uDirt*1.12, nearK*smoothstep(.72,.8,f2.r)*.6);
  dirt = mix(dirt, v*.9, .75*smoothstep(.58,.7,b.g+(a.b-.5)*.4)*(1.-smoothstep(.12,.42,cd))); dirt *= 1.-.3*smoothstep(.74,.9,texture2D(uNoise,p*.13).r)*(1.-smoothstep(25.,90.,dist)); c = mix(c, dirt, rd2); relief = mix(relief, f1.g*.07*nearK+f2.r*.03*nearK-rut*.08, rd2);
  // drifting cloud shade, only on far land (never on the field or its rim)
  vec2 cp = p*.0011+vec2(uTime*.0016,uTime*.0007); float cs = smoothstep(.56,.74,texture2D(uNoise,cp).a)*smoothstep(90.,260.,dp); c *= 1.-.42*cs;
  gH = relief*(1.-smoothstep(60.,190.,dist)); return c;
}
`;function $0({layout:i,tex:t,quality:e,shared:n}){let s=new Uint8Array(Gn*Gn*4),r=new Uint8Array(Gn*Gn),o=2*Re/Gn;for(let v=0;v<Gn;v++)for(let w=0;w<Gn;w++){let E=(w+.5)*o-Re,T=(v+.5)*o-Re,A=i.find(E,T),R=v*Gn+w;s[R*4]=A.type,s[R*4+1]=A.tint*255,s[R*4+2]=A.ang*255,s[R*4+3]=255,r[R]=Math.min(255,i.find.d*10)}let a=new fn(s,Gn,Gn),l=new fn(r,Gn,Gn,Qi);a.needsUpdate=l.needsUpdate=!0,l.minFilter=l.magFilter=Le,a.minFilter=a.magFilter=Ee;let c={uLandA:{value:a},uLandD:{value:l},uNoise:{value:t.noise},uPoly:{value:i.poly.map(v=>new At(...v))},uRoad:{value:i.roads.map(v=>new ae(v.axis,v.pos,v.a,v.b))},uRoadW:{value:i.roads.map(v=>v.w)},uHead:{value:new ae(i.headZ,i.H,i.x0-1.5,0)},uLo:{value:W0.map(v=>Qt(v[0]))},uHi:{value:W0.map(v=>Qt(v[1]))},uTime:n.uTime,uDirt:{value:Qt("#d2b6ae")},uDirtLo:{value:Qt("#9b7f78")},uVerge:{value:Qt("#b4b47c")},uVergeLo:{value:Qt("#5f7d3c")},uTuft:{value:e==="high"?1:.6},uTuftC:n.uTuftC,uGain:{value:.93}},h=(v,w)=>new At(v,w),f=420,d=3400,u=[],p=[],x=-.06,m=i.poly.map((v,w)=>{let E=i.poly.length,T=i.poly[(w+E-1)%E],A=i.poly[(w+1)%E],R=T[0]-v[0],C=T[1]-v[1],P=A[0]-v[0],L=A[1]-v[1],N=Math.hypot(R,C),I=Math.hypot(P,L);return h(v[0]+(R/N+P/I)*.3,v[1]+(C/N+L/I)*.3)}),g=(v,w)=>{let E=u.length/3,T=Hn.triangulateShape(v,[w]);for(let R of[...v,...w])u.push(R.x,x,R.y);let A=[...v,...w];for(let[R,C,P]of T)(A[C].x-A[R].x)*(A[P].y-A[R].y)-(A[C].y-A[R].y)*(A[P].x-A[R].x)>0?p.push(E+R,E+P,E+C):p.push(E+R,E+C,E+P)},_=v=>[h(-v,-v),h(v,-v),h(v,v),h(-v,v)],M=Hn.isClockWise(m)?m:m.slice().reverse();g(_(f),M),g(_(d),_(f).reverse());let y=new Se;y.setAttribute("position",new ne(u,3)),y.setAttribute("normal",new ne(u.map((v,w)=>w%3===1?1:0),3)),y.setIndex(p);let S=new Ze;S.userData.u=c,S.onBeforeCompile=v=>{Object.assign(v.uniforms,c),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
`+q0(i)+Cb).replace("#include <color_fragment>","diffuseColor.rgb = groundColor(vW.xz, length(vViewPosition));").replace("#include <normal_fragment_maps>","{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gd=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gd); }")},S.customProgramCacheKey=()=>"land"+i.poly.length+"_"+i.roads.length;let b=new xe(y,S);return b.receiveShadow=!0,b.name="world-ground",b.renderOrder=2,{mesh:b,uniforms:c,dispose(){y.dispose(),S.dispose(),a.dispose(),l.dispose()}}}function Y0({layout:i,tex:t,quality:e,shared:n,land:s}){let r=e==="high",o=r?12e4:3e4,a=r?104:88,l=sn(99),c=new Float32Array(o*4);for(let m=0;m<c.length;m++)c[m]=l();let h=new Un,f=[],d=[],u=[];for(let m=0;m<2;m++){let g=m?0:1,_=m?1:0,M=m*4;for(let[y,S]of[[-1,0],[1,0],[1,1],[-1,1]])f.push(y*g,S,y*_),d.push(y*.5+.5,S);u.push(M,M+1,M+2,M,M+2,M+3)}for(let[m,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.push(m*1.2,.72+m*.2+g*.14,g*1.2),d.push(m*.5+.5,g*.5+1.5);u.push(8,10,9,8,11,10),h.setAttribute("position",new ne(f,3)),h.setAttribute("normal",new ne(f.map((m,g)=>g%3===1?1:0),3)),h.setAttribute("uv",new ne(d,2)),h.setIndex(u),h.setAttribute("aO",new wn(c,4)),h.instanceCount=o,n.uTuftC.value.z=a;let p=new Ze({map:t.tuft,alphaTest:.4,side:Me});p.onBeforeCompile=m=>{Object.assign(m.uniforms,s.uniforms),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
`+q0(i)+`
      attribute vec4 aO; uniform float uGain; uniform vec3 uTuftC, uVerge, uVergeLo; varying vec3 vC;`).replace("#include <uv_vertex>",`#include <uv_vertex>
      vec2 tp = uTuftC.z*(aO.xy+floor(uTuftC.xy/uTuftC.z-aO.xy+.5)); vec2 e2=abs(tp-uTuftC.xy)/uTuftC.z; float fd=1.-smoothstep(.0,.05,length(e2)-.27-.18*fract(aO.w*7.31));
      vec4 la=texture2D(uLandA,landUV(tp)); int t=int(la.r*255.+.5); float dq=texture2D(uLandD,landUV(tp)).r*25.5, dp=polyD(tp), dr=roadD(tp);
      vec4 nn=texture2D(uNoise,tp*.0427), nb=texture2D(uNoise,mat2(.8,-.6,.6,.8)*tp*.0157+.37); float ed=(nb.g-.5)*1.5+(nn.g-.5)*1.1;
      bool verge = dq+ed*.7<1.5 || dp+ed*.5<1.7 || dr+ed*.75<.95 || (tp.y>uHead.x-.5&&tp.x>uHead.z&&dp+ed<uHead.y); bool crop=!verge&&(t==1||t==2||t==3||t==6||t==7);
      float sz=0.,ht=0.; float k=aO.w; vec3 lo,hi;
      if(crop){ sz=.17+.13*k; ht=(t==7?.3:.55)+.42*aO.z*k; lo=uLo[t]*.5; hi=uHi[t]*(1.05+.3*(nb.g-.5)); hi=mix(hi,hi*vec3(1.07,.95,.85),nb.a)*(.9+.2*la.g); }
      else { sz=.13+.2*k*k; ht=.12+.5*k*k*nn.g*1.6; lo=uLo[0]*.8; hi=mix(uHi[0],uVerge,dr<1.6?step(.6,aO.z)*.9:step(.86,aO.z)*.7); if(!verge&&t!=0&&t!=8) sz=0.; if(aO.z<.25) sz=0.; }
      if(dp<.15||dr+ed*.28<.1) sz=0.; sz*=fd*${r?"1.":"1.55"}; ht*=fd;
      float top=step(1.5,abs(position.x)+abs(position.z)); vMapUv = vec2(uv.x*.5+(crop?0.:.5), top>.5?(uv.y*.492+.004):(uv.y*.49+.005)); if(aO.z>.5) vMapUv.x=(crop?.5:1.5)-vMapUv.x; vC=mix(lo,hi,top>.5?.92:smoothstep(.1,.95,uv.y))*(crop?uGain*(.46+.66*nn.r+.48*fract(aO.w*13.7)):.75+.4*k);`).replace("#include <begin_vertex>",`float an=aO.z*6.283, cc=cos(an), ss=sin(an); float sw=(sin(uTime*1.6+tp.x*.22+tp.y*.16)+.5*sin(uTime*2.7+tp.x*.7))*.05*min(uv.y,1.)*ht;
      vec3 transformed=vec3(tp.x+(position.x*cc-position.z*ss)*sz+sw, position.y*ht-.08, tp.y+(position.x*ss+position.z*cc)*sz+sw*.6);`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); diffuseColor=vec4(vC*(.12+tx.r*1.25), tx.a*(1.+max(0.,log2(max(length(dFdx(vMapUv*vec2(512.))),length(dFdy(vMapUv*vec2(512.)))))) *(vMapUv.x<.5&&vMapUv.y>.5?.13:.3)));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},p.customProgramCacheKey=()=>"tufts"+e+i.poly.length+"_"+i.roads.length;let x=new xe(h,p);return x.frustumCulled=!1,x.receiveShadow=!0,x.name="world-tufts",{mesh:x,dispose(){h.dispose(),p.dispose()}}}var Fs=i=>{let t=new Ht(i);return t.convertLinearToSRGB(),t};function Z0({tex:i,quality:t,shared:e}){let n=new ke;n.name="world-sky";let s=new Co(1,32,24,0,Math.PI*2,0,Math.PI*.56),r=new Ye({side:rn,depthWrite:!1,toneMapped:!1,uniforms:{uH:{value:Fs(ta)},uL:{value:Fs("#7fa6ea")},uM:{value:Fs("#4f92e6")},uZ:{value:Fs(U0)},uNoise:{value:i.noise},uTime:e.uTime,uSun:{value:Vn}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*500.),1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }",fragmentShader:`varying vec3 vD; uniform vec3 uH,uL,uM,uZ,uSun; uniform sampler2D uNoise; uniform float uTime;
    void main(){ vec3 d=normalize(vD); float e=max(d.y,0.); vec3 c=mix(uH,uL,smoothstep(0.,.06,e)); c=mix(c,uM,smoothstep(.035,.2,e)); c=mix(c,uZ,smoothstep(.2,.95,e));
      vec2 q=d.xz/(e+.12); vec2 w=vec2(q.x*.8+q.y*.6,-q.x*.6+q.y*.8); float t=uTime*.0006;
      float s=texture2D(uNoise,w*vec2(.05,.21)+vec2(t,.13)).g*.55+texture2D(uNoise,w*vec2(.11,.62)+vec2(t*1.7,.4)).a*.3+texture2D(uNoise,w*vec2(.34,1.7)).g*.15, k=texture2D(uNoise,q*.045+.21+t*.5).a;
      float ci=smoothstep(.5,.78,s)*smoothstep(.45,.66,k)*smoothstep(.02,.1,e); c=mix(c,vec3(.86,.89,.97),ci*.42);
      c+=vec3(1.,.93,.8)*(pow(max(dot(d,uSun),0.),900.)*1.2+pow(max(dot(d,uSun),0.),24.)*.13);
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }`}),o=new xe(s,r);o.frustumCulled=!1,o.renderOrder=5,n.add(o);let a=t==="high"?150:96,l=sn(4242),c=new Float32Array(a*4),h=new Float32Array(a*4);for(let p=0;p<a;p++){let x=p/a,m=x<.42?.03+l()*.09:x<.86?.1+l()*.24:.4+l()*.75,g=m<.13,_=(g?.022+m*.16:.036+l()*.05)*(.7+l()*.7);c.set([l()*6.283,m,_,g?5+(l()*3|0):l()*5|0],p*4),h.set([.78+l()*.22,(g?.52:.8)+l()*.25,l()<.5?-1:1,l()],p*4)}let f=new Un;f.setAttribute("position",new ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("aA",new wn(c,4)),f.setAttribute("aB",new wn(h,4)),f.instanceCount=a;let d=new Ye({transparent:!0,side:Me,depthWrite:!1,toneMapped:!1,uniforms:{uMap:{value:i.cloud},uTime:e.uTime,uTop:{value:Fs("#f3edf6")},uBase:{value:Fs("#a7a2cf")},uHaze:{value:Fs("#d3b6cf")}},vertexShader:`attribute vec4 aA,aB; varying vec2 vU; varying vec4 vB; varying float vE; uniform float uTime; void main(){ float az=aA.x+uTime*.0011*(.7+.6*aB.w), el=aA.y; vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el)), r=vec3(-sin(az),0.,cos(az)), u=cross(d,r); if(u.y<0.)u=-u;
      vec3 p=d+(r*position.x*aB.z+u*position.y*.625*aB.y)*aA.z; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*(p*500.),1.); gl_Position=q; gl_Position.z=q.w*.999998; vec2 c=vec2(mod(aA.w,4.),floor(aA.w/4.)); vU=(c+position.xy*.5+.5)*vec2(.25,.5); vB=aB; vE=el; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTop,uBase,uHaze; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ vec4 t=texture2D(uMap,vU); vec3 c=mix(uBase,uTop,smoothstep(.12,.72,t.r)); float h=1.-smoothstep(.03,.17,vE); c=mix(c,uHaze,h*.55); gl_FragColor=vec4(c,t.a*vB.x*(1.-.25*h)); }"}),u=new xe(f,d);return u.frustumCulled=!1,u.renderOrder=-5,n.add(u),{group:n,dispose(){s.dispose(),r.dispose(),f.dispose(),d.dispose()}}}var Ne=new H,Wn=new H,yi=new H,Ce=new H,Hc=new H,Vc=[.75,.5],In=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.f=[],this.i=[]}get count(){return this.p.length/3}vert(t,e,n,s,r,o,a,l=Vc[0],c=Vc[1],h=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a.r,a.g,a.b),this.u.push(l,c),this.f.push(h),this.count-1}quad(t,e,n,s,r){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Wn.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]),Ce.crossVectors(Ne,Wn).normalize();let o=this.count;for(let a of[t,e,n,s])this.vert(...a,Ce.x,Ce.y,Ce.z,r);this.i.push(o,o+1,o+2,o,o+2,o+3)}tri(t,e,n,s){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Wn.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Ce.crossVectors(Ne,Wn).normalize();let r=this.count;for(let o of[t,e,n])this.vert(...o,Ce.x,Ce.y,Ce.z,s);this.i.push(r,r+1,r+2)}box(t,e,n,s,r,o,a,l=0,c=a){let h=Math.cos(l),f=Math.sin(l),d=(u,p,x)=>{let m=u*s/2,g=x*o/2;return[t+m*h+g*f,e+p*r,n-m*f+g*h]};this.quad(d(-1,0,1),d(1,0,1),d(1,1,1),d(-1,1,1),a),this.quad(d(1,0,-1),d(-1,0,-1),d(-1,1,-1),d(1,1,-1),a),this.quad(d(1,0,1),d(1,0,-1),d(1,1,-1),d(1,1,1),a),this.quad(d(-1,0,-1),d(-1,0,1),d(-1,1,1),d(-1,1,-1),a),this.quad(d(-1,1,1),d(1,1,1),d(1,1,-1),d(-1,1,-1),c)}house(t,e,n,s,r,o,a,l,c,h=0){let f=Math.cos(h),d=Math.sin(h),u=.5,p=(_,M,y)=>[t+_*f+y*d,e+M,n-_*d+y*f],x=s/2,m=o/2;this.quad(p(-x,0,m),p(x,0,m),p(x,r,m),p(-x,r,m),l),this.quad(p(x,0,-m),p(-x,0,-m),p(-x,r,-m),p(x,r,-m),l),this.quad(p(x,0,m),p(x,0,-m),p(x,r,-m),p(x,r,m),l),this.quad(p(-x,0,-m),p(-x,0,m),p(-x,r,m),p(-x,r,-m),l),this.tri(p(x,r,m),p(x,r,-m),p(x,r+a,0),l),this.tri(p(-x,r,-m),p(-x,r,m),p(-x,r+a,0),l);let g=a/m*u;this.quad(p(-x-u,r-g,m+u),p(x+u,r-g,m+u),p(x+u,r+a+.05,0),p(-x-u,r+a+.05,0),c),this.quad(p(x+u,r-g,-m-u),p(-x-u,r-g,-m-u),p(-x-u,r+a+.05,0),p(x+u,r+a+.05,0),c)}lathe(t,e,n,s,r=16,o=!0){for(let a=0;a<s.length-1;a++){let[l,c]=s[a],[h,f]=s[a+1],d=s[a][2],u=l-h,p=f-c,x=Math.hypot(u,p)||1,m=u/x,g=p/x,_=this.count;for(let M=0;M<=r;M++){let y=M/r*Math.PI*2,S=Math.cos(y),b=Math.sin(y);this.vert(t+S*l,e+c,n+b*l,S*g,m,b*g,d),this.vert(t+S*h,e+f,n+b*h,S*g,m,b*g,d)}for(let M=0;M<r;M++){let y=_+M*2;this.i.push(y,y+1,y+3,y,y+3,y+2)}}if(o){let[a,l,c]=s[s.length-1];if(a>.01){let h=this.vert(t,e+l,n,0,1,0,c??s[s.length-2][2]);for(let f=0;f<=r;f++){let d=f/r*Math.PI*2;this.vert(t+Math.cos(d)*a,e+l,n+Math.sin(d)*a,0,1,0,c??s[s.length-2][2])}for(let f=0;f<r;f++)this.i.push(h,h+2+f,h+1+f)}}}tube(t,e,n,s,r,o=5){yi.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),Hc.set(Math.abs(yi.y)>.9?1:0,Math.abs(yi.y)>.9?0:1,0),Ne.crossVectors(Hc,yi).normalize(),Wn.crossVectors(yi,Ne);let a=this.count;for(let l=0;l<=o;l++){let c=l/o*Math.PI*2,h=Math.cos(c),f=Math.sin(c);Ce.set(Ne.x*h+Wn.x*f,Ne.y*h+Wn.y*f,Ne.z*h+Wn.z*f),this.vert(t[0]+Ce.x*n,t[1]+Ce.y*n,t[2]+Ce.z*n,Ce.x,Ce.y,Ce.z,r),this.vert(e[0]+Ce.x*s,e[1]+Ce.y*s,e[2]+Ce.z*s,Ce.x,Ce.y,Ce.z,r)}for(let l=0;l<o;l++){let c=a+l*2;this.i.push(c,c+2,c+1,c+1,c+2,c+3)}}blob(t,e,n,s,r,o,a,l,c=1,h=.12,f=Math.random,d=0){let u=new Ts(1,c),p=u.attributes.position,x=new Map,m=new Ht;for(let g=0;g<p.count;g++){Ne.fromBufferAttribute(p,g);let _=`${Ne.x.toFixed(3)},${Ne.y.toFixed(3)},${Ne.z.toFixed(3)}`,M=x.get(_);if(M===void 0){let y=1+(f()-.5)*2*h;Ce.set(Ne.x/s,Ne.y/r,Ne.z/o).normalize(),m.copy(a).lerp(l,Math.max(0,Math.min(1,Ce.y*.5+.5))),M=this.vert(t+Ne.x*s*y,e+Ne.y*r*y,n+Ne.z*o*y,Ce.x,Ce.y,Ce.z,m,Vc[0],Vc[1],d),x.set(_,M)}this.i.push(M)}u.dispose()}card(t,e,n,s,r,o,a,l,c,h,f,d,u,p,x){yi.set(s,r,o).normalize(),Hc.set(Math.abs(yi.y)>.9?1:0,Math.abs(yi.y)>.9?0:1,0),Ne.crossVectors(Hc,yi).normalize(),Wn.crossVectors(yi,Ne);let m=Math.cos(l)*a,g=Math.sin(l)*a,_=this.count;for(let[M,y,S,b]of[[-1,-1,f,d],[1,-1,u,d],[1,1,u,p],[-1,1,f,p]]){let v=M*m-y*g,w=M*g+y*m;this.vert(t+Ne.x*v+Wn.x*w,e+Ne.y*v+Wn.y*w,n+Ne.z*v+Wn.z*w,c[0],c[1],c[2],h,S,b,x)}this.i.push(_,_+1,_+2,_,_+2,_+3)}build(){let t=new Se;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new ne(this.n,3)),t.setAttribute("color",new ne(this.c,3)),t.setAttribute("uv",new ne(this.u,2)),t.setAttribute("aFlag",new ne(this.f,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}};var Ur=Qt("#7a5c4c",1.1),xd=Qt("#4b382f"),J0=[.004,.004,.496,.996];function Gc(i,t,e,n,s,r,o,a=1,l=.72,c=0){let h=e.reduce((u,p)=>u+p[3]*p[4],0),f=new Ht,d=new H;for(let[u,p,x,m,g]of e){i.blob(u,p,x,m*l,g*l,m*l,r,o,c,.1,t,a);let _=Math.max(3,Math.round(n*m*g/h));for(let M=0;M<_;M++){let y=(M+.5)/_*2-1,S=M*2.39996+t()*.6,b=Math.sqrt(1-y*y),v=b*Math.cos(S),w=b*Math.sin(S),E=y,T=s*(.75+t()*.5);d.set(v/m,E/g,w/m).normalize();let A=Math.max(0,Math.min(1,E*.55+.5+(t()-.5)*.3));f.copy(r).lerp(o,A).multiplyScalar(1.45),d.y+=.35,d.normalize(),i.card(u+v*m*.84,p+E*g*.84,x+w*m*.84,v+(t()-.5)*1.1,E+(t()-.5)*1.1+.25,w+(t()-.5)*1.1,T,t()*6.28,[d.x,d.y,d.z],f,...J0,a)}}}var vd=(i,t,e=.1)=>{let n=Qt("#1e2a18",.55);for(let s=0;s<2;s++)i.card(s*.8,e+s*.01,s*.5,0,1,0,t,s*1.1,[0,1,0],n,...J0,2)};function gd(i,t){let e=sn(i),n=new In,s=Qt("#26381a"),r=Qt("#6d8238");if(t==="far")return n.tube([0,-.2,0],[.2,5,0],.34,.2,xd,3),Gc(n,e,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],20,2.3,s,r,1,.8),vd(n,6.2,.22),n.build();let o=[],a=6,l=[.25,2.7,.1];n.tube([0,-.2,0],l,.42,.3,Ur,6);for(let c=0;c<a;c++){let h=c/a*6.283+e()*.7,f=c===0?.6:2.5+e()*1.5,d=Math.cos(h)*f,u=Math.sin(h)*f,p=5.7+e()*1.1+(c===0?.9:0);o.push([d,p,u,2.1+e()*.8,1.05+e()*.4]),n.tube(l,[d*.8,p-.5,u*.8],.2,.07,xd,4)}return Gc(n,e,o,130,1.25,s,r),vd(n,5.6),n.build()}function K0(i,t){let e=sn(i),n=new In,s=Qt("#1f431c"),r=Qt("#568a3a"),o=[],a=t?7:3;for(let l=0;l<a;l++){let c=l/a*6.283,h=l?.75+e()*.35:0;o.push([Math.cos(c)*h,.42+e()*.3+(l?0:.22),Math.sin(c)*h*.8,.72+e()*.28,.55+e()*.25])}return Gc(n,e,o,t?360:22,t?.19:.6,s,r,1,.86,t?1:0),t||vd(n,1.7,.08),n.build()}function Ib(){let i=sn(8),t=new In,e=Qt("#2c481d"),n=Qt("#7d9c40"),s=[];t.lathe(0,-.2,0,[[1.35,0,Ur],[.85,.7,Ur],[.68,2,Ur],[.74,3.3,Ur]],10,!1);let r=[[-2.6,6.2,.8],[2.7,6.4,1.2],[.6,6.6,-2.8],[-.6,6,2.9],[.3,9,.2],[-3.2,7.6,-2],[3,8,-1.9]];for(let[o,a,l]of r){let c=[o*.45,3.1+(a-3.1)*.5,l*.45];t.tube([o*.06,2.7,l*.06],c,.5,.3,Ur,6),t.tube(c,[o,a,l],.3,.12,xd,5)}for(let o=0;o<15;o++){let a=o*2.4,l=o/15,c=o<9?3.6+i()*1.3:1.9+i()*1.2,h=o<9?6.3+i()*1.7:9+i()*1.7;s.push([Math.cos(a)*c,h,Math.sin(a)*c,2+i()*.7,1.45+i()*.5])}return s.push([0,11,0,2.3,1.6],[0,8,0,3,2.2]),Gc(t,i,s,1050,.72,e,n,1,.74,1),t.build()}function j0({layout:i,tex:t,quality:e,shared:n}){let s=new ke;s.name="world-flora";let r=e==="high",o=[],a=R=>{let C=new Ze({map:t.leaf,vertexColors:!0,alphaTest:.42,side:Me});return o.push(C),C.onBeforeCompile=P=>{P.uniforms.uTime=n.uTime,P.uniforms.uCam=n.uCam,P.uniforms.uFoc=n.uFoc,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute float aFlag; uniform float uTime; varying vec3 vWP; varying float vSh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { vec3 o=instanceMatrix[3].xyz; if(aFlag>.5&&aFlag<1.5){ float ph=o.x*.13+o.z*.17; float s=sin(uTime*1.1+ph+position.y*.4)*.6+sin(uTime*2.3+position.x*1.7+position.z*1.3+ph)*.4; transformed.xz+=s*.018*max(position.y,.3); } }`).replace("#include <project_vertex>",`mat4 iM=instanceMatrix; vec4 wp=modelMatrix*iM*vec4(transformed,1.); if(aFlag>1.5) wp.xz+=vec2(-1.35,1.7)*length(iM[1].xyz)*step(3.,length(position.xz)); vWP=wp.xyz; vSh=aFlag;
        vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying float vSh; uniform vec3 uCam,uFoc;`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); vec2 tq=vMapUv*vec2(512.,256.); tx.a*=1.+max(0.,.5*log2(max(dot(dFdx(tq),dFdx(tq)),dot(dFdy(tq),dFdy(tq)))))*.28; diffuseColor.rgb*=vMapUv.x>.5?vec3(1.):vec3(.3+1.15*tx.r); diffuseColor.a=tx.a;
        ${R?"{ vec3 ax=uFoc+vec3(0.,1.5,0.)-uCam; float tt=dot(vWP-uCam,ax)/dot(ax,ax); float dd=length(vWP-uCam-ax*clamp(tt,0.,1.)); float k=(1.-smoothstep(4.,8.5,dd))*smoothstep(1.02,.93,tt)*step(3.2,vWP.y); float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(k*.86>ig) discard; }":""}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},C.customProgramCacheKey=()=>"leaf"+R,C},l=a(!1),c=new Yt,h=new qe,f=new H,d=new H,u=new H(0,1,0),p=new Ht,x=(R,C,P=l,L=!1,N=!1)=>{if(o.push(R),!C.length)return;let I=N?[[],[],[],[],[],[]]:[C];if(N)for(let D of C)I[Math.floor((Math.atan2(D[2],D[0])/6.2832+.5)*5.999)].push(D);for(let D of I){if(!D.length)continue;let k=new pn(R,P,D.length);D.forEach(([z,G,X,q,B,Z,tt,et,nt,mt],Et)=>{c.compose(f.set(z,G,X),h.setFromAxisAngle(u,tt),d.set(q,B,Z)),k.setMatrixAt(Et,c),k.setColorAt(Et,p.setRGB(et,nt,mt))}),k.castShadow=L,k.receiveShadow=L,k.computeBoundingSphere(),k.frustumCulled=!L,s.add(k),o.push(k)}},m=sn(i.def.id.length*977+3),g=[[],[]],_=[],M=[],y=()=>{let R=m();return R<.12?[1.7,.8,.66]:R<.3?[1.35,.98,.8]:R<.6?[.72,.9,.72]:[1,1,1]},S=(R,C,P=1)=>{let L=i.dist(R,C);if(L<75||i.roadDist(R,C)<5||Math.max(Math.abs(R),Math.abs(C))>1500)return;P*=.85+m()*.5;let N=y(),I=.8+m()*.4,D=[R,-.06,C,P*(.9+m()*.25),P*(.9+m()*.3),P,m()*6.28,N[0]*I,N[1]*I,N[2]*I];(L<240?g[m()*2|0]:_).push(D)},b=(R,C,P)=>{if(i.dist(R,C)<9||i.roadDist(R,C)<2.4)return;let N=.75+m()*.5;M.push([R,-.1,C,P*(1.2+m()*.5),P*(.8+m()*.4),P,m()*6.28,N*(m()<.15?1.35:1),N,N])};for(let R of i.leaves){let C=R.poly,P=0,L=0;for(let I of C)P+=I[0]/C.length,L+=I[1]/C.length;let N=i.dist(P,L);if(R.type===Fr.wood){let I=C.map(z=>z[0]),D=C.map(z=>z[1]),k=N<400?8.5:14;for(let z=Math.min(...I);z<Math.max(...I);z+=k)for(let G=Math.min(...D);G<Math.max(...D);G+=k){let X=z+(m()-.5)*k,q=G+(m()-.5)*k;i.find(X,q)===R&&m()<.85&&S(X,q,1.05)}}if(R.type===Fr.soil||R.type===Fr.grass||R.type===Fr.wheat)for(let I=0,D=m()*3|0;I<D;I++){let k=m()*C.length|0,z=.25+m()*.5;S(P+(C[k][0]-P)*z,L+(C[k][1]-L)*z,1.15)}for(let I=0;I<C.length;I++){let D=C[I],k=C[(I+1)%C.length],z=k[0]-D[0],G=k[1]-D[1],X=Math.hypot(z,G);if(X<24||Math.hypot((D[0]+k[0])/2,(D[1]+k[1])/2)>1480)continue;let q=i.dist((D[0]+k[0])/2,(D[1]+k[1])/2),B=m();if(B<.3&&q<620)for(let Z=0;Z<X;Z+=2.6+m()*1.4)m()<.12&&(Z+=5+m()*14),b(D[0]+z*Z/X+(m()-.5),D[1]+G*Z/X+(m()-.5),.8+m()*.7);else if(B<.72){let Z=1+(m()*2.4|0),tt=q>600?12:8;for(let et=0;et<Z;et++)for(let nt=0;nt<X;nt+=tt*(.7+m()*.7)){let mt=(et-(Z-1)/2)*8+(m()-.5)*4;S(D[0]+z*nt/X-G/X*mt,D[1]+G*nt/X+z/X*mt)}}else if(B<.86)for(let Z=m()*40;Z<X;Z+=25+m()*50)S(D[0]+z*Z/X,D[1]+G*Z/X,1.1)}}for(let R=0;R<(r?900:420);R++){let C=R*2.39996,P=620+640*Math.sqrt(R*.618%1),L=P+90*Math.sin(C*3),N=Math.round(C*14)/14;S(Math.cos(N+(m()-.5)*.06)*L,Math.sin(N+(m()-.5)*.06)*L,1.25)}if(i.def.scenery.neighbours.north==="village")for(let R=0;R<230;R++){let C=i.x0-3+m()*180,P=i.z0-76-m()**1.5*130;!n.blocked(C,P,7)&&(m()<.62||P>i.z0-105)&&S(C,P)}let v=(R,C)=>{for(;R.length>C;)R[m()*R.length|0]=R[R.length-1],R.pop()};g.forEach(R=>v(R,r?300:130)),v(_,r?2600:1100),v(M,r?1500:700),x(gd(1,"near"),g[0]),x(gd(2,"near"),g[1]),x(gd(3,"far"),_,l,!1,!0),x(K0(4,!1),M);let w=[],E=i.def.start,T=(R,C=1)=>{let P=i.z1+6.6+(m()-.5)*.5;for(let L=0;L<2;L++)w.push([R+(L-.5)*2.1*C,-.05,P+(m()-.5)*.8,1.45*C,(1.05+m()*.25)*C,1.15*C,m()*6.28,.95+m()*.1,1,.9])};T(E.x-1.2),T(E.x+4.6,1.05),T(E.x+7.6,1);for(let R=E.x+17;R<i.x1-4;R+=9+m()*22)T(R,.75+m()*.4),m()<.5&&T(R+3.4,.8+m()*.3);x(K0(6,!0),w,l,!0);let A=i.def.obstacles.filter(R=>R.type==="oak");if(A.length){let R=Ib();x(R,A.map(C=>[C.x,0,C.z,1,1,1,.6,1,1,1]),a(!0),!0)}return{group:s,counts:{near:g[0].length+g[1].length,far:_.length,hedge:M.length},dispose(){o.forEach(R=>R.dispose())}}}var kr=36,Us=13.5,Pb=1.42;function Lb(){let i=new In,t=Qt("#e4e8f4"),e=["#1c5a2c","#2f7446","#55936a","#86b295","#b4cbc4"].map(x=>Qt(x,2.2)),n=Qt("#b7b2b0");i.lathe(0,-.1,0,[[2.35,0,n],[2.3,.3,n],[1.9,.42,n],[1.5,.44,n]],28,!1);let s=x=>1.5+(.8-1.5)*Math.pow(x/kr,.85),r=[],o=.3;for(let x of e)r.push([s(o),o,x]),o+=.8;for(let x of[o,12,20,28,kr-1.2])r.push([s(x),x,t]);i.lathe(0,0,0,r,28);let a=Qt("#dbdfee");for(let x of[13,25])i.lathe(0,x,0,[[s(x)+.03,0,a],[s(x)+.03,.16,a]],28,!1);let l=Qt("#7d8794",1.6);i.box(-1.44,.55,0,.16,2.1,.95,l),i.box(-1.75,-.1,0,.9,.62,1.3,n),i.box(-2.3,-.1,0,.5,.32,1.3,n);let c=Qt("#eceefc"),h=Qt("#c3c9ea"),f=[[.01,-2.74],[.4,-2.7],[.8,-2.5],[1,-1.7],[1.08,0],[1,1.4],[.84,1.9]],d=14,u=i.count,p=new H;f.forEach(([x,m])=>{for(let g=0;g<=d;g++){let _=g/d*6.28318,M=Math.cos(_),y=Math.sin(_),S=1/Math.pow(Math.abs(M)**4+Math.abs(y)**4,.25);p.set(Math.sign(M)*Math.abs(M)**2,Math.sign(y)*Math.abs(y)**2,0).normalize(),i.vert(M*x*S,kr+y*x*S,m,p.x,p.y,p.z,y<-.2?h:c)}});for(let x=0;x<f.length-1;x++)for(let m=0;m<d;m++){let g=u+x*(d+1)+m;i.i.push(g,g+1,g+d+2,g,g+d+2,g+d+1)}return i.box(0,kr+1,-1.6,.8,.5,1,h),i.build()}function Db(){let i=new In,t=Qt("#eef0fc"),e=Qt("#e0202c",1.15),n=Qt("#dfe3f6"),s=new H,r=[[.9,-.6],[.95,.1],[.74,.65],[.35,1.05],[.02,1.18]],o=14,a=i.count;r.forEach(([f,d])=>{for(let u=0;u<=o;u++){let p=u/o*6.28318;s.set(Math.cos(p)*.9,Math.sin(p)*.9,d>0?d*.7:0).normalize(),i.vert(Math.cos(p)*f,Math.sin(p)*f,d,s.x,s.y,s.z,n)}});for(let f=0;f<r.length-1;f++)for(let d=0;d<o;d++){let u=a+f*(o+1)+d;i.i.push(u,u+1,u+o+2,u,u+o+2,u+o+1)}let l=[.5,1.5,2.6,4,6,8.3,8.3,10.1,10.1,11.7,11.7,Us-.35,Us],c=f=>f<1.6?.7:f<3.2?.7+(f-1.6)/1.6*.65:f>Us-.2?.14:1.35-(f-3.2)/(Us-3.2)*.85,h=f=>f===6||f>=10?e:t;for(let f=0;f<3;f++){let d=f*2.0943951,u=Math.cos(d),p=Math.sin(d);for(let x=0;x<l.length-1;x++){if(l[x]===l[x+1])continue;let m=h(x),g=y=>{let S=c(y),b=y<1.6?.6:.42*(1-y/Us)+.1,v=.5*(1-y/Us)**1.5+.06,w=Math.cos(v),E=Math.sin(v);return[[-.32*S,0],[0,b*.5],[.68*S,0],[0,-b*.5]].map(([T,A])=>{let R=T*w-A*E,C=T*E+A*w;return[R*u-y*p,R*p+y*u,C]})},_=g(l[x]),M=g(l[x+1]);for(let y=0;y<4;y++){let S=(y+1)%4;i.quad(_[S],_[y],M[y],M[S],m)}}}return i.build()}function Nb(){let i=new In,t=Qt("#b3bccb",1.1),e=Qt("#8f99ab"),n=Qt("#5c7d76"),s=Qt("#b1aca8"),r=38,o=l=>l<26?1.45-(1.45-.62)*l/26:.62-.3*(l-26)/12;for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){i.box(l*1.45,-.1,c*1.45,.55,.5,.55,s);let h=[0,26,r];for(let f=0;f<2;f++)i.tube([l*o(h[f]),h[f],c*o(h[f])],[l*o(h[f+1]),h[f+1],c*o(h[f+1])],.1,.085,t,4)}let a=.4;for(;a<r-1;){let l=Math.max(1.3,o(a)*1.9),c=Math.min(r,a+l),h=o(a),f=o(c),d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let u=0;u<4;u++){let p=d[u],x=d[(u+1)%4];i.tube([p[0]*h,a,p[1]*h],[x[0]*f,c,x[1]*f],.05,.05,e,3),i.tube([x[0]*h,a,x[1]*h],[p[0]*f,c,p[1]*f],.05,.05,e,3),i.tube([p[0]*f,c,p[1]*f],[x[0]*f,c,x[1]*f],.05,.05,e,3)}a=c}for(let[l,c]of[[28,4.6],[32,5.8],[35.8,3.8]])for(let h of[-1,1]){let f=o(l);for(let d of[-1,1])i.tube([h*f,l,d*f],[h*c,l+.15,0],.07,.05,t,3),i.tube([h*f,l+1.5,d*f],[h*c,l+.2,0],.06,.05,t,3);for(let d=1;d<4;d++){let u=h*(f+(c-f)*d/4);i.tube([u,l+.05,f*(1-d/4)],[u,l+1.4*(1-d/4)+.1,0],.04,.04,e,3)}i.tube([h*c,l+.1,0],[h*c,l-1.5,0],.1,.13,n,5)}return i.build()}var Fb=[[28,4.6],[32,5.8],[35.8,3.8]];function _d(i,t,e,n,s,r){let o=Math.cos(n),a=Math.sin(n),l=[],c=(S,b)=>[t+S*o+b*a,e-S*a+b*o],h=["#e9e2dc","#d9cfc6","#efe6d2","#c9b9ae","#b8765a"].map(S=>Qt(S)),f=["#a5523a","#8d4a3b","#6b6f86","#56607e","#b56a4a"].map(S=>Qt(S)),d=Qt("#6f89b4",1.3),u=Qt("#56698f",1.5),p=Qt("#c9d2e4"),x=Qt("#e6e9f2"),m=Qt("#33415a"),g=(S,b,v)=>{let w=c(S,b);return l.push([w[0],w[1],v]),w};for(let S=0;S<(r?13:8);S++){let b=S%2,v=-70+S*11.5+s()*4,w=24-b*26-s()*8,E=g(v,w,8),T=n+(s()<.3?Math.PI/2:0)+(s()-.5)*.2,A=9+s()*4,R=3.4+(s()<.4?2.6:0);i.house(E[0],0,E[1],A,R,7+s()*2,2.8+s(),h[s()*5|0],f[s()*5|0],T);let C=c(v+2,w);i.box(C[0],R+1.6,C[1],.8,2.3,.8,f[1],T);for(let P=-1;P<2;P+=2){let L=c(v+P*A*.22,w+4.2);i.box(L[0],1.1,L[1],1.4,1.3,.3,m,n)}}for(let[S,b,v,w,E]of[[40,-34,46,17,6],[-44,-48,34,15,5.5],[96,-14,30,13,5]]){let T=g(S,b,v*.55);i.house(T[0],0,T[1],v,E,w,3,Qt("#a9b4c9"),d,n+.05)}for(let S=0;S<8;S++){let b=g(74+S%4*7.6,-52-(S>>2)*8,5);i.lathe(b[0],0,b[1],[[3.6,0,p],[3.6,13,x],[.5,15.6,x]],14)}let _=g(62,-58,9);i.box(_[0],0,_[1],13,21,10,u,n,d),_=c(62,-58),i.box(_[0],21,_[1],6,9,6,u,n,d),_=g(118,-66,8),i.box(_[0],0,_[1],20,11,12,d,n,Qt("#8396bd"));for(let[S,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=c(118+S*5,-66+b*4),w=c(118+S*2.4,-66+b*2.4);i.tube([v[0],11,v[1]],[w[0],36,w[1]],.4,.35,u,4)}for(let S=14;S<36;S+=5){let b=c(118,-66),v=9.5-(S-11)*.19;i.box(b[0],S,b[1],v,.5,v*.85,u,n)}_=c(118,-66),i.box(_[0],36,_[1],7,2.6,6,u,n);let M=c(66,-58),y=c(88,-52);if(i.tube([M[0],27,M[1]],[y[0],17,y[1]],.7,.7,d,4),_=c(62,-58),i.tube([_[0],30,_[1]],[_[0],44,_[1]],.18,.06,u,4),r)for(let S=0;S<14;S++){let b=c(-30+S%7*4.2,-10-(S>6?9:0));i.box(b[0],.1,b[1],1.9,1.3,4.2,Qt(["#e8ecf5","#b03038","#3b4a66","#d8d2c8"][S&3]),n)}return l}function Q0(i){return i.def.scenery.neighbours.north==="village"?{x:i.x0+78,z:i.z0-128,rot:.06,full:!0}:{x:i.x1+250,z:i.z0-380,rot:-.4,full:!1}}function tm({layout:i,quality:t,shared:e}){let n=new ke;n.name="world-structures";let s=[],r=t==="high",o=sn(51),a=new Yt,l=new Yt,c=new Yt,h=new Ze({vertexColors:!0});s.push(h);let f=new Ze({vertexColors:!0,emissive:new Ht("#8ea6e6"),emissiveIntensity:.24});s.push(f),f.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vColor.rgb;")};let d=i.def.obstacles.filter(q=>q.type==="turbine").map(q=>({x:q.x,z:q.z,s:1})),u=d.length;for(let[q,B]of[[-230,-760],[-90,-900],[60,-840],[210,-980],[420,-700],[820,260],[900,60],[-820,420],[-950,180],[120,980],[-140,1060]])i.roadDist(q,B)>6&&d.push({x:q,z:B,s:1.05});d.forEach((q,B)=>{q.yaw=Pb+Math.sin(B*2.7)*.09,q.ph=(B*1.37+.4)%2.0944,q.w=.8+.16*Math.sin(B*4.1)});let p=Lb(),x=Db();s.push(p,x);let m=new pn(p,f,d.length),g=new pn(x,f,d.length);s.push(m,g),d.forEach((q,B)=>{a.makeRotationY(q.yaw).scale(new H(q.s,q.s,q.s)).setPosition(q.x,0,q.z),m.setMatrixAt(B,a),q.base=a.clone().multiply(l.makeTranslation(0,kr,2.6)).multiply(c.makeRotationX(-.07))});let _=q=>{for(let B=0;B<d.length;B++){let Z=d[B];a.makeRotationZ(Z.ph-q*Z.w),l.multiplyMatrices(Z.base,a),l.toArray(g.instanceMatrix.array,B*16)}g.instanceMatrix.needsUpdate=!0};g.instanceMatrix.setUsage(Ni),_(0);for(let q of[m,g])q.castShadow=!0,q.receiveShadow=!1,q.frustumCulled=!1,n.add(q);let M=new Ye({transparent:!0,side:Me,depthFunc:lr,uniforms:{uSun:{value:Vn},uBoxC:e.uBoxC,uBoxR:e.uBoxR,uBoxU:e.uBoxU,uBoxH:e.uBoxH},vertexShader:"uniform vec3 uSun; varying vec3 vP; varying float vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.xyz-=uSun*(w.y-.15)/uSun.y; vP=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; vec4 q=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.z,1.); gl_Position.z=q.z/max(q.w,.01)*gl_Position.w; }",fragmentShader:"uniform vec3 uBoxC,uBoxR,uBoxU; uniform float uBoxH; varying vec3 vP; varying float vD; void main(){ vec3 d=vP-uBoxC; if(abs(dot(d,uBoxR))<uBoxH&&abs(dot(d,uBoxU))<uBoxH) discard; float a=.6*(1.-smoothstep(260.,520.,vD)); if(a<.01) discard; gl_FragColor=vec4(.10,.065,.06,a); }"});s.push(M);for(let q of[m,g]){let B=q.geometry,Z=new pn(B,M,0);Z.instanceMatrix=q.instanceMatrix,Z.count=u,Z.frustumCulled=!1,Z.renderOrder=-8,u&&n.add(Z)}let y=i.def.obstacles.filter(q=>q.type==="pylon");if(y.length){let q=y[0],B=y[1]??{x:q.x+100,z:q.z},Z=B.x-q.x,tt=B.z-q.z,et=Math.hypot(Z,tt),nt=Z/et,mt=tt/et,Et=[[q.x-nt*420,q.z-mt*420],[q.x-nt*285,q.z-mt*285],[q.x-nt*145,q.z-mt*145],[q.x,q.z],[B.x,B.z],[B.x+nt*150,B.z+mt*150],[B.x+nt*300,B.z+mt*300],[B.x+nt*450,B.z+mt*450]],rt=Nb();s.push(rt);let ht=Math.atan2(-mt,nt)+Math.PI/2,_t=new pn(rt,h,Et.length);s.push(_t),Et.forEach(([It,ft],Xt)=>_t.setMatrixAt(Xt,a.makeRotationY(ht).setPosition(It,0,ft))),_t.castShadow=!0,_t.frustumCulled=!1,n.add(_t);let vt=[],Wt=Math.cos(ht),Bt=-Math.sin(ht);for(let It=0;It<Et.length-1;It++)for(let[ft,Xt]of Fb)for(let Pt of[-1,1]){let V=Et[It],Zt=Et[It+1],zt=Math.hypot(Zt[0]-V[0],Zt[1]-V[1]),Dt=Math.min(4.5,zt*zt/5200),dt=14;for(let jt=0;jt<dt;jt++)for(let Tt of[jt/dt,(jt+1)/dt])vt.push(V[0]+(Zt[0]-V[0])*Tt+Wt*Xt*Pt,ft-1.5-Dt*4*Tt*(1-Tt),V[1]+(Zt[1]-V[1])*Tt+Bt*Xt*Pt)}let wt=new Se;wt.setAttribute("position",new ne(vt,3));let j=new mr({color:"#2f3440",transparent:!0,opacity:.75,toneMapped:!1});s.push(wt,j);let Mt=new fo(wt,j);Mt.frustumCulled=!1,n.add(Mt)}let S=new In,b=e.village,v=_d(S,b.x,b.z,b.rot,o,b.full);e.foot.push(...v),b.full?_d(S,640,520,2.2,o,!1):_d(S,-560,420,1.1,o,!1);for(let[q,B]of[[-470,-330],[430,-260],[390,330],[-420,260]]){if(i.roadDist(q,B)<16)continue;let Z=o()*3;S.house(q,0,B,12,4.5,8,3,Qt("#ece3d8"),Qt("#a5523a"),Z),S.house(q+20,0,B+9,26,5.5,13,3.4,Qt("#a8715a"),Qt("#6b6f86"),Z);for(let tt=0;tt<2;tt++)S.lathe(q-14-tt*6,0,B+6,[[2.6,0,Qt("#c9d2e4")],[2.6,11,Qt("#e6e9f2")],[.3,13,Qt("#e6e9f2")]],12)}let w=S.build();s.push(w);let E=new xe(w,h);E.name="world-village",n.add(E);let T=260,A=13,R=[],C=[],P=[],L=Qt("#7d564b"),N=Qt("#b28672"),I=Qt("#6d6a42"),D=new Ht,k=e.fbm;for(let q=0;q<=A;q++)for(let B=0;B<=T;B++){let Z=q/A,tt=B/T*6.28318,et=1560+1750*Z,nt=B/T,mt=Math.cos(tt)*et,Et=Math.sin(tt)*et,rt=Math.max(0,k(nt*2,.17)-.5)*2.6,ht=Math.max(0,k(nt*5,Z*.7+.2)-.42),_t=Math.sin(Math.min(1,Z*1.25)*Math.PI*.5),vt=Math.exp(-(((Z-.28)/.16)**2)),Wt=-3+_t*20+vt*(rt*165+ht*130)+_t*ht*120*(.5+rt);R.push(mt,Wt,Et);let Bt=k(nt*9+.3,Z*3);D.copy(L).lerp(N,Math.min(1,Math.max(0,(Bt-.3)*2.2))),Wt<16?D.lerp(I,.75):Bt>.62&&D.lerp(I,.5),C.push(D.r,D.g,D.b)}for(let q=0;q<A;q++)for(let B=0;B<T;B++){let Z=q*(T+1)+B,tt=Z+T+1;P.push(Z,Z+1,tt,Z+1,tt+1,tt)}let z=new Se;z.setAttribute("position",new ne(R,3)),z.setAttribute("color",new ne(C,3)),z.setIndex(P),z.computeVertexNormals();let G=new Ze({vertexColors:!0,side:Me});s.push(z,G),G.onBeforeCompile=q=>{q.uniforms.uNoise={value:e.noise},q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uNoise;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 hn=texture2D(uNoise,vW.xz*.0045+vW.y*.006); diffuseColor.rgb*=.62+.76*hn.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022),smoothstep(.62,.74,hn.r)*.75);`)};let X=new xe(z,G);return X.frustumCulled=!1,X.name="world-hills",X.renderOrder=1,n.add(X),{group:n,spin:_,turbines:d,dispose(){s.forEach(q=>q.dispose())}}}function em({layout:i,shared:t}){let e=new ke;e.name="world-life";let n=9,s=new Un;s.setAttribute("position",new ne([0,0,-.35,0,0,.3,-.62,.1,-.05,-1.25,0,.16,0,0,-.35,0,0,.3,.62,.1,-.05,1.25,0,.16],3)),s.setIndex([0,1,2,1,3,2,4,6,5,5,6,7]),s.setAttribute("aS",new wn(new Float32Array(Array.from({length:n*4},(b,v)=>(v*.6180339+.13)%1)),4)),s.instanceCount=n;let r=new Ye({side:Me,toneMapped:!1,uniforms:{uTime:t.uTime,uC:{value:new H(i.x1*.3,0,(i.z0+i.z1)/2)}},vertexShader:"attribute vec4 aS; uniform float uTime; uniform vec3 uC; varying float vS; void main(){ float t=uTime*(.09+.02*aS.y)+aS.x*1.7+floor(aS.z*2.)*3.1, R=70.+45.*aS.y; vec2 c=vec2(cos(t),sin(t*1.0)); vec3 o=uC+vec3(c.x*R,25.+9.*aS.w+2.*sin(uTime*.5+aS.x*9.),c.y*R*1.2); vec2 f=normalize(vec2(-c.y,c.x*1.2)); float gl=smoothstep(-.2,.5,sin(uTime*.7+aS.z*20.)); float fl=sin(uTime*9.+aS.x*30.)*.6*gl+.12; vec3 p=position; p.y+=abs(p.x)*fl; p.x*=1.-.2*abs(fl); vec3 w=o+vec3(f.y*p.x+f.x*-p.z,p.y,-f.x*p.x-f.y*p.z); vS=p.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float vS; void main(){ gl_FragColor=vec4(mix(vec3(.2,.2,.27),vec3(.9,.9,.96),smoothstep(-.05,.35,vS)),1.); }"}),o=new xe(s,r);o.frustumCulled=!1,e.add(o);let a=new In,l=Qt("#1a1a1f"),c=Qt("#2f6fe0"),h=Qt("#c8362c"),f=Qt("#eef0f6");a.box(0,.9,-1.2,1.2,1.1,2.4,c),a.box(0,.9,.7,1.5,2,1.5,l),a.box(0,2.9,.7,1.7,.2,1.7,f);for(let b of[-1,1])a.box(b,0,.8,.55,1.8,1.8,l),a.box(b*.9,0,-1.8,.4,1.1,1.1,l);a.box(0,.9,5.2,2.3,1.7,5.4,h),a.box(0,0,6.2,2.1,.9,1,l);let d=a.build(),u=new In;u.box(0,.35,0,1.8,.75,4.3,f),u.box(0,1.1,.2,1.6,.6,2.3,l,0,f);for(let b of[-1.4,1.4])u.box(0,0,b,1.9,.65,.7,l);let p=u.build(),x=new Ze({vertexColors:!0}),m=new xe(d,x),g=new xe(p,x);e.add(m,g);let _=i.roads.filter(b=>b.axis===1).sort((b,v)=>b.pos-v.pos),M=_[0],y=i.roads[i.roads.length-1]===M?i.roads[0]:i.roads[i.roads.length-1],S=(b,v,w,E,T)=>{let A=(w%(E*2)+E*2)%(E*2),R=A<E?1:-1,C=(A<E?A:E*2-A)-E/2+(Math.max(-1200,v.a)+Math.min(1200,v.b))/2;v.axis?(b.position.set(C,-.05,v.pos+T*R),b.rotation.y=R>0?-Math.PI/2:Math.PI/2):(b.position.set(v.pos+T*R,-.05,C),b.rotation.y=R>0?Math.PI:0)};return{group:e,update(b){S(m,M,420+b*5,700,1.1),S(g,y,90+b*17,1200,1.1)},dispose(){s.dispose(),r.dispose(),d.dispose(),p.dispose(),x.dispose()}}}function nm({renderer:i,scene:t,fieldDef:e,quality:n="high"}){let s=n==="high";i.outputColorSpace=_n,i.toneMapping=zo,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=Cs;let r={fog:t.fog,bg:t.background};t.fog=new lo(ta,34e-5),t.background=new Ht(ta);let o=new ke;o.name="world",t.add(o);let a=s?86:78,l=s?4096:2048,c=190,h=new No(dd,fd);h.name="sun",h.castShadow=!0,h.shadow.mapSize.set(l,l),Object.assign(h.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:20,far:330}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-4e-4,h.shadow.normalBias=s?.05:.09,h.shadow.radius=s?1.6:1.2;let f=new Lo(pd,F0,md);o.add(h,h.target,f);let d={noise:O0(),leaf:H0(),tuft:V0(),cloud:G0()},u=new H().crossVectors(new H(0,1,0),Vn).normalize(),p=new H().crossVectors(Vn,u).normalize(),x=X0(e),m=[],g={uTime:{value:0},uTuftC:{value:new H(0,0,100)},uCam:{value:new H},uFoc:{value:new H},uBoxC:{value:new H},uBoxR:{value:u},uBoxU:{value:p},uBoxH:{value:a*.995},noise:d.noise,fbm:Ns(6,5,401,.5),village:Q0(x),foot:m,blocked:(P,L,N)=>m.some(([I,D,k])=>Math.hypot(I-P,D-L)<k+N)},_={layout:x,tex:d,quality:n,shared:g},M=$0(_),y=Y0({..._,land:M}),S=tm(_),b=j0(_),v=Z0(_),w=em(_);o.add(M.mesh,y.mesh,S.group,b.group,v.group,w.group),o.traverse(P=>{P!==h&&P!==h.target&&!P.isLight&&(P.updateMatrix(),P.matrixAutoUpdate=P.parent===w.group)});let E=new H,T=new H,A=2*a/l,R=0;function C({dt:P=0,time:L,camera:N,focus:I}){R=L??R+P,g.uTime.value=R,N.getWorldDirection(E),E.y=0;let D=E.length();D>1e-4&&E.multiplyScalar(1/D);let k=34*D;g.uCam.value.copy(N.position),g.uFoc.value.set(I.x,0,I.z),g.uTuftC.value.x=N.position.x+E.x*k,g.uTuftC.value.y=N.position.z+E.z*k,T.set(I.x+E.x*24,0,I.z+E.z*24);let z=Math.round(T.dot(u)/A)*A,G=Math.round(T.dot(p)/A)*A,X=T.dot(Vn);T.set(0,0,0).addScaledVector(u,z).addScaledVector(p,G).addScaledVector(Vn,X),g.uBoxC.value.copy(T),h.target.position.copy(T),h.position.copy(T).addScaledVector(Vn,c),S.spin(R),w.update(R)}return{sun:h,hemi:f,group:o,layout:x,turbines:S.turbines,counts:b.counts,update:C,dispose(){t.remove(o);for(let P of[M,y,S,b,v,w])P.dispose();for(let P in d)d[P].dispose();h.shadow.map?.depthTexture?.dispose(),h.shadow.map?.dispose(),h.shadow.map=null,h.dispose(),f.dispose(),t.fog=r.fog,t.background=r.bg}}}var im=`
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLp; varying float vWy;
`,sm=`
vSurf = vec4(aSurf.xyz / 255.0, aSurf.w); vLp = position; vWy = (modelMatrix * vec4(transformed, 1.0)).y;
`,rm=`
varying vec4 vSurf; varying vec3 vLp; varying float vWy;
float fH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(fH(i),fH(i+vec3(1,0,0)),f.x),mix(fH(i+vec3(0,1,0)),fH(i+vec3(1,1,0)),f.x),f.y),mix(mix(fH(i+vec3(0,0,1)),fH(i+vec3(1,0,1)),f.x),mix(fH(i+vec3(0,1,1)),fH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,om=`
vec3 fEnv(vec3 d, float r){
  float s = mix(0.035, 0.75, r);
  vec3 sky = mix(vec3(1.02, 1.05, 1.08), vec3(0.24, 0.46, 0.92), smoothstep(0.02, 0.75 + r * 0.3, d.y));
  vec3 gnd = mix(vec3(0.36, 0.25, 0.14), vec3(0.16, 0.11, 0.07), smoothstep(0.0, -0.8, d.y));
  vec3 c = mix(gnd, sky, smoothstep(-s, s, d.y));
  c *= 1.0 - 0.45 * (1.0 - r) * smoothstep(0.13, 0.03, abs(d.y - 0.04));
  return c * 0.85;
}
vec3 fBrdf(vec3 f0, float r, float nv){ vec4 c = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(c.x*c.x, exp2(-9.28*nv))*c.x + c.y; vec2 ab = vec2(-1.04, 1.04)*a + c.zw; return f0*ab.x + ab.y; }
`;function Wc(i){let t=new $i({color:16777215,vertexColors:!0,roughness:1,metalness:1});return t.onBeforeCompile=e=>{e.uniforms.uLamps={value:i},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>"+im).replace("#include <fog_vertex>","#include <fog_vertex>"+sm),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uLamps;`+rm+om).replace("#include <color_fragment>",`#include <color_fragment>
        float fn1 = fN(vLp * 5.5), fn2 = fN(vLp * 23.0);
        float fDirt = vSurf.z * (smoothstep(1.9, 0.1, vWy) * 0.62 + 0.06) * smoothstep(0.22, 0.95, fn1 * 0.65 + fn2 * 0.45 + smoothstep(0.7, 0.0, vWy) * 0.22);
        diffuseColor.rgb *= 0.95 + 0.1 * fn2;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.185, 0.115, 0.066), fDirt);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(clamp(vSurf.x + (fn2 - 0.5) * 0.08, 0.05, 1.0), 0.95, fDirt);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vSurf.y * (1.0 - fDirt);").replace("#include <emissivemap_fragment>",`
        if (vSurf.w > 0.5) { float fl = vSurf.w < 1.5 ? uLamps.x : vSurf.w < 2.5 ? uLamps.y : vSurf.w < 3.5 ? uLamps.z : uLamps.w; totalEmissiveRadiance += diffuseColor.rgb * fl; }`).replace("#include <opaque_fragment>",`
        #ifndef USE_ENVMAP
        { vec3 fV = normalize(vViewPosition); float fnv = saturate(dot(normal, fV)); vec3 fR = inverseTransformDirection(reflect(-fV, normal), viewMatrix);
          float fr = clamp(material.roughness, 0.05, 1.0); vec3 f0 = mix(vec3(0.045), diffuseColor.rgb, metalnessFactor);
          outgoingLight += fEnv(normalize(fR), fr) * fBrdf(f0, fr, fnv) * smoothstep(-0.2, 0.9, vWy + 0.25); }
        #endif
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"fauramin-machine-1",t}function am(){let i=new $i({color:16777215,vertexColors:!0,roughness:.06,metalness:0,transparent:!0,opacity:.5,depthWrite:!1});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+im).replace("#include <fog_vertex>","#include <fog_vertex>"+sm),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+rm+om).replace("#include <opaque_fragment>",`
      { vec3 fV = normalize(vViewPosition); float fnv = saturate(abs(dot(normal, fV))); vec3 fR = normalize(inverseTransformDirection(reflect(-fV, normal), viewMatrix));
        float F = 0.05 + 0.95 * pow(1.0 - fnv, 5.0); float a0 = diffuseColor.a, a1 = clamp(a0 + F, 0.0, 1.0);
        outgoingLight = (outgoingLight * a0 + fEnv(fR, 0.05) * (F + 0.03)) / a1; diffuseColor.a = a1; }
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"fauramin-glass-1",i}var ki=Math.PI,Ub=i=>{let t=new Ht(i);return[t.r,t.g,t.b]},de=(i,t=.5,e=0,n=.5,s=0)=>({c:Ub(i),r:t,m:e,d:n,l:s,glass:!1}),kb={"#19c52a":"#00ae10","#e8b21a":"#dba600","#d8322a":"#cf160e","#2f6fe0":"#1c5ae2","#ffd21f":"#ffc400","#c81e5a":"#ea1062","#1f8f6a":"#0a8a5c","#2458c9":"#174fd2","#e07b1c":"#e46a04","#d43a1e":"#da2a0a"},zs=(i,...t)=>de(kb[i]??i,...t),Y={rubber:de("#1c1b1a",.88,0,.9),tread:de("#232120",.92,0,1),black:de("#141416",.55,0,.35),plastic:de("#1f2023",.62,0,.45),gloss:de("#0b0c0e",.22,0,.15),chassis:de("#26282b",.6,.25,.8),iron:de("#3a3c40",.5,.7,.7),steel:de("#a9adb2",.34,.95,.25),worn:de("#aeb2b7",.26,1,.12),chrome:de("#e3e6ea",.12,1,.05),brass:de("#b98a3a",.35,.9,.3),tine:de("#2c2a2d",.48,.55,.5),seat:de("#2a2c30",.85,0,0),skin:de("#c98f6b",.7,0,0),denim:de("#39547f",.9,0,0),hose:de("#17181a",.6,0,.3),hydr:de("#33307a",.4,.2,.3),red:de("#c4161a",.28,0,.1,1),amber:de("#ff9a14",.3,0,.1,3),amberRef:de("#f08a1c",.3,0,.2),lamp:de("#f4f6f2",.16,.1,.05,2),head:de("#f4f6f2",.14,.1,.05,4),white:de("#f1f1ee",.45,0,.3),redRef:de("#d3201f",.35,0,.2)};Y.glass={...de("#0d1a1e",.06,0,0),glass:!0};var yd=4e3,zb=131072;function sa(i,t,e=.95){{let p=0,x=0,m=0,g=0,_=i.length/3;for(let M=0;M<i.length;M+=3)p+=i[M]/_,x+=i[M+1]/_,m+=i[M+2]/_;for(let M=0;M<t.length;M+=3){let y=t[M]*3,S=t[M+1]*3,b=t[M+2]*3,v=i[y]-p,w=i[y+1]-x,E=i[y+2]-m,T=i[S]-p,A=i[S+1]-x,R=i[S+2]-m,C=i[b]-p,P=i[b+1]-x,L=i[b+2]-m;g+=v*(A*L-R*P)+w*(R*C-T*L)+E*(T*P-A*C)}if(g<0)for(let M=0;M<t.length;M+=3){let y=t[M+1];t[M+1]=t[M+2],t[M+2]=y}}let n=t.length/3,s=new Float64Array(n*3),r=new Float64Array(n*3),o=new Map,a=Math.cos(e),l=p=>((Math.round(i[p*3]*yd)+65536)*zb+Math.round(i[p*3+1]*yd)+65536)*131072+Math.round(i[p*3+2]*yd)+65536,c=new Array(i.length/3);for(let p=0;p<c.length;p++)c[p]=l(p);for(let p=0;p<n;p++){let x=t[p*3]*3,m=t[p*3+1]*3,g=t[p*3+2]*3,_=i[m]-i[x],M=i[m+1]-i[x+1],y=i[m+2]-i[x+2],S=i[g]-i[x],b=i[g+1]-i[x+1],v=i[g+2]-i[x+2],w=M*v-y*b,E=y*S-_*v,T=_*b-M*S,A=Math.hypot(w,E,T)||1e-12;if(s[p*3]=w,s[p*3+1]=E,s[p*3+2]=T,r[p*3]=w/A,r[p*3+1]=E/A,r[p*3+2]=T/A,!(A<1e-10))for(let R=0;R<3;R++){let C=c[t[p*3+R]],P=o.get(C);P?P.push(p):o.set(C,[p])}}let h=[],f=[],d=[],u=new Map;for(let p=0;p<n;p++)if(!(Math.hypot(s[p*3],s[p*3+1],s[p*3+2])<1e-10))for(let x=0;x<3;x++){let m=t[p*3+x],g=c[m],_=0,M=0,y=0;for(let w of o.get(g))(w===p||r[p*3]*r[w*3]+r[p*3+1]*r[w*3+1]+r[p*3+2]*r[w*3+2]>=a)&&(_+=s[w*3],M+=s[w*3+1],y+=s[w*3+2]);let S=Math.hypot(_,M,y)||1;_/=S,M/=S,y/=S;let b=u.get(g),v=-1;b||u.set(g,b=[]);for(let w of b)if(f[w*3]*_+f[w*3+1]*M+f[w*3+2]*y>.9995){v=w;break}v<0&&(v=h.length/3,h.push(i[m*3],i[m*3+1],i[m*3+2]),f.push(_,M,y),b.push(v)),d.push(v)}return{p:h,n:f,i:d}}var lm=new Map,dm=(i,t)=>{let e=lm.get(i);return e||lm.set(i,e=t()),e};function os(i,t,e,n={}){let s=Math.min(n.b??.02,i*.45,t*.45,e*.45),{tx:r=1,tz:o=1,sx:a=0,sz:l=0,fy:c=0}=n;return dm(`b${i.toFixed(4)},${t.toFixed(4)},${e.toFixed(4)},${s.toFixed(4)},${r},${o},${a},${l},${c}`,()=>{let h=[],f=[],d=(m,g,_,M)=>{let y=m*(i/2-(M===0?0:s)),S=g*(t/2-(M===1?0:s)),b=_*(e/2-(M===2?0:s)),v=S/t+.5;return h.push(y*(1+(r-1)*v)+a*v,S-(b<0?c*v*(-b/e*2):0),b*(1+(o-1)*v)+l*v),h.length/3-1},u={};for(let m of[-1,1])for(let g of[-1,1])for(let _ of[-1,1])for(let M of[0,1,2])u[`${m}${g}${_}${M}`]=d(m,g,_,M);let p=(m,g,_,M)=>u[`${m}${g}${_}${M}`],x=(m,g,_,M,y,S,b)=>{let v=D=>[h[D*3],h[D*3+1],h[D*3+2]],w=v(m),E=v(g),T=v(_),A=E[0]-w[0],R=E[1]-w[1],C=E[2]-w[2],P=T[0]-w[0],L=T[1]-w[1],N=T[2]-w[2],I=(R*N-C*L)*y+(C*P-A*N)*S+(A*L-R*P)*b;I>=0?f.push(m,g,_):f.push(m,_,g),M!==null&&(I>=0?f.push(m,_,M):f.push(m,M,_))};for(let m of[-1,1]){x(p(m,-1,-1,0),p(m,1,-1,0),p(m,1,1,0),p(m,-1,1,0),m,0,0),x(p(-1,m,-1,1),p(1,m,-1,1),p(1,m,1,1),p(-1,m,1,1),0,m,0),x(p(-1,-1,m,2),p(1,-1,m,2),p(1,1,m,2),p(-1,1,m,2),0,0,m);for(let g of[-1,1]){x(p(m,g,-1,0),p(m,g,1,0),p(m,g,1,1),p(m,g,-1,1),m,g,0),x(p(m,-1,g,0),p(m,1,g,0),p(m,1,g,2),p(m,-1,g,2),m,0,g),x(p(-1,m,g,1),p(1,m,g,1),p(1,m,g,2),p(-1,m,g,2),0,m,g);for(let _ of[-1,1])x(p(m,g,_,0),p(m,g,_,1),p(m,g,_,2),null,m,g,_)}}return sa(h,f,.98)})}function Ve(i,{closed:t=!0,caps:e=!0,crease:n=.75,loop:s=!1,flip:r=!1}={}){let o=i[0].length,a=[],l=[];for(let f of i)for(let d of f)a.push(d[0],d[1],d[2]);let c=i.length,h=(f,d,u)=>r?l.push(f,u,d):l.push(f,d,u);for(let f=0;f<(s?c:c-1);f++)for(let d=0;d<(t?o:o-1);d++){let u=f*o+d,p=f*o+(d+1)%o,x=(f+1)%c*o+(d+1)%o,m=(f+1)%c*o+d;h(u,p,x),h(u,x,m)}if(e&&!s)for(let[f,d]of[[0,1],[c-1,0]]){let u=[0,0,0];for(let x of i[f])u[0]+=x[0]/o,u[1]+=x[1]/o,u[2]+=x[2]/o;let p=a.length/3;a.push(...u);for(let x=0;x<o;x++){let m=f*o+x,g=f*o+(x+1)%o;d?h(p,g,m):h(p,m,g)}}return sa(a,l,n)}function we(i,t=24,{a0:e=0,a1:n=ki*2,closed:s=!1,crease:r=.6,scallop:o=0}={}){let a=Math.abs(n-e)>ki*2-1e-6,l=[],c=a?t:t+1;for(let h=0;h<c;h++){let f=e+(n-e)*h/t,d=Math.cos(f),u=Math.sin(f),p=o&&h%2?1-o:1;l.push(i.map(([x,m],g)=>{let _=g===0||!o||m<.05?m:m*p;return[x,_*d,_*u]}))}return Ve(l,{closed:s,caps:s&&!a,loop:a,crease:r})}var as=(i,t,e=12,n=.12)=>dm(`cx${i},${t},${e},${n}`,()=>{let s=Math.min(n*i,t*.3),r=t/2;return we([[-r,0],[-r,i-s],[-r+s,i],[r-s,i],[r,i-s],[r,0]],e)});function ls(i,t,{up:e=[0,1,0],caps:n=!0,crease:s=.7,scale:r=null}={}){let o=i.map(p=>new H(...p)),a=e?new H(...e):null,l=new H(1,0,0),c=new H,h=new H,f=new H,d=new H,u=o.map((p,x)=>{c.set(0,0,0),x>0&&c.add(d.subVectors(p,o[x-1]).normalize()),x<o.length-1&&c.add(d.subVectors(o[x+1],p).normalize()),c.normalize(),a?(h.crossVectors(c,a),h.lengthSq()<1e-6&&h.set(1,0,0),h.normalize()):(Math.abs(l.dot(c))>.95&&l.set(0,0,1),h.copy(l).addScaledVector(c,-l.dot(c)).normalize(),l.copy(h)),f.crossVectors(h,c).normalize();let m=r?r[x]:1;return t.map(([g,_])=>[p.x+h.x*g*m+f.x*_*m,p.y+h.y*g*m+f.y*_*m,p.z+h.z*g*m+f.z*_*m])});return Ve(u,{caps:n,crease:s,flip:!0})}var wd=(i,t=8)=>Array.from({length:t},(e,n)=>[Math.cos(n/t*ki*2)*i,Math.sin(n/t*ki*2)*i]),ra=(i,t,e=0)=>e?[[i/2-e,t/2],[-i/2+e,t/2],[-i/2,t/2-e],[-i/2,-t/2+e],[-i/2+e,-t/2],[i/2-e,-t/2],[i/2,-t/2+e],[i/2,t/2-e]]:[[i/2,t/2],[-i/2,t/2],[-i/2,-t/2],[i/2,-t/2]];function Os(i,t){return new vr(i.map(n=>new H(...n)),!1,"centripetal").getPoints(t).map(n=>[n.x,n.y,n.z])}function Ge(i,t,e,n,s,r,o="xy",a=4,l=0){let c=[],h=(f,d,u,p)=>{for(let x=0;x<=a;x++){let m=p+x/a*ki/2;c.push([l+f+Math.cos(m)*u,d+Math.sin(m)*u])}};return h(i-n,e-n,n,0),h(-i+n,e-n,n,ki/2),h(-i+s,t+s,s,ki),h(i-s,t+s,s,ki*1.5),c.map(([f,d])=>o==="xy"?[f,d,r]:[f,r,d])}function ii(i,t,e=.012){let n=i.map(u=>new At(u[0],u[1]));Hn.area(n)<0&&n.reverse();let s=n.length,r=n.map((u,p)=>{let x=n[(p+s-1)%s],m=n[(p+1)%s],g=u.clone().sub(x).normalize(),_=m.clone().sub(u).normalize(),M=-(g.y+_.y),y=g.x+_.x,S=Math.hypot(M,y)||1,b=e/Math.max(.35,Math.sqrt((1+g.dot(_))/2));return new At(u.x+M/S*b,u.y+y/S*b)}),o=[],a=[],l=Hn.triangulateShape(r,[]),c=t/2,h=Math.min(e,t*.4),f=(u,p)=>{let x=o.length/3;for(let m of u)o.push(p,m.y,m.x);return x},d=[f(r,c),f(n,c-h),f(n,-c+h),f(r,-c)];for(let u of l)a.push(d[0]+u[0],d[0]+u[2],d[0]+u[1]),a.push(d[3]+u[0],d[3]+u[1],d[3]+u[2]);for(let u=0;u<3;u++)for(let p=0;p<s;p++){let x=d[u]+p,m=d[u]+(p+1)%s,g=d[u+1]+(p+1)%s,_=d[u+1]+p;a.push(x,m,g,x,g,_)}return sa(o,a,.9)}var Ob=new Yt,bd=new Yt,cm=new qe,Xc=new Mn,qc=new H,hm=new H(1,1,1),zn=new H,Md=new H(0,0,1),na=new H,ia=new H,Sd=class{constructor(t,e,n,s){this.rig=t,this.obj=e,this.index=n,this.base=s,this.pre=s.clone()}add(t,e,n=[0,0,0],s=null,r=null){return Xc.set(s?.[0]??0,s?.[1]??0,s?.[2]??0),cm.setFromEuler(Xc),qc.set(n[0],n[1],n[2]),hm.set(r?.[0]??1,r?.[1]??1,r?.[2]??1),this.addM(t,e,Ob.compose(qc,cm,hm))}addM(t,e,n){bd.multiplyMatrices(this.pre,n);let s=bd.elements,r=e.glass?this.rig.glass:this.rig.solid,o=r.pos.length/3,a=bd.determinant()<0,{p:l,n:c,i:h}=t,f=s[5]*s[10]-s[9]*s[6],d=s[8]*s[6]-s[4]*s[10],u=s[4]*s[9]-s[8]*s[5],p=s[9]*s[2]-s[1]*s[10],x=s[0]*s[10]-s[8]*s[2],m=s[8]*s[1]-s[0]*s[9],g=s[1]*s[6]-s[5]*s[2],_=s[4]*s[2]-s[0]*s[6],M=s[0]*s[5]-s[4]*s[1],y=a?-1:1;for(let S=0;S<l.length;S+=3){let b=l[S],v=l[S+1],w=l[S+2],E=c[S],T=c[S+1],A=c[S+2];r.pos.push(s[0]*b+s[4]*v+s[8]*w+s[12],s[1]*b+s[5]*v+s[9]*w+s[13],s[2]*b+s[6]*v+s[10]*w+s[14]);let R=(f*E+p*T+g*A)*y,C=(d*E+x*T+_*A)*y,P=(u*E+m*T+M*A)*y,L=Math.hypot(R,C,P)||1;r.nor.push(R/L,C/L,P/L),r.col.push(e.c[0],e.c[1],e.c[2]),r.surf.push(e.r*255,e.m*255,e.d*255,e.l),r.bone.push(this.index,0,0,0)}if(a)for(let S=0;S<h.length;S+=3)r.idx.push(o+h[S],o+h[S+2],o+h[S+1]);else for(let S=0;S<h.length;S++)r.idx.push(o+h[S]);return this}box(t,e,n,s,r,o,a){return this.add(os(t,e,n,a),s,r,o)}cyl(t,e,n,s,r,o=12){return this.add(as(t,e,o),n,s,r)}bar(t,e,n,s,r={}){na.set(...t),ia.set(...e),zn.subVectors(ia,na);let o=zn.length();zn.normalize();let a=Math.abs(zn.y)>.98?qc.set(0,0,1):qc.set(0,1,0),l=new H().crossVectors(a,zn).normalize(),c=new H().crossVectors(zn,l),h=new Yt().makeBasis(l,c,zn.clone()).setPosition((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);if(typeof n=="number"){let f=as(n,o,r.seg??8,.2);return this.addM(f,s,h.multiply(new Yt().makeRotationY(-ki/2)))}return this.addM(os(n[0],n[1],o,{b:r.b??Math.min(n[0],n[1])*.14}),s,h)}hose(t,e,n=Y.hose,s=10,r=6){return this.add(ls(Os(t,s),wd(e,r),{up:null}),n)}sym(t){t(1);let e=this.pre;return this.pre=e.clone().multiply(new Yt().makeScale(-1,1,1)),t(-1),this.pre=e,this}mirrorY(t){let e=this.pre;return this.pre=e.clone().multiply(new Yt().makeScale(1,-1,1)),t(),this.pre=e,this}within(t,e,n){let s=this.pre;return Xc.set(...e??[0,0,0]),this.pre=s.clone().multiply(new Yt().compose(new H(...t),new qe().setFromEuler(Xc),new H(1,1,1))),n(),this.pre=s,this}},um=()=>({pos:[],nor:[],col:[],surf:[],bone:[],idx:[]}),ks=class{constructor(t){this.group=new ke,this.group.name=t,this.bones=[],this.solid=um(),this.glass=um(),this.meshes=[],this.lamps=new ae(0,0,0,0),this.rams=[]}bone(t,e=null,n=[0,0,0],s=!1){let r=new $e;if(r.name=t,r.position.set(...n),e&&s){let l=e.obj;for(;l!==this.group;)r.position.sub(l.position),l=l.parent}(e?.obj??this.group).add(r);let o=new Yt;s&&o.makeTranslation(-n[0],-n[1],-n[2]);let a=new Sd(this,r,this.bones.length,o);return this.bones.push(r),a}ram(t,e,n,s,r,o=.045,a=Y.hydr){let l=this.bone("barrel"),c=this.bone("rod"),h=r*.86;l.bar([0,0,.04],[0,0,h],o,a,{seg:10}),l.bar([0,0,h-.03],[0,0,h+.03],o*1.18,Y.black,{seg:10}),l.cyl(o*.9,o*3,Y.iron,[0,0,0]),c.bar([0,0,.02],[0,0,h],o*.52,Y.chrome,{seg:8}),c.cyl(o*.85,o*3,Y.iron,[0,0,0]),this.rams.push({pa:t.obj,a:new H(...e),pb:n.obj,b:new H(...s),barrel:l.obj,rod:c.obj})}link(t,e,n,s=.05){let r=this.bone(t);r.bar([0,0,0],[0,0,1],e,n);let o=this.bone(t+"E"),a=this.bone(t+"F");return s&&(o.cyl(s,s*1.5,Y.iron,[0,0,0],null,10),a.cyl(s,s*1.5,Y.iron,[0,0,0],null,10)),{bar:r.obj,e1:o.obj,e2:a.obj}}placeLink(t,e,n){zn.subVectors(n,e);let s=zn.length()||1e-4;t.bar.position.copy(e),t.bar.quaternion.setFromUnitVectors(Md,zn.multiplyScalar(1/s)),t.bar.scale.set(1,1,s),t.e1.position.copy(e),t.e2.position.copy(n)}toGroup(t,e,n){for(n.copy(e);t!==this.group;)t.updateMatrix(),n.applyMatrix4(t.matrix),t=t.parent;return n}updateRams(){for(let t of this.rams)this.toGroup(t.pa,t.a,na),this.toGroup(t.pb,t.b,ia),zn.subVectors(ia,na).normalize(),t.barrel.position.copy(na),t.barrel.quaternion.setFromUnitVectors(Md,zn),t.rod.position.copy(ia),t.rod.quaternion.setFromUnitVectors(Md,zn.negate())}build(){let t=this.bones.map(()=>new Yt);this.skeleton=new uo(this.bones,t),this.material=Wc(this.lamps),this.glassMaterial=this.glass.idx.length?am():null,this.tris=0;for(let[e,n]of[[this.solid,this.material],[this.glass,this.glassMaterial]]){if(!e.idx.length)continue;let s=new Se,r=e.pos.length/3,o=new Uint8Array(r*4);for(let h=0;h<r;h++)o[h*4]=255;s.setAttribute("position",new ne(e.pos,3));let a=new Int8Array(r*4);for(let h=0;h<r;h++)a[h*4]=Math.round(e.nor[h*3]*127),a[h*4+1]=Math.round(e.nor[h*3+1]*127),a[h*4+2]=Math.round(e.nor[h*3+2]*127);let l=new Xi(a,4);s.setAttribute("normal",new Sn(l,3,0,!0)),s.setAttribute("color",new ne(e.col,3)),s.setAttribute("aSurf",new dn(new Uint8Array(e.surf.map(Math.round)),4)),s.setAttribute("skinIndex",new dn(new Uint8Array(e.bone),4)),s.setAttribute("skinWeight",new dn(o,4,!0)),s.setIndex(r>65535?new ws(e.idx,1):new Ss(e.idx,1));let c=new ho(s,n);c.bind(this.skeleton,new Yt),c.frustumCulled=!1,c.castShadow=n===this.material,c.receiveShadow=n===this.material,c.renderOrder=n===this.material?0:5,this.group.add(c),this.meshes.push(c),this.tris+=e.idx.length/3}return this.solid=this.glass=null,this}dispose(){for(let t of this.meshes)t.geometry.dispose();this.material?.dispose(),this.glassMaterial?.dispose(),this.skeleton?.dispose(),this.group.removeFromParent()}};var Bs=Math.PI;function oa(i,t,e=0){let{R:n,w:s,rim:r,lugs:o=21,lugH:a=.055,rimMat:l,dish:c=.1,seg:h=40,hub:f=.13,nuts:d=10,inner:u=!0}=t,p=s/2,x=n-a,m=x-r;i.add(we([[-p*.74,r-.03],[-p*.8,r+m*.1],[-p*.99,r+m*.42],[-p*.98,r+m*.68],[-p*.84,x-.022],[-p*.4,x-.002],[0,x+.004],[p*.4,x-.002],[p*.84,x-.022],[p*.98,r+m*.68],[p*.99,r+m*.42],[p*.8,r+m*.1],[p*.74,r-.03]],h,{crease:.9}),Y.rubber,[e,0,0]);let g=p*1.05/n,_=Math.min(.036*n/1.02,Bs*n/o*.24)/n,M=[[-.02,x-.01,n-.004,0,.9],[p*.45,x-.012,n,.5,1],[p*.93,x-.04,n-.014,1,1.15],[p*1.02,r+m*.72,r+m*.8,1.08,1]];for(let v of[1,-1])for(let w=0;w<o;w++){let E=(w+(v>0?0:.5))/o*Bs*2;i.add(Ve(M.map(([T,A,R,C,P],L)=>{let N=E+C*g,I=_*P,D=L===3?.03:0,k=(z,G,X)=>[X*v+e,G*Math.cos(z),G*Math.sin(z)];return[k(N-I*1.25,A,T),k(N-I*.8,R,T+D),k(N+I*.8,R,T+D),k(N+I*1.25,A,T)]}),{crease:.5}),Y.tread)}let y=c,S=p*.74;i.add(we([[S-y-.07,r-.075],[S-y-.07,r-.02],[S,r+.02],[S+.02,r+.035],[S+.05,r+.03],[S+.05,r-.01],[S+.02,r-.055]],32,{closed:!0,crease:.6}),l,[e,0,0]),i.add(we([[-S-.045,r-.02],[-S-.045,r+.03],[-S,r+.02],[-S+.1,r-.02],[-S+.1,r-.06]],28,{closed:!0,crease:.6}),l,[e,0,0]),i.add(we([[-S+.06,0],[-S+.06,r-.03],[-S+.1,r-.03],[-S+.1,0]],24,{crease:.5}),Y.chassis,[e,0,0]),i.add(we([[S-y-.12,0],[S-y-.12,r*.96],[S-y-.05,r-.05],[S-y-.03,r*.78],[S-y+.05,r*.6],[S-y+.06,r*.42],[S-y+.02,f*1.25],[S-y+.02,0]],28,{crease:.5}),l,[e,0,0]);let b=t.windows??8;for(let v=0;v<b;v++){let w=(v+.5)/b*Bs*2,E=r*.79;i.add(os(.03,r*.13,r*.24,{b:.012}),Y.black,[e+S-y-.024,E*Math.cos(w),E*Math.sin(w)],[w,0,0])}for(let v=0;v<d;v++){let w=v/d*Bs*2,E=r*.36;i.add(as(.021,.05,6,.2),Y.steel,[e+S-y+.06,E*Math.cos(w),E*Math.sin(w)])}i.add(as(f,.22,16,.25),t.hubMat??l,[e+S-y+.08,0,0]),i.add(as(f*.55,.06,12,.3),Y.iron,[e+S-y+.2,0,0]),u&&i.add(as(f*1.5,.12,14),Y.chassis,[e-S+.02,0,0])}function Yc(i,t,e,n,s=0,r=0,o=0,a=!0){let l=e/2;i.within([s,r,o],null,()=>{if(i.add(we([[-l*.8,t*.56],[-l,t*.72],[-l*.92,t*.92],[-l*.5,t],[l*.5,t],[l*.92,t*.92],[l,t*.72],[l*.8,t*.56]],22,{crease:.8}),Y.rubber),i.add(we([[-l*.45,0],[-l*.5,t*.3],[-l*.84,t*.58],[l*.84,t*.58],[l*.5,t*.3],[l*.55,0]],16,{crease:.5}),n),i.add(as(t*.16,e*1.05,8),Y.iron),a)for(let c=0;c<14;c++){let h=c/14*Bs*2;i.add(os(e*.86,.022,.035,{b:.006}),Y.tread,[0,t*Math.cos(h),t*Math.sin(h)],[h,0,0])}})}var $c=class{constructor(t,e,n,s,r,o){let a=t-s,l=e-r,c=Math.hypot(a,l),h=Math.atan2(l,a),f=Math.asin((n-o)/c);this.at=-(h+f),this.ab=-(h-f)+0,this.c=[t,e,n,s,r,o];let d=Math.sqrt(c*c-(n-o)**2);this.run=d,this.T=this.at,this.B=Bs-(h-f),this.l0=n*(this.B-this.T),this.l1=o*(Bs*2-(this.B-this.T)),this.len=this.l0+this.l1+d*2}at_(t,e){let[n,s,r,o,a,l]=this.c;t=(t%this.len+this.len)%this.len;let c,h,f,d;if(t<this.l0)c=this.T+t/r,h=n,f=s,d=r;else if((t-=this.l0)<this.run){c=this.B;let u=t/this.run;h=n+(o-n)*u,f=s+(a-s)*u,d=r+(l-r)*u}else if((t-=this.run)<this.l1)c=this.B+t/l,h=o,f=a,d=l;else{t-=this.l1,c=this.T;let u=t/this.run;h=o+(n-o)*u,f=a+(s-a)*u,d=l+(r-l)*u}return e.a=c,e.z=h+Math.sin(c)*d,e.y=f+Math.cos(c)*d,e}};var Fe=Math.PI,Bb=i=>{let t=i.colors;return{body:zs(t.body,.3,0,.3),dark:de(t.dark,.42,.05,.5),accent:zs(t.accent,.34,0,.3),rim:zs(t.rim,.38,0,.45),cab:de(t.cab,.36,0,.2)}};function Jc(i,t,e){let{z0:n,z1:s,y0:r,y1:o,wb:a,wt:l,rf:c=.12,rr:h=-.1,pr:f=.035,mid:d=.5}=e,u=n+(s-n)*d,p=(E,T,A)=>[a+(l-a)*E,r+(o-r)*E,T+A*E],x=.012,m=E=>{let T=a+(l-a)*E-x,A=r+(o-r)*E,R=n+c*E+x,C=s+h*E-x,P=.07;return[[-T,A,C],[-T,A,R],[-T*.5,A,R-P],[T*.5,A,R-P],[T,A,R],[T,A,C],[T*.5,A,C+.03],[-T*.5,A,C+.03]]};i.add(Ve([m(.02),m(.98)],{caps:!1,crease:.3}),Y.glass),i.sym(()=>{i.bar(p(0,n,c),p(1,n,c),[.065,.09],t.cab),i.bar(p(0,s,h),p(1,s,h),[.075,.1],t.cab),i.bar(p(0,u,0),p(1,u,0),[.05,.06],t.cab),i.bar(p(0,n,0),p(0,s,0),[.07,.08],t.cab),i.bar(p(.985,n,c),p(.985,s,h),[.06,.06],t.cab),i.bar([a*1.02,r+.62,u-.1],[a*1.04,r+.62,u-.34],.014,Y.steel)});let g=p(0,n,0),_=p(0,s,0);i.bar([-g[0],r,n],[g[0],r,n],[.07,.08],t.cab),i.bar([-_[0],r,s],[_[0],r,s],[.07,.08],t.cab);let M=.42,y=p(M,s,h);i.bar([-y[0],y[1]-.25,y[2]+.02],[y[0],y[1]-.25,y[2]+.02],[.03,.035],t.cab),i.bar([-.08,y[1]+.55,s+h*.85+.05],[.28,y[1]+.15,s+h*.6+.05],.009,Y.black);let S=u+.18,b=r+.5;i.box(a*1.86,.05,s-n-.06,Y.black,[0,r+.02,(n+s)/2]),i.box(.5,.42,.44,Y.black,[0,r+.24,S]),i.box(.52,.12,.5,Y.seat,[0,b,S],null,{b:.05}),i.box(.48,.62,.12,Y.seat,[0,b+.36,S+.26],[.14,0,0],{b:.05}),i.box(.2,.32,.6,Y.plastic,[.4,b+.03,S-.05],null,{b:.04}),i.box(.26,.2,.03,Y.gloss,[.5,b+.42,S-.4],[-.3,-.35,0]),i.bar([0,r,n+.22],[0,r+.66,n+.42],[.16,.12],Y.plastic),i.add(we([[-.014,.17],[0,.156],[.014,.17],[0,.186]],18,{closed:!0}),Y.black,[0,r+.72,n+.46],[0,0,Fe/2-0].map((E,T)=>T===0?0:E));let v=e.shirt??de("#b8452f",.9,0,0),w=e.hat??t.body;i.add(Ve([Ge(.17,-.1,.1,.08,.08,b+.05,"xz"),Ge(.2,-.12,.12,.1,.1,b+.34,"xz"),Ge(.19,-.1,.1,.09,.09,b+.5,"xz"),Ge(.07,-.06,.06,.05,.05,b+.58,"xz")]),v,[0,0,S+.06]),i.add(we([[-.1,0],[-.085,.06],[0,.105],[.09,.07],[.11,0]],12,{crease:2}),Y.skin,[0,b+.68,S+.04],[0,0,Fe/2]),i.add(we([[.02,0],[.02,.118],[.07,.112],[.13,.06],[.14,0]],12,{crease:1.2}),w,[0,b+.69,S+.04],[0,0,Fe/2]),i.box(.16,.018,.14,w,[0,b+.72,S-.12],[.12,0,0]),i.sym(()=>{i.bar([.2,b+.44,S+.04],[.25,b+.2,S-.14],.05,v),i.bar([.25,b+.2,S-.14],[.13,b+.24,n+.5],.04,Y.skin),i.bar([.1,b+.08,S],[.12,b+.06,S-.38],.075,Y.denim),i.bar([.12,b+.06,S-.38],[.12,r+.06,S-.44],.06,Y.denim)})}function jc(i,t,e,{z0:n,z1:s,w:r,y:o,h:a,r:l=.16,crown:c=.3}){let h=(n+s)/2,f=(s-n)/2,d=(u,p,x)=>Ge(r*u,h-f*u-(x??0),h+f*u,l*u,l*u,p,"xz",4);i.add(Ve([d(.9,o-.05),d(.94,o)],{crease:.5}),e),i.add(Ve([d(.95,o-.005),d(1,o+a*.16),d(1.005,o+a*.42),d(.96,o+a*.68),d(.82,o+a*.88),d(.5,o+a*.985),d(.2,o+a)],{crease:.95}),t)}var aa=(i,t,e,n,s,r,o,a=.045,l=.07,c=16)=>i.add(we([[e,s-l*.2],[e,s+a],[n-.05,s+a],[n,s+a*.5],[n+.01,s-l],[n-.025,s-l],[n-.05,s]],c,{a0:r,a1:o,closed:!0,crease:.7}),t);function Qc(i,t,e,n,s,r=.42){i.sym(()=>{i.hose([[e,n,s],[e+r*.6,n+.04,s-.1],[e+r,n-.06,s-.12]],.018,Y.black,6),i.box(.2,.36,.06,Y.black,[e+r+.02,n-.24,s-.12],[0,.18,0],{b:.03}),i.box(.16,.3,.012,Y.chrome,[e+r+.02,n-.24,s-.086],[0,.18,0],{b:.004})})}var la=(i,t,e,n)=>{i.cyl(.05,.06,Y.black,[t,e,n],[0,0,Fe/2],10),i.add(we([[0,.062],[.08,.06],[.13,.04],[.145,0]],12),Y.amber,[t,e+.02,n],[0,0,Fe/2])},zi=(i,t,e,n,s=1,r=Y.lamp,o=0)=>{i.box(.17,.11,.07,Y.black,[t,e,n],[0,o,0],{b:.02}),i.box(.14,.08,.02,r,[t,e,n+.035*s],[0,o,0],{b:.008})};function Ed(i,t,e,n,s,r=.065){i.bar([t,n,e],[t,n+(s-n)*.62,e],r*1.45,Y.black,{seg:14});for(let o=0;o<6;o++)i.box(.018,(s-n)*.075,.012,Y.gloss,[t,n+(s-n)*(.1+o*.09),e+r*1.45],null,{b:.003});i.add(ls(Os([[t,n+(s-n)*.55,e],[t,s-.14,e],[t,s-.03,e+.03],[t,s+.03,e+.12]],8),wd(r*.8,12),{up:null}),Y.chrome),i.cyl(r*.62,.02,Y.gloss,[t,s+.034,e+.128],[0,Fe/2,.55],10)}function th(i,t,{zb:e,y:n=.95,w:s=.46,zh:r}){i.box(s*1.55,.62,.5,Y.chassis,[0,n-.08,e-.22],null,{b:.05}),i.box(.3,.34,.12,Y.iron,[0,n+.24,e+.04],null,{b:.03}),i.sym(()=>{i.box(.07,.16,.5,Y.iron,[s*.7,n+.34,e+.12],[-.2,0,0],{b:.02}),i.bar([s*.88,.62,e-.25],[s*.88,.62,e+.02],[.08,.14],Y.iron)}),i.box(.34,.12,.1,Y.black,[.26,n+.2,e+.07],null,{b:.02});for(let o=0;o<4;o++)i.cyl(.028,.06,[Y.redRef,Y.amberRef,Y.hydr,Y.steel][o],[.14+o*.075,n+.2,e+.13],[0,Fe/2,0],8);i.cyl(.035,.24,Y.steel,[0,n-.22,e+.1],[0,Fe/2,0],8),i.box(.26,.2,.18,Y.black,[0,n-.1,e+.1],null,{b:.03}),i.box(.14,.05,Math.max(.3,r-e+.35),Y.iron,[0,.46,(e+r)/2-.12])}var Td=(i,t,e,n,s=1)=>{i.box(.24*s,.13,.07,Y.black,[t,e,n],null,{b:.02}),i.box(.12*s,.09,.02,Y.red,[t+.05*s,e,n+.034],null,{b:.006}),i.box(.07*s,.09,.02,Y.amberRef,[t-.06*s,e,n+.034],null,{b:.006})},eh=(i,t,e,n,s,r,o,a=Y.gloss)=>{for(let l=0;l<r;l++){let c=n+(s-n)*(l+.5)/r;i.box(.02,o,Math.abs(s-n)/r*.55,a,[t,e,c],[0,0,0],{b:.006})}};function fm(i,t,e){let n={rear:{R:1.03,w:.68,rim:.56,lugs:21,rimMat:e.rim,dish:.14,seg:44},front:{R:.79,w:.54,rim:.4,lugs:19,rimMat:e.rim,dish:.03,seg:38}},s=t.wheelbase,r=i.bone("chassis"),o=i.bone("body",null,[0,.95,-1.4],!0);r.box(.62,.62,2.5,Y.chassis,[0,.98,-.95],null,{b:.08}),r.bar([-.8,1.03,0],[.8,1.03,0],.17,Y.chassis,{seg:14}),r.box(.46,.34,1.7,Y.chassis,[0,.86,-2.8],null,{b:.05}),r.bar([-.62,.72,-s],[.62,.72,-s],[.2,.2],e.dark),r.cyl(.05,1.5,Y.steel,[0,.62,-s+.2],null,8),r.sym(()=>{r.box(.36,.42,1,e.dark,[.52,.86,-1.5],null,{b:.07});for(let c=0;c<3;c++)r.box(.34,.04,.4,Y.iron,[.72,.55+c*.28,-1.42+c*.05]);r.bar([.88,.5,-1.62],[.86,1.3,-1.5],[.03,.05],Y.black)}),th(r,e,{zb:.42,zh:t.rearAxleToHitch,y:1.02});let a=(c,h,f,d,u)=>Ge(h,f,d,u,.05,c,"xy",4);o.add(Ve([a(-1.42,.44,1.3,2.24,.18),a(-2.2,.45,1.28,2.21,.2),a(-3,.44,1.25,2.12,.21),a(-3.55,.41,1.2,1.99,.22),a(-3.84,.37,1.16,1.84,.22),a(-3.97,.3,1.14,1.66,.17)],{crease:.9}),e.body),o.add(Ve([[-1.5,2.23,.2],[-2.3,2.215,.21],[-3.1,2.12,.18],[-3.6,2,.12]].map(([c,h,f])=>[[-f,h-.03,c],[f,h-.03,c],[f-.05,h+.035,c],[-f+.05,h+.035,c]]),{crease:.5}),e.body),o.box(.24,.02,.5,Y.black,[0,2.245,-1.85],[-.02,0,0]),o.box(.74,.6,2.35,Y.black,[0,1.08,-2.65],null,{b:.06}),o.add(Ve([Ge(.31,.86,1.46,.12,.08,-3.98),Ge(.34,.84,1.5,.13,.08,-3.86),Ge(.34,.84,1.5,.13,.08,-3.5)],{crease:.7}),Y.black);for(let c=0;c<6;c++)o.box(.5,.018,.03,Y.gloss,[0,.96+c*.075,-3.99]);o.sym(()=>{eh(o,.432,1.55,-2.1,-3.35,9,.3),o.add(ii([[-1.5,1.98],[-3.72,1.7],[-3.72,1.645],[-1.5,1.9]],.02,.004),e.accent,[.452,0,0],[0,-.012,0]),o.box(.2,.1,.05,Y.head,[.2,1.66,-3.93],[-.5,.25,0],{b:.02}),o.box(.12,.09,.05,Y.head,[.24,.98,-3.97],[0,.2,0],{b:.02})});for(let c=-3;c<=3;c++)r.box(.105,.42,.34,c%2?Y.chassis:e.dark,[c*.113,.78,-4.18],null,{b:.035});r.box(.5,.14,.4,Y.iron,[0,.74,-3.86]),o.box(1.22,.3,1.75,e.dark,[0,1.3,-.62],null,{b:.06,tx:1.04}),Jc(o,e,{z0:-1.5,z1:.2,y0:1.42,y1:2.95,wb:.64,wt:.69,rf:.14,rr:.04,mid:.52}),jc(o,e.body,Y.black,{z0:-1.56,z1:.44,w:.8,y:2.97,h:.34,r:.3});for(let c of[-.5,.5])zi(o,c,2.93,.4),zi(o,c,2.93,-1.55,-1);for(let c of[-.28,.28])zi(o,c,2.93,-1.57,-1);la(o,-.52,3.22,.1),Qc(o,e,.7,2.72,-1.36,.5),Ed(o,.58,-1.7,1.5,3.12),o.bar([-.58,1.4,-1.7],[-.58,2.35,-1.7],.085,Y.black,{seg:12}),o.cyl(.1,.12,Y.black,[-.58,2.4,-1.7],[0,0,Fe/2]),o.within([0,1.03,0],null,()=>o.sym(()=>{aa(o,e.body,.52,.9,1.13,-1.02,1.12,.05,.09,20),aa(o,Y.black,.87,1.02,1.125,-.95,1.05,.03,.03,18),o.add(ii([[-.98,.1],[-.96,.6],[-.55,1.05],[0,1.17],[.5,1.06],[.92,.66],[1,.3],[.5,.05]],.05),e.body,[.55,0,0]),o.box(.26,.05,.5,e.dark,[.72,1.195,-.05],null,{b:.02})})),o.sym(()=>{Td(o,.74,1.7,1)}),o.box(1.1,.5,.12,e.body,[0,1.5,.34],[-.1,0,0],{b:.04}),o.box(.5,.24,.04,e.dark,[0,1.52,.41],[-.1,0,0]);let l=pm(i,r,n,{xr:1,xf:.97,wb:s,fender:c=>aa(c,Y.black,-.24,.16,.87,-.35,1,.03,.04,12)});return{body:o,wheels:l,exhaust:[.58,3.18,-1.52],pivotY:.9}}function pm(i,t,e,{xr:n,xf:s,wb:r,fender:o}){let a=[];for(let l of[1,-1]){let c=i.bone("wr"+l,null,[l*n,e.rear.R-.02,0]);c.within([0,0,0],[0,l>0?0:Fe,0],()=>oa(c,e.rear)),a.push({o:c.obj,R:e.rear.R,x:l*n,z:0});let h=i.bone("k"+l,null,[l*s,e.front.R-.015,-r]);h.box(.2,.4,.24,Y.chassis,[-l*.26,.02,0],null,{b:.04}),h.cyl(.15,.2,Y.chassis,[-l*.18,0,0],null,14),o&&(h.within([0,0,0],null,()=>{if(l<0){let d=h.pre;h.pre=d.clone().multiply(new Yt().makeScale(-1,1,1)),o(h),h.pre=d}else o(h)}),h.bar([-l*.2,.2,.05],[-l*.2,e.front.R+.1,.1],[.05,.05],Y.black));let f=i.bone("wf"+l,h,[0,0,0]);f.within([0,0,0],[0,l>0?0:Fe,0],()=>oa(f,e.front)),a.push({o:f.obj,R:e.front.R,x:l*s,z:-r,k:h.obj})}return a}function Hb(i,t,e){let n={rear:{R:.86,w:.5,rim:.46,lugs:19,lugH:.048,rimMat:e.rim,dish:.12,seg:38,nuts:8,windows:6},front:{R:.56,w:.36,rim:.28,lugs:17,lugH:.036,rimMat:e.rim,dish:.03,seg:32,hub:.09,nuts:6,windows:6}},s=t.wheelbase,r=de("#f3f1e6",.34,0,.3),o=i.bone("chassis"),a=i.bone("body",null,[0,.8,-1.1],!0);o.box(.5,.5,2,Y.chassis,[0,.82,-.75],null,{b:.09}),o.bar([-.62,.86,0],[.62,.86,0],.13,Y.chassis,{seg:14}),o.box(.34,.26,1.4,Y.chassis,[0,.66,-2.2],null,{b:.05}),o.bar([-.6,.54,-s],[.6,.54,-s],[.14,.14],e.dark),th(o,e,{zb:.32,zh:t.rearAxleToHitch,y:.92,w:.4}),o.sym(()=>{o.box(.26,.3,.7,e.dark,[.44,.66,-1.3],null,{b:.09});for(let h=0;h<2;h++)o.box(.28,.035,.34,Y.iron,[.66,.42+h*.27,-1.02])});let l=(h,f,d,u,p,x=.1)=>Ge(f,d,u,p,x,h,"xy",6);a.add(Ve([l(-1.16,.4,.98,1.74,.3),l(-1.9,.4,.96,1.72,.32),l(-2.6,.385,.93,1.66,.33),l(-2.98,.35,.92,1.58,.32,.13),l(-3.16,.28,.98,1.46,.23,.16),l(-3.22,.18,1.06,1.34,.13,.12)],{crease:1.2}),e.body),a.add(Ve([Ge(.27,.84,1.24,.17,.09,-3.2,"xy",5),Ge(.29,.82,1.26,.18,.1,-3.1,"xy",5),Ge(.29,.82,1.26,.18,.1,-2.7,"xy",5)],{crease:.8}),r),a.add(Ve([Ge(.21,.89,1.19,.13,.06,-3.215,"xy",5),Ge(.21,.89,1.19,.13,.06,-3.1,"xy",5)],{crease:.7}),Y.black);for(let h=-3;h<=3;h++)a.box(.018,.26,.02,Y.chrome,[h*.052,1.03,-3.22]);a.sym(()=>{a.add(we([[0,0],[0,.1],[.05,.118],[.2,.1],[.24,.05],[.25,0]],18,{crease:.7}),e.body,[.33,1.38,-3.12],[0,-Fe/2,0]),a.cyl(.118,.03,Y.chrome,[.33,1.38,-3.13],[0,Fe/2,0],18),a.cyl(.095,.03,Y.head,[.33,1.38,-3.145],[0,Fe/2,0],16),eh(a,.397,1.24,-1.75,-2.6,7,.2),a.box(.02,.05,1.75,r,[.4,1.42,-2.08],[0,0,0],{b:.008})});for(let h=-1;h<=1;h++)o.box(.13,.28,.22,e.dark,[h*.14,.66,-3.24],null,{b:.05});o.box(.32,.1,.5,Y.iron,[0,.66,-2.95]),a.box(1.16,.26,1.4,e.dark,[0,1.13,-.46],null,{b:.08}),Jc(a,e,{z0:-1.16,z1:.18,y0:1.24,y1:2.6,wb:.6,wt:.62,rf:.02,rr:-.02,mid:.6,shirt:de("#e9c04a",.9,0,0),hat:de("#d9c08a",.9,0,0)}),jc(a,r,e.dark,{z0:-1.36,z1:.36,w:.75,y:2.61,h:.3,r:.3});for(let h of[-.46,.46])zi(a,h,2.57,.3);for(let h of[-.46,.46])zi(a,h,2.57,-1.32,-1);la(a,.4,2.85,.02),Qc(a,e,.62,2.4,-1.1,.34),a.bar([.26,1.66,-1.9],[.26,2.2,-1.9],.055,Y.black,{seg:12}),a.bar([.26,2.16,-1.9],[.26,2.6,-1.9],.035,Y.chrome,{seg:10}),a.box(.09,.012,.09,Y.chrome,[.26,2.63,-1.88],[.5,0,0]),a.within([0,.86,0],null,()=>a.sym(()=>{aa(a,e.body,.46,1.05,.95,-1.35,1.12,.05,.13,22),a.add(ii([[-.93,.02],[-.86,.45],[-.5,.84],[0,.98],[.5,.84],[.83,.48],[.8,.2],[.4,-.05]],.05),e.body,[.5,0,0])})),a.sym(()=>{a.add(we([[0,0],[0,.07],[.05,.06],[.07,0]],12),Y.red,[.8,1.36,.89],[0,-Fe/2,0]),a.cyl(.085,.05,Y.chrome,[.8,1.36,.875],[0,Fe/2,0],14)}),a.box(.86,.36,.1,e.body,[0,1.3,.28],null,{b:.05});let c=pm(i,o,n,{xr:.8,xf:.74,wb:s,fender:h=>aa(h,e.body,-.17,.2,.63,-.7,1.15,.03,.06,12)});return{body:a,wheels:c,exhaust:[.26,2.68,-1.86],pivotY:.7}}function Vb(i,t,e){let n={R:1.04,w:.62,rim:.56,lugs:20,rimMat:e.rim,dish:.12,seg:40,hubMat:e.body,hub:.17},s=t.wheelbase,r=-s/2,o=i.bone("chassis"),a=i.bone("front",null,[0,0,r],!0),l=i.bone("bodyR",null,[0,1,-.4],!0),c=i.bone("body",a,[0,1.1,-3.6],!0),h=[.86,1.58];for(let[u,p]of[[o,0],[a,-s]])u.bar([-1.7,1.02,p],[1.7,1.02,p],.19,Y.chassis,{seg:14}),u.sym(()=>u.cyl(.3,.3,Y.chassis,[.4,1.02,p],null,18)),u.box(.62,.52,1.5,Y.chassis,[0,1,p],null,{b:.08});o.sym(()=>o.box(.12,.42,2.2,e.dark,[.4,1.02,-.62],null,{b:.03})),a.sym(()=>a.box(.12,.42,3.4,e.dark,[.42,1.02,-3.75],null,{b:.03})),o.box(.5,.1,.75,e.dark,[0,1.3,r+.24],null,{b:.03}),o.box(.5,.1,.75,e.dark,[0,.72,r+.24],null,{b:.03}),a.box(.44,.1,.7,Y.iron,[0,1.18,r-.22],null,{b:.03}),a.box(.44,.1,.7,Y.iron,[0,.84,r-.22],null,{b:.03}),o.cyl(.11,.78,Y.steel,[0,1,r],[0,0,Fe/2],14);for(let u of[1,-1])i.ram(o,[u*.52,1,-1],a,[u*.52,1,-.72+0],.95,.06,Y.black);th(o,e,{zb:.72,zh:t.rearAxleToHitch,y:1.1,w:.56}),l.box(1,.42,1.9,e.body,[0,1.52,-.32],null,{b:.06}),l.box(.86,.05,1.7,Y.iron,[0,1.75,-.32]);for(let u=0;u<6;u++)l.box(.8,.02,.05,Y.chassis,[0,1.78,-1+u*.27]);l.add(we([[-.52,0],[-.52,.24],[-.48,.28],[.48,.28],[.52,.24],[.52,0]],22,{crease:.6}),e.dark,[0,2.02,-.82]),l.cyl(.07,.07,Y.chrome,[.3,2.31,-.82],[0,0,Fe/2]),l.sym(()=>l.box(.06,.6,.08,Y.chassis,[.4,2.02,-.82])),l.sym(()=>{l.box(1.36,.06,1.5,e.body,[1.2,2.2,.02],null,{b:.025}),l.box(1.36,.34,.06,e.body,[1.2,2.05,.88],[-.42,0,0],{b:.02}),l.box(1.36,.36,.06,e.body,[1.2,2.04,-.84],[.45,0,0],{b:.02}),l.box(.08,.6,1.2,e.dark,[.54,1.9,0],null,{b:.02}),l.box(1.2,.02,.14,Y.black,[1.2,2.235,.5]),l.box(1.2,.02,.14,Y.black,[1.2,2.235,-.42]),Td(l,1.62,2.06,.94,1.3),l.box(.2,.2,.02,Y.redRef,[.7,1.55,.7])}),l.box(1,.42,.08,e.body,[0,1.56,.66],null,{b:.03}),l.box(.74,.12,.03,Y.black,[0,1.62,.71]);let f=(u,p,x,m,g)=>Ge(p,x,m,g,.04,u,"xy",3);c.add(Ve([f(-3.1,.56,1.3,2.5,.12),f(-4.3,.56,1.28,2.44,.12),f(-5.3,.54,1.26,2.34,.13),f(-5.72,.52,1.24,2.24,.14),f(-5.84,.47,1.26,2.12,.1)],{crease:.7}),e.body),c.box(.66,.05,2.3,Y.black,[0,2.44,-4.4],[-.062,0,0],{b:.02});for(let u=0;u<8;u++)c.box(.56,.03,.1,Y.gloss,[0,2.505-u*.0155,-3.6-u*.25],[-.062,0,0]);c.box(.86,.72,.08,Y.black,[0,1.72,-5.83],null,{b:.03});for(let u=0;u<7;u++)c.box(.78,.03,.05,Y.iron,[0,1.45+u*.09,-5.875]);c.box(.94,.08,.07,e.body,[0,2.12,-5.85],null,{b:.02}),c.sym(()=>{c.box(.22,.14,.05,Y.head,[.3,2.02,-5.89],null,{b:.02}),c.box(.02,.16,2.2,Y.black,[.562,2.2,-4.4],[-.045,0,0]),eh(c,.555,1.75,-3.5,-5.2,10,.42)}),a.box(1.2,.5,.3,e.dark,[0,1,-5.78],null,{b:.06}),a.box(1,.16,.1,e.body,[0,1.06,-5.92],null,{b:.03}),c.sym(()=>{c.box(1.3,.06,1.7,e.body,[1.2,2.2,-3.94],null,{b:.025}),c.box(1.3,.34,.06,e.body,[1.2,2.05,-4.86],[.42,0,0],{b:.02}),c.box(1.2,.02,.14,Y.black,[1.2,2.235,-4.5]);for(let u=0;u<4;u++)c.box(.4,.035,.2,Y.iron,[1.3,.75+u*.36,-2.8+u*.03]);c.bar([1.5,.7,-2.75],[1.5,2.15,-2.72],[.035,.05],Y.black),c.bar([1.1,.7,-2.75],[1.1,2.15,-2.72],[.035,.05],Y.black),c.hose([[1.78,2.22,-3.2],[1.78,2.95,-3.2],[1.78,3,-3.3],[1.78,3,-4.3],[1.78,2.95,-4.45],[1.78,2.22,-4.45]],.022,Y.amberRef,16)}),c.box(1.6,.36,1.7,e.dark,[0,1.95,-2.75],null,{b:.05}),Jc(c,e,{z0:-3.45,z1:-1.86,y0:2.12,y1:3.55,wb:.86,wt:.88,rf:.18,rr:-.02,mid:.5,pr:.05,shirt:de("#4a5a3a",.9,0,0),hat:de("#26282b",.9,0,0)}),jc(c,e.body,Y.black,{z0:-3.6,z1:-1.62,w:1.02,y:3.56,h:.24,r:.14}),c.box(1.3,.1,1.1,Y.black,[0,3.79,-2.55],null,{b:.04}),c.box(.7,.06,.6,e.dark,[0,3.85,-2.55],null,{b:.02});for(let u of[-.8,-.5,.5,.8])zi(c,u,3.52,-1.68),zi(c,u,3.52,-3.56,-1);la(c,-.8,3.78,-1.85),la(c,.8,3.78,-1.85),Qc(c,e,.92,3.3,-3.3,.5);for(let u of[1,-1])Ed(c,u*.74,-3.66,2.25,3.95,.085);let d=[];for(let[u,p]of[[o,0],[a,-s]])for(let x of[1,-1]){let m=i.bone("w",u===a?a:null,[0,n.R-.02,p],u===a),g=m.pre;m.pre=new Yt,m.within([0,0,0],[0,x>0?0:Fe,0],()=>{oa(m,{...n,dish:.26,inner:!1,hub:.1},h[0]),oa(m,n,h[1]),m.cyl(.22,.2,e.dark,[(h[0]+h[1])/2,0,0],null,16)}),d.push({o:m.obj,R:n.R,x:x*1.22,z:p})}return{body:c,bodyR:l,front:a,wheels:d,exhaust:[.74,4,-3.5],exhaust2:[-.74,4,-3.5],exhaustFront:!0,pivotY:1}}function Gb(i,t,e){let n=i.bone("chassis"),s=i.bone("body",null,[0,1,-1.5],!0),r=1.14,o=.66,a=e.accent,l=new $c(0,.93,.84,-t.wheelbase,.69,.6),c={},h=[],f=72,d=[[-o/2,0],[-o/2,.035],[o/2,.035],[o/2,0]];for(let m=0;m<f;m++){l.at_(m/f*l.len,c);let g=Math.cos(c.a),_=Math.sin(c.a);h.push(d.map(([M,y])=>[M,c.y+g*y,c.z+_*y]))}let u=Ve(h,{loop:!0,crease:.6});n.box(.7,.66,3.3,Y.chassis,[0,1,-1.35],null,{b:.08}),n.bar([-.95,.93,0],[.95,.93,0],.2,Y.chassis,{seg:14}),n.box(1.7,.26,.4,Y.chassis,[0,.82,-2],null,{b:.05}),th(n,e,{zb:.6,zh:t.rearAxleToHitch,y:1.06,w:.5});let p=[];n.sym(()=>{n.add(u,Y.rubber,[r,0,0]),n.box(.2,.3,2.1,e.dark,[r,.56,-1.5],null,{b:.06}),n.box(.24,.16,1.2,Y.chassis,[r,.78,-1.5],null,{b:.05}),n.box(.3,.1,.5,e.body,[r+.02,.76,-1.5],null,{b:.03})});for(let m of[1,-1]){let g=(_,M,y,S)=>{let b=i.bone("tw",null,[m*r,M,_]);b.within([0,0,0],[0,m>0?0:Fe,0],()=>{if(S){b.add(we([[-.27,y-.09],[-.27,y-.01],[.27,y-.01],[.27,y-.09]],32,{closed:!0}),Y.black),b.add(we([[.02,0],[.02,y-.1],[.16,y-.09],[.2,y-.14],[.12,y*.62],[.16,y*.3],[.2,0]],28,{crease:.5}),e.dark);for(let v=0;v<10;v++){let w=v/10*Fe*2,E=y*.74;b.box(.06,y*.24,y*.2,Y.gloss,[.165,E*Math.cos(w),E*Math.sin(w)],[w,0,0],{b:.02})}b.cyl(y*.26,.2,e.body,[.2,0,0],null,18);for(let v=0;v<8;v++){let w=v/8*Fe*2;b.cyl(.022,.05,Y.steel,[.3,y*.19*Math.cos(w),y*.19*Math.sin(w)],null,6)}}else{b.add(we([[.03,0],[.03,y],[.25,y],[.27,y-.03],[.24,y*.6],[.26,0]],18,{crease:.5}),Y.black),b.add(we([[-.25,0],[-.25,y],[-.03,y],[-.03,0]],18),Y.black),b.cyl(y*.4,.05,e.dark,[.27,0,0],null,12);for(let v=0;v<5;v++){let w=v/5*Fe*2;b.box(.02,y*.2,y*.16,Y.steel,[.265,y*.66*Math.cos(w),y*.66*Math.sin(w)],[w,0,0])}}}),p.push({o:b.obj,R:y,x:m*r,z:_})};g(0,.93,.84,!0),g(-3,.69,.6,!0);for(let _ of[-.95,-1.5,-2.05])g(_,.33,.235,!1)}let x=(m,g,_,M,y)=>Ge(g,_,M,y,.03,m,"xy",2);s.add(Ve([x(-1.75,.5,1.4,2.32,.1),x(-2.7,.5,1.36,2.2,.11),x(-3.6,.46,1.28,2,.12),x(-4.05,.41,1.2,1.82,.13),x(-4.24,.33,1.14,1.6,.1)],{crease:.55}),e.body),s.add(Ve([[[-.3,2.34,-1.8],[.3,2.34,-1.8],[.34,2.3,-1.8],[-.34,2.3,-1.8]],[[-.24,2.225,-2.7],[.24,2.225,-2.7],[.28,2.17,-2.7],[-.28,2.17,-2.7]],[[-.12,2.02,-3.65],[.12,2.02,-3.65],[.15,1.97,-3.65],[-.15,1.97,-3.65]]],{crease:.4}),Y.gloss),s.box(.8,.66,2.3,Y.black,[0,1.16,-3],null,{b:.06}),s.add(Ve([Ge(.34,.84,1.5,.1,.06,-4.27,"xy",2),Ge(.39,.82,1.56,.1,.06,-4.1,"xy",2),Ge(.4,.82,1.6,.1,.06,-3.6,"xy",2)],{crease:.6}),Y.black);for(let m=0;m<5;m++)s.box(.56,.022,.03,e.body,[0,.95+m*.1,-4.275]);s.sym(()=>{s.add(ii([[-1.85,2.1],[-3.95,1.68],[-3.6,1.62],[-1.85,1.92]],.02,.004),a,[.498,0,0],[0,-.03,0]),eh(s,.487,1.62,-2.2,-3.4,7,.3),s.box(.24,.07,.06,Y.head,[.21,1.6,-4.2],[-.6,.35,-.2],{b:.02}),s.box(.14,.06,.05,Y.head,[.24,1.38,-4.26],[0,.25,0],{b:.015})}),n.box(.86,.3,.26,e.dark,[0,.74,-4.2],null,{b:.06}),s.box(1.5,.34,1.9,e.dark,[0,1.6,-.86],null,{b:.05}),Jc(s,e,{z0:-1.78,z1:.08,y0:1.75,y1:3.12,wb:.76,wt:.84,rf:.3,rr:-.12,mid:.52,shirt:de("#3a4d63",.9,0,0),hat:e.accent}),jc(s,e.body,Y.black,{z0:-1.7,z1:.2,w:.96,y:3.13,h:.2,r:.12}),s.sym(()=>s.box(.13,.05,1.7,a,[.74,3.31,-.75],[0,0,-.1],{b:.02})),s.box(.9,.08,.7,Y.black,[0,3.34,-.5],null,{b:.03}),s.box(1.7,.07,.16,Y.black,[0,3.18,.24],null,{b:.03});for(let m of[-.72,-.44,.44,.72])zi(s,m,3.09,.16);for(let m of[-.7,-.35,.35,.7])zi(s,m,3.12,-1.68,-1);return la(s,.7,3.33,.02),Qc(s,e,.86,2.95,-1.5,.52),Ed(s,.68,-1.98,1.7,3.35,.075),s.bar([-.66,1.7,-1.98],[-.66,2.7,-1.98],.1,Y.black,{seg:12}),s.sym(()=>{s.box(.74,.05,1.5,e.body,[r,1.93,-.2],null,{b:.02}),s.box(.74,.05,.62,e.body,[r,1.79,.76],[.5,0,0],{b:.02}),s.box(.74,.05,.8,e.body,[r,1.78,-1.28],[-.4,0,0],{b:.02}),s.box(.05,.5,2,e.dark,[r-.36,1.7,-.2],null,{b:.02}),s.box(.5,.02,1.2,Y.black,[r,1.96,-.2]),Td(s,r+.1,1.62,1.08,1.2);for(let m=0;m<3;m++)s.box(.42,.035,.2,Y.iron,[r+.1,1+m*.28,-1.72+m*.06])}),s.box(1.3,.44,.1,e.body,[0,1.62,.34],[-.08,0,0],{b:.03}),s.box(.66,.18,.03,Y.black,[0,1.64,.4],[-.08,0,0]),{body:s,wheels:p,exhaust:[.68,3.42,-1.82],pivotY:.9,track:{path:l,x:r,bw:o}}}var Wb={verdant:fm,bluebell:Hb,goliath:Vb,rustler:Gb},Zc=new $e,zr={},Kc=(i,t,e)=>i<t?t:i>e?e:i,si=i=>Number.isFinite(i)?i:0;function Ad(i){let t=new ks("tractor-"+i.id),e=Bb(i),n=(Wb[i.id]??fm)(t,i,e);t.build();let s=null,r=null;if(n.track){let{path:E,bw:T}=n.track,A=Math.round(E.len/.17),R=new ks("lug"),C=R.bone("b");for(let L of[1,-1])C.box(T*.52,.055,.062,Y.tread,[L*T*.235,.03,L>0?0:.03],[0,L*.32,0],{b:.012});C.box(.07,.09,.07,Y.tread,[0,-.07,0],null,{b:.015}),R.build();let P=R.meshes[0].geometry;P.deleteAttribute("skinIndex"),P.deleteAttribute("skinWeight"),r=Wc(t.lamps),s=new pn(P,r,A*2),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.instanceMatrix.setUsage(Ni),t.group.add(s),t.tris+=P.index.count/3*A*2,n.lugN=A,R.material.dispose()}let o=n.body.obj.position.clone(),a=n.bodyR?.obj.position.clone(),l=n.wheels.map((E,T)=>T*.7),c=[0,0],h=Math.max(...n.wheels.map(E=>Math.abs(E.x))),f=NaN,d=0,u=0,p=0,x=0,m=0,g=0,_=0,M=0,y=new H(...n.exhaust);function S(){let{path:E,x:T}=n.track,A=n.lugN,R=E.len/A;for(let C=0;C<2;C++)for(let P=0;P<A;P++){E.at_(P*R+c[C],zr);let L=.035;Zc.position.set(C?-T:T,zr.y+Math.cos(zr.a)*L,zr.z+Math.sin(zr.a)*L),Zc.rotation.set(zr.a,0,0),Zc.updateMatrix(),s.setMatrixAt(C*A+P,Zc.matrix)}s.instanceMatrix.needsUpdate=!0}let b={group:t.group,rig:t,drawCalls:t.meshes.length+(s?1:0),tris:t.tris,exhaustPoint(E){return t.group.updateWorldMatrix(!0,!1),t.toGroup(n.body.obj,v.copy(y).sub(w),E),E.applyMatrix4(t.group.matrixWorld)},update(E,T){let A=si(E.x),R=si(E.z),C=si(E.yaw),P=si(E.v),L=si(E.rpm),N=si(E.load);p+=T;let I=0,D=0;f===f&&(I=-(Math.sin(C)*(A-f)+Math.cos(C)*(R-d)),D=Math.atan2(Math.sin(C-u),Math.cos(C-u)),Math.hypot(A-f,R-d)>15&&(I=D=0)),f=A,d=R,u=C;let k=1/(1-Kc(si(E.slip),0,.5)*.8),z=si(E.steer),G=si(E.artic);for(let ht=0;ht<n.wheels.length;ht++){let _t=n.wheels[ht],vt=I+D*_t.x;_t.k&&(vt/=Math.max(.6,Math.cos(z))),l[ht]=(l[ht]-vt*k/_t.R)%(Fe*2),_t.o.rotation.x=l[ht]}if(s&&(c[0]-=(I+D*n.track.x)*k,c[1]-=(I-D*n.track.x)*k,S()),Math.abs(z)>1e-4){let ht=i.wheelbase/Math.tan(z);for(let _t of n.wheels)_t.k&&(_t.k.rotation.y=-Math.atan(i.wheelbase/(ht-_t.x)))}else for(let ht of n.wheels)ht.k&&(ht.k.rotation.y=0);n.front&&(n.front.obj.rotation.y=-G,t.updateRams());let X=.25+L*.75,q=1+N*.8,B=-.012*N,Z=Math.min(T,.033);_+=((B-g)*160-_*14)*Z,g+=_*Z;let tt=Math.sin(p*71.3)*.0011*q*X,et=Math.sin(p*83.1+1)*.0016*q*X+g,nt=Math.sin(p*59.7+2)*.0013*q*X,mt=Kc(si(E.pitch),-.2,.2),Et=-Kc(si(E.roll),-.2,.2);if(n.body.obj.position.set(o.x+tt,o.y+et,o.z),n.body.obj.rotation.set(mt,0,Et+nt),n.bodyR&&(n.bodyR.obj.position.set(a.x,a.y+et*.6,a.z),n.bodyR.obj.rotation.set(mt*.5,0,Et*.8+nt*.5)),T>0){let ht=(P-m)/Math.max(T,.001);m=P;let _t=E.brake>.05||Math.abs(P)>.3&&ht*Math.sign(P)<-2.2?1:0;x+=(_t-x)*Math.min(1,T*14),M+=(Kc(N*2,0,1)-M)*Math.min(1,T*3)}let rt=p*1.5%1;t.lamps.set(.12+x*2.6,.25+M*.9,.25+2.4*Math.max(0,1-Math.abs(rt-.2)*9)+1.6*Math.max(0,1-Math.abs(rt-.42)*10),.7)},dispose(){s&&(s.geometry.dispose(),r.dispose(),s.dispose()),t.dispose()}},v=new H,w=new H;{let E=n.body.obj;for(;E!==t.group;)w.add(E.position),E=E.parent}return b.update({rpm:.2},0),f=NaN,b}var Pn=Math.PI,mm={verdant:{low:[.4,.62,.44],top:[0,1.26,.5],arm:[.32,1.42,.76]},bluebell:{low:[.35,.6,.34],top:[0,1.16,.4],arm:[.28,1.32,.66]},goliath:{low:[.49,.64,.74],top:[0,1.34,.8],arm:[.39,1.5,1.06]},rustler:{low:[.44,.62,.62],top:[0,1.3,.68],arm:[.35,1.46,.94]}},ih=i=>({body:zs(i.color,.34,0,.2),dark:de(i.dark,.42,.05,.5),hi:zs(i.color,.28,0,.12)}),Id=(i,t)=>{let e=i.pre;i.pre=e.clone().multiply(new Yt().makeScale(-1,1,1)),t(),i.pre=e},cs=i=>(i.pre=new Yt,i),Rd=new Map;function Xb(i,t=.27,e=.05,n=.026){let s=`${i.toFixed(3)},${t},${e},${n}`;if(Rd.has(s))return Rd.get(s);let r=(l,c)=>[0,-c*i,l*t/.27],o=Os([r(-.05,0),r(.05,.03),r(.2,.13),r(.28,.32),r(.255,.54),r(.13,.76),r(0,.92),r(-.07,1)],11),a=ls(o,ra(n,e),{up:[1,0,0],crease:.8});return Rd.set(s,a),a}function qb(i,t,e,n,s,r,o={}){i.add(Xb(s,o.back,o.w),Y.tine,[t,e,n]),i.box(.1,.13,.13,r.dark,[t,e+.03,n],null,{b:.018}),i.add(os(o.share??.1,.022,.2,{b:.006}),Y.worn,[t,e-s+.035,n-.055*((o.back??.27)/.27)],[.62,0,0]),o.spring&&i.add(we([[-.035,.045],[-.03,.062],[.03,.062],[.035,.045]],10,{closed:!0}),Y.iron,[t,e-.01,n+.09])}function gm(i,t,e,n,s,r,o,{t:a=.125,rungs:l=5}={}){let c=(e+n)/2,h=Math.abs(n-e),f=(r+o)/2;i.box(h,a,a,t.body,[c,s,r],null,{b:.018}),i.box(h,a,a,t.body,[c,s,o],null,{b:.018}),i.box(h,a*.62,a*.62,t.dark,[c,s-.02,f],null,{b:.012});for(let d=0;d<=l;d++){let u=x=>e+(n-e)*(.03+.94*x/l),p=u(d);i.box(.09,a*.72,o-r,t.body,[p,s,f],null,{b:.014}),d<l&&i.bar([d%2?p:u(d+1),s+.005,r+.04],[d%2?u(d+1):p,s+.005,o-.04],[.07,.07],t.hi)}}function Pd(i,t,e,n,s,{w:r=.46,low:o=.62,top:a=1.24,back:l=n+.55}={}){i.sym(()=>{i.add(ii([[e-.07,o-.1],[e+.09,o-.1],[e+.24,a-.05],[e+.2,a+.07],[e+.06,a+.07],[e-.05,o+.16]],.05),t.body,[r-.06,0,0]),i.cyl(.03,.2,Y.steel,[r,o,e],null,10),i.bar([r-.06,o+.04,e+.05],[r-.02,s,n],[.09,.12],t.body),i.bar([r-.1,a-.02,e+.14],[r-.02,s+.05,l],[.07,.09],t.body)}),i.box(r*2-.06,.1,.1,t.body,[0,a,e+.13],null,{b:.02}),i.box(r*2-.06,.1,.1,t.dark,[0,o+.02,e+.06],null,{b:.02}),i.box(.16,.16,.14,t.dark,[0,a+.02,e+.05],null,{b:.03}),i.cyl(.028,.2,Y.steel,[0,a+.03,e+.02],null,10)}var Hs=(i,t,e,n,s,r)=>{for(let o of s){for(let a of r?[0]:[-.06,.06])i.box(.24,.2,.05,t.dark,[e+(r?.07:-.07),n-.045,o+a],null,{b:.02});r||i.cyl(.042,.24,Y.steel,[e,n,o],[0,Pn/2,0],10)}},sh=(i,t,e,n)=>{i.box(.22,.1,.05,Y.black,[t,e,n],null,{b:.015}),i.box(.09,.07,.02,Y.red,[t+.05,e,n+.028],null,{b:.006}),i.box(.08,.07,.02,Y.amberRef,[t-.055,e,n+.028],null,{b:.006})},_m=(i,t,e,n)=>{i.box(.26,.26,.02,Y.white,[t,e,n],null,{b:.005});for(let s=-1;s<=1;s++)i.box(.055,s?.14:.3,.012,Y.redRef,[t+s*.075,e-s*.075,n+.01],[0,0,.785],{b:.003})},ym=(i,t,e,n)=>{i.box(.24,.12,.14,Y.hydr,[t,e,n],null,{b:.02});for(let s=0;s<4;s++)i.cyl(.018,.05,Y.steel,[t-.08+s*.053,e+.08,n],[0,0,Pn/2],6)};function xm(i,t,e,n){let s=ih(t),r=Object.fromEntries(t.sections.map(R=>[R.id,R])),o=-t.hitchToWork,a=n?.86:.8,l=a+.17,c=n?.17:.15,h=n?-.62:-.46,f=n?.66:.5,d=(h+f)/2,u=[h,d,f],p=a-.05+.1,x=[],m=[],g=t.furrow.spacing/2,_=Math.floor(t.width/g/2)*2,M=-(_-1)/2*g,y=(R,C,P)=>{for(let L=0;L<_;L++){let N=M+L*g;N<C||N>=P||qb(R,N,a-.05,u[[0,2,1,2][L%4]],p,s,{back:n?.3:.27,w:n?.06:.05,spring:L%2===0,share:n?.13:.1})}},S=de("#6f6c6a",.42,.85,.5),b=(R,C,P)=>{let L=P-C-.16,N=.21,I=(C+P)/2,D=cs(i.bone("roller",R,[I,.19,1.2],!0));for(let k of[-.5,-.17,.17,.5])D.add(we([[-.012,.03],[-.012,N],[.012,N],[.012,.03]],18,{closed:!0}),s.dark,[k*L,0,0]);for(let k=0;k<10;k++){let z=[];for(let G=0;G<=6;G++){let X=k/10*Pn*2+G/6*1.1;z.push([(G/6-.5)*L,Math.cos(X)*N,Math.sin(X)*N])}D.add(ls(z,ra(.03,.03)),S)}D.cyl(.03,L+.1,Y.iron,[0,0,0],null,8),x.push({o:D.obj,R:N,x:I});for(let k of[-1,1])R.bar([I+k*(L/2+.05),.19,1.2],[I+k*(L/2+.05),a,f],[.03,.09],s.body);R.bar([C+.1,.5,1.02],[P-.1,.5,1.02],[.07,.07],s.body)},v=(R,C,P,L=.31)=>{let N=cs(i.bone("gauge",R,[C,L,P],!0)),I=P>0?P-.22:P+.22;Yc(N,L,.2,s.body),x.push({o:N.obj,R:L,x:C});for(let D of[-1,1])R.bar([C+D*.15,L,P],[C+D*.15,a-.02,I],[.03,.09],s.dark);R.bar([C-.17,a-.02,I],[C+.17,a-.02,I],[.09,.09],s.dark),R.bar([C,a-.02,I],[C,a-.02,P>0?f:h],[.09,.09],s.dark)},w=r.C.a,E=r.C.b;gm(e,s,w+.14,E-.14,a,h,f,{t:c,rungs:8}),y(e,w,E),Pd(e,s,o,h,a,{w:.46,top:n?1.34:1.24,back:f}),e.sym(()=>{Hs(e,s,E,l,[h,f],!1),e.bar([E-.14,a,h],[E-.14,a,f],[.1,c],s.body)}),n&&(b(e,w,-.02),b(e,.02,E),e.sym(()=>e.bar([1.3,a+.04,h],[.36,1.34,o+.14],[.08,.08],s.body))),e.within([0,a+.02,f+.02],[.5,0,0],()=>{let R=n?1.1:.92;e.sym(()=>{e.bar([.36,0,0],[.36,0,R],[.085,.085],s.hi),sh(e,.24,.09,R+.03)}),e.bar([-.4,0,R],[.4,0,R],[.085,.085],s.hi)}),ym(e,0,a+.13,d);for(let R of[1,-1])v(e,R*2.55,n?-1.12:-.98);e.sym(()=>e.hose([[.1,a+.2,.02],[.6,a+.26,.06],[1.3,a+.12,.12],[1.7,a+.13,.1]],.016));for(let R of[1,-1])e.hose([[R*.04,a+.15,0],[R*.07,a+.17,-.36],[R*.08,1.36,o+.1],[.06+R*.05,1.2,o-.35]],.018,Y.hose,12);let T=n?{R:1.85/2.79,L:1.85/2.79,R2:1,L2:1}:{R:2.7/2.79,L:3.07/2.79},A={};for(let R of n?["R","R2","L","L2"]:["R","L"]){let C=r[R],P=C.hinge>0?1:-1,L=C.parent?A[C.parent]:e,N=A[R]=i.bone(R,L,[C.hinge,l,0],!0),I=Math.min(Math.abs(C.a),Math.abs(C.b)),D=Math.max(Math.abs(C.a),Math.abs(C.b)),k=R.length===1,z=k?c:c*.9,G=n&&k?D-.14:D-.06,X=()=>{gm(N,s,I+.14,G,a,h,f,{t:z,rungs:k?5:4});for(let et of[I+.14,G-.02])N.bar([et,a,h],[et,a,f],[.1,z],s.body);Hs(N,s,I,l,[h,f],!0),N.add(ii([[-.1,a],[.1,a],[.06,l+.1],[-.06,l+.1]],.14),s.dark,[I+.42,0,d]),n&&k&&Hs(N,s,D,l,[h,f],!1),(!n||!k)&&(N.box(.03,.12,.12,Y.amberRef,[D-.03,a,f-.2]),_m(N,D-.24,a+.17,f+.09),N.box(.03,.4,.04,s.dark,[D-.24,a+.1,f+.06])),N.hose([[I-.12,a+.12,f-.14],[I+.05,l+.1,f-.14],[I+.35,a+.1,f-.14],[I+1.6,a+.08,f-.14]],.014)};P<0?Id(N,X):X();let q=P>0?I:-D,B=P>0?D:-I;y(N,q,B),n&&b(N,q,B),(!n||!k)&&v(N,P*(D-.95),n?-1.1:-.96,.29);let Z=P*(I-(k?1.75:1.6)),tt=C.parent?r[C.parent].hinge:0;L.box(.14,.14,.16,s.dark,[Z,a+.08,d],null,{b:.03}),i.ram(L,[Z-tt,a+.1-(C.parent?l:0),d],N,[P*.42,.07,d],k?1.3:1.15,k?.062:.052),m.push({id:R,o:N.obj,k:T[R]*P})}return{wings:m,spins:x,lift:n?.95:.9,tilt:.055,low:[.46,.62,0],top:[0,n?1.37:1.27,.02]}}function $b(i,t,e){let n=ih(t),s=.74,r=t.furrow.spacing,o=[],a=[],l=.31,c=l-.09,h=-.78,f=.8,d=.22,u=[-.98,.34,1],p=we([[-.052,0],[-.05,.08],[-.02,.2],[.05,l],[.056,l-.012],[-.006,.19],[-.034,.075],[-.036,0]],20,{crease:.5}),x=we([[-.1,0],[-.1,.05],[-.06,.036],[.06,.036],[.1,.05],[.1,0]],9),m=ls(Os([[0,0,0],[0,.03,.16],[0,-.16,.2],[0,-.34,.1],[0,-.44,0]],8),ra(.026,.06),{up:[1,0,0]}),g=(v,w,E,T,A)=>{let R=(w+E)/2,C=E-w,P=Math.round(C/r),L=I=>(I-(P-1)/2)*(C/P),N=cs(i.bone("gang",v,[R,c,T],!0));N.obj.rotation.order="YXZ",N.obj.rotation.y=A*d;for(let I=0;I<P;I++)N.add(p,I%2?Y.worn:Y.steel,[L(I),0,0],null,[A,1,1]),I<P-1&&N.add(x,Y.iron,[L(I)+C/P/2,0,0]),N.box(.012,.05,.12,Y.iron,[L(I)-A*.04,.09,0],[I,0,0],{b:.003});N.cyl(.024,C*.98,Y.iron,[0,0,0],null,6);for(let I of[-1,1])N.cyl(.05,.05,Y.steel,[I*C*.485,0,0],null,6);o.push({o:N.obj,R:l,x:R}),v.within([R,0,T],[0,A*d,0],()=>{v.box(C*.98,.13,.13,n.body,[0,s-.06,0],null,{b:.018});for(let I of[-.36,.36])v.add(m,n.dark,[I*C,s-.09,0]),v.box(.09,.09,.11,Y.iron,[I*C,c,0],null,{b:.02});for(let I=0;I<P;I++)v.bar([L(I)+A*.09,s-.1,.09],[L(I)+A*.03,l+.02,.17],[.045,.012],n.dark)})},_=(v,w,E)=>{let T=(w+E)/2,A=E-w,R=Math.max(2,Math.round(A/.95));for(let C of[-.98,-.3,.34,1])v.box(A,.11,.11,n.body,[T,s+.06,C],null,{b:.016});for(let C=0;C<=R;C++)v.box(.1,.1,2.05,n.body,[w+A*(.03+.94*C/R),s+.04,.01],null,{b:.016})};_(e,-2.08,2.08),g(e,-2.12,-.04,h,1),g(e,.04,2.12,h,-1),g(e,-2.12,-.04,f,-1),g(e,.04,2.12,f,1);let M=s+.2;e.sym(()=>{Hs(e,n,2.2,M,u,!1),e.bar([1,s+.1,-.98],[.42,1.5,-.62],[.09,.09],n.body),e.bar([.42,1.5,-.62],[1,s+.1,.34],[.07,.07],n.body),sh(e,1.5,s+.16,1.07)}),e.box(.96,.12,.12,n.dark,[0,1.5,-.62],null,{b:.02}),ym(e,0,1.63,-.62);for(let v of["R","L"]){let w=t.sections.find(P=>P.id===v),E=w.hinge>0?1:-1,T=i.bone(v,e,[w.hinge,M,0],!0),A=E>0?2.24:-4.98,R=E>0?4.98:-2.24,C=()=>{_(T,2.34,4.94),Hs(T,n,2.2,M,u,!0),T.add(ii([[-.1,s],[.1,s],[.05,M+.26],[-.05,M+.26]],.14),n.dark,[2.85,0,-.62]),T.box(.03,.1,.14,Y.amberRef,[4.96,s+.05,.6]),_m(T,4.7,s+.22,1.08),T.box(.03,.3,.04,n.dark,[4.7,s+.16,1.05])};E<0?Id(T,C):C(),g(T,A,R,h,-E),g(T,A,R,f,E),i.ram(e,[E*.52,1.46,-.62],T,[E*.65,.2,-.62],1.5,.055),a.push({id:v,o:T.obj,k:E})}let y=cs(i.bone("axle",e,[0,s,-.52],!0));y.cyl(.07,2.6,Y.chassis,[0,0,0],null,12),y.sym(()=>{for(let v of[.62,1.12])y.bar([v,0,0],[v,0,.8],[.09,.13],n.dark);y.cyl(.04,.6,Y.iron,[.87,0,.8],null,8)});for(let v of[1,-1]){let w=i.bone("tw",y,[v*.87,0,.8]);Yc(w,.38,.32,n.hi),o.push({o:w.obj,R:.38,x:v*.87,road:!0})}let S=Math.hypot(t.hitchToWork-.98,.26),b=cs(i.bone("drawbar",e,[0,s,-.98],!0));b.sym(()=>{b.bar([.95,0,0],[.09,0,-S+.42],[.13,.16],n.body),b.cyl(.05,.24,Y.steel,[.95,0,0],null,10)}),b.box(1.05,.1,.1,n.body,[0,0,-S*.38],null,{b:.02}),b.box(.22,.17,.5,n.dark,[0,0,-S+.3],null,{b:.03}),b.add(we([[-.03,.04],[-.03,.09],[.03,.09],[.03,.04]],14,{closed:!0}),Y.iron,[0,0,-S],[0,0,Pn/2]),b.bar([.2,-.36,-S+.75],[.2,.34,-S+.75],.04,Y.iron),b.box(.18,.02,.18,Y.iron,[.2,-.36,-S+.75]),b.box(.3,.2,.36,Y.plastic,[0,.17,-S+1],null,{b:.04});for(let v of[1,-1])b.hose([[v*.05,.1,-S+1],[v*.05,.42,-S+.5],[v*.05,.55,-S],[.1+v*.05,.6,-S-.45]],.018);return{wings:a,spins:o,lift:.4,tilt:0,trailed:!0,axle:y.obj,axleY:s,axleL:.8,wheelR:.38,drawbar:b.obj,dbAt:[0,s,-.98],pin:.48}}function Yb(){let e=(a,l,c)=>[.05+.5*Math.pow(a,1.25)+l*(-.13+.46*a*a)+.1*l*l*a-c*.8,.02+l*(.62-.1*a)+.16*a*a*(1-l)-c*.15,-.02+1.02*a-l*.03*(1-a)+.1*l*a+c*.4],n=[],s=[],r=(a,l,c)=>a*13*8+l*8+c;for(let a of[0,1])for(let l=0;l<=12;l++)for(let c=0;c<=7;c++)n.push(...e(l/12,c/7,a*.022));let o=(a,l,c,h)=>s.push(a,l,c,a,c,h);for(let a=0;a<12;a++)for(let l=0;l<7;l++)o(r(0,a,l),r(0,a,l+1),r(0,a+1,l+1),r(0,a+1,l)),o(r(1,a,l),r(1,a+1,l),r(1,a+1,l+1),r(1,a,l+1));for(let a=0;a<12;a++)o(r(0,a,0),r(0,a+1,0),r(1,a+1,0),r(1,a,0)),o(r(0,a,7),r(1,a,7),r(1,a+1,7),r(0,a+1,7));for(let a=0;a<7;a++)o(r(0,0,a),r(1,0,a),r(1,0,a+1),r(0,0,a+1)),o(r(0,12,a),r(0,12,a+1),r(1,12,a+1),r(1,12,a));return sa(n,s,.7)}function Zb(i,t,e){let n=ih(t),s=-t.hitchToWork,r=1,o=.2,a=[],l=Yb();Pd(e,n,s,s+.5,r,{w:.42,top:1.3,back:s+.6}),e.box(.56,.5,.34,n.dark,[0,r,s+.52],null,{b:.06}),e.cyl(.17,.36,Y.iron,[0,r,s+.78],[0,Pn/2,0],18);let c=cs(i.bone("roll",e,[0,r,0],!0));c.bar([0,0,s+.86],[0,0,.5],[.2,.2],n.body),c.cyl(.2,.1,n.dark,[0,0,s+.96],[0,Pn/2,0],18);let h=_=>[1.6-.8*_,-1.42+.74*_],[f,d]=h(-.45),[u,p]=h(4.5);c.bar([f,0,d],[u,0,p],[.2,.2],n.body),c.bar([.02,0,s+1],[1.55,0,-1.36],[.11,.14],n.hi),c.bar([0,0,-.75],[-.75,0,.72],[.09,.12],n.hi);let x=()=>{for(let _=0;_<5;_++){let[M,y]=h(_),S=-r-o,b=r+o;c.within([M-.36,S,y-.42],null,()=>{c.add(l,Y.worn),c.box(.07,.09,.42,Y.iron,[.06,.035,-.02],[.12,.12,0],{b:.02}),c.box(.035,.14,.78,Y.steel,[-.02,.1,.46],null,{b:.01}),c.add(ls(Os([[.02,.26,.2],[.02,.6,.16],[.08,.92,.2],[.2,b-.12,.34],[.36,b-.02,.42]],8),ra(.09,.2,.02),{up:[1,0,0]}),n.body),c.bar([.03,.44,.26],[.33,.42,.62],[.04,.05],n.dark),c.box(.26,.3,.26,n.dark,[.36,b-.01,.42],[0,-.82,0],{b:.03})}),c.within([M-.2,S+.36,y-.86],null,()=>c.add(l,Y.steel,[0,0,0],null,[.42,.42,.42])),c.bar([M-.17,S+.55,y-.72],[M+.02,-.08,y-.1],[.05,.08],n.dark)}};x(),c.mirrorY(x);let m=i.bone("pend",c,[u+.1,0,p-.05]);m.box(.14,.2,.2,n.dark,[0,0,0],null,{b:.03}),m.bar([0,0,0],[0,-r+.36,.42],[.08,.12],n.dark);let g=i.bone("dw",m,[.18,-r+.36,.42]);Yc(g,.36,.24,n.hi),a.push({o:g.obj,R:.36,x:0}),sh(c,u,0,p+.14);for(let _ of[1,-1])i.ram(e,[_*.3,r+.42,s+.66],c,[-_*.13,.02,s+1.04],.36,.045),e.box(.1,.24,.1,n.dark,[_*.3,r+.34,s+.58],null,{b:.02}),e.hose([[_*.1,r+.4,s+.6],[_*.09,1.52,s+.2],[.08+_*.06,1.25,s-.4]],.018);return{wings:[],spins:a,lift:.9,tilt:.03,low:[.42,.62,0],top:[0,1.33,.02],roll:c.obj,pend:m.obj,flipLift:.62}}function Kb(i,t,e){let n=ih(t),s=-t.hitchToWork,r=[],o=[],a=[],l=.42,c=.25,h=.72,f=l+.3,d=(p,x,m)=>{let g=m-x-.06,_=cs(i.bone("packer",p,[(x+m)/2,c-.02,h],!0)),M=Math.round(g/.115);_.cyl(c*.78,g,Y.iron,[0,0,0],null,22);let y=we([[-.028,c*.77],[-.01,c],[.01,c],[.028,c*.77]],26),S=os(.05,.035,.05,{b:.008});for(let b=0;b<M;b++){let v=(b-(M-1)/2)*g/M;_.add(y,Y.steel,[v,0,0]);for(let w=0;w<8;w++){let E=(w/8+b%4/32)*Pn*2;_.add(S,Y.worn,[v,Math.cos(E)*c,Math.sin(E)*c],[E,0,0])}}r.push({o:_.obj,R:c,x:(x+m)/2})},u=(p,x,m)=>{let g=(x+m)/2,_=m-x,M=b=>[[b,l-.08,-.3],[b,l+.02,-.33],[b,l+.13,-.2],[b,l+.13,.2],[b,l+.02,.33],[b,l-.08,.3]];p.add(Ve([M(x+.02),M(m-.02)],{crease:.3}),n.body),p.box(_-.06,.12,.14,n.dark,[g,l+.24,.02],null,{b:.02});for(let b=0;b<=3;b++)p.box(.05,.14,.42,n.dark,[x+.08+(_-.16)*b/3,l+.17,0],null,{b:.012});let y=Math.round(_/.25);for(let b=0;b<y;b++)p.cyl(.05,.03,Y.iron,[x+.125+b*.25,l+.14,b%2?.1:-.1],[0,0,Pn/2],8);for(let b of[x+.03,m-.03])p.add(ii([[-.42,.03],[.42,.03],[.5,l],[.25,l+.1],[-.3,l+.1],[-.46,l-.12]],.022),n.dark,[b,0,0]),p.add(ii([[.1,l+.02],[h-.02,c+.1],[h+.07,c-.02],[h+.02,c-.1],[.1,l-.12]],.035),n.body,[b,0,0]);p.box(_-.1,.07,.07,n.body,[g,l+.1,h+.3],null,{b:.012});for(let b of[x+.2,m-.2])p.bar([b,l+.1,h+.3],[b,l+.16,.22],[.05,.07],n.body);p.box(_-.1,.16,.025,n.dark,[g,.16,.42],[.12,0,0]);let S=Math.round(_/.12);for(let b=0;b<S;b++)p.box(.055,.17,.016,n.dark,[x+.08+b*(_-.16)/(S-1),l-.03,h+.27],[-.35,0,0],{b:.004});for(let b=0;b<y;b++){let v=cs(i.bone("rotor",p,[x+_*(b+.5)/y,l-.1,0],!0));v.box(.2,.05,.07,Y.iron,[0,0,0],null,{b:.012});for(let w of[-1,1])v.box(.07,.38,.018,Y.worn,[w*.085,-.2,0],null,{b:.005});o.push({o:v.obj,d:b%2?1:-1})}};u(e,-1.5,1.5),d(e,-1.5,1.5),Pd(e,n,s,-.12,f,{w:.44,top:1.2,back:.2}),e.box(.42,.36,.4,Y.chassis,[0,l+.42,-.1],null,{b:.07}),e.cyl(.2,.06,Y.iron,[0,l+.42,-.32],[0,Pn/2,0],16),e.bar([-1.3,l+.42,-.02],[1.3,l+.42,-.02],.055,Y.black,{seg:12}),e.box(.9,.02,.3,n.hi,[0,l+.34,.34],[.2,0,0]),e.sym(()=>{e.box(.2,.24,.26,n.dark,[1.28,l+.38,0],null,{b:.04}),Hs(e,n,1.5,f,[-.2,.2],!1),e.box(.12,.24,.5,n.body,[1.38,l+.17,0],null,{b:.03}),sh(e,1.12,l+.2,h+.36),e.bar([.36,1.2,s+.16],[1.2,l+.3,.02],[.06,.08],n.body)});for(let p of["R","L"]){let x=t.sections.find(S=>S.id===p),m=x.hinge>0?1:-1,g=i.bone(p,e,[x.hinge,f,0],!0),_=m>0?1.5:-3,M=m>0?3:-1.5;u(g,_,M),d(g,_,M);let y=()=>{Hs(g,n,1.5,f,[-.2,.2],!0),g.box(.2,.22,.26,n.dark,[1.78,l+.32,0],null,{b:.04}),g.box(.025,.1,.1,Y.amberRef,[2.99,l+.05,.2])};m<0?Id(g,y):y(),i.ram(e,[m*.62,l+.56,.17],g,[m*.42,.14,.17],.72,.045),e.box(.1,.34,.1,n.dark,[m*.62,l+.4,.17],null,{b:.02}),a.push({id:p,o:g.obj,k:m})}return{wings:a,spins:r,rotors:o,lift:.8,tilt:.05,low:[.44,.62,0],top:[0,1.23,.02],pto:[0,l+.42,-.36]}}var vm={talon16:(i,t,e)=>xm(i,t,e,!1),leviathan24:(i,t,e)=>xm(i,t,e,!0),ripsaw10:$b,heritage5:Zb,featherbed6:Kb},Jb={cultivator:"talon16",disc:"ripsaw10",plow:"heritage5",tiller:"featherbed6"},Cd=()=>new H,nh=(i,t,e)=>i<t?t:i>e?e:i,Xn=(i,t=0)=>Number.isFinite(i)?i:t;function Ld(i,t){let e=new ks("implement-"+i.id),n=e.bone("frame"),s=(vm[i.id]??vm[Jb[i.kind]])(e,i,n),r=mm[t?.id]??mm.verdant,o=t?.rearAxleToHitch??1.25,a=s.trailed?null:{r:e.link("low",[.06,.1],Y.iron,.05),l:e.link("low",[.06,.1],Y.iron,.05),t:e.link("top",.032,Y.steel,.045),tb:e.link("topb",.048,Y.redRef,0),rr:e.link("rod",.024,Y.steel,.03),rl:e.link("rod",.024,Y.steel,.03)},l=s.pto?e.link("pto",.06,Y.black,0):null;e.build();let c=Cd(),h=Cd(),f=Cd(),d={x:0,z:0,c:1,s:0},u=new H(0,0,-1),p=e.lamps,x=s.spins.map((L,N)=>N*.9);p.set(.12,0,0,0);let m=r.top,g=[0,r.top[1]-.46,r.top[2]+.1],_=NaN,M=0,y=0,S=0,b=NaN,v=0,w=0,E=0,T=0,A=(L,N,I)=>{let D=L[0]*N,k=L[2];return I.set(d.x+D*d.c+k*d.s,L[1],d.z-D*d.s+k*d.c)},R=(L,N,I)=>e.toGroup(n.obj,I.set(L[0]*N,L[1],-i.hitchToWork+L[2]),I),C={group:e.group,rig:e,drawCalls:e.meshes.length,tris:e.tris,update(L,N,I){S+=I;let D=Math.min(I,.033),k=Xn(L.x),z=Xn(L.z),G=Xn(L.yaw),X=Xn(N?.v),q=nh(Xn(L.lower),0,1),B=1-q,Z=0,tt=0;_===_&&(Z=-(Math.sin(G)*(k-_)+Math.cos(G)*(z-M)),tt=Math.atan2(Math.sin(G-y),Math.cos(G-y)),Math.hypot(k-_,z-M)>15&&(Z=tt=0)),_=k,M=z,y=G;let et=Xn(N?.x)-k,nt=Xn(N?.z)-z,mt=Math.cos(G),Et=Math.sin(G),rt=Xn(N?.yaw)-G,ht=-(i.hitchToWork+o);d.x=et*mt-nt*Et,d.z=et*Et+nt*mt,d.c=Math.cos(rt),d.s=Math.sin(rt),(!N||Math.hypot(d.x,d.z)>i.hitchToWork+o+1)&&(d.x=0,d.z=ht,d.c=1,d.s=0);let _t=0;if(s.roll){let wt=nh(Xn(L.flip,1),0,1),j=Pn*P(L.side===-1?-1:1,wt);_t=Math.sin(Math.abs(Math.sin(j))*Pn/2)*s.flipLift,s.roll.rotation.z=j,s.pend.rotation.z=-j}let vt=B*(.65+.35*B*(3-2*B))*s.lift+_t;b!==b||I===0?(b=vt,v=0):(v+=((vt-b)*900-v*34)*D,b+=v*D);let Wt=L.working?Math.min(1,Math.abs(X)/8):0;n.obj.position.y=Math.max(-.05,b)+(Math.sin(S*47)+Math.sin(S*29.3))*.004*Wt,n.obj.rotation.set(-B*s.tilt+Math.sin(S*37)*.0016*Wt,0,Math.sin(S*23.7)*.0012*Wt);for(let wt of s.wings){let j=L.wings?.[wt.id];j&&(wt.o.rotation.z=wt.k*Xn(j.ref??j.angle)+Math.sign(wt.k)*(Xn(j.flex)+Math.sin(S*33+wt.k)*.0018*Wt))}let Bt=nh(1-B*2.2,0,1);for(let wt=0;wt<s.spins.length;wt++){let j=s.spins[wt];x[wt]=(x[wt]-(Z+tt*j.x)*(j.road?1:Bt)/j.R)%(Pn*2),j.o.rotation.x=x[wt]}if(s.rotors){T=(T+I*(3+15*q)*(.3+Xn(N?.rpm)*.9))%(Pn*2);for(let wt=0;wt<s.rotors.length;wt++)s.rotors[wt].o.rotation.y=T*s.rotors[wt].d+wt%2*Pn/2}if(s.trailed){let wt=n.obj.position.y;s.axle.rotation.x=Math.asin(nh((s.axleY+wt-s.wheelR)/s.axleL,-1,1)),c.set(d.x+o*d.s,s.pin,d.z+o*d.c),f.set(s.dbAt[0],s.dbAt[1]+wt,s.dbAt[2]),s.drawbar.quaternion.setFromUnitVectors(u,c.sub(f).normalize())}else{for(let wt=-1;wt<=1;wt+=2)A(r.low,wt,c),R(s.low,wt,h),e.placeLink(wt>0?a.r:a.l,c,h),f.lerpVectors(c,h,.6),A(r.arm,wt,c),e.placeLink(wt>0?a.rr:a.rl,c,f);A(m,1,c),R(s.top,1,h),e.placeLink(a.t,c,h),f.lerpVectors(c,h,.72),c.lerp(h,.24),e.placeLink(a.tb,c,f),l&&(A(g,1,c),e.toGroup(n.obj,h.set(s.pto[0],s.pto[1],s.pto[2]),h),e.placeLink(l,c,h))}if(e.updateRams(),I>0){let wt=(X-w)/Math.max(I,.001);w=X;let j=Math.abs(X)>.3&&wt*Math.sign(X)<-2.2?1:0;E+=(j-E)*Math.min(1,I*14),p.x=.12+E*2.4}},dispose(){e.dispose()}};function P(L,N){let I=N*N*(3-2*N);return L>0?1-I:I}return C.update({wings:Object.fromEntries(i.sections.filter(L=>L.hinge!=null).map(L=>[L.id,{angle:L.foldAngle,flex:0}])),lower:0,side:1,flip:1},null,0),_=NaN,C}var Vs=12,jb=0,Dd=1,bm=2,Qb=0,tM=1,Mm=`
attribute vec4 iA, iB, iC; uniform float uTime; varying vec3 vCol; varying float vA;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
`,eM=Mm+`
varying vec3 vN; varying float vGlow;
mat3 rot(vec3 a, float t){ float c = cos(t), s = sin(t), k = 1.0 - c; return mat3(c+a.x*a.x*k, a.y*a.x*k+a.z*s, a.z*a.x*k-a.y*s, a.x*a.y*k-a.z*s, c+a.y*a.y*k, a.z*a.y*k+a.x*s, a.x*a.z*k+a.y*s, a.y*a.z*k-a.x*s, c+a.z*a.z*k); }
void main(){
  float age = uTime - iA.w, life = iB.w; vA = 1.0; vGlow = 0.0; vCol = vec3(0.0); vN = vec3(0.0, 1.0, 0.0);
  if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float kind = iC.y, seed = iC.z, g = kind < 0.5 ? 9.8 : 2.3, drag = kind < 0.5 ? 0.7 : 1.7;
  float land = (iB.y + sqrt(max(0.0, iB.y * iB.y + 2.0 * g * iA.y))) / g, t = min(age, land), e = (1.0 - exp(-drag * t)) / drag;
  vec3 p = iA.xyz + vec3(iB.x * e, iB.y * t - 0.5 * g * t * t, iB.z * e);
  float sz = iC.x * smoothstep(0.0, 0.05, age) * (1.0 - smoothstep(life * 0.72, life, age));
  if (kind > 1.5) sz = max(sz, 0.0052 * smoothstep(0.0, 0.05, age) * (1.0 - smoothstep(life * 0.72, life, age)) * distance(cameraPosition, p)); // celebration flecks stay visible from the chase camera
  vec3 q = position; float spin = t * mix(6.0, 13.0, h1(seed));
  if (kind > 0.5) { q *= vec3(1.0, 0.12, 0.34); p.xz += 0.16 * vec2(sin(t * 5.0 + seed * 40.0), cos(t * 4.3 + seed * 23.0)) * min(1.0, t * 2.0); }
  else q *= vec3(1.0, 0.72 + 0.3 * h1(seed + 2.0), 0.85);
  mat3 R = rot(normalize(vec3(h1(seed + 1.0) - 0.5, h1(seed + 3.0) - 0.3, h1(seed + 5.0) - 0.5)), spin + seed * 20.0);
  vN = R * (kind > 0.5 ? vec3(0.0, sign(normal.y), 0.0) : normal);
  vec3 c0 = kind < 0.5 ? mix(vec3(0.038, 0.022, 0.014), vec3(0.135, 0.082, 0.050), iC.w) : kind < 1.5 ? mix(vec3(0.50, 0.29, 0.095), vec3(0.80, 0.58, 0.26), iC.w) : mix(vec3(0.92, 0.50, 0.06), vec3(1.0, 0.80, 0.30), iC.w);
  vGlow = kind > 1.5 ? 0.45 : 0.0; vCol = c0; p.y = max(p.y, 0.01) + sz * 0.3;
  gl_Position = projectionMatrix * viewMatrix * vec4(p + R * q * sz, 1.0);
}`,nM=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vCol, vN; varying float vA, vGlow;
void main(){ vec3 n = normalize(vN); float d = dot(n, uSun); vec3 L = uSunCol * (max(d, 0.0) * 0.8 + 0.2 * abs(d)) + mix(uGnd, uSky, n.y * 0.5 + 0.5);
  gl_FragColor = vec4(vCol * (L * 0.3183 + vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,iM=Mm+`
varying vec2 vUv; varying float vH, vSeed;
void main(){
  float age = uTime - iA.w, life = iB.w; vUv = position.xy; vSeed = iC.z; vA = 0.0; vCol = vec3(0.0); vH = 1.0;
  if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float u = age / life, smoke = iC.y, drag = mix(1.5, 1.1, smoke), e = (1.0 - exp(-drag * age)) / drag;
  vec3 p = iA.xyz + iB.xyz * e + vec3(0.35, mix(0.05, 0.5, smoke), 0.22) * age * age * 0.5;
  float sz = iC.x * mix(1.0 + 2.1 * sqrt(u), 1.0 + 5.0 * sqrt(u), smoke), a = iC.z * 6.28 + age * (iC.z - 0.5) * 1.4;
  vec2 r = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * sz; if (smoke < 0.5) r.y *= 0.62;
  vec4 mv = viewMatrix * vec4(p, 1.0); mv.xy += r; vH = smoke > 0.5 ? 1.0 : clamp((p.y + r.y) * 3.0, 0.0, 1.0);
  vA = iC.w * smoothstep(0.0, 0.12, u) * (1.0 - u) * (1.0 - u * 0.4);
  vCol = smoke > 0.5 ? vec3(0.055, 0.052, 0.050) : vec3(0.30, 0.205, 0.135);
  gl_Position = projectionMatrix * mv;
}`,sM=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying vec2 vUv; varying float vA, vH, vSeed;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float r = length(vUv) * 2.0; if (r > 1.0 || vA <= 0.0) discard; float n = n2(vUv * 5.0 + vSeed * 37.0) * 0.65 + n2(vUv * 11.0 - vSeed * 19.0) * 0.35;
  float a = vA * vH * smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
  gl_FragColor = vec4(vCol * (uSunCol * 0.62 + uSky) * 0.3183, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,rh=class{constructor(t,e,n,s){this.cap=e,this.data=new Float32Array(e*Vs),this.buf=new Fo(this.data,Vs,1),this.buf.setUsage(Ni);let r=this.geo=new Un;r.setAttribute("position",t.attributes.position),t.attributes.normal&&r.setAttribute("normal",t.attributes.normal),t.index&&r.setIndex(t.index),r.setAttribute("iA",new Sn(this.buf,4,0)),r.setAttribute("iB",new Sn(this.buf,4,4)),r.setAttribute("iC",new Sn(this.buf,4,8)),r.instanceCount=0,this.mesh=new xe(r,n),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=s,this.mesh.name="fx",this.head=0,this.high=0,this.from=0,this.pending=0,this.dieAt=-1,this.r0={start:0,count:0},this.r1={start:0,count:0},this.clear()}clear(){for(let t=0;t<this.cap;t++)this.data[t*Vs+3]=-1e6;this.head=this.high=this.from=this.pending=0,this.dieAt=-1,this.buf.updateRanges.length=0,this.buf.needsUpdate=!0,this.geo.instanceCount=0,this.mesh.visible=!1}add(t,e,n,s,r,o,a,l,c,h,f,d){let u=this.data,p=this.head*Vs;u[p]=t,u[p+1]=e,u[p+2]=n,u[p+3]=s,u[p+4]=r,u[p+5]=o,u[p+6]=a,u[p+7]=l,u[p+8]=c,u[p+9]=h,u[p+10]=f,u[p+11]=d,this.head=(this.head+1)%this.cap,this.pending<this.cap&&this.pending++,this.high<this.cap&&this.high++,s+l>this.dieAt&&(this.dieAt=s+l)}flush(t){if(this.pending){let e=this.buf.updateRanges;e.length=0;let n=this.from+this.pending;this.r0.start=this.from*Vs,this.r0.count=(Math.min(n,this.cap)-this.from)*Vs,e.push(this.r0),n>this.cap&&(this.r1.start=0,this.r1.count=(n-this.cap)*Vs,e.push(this.r1)),this.buf.needsUpdate=!0,this.from=this.head,this.pending=0,this.geo.instanceCount=this.high}this.mesh.visible=t<this.dieAt}dispose(){this.geo.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}};function Sm({scene:i,quality:t="high"}){let e=t!=="low",n=e?1:.4,s=Math.random,r={uTime:{value:0},uSun:{value:new H(.25,.93,-.27)},uSunCol:{value:new Ht(3,2.85,2.6)},uSky:{value:new Ht(.75,.85,1)},uGnd:{value:new Ht(.4,.3,.2)}},o=new Ao(.62,0);{let P=o.attributes.position;for(let L=0;L<P.count;L++){let N=P.getX(L),I=P.getY(L),D=P.getZ(L);P.setXYZ(L,N*(1+I*.25),I*(1-N*.3),D*(1+N*.35))}o.computeVertexNormals()}let a=new Ii(1,1),l=new rh(o,e?4096:1300,new Ye({uniforms:r,vertexShader:eM,fragmentShader:nM}),1),c=new rh(a,e?640:180,new Ye({uniforms:r,vertexShader:iM,fragmentShader:sM,transparent:!0,depthWrite:!1}),6);i.add(l.mesh,c.mesh);let h=0,f=1/60,d=NaN,u=0,p=0,x=-9,m=0,g=0,_=0,M=0,y=0,S=null,b=null,v=0,w=Array.from({length:4},()=>({t:0,dur:0,x:0,z:0,carry:0}));function E(){v++,i.traverse(P=>{P.isDirectionalLight&&(!S||P.intensity>S.intensity)&&(S=P),P.isHemisphereLight&&(b=P)})}let T=(P,L,N,I,D,k,z=1)=>{let G=s();l.add(P,L,N,h-s()*f,I,D,k,.4+s()*.5,(.028+.075*G*G*G)*z,jb,s(),s())},A=(P,L,N,I,D,k,z,G,X=1)=>l.add(P,L,N,h-s()*f,I,D,k,G,(.07+s()*.09)*X,z,s(),s()),R=(P,L,N,I,D,k,z,G,X)=>c.add(P,L,N,h-s()*f,I,D,k,z,G,Qb,s(),X),C={emitSoil(P,L,N,I,D,k,z=.6){let G=-Math.sin(N),X=-Math.cos(N),q=Math.cos(N),B=-Math.sin(N),Z=d===d&&h-x<.25,tt=Z?(P-d)*G+(L-u)*X:D*f,et=Z?Math.atan2(Math.sin(N-p),Math.cos(N-p)):0;Math.abs(tt)>8&&(tt=0,et=0),d=P,u=L,p=N,x=h;let nt=k?k.length:0,mt=Math.min(1.25,Math.abs(D)/9),Et=.25+.75*mt;if(!(tt<=0&&et===0))for(let rt=0;rt<(nt||1);rt++){let ht=nt?k[rt].a:-I/2,_t=nt?k[rt].b:I/2,vt=_t-ht,Wt=(ht+_t)/2,Bt=Math.max(0,tt+et*Wt)*vt;m+=Bt*15*n*Et,g+=Bt*1.15*n*Et,_+=Bt*2.6*n*z*Et;let wt=()=>{let Mt=ht+s()*vt;return s()*Math.max(.001,Math.abs(tt)+Math.abs(et)*I*.5)<=Math.max(0,tt+et*Mt)?Mt:ht+s()*vt},j=Math.min(m|0,160*n+20);for(m=m>j+1?0:m-j;j-- >0;){let Mt=wt(),It=s()*.7-.1,ft=s()*tt,Xt=(.7+s()*s()*2.6)*Et,Pt=(s()-.5)*1.7*Et,V=D*(.02+s()*.2);T(P+q*Mt-G*(It+ft),.04+s()*.08,L+B*Mt-X*(It+ft),G*V+q*Pt,Xt,X*V+B*Pt)}for(j=Math.min(g|0,14),g=g>j+1?0:g-j;j-- >0;){let Mt=wt(),It=.3+s()*.8+s()*tt,ft=D*.1;R(P+q*Mt-G*It,.12+s()*.12,L+B*Mt-X*It,G*ft+(s()-.5)*.6,.12+s()*.3*Et,X*ft+(s()-.5)*.6,.8+s()*.9,.6+s()*.7,(.08+s()*.12)*Et)}for(j=Math.min(_|0,60),_=_>j+1?0:_-j;j-- >0;){let Mt=wt(),It=-.5+s()*.5,ft=D*(.1+s()*.25);A(P+q*Mt-G*It,.25+s()*.4,L+B*Mt-X*It,G*ft+(s()-.5)*1.6,.8+s()*2*Et,X*ft+(s()-.5)*1.6,Dd,.5+s()*.6,.85)}}},emitExhaust(P,L,N,I=0){let D=Math.max(0,I-y);y+=(I-y)*Math.min(1,f*2.5);let k=Math.min(1,I*.55+D*1.1);M+=f*(7+26*k)*(e?1:.6);let z=Math.min(M|0,4);for(M-=M|0;z-- >0;)c.add(P+(s()-.5)*.05,L,N+(s()-.5)*.05,h-s()*f,(s()-.5)*.35,1.3+2.4*k+s()*.5,(s()-.5)*.35,.55+.5*s()+.35*k,.16+.08*k,tM,s(),.05+.24*k*k)},burst(P,L,N,I){if(P==="drop"){let D=I&&I.width,k=I?.yaw??0,z=D?I.width:5,G=Math.cos(k),X=-Math.sin(k),q=Math.round((90+z*16)*n),B=Math.round((8+z*1.8)*n);for(let Z=0;Z<q;Z++){let tt=(s()-.5)*z,et=s()*6.283,nt=.5+s()*1.7,mt=D?G*tt:Math.cos(et)*s()*2,Et=D?X*tt:Math.sin(et)*s()*2;T(L+mt,.05,N+Et,Math.cos(et)*nt,1.2+s()*2.6,Math.sin(et)*nt,1.25)}for(let Z=0;Z<B;Z++){let tt=(s()-.5)*z,et=s()*6.283,nt=.7+s()*1.1,mt=D?G*tt:Math.cos(et),Et=D?X*tt:Math.sin(et);R(L+mt,.15,N+Et,Math.cos(et)*nt,.25+s()*.4,Math.sin(et)*nt,.8+s()*.8,.6+s()*.6,.12+s()*.1)}}else if(P==="perfect"){let D=Math.round(150*Math.max(.55,n));for(let k=0;k<D;k++){let z=s()*6.283,G=.8+s()*3.4,X=s()*1;A(L+Math.cos(z)*X,.3,N+Math.sin(z)*X,Math.cos(z)*G,3.2+s()*3.8,Math.sin(z)*G,k%4?bm:Dd,1.5+s()*1.1,1.35)}}else if(P==="complete"){let D=w[0];for(let k of w)if(k.t>=k.dur){D=k;break}D.t=0,D.dur=3.2,D.x=L,D.z=N,D.carry=0}},update(P,L){P=Math.min(P,.5),h+=P,P>0&&(f=Math.min(P,.1)),h>2e3&&C.reset(),!S&&v<20&&E(),S&&(r.uSun.value.copy(S.position).sub(S.target.position).normalize(),r.uSunCol.value.copy(S.color).multiplyScalar(S.intensity)),b&&(r.uSky.value.copy(b.color).multiplyScalar(b.intensity),r.uGnd.value.copy(b.groundColor).multiplyScalar(b.intensity));for(let N of w)if(N.t<N.dur){let I=N.t/N.dur;N.t+=P,N.carry+=P*420*Math.max(.5,n)*(1-I*.75);let D=Math.min(N.carry|0,60);for(N.carry-=N.carry|0;D-- >0;){let k=s()*6.283,z=2.5+(4+14*I)*Math.sqrt(s()),G=3+s()*4.2;A(N.x+Math.cos(k)*z,.2,N.z+Math.sin(k)*z,Math.cos(k)*.9+(s()-.5),G,Math.sin(k)*.9+(s()-.5),s()<.55?bm:Dd,2+s()*1.6,1.5)}}r.uTime.value=h,l.flush(h),c.flush(h)},reset(){h=0,d=NaN,x=-9,m=g=_=M=y=0;for(let P of w)P.t=P.dur=0;l.clear(),c.clear()},stats(){return{solids:l.high,soft:c.high,drawCalls:2}},dispose(){l.dispose(),c.dispose(),o.dispose(),a.dispose()}};return C}var wm=`.fm{--cream:#f6ead0;--soil:#211610;--loam:#2d1f17;--ridge:#3a2a20;--gold:#e2ab50;--dim:#c9b594;--paint:#c81e5a;--paint-dark:#6d0f31;--paint-ink:#f6ead0;\r
  --slab:Rockwell,"Rockwell Nova","Roboto Slab","Bookman Old Style","Sitka Heading",Georgia,serif;\r
  --plate:Bahnschrift,"DIN Alternate","Avenir Next Condensed","Roboto Condensed","Arial Narrow",Arial,sans-serif;\r
  --edge:max(18px,env(safe-area-inset-left));--spring:cubic-bezier(.3,1.5,.5,1);--out:cubic-bezier(.2,.8,.2,1);\r
  position:absolute;inset:0;overflow:hidden;color:var(--cream);font:400 15px/1.4 var(--plate);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;pointer-events:none;-webkit-tap-highlight-color:transparent}\r
.fm *{box-sizing:border-box;margin:0}\r
.fm button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}\r
.fm [hidden]{display:none!important}\r
.fm :focus-visible{outline:3px solid var(--gold);outline-offset:3px}\r
.fm :focus:not(:focus-visible){outline:none}\r
.screen{position:absolute;inset:0;visibility:hidden;opacity:0;transition:opacity .16s linear,visibility 0s .16s}\r
.screen.show{visibility:visible;opacity:1;transition:opacity .16s linear}\r
.screen.show .shelf,.screen.show button{pointer-events:auto}\r
\r
/* the shelf: an implement bar with worked soil below it. Tine pitch and furrow pitch are the same 24px */\r
.shelf{position:absolute;left:0;right:0;bottom:0;max-height:92%;display:flex;flex-direction:column}\r
.bar{position:relative;z-index:1;height:17px;flex:none;margin-bottom:-8px}\r
.bar i{position:absolute;top:0;height:17px;background:linear-gradient(var(--paint) 0 4px,var(--paint-dark) 4px 6px,var(--paint) 6px 9px,transparent 9px),repeating-linear-gradient(90deg,transparent 0 11px,var(--paint-dark) 11px 13px,transparent 13px 24px)}\r
.bar .mid{left:27%;right:27%}.bar .l{left:0;width:27%;transform-origin:100% 5px}.bar .r{right:0;width:27%;transform-origin:0 5px}\r
.soil{background:repeating-linear-gradient(90deg,var(--soil) 0 9px,var(--loam) 9px 15px,var(--soil) 15px 24px);padding:26px max(36px,env(safe-area-inset-right)) max(24px,env(safe-area-inset-bottom)) max(36px,env(safe-area-inset-left));display:grid;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:var(--paint) transparent}\r
.show .soil{animation:till .42s var(--out) backwards}\r
.show .bar .r{animation:wingr .62s var(--spring) backwards}.show .bar .l{animation:wingl .62s .12s var(--spring) backwards}\r
.title.show .soil{animation-delay:.42s}\r
@keyframes till{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}\r
@keyframes wingr{from{transform:rotate(-158deg)}}@keyframes wingl{from{transform:rotate(158deg)}}\r
\r
.fm h1,.fm h2,.fm strong{font-family:var(--slab);font-weight:700;line-height:1.1;letter-spacing:-.005em}\r
.kind{color:var(--dim);font:400 14px/1.2 var(--plate)!important}\r
.btn{min-height:46px;padding:0 20px!important;border-radius:3px;border:1.5px solid rgba(246,234,208,.45)!important;font:600 17px/1 var(--plate)!important;background:var(--soil)!important;text-align:center;transition:background .12s,transform .08s}.finish .btn.go{font-size:19px!important;padding:0 10px!important}\r
.btn:hover{border-color:var(--cream)!important;background:var(--ridge)!important}.btn:active{transform:translateY(2px)}\r
.btn.go{background:var(--gold)!important;color:var(--soil)!important;border-color:var(--gold)!important;box-shadow:inset 0 0 0 3px var(--gold),inset 0 0 0 4.5px rgba(33,22,16,.55);font:700 21px/1 var(--slab)!important;min-height:58px}\r
.btn.go:hover{background:#f0bd66!important}.btn.go:focus-visible{outline-color:var(--cream)}\r
.btn.armed{background:var(--cream)!important;color:var(--soil)!important}\r
.btn.quiet{border-color:transparent!important;color:var(--dim)}.btn.small{min-height:40px}\r
.icon{position:absolute;top:max(16px,env(safe-area-inset-top));right:var(--edge);width:46px;height:46px;display:grid;place-items:center;border-radius:3px;background:var(--soil)!important;box-shadow:inset 0 0 0 3px var(--soil),inset 0 0 0 4px rgba(246,234,208,.35)}\r
.icon svg{width:22px}.icon:hover{background:var(--ridge)!important}\r
\r
/* title */\r
.mark{position:absolute;left:34px;top:26px;width:min(430px,46vw)}.mark svg{display:block;width:100%}\r
.show .mark{animation:lay 1s .1s cubic-bezier(.45,.1,.3,1) backwards}\r
@keyframes lay{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}\r
.garage .soil{grid-template-columns:3fr 4fr 5fr minmax(190px,2.6fr);gap:0 34px;align-items:start}\r
.group{min-width:0}.group-head{display:flex;flex-direction:column;gap:2px;margin-bottom:10px}.group-head h2{font-size:22px;white-space:nowrap}\r
.tiles{display:flex;gap:6px}\r
.tile{flex:1;min-width:0;max-width:92px;height:66px;border-radius:3px;background:rgba(20,13,9,.55)!important;box-shadow:inset 0 0 0 1px rgba(246,234,208,.16);display:grid!important;place-items:center;transition:background .12s}\r
.tile svg{width:100%;height:100%;display:block}.tile:hover{background:var(--ridge)!important}\r
.tile[aria-checked=true]{background:#4b3728!important;box-shadow:inset 0 0 0 2px var(--cream)}\r
.more{margin-top:12px;min-height:112px}.blurb{color:var(--cream);max-width:36ch;min-height:2.8em;text-wrap:pretty}\r
.short{display:none;color:var(--gold)}.more dl{margin-top:8px;display:grid;gap:5px;max-width:330px}\r
.spec{display:grid;grid-template-columns:52px 1fr;align-items:center;gap:10px;line-height:1.15}.fm dt{color:var(--dim)}.fm dd{margin:0}\r
.spec dd{display:grid;grid-template-columns:1fr 74px;gap:10px;align-items:center}.spec b{font-weight:400;white-space:nowrap}\r
.meter{position:relative;height:5px;background:rgba(246,234,208,.17)}.meter:before{content:"";position:absolute;inset:0;background:var(--cream);width:calc(var(--f)*100%)}\r
.meter i{position:absolute;top:-4px;bottom:-4px;width:3px;left:calc(var(--m)*100% - 1px);background:var(--paint);outline:1px solid var(--soil)}\r
.facts div{display:grid;grid-template-columns:96px 1fr;line-height:1.2}\r
.launch{align-self:stretch;display:flex;flex-direction:column;gap:12px;padding-top:47px}.launch .btn{min-height:66px;font-size:26px!important}.warn{color:var(--gold);min-height:4.2em;text-wrap:pretty}\r
\r
/* the quiet link to earlier versions */\r
.past{position:absolute;right:calc(var(--edge) + 54px);top:max(16px,env(safe-area-inset-top));height:46px;padding:0 14px;display:grid;place-items:center;border-radius:3px;background:var(--soil);color:var(--dim);text-decoration:none}.past:hover{color:var(--cream)}.show .past{pointer-events:auto}\r
\r
/* hud */\r
.hud{--shadow:0 0 3px rgba(33,22,16,.9),0 1px 2px rgba(33,22,16,.9)}\r
.plan{position:absolute;left:var(--edge);top:max(16px,env(safe-area-inset-top));display:flex;flex-direction:column;align-items:flex-start}\r
.progress{display:flex;align-items:baseline;background:var(--soil);border-radius:3px;padding:5px 12px 6px;box-shadow:inset 0 0 0 3px var(--soil),inset 0 0 0 4px rgba(246,234,208,.28);margin-bottom:12px}\r
.pct{font:600 34px/1 var(--plate);min-width:1.12em;text-align:right}.unit{font-size:19px;margin-left:2px}.tilled{margin-left:7px;color:var(--dim)}\r
.map{position:relative;margin-left:3px}.map canvas{position:absolute;display:block}\r
.left-note{margin-top:10px;font-weight:600;color:#ffd166;text-shadow:var(--shadow);min-height:1.4em}\r
.streak{display:flex;gap:9px;align-items:center;padding:4px 10px;background:var(--soil);border-radius:3px;opacity:0;transform:translateX(-10px);transition:opacity .2s,transform .25s var(--out)}\r
.streak.on{opacity:1;transform:none}.streak b{color:var(--gold);font-size:18px;line-height:1}\r
.centre{position:absolute;top:max(16px,env(safe-area-inset-top));left:50%;width:min(480px,46vw);transform:translateX(-50%);display:flex;flex-direction:column;align-items:center}\r
.gauge{--x:0px;position:relative;width:220px;height:52px;opacity:0;transform:translateY(-8px);transition:opacity .2s,transform .25s var(--out)}\r
.gauge.on{opacity:1;transform:none}.gauge>svg{display:block;width:220px}\r
.needle{position:absolute;left:107px;top:1px;width:6px;height:28px;background:var(--paint);border:1.5px solid var(--soil);border-radius:1px;transform:translateX(var(--x));transition:transform .09s linear}\r
.gauge-read{text-align:center;margin-top:-1px;font-size:18px;font-weight:600;text-shadow:var(--shadow);line-height:22px}.gauge.perfect .gauge-read{color:#ffdf94}\r
.tick{position:absolute;left:228px;top:2px;width:26px;opacity:0;color:var(--cream)}.tick svg{display:block}.tick.best{color:#ffd166}.tick.pop{animation:tick .8s var(--out)}\r
@keyframes tick{0%{opacity:0;transform:scale(.4)}18%{opacity:1;transform:scale(1.15)}32%,70%{opacity:1;transform:none}100%{opacity:0}}\r
.slot{position:relative;height:56px;width:100%;margin-top:8px}\r
.say,.prompt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}\r
.say{opacity:0;transition:opacity .25s}.talking .say{opacity:1}\r
.decal{display:flex;align-items:center;gap:12px;animation:slap .34s var(--spring)}.glyph{width:46px;flex:none}.glyph svg{display:block}\r
.decal .pass{stroke-dasharray:1;animation:pass .5s calc(var(--i)*70ms) var(--out) backwards}\r
.words{display:flex;flex-direction:column}.decal strong{font-size:27px;line-height:1.05;white-space:nowrap}.decal strong,.sub{-webkit-text-stroke:5px var(--soil);paint-order:stroke fill}.decal strong{position:relative;z-index:1}.sub{margin-top:5px;font-size:16px;line-height:1.2;font-weight:600;color:#ffdf94;white-space:nowrap}\r
.decal.perfect strong{color:#ffdf94}\r
.decal.small{gap:8px}.small .glyph{width:26px}.decal.small strong{font:600 18px/1.2 var(--plate)}\r
@keyframes slap{from{transform:scale(1.18);opacity:0}}@keyframes pass{from{stroke-dashoffset:1}}\r
.prompt{gap:8px;opacity:0;transition:opacity .2s;width:max-content;max-width:100%;margin:auto;height:42px;padding:0 16px;background:var(--cream);color:var(--soil);border-radius:3px;box-shadow:inset 0 0 0 3px var(--cream),inset 0 0 0 4px rgba(33,22,16,.4);font-size:18px;white-space:pre}\r
.prompt.on{opacity:1}\r
.fm kbd{display:inline-block;min-width:27px;padding:0 7px;border-radius:3px;font:600 15px/25px var(--plate);text-align:center;background:var(--soil);color:var(--cream)}\r
.dash{position:absolute;right:var(--edge);bottom:max(18px,env(safe-area-inset-bottom));width:212px;padding:10px 12px;background:var(--soil);border-radius:3px;box-shadow:inset 0 0 0 3px var(--soil),inset 0 0 0 4px rgba(246,234,208,.28)}\r
.dash-rig{position:relative}.rig svg{display:block;width:100%;overflow:visible}.rig-soil{transition:opacity .2s}.rig-state{display:block;text-align:center;color:var(--dim);line-height:1.2;margin-top:4px}.rig-state.live{color:var(--cream)}\r
.dash-row{display:flex;justify-content:space-between;align-items:baseline}.speed{display:flex;align-items:baseline;gap:5px}.num{font:600 38px/1.05 var(--plate);min-width:1.15em;text-align:right}.speed small{font-size:15px;color:var(--dim)}\r
.lapse{background:var(--gold);color:var(--soil);font-weight:700;font-size:19px;line-height:26px;padding:0 8px;border-radius:2px;opacity:0;transition:opacity .15s}.lapse.on{opacity:1}\r
.lamps{justify-content:flex-start;gap:14px;font-size:14px}.lamp{color:#9c8869}.lamp:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;background:#5a4636}.lamp.on{color:var(--cream)}.lamp.on:before{background:var(--gold)}\r
\r
/* pause, complete */\r
.pause:before,.complete:before{content:"";position:absolute;inset:0;background:rgba(33,22,16,.22)}\r
.three .soil{grid-template-columns:minmax(200px,250px) minmax(230px,310px) minmax(300px,560px);gap:0 56px;justify-content:center;padding-top:32px}\r
.col{display:flex;flex-direction:column;gap:10px;min-width:0}.fm .col h1{font-size:34px;margin-bottom:6px}\r
.setting{display:flex;flex-direction:column;gap:6px;margin-bottom:6px}.setting-name{color:var(--dim)}\r
.seg{display:flex;border-radius:3px;box-shadow:inset 0 0 0 1.5px rgba(246,234,208,.4)}.seg button{flex:1;min-height:42px;border-radius:3px;font-size:16px}.seg button:hover{background:var(--ridge)}.seg button[aria-checked=true]{background:var(--cream);color:var(--soil);font-weight:600}\r
.note{color:var(--gold);min-height:1.4em}\r
.keys{display:grid;grid-template-columns:1fr 1fr;gap:9px 26px;margin-top:4px}.keys div{display:grid;grid-template-columns:72px 1fr;align-items:center;gap:10px;line-height:1.2}.keys dt{display:flex;gap:4px;color:var(--cream)}.keys kbd{background:#4b3728}\r
.finish .soil{grid-template-columns:auto minmax(200px,250px) minmax(230px,300px) minmax(200px,250px);gap:0 48px;justify-content:center;align-items:center;padding-top:36px}\r
.plot{padding:4px 0}.award{align-items:center;text-align:center;gap:6px}.rosette svg{display:block;width:132px}.ros{font:700 24px var(--slab)}.fm .award h1{font-size:30px;margin-bottom:4px}\r
.stats{display:grid;gap:0}.stats div{display:flex;justify-content:space-between;align-items:baseline;padding:7px 0;border-bottom:1px solid rgba(246,234,208,.18)}.stats dd{font-size:21px;font-weight:600;line-height:1.1;white-space:pre}\r
\r
/* replay */\r
.reel{position:absolute;left:var(--edge);top:max(18px,env(safe-area-inset-top));font-size:18px;background:var(--soil);padding:8px 14px 10px;border-radius:3px;width:180px}.reel b{color:var(--gold);float:right}.reel-bar{height:4px;margin-top:6px;background:rgba(246,234,208,.2)}.reel-bar i{display:block;height:100%;background:var(--paint);transform-origin:0 0;transform:scaleX(0)}\r
.replay .btn{position:absolute;right:var(--edge);top:max(18px,env(safe-area-inset-top))}\r
\r
/* touch */\r
.touching .dash{top:calc(max(16px,env(safe-area-inset-top)) + 56px);bottom:auto}\r
.keys dt{white-space:nowrap}.touching .keys div{grid-template-columns:78px 1fr}\r
.touch{display:none}.touching .touch{display:block}\r
.t-zone{position:absolute;left:0;bottom:0;width:54%;height:36%;touch-action:none;pointer-events:none}.hud.show .t-zone,.hud.show .t-lever{pointer-events:auto}\r
.t-wheel{position:absolute;left:calc(var(--edge) - 2px);bottom:max(26px,env(safe-area-inset-bottom));width:132px;height:132px;opacity:.85}.t-wheel.on{opacity:1}\r
.t-wheel svg{display:block;overflow:visible}.halo{stroke:rgba(33,22,16,.6);stroke-width:9}.ink{stroke:var(--cream);stroke-width:4}\r
.t-right{position:absolute;right:max(12px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));display:flex;align-items:flex-end;gap:10px}.t-acts,.t-pedals{display:flex;flex-direction:column;gap:10px}\r
.t-btn{width:62px;height:62px;border-radius:50%!important;background:rgba(33,22,16,.6)!important;box-shadow:inset 0 0 0 2.5px var(--cream);font:600 14px/1.05 var(--plate)!important;touch-action:none!important;display:grid!important;place-items:center;text-align:center}\r
.t-btn.on,.t-btn:active{background:var(--gold)!important;color:var(--soil)!important}.t-btn.ready{box-shadow:inset 0 0 0 2.5px var(--cream),0 0 0 4px var(--gold)}\r
.t-brake{border-radius:6px!important;height:54px}\r
.t-fold{position:absolute;left:var(--edge);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 146px);width:auto;height:44px;padding:0 16px!important;border-radius:4px!important;font-size:16px!important}\r
.t-lever{position:relative;width:62px;height:178px;border-radius:6px;background:rgba(33,22,16,.6);box-shadow:inset 0 0 0 2.5px var(--cream);touch-action:none;--v:0}\r
.t-lever b{position:absolute;left:29px;width:4px;bottom:24px;top:24px;background:linear-gradient(var(--gold),var(--gold)) bottom/100% calc(var(--v)*100%) no-repeat rgba(246,234,208,.3)}\r
.t-lever i{position:absolute;left:7px;right:7px;height:26px;bottom:calc(11px + var(--v)*130px);background:var(--gold);border:2px solid var(--soil);border-radius:4px}\r
.t-lever span{position:absolute;left:0;right:0;top:-21px;text-align:center;font-size:14px;text-shadow:var(--shadow)}\r
\r
/* phones and other narrow windows */\r
@media (max-width:1080px) and (min-width:700px){.garage .soil{grid-template-columns:1fr 1fr;gap:16px 28px}.launch{padding-top:0}.more{min-height:0}.keys{grid-template-columns:1fr}.three .soil,.finish .soil{gap:20px 30px}.three .soil{grid-template-columns:200px minmax(210px,250px) minmax(230px,1fr)}.finish .soil{grid-template-columns:auto 1fr 1fr}.finish .acts{grid-column:1/-1;flex-direction:row;flex-wrap:wrap}}\r
@media (max-width:699px){\r
  .fm{--edge:max(12px,env(safe-area-inset-left))}\r
  .soil{padding:24px 16px max(16px,env(safe-area-inset-bottom))}\r
  .past{right:var(--edge);top:calc(max(16px,env(safe-area-inset-top)) + 52px);height:36px;padding:0 10px}\r
  .mark{left:12px;top:14px;width:min(276px,70vw)}\r
  .garage .soil{grid-template-columns:1fr;gap:10px}.group{display:contents}\r
  .group-head{flex-direction:row;align-items:baseline;gap:9px;margin:0 0 -4px}.group-head .kind{min-width:66px}.group-head h2{font-size:18px}\r
  .tile{height:50px;max-width:none}.group .more{display:none}.group.open .more{display:block;order:5;margin:0;min-height:112px}.more dl{max-width:none;margin-top:6px}.blurb{max-width:none;min-height:1.4em}\r
  .launch{order:6;padding:0;gap:6px;flex-direction:column-reverse}.launch .btn{min-height:56px}.warn{display:none}.weak .blurb{display:none}.weak .short{display:block}\r
  .pct{font-size:28px}.progress{padding:4px 9px 5px;margin-bottom:9px}.tilled{display:none}.streak{position:absolute;left:104px;top:5px;white-space:nowrap}.left-note{min-height:0}\r
  .dash{top:calc(max(16px,env(safe-area-inset-top)) + 54px);bottom:auto;width:150px;padding:8px 9px}.num{font-size:28px}.lapse{font-size:16px;line-height:22px;padding:0 6px}.lamps{font-size:13px;gap:8px}.lamp:before{margin-right:4px}.lamp:not(.on):last-child{display:none}\r
  .centre{top:max(232px,calc(env(safe-area-inset-top) + 216px));width:100%}.slot{margin-top:4px}\r
  .three .soil{grid-template-columns:1fr;gap:18px}.three .acts{display:grid;grid-template-columns:1fr 1fr}.three .acts h1,.three .acts .go{grid-column:1/-1}.fm .col h1{font-size:28px;margin:0}.setting{display:grid;grid-template-columns:112px 1fr;align-items:center;margin:0}.note{min-height:0}\r
  .keys{grid-template-columns:1fr;gap:7px}\r
  .finish .soil{grid-template-columns:auto 1fr;gap:16px 20px}.award{align-items:flex-start;text-align:left;flex-direction:row;align-items:center;gap:12px}.rosette svg{width:78px}.fm .award h1{font-size:23px}.stats,.finish .acts{grid-column:1/-1}.stats{grid-template-columns:1fr 1fr;gap:0 22px}.stats dd{font-size:18px}.extra{display:none}.stats dt{white-space:nowrap}.finish .acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}.finish .acts .go{grid-column:1/-1}.finish .acts .quiet{grid-column:1/-1;min-height:36px}\r
}\r
@media (max-height:520px) and (min-width:700px){\r
  .soil{padding:20px 24px 12px}.garage .soil{grid-template-columns:3fr 4fr 5fr 150px;gap:0 18px}.more{display:none}.launch{padding-top:0;gap:5px}.launch .btn{min-height:56px}.group-head h2{font-size:17px}.group-head{margin-bottom:6px}.tile{height:50px}.warn{font-size:13px;line-height:1.2;min-height:3.6em}.mark{width:260px;top:12px}\r
  .streak{position:absolute;left:126px;top:8px;white-space:nowrap}.left-note{margin-top:0;position:absolute;left:130px;top:44px;white-space:nowrap}.plan .map{margin-top:-2px}\r
  .touching .dash,.dash{top:max(12px,env(safe-area-inset-top));right:calc(var(--edge) + 56px);bottom:auto;width:150px;padding:7px 9px}.num{font-size:26px}.lapse{font-size:16px;line-height:21px;padding:0 6px}.lamps,.rig-state{display:none}\r
  .centre{width:260px}.t-lever{height:120px}.t-lever i{bottom:calc(11px + var(--v)*72px)}.t-right{gap:8px}.t-acts{flex-direction:row}.t-zone{height:60%;width:50%}.t-wheel,.t-fold{bottom:max(14px,env(safe-area-inset-bottom))}.t-wheel{width:116px;height:116px}.t-fold{left:calc(var(--edge) + 128px)}\r
  .three .soil{grid-template-columns:190px 250px 1fr;gap:0 26px;padding-top:24px}.fm .col h1{font-size:24px;margin:0}.col{gap:7px}.btn{min-height:42px}.btn.go{min-height:48px}.setting{gap:3px;margin:0}.seg button{min-height:38px}.keys{gap:6px}\r
  .finish .soil{grid-template-columns:auto 170px 1fr 190px;gap:0 22px;padding-top:24px}.finish .acts{grid-column:auto;flex-direction:column;flex-wrap:nowrap}.rosette svg{width:88px}.fm .award h1{font-size:22px}.stats div{padding:5px 0}.stats dd{font-size:18px}.finish .btn.go{font-size:16px!important}\r
}\r
@media (prefers-reduced-motion:reduce){.fm *,.fm *:before{animation:none!important;transition-duration:.01ms!important}.tick.pop{opacity:1}}\r
`;function ot(i,t,...e){let n=document.createElement(i);for(let s in t){let r=t[s];r==null||r===!1||(s==="class"?n.className=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):n.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&n.append(s);return n}function ze(i,t){i._t!==t&&(i._t=t,i.textContent=t)}function on(i,t,e){let n=i._c??={};e=!!e,n[t]!==e&&(n[t]=e,i.classList.toggle(t,e))}function Em(i,t,e){let n=i._v??={};n[t]!==e&&(n[t]=e,i.style.setProperty(t,e))}var Nd=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Fd=i=>{let t=parseInt(i.slice(1),16);return .2126*Nd((t>>16)/255)+.7152*Nd((t>>8&255)/255)+.0722*Nd((t&255)/255)};function oh(i){let t=Fd(i);return(Fd("#f6ead0")+.05)/(t+.05)>(t+.05)/(Fd("#211610")+.05)?"#f6ead0":"#211610"}var Or={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin.ui."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin.ui."+i,JSON.stringify(t))}catch{}}},ri=(i,t,e)=>i<t?t:i>e?e:i;function ca(i,t,...e){let n=ot("div",{class:"bar","aria-hidden":"true"},ot("i",{class:"wing l"}),ot("i",{class:"mid"}),ot("i",{class:"wing r"}));return ot("section",{class:`shelf ${i}`,"aria-label":t},n,ot("div",{class:"soil","data-scroll":!0},...e))}function Ud(i,t,e,n="btn"){let s=0,r=ot("button",{type:"button",class:n},i),o=()=>{clearTimeout(s),s=0,r.textContent=i,r.classList.remove("armed")};return r.addEventListener("click",()=>{s?(o(),e()):(r.textContent=t,r.classList.add("armed"),s=setTimeout(o,3500))}),r.addEventListener("blur",()=>s&&o()),r.disarm=o,r}function ah(i,t,e){let n=ot("div",{class:"seg",role:"radiogroup","aria-label":i}),s=t.map(([o,a])=>{let l=ot("button",{type:"button",role:"radio","data-v":o,onclick:()=>{r(o),e(o)}},a);return n.append(l),l});function r(o){for(let a of s){let l=a.dataset.v===String(o);a.setAttribute("aria-checked",l),a.tabIndex=l?0:-1}}return kd(n),{el:ot("div",{class:"setting"},ot("span",{class:"setting-name"},i),n),set:r}}function kd(i){i.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.code];if(!e)return;let n=[...i.querySelectorAll("[role=radio]")],s=n.indexOf(document.activeElement);if(s<0)return;let r=n[(s+e+n.length)%n.length];r.focus(),r.click(),t.preventDefault(),t.stopPropagation()})}var Gs='xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"',Vt=i=>Math.round(i*100)/100,oM=[[24,"M8 72V20A14 14 0 0 1 22 6H27","M-6 34H25"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[42,"M0 30V51A21 21 0 0 0 42 51","M42 30V72"],[23,"M0 51A21 21 0 0 1 21 30H25","M0 30V72"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[68,"M34 47A17 17 0 0 1 68 47V72","M0 47A17 17 0 0 1 34 47V72","M0 30V72"],[0,"M0 30V72"],[42,"M0 51A21 21 0 0 1 42 51V72","M0 30V72"]];function Am(){let i=16,t="",e="";oM.forEach(([s,...r],o)=>{let a=`transform="translate(${i} 10)"`;t+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#211610" stroke-width="27" stroke-linejoin="round" stroke-linecap="square"/>`).join("")}</g>`,e+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#f6ead0" stroke-width="17"/><path d="${l}" stroke="#211610" stroke-width="10.4"/><path d="${l}" stroke="#f6ead0" stroke-width="3.8"/>`).join("")}</g>`,o===6&&(t+=`<circle cx="${i}" cy="20" r="14" fill="#211610" stroke="none"/>`,e+=`<circle cx="${i}" cy="20" r="8.5" fill="var(--paint)" stroke="none"/>`),i+=s+26});let n=i-26+16;return`<svg ${Gs} viewBox="0 0 ${n} 97" fill="none">${t}${e}</svg>`}function Rm(i,t){let e={orbit:s=>`M${22+s} 22A${s} ${s} 0 1 1 ${22+s-.01} 21.9`,corner:s=>`M${44-s*2} 42V${44-s*2}H42`,line:s=>`M${s*2-1} 42V2`}[i]??(s=>`M2 ${s*2-1}H42`),n=i==="orbit"?[6,12,18]:i==="corner"?[6,13,20]:[5,11.5,18];return`<svg ${Gs} viewBox="0 0 44 44" fill="none">${n.map(s=>`<path d="${e(s)}" stroke="#211610" stroke-width="7.5"/>`).join("")}${n.map((s,r)=>`<path class="pass" style="--i:${r}" pathLength="1" d="${e(s)}" stroke="${r<t?"var(--gold)":"rgba(246,234,208,.32)"}" stroke-width="3.6"/>`).join("")}</svg>`}function zd(i){let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i.polygon)t=Math.min(t,r),n=Math.max(n,r),e=Math.min(e,o),s=Math.max(s,o);return{minX:t,minZ:e,maxX:n,maxZ:s,w:n-t,h:s-e}}function Cm(i){let t=0,e=i.polygon;return e.forEach(([n,s],r)=>{let[o,a]=e[(r+1)%e.length];t+=n*a-o*s}),Math.abs(t)/2/1e4}function Im(i){let t=zd(i),e=46/Math.max(t.w,t.h),n=a=>Vt(32+(a-t.minX-t.w/2)*e),s=a=>Vt(27+(a-t.minZ-t.h/2)*e),r=i.polygon.map(([a,l])=>`${n(a)},${s(l)}`).join(" "),o=i.obstacles.map(a=>`<circle cx="${n(a.x)}" cy="${s(a.z)}" r="${Math.max(1.9,Vt(a.keepR*e))}" fill="${a.type==="oak"?"#4f7a33":"#f6ead0"}" stroke="#211610" stroke-width="1"/>`).join("");return`<svg ${Gs} viewBox="0 0 64 54"><polygon points="${r}" fill="var(--gold)" stroke="#f6ead0" stroke-width="1.4" stroke-linejoin="round"/>${o}</svg>`}function Pm(i){let n=i.length*7,s=i.colors,r=i.mass/25500,o=i.articulated?6.6:i.drive==="tracks"?6:5.4+r*2.4,a=32-n/2,l=a+o*.95,c=i.wheelbase*7,h=l+c,f=i.articulated?o:o*.72,d=46-o*1.15,u=6+r*3.4,p=10+r*3,x=10+r*2,m=a+n,g=i.articulated?l+c*.42:l-p*.32,_=(S,b)=>`<circle cx="${Vt(S)}" cy="${Vt(46-b)}" r="${Vt(b)}" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${Vt(S)}" cy="${Vt(46-b)}" r="${Vt(b*.46)}" fill="${s.rim}"/>`,M=`<path d="M${Vt(l-4)} 46H${Vt(h+4)}Q${Vt(h+8)} 46 ${Vt(h+6)} 41L${Vt(h+2)} 37L${Vt(l+1)} 33Q${Vt(l-5)} 32 ${Vt(l-7)} 40Q${Vt(l-8)} 46 ${Vt(l-4)} 46Z" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${Vt(l)}" cy="${46-7.5}" r="3.6" fill="${s.rim}"/><circle cx="${Vt(h+2)}" cy="${46-4.5}" r="2.6" fill="${s.rim}"/>`,y=i.articulated?`<path d="M${Vt(a+1)} ${Vt(d+1)}h${Vt(c*.55)}v4h${Vt(-c*.55)}z" fill="${s.dark}"/><path d="M${Vt(g)} ${Vt(d+4)}V${Vt(d-u)}H${Vt(m-2)}q2 0 2 3V${Vt(d+4)}z" fill="${s.body}"/>`:`<path d="M${Vt(l-o*.9)} ${Vt(d+4)}q1-6 6-6H${Vt(g+p)}V${Vt(d-u+1)}L${Vt(m-3)} ${Vt(d-u+2.5)}q3 0 3 4V${Vt(d+4)}z" fill="${s.body}"/>`;return`<svg ${Gs} viewBox="0 0 64 54"><path d="M2 ${46+.5}H62" stroke="#f6ead0" stroke-opacity=".25"/>${y}
    <path d="M${Vt(g)} ${Vt(d-1)}V${Vt(d-u-x+2)}H${Vt(g+p-1.5)}L${Vt(g+p+1)} ${Vt(d-1)}Z" fill="${s.cab}" stroke="${s.body}" stroke-width="1.3"/><path d="M${Vt(g-1.4)} ${Vt(d-u-x+1.2)}h${Vt(p+1.6)}" stroke="${s.body}" stroke-width="2.4"/>
    <path d="M${Vt(g+p+3)} ${Vt(d-u+2)}v-6" stroke="#15100d" stroke-width="1.5"/><path d="M${Vt(g+p+1.5)} ${Vt(d-u*.35)}H${Vt(m-1)}" stroke="${s.accent}" stroke-width="1.3"/>
    ${i.drive==="tracks"?M:_(l,o)+_(h,f)}</svg>`}function Tm(i,t,e,n,s){let r=i.furrow.spacing,o=Math.max(1,Math.round((e-t)/Math.max(r,2.6/n))),a=(e-t)/o,l="";for(let c=0;c<o;c++){let h=Vt((t+(c+.5)*a)*n);if(i.kind==="disc")l+=`<ellipse cx="${h}" cy="${s+5}" rx="1" ry="4"/>`;else if(i.kind==="plow"){let f=Math.min(5,a*n*.72);l+=`<path d="M${Vt(h-f/2)} ${s}l${Vt(f*.3)} 8.5h${Vt(f)}l${Vt(-f*.5)}-8.5z"/>`}else l+=`<path d="M${h} ${s}v${i.kind==="tiller"?5:7.5}" />`}return`<g class="tines" ${i.kind==="cultivator"||i.kind==="tiller"?'fill="none" stroke="#f6ead0" stroke-opacity=".75" stroke-width="1"':'fill="#f6ead0" fill-opacity=".8"'}>${l}</g>`}function Od(i,t,e,n){let s=t.a*e,r=(t.b-t.a)*e,o=i.sections.filter(h=>h.parent===t.id).map(h=>Od(i,h,e,n)).join(""),a=`<rect x="${Vt(s)}" y="-3" width="${Vt(r)}" height="5.4" rx="1" fill="${i.color}" stroke="#211610" stroke-width=".6"/><path d="M${Vt(s+1)} -.3h${Vt(r-2)}" stroke="#211610" stroke-opacity=".45" stroke-width=".9"/>`,l=i.kind==="tiller"?`<rect x="${Vt(s+.6)}" y="6.6" width="${Vt(r-1.2)}" height="3" rx="1.4" fill="#f6ead0" fill-opacity=".5"/>`:"",c=i.reversible?`<g transform="scale(1 -1)">${Tm(i,t.a,t.b,e,2.4)}</g>`:"";return`<g${t.hinge!=null?` data-wing="${t.id}" data-hinge="${Vt(t.hinge*e)}"`:""}>${Tm(i,t.a,t.b,e,2.4)}${c}${a}${l}${t.hinge!=null?`<circle cx="${Vt(t.hinge*e)}" cy="0" r="2" fill="#f6ead0" stroke="#211610" stroke-width=".7"/>`:""}${o}</g>`}var Lm=i=>i.sections.filter(t=>!t.parent).sort((t,e)=>(t.hinge!=null)-(e.hinge!=null));function Dm(i){let t=2.4166666666666665;return`<svg ${Gs} viewBox="0 0 64 54"><path d="M2 38.5H62" stroke="#f6ead0" stroke-opacity=".25"/><path d="M${Vt(32-i.width/2*t)} 41v4M${Vt(32+i.width/2*t)} 41v4M${Vt(32-i.width/2*t)} 43H${Vt(32+i.width/2*t)}" stroke="#f6ead0" stroke-opacity=".5"/><g transform="translate(32 28)">${Lm(i).map(e=>Od(i,e,t)).join("")}<path d="M-3 -3L0 -9L3 -3" fill="none" stroke="${i.color}" stroke-width="1.6"/></g></svg>`}function Nm(i,t=188,e=74){let n=Math.max(i.width,10),s=(t-12)/n,r=e-12,o=document.createElement("div");o.className="rig",o.innerHTML=`<svg ${Gs} viewBox="0 0 ${t} ${e}"><g class="rig-crop" stroke="var(--gold)" stroke-width="1.4">${Array.from({length:Math.floor(t/5)},(u,p)=>`<path d="M${p*5+3} ${r+9}v${-7-p*7%4}"/>`).join("")}</g>
    <rect class="rig-soil" x="${Vt(t/2-i.width/2*s)}" y="${r-3}" width="${Vt(i.width*s)}" height="13" fill="#5a4334"/><path d="M0 ${r+9.5}H${t}" stroke="#f6ead0" stroke-opacity=".35"/>
    <g class="rig-frame">${Lm(i).map(u=>Od(i,u,s)).join("")}<path d="M-6 -3L0 -13L6 -3" fill="none" stroke="${i.color}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`;let a=o.querySelector(".rig-frame"),l=o.querySelector(".rig-soil"),c=[...o.querySelectorAll("[data-wing]")].map(u=>({el:u,id:u.dataset.wing,h:Number(u.dataset.hinge),last:""})),h=Object.fromEntries(i.sections.map(u=>[u.id,u])),f="",d="";return{el:o,update(u){let p=u.lower??0,x=r-25+p*17,m=i.reversible?(u.flip??(u.side<0?1:0))*180:0,g=`translate(${t/2} ${Vt(x)})${m?` rotate(${Math.round(m)})`:""}`;g!==f&&(f=g,a.setAttribute("transform",g));let _=u.working?"1":"0";_!==d&&(d=_,l.style.opacity=_);for(let M of c){let y=u.wings?.[M.id];if(!y)continue;let S=(Math.abs(y.angle??(1-y.t)*h[M.id].foldAngle)+(y.flex??0))*180/Math.PI*(M.h>0?-1:1),b=`rotate(${Math.round(S*4)/4} ${M.h} 0)`;b!==M.last&&(M.last=b,M.el.setAttribute("transform",b))}}}}function Fm(i,t){let e=t?i.color:"#8a6b4c",n=oh(e),s="";for(let r=0;r<20;r++){let o=r/20*360;s+=`<path transform="rotate(${o} 60 56)" d="M52 22Q60 4 68 22L60 56Z" fill="${r%2?"#f6ead0":e}"/>`}return`<svg ${Gs} viewBox="0 0 120 150"><path d="M44 84L30 146L46 134L56 146L62 88ZM76 84L90 146L74 134L64 146L58 88Z" fill="${i.dark}"/><path d="M50 84L42 138L56 146L62 88Z" fill="${e}"/>${s}<circle cx="60" cy="56" r="29" fill="${e}" stroke="#f6ead0" stroke-width="2.4"/><circle cx="60" cy="56" r="24" fill="none" stroke="${n}" stroke-opacity=".45"/><text x="60" y="${t?66:64}" text-anchor="middle" fill="${n}" class="ros">${["Done","1st","2nd","3rd"][t]}</text></svg>`}var hs=(i,t)=>i.find(e=>e.id===t)??i[0],Br=(i,t,e,n)=>ot("div",{class:"spec"},ot("dt",{},i),ot("dd",{},ot("span",{class:"meter",style:`--f:${ri(e,.03,1).toFixed(3)}`},n?ot("i",{style:`--m:${n.toFixed(3)}`,title:"Needed by this implement"}):null),ot("b",{},t))),aM={turbine:["turbine","turbines"],pylon:["pylon","pylons"],oak:["oak","oaks"]},Bd=i=>i.wheelbase/Math.tan(i.maxSteer)*(i.articulated?.8:1);function Um(i,t){let e={fieldId:hs(i.fields,i.choice?.fieldId).id,tractorId:hs(i.tractors,i.choice?.tractorId).id,implementId:hs(i.implements,i.choice?.implementId).id},n=0,s=[],r=Math.max(...i.tractors.map(_=>_.power)),o=Math.max(...i.tractors.map(_=>_.mass)),a=Math.max(...i.implements.map(_=>_.width)),l=Math.max(...i.tractors.map(Bd));function c(_,M,y,S,b){let v=ot("div",{class:"tiles",role:"radiogroup","aria-label":_}),w=ot("h2"),E=ot("div",{class:"more"});for(let C of y)v.append(ot("button",{type:"button",role:"radio",class:"tile","data-id":C.id,"aria-label":`${C.name}. ${C.blurb}`,html:S(C),onclick:()=>R(C.id)}));kd(v);let T=ot("div",{class:"group"},ot("div",{class:"group-head"},ot("span",{class:"kind"},_),w),v,E),A={el:T,sync(){let C=hs(y,e[M]);ze(w,C.name);for(let P of v.children){let L=P.dataset.id===C.id;P.setAttribute("aria-checked",L),P.tabIndex=L?0:-1}E.replaceChildren(...[ot("p",{class:"blurb"},C.blurb),M==="fieldId"?null:ot("p",{class:"blurb short"},p()),b(C)].filter(Boolean)),E.classList.toggle("weak",M!=="fieldId"&&!!p())}};function R(C){for(let P of s)P.el.classList.toggle("open",P===A);e[M]!==C&&(e[M]=C,x(),clearTimeout(n),n=setTimeout(()=>i.preview?.({...e}),260))}return s.push(A),T}let h=ot("p",{class:"warn",role:"status"}),f=ot("button",{type:"button",class:"btn go",onclick:d},"Start");function d(){clearTimeout(n),i.start({...e})}let u=()=>({t:hs(i.tractors,e.tractorId),i:hs(i.implements,e.implementId),f:hs(i.fields,e.fieldId)});function p(){let{t:_,i:M}=u();return _.power<M.minPower?`${_.name} makes ${_.power} kW. ${M.name} likes ${M.minPower}, so it will be slow going.`:""}function x(){for(let _ of s)_.sync();t(u().i),ze(h,p())}let m=ca("garage","Choose your field and machine",c("Field","fieldId",i.fields,Im,_=>{let M={};for(let y of _.obstacles)M[y.type]=(M[y.type]??0)+1;return ot("dl",{class:"facts"},ot("div",{},ot("dt",{},"Area"),ot("dd",{},`${Cm(_).toFixed(1)} ha`)),ot("div",{},ot("dt",{},"Obstacles"),ot("dd",{},Object.entries(M).map(([y,S])=>`${S} ${aM[y]?.[S>1?1:0]??y}`).join(", "))))}),c("Tractor","tractorId",i.tractors,Pm,_=>ot("dl",{},Br("Power",`${_.power} kW`,_.power/r,hs(i.implements,e.implementId).minPower/r),Br("Agility",`${Bd(_).toFixed(1)} m turn`,1.25-Bd(_)/l),Br("Weight",`${(_.mass/1e3).toFixed(1)} t`,_.mass/o))),c("Implement","implementId",i.implements,Dm,_=>ot("dl",{},Br("Width",`${_.width} m`,_.width/a),Br("Pull",`${_.minPower} kW`,_.minPower/r),Br("Depth",`${Math.round(_.furrow.depth*100)} cm`,_.furrow.depth/.26))),ot("div",{class:"launch"},f,h));s[2].el.classList.add("open");let g=ot("div",{class:"screen title"},ot("h1",{class:"mark","aria-label":"Fauramin",html:Am()}),m);return g.addEventListener("keydown",_=>{_.code==="Enter"&&!_.repeat&&_.target.getAttribute("role")==="radio"&&(_.preventDefault(),d())}),x(),{el:g,first:f,sync(){Object.assign(e,Object.fromEntries(Object.entries(i.choice??{}).filter(([_,M])=>M&&_ in e))),x()},get choice(){return{...e}},selected:u,stop(){clearTimeout(n)}}}var lM=[221,170,84],cM=[196,143,66],Hd=[48,33,25],Vd=[104,146,66],Hr=class{constructor(t,e,n){this.def=t;let s=this.b=zd(t),r=Math.min(3,window.devicePixelRatio||1);this.k=Math.min(e/s.w,n/s.h),this.pad=7,this.dpr=r,this.S=this.k*r,this.cssW=Math.round(s.w*this.k),this.cssH=Math.round(s.h*this.k),this.W=Math.max(1,Math.round(this.cssW*r)),this.H=Math.max(1,Math.round(this.cssH*r)),this.el=document.createElement("div"),this.el.className="map",this.el.style.cssText=`width:${this.cssW}px;height:${this.cssH}px`,this.ground=this._cv(this.W,this.H,"map-ground",0);let o=this.pad*r;this.top=this._cv(this.W+2*o,this.H+2*o,"map-top",this.pad),this.g=this.ground.getContext("2d",{alpha:!0}),this.t=this.top.getContext("2d"),this.img=this.g.createImageData(this.W,this.H),this.row=0,this.src=null,this.ox=null,this.key=""}_cv(t,e,n,s){let r=document.createElement("canvas");return r.width=t,r.height=e,r.className=n,r.style.cssText=`left:${-s}px;top:${-s}px;width:${this.cssW+2*s}px;height:${this.cssH+2*s}px`,this.el.append(r),r}_bind(t){this.src=t.state;let{b:e,S:n}=this,s=t.cell??.25;this.cx=new Int32Array(this.W+1),this.cz=new Int32Array(this.H+1);for(let r=0;r<=this.W;r++)this.cx[r]=Math.max(0,Math.min(t.nx,Math.round((e.minX+r/n-t.minX)/s)));for(let r=0;r<=this.H;r++)this.cz[r]=Math.max(0,Math.min(t.nz,Math.round((e.minZ+r/n-t.minZ)/s)));this._scan(t,0,0,this.W,this.H),this.g.putImageData(this.img,0,0),this.ox=null,this.key=""}_scan(t,e,n,s,r){let o=t.state,a=t.nx,l=this.img.data;for(let c=n;c<r;c++){let h=this.cz[c],f=Math.max(h+1,this.cz[c+1]);for(let d=e;d<s;d++){let u=this.cx[d],p=Math.max(u+1,this.cx[d+1]),x=0,m=0,g=0,_=0;for(let E=h;E<f&&E<t.nz;E++)for(let T=u;T<p&&T<a;T++){let A=o[E*a+T];x++,A===0?m++:A===2||A===4?g++:(A===3||A===5)&&_++}let M=(c*this.W+d)*4;if(!x||m===x){l[M+3]=0;continue}let y=x-m,S=g/y,b=_/y,v=1-S-b,w=(d+c)%Math.round(5*this.dpr)<this.dpr?cM:lM;l[M]=w[0]*v+Hd[0]*S+Vd[0]*b,l[M+1]=w[1]*v+Hd[1]*S+Vd[1]*b,l[M+2]=w[2]*v+Hd[2]*S+Vd[2]*b,l[M+3]=255*y/x}}}refresh(t){t?.state&&this._bind(t)}update(t,e,n){if(!t?.state)return;t.state!==this.src&&this._bind(t);let{b:s,S:r}=this,o=n+2,a=this.ox??e.x,l=this.oz??e.z;this.ox=e.x,this.oz=e.z;let c=Math.max(0,Math.floor((Math.min(a,e.x)-o-s.minX)*r)),h=Math.min(this.W,Math.ceil((Math.max(a,e.x)+o-s.minX)*r)),f=Math.max(0,Math.floor((Math.min(l,e.z)-o-s.minZ)*r)),d=Math.min(this.H,Math.ceil((Math.max(l,e.z)+o-s.minZ)*r));e.working&&h>c&&d>f&&(this._scan(t,c,f,h,d),this.g.putImageData(this.img,0,0,c,f,h-c,d-f));let u=Math.max(2,Math.ceil(this.H/60)),p=Math.min(this.H,this.row+u);this._scan(t,0,this.row,this.W,p),this.g.putImageData(this.img,0,0,0,this.row,this.W,p-this.row),this.row=p>=this.H?0:p}passes(t,e){let n=this.g,s=l=>(l.x-this.b.minX)*this.S,r=l=>(l.z-this.b.minZ)*this.S,o=e*this.S;n.save(),n.globalCompositeOperation="source-atop",n.lineJoin="round";let a=[[o,"#8a6a4c"],[o-1.6*this.dpr,"#2d1f17"],[o*.62,"#5d4635"],[o*.62-1.4*this.dpr,"#2d1f17"],[o*.22,"#5d4635"],[o*.22-1.4*this.dpr,"#2d1f17"]].filter(l=>l[0]>.3);for(let l=0;l<t.length-1;l+=5)for(let[c,h]of a){n.beginPath();let f=!1;for(let d=l;d<=Math.min(l+6,t.length-1);d++){let u=t[d];if(!u){f=!1;continue}f?n.lineTo(s(u),r(u)):n.moveTo(s(u),r(u)),f=!0}n.lineWidth=c,n.strokeStyle=h,n.stroke()}n.restore()}markers(t,e,n,s){let r=t?`${Math.round(t.x*this.S*2)},${Math.round(t.z*this.S*2)},${Math.round(t.yaw*40)},${e?.length??0},${e?.length?Math.round(n*12):0}`:"x";if(r===this.key)return;this.key=r;let o=this.t,a=this.dpr,l=this.pad*a,c=f=>l+(f-this.b.minX)*this.S,h=f=>l+(f-this.b.minZ)*this.S;o.clearRect(0,0,this.top.width,this.top.height),o.lineJoin="round",o.beginPath(),this.def.polygon.forEach(([f,d],u)=>u?o.lineTo(c(f),h(d)):o.moveTo(c(f),h(d))),o.closePath(),o.strokeStyle="#211610",o.lineWidth=5*a,o.stroke(),o.strokeStyle="#f6ead0",o.lineWidth=2*a,o.stroke();for(let f of this.def.obstacles)o.beginPath(),o.arc(c(f.x),h(f.z),2.1*a,0,7),o.fillStyle="#f6ead0",o.fill(),o.lineWidth=a,o.strokeStyle="#211610",o.stroke();if(e)for(let f=0;f<Math.min(6,e.length);f++){let d=e[f],u=Math.max(4,Math.sqrt(d.area??4)*this.k*.7)+n*3.5;o.beginPath(),o.arc(c(d.x),h(d.z),u*a,0,7),o.strokeStyle="#211610",o.lineWidth=4*a,o.stroke(),o.strokeStyle="#ffd166",o.lineWidth=2*a,o.stroke()}t&&(o.save(),o.translate(c(t.x),h(t.z)),o.rotate(-t.yaw),o.scale(a,a),o.beginPath(),o.moveTo(0,-8),o.lineTo(5.4,5.5),o.lineTo(0,2.6),o.lineTo(-5.4,5.5),o.closePath(),o.fillStyle=s,o.strokeStyle="#f6ead0",o.lineWidth=3.4,o.stroke(),o.lineWidth=1.2,o.fill(),o.restore())}};var ha=92,hM=i=>{let t=ri(Math.abs(i)-3,0,ha)/ha;return Math.sign(i)*(.42*t+.58*t*t)};function km(i){let t=i.touch,n=ot("div",{class:"t-wheel",html:'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 132 132" fill="none"><g class="halo"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><g class="ink"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><path d="M58 12h16" stroke="var(--gold)" stroke-width="7"/><circle cx="66" cy="66" r="11" fill="#f6ead0"/></svg>'}),s=ot("div",{class:"t-zone","aria-hidden":"true"},n),r=null,o=0,a=A=>{t.steer=A,n.firstChild.style.transform=`rotate(${(A*110).toFixed(1)}deg)`};s.addEventListener("pointerdown",A=>{r===null&&(r=A.pointerId,o=A.clientX,s.setPointerCapture(r),n.classList.add("on"),A.preventDefault())}),s.addEventListener("pointermove",A=>{if(A.pointerId!==r)return;let R=A.clientX-o;Math.abs(R)>ha+3&&(o=A.clientX-Math.sign(R)*(ha+3),R=Math.sign(R)*(ha+3)),a(hM(R))});let l=A=>{A&&A.pointerId!==r||(r=null,a(0),n.classList.remove("on"))};for(let A of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(A,l);let c=ot("i"),h=ot("b"),f=ot("div",{class:"t-lever",role:"slider",tabindex:"-1","aria-label":"Throttle","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":"0","aria-orientation":"vertical"},h,c,ot("span",{},"Throttle")),d=null,u=0,p=0,x=0;function m(A){x=A<.06?0:A>.94?1:A,g||(t.throttle=x),f.style.setProperty("--v",x.toFixed(3)),f.setAttribute("aria-valuenow",Math.round(x*100))}f.addEventListener("pointerdown",A=>{if(d!==null)return;d=A.pointerId,f.setPointerCapture(d),A.preventDefault();let R=f.getBoundingClientRect(),C=ri(1-(A.clientY-R.top-24)/(R.height-48),0,1);Math.abs(C-x)>.2&&m(C),u=A.clientY,p=x}),f.addEventListener("pointermove",A=>{A.pointerId===d&&m(ri(p-(A.clientY-u)/(f.clientHeight-48),0,1))});for(let A of["pointerup","pointercancel","lostpointercapture"])f.addEventListener(A,R=>{R.pointerId===d&&(d=null)});let g=!1;function _(A,R,C){let P=null;A.addEventListener("pointerdown",N=>{P===null&&(P=N.pointerId,A.setPointerCapture(P),A.classList.add("on"),R(),N.preventDefault())});let L=N=>{N.pointerId===P&&(P=null,A.classList.remove("on"),C())};for(let N of["pointerup","pointercancel","lostpointercapture"])A.addEventListener(N,L);return()=>{P=null,A.classList.remove("on")}}let M=ot("button",{class:"t-btn t-brake",type:"button",tabindex:"-1"},ot("span",{},"Brake")),y=ot("button",{class:"t-btn t-lapse",type:"button",tabindex:"-1"},ot("span",{},"Time",ot("br"),"lapse")),S=ot("button",{class:"t-btn t-lower",type:"button"},ot("span",{},"Lower")),b=ot("button",{class:"t-btn t-fold",type:"button"},ot("span",{},"Unfold")),v=_(M,()=>{g=!0,m(0),t.throttle=-1},()=>{g=!1,t.throttle=0}),w=_(y,()=>{t.boost=!0},()=>{t.boost=!1});for(let[A,R]of[[S,"lower"],[b,"fold"]])A.addEventListener("click",()=>{i.fire(R),navigator.vibrate?.(12)});function E(){r!==null&&(r=null,n.classList.remove("on")),g=!1,d=null,v(),w(),a(0),m(0),t.boost=!1}return i.on("touchrelease",E),{el:ot("div",{class:"touch"},s,b,ot("div",{class:"t-right"},ot("div",{class:"t-acts"},y,S),ot("div",{class:"t-pedals"},f,M))),reset:E,update(A){let R=A.targetUnfold??1,C=A.targetLower??A.lower>.5;ze(S.firstChild,C?"Lift":"Lower"),ze(b.firstChild,R?"Fold":"Unfold"),b.hidden=!A.def?.sections?.some(P=>P.hinge!=null),S.classList.toggle("ready",!!R&&!C),b.classList.toggle("ready",!R)}}}var lh=i=>i===5||i===10||i===25||i>=50&&i%50===0,Ws=i=>(i.turns??1)>=.97&&i.label!=="ARC",ch=i=>i>=.92?3:i>=.75?2:i>=.5?1:0,zm=i=>(1-i)*Lr.lineTol;var Om={25:"A quarter done",50:"Half the field",75:"Three quarters done",90:"Nearly there"},Bm={off:"Assist off",soft:"Soft assist",gps:"GPS assist"},uM={keyboard:{drive:"W",unfold:"F",lower:"Space",lapse:"Shift",steer:"A D"},gamepad:{drive:"RT",unfold:"X",lower:"A",lapse:"RB",steer:"Stick"},touch:{}};function Hm(i){let t=i.input,e=ot("b",{class:"pct"},"0"),n=ot("span",{class:"left-note"}),s=ot("div",{class:"map-slot"}),r=ot("div",{class:"streak"},ot("span"),ot("b")),o=ot("div",{class:"plan"},ot("div",{class:"progress",role:"img","aria-label":"Field progress"},e,ot("span",{class:"unit"},"%"),ot("span",{class:"tilled"},"tilled")),s,n,r),a=Array.from({length:21},(ft,Xt)=>{let Pt=10+Xt*10,V=Xt%5===0;return`<path d="M${Pt} 6v${Xt===10?0:V?13:7}"/>`}).join(""),l=ot("div",{class:"gauge",role:"img","aria-label":"Line accuracy",html:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" aria-hidden="true"><rect x="1" y="5" width="218" height="20" rx="2" fill="#f6ead0" stroke="#211610" stroke-width="2"/><rect x="104" y="6" width="12" height="18" fill="var(--gold)"/><g stroke="#211610" stroke-width="1.2">${a}</g></svg><i class="needle"></i>`}),c=ot("div",{class:"gauge-read"}),h=ot("span",{class:"tick","aria-hidden":"true",html:'<svg viewBox="0 0 26 26" fill="none"><path d="M4 14l6 7L22 5" stroke="#211610" stroke-width="8.5"/><path d="M4 14l6 7L22 5" stroke="currentColor" stroke-width="4"/></svg>'});l.append(c,h);function f(ft){I=X+.8,N=Math.max(N,I),on(h,"best",ft===3),h.classList.remove("pop"),h.offsetWidth,h.classList.add("pop")}let d=ot("div",{class:"say",role:"status","aria-live":"polite"}),u=ot("div",{class:"prompt"}),p=ot("div",{class:"centre"},l,ot("div",{class:"slot"},d,u)),x=ot("b",{class:"num"},"0"),m=ot("span",{class:"lapse","aria-hidden":"true"}),g=ot("div",{class:"rig-slot"}),_=ot("span",{class:"rig-state"}),M=ot("span",{class:"lamp"},"Cruise"),y=ot("span",{class:"lamp on"}),S=ot("div",{class:"dash"},ot("div",{class:"dash-rig"},g,_),ot("div",{class:"dash-row"},ot("span",{class:"speed"},x,ot("small",{},"km/h")),m),ot("div",{class:"dash-row lamps"},y,M)),b=ot("button",{type:"button",class:"icon","aria-label":"Pause",title:"Pause (Esc)",html:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" fill="currentColor"/></svg>',onclick:()=>{b.blur(),i.pause?i.pause():t?.fire("pause")}}),v=t?.touch?km(t):null,w=ot("div",{class:"screen hud"},o,p,S,b,v?.el),E=null,T=null,A=null,R=null,C=0,P=0,L=0,N=0,I=0,D=0,k=!1,z=Or.get("longest",0),G=Or.get("longest",0),X=0,q=performance.now(),B=null,Z="",tt=null,et=Or.get("learnt",{}),nt=null,mt=0,Et=0,rt=0,ht=0,_t=0;function vt(ft){let Xt=innerWidth<700||innerHeight<520;ft.field&&(A!==(ft.field.def??ft.fieldDef)||Xt!==tt)&&(A=ft.field.def??ft.fieldDef,E=A?new Hr(A,Xt?96:150,innerHeight<520?150:Xt?128:196):null,s.replaceChildren(...E?[E.el]:[])),(R!==ft.implement.def||Xt!==tt)&&(R=ft.implement.def,T=R?Nm(R,Xt?132:188,Xt?60:74):null,g.replaceChildren(...T?[T.el]:[])),tt=Xt}function Wt(ft,Xt="",{rank:Pt=1,glyph:V=null,lit:Zt=3,ms:zt=1700,perfect:Dt=!1,small:dt=!1}={}){C>X&&Pt<L&&X-P<.9||(L=Pt,P=X,C=X+zt/1e3,d.replaceChildren(ot("div",{class:`decal${Dt?" perfect":""}${dt?" small":""}`},V?ot("span",{class:"glyph",html:Rm(V,Zt)}):null,ot("span",{class:"words"},ot("strong",{},ft),Xt?ot("span",{class:"sub"},Xt):null))),on(w,"talking",!0))}let Bt=()=>{let ft=wt?.multiplier;return ft>1.01?`${+ft.toFixed(1)}\xD7 streak`:""},wt=null;function j(ft,Xt,Pt){let V=ft.implement,Zt=V.targetUnfold??1,zt=Xt>4,Dt=V.def?.sections?.some(Gt=>Gt.hinge!=null);Zt&&Dt&&Mt("unfold"),(V.working||V.targetLower)&&Mt("lower"),zt&&(rt+=Pt),rt>1.5&&Mt("drive"),V.working&&zt&&(Et+=Pt),Math.abs(ft.vehicle.steer??0)>.08&&zt&&(ht+=Pt),ht>1&&Mt("steer"),t?.sample&&Z!==""&&(_t+=Pt),_t>1&&Mt("lapse");let jt=Dt&&Object.values(V.wings??{}).some(Gt=>Gt.t>.002&&Gt.t<.998)?null:!Zt&&Dt?et.unfold&&X<20?null:"unfold":V.targetLower??V.working?et.drive?!et.steer&&Et>3?"steer":!et.lapse&&Et>7?"lapse":null:"drive":et.lower?null:"lower",Tt=jt&&`${jt}/${t?.device??"keyboard"}`;Tt!==nt&&(nt=Tt,mt=X,It(jt)),on(u,"on",!!jt&&X-mt>.35&&C<=X)}function Mt(ft){et[ft]||(et[ft]=1,Or.set("learnt",et))}function It(ft){if(!ft)return;let Xt=t?.device??"keyboard",Pt=uM[Xt]?.[ft],V=Pt?Pt.split(" ").map(Dt=>ot("kbd",{},Dt)):[],Zt=R?.name??"implement",zt={drive:["Hold "," to pull away","Push the throttle up"],unfold:["Press ",` to unfold the ${Zt}`,"Tap Unfold to open the wings"],lower:["Press "," to drop it in","Tap Lower to drop it in"],steer:[Pt==="Stick"?"":"Tap "," to trim, hold to turn","Slide your left thumb to steer"],lapse:["Hold "," for timelapse","Hold Timelapse to speed up"]}[ft];u.replaceChildren(...V.length?[zt[0],...V,zt[1]]:[zt[2]])}return{el:w,first:null,reset(){E=null,A=null,C=0,d.replaceChildren(),on(w,"talking",!1),Et=rt=ht=_t=0,nt=null,B=null,X=0,N=I=0,G=z,h.classList.remove("pop"),v?.reset()},releaseTouch(){v?.reset()},frame(ft){let Xt=performance.now(),Pt=Math.min(.25,(Xt-q)/1e3);q=Xt,X+=Pt;let{sim:V}=ft;if(!V)return;vt(V);let Zt=V.implement,zt=V.vehicle,Dt=V.field.progress??0;wt=V.score?.stats,ze(e,V.finished||Dt>=.99995?"100":Dt>.99?(Math.floor(Dt*1e3)/10).toFixed(1):String(Math.floor(Dt*100)));let dt=Dt>.9&&Dt<1&&!V.finished?V.field.remainingPatches?.():null;E?.update(V.field,Zt,(Zt.def?.width??8)/2),E?.markers(zt,dt,.5+.5*Math.sin(X*4),R?.color??"#c81e5a"),ze(n,dt?.length?`${dt.length} ${dt.length===1?"patch":"patches"} left`:"");let jt=wt?.streak??0;on(r,"on",jt>=2),jt>=2&&(ze(r.firstChild,`${jt} in a row`),ze(r.lastChild,`${+(wt.multiplier??1).toFixed(1)}\xD7`)),T?.update(Zt);let Tt=Zt.wings?Object.values(Zt.wings):[],Gt=Tt.some(ct=>ct.t>.002&&ct.t<.998),O=Zt.targetUnfold??1;ze(_,Gt?O?"Unfolding":"Folding":!O&&Tt.length?"Folded":Zt.working?"Working":Zt.targetLower?"Lowered":"Raised"),on(_,"live",Zt.working),ze(x,String(Math.round(ft.speedKmh??0)));let F=ft.timeScale??1,K=F>1.06?`${F.toFixed(1)}\xD7`:"";Z=K,on(m,"on",!!K),K&&ze(m,K),on(w,"boosting",F>1.5),ze(y,Bm[ft.assist]??"Assist off"),on(y,"on",ft.assist!=="off"),on(M,"on",ft.cruise),B!==null&&B!==ft.assist&&Wt(Bm[ft.assist]??"","",{rank:1,ms:1100,small:!0}),B=ft.assist;let ut=V.assist?.state;if(ut?.tracking&&Zt.working&&Math.abs(ut.dev)<.9){D=N>X?D+(ut.dev-D)*(1-Math.exp(-Pt/.07)):ut.dev,N=Math.max(N,X+.5);let ct=Math.round(Math.abs(D)*100);k=ct<=(k?4:3),Em(l,"--x",`${Math.round(ri(ut.side==="L"?-D:D,-.5,.5)*400)/2}px`),ze(c,k?"Spot on":`${ct} cm ${D>0?"overlap":"gap"}`),on(l,"perfect",k)}on(l,"on",N>X),C&&C<=X&&(C=0,L=0,on(w,"talking",!1)),j(V,ft.speedKmh??0,Pt),v&&v.update(Zt)},event(ft){let Xt=ri(ft.quality??0,0,1),Pt=ch(Xt),V=Pt===3&&(ft.type==="corner"||ft.type==="orbit"&&Ws(ft));if(ft.type==="line"){let Zt=ft.streak??wt?.streak??0,zt=G>=5&&Zt===G+1;(zt||lh(Zt))&&(V=!0,Wt(zt?"Your longest streak":`${Zt} good lines`,`Last one ${Math.round(zm(Xt)*100)} cm off, ${Bt()}`,{rank:2,glyph:"line",lit:Pt,perfect:Pt===3})),Zt<2&&(G=z),Zt>z&&Or.set("longest",z=Zt),Pt>=2&&f(Pt)}else ft.type==="corner"?Pt===3?Wt("Square corner",Bt(),{rank:3,glyph:"corner",perfect:!0}):Wt(Pt===2?"Tidy corner":"Corner filled","",{rank:1,glyph:"corner",lit:Pt,small:!0,ms:1300}):ft.type==="orbit"?Ws(ft)?Pt===3?Wt("Perfect orbit",Bt(),{rank:4,glyph:"orbit",perfect:!0,ms:2300}):Wt(Pt===2?"Clean orbit":Pt===1?"Orbit closed":"Wide orbit","",{rank:2,glyph:"orbit",lit:Pt,small:!0,ms:1500}):Pt>=2&&f(Pt):ft.type==="bump"&&(ft.speed??1)>.6?Wt("Mind the pole","",{rank:1,ms:1200,small:!0}):ft.type==="milestone"&&Om[ft.pct]?Wt(Om[ft.pct],"",{rank:2,ms:1800}):ft.type==="complete"&&Wt("Field finished","",{rank:9,ms:4e3,perfect:!0});t?.device==="touch"&&(V||ft.type==="wing-down"||ft.type==="lower")&&navigator.vibrate?.(V?[10,40,18]:14)}}}var dM=[["W S","Drive, brake and reverse"],["A D","Steer"],["F","Fold or unfold"],["Space","Lower or lift"],["Shift","Hold for timelapse"],["X","Cruise"],["C","Camera"],["G","Steering assist"],["R","Back to the start"],["M","Sound"]],fM=[["RT LT","Drive, brake and reverse"],["Stick","Steer"],["X","Fold or unfold"],["A","Lower or lift"],["RB","Hold for timelapse"],["B","Cruise"],["Y","Camera"],["Up","Steering assist"],["View","Back to the start"],["L3","Sound"]],pM=[["Left thumb","Slide to steer"],["Throttle","Stays where you leave it"],["Brake","Hold to stop, then reverse"],["Lower","Drop or lift the implement"],["Timelapse","Hold to speed up"]];function Gm(i){let t=ot("button",{type:"button",class:"btn go",onclick:()=>i.resume()},"Resume"),e=Ud("Restart field","Lose this field?",()=>i.restart()),n=Ud("Change machine","Leave this field?",()=>i.menu()),s=ah("Steering assist",[["off","Off"],["soft","Soft"],["gps","GPS"]],h=>i.setAssist(h)),r=ah("Graphics",[["low","Fast"],["high","Fine"]],h=>{i.setQuality(h),ze(a,"Graphics change when you next start a field.")}),o=ah("Sound",[["on","On"],["off","Off"]],h=>i.setMuted(h==="off")),a=ot("p",{class:"note",role:"status"}),l=ot("dl",{class:"keys"});return{el:ot("div",{class:"screen pause",role:"dialog","aria-modal":"true","aria-label":"Paused"},ca("three","Paused",ot("div",{class:"col acts"},ot("h1",{},"Paused"),t,e,n),ot("div",{class:"col settings"},s.el,r.el,o.el,a),ot("div",{class:"col"},ot("h2",{class:"kind"},"Controls"),l))),first:t,sync(h){e.disarm(),n.disarm(),s.set(h?.assist??i.assist??"soft"),r.set(i.quality??"high"),this.sound(i.muted),ze(a,"");let f=i.input?.device,d=f==="touch"?pM:f==="gamepad"?fM:dM;l.replaceChildren(...d.map(([u,p])=>ot("div",{},ot("dt",{},f==="touch"?u:u.split(" ").map(x=>ot("kbd",{},x))),ot("dd",{},p))))},sound(h){o.set(h?"off":"on")}}}var Vm=i=>Array.isArray(i)?i.length:typeof i=="object"&&i?i.count??i.n??0:i??0,uh=i=>i==null||!Number.isFinite(i)?null:ri(i>1.5?i/100:i,0,1),hh=i=>i==null?"n/a":`${Math.round(i*100)}%`,mM=i=>{i=Math.max(0,Math.round(i||0));let t=Math.floor(i/60);return t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`:`${t}:${String(i%60).padStart(2,"0")}`};function gM(i,t){let e=uh(i.lineAccuracy)??.8,n=uh(i.efficiency)??.8,s=[...t.orbits,...t.corners].sort((a,l)=>l-a).slice(0,8),r=s.length?s.reduce((a,l)=>a+l,0)/s.length:e,o=.45*e+.35*n+.2*r;return{score:o,place:o>=.9?1:o>=.8?2:o>=.66?3:0}}function Wm(i){let t=ot("h1"),e=ot("p",{class:"blurb"}),n=ot("div",{class:"rosette"}),s=ot("dl",{class:"stats"}),r=ot("div",{class:"plot"}),o=ot("button",{type:"button",class:"btn go"}),a=ot("button",{type:"button",class:"btn",onclick:()=>i.restart()},"Till again"),l=ot("button",{type:"button",class:"btn",onclick:()=>i.replay()},"Watch timelapse"),c=ot("button",{type:"button",class:"btn quiet",onclick:()=>i.menu()},"Change machine"),h=null;return o.addEventListener("click",()=>i.start({fieldId:h})),{el:ot("div",{class:"screen complete",role:"dialog","aria-label":"Field finished"},ca("finish","Field finished",r,ot("div",{class:"col award"},n,ot("div",{},t,e)),s,ot("div",{class:"col acts"},o,l,a,c))),first:o,sync(d,u){let p=d?.sim,x=u.stats??p?.score?.stats??{},m=p?.implement?.def,g=p?.field?.def??p?.fieldDef??i.fields[0],{place:_}=gM(x,u);n.innerHTML=Fm(m??{color:"#c81e5a",dark:"#6d0f31"},_),ze(t,["Field finished","First prize","Second prize","Third prize"][_]),ze(e,[`${g.name} is all turned. Straighter lines win ribbons.`,`${g.name}, worked like a champion.`,`${g.name}, very nearly flawless.`,`${g.name}, a good honest job.`][_]);let M=i.fields.findIndex(E=>E.id===g.id),y=i.fields[(M+1)%i.fields.length];h=y.id,ze(o,`Next: ${y.name}`);let S=[...u.orbits].sort((E,T)=>T-E).slice(0,3),b=Math.max(Vm(x.orbits),u.orbits.length),v=Math.max(Vm(x.corners),u.corners.length),w=[["Time",mM(x.time??p?.time)],["Line accuracy",hh(uh(x.lineAccuracy))],["Efficiency",hh(uh(x.efficiency))],["Overlap",x.overlapArea==null?"n/a":`${(x.overlapArea/1e4).toFixed(2)} ha`],["Corners",String(v)],[S.length?"Best orbits":"Orbits",S.length?[hh(S[0]),...S.slice(1).map(E=>ot("span",{class:"extra"},`  ${hh(E)}`))]:String(b)]];if(s.replaceChildren(...w.map(([E,T])=>ot("div",{},ot("dt",{},E),ot("dd",{},T)))),p?.field?.state){let E=new Hr(g,...innerWidth<700?[84,118]:innerHeight<520?[130,190]:[230,210]);E.refresh(p.field),u.track.length>2&&E.passes(u.track,m?.width??8),E.markers(null,null,0,""),r.replaceChildren(E.el)}}}}function Xm(i){let t=ot("button",{type:"button",class:"btn small",onclick:()=>(i.endReplay??i.menu)()},"Skip"),e=ot("i"),n=ot("b"),s=ot("div",{class:"screen replay"},ot("div",{class:"reel"},ot("span",{},"Timelapse "),n,ot("div",{class:"reel-bar"},e)),t),r=-1;return{el:s,first:t,frame(o){let a=Math.round((o.sim?.field?.progress??0)*200)/200;a!==r&&(r=a,e.style.transform=`scaleX(${a})`),ze(n,`${Math.round(o.timeScale??1)}\xD7`)}}}var qm={KeyW:"go",ArrowUp:"go",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost"},xM={Space:"lower",KeyF:"fold",KeyX:"cruise",KeyC:"camera",KeyG:"assist",KeyR:"reset",Escape:"pause",KeyP:"pause",KeyM:"mute"},vM=new Set(["pause","mute"]),$m={0:"lower",2:"fold",3:"camera",1:"cruise",8:"reset",9:"pause",12:"assist",10:"mute"},_M=i=>i<-1?-1:i>1?1:i;function yM(i,t=.09){let e=Math.abs(i);if(e<=t)return 0;let n=Math.min(1,(e-t)/(.97-t));return Math.sign(i)*(.38*n+.62*n*n*n)}function Gd(){try{return navigator.getGamepads?.()??[]}catch{return[]}}function bM(i){let t=i.target;return!t||t.nodeType!==1||!t.closest||i.code==="Escape"?!1:t.closest("input,select,textarea,[contenteditable]")?!0:!!t.closest('button,[role="button"],[role="radio"],a[href],summary')&&(i.code==="Space"||i.code==="Enter"||i.code.startsWith("Arrow"))}function Ym(i=window){let t=new Set,e=new Map,n={},s=[],r={steer:0,throttle:0,boost:!1},o={throttle:0,steer:0,brake:0,boost:!1,analog:!1,device:"keyboard"},a=!0,l=!0,c=!1,h=!0,f=i.document??i.ownerDocument??document,d=f.defaultView??window,u=(b,v)=>{let w=e.get(b);if(w)for(let E of[...w])E(v)},p=(b,v)=>{(a||vM.has(b))&&u(b,v)};function x(b){o.device!==b&&(o.device=b,u("device",b))}let m=b=>{for(let v of t)if(qm[v]===b)return!0;return!1};function g(){r.steer=r.throttle=0,r.boost=!1,u("touchrelease")}function _(){t.clear(),g(),h=!0,M(!1)}function M(b){b!==c&&(c=b,u("timelapse",b))}let y=(b,v,w,E)=>{b.addEventListener(v,w,E),s.push(()=>b.removeEventListener(v,w,E))};y(i,"keydown",b=>{if(b.ctrlKey||b.metaKey||b.altKey||bM(b))return;let v=qm[b.code],w=xM[b.code];!v&&!w||(a&&b.preventDefault(),!b.repeat&&(x("keyboard"),v?a&&t.add(b.code):p(w)))}),y(i,"keyup",b=>{t.delete(b.code),b.key==="Shift"&&(t.delete("ShiftLeft"),t.delete("ShiftRight")),b.key==="Meta"&&t.clear()}),y(d,"blur",_),y(f,"visibilitychange",()=>{f.hidden&&_()}),y(i,"wheel",b=>{!a||b.ctrlKey||b.target?.closest?.("[data-scroll]")||(b.preventDefault(),p("zoom",Math.max(-.3,Math.min(.3,b.deltaY*(b.deltaMode===1?33:b.deltaMode===2?400:1)*.001))))},{passive:!1}),y(i,"pointerdown",b=>{b.pointerType==="touch"&&x("touch")},{passive:!0}),y(i,"contextmenu",b=>{a&&b.preventDefault()});function S(){let b=Gd(),v=null;for(let P of b)if(P&&P.connected&&(!v||P.mapping==="standard")&&(v=P,P.mapping==="standard"))break;if(!v)return null;let w=P=>v.buttons[P]?.value??0;for(let P in $m){let L=w(P)>.5;L&&!n[P]&&!h&&(x("gamepad"),p($m[P])),n[P]=L}h=!1;let E=yM(v.axes[0]??0),T=w(15)>.5?.22:w(14)>.5?-.22:0,A=w(7),R=w(6),C=Math.abs(v.axes[3]??0)>.25?v.axes[3]:0;return(E||T||A>.05||R>.05)&&x("gamepad"),C&&p("zoom",C*.02),{steer:E||T,throttle:(A>.04?A:0)-(R>.04?R:0),boost:w(5)>.5||w(4)>.5}}return{touch:r,get enabled(){return a},get device(){return o.device},sample(){let b=S();if(!a)return o.throttle=o.steer=o.brake=0,o.boost=!1,o;let v=(m("right")?1:0)-(m("left")?1:0),w=(m("go")?1:0)-(m("back")?1:0),E=l?r:null;return v||m("left")?(o.steer=v,o.analog=!1):b?.steer?(o.steer=b.steer,o.analog=!0):E?.steer?(o.steer=E.steer,o.analog=!0):(o.steer=0,o.analog=o.device!=="keyboard"),o.throttle=_M(w||b?.throttle||E?.throttle||0),o.brake=0,o.boost=m("boost")||!!b?.boost||!!E?.boost,M(o.boost),o},on(b,v){return e.has(b)||e.set(b,new Set),e.get(b).add(v),()=>e.get(b).delete(v)},fire:p,setTouch(b){l=!!b,b||g()},setEnabled(b){b=!!b,b!==a&&(b||_(),a=b,h=!0)},releaseAll:_,dispose(){_();for(let b of s)b();e.clear()}}}function Zm(i,t){let e=0,n=null,s=0,r=l=>!l.disabled&&l.offsetParent!==null&&l.getClientRects().length;function o(l,c){let h=[...i().querySelectorAll("button,a[href]")].filter(r);if(!h.length)return;let f=document.activeElement;if(!h.includes(f)){h[0].focus();return}let d=f.getBoundingClientRect(),u=d.left+d.width/2,p=d.top+d.height/2,x=null,m=1e9;for(let g of h){if(g===f)continue;let _=g.getBoundingClientRect(),M=_.left+_.width/2-u,y=_.top+_.height/2-p,S=M*l+y*c,b=Math.abs(M*c)+Math.abs(y*l);if(S<6)continue;let v=S+b*2.4;v<m&&(m=v,x=g)}x&&(x.focus(),x.scrollIntoView({block:"nearest"}),x.getAttribute("role")==="radio"&&x.parentElement===f.parentElement&&x.click())}function a(l){e=requestAnimationFrame(a);let c=null;for(let p of Gd())if(p?.connected){c=p;break}if(!c)return;let h=p=>c.buttons[p]?.pressed,f=(h(15)?1:0)-(h(14)?1:0)||(Math.abs(c.axes[0])>.55?Math.sign(c.axes[0]):0),d=(h(13)?1:0)-(h(12)?1:0)||(Math.abs(c.axes[1])>.55?Math.sign(c.axes[1]):0),u={a:h(0),b:h(1),m:h(9),d:f||d?`${f},${d}`:""};if(n){if(u.a&&!n.a){let p=document.activeElement;p&&i().contains(p)?p.click():o(0,0)}(u.b&&!n.b||u.m&&!n.m)&&t(u.m&&!n.m),u.d&&(u.d!==n.d||l>s)&&(s=l+(u.d!==n.d?380:130),Math.abs(f)>Math.abs(d)||!d?o(f,0):o(0,d))}n=u}return{start(){n=null,e||(e=requestAnimationFrame(a))},stop(){cancelAnimationFrame(e),e=0}}}function Km(i,t){let e=ot("style",{id:"fauramin-ui"});e.textContent=wm,document.getElementById(e.id)||document.head.append(e);let n=ot("div",{class:"fm"});i.append(n);let s=T=>{T&&(n.style.setProperty("--paint",T.color),n.style.setProperty("--paint-dark",T.dark),n.style.setProperty("--paint-ink",oh(T.color)))},r=Um(t,s),o=Hm(t),a=Gm(t),l=Wm(t),c=Xm(t),h={title:r,hud:o,pause:a,complete:l,replay:c};for(let T in h)h[T].el.inert=!0,n.append(h[T].el);let f=ot("button",{type:"button",class:"icon mute",onclick:()=>{t.setMuted(!t.muted),y()}});r.el.append(f);let d=window.FAURAMIN_VERSIONS_URL;d&&window.top===window&&r.el.append(ot("a",{class:"past",href:d},"Versions"));let u='<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/>',p=null,x=null,m=null,g=_();function _(){return{orbits:[],corners:[],stats:null,track:[]}}function M(T){let A=g.track,R=A[A.length-1];if(!T?.working){R&&A.push(null);return}(!R||Math.hypot(T.x-R.x,T.z-R.z)>1.5)&&A.length<12e3&&A.push({x:T.x,z:T.z})}function y(){let T=!!t.muted;T!==p&&(p=T,f.innerHTML=`${u}${T?'<path d="M13 8l4 4M17 8l-4 4"/>':'<path d="M13 7.4q2 2.6 0 5.2M15.4 5.2q3.6 4.8 0 9.6"/>'}</svg>`,f.setAttribute("aria-label",T?"Turn sound on":"Turn sound off"),a.sound(T))}let S=Zm(()=>h[x].el,T=>{x==="pause"?t.resume():x==="replay"?t.endReplay?.():x==="title"&&T&&r.first.click()}),b=matchMedia("(pointer: coarse)").matches;on(n,"touching",b),t.input?.on?.("device",T=>on(n,"touching",T==="touch")),addEventListener("keydown",T=>{T.code==="Enter"&&!T.repeat&&x&&x!=="hud"&&(!document.activeElement||document.activeElement===document.body)&&(T.preventDefault(),h[x].first?.click())});let v={el:n,get inset(){return h[x]?.el.querySelector(".shelf")?.offsetHeight??0},get screen(){return x},get choice(){return r.choice},show(T){if(!h[T])return;let A=x;x=T,T==="hud"&&(A!=="pause"&&(g=_(),o.reset()),s(m?.sim?.implement?.def??r.selected().i)),A==="hud"&&T!=="hud"&&o.releaseTouch(),T==="title"?r.sync():r.stop(),T==="pause"&&a.sync(m),T==="complete"&&l.sync(m,g);for(let R in h){let C=R===T;h[R].el.classList.toggle("show",C),h[R].el.inert=!C}t.input?.setEnabled?.(T==="hud"),T==="hud"?document.activeElement?.blur?.():h[T].first?.focus({preventScroll:!0}),T==="hud"?S.stop():S.start(),y()},frame(T){m=T,y(),x==="hud"?(T.sim?.implement?.def&&E(T.sim.implement.def),M(T.sim?.implement),o.frame(T)):x==="replay"&&c.frame(T)},event(T){T.type==="orbit"&&Ws(T)?g.orbits.push(T.quality??0):T.type==="corner"?g.corners.push(T.quality??0):T.type==="complete"&&(g.stats=T.stats?{...T.stats}:null),x==="hud"&&o.event(T)}},w=null;function E(T){T!==w&&(w=T,s(T))}return v}function dh(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var Wd=(i,t)=>{let e=i.createBuffer(1,t.length,i.sampleRate);return e.copyToChannel(t,0),e};function Xd(i,t){let e=0,n=0;for(let r of i)n+=r;n/=i.length;for(let r=0;r<i.length;r++)i[r]-=n,e+=i[r]*i[r];let s=t/Math.sqrt(e/i.length||1);for(let r=0;r<i.length;r++)i[r]*=s;return i}function Jm(i,t,e,n){let s=i.sampleRate,r=dh(n),o=120/t,a=Math.max(4,Math.round(1.7/o)),l=Math.round(a*o*s),c=new Float32Array(l),h=Math.round(.11*s),f=[];for(let x=0;x<6;x++){let m=new Float32Array(h),g=1+(r()-.5)*.07,_=r()*.3,M=0,y=0,S=0;for(let b=0;b<h;b++){let v=b/s,w=1-Math.exp(-v/.0012),E=0;E+=.5*Math.exp(-v/.026)*Math.sin(6.2832*58*g*v+_),E+=(.6+.2*e)*Math.exp(-v/.017)*Math.sin(6.2832*104*g*v),E+=(.75+.5*e)*Math.exp(-v/.0105)*Math.sin(6.2832*193*g*v),E+=(.5+.75*e)*Math.exp(-v/.0075)*Math.sin(6.2832*371*g*v+1),E+=(.16+.5*e)*Math.exp(-v/.0048)*Math.sin(6.2832*720*g*v);let T=r()*2-1;M+=.32*(T-M);let A=2*Math.sin(3.1416*1900/s);y+=A*S,S+=A*(T-y-.35*S),E+=(.5-.1*e)*Math.exp(-v/.0034)*S*.9+(.06+.22*e)*Math.exp(-v/.02)*M,m[b]=E*w}f.push(m)}let d=[1,.9,1.06,.86,1.03,.95],u=a*6,p=l/u;for(let x=0;x<u;x++){let m=d[x%6]*(1+(r()-.5)*(.14-.05*e)),g=Math.round(x*p+(r()-.5)*p*.03+(x%6-2.5)*p*.008),_=f[x*5%6];for(let M=0;M<h;M++){let y=(g+M+l)%l;c[y]+=_[M]*m}}return Wd(i,Xd(c,.2))}function fh(i,t,e,n){let s=Math.round(t*i.sampleRate),r=Math.round(.12*i.sampleRate),o=dh(n),a=new Float32Array(s+r),l=0,c=0,h=0;for(let d=0;d<s+r;d++){let u=o()*2-1;e==="white"?a[d]=u:e==="brown"?(l=l*.996+u*.06,a[d]=l):(l=.99765*l+u*.099,c=.963*c+u*.2965,h=.57*h+u*1.0527,a[d]=l+c+h+u*.1848)}let f=a.slice(0,s);for(let d=0;d<r;d++){let u=d/r;f[d]=a[d]*Math.sqrt(u)+a[s+d]*Math.sqrt(1-u)}return Wd(i,Xd(f,.2))}function jm(i,t,e){let n=i.sampleRate,s=Math.round(t*n),r=dh(e),o=new Float32Array(s);for(let a=0;a<t*330;a++){let l=r()<.09,c=l?130+r()*190:420+r()*r()*2600,h=l?.014+r()*.012:.0015+r()*.005,f=(l?1.5:.75)*r()**1.6,d=Math.floor(r()*s),u=Math.round(h*6*n),p=r();for(let x=0;x<u;x++){let m=x/n;o[(d+x)%s]+=f*Math.exp(-m/h)*(Math.sin(6.2832*c*m)*(1-p*.6)+(r()*2-1)*p)}}return Wd(i,Xd(o,.2))}function Qm(i){let t=i.sampleRate,e=Math.round(1.5*t),n=i.createBuffer(2,e,t);for(let s=0;s<2;s++){let r=dh(91+s),o=n.getChannelData(s),a=0;for(let l=0;l<e;l++){let c=l/t;a+=(.34-.2*(c/1.5))*(r()*2-1-a),o[l]=c<.012?0:a*Math.exp(-c/.33)*.5}for(let l of[.031,.067,.113])o[Math.round((l+s*.004)*t)]+=.22}return n}var MM=750,SM=2150,us=[800,1300,2e3],gn=(i,t=0,e=1)=>i<t?t:i>e?e:i,wM=(i,t,e)=>i+(t-i)*e,EM=[0,2,4,7,9],bi=i=>293.66*2**((EM[(i%5+5)%5]+12*Math.floor(i/5))/12);function tg(i={}){let t=i.ctx??null,e=null,n=!1,s=!1,r=0,o=0,a=0,l=.5,c=0,h=0,f=0,d=0,u=0,p=-1,x=new WeakMap;function m(I,D,k=.06){let z=x.get(I);z!==void 0&&Math.abs(z-D)<Math.max(1e-4,Math.abs(D)*.004)||(x.set(I,D),I.setTargetAtTime(D,t.currentTime,k))}let g=(I,D)=>{let k=t.createGain();return k.gain.value=I,D&&k.connect(D),k},_=(I,D,k,z,G)=>{let X=t.createBiquadFilter();return X.type=I,X.frequency.value=D,X.Q.value=k,G!=null&&(X.gain.value=G),z&&X.connect(z),X},M=(I,D,k=0)=>{let z=t.createBufferSource();return z.buffer=I,z.loop=!0,z.connect(D),z.start(0,k),z};function y(){let I=t.createWaveShaper(),D=new Float32Array(1025);for(let st=0;st<=1024;st++){let at=st/512-1,pt=Math.abs(at);D[st]=Math.sign(at)*(pt<.7?pt:.7+.22*Math.tanh((pt-.7)/.22))}I.curve=D,I.connect(t.destination);let k=t.createDynamicsCompressor();k.threshold.value=-12,k.knee.value=9,k.ratio.value=10,k.attack.value=.004,k.release.value=.22,k.connect(I);let z=_("highpass",42,.7,k),G=g(0,z),X=t.createConvolver();X.normalize=!1,X.buffer=Qm(t),X.connect(g(.16,G));let q=g(0,G),B=g(1,G),Z=g(1,G),tt=g(.62,G),et=g(.42,G),nt=g(1,G);tt.connect(g(.35,X)),et.connect(g(.9,X)),q.connect(g(.12,X));let mt=_("lowpass",900,.5,q),Et=_("peaking",260,.9,mt,4),rt=_("lowshelf",110,.7,Et,0),ht=[];us.forEach((st,at)=>{for(let pt of[0,1]){let kt=g(0,rt);ht.push({r:st,i:at,L:pt,g:kt,s:M(Jm(t,st,pt?.95:.12,11+at*7+pt*3),kt,at*.13)})}});let _t=fh(t,2.3,"white",5),vt=fh(t,3.7,"pink",6),Wt=fh(t,4.3,"brown",7),Bt=jm(t,3.1,8),wt=g(0,q),j=t.createOscillator();j.type="sine",j.connect(wt),j.start();let Mt=_("bandpass",2400,9,g(1.4,wt));M(_t,Mt);let It=g(0,q),ft=_("bandpass",700,.8,It);M(vt,ft,1.1);let Xt=g(0,B),Pt=_("lowpass",130,.8,Xt);M(Wt,Pt);let V=g(0,B),Zt=_("lowpass",1500,.4,_("highpass",170,.4,V)),zt=M(Bt,Zt),Dt=g(0,B),dt=_("bandpass",620,.7,Dt);M(vt,dt,.6);let jt=g(0,B),Tt=_("bandpass",4300,.6,jt);M(_t,Tt,.9);let Gt=g(0,Z),O=_("bandpass",520,1.3,Gt),F=[1,2.004,3.01].map((st,at)=>{let pt=t.createOscillator();return pt.type=at?"triangle":"sawtooth",pt.frequency.value=220*st,pt.connect(g([.5,.45,.2][at],O)),pt.start(),{o:pt,m:st}}),K=g(0,Z),ut=_("bandpass",2900,1.2,K);M(_t,ut,1.4);let ct=g(0,nt),yt=_("lowpass",420,.3,_("highpass",90,.4,ct));M(vt,yt,2);let bt=g(0,nt);M(vt,_("bandpass",2600,.5,bt),.3),e={master:G,engine:q,tone:mt,chest:rt,layers:ht,whG:wt,whistle:j,whB:Mt,intakeG:It,intake:ft,rumG:Xt,rum:Pt,tearG:V,tear:Zt,crumb:zt,ripG:Dt,rip:dt,strawG:jt,pumpG:Gt,pumpF:O,pump:F,hissG:K,windG:ct,wind:yt,leafG:bt,fx:tt,bells:et,amb:nt,white:_t,pink:vt},G.gain.setTargetAtTime(n?0:.56,t.currentTime,.25),a=t.currentTime+1.5}let S=(I,D,k,z,G)=>{I.gain.setValueAtTime(1e-4,D),I.gain.linearRampToValueAtTime(z,D+k),I.gain.exponentialRampToValueAtTime(1e-4,D+k+G)};function b(I,D,k,z,G,{type:X="sine",to:q,a:B=.002,glide:Z=G}={}){let tt=t.createOscillator(),et=g(0,I);tt.type=X,tt.frequency.setValueAtTime(k,D),q&&tt.frequency.exponentialRampToValueAtTime(q,D+Z),S(et,D,B,z,G),tt.connect(et),tt.start(D),tt.stop(D+B+G+.05)}function v(I,D,k,z,G,X,q,{to:B,a:Z=.001,src:tt=e.white}={}){let et=t.createBufferSource(),nt=g(0,I),mt=_(k,z,G,nt);et.buffer=tt,et.loop=!0,B&&(mt.frequency.setValueAtTime(z,D),mt.frequency.exponentialRampToValueAtTime(B,D+q)),S(nt,D,Z,X,q),et.connect(mt),et.start(D,Math.random()*1.5),et.stop(D+Z+q+.05)}let w=(I,D,k=1)=>[187,331,524,811,1290,2070].forEach((z,G)=>b(e.fx,I,z*k*(1+(Math.random()-.5)*.02),D*[.2,.17,.12,.08,.05,.03][G],[.5,.42,.3,.22,.15,.09][G]));function E(I,D=1){b(e.fx,I,128,.85*D,.24,{to:44,glide:.12}),v(e.fx,I,"lowpass",1100,.7,.5*D,.07),w(I,D),v(e.fx,I+.075,"bandpass",1500,2,.13*D,.05),w(I+.082,D*.3,1.13),v(e.fx,I+.15,"bandpass",1900,3,.06*D,.04)}function T(I){b(e.fx,I,86,.95,.3,{to:36,glide:.16}),v(e.fx,I,"lowpass",340,.6,.75,.16,{src:e.pink}),v(e.fx,I+.03,"bandpass",700,.6,.35,.28,{src:e.pink,a:.03}),w(I,.16,.8)}function A(I,D,k=1,z=.7){b(e.bells,I,D,.34*k,z),b(e.bells,I,D*2.001,.07*k,z*1.5,{a:.006}),b(e.bells,I,D*3.93,.1*k,z*.28),b(e.bells,I,D*9.2,.03*k,.05),v(e.bells,I,"bandpass",1300,1.5,.12*k,.018)}function R(I){let D=2+Math.floor(Math.random()*4),k=2500+Math.random()*1900,z=Math.random()>.5,G=.006+Math.random()*.009,X=t.createStereoPanner();X.pan.value=Math.random()*1.6-.8,X.connect(e.amb),C(X,D*.2+1);for(let q=0;q<D;q++)b(X,I+q*(.09+Math.random()*.05),k*(1+.05*q),G,.06+Math.random()*.05,{to:k*(z?1.28:.78),a:.012})}let C=(I,D)=>{i.ctx||setTimeout(()=>I.disconnect(),D*1e3)};function P(I,D){let k=t.currentTime,z=ch(D),G=I.type;if(G==="line"&&(r=I.streak??(z>=2?r+1:0)),G==="line"||G==="orbit"&&!Ws(I)){if(G==="line"&&lh(r)){[0,2,4].forEach((B,Z)=>A(k+Z*.085,bi(B+2),.75)),A(k+.27,bi(7),.5,1.3);return}z>=2&&k-p>.9&&(p=k,A(k,bi(o++%5),z===3?.26:.17,.4));return}if(!z)return;let X=Math.min(4,Math.floor(r/5)),q=z===3?1:.5;A(k,bi(X),q),z>=2&&A(k+.085,bi(X+2),q),G==="orbit"&&z>=2&&A(k+.18,bi(X+4),q,1),z===3&&A(k+(G==="corner"?.17:.3),bi(X+5),.5,1.3)}function L(I){[[0,4],[.17,3],[.34,2],[.62,4],[.79,5],[.96,7],[1.36,9]].forEach(([D,k],z)=>A(I+D,bi(k),z===6?1.05:.85,z===6?2:.8));for(let[D,k]of[[.05,146.83],[.05,220],[1.36,146.83],[1.36,220],[1.36,369.99]])b(e.bells,I+D,k,.13,D>1?2.6:1.3,{a:.09,type:"triangle"})}let N={get context(){return t},unlock(){if(!t){let I=globalThis.AudioContext??globalThis.webkitAudioContext;if(!I)return;try{t=new I({latencyHint:"interactive"})}catch{return}}e||y(),!s&&t.state==="suspended"&&t.resume&&!i.ctx&&t.resume().catch(()=>{})},frame(I){if(!e||s)return;let D=t.currentTime,k=gn(D-u,0,.1);if(k<.012)return;u=D;let z=I.mode==="title"||I.mode==="complete",G=I.mode==="complete",X=G?0:Math.abs(I.v||0),q=gn(((I.timeScale||1)-1)/3),B=I.working&&!G&&X>.15,Z=(Bt,wt,j)=>Bt+(wt-Bt)*(1-Math.exp(-k/j));f=Z(f,G?0:gn(I.rpm||0),.07),h=Z(h,G?0:gn(I.load||0,0,1.4),.1),c=Z(c,gn(f*(.35+.75*h)),h>c?.55:.3),d=Z(d,I.unfolding&&!G?1:0,I.unfolding?.12:.06);let tt=wM(MM,SM,f)*(1+.04*q),et=gn(h),nt=tt<=us[1]?gn((tt-us[0])/(us[1]-us[0])):1+gn((tt-us[1])/(us[2]-us[1]));for(let Bt of e.layers){let wt=gn(1-Math.abs(nt-Bt.i)),j=Math.sin(wt*1.5708)*(Bt.L?Math.sin(et*1.5708):Math.cos(et*1.5708));m(Bt.g.gain,j,.05),m(Bt.s.playbackRate,tt/Bt.r,.04)}let mt=gn(h-.55,0,.6)*gn(1.15-f);m(e.engine.gain,(z?.4:1)*(.17+.12*f+.13*et+.03*q)),m(e.tone.frequency,900+700*f+1900*et+600*q),m(e.chest.gain,8*mt-1,.12),m(e.whistle.frequency,1500+2300*c,.08),m(e.whB.frequency,1500+2300*c,.08),m(e.whG.gain,.03*c*c,.08),m(e.intake.frequency,420+700*f),m(e.intakeG.gain,.05+.16*f*(.4+.6*et));let Et=gn(X/9.5,0,1.3),rt=Math.sqrt(gn((I.width||10)/16,.2,1.5)),ht=B?Et**.7*rt:0,_t=1+.45*q,vt=z?.45:1;m(e.rumG.gain,vt*((B?.42*ht:.12*Et)*_t),.09),m(e.rum.frequency,95+70*Et+40*q),m(e.tearG.gain,vt*.76*ht*_t,.05),m(e.tear.frequency,900+1500*Et+1600*q),m(e.crumb.playbackRate,.72+.36*Math.min(1,Et)+.14*q),m(e.ripG.gain,vt*.36*ht*_t,.06),m(e.rip.frequency,420+330*Et+220*q),m(e.strawG.gain,vt*(.05*ht+.012*Et)*(1+q),.06);let Wt=205+120*f+46*d;for(let Bt of e.pump)m(Bt.o.frequency,Wt*Bt.m,.09);m(e.pumpF.frequency,Wt*2.3,.09),m(e.pumpG.gain,vt*.26*d,.04),m(e.hissG.gain,vt*.06*d,.04),l+=(Math.random()-.5)*k*.9+(.5-l)*k*.25,l=gn(l,.1,1),m(e.windG.gain,(.07+.13*l)*(1+.9*q+.3*Et),.3),m(e.wind.frequency,260+330*l+420*q,.3),m(e.leafG.gain,.012+.02*l*l,.4),D>a&&(a=D+1.8+Math.random()*5.5,q<.3&&R(D+.02))},event(I){if(!e||s||!I)return;let D=t.currentTime,k=gn(I.quality??0);switch(I.type){case"unfold-start":v(e.fx,D,"bandpass",2300,2,.3,.03),w(D,.22,1.5);break;case"wing-down":E(D,.9+Math.random()*.15);break;case"unfold-done":b(e.fx,D+.05,96,.4,.16,{to:60});break;case"fold-done":E(D,.5);break;case"lower":T(D);break;case"lift":v(e.hissG,D,"bandpass",1800,1,1.6,.3,{a:.05}),b(e.fx,D,190,.07,.38,{to:265,type:"triangle",a:.05}),w(D+.36,.12,.9);break;case"soil-enter":v(e.fx,D,"bandpass",480,.5,.5,.35,{a:.02,src:e.pink}),b(e.fx,D,64,.4,.22,{to:42});break;case"soil-exit":v(e.fx,D,"bandpass",900,.6,.16,.22,{a:.02,to:500,src:e.pink});break;case"line":case"corner":case"orbit":P(I,k);break;case"bump":{r=0;let z=gn((I.speed??2)/5,.2,1);E(D,.55*z),v(e.fx,D+.02,"bandpass",2700,9,.9*z,.42,{to:1250,a:.03}),v(e.fx,D+.05,"bandpass",3900,14,.6*z,.3,{to:2300,a:.04});break}case"flip":v(e.fx,D,"bandpass",2100,2,.22,.04),E(D+1.45,.6);break;case"milestone":A(D,bi(0),.8,1),A(D+.14,bi(3),.8,1.2);break;case"complete":L(D+.25);break}},setMuted(I){n=!!I,e&&e.master.gain.setTargetAtTime(n?0:.56,t.currentTime,.04)},suspend(){s=!0,t&&!i.ctx&&t.suspend().catch(()=>{})},resume(){s=!1,e&&t&&!i.ctx&&t.resume().catch(()=>{})},dispose(){t&&!i.ctx&&t.close().catch(()=>{}),t=e=null}};if(!i.ctx&&typeof addEventListener=="function"){let I=()=>{if(N.unlock(),t?.state==="running"||e)for(let D of["pointerdown","keydown"])removeEventListener(D,I,!0)};for(let D of["pointerdown","keydown"])addEventListener(D,I,!0)}return N}var qd=Math.PI/180;function TM({vfov:i,horizon:t,line:e,frac:n,aspect:s}){let r=Math.tan(i*qd/2),o=Math.atan((.5-t)*2*r),a=16/(n*2*r*s),l=Math.atan((e-.5)*2*r),c=a/Math.cos(l);return{up:c*Math.sin(o+l),back:c*Math.cos(o+l)+2.4,pitch:o/qd,fov:i}}var Xs=(i,t,e)=>i+(t-i)*e;function AM(i){let t=Math.min(1,Math.max(0,(i-.6)/.9));return TM({vfov:Xs(110,84,t),horizon:Xs(.2,.17,t),line:.53,frac:Xs(.405,.215,t),aspect:i})}var ua=[{id:"clip",lag:.055,rig:AM},{id:"near",lag:.09,rig:()=>({back:15,up:8,fov:68,pitch:24})},{id:"drone",lag:.12,rig:()=>({back:6,up:46,fov:60,pitch:82})}],Mi=(i,t,e,n)=>e<=0?t:t+(i-t)*Math.exp(-n/e),RM=i=>Math.atan2(Math.sin(i),Math.cos(i)),ph=class{constructor(t){this.camera=t,this.mode=0,this.zoom=1,this.zoomT=1,this.yaw=0,this.back=20,this.up=17.8,this.fov=110,this.pitch=40,this.kick=0,this.shake=0,this.dodge=new At,this.t=0,this.obstacles=[],this.cine=0,this.cineT=0}cycle(){return this.mode=(this.mode+1)%ua.length,ua[this.mode].id}addZoom(t){this.zoomT=Math.min(1.7,Math.max(.45,this.zoomT*Math.exp(t)))}snap(t){this.yaw=t.yaw;let e=ua[this.mode].rig(this.aspect??1.6);this.back=e.back,this.up=e.up,this.fov=e.fov,this.pitch=e.pitch,this.zoom=this.zoomT,this.dodge.set(0,0)}thump(t){this.shake=Math.min(1,this.shake+t)}update(t,e,{boost:n=0,aspect:s=1,reduced:r=!1}={}){this.t+=e;let o=this.camera,a=ua[this.mode].lag;this.aspect=s;let l=ua[this.mode].rig(s);this.back=Mi(this.back,l.back,.25,e),this.up=Mi(this.up,l.up,.25,e),this.fov=Mi(this.fov,l.fov,.25,e),this.pitch=Mi(this.pitch,l.pitch,.25,e),this.zoom=Mi(this.zoom,this.zoomT,.12,e),this.kick=Mi(this.kick,n,.3,e),this.yaw=this.yaw+RM(t.yaw-this.yaw)*(1-Math.exp(-e/(a/(1+n*3)))),this.cine=Mi(this.cine,this.cineT,.9,e);let c=this.yaw+this.cine*(.6+.22*Math.sin(this.t*.09)),h=Xs(this.back*this.zoom,19,this.cine),f=Xs(this.up*this.zoom,7,this.cine),d=t.x+Math.sin(c)*h,u=t.z+Math.cos(c)*h,p=0,x=0;for(let M of this.obstacles){let y=d-M.x,S=u-M.z,b=Math.hypot(y,S)||.001,v=5;if(b<v){let w=(1-b/v)**2*v,E=Math.cos(c),T=-Math.sin(c),A=y*E+S*T>=0?1:-1;p+=E*A*w,x+=T*A*w}}this.dodge.x=Mi(this.dodge.x,p,.12,e),this.dodge.y=Mi(this.dodge.y,x,.12,e),d+=this.dodge.x,u+=this.dodge.y,this.shake=Mi(this.shake,0,.16,e);let m=r?0:this.shake*.35;o.position.set(d+Math.sin(this.t*71)*m,f+Math.sin(this.t*93)*m,u);let g=Xs(this.pitch,13,this.cine)*qd;o.rotation.set(-g,c,0,"YXZ");let _=Xs(this.fov,s>1?58:74,this.cine)+this.kick*3;(Math.abs(o.fov-_)>.001||o.aspect!==s)&&(o.fov=_,o.aspect=s,o.updateProjectionMatrix()),o.updateMatrixWorld()}};var oi=1/120,$d=4,CM=24,ds=new URLSearchParams(location.search),mh=(i,t)=>i.find(e=>e.id===t)??i[0],fs={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin."+i,JSON.stringify(t))}catch{}}},qs=(i,t,e)=>i+(t-i)*e,eg=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e;function IM(){let i=document.getElementById("view"),t;try{t=new Mc({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{document.getElementById("fatal").style.display="grid";return}let e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new yn(62,1,.5,6e3),s=new ph(n),r=Ym(window),o=tg(),a=ds.get("quality")??fs.get("quality",matchMedia("(pointer: coarse)").matches?"low":"high"),l=fs.get("muted",!1),c=fs.get("assist","soft"),h={fieldId:ds.get("field")??fs.get("field","windrow"),tractorId:ds.get("tractor")??"verdant",implementId:ds.get("implement")??"talon16"},f,d,u,p,x,m,g,_=null,M=null,y="title",S=0,b=0,v=1,w=!1,E=60,T=1,A=0,R=!1,C=null,P=0,L=0,N=new H,I={x:0,z:0,yaw:0,v:0};function D(){for(let j of[u,d,x,m,p])j?.dispose?.()}function k(){D();let j=mh(Ec,h.fieldId),Mt=mh(qu,h.tractorId),It=mh($u,h.implementId);g=new jo({fieldDef:j,tractorDef:Mt,implementDef:It}),g.assist.mode=c,f=new Ms,d=nm({renderer:t,scene:f,fieldDef:j,quality:a}),u=D0({renderer:t,scene:f,fieldSim:g.field,fieldDef:j,quality:a}),p=Sm({scene:f,quality:a}),x=Ad(Mt),m=Ld(It,Mt),f.add(x.group,m.group),s.obstacles=j.obstacles,M=null,S=0,G()}function z(){return M??g}function G(){let j=z().vehicle;s.snap({x:j.x,z:j.z,yaw:j.yaw})}function X(j){y=j,s.cineT=j==="title"?1:0,B.show(j==="play"?"hud":j),r.setTouch?.(j==="play"),j==="pause"?o.suspend():o.resume()}let q={tractors:qu,implements:$u,fields:Ec,input:r,choice:h,get quality(){return a},get muted(){return l},get assist(){return c},preview(j){h={...h,...j},q.choice=h,k(),_=Fc(g),s.cine=1},start(j={}){h={...h,...j},q.choice=h,fs.set("field",h.fieldId),o.unlock(),k(),_=ds.has("auto")?Fc(g):null,w=!1,v=1,X("play"),s.cine=e?0:.7,i.focus?.()},resume(){y==="pause"&&X("play")},pause(){y==="play"&&X("pause")},restart(){q.start()},menu(){w=!1,q.preview({}),X("title")},setAssist(j){c=j,fs.set("assist",j),g.assist.mode=j},setQuality(j){a=j,fs.set("quality",j)},setMuted(j){l=j,fs.set("muted",j),o.setMuted(j)},replay(){M=g.makeReplay(),u.reset(),p.reset(),S=0,G(),X("replay")},endReplay(){Z()}},B=Km(document.getElementById("ui"),q);o.setMuted(l);function Z(){if(M){for(;!M.finished;)M.step(oi),M.strokes.length>2e3&&tt(M,!0);tt(M,!0),u.syncFromSim?.(),M=null,X("complete")}}function tt(j,Mt){if(j.strokes.length){if(Mt)u.paintMany(j.strokes,{dry:!0});else for(let It of j.strokes)u.paint(It);j.strokes.length=0}}let et=()=>y==="play";r.on("fold",()=>et()&&g.implement.toggleFold()),r.on("lower",()=>et()&&g.implement.toggleLower()),r.on("cruise",()=>{et()&&(w=!w)}),r.on("camera",()=>{(y==="play"||y==="replay")&&s.cycle()}),r.on("assist",()=>{et()&&q.setAssist({off:"soft",soft:"gps",gps:"off"}[c])}),r.on("reset",()=>{et()&&(g.vehicle.reset(g.field.def?.start??mh(Ec,h.fieldId).start),g.implement.reset(g.vehicle),G())}),r.on("pause",()=>{y==="play"?q.pause():y==="pause"?q.resume():y==="replay"&&Z()}),r.on("mute",()=>q.setMuted(!l)),r.on("zoom",j=>{(y==="play"||y==="replay")&&s.addZoom(j)}),addEventListener("blur",()=>{y==="play"&&!R&&q.pause()});let nt={throttle:0,steer:0,brake:0,boost:!1,analog:!1};function mt(j){if(C)return Object.assign(nt,{throttle:0,steer:0,brake:0,boost:!1,analog:!1},C);if(_&&!M)return Object.assign(nt,{boost:!1,brake:0,analog:!0},_.controls(j));let Mt=r.sample();return Object.assign(nt,Mt),w&&(Mt.throttle<-.1||Mt.brake>.1?w=!1:nt.throttle=1),nt}function Et(j){let Mt=z(),It=1;y==="replay"?It=Math.max(6,g.time/CM):_?It=y==="play"?Number(ds.get("speed")??1):1:y==="play"&&(It=mt(0).boost?$d:1),v=qs(v,It,1-Math.exp(-j/.18)),S+=j*v;let ft=Math.min(Math.floor(S/oi),y==="replay"?2400:240);for(S-=ft*oi,S>oi*4&&(S=0);ft-- >0&&!Mt.finished;)M?M.step(oi):(_&&mt(oi),g.step(nt,oi));tt(Mt);for(let Xt of Mt.events)rt(Xt,Mt);Mt.events.length=0,M?.finished&&Z()}function rt(j,Mt){y!=="title"&&(M||(B.event(j),o.event(j)),j.type==="lower"?(p.burst("drop",Mt.implement.x,Mt.implement.z,{yaw:Mt.implement.yaw,width:Mt.implement.def.width}),s.thump(.5)):j.type==="wing-down"?s.thump(.35):j.type==="bump"?s.thump(Math.min(1,j.speed/6)):(j.type==="corner"||j.type==="orbit")&&j.quality>.85?p.burst("perfect",j.x??Mt.implement.x,j.z??Mt.implement.z):j.type==="complete"&&!M&&(u.syncFromSim?.(),p.burst("complete",Mt.vehicle.x,Mt.vehicle.z),u.setHighlight?.(null),setTimeout(()=>{y==="play"&&X("complete")},R?0:1800)))}function ht(j){b+=j,y!=="pause"&&y!=="complete"&&Et(j);let Mt=z(),It=Mt.vehicle,ft=Mt.implement,Xt=Math.min(1,S/oi),Pt=It.prev??It,V=ft.prev??ft;I.x=qs(Pt.x,It.x,Xt),I.z=qs(Pt.z,It.z,Xt),I.yaw=eg(Pt.yaw,It.yaw,Xt),I.v=It.v,x.group.position.set(I.x,0,I.z),x.group.rotation.y=I.yaw;let Zt=qs(V.x,ft.x,Xt),zt=qs(V.z,ft.z,Xt),Dt=eg(V.yaw,ft.yaw,Xt);m.group.position.set(Zt,0,zt),m.group.rotation.y=Dt;let dt=y==="pause"?0:j*v;x.update(It,dt),m.update(ft,It,dt),s.update(I,j,{boost:Math.min(1,(v-1)/($d-1)),aspect:n.aspect0??1,reduced:e}),L=qs(L,B.inset??0,1-Math.exp(-j/.2)),L>1?n.setViewOffset(innerWidth,innerHeight,0,L/2,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),ft.working&&p.emitSoil(Zt,zt,Dt,ft.def?.width??10,It.v,ft.segments()),x.exhaustPoint&&(x.exhaustPoint(N),p.emitExhaust(N.x,N.y,N.z,It.load));let jt={dt,time:b,camera:n,focus:I};d.update(jt),jt.time=Mt.time,u.update(jt),p.update(dt,n),g.field.progress>.9&&!M&&y==="play"&&(P&31)===0&&u.setHighlight?.(g.field.remainingPatches()),B.frame({sim:Mt,speedKmh:Math.abs(It.v)*3.6,timeScale:v,paused:y==="pause",assist:c,cruise:w,fps:E,mode:y}),o.frame({rpm:It.rpm,load:It.load,v:It.v,working:ft.working,width:ft.def?.width??10,unfolding:Object.values(ft.wings).some(Tt=>Tt.t>.001&&Tt.t<.999),timeScale:y==="replay"?Math.min(v,$d):v,mode:y}),t.render(f,n),P++}function _t(){let j=innerWidth,Mt=innerHeight;n.aspect0=j/Mt,T=Math.min(devicePixelRatio||1,a==="low"?1.25:2)*vt,t.setPixelRatio(T),t.setSize(j,Mt,!1)}let vt=1;function Wt(j){E=qs(E,1/Math.max(j,.001),.05),A=E<45?A+j:0,A>2.5&&vt>.55&&(vt*=.82,A=0,_t())}addEventListener("resize",_t),q.preview({}),X("title"),_t(),(ds.has("play")||ds.has("auto"))&&q.start();let Bt=performance.now();function wt(j){if(requestAnimationFrame(wt),R)return;let Mt=Math.min(.05,(j-Bt)/1e3);Bt=j,!document.hidden&&(Wt(Mt),ht(Mt))}requestAnimationFrame(wt),window.__game={api:q,rig:s,renderer:t,get sim(){return g},get mode(){return y},get surface(){return u},get fps(){return E},get timeScale(){return v},get replaying(){return M},manual(j){R=j,Bt=performance.now()},frame:ht,setForced(j){C=j},setPilot(j){_=j?Fc(g):null},run(j,Mt=1/60){for(let It=0;It<j;It+=Mt)ht(Mt)},fastForward(j){for(let Mt=0;Mt<j/oi&&!g.finished;Mt++)mt(oi),g.step(nt,oi),(Mt&4095)===0&&tt(g,!0);tt(g,!0);for(let Mt of g.events)rt(Mt,g);g.events.length=0,G()}}}IM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
