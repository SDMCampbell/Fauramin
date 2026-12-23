(()=>{var Op=0,Uu=1,Bp=2;var zs=1,Hp=2,Nr=3,rs=0,an=1,ye=2,Oi=0,Fr=1,ku=2,zu=3,Ou=4,Kl=5;var Bi=100,Vp=101,Gp=102,Wp=103,Xp=104,qp=200,$p=201,Yp=202,Zp=203,Bu=204,Hu=205,Jo=206,jo=207,Kp=208,Jp=209,jp=210,Qp=211,t0=212,e0=213,n0=214,fl=0,pl=1,_r=2,yr=3,ml=4,gl=5,xl=6,vl=7,Jl=0,i0=1,s0=2,yi=0,Vu=1,Gu=2,Wu=3,Qo=4,Xu=5,qu=6,$u=7,Eu="attached",r0="detached",Yu=300,Hi=301,os=302,ta=303,ea=304,ji=1e3,fn=1001,_l=1002,Ee=1003,jl=1004;var Zu=1005;var Le=1006,o0=1007;var Cn=1008;var Ve=1009,Ku=1010,Ju=1011,Ur=1012,Ql=1013,oi=1014,In=1015,Bn=1016,tc=1017,ec=1018,Os=1020,ju=35902,Qu=35899,td=1021,ed=1022,Qe=1023,xi=1026,bi=1027,as=1028,nc=1029,ls=1030,ic=1031;var sc=1033,na=33776,ia=33777,sa=33778,ra=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37488,fc=37489,oa=37490,pc=37491,mc=37808,gc=37809,xc=37810,vc=37811,_c=37812,yc=37813,bc=37814,Mc=37815,Sc=37816,wc=37817,Ec=37818,Tc=37819,Ac=37820,Rc=37821,Cc=36492,Ic=36494,Pc=36495,Lc=36283,Dc=36284,aa=36285,Nc=36286;var xo=2300,yl=2301,ul=2302,Tu=2303,Au=2400,Ru=2401,Cu=2402;var a0=3200,nd=3201;var la=0,l0=1,Pn="",bn="srgb",vo="srgb-linear",_o="linear",Se="srgb";var dl=7680;var c0=519,h0=512,u0=513,d0=514,id=515,f0=516,p0=517,sd=518,rd=519,od=35044,ai=35048;var kr="300 es",Xn=2e3,br=2001;function mx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var gx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gx.Float16Array=Float16Array);function xx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m0(){let i=yo("canvas");return i.style.display="block",i}var Yf={},Mr=null;function bo(...i){let t="THREE."+i.shift();Mr?Mr("log",t,...i):console.log(t,...i)}function g0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=g0(i);let t="THREE."+i.shift();if(Mr)Mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=g0(i);let t="THREE."+i.shift();if(Mr)Mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gi(...i){let t=i.join(" ");t in Yf||(Yf[t]=!0,ee(...i))}function x0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var v0={[fl]:fl,[_r]:xl,[ml]:ml,[yr]:gl,[pl]:pl,[xl]:_r,[vl]:vl,[gl]:yr},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zh=Math.PI/180,bl=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function vx(i,t){return(i%t+t)%t}function Kh(i,t,e){return(1-e)*i+e*t}function Fc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function y0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],d=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==m||h!==d){let p=l*u+c*m+h*d+f*x;p<0&&(u=-u,m=-m,d=-d,x=-x,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+u*a,c=c*g+m*a,h=h*g+d*a,f=f*g+x*a}else{l=l*g+u*a,c=c*g+m*a,h=h*g+d*a,f=f*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*m-c*u,t[e+1]=l*d+h*u+c*f-a*m,t[e+2]=c*d+h*m+a*u-l*f,t[e+3]=h*d-a*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),m=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"YXZ":this._x=u*h*f+c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"ZXY":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f-u*m*d;break;case"ZYX":this._x=u*h*f-c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f+u*m*d;break;case"YZX":this._x=u*h*f+c*m*d,this._y=c*m*f+u*h*d,this._z=c*h*d-u*m*f,this._w=c*h*f-u*m*d;break;case"XZY":this._x=u*h*f-c*m*d,this._y=c*m*f-u*h*d,this._z=c*h*d+u*m*f,this._w=c*h*f+u*m*d;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jh.copy(this).projectOnVector(t),this.sub(Jh)}reflect(t){return this.sub(Jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new H,Zf=new Ye,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],d=n[8],x=s[0],p=s[3],g=s[6],v=s[1],M=s[4],y=s[7],S=s[2],b=s[5],_=s[8];return r[0]=o*x+a*v+l*S,r[3]=o*p+a*M+l*b,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+f*S,r[4]=c*p+h*M+f*b,r[7]=c*g+h*y+f*_,r[2]=u*x+m*v+d*S,r[5]=u*p+m*M+d*b,r[8]=u*g+m*y+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,m=c*r-o*l,d=e*f+n*u+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jh=new oe,Kf=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _x(){let i={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vo]:{primaries:t,whitePoint:n,transfer:_o,toXYZ:Kf,fromXYZ:Jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Kf,fromXYZ:Jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var xe=_x();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,Ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=yo("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yx=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qh(s[o].image)):r.push(Qh(s[o]))}else r=Qh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var bx=0,tu=new H,Rn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fn,s=fn,r=Le,o=Cn,a=Qe,l=Ve,c=i.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Vi(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Yu;Rn.DEFAULT_ANISOTROPY=1;var ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],d=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(m+1)/2,S=(g+1)/2,b=(h+u)/4,_=(f+x)/4,w=(d+p)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=_/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-d)*(p-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-d)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mo=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,m,d,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,m,d,x,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,m,d,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=d,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,d=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+d*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=d+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,d=c*h,x=c*f;e[0]=u+x*a,e[4]=d*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-d,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,d=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=d+m*a,e[1]=m+d*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*f,d=a*h,x=a*f;e[0]=l*h,e[4]=d*c-m,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=m*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=d*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*f+d,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,m=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=m*f-d,e[2]=d*f-m,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mx,t,Sx)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Yi.crossVectors(n,Fn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Yi.crossVectors(n,Fn)),Yi.normalize(),Na.crossVectors(Fn,Yi),s[0]=Yi.x,s[4]=Na.x,s[8]=Fn.x,s[1]=Yi.y,s[5]=Na.y,s[9]=Fn.y,s[2]=Yi.z,s[6]=Na.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],d=n[2],x=n[6],p=n[10],g=n[14],v=n[3],M=n[7],y=n[11],S=n[15],b=s[0],_=s[4],w=s[8],E=s[12],T=s[1],A=s[5],R=s[9],C=s[13],L=s[2],P=s[6],N=s[10],I=s[14],D=s[3],U=s[7],z=s[11],G=s[15];return r[0]=o*b+a*T+l*L+c*D,r[4]=o*_+a*A+l*P+c*U,r[8]=o*w+a*R+l*N+c*z,r[12]=o*E+a*C+l*I+c*G,r[1]=h*b+f*T+u*L+m*D,r[5]=h*_+f*A+u*P+m*U,r[9]=h*w+f*R+u*N+m*z,r[13]=h*E+f*C+u*I+m*G,r[2]=d*b+x*T+p*L+g*D,r[6]=d*_+x*A+p*P+g*U,r[10]=d*w+x*R+p*N+g*z,r[14]=d*E+x*C+p*I+g*G,r[3]=v*b+M*T+y*L+S*D,r[7]=v*_+M*A+y*P+S*U,r[11]=v*w+M*R+y*N+S*z,r[15]=v*E+M*C+y*I+S*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],d=t[3],x=t[7],p=t[11],g=t[15],v=l*m-c*u,M=a*m-c*f,y=a*u-l*f,S=o*m-c*h,b=o*u-l*h,_=o*f-a*h;return e*(x*v-p*M+g*y)-n*(d*v-p*S+g*b)+s*(d*M-x*S+g*_)-r*(d*y-x*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],d=t[12],x=t[13],p=t[14],g=t[15],v=e*a-n*o,M=e*l-s*o,y=e*c-r*o,S=n*l-s*a,b=n*c-r*a,_=s*c-r*l,w=h*x-f*d,E=h*p-u*d,T=h*g-m*d,A=f*p-u*x,R=f*g-m*x,C=u*g-m*p,L=v*C-M*R+y*A+S*T-b*E+_*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return t[0]=(a*C-l*R+c*A)*P,t[1]=(s*R-n*C-r*A)*P,t[2]=(x*_-p*b+g*S)*P,t[3]=(u*b-f*_-m*S)*P,t[4]=(l*T-o*C-c*E)*P,t[5]=(e*C-s*T+r*E)*P,t[6]=(p*y-d*_-g*M)*P,t[7]=(h*_-u*y+m*M)*P,t[8]=(o*R-a*T+c*w)*P,t[9]=(n*T-e*R-r*w)*P,t[10]=(d*b-x*y+g*v)*P,t[11]=(f*y-h*b-m*v)*P,t[12]=(a*E-o*A-l*w)*P,t[13]=(e*A-n*E+s*w)*P,t[14]=(x*M-d*S-p*v)*P,t[15]=(h*S-f*M+u*v)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,m=r*h,d=r*f,x=o*h,p=o*f,g=a*f,v=l*c,M=l*h,y=l*f,S=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*S,s[1]=(m+y)*S,s[2]=(d-M)*S,s[3]=0,s[4]=(m-y)*b,s[5]=(1-(u+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(d+M)*_,s[9]=(p-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);let c=1/o,h=1/a,f=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===Xn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===br)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===Xn)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===br)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new H,Qn=new Kt,Mx=new H(0,0,0),Sx=new H(1,1,1),Yi=new H,Na=new H,Fn=new H,jf=new Kt,Qf=new Ye,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wx=0,tp=new H,or=new Ye,Pi=new Kt,Fa=new H,so=new H,Ex=new H,Tx=new Ye,ep=new H(1,0,0),np=new H(0,1,0),ip=new H(0,0,1),sp={type:"added"},Ax={type:"removed"},ar={type:"childadded",child:null},eu={type:"childremoved",child:null},nu=!0,iu=!0,Ze=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new wn,n=new Ye,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new oe}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=nu,this.matrixWorldAutoUpdate=iu,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(ep,t)}rotateY(t){return this.rotateOnAxis(np,t)}rotateZ(t){return this.rotateOnAxis(ip,t)}translateOnAxis(t,e){return tp.copy(t).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ep,t)}translateY(t){return this.translateOnAxis(np,t)}translateZ(t){return this.translateOnAxis(ip,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(so,Fa,this.up):Pi.lookAt(Fa,so,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Pi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sp),ar.child=t,this.dispatchEvent(ar),ar.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ax),eu.child=t,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sp),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,Ex),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Tx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu=t}};Ze.DEFAULT_UP=new H(0,1,0);var ke=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rx={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,d=.005;c.inputState.pinching&&u>m+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function su(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=vx(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=su(o,r,t+1/3),this.g=su(o,r,t),this.b=su(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=b0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return xe.workingToColorSpace(dn.copy(this),t),Math.round(pe(dn.r*255,0,255))*65536+Math.round(pe(dn.g*255,0,255))*256+Math.round(pe(dn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=bn){xe.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Ts),ti.s===0&&(ti.h=Ts.h),Ts.s===0&&(Ts.h=ti.h);let n=Kh(ti.h,Ts.h,e),s=Kh(ti.s,Ts.s,e),r=Kh(ti.l,Ts.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Wt;Wt.NAMES=b0;var wo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new H,Li=new H,ru=new H,Di=new H,lr=new H,cr=new H,rp=new H,ou=new H,au=new H,lu=new H,cu=new ae,hu=new ae,uu=new ae,Eo=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Li.subVectors(n,e),ru.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Li),l=ei.dot(ru),c=Li.dot(Li),h=Li.dot(ru),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return cu.setScalar(0),hu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(t,e),hu.fromBufferAttribute(t,n),uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Li.subVectors(t,e),ei.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ei.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),cr.subVectors(r,n),ou.subVectors(t,n);let l=lr.dot(ou),c=cr.dot(ou);if(l<=0&&c<=0)return e.copy(n);au.subVectors(t,s);let h=lr.dot(au),f=cr.dot(au);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(lr,o);lu.subVectors(t,r);let m=lr.dot(lu),d=cr.dot(lu);if(d>=0&&m<=d)return e.copy(r);let x=m*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(cr,a);let p=h*d-m*f;if(p<=0&&f-h>=0&&m-d>=0)return rp.subVectors(r,s),a=(f-h)/(f-h+(m-d)),e.copy(s).addScaledVector(rp,a);let g=1/(p+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ro),ka.subVectors(this.max,ro),hr.subVectors(t.a,ro),ur.subVectors(t.b,ro),dr.subVectors(t.c,ro),!du(Cx,hr,ur,dr,ka)))return!1;Zi.subVectors(ur,hr),Ki.subVectors(dr,ur),As.subVectors(hr,dr);let e=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-As.z,As.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,As.z,0,-As.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-As.y,As.x,0];return du(e,hr,ur,dr,ka)?(za.crossVectors(Zi,Ki),e=[za.x,za.y,za.z],du(e,hr,ur,dr,ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new H,new H,new H,new H,new H,new H,new H,new H],ni=new H,Ua=new si,hr=new H,ur=new H,dr=new H,Zi=new H,Ki=new H,As=new H,ro=new H,ka=new H,za=new H,Rs=new H,Cx=[1,0,0,0,1,0,0,0,1];function du(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new H,Oa=new Pt,Ix=0,We=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):y0(t,this.array)}};var Ls=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ds=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},Px=new si,oo=new H,fu=new H,ri=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Px.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(fu)),this.expandByPoint(oo.copy(t.center).sub(fu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lx=0,Wn=new Kt,pu=new Ze,fr=new H,Un=new si,ao=new si,pi=new H,Ba=new H,Ha=new H,Me=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mx(t)?Ds:Ls)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return pu.lookAt(t),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ba.addVectors(this.boundingBox.min,Un.min),Ha.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Ba),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Ba.addVectors(Un.min,ao.min),Ha.addVectors(Un.max,ao.max),Un.expandByPoint(Ba),Un.expandByPoint(Ha)):(Un.expandByPoint(ao.min),Un.expandByPoint(ao.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pi.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(t,c),pi.add(fr)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new H,l[E]=new H;let h=new H,f=new H,u=new H,m=new Pt,d=new Pt,x=new Pt,p=new H,g=new H;function v(E,T,A){c[E]=c[T]=c[A]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),m.fromBufferAttribute(r,E),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),f.sub(h),u.sub(h),d.sub(m),x.sub(m);let R=1/(d.x*x.y-x.x*d.y);isFinite(R)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(R),a[E].add(p),a[T].add(p),a[A].add(p),l[E].add(g),l[T].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,T=M.length;E<T;++E){let A=M[E],R=A.start,C=A.count;for(let L=R,P=Math.min(t.count,R+C);L<P;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new H,S=new H,b=new H,_=new H;function w(E){b.fromBufferAttribute(s,E),_.copy(b);let T=a[E];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),S.crossVectors(_,T);let R=S.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,T=n.count;E<T;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,f=new H;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),m=0,d=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let g=0;g<h;g++)u[d++]=c[m++]}return new We(u,h,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=od,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function op(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var yn=new H,En=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):y0(t,this.data.array)}},mu=new H,Dx=new H,Nx=new oe,ii=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mu.subVectors(n,e).cross(Dx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nx.getNormalMatrix(t),s=this.coplanarPoint(mu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fx=0,_i=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Fr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=Hu,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new H,gu=new H,Va=new H,Ga=new H,Er=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gu.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),Ga.copy(this.origin).sub(gu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Va),a=Ga.dot(this.direction),l=-Ga.dot(Va),c=Ga.lengthSq(),h=Math.abs(1-o*o),f,u,m,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,m=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gu).addScaledVector(Va,u),m}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,m=t.z-o.z,d=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),S=Math.abs(c),b=Math.abs(h),_,w,E,T,A,R,C,L,P,N,I,D;if(y>=S&&y>=b?(E=l,R=f,P=d,D=g,l>=0?(_=c,w=h,T=u,A=m,C=x,L=p,N=v,I=M):(_=h,w=c,T=m,A=u,C=p,L=x,N=M,I=v)):S>=b?(E=c,R=u,P=x,D=v,c>=0?(_=h,w=l,T=m,A=f,C=p,L=d,N=M,I=g):(_=l,w=h,T=f,A=m,C=d,L=p,N=g,I=M)):(E=h,R=m,P=p,D=M,h>=0?(_=l,w=c,T=f,A=u,C=d,L=x,N=g,I=v):(_=c,w=l,T=u,A=f,C=x,L=d,N=v,I=g)),E===0)return null;let U=_/E,z=w/E,G=1/E,W=T-U*R,q=A-z*R,O=C-U*P,$=L-z*P,J=N-U*D,Q=I-z*D,j=J*$-Q*O,dt=W*Q-q*J,xt=O*q-$*W;if(s){if(j<0||dt<0||xt<0)return null}else if((j<0||dt<0||xt<0)&&(j>0||dt>0||xt>0))return null;let st=j+dt+xt;if(st===0)return null;let rt=G*(j*R+dt*P+xt*D);return(st>0?rt<0:rt>0)?null:this.at(rt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},El=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ap=new Kt,Cs=new Er,Wa=new ri,lp=new H,Xa=new H,qa=new H,$a=new H,cp=new H,hp=new H,up=new H,Ya=new Pt,Za=new Pt,Ka=new Pt,xu=new ae,Ja=new ae,dp=new H,ja=new H,me=class extends Ze{constructor(t=new Me,e=new El){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ja.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(xu.fromBufferAttribute(o[c],e),a?Ja.addScaledVector(xu,f):Ja.addScaledVector(xu.sub(n),f))}n.add(Ja)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(Wa.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Wa,lp)===null||Cs.origin.distanceToSquared(lp)>(t.far-t.near)**2))&&(ap.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(ap),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let p=u[d],g=o[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,S=M;y<S;y+=3){let b=a.getX(y),_=a.getX(y+1),w=a.getX(y+2);s=Qa(this,g,t,n,c,h,f,b,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let v=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=Qa(this,o,t,n,c,h,f,v,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let p=u[d],g=o[p.materialIndex],v=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,S=M;y<S;y+=3){let b=y,_=y+1,w=y+2;s=Qa(this,g,t,n,c,h,f,b,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let v=p,M=p+1,y=p+2;s=Qa(this,o,t,n,c,h,f,v,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ux(i,t,e,n,s,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===rs,a),l===null)return null;ja.copy(a),ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:i}}function Qa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Xa),i.getVertexAttribute("position",l,qa),i.getVertexAttribute("position",c,$a);let h=Ux(i,t,e,n,Xa,qa,$a,dp);if(h){let f=new H;Eo.getBarycoord(dp,Xa,qa,$a,f),s&&(i.getVertexAttribute("uv",a,Ya),i.getVertexAttribute("uv",l,Za),i.getVertexAttribute("uv",c,Ka),h.uv=new Pt().addScaledVector(Ya,f.x).addScaledVector(Za,f.y).addScaledVector(Ka,f.z)),r&&(i.getVertexAttribute("uv1",a,Ya),i.getVertexAttribute("uv1",l,Za),i.getVertexAttribute("uv1",c,Ka),h.uv1=new Pt().addScaledVector(Ya,f.x).addScaledVector(Za,f.y).addScaledVector(Ka,f.z)),o&&(i.getVertexAttribute("normal",a,cp),i.getVertexAttribute("normal",l,hp),i.getVertexAttribute("normal",c,up),h.normal=new H().addScaledVector(cp,f.x).addScaledVector(hp,f.y).addScaledVector(up,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};Eo.getNormal(Xa,qa,$a,u.normal),h.face=u,h.barycoord=f}return h}var lo=new ae,fp=new ae,pp=new ae,mp=new ae,co=new ae,tl=new H,vu=new ri,gp=new Kt,_u=new Er,To=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eu,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tl),this.boundingSphere.expandByPoint(tl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vu.copy(this.boundingSphere),vu.applyMatrix4(s),t.ray.intersectsSphere(vu)!==!1&&(gp.copy(s).invert(),_u.copy(t.ray).applyMatrix4(gp),!(this.boundingBox!==null&&_u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_u)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(co.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,co),n.x=co.x,n.y=co.y,n.z=co.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===r0?this.bindMatrixInverse.copy(this.bindMatrix).invert():ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;fp.fromBufferAttribute(s.attributes.skinIndex,t),pp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(lo.copy(e),e.set(0,0,0,0)):(lo.set(e.x,e.y,e.z,1),e.set(0,0,0)),lo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=pp.getComponent(r);if(o!==0){let a=fp.getComponent(r);mp.copy(lo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(mp,o)}}return e.isVector4&&(e.w=lo.w),e.applyMatrix4(this.bindMatrixInverse)}},Tl=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},pn=class extends Rn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ee,h=Ee,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xp=new Kt,kx=new Kt,Ao=class i{constructor(t=[],e=[]){this.uuid=Vi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:kx;xp.multiplyMatrices(a,e[r]),xp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new pn(e,t,t,Qe,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(ee("Skeleton: No bone found with UUID:",r),o=new Tl),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Tn=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Kt,vp=new Kt,el=[],_p=new si,zx=new Kt,ho=new me,uo=new ri,mn=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),_p.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(_p)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),uo.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),vp.multiplyMatrices(n,pr),ho.matrixWorld=vp,ho.raycast(t,el);for(let o=0,a=el.length;o<a;o++){let l=el[o];l.instanceId=r,l.object=this,e.push(l)}el.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pn(new Float32Array(s*this.count),s,this.count,as,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new ri,Ox=new Pt(.5,.5),nl=new H,ts=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],d=r[8],x=r[9],p=r[10],g=r[11],v=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,m-h,g-d,S-v).normalize(),s[1].setComponents(c+o,m+h,g+d,S+v).normalize(),s[2].setComponents(c+a,m+f,g+x,S+M).normalize(),s[3].setComponents(c-a,m-f,g-x,S-M).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,m-u,g-p,S-y).normalize();else if(s[4].setComponents(c-l,m-u,g-p,S-y).normalize(),e===Xn)s[5].setComponents(c+l,m+u,g+p,S+y).normalize();else if(e===br)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=Ox.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(nl.x=s.normal.x>0?t.max.x:t.min.x,nl.y=s.normal.y>0?t.max.y:t.min.y,nl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yp=new Kt,Al=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(yp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Tr=class extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Rl=new H,Cl=new H,bp=new Kt,fo=new Er,il=new ri,yu=new H,Mp=new H,Il=class extends Ze{constructor(t=new Me,e=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Rl.fromBufferAttribute(e,s-1),Cl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Rl.distanceTo(Cl);t.setAttribute("lineDistance",new ne(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;bp.copy(s).invert(),fo.copy(t.ray).applyMatrix4(bp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=m,p=d-1;x<p;x+=c){let g=h.getX(x),v=h.getX(x+1),M=sl(this,t,fo,l,g,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(d-1),p=h.getX(m),g=sl(this,t,fo,l,x,p,d-1);g&&e.push(g)}}else{let m=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=m,p=d-1;x<p;x+=c){let g=sl(this,t,fo,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=sl(this,t,fo,l,d-1,m,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Rl.fromBufferAttribute(a,s),Cl.fromBufferAttribute(a,r),e.distanceSqToSegment(Rl,Cl,yu,Mp)>n)return;yu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yu);if(!(c<t.near||c>t.far))return{distance:c,point:Mp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sp=new H,wp=new H,Ro=class extends Il{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Sp.fromBufferAttribute(e,s),wp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sp.distanceTo(wp);t.setAttribute("lineDistance",new ne(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Co=class extends Rn{constructor(t=[],e=Hi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ki=class extends Rn{constructor(t,e,n=oi,s,r,o,a=Ee,l=Ee,c,h=xi,f=1){if(h!==xi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Io=class extends ki{constructor(t,e=oi,n=Hi,s,r,o=Ee,a=Ee,l,c=xi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ar=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,m=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function d(x,p,g,v,M,y,S,b,_,w,E){let T=y/_,A=S/w,R=y/2,C=S/2,L=b/2,P=_+1,N=w+1,I=0,D=0,U=new H;for(let z=0;z<N;z++){let G=z*A-C;for(let W=0;W<P;W++){let q=W*T-R;U[x]=q*v,U[p]=G*M,U[g]=L,c.push(U.x,U.y,U.z),U[x]=0,U[p]=0,U[g]=b>0?1:-1,h.push(U.x,U.y,U.z),f.push(W/_),f.push(1-z/w),I+=1}}for(let z=0;z<w;z++)for(let G=0;G<_;G++){let W=u+G+P*z,q=u+G+P*(z+1),O=u+(G+1)+P*(z+1),$=u+(G+1)+P*z;l.push(W,q,$),l.push(q,O,$),D+=6}a.addGroup(m,D,E),m+=D,u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pl=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],d=0,x=[],p=n/2,g=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(m,2));function v(){let y=new H,S=new H,b=0,_=(e-t)/n;for(let w=0;w<=r;w++){let E=[],T=w/r,A=T*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,L=C*l+a,P=Math.sin(L),N=Math.cos(L);S.x=A*P,S.y=-T*n+p,S.z=A*N,f.push(S.x,S.y,S.z),y.set(P,_,N).normalize(),u.push(y.x,y.y,y.z),m.push(C,1-T),E.push(d++)}x.push(E)}for(let w=0;w<s;w++)for(let E=0;E<r;E++){let T=x[E][w],A=x[E+1][w],R=x[E+1][w+1],C=x[E][w+1];(t>0||E!==0)&&(h.push(T,A,C),b+=3),(e>0||E!==r-1)&&(h.push(A,R,C),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let S=d,b=new Pt,_=new H,w=0,E=y===!0?t:e,T=y===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,p*T,0),u.push(0,T,0),m.push(.5,.5),d++;let A=d;for(let R=0;R<=s;R++){let L=R/s*l+a,P=Math.cos(L),N=Math.sin(L);_.x=E*N,_.y=p*T,_.z=E*P,f.push(_.x,_.y,_.z),u.push(0,T,0),b.x=P*.5+.5,b.y=N*.5*T+.5,m.push(b.x,b.y),d++}for(let R=0;R<s;R++){let C=S+R,L=A+R;y===!0?h.push(L,L+1,C):h.push(L+1,L,C),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lo=class i extends Pl{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new H,y=new H,S=new H;for(let b=0;b<e.length;b+=3)m(e[b+0],M),m(e[b+1],y),m(e[b+2],S),l(M,y,S,v)}function l(v,M,y,S){let b=S+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let E=v.clone().lerp(y,w/b),T=M.clone().lerp(y,w/b),A=b-w;for(let R=0;R<=A;R++)R===0&&w===b?_[w][R]=E:_[w][R]=E.clone().lerp(T,R/A)}for(let w=0;w<b;w++)for(let E=0;E<2*(b-w)-1;E++){let T=Math.floor(E/2);E%2===0?(u(_[w][T+1]),u(_[w+1][T]),u(_[w][T])):(u(_[w][T+1]),u(_[w+1][T+1]),u(_[w+1][T]))}}function c(v){let M=new H;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new H;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=p(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;o.push(y,1-S)}d(),f()}function f(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],S=o[v+4],b=Math.max(M,y,S),_=Math.min(M,y,S);b>.9&&_<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function d(){let v=new H,M=new H,y=new H,S=new H,b=new Pt,_=new Pt,w=new Pt;for(let E=0,T=0;E<r.length;E+=9,T+=6){v.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),b.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),S.copy(v).add(M).add(y).divideScalar(3);let A=p(S);x(b,T+0,v,A),x(_,T+2,M,A),x(w,T+4,y,A)}}function x(v,M,y,S){S<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Kt;for(let m=0;m<=t;m++){let d=m/t;s[m]=this.getTangentAt(d,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(pe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,d))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(pe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],m*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*f+this.aX,c=u*f+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends Rr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ad(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ep=new H,Tp=new H,bu=new ad,Mu=new ad,Su=new ad,Cr=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Tp.subVectors(s[0],s[1]).add(s[0]),c=Tp);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ep),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);x<1e-4&&(x=1),d<1e-4&&(d=x),p<1e-4&&(p=x),bu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,x,p),Mu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,x,p),Su.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,x,p)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Mu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Su.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(bu.calc(l),Mu.calc(l),Su.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ap(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Bx(i,t){let e=1-i;return e*e*t}function Hx(i,t){return 2*(1-i)*i*t}function Vx(i,t){return i*i*t}function mo(i,t,e,n){return Bx(i,t)+Hx(i,e)+Vx(i,n)}function Gx(i,t){let e=1-i;return e*e*e*t}function Wx(i,t){let e=1-i;return 3*e*e*i*t}function Xx(i,t){return 3*(1-i)*i*i*t}function qx(i,t){return i*i*i*t}function go(i,t,e,n,s){return Gx(i,t)+Wx(i,e)+Xx(i,n)+qx(i,s)}var No=class extends kn{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends kn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(t,s.x,r.x,o.x,a.x),go(t,s.y,r.y,o.y,a.y),go(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends kn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends kn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends kn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends kn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(t,s.x,r.x,o.x),mo(t,s.y,r.y,o.y),mo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ap(a,l.x,c.x,h.x,f.x),Ap(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Rp=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Cr,CubicBezierCurve:No,CubicBezierCurve3:Dl,EllipseCurve:Rr,LineCurve:Fo,LineCurve3:Nl,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Fl,SplineCurve:ko}),Ul=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zo=class extends Ul{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fo(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Uo(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new No(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ko(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Rr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ir=class extends zo{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zo().fromJSON(s))}return this}};function $x(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=M0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=jx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let m=i[u],d=i[u+1];m<a&&(a=m),d<l&&(l=d),m>h&&(h=m),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Oo(r,o,e,a,l,c,0),o}function M0(i,t,e,n,s){let r;if(s===c1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Cp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Cp(o/n|0,i[o],i[o+1],r);return r&&Pr(r,r.next)&&(Ho(r),r=r.next),r}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Ho(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&i1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zx(i,n,s,r):Yx(i)){t.push(l.i,i.i,c.i),Ho(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Kx(Ns(i),t),Oo(i,t,e,n,s,r,2)):o===2&&Jx(i,t,e,n,s,r):Oo(Ns(i),t,e,n,s,r,1);break}}}function Yx(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=m&&po(s,a,r,l,o,c,d.x,d.y)&&Ue(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Zx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,m=Math.min(a,l,c),d=Math.min(h,f,u),x=Math.max(a,l,c),p=Math.max(h,f,u),g=Iu(m,d,t,e,n),v=Iu(x,p,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=m&&M.x<=x&&M.y>=d&&M.y<=p&&M!==s&&M!==o&&po(a,h,l,f,c,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=m&&y.x<=x&&y.y>=d&&y.y<=p&&y!==s&&y!==o&&po(a,h,l,f,c,u,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=x&&M.y>=d&&M.y<=p&&M!==s&&M!==o&&po(a,h,l,f,c,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=d&&y.y<=p&&y!==s&&y!==o&&po(a,h,l,f,c,u,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Kx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Pr(n,s)&&w0(n,e,e.next,s)&&Bo(n,s)&&Bo(s,n)&&(t.push(n.i,e.i,s.i),Ho(e),Ho(e.next),e=i=s),e=e.next}while(e!==i);return Ns(e)}function Jx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o1(o,a)){let l=E0(o,a);o=Ns(o,o.next),l=Ns(l,l.next),Oo(o,t,e,n,s,r,0),Oo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function jx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=M0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(r1(c))}s.sort(Qx);for(let r=0;r<s.length;r++)e=t1(s[r],e);return e}function Qx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function t1(i,t){let e=e1(i,t);if(!e)return t;let n=E0(e,i);return Ns(n,n.next),Ns(e,e.next)}function e1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Pr(i,e))return e;do{if(Pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&S0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Bo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&n1(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function n1(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function i1(i,t,e,n){let s=i;do s.z===0&&(s.z=Iu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,s1(s)}function s1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Iu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function r1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function S0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function po(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&S0(i,t,e,n,s,r,o,a)}function o1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!a1(i,t)&&(Bo(i,t)&&Bo(t,i)&&l1(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Pr(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function w0(i,t,e,n){let s=ol(Ue(i,t,e)),r=ol(Ue(i,t,n)),o=ol(Ue(e,n,i)),a=ol(Ue(e,n,t));return!!(s!==r&&o!==a||s===0&&rl(i,e,t)||r===0&&rl(i,n,t)||o===0&&rl(e,i,n)||a===0&&rl(e,t,n))}function rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ol(i){return i>0?1:i<0?-1:0}function a1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&w0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bo(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function l1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function E0(i,t){let e=Pu(i.i,i.x,i.y),n=Pu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cp(i,t,e,n){let s=Pu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function c1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lu=class{static triangulate(t,e,n=2){return $x(t,e,n)}},qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ip(t),Pp(n,t);let o=t.length;e.forEach(Ip);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Pp(n,e[l]);let a=Lu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ip(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fs=class i extends Do{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vo=class i extends Do{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},zi=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,m=[],d=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*u-o;for(let M=0;M<c;M++){let y=M*f-r;d.push(y,-v,0),x.push(0,0,1),p.push(M/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let M=v+c*g,y=v+c*(g+1),S=v+1+c*(g+1),b=v+1+c*g;m.push(M,y,b),m.push(y,S,b)}this.setIndex(m),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Go=class i extends Me{constructor(t=new Ir([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),m=u.shape,d=u.holes;qn.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=d.length;p<g;p++){let v=d[p];qn.isClockWise(v)===!0&&(d[p]=v.reverse())}let x=qn.triangulateShape(m,d);for(let p=0,g=d.length;p<g;p++){let v=d[p];m=m.concat(v)}for(let p=0,g=m.length;p<g;p++){let v=m[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,g=x.length;p<g;p++){let v=x[p],M=v[0]+f,y=v[1]+f,S=v[2]+f;n.push(M,y,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return h1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function h1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Wo=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new H,u=new H,m=[],d=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=o+M*a,S=t*Math.cos(y),b=Math.sqrt(t*t-S*S),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let E=w/e,T=s+E*r;f.x=-b*Math.cos(T),f.y=S,f.z=b*Math.sin(T),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(E+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],S=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&m.push(M,y,b),(g!==n-1||l<Math.PI)&&m.push(y,S,b)}this.setIndex(m),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lp(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function Lp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function u1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var T0={clone:Bs,merge:gn},d1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d1,this.fragmentShader=f1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=u1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Us=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ke=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Jl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lr=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=a0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=t,a=2*e-n;break;case Cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ru:o=t,l=2*n-e;break;case Cu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),x=d*d,p=x*d,g=-u*p+2*u*x-u*d,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*d+1,M=(-1-m)*p+(1.5+m)*x+.5*d,y=m*p-m*x;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+v*o[c+S]+M*o[l+S]+y*o[f+S];return r}},Ol=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Bl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hl=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),x=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*d;return r}let u=a*2,m=t-1;for(let d=0;d!==a;++d){let x=o[c+d],p=o[l+d],g=m*u+d*2,v=f[g],M=f[g+1],y=t*u+d*2,S=h[y],b=h[y+1],_=m1(n,e,v,S,s);r[d]=A0(_,x,M,b,p)}return r}};function A0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function p1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function m1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=A0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=p1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),al(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xo:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case ul:e=this.InterpolantFactoryMethodSmooth;break;case Tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;al(this.settings)&&(Dp(this.settings.inTangents,t),Dp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;al(this.settings)&&(Np(this.settings.inTangents,t),Np(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&xx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ul,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,m=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[u+d]||x!==e[m+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=yl;var is=class extends zn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=xo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="color";var Gl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="number";var Wl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ye.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xo=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends zn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=xo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="vector";var ql=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],d=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R0=new ql,$l=class{constructor(t){this.manager=t!==void 0?t:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$o=class extends qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wu=new Kt,Fp=new H,Up=new H,Yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Ve,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fp),Up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Up),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ll=new H,cl=new Ye,mi=new H,Yo=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ll,cl,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ll,cl,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new H,kp=new Pt,zp=new Pt,Mn=class extends Yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(Zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,kp,zp),e.subVectors(zp,kp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ks=class extends Yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Du=class extends Yl{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var On=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ko=class extends Qi{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var gr=-90,xr=1,Dr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new Mn(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new Mn(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new Mn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Zl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cd="\\[\\]\\.:\\/",g1=new RegExp("["+cd+"]","g"),hd="[^"+cd+"]",x1="[^"+cd.replace("\\.","")+"]",v1=/((?:WC+[\/:])*)/.source.replace("WC",hd),_1=/(WCOD+)?/.source.replace("WCOD",x1),y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),b1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),M1=new RegExp("^"+v1+_1+y1+b1+"$"),S1=["material","materials","bones","map"],hl=["__proto__","constructor","prototype"],Nu=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(g1,"")}static parseTrackName(t){let e=M1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(hl.includes(n)||hl.includes(e.objectIndex)||hl.includes(s)||hl.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Nu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H2=new Float32Array(1);var Fu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ud(i,t,e,n){let s=w1(n);switch(e){case td:return i*t;case as:return i*t/s.components*s.byteLength;case nc:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case ed:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case sc:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(i,8)*Math.max(t,8)/2;case cc:case hc:case dc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case oa:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w1(i){switch(i){case Ve:case Ku:return{byteLength:1,components:1};case Ur:case Ju:case Bn:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case oi:case Ql:case In:return{byteLength:4,components:1};case ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function K0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function T1(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let d=1;d<u.length;d++){let x=u[m],p=u[d];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,u[m]=p)}u.length=m+1;for(let d=0,x=u.length;d<x;d++){let p=u[d];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var A1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R1=`#ifdef USE_ALPHAHASH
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
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D1=`#ifdef USE_AOMAP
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
#endif`,N1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F1=`#ifdef USE_BATCHING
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
#endif`,U1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,H1=`#ifdef USE_BUMPMAP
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,K1=`#define PI 3.141592653589793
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
} // validated`,J1=`vec3 transformedNormal = objectNormal;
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
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vv=`#ifdef USE_ANISOTROPY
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
#endif`,_v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sv=`PhysicalMaterial material;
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
#endif`,wv=`uniform sampler2D dfgLUT;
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
}`,Ev=`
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,kv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`#ifdef USE_MORPHTARGETS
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
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zv=`#ifdef USE_NORMALMAP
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
#endif`,Kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform float backgroundBlurriness;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,F_=`#define DISTANCE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,H_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,G_=`#define LAMBERT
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
}`,W_=`#define MATCAP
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
}`,X_=`#define MATCAP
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
}`,q_=`#define NORMAL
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
}`,$_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,K_=`#define STANDARD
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
}`,J_=`#define STANDARD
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
}`,j_=`#define TOON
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
}`,Q_=`#define TOON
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
}`,ty=`uniform float size;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 color;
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
}`,sy=`uniform float rotation;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:A1,alphahash_pars_fragment:R1,alphamap_fragment:C1,alphamap_pars_fragment:I1,alphatest_fragment:P1,alphatest_pars_fragment:L1,aomap_fragment:D1,aomap_pars_fragment:N1,batching_pars_vertex:F1,batching_vertex:U1,begin_vertex:k1,beginnormal_vertex:z1,bsdfs:O1,iridescence_fragment:B1,bumpmap_pars_fragment:H1,clipping_planes_fragment:V1,clipping_planes_pars_fragment:G1,clipping_planes_pars_vertex:W1,clipping_planes_vertex:X1,color_fragment:q1,color_pars_fragment:$1,color_pars_vertex:Y1,color_vertex:Z1,common:K1,defaultnormal_vertex:J1,displacementmap_pars_vertex:j1,displacementmap_vertex:Q1,emissivemap_fragment:tv,emissivemap_pars_fragment:ev,colorspace_fragment:nv,colorspace_pars_fragment:iv,envmap_fragment:sv,envmap_common_pars_fragment:rv,envmap_pars_fragment:ov,envmap_pars_vertex:av,envmap_physical_pars_fragment:vv,envmap_vertex:lv,fog_vertex:cv,fog_pars_vertex:hv,fog_fragment:uv,fog_pars_fragment:dv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:xv,lights_toon_fragment:_v,lights_toon_pars_fragment:yv,lights_phong_fragment:bv,lights_phong_pars_fragment:Mv,lights_physical_fragment:Sv,lights_physical_pars_fragment:wv,lights_fragment_begin:Ev,lights_fragment_maps:Tv,lights_fragment_end:Av,lightprobes_pars_fragment:Rv,logdepthbuf_fragment:Cv,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Lv,map_fragment:Dv,map_pars_fragment:Nv,map_particle_fragment:Fv,map_particle_pars_fragment:Uv,metalnessmap_fragment:kv,metalnessmap_pars_fragment:zv,morphinstance_vertex:Ov,morphcolor_vertex:Bv,morphnormal_vertex:Hv,morphtarget_pars_vertex:Vv,morphtarget_vertex:Gv,normal_fragment_begin:Wv,normal_fragment_maps:Xv,normal_pars_fragment:qv,normal_pars_vertex:$v,normal_vertex:Yv,normalmap_pars_fragment:Zv,clearcoat_normal_fragment_begin:Kv,clearcoat_normal_fragment_maps:Jv,clearcoat_pars_fragment:jv,iridescence_pars_fragment:Qv,opaque_fragment:t_,packing:e_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:s_,dithering_pars_fragment:r_,roughnessmap_fragment:o_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:h_,shadowmask_pars_fragment:u_,skinbase_vertex:d_,skinning_pars_vertex:f_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:x_,tonemapping_fragment:v_,tonemapping_pars_fragment:__,transmission_fragment:y_,transmission_pars_fragment:b_,uv_pars_fragment:M_,uv_pars_vertex:S_,uv_vertex:w_,worldpos_vertex:E_,background_vert:T_,background_frag:A_,backgroundCube_vert:R_,backgroundCube_frag:C_,cube_vert:I_,cube_frag:P_,depth_vert:L_,depth_frag:D_,distance_vert:N_,distance_frag:F_,equirect_vert:U_,equirect_frag:k_,linedashed_vert:z_,linedashed_frag:O_,meshbasic_vert:B_,meshbasic_frag:H_,meshlambert_vert:V_,meshlambert_frag:G_,meshmatcap_vert:W_,meshmatcap_frag:X_,meshnormal_vert:q_,meshnormal_frag:$_,meshphong_vert:Y_,meshphong_frag:Z_,meshphysical_vert:K_,meshphysical_frag:J_,meshtoon_vert:j_,meshtoon_frag:Q_,points_vert:ty,points_frag:ey,shadow_vert:ny,shadow_frag:iy,sprite_vert:sy,sprite_frag:ry},ua=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Oi});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Le),new Dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Oc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new me(new Ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=C0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bc(i,t,e){return new ua(i,{minFilter:Cn,generateMipmaps:t,type:Bn,colorSpace:vo,depthBuffer:e})}function Or(i,t,e){return new He({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:an,blending:Oi,depthTest:!1,depthWrite:!1})}function C0(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function I0(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var oy=256,P0=256,ay=512,pd=class{constructor(t){this._cubeMapGenerator=new Oc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Fc(6/r),16),oy),a=Math.min(2*o,P0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bc(o,!1,!1),n.texture.minFilter=Le);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ly());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fc(s),P0),ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ly(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Si={basic:{uniforms:gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:gn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:gn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:gn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:gn([Ht.points,Ht.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:gn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:gn([Ht.common,Ht.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:gn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:gn([Ht.sprite,Ht.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:gn([Ht.common,Ht.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:gn([Ht.lights,Ht.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Si.physical={uniforms:gn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var kc={r:0,b:0,g:0},cy=new Kt,J0=new oe;J0.set(-1,0,0,0,1,0,0,0,1);function hy(i,t,e,n,s,r){let o=new Wt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,d=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Hi||_===os||_===ta||_===ea)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=t.get(b)}return b}function p(S){let b=S.background,_=m.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(S,_));let w=S.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;d===null&&(d=new pd(i)),_.renderTarget=d.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(S){let b=!1,_=x(S);_===null?M(o,a):_&&_.isColor&&(M(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new me(new Ar(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Bs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(J0),c.material.toneMapped=xe.getTransfer(_.colorSpace)!==Se,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new me(new zi(2,2),new He({name:"BackgroundMaterial",uniforms:Bs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(kc,ld(i)),e.buffers.color.setClear(kc.r,kc.g,kc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:g,addToRenderList:v,dispose:y}}function uy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(A,R,C,L,P){let N=!1,I=f(A,L,C,R);r!==I&&(r=I,c(r.object)),N=m(A,L,C,P),N&&d(A,L,C,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(A,R,C,L),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,R,C,L){let P=L.wireframe===!0,N=n[R.id];N===void 0&&(N={},n[R.id]=N);let I=A.isInstancedMesh===!0?A.id:0,D=N[I];D===void 0&&(D={},N[I]=D);let U=D[C.id];U===void 0&&(U={},D[C.id]=U);let z=U[P];return z===void 0&&(z=u(l()),U[P]=z),z}function u(A){let R=[],C=[],L=[];for(let P=0;P<e;P++)R[P]=0,C[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:A,attributes:{},index:null}}function m(A,R,C,L){let P=r.attributes,N=R.attributes,I=0,D=C.getAttributes();for(let U in D)if(D[U].location>=0){let G=P[U],W=N[U];if(W===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),G===void 0||G.attribute!==W||W&&G.data!==W.data)return!0;I++}return r.attributesNum!==I||r.index!==L}function d(A,R,C,L){let P={},N=R.attributes,I=0,D=C.getAttributes();for(let U in D)if(D[U].location>=0){let G=N[U];G===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(G=A.instanceColor));let W={};W.attribute=G,G&&G.data&&(W.data=G.data),P[U]=W,I++}r.attributes=P,r.attributesNum=I,r.index=L}function x(){let A=r.newAttributes;for(let R=0,C=A.length;R<C;R++)A[R]=0}function p(A){g(A,0)}function g(A,R){let C=r.newAttributes,L=r.enabledAttributes,P=r.attributeDivisors;C[A]=1,L[A]===0&&(i.enableVertexAttribArray(A),L[A]=1),P[A]!==R&&(i.vertexAttribDivisor(A,R),P[A]=R)}function v(){let A=r.newAttributes,R=r.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==A[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function M(A,R,C,L,P,N,I){I===!0?i.vertexAttribIPointer(A,R,C,P,N):i.vertexAttribPointer(A,R,C,L,P,N)}function y(A,R,C,L){x();let P=L.attributes,N=C.getAttributes(),I=R.defaultAttributeValues;for(let D in N){let U=N[D];if(U.location>=0){let z=P[D];if(z===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),z!==void 0){let G=z.normalized,W=z.itemSize,q=t.get(z);if(q===void 0)continue;let O=q.buffer,$=q.type,J=q.bytesPerElement,Q=$===i.INT||$===i.UNSIGNED_INT||z.gpuType===Ql;if(z.isInterleavedBufferAttribute){let j=z.data,dt=j.isInterleavedBuffer===!0?j.stride:j.itemSize,xt=z.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let st=0;st<U.locationSize;st++)g(U.location+st,j.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let st=0;st<U.locationSize;st++)p(U.location+st);i.bindBuffer(i.ARRAY_BUFFER,O);for(let st=0;st<U.locationSize;st++)M(U.location+st,W/U.locationSize,$,G,dt*J,(xt+W/U.locationSize*st)*J,Q)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)g(U.location+j,z.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<U.locationSize;j++)p(U.location+j);i.bindBuffer(i.ARRAY_BUFFER,O);for(let j=0;j<U.locationSize;j++)M(U.location+j,W/U.locationSize,$,G,W*J,W/U.locationSize*j*J,Q)}}else if(I!==void 0){let G=I[D];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(U.location,G);break;case 3:i.vertexAttrib3fv(U.location,G);break;case 4:i.vertexAttrib4fv(U.location,G);break;default:i.vertexAttrib1fv(U.location,G)}}}}v()}function S(){E();for(let A in n){let R=n[A];for(let C in R){let L=R[C];for(let P in L){let N=L[P];for(let I in N)h(N[I].object),delete N[I];delete L[P]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let C in R){let L=R[C];for(let P in L){let N=L[P];for(let I in N)h(N[I].object),delete N[I];delete L[P]}}delete n[A.id]}function _(A){for(let R in n){let C=n[R];for(let L in C){let P=C[L];if(P[A.id]===void 0)continue;let N=P[A.id];for(let I in N)h(N[I].object),delete N[I];delete P[A.id]}}}function w(A){for(let R in n){let C=n[R],L=A.isInstancedMesh===!0?A.id:0,P=C[L];if(P!==void 0){for(let N in P){let I=P[N];for(let D in I)h(I[D].object),delete I[D];delete P[N]}delete C[L],Object.keys(C).length===0&&delete n[R]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function dy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Qe&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ve&&_!==In&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:b}}function py(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ii,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let d=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(d,u,M,m);for(let S=0;S!==M;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,d){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,d!==!0||p===null){let g=m+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=m;M!==x;++M,y+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var L0=256,my=3,gy=20,j0=256,Q0=16,xy=3,vy=new H,_y=new Wt,Hc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=vy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(_y));let p=new Dr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(L0,Fc(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===os?this._setSize(t.image.length===0?L0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bc(t,!1,!1),n=Math.log2(t)-my;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yy(),this._integrationMaterial=by());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Q0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-xy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(j0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=My());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function yy(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${j0}u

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
	`)}function by(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Q0}},`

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
	`)}function My(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gy}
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
	`)}function Sy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===ta||m===ea)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new ua(d.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,d=m===ta||m===ea,x=m===Hi||m===os;if(d||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Hc(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Hc(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===ta?u.mapping=Hi:m===ea&&(u.mapping=os),u}function l(u){let m=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&m++;return m===d}function c(u){let m=u.target;m.removeEventListener("dispose",c);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function wy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Ey(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(d){let x=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,M=p.count>=65535?Ds:Ls,y=new M(Math.ceil(v/3)*6,1),S=y.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,E=0;w<v;w+=3){let T=_[w+0],A=_[w+1],R=_[w+2];S[E++]=T,S[E++]=A,S[E++]=A,S[E++]=R,S[E++]=R,S[E++]=T}}else{g=p.version;for(let _=0,w=0;_<v;_+=3){let E=_+0,T=_+1,A=_+2;S[w++]=E,S[w++]=T,S[w++]=T,S[w++]=A,S[w++]=A,S[w++]=E}}y.version=g;let b=r.get(d);b&&t.remove(b),r.set(d,y)}function u(d){let x=r.get(d);if(x){let p=d.index;p!==null&&x.version<p.version&&f(d)}else f(d);return r.get(d)}function m(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Ty(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ay(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ry(i,t,e){let n=new WeakMap,s=new ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let E=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;m===!0&&(M=1),d===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*f),_=new Mo(b,y,S,f);_.type=In,_.needsUpdate=!0;let w=M*4;for(let T=0;T<f;T++){let A=p[T],R=g[T],C=v[T],L=y*S*4*T;for(let P=0;P<A.count;P++){let N=P*w;m===!0&&(s.fromBufferAttribute(A,P),b[L+N+0]=s.x,b[L+N+1]=s.y,b[L+N+2]=s.z,b[L+N+3]=0),d===!0&&(s.fromBufferAttribute(R,P),b[L+N+4]=s.x,b[L+N+5]=s.y,b[L+N+6]=s.z,b[L+N+7]=0),x===!0&&(s.fromBufferAttribute(C,P),b[L+N+8]=s.x,b[L+N+9]=s.y,b[L+N+10]=s.z,b[L+N+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new Pt(y,S)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let d=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Cy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Iy={[Vu]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[Wu]:"CINEON_TONE_MAPPING",[Qo]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function Py(i,t,e,n,s,r){let o=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let f=new Us({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new me(h,f),m=new ks(-1,1,1,-1,0,1),d=null,x=null,p=!1,g,v=null,M=[],y=!1,S=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<M.length;w++){let E=M[w];E.setSize&&E.setSize(b,_)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let _=o.width,w=o.height;M.length>0&&a===null&&(a=new Sn(_,w,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(_,w,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ki(_,w),r===!0&&(c.format=bi,c.type=Os)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<M.length;T++){let A=M[T];A.setSize&&A.setSize(_,w),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===yi&&M.length===0)return!1;if(v=_,_!==null){let w=_.width,E=_.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=yi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),w=(_-S)/1e3;S=_;let E=o,T=a;for(let A=0;A<M.length;A++){let R=M[A];R.enabled!==!1&&(R.render(b,T,E,w),R.needsSwap!==!1&&(E=T,T=T===a?l:a))}if(d!==b.outputColorSpace||x!==b.toneMapping){d=b.outputColorSpace,x=b.toneMapping,f.defines={},xe.getTransfer(d)===Se&&(f.defines.SRGB_TRANSFER="");let A=Iy[x];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(v),b.render(u,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var tm=new Rn,em=new ki(1,1),nm=new Io(1),im=new Mo,sm=new wl,rm=new Co,D0=[],N0=[],F0=new Float32Array(16),U0=new Float32Array(9),k0=new Float32Array(4);function Br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=D0[s];if(r===void 0&&(r=new Float32Array(s),D0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gc(i,t){let e=N0[t];e===void 0&&(e=new Int32Array(t),N0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;k0.set(n),i.uniformMatrix2fv(this.addr,!1,k0),en(e,n)}}function ky(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;U0.set(n),i.uniformMatrix3fv(this.addr,!1,U0),en(e,n)}}function zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;F0.set(n),i.uniformMatrix4fv(this.addr,!1,F0),en(e,n)}}function Oy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function By(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function Gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Wc(i){return i.version===0&&(i.compareFunction=rd,i.needsUpdate=!0),i}function $y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wc(em):r=tm,e.setTexture2D(t||r,s)}function Yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sm,s)}function Zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wc(nm):r=rm,e.setTextureCube(t||r,s)}function Ky(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||im,s)}function Jy(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return Ny;case 35666:return Fy;case 35674:return Uy;case 35675:return ky;case 35676:return zy;case 5124:case 35670:return Oy;case 35667:case 35671:return By;case 35668:case 35672:return Hy;case 35669:case 35673:return Vy;case 5125:return Gy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Ky}}function jy(i,t){i.uniform1fv(this.addr,t)}function Qy(i,t){let e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function tb(i,t){let e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function eb(i,t){let e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function nb(i,t){let e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ib(i,t){let e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sb(i,t){let e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rb(i,t){i.uniform1iv(this.addr,t)}function ob(i,t){i.uniform2iv(this.addr,t)}function ab(i,t){i.uniform3iv(this.addr,t)}function lb(i,t){i.uniform4iv(this.addr,t)}function cb(i,t){i.uniform1uiv(this.addr,t)}function hb(i,t){i.uniform2uiv(this.addr,t)}function ub(i,t){i.uniform3uiv(this.addr,t)}function db(i,t){i.uniform4uiv(this.addr,t)}function fb(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wc(em):o=tm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function pb(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sm,r[o])}function mb(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Wc(nm):o=rm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function gb(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||im,r[o])}function xb(i){switch(i){case 5126:return jy;case 35664:return Qy;case 35665:return tb;case 35666:return eb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}var md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jy(e.type)}},gd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xb(e.type)}},xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},dd=/(\w+)(\])?(\[|\.)?/g;function z0(i,t){i.seq.push(t),i.map[t.id]=t}function vb(i,t,e){let n=i.name,s=n.length;for(dd.lastIndex=0;;){let r=dd.exec(n),o=dd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){z0(e,c===void 0?new md(a,i,t):new gd(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new xd(a),z0(e,f)),e=f}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);vb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function O0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _b=37297,yb=0;function bb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var B0=new oe;function Mb(i){xe._getMatrix(B0,xe.workingColorSpace,i);let t=`mat3( ${B0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case _o:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function H0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bb(i.getShaderSource(t),a)}else return r}function Sb(i,t){let e=Mb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wb={[Vu]:"Linear",[Gu]:"Reinhard",[Wu]:"Cineon",[Qo]:"ACESFilmic",[qu]:"AgX",[$u]:"Neutral",[Xu]:"Custom"};function Eb(i,t){let e=wb[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new H;function Tb(){xe.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ab(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Rb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ha(i){return i!==""}function V0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function G0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(i){return i.replace(Ib,Pb)}function Pb(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vd(e)}var Lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W0(i){return i.replace(Lb,Db)}function Db(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function X0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Nb={[zs]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function Fb(i){return Nb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ub={[os]:"ENVMAP_MODE_REFRACTION"};function kb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ub[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zb={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[i0]:"ENVMAP_BLENDING_MIX",[s0]:"ENVMAP_BLENDING_ADD"};function Ob(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zb[i.combine]||"ENVMAP_BLENDING_NONE"}function Bb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Fb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kb(e),f=Ob(e),u=Ab(e),m=Rb(r),d=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ha).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(x=[X0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[X0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ue.tonemapping_pars_fragment:"",e.toneMapping!==yi?Eb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Sb("linearToOutputTexel",e.outputColorSpace),Tb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=vd(o),o=V0(o,e),o=G0(o,e),a=vd(a),a=V0(a,e),a=G0(a,e),o=W0(o),a=W0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===kr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,M=g+p+a,y=O0(s,s.VERTEX_SHADER,v),S=O0(s,s.FRAGMENT_SHADER,M);s.attachShader(d,y),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(d)||"",R=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(S)||"",L=A.trim(),P=R.trim(),N=C.trim(),I=!0,D=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,S);else{let U=H0(s,y,"vertex"),z=H0(s,S,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+U+`
`+z)}else L!==""?ee("WebGLProgram: Program Info Log:",L):(P===""||N==="")&&(D=!1);D&&(T.diagnostics={runnable:I,programLog:L,vertexShader:{log:P,prefix:x},fragmentShader:{log:N,prefix:p}})}s.deleteShader(y),s.deleteShader(S),_=new zr(s,d),w=Cb(s,d)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(d,_b)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yb++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=S,this}var Hb=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yd(t),e.set(t,n)),n}},yd=class{constructor(t){this.id=Hb++,this.code=t,this.usedTimes=0}};function Vb(i){return i===ls||i===oa||i===aa}function Gb(i,t,e,n,s,r){let o=new So,a=new _d,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,w,E,T,A,R){let C=T.fog,L=A.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,I=t.get(_.envMap||P,N),D=u[_.type],U=n.precision;_.precision!==null&&(U=n.getMaxPrecision(_.precision),U!==_.precision&&ee("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,G=z!==void 0?z.length:0,W=0;L.morphAttributes.position!==void 0&&(W=1),L.morphAttributes.normal!==void 0&&(W=2),L.morphAttributes.color!==void 0&&(W=3);let q,O,$,J;if(D){let Ot=Si[D];q=Ot.vertexShader,O=Ot.fragmentShader}else{q=_.vertexShader,O=_.fragmentShader;let Ot=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,Ot,he),$=Ot.id,J=he.id}let Q=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),dt=A.isInstancedMesh===!0,xt=A.isBatchedMesh===!0,st=!!_.map,rt=!!_.matcap,_t=!!I,vt=_t&&I.isPMREMTexture===!0,It=!!_.aoMap,Ct=!!_.lightMap,wt=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,at=!!_.displacementMap,bt=!!_.emissiveMap,ft=!!_.metalnessMap,Lt=!!_.roughnessMap,Tt=_.anisotropy>0,V=_.clearcoat>0,qt=_.diffuseRoughness>0,Bt=_.dispersion>0,Ft=_.retroreflectivity>0,mt=_.iridescence>0,$t=_.sheen>0,Rt=_.transmission>0,Vt=Tt&&!!_.anisotropyMap,B=V&&!!_.clearcoatMap,F=V&&!!_.clearcoatNormalMap,K=V&&!!_.clearcoatRoughnessMap,ht=qt&&!!_.diffuseRoughnessMap,ot=mt&&!!_.iridescenceMap,pt=mt&&!!_.iridescenceThicknessMap,gt=$t&&!!_.sheenColorMap,it=$t&&!!_.sheenRoughnessMap,et=!!_.specularMap,yt=!!_.specularColorMap,kt=!!_.specularIntensityMap,X=Rt&&!!_.transmissionMap,ut=Rt&&!!_.thicknessMap,Mt=!!_.gradientMap,At=!!_.alphaMap,Ut=_.alphaTest>0,zt=!!_.alphaHash,ie=!!_.extensions,St=yi;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(St=i.toneMapping);let ce=vt?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,jt={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:q,fragmentShader:O,defines:_.defines,customVertexShaderID:$,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:xt,batchingColor:xt&&A._colorsTexture!==null,instancing:dt,instancingColor:dt&&A.instanceColor!==null,instancingMorph:dt&&A.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:st,matcap:rt,envMap:_t,envMapMode:_t&&I.mapping,envMapPMREM:vt,envMapMaxLod:vt?ce.length-1:null,envMapSize:vt?ce[0].width:null,aoMap:It,lightMap:Ct,bumpMap:wt,normalMap:Et,displacementMap:at,emissiveMap:bt,normalMapObjectSpace:Et&&_.normalMapType===l0,normalMapTangentSpace:Et&&_.normalMapType===la,packedNormalMap:Et&&_.normalMapType===la&&Vb(_.normalMap.format),metalnessMap:ft,roughnessMap:Lt,anisotropy:Tt,anisotropyMap:Vt,clearcoat:V,clearcoatMap:B,clearcoatNormalMap:F,clearcoatRoughnessMap:K,diffuseRoughness:qt,diffuseRoughnessMap:ht,dispersion:Bt,retroreflection:Ft,iridescence:mt,iridescenceMap:ot,iridescenceThicknessMap:pt,sheen:$t,sheenColorMap:gt,sheenRoughnessMap:it,specularMap:et,specularColorMap:yt,specularIntensityMap:kt,transmission:Rt,transmissionMap:X,thicknessMap:ut,gradientMap:Mt,opaque:_.transparent===!1&&_.blending===Fr&&_.alphaToCoverage===!1,alphaMap:At,alphaTest:Ut,alphaHash:zt,combine:_.combine,mapUv:st&&m(_.map.channel),aoMapUv:It&&m(_.aoMap.channel),lightMapUv:Ct&&m(_.lightMap.channel),bumpMapUv:wt&&m(_.bumpMap.channel),normalMapUv:Et&&m(_.normalMap.channel),displacementMapUv:at&&m(_.displacementMap.channel),emissiveMapUv:bt&&m(_.emissiveMap.channel),metalnessMapUv:ft&&m(_.metalnessMap.channel),roughnessMapUv:Lt&&m(_.roughnessMap.channel),anisotropyMapUv:Vt&&m(_.anisotropyMap.channel),clearcoatMapUv:B&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:F&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(_.sheenRoughnessMap.channel),specularMapUv:et&&m(_.specularMap.channel),specularColorMapUv:yt&&m(_.specularColorMap.channel),specularIntensityMapUv:kt&&m(_.specularIntensityMap.channel),transmissionMapUv:X&&m(_.transmissionMap.channel),thicknessMapUv:ut&&m(_.thicknessMap.channel),alphaMapUv:At&&m(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||Tt),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(st||At),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:W,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:st&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:bt&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ye,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)w.push(E),w.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(p(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let w=u[_.type],E;if(w){let T=Si[w];E=T0.clone(T.uniforms)}else E=_.uniforms;return E}function M(_,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new Bb(i,w,_,s),c.push(E),h.set(w,E)),E}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function b(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:b}}function Wb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function q0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,d,x,p,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:d,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=d,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function l(u,m,d,x,p,g,v){v.reversedDepth===!0&&(p=-p);let M=a(u,m,d,x,p,g);d.transmission>0?n.push(M):d.transparent===!0?s.push(M):e.push(M)}function c(u,m,d,x,p,g){let v=a(u,m,d,x,p,g);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||Xb),n.length>1&&n.sort(m||q0),s.length>1&&s.sort(m||q0)}function f(){for(let u=t,m=i.length;u<m;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function qb(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $0,i.set(n,[o])):s>=r.length?(o=new $0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $b(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Wt};break;case"SpotLight":e={position:new H,direction:new H,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Yb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zb=0;function Kb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jb(i){let t=new $b,e=Yb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Kt,o=new Kt;function a(c){let h=0,f=0,u=0,m=0,d=0,x=0,p=0,g=0,v=0,M=0,y=0,S=0,b=0,_=0,w=0,E=0;c.sort(Kb);for(let A=0,R=c.length;A<R;A++){let C=c[A],L=C.color,P=C.intensity,N=C.distance,I=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ls?I=C.shadow.map.texture:I=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=L.r*P,f+=L.g*P,u+=L.b*P;else if(C.isSunLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[d]=z,n.sunShadowMap[d]=I;let G=U.getViewportCount();for(let W=0;W<G;W++)n.sunShadowMatrix[x+W]=U.getMatrix(W),n.sunShadowCascade[x+W]=U._cascadeData[W];x+=G,d++}n.sun[m]=D,m++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=C.shadow.matrix,S++}n.directional[p]=D,p++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(L).multiplyScalar(P),D.distance=N,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[v]=D;let U=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,U.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=U.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=I,_++}v++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(L).multiplyScalar(P),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=D,M++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let U=C.shadow,z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=D,g++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(P),D.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[y]=D,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==d||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,T.sunLength=m,T.directionalLength=p,T.pointLength=g,T.spotLength=v,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=d,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=w,n.version=Zb++)}function l(c,h){let f=0,u=0,m=0,d=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(y.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),m++}else if(y.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Y0(i){let t=new Jb(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Y0(i),t.set(s,[a])):r>=o.length?(a=new Y0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tM=`uniform sampler2D shadow_pass;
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
}`,eM=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],nM=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Z0=new Kt,ca=new H,fd=new H;function iM(i,t,e){let n=new ts,s=new Pt,r=new Pt,o=new ae,a=new Lr,l=new kl,c={},h=e.maxTextureSize,f={[rs]:an,[an]:rs,[ye]:ye},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Qb,fragmentShader:tM}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new Me;d.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let g=this.type;this.render=function(b,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Hp&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Oi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=g!==this.type;C&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(P=>P.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,P=b.length;L<P;L++){let N=b[L],I=N.shadow;if(I===void 0){ee("WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let D=I.getFrameExtents();s.multiply(D),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,I.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=U,I.map===null||C===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Nr){if(N.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Sn(s.x,s.y,{format:ls,type:Bn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),I.map.texture.name=N.name+".shadowMap",I.map.depthTexture=new ki(s.x,s.y,In),I.map.depthTexture.name=N.name+".shadowMapDepth",I.map.depthTexture.format=xi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ee,I.map.depthTexture.magFilter=Ee}else N.isPointLight?(I.map=new ua(s.x),I.map.depthTexture=new Io(s.x,oi)):(I.map=new Sn(s.x,s.y),I.map.depthTexture=new ki(s.x,s.y,oi)),I.map.depthTexture.name=N.name+".shadowMap",I.map.depthTexture.format=xi,this.type===zs?(I.map.depthTexture.compareFunction=U?sd:id,I.map.depthTexture.minFilter=Le,I.map.depthTexture.magFilter=Le):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ee,I.map.depthTexture.magFilter=Ee);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();N.isPointLight!==!0&&I.updateMatrices(N,w);let G=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:w.layers;for(let W=0;W<z;W++){let q=I.getCamera(W);if(N.isPointLight){let O=I.camera,$=I.matrix,J=N.distance||O.far;J!==O.far&&(O.far=J,O.updateProjectionMatrix()),ca.setFromMatrixPosition(N.matrixWorld),O.position.copy(ca),fd.copy(O.position),fd.add(eM[W]),O.up.copy(nM[W]),O.lookAt(fd),O.updateMatrixWorld(),$.makeTranslation(-ca.x,-ca.y,-ca.z),Z0.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Z0,O.coordinateSystem,O.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,W),i.clear();else{W===0&&(i.setRenderTarget(I.map),i.clear());let O=I.getViewport(W);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),R.viewport(o)}n=I.getFrustum(W),y(_,w,q,N,G,this.type)}I.isPointLightShadow!==!0&&this.type===Nr&&v(I,w),I.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,T,A)};function v(b,_){let w=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Sn(s.x,s.y,{format:ls,type:Bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,w,m,x,null)}function M(b,_,w,E){let T=null,A=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)T=A;else if(T=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=T.uuid,C=_.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let P=L[C];P===void 0&&(P=T.clone(),L[C]=P,_.addEventListener("dispose",S)),T=P}if(T.visible=_.visible,T.wireframe=_.wireframe,E===Nr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=w}return T}function y(b,_,w,E,T,A){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Nr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let L=t.update(b),P=b.material;if(Array.isArray(P)){let N=L.groups;for(let I=0,D=N.length;I<D;I++){let U=N[I],z=P[U.materialIndex];if(z&&z.visible){let G=M(b,z,E,A);b.onBeforeShadow(i,b,_,w,L,G,U),i.renderBufferDirect(w,null,L,G,b,U),b.onAfterShadow(i,b,_,w,L,G,U)}}}else if(P.visible){let N=M(b,P,E,A);b.onBeforeShadow(i,b,_,w,L,N,null),i.renderBufferDirect(w,null,L,N,b,null),b.onAfterShadow(i,b,_,w,L,N,null)}}let C=b.children;for(let L=0,P=C.length;L<P;L++)y(C[L],_,w,E,T,A)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let E=c[w],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function sM(i,t){function e(){let X=!1,ut=new ae,Mt=null,At=new ae(0,0,0,0);return{setMask:function(Ut){Mt!==Ut&&!X&&(i.colorMask(Ut,Ut,Ut,Ut),Mt=Ut)},setLocked:function(Ut){X=Ut},setClear:function(Ut,zt,ie,St,ce){ce===!0&&(Ut*=St,zt*=St,ie*=St),ut.set(Ut,zt,ie,St),At.equals(ut)===!1&&(i.clearColor(Ut,zt,ie,St),At.copy(ut))},reset:function(){X=!1,Mt=null,At.set(-1,0,0,0)}}}function n(){let X=!1,ut=!1,Mt=null,At=null,Ut=null;return{setReversed:function(zt){if(ut!==zt){let ie=t.get("EXT_clip_control");zt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ut=zt;let St=Ut;Ut=null,this.setClear(St)}},getReversed:function(){return ut},setTest:function(zt){zt?j(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(zt){Mt!==zt&&!X&&(i.depthMask(zt),Mt=zt)},setFunc:function(zt){if(ut&&(zt=v0[zt]),At!==zt){switch(zt){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case _r:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=zt}},setLocked:function(zt){X=zt},setClear:function(zt){Ut!==zt&&(Ut=zt,ut&&(zt=1-zt),i.clearDepth(zt))},reset:function(){X=!1,Mt=null,At=null,Ut=null,ut=!1}}}function s(){let X=!1,ut=null,Mt=null,At=null,Ut=null,zt=null,ie=null,St=null,ce=null;return{setTest:function(jt){X||(jt?j(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(jt){ut!==jt&&!X&&(i.stencilMask(jt),ut=jt)},setFunc:function(jt,Ot,he){(Mt!==jt||At!==Ot||Ut!==he)&&(i.stencilFunc(jt,Ot,he),Mt=jt,At=Ot,Ut=he)},setOp:function(jt,Ot,he){(zt!==jt||ie!==Ot||St!==he)&&(i.stencilOp(jt,Ot,he),zt=jt,ie=Ot,St=he)},setLocked:function(jt){X=jt},setClear:function(jt){ce!==jt&&(i.clearStencil(jt),ce=jt)},reset:function(){X=!1,ut=null,Mt=null,At=null,Ut=null,zt=null,ie=null,St=null,ce=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,d=[],x=null,p=!1,g=null,v=null,M=null,y=null,S=null,b=null,_=null,w=new Wt(0,0,0),E=0,T=!1,A=null,R=null,C=null,L=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,D=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=D>=1):U.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=D>=2);let z=null,G={},W=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),O=new ae().fromArray(W),$=new ae().fromArray(q);function J(X,ut,Mt,At){let Ut=new Uint8Array(4),zt=i.createTexture();i.bindTexture(X,zt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<Mt;ie++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(ut+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return zt}let Q={};Q[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(yr),Et(!1),at(Uu),j(i.CULL_FACE),Ct(Oi);function j(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function dt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function xt(X,ut){return X===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ut&&u[i.READ_FRAMEBUFFER]===ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ut),u[i.DRAW_FRAMEBUFFER]=ut,u[i.READ_FRAMEBUFFER]=ut,!0):u[X]===ut?!1:(i.bindFramebuffer(X,ut),u[X]=ut,!0)}function st(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),u[X]||null}function rt(X,ut){let Mt=d,At=!1;if(X){Mt=m.get(ut),Mt===void 0&&(Mt=[],m.set(ut,Mt));let Ut=X.textures;if(Mt.length!==Ut.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,ie=Ut.length;zt<ie;zt++)Mt[zt]=i.COLOR_ATTACHMENT0+zt;Mt.length=Ut.length,At=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,At=!0);At&&i.drawBuffers(Mt)}function _t(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let vt={[Bi]:i.FUNC_ADD,[Vp]:i.FUNC_SUBTRACT,[Gp]:i.FUNC_REVERSE_SUBTRACT};vt[Wp]=i.MIN,vt[Xp]=i.MAX;let It={[qp]:i.ZERO,[$p]:i.ONE,[Yp]:i.SRC_COLOR,[Bu]:i.SRC_ALPHA,[jp]:i.SRC_ALPHA_SATURATE,[Kp]:i.DST_COLOR,[Jo]:i.DST_ALPHA,[Zp]:i.ONE_MINUS_SRC_COLOR,[Hu]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[jo]:i.ONE_MINUS_DST_ALPHA,[Qp]:i.CONSTANT_COLOR,[t0]:i.ONE_MINUS_CONSTANT_COLOR,[e0]:i.CONSTANT_ALPHA,[n0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(X,ut,Mt,At,Ut,zt,ie,St,ce,jt){if(X===Oi){p===!0&&(dt(i.BLEND),p=!1);return}if(p===!1&&(j(i.BLEND),p=!0),X!==Kl){if(X!==g||jt!==T){if((v!==Bi||S!==Bi)&&(i.blendEquation(i.FUNC_ADD),v=Bi,S=Bi),jt)switch(X){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ku:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",X);break}else switch(X){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ku:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",X);break}M=null,y=null,b=null,_=null,w.set(0,0,0),E=0,g=X,T=jt}return}Ut=Ut||ut,zt=zt||Mt,ie=ie||At,(ut!==v||Ut!==S)&&(i.blendEquationSeparate(vt[ut],vt[Ut]),v=ut,S=Ut),(Mt!==M||At!==y||zt!==b||ie!==_)&&(i.blendFuncSeparate(It[Mt],It[At],It[zt],It[ie]),M=Mt,y=At,b=zt,_=ie),(St.equals(w)===!1||ce!==E)&&(i.blendColor(St.r,St.g,St.b,ce),w.copy(St),E=ce),g=X,T=!1}function wt(X,ut){X.side===ye?dt(i.CULL_FACE):j(i.CULL_FACE);let Mt=X.side===an;ut&&(Mt=!Mt),Et(Mt),X.blending===Fr&&X.transparent===!1?Ct(Oi):Ct(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let At=X.stencilWrite;a.setTest(At),At&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ft(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(X){A!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),A=X)}function at(X){X!==Op?(j(i.CULL_FACE),X!==R&&(X===Uu?i.cullFace(i.BACK):X===Bp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=X}function bt(X){X!==C&&(I&&i.lineWidth(X),C=X)}function ft(X,ut,Mt){X?(j(i.POLYGON_OFFSET_FILL),(L!==ut||P!==Mt)&&(L=ut,P=Mt,o.getReversed()&&(ut=-ut,Mt=-Mt),i.polygonOffset(ut,Mt))):dt(i.POLYGON_OFFSET_FILL)}function Lt(X){X?j(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Tt(X){X===void 0&&(X=i.TEXTURE0+N-1),z!==X&&(i.activeTexture(X),z=X)}function V(X,ut,Mt){Mt===void 0&&(z===null?Mt=i.TEXTURE0+N-1:Mt=z);let At=G[Mt];At===void 0&&(At={type:void 0,texture:void 0},G[Mt]=At),(At.type!==X||At.texture!==ut)&&(z!==Mt&&(i.activeTexture(Mt),z=Mt),i.bindTexture(X,ut||Q[X]),At.type=X,At.texture=ut)}function qt(){let X=G[z];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Bt(){try{i.compressedTexImage2D(...arguments)}catch(X){se("WebGLState:",X)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(X){se("WebGLState:",X)}}function mt(){try{i.texSubImage2D(...arguments)}catch(X){se("WebGLState:",X)}}function $t(){try{i.texSubImage3D(...arguments)}catch(X){se("WebGLState:",X)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(X){se("WebGLState:",X)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){se("WebGLState:",X)}}function B(){try{i.texStorage2D(...arguments)}catch(X){se("WebGLState:",X)}}function F(){try{i.texStorage3D(...arguments)}catch(X){se("WebGLState:",X)}}function K(){try{i.texImage2D(...arguments)}catch(X){se("WebGLState:",X)}}function ht(){try{i.texImage3D(...arguments)}catch(X){se("WebGLState:",X)}}function ot(X){return f[X]!==void 0?f[X]:i.getParameter(X)}function pt(X,ut){f[X]!==ut&&(i.pixelStorei(X,ut),f[X]=ut)}function gt(X){O.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),O.copy(X))}function it(X){$.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),$.copy(X))}function et(X,ut){let Mt=c.get(ut);Mt===void 0&&(Mt=new WeakMap,c.set(ut,Mt));let At=Mt.get(X);At===void 0&&(At=i.getUniformBlockIndex(ut,X.name),i.uniformBlockBinding(ut,At,At),Mt.set(X,At))}function yt(X,ut,Mt){let Ut=c.get(ut).get(X);l[Ut]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,Mt),l[Ut]=Mt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,G={},u={},l={},m=new WeakMap,d=[],x=null,p=!1,g=null,v=null,M=null,y=null,S=null,b=null,_=null,w=new Wt(0,0,0),E=0,T=!1,A=null,R=null,C=null,L=null,P=null,O.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:dt,bindFramebuffer:xt,getBoundFramebuffer:st,drawBuffers:rt,useProgram:_t,setBlending:Ct,setMaterial:wt,setFlipSided:Et,setCullFace:at,setLineWidth:bt,setPolygonOffset:ft,setScissorTest:Lt,activeTexture:Tt,bindTexture:V,unbindTexture:qt,compressedTexImage2D:Bt,compressedTexImage3D:Ft,texImage2D:K,texImage3D:ht,pixelStorei:pt,getParameter:ot,updateUBOMapping:et,uniformBlockBinding:yt,texStorage2D:B,texStorage3D:F,texSubImage2D:mt,texSubImage3D:$t,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Vt,scissor:gt,viewport:it,reset:kt}}function rM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,f=new Set,u,m=new WeakMap,d=new Set,x=new FinalizationRegistry(B=>d.delete(B)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,F){return p?new OffscreenCanvas(B,F):yo("canvas")}function v(B,F,K){let ht=1,ot=Vt(B);if((ot.width>K||ot.height>K)&&(ht=K/Math.max(ot.width,ot.height)),ht<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let pt=Math.floor(ht*ot.width),gt=Math.floor(ht*ot.height);u===void 0&&(u=g(pt,gt));let it=F?g(pt,gt):u;return it.width=pt,it.height=gt,it.getContext("2d").drawImage(B,0,0,pt,gt),ee("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+pt+"x"+gt+")."),it}else return"data"in B&&ee("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),B;return B}function M(B){return B.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function y(B){i.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(B,F,K,ht,ot,pt=!1){if(B!==null){if(i[B]!==void 0)return i[B];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let gt;ht&&(gt=t.get("EXT_texture_norm16"),gt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=F;if(F===i.RED&&(K===i.FLOAT&&(it=i.R32F),K===i.HALF_FLOAT&&(it=i.R16F),K===i.UNSIGNED_BYTE&&(it=i.R8),K===i.UNSIGNED_SHORT&&gt&&(it=gt.R16_EXT),K===i.SHORT&&gt&&(it=gt.R16_SNORM_EXT)),F===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.R8UI),K===i.UNSIGNED_SHORT&&(it=i.R16UI),K===i.UNSIGNED_INT&&(it=i.R32UI),K===i.BYTE&&(it=i.R8I),K===i.SHORT&&(it=i.R16I),K===i.INT&&(it=i.R32I)),F===i.RG&&(K===i.FLOAT&&(it=i.RG32F),K===i.HALF_FLOAT&&(it=i.RG16F),K===i.UNSIGNED_BYTE&&(it=i.RG8),K===i.UNSIGNED_SHORT&&gt&&(it=gt.RG16_EXT),K===i.SHORT&&gt&&(it=gt.RG16_SNORM_EXT)),F===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RG8UI),K===i.UNSIGNED_SHORT&&(it=i.RG16UI),K===i.UNSIGNED_INT&&(it=i.RG32UI),K===i.BYTE&&(it=i.RG8I),K===i.SHORT&&(it=i.RG16I),K===i.INT&&(it=i.RG32I)),F===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RGB8UI),K===i.UNSIGNED_SHORT&&(it=i.RGB16UI),K===i.UNSIGNED_INT&&(it=i.RGB32UI),K===i.BYTE&&(it=i.RGB8I),K===i.SHORT&&(it=i.RGB16I),K===i.INT&&(it=i.RGB32I)),F===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),K===i.UNSIGNED_INT&&(it=i.RGBA32UI),K===i.BYTE&&(it=i.RGBA8I),K===i.SHORT&&(it=i.RGBA16I),K===i.INT&&(it=i.RGBA32I)),F===i.RGB&&(K===i.UNSIGNED_SHORT&&gt&&(it=gt.RGB16_EXT),K===i.SHORT&&gt&&(it=gt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),F===i.RGBA){let et=pt?_o:xe.getTransfer(ot);K===i.FLOAT&&(it=i.RGBA32F),K===i.HALF_FLOAT&&(it=i.RGBA16F),K===i.UNSIGNED_BYTE&&(it=et===Se?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&gt&&(it=gt.RGBA16_EXT),K===i.SHORT&&gt&&(it=gt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(B,F){let K;return B?F===null||F===oi||F===Os?K=i.DEPTH24_STENCIL8:F===In?K=i.DEPTH32F_STENCIL8:F===Ur&&(K=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===oi||F===Os?K=i.DEPTH_COMPONENT24:F===In?K=i.DEPTH_COMPONENT32F:F===Ur&&(K=i.DEPTH_COMPONENT16),K}function w(B,F){return M(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ee&&B.minFilter!==Le?Math.log2(Math.max(F.width,F.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?F.mipmaps.length:1}function E(B){let F=new WeakRef(B);n.get(B).__ref=F,d.add(F),x.register(B,F,F)}function T(B){let F=n.get(B).__ref;F!==void 0&&(d.delete(F),x.unregister(F))}function A(B){C(B.target)}function R(B){L(B.target)}function C(B){B.removeEventListener("dispose",A),T(B),N(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&f.delete(B)}function L(B){B.removeEventListener("dispose",R),T(B),D(B)}function P(){for(let B of d){let F=B.deref();F!==void 0&&(F.isRenderTarget===!0?L(F):C(F))}d.clear(),f.clear()}function N(B){let F=n.get(B);if(F.__webglInit===void 0)return;let K=B.source,ht=m.get(K);if(ht){let ot=ht[F.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&I(B),Object.keys(ht).length===0&&m.delete(K)}n.remove(B)}function I(B){let F=n.get(B);i.deleteTexture(F.__webglTexture);let K=B.source,ht=m.get(K);delete ht[F.__cacheKey],o.memory.textures--}function D(B){let F=n.get(B);F.__depthDisposeCallback&&F.__depthDisposeCallback();let K=B.depthTexture;if(K&&K.renderTarget===B&&C(K),B.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(F.__webglFramebuffer[ot]))for(let pt=0;pt<F.__webglFramebuffer[ot].length;pt++)i.deleteFramebuffer(F.__webglFramebuffer[ot][pt]);else i.deleteFramebuffer(F.__webglFramebuffer[ot]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[ot])}else{if(Array.isArray(F.__webglFramebuffer))for(let ot=0;ot<F.__webglFramebuffer.length;ot++)i.deleteFramebuffer(F.__webglFramebuffer[ot]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let ot=0;ot<F.__webglColorRenderbuffer.length;ot++)F.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[ot]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let ht=B.textures;for(let ot=0,pt=ht.length;ot<pt;ot++){let gt=n.get(ht[ot]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(ht[ot])}n.remove(B)}let U=0;function z(){U=0}function G(){return U}function W(B){U=B}function q(){let B=U;return B>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,B}function O(B){let F=[];return F.push(B.wrapS),F.push(B.wrapT),F.push(B.wrapR||0),F.push(B.magFilter),F.push(B.minFilter),F.push(B.anisotropy),F.push(B.internalFormat),F.push(B.format),F.push(B.type),F.push(B.generateMipmaps),F.push(B.mipmapsAutoUpdate),F.push(B.premultiplyAlpha),F.push(B.flipY),F.push(B.unpackAlignment),F.push(B.colorSpace),F.join()}function $(B,F){let K=n.get(B);if(B.isVideoTexture&&$t(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&K.__version!==B.version){let ht=B.image;if(ht===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(K,B,F);return}}else B.isExternalTexture&&(K.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+F)}function J(B,F){let K=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){Ct(K,B,F);return}else B.isExternalTexture&&(K.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+F)}function Q(B,F){let K=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){Ct(K,B,F);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+F)}function j(B,F){let K=n.get(B);if(B.version>0&&K.__version!==B.version){wt(K,B,F);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+F)}let dt={[ji]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},xt={[Ee]:i.NEAREST,[jl]:i.NEAREST_MIPMAP_NEAREST,[Zu]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[o0]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},st={[h0]:i.NEVER,[rd]:i.ALWAYS,[u0]:i.LESS,[id]:i.LEQUAL,[d0]:i.EQUAL,[sd]:i.GEQUAL,[f0]:i.GREATER,[p0]:i.NOTEQUAL};function rt(B,F){let K=F.magFilter,ht=F.minFilter;if(F.type===In&&F.format!==xi&&F.format!==bi&&t.has("OES_texture_float_linear")===!1&&((K!==Ee||ht!==Ee&&ht!==jl)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ee,ht=ht!==Ee&&ht!==Le&&F.mipmaps.length>0?jl:Ee),i.texParameteri(B,i.TEXTURE_WRAP_S,dt[F.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,dt[F.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,dt[F.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,xt[K]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,xt[ht]),F.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,st[F.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===Ee||F.minFilter!==Zu&&F.minFilter!==Cn||F.type===In&&t.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function _t(B,F){let K=!1;B.__webglInit===void 0&&(B.__webglInit=!0,F.addEventListener("dispose",A),E(F));let ht=F.source,ot=m.get(ht);ot===void 0&&(ot={},m.set(ht,ot));let pt=O(F);if(pt!==B.__cacheKey){ot[pt]===void 0&&(ot[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ot[pt].usedTimes++;let gt=ot[B.__cacheKey];gt!==void 0&&(ot[B.__cacheKey].usedTimes--,gt.usedTimes===0&&I(F)),B.__cacheKey=pt,B.__webglTexture=ot[pt].texture}return K}function vt(B,F,K){return Math.floor(Math.floor(B/K)/F)}function It(B,F,K,ht){let pt=B.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,K,ht,F.data);else{pt.sort((kt,X)=>kt.start-X.start);let gt=0;for(let kt=1;kt<pt.length;kt++){let X=pt[gt],ut=pt[kt],Mt=X.start+X.count,At=vt(ut.start,F.width,4),Ut=vt(X.start,F.width,4);ut.start<=Mt+1&&At===Ut&&vt(ut.start+ut.count-1,F.width,4)===At?X.count=Math.max(X.count,ut.start+ut.count-X.start):(++gt,pt[gt]=ut)}pt.length=gt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let kt=0,X=pt.length;kt<X;kt++){let ut=pt[kt],Mt=Math.floor(ut.start/4),At=Math.ceil(ut.count/4),Ut=Mt%F.width,zt=Math.floor(Mt/F.width),ie=At,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,zt,ie,St,K,ht,F.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function Ct(B,F,K){let ht=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(ht=i.TEXTURE_3D);let ot=_t(B,F),pt=F.source;e.bindTexture(ht,B.__webglTexture,i.TEXTURE0+K);let gt=n.get(pt);if(pt.version!==gt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let St=xe.getPrimaries(xe.workingColorSpace),ce=F.colorSpace===Pn?null:xe.getPrimaries(F.colorSpace),jt=F.colorSpace===Pn||St===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment);let et=v(F.image,!1,s.maxTextureSize);et=Rt(F,et);let yt=r.convert(F.format,F.colorSpace),kt=r.convert(F.type),X=b(F.internalFormat,yt,kt,F.normalized,F.colorSpace,F.isVideoTexture);rt(ht,F);let ut,Mt=F.mipmaps,At=F.isVideoTexture!==!0,Ut=gt.__version===void 0||ot===!0,zt=pt.dataReady,ie=w(F,et);if(F.isDepthTexture)X=_(F.format===bi,F.type),Ut&&(At?e.texStorage2D(i.TEXTURE_2D,1,X,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,X,et.width,et.height,0,yt,kt,null));else if(F.isDataTexture)if(Mt.length>0){At&&Ut&&e.texStorage2D(i.TEXTURE_2D,ie,X,Mt[0].width,Mt[0].height);for(let St=0,ce=Mt.length;St<ce;St++)ut=Mt[St],At?zt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,ut.width,ut.height,yt,kt,ut.data):e.texImage2D(i.TEXTURE_2D,St,X,ut.width,ut.height,0,yt,kt,ut.data);F.generateMipmaps=!1}else At?(Ut&&e.texStorage2D(i.TEXTURE_2D,ie,X,et.width,et.height),zt&&It(F,et,yt,kt)):e.texImage2D(i.TEXTURE_2D,0,X,et.width,et.height,0,yt,kt,et.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){At&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,X,Mt[0].width,Mt[0].height,et.depth);for(let St=0,ce=Mt.length;St<ce;St++)if(ut=Mt[St],F.format!==Qe)if(yt!==null)if(At){if(zt)if(F.layerUpdates.size>0){let jt=ud(ut.width,ut.height,F.format,F.type);for(let Ot of F.layerUpdates){let he=ut.data.subarray(Ot*jt/ut.data.BYTES_PER_ELEMENT,(Ot+1)*jt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Ot,ut.width,ut.height,1,yt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,ut.width,ut.height,et.depth,yt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,X,ut.width,ut.height,et.depth,0,ut.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,ut.width,ut.height,et.depth,yt,kt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,X,ut.width,ut.height,et.depth,0,yt,kt,ut.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{At&&Ut&&e.texStorage2D(i.TEXTURE_2D,ie,X,Mt[0].width,Mt[0].height);for(let St=0,ce=Mt.length;St<ce;St++)ut=Mt[St],F.format!==Qe?yt!==null?At?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,ut.width,ut.height,yt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,St,X,ut.width,ut.height,0,ut.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?zt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,ut.width,ut.height,yt,kt,ut.data):e.texImage2D(i.TEXTURE_2D,St,X,ut.width,ut.height,0,yt,kt,ut.data)}else if(F.isDataArrayTexture)if(At){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,X,et.width,et.height,et.depth),zt)if(F.layerUpdates.size>0){let St=ud(et.width,et.height,F.format,F.type);for(let ce of F.layerUpdates){let jt=et.data.subarray(ce*St/et.data.BYTES_PER_ELEMENT,(ce+1)*St/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,et.width,et.height,1,yt,kt,jt)}F.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,yt,kt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,X,et.width,et.height,et.depth,0,yt,kt,et.data);else if(F.isData3DTexture)At?(Ut&&e.texStorage3D(i.TEXTURE_3D,ie,X,et.width,et.height,et.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,yt,kt,et.data)):e.texImage3D(i.TEXTURE_3D,0,X,et.width,et.height,et.depth,0,yt,kt,et.data);else if(F.isFramebufferTexture){if(Ut)if(At)e.texStorage2D(i.TEXTURE_2D,ie,X,et.width,et.height);else{let St=et.width,ce=et.height;for(let jt=0;jt<ie;jt++)e.texImage2D(i.TEXTURE_2D,jt,X,St,ce,0,yt,kt,null),St>>=1,ce>>=1}}else if(F.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let St=i.canvas;if(St.getAttribute("content")!=="drawable"&&St.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==St){St.appendChild(et),f.add(F),St.onpaint=he=>{let qe=he.changedElements;for(let Jn of f)qe.includes(Jn.image)&&(Jn.needsUpdate=!0)},St.requestPaint();return}let ce;try{ce=St.getElementImageDefaultSize(et)}catch(he){if(he.name!=="InvalidStateError")throw he;St.requestPaint();return}let jt=Math.ceil(ce.width),Ot=Math.ceil(ce.height);if(jt===0||Ot===0)return;(Ut||B.__width!==jt||B.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,jt,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=jt,B.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:jt,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(At&&Ut){let St=Vt(Mt[0]);e.texStorage2D(i.TEXTURE_2D,ie,X,St.width,St.height)}for(let St=0,ce=Mt.length;St<ce;St++)ut=Mt[St],At?zt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,yt,kt,ut):e.texImage2D(i.TEXTURE_2D,St,X,yt,kt,ut);F.generateMipmaps=!1}else if(At){if(Ut){let St=Vt(et);e.texStorage2D(i.TEXTURE_2D,ie,X,St.width,St.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,kt,et)}else e.texImage2D(i.TEXTURE_2D,0,X,yt,kt,et);M(F)&&F.mipmapsAutoUpdate===!0&&y(ht),gt.__version=pt.version,F.onUpdate&&F.onUpdate(F)}B.__version=F.version}function wt(B,F,K){if(F.image.length!==6)return;let ht=_t(B,F),ot=F.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+K);let pt=n.get(ot);if(ot.version!==pt.__version||ht===!0){e.activeTexture(i.TEXTURE0+K);let gt=xe.getPrimaries(xe.workingColorSpace),it=F.colorSpace===Pn?null:xe.getPrimaries(F.colorSpace),et=F.colorSpace===Pn||gt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let yt=F.isCompressedTexture||F.image[0].isCompressedTexture,kt=F.image[0]&&F.image[0].isDataTexture,X=[];for(let Ot=0;Ot<6;Ot++)!yt&&!kt?X[Ot]=v(F.image[Ot],!0,s.maxCubemapSize):X[Ot]=kt?F.image[Ot].image:F.image[Ot],X[Ot]=Rt(F,X[Ot]);let ut=X[0],Mt=r.convert(F.format,F.colorSpace),At=r.convert(F.type),Ut=b(F.internalFormat,Mt,At,F.normalized,F.colorSpace),zt=F.isVideoTexture!==!0,ie=pt.__version===void 0||ht===!0,St=ot.dataReady,ce=w(F,ut);rt(i.TEXTURE_CUBE_MAP,F);let jt;if(F.isDepthTexture){if(Ut=_(F.format===bi,F.type),ie)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,ut.width,ut.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ut,ut.width,ut.height,0,Mt,At,null)}else if(yt){zt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ut,ut.width,ut.height);for(let Ot=0;Ot<6;Ot++){jt=X[Ot].mipmaps;for(let he=0;he<jt.length;he++){let qe=jt[he];F.format!==Qe?Mt!==null?zt?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,he,0,0,qe.width,qe.height,Mt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,he,Ut,qe.width,qe.height,0,qe.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,he,0,0,qe.width,qe.height,Mt,At,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,he,Ut,qe.width,qe.height,0,Mt,At,qe.data)}}}else{if(jt=F.mipmaps,zt&&ie){jt.length>0&&ce++;let Ot=Vt(X[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ut,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(kt){zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,X[Ot].width,X[Ot].height,Mt,At,X[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ut,X[Ot].width,X[Ot].height,0,Mt,At,X[Ot].data);for(let he=0;he<jt.length;he++){let Jn=jt[he].image[Ot].image;zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,he+1,0,0,Jn.width,Jn.height,Mt,At,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,he+1,Ut,Jn.width,Jn.height,0,Mt,At,Jn.data)}}else{zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Mt,At,X[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ut,Mt,At,X[Ot]);for(let he=0;he<jt.length;he++){let qe=jt[he];zt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,he+1,0,0,Mt,At,qe.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,he+1,Ut,Mt,At,qe.image[Ot])}}}M(F)&&F.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),pt.__version=ot.version,F.onUpdate&&F.onUpdate(F)}B.__version=F.version}function Et(B,F,K,ht,ot,pt){let gt=r.convert(K.format,K.colorSpace),it=r.convert(K.type),et=b(K.internalFormat,gt,it,K.normalized,K.colorSpace),yt=n.get(F),kt=n.get(K);if(kt.__renderTarget=F,!yt.__hasExternalTextures){let X=Math.max(1,F.width>>pt),ut=Math.max(1,F.height>>pt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,pt,et,X,ut,F.depth,0,gt,it,null):e.texImage2D(ot,pt,et,X,ut,0,gt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),mt(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ot,kt.__webglTexture,0,Ft(F)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ot,kt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(B,F,K){if(i.bindRenderbuffer(i.RENDERBUFFER,B),F.depthBuffer){let ht=F.depthTexture,ot=ht&&ht.isDepthTexture?ht.type:null,pt=_(F.stencilBuffer,ot),gt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(F),pt,F.width,F.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(F),pt,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,pt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,B)}else{let ht=F.textures;for(let ot=0;ot<ht.length;ot++){let pt=ht[ot],gt=r.convert(pt.format,pt.colorSpace),it=r.convert(pt.type),et=b(pt.internalFormat,gt,it,pt.normalized,pt.colorSpace);mt(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(F),et,F.width,F.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(F),et,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,et,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(B,F,K){let ht=F.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(F.depthTexture);ot.__renderTarget=F;let pt=ht?F.depthTexture.image[0]:F.depthTexture.image;(!ot.__webglTexture||pt.width!==F.width||pt.height!==F.height)&&(pt.width=F.width,pt.height=F.height,F.depthTexture.needsUpdate=!0),ht?j(F.depthTexture,0):$(F.depthTexture,0);let gt=ot.__webglTexture,it=Ft(F),et=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,yt=F.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(F.depthTexture.format===xi)mt(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,et,gt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,yt,et,gt,0);else if(F.depthTexture.format===bi)mt(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,et,gt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,yt,et,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(B){let F=n.get(B),K=B.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==B.depthTexture){let ht=B.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),ht){let ot=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,ht.removeEventListener("dispose",ot)};ht.addEventListener("dispose",ot),F.__depthDisposeCallback=ot}F.__boundDepthTexture=ht}if(B.depthTexture&&!F.__autoAllocateDepthBuffer)if(K)for(let ht=0;ht<6;ht++)bt(F.__webglFramebuffer[ht],B,ht);else B.texture.mipmaps.length>0?bt(F.__webglFramebuffer[0],B,0):bt(F.__webglFramebuffer,B,0);else if(K){F.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[ht]),F.__webglDepthbuffer[ht]===void 0)F.__webglDepthbuffer[ht]=i.createRenderbuffer(),at(F.__webglDepthbuffer[ht],B,!1);else{let ot=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=F.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,pt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),at(F.__webglDepthbuffer,B,!1);else{let ot=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(B,F,K){let ht=n.get(B);F!==void 0&&Et(ht.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ft(B)}function Tt(B){let F=B.texture,K=n.get(B),ht=n.get(F);B.addEventListener("dispose",R),E(B);let ot=B.textures,pt=B.isWebGLCubeRenderTarget===!0,gt=ot.length>1;if(gt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=F.version,o.memory.textures++),pt){K.__webglFramebuffer=[];for(let it=0;it<6;it++)if(F.mipmaps.length>0){K.__webglFramebuffer[it]=[];for(let et=0;et<F.mipmaps.length;et++)K.__webglFramebuffer[it][et]=i.createFramebuffer()}else K.__webglFramebuffer[it]=i.createFramebuffer()}else{if(F.mipmaps.length>0){K.__webglFramebuffer=[];for(let it=0;it<F.mipmaps.length;it++)K.__webglFramebuffer[it]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(gt)for(let it=0,et=ot.length;it<et;it++){let yt=n.get(ot[it]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&mt(B)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){let et=ot[it];K.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[it]);let yt=r.convert(et.format,et.colorSpace),kt=r.convert(et.type),X=b(et.internalFormat,yt,kt,et.normalized,et.colorSpace,B.isXRRenderTarget===!0),ut=Ft(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,X,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,K.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),at(K.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),rt(i.TEXTURE_CUBE_MAP,F);for(let it=0;it<6;it++)if(F.mipmaps.length>0)for(let et=0;et<F.mipmaps.length;et++)Et(K.__webglFramebuffer[it][et],B,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,et);else Et(K.__webglFramebuffer[it],B,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);M(F)?y(i.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let it=0,et=ot.length;it<et;it++){let yt=ot[it],kt=n.get(yt),X=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(X=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,kt.__webglTexture),rt(X,yt),Et(K.__webglFramebuffer,B,yt,i.COLOR_ATTACHMENT0+it,X,0),M(yt)&&y(X)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(it=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ht.__webglTexture),rt(it,F),F.mipmaps.length>0)for(let et=0;et<F.mipmaps.length;et++)Et(K.__webglFramebuffer[et],B,F,i.COLOR_ATTACHMENT0,it,et);else Et(K.__webglFramebuffer,B,F,i.COLOR_ATTACHMENT0,it,0);M(F)?y(it):F.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&ft(B)}function V(B){let F=B.textures;for(let K=0,ht=F.length;K<ht;K++){let ot=F[K];if(M(ot)&&ot.mipmapsAutoUpdate===!0){let pt=S(B),gt=n.get(ot).__webglTexture;e.bindTexture(pt,gt),y(pt),e.unbindTexture()}}}let qt=[];function Bt(B){if(B.samples>0){if(mt(B)===!1){let F=B.textures,K=B.width,ht=B.height,ot=i.COLOR_BUFFER_BIT,pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(B),it=F.length>1;if(it)for(let yt=0;yt<F.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let yt=0;yt<F.length;yt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let kt=n.get(F[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,K,ht,0,0,K,ht,ot,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+yt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&qt.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let yt=0;yt<F.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let kt=n.get(F[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let F=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function Ft(B){return Math.min(s.maxSamples,B.samples)}function mt(B){let F=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function $t(B){let F=o.render.frame;h.get(B)!==F&&(h.set(B,F),B.update())}function Rt(B,F){let K=B.colorSpace,ht=B.format,ot=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||K!==vo&&K!==Pn&&(xe.getTransfer(K)===Se?(ht!==Qe||ot!==Ve)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",K)),F}function Vt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=z,this.getTextureUnits=G,this.setTextureUnits=W,this.setTexture2D=$,this.setTexture2DArray=J,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=Lt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=mt,this.dispose=P}function oM(i,t){function e(n,s=Pn){let r,o=xe.getTransfer(s);if(n===Ve)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return i.BYTE;if(n===Ju)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===ed)return i.RGB;if(n===Qe)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===as)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===hc||n===uc||n===dc||n===fc||n===oa||n===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===hc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===bc||n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Ic||n===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===aa||n===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var aM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lM=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:aM,fragmentShader:lM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Md=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,d=null,x=typeof XRWebGLBinding<"u",p=new bd,g={},v=e.getContextAttributes(),M=null,y=null,S=[],b=[],_=new Pt,w=null,E=null,T=new Mn;T.viewport=new ae;let A=new Mn;A.viewport=new ae;let R=[T,A],C=new Zl,L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let $=S[O];return $===void 0&&($=new wr,S[O]=$),$.getTargetRaySpace()},this.getControllerGrip=function(O){let $=S[O];return $===void 0&&($=new wr,S[O]=$),$.getGripSpace()},this.getHand=function(O){let $=S[O];return $===void 0&&($=new wr,S[O]=$),$.getHandSpace()};function N(O){let $=b.indexOf(O.inputSource);if($===-1)return;let J=S[$];J!==void 0&&(J.update(O.inputSource,O.frame,c||o),J.dispatchEvent({type:O.type,data:O.inputSource}))}function I(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",D);for(let O=0;O<S.length;O++){let $=b[O];$!==null&&(b[O]=null,S[O].disconnect($))}L=null,P=null,p.reset();for(let O in g)delete g[O];if(t.setRenderTarget(M),m=null,u=null,f=null,s=null,y=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),E!==null){let O=E.camera;O.fov=E.fov,O.zoom=E.zoom,O.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",I),s.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Q=null,j=null;v.depth&&(j=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=v.stencil?bi:xi,Q=v.stencil?Os:oi);let dt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Sn(u.textureWidth,u.textureHeight,{format:Qe,type:Ve,depthTexture:new ki(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Sn(m.framebufferWidth,m.framebufferHeight,{format:Qe,type:Ve,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(O){for(let $=0;$<O.removed.length;$++){let J=O.removed[$],Q=b.indexOf(J);Q>=0&&(b[Q]=null,S[Q].disconnect(J))}for(let $=0;$<O.added.length;$++){let J=O.added[$],Q=b.indexOf(J);if(Q===-1){for(let dt=0;dt<S.length;dt++)if(dt>=b.length){b.push(J),Q=dt;break}else if(b[dt]===null){b[dt]=J,Q=dt;break}if(Q===-1)break}let j=S[Q];j&&j.connect(J)}}function U(O,$){$===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices($.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let $=O.near,J=O.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(J=p.depthFar)),C.near=A.near=T.near=$,C.far=A.far=T.far=J,(L!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,P=C.far),C.layers.mask=O.layers.mask|6,T.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let Q=O.parent,j=C.cameras;U(C,Q);for(let dt=0;dt<j.length;dt++)U(j[dt],Q);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&O.isPerspectiveCamera&&(E={camera:O,fov:O.fov,zoom:O.zoom}),z(O,C,Q)};function z(O,$,J){J===null?O.matrix.copy($.matrixWorld):(O.matrix.copy(J.matrixWorld),O.matrix.invert(),O.matrix.multiply($.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy($.projectionMatrix),O.projectionMatrixInverse.copy($.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=bl*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(O){return g[O]};let G=null;function W(O,$){if(h=$.getViewerPose(c||o),d=$,h!==null){let J=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let Q=!1;J.length!==C.cameras.length&&(C.cameras.length=0,Q=!0);for(let st=0;st<J.length;st++){let rt=J[st],_t=null;if(m!==null)_t=m.getViewport(rt);else{let It=f.getViewSubImage(u,rt);_t=It.viewport,st===0&&(t.setRenderTargetTextures(y,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(y))}let vt=R[st];vt===void 0&&(vt=new Mn,vt.layers.enable(st),vt.viewport=new ae,R[st]=vt),vt.matrix.fromArray(rt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(rt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(_t.x,_t.y,_t.width,_t.height),st===0&&(C.matrix.copy(vt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Q===!0&&C.cameras.push(vt)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let st=f.getDepthInformation(J[0]);st&&st.isValid&&st.texture&&p.init(st,s.renderState)}if(j&&j.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let st=0;st<J.length;st++){let rt=J[st].camera;if(rt){let _t=g[rt];_t||(_t=new Po,g[rt]=_t);let vt=f.getCameraImage(rt);_t.sourceTexture=vt}}}}for(let J=0;J<S.length;J++){let Q=b[J],j=S[J];Q!==null&&j!==void 0&&j.update(Q,$,c||o)}G&&G(O,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),d=null}let q=new K0;q.setAnimationLoop(W),this.setAnimationLoop=function(O){G=O},this.dispose=function(){}}},cM=new Kt,om=new oe;om.set(-1,0,0,0,1,0,0,0,1);function hM(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,ld(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&m(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===an&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===an&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(cM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(om),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uM(i,t,e,n){let s={},r={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(d(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let S=M.program;n.updateUBOMapping(v,S);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=i.createBuffer(),y=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let w=y[b];if(Array.isArray(w))for(let E=0,T=w.length;E<T;E++)h(w[E],b,E,S);else h(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,S){if(u(v,M,y,S)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let E=0;E<_.length;E++){let T=_[E],A=x(T,!0);f(T,v.__data,w),w+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function f(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,S){let b=v.value,_=M+"_"+y;if(Array.isArray(b)){S[_]===void 0&&(S[_]=[]);let w=S[_],E=!1;for(let T=0;T<b.length;T++)m(b[T],w,T)===!0&&(E=!0);return E}return m(b,S,_)}function m(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let S=M[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function d(v){let M=v.uniforms,y=0,S=16;for(let _=0,w=M.length;_<w;_++){let E=Array.isArray(M[_])?M[_]:[M[_]];for(let T=0,A=E.length;T<A;T++){let R=E[T],C=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(M[_])||Array.isArray(R.value),P=y;for(let I=0,D=C.length;I<D;I++){let U=C[I],z=x(U,L),G=y%S,W=G%z.boundary,q=G+W;y+=W,q!==0&&S-q<z.storage&&(y+=S-q),I===0&&(P=y),y+=z.storage}let N=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new N((y-P)/Float32Array.BYTES_PER_ELEMENT),R.__offset=P}}let b=y%S;return b>0&&(y+=S-b),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var dM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function fM(){return Mi===null&&(Mi=new pn(dM,16,16,ls,Bn),Mi.name="DFG_LUT",Mi.minFilter=Le,Mi.magFilter=Le,Mi.wrapS=fn,Mi.wrapT=fn,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Vc=class{constructor(t={}){let{canvas:e=m0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Ve}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=m,p=new Set([sc,ic,nc]),g=new Set([Ve,oi,Ur,Os,tc,ec]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,_=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,R=null,C=null,L=null,P=null;this._outputColorSpace=bn;let N=0,I=0,D=null,U=-1,z=null,G=new ae,W=new ae,q=null,O=new Wt(0),$=0,J=e.width,Q=e.height,j=1,dt=null,xt=null,st=new ae(0,0,J,Q),rt=new ae(0,0,J,Q),_t=!1,vt=new ts,It=new Al,Ct=!1,wt=!1,Et=new Kt,at=new H,bt=new ae,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Tt(){return D===null?j:1}let V=n;function qt(k,Y){return e.getContext(k,Y)}let Bt,Ft,mt,$t,Rt,Vt,B,F,K,ht,ot,pt,gt,it,et,yt,kt,X,ut,Mt,At,Ut,zt;try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),V===null){let Y="webgl2";if(V=qt(Y,k),V===null)throw qt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(k){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),se("WebGLRenderer: "+k.message),k}function ie(){Bt=new wy(V),Bt.init(),At=new oM(V,Bt),Ft=new fy(V,Bt,t,At),mt=new sM(V,Bt),Ft.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),C=V.createFramebuffer(),L=V.createFramebuffer(),P=V.createFramebuffer(),$t=new Ay(V),Rt=new Wb,Vt=new rM(V,Bt,mt,Rt,Ft,At,$t),B=new Sy(T),F=new T1(V),Ut=new uy(V,F),K=new Ey(V,F,$t,Ut),ht=new Cy(V,K,F,Ut,$t),X=new Ry(V,Ft,Vt),et=new py(Rt),ot=new Gb(T,B,Bt,Ft,Ut,et),pt=new hM(T,Rt),gt=new qb,it=new jb(Bt),kt=new hy(T,B,mt,ht,d,l),yt=new iM(T,ht,Ft),zt=new uM(V,$t,Ft,mt),ut=new dy(V,Bt,$t),Mt=new Ty(V,Bt,$t),$t.programs=ot.programs,T.capabilities=Ft,T.extensions=Bt,T.properties=Rt,T.renderLists=gt,T.shadowMap=yt,T.state=mt,T.info=$t}x!==Ve&&(E=new Py(x,e.width,e.height,a,s,r));let St=new Md(T,V);this.xr=St,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let k=Bt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Bt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(k){k===void 0||k===j||(j=k,this.setSize(J,Q,!1))},this.getSize=function(k){return k.set(J,Q)},this.setSize=function(k,Y,lt=!0){if(St.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}J=k,Q=Y,e.width=Math.floor(k*j),e.height=Math.floor(Y*j),lt===!0&&(e.style.width=k+"px",e.style.height=Y+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,k,Y)},this.getDrawingBufferSize=function(k){return k.set(J*j,Q*j).floor()},this.setDrawingBufferSize=function(k,Y,lt){J=k,Q=Y,j=lt,e.width=Math.floor(k*lt),e.height=Math.floor(Y*lt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,k,Y)},this.setEffects=function(k){if(x===Ve){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let Y=0;Y<k.length;Y++)if(k[Y].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(G)},this.getViewport=function(k){return k.copy(st)},this.setViewport=function(k,Y,lt,tt){k.isVector4?st.set(k.x,k.y,k.z,k.w):st.set(k,Y,lt,tt),mt.viewport(G.copy(st).multiplyScalar(Tt()).round())},this.getScissor=function(k){return k.copy(rt)},this.setScissor=function(k,Y,lt,tt){k.isVector4?rt.set(k.x,k.y,k.z,k.w):rt.set(k,Y,lt,tt),mt.scissor(W.copy(rt).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(k){mt.setScissorTest(_t=k)},this.setOpaqueSort=function(k){dt=k},this.setTransparentSort=function(k){xt=k},this.getClearColor=function(k){return k.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(k=!0,Y=!0,lt=!0){let tt=0;if(k){let nt=!1;if(D!==null){let Dt=D.texture.format;nt=p.has(Dt)}if(nt){let Dt=D.texture.type,Yt=g.has(Dt),Nt=kt.getClearColor(),Gt=kt.getClearAlpha(),te=Nt.r,re=Nt.g,ge=Nt.b;Yt?(v[0]=te,v[1]=re,v[2]=ge,v[3]=Gt,V.clearBufferuiv(V.COLOR,0,v)):(M[0]=te,M[1]=re,M[2]=ge,M[3]=Gt,V.clearBufferiv(V.COLOR,0,M))}else tt|=V.COLOR_BUFFER_BIT}Y&&(tt|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(tt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&V.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),R=k},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),E!==null&&E.dispose(),kt.dispose(),gt.dispose(),it.dispose(),Vt.dispose(),Rt.dispose(),B.dispose(),ht.dispose(),K.dispose(),Ut.dispose(),zt.dispose(),ot.dispose(),St.dispose(),St.removeEventListener("sessionstart",zf),St.removeEventListener("sessionend",Of),Ss.stop()};function ce(k){k.preventDefault(),bo("WebGLRenderer: Context Lost."),A=!0}function jt(){bo("WebGLRenderer: Context Restored."),A=!1;let k=$t.autoReset,Y=yt.enabled,lt=yt.autoUpdate,tt=yt.needsUpdate,nt=yt.type;ie(),$t.autoReset=k,yt.enabled=Y,yt.autoUpdate=lt,yt.needsUpdate=tt,yt.type=nt}function Ot(k){se("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function he(k){let Y=k.target;Y.removeEventListener("dispose",he),qe(Y)}function qe(k){Jn(k),Rt.remove(k)}function Jn(k){let Y=Rt.get(k).programs;Y!==void 0&&(Y.forEach(function(lt){ot.releaseProgram(lt)}),(k.isShaderMaterial||k.isNodeMaterial)&&ot.releaseShaderCache(k))}this.renderBufferDirect=function(k,Y,lt,tt,nt,Dt){Y===null&&(Y=ft);let Yt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Nt=dx(k,Y,lt,tt,nt);mt.setMaterial(tt,Yt);let Gt=lt.index,te=1;if(tt.wireframe===!0){if(Gt=K.getWireframeAttribute(lt),Gt===void 0)return;te=2}let re=lt.drawRange,ge=lt.attributes.position,Jt=re.start*te,fe=(re.start+re.count)*te;Dt!==null&&(Jt=Math.max(Jt,Dt.start*te),fe=Math.min(fe,(Dt.start+Dt.count)*te)),Gt!==null?(Jt=Math.max(Jt,0),fe=Math.min(fe,Gt.count)):ge!=null&&(Jt=Math.max(Jt,0),fe=Math.min(fe,ge.count));let Be=fe-Jt;if(Be<0||Be===1/0)return;Ut.setup(nt,tt,Nt,lt,Gt);let Ae,Te=ut;if(Gt!==null&&(Ae=F.get(Gt),Te=Mt,Te.setIndex(Ae)),nt.isMesh)tt.wireframe===!0?(mt.setLineWidth(tt.wireframeLinewidth*Tt()),Te.setMode(V.LINES)):Te.setMode(V.TRIANGLES);else if(nt.isLine){let cn=tt.linewidth;cn===void 0&&(cn=1),mt.setLineWidth(cn*Tt()),nt.isLineSegments?Te.setMode(V.LINES):nt.isLineLoop?Te.setMode(V.LINE_LOOP):Te.setMode(V.LINE_STRIP)}else nt.isPoints?Te.setMode(V.POINTS):nt.isSprite&&Te.setMode(V.TRIANGLES);if(nt.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Te.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let cn=nt._multiDrawStarts,Zt=nt._multiDrawCounts,_n=nt._multiDrawCount,be=Gt?F.get(Gt).bytesPerElement:1,ws=Rt.get(tt).currentProgram.getUniforms();for(let hn=0;hn<_n;hn++)ws.setValue(V,"_gl_DrawID",hn),Te.render(cn[hn]/be,Zt[hn])}else if(nt.isInstancedMesh)Te.renderInstances(Jt,Be,nt.count);else if(lt.isInstancedBufferGeometry){let cn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Zt=Math.min(lt.instanceCount,cn);Te.renderInstances(Jt,Be,Zt)}else Te.render(Jt,Be)};function kf(k,Y,lt,tt){R!==null&&k.isNodeMaterial&&R.setObject(tt,k),Ct===!0&&et.setState(k,lt,!1),k.transparent===!0&&k.side===ye&&k.forceSinglePass===!1?(k.side=an,k.needsUpdate=!0,io(k,Y,tt),k.side=rs,k.needsUpdate=!0,io(k,Y,tt),k.side=ye):io(k,Y,tt)}this.compile=function(k,Y,lt=null){lt===null&&(lt=k),R!==null&&R.renderStart(k,Y,lt),b=it.get(lt),b.init(Y),w.push(b),lt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),k!==lt&&k.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),wt=this.localClippingEnabled,Ct=et.init(this.clippingPlanes,wt),Ct===!0&&et.setGlobalState(this.clippingPlanes,Y),R!==null&&yt.render(b.state.shadowsArray,lt,Y);let tt=new Set;return k.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Dt=nt.material;if(Dt)if(Array.isArray(Dt))for(let Yt=0;Yt<Dt.length;Yt++){let Nt=Dt[Yt];kf(Nt,lt,Y,nt),tt.add(Nt)}else kf(Dt,lt,Y,nt),tt.add(Dt)}),b=w.pop(),R!==null&&R.renderEnd(),tt},this.compileAsync=function(k,Y,lt=null){let tt=this.compile(k,Y,lt);return new Promise(nt=>{function Dt(){if(tt.forEach(function(Yt){let Gt=Rt.get(Yt).currentProgram;(Gt===void 0||Gt.isReady())&&tt.delete(Yt)}),tt.size===0){nt(k);return}setTimeout(Dt,10)}Bt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let $h=null;function hx(k){$h&&$h(k)}function zf(){Ss.stop()}function Of(){Ss.start()}let Ss=new K0;Ss.setAnimationLoop(hx),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(k){$h=k,St.setAnimationLoop(k),k===null?Ss.stop():Ss.start()},St.addEventListener("sessionstart",zf),St.addEventListener("sessionend",Of),this.render=function(k,Y){if(Y!==void 0&&Y.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(k,Y);let lt=St.enabled===!0&&St.isPresenting===!0,tt=E!==null&&(D===null||lt)&&E.begin(T,D);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(Y),Y=St.getCamera()),k.isScene===!0&&k.onBeforeRender(T,k,Y,D),b=it.get(k,w.length),b.init(Y),b.state.textureUnits=Vt.getTextureUnits(),w.push(b),Et.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?It.setFromArrayCamera(Y):vt.setFromProjectionMatrix(Et,Xn,Y.reversedDepth),wt=this.localClippingEnabled,Ct=et.init(this.clippingPlanes,wt),S=gt.get(k,_.length),S.init(),_.push(S),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Yt=T.xr.getDepthSensingMesh();Yt!==null&&Yh(Yt,Y,-1/0,T.sortObjects)}Yh(k,Y,0,T.sortObjects),S.finish(),R!==null&&R.updateLights(b.state.lightsArray),T.sortObjects===!0&&S.sort(dt,xt),Lt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Lt&&kt.addToRenderList(S,k),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&et.beginShadows();let nt=b.state.shadowsArray;if(yt.render(nt,k,Y),Ct===!0&&et.endShadows(),(tt&&E.hasRenderPass())===!1){let Yt=S.opaque,Nt=S.transmissive;if(b.setupLights(),Y.isArrayCamera){let Gt=Y.cameras;if(Nt.length>0)for(let te=0,re=Gt.length;te<re;te++){let ge=Gt[te];Hf(Yt,Nt,k,ge)}Lt&&kt.render(k);for(let te=0,re=Gt.length;te<re;te++){let ge=Gt[te];Bf(S,k,ge,ge.viewport)}}else Nt.length>0&&Hf(Yt,Nt,k,Y),Lt&&kt.render(k),Bf(S,k,Y)}D!==null&&I===0&&(Vt.updateMultisampleRenderTarget(D),Vt.updateRenderTargetMipmap(D)),tt&&E.end(T),k.isScene===!0&&k.onAfterRender(T,k,Y),Ut.resetDefaultState(),U=-1,z=null,w.pop(),w.length>0?(b=w[w.length-1],Vt.setTextureUnits(b.state.textureUnits),Ct===!0&&et.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,R!==null&&R.renderEnd()};function Yh(k,Y,lt,tt){if(k.visible===!1)return;if(k.layers.test(Y.layers)){if(k.isGroup)lt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(Y);else if(k.isLight)b.pushLight(k),k.castShadow&&b.pushShadow(k);else if(k.isSprite){let Yt=Y.isArrayCamera?It:vt;if(!k.frustumCulled||k.intersectsFrustum(Yt)){tt&&bt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Et);let Nt=ht.update(k),Gt=k.material;Gt.visible&&S.push(k,Nt,Gt,lt,bt.z,null,Y)}}else if(k.isMesh||k.isLine||k.isPoints){let Yt=Y.isArrayCamera?It:vt;if(!k.frustumCulled||k.intersectsFrustum(Yt)){let Nt=ht.update(k),Gt=k.material;if(tt&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),bt.copy(k.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),bt.copy(Nt.boundingSphere.center)),bt.applyMatrix4(k.matrixWorld).applyMatrix4(Et)),Array.isArray(Gt)){let te=Nt.groups;for(let re=0,ge=te.length;re<ge;re++){let Jt=te[re],fe=Gt[Jt.materialIndex];fe&&fe.visible&&S.push(k,Nt,fe,lt,bt.z,Jt,Y)}}else Gt.visible&&S.push(k,Nt,Gt,lt,bt.z,null,Y)}}}let Dt=k.children;for(let Yt=0,Nt=Dt.length;Yt<Nt;Yt++)Yh(Dt[Yt],Y,lt,tt)}function Bf(k,Y,lt,tt){let{opaque:nt,transmissive:Dt,transparent:Yt}=k;b.setupLightsView(lt),Ct===!0&&et.setGlobalState(T.clippingPlanes,lt),tt&&mt.viewport(G.copy(tt)),nt.length>0&&La(nt,Y,lt),Dt.length>0&&La(Dt,Y,lt),Yt.length>0&&La(Yt,Y,lt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Hf(k,Y,lt,tt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let Jt=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new Sn(1,1,{generateMipmaps:!0,type:Jt?Bn:Ve,minFilter:Cn,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Dt=b.state.transmissionRenderTarget[tt.id],Yt=tt.viewport||G;Dt.setSize(Yt.z*T.transmissionResolutionScale,Yt.w*T.transmissionResolutionScale);let Nt=T.getRenderTarget(),Gt=T.getActiveCubeFace(),te=T.getActiveMipmapLevel();T.setRenderTarget(Dt),T.getClearColor(O),$=T.getClearAlpha(),$<1&&T.setClearColor(16777215,.5),T.clear(),Lt&&kt.render(lt);let re=T.toneMapping;T.toneMapping=yi;let ge=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),Ct===!0&&et.setGlobalState(T.clippingPlanes,tt),La(k,lt,tt),Vt.updateMultisampleRenderTarget(Dt),Vt.updateRenderTargetMipmap(Dt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let fe=0,Be=Y.length;fe<Be;fe++){let Ae=Y[fe],{object:Te,geometry:cn,material:Zt,group:_n}=Ae;if(Zt.side===ye&&Te.layers.test(tt.layers)){let be=Zt.side;Zt.side=an,Zt.needsUpdate=!0,Vf(Te,lt,tt,cn,Zt,_n),Zt.side=be,Zt.needsUpdate=!0,Jt=!0}}Jt===!0&&(Vt.updateMultisampleRenderTarget(Dt),Vt.updateRenderTargetMipmap(Dt))}T.setRenderTarget(Nt,Gt,te),T.setClearColor(O,$),ge!==void 0&&(tt.viewport=ge),T.toneMapping=re}function La(k,Y,lt){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let nt=0,Dt=k.length;nt<Dt;nt++){let Yt=k[nt],{object:Nt,geometry:Gt,group:te}=Yt,re=Yt.material;re.allowOverride===!0&&tt!==null&&(re=tt),Nt.layers.test(lt.layers)&&Vf(Nt,Y,lt,Gt,re,te)}}function Vf(k,Y,lt,tt,nt,Dt){R!==null&&nt.isNodeMaterial&&R.setObject(k,nt),k.onBeforeRender(T,Y,lt,tt,nt,Dt),k.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),nt.onBeforeRender(T,Y,lt,tt,k,Dt),nt.transparent===!0&&nt.side===ye&&nt.forceSinglePass===!1?(nt.side=an,nt.needsUpdate=!0,T.renderBufferDirect(lt,Y,tt,nt,k,Dt),nt.side=rs,nt.needsUpdate=!0,T.renderBufferDirect(lt,Y,tt,nt,k,Dt),nt.side=ye):T.renderBufferDirect(lt,Y,tt,nt,k,Dt),k.onAfterRender(T,Y,lt,tt,nt,Dt)}function Gf(k){let Y=0;for(let lt of k)lt.texture!==null&&Y++;return Y}function io(k,Y,lt){Y.isScene!==!0&&(Y=ft);let tt=Rt.get(k),nt=b.state.lights,Dt=b.state.shadowsArray,Yt=nt.state.version,Nt=ot.getParameters(k,nt.state,Dt,Y,lt,b.state.lightProbeGridArray),Gt=ot.getProgramCacheKey(Nt),te=tt.programs;tt.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?Y.environment:null,tt.fog=Y.fog;let re=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;tt.envMap=B.get(k.envMap||tt.environment,re),tt.envMapRotation=tt.environment!==null&&k.envMap===null?Y.environmentRotation:k.envMapRotation,te===void 0&&(k.addEventListener("dispose",he),te=new Map,tt.programs=te,tt.programVariants=new Map);let ge=te.get(Gt);if(ge!==void 0){if(tt.currentProgram===ge&&tt.lightsStateVersion===Yt)return Xf(k,Nt),ge}else Nt.uniforms=ot.getUniforms(k),R!==null&&k.isNodeMaterial&&R.build(k,lt,Nt),k.onBeforeCompile(Nt,T),ge=ot.acquireProgram(Nt,Gt),te.set(Gt,ge),tt.uniforms=Nt.uniforms;let Jt=tt.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Jt.clippingPlanes=et.uniform),Xf(k,Nt),tt.needsLights=px(k),tt.lightsStateVersion=Yt,tt.needsLights&&(Jt.ambientLightColor.value=nt.state.ambient,Jt.sunLights.value=nt.state.sun,Jt.sunLightShadows.value=nt.state.sunShadow,Jt.directionalLights.value=nt.state.directional,Jt.directionalLightShadows.value=nt.state.directionalShadow,Jt.spotLights.value=nt.state.spot,Jt.spotLightShadows.value=nt.state.spotShadow,Jt.rectAreaLights.value=nt.state.rectArea,Jt.ltc_1.value=nt.state.rectAreaLTC1,Jt.ltc_2.value=nt.state.rectAreaLTC2,Jt.pointLights.value=nt.state.point,Jt.pointLightShadows.value=nt.state.pointShadow,Jt.hemisphereLights.value=nt.state.hemi,Jt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Jt.sunShadowCascade.value=nt.state.sunShadowCascade,Jt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Jt.spotLightMatrix.value=nt.state.spotLightMatrix,Jt.spotLightMap.value=nt.state.spotLightMap,Jt.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=Gf(b.state.lightProbeGridArray),tt.currentProgram=ge,tt.uniformsList=null,ge}function ux(k,Y,lt,tt,nt){let Dt=Rt.get(k),Yt=Dt.currentProgram.id+","+tt+","+nt,Nt=Dt.programVariants.get(Yt);return Nt===void 0?(Nt=io(k,Y,lt),Dt.programVariants.set(Yt,Nt)):(Dt.currentProgram=Nt,Dt.uniformsList=null,Dt.outputColorSpace=tt,Dt.toneMapping=nt),Nt}function Wf(k){if(k.uniformsList===null){let Y=k.currentProgram.getUniforms();k.uniformsList=zr.seqWithValue(Y.seq,k.uniforms)}return k.uniformsList}function Xf(k,Y){let lt=Rt.get(k);lt.outputColorSpace=Y.outputColorSpace,lt.batching=Y.batching,lt.batchingColor=Y.batchingColor,lt.instancing=Y.instancing,lt.instancingColor=Y.instancingColor,lt.instancingMorph=Y.instancingMorph,lt.skinning=Y.skinning,lt.morphTargets=Y.morphTargets,lt.morphNormals=Y.morphNormals,lt.morphColors=Y.morphColors,lt.morphTargetsCount=Y.morphTargetsCount,lt.numClippingPlanes=Y.numClippingPlanes,lt.numIntersection=Y.numClipIntersection,lt.vertexAlphas=Y.vertexAlphas,lt.vertexTangents=Y.vertexTangents,lt.toneMapping=Y.toneMapping}function dx(k,Y,lt,tt,nt){Y.isScene!==!0&&(Y=ft),Vt.resetTextureUnits();let Dt=Y.fog,Yt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?Y.environment:null,Nt=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xe.workingColorSpace,Gt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,te=B.get(tt.envMap||Yt,Gt),re=tt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ge=!!lt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Jt=!!lt.morphAttributes.position,fe=!!lt.morphAttributes.normal,Be=!!lt.morphAttributes.color,Ae=yi;tt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ae=T.toneMapping);let Te=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,cn=Te!==void 0?Te.length:0,Zt=Rt.get(tt),_n=b.state.lights;if(Ct===!0&&(wt===!0||k!==z)){let Ie=k===z&&tt.id===U;et.setState(tt,k,Ie)}let be=!1,ws=!1;tt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==_n.state.version||nt.isBatchedMesh&&Zt.batching===!1||!nt.isBatchedMesh&&Zt.batching===!0||nt.isBatchedMesh&&Zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Zt.instancing===!1||!nt.isInstancedMesh&&Zt.instancing===!0||nt.isSkinnedMesh&&Zt.skinning===!1||!nt.isSkinnedMesh&&Zt.skinning===!0||nt.isInstancedMesh&&Zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Zt.instancingMorph===!1&&nt.morphTexture!==null||Zt.envMap!==te||tt.fog===!0&&Zt.fog!==Dt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==et.numPlanes||Zt.numIntersection!==et.numIntersection)||Zt.vertexAlphas!==re||Zt.vertexTangents!==ge||Zt.morphTargets!==Jt||Zt.morphNormals!==fe||Zt.morphColors!==Be||Zt.morphTargetsCount!==cn||Zt.numLightProbeGrids!==Gf(b.state.lightProbeGridArray)?be=!0:(Zt.outputColorSpace!==Nt||Zt.toneMapping!==Ae)&&(ws=!0):(be=!0,Zt.__version=tt.version);let hn=Zt.currentProgram;(be===!0||ws===!0)&&(hn=ws===!0?ux(tt,Y,nt,Nt,Ae):io(tt,Y,nt),R&&tt.isNodeMaterial&&R.onUpdateProgram(tt,hn,Zt));let Da=!1,$i=!1,Es=!1,_e=hn.getUniforms(),nn=Zt.uniforms;if(mt.useProgram(hn.program)&&(Da=!0,$i=!0,Es=!0),tt.id!==U&&(U=tt.id,$i=!0),Da||z!==k){mt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),_e.setValue(V,"projectionMatrix",k.projectionMatrix),_e.setValue(V,"viewMatrix",k.matrixWorldInverse);let je=_e.map.cameraPosition;je!==void 0&&je.setValue(V,at.setFromMatrixPosition(k.matrixWorld)),Ft.logarithmicDepthBuffer&&_e.setValue(V,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&_e.setValue(V,"isOrthographic",k.isOrthographicCamera===!0),z!==k&&(z=k,$i=!0,Es=!0)}if(Zt.needsLights&&(_n.state.sunShadowMap.length>0&&_e.setValue(V,"sunShadowMap",_n.state.sunShadowMap,Vt),_n.state.directionalShadowMap.length>0&&_e.setValue(V,"directionalShadowMap",_n.state.directionalShadowMap,Vt),_n.state.spotShadowMap.length>0&&_e.setValue(V,"spotShadowMap",_n.state.spotShadowMap,Vt),_n.state.pointShadowMap.length>0&&_e.setValue(V,"pointShadowMap",_n.state.pointShadowMap,Vt)),nt.isSkinnedMesh){_e.setOptional(V,nt,"bindMatrix"),_e.setOptional(V,nt,"bindMatrixInverse");let Ie=nt.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),_e.setValue(V,"boneTexture",Ie.boneTexture,Vt))}nt.isBatchedMesh&&(_e.setOptional(V,nt,"batchingTexture"),_e.setValue(V,"batchingTexture",nt._matricesTexture,Vt),_e.setOptional(V,nt,"batchingIdTexture"),_e.setValue(V,"batchingIdTexture",nt._indirectTexture,Vt),_e.setOptional(V,nt,"batchingColorTexture"),nt._colorsTexture!==null&&_e.setValue(V,"batchingColorTexture",nt._colorsTexture,Vt));let jn=lt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&X.update(nt,lt,hn),($i||Zt.receiveShadow!==nt.receiveShadow)&&(Zt.receiveShadow=nt.receiveShadow,_e.setValue(V,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&Y.environment!==null&&(nn.envMapIntensity.value=Y.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=fM()),$i){if(_e.setValue(V,"toneMappingExposure",T.toneMappingExposure),Zt.needsLights&&fx(nn,Es),Dt&&tt.fog===!0&&pt.refreshFogUniforms(nn,Dt),pt.refreshMaterialUniforms(nn,tt,j,Q,b.state.transmissionRenderTarget[k.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ie=y,je=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(Ie.textures[je]=fi.texture,Ie.min[je]=fi.boundingBox.min,Ie.max[je]=fi.boundingBox.max,Ie.resolution[je]=fi.resolution,Ie.intensity[je]=fi.intensity,je++);for(let fi in Ie)Ie[fi].length=je;nn.probesSH.value=Ie.textures,nn.probesMin.value=Ie.min,nn.probesMax.value=Ie.max,nn.probesResolution.value=Ie.resolution,nn.probesIntensity.value=Ie.intensity}zr.upload(V,Wf(Zt),nn,Vt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(zr.upload(V,Wf(Zt),nn,Vt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&_e.setValue(V,"center",nt.center),_e.setValue(V,"modelViewMatrix",nt.modelViewMatrix),_e.setValue(V,"normalMatrix",nt.normalMatrix),_e.setValue(V,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let Ie=tt.uniformsGroups;for(let je=0,fi=Ie.length;je<fi;je++){let $f=Ie[je];zt.update($f,hn),zt.bind($f,hn)}}return hn}function fx(k,Y){k.ambientLightColor.needsUpdate=Y,k.sunLights.needsUpdate=Y,k.sunLightShadows.needsUpdate=Y,k.directionalLights.needsUpdate=Y,k.directionalLightShadows.needsUpdate=Y,k.pointLights.needsUpdate=Y,k.pointLightShadows.needsUpdate=Y,k.spotLights.needsUpdate=Y,k.spotLightShadows.needsUpdate=Y,k.rectAreaLights.needsUpdate=Y,k.hemisphereLights.needsUpdate=Y}function px(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(k,Y,lt){let tt=Rt.get(k);tt.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Rt.get(k.texture).__webglTexture=Y,Rt.get(k.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:lt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,Y){let lt=Rt.get(k);lt.__webglFramebuffer=Y,lt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(k,Y=0,lt=0){D=k,N=Y,I=lt;let tt=null,nt=!1,Dt=!1;if(k){let Nt=Rt.get(k);if(Nt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(V.FRAMEBUFFER,Nt.__webglFramebuffer),G.copy(k.viewport),W.copy(k.scissor),q=k.scissorTest,mt.viewport(G),mt.scissor(W),mt.setScissorTest(q),U=-1;return}else if(Nt.__webglFramebuffer===void 0)Vt.setupRenderTarget(k);else if(Nt.__hasExternalTextures)Vt.rebindTextures(k,Rt.get(k.texture).__webglTexture,Rt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let re=k.depthTexture;if(Nt.__boundDepthTexture!==re){if(re!==null&&Rt.has(re)&&(k.width!==re.image.width||k.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(k)}}let Gt=k.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Dt=!0);let te=Rt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(te[Y])?tt=te[Y][lt]:tt=te[Y],nt=!0):k.samples>0&&Vt.useMultisampledRTT(k)===!1?tt=Rt.get(k).__webglMultisampledFramebuffer:Array.isArray(te)?tt=te[lt]:tt=te,G.copy(k.viewport),W.copy(k.scissor),q=k.scissorTest}else G.copy(st).multiplyScalar(j).round(),W.copy(rt).multiplyScalar(j).round(),q=_t;if(lt!==0&&(tt=C),mt.bindFramebuffer(V.FRAMEBUFFER,tt)&&mt.drawBuffers(k,tt),mt.viewport(G),mt.scissor(W),mt.setScissorTest(q),nt){let Nt=Rt.get(k.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Nt.__webglTexture,lt)}else if(Dt){let Nt=Y;for(let Gt=0;Gt<k.textures.length;Gt++){let te=Rt.get(k.textures[Gt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Gt,te.__webglTexture,lt,Nt)}}else if(k!==null&&lt!==0){let Nt=Rt.get(k.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Nt.__webglTexture,lt)}U=-1};function qf(k){let Y=Rt.get(k);return(Y.__readFormat!==k.format||Y.__readType!==k.type)&&(Y.__readFormat=k.format,Y.__readType=k.type,Y.__formatReadable=Ft.textureFormatReadable(k.format),Y.__typeReadable=Ft.textureTypeReadable(k.type)),Y}this.readRenderTargetPixels=function(k,Y,lt,tt,nt,Dt,Yt,Nt=0){if(!(k&&k.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Rt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Yt!==void 0&&(Gt=Gt[Yt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt){let te=mt.getBoundFramebuffer(V.READ_FRAMEBUFFER);mt.bindFramebuffer(V.READ_FRAMEBUFFER,Gt);try{let re=k.textures[Nt],ge=re.format,Jt=re.type;k.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Nt);let fe=qf(re);if(fe.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=k.width-tt&&lt>=0&&lt<=k.height-nt&&V.readPixels(Y,lt,tt,nt,At.convert(ge),At.convert(Jt),Dt)}finally{mt.bindFramebuffer(V.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(k,Y,lt,tt,nt,Dt,Yt,Nt=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Rt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Yt!==void 0&&(Gt=Gt[Yt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt)if(Y>=0&&Y<=k.width-tt&&lt>=0&&lt<=k.height-nt){let te=mt.getBoundFramebuffer(V.READ_FRAMEBUFFER);mt.bindFramebuffer(V.READ_FRAMEBUFFER,Gt);let re=k.textures[Nt],ge=re.format,Jt=re.type;k.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Nt);let fe=qf(re);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.bufferData(V.PIXEL_PACK_BUFFER,Dt.byteLength,V.STREAM_READ),V.readPixels(Y,lt,tt,nt,At.convert(ge),At.convert(Jt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(V.READ_FRAMEBUFFER,te);let Ae=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await x0(V,Ae,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Dt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Be),V.deleteSync(Ae),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,Y=null,lt=0){let tt=Math.pow(2,-lt),nt=Math.floor(k.image.width*tt),Dt=Math.floor(k.image.height*tt),Yt=Y!==null?Y.x:0,Nt=Y!==null?Y.y:0;Vt.setTexture2D(k,0),mt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,lt,0,0,Yt,Nt,nt,Dt),mt.unbindTexture()},this.copyTextureToTexture=function(k,Y,lt=null,tt=null,nt=0,Dt=0){let Yt,Nt,Gt,te,re,ge,Jt,fe,Be,Ae=k.isCompressedTexture?k.mipmaps[Dt]:k.image;if(lt!==null)Yt=lt.max.x-lt.min.x,Nt=lt.max.y-lt.min.y,Gt=lt.isBox3?lt.max.z-lt.min.z:1,te=lt.min.x,re=lt.min.y,ge=lt.isBox3?lt.min.z:0;else{let _e=Math.pow(2,-nt);Yt=Math.floor(k.width*_e),Nt=Math.floor(k.height*_e),k.isDataArrayTexture?Gt=Ae.depth:k.isData3DTexture?Gt=Math.floor(Ae.depth*_e):Gt=1,te=0,re=0,ge=0}tt!==null?(Jt=tt.x,fe=tt.y,Be=tt.z):(Jt=0,fe=0,Be=0);let Te=At.convert(Y.format),cn=At.convert(Y.type),Zt;Y.isData3DTexture?(Vt.setTexture3D(Y,0),Zt=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Vt.setTexture2DArray(Y,0),Zt=V.TEXTURE_2D_ARRAY):(Vt.setTexture2D(Y,0),Zt=V.TEXTURE_2D),mt.activeTexture(V.TEXTURE0),mt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),mt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),mt.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);let _n=mt.getParameter(V.UNPACK_ROW_LENGTH),be=mt.getParameter(V.UNPACK_IMAGE_HEIGHT),ws=mt.getParameter(V.UNPACK_SKIP_PIXELS),hn=mt.getParameter(V.UNPACK_SKIP_ROWS),Da=mt.getParameter(V.UNPACK_SKIP_IMAGES);mt.pixelStorei(V.UNPACK_ROW_LENGTH,Ae.width),mt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ae.height),mt.pixelStorei(V.UNPACK_SKIP_PIXELS,te),mt.pixelStorei(V.UNPACK_SKIP_ROWS,re),mt.pixelStorei(V.UNPACK_SKIP_IMAGES,ge);let $i=k.isDataArrayTexture||k.isData3DTexture,Es=Y.isDataArrayTexture||Y.isData3DTexture;if(k.isDepthTexture){let _e=Rt.get(k),nn=Rt.get(Y),jn=Rt.get(_e.__renderTarget),Ie=Rt.get(nn.__renderTarget);mt.bindFramebuffer(V.READ_FRAMEBUFFER,jn.__webglFramebuffer),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let je=0;je<Gt;je++)$i&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rt.get(k).__webglTexture,nt,ge+je),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rt.get(Y).__webglTexture,Dt,Be+je)),V.blitFramebuffer(te,re,te+Yt,re+Nt,Jt,fe,Jt+Yt,fe+Nt,V.DEPTH_BUFFER_BIT,V.NEAREST);mt.bindFramebuffer(V.READ_FRAMEBUFFER,null),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(nt!==0||k.isRenderTargetTexture||Rt.has(k)){let _e=Rt.get(k),nn=Rt.get(Y);mt.bindFramebuffer(V.READ_FRAMEBUFFER,L),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,P);for(let jn=0;jn<Gt;jn++)$i?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_e.__webglTexture,nt,ge+jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_e.__webglTexture,nt),Es?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nn.__webglTexture,Dt,Be+jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,nn.__webglTexture,Dt),nt!==0?V.blitFramebuffer(te,re,te+Yt,re+Nt,Jt,fe,Jt+Yt,fe+Nt,V.COLOR_BUFFER_BIT,V.NEAREST):Es?V.copyTexSubImage3D(Zt,Dt,Jt,fe,Be+jn,te,re,Yt,Nt):V.copyTexSubImage2D(Zt,Dt,Jt,fe,te,re,Yt,Nt);mt.bindFramebuffer(V.READ_FRAMEBUFFER,null),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Es?k.isDataTexture||k.isData3DTexture?V.texSubImage3D(Zt,Dt,Jt,fe,Be,Yt,Nt,Gt,Te,cn,Ae.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D(Zt,Dt,Jt,fe,Be,Ae.width,Ae.height,Gt,Te,Ae.data):V.texSubImage3D(Zt,Dt,Jt,fe,Be,Yt,Nt,Gt,Te,cn,Ae):k.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Dt,Jt,fe,Yt,Nt,Te,cn,Ae.data):k.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Dt,Jt,fe,Ae.width,Ae.height,Te,Ae.data):V.texSubImage2D(V.TEXTURE_2D,Dt,Jt,fe,Yt,Nt,Te,cn,Ae);mt.pixelStorei(V.UNPACK_ROW_LENGTH,_n),mt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,be),mt.pixelStorei(V.UNPACK_SKIP_PIXELS,ws),mt.pixelStorei(V.UNPACK_SKIP_ROWS,hn),mt.pixelStorei(V.UNPACK_SKIP_IMAGES,Da),Dt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&V.generateMipmap(Zt),mt.unbindTexture()},this.initRenderTarget=function(k){Rt.get(k).__webglFramebuffer===void 0&&Vt.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Vt.setTextureCube(k,0):k.isData3DTexture?Vt.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Vt.setTexture2DArray(k,0):Vt.setTexture2D(k,0),mt.unbindTexture()},this.resetState=function(){N=0,I=0,D=null,mt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Sd=[{id:"verdant",name:"Verdant 370",tag:"All-rounder",blurb:"Balanced row-crop power. Planted, precise, forgiving.",colors:{body:"#19c52a",dark:"#0d5a1c",accent:"#ffd21f",rim:"#ffd21f",cab:"#10161a"},drive:"wheels",articulated:!1,duals:!1,length:5.6,width:2.6,wheelbase:3.05,rearAxleToHitch:1.25,frontOverhang:1.3,maxSpeed:12.5,workSpeed:9,reverseSpeed:4.5,mass:12500,power:272,maxSteer:.62,steerRate:1.7,steerReturn:2.4},{id:"bluebell",name:"Bluebell 120",tag:"Nimble",blurb:"Light, eager and quick to turn. Struggles with the wide gear.",colors:{body:"#2f6fe0",dark:"#173a80",accent:"#f3f6fa",rim:"#f3f6fa",cab:"#141a22"},drive:"wheels",articulated:!1,duals:!1,length:4.3,width:2.2,wheelbase:2.45,rearAxleToHitch:1,frontOverhang:.95,maxSpeed:11,workSpeed:8,reverseSpeed:4.5,mass:5600,power:110,maxSteer:.78,steerRate:2.4,steerReturn:3.2},{id:"goliath",name:"Goliath 620 Artic",tag:"Heavyweight",blurb:"Bends in the middle. Enormous pull, enormous momentum.",colors:{body:"#e8b21a",dark:"#5b4408",accent:"#1d1d1d",rim:"#2a2a2a",cab:"#15130c"},drive:"wheels",articulated:!0,duals:!0,length:7.4,width:3.9,wheelbase:3.9,rearAxleToHitch:1.55,frontOverhang:2,maxSpeed:11.5,workSpeed:9.5,reverseSpeed:4,mass:25500,power:462,maxSteer:.7,steerRate:1.05,steerReturn:1.2},{id:"rustler",name:"Rustler 450 Trac",tag:"Tracks",blurb:"Rubber tracks. Glued to its line, turns with calm authority.",colors:{body:"#d8322a",dark:"#5d120e",accent:"#e9e4da",rim:"#33302c",cab:"#17110f"},drive:"tracks",articulated:!1,duals:!1,length:6.1,width:3,wheelbase:3,rearAxleToHitch:1.35,frontOverhang:1.2,maxSpeed:11,workSpeed:9.5,reverseSpeed:4.5,mass:19e3,power:336,maxSteer:.58,steerRate:1.35,steerReturn:1.7}];var wd=[{id:"talon16",name:"Talon 16",kind:"cultivator",tag:"Folding cultivator",blurb:"16 m folding tine cultivator. Two wings flip out over the top.",color:"#c81e5a",dark:"#6d0f31",hitch:"mounted",width:16,transportWidth:7.2,hitchToWork:1.15,draft:.62,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.35},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.95,dur:1.35}],lowerTime:.75,furrow:{spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},minPower:160},{id:"ripsaw10",name:"Ripsaw 10",kind:"disc",tag:"Trailed disc",blurb:"Trailed disc harrow. It follows you, so plan your corners.",color:"#1f8f6a",dark:"#0f4735",hitch:"trailed",width:10,transportWidth:4.4,hitchToWork:4.2,draft:.5,sections:[{id:"C",a:-2.2,b:2.2},{id:"R",a:2.2,b:5,hinge:2.2,foldAngle:1.72,delay:0,dur:1.5},{id:"L",a:-5,b:-2.2,hinge:-2.2,foldAngle:1.72,delay:.25,dur:1.5}],lowerTime:.9,furrow:{spacing:.32,depth:.08,sharp:.3,clod:.55,tint:"#40302a"},minPower:100},{id:"heritage5",name:"Heritage 5",kind:"plow",tag:"Reversible plough",blurb:"Five big mouldboards. Rolls over at every headland, lays deep glossy furrows.",color:"#2458c9",dark:"#132e69",hitch:"mounted",width:4,transportWidth:2.2,hitchToWork:1.8,draft:.75,sections:[{id:"C",a:-2,b:2}],reversible:!0,flipTime:1.6,lowerTime:.8,furrow:{spacing:.8,depth:.26,sharp:.85,clod:.35,tint:"#2b1f1a"},minPower:80},{id:"featherbed6",name:"Featherbed 6",kind:"tiller",tag:"Power harrow",blurb:"6 m power harrow and roller. Tight, velvety finish for detail work.",color:"#e07b1c",dark:"#7a3f08",hitch:"mounted",width:6,transportWidth:3,hitchToWork:.95,draft:.4,sections:[{id:"C",a:-1.5,b:1.5},{id:"R",a:1.5,b:3,hinge:1.5,foldAngle:1.57,delay:0,dur:1},{id:"L",a:-3,b:-1.5,hinge:-1.5,foldAngle:1.57,delay:0,dur:1}],lowerTime:.6,furrow:{spacing:.2,depth:.035,sharp:.2,clod:.15,tint:"#4a382f"},minPower:70},{id:"leviathan24",name:"Leviathan 24",kind:"cultivator",tag:"Monster",blurb:"24 m of steel in five sections. Wants the big tractors.",color:"#d43a1e",dark:"#6b1a0c",hitch:"mounted",width:24,transportWidth:7.2,hitchToWork:1.1,draft:.95,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.4},{id:"R2",a:8,b:12,hinge:8,foldAngle:2.9,parent:"R",delay:1,dur:1.2},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.5,dur:1.4},{id:"L2",a:-12,b:-8,hinge:-8,foldAngle:2.9,parent:"L",delay:1.5,dur:1.2}],lowerTime:.95,furrow:{spacing:.65,depth:.16,sharp:.6,clod:.3,tint:"#33251e"},minPower:300}];var Xc=[{id:"windrow",name:"Turbine Row",blurb:"Six turbines beside a farm track. Orbit every one.",size:"Large",polygon:[[-50,145],[-50,-145],[50,-145],[50,145]],start:{x:-42,z:144.2,yaw:0},obstacles:[105,63,21,-21,-63,-105].map((i,t)=>({type:"turbine",x:-30.5,z:i,towerR:1.5,keepR:3.5,pad:4.6,bushy:[1,0,1,1,0,1][t]})),crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"wheat",north:"village",south:"ripe"}}},{id:"paddock",name:"Home Paddock",blurb:"A small square with one pole in the middle. Learn the orbit here.",size:"Small",polygon:[[-40,32],[-40,-32],[40,-32],[40,32]],start:{x:-32,z:31.2,yaw:0},obstacles:[{type:"turbine",x:0,z:0,towerR:1.5,keepR:3.5,pad:4.6,bushy:1}],crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"ripe",north:"soil",south:"grass"}}},{id:"dogleg",name:"Dogleg Hollow",blurb:"Angled corners, a kinked edge, two pylons and an old oak.",size:"Medium",polygon:[[-70,60],[-70,-20],[-38,-72],[44,-72],[72,-34],[72,60]],start:{x:-62,z:59.2,yaw:0},obstacles:[{type:"pylon",x:-18,z:-14,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"pylon",x:34,z:-30,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"oak",x:30,z:26,towerR:1.3,keepR:5,pad:5.6,bushy:1}],crop:"stubble",cropAngle:0,scenery:{trackSide:"south",neighbours:{west:"ripe",east:"orange",north:"soil",south:"orange"}}}];var Ed=.008333333333333333,Gi=Math.PI*2,le=(i,t,e)=>i<t?t:i>e?e:i;var cs=(i,t,e)=>{let n=le((e-i)/(t-i),0,1);return n*n*(3-2*n)};var sn=i=>(i=(i+Math.PI)%Gi,i<0&&(i+=Gi),i-Math.PI),Hs=(i,t)=>1-Math.exp(-i/t);var pM=9.81,Td={powerK:1.25,vPowerFloor:1,govKp:1/1.1,govKi:.9,tauUp:.26,tauDown:.1,thrustTau:.11,roll0:.22,roll1:.018,eng0:.32,eng1:.085,retard:1.6,brake:6.8,brakeTau:.07,shiftBeat:.2,holdTime:.42,rate0:.3,relaxLen:.9,relaxLenTracks:1.35,relaxTau0:.28,pitchPerAccel:.0125,rollPerLat:.0058,bodyW:9.5,bodyZeta:.38},De=Td,da=class{constructor(t){this.def=t,this.tracked=t.drive==="tracks",this.articulated=!!t.articulated,this.L=t.wheelbase,this.mu=this.tracked?.8:t.duals?.68:.6,this.pm=t.power*1e3*De.powerK/t.mass,this.draftRef=this.pm/t.workSpeed,this.relax=this.tracked?De.relaxLenTracks:De.relaxLen,this.wheelR=t.rearWheelR||(this.tracked?.6:.95),this._hitch={x:0,z:0},this.prev={x:0,z:0,yaw:0,steer:0,artic:0,pitch:0,roll:0,wheelAngle:0,v:0},this.reset({x:0,z:0,yaw:0})}reset(t){this.x=t.x,this.z=t.z,this.yaw=t.yaw||0,this.v=0,this.steer=0,this.yawRate=0,this.artic=0,this.kappa=0,this.rpm=.22,this.throttle=0,this.load=0,this.slip=0,this.pitch=0,this.roll=0,this.pitchV=0,this.rollV=0,this.wheelAngle=0,this.accel=0,this.gear=1,this.dist=0,this.power=0,this.demand=0,this.braking=0,this._gi=0,this._aDrive=0,this._beat=0,this._hold=0,this._holdSign=0,this._brake=0,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.steer=this.steer,t.artic=this.artic,t.pitch=this.pitch,t.roll=this.roll,t.wheelAngle=this.wheelAngle,t.v=this.v}lockAt(t){let e=this.def,n=this.tracked?.14:.27;return e.maxSteer*(1-n*cs(4,e.maxSpeed+1,Math.abs(t)))}curvatureFor(t){return this.articulated?Math.tan(t*.5)/(this.L*.5):Math.tan(t)/this.L}steerFor(t){return this.articulated?2*Math.atan(t*this.L*.5):Math.atan(t*this.L)}minRadius(t){return 1/this.curvatureFor(this.lockAt(t))}hitch(){let t=this._hitch,e=this.def.rearAxleToHitch;return t.x=this.x+Math.sin(this.yaw)*e,t.z=this.z+Math.cos(this.yaw)*e,t}step(t,e,n){this._savePrev();let s=this.def,r=le(+t.throttle||0,-1,1),o=le(+t.steer||0,-1,1),a=le(+t.brake||0,0,1);e=e>0?e:0;let l=Math.abs(this.v),c=this.lockAt(l),h=o*c*(t.cap>0&&t.cap<1?t.cap:1),f=o>.05?1:o<-.05?-1:0;f!==0&&f===this._holdSign?this._hold=Math.min(1,this._hold+n/De.holdTime):f!==0?(this._holdSign=f,this._hold=0):(this._hold=Math.max(0,this._hold-n/.15),this._hold===0&&(this._holdSign=0));let u=h-this.steer,m=this.steer;if(u!==0){let st=Math.abs(h)>Math.abs(this.steer)&&h*this.steer>=0,rt;if(st){let vt=1/(1+l/15*(l/15)),It=!t.analog&&Math.abs(o)>=.999;rt=s.steerRate*vt*(It?De.rate0+(1-De.rate0)*this._hold:1)}else{let vt=.3+.7*Math.min(1,Math.abs(u)/.1);rt=s.steerReturn*(.55+.45*Math.min(1,l/3))*vt}let _t=rt*n;this.steer=Math.abs(u)<=_t?h:this.steer+(u>0?_t:-_t)}this.articulated&&(this.artic=this.steer);let d=a,x=r>.02?1:r<-.02?-1:0;x!==0&&x!==this.gear?this.v*this.gear>.05?(d=Math.max(d,Math.abs(r)),this._beat=0):(d=Math.max(d,.6),this._beat+=n,this._beat>=De.shiftBeat&&(this.gear=x,this._beat=0)):this._beat=0;let p=this.gear,g=d<.02&&Math.abs(r)>.02&&r*p>0,v=this.v*p,M=p>0?t.boost?s.maxSpeed:s.workSpeed:s.reverseSpeed,y=g?Math.abs(r)*M:0,S=0,b=0;if(g){b=y-v;let st=De.govKp*b;(st<1||b<0)&&(this._gi=le(this._gi+De.govKi*b*n,0,1)),S=le(st+this._gi,0,1)}else this._gi=0;this.demand=S,this.power+=(S-this.power)*Hs(n,S>this.power?De.tauUp:De.tauDown),this.power<1e-4&&S===0&&(this.power=0);let _=this.power,w=this.mu*pM,E=_*this.pm/Math.max(v,De.vPowerFloor);this._aDrive+=(Math.min(w,E)-this._aDrive)*Hs(n,De.thrustTau),_===0&&this._aDrive<1e-4&&(this._aDrive=0);let T=this._aDrive;this._brake+=(d-this._brake)*Hs(n,De.brakeTau),d===0&&this._brake<.001&&(this._brake=0);let A=Math.abs(this.kappa),R=(this.tracked?.07:.028)*l*l*A,C=e*this.draftRef*(.45+.55*l/s.workSpeed),L=De.roll0+De.roll1*l+(De.eng0+De.eng1*l)*(1-_)+R+C+De.brake*this._brake;g&&b<-.3&&(L+=De.retard*le((-b-.3)/1.2,0,1));let P=this.v+p*T*n,N=L*n;P>N?P-=N:P<-N?P+=N:P=0,this.accel=(P-this.v)/n,this.v=P,this.throttle=r,this.load=e,this.braking=this._brake,this.slip=le((E>w?.35+.65*cs(1,4,E/w):.35*E/w)*(this.tracked?.5:1)*(_>.02?1:0),0,1);let I=S>=1&&b>.4&&v>1.5?le((b-.4)/2.5,0,1):0,D=.22+.36*Math.abs(r)+.34*_+(t.boost&&g?.06:0)-.26*le(S-_,0,1)*Math.min(1,v/2+e)-.2*I;this.rpm+=(le(D,.16,1)-this.rpm)*Hs(n,.16);let U=this.curvatureFor(this.steer),z=Math.abs(this.v);this.kappa+=(U-this.kappa)*(1-Math.exp(-n*(z/this.relax+1/De.relaxTau0))),U===0&&Math.abs(this.kappa)<1e-9&&(this.kappa=0);let G=-this.v*this.kappa;if(this.articulated){let st=(this.steer-m)/n,rt=this.L*.5;G+=.3*(rt*st)/(rt*Math.cos(this.steer)+rt)}let W=G*n,q=W*.5,O=Math.abs(q)<1e-6?1-q*q/6:Math.sin(q)/q,$=this.v*n*O,J=this.yaw+q;this.x-=Math.sin(J)*$,this.z-=Math.cos(J)*$,this.yaw+=W,this.yawRate=G,this.dist+=z*n,this.wheelAngle+=this.v*n/this.wheelR;let Q=De.bodyW,j=De.bodyZeta,dt=le(De.pitchPerAccel*this.accel+.012*Math.min(e,1.5),-.09,.09),xt=le(-De.rollPerLat*this.v*this.v*this.kappa,-.075,.075);this.pitchV+=(Q*Q*(dt-this.pitch)-2*j*Q*this.pitchV)*n,this.pitch+=this.pitchV*n,this.rollV+=(Q*Q*(xt-this.roll)-2*j*Q*this.rollV)*n,this.roll+=this.rollV*n}};var mM={strokeDist:.15,strokeAngle:.0175,clockAccel:6,flexW:13,flexZeta:.2,flexC:.2,downAt:.985,minCutSpeed:.2},wi=mM,am=Object.freeze([]),Hr=128,Ad=(()=>{let i=new Float64Array(Hr+1),t=0,e=n=>.03+Math.pow(n,1.25)*Math.pow(1-n,.4)+.3*n*n*n;for(let n=1;n<=Hr;n++)t+=.5*(e((n-1)/Hr)+e(n/Hr)),i[n]=t;for(let n=0;n<=Hr;n++)i[n]/=t;return i})();function gM(i){if(i<=0)return 0;if(i>=1)return 1;let t=i*Hr,e=t|0;return Ad[e]+(Ad[e+1]-Ad[e])*(t-e)}var Vs=class{constructor(t){this.def=t,this.trailed=t.hitch==="trailed",this.secs=t.sections.map((e,n)=>({id:e.id,a:e.a,b:e.b,hinged:e.hinge!=null,foldAngle:e.foldAngle||0,delay:e.delay||0,dur:e.dur||1,parent:e.parent||null,bit:1<<n,def:e}));for(let e of this.secs)e.parentSec=e.parent?this.secs.find(n=>n.id===e.parent):null;this.T=0;for(let e of this.secs)e.hinged&&(this.T=Math.max(this.T,e.delay+e.dur));this.wings={};for(let e of this.secs)this.wings[e.id]={t:0,angle:0,flex:0,flexV:0,ref:0,refV:0};this._segCache=new Map,this._strokes=[],this.prev={x:0,z:0,yaw:0,lower:0,flip:1},this.passId=0,this.x=0,this.z=0,this.yaw=0,this._resetState()}_resetState(){this.clock=0,this.clockV=0,this.targetUnfold=this.T>0?0:1,this.unfolded=this.T===0,this.folded=this.T>0,this.lower=0,this.lowerV=0,this.targetLower=0,this.side=1,this.flip=1,this._flipArmed=!1,this._cutSinceFlip=!1,this.working=!1,this.load=0,this.cutWidth=0,this._cut=!1,this._cutKey=-1,this._cutSegs=am,this.s=0,this._lx=0,this._lz=0,this._lyaw=0,this._flatKey=0,this._wasDown=!1,this._strokes.length=0;for(let t of this.secs){let e=this.wings[t.id];e.t=t.hinged?0:1,e.flex=0,e.flexV=0,e.ref=t.hinged?t.foldAngle:0,e.refV=0,e.angle=e.ref}this._updateFlatKey()}reset(t){this._resetState();let e=t.hitch(),n=this.def.hitchToWork;this.yaw=t.yaw,this.x=e.x+Math.sin(this.yaw)*n,this.z=e.z+Math.cos(this.yaw)*n,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.lower=this.lower,t.flip=this.flip}toggleFold(){this.T>0&&(this.targetUnfold=this.targetUnfold?0:1)}toggleLower(){this.targetLower=this.targetLower?0:1}setFold(t){this.T>0&&(this.targetUnfold=t?1:0)}setLower(t){this.targetLower=t?1:0}flipNow(){this.def.reversible&&(this._flipArmed=!0)}_updateFlatKey(){let t=0;for(let e of this.secs)(!e.hinged||this.wings[e.id].t>=1&&(!e.parentSec||this.wings[e.parentSec.id].t>=1))&&(t|=e.bit);this._flatKey=t}flatSegments(){let t=this._flatKey,e=this._segCache.get(t);if(!e){let n=this.secs.filter(s=>t&s.bit).map(s=>({a:Math.min(s.a,s.b),b:Math.max(s.a,s.b)})).sort((s,r)=>s.a-r.a);e=[];for(let s of n){let r=e[e.length-1];r&&s.a<=r.b+1e-6?r.b=Math.max(r.b,s.b):e.push({a:s.a,b:s.b})}this._segCache.set(t,e)}return e}segments(){return this.lower>=wi.downAt&&this.flip>=1?this.flatSegments():am}strokes(){return this._strokes}step(t,e,n,s){this._savePrev();let r=this.def,o=null;if(this.T>0){let w=this.targetUnfold*this.T,E=this.lower<=.02,T=0;if(E&&w!==this.clock&&(T=w>this.clock?1:-1),T!==0&&this.clockV===0&&s){s.push({type:"unfold-start",x:this.x,z:this.z,dir:T});for(let R of this.secs)R.hinged&&(this.wings[R.id].flexV+=T>0?-.5:.35)}let A=wi.clockAccel*n;this.clockV+=le(T-this.clockV,-A,A),this.clockV!==0&&(this.clock+=this.clockV*n,this.clock>=this.T&&this.clockV>0?(this.clock=this.T,this.clockV=0,o="unfold-done"):this.clock<=0&&this.clockV<0&&(this.clock=0,this.clockV=0,o="fold-done")),this.unfolded=this.clock>=this.T,this.folded=this.clock<=0}let a=this.T>0&&(this.clockV!==0||this.clock!==this.targetUnfold*this.T),l=wi.flexW,c=wi.flexZeta,h=!1;for(let w of this.secs){let E=this.wings[w.id];if(w.hinged){let T=this.clock>=this.T?1:this.clock<=0?0:le((this.clock-w.delay)/w.dur,0,1),A=w.foldAngle*(1-gM(T)),R=(A-E.ref)/n;E.flexV-=wi.flexC*(R-E.refV),T!==E.t&&(T>=1?(h=!0,s&&s.push({type:"wing-down",x:this.x,z:this.z,section:w.id,speed:Math.abs(E.refV)})):E.t>=1&&(h=!0)),E.t=T,E.ref=A,E.refV=R}E.flexV+=(-l*l*E.flex-2*c*l*E.flexV)*n,E.flex+=E.flexV*n,w.hinged&&E.t<=0&&E.flex>.015&&(E.flex=.015,E.flexV>0&&(E.flexV*=-.25)),E.flex>.22?E.flex=.22:E.flex<-.22&&(E.flex=-.22),E.angle=E.ref+E.flex}h&&this._updateFlatKey(),o&&s&&s.push({type:o,x:this.x,z:this.z}),r.reversible&&(this._flipArmed&&this.flip>=1&&this.lower<=.35&&(this._flipArmed=!1,this.side=-this.side,this.flip=0,s&&s.push({type:"flip",x:this.x,z:this.z,side:this.side})),this.flip<1&&(this.flip=Math.min(1,this.flip+n/(r.flipTime||1.5))));let f=t.v<-.15,u=this.targetLower&&!a&&this.flip>=1?f?.5:1:0,m=1.2/r.lowerTime,d=m/(.3*r.lowerTime),x=u-this.lower,p=x>0?m:Math.max(-m,x*9);this.lowerV+=le(p-this.lowerV,-d*n,d*n);let g=this.lower>=wi.downAt;if(this.lower+=this.lowerV*n,this.lower>=u&&this.lowerV>0){let w=this.lowerV;if(this.lower=u,this.lowerV=0,u>=1){s&&s.push({type:"lower",x:this.x,z:this.z,speed:w});for(let E of this.secs)this.wings[E.id].flexV-=.35*(E.hinged?1:.3)}}else this.lower<=0&&(this.lower=0,this.lowerV<0&&(this.lowerV=0));g&&this.lower<wi.downAt&&(s&&s.push({type:"lift",x:this.x,z:this.z}),r.reversible&&this._cutSinceFlip&&!this.targetLower&&(this._flipArmed=!0,this._cutSinceFlip=!1));let v=t.hitch(),M=r.hitchToWork;if(!this.trailed)this.yaw=t.yaw,this.x=v.x+Math.sin(this.yaw)*M,this.z=v.z+Math.cos(this.yaw)*M;else{let w=v.x-this.x,E=v.z-this.z;if(Math.hypot(w,E)>1e-9){let A=this.yaw+sn(Math.atan2(-w,-E)-this.yaw),R=sn(A-t.yaw);R>1.25?A=t.yaw+1.25+(A-t.yaw-R):R<-1.25&&(A=t.yaw-1.25+(A-t.yaw-R)),this.yaw=A,this.x=v.x+Math.sin(A)*M,this.z=v.z+Math.cos(A)*M}}let y=this.segments(),S=y.length>0&&t.v>wi.minCutSpeed;this._strokes.length=0,S?(!this._cut||this._flatKey!==this._cutKey?(this._cut&&this._flush(!0,t.v),this.passId++,this.s=0,this._cut=!0,this._cutKey=this._flatKey,this._cutSegs=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw):this._flush(!1,t.v),this._cutSinceFlip=!0):this._cut&&(this._flush(!0,t.v),this._cut=!1),S!==this.working&&(this.working=S,s&&s.push({type:S?"soil-enter":"soil-exit",x:this.x,z:this.z}));let b=0,_=this.flatSegments();for(let w=0;w<_.length;w++)b+=_[w].b-_[w].a;this.cutWidth=S?b:0,this.load=cs(.55,1,this.lower)*(b/r.width)}_flush(t,e){let n=this.x-this._lx,s=this.z-this._lz,r=Math.hypot(n,s),o=Math.abs(this.yaw-this._lyaw);if(!t&&r<wi.strokeDist&&o<wi.strokeAngle||r<1e-5&&o<1e-5)return;let a=this._lyaw,l=this.yaw,c=Math.cos(a),h=-Math.sin(a),f=Math.cos(l),u=-Math.sin(l),m=(a+l)*.5,d=-Math.sin(m),x=-Math.cos(m),p=n*d+s*x,g=(f-c)*d+(u-h)*x,v=Math.abs(g)>1e-12?-p/g:1/0,M=this.s,y=this.s+r,S=this._cutSegs;for(let b=0;b<S.length;b++){let _=S[b].a,w=S[b].b;v>_+.02&&v<w-.02?(this._push(_,v,c,h,f,u,M,y,e,p+_*g<0),this._push(v,w,c,h,f,u,M,y,e,p+w*g<0)):this._push(_,w,c,h,f,u,M,y,e,p+(_+w)*.5*g<0)}this.s=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw}_push(t,e,n,s,r,o,a,l,c,h){this._strokes.push({l0:{x:this._lx+t*n,z:this._lz+t*s},r0:{x:this._lx+e*n,z:this._lz+e*s},l1:{x:this.x+t*r,z:this.z+t*o},r1:{x:this.x+e*r,z:this.z+e*o},a:t,b:e,s0:a,s1:l,passId:this.passId,side:this.side,def:this.def,v:c,back:h})}};var $c=class{constructor(){this.cap=4096,this.px=new Float64Array(this.cap),this.pz=new Float64Array(this.cap),this.ps=new Float32Array(this.cap),this.pass=new Int32Array(this.cap),this.nxt=new Int32Array(this.cap),this.prv=new Int32Array(this.cap),this.buckets=new Map,this.reset()}reset(){this.n=0,this.buckets.clear(),this._last=[-1,-1],this._lastPass=[-1,-1]}_grow(){let t=this.cap*2;for(let e of["px","pz","ps","pass","nxt","prv"]){let n=new this[e].constructor(t);n.set(this[e]),this[e]=n}this.cap=t}add(t,e,n,s,r,o){let a=this._last[e];if(this._lastPass[e]!==t&&(a=-1),a>=0){let c=n-this.px[a],h=s-this.pz[a];if(c*c+h*h<(o?.0025:.16))return}this.n>=this.cap&&this._grow();let l=this.n++;if(this.px[l]=n,this.pz[l]=s,this.ps[l]=r,this.pass[l]=t,this.nxt[l]=-1,this.prv[l]=a,a>=0){this.nxt[a]=l;let c=Math.floor(this.px[a]/4)+4096<<13|Math.floor(this.pz[a]/4)+4096,h=this.buckets.get(c);h||(h=[],this.buckets.set(c,h)),h.push(a)}this._last[e]=l,this._lastPass[e]=t}};function lm(i,t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4),c=n*n,h=!1;for(let f=r;f<=o;f++)for(let u=a;u<=l;u++){let m=i.buckets.get(f+4096<<13|u+4096);if(m)for(let d=0;d<m.length;d++){let x=m[d],p=i.nxt[x],g=i.px[p]-i.px[x],v=i.pz[p]-i.pz[x],M=g*g+v*v;if(M<1e-8)continue;let y=((t-i.px[x])*g+(e-i.pz[x])*v)/M;y=y<0?0:y>1?1:y;let S=i.px[x]+y*g,b=i.pz[x]+y*v,_=(t-S)*(t-S)+(e-b)*(e-b);if(_>=c)continue;let w=1/Math.sqrt(M);c=_,h=!0,s.x=S,s.z=b,s.nx=v*w,s.nz=-g*w}}return h}function qc(){return{valid:!1,kind:"line",eTip:0,ov:0,dev:0,kff:0,eR:0,sinPsi:0,c:0,Ra:0,pole:-1,r:0,ahead:0,dT:0,sinT:0}}function cm(){return{L:{line:qc(),orbit:qc()},R:{line:qc(),orbit:qc()}}}var Ei={overlap:.1,ringOverlap:.1,boundaryOverlap:.1};function hm(i,t,e,n,s,r=-1,o=-1){let a=e.flatSegments(),l=a[0].a,c=a[a.length-1].b,h=t.yaw,f=t.x,u=t.z,m=-Math.sin(h),d=-Math.cos(h),x=Math.cos(h),p=-Math.sin(h),g=e.yaw,v=Math.cos(g),M=-Math.sin(g),y=-Math.sin(g),S=-Math.cos(g),b=t.def.rearAxleToHitch,_=e.def.hitchToWork,w=b+_,E=e.trailed,T=t.minRadius(0)*1.02,A=i.passEdges,R=e._cut?e.passId:-1,C=e.s;for(let L=0;L<2;L++){let P=L?c:l,N=L?1:-1,I=Math.abs(P),D=L?s.R:s.L,U=D.line,z=D.orbit;U.valid=!1,z.valid=!1;let G=e.x+P*v,W=e.z+P*M,q=N*v,O=N*M,$=(st,rt,_t,vt,It,Ct,wt,Et)=>{let at=_t*x+vt*p>=0?1:-1,bt=(f-It)*_t+(u-Ct)*vt-(wt-I);st.valid=!0,st.kind=rt,st.eTip=Et,st.ov=wt,st.dev=Et-wt,st.kff=0,st.eR=bt*at,st.sinPsi=at*(m*_t+d*vt),st.c=0,st.Ra=0,st.pole=-1},J=(st,rt,_t,vt,It,Ct,wt,Et,at)=>{let bt=(_t-f)*x+(vt-u)*p>0?1:-1,ft=It-wt*Ct,Lt=N===bt,Tt;if(E){let Ft=Lt?ft+I:ft-I,mt=Ft*Ft+_*_-b*b;if(Ft<=0||mt<=0)return!1;Tt=Math.sqrt(mt)}else{let Ft=ft*ft-w*w;if(Ft<=0)return!1;Tt=Lt?I+Math.sqrt(Ft):Math.sqrt(Ft)-I}if(!(Tt>=T))return!1;let V=_t-f,qt=vt-u,Bt=Math.hypot(V,qt);return Bt<1e-6?!1:(st.valid=!0,st.kind=rt,st.eTip=Et,st.ov=wt,st.dev=Et-wt,st.kff=bt/Tt,st.eR=-bt*(Bt-Tt),st.sinPsi=bt*(m*V+d*qt)/Bt,st.c=bt,st.Ra=Tt,st.pole=at,st.r=Bt,st.ahead=m*V+d*qt,Bt>Tt?(st.dT=Math.sqrt(Bt*Bt-Tt*Tt),st.sinT=Math.sin(Math.atan2(-V,-qt)+bt*Math.asin(Tt/Bt)-h)):(st.dT=0,st.sinT=st.sinPsi),!0)},Q=n,j=i.edges;for(let st=0;st<j.length;st++){let rt=j[st];if(q*rt.nx+O*rt.nz<.8)continue;let _t=(G-rt.x0)*rt.dx+(W-rt.z0)*rt.dz;if(_t<0||_t>rt.len)continue;let vt=(G-rt.x0)*rt.nx+(W-rt.z0)*rt.nz,It=Math.abs(vt-Ei.boundaryOverlap);It<Q&&(Q=It,$(U,"edge",rt.nx,rt.nz,G-vt*rt.nx,W-vt*rt.nz,Ei.boundaryOverlap,vt))}if(A.n>1){let st=n+.6,rt=Math.floor((G-st)/4),_t=Math.floor((G+st)/4),vt=Math.floor((W-st)/4),It=Math.floor((W+st)/4),Ct=-1,wt=0,Et=0,at=0,bt=0,ft=0,Lt=Ei.overlap;for(let Tt=rt;Tt<=_t;Tt++)for(let V=vt;V<=It;V++){let qt=A.buckets.get(Tt+4096<<13|V+4096);if(qt)for(let Bt=0;Bt<qt.length;Bt++){let Ft=qt[Bt],mt=A.nxt[Ft];if(A.pass[Ft]===R&&A.ps[Ft]>C-8)continue;let $t=A.px[mt]-A.px[Ft],Rt=A.pz[mt]-A.pz[Ft],Vt=$t*$t+Rt*Rt;if(Vt<1e-8)continue;let B=((G-A.px[Ft])*$t+(W-A.pz[Ft])*Rt)/Vt;if(B<0||B>1)continue;let F=1/Math.sqrt(Vt),K=Rt*F,ht=-$t*F,ot=K*q+ht*O;if(ot<0&&(K=-K,ht=-ht,ot=-ot),ot<.85)continue;let pt=A.px[Ft]+B*$t,gt=A.pz[Ft]+B*Rt,it=(G-pt)*K+(W-gt)*ht,et=Math.abs(it-Lt);if(et>=Q)continue;let yt=($t*y+Rt*S)*F>=0?F:-F,kt=pt+$t*yt*1.2,X=gt+Rt*yt*1.2,ut=i.stateAt(kt+K*.4,X+ht*.4);ut!==2&&ut!==4||i.stateAt(kt-K*.5,X-ht*.5)===1&&(Q=et,Ct=Ft,wt=K,Et=ht,at=pt,bt=gt,ft=it)}}if(Ct>=0){let Tt=Ct,V=Ct;for(let Bt=0;Bt<5;Bt++)A.prv[Tt]>=0&&(Tt=A.prv[Tt]),A.nxt[V]>=0&&(V=A.nxt[V]);let qt=!1;if(Tt!==Ct&&V!==Ct){let Bt=A.px[Tt],Ft=A.pz[Tt],mt=A.px[Ct],$t=A.pz[Ct],Rt=A.px[V],Vt=A.pz[V],B=(mt-Bt)*(Vt-Ft)-($t-Ft)*(Rt-Bt),F=Math.hypot(mt-Bt,$t-Ft),K=Math.hypot(Rt-mt,Vt-$t),ht=Math.hypot(Rt-Bt,Vt-Ft),ot=2*B/(F*K*ht+1e-12);if(Math.abs(ot)>1/150){let pt=2*(Bt*($t-Vt)+mt*(Vt-Ft)+Rt*(Ft-$t)),gt=Bt*Bt+Ft*Ft,it=mt*mt+$t*$t,et=Rt*Rt+Vt*Vt,yt=(gt*($t-Vt)+it*(Vt-Ft)+et*(Ft-$t))/pt,kt=(gt*(Rt-mt)+it*(Bt-Rt)+et*(mt-Bt))/pt,X=Math.hypot(at-yt,bt-kt),ut=wt*(yt-at)+Et*(kt-bt)>0?1:-1;qt=J(U,"line",yt,kt,X,ut,Lt,ft,-1)}}qt||$(U,"line",wt,Et,at,bt,Lt,ft)}}let dt=i.obstacles,xt=24;for(let st=0;st<dt.length;st++){let rt=dt[st],_t=rt.x-G,vt=rt.z-W,It=Math.hypot(_t,vt);if(It<1e-6)continue;let Ct=rt.keepR-It,wt=Math.abs(Ct-Ei.ringOverlap);if(r===st&&o===L){if(wt<26&&J(z,"orbit",rt.x,rt.z,rt.keepR,1,Ei.ringOverlap,Ct,st))break;continue}It>rt.keepR+xt+1||q*_t+O*vt<=0||wt<xt&&J(z,"orbit",rt.x,rt.z,rt.keepR,1,Ei.ringOverlap,Ct,st)&&(xt=wt)}}return s}var Rd=0,An=1,Cd=2,Id=3,xM=4,vM=5,ve=16,Yc=.08,Je=1e-9,Zc=2,Kc=class{constructor(t){this.def=t,this.cell=.25;let e=t.polygon,n=1/0,s=-1/0,r=1/0,o=-1/0;for(let[h,f]of e)h<n&&(n=h),h>s&&(s=h),f<r&&(r=f),f>o&&(o=f);this.bounds={minX:n,maxX:s,minZ:r,maxZ:o};let a=this.cell;this.minX=Math.floor(n/a)*a-a,this.minZ=Math.floor(r/a)*a-a,this.nx=Math.ceil((s-this.minX)/a)+1,this.nz=Math.ceil((o-this.minZ)/a)+1,this.state=new Uint8Array(this.nx*this.nz),this.bnx=Math.ceil(this.nx/ve),this.bnz=Math.ceil(this.nz/ve),this.blocks=new Int32Array(this.bnx*this.bnz);let l=0;for(let h=0;h<e.length;h++){let f=e[h],u=e[(h+1)%e.length];l+=f[0]*u[1]-u[0]*f[1]}let c=l>0?1:-1;this.edges=[];for(let h=0;h<e.length;h++){let f=e[h],u=e[(h+1)%e.length],m=Math.hypot(u[0]-f[0],u[1]-f[1]),d=(u[0]-f[0])/m,x=(u[1]-f[1])/m;this.edges.push({x0:f[0],z0:f[1],x1:u[0],z1:u[1],dx:d,dz:x,len:m,nx:x*c,nz:-d*c})}this.obstacles=t.obstacles||[],this.passEdges=new $c,this._res={fresh:0,overlap:0,optional:0},this._init=null,this.dirtyRegion={x0:0,z0:0,x1:0,z1:0},this.reset()}reset(){let{nx:t,nz:e,cell:n,state:s}=this;if(this._init)s.set(this._init);else{let a=this.def.polygon,l=a.length,c=[];for(let h=0;h<e;h++){let f=this.minZ+(h+.5)*n;c.length=0;for(let u=0;u<l;u++){let m=a[u],d=a[(u+1)%l];m[1]>f!=d[1]>f&&c.push(m[0]+(f-m[1])/(d[1]-m[1])*(d[0]-m[0]))}c.sort((u,m)=>u-m);for(let u=0;u+1<c.length;u+=2){let m=Math.max(0,Math.ceil((c[u]-this.minX)/n-.5)),d=Math.min(t-1,Math.floor((c[u+1]-this.minX)/n-.5-1e-12));for(let x=m;x<=d;x++)s[h*t+x]=An}}for(let h of this.obstacles){let f=h.keepR,u=Math.max(0,Math.floor((h.x-f-this.minX)/n)),m=Math.min(t-1,Math.ceil((h.x+f-this.minX)/n)),d=Math.max(0,Math.floor((h.z-f-this.minZ)/n)),x=Math.min(e-1,Math.ceil((h.z+f-this.minZ)/n));for(let p=d;p<=x;p++)for(let g=u;g<=m;g++){let v=this.minX+(g+.5)*n-h.x,M=this.minZ+(p+.5)*n-h.z,y=v*v+M*M,S=p*t+g;s[S]!==Rd&&(y<h.towerR*h.towerR?s[S]=vM:y<f*f&&(s[S]=Id))}}this._init=s.slice()}this.blocks.fill(0);let r=0;for(let a=0;a<e;a++)for(let l=0;l<t;l++)s[a*t+l]===An&&(r++,this.blocks[(a/ve|0)*this.bnx+(l/ve|0)]++);this.required=r,this.remaining=r,this.requiredArea=r*n*n,this.version=0,this._patchVersion=-1,this._patches=[],this._coreVersion=-1,this._core=!0,this.dirty=!0;let o=this.dirtyRegion;o.x0=0,o.z0=0,o.x1=t-1,o.z1=e-1,this.passEdges.reset()}clearDirty(){this.dirty=!1;let t=this.dirtyRegion;t.x0=this.nx,t.z0=this.nz,t.x1=-1,t.z1=-1}get progress(){return this.required?1-this.remaining/this.required:1}get remainingArea(){return this.remaining*this.cell*this.cell}stateAt(t,e){let n=Math.floor((t-this.minX)/this.cell),s=Math.floor((e-this.minZ)/this.cell);return n<0||s<0||n>=this.nx||s>=this.nz?Rd:this.state[s*this.nx+n]}tillable(t,e){let n=this.stateAt(t,e);return n===An||n===Id}inside(t,e){let n=this.def.polygon,s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r][0],l=n[r][1],c=n[o][0],h=n[o][1];l>e!=h>e&&t<(c-a)*(e-l)/(h-l)+a&&(s=!s)}return s}paint(t){let e=this._res;e.fresh=0,e.overlap=0,e.optional=0;let n=this.cell,s=this.nx,r=this.nz,o=this.minX,a=this.minZ,l=this.state,c=t.l0.x,h=t.l0.z,f=t.r0.x,u=t.r0.z,m=t.r1.x,d=t.r1.z,x=t.l1.x,p=t.l1.z,g=f-c,v=u-h,M=Math.hypot(g,v);M>1e-9&&(g*=Yc/M,v*=Yc/M,c-=g,h-=v,f+=g,u+=v),g=m-x,v=d-p,M=Math.hypot(g,v),M>1e-9&&(g*=Yc/M,v*=Yc/M,x-=g,p-=v,m+=g,d+=v);let y=Math.min(h,u,d,p),S=Math.max(h,u,d,p),b=Math.ceil((y-a)/n-.5-Je),_=Math.floor((S-a)/n-.5+Je);b<0&&(b=0),_>r-1&&(_=r-1);let w=0,E=0,T=0,A=s,R=-1;for(let L=b;L<=_;L++){let P=a+(L+.5)*n,N=1/0,I=-1/0,D;if(h<=P+Je&&u>=P-Je||u<=P+Je&&h>=P-Je)if(Math.abs(u-h)<1e-12)c<N&&(N=c),c>I&&(I=c),f<N&&(N=f),f>I&&(I=f);else{let O=(P-h)/(u-h);O=O<0?0:O>1?1:O,D=c+O*(f-c),D<N&&(N=D),D>I&&(I=D)}if(u<=P+Je&&d>=P-Je||d<=P+Je&&u>=P-Je)if(Math.abs(d-u)<1e-12)f<N&&(N=f),f>I&&(I=f),m<N&&(N=m),m>I&&(I=m);else{let O=(P-u)/(d-u);O=O<0?0:O>1?1:O,D=f+O*(m-f),D<N&&(N=D),D>I&&(I=D)}if(d<=P+Je&&p>=P-Je||p<=P+Je&&d>=P-Je)if(Math.abs(p-d)<1e-12)m<N&&(N=m),m>I&&(I=m),x<N&&(N=x),x>I&&(I=x);else{let O=(P-d)/(p-d);O=O<0?0:O>1?1:O,D=m+O*(x-m),D<N&&(N=D),D>I&&(I=D)}if(p<=P+Je&&h>=P-Je||h<=P+Je&&p>=P-Je)if(Math.abs(h-p)<1e-12)x<N&&(N=x),x>I&&(I=x),c<N&&(N=c),c>I&&(I=c);else{let O=(P-p)/(h-p);O=O<0?0:O>1?1:O,D=x+O*(c-x),D<N&&(N=D),D>I&&(I=D)}if(I<N)continue;let U=Math.ceil((N-o)/n-.5-Je),z=Math.floor((I-o)/n-.5+Je);if(U<0&&(U=0),z>s-1&&(z=s-1),z<U)continue;let G=L*s,W=(L/ve|0)*this.bnx,q=!1;for(let O=U;O<=z;O++){let $=l[G+O];$===An?(l[G+O]=Cd,w++,this.blocks[W+(O/ve|0)]--,q=!0):$===Cd?E++:$===Id&&(l[G+O]=xM,T++,q=!0)}if(q){U<A&&(A=U),z>R&&(R=z);let O=this.dirtyRegion;L<O.z0&&(O.z0=L),L>O.z1&&(O.z1=L)}}if(w||T){this.remaining-=w,this.version++,this.dirty=!0;let L=this.dirtyRegion;A<L.x0&&(L.x0=A),R>L.x1&&(L.x1=R)}let C=n*n;return e.fresh=w*C,e.overlap=E*C,e.optional=T*C,e}remainingPatches(){if(this._patchVersion===this.version)return this._patches;this._patchVersion=this.version;let{bnx:t,bnz:e,blocks:n,cell:s,nx:r,nz:o,state:a}=this,l=[];if(this.remaining>0){let c=this.remaining<this.required*.25,h=[];if(c){let f=r+1>>1,u=o+1>>1,m=this._occ||(this._occ=new Uint8Array(f*u));m.fill(0);for(let d=0;d<n.length;d++){if(!n[d])continue;let x=d%t,p=d/t|0,g=Math.min(r,(x+1)*ve),v=Math.min(o,(p+1)*ve);for(let M=p*ve;M<v;M++)for(let y=x*ve;y<g;y++)a[M*r+y]===An&&(m[(M>>1)*f+(y>>1)]=1)}for(let d=0;d<m.length;d++){if(m[d]!==1)continue;let x=0,p=0,g=0,v=1/0,M=-1/0,y=1/0,S=-1/0;for(h.push(d),m[d]=2;h.length;){let b=h.pop(),_=b%f,w=b/f|0;for(let E=w*2;E<w*2+2&&E<o;E++)for(let T=_*2;T<_*2+2&&T<r;T++)a[E*r+T]===An&&(x++,p+=T,g+=E,T<v&&(v=T),T>M&&(M=T),E<y&&(y=E),E>S&&(S=E));for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){let A=_+T,R=w+E;if(A<0||R<0||A>=f||R>=u)continue;let C=R*f+A;m[C]===1&&(m[C]=2,h.push(C))}}l.push({x:this.minX+(p/x+.5)*s,z:this.minZ+(g/x+.5)*s,area:x*s*s,minX:this.minX+v*s,maxX:this.minX+(M+1)*s,minZ:this.minZ+y*s,maxZ:this.minZ+(S+1)*s})}}else{let f=new Uint8Array(t*e);for(let u=0;u<n.length;u++){if(!n[u]||f[u])continue;let m=0,d=0,x=0,p=1/0,g=-1/0,v=1/0,M=-1/0;for(h.push(u),f[u]=1;h.length;){let y=h.pop(),S=y%t,b=y/t|0,_=n[y];m+=_,d+=_*(S*ve+ve/2-.5),x+=_*(b*ve+ve/2-.5),S*ve<p&&(p=S*ve),S*ve+ve-1>g&&(g=S*ve+ve-1),b*ve<v&&(v=b*ve),b*ve+ve-1>M&&(M=b*ve+ve-1);for(let w=-1;w<=1;w++)for(let E=-1;E<=1;E++){let T=S+E,A=b+w;if(T<0||A<0||T>=t||A>=e)continue;let R=A*t+T;n[R]&&!f[R]&&(f[R]=1,h.push(R))}}l.push({x:this.minX+(d/m+.5)*s,z:this.minZ+(x/m+.5)*s,area:m*s*s,minX:this.minX+p*s,maxX:this.minX+(g+1)*s,minZ:this.minZ+v*s,maxZ:this.minZ+(M+1)*s})}}l.sort((f,u)=>u.area-f.area)}return this._patches=l,l}hasCore(){if(this._coreVersion===this.version)return this._core;this._coreVersion=this.version;let{nx:t,nz:e,state:n,bnx:s,blocks:r}=this,o=!1;t:for(let a=0;a<r.length;a++){if(!r[a])continue;let l=a%s,c=a/s|0,h=Math.min(t,(l+1)*ve),f=Math.min(e,(c+1)*ve);for(let u=c*ve;u<f;u++)for(let m=l*ve;m<h;m++){if(n[u*t+m]!==An)continue;let d=!0;for(let x=-Zc;x<=Zc&&d;x++){let p=u+x;if(!(p<0||p>=e))for(let g=-Zc;g<=Zc;g++){let v=m+g;if(v<0||v>=t)continue;let M=n[p*t+v];if(M!==An&&M!==Rd){d=!1;break}}}if(d){o=!0;break t}}}return this._core=o,o}canFinish(){return this.remaining===0||this.progress>=.995&&!this.hasCore()}finishSlivers(){let{nx:t,nz:e,state:n,bnx:s,blocks:r,cell:o}=this,a=[];for(let l=0;l<r.length;l++){if(!r[l])continue;let c=l%s,h=l/s|0,f=Math.min(t,(c+1)*ve),u=Math.min(e,(h+1)*ve);for(let m=h*ve;m<u;m++){let d=-1;for(let x=c*ve;x<=f;x++)if(x<f&&n[m*t+x]===An)n[m*t+x]=Cd,d<0&&(d=x);else if(d>=0){let g=this.minX+d*o,v=this.minX+x*o,M=this.minZ+m*o,y=M+o;a.push({l0:{x:g,z:y},r0:{x:v,z:y},l1:{x:g,z:M},r1:{x:v,z:M},a:0,b:v-g,s0:0,s1:o,passId:-1,side:1,def:null,v:0,sliver:!0}),d=-1}}r[l]=0}if(a.length){this.remaining=0,this.version++,this.dirty=!0;let l=this.dirtyRegion;l.x0=0,l.z0=0,l.x1=t-1,l.z1=e-1}return a}};var Jc=Td,Nd={dt:1/60,step:.5,length:30,minTurn:.6,maxTurn:2.55,reach:40,lamMin:.45,cueLead:.3,react:.2},Ln=Nd,eh=0,nh=0,xn=0,li=0,pa=0,hs=0,jc=0,Gs=0,Ws=0,Ai=0,Ld=-1,um=0,ih=0,Ti=0,fm=0,pm=0,Qc=1,Dd=!1,mm=1,gm=1,xm=1,ma=0,Gr=0,oh=!1,ga=0,xa=0;function Fd(i,t,e){let n=i.def;eh=i.x,nh=i.z,xn=i.yaw,li=i.steer,pa=i.kappa,hs=i._hold,jc=i._holdSign,Gs=t.x,Ws=t.z,Ai=t.yaw,ih=Math.max(i.v,e),Ti=Math.abs(ih),fm=i.lockAt(Ti),pm=1/(1+Ti/15*(Ti/15)),Qc=i.L,Dd=i.articulated,mm=n.steerRate,gm=n.steerReturn*(.55+.45*Math.min(1,Ti/3)),xm=Ti/i.relax+1/Jc.relaxTau0,ma=n.rearAxleToHitch,Gr=t.def.hitchToWork,oh=t.trailed;let s=t.flatSegments();ga=s[0].a,xa=s[s.length-1].b,Ld=-1}function Vr(i,t,e,n=1){let s=i*fm*n,r=i>.05?1:i<-.05?-1:0;r!==0&&r===jc?hs=Math.min(1,hs+e/Jc.holdTime):r!==0?(jc=r,hs=0):(hs=Math.max(0,hs-e/.15),hs===0&&(jc=0));let o=s-li,a=li;if(o!==0){let p=Math.abs(s)>Math.abs(li)&&s*li>=0,g;p?g=mm*pm*(!t&&Math.abs(i)>=.999?Jc.rate0+(1-Jc.rate0)*hs:1):g=gm*(.3+.7*Math.min(1,Math.abs(o)/.1));let v=g*e;li=Math.abs(o)<=v?s:li+(o>0?v:-v)}let l=(a+li)*.5,c=Dd?Math.tan(l*.5)/(Qc*.5):Math.tan(l)/Qc;e!==Ld&&(Ld=e,um=1-Math.exp(-e*xm)),pa+=(c-pa)*um;let h=-ih*pa;if(Dd){let p=Qc*.5;h+=.3*(p*(li-a)/e)/(p*Math.cos(li)+p)}let f=h*e,u=f*.5,m=Math.abs(u)<1e-6?1-u*u/6:Math.sin(u)/u,d=ih*e*m,x=xn+u;if(eh-=Math.sin(x)*d,nh-=Math.cos(x)*d,xn+=f,oh){let p=eh+Math.sin(xn)*ma,g=nh+Math.cos(xn)*ma,v=p-Gs,M=g-Ws;if(v*v+M*M>1e-18){let y=Ai+sn(Math.atan2(-v,-M)-Ai),S=sn(y-xn);S>1.25?y=xn+1.25+(y-xn-S):S<-1.25&&(y=xn-1.25+(y-xn-S)),Ai=y,Gs=p+Math.sin(y)*Gr,Ws=g+Math.cos(y)*Gr}}}function vm(){oh||(Ai=xn,Gs=eh+Math.sin(xn)*(ma+Gr),Ws=nh+Math.cos(xn)*(ma+Gr))}var _m=()=>Math.abs(li)<1e-4&&Math.abs(pa)<15e-5;function ym(i=64){return{n:0,cap:i,lx:new Float32Array(i),lz:new Float32Array(i),rx:new Float32Array(i),rz:new Float32Array(i),yaw:new Float32Array(i),s:new Float32Array(i),endYaw:0}}function dm(i,t){vm();let e=i.n++,n=Math.cos(Ai),s=-Math.sin(Ai);i.lx[e]=Gs+ga*n,i.lz[e]=Ws+ga*s,i.rx[e]=Gs+xa*n,i.rz[e]=Ws+xa*s,i.yaw[e]=Ai,i.s[e]=t}function Wr(i,t,e,n,s){let r=!!(s&&s.analog),o=s&&s.cap||1,a=s&&s.hold!==void 0?s.hold:1/0,l=s&&s.wait||0,c=s&&s.length||Ln.length,h=s&&s.step||Ln.step;Fd(t,e,1.5),i.n=0,dm(i,0);let f=Math.min(Ln.dt,h*.5/Ti),u=0,m=h,d=0;for(;u<c&&i.n<i.cap;)Vr(d<l?0:d<l+a?n:0,r,f,o),d+=f,u+=Ti*f,u>=m&&(dm(i,u),m+=h);return i.endYaw=xn,i}var sh=0,rh=0,th=0;function Pd(i,t,e,n,s,r){Fd(i,t,1.5);let a=Ln.dt,l=0;for(;l<s-1e-9;l+=a)Vr(e,!1,Math.min(a,s-l),n);for(let h=0;h<240&&!(h>2&&_m());h++)Vr(0,!1,a);if(oh)for(let h=0,f=Math.ceil(4*Gr/(Ti*a));h<f;h++)Vr(0,!1,a);let c=r>0?xa:ga;vm(),sh=Gs+c*Math.cos(Ai),rh=Ws-c*Math.sin(Ai),th=xn}function Ud(i,t,e,n,s,r,o){let a=Math.abs(sn(s-i.yaw)),l=0,c=.4;for(let f=0;f<6&&(Pd(i,t,e,n,c,o),!(-r*(th-i.yaw)>=a));f++)l=c,c*=2;if(-r*(th-i.yaw)<a)return-1;for(let f=0;f<8;f++){let u=(l+c)*.5;Pd(i,t,e,n,u,o),-r*(th-i.yaw)>=a?c=u:l=u}let h=(l+c)*.5;return Pd(i,t,e,n,h,o),h}function kd(){return{valid:!1,kind:"edge",qx:0,qz:0,nx:0,nz:0,dist:0,x0:0,z0:0,x1:0,z1:0}}var fa={x:0,z:0,nx:0,nz:0};function zd(i,t,e,n){i.valid=!1;let s=n.x,r=n.z,o=-Math.sin(e.yaw),a=-Math.cos(e.yaw),l=Ln.reach,c=null,h=t.edges;for(let f=0;f<h.length;f++){let u=h[f],m=o*u.nx+a*u.nz;if(m<.2)continue;let d=((u.x0-s)*u.nx+(u.z0-r)*u.nz)/m;if(d<-1||d>=l)continue;let x=(s+o*d-u.x0)*u.dx+(r+a*d-u.z0)*u.dz;x<-.5||x>u.len+.5||(l=d,c=u)}if(t.passEdges.n>1){let f=0;for(let u=1;u<l-.5;u+=.5){let m=t.stateAt(s+o*u,r+a*u);if(m===1)f+=.5;else if(m===2&&f>=2){if(lm(t.passEdges,s+o*(u-.25),r+a*(u-.25),1.2,fa)){let d=fa.nx,x=fa.nz,p=o*d+a*x;if(p<0&&(d=-d,x=-x,p=-p),p>=.2)return i.valid=!0,i.kind="line",i.qx=fa.x,i.qz=fa.z,i.nx=d,i.nz=x,i.dist=(i.qx-s)*d+(i.qz-r)*x,i.x0=i.qx-x*60,i.z0=i.qz+d*60,i.x1=i.qx+x*60,i.z1=i.qz-d*60,!0}break}else f=0}}return c?(i.valid=!0,i.kind="edge",i.nx=c.nx,i.nz=c.nz,i.dist=(c.x0-s)*c.nx+(c.z0-r)*c.nz,i.qx=s+o*l,i.qz=r+a*l,i.x0=c.x0,i.z0=c.z0,i.x1=c.x1,i.z1=c.z1,!0):!1}function Od(){return{valid:!1,dir:0,kind:"edge",turn:0,hold:0,dist:0,early:0,yawT:0,tx:0,tz:0,markX:0,markZ:0,landX:0,landZ:0,edge:kd()}}var bm=i=>i==="edge"?Ei.boundaryOverlap:Ei.overlap;function Mm(i,t){return t>0?Math.atan2(i.nz,-i.nx):Math.atan2(-i.nz,i.nx)}function Bd(i,t,e,n,s,r){i.valid=!1,i.dir=s;let o=r||(zd(i.edge,t,e,n)?i.edge:null);if(!o||!o.valid||Math.abs(e.steer)>.05||Math.abs(e.kappa)>.012)return!1;let a=Mm(o,s),l=sn(a-e.yaw),c=Math.abs(l);if(l*s>0||c<Ln.minTurn||c>Ln.maxTurn)return!1;let h=Ud(e,n,s,1,a,s,-s);if(h<0)return!1;let f=-Math.sin(e.yaw),u=-Math.cos(e.yaw),m=f*o.nx+u*o.nz,x=-((sh-o.qx)*o.nx+(rh-o.qz)*o.nz-bm(o.kind))/m;if(x>Ln.reach||x<-12)return!1;let p=s>0?ga:xa;return i.valid=!0,i.kind=o.kind,i.turn=c,i.hold=h,i.dist=x,i.early=x/Ti,i.yawT=a,i.tx=-Math.sin(a),i.tz=-Math.cos(a),i.markX=n.x+p*Math.cos(n.yaw)+f*x,i.markZ=n.z-p*Math.sin(n.yaw)+u*x,i.landX=sh+f*x,i.landZ=rh+u*x,r&&r!==i.edge&&Object.assign(i.edge,r),!0}function Sm(){return{valid:!1,lam:1,hold:0,err:0,short:0,yawT:0}}function wm(i,t,e,n,s){i.valid=!1;let r=Mm(s,n),o=sn(r-t.yaw),a=Math.abs(o);if(o*n>0||a<.35||a>Ln.maxTurn)return!1;let l=bm(s.kind),c=-n,h=x=>{let p=Ud(t,e,n,x,r,n,c);return p<0?NaN:(i.hold=p,(sh-s.qx)*s.nx+(rh-s.qz)*s.nz-l)},f=h(1);if(f!==f)return!1;if(i.err=f,i.yawT=r,i.lam=1,i.short=0,f>=0)return i.valid=!0,!0;let u=Ln.lamMin,m=1,d=h(u);if(d!==d)return!1;if(d<0)return i.lam=u,i.short=-d,i.valid=!0,!0;for(let x=0;x<9;x++){let p=(u+m)*.5;h(p)>=0?u=p:m=p}return i.lam=u,h(u),i.valid=!0,!0}function Em(i,t,e,n,s=0,r=0,o=1){Fd(i,t,1.5);for(let a=0;a<s-1e-9;a+=Ln.dt)Vr(r,!1,Ln.dt,o);for(let a=0;a<240&&!(a>2&&_m());a++)Vr(0,!1,Ln.dt);return-n*sn(xn-e)>=0}function Tm(i,t,e,n,s){return sn(s-i.yaw)*e>0?0:Ud(i,t,e,n,s,e,-e)}function Am(){return{valid:!1,pole:-1,side:0,early:0,off:0,Ra:0,x:0,z:0,r:0}}function Rm(i,t,e,n){i.valid=!1;let s=t.obstacles,r=e.yaw,o=-Math.sin(r),a=-Math.cos(r),l=Math.cos(r),c=-Math.sin(r),h=n.flatSegments(),f=e.def.rearAxleToHitch,u=n.def.hitchToWork,m=f+u,d=Math.max(Math.abs(e.v),1.5),x=Ln.reach;for(let p=0;p<s.length;p++){let g=s[p],v=g.x-e.x,M=g.z-e.z,y=v*o+M*a,S=v*l+M*c;if(y<-2||y>x)continue;let b=S>0?1:-1,_=Math.abs(b>0?h[h.length-1].b:h[0].a),w=g.keepR-Ei.ringOverlap,E;if(n.trailed){let R=w+_,C=R*R+u*u-f*f;if(C<=0)continue;E=Math.sqrt(C)}else{let R=w*w-m*m;if(R<=0)continue;E=_+Math.sqrt(R)}if(E<e.minRadius(0)*1.02||Math.abs(S)>E+6)continue;let T=e.def.steerRate/(1+d/15*(d/15)),A=d*(.1+.5*Math.abs(e.steerFor(1/E))/T);x=y,i.valid=!0,i.pole=p,i.side=b,i.Ra=E,i.off=Math.abs(S)-E,i.early=(y-A)/d,i.x=g.x,i.z=g.z,i.r=g.keepR}return i.valid}var Hn={soft:{capE:.9,capPsi:Math.sin(8*Math.PI/180),Ld:4.5,trim:.3,inLo:.1,inHi:.3,orbE:1,orbPsi:Math.sin(16*Math.PI/180),orbAhead:14,orbIn:1.2,orbOut:2,landE:2.5,landPsi:Math.sin(22*Math.PI/180),landTrim:.55,rise:.22},gps:{capE:2.5,capPsi:Math.sin(25*Math.PI/180),Ld:3.6,trim:.75,inLo:.35,inHi:.7,orbE:2.2,orbPsi:Math.sin(28*Math.PI/180),orbAhead:22,orbIn:2,orbOut:4,landE:0,landPsi:0,landTrim:.75,rise:.15},zeta:1,lockout:.35,hyst:1.6,orbitHold:.14,landMemory:3,orbitFb:.55,turnIn:!0,tiHold:.12,tiLate:1.5,tiEarly:2.5,tiGrace:.5,tiInsist:.8},ah=class{constructor(t){this.field=t,this.mode="soft",this.sense=cm(),this._edge=kd(),this._shape=Sm(),this.state={engaged:!1,side:"L",kind:"line",error:0,strength:0,dev:0,tracking:!1,ready:!1,turnIn:0,key:0,ring:-1},this.reset()}reset(){this._lock=0,this._orbAbeam=!1,this._inSign=0,this._inT=99,this._orbJoined=!1,this._orbHold=0,this._orbPole=-1,this._orbLatch=!1,this._cmd=0,this._side="",this._kind="",this._ti=0,this._cap=1,this._tiDir=0,this._tiLam=1,this._tiYaw=0,this._tiT=0,this._tiHeld=0,this._tiSign=0,this._tiTried=!1,this._tiAgo=9,this._tiLast=0,this.state.turnIn=0;let t=this.state;t.engaged=!1,t.strength=0,t.error=0,t.dev=0,t.tracking=!1}_turnIn(t,e,n,s,r){let o=Hn,a=t>.5?1:t<-.5?-1:0;if(this._cap=1,this._tiAgo+=r,(a===0||a!==this._tiSign)&&(this._ti>0&&(this._tiAgo=0,this._tiLast=this._tiDir),this._tiSign=a,this._tiHeld=0,this._ti=0,this._tiTried=a!==0&&a===this._tiLast&&this._tiAgo<o.tiInsist,a===0))return t;if(this._tiHeld+=r,!s||!n.working)return this._ti=0,t;if(this._ti===0){if(this._tiTried||this._tiHeld<o.tiHold)return t;this._tiTried=!0;for(let c=0;c<2;c++){let h=(c?this.sense.R:this.sense.L).line,f=Math.abs(h.dev);if(h.valid&&f>.35&&f<2.8&&Math.abs(h.sinPsi)<.5)return t}let l=this._shape;if(!zd(this._edge,this.field,e,n)||!wm(l,e,n,a,this._edge)||l.err>o.tiLate||l.short>o.tiEarly)return t;this._ti=1,this._tiDir=a,this._tiLam=l.lam,this._tiYaw=l.yawT,this._tiT=l.hold+1,this._kind!=="orbit"&&(this.state.strength=0)}if(this._ti===1){if(this._tiT-=r,this._tiT<0)return this._ti=0,t;if(!Em(e,n,this._tiYaw,this._tiDir))return this._cap=this._tiLam,t;this._ti=2,this._tiT=o.tiGrace}return this._tiT-=r,this._tiT<0?(this._ti=0,t):0}step(t,e,n,s){let r=this.state,o=this.mode,a=o==="gps"?Hn.gps:Hn.soft,l=this._kind==="orbit"&&r.strength>.3,c=hm(this.field,e,n,Math.max(a.capE*Hn.hyst,a.landE+.3),this.sense,l?this._orbPole:-1,l?this._side==="R"?1:0:-1),h=le(+t.steer||0,-1,1),f=o!=="off"&&e.v>.5&&!t.pilot,u=Hn.turnIn?this._turnIn(h,e,n,f&&!l,s):h,m=Math.abs(u),d=null,x="",p=!1,g=!1,v=-1;for(let C=0;C<2;C++){let L=C?"R":"L",P=c[L].orbit;if(!P.valid)continue;let N=this._kind==="orbit"&&this._orbPole===P.pole&&r.strength>.3,I=Math.sqrt(Math.max(0,P.r*P.r-P.ahead*P.ahead))-P.Ra,D=P.ahead>0&&P.r>P.Ra,U=I>-a.orbIn&&I<a.orbOut,z=Math.abs(e.steer)<1.5*Math.abs(e.steerFor(P.kff))+.03,G=N?Math.abs(P.eR)<3.5&&Math.abs(P.sinPsi)<.5||D&&P.ahead<a.orbAhead*1.3&&I>-2.5&&I<4.5:(Math.abs(P.dev)<a.orbE||Math.abs(P.eR)<a.orbE)&&Math.abs(P.sinPsi)<a.orbPsi||D&&z&&U&&P.ahead<a.orbAhead;G&&f&&!N&&(v=P.pole);let W=u*P.c;W>.12&&(g=!0);let q=W>.12&&(N||this._orbHold>=Hn.orbitHold)||o==="gps"&&N&&this._orbLatch&&W>-.1;G&&q&&(!d||Math.abs(P.eR)<Math.abs(d.eR))&&(d=P,x=L,p=!0)}this._orbHold=g?this._orbHold+s:0;let M=null,y="",S=!1;m>.3?(this._inSign=u>0?1:-1,this._inT=0):this._ti===2?(this._inSign=this._tiDir,this._inT=0):this._inT+=s;for(let C=0;C<2;C++){let L=C?"R":"L",P=c[L].line;P.valid&&(!M||Math.abs(P.dev)<Math.abs(M.dev)*(this._side===y?.6:1))&&(M=P,y=L)}if(!d&&M){let C=this._kind!=="orbit"&&this._side===y&&r.strength>.3,L=C?Hn.hyst:1;Math.abs(M.eR)<a.capE*L&&Math.abs(M.sinPsi)<a.capPsi*L&&Math.abs(M.dev)<a.capE*L?(d=M,x=y):M.eR*M.sinPsi<0&&Math.abs(M.eR)<a.landE&&Math.abs(M.sinPsi)<a.landPsi&&Math.abs(M.sinPsi)>Math.abs(M.eR)/16&&(C||this._inT<Hn.landMemory&&this._inSign*M.eR<0)&&(d=M,x=y,S=!0)}m>a.inHi&&!p?this._lock=Hn.lockout:this._lock>0&&(this._lock-=s);let b=0;f&&d&&(p?b=1:(this._lock<=0||S)&&(b=1-cs(a.inLo,a.inHi,m)));let _=d?p?"orbit":d.kind:this._kind,w=d?x:this._side;d&&r.strength>0&&(_!==this._kind||w!==this._side)&&_==="orbit"!=(this._kind==="orbit")&&(r.strength=0);let E=r.strength;r.strength+=(b-E)*Hs(s,b>E?p||S?.1:a.rise:this._kind==="orbit"?.12:.05),r.strength<.001&&b===0&&(r.strength=0);let T=u;if(d){let C=a.Ld,L=(p?.3:.6)*C,P=le(d.eR,-L,L)/(C*C)+2*Hn.zeta*d.sinPsi/C,N=d.kff-(p?le(P,-Hn.orbitFb*Math.abs(d.kff),Hn.orbitFb*Math.abs(d.kff)):P);if(p){(this._kind!=="orbit"||this._orbPole!==d.pole)&&(this._orbJoined=!1,this._orbAbeam=!1);let z=Math.abs(e.v),G=e.def.steerRate/(1+z/15*(z/15)),W=z*(.1+.5*Math.abs(e.steerFor(d.kff))/G),q=Math.abs(d.sinT)*14>d.dT,O=q?d.ahead:d.dT;d.ahead>0&&d.r>d.Ra+.02&&O>.5*W||(this._orbJoined=!0),this._orbJoined||(N=d.kff*(1-cs(.5*W,1.5*W,O))-(q?0:le(2*Hn.zeta*d.sinT/C,-.07,.07)))}let I=e.lockAt(e.v),D=e.steerFor(N)/I,U=S?a.landTrim:a.trim;this._cmd=p?le(D,-1,1):le(D,-U,U),this._side=x,this._kind=p?"orbit":d.kind,p&&(this._orbPole=d.pole,this._orbLatch=!0)}else r.strength===0&&(this._kind="",this._side="",this._orbLatch=!1);!p&&this._kind==="orbit"&&o!=="gps"&&(this._orbLatch=!1),r.strength>0?(this._kind==="orbit"?T=u+(this._cmd-u)*r.strength:T=le(u+this._cmd*r.strength,-1,1),t.steer=T,t.analog=!0):this._ti===2&&(t.steer=T),this._ti===1&&!p&&(t.cap=this._cap),p&&(this._ti=0),r.turnIn=this._ti,r.key=h>.5?1:h<-.5?-1:0,r.ring=v;let A=C=>C.valid&&Math.abs(C.dev)<2,R=p?d:M||(A(c.L.orbit)?c.L.orbit:A(c.R.orbit)?c.R.orbit:null);return r.engaged=r.strength>.5,r.ready=o!=="off"&&!!d,r.tracking=!!R&&Math.abs(R.dev)<1.5,R?(r.side=p?x:M?y:R===c.L.orbit?"L":"R",r.kind=R.kind,r.error=R.eTip,r.dev=R.dev):(r.error=0,r.dev=0),T}};var Xr={lineLen:20,lineTol:.45,streakAt:.8,orbitTouch:1.2,orbitKeep:4,ringBand:.75,cornerR:3,cornerRun:12,cornerLeave:14},Hd=[.25,.5,.75,.9];var Cm=i=>i>=.92?"PERFECT":i>=.78?"GREAT":i>=.55?"GOOD":"OK",lh=class{constructor(t){this.field=t,this.stats={area:0,overlapArea:0,efficiency:1,lineAccuracy:1,streak:0,bestStreak:0,multiplier:1,points:0,corners:0,orbits:0,time:0,distance:0,lines:0,bumps:0};let e=t,n=e.cell,s=Xr.cornerR,r=e.edges,o=r.length;this.corners=e.def.polygon.map(([a,l],c)=>{let h=r[c],f=r[(c+o-1)%o],u=[],m=Math.max(0,Math.floor((a-2*s-e.minX)/n)),d=Math.min(e.nx-1,Math.ceil((a+2*s-e.minX)/n)),x=Math.max(0,Math.floor((l-2*s-e.minZ)/n)),p=Math.min(e.nz-1,Math.ceil((l+2*s-e.minZ)/n));for(let g=x;g<=p;g++)for(let v=m;v<=d;v++){let M=e.minX+(v+.5)*n,y=e.minZ+(g+.5)*n,S=-((M-h.x0)*h.nx+(y-h.z0)*h.nz),b=-((M-f.x0)*f.nx+(y-f.z0)*f.nz);S>0&&S<s&&b>0&&b<s&&e.state[g*e.nx+v]===An&&u.push(g*e.nx+v)}return{x:a,z:l,cells:u,eA:h,eB:f,done:u.length===0,sum:[0,0],len:[0,0],at:[-9,-9],best:[1/0,1/0],filled:!1}}),this.orb=e.obstacles.map(a=>{let l=[],c=a.keepR+Xr.ringBand,h=Math.max(0,Math.floor((a.x-c-e.minX)/n)),f=Math.min(e.nx-1,Math.ceil((a.x+c-e.minX)/n)),u=Math.max(0,Math.floor((a.z-c-e.minZ)/n)),m=Math.min(e.nz-1,Math.ceil((a.z+c-e.minZ)/n));for(let d=u;d<=m;d++)for(let x=h;x<=f;x++)Math.hypot(e.minX+(x+.5)*n-a.x,e.minZ+(d+.5)*n-a.z)<c&&e.state[d*e.nx+x]===An&&l.push(d*e.nx+x);return{ang:0,last:0,on:!1,gap:0,started:!1,n:0,k:0,dev:new Float32Array(1024),cells:l}}),this.reset()}reset(){let t=this.stats;t.area=0,t.overlapArea=0,t.efficiency=1,t.lineAccuracy=1,t.streak=0,t.bestStreak=0,t.multiplier=1,t.points=0,t.corners=0,t.orbits=0,t.time=0,t.distance=0,t.lines=0,t.bumps=0,this._workD=0,this._lineD=0,this._lineGap=0,this._lineAbs=0,this._lineSigned=0,this._qSum=0,this._qLen=0,this._mile=0,this._cornerT=0;for(let e of this.corners)e.done=e.cells.length===0,e.filled=!1,e.sum[0]=e.sum[1]=e.len[0]=e.len[1]=0,e.at[0]=e.at[1]=-9,e.best[0]=e.best[1]=1/0;for(let e of this.orb)e.ang=0,e.on=!1,e.gap=0,e.n=0,e.k=0,e.started=!1}_endLine(t,e,n,s){let r=Xr,o=this.stats;if(this._lineD>=(s?r.lineLen*.5:r.lineLen)){let a=this._lineAbs/this._lineD,l=le(1-a/r.lineTol,0,1);this._qSum+=l*this._lineD,this._qLen+=this._lineD,o.lineAccuracy=this._qSum/this._qLen,o.lines++,l>=r.streakAt?(o.streak++,o.streak>o.bestStreak&&(o.bestStreak=o.streak)):o.streak=0,o.multiplier=1+Math.min(o.streak,10)*.1,o.points+=Math.round(40*l*o.multiplier),t.push({type:"line",x:e,z:n,quality:l,error:this._lineSigned/this._lineD,streak:o.streak}),this._lineD=0,this._lineAbs=0,this._lineSigned=0}else s&&(this._lineD=0,this._lineAbs=0,this._lineSigned=0)}step(t,e,n){let s=this.stats,r=this.field,o=t.vehicle,a=t.implement,l=Xr;s.time+=e;let c=Math.abs(o.v)*e;s.distance+=c,(t.fresh||t.overlap)&&(s.area+=t.fresh,s.overlapArea+=t.overlap,s.efficiency=s.area/(s.area+s.overlapArea||1),s.points+=t.fresh*s.multiplier);let h=a.working,f=t.assist.sense,u=null;if(h){let v=f.L.line,M=f.R.line;v.valid&&Math.abs(v.dev)<1&&(u=v),M.valid&&Math.abs(M.dev)<1&&(!u||Math.abs(M.dev)<Math.abs(u.dev))&&(u=M)}u?(this._lineD+=c,this._lineAbs+=Math.abs(u.dev)*c,this._lineSigned+=u.dev*c,this._lineGap=0,this._lineD>=l.lineLen&&this._endLine(n,a.x,a.z,!1)):this._lineD>0&&(this._lineGap+=e,(this._lineGap>.6||!h)&&this._endLine(n,a.x,a.z,!0));let m=r.obstacles;for(let v=0;v<m.length;v++){let M=m[v],y=this.orb[v],S=o.x-M.x,b=o.z-M.z;if(!y.on&&S*S+b*b>1600)continue;let _=f.L.orbit.valid&&f.L.orbit.pole===v?f.L.orbit:f.R.orbit.valid&&f.R.orbit.pole===v?f.R.orbit:null,w=_?Math.abs(_.dev):1/0,E=y.on||(M.x-a.x)*-Math.sin(a.yaw)+(M.z-a.z)*-Math.cos(a.yaw)<o.def.rearAxleToHitch+a.def.hitchToWork+1,T=h&&E&&(y.on?w<l.orbitKeep:w<l.orbitTouch),A=Math.atan2(b,S);T?(y.on?y.ang+=sn(A-y.last):(y.on=!0,y.ang=0,y.n=0,y.k=0,y.started=!1),y.gap=0,(y.k++&3)===0&&y.n<y.dev.length&&(y.dev[y.n++]=w),!y.started&&Math.abs(y.ang)>.5&&(y.started=!0,n.push({type:"orbit-start",x:M.x,z:M.z,pole:v})),Math.abs(y.ang)>=2*Math.PI+1.2&&this._endOrbit(v,n)):y.on&&(y.gap+=e,y.ang+=sn(A-y.last),y.gap>.5&&this._endOrbit(v,n)),y.last=A}this._cornerT-=e;let d=this._cornerT<=0;d&&(this._cornerT=.25);let x=a.flatSegments(),p=Math.cos(a.yaw),g=-Math.sin(a.yaw);for(let v=0;v<this.corners.length;v++){let M=this.corners[v];if(M.done)continue;let y=a.x-M.x,S=a.z-M.z,b=y*y+S*S;if(b>1600){M.filled&&d&&this._cornerDone(M,1,n);continue}if(h&&c>0)for(let _=0;_<2;_++){let w=_?x[x.length-1].b:x[0].a,E=a.x+w*p,T=a.z+w*g;for(let A=0;A<2;A++){let R=A?M.eB:M.eA,C=A?R.len-((E-R.x0)*R.dx+(T-R.z0)*R.dz):(E-R.x0)*R.dx+(T-R.z0)*R.dz;if(C<-1.5||C>l.cornerRun)continue;let L=Math.abs((E-R.x0)*R.nx+(T-R.z0)*R.nz-.1);L<1.5&&(s.time-M.at[A]>1&&this._cornerVisit(M,A),M.sum[A]+=L*c,M.len[A]+=c,M.at[A]=s.time)}}if(d){if(!M.filled){let _=0;for(let w=0;w<M.cells.length;w++)r.state[M.cells[w]]===An&&_++;_<=M.cells.length*.03&&(M.filled=!0)}M.filled&&(!h||b>l.cornerLeave*l.cornerLeave)&&this._cornerDone(M,1,n)}}for(;this._mile<Hd.length&&r.progress>=Hd[this._mile];)n.push({type:"milestone",x:o.x,z:o.z,pct:Math.round(Hd[this._mile]*100)}),this._mile++}_cornerDone(t,e,n){let s=this.stats;t.done=!0,this._cornerVisit(t,0),this._cornerVisit(t,1);let r=Math.min(t.best[0],t.best[1])===1/0?null:Math.min(t.best[0],t.best[1]),o=r===null?.25:le(1-(r-.05)/.45,0,1),a=e*(.3+.7*o);s.corners++,s.points+=Math.round(100*a*s.multiplier),n.push({type:"corner",x:t.x,z:t.z,quality:a,label:Cm(a),fill:e,flush:r})}_cornerVisit(t,e){if(t.len[e]>=4){let n=t.sum[e]/t.len[e];n<t.best[e]&&(t.best[e]=n)}t.sum[e]=0,t.len[e]=0}finalCorners(t){let e=this.field;for(let n of this.corners){if(n.done)continue;let s=0;for(let o=0;o<n.cells.length;o++)e.state[n.cells[o]]===An&&s++;let r=1-s/n.cells.length;if(r<.4){n.done=!0;continue}this._cornerDone(n,n.filled?1:r,t)}}_endOrbit(t,e){let n=this.orb[t],s=this.field.obstacles[t],r=this.stats,o=this.field,a=Math.abs(n.ang)/(2*Math.PI);if(a>=.4&&n.n>4){let l=n.dev.subarray(0,n.n).slice().sort(),c=0,h=0,f=Math.max(1,Math.floor(n.n*.8));for(let y=0;y<n.n;y++)c+=l[y]*l[y],y<f&&(h+=l[y]*l[y]);let u=Math.sqrt(c/n.n),m=Math.sqrt(h/f),d=a>=.97,x=le(1-(m-.03)/.5,0,1),p=le(1-u/1.2,0,1),g=1;if(n.cells.length){let y=0;for(let S=0;S<n.cells.length;S++)o.state[n.cells[S]]===An&&y++;g=1-y/n.cells.length}let v=le((g-.85)/.145,0,1),M=d?.45*x+.35*v+.2*p:.7*x+.3*p;d&&r.orbits++,r.points+=Math.round(300*M*Math.min(1,a)*r.multiplier),e.push({type:"orbit",x:s.x,z:s.z,pole:t,quality:M,label:d?Cm(M):"ARC",turns:Math.min(1,a),rms:u,ring:g})}n.on=!1,n.ang=0,n.gap=0,n.started=!1,n.n=0}};var us=25,ch=class{constructor(t){this.field=t,this._cool=0,this.contact=!1}reset(){this._cool=0,this.contact=!1}step(t,e,n,s){let r=this.field.obstacles,o=t.def;this._cool>0&&(this._cool-=n);let a=!1,l=0,c=0,h=0,f=t.yaw,u=-Math.sin(f),m=-Math.cos(f),d=o.width*.5,x=o.wheelbase+o.frontOverhang-d,p=Math.min(0,d-o.rearAxleToHitch);for(let y=0;y<r.length;y++){let S=r[y],b=S.x-t.x,_=S.z-t.z;if(b*b+_*_>1600)continue;{let O=le(b*u+_*m,p,x),$=t.x+u*O,J=t.z+m*O,Q=$-S.x,j=J-S.z,dt=Math.hypot(Q,j),xt=S.towerR+d-dt;if(xt>0&&dt>1e-6){let st=Q/dt,rt=j/dt;t.x+=st*xt,t.z+=rt*xt;let _t=-(u*st+m*rt)*t.v,vt=O*(m*st-u*rt);Math.abs(vt)>.5&&(t.yaw+=le(.3*xt/vt,-.02,.02)),_t>0&&(t.v*=Math.max(0,1-4*n*Math.min(1,_t/Math.max(.5,Math.abs(t.v))))),a=!0,l=Math.max(l,_t),c=$,h=J}}let w=e.flatSegments(),E=w[0].a,T=w[w.length-1].b,A=e.def.transportWidth*.5;E>-A&&(E=-A),T<A&&(T=A);let R=e.trailed?e.yaw:t.yaw,C=Math.cos(R),L=-Math.sin(R),P,N;if(e.trailed)P=e.x,N=e.z;else{let O=o.rearAxleToHitch+e.def.hitchToWork;P=t.x-u*O,N=t.z-m*O}let I=le((S.x-P)*C+(S.z-N)*L,E,T),D=P+C*I,U=N+L*I,z=D-S.x,G=U-S.z,W=Math.hypot(z,G),q=S.towerR+.3-W;if(q>0&&W>1e-6){let O=z/W,$=G/W,J=D-t.x,Q=U-t.z,j=t.yawRate,dt=u*t.v+j*Q,xt=m*t.v-j*J,st=-(dt*O+xt*$),rt=Q*O-J*$,_t=0;Math.abs(rt)>1.5&&(_t=le(.6*q/rt,-.012,.012),t.yaw+=_t);let vt=q-_t*rt;t.x+=O*vt,t.z+=$*vt,e.trailed&&(e.x+=O*q,e.z+=$*q),st>0&&(t.v*=Math.max(0,1-3*n)),a=!0,l=Math.max(l,st),c=D,h=U}}a&&!this.contact&&this._cool<=0&&l>.3&&(s.push({type:"bump",x:c,z:h,speed:l}),this._cool=.5),this.contact=a;let g=this.field.bounds,v=0,M=0;if(t.x<g.minX-us?v=g.minX-us-t.x:t.x>g.maxX+us&&(v=g.maxX+us-t.x),t.z<g.minZ-us?M=g.minZ-us-t.z:t.z>g.maxZ+us&&(M=g.maxZ+us-t.z),v!==0||M!==0){let y=1-Math.exp(-5*n),S=Math.hypot(v,M);t.x+=v*y,t.z+=M*y;let b=-(u*v+m*M)/S*Math.sign(t.v||1);b>0&&(t.v*=Math.max(0,1-Math.min(1,S/4)*5*n*b))}}};var Im=["off","soft","gps"],_M=1.1,Vd=class{constructor(){this.reset()}reset(){this.cap=1024,this.n=0,this.steps=0,this.dt=Ed,this.at=new Uint32Array(this.cap),this.thr=new Float32Array(this.cap),this.steer=new Float32Array(this.cap),this.brake=new Float32Array(this.cap),this.flags=new Uint8Array(this.cap),this.teleports=[]}push(t,e,n,s){let r=this.n-1;if(r<0||this.thr[r]!==t||this.steer[r]!==e||this.brake[r]!==n||this.flags[r]!==s){if(this.n>=this.cap){let a=this.cap*2;for(let l of["at","thr","steer","brake","flags"]){let c=new this[l].constructor(a);c.set(this[l]),this[l]=c}this.cap=a}let o=this.n++;this.at[o]=this.steps,this.thr[o]=t,this.steer[o]=e,this.brake[o]=n,this.flags[o]=s}this.steps++}get duration(){return this.steps*this.dt}get bytes(){return this.n*17+this.teleports.length*32}},va=class{constructor({fieldDef:t,tractorDef:e,implementDef:n,record:s=!0}){this.fieldDef=t,this.tractorDef=e,this.implementDef=n,this.vehicle=new da(e),this.implement=new Vs(n),this.field=new Kc(t),this.assist=new ah(this.field),this.score=new lh(this.field),this.collider=new ch(this.field),this.events=[],this.strokes=[],this.recorder=s?new Vd:null,this.loadScale=le(n.minPower/e.power*_M,0,3),this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,cap:1},this._ctx={vehicle:this.vehicle,implement:this.implement,assist:this.assist,field:this.field,fresh:0,overlap:0},this._pendFold=!1,this._pendLower=!1;let r=this,o=this.implement,a=this.vehicle,l=Vs.prototype,c=da.prototype;o.toggleFold=()=>{r._pendFold=!r._pendFold},o.toggleLower=()=>{r._pendLower=!r._pendLower},o.setFold=h=>{!!h!=!!(o.targetUnfold^(r._pendFold?1:0))&&(r._pendFold=!r._pendFold)},o.setLower=h=>{!!h!=!!(o.targetLower^(r._pendLower?1:0))&&(r._pendLower=!r._pendLower)},a.reset=h=>{c.reset.call(a,h),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"vehicle",x:h.x,z:h.z,yaw:h.yaw||0})},o.reset=h=>{l.reset.call(o,h||a),r.assist.reset(),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"implement"})},this.reset()}reset(){this._quiet=!0,this.field.reset(),this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle),this._quiet=!1,this.assist.reset(),this.score.reset(),this.collider.reset(),this.events.length=0,this.strokes.length=0,this.time=0,this.stepCount=0,this.finished=!1,this._finCheck=0,this._freshT=0,this._pendFold=!1,this._pendLower=!1,this.recorder&&this.recorder.reset()}toggleFold(){this.implement.toggleFold()}toggleLower(){this.implement.toggleLower()}respawn(){this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle)}step(t,e=Ed){let n=this._c,s=this.implement,r=this.vehicle,o=this.events;n.throttle=Math.fround(le(+t.throttle||0,-1,1)),n.steer=Math.fround(le(+t.steer||0,-1,1)),n.brake=Math.fround(le(+t.brake||0,0,1)),n.boost=!!t.boost,n.analog=!!t.analog,n.pilot=!!t.pilot,n.cap=1;let a=this._pendFold!==!!t.fold,l=this._pendLower!==!!t.lower;this._pendFold=!1,this._pendLower=!1,this.recorder&&(this.recorder.steps===0&&(this.recorder.dt=e),this.recorder.push(n.throttle,n.steer,n.brake,(n.boost?1:0)|(a?2:0)|(l?4:0)|(n.analog?8:0)|Math.max(0,Im.indexOf(this.assist.mode))<<4|(n.pilot?64:0))),a&&Vs.prototype.toggleFold.call(s),l&&Vs.prototype.toggleLower.call(s),this.assist.step(n,r,s,e),r.step(n,s.load*this.loadScale,e),this.collider.step(r,s,e,o),s.step(r,n,e,o);let c=0,h=0,f=s.strokes();if(f.length){let m=s._cutSegs,d=m[0].a,x=m[m.length-1].b,p=this.field.passEdges;for(let g=0;g<f.length;g++){let v=f[g],M=this.field.paint(v);c+=M.fresh,h+=M.overlap,v.a===d&&(v.s0===0&&p.add(v.passId,0,v.l0.x,v.l0.z,0,!0),p.add(v.passId,0,v.l1.x,v.l1.z,v.s1,!1)),v.b===x&&(v.s0===0&&p.add(v.passId,1,v.r0.x,v.r0.z,0,!0),p.add(v.passId,1,v.r1.x,v.r1.z,v.s1,!1)),this.strokes.push(v)}}let u=this._ctx;if(u.fresh=c,u.overlap=h,!this.finished){this.score.step(u,e,o);for(let m=o.length-1;m>=0&&o[m].type==="bump"&&!o[m]._n;m--)o[m]._n=1,this.score.stats.bumps++;if(c>0?this._freshT=0:this._freshT+=e,this.field.progress>=.995&&(this._freshT>.4||this.field.remaining===0)&&--this._finCheck<=0&&(this._finCheck=24,this.field.canFinish())){let m=this.field.remainingArea;this.score.finalCorners(o);let d=this.field.finishSlivers();for(let x=0;x<d.length;x++)d[x].def=this.implementDef,this.strokes.push(d[x]);this.score.stats.area+=m,this.finished=!0,o.push({type:"complete",x:r.x,z:r.z,stats:{...this.score.stats},slivers:m})}}this.time+=e,this.stepCount++}makeReplay(){return new Gd(this)}},Gd=class{constructor(t){let e=t.recorder;this.rec=e,this.sim=new va({fieldDef:t.fieldDef,tractorDef:t.tractorDef,implementDef:t.implementDef,record:!1}),this.total=e.steps,this.dt=e.dt,this.duration=e.steps*e.dt,this._i=0,this._k=0,this._t=0,this._acc=0,this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,fold:!1,lower:!1}}get vehicle(){return this.sim.vehicle}get implement(){return this.sim.implement}get field(){return this.sim.field}get assist(){return this.sim.assist}get score(){return this.sim.score}get events(){return this.sim.events}get strokes(){return this.sim.strokes}get time(){return this.sim.time}get finished(){return this.sim.finished}get done(){return this._i>=this.total}get progress(){return this.total?this._i/this.total:1}step(t){this._acc+=t;let e=this.rec,n=this.sim,s=this._c;for(;this._acc>=this.dt-1e-12&&this._i<this.total;){for(this._acc-=this.dt;this._t<e.teleports.length&&e.teleports[this._t].step===this._i;){let l=e.teleports[this._t++];l.kind==="vehicle"?n.vehicle.reset(l):n.implement.reset(n.vehicle)}for(;this._k+1<e.n&&e.at[this._k+1]<=this._i;)this._k++;let r=this._k,o=e.flags[r],a=e.at[r]===this._i;s.throttle=e.thr[r],s.steer=e.steer[r],s.brake=e.brake[r],s.boost=!!(o&1),s.fold=!!(o&2),s.lower=!!(o&4),s.analog=!!(o&8),s.pilot=!!(o&64),n.assist.mode=Im[o>>4&3],n.step(s,this.dt),this._i++}this._i>=this.total&&(this._acc=0)}};var rn=i=>(i%=Gi,i<0?i+Gi:i);function yM(i,t,e){let n=Math.sin(t),s=Math.sin(e),r=Math.cos(t),o=Math.cos(e),a=Math.cos(t-e),l=[],c=2+i*i-2*a+2*i*(n-s);if(c>=0){let f=Math.atan2(o-r,i+n-s);l.push(["L",rn(-t+f),"S",Math.sqrt(c),"L",rn(e-f)])}if(c=2+i*i-2*a+2*i*(s-n),c>=0){let f=Math.atan2(r-o,i-n+s);l.push(["R",rn(t-f),"S",Math.sqrt(c),"R",rn(-e+f)])}if(c=-2+i*i+2*a+2*i*(n+s),c>=0){let f=Math.sqrt(c),u=Math.atan2(-r-o,i+n+s)-Math.atan2(-2,f);l.push(["L",rn(-t+u),"S",f,"R",rn(-rn(e)+u)])}if(c=i*i-2+2*a-2*i*(n+s),c>=0){let f=Math.sqrt(c),u=Math.atan2(r+o,i-n-s)-Math.atan2(2,f);l.push(["R",rn(t-u),"S",f,"L",rn(e-u)])}let h=(6-i*i+2*a+2*i*(n-s))/8;if(Math.abs(h)<=1){let f=rn(Gi-Math.acos(h)),u=rn(t-Math.atan2(r-o,i-n+s)+f/2);l.push(["R",u,"L",f,"R",rn(t-e-u+f)])}if(h=(6-i*i+2*a+2*i*(s-n))/8,Math.abs(h)<=1){let f=rn(Gi-Math.acos(h)),u=rn(-t-Math.atan2(r-o,i+n-s)+f/2);l.push(["L",u,"R",f,"L",rn(rn(e)-t-u+f)])}return l}var hh=class i{constructor(t,e,n){this.x=t,this.z=e,this.yaw=n,this.prims=[]}line(t,e=!1){return t<=1e-6?this:(this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:t,dir:0,r:1/0,work:e}),this.x-=Math.sin(this.yaw)*t,this.z-=Math.cos(this.yaw)*t,this)}arc(t,e,n,s=!1){if(n<=1e-6)return this;let r=Math.cos(this.yaw),o=-Math.sin(this.yaw),a=this.x+t*e*r,l=this.z+t*e*o;return this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:e*n,dir:t,r:e,cx:a,cz:l,phi0:Math.atan2(this.z-l,this.x-a),work:s}),this.yaw-=t*n,this.x=a-t*e*Math.cos(this.yaw),this.z=l+t*e*Math.sin(this.yaw),this}dubinsTo(t,e,n,s,r){let o=this.x,a=-this.z,l=this.yaw+Math.PI/2,c=t,h=-e,f=n+Math.PI/2,u=c-o,m=h-a,d=Math.hypot(u,m),x=Math.atan2(m,u),p=yM(d/s,rn(l-x),rn(f-x)),g=null,v=1/0;for(let M of p){let y=new i(this.x,this.z,this.yaw),S=0;for(let _=0;_<6;_+=2){let w=M[_],E=M[_+1];S+=E*s,w==="S"?y.line(E*s):y.arc(w==="R"?1:-1,s,E)}if(Math.hypot(y.x-t,y.z-e)>.05||Math.abs(sn(y.yaw-n))>.01)continue;let b=S+(r?r(y.prims):0);b<v&&(v=b,g=y)}if(!g)return!1;for(let M of g.prims)this.prims.push(M);return this.x=g.x,this.z=g.z,this.yaw=g.yaw,this.cost=v,!0}};function bM(i,t,e){if(i.dir===0)e.x=i.x0-Math.sin(i.yaw0)*t,e.z=i.z0-Math.cos(i.yaw0)*t;else{let n=i.phi0+i.dir*t/i.r;e.x=i.cx+i.r*Math.cos(n),e.z=i.cz+i.r*Math.sin(n)}return e}function uh(i,t={}){return new Wd(i,t)}var Wd=class{constructor(t,e={}){this.sim=t,this.opts=e,this.done=!1,this.phase="prep",this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0,pilot:!0,fold:!1,lower:!1},this.route=[],this.idx=0,this.s=0,this.cleanups=0,this.skip=[],this.tried=[],this._target=null,this._stuck=0,this._wait=0;let n=t.vehicle,s=t.implement,r=n.def,o=s.def;this.half=o.width/2,this.h=r.rearAxleToHitch,this.d=o.hitchToWork,this.D=this.h+this.d,this.vWork=r.workSpeed,this.Rslow=n.minRadius(4.5)*(r.maxSteer/r.steerRate>.4?1.5:1.22),this.Rfillet=Math.max(n.minRadius(this.vWork)*(r.maxSteer/r.steerRate>.4?1.55:1.3),6),this.Ld=r.articulated?5.2:r.drive==="tracks"?4.6:4,this.lowerLead=this.vWork*o.lowerTime*1.25+2.5,this.preview=.15+.3*r.maxSteer/r.steerRate,this.slowSteer=r.maxSteer/r.steerRate>.4,this._tmp={x:0,z:0}}orbitRadius(t){let e;if(this.sim.implement.trailed){let n=t+this.half;e=Math.sqrt(Math.max(0,n*n+this.d*this.d-this.h*this.h))}else{let n=t*t-this.D*this.D;e=n>.04?this.half+Math.sqrt(n):NaN}return e}speedFor(t){let e=this.sim.vehicle;for(let n of[this.vWork,7.5,6,4.8])if(e.minRadius(n)*(this.slowSteer?1.5:1.18)<=t)return n;return 3.6}clearance(){return Math.hypot(this.half,this.D)+.8}avoidCost(t){let e=this.sim.field.obstacles,n=this.clearance(),s=this._tmp,r=0;for(let o of t)for(let a=0;a<=o.len;a+=1.5){bM(o,a,s);for(let l of e)Math.hypot(s.x-l.x,s.z-l.z)-l.towerR-n<0&&(r+=60)}return r}spanAt(t,e,n,s){let r=this.sim.fieldDef.polygon,o=1/0,a=-1/0;for(let l of[e,(e+n)/2,n])for(let c=0;c<r.length;c++){let h=r[c],f=r[(c+1)%r.length],u=s?h[0]:h[1],m=s?f[0]:f[1],d=s?h[1]:h[0],x=s?f[1]:f[0];if(u<=l&&m>=l||m<=l&&u>=l)if(Math.abs(m-u)<1e-9)o=Math.min(o,d,x),a=Math.max(a,d,x);else{let p=d+(l-u)/(m-u)*(x-d);o=Math.min(o,p),a=Math.max(a,p)}}return[o,a]}planLanes(){let t=this.sim,e=t.field,n=e.bounds,s=t.vehicle,r=this.half*2,o=.15,a=r-.12,l=n.maxX-n.minX+2*o-r,c=l<=0?1:Math.ceil(l/a-1e-6)+1,h=a,f=[];for(let v=0;v<c;v++)f.push(c>1?Math.min(n.minX-o+this.half+v*h,n.maxX+o-this.half):(n.minX+n.maxX)/2);Math.abs(s.x-f[c-1])<Math.abs(s.x-f[0])&&f.reverse();let u=s.z>(n.minZ+n.maxZ)/2,m=Math.max(this.Rslow,Math.min(h/2,s.minRadius(this.vWork)*1.3)),d=t.implement.trailed?10:this.slowSteer?9:5,x=new hh(s.x,s.z,s.yaw),p=new Set,g=v=>v.keepR-.1;for(let v=0;v<c;v++){let M=f[v],[y,S]=this.spanAt(M,M-this.half,M+this.half,!0),b=u?-1:1,_=u?0:Math.PI,w=(u?S:y)-b*(this.D+1.2),E=(u?y:S)+b*(this.D+1),T=(x.z-w)*b,A=Math.abs(x.x-M),R=w;v===0&&A<2&&Math.abs(sn(x.yaw-_))<.2&&T>-40&&(x.z-(u?S:y))*b<this.D-.3?(R=x.z,x.x=M,x.yaw=_):(x.dubinsTo(M,w-b*d,_,m,L=>this.avoidCost(L))||(x.x=M,x.z=w-b*d,x.yaw=_),x.line(d)),this.buildLane(x,M,R,E,b,p,g),u=!u}return x.prims}buildLane(t,e,n,s,r,o,a){let l=this.sim.field.obstacles,c=this.sim.vehicle,h=r<0?1:-1,f=0,u=(s-n)*r,m=l.map((d,x)=>({o:d,k:x,tp:(d.z-n)*r,yp:(d.x-e)*h})).sort((d,x)=>d.tp-x.tp);for(let d of m){let x=d.o,p=this.orbitRadius(a(x)),g=Math.max(this.Rslow,x.towerR+c.def.width/2+.9),v=p>=g;if(v||(p=Math.max(g,x.towerR+this.half+2.2)),!(Math.abs(d.yp)<Math.min(p,this.half+x.keepR-.05))||d.tp<0||d.tp>u)continue;let y=Math.abs(d.yp),S=d.yp<=0?1:-1,b=this.Rfillet;if(v)for(;b>this.Rslow+.5;b-=.5){let P=p+1,N=Math.sqrt(Math.max(0,(P+b)*(P+b)-(y+b)*(y+b)));if(Math.hypot(this.half+.3,N)<Math.hypot(p+this.half,this.sim.implement.trailed?0:this.D)-.5)break}let _=P=>P+b-Math.hypot(b+this.half,this.D),w=v?le(x.towerR+1-_(p),0,2):0,E=p+w,T=Math.sqrt(Math.max(0,(E+b)*(E+b)-(y+b)*(y+b))),A=Math.atan2(T,y+b);if(d.tp-T<f+.5||d.tp+T>u-.5)continue;let R=o.has(d.k)?0:1;o.add(d.k);let C=2*A+R*Gi;t.line(d.tp-T-f,!0);let L=t.prims.length;if(t.arc(S,b,A,!0),w>.05&&R){let P=Math.min(.2,C*.1),N=Math.min(A,8/E);t.arc(-S,E,P,!0),t.x+=(t.x-x.x)*(p/E-1),t.z+=(t.z-x.z)*(p/E-1),t.arc(-S,p,C-P-N,!0),t.x+=(t.x-x.x)*(E/p-1),t.z+=(t.z-x.z)*(E/p-1),t.arc(-S,E,N,!0)}else t.arc(-S,E,C,!0);t.arc(S,b,A,!0),this.slowSteer&&(t.prims[L].vmax=5.5,t.prims[L+1].vEntry=5.5,t.prims[t.prims.length-1].vmax=5.5),f=d.tp+T}t.line(u-f,!0)}planCleanup(){let t=this.sim,e=t.field,n=t.vehicle;if(t.finished||this.cleanups>=60)return null;let s=e.remainingPatches().filter(m=>!this.skip.some(d=>Math.hypot(d.x-m.x,d.z-m.z)<2.5));if(!s.length)return null;let r=s[0],o=this.half*2,a=e.cell,l=m=>m.keepR-.1+this.half,c=[],h=m=>{let d=m?r.minX:r.minZ,x=m?r.maxX:r.maxZ,p=(d+x)/2,g=x-d<=o-.6?[p,x-this.half+.3,d+this.half-.3]:[d+this.half-.3,x-this.half+.3];for(let v of e.obstacles){let M=m?v.x:v.z;g.push(M+l(v),M-l(v))}for(let v of g)this.tried.some(M=>M.axisZ===m&&Math.abs(M.u-v)<.6&&Math.hypot(M.x-r.x,M.z-r.z)<5)||c.push({axisZ:m,u:v})};h(!0),h(!1);let f=null;for(let m of c){let d=0,x=1/0,p=-1/0,g=Math.max(0,Math.floor((r.minX-e.minX)/a)),v=Math.min(e.nx-1,Math.ceil((r.maxX-e.minX)/a)),M=Math.max(0,Math.floor((r.minZ-e.minZ)/a)),y=Math.min(e.nz-1,Math.ceil((r.maxZ-e.minZ)/a));for(let w=M;w<=y;w++)for(let E=g;E<=v;E++){if(e.state[w*e.nx+E]!==1)continue;let T=e.minX+(E+.5)*a,A=e.minZ+(w+.5)*a,R=m.axisZ?T:A,C=m.axisZ?A:T;Math.abs(R-m.u)>this.half-.1||(d++,C<x&&(x=C),C>p&&(p=C))}if(!d)continue;let S=!0,b=this.D+this.lowerLead+1,_=this.D+2.5;for(let w of e.obstacles){let E=Math.abs((m.axisZ?w.x:w.z)-m.u),T=m.axisZ?w.z:w.x;E<this.half+w.towerR+.7&&T>x-b-3&&T<p+b+3&&(S=!1)}S&&(!f||d>f.n)&&(f={...m,n:d,a0:x,a1:p,lead:b,tail:_})}if(this._target={x:r.x,z:r.z,area:r.area},!f)return this.skip.push({x:r.x,z:r.z}),this.planCleanup();let u=null;for(let m of[1,-1]){let d=new hh(n.x,n.z,n.yaw),x=f.axisZ?m>0?Math.PI:0:m>0?-Math.PI/2:Math.PI/2,p=m>0?f.a0-f.lead:f.a1+f.lead,g=f.a1-f.a0+f.lead+f.tail,v=f.axisZ?f.u:p,M=f.axisZ?p:f.u;if(!d.dubinsTo(v,M,x,this.Rslow*1.15,S=>this.avoidCost(S)))continue;let y=d.cost;d.line(this.lowerLead,!1),d.line(g-this.lowerLead,!0),(!u||y<u.cost)&&(u={prims:d.prims,cost:y})}return u?(this.cleanups++,this.tried.push({axisZ:f.axisZ,u:f.u,x:r.x,z:r.z}),u.prims):(this.skip.push({x:r.x,z:r.z}),this.planCleanup())}controls(t){let e=this.sim,n=e.vehicle,s=e.implement,r=this.out;if(r.fold=!1,r.lower=!1,r.throttle=0,r.steer=0,r.brake=0,this.phase==="prep"){if(!s.unfolded)return s.targetUnfold||(r.fold=!0),r.brake=1,r;this.route=this.planLanes(),this.idx=0,this.s=0,this.phase="route"}if(e.finished&&this.phase!=="stop"&&(this.phase="stop"),this.phase==="stop")return s.targetLower&&(r.lower=!0),r.brake=1,Math.abs(n.v)<.05&&(this.done=!0),r;let o=this.route[this.idx],a=o?this.measure(o):null;for(;o&&this.s>=o.len;)this.idx++,this.s=0,o=this.route[this.idx],a=o?this.measure(o):null;if(!o){if(this._target){let y=this._target,S=e.field.remainingPatches().find(b=>Math.hypot(b.x-y.x,b.z-y.z)<2.5);this._target=null}if((this._idle=(this._idle||0)+t)<.8)return s.targetLower&&(r.lower=!0),r.throttle=.3,r;this._idle=0;let M=this.planCleanup();return M?(this.route=M,this.idx=0,this.s=0,this.controls(t)):(this.phase="stop",this.controls(t))}let l=Math.abs(n.v),c=o.dir===0?0:o.dir/o.r,h=this.route[this.idx+1];if(h){let M=h.dir===0?0:h.dir/h.r,y=n.def.steerRate/(1+l/15*(l/15)),S=.08+.5*Math.abs(n.steerFor(M)-n.steerFor(c))/y;o.len-this.s<l*S&&(c=M)}let f=this.Ld+Math.max(0,l-6)*.25,u=c-le(a.eR,-.6*f,.6*f)/(f*f)-2*a.sinPsi/f;r.steer=le(n.steerFor(u)/n.lockAt(n.v),-1,1);let m=this.vWork,d=0,x=this.idx,p=this.s,g=3+l*l/6;for(;x<this.route.length&&d<g;){let M=this.route[x];M.dir!==0&&(m=Math.min(m,this.speedFor(M.r))),M.vmax&&(m=Math.min(m,M.vmax)),M.vEntry&&(x>this.idx||this.s<8)&&(m=Math.min(m,M.vEntry)),d+=M.len-p,p=0,x++}(Math.abs(a.eR)>2.5||Math.abs(a.sinPsi)>.5)&&(m=Math.min(m,5)),r.throttle=le(m/this.vWork,0,1),r.brake=l>m+.4?le((l-m-.4)/1.2,0,1):0,r.brake>0&&(r.throttle=0);let v=o.work;if(!v){let M=o.len-this.s,y=this.idx+1,S=l*s.def.lowerTime*1.3+1.5;for(;y<this.route.length&&!this.route[y].work&&M<S;)M+=this.route[y].len,y++;y<this.route.length&&this.route[y].work&&M<S&&(v=!0)}return!!s.targetLower!==v&&(r.lower=!0),l<.3&&r.throttle>.3?this._stuck+=t:l>1&&(this._stuck=0),this._stuck>3&&(this._wait=1.6,this._stuck=0),this._wait>0&&(this._wait-=t,r.throttle=-.7,r.brake=0,r.steer=-r.steer),r}measure(t){let e=this.sim.vehicle,n=this._m||(this._m={eR:0,sinPsi:0}),s=-Math.sin(e.yaw),r=-Math.cos(e.yaw);if(t.dir===0){let o=-Math.sin(t.yaw0),a=-Math.cos(t.yaw0),l=Math.cos(t.yaw0),c=-Math.sin(t.yaw0),h=e.x-t.x0,f=e.z-t.z0;this.s=h*o+f*a,n.eR=h*l+f*c,n.sinPsi=s*l+r*c}else{let o=e.x-t.cx,a=e.z-t.cz,l=Math.hypot(o,a)||1e-6,c=t.dir*(Math.atan2(a,o)-t.phi0),h=this.s/t.r;c=h+sn(c-h),c<-1&&(c+=Gi),this.s=c*t.r,n.eR=-t.dir*(l-t.r),n.sinPsi=-t.dir*(s*o+r*a)/l}return n}};var ds=16,fs=8;function MM(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Pm(i=256){let t=MM(1337),e=d=>{let x=new Float32Array(d*d);for(let p=0;p<x.length;p++)x[p]=t();return{g:x,freq:d}},n=(d,x,p)=>{let g=d.freq,v=x*g,M=p*g,y=Math.floor(v),S=Math.floor(M),b=v-y,_=M-S,w=b*b*(3-2*b),E=_*_*(3-2*_),T=(y%g+g)%g,A=(S%g+g)%g,R=(T+1)%g,C=(A+1)%g,L=d.g[A*g+T],P=d.g[A*g+R],N=d.g[C*g+T],I=d.g[C*g+R];return(L+(P-L)*w)*(1-E)+(N+(I-N)*w)*E},s=[4,8,16,32].map(e),r=[24,48,96].map(e),o=[64,128].map(e),a=(d,x,p)=>{let g=0,v=.5,M=0;for(let y of d)g+=n(y,x,p)*v,M+=v,v*=.5;return g/M},l=new Float32Array(i*i),c=new Float32Array(i*i),h=new Float32Array(i*i);for(let d=0;d<i;d++)for(let x=0;x<i;x++){let p=(x+.5)/i,g=(d+.5)/i,v=d*i+x,M=a(r,p,g);M=Math.pow(Math.min(1,Math.max(0,(M-.28)*2.2)),1.5),l[v]=M,c[v]=a(s,p,g),h[v]=a(o,p,g)}let f=d=>{let x=1e9,p=-1e9;for(let g of d)x=Math.min(x,g),p=Math.max(p,g);for(let g=0;g<d.length;g++)d[g]=(d[g]-x)/(p-x)};f(l),f(c),f(h);let u=new Uint8Array(i*i*4);for(let d=0;d<i;d++)for(let x=0;x<i;x++){let p=d*i+x,g=d*i+(x+i-1)%i,v=d*i+(x+1)%i,M=(d+i-1)%i*i+x,y=(d+1)%i*i+x;u[p*4]=Math.max(0,Math.min(255,127.5+(l[v]-l[g])*420)),u[p*4+1]=Math.max(0,Math.min(255,127.5+(l[y]-l[M])*420)),u[p*4+2]=c[p]*255,u[p*4+3]=(.6*h[p]+.4*l[p])*255}let m=new pn(u,i,i,Qe,Ve);return m.wrapS=m.wrapT=ji,m.minFilter=Cn,m.magFilter=Le,m.generateMipmaps=!0,m.anisotropy=4,m.colorSpace=Pn,m.needsUpdate=!0,m}function SM(i,t,e,n,s,r){let o=s-e,a=r-n,l=o*o+a*a,c=l>0?((i-e)*o+(t-n)*a)/l:0;return c=c<0?0:c>1?1:c,Math.hypot(i-e-o*c,t-n-a*c)}function wM(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}var Xd=4,EM=4,qd=8;function Lm(i,t,e=5){let n=Math.ceil(t.sizeX*e),s=Math.ceil(t.sizeZ*e),r=new Uint8Array(n*s*4),o=i.polygon,a=i.obstacles??[];for(let c=0;c<s;c++)for(let h=0;h<n;h++){let f=t.minX+(h+.5)/n*t.sizeX,u=t.minZ+(c+.5)/s*t.sizeZ,m=(c*n+h)*4,d=1e9;for(let M=0,y=o.length-1;M<o.length;y=M++)d=Math.min(d,SM(f,u,o[y][0],o[y][1],o[M][0],o[M][1]));let x=wM(o,f,u),p=-1e9,g=0,v=1e9;for(let M of a){let y=(M.pad??0)-Math.max(Math.abs(f-M.x),Math.abs(u-M.z));y>p&&(p=y,g=M.bushy?1:0),v=Math.min(v,Math.hypot(f-M.x,u-M.z))}r[m]=x?Math.max(1,Math.min(255,d/Xd*255)):0,r[m+1]=Math.max(0,Math.min(255,(.5+p/EM)*255)),r[m+2]=g*255,r[m+3]=Math.min(255,v/qd*255)}let l=new pn(r,n,s,Qe,Ve);return l.minFilter=Cn,l.magFilter=Le,l.generateMipmaps=!0,l.wrapS=l.wrapT=fn,l.colorSpace=Pn,l.needsUpdate=!0,l}function Dm(i,t=2){let e=1e9,n=1e9,s=-1e9,r=-1e9;for(let[o,a]of i.polygon)e=Math.min(e,o),s=Math.max(s,o),n=Math.min(n,a),r=Math.max(r,a);return e-=t,n-=t,s+=t,r+=t,{minX:e,minZ:n,maxX:s,maxZ:r,sizeX:s-e,sizeZ:r-n}}var qr=i=>{let t=new Wt(i);return new H(t.r,t.g,t.b)},$d={wheat:{farA:"#bb8a4e",farB:"#ab7a44",under:"#6b4b2b",top:"#b98f5c",base:"#5e4124",height:.62,size:.44,lean:.3,wind:.05,row:.5,rowContrast:.13},stubble:{farA:"#d0b47c",farB:"#bfa06a",under:"#7d6642",top:"#d8c08c",base:"#86704a",height:.32,size:.5,lean:.42,wind:.02,row:.5,rowContrast:.2}};function Nm(){let i=t=>Array.from({length:t},()=>new ae);return{uMask:{value:null},uData:{value:null},uCover:{value:null},uNoise:{value:null},uMap:{value:new ae},uMapPx:{value:new Pt},uTime:{value:0},uWind:{value:0},uPulse:{value:0},uImplA:{value:i(ds)},uImplB:{value:i(ds)},uHi:{value:i(fs)},uCropP:{value:new ae(.5,1,0,0)},uCropGrid:{value:new ae(0,0,100,50)},uCrop3D:{value:new H},uCropShape:{value:new ae(1,1,.3,.05)},uCropFarA:{value:new H},uCropFarB:{value:new H},uCropUnder:{value:new H},uCropTop:{value:new H},uCropBase:{value:new H},uTune:{value:new ae(1.25,1,1,1)},uTune2:{value:new ae(.13,2.4,1,1)}}}var $r=`
uniform sampler2D uMask; uniform sampler2D uData; uniform sampler2D uCover; uniform sampler2D uNoise;
uniform vec4 uMap; uniform vec2 uMapPx; uniform float uTime; uniform float uWind; uniform float uPulse;
uniform vec4 uHi[${fs}];
uniform vec4 uCropP; uniform vec4 uCropGrid; uniform vec3 uCrop3D; uniform vec4 uCropShape;
uniform vec3 uCropFarA; uniform vec3 uCropFarB; uniform vec3 uCropUnder; uniform vec3 uCropTop; uniform vec3 uCropBase;
uniform vec4 uTune; uniform vec4 uTune2;
`;var _a=10,dh=6,Yd={spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},fh=class{constructor(t,e,n,s,r=4096){this.renderer=t,this.bounds=e,this.uniforms=s,this.capacity=r;let o=Math.min(4096,t.capabilities.maxTextureSize);n=Math.min(n,o/e.sizeX,o/e.sizeZ),this.ppm=n,this.w=Math.round(e.sizeX*n),this.h=Math.round(e.sizeZ*n);let a=this.rt=new Sn(this.w,this.h,{count:2,depthBuffer:!1,stencilBuffer:!1,format:Qe,type:Ve,minFilter:Cn,magFilter:Le,generateMipmaps:!0,colorSpace:Pn});this.mask=a.textures[0],this.data=a.textures[1],this.mask.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.mask.name="surface.mask",this.data.type=Bn,this.data.minFilter=this.data.magFilter=Ee,this.data.generateMipmaps=!1,this.data.name="surface.data",s.uMask.value=this.mask,s.uData.value=this.data,s.uMap.value.set(e.minX,e.minZ,1/e.sizeX,1/e.sizeZ),s.uMapPx.value.set(this.w,this.h),this.buf=new Float32Array(r*dh*_a),this.n=0;let l=this.ib=new Qi(this.buf,_a);l.setUsage(ai);let c=this.geo=new Me;c.setAttribute("aPos",new En(l,2,0)),c.setAttribute("aU",new En(l,1,2)),c.setAttribute("aAcross",new En(l,2,3)),c.setAttribute("aExt",new En(l,2,5)),c.setAttribute("aMeta",new En(l,3,7)),this.mat=new Us({glslVersion:kr,depthTest:!1,depthWrite:!1,side:ye,blending:Oi,uniforms:{uMap:s.uMap},vertexShader:`precision highp float;
        in vec2 aPos; in float aU; in vec2 aAcross; in vec2 aExt; in vec3 aMeta; uniform vec4 uMap;
        out float vU; out vec2 vAcross; flat out vec2 vExt; flat out vec3 vMeta;
        void main(){ vU = aU; vAcross = aAcross; vExt = aExt; vMeta = aMeta; gl_Position = vec4((aPos - uMap.xy) * uMap.zw * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in float vU; in vec2 vAcross; flat in vec2 vExt; flat in vec3 vMeta;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          float e = min(vU - vExt.x, vExt.y - vU);
          o0 = vec4(1.0, 1.0 - smoothstep(0.0, 0.42, e), (vMeta.y * 16.0 + vMeta.z + 0.25) / 255.0, 1.0);
          o1 = vec4(vU, atan(vAcross.y, vAcross.x), vMeta.x, 1.0);
        }`}),this.mesh=new me(c,this.mat),this.mesh.frustumCulled=!1,this.scene=new Ps,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,this.cam=new ks(-1,1,1,-1,0,1),this.fillMat=new Us({glslVersion:kr,depthTest:!1,depthWrite:!1,blending:Kl,blendEquation:Bi,blendSrc:jo,blendDst:Jo,blendSrcAlpha:jo,blendDstAlpha:Jo,uniforms:{uState:{value:null},uRect:{value:new ae},uMap:s.uMap,uGen:{value:new ae},uAll:{value:0}},vertexShader:`precision highp float; in vec3 position; out vec2 vP; uniform vec4 uMap;
        void main(){ vP = (position.xy * 0.5 + 0.5) / uMap.zw + uMap.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; precision highp sampler2D; in vec2 vP; uniform sampler2D uState; uniform vec4 uRect; uniform vec4 uGen; uniform float uAll;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          if (uAll < 0.5) { vec2 c = (vP - uRect.xy) * uRect.zw; if (c.x < 0.0 || c.y < 0.0 || c.x >= 1.0 || c.y >= 1.0) discard;
            float s = texelFetch(uState, ivec2(c * vec2(textureSize(uState, 0))), 0).r * 255.0; if (!(abs(s - 2.0) < 0.5 || abs(s - 4.0) < 0.5)) discard; }
          vec2 ax = vec2(cos(uGen.x), sin(uGen.x));
          o0 = vec4(1.0, 0.0, (uGen.y * 16.0 + 3.25) / 255.0, 1.0);
          o1 = vec4(dot(vP, ax), uGen.x, uGen.z, 1.0);
        }`}),this.fillMesh=new me(new zi(2,2),this.fillMat),this.fillMesh.frustumCulled=!1,this.fillMesh.visible=!1,this.scene.add(this.fillMesh),this.slots=new Map,this.nSlots=1,this.lastSlot=1,this.time=0,this.dirty=!1,this.total=0,this.flushes=0,this._prevClear=new Wt,this._setSlot(0,Yd,0),this.clear()}_setSlot(t,e,n){let s=new Wt(e.tint??Yd.tint);this.uniforms.uImplA.value[t].set(e.spacing??.6,e.depth??.14,e.sharp??.5,e.clod??.25),this.uniforms.uImplB.value[t].set(s.r,s.g,s.b,n)}slotFor(t,e){let n=t?(t.id??t.name??"x")+"|"+(t.reversible?e<0?-1:1:0):"?",s=this.slots.get(n);if(s===void 0){s=this.nSlots<ds?this.nSlots++:ds-1,this.slots.set(n,s);let r=t?.kind;this._setSlot(s,t?.furrow??Yd,r==="plow"?e<0?-1:1:r==="disc"?.35:0)}return this.lastSlot=s}add(t,e=this.time){this.n>=this.capacity&&this.flush(!1);let n=t.l0,s=t.r0,r=t.l1,o=t.r1,a=t.a??-.5*Math.hypot(s.x-n.x,s.z-n.z),l=t.b??-a,c=this.slotFor(t.def,t.side??1),h=((t.passId??0)*7+3)%16,f=s.x-n.x,u=s.z-n.z,m=o.x-r.x,d=o.z-r.z,x=Math.hypot(f,u)||1,p=Math.hypot(m,d)||1;f/=x,u/=x,m/=p,d/=p;let g=this.buf,v=this.n*dh*_a,M=(A,R,C,L,P)=>{g[v]=A,g[v+1]=R,g[v+2]=C,g[v+3]=L,g[v+4]=P,g[v+5]=a,g[v+6]=l,g[v+7]=e,g[v+8]=c,g[v+9]=h,v+=_a},y=s.x-n.x,S=s.z-n.z,b=o.x-r.x,_=o.z-r.z,w=y*_-S*b,E=-1,T=-1;if(Math.abs(w)>1e-12){let A=r.x-n.x,R=r.z-n.z;E=(A*_-R*b)/w,T=(A*S-R*y)/w}if(E>0&&E<1&&T>0&&T<1){let A=n.x+y*E,R=n.z+S*E,C=a+(l-a)*(E+T)*.5,L=(f+m)*.5,P=(u+d)*.5,N=.15;M(n.x,n.z,a,f,u),M(r.x,r.z,a,m,d),M(A+L*N,R+P*N,C+N,L,P),M(s.x,s.z,l,f,u),M(o.x,o.z,l,m,d),M(A-L*N,R-P*N,C-N,L,P)}else M(n.x,n.z,a,f,u),M(s.x,s.z,l,f,u),M(r.x,r.z,a,m,d),M(s.x,s.z,l,f,u),M(o.x,o.z,l,m,d),M(r.x,r.z,a,m,d);this.n++,this.total++}_render(t){let e=this.renderer,n=e.getRenderTarget(),s=e.autoClear;this.mask.mipmapsAutoUpdate=t,e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(n),e.autoClear=s,this.flushes++}flush(t=!0){if(this.n===0&&!(t&&this.dirty))return!1;let e=this.n*dh*_a;return this.ib.clearUpdateRanges(),e>0&&(this.ib.addUpdateRange(0,e),this.ib.needsUpdate=!0),this.geo.setDrawRange(0,this.n*dh),this.mesh.visible=this.n>0,this._render(t),this.n=0,this.dirty=!t,!0}clear(){let t=this.renderer,e=t.getRenderTarget(),n=t.getClearAlpha();t.getClearColor(this._prevClear),t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),t.setClearColor(this._prevClear,n),this.n=0,this.total=0,this.dirty=!0,this.flush(!0)}fillFromGrid(t,e,n,s,r,o,a=0,l=-1e3){this.flush(!1),(!this.stateTex||this.stateTex.image.width!==e||this.stateTex.image.height!==n)&&(this.stateTex?.dispose(),this.stateTex=new pn(new Uint8Array(e*n),e,n,as,Ve),this.stateTex.minFilter=this.stateTex.magFilter=Ee,this.stateTex.unpackAlignment=1),this.stateTex.image.data.set(t),this.stateTex.needsUpdate=!0;let c=this.fillMat.uniforms;c.uState.value=this.stateTex,c.uRect.value.set(s,r,1/(e*o),1/(n*o)),c.uGen.value.set(a,this.lastSlot,l,0),c.uAll.value=0,this._fill()}fillAll(t=0,e=-1e3){this.flush(!1);let n=this.fillMat.uniforms;n.uGen.value.set(t,this.lastSlot,e,0),n.uAll.value=1,this._fill()}_fill(){this.mesh.visible=!1,this.fillMesh.visible=!0,this._render(!0),this.fillMesh.visible=!1,this.dirty=!1}sample(t,e){let n=Math.floor((t-this.bounds.minX)/this.bounds.sizeX*this.w),s=Math.floor((e-this.bounds.minZ)/this.bounds.sizeZ*this.h);if(n<0||s<0||n>=this.w||s>=this.h)return null;let r=new Uint8Array(4),o=new Float32Array(4);return this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,r,void 0,0),this.renderer.readRenderTargetPixels(this.rt,n,s,1,1,o,void 0,1),{tilled:r[0]>127,berm:r[1]/255,slot:r[2]>>4,u:o[0],angle:o[1],time:o[2]}}dispose(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose(),this.fillMat.dispose(),this.fillMesh.geometry.dispose(),this.stateTex?.dispose()}};var TM=`
varying vec3 vFsWorld;
${$r}
uniform vec4 uImplA[${ds}]; uniform vec4 uImplB[${ds}];
float fsHash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec3 fsNormalW; float fsRough; vec3 fsEmit;
`,AM=`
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
    float vd = fC.r * ${Xd.toFixed(1)};
    float verge = 1.0 - smoothstep(0.25, 0.75, vd + (nz1.b - 0.5) * 0.9 + (nz3.a - 0.5) * 0.5);
    vec3 grass = mix(vec3(0.115, 0.36, 0.035), vec3(0.24, 0.52, 0.06), nz1.b) * (0.8 + 0.4 * nz3.b) * uTune2.z;
    baseCol = mix(baseCol, grass * 0.8, verge * 0.85);

    // pole pads
    float pad = smoothstep(0.49, 0.51, fC.g);
    float bushy = step(0.5, fC.b);
    float poleD = fC.a * ${qd.toFixed(1)};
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
  for (int i = 0; i < ${fs}; i++) {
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
`;function Fm(i,t){let e=new Ir(i.polygon.map(([c,h])=>new Pt(c,h))),n=new Go(e),s=n.attributes.position;for(let c=0;c<s.count;c++){let h=s.getX(c),f=s.getY(c);s.setXYZ(c,h,0,f)}let r=n.attributes.normal;for(let c=0;c<r.count;c++)r.setXYZ(c,0,1,0);let o=n.index;if(o){let c=o.getX(0),h=o.getX(1),f=o.getX(2);if((s.getZ(h)-s.getZ(c))*(s.getX(f)-s.getX(c))-(s.getX(h)-s.getX(c))*(s.getZ(f)-s.getZ(c))<0)for(let m=0;m<o.count;m+=3){let d=o.getX(m+1);o.setX(m+1,o.getX(m+2)),o.setX(m+2,d)}}n.computeBoundingSphere(),n.computeBoundingBox();let a=new es({color:16777215,roughness:1,metalness:0});a.onBeforeCompile=c=>{Object.assign(c.uniforms,t),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFsWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vFsWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+TM).replace("#include <map_fragment>",AM).replace("#include <roughnessmap_fragment>","float roughnessFactor = fsRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(fsNormalW, 0.0)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fsEmit;")},a.customProgramCacheKey=()=>"fauramin-ground-v1";let l=new me(n,a);return l.receiveShadow=!0,l.name="surface.ground",l.matrixAutoUpdate=!1,{mesh:l,dispose(){n.dispose(),a.dispose()}}}function Um(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function RM(i,t=7){let e=Um(t),n=[],s=[],r=[];for(let a=0;a<i;a++){let l=(a+.2+.6*e())/i*Math.PI*2,c=i>1?.2+.3*e():0,h=Math.cos(l)*c,f=Math.sin(l)*c,u=e()*Math.PI*2,m=Math.cos(u),d=Math.sin(u),x=u+1.2+e()*.8,p=Math.cos(x),g=Math.sin(x),v=.68+.32*e(),M=.16+.26*e(),y=.07,S=.1+.05*e(),b=n.length/3,_=.8+.4*e(),w=(E,T,A,R)=>{n.push(h+m*E+p*A*R,T,f+d*E+g*A*R),r.push(_,1,0)};w(0,0,-1,y),w(0,0,1,y),w(M,v,-1,S),w(M,v,1,S),s.push(b,b+1,b+2,b+1,b+3,b+2)}let o=new Me;return o.setAttribute("position",new ne(n,3)),o.setIndex(s),o.setAttribute("normal",new ne(r,3)),o}var CM=`
attribute vec2 iPos; attribute vec4 iRnd;
${$r}
varying vec3 vCropCol;
`,IM=`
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
  for (int i = 0; i < ${fs}; i++) { vec4 hl = uHi[i]; if (hl.z > 0.0) cGlow = max(cGlow, 1.0 - smoothstep(hl.z * 0.45, hl.z, distance(cBase, hl.xy))); }
  vCropCol = mix(vCropCol, vec3(1.0, 0.86, 0.25) * 1.3, cGlow * (0.25 + 0.5 * uPulse));
`;function km(i,{spacing:t,grid:e,blades:n}){let s=Math.round(e/t),r=s*t,o=s*s,a=Um(99),l=new On,c=RM(n);l.setAttribute("position",c.attributes.position),l.setAttribute("normal",c.attributes.normal),l.setIndex(c.index);let h=new Float32Array(o*2),f=new Float32Array(o*4);for(let d=0,x=0;d<s;d++)for(let p=0;p<s;p++,x++)h[x*2]=(p+.5+(a()-.5)*.22)*t,h[x*2+1]=(d+.5+(a()-.5)*.7)*t,f[x*4]=a(),f[x*4+1]=a(),f[x*4+2]=a(),f[x*4+3]=a();l.setAttribute("iPos",new Tn(h,2)),l.setAttribute("iRnd",new Tn(f,4)),l.instanceCount=o;let u=new Ke({color:16777215,side:ye});u.onBeforeCompile=d=>{Object.assign(d.uniforms,i),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
`+CM).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",IM),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCropCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vCropCol;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},u.customProgramCacheKey=()=>"fauramin-crop-v1";let m=new me(l,u);return m.frustumCulled=!1,m.receiveShadow=!0,m.castShadow=!1,m.name="surface.crop",m.matrixAutoUpdate=!1,{mesh:m,G:r,radius:r/2,count:o,tris:o*n*2,dispose(){l.dispose(),c.dispose(),u.dispose()}}}function Zd(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ph(i,t,{depth:e=!1,grow:n=.3,tuft:s=!1,leaf:r=!1}={}){return i.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
`+$r),e?o.fragmentShader=o.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+a):o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a}
      float pN = texture2D(uNoise, vPadW.xz * 0.9 + vPadW.y * 0.37).b;
      diffuseColor.rgb *= ${r?"mix(0.6, 1.12, smoothstep(0.1, 1.1, vPadW.y))":`mix(0.42, 1.2, smoothstep(0.05, ${s?"0.3":"1.0"}, vPadW.y))`} * (0.82 + 0.36 * pN) * uTune2.z;
      ${s||r?"":"diffuseColor.rgb *= 0.55 + 0.9 * smoothstep(0.35, 0.75, texture2D(uNoise, vPadW.xz * 2.3 + vPadW.y * 1.7).a); if (!gl_FrontFacing) diffuseColor.rgb *= 0.28;"}`),(s||r)&&(o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`))},i.customProgramCacheKey=()=>"fauramin-pad-"+(e?"d":"c")+n+s+r,i}function zm(i,t,e){let n=new ke;n.name="surface.pads";let s=Zd(4242),r=i.obstacles??[],o=[],a=[];for(let u of r){if(!u.bushy||!u.pad)continue;let m=e==="low"?.95:.72,d=Math.ceil(u.pad*2/m);for(let x=0;x<d;x++)for(let p=0;p<d;p++){let g=u.x-u.pad+(p+.5+(s()-.5)*.7)*m,v=u.z-u.pad+(x+.5+(s()-.5)*.7)*m,M=Math.hypot(g-u.x,v-u.z),y=(.5+.3*s())*(e==="low"?1.2:1);M<(u.towerR??1.5)+y*.55||a.push({x:g,z:v,rad:y,sy:.85+.6*s(),rot:s()*6.283,tone:s(),lift:.25+.3*s()})}}let l=0,c=0;if(a.length){let u=new Fs(1,2),m=u.attributes.position,d=Zd(5),x=new Map;for(let z=0;z<m.count;z++){let G=m.getX(z).toFixed(3)+m.getY(z).toFixed(3)+m.getZ(z).toFixed(3),W=x.get(G);W===void 0&&(W=.86+.28*d(),x.set(G,W)),m.setXYZ(z,m.getX(z)*W,m.getY(z)*W,m.getZ(z)*W)}for(let z=0;z<m.count;z++){let G=Math.hypot(m.getX(z),m.getY(z),m.getZ(z));u.attributes.normal.setXYZ(z,m.getX(z)/G,m.getY(z)/G,m.getZ(z)/G)}let p=ph(new Ke({color:16777215,side:ye}),t),g=new mn(u,p,a.length),v=new Kt,M=new Ye,y=new wn,S=new Wt,b=new H,_=new H;a.forEach((z,G)=>{y.set((s()-.5)*.6,z.rot,(s()-.5)*.6),M.setFromEuler(y),b.set(z.rad,z.rad*z.sy,z.rad),_.set(z.x,z.rad*z.sy*z.lift+.12,z.z),v.compose(_,M,b),g.setMatrixAt(G,v),S.setRGB(.022+.02*z.tone,.075+.05*z.tone,.012+.01*z.tone),g.setColorAt(G,S),z.q=M.clone(),z.cy=_.y}),g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.castShadow=!0,g.receiveShadow=!0,g.frustumCulled=!1,g.name="surface.bushes",g.customDepthMaterial=ph(new Lr({depthPacking:nd,side:ye}),t,{depth:!0}),n.add(g),l=a.length,o.push(u,p,g.customDepthMaterial,g);let w=e==="low"?26:60,E=[],T=[],A=Zd(77);for(let z=0;z<4;z++){let G=z/4*Math.PI*2+A(),W=Math.cos(G),q=Math.sin(G),O=E.length/3,$=.8+.4*A(),J=.35+.5*A(),Q=.26;E.push(0,0,0,W*$*.5-q*Q,J*.6,q*$*.5+W*Q,W*$*.5+q*Q,J*.6,q*$*.5-W*Q,W*$,J,q*$),T.push(O,O+1,O+2,O+1,O+3,O+2)}let R=new Me;R.setAttribute("position",new ne(E,3)),R.setIndex(T),R.computeVertexNormals();let C=ph(new Ke({color:16777215,side:ye}),t,{leaf:!0}),L=new mn(R,C,a.length*w),P=new H,N=new H(0,1,0),I=new Ye,D=new Ye,U=0;for(let z of a)for(let G=0;G<w;G++){let W=A()*1.25-.25,q=A()*Math.PI*2,O=Math.sqrt(Math.max(0,1-W*W));P.set(O*Math.cos(q),W,O*Math.sin(q)),_.set(P.x*z.rad,P.y*z.rad*z.sy,P.z*z.rad).multiplyScalar(.97).applyQuaternion(z.q),_.x+=z.x,_.y+=z.cy,_.z+=z.z,_.y<.03&&(_.y=.03),P.applyQuaternion(z.q),P.y+=.9,P.normalize(),I.setFromUnitVectors(N,P),D.setFromAxisAngle(N,A()*6.283),I.multiply(D);let $=.15+.12*A();b.set($,$,$),v.compose(_,I,b),L.setMatrixAt(U,v);let J=A(),Q=A()<.22?1:0;S.setRGB(.05+.06*J+.07*Q,.15+.15*J+.13*Q,.024+.014*J+.02*Q),L.setColorAt(U++,S)}L.instanceMatrix.needsUpdate=!0,L.instanceColor.needsUpdate=!0,L.receiveShadow=!0,L.frustumCulled=!1,L.name="surface.leaves",n.add(L),c=U,o.push(R,C,L)}let h=[];for(let u of r){if(u.bushy||!u.pad)continue;let m=e==="low"?.5:.3,d=Math.ceil(u.pad*2/m);for(let x=0;x<d;x++)for(let p=0;p<d;p++){let g=u.x-u.pad+(p+s())*m,v=u.z-u.pad+(x+s())*m;Math.hypot(g-u.x,v-u.z)<(u.towerR??1.5)+1||h.push({x:g,z:v,s:.22+.2*s(),h:.16+.2*s(),rot:s()*6.283,tone:s()})}}let f=0;if(h.length){let u=new Lo(1,1,5,1,!0);u.translate(0,.5,0),u.rotateX(Math.PI),u.translate(0,1,0);let m=ph(new Ke({color:16777215,side:ye}),t,{grow:.05,tuft:!0}),d=new mn(u,m,h.length),x=new Kt,p=new Ye,g=new wn,v=new Wt,M=new H,y=new H;h.forEach((S,b)=>{g.set(0,S.rot,0),p.setFromEuler(g),M.set(S.s,S.h,S.s),y.set(S.x,0,S.z),x.compose(y,p,M),d.setMatrixAt(b,x),v.setRGB(.1+.09*S.tone,.36+.16*S.tone,.03+.03*S.tone),d.setColorAt(b,v)}),d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0,d.receiveShadow=!0,d.frustumCulled=!1,d.name="surface.padgrass",n.add(d),f=h.length,o.push(u,m,d)}return{group:n,bushCount:l,leafCount:c,tuftCount:f,dispose(){for(let u of o)u.dispose?.()}}}var Om={high:{ppm:14,cropSpacing:.37,cropGrid:104,blades:7,coverPpm:6},low:{ppm:8,cropSpacing:.6,cropGrid:90,blades:6,coverPpm:4}};function Bm({renderer:i,scene:t,fieldSim:e=null,fieldDef:n,quality:s="high"}){let r=Om[s]??Om.high,o=Nm(),a=Dm(n,2),l=Pm(256),c=Lm(n,a,r.coverPpm);o.uNoise.value=l,o.uCover.value=c;let h=new fh(i,a,r.ppm,o),f=$d[n.crop]??$d.wheat,u=n.cropAngle??0,m=Math.cos(u),d=Math.sin(u);o.uCropP.value.set(f.row,m,d,1),o.uCropShape.value.set(f.height,f.size*r.cropSpacing/.37,f.lean,f.wind),o.uCropFarA.value.copy(qr(f.farA)),o.uCropFarB.value.copy(qr(f.farB)),o.uCropUnder.value.copy(qr(f.under)),o.uCropTop.value.copy(qr(f.top)),o.uCropBase.value.copy(qr(f.base)),o.uTune2.value.x=f.rowContrast;let x=Math.max(1.2,...(n.obstacles??[]).map(E=>E.towerR??1.5));o.uTune2.value.y=x+.9;let p=new ke;p.name="surface";let g=Fm(n,o);p.add(g.mesh);let v=r.cropSpacing;o.uCropP.value.x=v;let M=km(o,{spacing:v,grid:r.cropGrid,blades:r.blades});p.add(M.mesh),o.uCropGrid.value.set(0,0,M.G,M.radius),o.uCrop3D.value.set(0,0,M.radius);let y=zm(n,o,s);p.add(y.group),t.add(p);let S=new H,b=new H,_=0,w={group:p,map:h,quality:s,paint(E){h.add(E)},paintMany(E,{dry:T=!1}={}){let A=T?-1e3:h.time;for(let R=0;R<E.length;R++)h.add(E[R],A)},update({dt:E=0,time:T=0,camera:A,focus:R}={}){_++,h.time=T,o.uTime.value=T,h.flush(!0);let C=performance.now()*.001;o.uWind.value=C%3600,o.uPulse.value=.5+.5*Math.sin(C*5.2);let L=R?.x??0,P=R?.z??0;if(A){A.getWorldPosition(b),A.getWorldDirection(S);let N=Math.hypot(S.x,S.z),D=M.radius*.6;S.y<-.001&&N>.001?D=Math.min(D,Math.max(0,b.y)*N/-S.y):N<=.001&&(D=0),L=b.x+(N>.001?S.x/N:0)*D,P=b.z+(N>.001?S.z/N:0)*D}o.uCrop3D.value.set(L,P,M.radius),o.uCropGrid.value.x=m*L+d*P,o.uCropGrid.value.y=-d*L+m*P},reset(){h.clear(),w.setHighlight(null)},syncFromSim(){let E=e;E?.state&&h.fillFromGrid(E.state,E.nx,E.nz,E.minX,E.minZ,E.cell??.25,Math.atan2(d,m))},fillAll(){h.fillAll(Math.atan2(d,m))},setHighlight(E){let T=o.uHi.value;for(let A=0;A<fs;A++){let R=E?.[A];R?T[A].set(R.x,R.z,Math.min(7,Math.max(1.6,Math.sqrt((R.area??1)/Math.PI)*1.5+1.3)),0):T[A].set(0,0,0,0)}},tune(E={}){let T=o.uTune.value,A=o.uTune2.value;E.soilGain!==void 0&&(T.x=E.soilGain),E.cropGain!==void 0&&(T.y=E.cropGain),E.wet!==void 0&&(T.z=E.wet),E.relief!==void 0&&(T.w=E.relief),E.rowContrast!==void 0&&(A.x=E.rowContrast),E.grassGain!==void 0&&(A.z=E.grassGain),E.crop3D!==void 0&&(o.uCropP.value.w=E.crop3D?1:0,M.mesh.visible=!!E.crop3D)},stats(){return{quality:s,map:[h.w,h.h],ppm:+h.ppm.toFixed(2),strokes:h.total,flushes:h.flushes,cropInstances:M.count,cropTris:M.tris,cropRadius:M.radius,bushInstances:y.bushCount,leafInstances:y.leafCount,padTufts:y.tuftCount}},sampleDebug(E,T){try{return h.sample(E,T)}catch{return null}},dispose(){t.remove(p),g.dispose(),M.dispose(),y.dispose(),h.dispose(),l.dispose(),c.dispose()}};return w}var Kd=70*Math.PI/180,Qd=[.62,-.785],Hm=Math.hypot(...Qd),$n=new H(Qd[0]/Hm*Math.cos(Kd),Math.sin(Kd),Qd[1]/Hm*Math.cos(Kd)).normalize(),tf=new Wt("#fff2df"),ef=3,nf=new Wt("#d5e0ff"),Vm=new Wt("#a8896c"),sf=1,ya="#a5afda",Gm="#2f74d6",Wm=i=>new oe().set(...i).invert(),PM=Wm([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),LM=Wm([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),ps=new H,Jd=i=>{i=Math.min(Math.max(i,0),.98);let t=1-.983729*i,e=.0245786-.432951*i,n=-90537e-9-.238081*i;return(-e+Math.sqrt(Math.max(e*e-4*t*n,0)))/(2*t)};function Xm(i,t=new Wt){return t.set(i),ps.set(t.r,t.g,t.b).applyMatrix3(LM),ps.set(Jd(ps.x),Jd(ps.y),Jd(ps.z)).applyMatrix3(PM).multiplyScalar(.6),t.setRGB(Math.max(ps.x,4e-4),Math.max(ps.y,4e-4),Math.max(ps.z,4e-4))}var jd=["r","g","b"].map(i=>(tf[i]*ef*$n.y+nf[i]*sf)/Math.PI);function Qt(i,t=1){let e=Xm(i);return e.setRGB(e.r/jd[0]*t,e.g/jd[1]*t,e.b/jd[2]*t)}function on(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var DM={},mh=(i,t)=>DM[i]??=t();function NM(i,t){let e=on(t),n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=e();return n}function Xs(i,t,e,n=.5){let s=[],r=1,o=0;for(let a=0;a<t;a++)s.push({n:i<<a,a:NM(i<<a,e+a*17),amp:r}),o+=r,r*=n;return(a,l)=>{let c=0;for(let{n:h,a:f,amp:u}of s){let m=(a-Math.floor(a))*h,d=(l-Math.floor(l))*h,x=Math.floor(m)%h,p=Math.floor(d)%h,g=m-Math.floor(m),v=d-Math.floor(d);g=g*g*(3-2*g),v=v*v*(3-2*v);let M=(x+1)%h,y=(p+1)%h;c+=u*((f[p*h+x]*(1-g)+f[p*h+M]*g)*(1-v)+(f[y*h+x]*(1-g)+f[y*h+M]*g)*v)}return c/o}}function gh(i,t,e,{wrap:n=ji,aniso:s=8,mips:r=!0}={}){let o=new pn(i,t,e,Qe,Ve);return o.wrapS=o.wrapT=n,o.magFilter=Le,o.minFilter=r?Cn:Le,o.generateMipmaps=r,o.anisotropy=s,o.needsUpdate=!0,o}function qm(){let t=mh("noise",()=>{let e=new Uint8Array(1048576),n=52,s=on(5),r=new Float32Array(n*n),o=new Float32Array(n*n),a=new Float32Array(n*n);for(let p=0;p<n*n;p++)r[p]=s(),o[p]=s(),a[p]=s();let l=Xs(8,5,11,.6),c=Xs(110,2,23,.7),h=Xs(4,5,37,.5),f=new Float32Array(512*512),u=new Float32Array(512*512),m=new Float32Array(512*512),d=new Float32Array(512*512);for(let p=0;p<512;p++)for(let g=0;g<512;g++){let v=g/512,M=p/512,y=p*512+g,S=v*n,b=M*n,_=Math.floor(S),w=Math.floor(b),E=9,T=0;for(let A=-1;A<2;A++)for(let R=-1;R<2;R++){let C=(w+A+n)%n*n+(_+R+n)%n,L=_+R+r[C]-S,P=w+A+o[C]-b,N=L*L+P*P;N<E&&(E=N,T=a[C])}f[y]=l(v,M),u[y]=c(v,M),m[y]=h(v,M),d[y]=(1-Math.sqrt(E))*.62+T*.28+u[y]*.35}let x=(p,g)=>{let v=0,M=0;for(let y of p)v+=y;v/=p.length;for(let y of p)M+=(y-v)**2;M=Math.sqrt(M/p.length);for(let y=0;y<p.length;y++)e[y*4+g]=Math.max(0,Math.min(255,128+(p[y]-v)/M*48))};return x(d,0),x(f,1),x(u,2),x(m,3),e});return gh(t,512,512)}function $m(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});r.fillStyle=`rgb(${e},0,0)`,r.fillRect(0,0,i,t),n(r);let o=r.getImageData(0,0,i,t).data,a=new Uint8Array(i*t*4);for(let l=0;l<t;l++)for(let c=0;c<i;c++){let h=((t-1-l)*i+c)*4,f=(l*i+c)*4;a[h]=a[h+1]=a[h+2]=o[f],a[h+3]=o[f+1]}return a}var ba=i=>`rgb(${Math.max(0,Math.min(255,i|0))},255,0)`;function Ym(){let i=mh("leaf",()=>$m(512,256,150,t=>{let e=on(77);t.save(),t.beginPath(),t.rect(0,0,254,256),t.clip();for(let n=0;n<330;n++){let s=e()*6.283,r=Math.sqrt(e())*(92+26*Math.sin(s*5+1)),o=128+Math.cos(s)*r,a=128+Math.sin(s)*r;t.save(),t.translate(o,a),t.rotate(e()*6.283),t.fillStyle=ba(95+n/330*90+e()*70),t.beginPath(),t.ellipse(0,0,11+e()*6,5+e()*3,0,0,7),t.fill(),t.restore()}t.restore(),t.fillStyle="rgb(255,255,0)",t.fillRect(256,0,256,256)}));return gh(i,512,256,{wrap:fn,aniso:4})}function Zm(){let i=mh("tuft",()=>$m(512,512,140,t=>{let e=on(31);t.lineCap="round";for(let n of[128,384]){t.save(),t.beginPath(),t.rect(n-126,2,252,252),t.clip();let s=n>200,r=s?11:10;for(let o=0;o<r;o++){let a=o*2.4+e()*.5,l=Math.sqrt((o+.3)/r)*88,c=n+Math.cos(a)*l,h=128+Math.sin(a)*l,f=e()*90,u=(s?20:25)+e()*14;for(let m=0;m<17;m++){let d=m/17,x=e()*6.283,p=s?u*(.55+e()*.75)*(1-d*.4):13+e()*14,g=s?0:u*Math.sqrt(e())*1.15,v=e()*6.283,M=c+Math.cos(v)*g,y=h+Math.sin(v)*g;t.strokeStyle=ba(40+f+d*95+e()*45),t.lineWidth=s?5:8+e()*5,t.beginPath(),t.moveTo(M,y),t.lineTo(M+Math.cos(x)*p,y+Math.sin(x)*p),t.stroke()}}t.restore()}t.translate(0,256),t.save(),t.beginPath(),t.rect(2,0,252,256),t.clip();for(let n=0;n<74;n++){let s=34+e()*188,r=120+e()*100,o=(e()-.5)*60+(s-128)*.22,a=n/74;t.strokeStyle=ba(70+a*80+e()*30),t.lineWidth=3+e()*3,t.beginPath(),t.moveTo(s,256),t.quadraticCurveTo(s,256-r*.6,s+o,256-r),t.stroke(),t.strokeStyle=ba(135+a*80+e()*50),t.lineWidth=8+e()*5;let l=s+o,c=256-r;t.beginPath(),t.moveTo(l,c),t.lineTo(l+o*.22,Math.max(8,c-20-e()*12)),t.stroke()}t.restore(),t.save(),t.beginPath(),t.rect(258,0,252,256),t.clip();for(let n=0;n<80;n++){let s=300+e()*168,r=70+e()*150,o=(e()-.5)*120+(s-384)*.4,a=n/80;t.fillStyle=ba(90+a*100+e()*50);let l=5+e()*5;t.beginPath(),t.moveTo(s-l,256),t.quadraticCurveTo(s-l*.5,256-r*.7,s+o,256-r),t.quadraticCurveTo(s+l,256-r*.6,s+l,256),t.fill()}t.restore()}));return gh(i,512,512,{wrap:fn,aniso:4})}function Km(){let s=mh("cloud",()=>{let r=new Uint8Array(1310720),o=Xs(4,5,91,.6),a=Xs(4,5,191,.6),l=on(1234);for(let c=0;c<8;c++){let h=c>=5,f=h?12:17,u=[],m=c%4*256,d=(c>>2)*160;for(let x=0;x<f;x++){let p=l()*2-1,g=1-Math.abs(p)**1.7,v=(h?9:12)+g*(h?14:24)*(.5+l()*.6);u.push([128+p*(h?88:74),48+(h?3:8)*l()+l()*g*(h?12:42),v])}for(let x=0;x<160;x++)for(let p=0;p<256;p++){let g=p/256*.8+c*.137,v=x/160*.5+c*.31,M=p+(o(g,v)-.5)*46,y=x+(a(g,v)-.5)*38,S=0,b=0,_=0;for(let[L,P,N]of u){let I=(M-L)/N,D=(y-P)/N,U=1-I*I-D*D;if(U>-.35){let z=Math.max(0,U+.35);S=Math.max(S,z);let G=z*z*z;b+=G*(.5+.5*Math.max(-1,Math.min(1,D*1.1-I*.25))),_+=G}}let w=Math.max(0,Math.min(1,(y-34)/16)),E=Math.max(0,Math.min(1,S*1.9-.12))*w,T=Math.max(0,Math.min(1,(y-40)/60)),A=_>0?.55*(b/_)+.45*T:0,R=Math.min(1,p/12,(255-p)/12,x/8,(159-x)/8),C=((d+x)*1024+m+p)*4;r[C]=r[C+1]=r[C+2]=Math.min(255,(A*1.05+(a(g*2.3,v*2.3)-.5)*.35)*255|0)<0?0:Math.max(0,Math.min(255,(A*1.05+(a(g*2.3,v*2.3)-.5)*.35)*255)),r[C+3]=E*E*(3-2*E)*R*255}}return r});return gh(s,1024,320,{wrap:fn,aniso:1})}var Yr={grass:0,wheat:1,ripe:2,orange:3,soil:4,village:5,green:6,stubble:7,wood:8},Re=1536,Yn=1024,Jm=[["#45662c","#83a148"],["#976638","#d3a963"],["#8a5019","#d2943a"],["#9a4f2d","#de9060"],["#231a18","#4b3a33"],["#6a8042","#a9a486"],["#4f7a2a","#93bd4e"],["#a98a55","#dcc48e"],["#2c4f22","#56803a"]];function FM(i,t,e){let n=1e12,s=1;for(let r=0,o=i.length-1;r<i.length;o=r++){let a=i[o][0]-i[r][0],l=i[o][1]-i[r][1],c=t-i[r][0],h=e-i[r][1],f=Math.max(0,Math.min(1,(c*a+h*l)/(a*a+l*l))),u=c-a*f,m=h-l*f;n=Math.min(n,u*u+m*m);let d=e>=i[r][1],x=e<i[o][1],p=a*h>l*c;(d&&x&&p||!d&&!x&&!p)&&(s=-s)}return s*Math.sqrt(n)}function jm(i){let t=i.polygon,e=t.map(P=>P[0]),n=t.map(P=>P[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n),l=i.scenery,c=l.neighbours,h=on([...i.id].reduce((P,N)=>P*31+N.charCodeAt(0),7)),f=[],u=(s+r)/2,m=9,d=(P,N,I,D,U)=>{let z=[];for(let G=0;G<P.length;G++){let W=P[G],q=P[(G+1)%P.length],O=(W[0]*N+W[1]*I-D)*U,$=(q[0]*N+q[1]*I-D)*U;if(O<=0&&z.push(W),O*$<0){let J=O/(O-$);z.push([W[0]+(q[0]-W[0])*J,W[1]+(q[1]-W[1])*J])}}return z},x=P=>N=>{let I={type:Yr[P]??0,tint:h(),ang:h(),poly:N};return f.push(I),{leaf:I}},p=(P,N,I,D,U,z=!1)=>G=>{let W=d(G,P,N,I,1),q=d(G,P,N,I,-1);return{nx:P,nz:N,d:I,hid:z,a:D(W),b:U(q)}},g=(P,N,I,D)=>p(1,0,P,N,I,D),v=(P,N,I,D)=>p(0,1,P,N,I,D),M=["wheat","wheat","ripe","orange","soil","soil","grass","green","stubble","wheat","wood"],y=P=>N=>{let I=1e9,D=-1e9,U=1e9,z=-1e9,G=0,W=0;for(let[vt,It]of N)I=Math.min(I,vt),D=Math.max(D,vt),U=Math.min(U,It),z=Math.max(z,It),G+=vt,W+=It;if(N.length<3)return x("grass")(N);G/=N.length,W/=N.length;let q=D-I,O=z-U,$=Math.hypot(G,W),J=150+$*.22+h()*130;if(Math.max(q,O)<J)return x(P??M[h()*M.length|0])(N);let Q=(h()-.5)*.34,j=Math.cos(Q),dt=Math.sin(Q),xt=.36+h()*.28,st,rt,_t;return q>O?(st=j,rt=dt,_t=(I+q*xt)*j+W*dt):(st=-dt,rt=j,_t=-G*dt+(U+O*xt)*j),p(st,rt,_t,y(),y())(N)},S=[],b,_=(P,N,I,D,U)=>S.push({axis:P,pos:N,a:I,b:D,w:U}),w=c.north,E=c.south,T=g(r+130,v(o-215,y(),x(w)),y()),A=g(r+185,x(c.east),y());if(l.trackSide==="west"){let P=s-3,N=a+m+6;_(0,P,-Re,Re,2),_(1,N,-Re,P,2.7),_(1,o-232,-Re,Re,2.6),_(1,a+190,P,Re,2.4),b=g(P,v(o-62,v(o-150,y(),g(P-90,x("grass"),x("wood"))),v(N,g(s-290,y(),x(c.west)),g(P-170,y(),v(a+190,x(E==="grass"?"wheat":"soil"),y())))),v(o-2.4,T,v(a+m-1.5,A,v(a+190,g(r+70,x(E),y()),g(r+160,x("soil"),y())))))}else{let P=a+m+3;_(1,P,-Re,Re,2),_(0,s-16,P,Re,2.5),_(0,r+200,-Re,Re,2.4),_(1,o-240,-Re,Re,2.6),b=v(P,v(o-2.4,g(s-40,y(),T),v(a+2,g(u,g(s-210,y(),x(c.west)),g(r+200,x(c.east),y()),!0),x("grass"))),g(s-16,g(s-220,y(),x("ripe")),v(P+180,g(r+90,x(E),x("soil")),y())))}let R=b([[-Re,-Re],[Re,-Re],[Re,Re],[-Re,Re]]),C=(P,N)=>{let I=R,D=1e9;for(;!I.leaf;){let U=I.nx*P+I.nz*N-I.d;I.hid||(D=Math.min(D,Math.abs(U))),I=U<0?I.a:I.b}return C.d=D,I.leaf};return{def:i,poly:t,x0:s,x1:r,z0:o,z1:a,headZ:a,H:m,leaves:f,roads:S,find:C,roadDist:(P,N)=>{let I=1e9;for(let D of S){let U=D.axis?N:P,z=D.axis?P:N,G=Math.max(D.a-z,z-D.b,0);I=Math.min(I,Math.hypot(U-D.pos,G)-D.w)}return I},dist:(P,N)=>FM(t,P,N)}}var Qm=i=>`
#define NP ${i.poly.length}
#define NR ${i.roads.length}
uniform sampler2D uLandA, uLandD, uNoise; uniform vec2 uPoly[NP]; uniform vec4 uRoad[NR]; uniform float uRoadW[NR]; uniform vec4 uHead; uniform vec3 uLo[9], uHi[9]; uniform float uTime;
float polyD(vec2 p){ float d=1e12,s=1.; for(int i=0;i<NP;i++){ int j=i==0?NP-1:i-1; vec2 e=uPoly[j]-uPoly[i],w=p-uPoly[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=uPoly[i].y,p.y<uPoly[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
float roadD(vec2 p){ float d=1e4; for(int i=0;i<NR;i++){ vec4 r=uRoad[i]; vec2 q=r.x<.5?p:p.yx; float al=max(max(r.z-q.y,q.y-r.w),0.),e=length(vec2(q.x-r.y,al))-uRoadW[i],k=9.,h=max(k-abs(d-e),0.)/k; d=min(d,e)-h*h*k*.25; } return d; }
vec2 landUV(vec2 p){ return p/${(2*Re).toFixed(1)}+.5; }
`,UM=`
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
`;function tg({layout:i,tex:t,quality:e,shared:n}){let s=new Uint8Array(Yn*Yn*4),r=new Uint8Array(Yn*Yn),o=2*Re/Yn;for(let _=0;_<Yn;_++)for(let w=0;w<Yn;w++){let E=(w+.5)*o-Re,T=(_+.5)*o-Re,A=i.find(E,T),R=_*Yn+w;s[R*4]=A.type,s[R*4+1]=A.tint*255,s[R*4+2]=A.ang*255,s[R*4+3]=255,r[R]=Math.min(255,i.find.d*10)}let a=new pn(s,Yn,Yn),l=new pn(r,Yn,Yn,as);a.needsUpdate=l.needsUpdate=!0,l.minFilter=l.magFilter=Le,a.minFilter=a.magFilter=Ee;let c={uLandA:{value:a},uLandD:{value:l},uNoise:{value:t.noise},uPoly:{value:i.poly.map(_=>new Pt(..._))},uRoad:{value:i.roads.map(_=>new ae(_.axis,_.pos,_.a,_.b))},uRoadW:{value:i.roads.map(_=>_.w)},uHead:{value:new ae(i.headZ,i.H,i.x0-1.5,0)},uLo:{value:Jm.map(_=>Qt(_[0]))},uHi:{value:Jm.map(_=>Qt(_[1]))},uTime:n.uTime,uDirt:{value:Qt("#d2b6ae")},uDirtLo:{value:Qt("#9b7f78")},uVerge:{value:Qt("#b4b47c")},uVergeLo:{value:Qt("#5f7d3c")},uTuft:{value:e==="high"?1:.6},uTuftC:n.uTuftC,uGain:{value:.93}},h=(_,w)=>new Pt(_,w),f=420,u=3400,m=[],d=[],x=-.06,p=i.poly.map((_,w)=>{let E=i.poly.length,T=i.poly[(w+E-1)%E],A=i.poly[(w+1)%E],R=T[0]-_[0],C=T[1]-_[1],L=A[0]-_[0],P=A[1]-_[1],N=Math.hypot(R,C),I=Math.hypot(L,P);return h(_[0]+(R/N+L/I)*.3,_[1]+(C/N+P/I)*.3)}),g=(_,w)=>{let E=m.length/3,T=qn.triangulateShape(_,[w]);for(let R of[..._,...w])m.push(R.x,x,R.y);let A=[..._,...w];for(let[R,C,L]of T)(A[C].x-A[R].x)*(A[L].y-A[R].y)-(A[C].y-A[R].y)*(A[L].x-A[R].x)>0?d.push(E+R,E+L,E+C):d.push(E+R,E+C,E+L)},v=_=>[h(-_,-_),h(_,-_),h(_,_),h(-_,_)],M=qn.isClockWise(p)?p:p.slice().reverse();g(v(f),M),g(v(u),v(f).reverse());let y=new Me;y.setAttribute("position",new ne(m,3)),y.setAttribute("normal",new ne(m.map((_,w)=>w%3===1?1:0),3)),y.setIndex(d);let S=new Ke;S.userData.u=c,S.onBeforeCompile=_=>{Object.assign(_.uniforms,c),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
`+Qm(i)+UM).replace("#include <color_fragment>","diffuseColor.rgb = groundColor(vW.xz, length(vViewPosition));").replace("#include <normal_fragment_maps>","{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gd=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gd); }")},S.customProgramCacheKey=()=>"land"+i.poly.length+"_"+i.roads.length;let b=new me(y,S);return b.receiveShadow=!0,b.name="world-ground",b.renderOrder=2,{mesh:b,uniforms:c,dispose(){y.dispose(),S.dispose(),a.dispose(),l.dispose()}}}function eg({layout:i,tex:t,quality:e,shared:n,land:s}){let r=e==="high",o=r?12e4:3e4,a=r?104:88,l=on(99),c=new Float32Array(o*4);for(let p=0;p<c.length;p++)c[p]=l();let h=new On,f=[],u=[],m=[];for(let p=0;p<2;p++){let g=p?0:1,v=p?1:0,M=p*4;for(let[y,S]of[[-1,0],[1,0],[1,1],[-1,1]])f.push(y*g,S,y*v),u.push(y*.5+.5,S);m.push(M,M+1,M+2,M,M+2,M+3)}for(let[p,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.push(p*1.2,.72+p*.2+g*.14,g*1.2),u.push(p*.5+.5,g*.5+1.5);m.push(8,10,9,8,11,10),h.setAttribute("position",new ne(f,3)),h.setAttribute("normal",new ne(f.map((p,g)=>g%3===1?1:0),3)),h.setAttribute("uv",new ne(u,2)),h.setIndex(m),h.setAttribute("aO",new Tn(c,4)),h.instanceCount=o,n.uTuftC.value.z=a;let d=new Ke({map:t.tuft,alphaTest:.4,side:ye});d.onBeforeCompile=p=>{Object.assign(p.uniforms,s.uniforms),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
`+Qm(i)+`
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
      vec3 transformed=vec3(tp.x+(position.x*cc-position.z*ss)*sz+sw, position.y*ht-.08, tp.y+(position.x*ss+position.z*cc)*sz+sw*.6);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); diffuseColor=vec4(vC*(.12+tx.r*1.25), tx.a*(1.+max(0.,log2(max(length(dFdx(vMapUv*vec2(512.))),length(dFdy(vMapUv*vec2(512.)))))) *(vMapUv.x<.5&&vMapUv.y>.5?.13:.3)));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},d.customProgramCacheKey=()=>"tufts"+e+i.poly.length+"_"+i.roads.length;let x=new me(h,d);return x.frustumCulled=!1,x.receiveShadow=!0,x.name="world-tufts",{mesh:x,dispose(){h.dispose(),d.dispose()}}}var qs=i=>{let t=new Wt(i);return t.convertLinearToSRGB(),t};function ng({tex:i,quality:t,shared:e}){let n=new ke;n.name="world-sky";let s=new Wo(1,32,24,0,Math.PI*2,0,Math.PI*.56),r=new He({side:an,depthWrite:!1,toneMapped:!1,uniforms:{uH:{value:qs(ya)},uL:{value:qs("#7fa6ea")},uM:{value:qs("#4f92e6")},uZ:{value:qs(Gm)},uNoise:{value:i.noise},uTime:e.uTime,uSun:{value:$n}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*500.),1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }",fragmentShader:`varying vec3 vD; uniform vec3 uH,uL,uM,uZ,uSun; uniform sampler2D uNoise; uniform float uTime;
    void main(){ vec3 d=normalize(vD); float e=max(d.y,0.); vec3 c=mix(uH,uL,smoothstep(0.,.06,e)); c=mix(c,uM,smoothstep(.035,.2,e)); c=mix(c,uZ,smoothstep(.2,.95,e));
      vec2 q=d.xz/(e+.12); vec2 w=vec2(q.x*.8+q.y*.6,-q.x*.6+q.y*.8); float t=uTime*.0006;
      float s=texture2D(uNoise,w*vec2(.05,.21)+vec2(t,.13)).g*.55+texture2D(uNoise,w*vec2(.11,.62)+vec2(t*1.7,.4)).a*.3+texture2D(uNoise,w*vec2(.34,1.7)).g*.15, k=texture2D(uNoise,q*.045+.21+t*.5).a;
      float ci=smoothstep(.5,.78,s)*smoothstep(.45,.66,k)*smoothstep(.02,.1,e); c=mix(c,vec3(.86,.89,.97),ci*.42);
      c+=vec3(1.,.93,.8)*(pow(max(dot(d,uSun),0.),900.)*1.2+pow(max(dot(d,uSun),0.),24.)*.13);
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }`}),o=new me(s,r);o.frustumCulled=!1,o.renderOrder=5,n.add(o);let a=t==="high"?150:96,l=on(4242),c=new Float32Array(a*4),h=new Float32Array(a*4);for(let d=0;d<a;d++){let x=d/a,p=x<.42?.03+l()*.09:x<.86?.1+l()*.24:.4+l()*.75,g=p<.13,v=(g?.022+p*.16:.036+l()*.05)*(.7+l()*.7);c.set([l()*6.283,p,v,g?5+(l()*3|0):l()*5|0],d*4),h.set([.78+l()*.22,(g?.52:.8)+l()*.25,l()<.5?-1:1,l()],d*4)}let f=new On;f.setAttribute("position",new ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("aA",new Tn(c,4)),f.setAttribute("aB",new Tn(h,4)),f.instanceCount=a;let u=new He({transparent:!0,side:ye,depthWrite:!1,toneMapped:!1,uniforms:{uMap:{value:i.cloud},uTime:e.uTime,uTop:{value:qs("#f3edf6")},uBase:{value:qs("#a7a2cf")},uHaze:{value:qs("#d3b6cf")}},vertexShader:`attribute vec4 aA,aB; varying vec2 vU; varying vec4 vB; varying float vE; uniform float uTime; void main(){ float az=aA.x+uTime*.0011*(.7+.6*aB.w), el=aA.y; vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el)), r=vec3(-sin(az),0.,cos(az)), u=cross(d,r); if(u.y<0.)u=-u;
      vec3 p=d+(r*position.x*aB.z+u*position.y*.625*aB.y)*aA.z; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*(p*500.),1.); gl_Position=q; gl_Position.z=q.w*.999998; vec2 c=vec2(mod(aA.w,4.),floor(aA.w/4.)); vU=(c+position.xy*.5+.5)*vec2(.25,.5); vB=aB; vE=el; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTop,uBase,uHaze; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ vec4 t=texture2D(uMap,vU); vec3 c=mix(uBase,uTop,smoothstep(.12,.72,t.r)); float h=1.-smoothstep(.03,.17,vE); c=mix(c,uHaze,h*.55); gl_FragColor=vec4(c,t.a*vB.x*(1.-.25*h)); }"}),m=new me(f,u);return m.frustumCulled=!1,m.renderOrder=-5,n.add(m),{group:n,dispose(){s.dispose(),r.dispose(),f.dispose(),u.dispose()}}}var Ne=new H,Zn=new H,Ri=new H,Ce=new H,xh=new H,vh=[.75,.5],Dn=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.f=[],this.i=[]}get count(){return this.p.length/3}vert(t,e,n,s,r,o,a,l=vh[0],c=vh[1],h=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a.r,a.g,a.b),this.u.push(l,c),this.f.push(h),this.count-1}quad(t,e,n,s,r){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Zn.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]),Ce.crossVectors(Ne,Zn).normalize();let o=this.count;for(let a of[t,e,n,s])this.vert(...a,Ce.x,Ce.y,Ce.z,r);this.i.push(o,o+1,o+2,o,o+2,o+3)}tri(t,e,n,s){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Zn.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Ce.crossVectors(Ne,Zn).normalize();let r=this.count;for(let o of[t,e,n])this.vert(...o,Ce.x,Ce.y,Ce.z,s);this.i.push(r,r+1,r+2)}box(t,e,n,s,r,o,a,l=0,c=a){let h=Math.cos(l),f=Math.sin(l),u=(m,d,x)=>{let p=m*s/2,g=x*o/2;return[t+p*h+g*f,e+d*r,n-p*f+g*h]};this.quad(u(-1,0,1),u(1,0,1),u(1,1,1),u(-1,1,1),a),this.quad(u(1,0,-1),u(-1,0,-1),u(-1,1,-1),u(1,1,-1),a),this.quad(u(1,0,1),u(1,0,-1),u(1,1,-1),u(1,1,1),a),this.quad(u(-1,0,-1),u(-1,0,1),u(-1,1,1),u(-1,1,-1),a),this.quad(u(-1,1,1),u(1,1,1),u(1,1,-1),u(-1,1,-1),c)}house(t,e,n,s,r,o,a,l,c,h=0){let f=Math.cos(h),u=Math.sin(h),m=.5,d=(v,M,y)=>[t+v*f+y*u,e+M,n-v*u+y*f],x=s/2,p=o/2;this.quad(d(-x,0,p),d(x,0,p),d(x,r,p),d(-x,r,p),l),this.quad(d(x,0,-p),d(-x,0,-p),d(-x,r,-p),d(x,r,-p),l),this.quad(d(x,0,p),d(x,0,-p),d(x,r,-p),d(x,r,p),l),this.quad(d(-x,0,-p),d(-x,0,p),d(-x,r,p),d(-x,r,-p),l),this.tri(d(x,r,p),d(x,r,-p),d(x,r+a,0),l),this.tri(d(-x,r,-p),d(-x,r,p),d(-x,r+a,0),l);let g=a/p*m;this.quad(d(-x-m,r-g,p+m),d(x+m,r-g,p+m),d(x+m,r+a+.05,0),d(-x-m,r+a+.05,0),c),this.quad(d(x+m,r-g,-p-m),d(-x-m,r-g,-p-m),d(-x-m,r+a+.05,0),d(x+m,r+a+.05,0),c)}lathe(t,e,n,s,r=16,o=!0){for(let a=0;a<s.length-1;a++){let[l,c]=s[a],[h,f]=s[a+1],u=s[a][2],m=l-h,d=f-c,x=Math.hypot(m,d)||1,p=m/x,g=d/x,v=this.count;for(let M=0;M<=r;M++){let y=M/r*Math.PI*2,S=Math.cos(y),b=Math.sin(y);this.vert(t+S*l,e+c,n+b*l,S*g,p,b*g,u),this.vert(t+S*h,e+f,n+b*h,S*g,p,b*g,u)}for(let M=0;M<r;M++){let y=v+M*2;this.i.push(y,y+1,y+3,y,y+3,y+2)}}if(o){let[a,l,c]=s[s.length-1];if(a>.01){let h=this.vert(t,e+l,n,0,1,0,c??s[s.length-2][2]);for(let f=0;f<=r;f++){let u=f/r*Math.PI*2;this.vert(t+Math.cos(u)*a,e+l,n+Math.sin(u)*a,0,1,0,c??s[s.length-2][2])}for(let f=0;f<r;f++)this.i.push(h,h+2+f,h+1+f)}}}tube(t,e,n,s,r,o=5){Ri.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),xh.set(Math.abs(Ri.y)>.9?1:0,Math.abs(Ri.y)>.9?0:1,0),Ne.crossVectors(xh,Ri).normalize(),Zn.crossVectors(Ri,Ne);let a=this.count;for(let l=0;l<=o;l++){let c=l/o*Math.PI*2,h=Math.cos(c),f=Math.sin(c);Ce.set(Ne.x*h+Zn.x*f,Ne.y*h+Zn.y*f,Ne.z*h+Zn.z*f),this.vert(t[0]+Ce.x*n,t[1]+Ce.y*n,t[2]+Ce.z*n,Ce.x,Ce.y,Ce.z,r),this.vert(e[0]+Ce.x*s,e[1]+Ce.y*s,e[2]+Ce.z*s,Ce.x,Ce.y,Ce.z,r)}for(let l=0;l<o;l++){let c=a+l*2;this.i.push(c,c+2,c+1,c+1,c+2,c+3)}}blob(t,e,n,s,r,o,a,l,c=1,h=.12,f=Math.random,u=0){let m=new Fs(1,c),d=m.attributes.position,x=new Map,p=new Wt;for(let g=0;g<d.count;g++){Ne.fromBufferAttribute(d,g);let v=`${Ne.x.toFixed(3)},${Ne.y.toFixed(3)},${Ne.z.toFixed(3)}`,M=x.get(v);if(M===void 0){let y=1+(f()-.5)*2*h;Ce.set(Ne.x/s,Ne.y/r,Ne.z/o).normalize(),p.copy(a).lerp(l,Math.max(0,Math.min(1,Ce.y*.5+.5))),M=this.vert(t+Ne.x*s*y,e+Ne.y*r*y,n+Ne.z*o*y,Ce.x,Ce.y,Ce.z,p,vh[0],vh[1],u),x.set(v,M)}this.i.push(M)}m.dispose()}card(t,e,n,s,r,o,a,l,c,h,f,u,m,d,x){Ri.set(s,r,o).normalize(),xh.set(Math.abs(Ri.y)>.9?1:0,Math.abs(Ri.y)>.9?0:1,0),Ne.crossVectors(xh,Ri).normalize(),Zn.crossVectors(Ri,Ne);let p=Math.cos(l)*a,g=Math.sin(l)*a,v=this.count;for(let[M,y,S,b]of[[-1,-1,f,u],[1,-1,m,u],[1,1,m,d],[-1,1,f,d]]){let _=M*p-y*g,w=M*g+y*p;this.vert(t+Ne.x*_+Zn.x*w,e+Ne.y*_+Zn.y*w,n+Ne.z*_+Zn.z*w,c[0],c[1],c[2],h,S,b,x)}this.i.push(v,v+1,v+2,v,v+2,v+3)}build(){let t=new Me;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new ne(this.n,3)),t.setAttribute("color",new ne(this.c,3)),t.setAttribute("uv",new ne(this.u,2)),t.setAttribute("aFlag",new ne(this.f,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}};var Zr=Qt("#7a5c4c",1.1),of=Qt("#4b382f"),sg=[.004,.004,.496,.996];function _h(i,t,e,n,s,r,o,a=1,l=.72,c=0){let h=e.reduce((m,d)=>m+d[3]*d[4],0),f=new Wt,u=new H;for(let[m,d,x,p,g]of e){i.blob(m,d,x,p*l,g*l,p*l,r,o,c,.1,t,a);let v=Math.max(3,Math.round(n*p*g/h));for(let M=0;M<v;M++){let y=(M+.5)/v*2-1,S=M*2.39996+t()*.6,b=Math.sqrt(1-y*y),_=b*Math.cos(S),w=b*Math.sin(S),E=y,T=s*(.75+t()*.5);u.set(_/p,E/g,w/p).normalize();let A=Math.max(0,Math.min(1,E*.55+.5+(t()-.5)*.3));f.copy(r).lerp(o,A).multiplyScalar(1.45),u.y+=.35,u.normalize(),i.card(m+_*p*.84,d+E*g*.84,x+w*p*.84,_+(t()-.5)*1.1,E+(t()-.5)*1.1+.25,w+(t()-.5)*1.1,T,t()*6.28,[u.x,u.y,u.z],f,...sg,a)}}}var af=(i,t,e=.1)=>{let n=Qt("#1e2a18",.55);for(let s=0;s<2;s++)i.card(s*.8,e+s*.01,s*.5,0,1,0,t,s*1.1,[0,1,0],n,...sg,2)};function rf(i,t){let e=on(i),n=new Dn,s=Qt("#26381a"),r=Qt("#6d8238");if(t==="far")return n.tube([0,-.2,0],[.2,5,0],.34,.2,of,3),_h(n,e,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],20,2.3,s,r,1,.8),af(n,6.2,.22),n.build();let o=[],a=6,l=[.25,2.7,.1];n.tube([0,-.2,0],l,.42,.3,Zr,6);for(let c=0;c<a;c++){let h=c/a*6.283+e()*.7,f=c===0?.6:2.5+e()*1.5,u=Math.cos(h)*f,m=Math.sin(h)*f,d=5.7+e()*1.1+(c===0?.9:0);o.push([u,d,m,2.1+e()*.8,1.05+e()*.4]),n.tube(l,[u*.8,d-.5,m*.8],.2,.07,of,4)}return _h(n,e,o,130,1.25,s,r),af(n,5.6),n.build()}function ig(i,t){let e=on(i),n=new Dn,s=Qt("#1f431c"),r=Qt("#568a3a"),o=[],a=t?7:3;for(let l=0;l<a;l++){let c=l/a*6.283,h=l?.75+e()*.35:0;o.push([Math.cos(c)*h,.42+e()*.3+(l?0:.22),Math.sin(c)*h*.8,.72+e()*.28,.55+e()*.25])}return _h(n,e,o,t?360:22,t?.19:.6,s,r,1,.86,t?1:0),t||af(n,1.7,.08),n.build()}function kM(){let i=on(8),t=new Dn,e=Qt("#2c481d"),n=Qt("#7d9c40"),s=[];t.lathe(0,-.2,0,[[1.35,0,Zr],[.85,.7,Zr],[.68,2,Zr],[.74,3.3,Zr]],10,!1);let r=[[-2.6,6.2,.8],[2.7,6.4,1.2],[.6,6.6,-2.8],[-.6,6,2.9],[.3,9,.2],[-3.2,7.6,-2],[3,8,-1.9]];for(let[o,a,l]of r){let c=[o*.45,3.1+(a-3.1)*.5,l*.45];t.tube([o*.06,2.7,l*.06],c,.5,.3,Zr,6),t.tube(c,[o,a,l],.3,.12,of,5)}for(let o=0;o<15;o++){let a=o*2.4,l=o/15,c=o<9?3.6+i()*1.3:1.9+i()*1.2,h=o<9?6.3+i()*1.7:9+i()*1.7;s.push([Math.cos(a)*c,h,Math.sin(a)*c,2+i()*.7,1.45+i()*.5])}return s.push([0,11,0,2.3,1.6],[0,8,0,3,2.2]),_h(t,i,s,1050,.72,e,n,1,.74,1),t.build()}function rg({layout:i,tex:t,quality:e,shared:n}){let s=new ke;s.name="world-flora";let r=e==="high",o=[],a=R=>{let C=new Ke({map:t.leaf,vertexColors:!0,alphaTest:.42,side:ye});return o.push(C),C.onBeforeCompile=L=>{L.uniforms.uTime=n.uTime,L.uniforms.uCam=n.uCam,L.uniforms.uFoc=n.uFoc,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
attribute float aFlag; uniform float uTime; varying vec3 vWP; varying float vSh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { vec3 o=instanceMatrix[3].xyz; if(aFlag>.5&&aFlag<1.5){ float ph=o.x*.13+o.z*.17; float s=sin(uTime*1.1+ph+position.y*.4)*.6+sin(uTime*2.3+position.x*1.7+position.z*1.3+ph)*.4; transformed.xz+=s*.018*max(position.y,.3); } }`).replace("#include <project_vertex>",`mat4 iM=instanceMatrix; vec4 wp=modelMatrix*iM*vec4(transformed,1.); if(aFlag>1.5) wp.xz+=vec2(-1.35,1.7)*length(iM[1].xyz)*step(3.,length(position.xz)); vWP=wp.xyz; vSh=aFlag;
        vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying float vSh; uniform vec3 uCam,uFoc;`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); vec2 tq=vMapUv*vec2(512.,256.); tx.a*=1.+max(0.,.5*log2(max(dot(dFdx(tq),dFdx(tq)),dot(dFdy(tq),dFdy(tq)))))*.28; diffuseColor.rgb*=vMapUv.x>.5?vec3(1.):vec3(.3+1.15*tx.r); diffuseColor.a=tx.a;
        ${R?"{ vec3 ax=uFoc+vec3(0.,1.5,0.)-uCam; float tt=dot(vWP-uCam,ax)/dot(ax,ax); float dd=length(vWP-uCam-ax*clamp(tt,0.,1.)); float k=(1.-smoothstep(4.,8.5,dd))*smoothstep(1.02,.93,tt)*step(3.2,vWP.y); float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(k*.86>ig) discard; }":""}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},C.customProgramCacheKey=()=>"leaf"+R,C},l=a(!1),c=new Kt,h=new Ye,f=new H,u=new H,m=new H(0,1,0),d=new Wt,x=(R,C,L=l,P=!1,N=!1)=>{if(o.push(R),!C.length)return;let I=N?[[],[],[],[],[],[]]:[C];if(N)for(let D of C)I[Math.floor((Math.atan2(D[2],D[0])/6.2832+.5)*5.999)].push(D);for(let D of I){if(!D.length)continue;let U=new mn(R,L,D.length);D.forEach(([z,G,W,q,O,$,J,Q,j,dt],xt)=>{c.compose(f.set(z,G,W),h.setFromAxisAngle(m,J),u.set(q,O,$)),U.setMatrixAt(xt,c),U.setColorAt(xt,d.setRGB(Q,j,dt))}),U.castShadow=P,U.receiveShadow=P,U.computeBoundingSphere(),U.frustumCulled=!P,s.add(U),o.push(U)}},p=on(i.def.id.length*977+3),g=[[],[]],v=[],M=[],y=()=>{let R=p();return R<.12?[1.7,.8,.66]:R<.3?[1.35,.98,.8]:R<.6?[.72,.9,.72]:[1,1,1]},S=(R,C,L=1)=>{let P=i.dist(R,C);if(P<75||i.roadDist(R,C)<5||Math.max(Math.abs(R),Math.abs(C))>1500)return;L*=.85+p()*.5;let N=y(),I=.8+p()*.4,D=[R,-.06,C,L*(.9+p()*.25),L*(.9+p()*.3),L,p()*6.28,N[0]*I,N[1]*I,N[2]*I];(P<240?g[p()*2|0]:v).push(D)},b=(R,C,L)=>{if(i.dist(R,C)<9||i.roadDist(R,C)<2.4)return;let N=.75+p()*.5;M.push([R,-.1,C,L*(1.2+p()*.5),L*(.8+p()*.4),L,p()*6.28,N*(p()<.15?1.35:1),N,N])};for(let R of i.leaves){let C=R.poly,L=0,P=0;for(let I of C)L+=I[0]/C.length,P+=I[1]/C.length;let N=i.dist(L,P);if(R.type===Yr.wood){let I=C.map(z=>z[0]),D=C.map(z=>z[1]),U=N<400?8.5:14;for(let z=Math.min(...I);z<Math.max(...I);z+=U)for(let G=Math.min(...D);G<Math.max(...D);G+=U){let W=z+(p()-.5)*U,q=G+(p()-.5)*U;i.find(W,q)===R&&p()<.85&&S(W,q,1.05)}}if(R.type===Yr.soil||R.type===Yr.grass||R.type===Yr.wheat)for(let I=0,D=p()*3|0;I<D;I++){let U=p()*C.length|0,z=.25+p()*.5;S(L+(C[U][0]-L)*z,P+(C[U][1]-P)*z,1.15)}for(let I=0;I<C.length;I++){let D=C[I],U=C[(I+1)%C.length],z=U[0]-D[0],G=U[1]-D[1],W=Math.hypot(z,G);if(W<24||Math.hypot((D[0]+U[0])/2,(D[1]+U[1])/2)>1480)continue;let q=i.dist((D[0]+U[0])/2,(D[1]+U[1])/2),O=p();if(O<.3&&q<620)for(let $=0;$<W;$+=2.6+p()*1.4)p()<.12&&($+=5+p()*14),b(D[0]+z*$/W+(p()-.5),D[1]+G*$/W+(p()-.5),.8+p()*.7);else if(O<.72){let $=1+(p()*2.4|0),J=q>600?12:8;for(let Q=0;Q<$;Q++)for(let j=0;j<W;j+=J*(.7+p()*.7)){let dt=(Q-($-1)/2)*8+(p()-.5)*4;S(D[0]+z*j/W-G/W*dt,D[1]+G*j/W+z/W*dt)}}else if(O<.86)for(let $=p()*40;$<W;$+=25+p()*50)S(D[0]+z*$/W,D[1]+G*$/W,1.1)}}for(let R=0;R<(r?900:420);R++){let C=R*2.39996,L=620+640*Math.sqrt(R*.618%1),P=L+90*Math.sin(C*3),N=Math.round(C*14)/14;S(Math.cos(N+(p()-.5)*.06)*P,Math.sin(N+(p()-.5)*.06)*P,1.25)}if(i.def.scenery.neighbours.north==="village")for(let R=0;R<230;R++){let C=i.x0-3+p()*180,L=i.z0-76-p()**1.5*130;!n.blocked(C,L,7)&&(p()<.62||L>i.z0-105)&&S(C,L)}let _=(R,C)=>{for(;R.length>C;)R[p()*R.length|0]=R[R.length-1],R.pop()};g.forEach(R=>_(R,r?300:130)),_(v,r?2600:1100),_(M,r?1500:700),x(rf(1,"near"),g[0]),x(rf(2,"near"),g[1]),x(rf(3,"far"),v,l,!1,!0),x(ig(4,!1),M);let w=[],E=i.def.start,T=(R,C=1)=>{let L=i.z1+6.6+(p()-.5)*.5;for(let P=0;P<2;P++)w.push([R+(P-.5)*2.1*C,-.05,L+(p()-.5)*.8,1.45*C,(1.05+p()*.25)*C,1.15*C,p()*6.28,.95+p()*.1,1,.9])};T(E.x-1.2),T(E.x+4.6,1.05),T(E.x+7.6,1);for(let R=E.x+17;R<i.x1-4;R+=9+p()*22)T(R,.75+p()*.4),p()<.5&&T(R+3.4,.8+p()*.3);x(ig(6,!0),w,l,!0);let A=i.def.obstacles.filter(R=>R.type==="oak");if(A.length){let R=kM();x(R,A.map(C=>[C.x,0,C.z,1,1,1,.6,1,1,1]),a(!0),!0)}return{group:s,counts:{near:g[0].length+g[1].length,far:v.length,hedge:M.length},dispose(){o.forEach(R=>R.dispose())}}}var Kr=36,$s=13.5,zM=1.42;function OM(){let i=new Dn,t=Qt("#e4e8f4"),e=["#1c5a2c","#2f7446","#55936a","#86b295","#b4cbc4"].map(x=>Qt(x,2.2)),n=Qt("#b7b2b0");i.lathe(0,-.1,0,[[2.35,0,n],[2.3,.3,n],[1.9,.42,n],[1.5,.44,n]],28,!1);let s=x=>1.5+(.8-1.5)*Math.pow(x/Kr,.85),r=[],o=.3;for(let x of e)r.push([s(o),o,x]),o+=.8;for(let x of[o,12,20,28,Kr-1.2])r.push([s(x),x,t]);i.lathe(0,0,0,r,28);let a=Qt("#dbdfee");for(let x of[13,25])i.lathe(0,x,0,[[s(x)+.03,0,a],[s(x)+.03,.16,a]],28,!1);let l=Qt("#7d8794",1.6);i.box(-1.44,.55,0,.16,2.1,.95,l),i.box(-1.75,-.1,0,.9,.62,1.3,n),i.box(-2.3,-.1,0,.5,.32,1.3,n);let c=Qt("#eceefc"),h=Qt("#c3c9ea"),f=[[.01,-2.74],[.4,-2.7],[.8,-2.5],[1,-1.7],[1.08,0],[1,1.4],[.84,1.9]],u=14,m=i.count,d=new H;f.forEach(([x,p])=>{for(let g=0;g<=u;g++){let v=g/u*6.28318,M=Math.cos(v),y=Math.sin(v),S=1/Math.pow(Math.abs(M)**4+Math.abs(y)**4,.25);d.set(Math.sign(M)*Math.abs(M)**2,Math.sign(y)*Math.abs(y)**2,0).normalize(),i.vert(M*x*S,Kr+y*x*S,p,d.x,d.y,d.z,y<-.2?h:c)}});for(let x=0;x<f.length-1;x++)for(let p=0;p<u;p++){let g=m+x*(u+1)+p;i.i.push(g,g+1,g+u+2,g,g+u+2,g+u+1)}return i.box(0,Kr+1,-1.6,.8,.5,1,h),i.build()}function BM(){let i=new Dn,t=Qt("#eef0fc"),e=Qt("#e0202c",1.15),n=Qt("#dfe3f6"),s=new H,r=[[.9,-.6],[.95,.1],[.74,.65],[.35,1.05],[.02,1.18]],o=14,a=i.count;r.forEach(([f,u])=>{for(let m=0;m<=o;m++){let d=m/o*6.28318;s.set(Math.cos(d)*.9,Math.sin(d)*.9,u>0?u*.7:0).normalize(),i.vert(Math.cos(d)*f,Math.sin(d)*f,u,s.x,s.y,s.z,n)}});for(let f=0;f<r.length-1;f++)for(let u=0;u<o;u++){let m=a+f*(o+1)+u;i.i.push(m,m+1,m+o+2,m,m+o+2,m+o+1)}let l=[.5,1.5,2.6,4,6,8.3,8.3,10.1,10.1,11.7,11.7,$s-.35,$s],c=f=>f<1.6?.7:f<3.2?.7+(f-1.6)/1.6*.65:f>$s-.2?.14:1.35-(f-3.2)/($s-3.2)*.85,h=f=>f===6||f>=10?e:t;for(let f=0;f<3;f++){let u=f*2.0943951,m=Math.cos(u),d=Math.sin(u);for(let x=0;x<l.length-1;x++){if(l[x]===l[x+1])continue;let p=h(x),g=y=>{let S=c(y),b=y<1.6?.6:.42*(1-y/$s)+.1,_=.5*(1-y/$s)**1.5+.06,w=Math.cos(_),E=Math.sin(_);return[[-.32*S,0],[0,b*.5],[.68*S,0],[0,-b*.5]].map(([T,A])=>{let R=T*w-A*E,C=T*E+A*w;return[R*m-y*d,R*d+y*m,C]})},v=g(l[x]),M=g(l[x+1]);for(let y=0;y<4;y++){let S=(y+1)%4;i.quad(v[S],v[y],M[y],M[S],p)}}}return i.build()}function HM(){let i=new Dn,t=Qt("#b3bccb",1.1),e=Qt("#8f99ab"),n=Qt("#5c7d76"),s=Qt("#b1aca8"),r=38,o=l=>l<26?1.45-(1.45-.62)*l/26:.62-.3*(l-26)/12;for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){i.box(l*1.45,-.1,c*1.45,.55,.5,.55,s);let h=[0,26,r];for(let f=0;f<2;f++)i.tube([l*o(h[f]),h[f],c*o(h[f])],[l*o(h[f+1]),h[f+1],c*o(h[f+1])],.1,.085,t,4)}let a=.4;for(;a<r-1;){let l=Math.max(1.3,o(a)*1.9),c=Math.min(r,a+l),h=o(a),f=o(c),u=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let d=u[m],x=u[(m+1)%4];i.tube([d[0]*h,a,d[1]*h],[x[0]*f,c,x[1]*f],.05,.05,e,3),i.tube([x[0]*h,a,x[1]*h],[d[0]*f,c,d[1]*f],.05,.05,e,3),i.tube([d[0]*f,c,d[1]*f],[x[0]*f,c,x[1]*f],.05,.05,e,3)}a=c}for(let[l,c]of[[28,4.6],[32,5.8],[35.8,3.8]])for(let h of[-1,1]){let f=o(l);for(let u of[-1,1])i.tube([h*f,l,u*f],[h*c,l+.15,0],.07,.05,t,3),i.tube([h*f,l+1.5,u*f],[h*c,l+.2,0],.06,.05,t,3);for(let u=1;u<4;u++){let m=h*(f+(c-f)*u/4);i.tube([m,l+.05,f*(1-u/4)],[m,l+1.4*(1-u/4)+.1,0],.04,.04,e,3)}i.tube([h*c,l+.1,0],[h*c,l-1.5,0],.1,.13,n,5)}return i.build()}var VM=[[28,4.6],[32,5.8],[35.8,3.8]];function lf(i,t,e,n,s,r){let o=Math.cos(n),a=Math.sin(n),l=[],c=(S,b)=>[t+S*o+b*a,e-S*a+b*o],h=["#e9e2dc","#d9cfc6","#efe6d2","#c9b9ae","#b8765a"].map(S=>Qt(S)),f=["#a5523a","#8d4a3b","#6b6f86","#56607e","#b56a4a"].map(S=>Qt(S)),u=Qt("#6f89b4",1.3),m=Qt("#56698f",1.5),d=Qt("#c9d2e4"),x=Qt("#e6e9f2"),p=Qt("#33415a"),g=(S,b,_)=>{let w=c(S,b);return l.push([w[0],w[1],_]),w};for(let S=0;S<(r?13:8);S++){let b=S%2,_=-70+S*11.5+s()*4,w=24-b*26-s()*8,E=g(_,w,8),T=n+(s()<.3?Math.PI/2:0)+(s()-.5)*.2,A=9+s()*4,R=3.4+(s()<.4?2.6:0);i.house(E[0],0,E[1],A,R,7+s()*2,2.8+s(),h[s()*5|0],f[s()*5|0],T);let C=c(_+2,w);i.box(C[0],R+1.6,C[1],.8,2.3,.8,f[1],T);for(let L=-1;L<2;L+=2){let P=c(_+L*A*.22,w+4.2);i.box(P[0],1.1,P[1],1.4,1.3,.3,p,n)}}for(let[S,b,_,w,E]of[[40,-34,46,17,6],[-44,-48,34,15,5.5],[96,-14,30,13,5]]){let T=g(S,b,_*.55);i.house(T[0],0,T[1],_,E,w,3,Qt("#a9b4c9"),u,n+.05)}for(let S=0;S<8;S++){let b=g(74+S%4*7.6,-52-(S>>2)*8,5);i.lathe(b[0],0,b[1],[[3.6,0,d],[3.6,13,x],[.5,15.6,x]],14)}let v=g(62,-58,9);i.box(v[0],0,v[1],13,21,10,m,n,u),v=c(62,-58),i.box(v[0],21,v[1],6,9,6,m,n,u),v=g(118,-66,8),i.box(v[0],0,v[1],20,11,12,u,n,Qt("#8396bd"));for(let[S,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let _=c(118+S*5,-66+b*4),w=c(118+S*2.4,-66+b*2.4);i.tube([_[0],11,_[1]],[w[0],36,w[1]],.4,.35,m,4)}for(let S=14;S<36;S+=5){let b=c(118,-66),_=9.5-(S-11)*.19;i.box(b[0],S,b[1],_,.5,_*.85,m,n)}v=c(118,-66),i.box(v[0],36,v[1],7,2.6,6,m,n);let M=c(66,-58),y=c(88,-52);if(i.tube([M[0],27,M[1]],[y[0],17,y[1]],.7,.7,u,4),v=c(62,-58),i.tube([v[0],30,v[1]],[v[0],44,v[1]],.18,.06,m,4),r)for(let S=0;S<14;S++){let b=c(-30+S%7*4.2,-10-(S>6?9:0));i.box(b[0],.1,b[1],1.9,1.3,4.2,Qt(["#e8ecf5","#b03038","#3b4a66","#d8d2c8"][S&3]),n)}return l}function og(i){return i.def.scenery.neighbours.north==="village"?{x:i.x0+78,z:i.z0-128,rot:.06,full:!0}:{x:i.x1+250,z:i.z0-380,rot:-.4,full:!1}}function ag({layout:i,quality:t,shared:e}){let n=new ke;n.name="world-structures";let s=[],r=t==="high",o=on(51),a=new Kt,l=new Kt,c=new Kt,h=new Ke({vertexColors:!0});s.push(h);let f=new Ke({vertexColors:!0,emissive:new Wt("#8ea6e6"),emissiveIntensity:.24});s.push(f),f.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vColor.rgb;")};let u=i.def.obstacles.filter(q=>q.type==="turbine").map(q=>({x:q.x,z:q.z,s:1})),m=u.length;for(let[q,O]of[[-230,-760],[-90,-900],[60,-840],[210,-980],[420,-700],[820,260],[900,60],[-820,420],[-950,180],[120,980],[-140,1060]])i.roadDist(q,O)>6&&u.push({x:q,z:O,s:1.05});u.forEach((q,O)=>{q.yaw=zM+Math.sin(O*2.7)*.09,q.ph=(O*1.37+.4)%2.0944,q.w=.8+.16*Math.sin(O*4.1)});let d=OM(),x=BM();s.push(d,x);let p=new mn(d,f,u.length),g=new mn(x,f,u.length);s.push(p,g),u.forEach((q,O)=>{a.makeRotationY(q.yaw).scale(new H(q.s,q.s,q.s)).setPosition(q.x,0,q.z),p.setMatrixAt(O,a),q.base=a.clone().multiply(l.makeTranslation(0,Kr,2.6)).multiply(c.makeRotationX(-.07))});let v=q=>{for(let O=0;O<u.length;O++){let $=u[O];a.makeRotationZ($.ph-q*$.w),l.multiplyMatrices($.base,a),l.toArray(g.instanceMatrix.array,O*16)}g.instanceMatrix.needsUpdate=!0};g.instanceMatrix.setUsage(ai),v(0);for(let q of[p,g])q.castShadow=!0,q.receiveShadow=!1,q.frustumCulled=!1,n.add(q);let M=new He({transparent:!0,side:ye,depthFunc:_r,uniforms:{uSun:{value:$n},uBoxC:e.uBoxC,uBoxR:e.uBoxR,uBoxU:e.uBoxU,uBoxH:e.uBoxH},vertexShader:"uniform vec3 uSun; varying vec3 vP; varying float vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.xyz-=uSun*(w.y-.15)/uSun.y; vP=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; vec4 q=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.z,1.); gl_Position.z=q.z/max(q.w,.01)*gl_Position.w; }",fragmentShader:"uniform vec3 uBoxC,uBoxR,uBoxU; uniform float uBoxH; varying vec3 vP; varying float vD; void main(){ vec3 d=vP-uBoxC; if(abs(dot(d,uBoxR))<uBoxH&&abs(dot(d,uBoxU))<uBoxH) discard; float a=.6*(1.-smoothstep(260.,520.,vD)); if(a<.01) discard; gl_FragColor=vec4(.10,.065,.06,a); }"});s.push(M);for(let q of[p,g]){let O=q.geometry,$=new mn(O,M,0);$.instanceMatrix=q.instanceMatrix,$.count=m,$.frustumCulled=!1,$.renderOrder=-8,m&&n.add($)}let y=i.def.obstacles.filter(q=>q.type==="pylon");if(y.length){let q=y[0],O=y[1]??{x:q.x+100,z:q.z},$=O.x-q.x,J=O.z-q.z,Q=Math.hypot($,J),j=$/Q,dt=J/Q,xt=[[q.x-j*420,q.z-dt*420],[q.x-j*285,q.z-dt*285],[q.x-j*145,q.z-dt*145],[q.x,q.z],[O.x,O.z],[O.x+j*150,O.z+dt*150],[O.x+j*300,O.z+dt*300],[O.x+j*450,O.z+dt*450]],st=HM();s.push(st);let rt=Math.atan2(-dt,j)+Math.PI/2,_t=new mn(st,h,xt.length);s.push(_t),xt.forEach(([bt,ft],Lt)=>_t.setMatrixAt(Lt,a.makeRotationY(rt).setPosition(bt,0,ft))),_t.castShadow=!0,_t.frustumCulled=!1,n.add(_t);let vt=[],It=Math.cos(rt),Ct=-Math.sin(rt);for(let bt=0;bt<xt.length-1;bt++)for(let[ft,Lt]of VM)for(let Tt of[-1,1]){let V=xt[bt],qt=xt[bt+1],Bt=Math.hypot(qt[0]-V[0],qt[1]-V[1]),Ft=Math.min(4.5,Bt*Bt/5200),mt=14;for(let $t=0;$t<mt;$t++)for(let Rt of[$t/mt,($t+1)/mt])vt.push(V[0]+(qt[0]-V[0])*Rt+It*Lt*Tt,ft-1.5-Ft*4*Rt*(1-Rt),V[1]+(qt[1]-V[1])*Rt+Ct*Lt*Tt)}let wt=new Me;wt.setAttribute("position",new ne(vt,3));let Et=new Tr({color:"#2f3440",transparent:!0,opacity:.75,toneMapped:!1});s.push(wt,Et);let at=new Ro(wt,Et);at.frustumCulled=!1,n.add(at)}let S=new Dn,b=e.village,_=lf(S,b.x,b.z,b.rot,o,b.full);e.foot.push(..._),b.full?lf(S,640,520,2.2,o,!1):lf(S,-560,420,1.1,o,!1);for(let[q,O]of[[-470,-330],[430,-260],[390,330],[-420,260]]){if(i.roadDist(q,O)<16)continue;let $=o()*3;S.house(q,0,O,12,4.5,8,3,Qt("#ece3d8"),Qt("#a5523a"),$),S.house(q+20,0,O+9,26,5.5,13,3.4,Qt("#a8715a"),Qt("#6b6f86"),$);for(let J=0;J<2;J++)S.lathe(q-14-J*6,0,O+6,[[2.6,0,Qt("#c9d2e4")],[2.6,11,Qt("#e6e9f2")],[.3,13,Qt("#e6e9f2")]],12)}let w=S.build();s.push(w);let E=new me(w,h);E.name="world-village",n.add(E);let T=260,A=13,R=[],C=[],L=[],P=Qt("#7d564b"),N=Qt("#b28672"),I=Qt("#6d6a42"),D=new Wt,U=e.fbm;for(let q=0;q<=A;q++)for(let O=0;O<=T;O++){let $=q/A,J=O/T*6.28318,Q=1560+1750*$,j=O/T,dt=Math.cos(J)*Q,xt=Math.sin(J)*Q,st=Math.max(0,U(j*2,.17)-.5)*2.6,rt=Math.max(0,U(j*5,$*.7+.2)-.42),_t=Math.sin(Math.min(1,$*1.25)*Math.PI*.5),vt=Math.exp(-((($-.28)/.16)**2)),It=-3+_t*20+vt*(st*165+rt*130)+_t*rt*120*(.5+st);R.push(dt,It,xt);let Ct=U(j*9+.3,$*3);D.copy(P).lerp(N,Math.min(1,Math.max(0,(Ct-.3)*2.2))),It<16?D.lerp(I,.75):Ct>.62&&D.lerp(I,.5),C.push(D.r,D.g,D.b)}for(let q=0;q<A;q++)for(let O=0;O<T;O++){let $=q*(T+1)+O,J=$+T+1;L.push($,$+1,J,$+1,J+1,J)}let z=new Me;z.setAttribute("position",new ne(R,3)),z.setAttribute("color",new ne(C,3)),z.setIndex(L),z.computeVertexNormals();let G=new Ke({vertexColors:!0,side:ye});s.push(z,G),G.onBeforeCompile=q=>{q.uniforms.uNoise={value:e.noise},q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uNoise;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 hn=texture2D(uNoise,vW.xz*.0045+vW.y*.006); diffuseColor.rgb*=.62+.76*hn.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022),smoothstep(.62,.74,hn.r)*.75);`)};let W=new me(z,G);return W.frustumCulled=!1,W.name="world-hills",W.renderOrder=1,n.add(W),{group:n,spin:v,turbines:u,dispose(){s.forEach(q=>q.dispose())}}}function lg({layout:i,shared:t}){let e=new ke;e.name="world-life";let n=9,s=new On;s.setAttribute("position",new ne([0,0,-.35,0,0,.3,-.62,.1,-.05,-1.25,0,.16,0,0,-.35,0,0,.3,.62,.1,-.05,1.25,0,.16],3)),s.setIndex([0,1,2,1,3,2,4,6,5,5,6,7]),s.setAttribute("aS",new Tn(new Float32Array(Array.from({length:n*4},(b,_)=>(_*.6180339+.13)%1)),4)),s.instanceCount=n;let r=new He({side:ye,toneMapped:!1,uniforms:{uTime:t.uTime,uC:{value:new H(i.x1*.3,0,(i.z0+i.z1)/2)}},vertexShader:"attribute vec4 aS; uniform float uTime; uniform vec3 uC; varying float vS; void main(){ float t=uTime*(.09+.02*aS.y)+aS.x*1.7+floor(aS.z*2.)*3.1, R=70.+45.*aS.y; vec2 c=vec2(cos(t),sin(t*1.0)); vec3 o=uC+vec3(c.x*R,25.+9.*aS.w+2.*sin(uTime*.5+aS.x*9.),c.y*R*1.2); vec2 f=normalize(vec2(-c.y,c.x*1.2)); float gl=smoothstep(-.2,.5,sin(uTime*.7+aS.z*20.)); float fl=sin(uTime*9.+aS.x*30.)*.6*gl+.12; vec3 p=position; p.y+=abs(p.x)*fl; p.x*=1.-.2*abs(fl); vec3 w=o+vec3(f.y*p.x+f.x*-p.z,p.y,-f.x*p.x-f.y*p.z); vS=p.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float vS; void main(){ gl_FragColor=vec4(mix(vec3(.2,.2,.27),vec3(.9,.9,.96),smoothstep(-.05,.35,vS)),1.); }"}),o=new me(s,r);o.frustumCulled=!1,e.add(o);let a=new Dn,l=Qt("#1a1a1f"),c=Qt("#2f6fe0"),h=Qt("#c8362c"),f=Qt("#eef0f6");a.box(0,.9,-1.2,1.2,1.1,2.4,c),a.box(0,.9,.7,1.5,2,1.5,l),a.box(0,2.9,.7,1.7,.2,1.7,f);for(let b of[-1,1])a.box(b,0,.8,.55,1.8,1.8,l),a.box(b*.9,0,-1.8,.4,1.1,1.1,l);a.box(0,.9,5.2,2.3,1.7,5.4,h),a.box(0,0,6.2,2.1,.9,1,l);let u=a.build(),m=new Dn;m.box(0,.35,0,1.8,.75,4.3,f),m.box(0,1.1,.2,1.6,.6,2.3,l,0,f);for(let b of[-1.4,1.4])m.box(0,0,b,1.9,.65,.7,l);let d=m.build(),x=new Ke({vertexColors:!0}),p=new me(u,x),g=new me(d,x);e.add(p,g);let v=i.roads.filter(b=>b.axis===1).sort((b,_)=>b.pos-_.pos),M=v[0],y=i.roads[i.roads.length-1]===M?i.roads[0]:i.roads[i.roads.length-1],S=(b,_,w,E,T)=>{let A=(w%(E*2)+E*2)%(E*2),R=A<E?1:-1,C=(A<E?A:E*2-A)-E/2+(Math.max(-1200,_.a)+Math.min(1200,_.b))/2;_.axis?(b.position.set(C,-.05,_.pos+T*R),b.rotation.y=R>0?-Math.PI/2:Math.PI/2):(b.position.set(_.pos+T*R,-.05,C),b.rotation.y=R>0?Math.PI:0)};return{group:e,update(b){S(p,M,420+b*5,700,1.1),S(g,y,90+b*17,1200,1.1)},dispose(){s.dispose(),r.dispose(),u.dispose(),d.dispose(),x.dispose()}}}function cg({renderer:i,scene:t,fieldDef:e,quality:n="high"}){let s=n==="high";i.outputColorSpace=bn,i.toneMapping=Qo,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=zs;let r={fog:t.fog,bg:t.background};t.fog=new wo(ya,34e-5),t.background=new Wt(ya);let o=new ke;o.name="world",t.add(o);let a=s?86:78,l=s?4096:2048,c=190,h=new Zo(tf,ef);h.name="sun",h.castShadow=!0,h.shadow.mapSize.set(l,l),Object.assign(h.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:20,far:330}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-4e-4,h.shadow.normalBias=s?.05:.09,h.shadow.radius=s?1.6:1.2;let f=new $o(nf,Vm,sf);o.add(h,h.target,f);let u={noise:qm(),leaf:Ym(),tuft:Zm(),cloud:Km()},m=new H().crossVectors(new H(0,1,0),$n).normalize(),d=new H().crossVectors($n,m).normalize(),x=jm(e),p=[],g={uTime:{value:0},uTuftC:{value:new H(0,0,100)},uCam:{value:new H},uFoc:{value:new H},uBoxC:{value:new H},uBoxR:{value:m},uBoxU:{value:d},uBoxH:{value:a*.995},noise:u.noise,fbm:Xs(6,5,401,.5),village:og(x),foot:p,blocked:(L,P,N)=>p.some(([I,D,U])=>Math.hypot(I-L,D-P)<U+N)},v={layout:x,tex:u,quality:n,shared:g},M=tg(v),y=eg({...v,land:M}),S=ag(v),b=rg(v),_=ng(v),w=lg(v);o.add(M.mesh,y.mesh,S.group,b.group,_.group,w.group),o.traverse(L=>{L!==h&&L!==h.target&&!L.isLight&&(L.updateMatrix(),L.matrixAutoUpdate=L.parent===w.group)});let E=new H,T=new H,A=2*a/l,R=0;function C({dt:L=0,time:P,camera:N,focus:I}){R=P??R+L,g.uTime.value=R,N.getWorldDirection(E),E.y=0;let D=E.length();D>1e-4&&E.multiplyScalar(1/D);let U=34*D;g.uCam.value.copy(N.position),g.uFoc.value.set(I.x,0,I.z),g.uTuftC.value.x=N.position.x+E.x*U,g.uTuftC.value.y=N.position.z+E.z*U,T.set(I.x+E.x*24,0,I.z+E.z*24);let z=Math.round(T.dot(m)/A)*A,G=Math.round(T.dot(d)/A)*A,W=T.dot($n);T.set(0,0,0).addScaledVector(m,z).addScaledVector(d,G).addScaledVector($n,W),g.uBoxC.value.copy(T),h.target.position.copy(T),h.position.copy(T).addScaledVector($n,c),S.spin(R),w.update(R)}return{sun:h,hemi:f,group:o,layout:x,turbines:S.turbines,counts:b.counts,update:C,dispose(){t.remove(o);for(let L of[M,y,S,b,_,w])L.dispose();for(let L in u)u[L].dispose();h.shadow.map?.depthTexture?.dispose(),h.shadow.map?.dispose(),h.shadow.map=null,h.dispose(),f.dispose(),t.fog=r.fog,t.background=r.bg}}}var hg=`
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLp; varying float vWy;
`,ug=`
vSurf = vec4(aSurf.xyz / 255.0, aSurf.w); vLp = position; vWy = (modelMatrix * vec4(transformed, 1.0)).y;
`,dg=`
varying vec4 vSurf; varying vec3 vLp; varying float vWy;
float fH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(fH(i),fH(i+vec3(1,0,0)),f.x),mix(fH(i+vec3(0,1,0)),fH(i+vec3(1,1,0)),f.x),f.y),mix(mix(fH(i+vec3(0,0,1)),fH(i+vec3(1,0,1)),f.x),mix(fH(i+vec3(0,1,1)),fH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,fg=`
vec3 fEnv(vec3 d, float r){
  float s = mix(0.035, 0.75, r);
  vec3 sky = mix(vec3(1.02, 1.05, 1.08), vec3(0.24, 0.46, 0.92), smoothstep(0.02, 0.75 + r * 0.3, d.y));
  vec3 gnd = mix(vec3(0.36, 0.25, 0.14), vec3(0.16, 0.11, 0.07), smoothstep(0.0, -0.8, d.y));
  vec3 c = mix(gnd, sky, smoothstep(-s, s, d.y));
  c *= 1.0 - 0.45 * (1.0 - r) * smoothstep(0.13, 0.03, abs(d.y - 0.04));
  return c * 0.85;
}
vec3 fBrdf(vec3 f0, float r, float nv){ vec4 c = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(c.x*c.x, exp2(-9.28*nv))*c.x + c.y; vec2 ab = vec2(-1.04, 1.04)*a + c.zw; return f0*ab.x + ab.y; }
`;function yh(i){let t=new es({color:16777215,vertexColors:!0,roughness:1,metalness:1});return t.onBeforeCompile=e=>{e.uniforms.uLamps={value:i},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>"+hg).replace("#include <fog_vertex>","#include <fog_vertex>"+ug),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uLamps;`+dg+fg).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"fauramin-machine-1",t}function pg(){let i=new es({color:16777215,vertexColors:!0,roughness:.06,metalness:0,transparent:!0,opacity:.5,depthWrite:!1});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+hg).replace("#include <fog_vertex>","#include <fog_vertex>"+ug),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+dg+fg).replace("#include <opaque_fragment>",`
      { vec3 fV = normalize(vViewPosition); float fnv = saturate(abs(dot(normal, fV))); vec3 fR = normalize(inverseTransformDirection(reflect(-fV, normal), viewMatrix));
        float F = 0.05 + 0.95 * pow(1.0 - fnv, 5.0); float a0 = diffuseColor.a, a1 = clamp(a0 + F, 0.0, 1.0);
        outgoingLight = (outgoingLight * a0 + fEnv(fR, 0.05) * (F + 0.03)) / a1; diffuseColor.a = a1; }
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"fauramin-glass-1",i}var Wi=Math.PI,GM=i=>{let t=new Wt(i);return[t.r,t.g,t.b]},de=(i,t=.5,e=0,n=.5,s=0)=>({c:GM(i),r:t,m:e,d:n,l:s,glass:!1}),WM={"#19c52a":"#00ae10","#e8b21a":"#dba600","#d8322a":"#cf160e","#2f6fe0":"#1c5ae2","#ffd21f":"#ffc400","#c81e5a":"#ea1062","#1f8f6a":"#0a8a5c","#2458c9":"#174fd2","#e07b1c":"#e46a04","#d43a1e":"#da2a0a"},Zs=(i,...t)=>de(WM[i]??i,...t),Z={rubber:de("#1c1b1a",.88,0,.9),tread:de("#232120",.92,0,1),black:de("#141416",.55,0,.35),plastic:de("#1f2023",.62,0,.45),gloss:de("#0b0c0e",.22,0,.15),chassis:de("#26282b",.6,.25,.8),iron:de("#3a3c40",.5,.7,.7),steel:de("#a9adb2",.34,.95,.25),worn:de("#aeb2b7",.26,1,.12),chrome:de("#e3e6ea",.12,1,.05),brass:de("#b98a3a",.35,.9,.3),tine:de("#2c2a2d",.48,.55,.5),seat:de("#2a2c30",.85,0,0),skin:de("#c98f6b",.7,0,0),denim:de("#39547f",.9,0,0),hose:de("#17181a",.6,0,.3),hydr:de("#33307a",.4,.2,.3),red:de("#c4161a",.28,0,.1,1),amber:de("#ff9a14",.3,0,.1,3),amberRef:de("#f08a1c",.3,0,.2),lamp:de("#f4f6f2",.16,.1,.05,2),head:de("#f4f6f2",.14,.1,.05,4),white:de("#f1f1ee",.45,0,.3),redRef:de("#d3201f",.35,0,.2)};Z.glass={...de("#0d1a1e",.06,0,0),glass:!0};var cf=4e3,XM=131072;function wa(i,t,e=.95){{let d=0,x=0,p=0,g=0,v=i.length/3;for(let M=0;M<i.length;M+=3)d+=i[M]/v,x+=i[M+1]/v,p+=i[M+2]/v;for(let M=0;M<t.length;M+=3){let y=t[M]*3,S=t[M+1]*3,b=t[M+2]*3,_=i[y]-d,w=i[y+1]-x,E=i[y+2]-p,T=i[S]-d,A=i[S+1]-x,R=i[S+2]-p,C=i[b]-d,L=i[b+1]-x,P=i[b+2]-p;g+=_*(A*P-R*L)+w*(R*C-T*P)+E*(T*L-A*C)}if(g<0)for(let M=0;M<t.length;M+=3){let y=t[M+1];t[M+1]=t[M+2],t[M+2]=y}}let n=t.length/3,s=new Float64Array(n*3),r=new Float64Array(n*3),o=new Map,a=Math.cos(e),l=d=>((Math.round(i[d*3]*cf)+65536)*XM+Math.round(i[d*3+1]*cf)+65536)*131072+Math.round(i[d*3+2]*cf)+65536,c=new Array(i.length/3);for(let d=0;d<c.length;d++)c[d]=l(d);for(let d=0;d<n;d++){let x=t[d*3]*3,p=t[d*3+1]*3,g=t[d*3+2]*3,v=i[p]-i[x],M=i[p+1]-i[x+1],y=i[p+2]-i[x+2],S=i[g]-i[x],b=i[g+1]-i[x+1],_=i[g+2]-i[x+2],w=M*_-y*b,E=y*S-v*_,T=v*b-M*S,A=Math.hypot(w,E,T)||1e-12;if(s[d*3]=w,s[d*3+1]=E,s[d*3+2]=T,r[d*3]=w/A,r[d*3+1]=E/A,r[d*3+2]=T/A,!(A<1e-10))for(let R=0;R<3;R++){let C=c[t[d*3+R]],L=o.get(C);L?L.push(d):o.set(C,[d])}}let h=[],f=[],u=[],m=new Map;for(let d=0;d<n;d++)if(!(Math.hypot(s[d*3],s[d*3+1],s[d*3+2])<1e-10))for(let x=0;x<3;x++){let p=t[d*3+x],g=c[p],v=0,M=0,y=0;for(let w of o.get(g))(w===d||r[d*3]*r[w*3]+r[d*3+1]*r[w*3+1]+r[d*3+2]*r[w*3+2]>=a)&&(v+=s[w*3],M+=s[w*3+1],y+=s[w*3+2]);let S=Math.hypot(v,M,y)||1;v/=S,M/=S,y/=S;let b=m.get(g),_=-1;b||m.set(g,b=[]);for(let w of b)if(f[w*3]*v+f[w*3+1]*M+f[w*3+2]*y>.9995){_=w;break}_<0&&(_=h.length/3,h.push(i[p*3],i[p*3+1],i[p*3+2]),f.push(v,M,y),b.push(_)),u.push(_)}return{p:h,n:f,i:u}}var mg=new Map,_g=(i,t)=>{let e=mg.get(i);return e||mg.set(i,e=t()),e};function ms(i,t,e,n={}){let s=Math.min(n.b??.02,i*.45,t*.45,e*.45),{tx:r=1,tz:o=1,sx:a=0,sz:l=0,fy:c=0}=n;return _g(`b${i.toFixed(4)},${t.toFixed(4)},${e.toFixed(4)},${s.toFixed(4)},${r},${o},${a},${l},${c}`,()=>{let h=[],f=[],u=(p,g,v,M)=>{let y=p*(i/2-(M===0?0:s)),S=g*(t/2-(M===1?0:s)),b=v*(e/2-(M===2?0:s)),_=S/t+.5;return h.push(y*(1+(r-1)*_)+a*_,S-(b<0?c*_*(-b/e*2):0),b*(1+(o-1)*_)+l*_),h.length/3-1},m={};for(let p of[-1,1])for(let g of[-1,1])for(let v of[-1,1])for(let M of[0,1,2])m[`${p}${g}${v}${M}`]=u(p,g,v,M);let d=(p,g,v,M)=>m[`${p}${g}${v}${M}`],x=(p,g,v,M,y,S,b)=>{let _=D=>[h[D*3],h[D*3+1],h[D*3+2]],w=_(p),E=_(g),T=_(v),A=E[0]-w[0],R=E[1]-w[1],C=E[2]-w[2],L=T[0]-w[0],P=T[1]-w[1],N=T[2]-w[2],I=(R*N-C*P)*y+(C*L-A*N)*S+(A*P-R*L)*b;I>=0?f.push(p,g,v):f.push(p,v,g),M!==null&&(I>=0?f.push(p,v,M):f.push(p,M,v))};for(let p of[-1,1]){x(d(p,-1,-1,0),d(p,1,-1,0),d(p,1,1,0),d(p,-1,1,0),p,0,0),x(d(-1,p,-1,1),d(1,p,-1,1),d(1,p,1,1),d(-1,p,1,1),0,p,0),x(d(-1,-1,p,2),d(1,-1,p,2),d(1,1,p,2),d(-1,1,p,2),0,0,p);for(let g of[-1,1]){x(d(p,g,-1,0),d(p,g,1,0),d(p,g,1,1),d(p,g,-1,1),p,g,0),x(d(p,-1,g,0),d(p,1,g,0),d(p,1,g,2),d(p,-1,g,2),p,0,g),x(d(-1,p,g,1),d(1,p,g,1),d(1,p,g,2),d(-1,p,g,2),0,p,g);for(let v of[-1,1])x(d(p,g,v,0),d(p,g,v,1),d(p,g,v,2),null,p,g,v)}}return wa(h,f,.98)})}function Ge(i,{closed:t=!0,caps:e=!0,crease:n=.75,loop:s=!1,flip:r=!1}={}){let o=i[0].length,a=[],l=[];for(let f of i)for(let u of f)a.push(u[0],u[1],u[2]);let c=i.length,h=(f,u,m)=>r?l.push(f,m,u):l.push(f,u,m);for(let f=0;f<(s?c:c-1);f++)for(let u=0;u<(t?o:o-1);u++){let m=f*o+u,d=f*o+(u+1)%o,x=(f+1)%c*o+(u+1)%o,p=(f+1)%c*o+u;h(m,d,x),h(m,x,p)}if(e&&!s)for(let[f,u]of[[0,1],[c-1,0]]){let m=[0,0,0];for(let x of i[f])m[0]+=x[0]/o,m[1]+=x[1]/o,m[2]+=x[2]/o;let d=a.length/3;a.push(...m);for(let x=0;x<o;x++){let p=f*o+x,g=f*o+(x+1)%o;u?h(d,g,p):h(d,p,g)}}return wa(a,l,n)}function we(i,t=24,{a0:e=0,a1:n=Wi*2,closed:s=!1,crease:r=.6,scallop:o=0}={}){let a=Math.abs(n-e)>Wi*2-1e-6,l=[],c=a?t:t+1;for(let h=0;h<c;h++){let f=e+(n-e)*h/t,u=Math.cos(f),m=Math.sin(f),d=o&&h%2?1-o:1;l.push(i.map(([x,p],g)=>{let v=g===0||!o||p<.05?p:p*d;return[x,v*u,v*m]}))}return Ge(l,{closed:s,caps:s&&!a,loop:a,crease:r})}var gs=(i,t,e=12,n=.12)=>_g(`cx${i},${t},${e},${n}`,()=>{let s=Math.min(n*i,t*.3),r=t/2;return we([[-r,0],[-r,i-s],[-r+s,i],[r-s,i],[r,i-s],[r,0]],e)});function xs(i,t,{up:e=[0,1,0],caps:n=!0,crease:s=.7,scale:r=null}={}){let o=i.map(d=>new H(...d)),a=e?new H(...e):null,l=new H(1,0,0),c=new H,h=new H,f=new H,u=new H,m=o.map((d,x)=>{c.set(0,0,0),x>0&&c.add(u.subVectors(d,o[x-1]).normalize()),x<o.length-1&&c.add(u.subVectors(o[x+1],d).normalize()),c.normalize(),a?(h.crossVectors(c,a),h.lengthSq()<1e-6&&h.set(1,0,0),h.normalize()):(Math.abs(l.dot(c))>.95&&l.set(0,0,1),h.copy(l).addScaledVector(c,-l.dot(c)).normalize(),l.copy(h)),f.crossVectors(h,c).normalize();let p=r?r[x]:1;return t.map(([g,v])=>[d.x+h.x*g*p+f.x*v*p,d.y+h.y*g*p+f.y*v*p,d.z+h.z*g*p+f.z*v*p])});return Ge(m,{caps:n,crease:s,flip:!0})}var ff=(i,t=8)=>Array.from({length:t},(e,n)=>[Math.cos(n/t*Wi*2)*i,Math.sin(n/t*Wi*2)*i]),Ea=(i,t,e=0)=>e?[[i/2-e,t/2],[-i/2+e,t/2],[-i/2,t/2-e],[-i/2,-t/2+e],[-i/2+e,-t/2],[i/2-e,-t/2],[i/2,-t/2+e],[i/2,t/2-e]]:[[i/2,t/2],[-i/2,t/2],[-i/2,-t/2],[i/2,-t/2]];function Ks(i,t){return new Cr(i.map(n=>new H(...n)),!1,"centripetal").getPoints(t).map(n=>[n.x,n.y,n.z])}function Xe(i,t,e,n,s,r,o="xy",a=4,l=0){let c=[],h=(f,u,m,d)=>{for(let x=0;x<=a;x++){let p=d+x/a*Wi/2;c.push([l+f+Math.cos(p)*m,u+Math.sin(p)*m])}};return h(i-n,e-n,n,0),h(-i+n,e-n,n,Wi/2),h(-i+s,t+s,s,Wi),h(i-s,t+s,s,Wi*1.5),c.map(([f,u])=>o==="xy"?[f,u,r]:[f,r,u])}function ci(i,t,e=.012){let n=i.map(m=>new Pt(m[0],m[1]));qn.area(n)<0&&n.reverse();let s=n.length,r=n.map((m,d)=>{let x=n[(d+s-1)%s],p=n[(d+1)%s],g=m.clone().sub(x).normalize(),v=p.clone().sub(m).normalize(),M=-(g.y+v.y),y=g.x+v.x,S=Math.hypot(M,y)||1,b=e/Math.max(.35,Math.sqrt((1+g.dot(v))/2));return new Pt(m.x+M/S*b,m.y+y/S*b)}),o=[],a=[],l=qn.triangulateShape(r,[]),c=t/2,h=Math.min(e,t*.4),f=(m,d)=>{let x=o.length/3;for(let p of m)o.push(d,p.y,p.x);return x},u=[f(r,c),f(n,c-h),f(n,-c+h),f(r,-c)];for(let m of l)a.push(u[0]+m[0],u[0]+m[2],u[0]+m[1]),a.push(u[3]+m[0],u[3]+m[1],u[3]+m[2]);for(let m=0;m<3;m++)for(let d=0;d<s;d++){let x=u[m]+d,p=u[m]+(d+1)%s,g=u[m+1]+(d+1)%s,v=u[m+1]+d;a.push(x,p,g,x,g,v)}return wa(o,a,.9)}var qM=new Kt,hf=new Kt,gg=new Ye,bh=new wn,Mh=new H,xg=new H(1,1,1),Vn=new H,uf=new H(0,0,1),Ma=new H,Sa=new H,df=class{constructor(t,e,n,s){this.rig=t,this.obj=e,this.index=n,this.base=s,this.pre=s.clone()}add(t,e,n=[0,0,0],s=null,r=null){return bh.set(s?.[0]??0,s?.[1]??0,s?.[2]??0),gg.setFromEuler(bh),Mh.set(n[0],n[1],n[2]),xg.set(r?.[0]??1,r?.[1]??1,r?.[2]??1),this.addM(t,e,qM.compose(Mh,gg,xg))}addM(t,e,n){hf.multiplyMatrices(this.pre,n);let s=hf.elements,r=e.glass?this.rig.glass:this.rig.solid,o=r.pos.length/3,a=hf.determinant()<0,{p:l,n:c,i:h}=t,f=s[5]*s[10]-s[9]*s[6],u=s[8]*s[6]-s[4]*s[10],m=s[4]*s[9]-s[8]*s[5],d=s[9]*s[2]-s[1]*s[10],x=s[0]*s[10]-s[8]*s[2],p=s[8]*s[1]-s[0]*s[9],g=s[1]*s[6]-s[5]*s[2],v=s[4]*s[2]-s[0]*s[6],M=s[0]*s[5]-s[4]*s[1],y=a?-1:1;for(let S=0;S<l.length;S+=3){let b=l[S],_=l[S+1],w=l[S+2],E=c[S],T=c[S+1],A=c[S+2];r.pos.push(s[0]*b+s[4]*_+s[8]*w+s[12],s[1]*b+s[5]*_+s[9]*w+s[13],s[2]*b+s[6]*_+s[10]*w+s[14]);let R=(f*E+d*T+g*A)*y,C=(u*E+x*T+v*A)*y,L=(m*E+p*T+M*A)*y,P=Math.hypot(R,C,L)||1;r.nor.push(R/P,C/P,L/P),r.col.push(e.c[0],e.c[1],e.c[2]),r.surf.push(e.r*255,e.m*255,e.d*255,e.l),r.bone.push(this.index,0,0,0)}if(a)for(let S=0;S<h.length;S+=3)r.idx.push(o+h[S],o+h[S+2],o+h[S+1]);else for(let S=0;S<h.length;S++)r.idx.push(o+h[S]);return this}box(t,e,n,s,r,o,a){return this.add(ms(t,e,n,a),s,r,o)}cyl(t,e,n,s,r,o=12){return this.add(gs(t,e,o),n,s,r)}bar(t,e,n,s,r={}){Ma.set(...t),Sa.set(...e),Vn.subVectors(Sa,Ma);let o=Vn.length();Vn.normalize();let a=Math.abs(Vn.y)>.98?Mh.set(0,0,1):Mh.set(0,1,0),l=new H().crossVectors(a,Vn).normalize(),c=new H().crossVectors(Vn,l),h=new Kt().makeBasis(l,c,Vn.clone()).setPosition((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);if(typeof n=="number"){let f=gs(n,o,r.seg??8,.2);return this.addM(f,s,h.multiply(new Kt().makeRotationY(-Wi/2)))}return this.addM(ms(n[0],n[1],o,{b:r.b??Math.min(n[0],n[1])*.14}),s,h)}hose(t,e,n=Z.hose,s=10,r=6){return this.add(xs(Ks(t,s),ff(e,r),{up:null}),n)}sym(t){t(1);let e=this.pre;return this.pre=e.clone().multiply(new Kt().makeScale(-1,1,1)),t(-1),this.pre=e,this}mirrorY(t){let e=this.pre;return this.pre=e.clone().multiply(new Kt().makeScale(1,-1,1)),t(),this.pre=e,this}within(t,e,n){let s=this.pre;return bh.set(...e??[0,0,0]),this.pre=s.clone().multiply(new Kt().compose(new H(...t),new Ye().setFromEuler(bh),new H(1,1,1))),n(),this.pre=s,this}},vg=()=>({pos:[],nor:[],col:[],surf:[],bone:[],idx:[]}),Ys=class{constructor(t){this.group=new ke,this.group.name=t,this.bones=[],this.solid=vg(),this.glass=vg(),this.meshes=[],this.lamps=new ae(0,0,0,0),this.rams=[]}bone(t,e=null,n=[0,0,0],s=!1){let r=new Ze;if(r.name=t,r.position.set(...n),e&&s){let l=e.obj;for(;l!==this.group;)r.position.sub(l.position),l=l.parent}(e?.obj??this.group).add(r);let o=new Kt;s&&o.makeTranslation(-n[0],-n[1],-n[2]);let a=new df(this,r,this.bones.length,o);return this.bones.push(r),a}ram(t,e,n,s,r,o=.045,a=Z.hydr){let l=this.bone("barrel"),c=this.bone("rod"),h=r*.86;l.bar([0,0,.04],[0,0,h],o,a,{seg:10}),l.bar([0,0,h-.03],[0,0,h+.03],o*1.18,Z.black,{seg:10}),l.cyl(o*.9,o*3,Z.iron,[0,0,0]),c.bar([0,0,.02],[0,0,h],o*.52,Z.chrome,{seg:8}),c.cyl(o*.85,o*3,Z.iron,[0,0,0]),this.rams.push({pa:t.obj,a:new H(...e),pb:n.obj,b:new H(...s),barrel:l.obj,rod:c.obj})}link(t,e,n,s=.05){let r=this.bone(t);r.bar([0,0,0],[0,0,1],e,n);let o=this.bone(t+"E"),a=this.bone(t+"F");return s&&(o.cyl(s,s*1.5,Z.iron,[0,0,0],null,10),a.cyl(s,s*1.5,Z.iron,[0,0,0],null,10)),{bar:r.obj,e1:o.obj,e2:a.obj}}placeLink(t,e,n){Vn.subVectors(n,e);let s=Vn.length()||1e-4;t.bar.position.copy(e),t.bar.quaternion.setFromUnitVectors(uf,Vn.multiplyScalar(1/s)),t.bar.scale.set(1,1,s),t.e1.position.copy(e),t.e2.position.copy(n)}toGroup(t,e,n){for(n.copy(e);t!==this.group;)t.updateMatrix(),n.applyMatrix4(t.matrix),t=t.parent;return n}updateRams(){for(let t of this.rams)this.toGroup(t.pa,t.a,Ma),this.toGroup(t.pb,t.b,Sa),Vn.subVectors(Sa,Ma).normalize(),t.barrel.position.copy(Ma),t.barrel.quaternion.setFromUnitVectors(uf,Vn),t.rod.position.copy(Sa),t.rod.quaternion.setFromUnitVectors(uf,Vn.negate())}build(){let t=this.bones.map(()=>new Kt);this.skeleton=new Ao(this.bones,t),this.material=yh(this.lamps),this.glassMaterial=this.glass.idx.length?pg():null,this.tris=0;for(let[e,n]of[[this.solid,this.material],[this.glass,this.glassMaterial]]){if(!e.idx.length)continue;let s=new Me,r=e.pos.length/3,o=new Uint8Array(r*4);for(let h=0;h<r;h++)o[h*4]=255;s.setAttribute("position",new ne(e.pos,3));let a=new Int8Array(r*4);for(let h=0;h<r;h++)a[h*4]=Math.round(e.nor[h*3]*127),a[h*4+1]=Math.round(e.nor[h*3+1]*127),a[h*4+2]=Math.round(e.nor[h*3+2]*127);let l=new Qi(a,4);s.setAttribute("normal",new En(l,3,0,!0)),s.setAttribute("color",new ne(e.col,3)),s.setAttribute("aSurf",new We(new Uint8Array(e.surf.map(Math.round)),4)),s.setAttribute("skinIndex",new We(new Uint8Array(e.bone),4)),s.setAttribute("skinWeight",new We(o,4,!0)),s.setIndex(r>65535?new Ds(e.idx,1):new Ls(e.idx,1));let c=new To(s,n);c.bind(this.skeleton,new Kt),c.frustumCulled=!1,c.castShadow=n===this.material,c.receiveShadow=n===this.material,c.renderOrder=n===this.material?0:5,this.group.add(c),this.meshes.push(c),this.tris+=e.idx.length/3}return this.solid=this.glass=null,this}dispose(){for(let t of this.meshes)t.geometry.dispose();this.material?.dispose(),this.glassMaterial?.dispose(),this.skeleton?.dispose(),this.group.removeFromParent()}};var Js=Math.PI;function Ta(i,t,e=0){let{R:n,w:s,rim:r,lugs:o=21,lugH:a=.055,rimMat:l,dish:c=.1,seg:h=40,hub:f=.13,nuts:u=10,inner:m=!0}=t,d=s/2,x=n-a,p=x-r;i.add(we([[-d*.74,r-.03],[-d*.8,r+p*.1],[-d*.99,r+p*.42],[-d*.98,r+p*.68],[-d*.84,x-.022],[-d*.4,x-.002],[0,x+.004],[d*.4,x-.002],[d*.84,x-.022],[d*.98,r+p*.68],[d*.99,r+p*.42],[d*.8,r+p*.1],[d*.74,r-.03]],h,{crease:.9}),Z.rubber,[e,0,0]);let g=d*1.05/n,v=Math.min(.036*n/1.02,Js*n/o*.24)/n,M=[[-.02,x-.01,n-.004,0,.9],[d*.45,x-.012,n,.5,1],[d*.93,x-.04,n-.014,1,1.15],[d*1.02,r+p*.72,r+p*.8,1.08,1]];for(let _ of[1,-1])for(let w=0;w<o;w++){let E=(w+(_>0?0:.5))/o*Js*2;i.add(Ge(M.map(([T,A,R,C,L],P)=>{let N=E+C*g,I=v*L,D=P===3?.03:0,U=(z,G,W)=>[W*_+e,G*Math.cos(z),G*Math.sin(z)];return[U(N-I*1.25,A,T),U(N-I*.8,R,T+D),U(N+I*.8,R,T+D),U(N+I*1.25,A,T)]}),{crease:.5}),Z.tread)}let y=c,S=d*.74;i.add(we([[S-y-.07,r-.075],[S-y-.07,r-.02],[S,r+.02],[S+.02,r+.035],[S+.05,r+.03],[S+.05,r-.01],[S+.02,r-.055]],32,{closed:!0,crease:.6}),l,[e,0,0]),i.add(we([[-S-.045,r-.02],[-S-.045,r+.03],[-S,r+.02],[-S+.1,r-.02],[-S+.1,r-.06]],28,{closed:!0,crease:.6}),l,[e,0,0]),i.add(we([[-S+.06,0],[-S+.06,r-.03],[-S+.1,r-.03],[-S+.1,0]],24,{crease:.5}),Z.chassis,[e,0,0]),i.add(we([[S-y-.12,0],[S-y-.12,r*.96],[S-y-.05,r-.05],[S-y-.03,r*.78],[S-y+.05,r*.6],[S-y+.06,r*.42],[S-y+.02,f*1.25],[S-y+.02,0]],28,{crease:.5}),l,[e,0,0]);let b=t.windows??8;for(let _=0;_<b;_++){let w=(_+.5)/b*Js*2,E=r*.79;i.add(ms(.03,r*.13,r*.24,{b:.012}),Z.black,[e+S-y-.024,E*Math.cos(w),E*Math.sin(w)],[w,0,0])}for(let _=0;_<u;_++){let w=_/u*Js*2,E=r*.36;i.add(gs(.021,.05,6,.2),Z.steel,[e+S-y+.06,E*Math.cos(w),E*Math.sin(w)])}i.add(gs(f,.22,16,.25),t.hubMat??l,[e+S-y+.08,0,0]),i.add(gs(f*.55,.06,12,.3),Z.iron,[e+S-y+.2,0,0]),m&&i.add(gs(f*1.5,.12,14),Z.chassis,[e-S+.02,0,0])}function wh(i,t,e,n,s=0,r=0,o=0,a=!0){let l=e/2;i.within([s,r,o],null,()=>{if(i.add(we([[-l*.8,t*.56],[-l,t*.72],[-l*.92,t*.92],[-l*.5,t],[l*.5,t],[l*.92,t*.92],[l,t*.72],[l*.8,t*.56]],22,{crease:.8}),Z.rubber),i.add(we([[-l*.45,0],[-l*.5,t*.3],[-l*.84,t*.58],[l*.84,t*.58],[l*.5,t*.3],[l*.55,0]],16,{crease:.5}),n),i.add(gs(t*.16,e*1.05,8),Z.iron),a)for(let c=0;c<14;c++){let h=c/14*Js*2;i.add(ms(e*.86,.022,.035,{b:.006}),Z.tread,[0,t*Math.cos(h),t*Math.sin(h)],[h,0,0])}})}var Sh=class{constructor(t,e,n,s,r,o){let a=t-s,l=e-r,c=Math.hypot(a,l),h=Math.atan2(l,a),f=Math.asin((n-o)/c);this.at=-(h+f),this.ab=-(h-f)+0,this.c=[t,e,n,s,r,o];let u=Math.sqrt(c*c-(n-o)**2);this.run=u,this.T=this.at,this.B=Js-(h-f),this.l0=n*(this.B-this.T),this.l1=o*(Js*2-(this.B-this.T)),this.len=this.l0+this.l1+u*2}at_(t,e){let[n,s,r,o,a,l]=this.c;t=(t%this.len+this.len)%this.len;let c,h,f,u;if(t<this.l0)c=this.T+t/r,h=n,f=s,u=r;else if((t-=this.l0)<this.run){c=this.B;let m=t/this.run;h=n+(o-n)*m,f=s+(a-s)*m,u=r+(l-r)*m}else if((t-=this.run)<this.l1)c=this.B+t/l,h=o,f=a,u=l;else{t-=this.l1,c=this.T;let m=t/this.run;h=o+(n-o)*m,f=a+(s-a)*m,u=l+(r-l)*m}return e.a=c,e.z=h+Math.sin(c)*u,e.y=f+Math.cos(c)*u,e}};var Fe=Math.PI,$M=i=>{let t=i.colors;return{body:Zs(t.body,.3,0,.3),dark:de(t.dark,.42,.05,.5),accent:Zs(t.accent,.34,0,.3),rim:Zs(t.rim,.38,0,.45),cab:de(t.cab,.36,0,.2)}};function Ah(i,t,e){let{z0:n,z1:s,y0:r,y1:o,wb:a,wt:l,rf:c=.12,rr:h=-.1,pr:f=.035,mid:u=.5}=e,m=n+(s-n)*u,d=(E,T,A)=>[a+(l-a)*E,r+(o-r)*E,T+A*E],x=.012,p=E=>{let T=a+(l-a)*E-x,A=r+(o-r)*E,R=n+c*E+x,C=s+h*E-x,L=.07;return[[-T,A,C],[-T,A,R],[-T*.5,A,R-L],[T*.5,A,R-L],[T,A,R],[T,A,C],[T*.5,A,C+.03],[-T*.5,A,C+.03]]};i.add(Ge([p(.02),p(.98)],{caps:!1,crease:.3}),Z.glass),i.sym(()=>{i.bar(d(0,n,c),d(1,n,c),[.065,.09],t.cab),i.bar(d(0,s,h),d(1,s,h),[.075,.1],t.cab),i.bar(d(0,m,0),d(1,m,0),[.05,.06],t.cab),i.bar(d(0,n,0),d(0,s,0),[.07,.08],t.cab),i.bar(d(.985,n,c),d(.985,s,h),[.06,.06],t.cab),i.bar([a*1.02,r+.62,m-.1],[a*1.04,r+.62,m-.34],.014,Z.steel)});let g=d(0,n,0),v=d(0,s,0);i.bar([-g[0],r,n],[g[0],r,n],[.07,.08],t.cab),i.bar([-v[0],r,s],[v[0],r,s],[.07,.08],t.cab);let M=.42,y=d(M,s,h);i.bar([-y[0],y[1]-.25,y[2]+.02],[y[0],y[1]-.25,y[2]+.02],[.03,.035],t.cab),i.bar([-.08,y[1]+.55,s+h*.85+.05],[.28,y[1]+.15,s+h*.6+.05],.009,Z.black);let S=m+.18,b=r+.5;i.box(a*1.86,.05,s-n-.06,Z.black,[0,r+.02,(n+s)/2]),i.box(.5,.42,.44,Z.black,[0,r+.24,S]),i.box(.52,.12,.5,Z.seat,[0,b,S],null,{b:.05}),i.box(.48,.62,.12,Z.seat,[0,b+.36,S+.26],[.14,0,0],{b:.05}),i.box(.2,.32,.6,Z.plastic,[.4,b+.03,S-.05],null,{b:.04}),i.box(.26,.2,.03,Z.gloss,[.5,b+.42,S-.4],[-.3,-.35,0]),i.bar([0,r,n+.22],[0,r+.66,n+.42],[.16,.12],Z.plastic),i.add(we([[-.014,.17],[0,.156],[.014,.17],[0,.186]],18,{closed:!0}),Z.black,[0,r+.72,n+.46],[0,0,Fe/2-0].map((E,T)=>T===0?0:E));let _=e.shirt??de("#b8452f",.9,0,0),w=e.hat??t.body;i.add(Ge([Xe(.17,-.1,.1,.08,.08,b+.05,"xz"),Xe(.2,-.12,.12,.1,.1,b+.34,"xz"),Xe(.19,-.1,.1,.09,.09,b+.5,"xz"),Xe(.07,-.06,.06,.05,.05,b+.58,"xz")]),_,[0,0,S+.06]),i.add(we([[-.1,0],[-.085,.06],[0,.105],[.09,.07],[.11,0]],12,{crease:2}),Z.skin,[0,b+.68,S+.04],[0,0,Fe/2]),i.add(we([[.02,0],[.02,.118],[.07,.112],[.13,.06],[.14,0]],12,{crease:1.2}),w,[0,b+.69,S+.04],[0,0,Fe/2]),i.box(.16,.018,.14,w,[0,b+.72,S-.12],[.12,0,0]),i.sym(()=>{i.bar([.2,b+.44,S+.04],[.25,b+.2,S-.14],.05,_),i.bar([.25,b+.2,S-.14],[.13,b+.24,n+.5],.04,Z.skin),i.bar([.1,b+.08,S],[.12,b+.06,S-.38],.075,Z.denim),i.bar([.12,b+.06,S-.38],[.12,r+.06,S-.44],.06,Z.denim)})}function Rh(i,t,e,{z0:n,z1:s,w:r,y:o,h:a,r:l=.16,crown:c=.3}){let h=(n+s)/2,f=(s-n)/2,u=(m,d,x)=>Xe(r*m,h-f*m-(x??0),h+f*m,l*m,l*m,d,"xz",4);i.add(Ge([u(.9,o-.05),u(.94,o)],{crease:.5}),e),i.add(Ge([u(.95,o-.005),u(1,o+a*.16),u(1.005,o+a*.42),u(.96,o+a*.68),u(.82,o+a*.88),u(.5,o+a*.985),u(.2,o+a)],{crease:.95}),t)}var Aa=(i,t,e,n,s,r,o,a=.045,l=.07,c=16)=>i.add(we([[e,s-l*.2],[e,s+a],[n-.05,s+a],[n,s+a*.5],[n+.01,s-l],[n-.025,s-l],[n-.05,s]],c,{a0:r,a1:o,closed:!0,crease:.7}),t);function Ch(i,t,e,n,s,r=.42){i.sym(()=>{i.hose([[e,n,s],[e+r*.6,n+.04,s-.1],[e+r,n-.06,s-.12]],.018,Z.black,6),i.box(.2,.36,.06,Z.black,[e+r+.02,n-.24,s-.12],[0,.18,0],{b:.03}),i.box(.16,.3,.012,Z.chrome,[e+r+.02,n-.24,s-.086],[0,.18,0],{b:.004})})}var Ra=(i,t,e,n)=>{i.cyl(.05,.06,Z.black,[t,e,n],[0,0,Fe/2],10),i.add(we([[0,.062],[.08,.06],[.13,.04],[.145,0]],12),Z.amber,[t,e+.02,n],[0,0,Fe/2])},Xi=(i,t,e,n,s=1,r=Z.lamp,o=0)=>{i.box(.17,.11,.07,Z.black,[t,e,n],[0,o,0],{b:.02}),i.box(.14,.08,.02,r,[t,e,n+.035*s],[0,o,0],{b:.008})};function pf(i,t,e,n,s,r=.065){i.bar([t,n,e],[t,n+(s-n)*.62,e],r*1.45,Z.black,{seg:14});for(let o=0;o<6;o++)i.box(.018,(s-n)*.075,.012,Z.gloss,[t,n+(s-n)*(.1+o*.09),e+r*1.45],null,{b:.003});i.add(xs(Ks([[t,n+(s-n)*.55,e],[t,s-.14,e],[t,s-.03,e+.03],[t,s+.03,e+.12]],8),ff(r*.8,12),{up:null}),Z.chrome),i.cyl(r*.62,.02,Z.gloss,[t,s+.034,e+.128],[0,Fe/2,.55],10)}function Ih(i,t,{zb:e,y:n=.95,w:s=.46,zh:r}){i.box(s*1.55,.62,.5,Z.chassis,[0,n-.08,e-.22],null,{b:.05}),i.box(.3,.34,.12,Z.iron,[0,n+.24,e+.04],null,{b:.03}),i.sym(()=>{i.box(.07,.16,.5,Z.iron,[s*.7,n+.34,e+.12],[-.2,0,0],{b:.02}),i.bar([s*.88,.62,e-.25],[s*.88,.62,e+.02],[.08,.14],Z.iron)}),i.box(.34,.12,.1,Z.black,[.26,n+.2,e+.07],null,{b:.02});for(let o=0;o<4;o++)i.cyl(.028,.06,[Z.redRef,Z.amberRef,Z.hydr,Z.steel][o],[.14+o*.075,n+.2,e+.13],[0,Fe/2,0],8);i.cyl(.035,.24,Z.steel,[0,n-.22,e+.1],[0,Fe/2,0],8),i.box(.26,.2,.18,Z.black,[0,n-.1,e+.1],null,{b:.03}),i.box(.14,.05,Math.max(.3,r-e+.35),Z.iron,[0,.46,(e+r)/2-.12])}var mf=(i,t,e,n,s=1)=>{i.box(.24*s,.13,.07,Z.black,[t,e,n],null,{b:.02}),i.box(.12*s,.09,.02,Z.red,[t+.05*s,e,n+.034],null,{b:.006}),i.box(.07*s,.09,.02,Z.amberRef,[t-.06*s,e,n+.034],null,{b:.006})},Ph=(i,t,e,n,s,r,o,a=Z.gloss)=>{for(let l=0;l<r;l++){let c=n+(s-n)*(l+.5)/r;i.box(.02,o,Math.abs(s-n)/r*.55,a,[t,e,c],[0,0,0],{b:.006})}};function yg(i,t,e){let n={rear:{R:1.03,w:.68,rim:.56,lugs:21,rimMat:e.rim,dish:.14,seg:44},front:{R:.79,w:.54,rim:.4,lugs:19,rimMat:e.rim,dish:.03,seg:38}},s=t.wheelbase,r=i.bone("chassis"),o=i.bone("body",null,[0,.95,-1.4],!0);r.box(.62,.62,2.5,Z.chassis,[0,.98,-.95],null,{b:.08}),r.bar([-.8,1.03,0],[.8,1.03,0],.17,Z.chassis,{seg:14}),r.box(.46,.34,1.7,Z.chassis,[0,.86,-2.8],null,{b:.05}),r.bar([-.62,.72,-s],[.62,.72,-s],[.2,.2],e.dark),r.cyl(.05,1.5,Z.steel,[0,.62,-s+.2],null,8),r.sym(()=>{r.box(.36,.42,1,e.dark,[.52,.86,-1.5],null,{b:.07});for(let c=0;c<3;c++)r.box(.34,.04,.4,Z.iron,[.72,.55+c*.28,-1.42+c*.05]);r.bar([.88,.5,-1.62],[.86,1.3,-1.5],[.03,.05],Z.black)}),Ih(r,e,{zb:.42,zh:t.rearAxleToHitch,y:1.02});let a=(c,h,f,u,m)=>Xe(h,f,u,m,.05,c,"xy",4);o.add(Ge([a(-1.42,.44,1.3,2.24,.18),a(-2.2,.45,1.28,2.21,.2),a(-3,.44,1.25,2.12,.21),a(-3.55,.41,1.2,1.99,.22),a(-3.84,.37,1.16,1.84,.22),a(-3.97,.3,1.14,1.66,.17)],{crease:.9}),e.body),o.add(Ge([[-1.5,2.23,.2],[-2.3,2.215,.21],[-3.1,2.12,.18],[-3.6,2,.12]].map(([c,h,f])=>[[-f,h-.03,c],[f,h-.03,c],[f-.05,h+.035,c],[-f+.05,h+.035,c]]),{crease:.5}),e.body),o.box(.24,.02,.5,Z.black,[0,2.245,-1.85],[-.02,0,0]),o.box(.74,.6,2.35,Z.black,[0,1.08,-2.65],null,{b:.06}),o.add(Ge([Xe(.31,.86,1.46,.12,.08,-3.98),Xe(.34,.84,1.5,.13,.08,-3.86),Xe(.34,.84,1.5,.13,.08,-3.5)],{crease:.7}),Z.black);for(let c=0;c<6;c++)o.box(.5,.018,.03,Z.gloss,[0,.96+c*.075,-3.99]);o.sym(()=>{Ph(o,.432,1.55,-2.1,-3.35,9,.3),o.add(ci([[-1.5,1.98],[-3.72,1.7],[-3.72,1.645],[-1.5,1.9]],.02,.004),e.accent,[.452,0,0],[0,-.012,0]),o.box(.2,.1,.05,Z.head,[.2,1.66,-3.93],[-.5,.25,0],{b:.02}),o.box(.12,.09,.05,Z.head,[.24,.98,-3.97],[0,.2,0],{b:.02})});for(let c=-3;c<=3;c++)r.box(.105,.42,.34,c%2?Z.chassis:e.dark,[c*.113,.78,-4.18],null,{b:.035});r.box(.5,.14,.4,Z.iron,[0,.74,-3.86]),o.box(1.22,.3,1.75,e.dark,[0,1.3,-.62],null,{b:.06,tx:1.04}),Ah(o,e,{z0:-1.5,z1:.2,y0:1.42,y1:2.95,wb:.64,wt:.69,rf:.14,rr:.04,mid:.52}),Rh(o,e.body,Z.black,{z0:-1.56,z1:.44,w:.8,y:2.97,h:.34,r:.3});for(let c of[-.5,.5])Xi(o,c,2.93,.4),Xi(o,c,2.93,-1.55,-1);for(let c of[-.28,.28])Xi(o,c,2.93,-1.57,-1);Ra(o,-.52,3.22,.1),Ch(o,e,.7,2.72,-1.36,.5),pf(o,.58,-1.7,1.5,3.12),o.bar([-.58,1.4,-1.7],[-.58,2.35,-1.7],.085,Z.black,{seg:12}),o.cyl(.1,.12,Z.black,[-.58,2.4,-1.7],[0,0,Fe/2]),o.within([0,1.03,0],null,()=>o.sym(()=>{Aa(o,e.body,.52,.9,1.13,-1.02,1.12,.05,.09,20),Aa(o,Z.black,.87,1.02,1.125,-.95,1.05,.03,.03,18),o.add(ci([[-.98,.1],[-.96,.6],[-.55,1.05],[0,1.17],[.5,1.06],[.92,.66],[1,.3],[.5,.05]],.05),e.body,[.55,0,0]),o.box(.26,.05,.5,e.dark,[.72,1.195,-.05],null,{b:.02})})),o.sym(()=>{mf(o,.74,1.7,1)}),o.box(1.1,.5,.12,e.body,[0,1.5,.34],[-.1,0,0],{b:.04}),o.box(.5,.24,.04,e.dark,[0,1.52,.41],[-.1,0,0]);let l=bg(i,r,n,{xr:1,xf:.97,wb:s,fender:c=>Aa(c,Z.black,-.24,.16,.87,-.35,1,.03,.04,12)});return{body:o,wheels:l,exhaust:[.58,3.18,-1.52],pivotY:.9}}function bg(i,t,e,{xr:n,xf:s,wb:r,fender:o}){let a=[];for(let l of[1,-1]){let c=i.bone("wr"+l,null,[l*n,e.rear.R-.02,0]);c.within([0,0,0],[0,l>0?0:Fe,0],()=>Ta(c,e.rear)),a.push({o:c.obj,R:e.rear.R,x:l*n,z:0});let h=i.bone("k"+l,null,[l*s,e.front.R-.015,-r]);h.box(.2,.4,.24,Z.chassis,[-l*.26,.02,0],null,{b:.04}),h.cyl(.15,.2,Z.chassis,[-l*.18,0,0],null,14),o&&(h.within([0,0,0],null,()=>{if(l<0){let u=h.pre;h.pre=u.clone().multiply(new Kt().makeScale(-1,1,1)),o(h),h.pre=u}else o(h)}),h.bar([-l*.2,.2,.05],[-l*.2,e.front.R+.1,.1],[.05,.05],Z.black));let f=i.bone("wf"+l,h,[0,0,0]);f.within([0,0,0],[0,l>0?0:Fe,0],()=>Ta(f,e.front)),a.push({o:f.obj,R:e.front.R,x:l*s,z:-r,k:h.obj})}return a}function YM(i,t,e){let n={rear:{R:.86,w:.5,rim:.46,lugs:19,lugH:.048,rimMat:e.rim,dish:.12,seg:38,nuts:8,windows:6},front:{R:.56,w:.36,rim:.28,lugs:17,lugH:.036,rimMat:e.rim,dish:.03,seg:32,hub:.09,nuts:6,windows:6}},s=t.wheelbase,r=de("#f3f1e6",.34,0,.3),o=i.bone("chassis"),a=i.bone("body",null,[0,.8,-1.1],!0);o.box(.5,.5,2,Z.chassis,[0,.82,-.75],null,{b:.09}),o.bar([-.62,.86,0],[.62,.86,0],.13,Z.chassis,{seg:14}),o.box(.34,.26,1.4,Z.chassis,[0,.66,-2.2],null,{b:.05}),o.bar([-.6,.54,-s],[.6,.54,-s],[.14,.14],e.dark),Ih(o,e,{zb:.32,zh:t.rearAxleToHitch,y:.92,w:.4}),o.sym(()=>{o.box(.26,.3,.7,e.dark,[.44,.66,-1.3],null,{b:.09});for(let h=0;h<2;h++)o.box(.28,.035,.34,Z.iron,[.66,.42+h*.27,-1.02])});let l=(h,f,u,m,d,x=.1)=>Xe(f,u,m,d,x,h,"xy",6);a.add(Ge([l(-1.16,.4,.98,1.74,.3),l(-1.9,.4,.96,1.72,.32),l(-2.6,.385,.93,1.66,.33),l(-2.98,.35,.92,1.58,.32,.13),l(-3.16,.28,.98,1.46,.23,.16),l(-3.22,.18,1.06,1.34,.13,.12)],{crease:1.2}),e.body),a.add(Ge([Xe(.27,.84,1.24,.17,.09,-3.2,"xy",5),Xe(.29,.82,1.26,.18,.1,-3.1,"xy",5),Xe(.29,.82,1.26,.18,.1,-2.7,"xy",5)],{crease:.8}),r),a.add(Ge([Xe(.21,.89,1.19,.13,.06,-3.215,"xy",5),Xe(.21,.89,1.19,.13,.06,-3.1,"xy",5)],{crease:.7}),Z.black);for(let h=-3;h<=3;h++)a.box(.018,.26,.02,Z.chrome,[h*.052,1.03,-3.22]);a.sym(()=>{a.add(we([[0,0],[0,.1],[.05,.118],[.2,.1],[.24,.05],[.25,0]],18,{crease:.7}),e.body,[.33,1.38,-3.12],[0,-Fe/2,0]),a.cyl(.118,.03,Z.chrome,[.33,1.38,-3.13],[0,Fe/2,0],18),a.cyl(.095,.03,Z.head,[.33,1.38,-3.145],[0,Fe/2,0],16),Ph(a,.397,1.24,-1.75,-2.6,7,.2),a.box(.02,.05,1.75,r,[.4,1.42,-2.08],[0,0,0],{b:.008})});for(let h=-1;h<=1;h++)o.box(.13,.28,.22,e.dark,[h*.14,.66,-3.24],null,{b:.05});o.box(.32,.1,.5,Z.iron,[0,.66,-2.95]),a.box(1.16,.26,1.4,e.dark,[0,1.13,-.46],null,{b:.08}),Ah(a,e,{z0:-1.16,z1:.18,y0:1.24,y1:2.6,wb:.6,wt:.62,rf:.02,rr:-.02,mid:.6,shirt:de("#e9c04a",.9,0,0),hat:de("#d9c08a",.9,0,0)}),Rh(a,r,e.dark,{z0:-1.36,z1:.36,w:.75,y:2.61,h:.3,r:.3});for(let h of[-.46,.46])Xi(a,h,2.57,.3);for(let h of[-.46,.46])Xi(a,h,2.57,-1.32,-1);Ra(a,.4,2.85,.02),Ch(a,e,.62,2.4,-1.1,.34),a.bar([.26,1.66,-1.9],[.26,2.2,-1.9],.055,Z.black,{seg:12}),a.bar([.26,2.16,-1.9],[.26,2.6,-1.9],.035,Z.chrome,{seg:10}),a.box(.09,.012,.09,Z.chrome,[.26,2.63,-1.88],[.5,0,0]),a.within([0,.86,0],null,()=>a.sym(()=>{Aa(a,e.body,.46,1.05,.95,-1.35,1.12,.05,.13,22),a.add(ci([[-.93,.02],[-.86,.45],[-.5,.84],[0,.98],[.5,.84],[.83,.48],[.8,.2],[.4,-.05]],.05),e.body,[.5,0,0])})),a.sym(()=>{a.add(we([[0,0],[0,.07],[.05,.06],[.07,0]],12),Z.red,[.8,1.36,.89],[0,-Fe/2,0]),a.cyl(.085,.05,Z.chrome,[.8,1.36,.875],[0,Fe/2,0],14)}),a.box(.86,.36,.1,e.body,[0,1.3,.28],null,{b:.05});let c=bg(i,o,n,{xr:.8,xf:.74,wb:s,fender:h=>Aa(h,e.body,-.17,.2,.63,-.7,1.15,.03,.06,12)});return{body:a,wheels:c,exhaust:[.26,2.68,-1.86],pivotY:.7}}function ZM(i,t,e){let n={R:1.04,w:.62,rim:.56,lugs:20,rimMat:e.rim,dish:.12,seg:40,hubMat:e.body,hub:.17},s=t.wheelbase,r=-s/2,o=i.bone("chassis"),a=i.bone("front",null,[0,0,r],!0),l=i.bone("bodyR",null,[0,1,-.4],!0),c=i.bone("body",a,[0,1.1,-3.6],!0),h=[.86,1.58];for(let[m,d]of[[o,0],[a,-s]])m.bar([-1.7,1.02,d],[1.7,1.02,d],.19,Z.chassis,{seg:14}),m.sym(()=>m.cyl(.3,.3,Z.chassis,[.4,1.02,d],null,18)),m.box(.62,.52,1.5,Z.chassis,[0,1,d],null,{b:.08});o.sym(()=>o.box(.12,.42,2.2,e.dark,[.4,1.02,-.62],null,{b:.03})),a.sym(()=>a.box(.12,.42,3.4,e.dark,[.42,1.02,-3.75],null,{b:.03})),o.box(.5,.1,.75,e.dark,[0,1.3,r+.24],null,{b:.03}),o.box(.5,.1,.75,e.dark,[0,.72,r+.24],null,{b:.03}),a.box(.44,.1,.7,Z.iron,[0,1.18,r-.22],null,{b:.03}),a.box(.44,.1,.7,Z.iron,[0,.84,r-.22],null,{b:.03}),o.cyl(.11,.78,Z.steel,[0,1,r],[0,0,Fe/2],14);for(let m of[1,-1])i.ram(o,[m*.52,1,-1],a,[m*.52,1,-.72+0],.95,.06,Z.black);Ih(o,e,{zb:.72,zh:t.rearAxleToHitch,y:1.1,w:.56}),l.box(1,.42,1.9,e.body,[0,1.52,-.32],null,{b:.06}),l.box(.86,.05,1.7,Z.iron,[0,1.75,-.32]);for(let m=0;m<6;m++)l.box(.8,.02,.05,Z.chassis,[0,1.78,-1+m*.27]);l.add(we([[-.52,0],[-.52,.24],[-.48,.28],[.48,.28],[.52,.24],[.52,0]],22,{crease:.6}),e.dark,[0,2.02,-.82]),l.cyl(.07,.07,Z.chrome,[.3,2.31,-.82],[0,0,Fe/2]),l.sym(()=>l.box(.06,.6,.08,Z.chassis,[.4,2.02,-.82])),l.sym(()=>{l.box(1.36,.06,1.5,e.body,[1.2,2.2,.02],null,{b:.025}),l.box(1.36,.34,.06,e.body,[1.2,2.05,.88],[-.42,0,0],{b:.02}),l.box(1.36,.36,.06,e.body,[1.2,2.04,-.84],[.45,0,0],{b:.02}),l.box(.08,.6,1.2,e.dark,[.54,1.9,0],null,{b:.02}),l.box(1.2,.02,.14,Z.black,[1.2,2.235,.5]),l.box(1.2,.02,.14,Z.black,[1.2,2.235,-.42]),mf(l,1.62,2.06,.94,1.3),l.box(.2,.2,.02,Z.redRef,[.7,1.55,.7])}),l.box(1,.42,.08,e.body,[0,1.56,.66],null,{b:.03}),l.box(.74,.12,.03,Z.black,[0,1.62,.71]);let f=(m,d,x,p,g)=>Xe(d,x,p,g,.04,m,"xy",3);c.add(Ge([f(-3.1,.56,1.3,2.5,.12),f(-4.3,.56,1.28,2.44,.12),f(-5.3,.54,1.26,2.34,.13),f(-5.72,.52,1.24,2.24,.14),f(-5.84,.47,1.26,2.12,.1)],{crease:.7}),e.body),c.box(.66,.05,2.3,Z.black,[0,2.44,-4.4],[-.062,0,0],{b:.02});for(let m=0;m<8;m++)c.box(.56,.03,.1,Z.gloss,[0,2.505-m*.0155,-3.6-m*.25],[-.062,0,0]);c.box(.86,.72,.08,Z.black,[0,1.72,-5.83],null,{b:.03});for(let m=0;m<7;m++)c.box(.78,.03,.05,Z.iron,[0,1.45+m*.09,-5.875]);c.box(.94,.08,.07,e.body,[0,2.12,-5.85],null,{b:.02}),c.sym(()=>{c.box(.22,.14,.05,Z.head,[.3,2.02,-5.89],null,{b:.02}),c.box(.02,.16,2.2,Z.black,[.562,2.2,-4.4],[-.045,0,0]),Ph(c,.555,1.75,-3.5,-5.2,10,.42)}),a.box(1.2,.5,.3,e.dark,[0,1,-5.78],null,{b:.06}),a.box(1,.16,.1,e.body,[0,1.06,-5.92],null,{b:.03}),c.sym(()=>{c.box(1.3,.06,1.7,e.body,[1.2,2.2,-3.94],null,{b:.025}),c.box(1.3,.34,.06,e.body,[1.2,2.05,-4.86],[.42,0,0],{b:.02}),c.box(1.2,.02,.14,Z.black,[1.2,2.235,-4.5]);for(let m=0;m<4;m++)c.box(.4,.035,.2,Z.iron,[1.3,.75+m*.36,-2.8+m*.03]);c.bar([1.5,.7,-2.75],[1.5,2.15,-2.72],[.035,.05],Z.black),c.bar([1.1,.7,-2.75],[1.1,2.15,-2.72],[.035,.05],Z.black),c.hose([[1.78,2.22,-3.2],[1.78,2.95,-3.2],[1.78,3,-3.3],[1.78,3,-4.3],[1.78,2.95,-4.45],[1.78,2.22,-4.45]],.022,Z.amberRef,16)}),c.box(1.6,.36,1.7,e.dark,[0,1.95,-2.75],null,{b:.05}),Ah(c,e,{z0:-3.45,z1:-1.86,y0:2.12,y1:3.55,wb:.86,wt:.88,rf:.18,rr:-.02,mid:.5,pr:.05,shirt:de("#4a5a3a",.9,0,0),hat:de("#26282b",.9,0,0)}),Rh(c,e.body,Z.black,{z0:-3.6,z1:-1.62,w:1.02,y:3.56,h:.24,r:.14}),c.box(1.3,.1,1.1,Z.black,[0,3.79,-2.55],null,{b:.04}),c.box(.7,.06,.6,e.dark,[0,3.85,-2.55],null,{b:.02});for(let m of[-.8,-.5,.5,.8])Xi(c,m,3.52,-1.68),Xi(c,m,3.52,-3.56,-1);Ra(c,-.8,3.78,-1.85),Ra(c,.8,3.78,-1.85),Ch(c,e,.92,3.3,-3.3,.5);for(let m of[1,-1])pf(c,m*.74,-3.66,2.25,3.95,.085);let u=[];for(let[m,d]of[[o,0],[a,-s]])for(let x of[1,-1]){let p=i.bone("w",m===a?a:null,[0,n.R-.02,d],m===a),g=p.pre;p.pre=new Kt,p.within([0,0,0],[0,x>0?0:Fe,0],()=>{Ta(p,{...n,dish:.26,inner:!1,hub:.1},h[0]),Ta(p,n,h[1]),p.cyl(.22,.2,e.dark,[(h[0]+h[1])/2,0,0],null,16)}),u.push({o:p.obj,R:n.R,x:x*1.22,z:d})}return{body:c,bodyR:l,front:a,wheels:u,exhaust:[.74,4,-3.5],exhaust2:[-.74,4,-3.5],exhaustFront:!0,pivotY:1}}function KM(i,t,e){let n=i.bone("chassis"),s=i.bone("body",null,[0,1,-1.5],!0),r=1.14,o=.66,a=e.accent,l=new Sh(0,.93,.84,-t.wheelbase,.69,.6),c={},h=[],f=72,u=[[-o/2,0],[-o/2,.035],[o/2,.035],[o/2,0]];for(let p=0;p<f;p++){l.at_(p/f*l.len,c);let g=Math.cos(c.a),v=Math.sin(c.a);h.push(u.map(([M,y])=>[M,c.y+g*y,c.z+v*y]))}let m=Ge(h,{loop:!0,crease:.6});n.box(.7,.66,3.3,Z.chassis,[0,1,-1.35],null,{b:.08}),n.bar([-.95,.93,0],[.95,.93,0],.2,Z.chassis,{seg:14}),n.box(1.7,.26,.4,Z.chassis,[0,.82,-2],null,{b:.05}),Ih(n,e,{zb:.6,zh:t.rearAxleToHitch,y:1.06,w:.5});let d=[];n.sym(()=>{n.add(m,Z.rubber,[r,0,0]),n.box(.2,.3,2.1,e.dark,[r,.56,-1.5],null,{b:.06}),n.box(.24,.16,1.2,Z.chassis,[r,.78,-1.5],null,{b:.05}),n.box(.3,.1,.5,e.body,[r+.02,.76,-1.5],null,{b:.03})});for(let p of[1,-1]){let g=(v,M,y,S)=>{let b=i.bone("tw",null,[p*r,M,v]);b.within([0,0,0],[0,p>0?0:Fe,0],()=>{if(S){b.add(we([[-.27,y-.09],[-.27,y-.01],[.27,y-.01],[.27,y-.09]],32,{closed:!0}),Z.black),b.add(we([[.02,0],[.02,y-.1],[.16,y-.09],[.2,y-.14],[.12,y*.62],[.16,y*.3],[.2,0]],28,{crease:.5}),e.dark);for(let _=0;_<10;_++){let w=_/10*Fe*2,E=y*.74;b.box(.06,y*.24,y*.2,Z.gloss,[.165,E*Math.cos(w),E*Math.sin(w)],[w,0,0],{b:.02})}b.cyl(y*.26,.2,e.body,[.2,0,0],null,18);for(let _=0;_<8;_++){let w=_/8*Fe*2;b.cyl(.022,.05,Z.steel,[.3,y*.19*Math.cos(w),y*.19*Math.sin(w)],null,6)}}else{b.add(we([[.03,0],[.03,y],[.25,y],[.27,y-.03],[.24,y*.6],[.26,0]],18,{crease:.5}),Z.black),b.add(we([[-.25,0],[-.25,y],[-.03,y],[-.03,0]],18),Z.black),b.cyl(y*.4,.05,e.dark,[.27,0,0],null,12);for(let _=0;_<5;_++){let w=_/5*Fe*2;b.box(.02,y*.2,y*.16,Z.steel,[.265,y*.66*Math.cos(w),y*.66*Math.sin(w)],[w,0,0])}}}),d.push({o:b.obj,R:y,x:p*r,z:v})};g(0,.93,.84,!0),g(-3,.69,.6,!0);for(let v of[-.95,-1.5,-2.05])g(v,.33,.235,!1)}let x=(p,g,v,M,y)=>Xe(g,v,M,y,.03,p,"xy",2);s.add(Ge([x(-1.75,.5,1.4,2.32,.1),x(-2.7,.5,1.36,2.2,.11),x(-3.6,.46,1.28,2,.12),x(-4.05,.41,1.2,1.82,.13),x(-4.24,.33,1.14,1.6,.1)],{crease:.55}),e.body),s.add(Ge([[[-.3,2.34,-1.8],[.3,2.34,-1.8],[.34,2.3,-1.8],[-.34,2.3,-1.8]],[[-.24,2.225,-2.7],[.24,2.225,-2.7],[.28,2.17,-2.7],[-.28,2.17,-2.7]],[[-.12,2.02,-3.65],[.12,2.02,-3.65],[.15,1.97,-3.65],[-.15,1.97,-3.65]]],{crease:.4}),Z.gloss),s.box(.8,.66,2.3,Z.black,[0,1.16,-3],null,{b:.06}),s.add(Ge([Xe(.34,.84,1.5,.1,.06,-4.27,"xy",2),Xe(.39,.82,1.56,.1,.06,-4.1,"xy",2),Xe(.4,.82,1.6,.1,.06,-3.6,"xy",2)],{crease:.6}),Z.black);for(let p=0;p<5;p++)s.box(.56,.022,.03,e.body,[0,.95+p*.1,-4.275]);s.sym(()=>{s.add(ci([[-1.85,2.1],[-3.95,1.68],[-3.6,1.62],[-1.85,1.92]],.02,.004),a,[.498,0,0],[0,-.03,0]),Ph(s,.487,1.62,-2.2,-3.4,7,.3),s.box(.24,.07,.06,Z.head,[.21,1.6,-4.2],[-.6,.35,-.2],{b:.02}),s.box(.14,.06,.05,Z.head,[.24,1.38,-4.26],[0,.25,0],{b:.015})}),n.box(.86,.3,.26,e.dark,[0,.74,-4.2],null,{b:.06}),s.box(1.5,.34,1.9,e.dark,[0,1.6,-.86],null,{b:.05}),Ah(s,e,{z0:-1.78,z1:.08,y0:1.75,y1:3.12,wb:.76,wt:.84,rf:.3,rr:-.12,mid:.52,shirt:de("#3a4d63",.9,0,0),hat:e.accent}),Rh(s,e.body,Z.black,{z0:-1.7,z1:.2,w:.96,y:3.13,h:.2,r:.12}),s.sym(()=>s.box(.13,.05,1.7,a,[.74,3.31,-.75],[0,0,-.1],{b:.02})),s.box(.9,.08,.7,Z.black,[0,3.34,-.5],null,{b:.03}),s.box(1.7,.07,.16,Z.black,[0,3.18,.24],null,{b:.03});for(let p of[-.72,-.44,.44,.72])Xi(s,p,3.09,.16);for(let p of[-.7,-.35,.35,.7])Xi(s,p,3.12,-1.68,-1);return Ra(s,.7,3.33,.02),Ch(s,e,.86,2.95,-1.5,.52),pf(s,.68,-1.98,1.7,3.35,.075),s.bar([-.66,1.7,-1.98],[-.66,2.7,-1.98],.1,Z.black,{seg:12}),s.sym(()=>{s.box(.74,.05,1.5,e.body,[r,1.93,-.2],null,{b:.02}),s.box(.74,.05,.62,e.body,[r,1.79,.76],[.5,0,0],{b:.02}),s.box(.74,.05,.8,e.body,[r,1.78,-1.28],[-.4,0,0],{b:.02}),s.box(.05,.5,2,e.dark,[r-.36,1.7,-.2],null,{b:.02}),s.box(.5,.02,1.2,Z.black,[r,1.96,-.2]),mf(s,r+.1,1.62,1.08,1.2);for(let p=0;p<3;p++)s.box(.42,.035,.2,Z.iron,[r+.1,1+p*.28,-1.72+p*.06])}),s.box(1.3,.44,.1,e.body,[0,1.62,.34],[-.08,0,0],{b:.03}),s.box(.66,.18,.03,Z.black,[0,1.64,.4],[-.08,0,0]),{body:s,wheels:d,exhaust:[.68,3.42,-1.82],pivotY:.9,track:{path:l,x:r,bw:o}}}var JM={verdant:yg,bluebell:YM,goliath:ZM,rustler:KM},Eh=new Ze,Jr={},Th=(i,t,e)=>i<t?t:i>e?e:i,hi=i=>Number.isFinite(i)?i:0;function gf(i){let t=new Ys("tractor-"+i.id),e=$M(i),n=(JM[i.id]??yg)(t,i,e);t.build();let s=null,r=null;if(n.track){let{path:E,bw:T}=n.track,A=Math.round(E.len/.17),R=new Ys("lug"),C=R.bone("b");for(let P of[1,-1])C.box(T*.52,.055,.062,Z.tread,[P*T*.235,.03,P>0?0:.03],[0,P*.32,0],{b:.012});C.box(.07,.09,.07,Z.tread,[0,-.07,0],null,{b:.015}),R.build();let L=R.meshes[0].geometry;L.deleteAttribute("skinIndex"),L.deleteAttribute("skinWeight"),r=yh(t.lamps),s=new mn(L,r,A*2),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.instanceMatrix.setUsage(ai),t.group.add(s),t.tris+=L.index.count/3*A*2,n.lugN=A,R.material.dispose()}let o=n.body.obj.position.clone(),a=n.bodyR?.obj.position.clone(),l=n.wheels.map((E,T)=>T*.7),c=[0,0],h=Math.max(...n.wheels.map(E=>Math.abs(E.x))),f=NaN,u=0,m=0,d=0,x=0,p=0,g=0,v=0,M=0,y=new H(...n.exhaust);function S(){let{path:E,x:T}=n.track,A=n.lugN,R=E.len/A;for(let C=0;C<2;C++)for(let L=0;L<A;L++){E.at_(L*R+c[C],Jr);let P=.035;Eh.position.set(C?-T:T,Jr.y+Math.cos(Jr.a)*P,Jr.z+Math.sin(Jr.a)*P),Eh.rotation.set(Jr.a,0,0),Eh.updateMatrix(),s.setMatrixAt(C*A+L,Eh.matrix)}s.instanceMatrix.needsUpdate=!0}let b={group:t.group,rig:t,drawCalls:t.meshes.length+(s?1:0),tris:t.tris,exhaustPoint(E){return t.group.updateWorldMatrix(!0,!1),t.toGroup(n.body.obj,_.copy(y).sub(w),E),E.applyMatrix4(t.group.matrixWorld)},update(E,T){let A=hi(E.x),R=hi(E.z),C=hi(E.yaw),L=hi(E.v),P=hi(E.rpm),N=hi(E.load);d+=T;let I=0,D=0;f===f&&(I=-(Math.sin(C)*(A-f)+Math.cos(C)*(R-u)),D=Math.atan2(Math.sin(C-m),Math.cos(C-m)),Math.hypot(A-f,R-u)>15&&(I=D=0)),f=A,u=R,m=C;let U=1/(1-Th(hi(E.slip),0,.5)*.8),z=hi(E.steer),G=hi(E.artic);for(let rt=0;rt<n.wheels.length;rt++){let _t=n.wheels[rt],vt=I+D*_t.x;_t.k&&(vt/=Math.max(.6,Math.cos(z))),l[rt]=(l[rt]-vt*U/_t.R)%(Fe*2),_t.o.rotation.x=l[rt]}if(s&&(c[0]-=(I+D*n.track.x)*U,c[1]-=(I-D*n.track.x)*U,S()),Math.abs(z)>1e-4){let rt=i.wheelbase/Math.tan(z);for(let _t of n.wheels)_t.k&&(_t.k.rotation.y=-Math.atan(i.wheelbase/(rt-_t.x)))}else for(let rt of n.wheels)rt.k&&(rt.k.rotation.y=0);n.front&&(n.front.obj.rotation.y=-G,t.updateRams());let W=.25+P*.75,q=1+N*.8,O=-.012*N,$=Math.min(T,.033);v+=((O-g)*160-v*14)*$,g+=v*$;let J=Math.sin(d*71.3)*.0011*q*W,Q=Math.sin(d*83.1+1)*.0016*q*W+g,j=Math.sin(d*59.7+2)*.0013*q*W,dt=Th(hi(E.pitch),-.2,.2),xt=-Th(hi(E.roll),-.2,.2);if(n.body.obj.position.set(o.x+J,o.y+Q,o.z),n.body.obj.rotation.set(dt,0,xt+j),n.bodyR&&(n.bodyR.obj.position.set(a.x,a.y+Q*.6,a.z),n.bodyR.obj.rotation.set(dt*.5,0,xt*.8+j*.5)),T>0){let rt=(L-p)/Math.max(T,.001);p=L;let _t=E.brake>.05||Math.abs(L)>.3&&rt*Math.sign(L)<-2.2?1:0;x+=(_t-x)*Math.min(1,T*14),M+=(Th(N*2,0,1)-M)*Math.min(1,T*3)}let st=d*1.5%1;t.lamps.set(.12+x*2.6,.25+M*.9,.25+2.4*Math.max(0,1-Math.abs(st-.2)*9)+1.6*Math.max(0,1-Math.abs(st-.42)*10),.7)},dispose(){s&&(s.geometry.dispose(),r.dispose(),s.dispose()),t.dispose()}},_=new H,w=new H;{let E=n.body.obj;for(;E!==t.group;)w.add(E.position),E=E.parent}return b.update({rpm:.2},0),f=NaN,b}var Nn=Math.PI,Mg={verdant:{low:[.4,.62,.44],top:[0,1.26,.5],arm:[.32,1.42,.76]},bluebell:{low:[.35,.6,.34],top:[0,1.16,.4],arm:[.28,1.32,.66]},goliath:{low:[.49,.64,.74],top:[0,1.34,.8],arm:[.39,1.5,1.06]},rustler:{low:[.44,.62,.62],top:[0,1.3,.68],arm:[.35,1.46,.94]}},Dh=i=>({body:Zs(i.color,.34,0,.2),dark:de(i.dark,.42,.05,.5),hi:Zs(i.color,.28,0,.12)}),_f=(i,t)=>{let e=i.pre;i.pre=e.clone().multiply(new Kt().makeScale(-1,1,1)),t(),i.pre=e},vs=i=>(i.pre=new Kt,i),xf=new Map;function jM(i,t=.27,e=.05,n=.026){let s=`${i.toFixed(3)},${t},${e},${n}`;if(xf.has(s))return xf.get(s);let r=(l,c)=>[0,-c*i,l*t/.27],o=Ks([r(-.05,0),r(.05,.03),r(.2,.13),r(.28,.32),r(.255,.54),r(.13,.76),r(0,.92),r(-.07,1)],11),a=xs(o,Ea(n,e),{up:[1,0,0],crease:.8});return xf.set(s,a),a}function QM(i,t,e,n,s,r,o={}){i.add(jM(s,o.back,o.w),Z.tine,[t,e,n]),i.box(.1,.13,.13,r.dark,[t,e+.03,n],null,{b:.018}),i.add(ms(o.share??.1,.022,.2,{b:.006}),Z.worn,[t,e-s+.035,n-.055*((o.back??.27)/.27)],[.62,0,0]),o.spring&&i.add(we([[-.035,.045],[-.03,.062],[.03,.062],[.035,.045]],10,{closed:!0}),Z.iron,[t,e-.01,n+.09])}function Sg(i,t,e,n,s,r,o,{t:a=.125,rungs:l=5}={}){let c=(e+n)/2,h=Math.abs(n-e),f=(r+o)/2;i.box(h,a,a,t.body,[c,s,r],null,{b:.018}),i.box(h,a,a,t.body,[c,s,o],null,{b:.018}),i.box(h,a*.62,a*.62,t.dark,[c,s-.02,f],null,{b:.012});for(let u=0;u<=l;u++){let m=x=>e+(n-e)*(.03+.94*x/l),d=m(u);i.box(.09,a*.72,o-r,t.body,[d,s,f],null,{b:.014}),u<l&&i.bar([u%2?d:m(u+1),s+.005,r+.04],[u%2?m(u+1):d,s+.005,o-.04],[.07,.07],t.hi)}}function yf(i,t,e,n,s,{w:r=.46,low:o=.62,top:a=1.24,back:l=n+.55}={}){i.sym(()=>{i.add(ci([[e-.07,o-.1],[e+.09,o-.1],[e+.24,a-.05],[e+.2,a+.07],[e+.06,a+.07],[e-.05,o+.16]],.05),t.body,[r-.06,0,0]),i.cyl(.03,.2,Z.steel,[r,o,e],null,10),i.bar([r-.06,o+.04,e+.05],[r-.02,s,n],[.09,.12],t.body),i.bar([r-.1,a-.02,e+.14],[r-.02,s+.05,l],[.07,.09],t.body)}),i.box(r*2-.06,.1,.1,t.body,[0,a,e+.13],null,{b:.02}),i.box(r*2-.06,.1,.1,t.dark,[0,o+.02,e+.06],null,{b:.02}),i.box(.16,.16,.14,t.dark,[0,a+.02,e+.05],null,{b:.03}),i.cyl(.028,.2,Z.steel,[0,a+.03,e+.02],null,10)}var js=(i,t,e,n,s,r)=>{for(let o of s){for(let a of r?[0]:[-.06,.06])i.box(.24,.2,.05,t.dark,[e+(r?.07:-.07),n-.045,o+a],null,{b:.02});r||i.cyl(.042,.24,Z.steel,[e,n,o],[0,Nn/2,0],10)}},Nh=(i,t,e,n)=>{i.box(.22,.1,.05,Z.black,[t,e,n],null,{b:.015}),i.box(.09,.07,.02,Z.red,[t+.05,e,n+.028],null,{b:.006}),i.box(.08,.07,.02,Z.amberRef,[t-.055,e,n+.028],null,{b:.006})},Tg=(i,t,e,n)=>{i.box(.26,.26,.02,Z.white,[t,e,n],null,{b:.005});for(let s=-1;s<=1;s++)i.box(.055,s?.14:.3,.012,Z.redRef,[t+s*.075,e-s*.075,n+.01],[0,0,.785],{b:.003})},Ag=(i,t,e,n)=>{i.box(.24,.12,.14,Z.hydr,[t,e,n],null,{b:.02});for(let s=0;s<4;s++)i.cyl(.018,.05,Z.steel,[t-.08+s*.053,e+.08,n],[0,0,Nn/2],6)};function wg(i,t,e,n){let s=Dh(t),r=Object.fromEntries(t.sections.map(R=>[R.id,R])),o=-t.hitchToWork,a=n?.86:.8,l=a+.17,c=n?.17:.15,h=n?-.62:-.46,f=n?.66:.5,u=(h+f)/2,m=[h,u,f],d=a-.05+.1,x=[],p=[],g=t.furrow.spacing/2,v=Math.floor(t.width/g/2)*2,M=-(v-1)/2*g,y=(R,C,L)=>{for(let P=0;P<v;P++){let N=M+P*g;N<C||N>=L||QM(R,N,a-.05,m[[0,2,1,2][P%4]],d,s,{back:n?.3:.27,w:n?.06:.05,spring:P%2===0,share:n?.13:.1})}},S=de("#6f6c6a",.42,.85,.5),b=(R,C,L)=>{let P=L-C-.16,N=.21,I=(C+L)/2,D=vs(i.bone("roller",R,[I,.19,1.2],!0));for(let U of[-.5,-.17,.17,.5])D.add(we([[-.012,.03],[-.012,N],[.012,N],[.012,.03]],18,{closed:!0}),s.dark,[U*P,0,0]);for(let U=0;U<10;U++){let z=[];for(let G=0;G<=6;G++){let W=U/10*Nn*2+G/6*1.1;z.push([(G/6-.5)*P,Math.cos(W)*N,Math.sin(W)*N])}D.add(xs(z,Ea(.03,.03)),S)}D.cyl(.03,P+.1,Z.iron,[0,0,0],null,8),x.push({o:D.obj,R:N,x:I});for(let U of[-1,1])R.bar([I+U*(P/2+.05),.19,1.2],[I+U*(P/2+.05),a,f],[.03,.09],s.body);R.bar([C+.1,.5,1.02],[L-.1,.5,1.02],[.07,.07],s.body)},_=(R,C,L,P=.31)=>{let N=vs(i.bone("gauge",R,[C,P,L],!0)),I=L>0?L-.22:L+.22;wh(N,P,.2,s.body),x.push({o:N.obj,R:P,x:C});for(let D of[-1,1])R.bar([C+D*.15,P,L],[C+D*.15,a-.02,I],[.03,.09],s.dark);R.bar([C-.17,a-.02,I],[C+.17,a-.02,I],[.09,.09],s.dark),R.bar([C,a-.02,I],[C,a-.02,L>0?f:h],[.09,.09],s.dark)},w=r.C.a,E=r.C.b;Sg(e,s,w+.14,E-.14,a,h,f,{t:c,rungs:8}),y(e,w,E),yf(e,s,o,h,a,{w:.46,top:n?1.34:1.24,back:f}),e.sym(()=>{js(e,s,E,l,[h,f],!1),e.bar([E-.14,a,h],[E-.14,a,f],[.1,c],s.body)}),n&&(b(e,w,-.02),b(e,.02,E),e.sym(()=>e.bar([1.3,a+.04,h],[.36,1.34,o+.14],[.08,.08],s.body))),e.within([0,a+.02,f+.02],[.5,0,0],()=>{let R=n?1.1:.92;e.sym(()=>{e.bar([.36,0,0],[.36,0,R],[.085,.085],s.hi),Nh(e,.24,.09,R+.03)}),e.bar([-.4,0,R],[.4,0,R],[.085,.085],s.hi)}),Ag(e,0,a+.13,u);for(let R of[1,-1])_(e,R*2.55,n?-1.12:-.98);e.sym(()=>e.hose([[.1,a+.2,.02],[.6,a+.26,.06],[1.3,a+.12,.12],[1.7,a+.13,.1]],.016));for(let R of[1,-1])e.hose([[R*.04,a+.15,0],[R*.07,a+.17,-.36],[R*.08,1.36,o+.1],[.06+R*.05,1.2,o-.35]],.018,Z.hose,12);let T=n?{R:1.85/2.79,L:1.85/2.79,R2:1,L2:1}:{R:2.7/2.79,L:3.07/2.79},A={};for(let R of n?["R","R2","L","L2"]:["R","L"]){let C=r[R],L=C.hinge>0?1:-1,P=C.parent?A[C.parent]:e,N=A[R]=i.bone(R,P,[C.hinge,l,0],!0),I=Math.min(Math.abs(C.a),Math.abs(C.b)),D=Math.max(Math.abs(C.a),Math.abs(C.b)),U=R.length===1,z=U?c:c*.9,G=n&&U?D-.14:D-.06,W=()=>{Sg(N,s,I+.14,G,a,h,f,{t:z,rungs:U?5:4});for(let Q of[I+.14,G-.02])N.bar([Q,a,h],[Q,a,f],[.1,z],s.body);js(N,s,I,l,[h,f],!0),N.add(ci([[-.1,a],[.1,a],[.06,l+.1],[-.06,l+.1]],.14),s.dark,[I+.42,0,u]),n&&U&&js(N,s,D,l,[h,f],!1),(!n||!U)&&(N.box(.03,.12,.12,Z.amberRef,[D-.03,a,f-.2]),Tg(N,D-.24,a+.17,f+.09),N.box(.03,.4,.04,s.dark,[D-.24,a+.1,f+.06])),N.hose([[I-.12,a+.12,f-.14],[I+.05,l+.1,f-.14],[I+.35,a+.1,f-.14],[I+1.6,a+.08,f-.14]],.014)};L<0?_f(N,W):W();let q=L>0?I:-D,O=L>0?D:-I;y(N,q,O),n&&b(N,q,O),(!n||!U)&&_(N,L*(D-.95),n?-1.1:-.96,.29);let $=L*(I-(U?1.75:1.6)),J=C.parent?r[C.parent].hinge:0;P.box(.14,.14,.16,s.dark,[$,a+.08,u],null,{b:.03}),i.ram(P,[$-J,a+.1-(C.parent?l:0),u],N,[L*.42,.07,u],U?1.3:1.15,U?.062:.052),p.push({id:R,o:N.obj,k:T[R]*L})}return{wings:p,spins:x,lift:n?.95:.9,tilt:.055,low:[.46,.62,0],top:[0,n?1.37:1.27,.02]}}function t2(i,t,e){let n=Dh(t),s=.74,r=t.furrow.spacing,o=[],a=[],l=.31,c=l-.09,h=-.78,f=.8,u=.22,m=[-.98,.34,1],d=we([[-.052,0],[-.05,.08],[-.02,.2],[.05,l],[.056,l-.012],[-.006,.19],[-.034,.075],[-.036,0]],20,{crease:.5}),x=we([[-.1,0],[-.1,.05],[-.06,.036],[.06,.036],[.1,.05],[.1,0]],9),p=xs(Ks([[0,0,0],[0,.03,.16],[0,-.16,.2],[0,-.34,.1],[0,-.44,0]],8),Ea(.026,.06),{up:[1,0,0]}),g=(_,w,E,T,A)=>{let R=(w+E)/2,C=E-w,L=Math.round(C/r),P=I=>(I-(L-1)/2)*(C/L),N=vs(i.bone("gang",_,[R,c,T],!0));N.obj.rotation.order="YXZ",N.obj.rotation.y=A*u;for(let I=0;I<L;I++)N.add(d,I%2?Z.worn:Z.steel,[P(I),0,0],null,[A,1,1]),I<L-1&&N.add(x,Z.iron,[P(I)+C/L/2,0,0]),N.box(.012,.05,.12,Z.iron,[P(I)-A*.04,.09,0],[I,0,0],{b:.003});N.cyl(.024,C*.98,Z.iron,[0,0,0],null,6);for(let I of[-1,1])N.cyl(.05,.05,Z.steel,[I*C*.485,0,0],null,6);o.push({o:N.obj,R:l,x:R}),_.within([R,0,T],[0,A*u,0],()=>{_.box(C*.98,.13,.13,n.body,[0,s-.06,0],null,{b:.018});for(let I of[-.36,.36])_.add(p,n.dark,[I*C,s-.09,0]),_.box(.09,.09,.11,Z.iron,[I*C,c,0],null,{b:.02});for(let I=0;I<L;I++)_.bar([P(I)+A*.09,s-.1,.09],[P(I)+A*.03,l+.02,.17],[.045,.012],n.dark)})},v=(_,w,E)=>{let T=(w+E)/2,A=E-w,R=Math.max(2,Math.round(A/.95));for(let C of[-.98,-.3,.34,1])_.box(A,.11,.11,n.body,[T,s+.06,C],null,{b:.016});for(let C=0;C<=R;C++)_.box(.1,.1,2.05,n.body,[w+A*(.03+.94*C/R),s+.04,.01],null,{b:.016})};v(e,-2.08,2.08),g(e,-2.12,-.04,h,1),g(e,.04,2.12,h,-1),g(e,-2.12,-.04,f,-1),g(e,.04,2.12,f,1);let M=s+.2;e.sym(()=>{js(e,n,2.2,M,m,!1),e.bar([1,s+.1,-.98],[.42,1.5,-.62],[.09,.09],n.body),e.bar([.42,1.5,-.62],[1,s+.1,.34],[.07,.07],n.body),Nh(e,1.5,s+.16,1.07)}),e.box(.96,.12,.12,n.dark,[0,1.5,-.62],null,{b:.02}),Ag(e,0,1.63,-.62);for(let _ of["R","L"]){let w=t.sections.find(L=>L.id===_),E=w.hinge>0?1:-1,T=i.bone(_,e,[w.hinge,M,0],!0),A=E>0?2.24:-4.98,R=E>0?4.98:-2.24,C=()=>{v(T,2.34,4.94),js(T,n,2.2,M,m,!0),T.add(ci([[-.1,s],[.1,s],[.05,M+.26],[-.05,M+.26]],.14),n.dark,[2.85,0,-.62]),T.box(.03,.1,.14,Z.amberRef,[4.96,s+.05,.6]),Tg(T,4.7,s+.22,1.08),T.box(.03,.3,.04,n.dark,[4.7,s+.16,1.05])};E<0?_f(T,C):C(),g(T,A,R,h,-E),g(T,A,R,f,E),i.ram(e,[E*.52,1.46,-.62],T,[E*.65,.2,-.62],1.5,.055),a.push({id:_,o:T.obj,k:E})}let y=vs(i.bone("axle",e,[0,s,-.52],!0));y.cyl(.07,2.6,Z.chassis,[0,0,0],null,12),y.sym(()=>{for(let _ of[.62,1.12])y.bar([_,0,0],[_,0,.8],[.09,.13],n.dark);y.cyl(.04,.6,Z.iron,[.87,0,.8],null,8)});for(let _ of[1,-1]){let w=i.bone("tw",y,[_*.87,0,.8]);wh(w,.38,.32,n.hi),o.push({o:w.obj,R:.38,x:_*.87,road:!0})}let S=Math.hypot(t.hitchToWork-.98,.26),b=vs(i.bone("drawbar",e,[0,s,-.98],!0));b.sym(()=>{b.bar([.95,0,0],[.09,0,-S+.42],[.13,.16],n.body),b.cyl(.05,.24,Z.steel,[.95,0,0],null,10)}),b.box(1.05,.1,.1,n.body,[0,0,-S*.38],null,{b:.02}),b.box(.22,.17,.5,n.dark,[0,0,-S+.3],null,{b:.03}),b.add(we([[-.03,.04],[-.03,.09],[.03,.09],[.03,.04]],14,{closed:!0}),Z.iron,[0,0,-S],[0,0,Nn/2]),b.bar([.2,-.36,-S+.75],[.2,.34,-S+.75],.04,Z.iron),b.box(.18,.02,.18,Z.iron,[.2,-.36,-S+.75]),b.box(.3,.2,.36,Z.plastic,[0,.17,-S+1],null,{b:.04});for(let _ of[1,-1])b.hose([[_*.05,.1,-S+1],[_*.05,.42,-S+.5],[_*.05,.55,-S],[.1+_*.05,.6,-S-.45]],.018);return{wings:a,spins:o,lift:.4,tilt:0,trailed:!0,axle:y.obj,axleY:s,axleL:.8,wheelR:.38,drawbar:b.obj,dbAt:[0,s,-.98],pin:.48}}function e2(){let e=(a,l,c)=>[.05+.5*Math.pow(a,1.25)+l*(-.13+.46*a*a)+.1*l*l*a-c*.8,.02+l*(.62-.1*a)+.16*a*a*(1-l)-c*.15,-.02+1.02*a-l*.03*(1-a)+.1*l*a+c*.4],n=[],s=[],r=(a,l,c)=>a*13*8+l*8+c;for(let a of[0,1])for(let l=0;l<=12;l++)for(let c=0;c<=7;c++)n.push(...e(l/12,c/7,a*.022));let o=(a,l,c,h)=>s.push(a,l,c,a,c,h);for(let a=0;a<12;a++)for(let l=0;l<7;l++)o(r(0,a,l),r(0,a,l+1),r(0,a+1,l+1),r(0,a+1,l)),o(r(1,a,l),r(1,a+1,l),r(1,a+1,l+1),r(1,a,l+1));for(let a=0;a<12;a++)o(r(0,a,0),r(0,a+1,0),r(1,a+1,0),r(1,a,0)),o(r(0,a,7),r(1,a,7),r(1,a+1,7),r(0,a+1,7));for(let a=0;a<7;a++)o(r(0,0,a),r(1,0,a),r(1,0,a+1),r(0,0,a+1)),o(r(0,12,a),r(0,12,a+1),r(1,12,a+1),r(1,12,a));return wa(n,s,.7)}function n2(i,t,e){let n=Dh(t),s=-t.hitchToWork,r=1,o=.2,a=[],l=e2();yf(e,n,s,s+.5,r,{w:.42,top:1.3,back:s+.6}),e.box(.56,.5,.34,n.dark,[0,r,s+.52],null,{b:.06}),e.cyl(.17,.36,Z.iron,[0,r,s+.78],[0,Nn/2,0],18);let c=vs(i.bone("roll",e,[0,r,0],!0));c.bar([0,0,s+.86],[0,0,.5],[.2,.2],n.body),c.cyl(.2,.1,n.dark,[0,0,s+.96],[0,Nn/2,0],18);let h=v=>[1.6-.8*v,-1.42+.74*v],[f,u]=h(-.45),[m,d]=h(4.5);c.bar([f,0,u],[m,0,d],[.2,.2],n.body),c.bar([.02,0,s+1],[1.55,0,-1.36],[.11,.14],n.hi),c.bar([0,0,-.75],[-.75,0,.72],[.09,.12],n.hi);let x=()=>{for(let v=0;v<5;v++){let[M,y]=h(v),S=-r-o,b=r+o;c.within([M-.36,S,y-.42],null,()=>{c.add(l,Z.worn),c.box(.07,.09,.42,Z.iron,[.06,.035,-.02],[.12,.12,0],{b:.02}),c.box(.035,.14,.78,Z.steel,[-.02,.1,.46],null,{b:.01}),c.add(xs(Ks([[.02,.26,.2],[.02,.6,.16],[.08,.92,.2],[.2,b-.12,.34],[.36,b-.02,.42]],8),Ea(.09,.2,.02),{up:[1,0,0]}),n.body),c.bar([.03,.44,.26],[.33,.42,.62],[.04,.05],n.dark),c.box(.26,.3,.26,n.dark,[.36,b-.01,.42],[0,-.82,0],{b:.03})}),c.within([M-.2,S+.36,y-.86],null,()=>c.add(l,Z.steel,[0,0,0],null,[.42,.42,.42])),c.bar([M-.17,S+.55,y-.72],[M+.02,-.08,y-.1],[.05,.08],n.dark)}};x(),c.mirrorY(x);let p=i.bone("pend",c,[m+.1,0,d-.05]);p.box(.14,.2,.2,n.dark,[0,0,0],null,{b:.03}),p.bar([0,0,0],[0,-r+.36,.42],[.08,.12],n.dark);let g=i.bone("dw",p,[.18,-r+.36,.42]);wh(g,.36,.24,n.hi),a.push({o:g.obj,R:.36,x:0}),Nh(c,m,0,d+.14);for(let v of[1,-1])i.ram(e,[v*.3,r+.42,s+.66],c,[-v*.13,.02,s+1.04],.36,.045),e.box(.1,.24,.1,n.dark,[v*.3,r+.34,s+.58],null,{b:.02}),e.hose([[v*.1,r+.4,s+.6],[v*.09,1.52,s+.2],[.08+v*.06,1.25,s-.4]],.018);return{wings:[],spins:a,lift:.9,tilt:.03,low:[.42,.62,0],top:[0,1.33,.02],roll:c.obj,pend:p.obj,flipLift:.62}}function i2(i,t,e){let n=Dh(t),s=-t.hitchToWork,r=[],o=[],a=[],l=.42,c=.25,h=.72,f=l+.3,u=(d,x,p)=>{let g=p-x-.06,v=vs(i.bone("packer",d,[(x+p)/2,c-.02,h],!0)),M=Math.round(g/.115);v.cyl(c*.78,g,Z.iron,[0,0,0],null,22);let y=we([[-.028,c*.77],[-.01,c],[.01,c],[.028,c*.77]],26),S=ms(.05,.035,.05,{b:.008});for(let b=0;b<M;b++){let _=(b-(M-1)/2)*g/M;v.add(y,Z.steel,[_,0,0]);for(let w=0;w<8;w++){let E=(w/8+b%4/32)*Nn*2;v.add(S,Z.worn,[_,Math.cos(E)*c,Math.sin(E)*c],[E,0,0])}}r.push({o:v.obj,R:c,x:(x+p)/2})},m=(d,x,p)=>{let g=(x+p)/2,v=p-x,M=b=>[[b,l-.08,-.3],[b,l+.02,-.33],[b,l+.13,-.2],[b,l+.13,.2],[b,l+.02,.33],[b,l-.08,.3]];d.add(Ge([M(x+.02),M(p-.02)],{crease:.3}),n.body),d.box(v-.06,.12,.14,n.dark,[g,l+.24,.02],null,{b:.02});for(let b=0;b<=3;b++)d.box(.05,.14,.42,n.dark,[x+.08+(v-.16)*b/3,l+.17,0],null,{b:.012});let y=Math.round(v/.25);for(let b=0;b<y;b++)d.cyl(.05,.03,Z.iron,[x+.125+b*.25,l+.14,b%2?.1:-.1],[0,0,Nn/2],8);for(let b of[x+.03,p-.03])d.add(ci([[-.42,.03],[.42,.03],[.5,l],[.25,l+.1],[-.3,l+.1],[-.46,l-.12]],.022),n.dark,[b,0,0]),d.add(ci([[.1,l+.02],[h-.02,c+.1],[h+.07,c-.02],[h+.02,c-.1],[.1,l-.12]],.035),n.body,[b,0,0]);d.box(v-.1,.07,.07,n.body,[g,l+.1,h+.3],null,{b:.012});for(let b of[x+.2,p-.2])d.bar([b,l+.1,h+.3],[b,l+.16,.22],[.05,.07],n.body);d.box(v-.1,.16,.025,n.dark,[g,.16,.42],[.12,0,0]);let S=Math.round(v/.12);for(let b=0;b<S;b++)d.box(.055,.17,.016,n.dark,[x+.08+b*(v-.16)/(S-1),l-.03,h+.27],[-.35,0,0],{b:.004});for(let b=0;b<y;b++){let _=vs(i.bone("rotor",d,[x+v*(b+.5)/y,l-.1,0],!0));_.box(.2,.05,.07,Z.iron,[0,0,0],null,{b:.012});for(let w of[-1,1])_.box(.07,.38,.018,Z.worn,[w*.085,-.2,0],null,{b:.005});o.push({o:_.obj,d:b%2?1:-1})}};m(e,-1.5,1.5),u(e,-1.5,1.5),yf(e,n,s,-.12,f,{w:.44,top:1.2,back:.2}),e.box(.42,.36,.4,Z.chassis,[0,l+.42,-.1],null,{b:.07}),e.cyl(.2,.06,Z.iron,[0,l+.42,-.32],[0,Nn/2,0],16),e.bar([-1.3,l+.42,-.02],[1.3,l+.42,-.02],.055,Z.black,{seg:12}),e.box(.9,.02,.3,n.hi,[0,l+.34,.34],[.2,0,0]),e.sym(()=>{e.box(.2,.24,.26,n.dark,[1.28,l+.38,0],null,{b:.04}),js(e,n,1.5,f,[-.2,.2],!1),e.box(.12,.24,.5,n.body,[1.38,l+.17,0],null,{b:.03}),Nh(e,1.12,l+.2,h+.36),e.bar([.36,1.2,s+.16],[1.2,l+.3,.02],[.06,.08],n.body)});for(let d of["R","L"]){let x=t.sections.find(S=>S.id===d),p=x.hinge>0?1:-1,g=i.bone(d,e,[x.hinge,f,0],!0),v=p>0?1.5:-3,M=p>0?3:-1.5;m(g,v,M),u(g,v,M);let y=()=>{js(g,n,1.5,f,[-.2,.2],!0),g.box(.2,.22,.26,n.dark,[1.78,l+.32,0],null,{b:.04}),g.box(.025,.1,.1,Z.amberRef,[2.99,l+.05,.2])};p<0?_f(g,y):y(),i.ram(e,[p*.62,l+.56,.17],g,[p*.42,.14,.17],.72,.045),e.box(.1,.34,.1,n.dark,[p*.62,l+.4,.17],null,{b:.02}),a.push({id:d,o:g.obj,k:p})}return{wings:a,spins:r,rotors:o,lift:.8,tilt:.05,low:[.44,.62,0],top:[0,1.23,.02],pto:[0,l+.42,-.36]}}var Eg={talon16:(i,t,e)=>wg(i,t,e,!1),leviathan24:(i,t,e)=>wg(i,t,e,!0),ripsaw10:t2,heritage5:n2,featherbed6:i2},s2={cultivator:"talon16",disc:"ripsaw10",plow:"heritage5",tiller:"featherbed6"},vf=()=>new H,Lh=(i,t,e)=>i<t?t:i>e?e:i,Kn=(i,t=0)=>Number.isFinite(i)?i:t;function bf(i,t){let e=new Ys("implement-"+i.id),n=e.bone("frame"),s=(Eg[i.id]??Eg[s2[i.kind]])(e,i,n),r=Mg[t?.id]??Mg.verdant,o=t?.rearAxleToHitch??1.25,a=s.trailed?null:{r:e.link("low",[.06,.1],Z.iron,.05),l:e.link("low",[.06,.1],Z.iron,.05),t:e.link("top",.032,Z.steel,.045),tb:e.link("topb",.048,Z.redRef,0),rr:e.link("rod",.024,Z.steel,.03),rl:e.link("rod",.024,Z.steel,.03)},l=s.pto?e.link("pto",.06,Z.black,0):null;e.build();let c=vf(),h=vf(),f=vf(),u={x:0,z:0,c:1,s:0},m=new H(0,0,-1),d=e.lamps,x=s.spins.map((P,N)=>N*.9);d.set(.12,0,0,0);let p=r.top,g=[0,r.top[1]-.46,r.top[2]+.1],v=NaN,M=0,y=0,S=0,b=NaN,_=0,w=0,E=0,T=0,A=(P,N,I)=>{let D=P[0]*N,U=P[2];return I.set(u.x+D*u.c+U*u.s,P[1],u.z-D*u.s+U*u.c)},R=(P,N,I)=>e.toGroup(n.obj,I.set(P[0]*N,P[1],-i.hitchToWork+P[2]),I),C={group:e.group,rig:e,drawCalls:e.meshes.length,tris:e.tris,update(P,N,I){S+=I;let D=Math.min(I,.033),U=Kn(P.x),z=Kn(P.z),G=Kn(P.yaw),W=Kn(N?.v),q=Lh(Kn(P.lower),0,1),O=1-q,$=0,J=0;v===v&&($=-(Math.sin(G)*(U-v)+Math.cos(G)*(z-M)),J=Math.atan2(Math.sin(G-y),Math.cos(G-y)),Math.hypot(U-v,z-M)>15&&($=J=0)),v=U,M=z,y=G;let Q=Kn(N?.x)-U,j=Kn(N?.z)-z,dt=Math.cos(G),xt=Math.sin(G),st=Kn(N?.yaw)-G,rt=-(i.hitchToWork+o);u.x=Q*dt-j*xt,u.z=Q*xt+j*dt,u.c=Math.cos(st),u.s=Math.sin(st),(!N||Math.hypot(u.x,u.z)>i.hitchToWork+o+1)&&(u.x=0,u.z=rt,u.c=1,u.s=0);let _t=0;if(s.roll){let wt=Lh(Kn(P.flip,1),0,1),Et=Nn*L(P.side===-1?-1:1,wt);_t=Math.sin(Math.abs(Math.sin(Et))*Nn/2)*s.flipLift,s.roll.rotation.z=Et,s.pend.rotation.z=-Et}let vt=O*(.65+.35*O*(3-2*O))*s.lift+_t;b!==b||I===0?(b=vt,_=0):(_+=((vt-b)*900-_*34)*D,b+=_*D);let It=P.working?Math.min(1,Math.abs(W)/8):0;n.obj.position.y=Math.max(-.05,b)+(Math.sin(S*47)+Math.sin(S*29.3))*.004*It,n.obj.rotation.set(-O*s.tilt+Math.sin(S*37)*.0016*It,0,Math.sin(S*23.7)*.0012*It);for(let wt of s.wings){let Et=P.wings?.[wt.id];Et&&(wt.o.rotation.z=wt.k*Kn(Et.ref??Et.angle)+Math.sign(wt.k)*(Kn(Et.flex)+Math.sin(S*33+wt.k)*.0018*It))}let Ct=Lh(1-O*2.2,0,1);for(let wt=0;wt<s.spins.length;wt++){let Et=s.spins[wt];x[wt]=(x[wt]-($+J*Et.x)*(Et.road?1:Ct)/Et.R)%(Nn*2),Et.o.rotation.x=x[wt]}if(s.rotors){T=(T+I*(3+15*q)*(.3+Kn(N?.rpm)*.9))%(Nn*2);for(let wt=0;wt<s.rotors.length;wt++)s.rotors[wt].o.rotation.y=T*s.rotors[wt].d+wt%2*Nn/2}if(s.trailed){let wt=n.obj.position.y;s.axle.rotation.x=Math.asin(Lh((s.axleY+wt-s.wheelR)/s.axleL,-1,1)),c.set(u.x+o*u.s,s.pin,u.z+o*u.c),f.set(s.dbAt[0],s.dbAt[1]+wt,s.dbAt[2]),s.drawbar.quaternion.setFromUnitVectors(m,c.sub(f).normalize())}else{for(let wt=-1;wt<=1;wt+=2)A(r.low,wt,c),R(s.low,wt,h),e.placeLink(wt>0?a.r:a.l,c,h),f.lerpVectors(c,h,.6),A(r.arm,wt,c),e.placeLink(wt>0?a.rr:a.rl,c,f);A(p,1,c),R(s.top,1,h),e.placeLink(a.t,c,h),f.lerpVectors(c,h,.72),c.lerp(h,.24),e.placeLink(a.tb,c,f),l&&(A(g,1,c),e.toGroup(n.obj,h.set(s.pto[0],s.pto[1],s.pto[2]),h),e.placeLink(l,c,h))}if(e.updateRams(),I>0){let wt=(W-w)/Math.max(I,.001);w=W;let Et=Math.abs(W)>.3&&wt*Math.sign(W)<-2.2?1:0;E+=(Et-E)*Math.min(1,I*14),d.x=.12+E*2.4}},dispose(){e.dispose()}};function L(P,N){let I=N*N*(3-2*N);return P>0?1-I:I}return C.update({wings:Object.fromEntries(i.sections.filter(P=>P.hinge!=null).map(P=>[P.id,{angle:P.foldAngle,flex:0}])),lower:0,side:1,flip:1},null,0),v=NaN,C}var Qs=12,r2=0,Mf=1,Rg=2,o2=0,a2=1,Cg=`
attribute vec4 iA, iB, iC; uniform float uTime; varying vec3 vCol; varying float vA;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
`,l2=Cg+`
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
}`,c2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vCol, vN; varying float vA, vGlow;
void main(){ vec3 n = normalize(vN); float d = dot(n, uSun); vec3 L = uSunCol * (max(d, 0.0) * 0.8 + 0.2 * abs(d)) + mix(uGnd, uSky, n.y * 0.5 + 0.5);
  gl_FragColor = vec4(vCol * (L * 0.3183 + vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,h2=Cg+`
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
}`,u2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying vec2 vUv; varying float vA, vH, vSeed;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float r = length(vUv) * 2.0; if (r > 1.0 || vA <= 0.0) discard; float n = n2(vUv * 5.0 + vSeed * 37.0) * 0.65 + n2(vUv * 11.0 - vSeed * 19.0) * 0.35;
  float a = vA * vH * smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
  gl_FragColor = vec4(vCol * (uSunCol * 0.62 + uSky) * 0.3183, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Fh=class{constructor(t,e,n,s){this.cap=e,this.data=new Float32Array(e*Qs),this.buf=new Ko(this.data,Qs,1),this.buf.setUsage(ai);let r=this.geo=new On;r.setAttribute("position",t.attributes.position),t.attributes.normal&&r.setAttribute("normal",t.attributes.normal),t.index&&r.setIndex(t.index),r.setAttribute("iA",new En(this.buf,4,0)),r.setAttribute("iB",new En(this.buf,4,4)),r.setAttribute("iC",new En(this.buf,4,8)),r.instanceCount=0,this.mesh=new me(r,n),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=s,this.mesh.name="fx",this.head=0,this.high=0,this.from=0,this.pending=0,this.dieAt=-1,this.r0={start:0,count:0},this.r1={start:0,count:0},this.clear()}clear(){for(let t=0;t<this.cap;t++)this.data[t*Qs+3]=-1e6;this.head=this.high=this.from=this.pending=0,this.dieAt=-1,this.buf.updateRanges.length=0,this.buf.needsUpdate=!0,this.geo.instanceCount=0,this.mesh.visible=!1}add(t,e,n,s,r,o,a,l,c,h,f,u){let m=this.data,d=this.head*Qs;m[d]=t,m[d+1]=e,m[d+2]=n,m[d+3]=s,m[d+4]=r,m[d+5]=o,m[d+6]=a,m[d+7]=l,m[d+8]=c,m[d+9]=h,m[d+10]=f,m[d+11]=u,this.head=(this.head+1)%this.cap,this.pending<this.cap&&this.pending++,this.high<this.cap&&this.high++,s+l>this.dieAt&&(this.dieAt=s+l)}flush(t){if(this.pending){let e=this.buf.updateRanges;e.length=0;let n=this.from+this.pending;this.r0.start=this.from*Qs,this.r0.count=(Math.min(n,this.cap)-this.from)*Qs,e.push(this.r0),n>this.cap&&(this.r1.start=0,this.r1.count=(n-this.cap)*Qs,e.push(this.r1)),this.buf.needsUpdate=!0,this.from=this.head,this.pending=0,this.geo.instanceCount=this.high}this.mesh.visible=t<this.dieAt}dispose(){this.geo.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}};function Ig({scene:i,quality:t="high"}){let e=t!=="low",n=e?1:.4,s=Math.random,r={uTime:{value:0},uSun:{value:new H(.25,.93,-.27)},uSunCol:{value:new Wt(3,2.85,2.6)},uSky:{value:new Wt(.75,.85,1)},uGnd:{value:new Wt(.4,.3,.2)}},o=new Vo(.62,0);{let L=o.attributes.position;for(let P=0;P<L.count;P++){let N=L.getX(P),I=L.getY(P),D=L.getZ(P);L.setXYZ(P,N*(1+I*.25),I*(1-N*.3),D*(1+N*.35))}o.computeVertexNormals()}let a=new zi(1,1),l=new Fh(o,e?4096:1300,new He({uniforms:r,vertexShader:l2,fragmentShader:c2}),1),c=new Fh(a,e?640:180,new He({uniforms:r,vertexShader:h2,fragmentShader:u2,transparent:!0,depthWrite:!1}),6);i.add(l.mesh,c.mesh);let h=0,f=1/60,u=NaN,m=0,d=0,x=-9,p=0,g=0,v=0,M=0,y=0,S=null,b=null,_=0,w=Array.from({length:4},()=>({t:0,dur:0,x:0,z:0,carry:0}));function E(){_++,i.traverse(L=>{L.isDirectionalLight&&(!S||L.intensity>S.intensity)&&(S=L),L.isHemisphereLight&&(b=L)})}let T=(L,P,N,I,D,U,z=1)=>{let G=s();l.add(L,P,N,h-s()*f,I,D,U,.4+s()*.5,(.028+.075*G*G*G)*z,r2,s(),s())},A=(L,P,N,I,D,U,z,G,W=1)=>l.add(L,P,N,h-s()*f,I,D,U,G,(.07+s()*.09)*W,z,s(),s()),R=(L,P,N,I,D,U,z,G,W)=>c.add(L,P,N,h-s()*f,I,D,U,z,G,o2,s(),W),C={emitSoil(L,P,N,I,D,U,z=.6){let G=-Math.sin(N),W=-Math.cos(N),q=Math.cos(N),O=-Math.sin(N),$=u===u&&h-x<.25,J=$?(L-u)*G+(P-m)*W:D*f,Q=$?Math.atan2(Math.sin(N-d),Math.cos(N-d)):0;Math.abs(J)>8&&(J=0,Q=0),u=L,m=P,d=N,x=h;let j=U?U.length:0,dt=Math.min(1.25,Math.abs(D)/9),xt=.25+.75*dt;if(!(J<=0&&Q===0))for(let st=0;st<(j||1);st++){let rt=j?U[st].a:-I/2,_t=j?U[st].b:I/2,vt=_t-rt,It=(rt+_t)/2,Ct=Math.max(0,J+Q*It)*vt;p+=Ct*15*n*xt,g+=Ct*1.15*n*xt,v+=Ct*2.6*n*z*xt;let wt=()=>{let at=rt+s()*vt;return s()*Math.max(.001,Math.abs(J)+Math.abs(Q)*I*.5)<=Math.max(0,J+Q*at)?at:rt+s()*vt},Et=Math.min(p|0,160*n+20);for(p=p>Et+1?0:p-Et;Et-- >0;){let at=wt(),bt=s()*.7-.1,ft=s()*J,Lt=(.7+s()*s()*2.6)*xt,Tt=(s()-.5)*1.7*xt,V=D*(.02+s()*.2);T(L+q*at-G*(bt+ft),.04+s()*.08,P+O*at-W*(bt+ft),G*V+q*Tt,Lt,W*V+O*Tt)}for(Et=Math.min(g|0,14),g=g>Et+1?0:g-Et;Et-- >0;){let at=wt(),bt=.3+s()*.8+s()*J,ft=D*.1;R(L+q*at-G*bt,.12+s()*.12,P+O*at-W*bt,G*ft+(s()-.5)*.6,.12+s()*.3*xt,W*ft+(s()-.5)*.6,.8+s()*.9,.6+s()*.7,(.08+s()*.12)*xt)}for(Et=Math.min(v|0,60),v=v>Et+1?0:v-Et;Et-- >0;){let at=wt(),bt=-.5+s()*.5,ft=D*(.1+s()*.25);A(L+q*at-G*bt,.25+s()*.4,P+O*at-W*bt,G*ft+(s()-.5)*1.6,.8+s()*2*xt,W*ft+(s()-.5)*1.6,Mf,.5+s()*.6,.85)}}},emitExhaust(L,P,N,I=0){let D=Math.max(0,I-y);y+=(I-y)*Math.min(1,f*2.5);let U=Math.min(1,I*.55+D*1.1);M+=f*(7+26*U)*(e?1:.6);let z=Math.min(M|0,4);for(M-=M|0;z-- >0;)c.add(L+(s()-.5)*.05,P,N+(s()-.5)*.05,h-s()*f,(s()-.5)*.35,1.3+2.4*U+s()*.5,(s()-.5)*.35,.55+.5*s()+.35*U,.16+.08*U,a2,s(),.05+.24*U*U)},burst(L,P,N,I){if(L==="drop"){let D=I&&I.width,U=I?.yaw??0,z=D?I.width:5,G=Math.cos(U),W=-Math.sin(U),q=Math.round((90+z*16)*n),O=Math.round((8+z*1.8)*n);for(let $=0;$<q;$++){let J=(s()-.5)*z,Q=s()*6.283,j=.5+s()*1.7,dt=D?G*J:Math.cos(Q)*s()*2,xt=D?W*J:Math.sin(Q)*s()*2;T(P+dt,.05,N+xt,Math.cos(Q)*j,1.2+s()*2.6,Math.sin(Q)*j,1.25)}for(let $=0;$<O;$++){let J=(s()-.5)*z,Q=s()*6.283,j=.7+s()*1.1,dt=D?G*J:Math.cos(Q),xt=D?W*J:Math.sin(Q);R(P+dt,.15,N+xt,Math.cos(Q)*j,.25+s()*.4,Math.sin(Q)*j,.8+s()*.8,.6+s()*.6,.12+s()*.1)}}else if(L==="perfect"){let D=Math.round(150*Math.max(.55,n));for(let U=0;U<D;U++){let z=s()*6.283,G=.8+s()*3.4,W=s()*1;A(P+Math.cos(z)*W,.3,N+Math.sin(z)*W,Math.cos(z)*G,3.2+s()*3.8,Math.sin(z)*G,U%4?Rg:Mf,1.5+s()*1.1,1.35)}}else if(L==="complete"){let D=w[0];for(let U of w)if(U.t>=U.dur){D=U;break}D.t=0,D.dur=3.2,D.x=P,D.z=N,D.carry=0}},update(L,P){L=Math.min(L,.5),h+=L,L>0&&(f=Math.min(L,.1)),h>2e3&&C.reset(),!S&&_<20&&E(),S&&(r.uSun.value.copy(S.position).sub(S.target.position).normalize(),r.uSunCol.value.copy(S.color).multiplyScalar(S.intensity)),b&&(r.uSky.value.copy(b.color).multiplyScalar(b.intensity),r.uGnd.value.copy(b.groundColor).multiplyScalar(b.intensity));for(let N of w)if(N.t<N.dur){let I=N.t/N.dur;N.t+=L,N.carry+=L*420*Math.max(.5,n)*(1-I*.75);let D=Math.min(N.carry|0,60);for(N.carry-=N.carry|0;D-- >0;){let U=s()*6.283,z=2.5+(4+14*I)*Math.sqrt(s()),G=3+s()*4.2;A(N.x+Math.cos(U)*z,.2,N.z+Math.sin(U)*z,Math.cos(U)*.9+(s()-.5),G,Math.sin(U)*.9+(s()-.5),s()<.55?Rg:Mf,2+s()*1.6,1.5)}}r.uTime.value=h,l.flush(h),c.flush(h)},reset(){h=0,u=NaN,x=-9,p=g=v=M=y=0;for(let L of w)L.t=L.dur=0;l.clear(),c.clear()},stats(){return{solids:l.high,soft:c.high,drawCalls:2}},dispose(){l.dispose(),c.dispose(),o.dispose(),a.dispose()}};return C}var d2={width:.7,widthFar:.6,dash:1.7,duty:.6,alpha:.95,calm:0,open:.72,cueFrom:2.6,lift:3.2},Gn=d2,Uh=Nd,jr=420,f2=`
attribute vec2 aUv; attribute vec3 aP; uniform float uLift; varying vec2 vUv; varying vec3 vP; varying vec2 vW;
void main(){
  vUv = aUv; vP = aP; vW = position.xz;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mv;
  // same place on screen, a little nearer in depth: reads over 0.6 m of wheat, still hidden by the tractor and towers
  vec4 near = projectionMatrix * vec4(mv.xyz * (1.0 - uLift / max(length(mv.xyz), uLift * 2.0)), 1.0);
  clip.z = near.z / near.w * clip.w;
  gl_Position = clip;
}`,p2=`
uniform float uAlpha, uDash, uDuty; varying vec2 vUv; varying vec3 vP; varying vec2 vW;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){
  float ax = abs(vUv.x), gold = vP.x;
  float grain = n2(vW * 7.0) * 0.6 + n2(vW * 19.0) * 0.4;                      // chalk is never solid
  float core = 1.0 - smoothstep(0.55, 0.74, ax + (grain - 0.5) * 0.2);
  float shell = 1.0 - smoothstep(0.84, 1.0, ax);
  float f = fract(vUv.y / uDash), dash = mix(1.0, smoothstep(0.0, 0.07, f) * (1.0 - smoothstep(uDuty - 0.07, uDuty, f)), vP.z);
  vec3 chalk = mix(vec3(1.0, 0.97, 0.88), vec3(0.92, 0.43, 0.025), gold) * (0.88 + 0.24 * grain);
  vec3 col = mix(vec3(0.05, 0.03, 0.02), chalk, core);
  float a = vP.y * dash * uAlpha * max(core * (0.78 + 0.22 * grain), shell * 0.45);
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Qr=(i,t,e,n,s)=>i+(t-i)*(1-Math.exp(-e/(t>i?n:s))),qi=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Pg({scene:i,quality:t="high"}){let e=new Float32Array(jr*12),n=new Float32Array(jr*8),s=new Float32Array(jr*12),r=new Uint16Array(jr*6);for(let $=0;$<jr;$++)r.set([$*4,$*4+1,$*4+2,$*4+2,$*4+1,$*4+3],$*6);let o=new Me,a=new We(e,3),l=new We(n,2),c=new We(s,3);for(let $ of[a,l,c])$.setUsage(ai);o.setAttribute("position",a),o.setAttribute("aUv",l),o.setAttribute("aP",c),o.setIndex(new We(r,1));let h=new He({vertexShader:f2,fragmentShader:p2,transparent:!0,depthWrite:!1,side:ye,uniforms:{uAlpha:{value:0},uLift:{value:Gn.lift},uDash:{value:Gn.dash},uDuty:{value:Gn.duty}}}),f=new me(o,h);f.frustumCulled=!1,f.renderOrder=12,f.visible=!1,f.name="guide";let u={x:0,y:18,z:0,on:!1};f.onBeforeRender=($,J,Q)=>{let j=Q.matrixWorld.elements;u.x=j[12],u.y=j[13],u.z=j[14],u.on=!0},i.add(f);let m=ym(t==="low"?48:64),d=Od(),x=Od(),p=Am(),g=72,v=new Float32Array(g),M=new Float32Array(g),y=new Float32Array(g),S=new Float32Array(g),b=new Float32Array(g),_=0,w=0,E=0,T=0,A=0,R=0,C=0,L=0,P=!1,N=!1,I={analog:!1,cap:1,hold:1/0,wait:0},D=($,J,Q,j)=>(I.analog=$,I.cap=J,I.hold=Q,I.wait=j,I),U={x:0,z:0,tx:0,tz:1,on:!1},z={x:0,z:0,r:0,a0:0,on:!1},G=.06;function W($,J,Q){for(let j=0;j+1<$&&_<jr;j++){if(S[j]<=.004&&S[j+1]<=.004)continue;let dt=_*12,xt=_*8;for(let st=0;st<2;st++){let rt=j+st,_t=rt>0?rt-1:rt,vt=rt+1<$?rt+1:rt,It=v[vt]-v[_t],Ct=M[vt]-M[_t],wt=Math.hypot(It,Ct)||1;It/=wt,Ct/=wt;let Et=y[rt]*.5,at=dt+st*6,bt=xt+st*4;if(u.on){let ft=v[rt]-u.x,Lt=M[rt]-u.z,Tt=ft*ft+Lt*Lt,V=Tt+u.y*u.y,qt=Tt>1e-6?(-Ct*ft+It*Lt)**2/Tt:0;Et/=Math.max(.34,Math.sqrt(qt*(u.y*u.y/V)+1-qt))}e[at]=v[rt]-Ct*Et,e[at+1]=G,e[at+2]=M[rt]+It*Et,e[at+3]=v[rt]+Ct*Et,e[at+4]=G,e[at+5]=M[rt]-It*Et,n[bt]=-1,n[bt+1]=b[rt],n[bt+2]=1,n[bt+3]=b[rt],s[at]=J,s[at+1]=S[rt],s[at+2]=Q,s[at+3]=J,s[at+4]=S[rt],s[at+5]=Q}_++}}function q($,J,Q){let j=$.edge,dt=$.landX-j.nx*Q,xt=$.landZ-j.nz*Q;return J.inside(dt+$.tx*5,xt+$.tz*5)?J.stateAt(dt+$.tx*4,xt+$.tz*4)===1||J.stateAt(dt+$.tx*11,xt+$.tz*11)===1:!1}function O({dt:$,sim:J,visible:Q}){let j=J.sim||J,dt=j.vehicle,xt=j.implement,st=j.assist,rt=st.state,_t=j._c,vt=j.field,It=Math.min(.1,Math.max($,1/240)),Ct=rt.key,wt=rt.turnIn,Et=rt.kind==="orbit"&&rt.strength>.5,at=Q&&st.mode!=="off"&&xt.unfolded&&xt.targetLower===1?qi(.6,2,dt.v):0;if(w=Qr(w,at,It,.25,.18),w<.01&&at===0){f.visible=!1,E=0,T=0,A=0,R=0,C=0,U.on=!1;return}if(Ct===0&&wt===0&&Math.abs(dt.steer)<.05&&!Et)if((L&3)===0){let ht=xt.def.width*.5;P=Bd(d,vt,dt,xt,1)&&q(d,vt,ht),N=Bd(x,vt,dt,xt,-1,d.edge.valid?d.edge:null)&&q(x,vt,ht)}else d.early-=It,x.early-=It,d.dist=d.early*dt.v,x.dist=x.early*dt.v;else P=!1,N=!1;L++;let ft=P!==N?P?d:x:null,Lt=ht=>ht.early<Gn.cueFrom&&ht.early>-.4,Tt=P&&Lt(d)||N&&Lt(x),V=ht=>ht.early<=Uh.cueLead&&ht.early>-.15;wt===1?Wr(m,dt,xt,st._tiDir,D(!1,st._tiLam,Math.max(0,Tm(dt,xt,st._tiDir,st._tiLam,st._tiYaw)),0)):wt===2?Wr(m,dt,xt,0,D(!1,1,0,0)):Ct!==0&&!Et?Wr(m,dt,xt,Ct,D(!1,1,Uh.react,0)):ft&&Lt(ft)?Wr(m,dt,xt,ft.dir,D(!1,1,ft.hold,Math.max(0,ft.early))):Wr(m,dt,xt,_t?_t.steer:0,D(_t?_t.analog:!0,_t?_t.cap:1,1/0,0));let qt=rt.tracking&&Math.abs(rt.dev)<.35&&Ct===0&&Math.abs(dt.steer)<.04||Et&&Math.abs(rt.dev)<.6,Bt=Ct!==0||wt!==0||Math.abs(dt.steer)>.05,Ft=Tt||Bt&&!Et?Gn.alpha:qt?Gn.calm:Gn.open;E=Qr(E,Ft,It,.18,.45);let mt=0,$t=P&&Lt(d)&&(!N||d.early<=x.early)?d:N&&Lt(x)?x:null;$t?(U.x=$t.landX,U.z=$t.landZ,U.tx=$t.tx,U.tz=$t.tz,U.on=!0,V($t)&&(mt=1)):U.on&&(wt!==0||Ct!==0&&T>.3)?mt=1:U.on&&T<.03&&(U.on=!1),T=Qr(T,mt,It,.05,.4),A=Qr(A,U.on&&($t||T>.03)?1:0,It,.2,.3);let Rt=!Et&&Rm(p,vt,dt,xt)&&p.early<Gn.cueFrom&&p.early>-1&&p.off>-2.5&&p.off<4.5;Rt&&(z.x=p.x,z.z=p.z,z.r=p.r,z.a0=Math.atan2(xt.z-p.z,xt.x-p.x),z.on=!0),R=Qr(R,Rt?1:0,It,.2,.35),C=Qr(C,Rt&&rt.ring===p.pole?1:0,It,.06,.35),R<.02&&(z.on=!1),_=0;let Vt=-Math.sin(xt.yaw),B=-Math.cos(xt.yaw),F=m.n,K=m.s[F-1]||1;for(let ht=0;ht<2&&E>.01;ht++){let ot=ht?m.rx:m.lx,pt=ht?m.rz:m.lz,gt=0,it=0;for(let et=0;et<F&&gt<g;et++){let yt=m.s[et],kt=et?Math.hypot(ot[et]-ot[et-1],pt[et]-pt[et-1]):Uh.step;it+=et?kt:0;let X=(ot[et]-xt.x)*Vt+(pt[et]-xt.z)*B<-.05;v[gt]=ot[et],M[gt]=pt[et],b[gt]=it,y[gt]=Gn.width+(Gn.widthFar-Gn.width)*(yt/K),S[gt]=X?0:E*qi(.6,2.2,yt)*(1-qi(K*.6,K,yt))*qi(.35,.8,kt/Uh.step),gt++}W(gt,0,1)}for(let ht=0;ht<2;ht++){let ot=ht?x:d;if(!(ht?N:P)||!Lt(ot)||ot.dist<.3)continue;let pt=w*qi(Gn.cueFrom,Gn.cueFrom-.8,ot.early),gt=Math.cos(dt.yaw),it=-Math.sin(dt.yaw),et=1.7;v[0]=ot.markX-gt*et,M[0]=ot.markZ-it*et,v[1]=ot.markX+gt*et,M[1]=ot.markZ+it*et,y[0]=y[1]=.6,S[0]=S[1]=pt,b[0]=0,b[1]=2*et,W(2,V(ot)?1:0,0)}if(U.on&&A>.01){for(let pt=0;pt<7;pt++){let gt=pt/6,it=-1.5+gt*15;v[pt]=U.x+U.tx*it,M[pt]=U.z+U.tz*it,b[pt]=it,y[pt]=.9-.35*gt,S[pt]=w*A*(.4+.6*T)*qi(0,.12,gt)*(1-qi(.45,1,gt))}W(7,T,0)}if(z.on&&R>.01){for(let pt=0;pt<21;pt++){let gt=pt/20,it=z.a0+(gt-.5)*2.5;v[pt]=z.x+Math.cos(it)*z.r,M[pt]=z.z+Math.sin(it)*z.r,b[pt]=gt*2.5*z.r,y[pt]=.6,S[pt]=w*R*(.4+.6*C)*qi(0,.25,gt)*(1-qi(.75,1,gt))}W(21,C,0)}o.setDrawRange(0,_*6),a.needsUpdate=!0,l.needsUpdate=!0,c.needsUpdate=!0,h.uniforms.uAlpha.value=w,f.visible=_>0}return{update:O,reset(){w=0,E=0,T=0,A=0,R=0,C=0,U.on=!1,z.on=!1,P=N=!1,f.visible=!1},dispose(){i.remove(f),o.dispose(),h.dispose()},get debug(){return{show:w,track:E,gold:T,landA:A,ringA:R,ringGold:C,quads:_,okR:P,okL:N,earlyR:d.early,earlyL:x.early}}}}var Lg=`.fm{--cream:#f6ead0;--soil:#211610;--loam:#2d1f17;--ridge:#3a2a20;--gold:#e2ab50;--dim:#c9b594;--paint:#c81e5a;--paint-dark:#6d0f31;--paint-ink:#f6ead0;\r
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
`;function ct(i,t,...e){let n=document.createElement(i);for(let s in t){let r=t[s];r==null||r===!1||(s==="class"?n.className=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):n.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&n.append(s);return n}function Oe(i,t){i._t!==t&&(i._t=t,i.textContent=t)}function ln(i,t,e){let n=i._c??={};e=!!e,n[t]!==e&&(n[t]=e,i.classList.toggle(t,e))}function Dg(i,t,e){let n=i._v??={};n[t]!==e&&(n[t]=e,i.style.setProperty(t,e))}var Sf=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,wf=i=>{let t=parseInt(i.slice(1),16);return .2126*Sf((t>>16)/255)+.7152*Sf((t>>8&255)/255)+.0722*Sf((t&255)/255)};function kh(i){let t=wf(i);return(wf("#f6ead0")+.05)/(t+.05)>(t+.05)/(wf("#211610")+.05)?"#f6ead0":"#211610"}var to={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin.ui."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin.ui."+i,JSON.stringify(t))}catch{}}},ui=(i,t,e)=>i<t?t:i>e?e:i;function Ca(i,t,...e){let n=ct("div",{class:"bar","aria-hidden":"true"},ct("i",{class:"wing l"}),ct("i",{class:"mid"}),ct("i",{class:"wing r"}));return ct("section",{class:`shelf ${i}`,"aria-label":t},n,ct("div",{class:"soil","data-scroll":!0},...e))}function Ef(i,t,e,n="btn"){let s=0,r=ct("button",{type:"button",class:n},i),o=()=>{clearTimeout(s),s=0,r.textContent=i,r.classList.remove("armed")};return r.addEventListener("click",()=>{s?(o(),e()):(r.textContent=t,r.classList.add("armed"),s=setTimeout(o,3500))}),r.addEventListener("blur",()=>s&&o()),r.disarm=o,r}function zh(i,t,e){let n=ct("div",{class:"seg",role:"radiogroup","aria-label":i}),s=t.map(([o,a])=>{let l=ct("button",{type:"button",role:"radio","data-v":o,onclick:()=>{r(o),e(o)}},a);return n.append(l),l});function r(o){for(let a of s){let l=a.dataset.v===String(o);a.setAttribute("aria-checked",l),a.tabIndex=l?0:-1}}return Tf(n),{el:ct("div",{class:"setting"},ct("span",{class:"setting-name"},i),n),set:r}}function Tf(i){i.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.code];if(!e)return;let n=[...i.querySelectorAll("[role=radio]")],s=n.indexOf(document.activeElement);if(s<0)return;let r=n[(s+e+n.length)%n.length];r.focus(),r.click(),t.preventDefault(),t.stopPropagation()})}var tr='xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"',Xt=i=>Math.round(i*100)/100,g2=[[24,"M8 72V20A14 14 0 0 1 22 6H27","M-6 34H25"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[42,"M0 30V51A21 21 0 0 0 42 51","M42 30V72"],[23,"M0 51A21 21 0 0 1 21 30H25","M0 30V72"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[68,"M34 47A17 17 0 0 1 68 47V72","M0 47A17 17 0 0 1 34 47V72","M0 30V72"],[0,"M0 30V72"],[42,"M0 51A21 21 0 0 1 42 51V72","M0 30V72"]];function Fg(){let i=16,t="",e="";g2.forEach(([s,...r],o)=>{let a=`transform="translate(${i} 10)"`;t+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#211610" stroke-width="27" stroke-linejoin="round" stroke-linecap="square"/>`).join("")}</g>`,e+=`<g ${a}>${r.map(l=>`<path d="${l}" stroke="#f6ead0" stroke-width="17"/><path d="${l}" stroke="#211610" stroke-width="10.4"/><path d="${l}" stroke="#f6ead0" stroke-width="3.8"/>`).join("")}</g>`,o===6&&(t+=`<circle cx="${i}" cy="20" r="14" fill="#211610" stroke="none"/>`,e+=`<circle cx="${i}" cy="20" r="8.5" fill="var(--paint)" stroke="none"/>`),i+=s+26});let n=i-26+16;return`<svg ${tr} viewBox="0 0 ${n} 97" fill="none">${t}${e}</svg>`}function Ug(i,t){let e={orbit:s=>`M${22+s} 22A${s} ${s} 0 1 1 ${22+s-.01} 21.9`,corner:s=>`M${44-s*2} 42V${44-s*2}H42`,line:s=>`M${s*2-1} 42V2`}[i]??(s=>`M2 ${s*2-1}H42`),n=i==="orbit"?[6,12,18]:i==="corner"?[6,13,20]:[5,11.5,18];return`<svg ${tr} viewBox="0 0 44 44" fill="none">${n.map(s=>`<path d="${e(s)}" stroke="#211610" stroke-width="7.5"/>`).join("")}${n.map((s,r)=>`<path class="pass" style="--i:${r}" pathLength="1" d="${e(s)}" stroke="${r<t?"var(--gold)":"rgba(246,234,208,.32)"}" stroke-width="3.6"/>`).join("")}</svg>`}function Af(i){let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let[r,o]of i.polygon)t=Math.min(t,r),n=Math.max(n,r),e=Math.min(e,o),s=Math.max(s,o);return{minX:t,minZ:e,maxX:n,maxZ:s,w:n-t,h:s-e}}function kg(i){let t=0,e=i.polygon;return e.forEach(([n,s],r)=>{let[o,a]=e[(r+1)%e.length];t+=n*a-o*s}),Math.abs(t)/2/1e4}function zg(i){let t=Af(i),e=46/Math.max(t.w,t.h),n=a=>Xt(32+(a-t.minX-t.w/2)*e),s=a=>Xt(27+(a-t.minZ-t.h/2)*e),r=i.polygon.map(([a,l])=>`${n(a)},${s(l)}`).join(" "),o=i.obstacles.map(a=>`<circle cx="${n(a.x)}" cy="${s(a.z)}" r="${Math.max(1.9,Xt(a.keepR*e))}" fill="${a.type==="oak"?"#4f7a33":"#f6ead0"}" stroke="#211610" stroke-width="1"/>`).join("");return`<svg ${tr} viewBox="0 0 64 54"><polygon points="${r}" fill="var(--gold)" stroke="#f6ead0" stroke-width="1.4" stroke-linejoin="round"/>${o}</svg>`}function Og(i){let n=i.length*7,s=i.colors,r=i.mass/25500,o=i.articulated?6.6:i.drive==="tracks"?6:5.4+r*2.4,a=32-n/2,l=a+o*.95,c=i.wheelbase*7,h=l+c,f=i.articulated?o:o*.72,u=46-o*1.15,m=6+r*3.4,d=10+r*3,x=10+r*2,p=a+n,g=i.articulated?l+c*.42:l-d*.32,v=(S,b)=>`<circle cx="${Xt(S)}" cy="${Xt(46-b)}" r="${Xt(b)}" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${Xt(S)}" cy="${Xt(46-b)}" r="${Xt(b*.46)}" fill="${s.rim}"/>`,M=`<path d="M${Xt(l-4)} 46H${Xt(h+4)}Q${Xt(h+8)} 46 ${Xt(h+6)} 41L${Xt(h+2)} 37L${Xt(l+1)} 33Q${Xt(l-5)} 32 ${Xt(l-7)} 40Q${Xt(l-8)} 46 ${Xt(l-4)} 46Z" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${Xt(l)}" cy="${46-7.5}" r="3.6" fill="${s.rim}"/><circle cx="${Xt(h+2)}" cy="${46-4.5}" r="2.6" fill="${s.rim}"/>`,y=i.articulated?`<path d="M${Xt(a+1)} ${Xt(u+1)}h${Xt(c*.55)}v4h${Xt(-c*.55)}z" fill="${s.dark}"/><path d="M${Xt(g)} ${Xt(u+4)}V${Xt(u-m)}H${Xt(p-2)}q2 0 2 3V${Xt(u+4)}z" fill="${s.body}"/>`:`<path d="M${Xt(l-o*.9)} ${Xt(u+4)}q1-6 6-6H${Xt(g+d)}V${Xt(u-m+1)}L${Xt(p-3)} ${Xt(u-m+2.5)}q3 0 3 4V${Xt(u+4)}z" fill="${s.body}"/>`;return`<svg ${tr} viewBox="0 0 64 54"><path d="M2 ${46+.5}H62" stroke="#f6ead0" stroke-opacity=".25"/>${y}
    <path d="M${Xt(g)} ${Xt(u-1)}V${Xt(u-m-x+2)}H${Xt(g+d-1.5)}L${Xt(g+d+1)} ${Xt(u-1)}Z" fill="${s.cab}" stroke="${s.body}" stroke-width="1.3"/><path d="M${Xt(g-1.4)} ${Xt(u-m-x+1.2)}h${Xt(d+1.6)}" stroke="${s.body}" stroke-width="2.4"/>
    <path d="M${Xt(g+d+3)} ${Xt(u-m+2)}v-6" stroke="#15100d" stroke-width="1.5"/><path d="M${Xt(g+d+1.5)} ${Xt(u-m*.35)}H${Xt(p-1)}" stroke="${s.accent}" stroke-width="1.3"/>
    ${i.drive==="tracks"?M:v(l,o)+v(h,f)}</svg>`}function Ng(i,t,e,n,s){let r=i.furrow.spacing,o=Math.max(1,Math.round((e-t)/Math.max(r,2.6/n))),a=(e-t)/o,l="";for(let c=0;c<o;c++){let h=Xt((t+(c+.5)*a)*n);if(i.kind==="disc")l+=`<ellipse cx="${h}" cy="${s+5}" rx="1" ry="4"/>`;else if(i.kind==="plow"){let f=Math.min(5,a*n*.72);l+=`<path d="M${Xt(h-f/2)} ${s}l${Xt(f*.3)} 8.5h${Xt(f)}l${Xt(-f*.5)}-8.5z"/>`}else l+=`<path d="M${h} ${s}v${i.kind==="tiller"?5:7.5}" />`}return`<g class="tines" ${i.kind==="cultivator"||i.kind==="tiller"?'fill="none" stroke="#f6ead0" stroke-opacity=".75" stroke-width="1"':'fill="#f6ead0" fill-opacity=".8"'}>${l}</g>`}function Rf(i,t,e,n){let s=t.a*e,r=(t.b-t.a)*e,o=i.sections.filter(h=>h.parent===t.id).map(h=>Rf(i,h,e,n)).join(""),a=`<rect x="${Xt(s)}" y="-3" width="${Xt(r)}" height="5.4" rx="1" fill="${i.color}" stroke="#211610" stroke-width=".6"/><path d="M${Xt(s+1)} -.3h${Xt(r-2)}" stroke="#211610" stroke-opacity=".45" stroke-width=".9"/>`,l=i.kind==="tiller"?`<rect x="${Xt(s+.6)}" y="6.6" width="${Xt(r-1.2)}" height="3" rx="1.4" fill="#f6ead0" fill-opacity=".5"/>`:"",c=i.reversible?`<g transform="scale(1 -1)">${Ng(i,t.a,t.b,e,2.4)}</g>`:"";return`<g${t.hinge!=null?` data-wing="${t.id}" data-hinge="${Xt(t.hinge*e)}"`:""}>${Ng(i,t.a,t.b,e,2.4)}${c}${a}${l}${t.hinge!=null?`<circle cx="${Xt(t.hinge*e)}" cy="0" r="2" fill="#f6ead0" stroke="#211610" stroke-width=".7"/>`:""}${o}</g>`}var Bg=i=>i.sections.filter(t=>!t.parent).sort((t,e)=>(t.hinge!=null)-(e.hinge!=null));function Hg(i){let t=2.4166666666666665;return`<svg ${tr} viewBox="0 0 64 54"><path d="M2 38.5H62" stroke="#f6ead0" stroke-opacity=".25"/><path d="M${Xt(32-i.width/2*t)} 41v4M${Xt(32+i.width/2*t)} 41v4M${Xt(32-i.width/2*t)} 43H${Xt(32+i.width/2*t)}" stroke="#f6ead0" stroke-opacity=".5"/><g transform="translate(32 28)">${Bg(i).map(e=>Rf(i,e,t)).join("")}<path d="M-3 -3L0 -9L3 -3" fill="none" stroke="${i.color}" stroke-width="1.6"/></g></svg>`}function Vg(i,t=188,e=74){let n=Math.max(i.width,10),s=(t-12)/n,r=e-12,o=document.createElement("div");o.className="rig",o.innerHTML=`<svg ${tr} viewBox="0 0 ${t} ${e}"><g class="rig-crop" stroke="var(--gold)" stroke-width="1.4">${Array.from({length:Math.floor(t/5)},(m,d)=>`<path d="M${d*5+3} ${r+9}v${-7-d*7%4}"/>`).join("")}</g>
    <rect class="rig-soil" x="${Xt(t/2-i.width/2*s)}" y="${r-3}" width="${Xt(i.width*s)}" height="13" fill="#5a4334"/><path d="M0 ${r+9.5}H${t}" stroke="#f6ead0" stroke-opacity=".35"/>
    <g class="rig-frame">${Bg(i).map(m=>Rf(i,m,s)).join("")}<path d="M-6 -3L0 -13L6 -3" fill="none" stroke="${i.color}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`;let a=o.querySelector(".rig-frame"),l=o.querySelector(".rig-soil"),c=[...o.querySelectorAll("[data-wing]")].map(m=>({el:m,id:m.dataset.wing,h:Number(m.dataset.hinge),last:""})),h=Object.fromEntries(i.sections.map(m=>[m.id,m])),f="",u="";return{el:o,update(m){let d=m.lower??0,x=r-25+d*17,p=i.reversible?(m.flip??(m.side<0?1:0))*180:0,g=`translate(${t/2} ${Xt(x)})${p?` rotate(${Math.round(p)})`:""}`;g!==f&&(f=g,a.setAttribute("transform",g));let v=m.working?"1":"0";v!==u&&(u=v,l.style.opacity=v);for(let M of c){let y=m.wings?.[M.id];if(!y)continue;let S=(Math.abs(y.angle??(1-y.t)*h[M.id].foldAngle)+(y.flex??0))*180/Math.PI*(M.h>0?-1:1),b=`rotate(${Math.round(S*4)/4} ${M.h} 0)`;b!==M.last&&(M.last=b,M.el.setAttribute("transform",b))}}}}function Gg(i,t){let e=t?i.color:"#8a6b4c",n=kh(e),s="";for(let r=0;r<20;r++){let o=r/20*360;s+=`<path transform="rotate(${o} 60 56)" d="M52 22Q60 4 68 22L60 56Z" fill="${r%2?"#f6ead0":e}"/>`}return`<svg ${tr} viewBox="0 0 120 150"><path d="M44 84L30 146L46 134L56 146L62 88ZM76 84L90 146L74 134L64 146L58 88Z" fill="${i.dark}"/><path d="M50 84L42 138L56 146L62 88Z" fill="${e}"/>${s}<circle cx="60" cy="56" r="29" fill="${e}" stroke="#f6ead0" stroke-width="2.4"/><circle cx="60" cy="56" r="24" fill="none" stroke="${n}" stroke-opacity=".45"/><text x="60" y="${t?66:64}" text-anchor="middle" fill="${n}" class="ros">${["Done","1st","2nd","3rd"][t]}</text></svg>`}var _s=(i,t)=>i.find(e=>e.id===t)??i[0],eo=(i,t,e,n)=>ct("div",{class:"spec"},ct("dt",{},i),ct("dd",{},ct("span",{class:"meter",style:`--f:${ui(e,.03,1).toFixed(3)}`},n?ct("i",{style:`--m:${n.toFixed(3)}`,title:"Needed by this implement"}):null),ct("b",{},t))),x2={turbine:["turbine","turbines"],pylon:["pylon","pylons"],oak:["oak","oaks"]},Cf=i=>i.wheelbase/Math.tan(i.maxSteer)*(i.articulated?.8:1);function Wg(i,t){let e={fieldId:_s(i.fields,i.choice?.fieldId).id,tractorId:_s(i.tractors,i.choice?.tractorId).id,implementId:_s(i.implements,i.choice?.implementId).id},n=0,s=[],r=Math.max(...i.tractors.map(v=>v.power)),o=Math.max(...i.tractors.map(v=>v.mass)),a=Math.max(...i.implements.map(v=>v.width)),l=Math.max(...i.tractors.map(Cf));function c(v,M,y,S,b){let _=ct("div",{class:"tiles",role:"radiogroup","aria-label":v}),w=ct("h2"),E=ct("div",{class:"more"});for(let C of y)_.append(ct("button",{type:"button",role:"radio",class:"tile","data-id":C.id,"aria-label":`${C.name}. ${C.blurb}`,html:S(C),onclick:()=>R(C.id)}));Tf(_);let T=ct("div",{class:"group"},ct("div",{class:"group-head"},ct("span",{class:"kind"},v),w),_,E),A={el:T,sync(){let C=_s(y,e[M]);Oe(w,C.name);for(let L of _.children){let P=L.dataset.id===C.id;L.setAttribute("aria-checked",P),L.tabIndex=P?0:-1}E.replaceChildren(...[ct("p",{class:"blurb"},C.blurb),M==="fieldId"?null:ct("p",{class:"blurb short"},d()),b(C)].filter(Boolean)),E.classList.toggle("weak",M!=="fieldId"&&!!d())}};function R(C){for(let L of s)L.el.classList.toggle("open",L===A);e[M]!==C&&(e[M]=C,x(),clearTimeout(n),n=setTimeout(()=>i.preview?.({...e}),260))}return s.push(A),T}let h=ct("p",{class:"warn",role:"status"}),f=ct("button",{type:"button",class:"btn go",onclick:u},"Start");function u(){clearTimeout(n),i.start({...e})}let m=()=>({t:_s(i.tractors,e.tractorId),i:_s(i.implements,e.implementId),f:_s(i.fields,e.fieldId)});function d(){let{t:v,i:M}=m();return v.power<M.minPower?`${v.name} makes ${v.power} kW. ${M.name} likes ${M.minPower}, so it will be slow going.`:""}function x(){for(let v of s)v.sync();t(m().i),Oe(h,d())}let p=Ca("garage","Choose your field and machine",c("Field","fieldId",i.fields,zg,v=>{let M={};for(let y of v.obstacles)M[y.type]=(M[y.type]??0)+1;return ct("dl",{class:"facts"},ct("div",{},ct("dt",{},"Area"),ct("dd",{},`${kg(v).toFixed(1)} ha`)),ct("div",{},ct("dt",{},"Obstacles"),ct("dd",{},Object.entries(M).map(([y,S])=>`${S} ${x2[y]?.[S>1?1:0]??y}`).join(", "))))}),c("Tractor","tractorId",i.tractors,Og,v=>ct("dl",{},eo("Power",`${v.power} kW`,v.power/r,_s(i.implements,e.implementId).minPower/r),eo("Agility",`${Cf(v).toFixed(1)} m turn`,1.25-Cf(v)/l),eo("Weight",`${(v.mass/1e3).toFixed(1)} t`,v.mass/o))),c("Implement","implementId",i.implements,Hg,v=>ct("dl",{},eo("Width",`${v.width} m`,v.width/a),eo("Pull",`${v.minPower} kW`,v.minPower/r),eo("Depth",`${Math.round(v.furrow.depth*100)} cm`,v.furrow.depth/.26))),ct("div",{class:"launch"},f,h));s[2].el.classList.add("open");let g=ct("div",{class:"screen title"},ct("h1",{class:"mark","aria-label":"Fauramin",html:Fg()}),p);return g.addEventListener("keydown",v=>{v.code==="Enter"&&!v.repeat&&v.target.getAttribute("role")==="radio"&&(v.preventDefault(),u())}),x(),{el:g,first:f,sync(){Object.assign(e,Object.fromEntries(Object.entries(i.choice??{}).filter(([v,M])=>M&&v in e))),x()},get choice(){return{...e}},selected:m,stop(){clearTimeout(n)}}}var v2=[221,170,84],_2=[196,143,66],If=[48,33,25],Pf=[104,146,66],no=class{constructor(t,e,n){this.def=t;let s=this.b=Af(t),r=Math.min(3,window.devicePixelRatio||1);this.k=Math.min(e/s.w,n/s.h),this.pad=7,this.dpr=r,this.S=this.k*r,this.cssW=Math.round(s.w*this.k),this.cssH=Math.round(s.h*this.k),this.W=Math.max(1,Math.round(this.cssW*r)),this.H=Math.max(1,Math.round(this.cssH*r)),this.el=document.createElement("div"),this.el.className="map",this.el.style.cssText=`width:${this.cssW}px;height:${this.cssH}px`,this.ground=this._cv(this.W,this.H,"map-ground",0);let o=this.pad*r;this.top=this._cv(this.W+2*o,this.H+2*o,"map-top",this.pad),this.g=this.ground.getContext("2d",{alpha:!0}),this.t=this.top.getContext("2d"),this.img=this.g.createImageData(this.W,this.H),this.row=0,this.src=null,this.ox=null,this.key=""}_cv(t,e,n,s){let r=document.createElement("canvas");return r.width=t,r.height=e,r.className=n,r.style.cssText=`left:${-s}px;top:${-s}px;width:${this.cssW+2*s}px;height:${this.cssH+2*s}px`,this.el.append(r),r}_bind(t){this.src=t.state;let{b:e,S:n}=this,s=t.cell??.25;this.cx=new Int32Array(this.W+1),this.cz=new Int32Array(this.H+1);for(let r=0;r<=this.W;r++)this.cx[r]=Math.max(0,Math.min(t.nx,Math.round((e.minX+r/n-t.minX)/s)));for(let r=0;r<=this.H;r++)this.cz[r]=Math.max(0,Math.min(t.nz,Math.round((e.minZ+r/n-t.minZ)/s)));this._scan(t,0,0,this.W,this.H),this.g.putImageData(this.img,0,0),this.ox=null,this.key=""}_scan(t,e,n,s,r){let o=t.state,a=t.nx,l=this.img.data;for(let c=n;c<r;c++){let h=this.cz[c],f=Math.max(h+1,this.cz[c+1]);for(let u=e;u<s;u++){let m=this.cx[u],d=Math.max(m+1,this.cx[u+1]),x=0,p=0,g=0,v=0;for(let E=h;E<f&&E<t.nz;E++)for(let T=m;T<d&&T<a;T++){let A=o[E*a+T];x++,A===0?p++:A===2||A===4?g++:(A===3||A===5)&&v++}let M=(c*this.W+u)*4;if(!x||p===x){l[M+3]=0;continue}let y=x-p,S=g/y,b=v/y,_=1-S-b,w=(u+c)%Math.round(5*this.dpr)<this.dpr?_2:v2;l[M]=w[0]*_+If[0]*S+Pf[0]*b,l[M+1]=w[1]*_+If[1]*S+Pf[1]*b,l[M+2]=w[2]*_+If[2]*S+Pf[2]*b,l[M+3]=255*y/x}}}refresh(t){t?.state&&this._bind(t)}update(t,e,n){if(!t?.state)return;t.state!==this.src&&this._bind(t);let{b:s,S:r}=this,o=n+2,a=this.ox??e.x,l=this.oz??e.z;this.ox=e.x,this.oz=e.z;let c=Math.max(0,Math.floor((Math.min(a,e.x)-o-s.minX)*r)),h=Math.min(this.W,Math.ceil((Math.max(a,e.x)+o-s.minX)*r)),f=Math.max(0,Math.floor((Math.min(l,e.z)-o-s.minZ)*r)),u=Math.min(this.H,Math.ceil((Math.max(l,e.z)+o-s.minZ)*r));e.working&&h>c&&u>f&&(this._scan(t,c,f,h,u),this.g.putImageData(this.img,0,0,c,f,h-c,u-f));let m=Math.max(2,Math.ceil(this.H/60)),d=Math.min(this.H,this.row+m);this._scan(t,0,this.row,this.W,d),this.g.putImageData(this.img,0,0,0,this.row,this.W,d-this.row),this.row=d>=this.H?0:d}passes(t,e){let n=this.g,s=l=>(l.x-this.b.minX)*this.S,r=l=>(l.z-this.b.minZ)*this.S,o=e*this.S;n.save(),n.globalCompositeOperation="source-atop",n.lineJoin="round";let a=[[o,"#8a6a4c"],[o-1.6*this.dpr,"#2d1f17"],[o*.62,"#5d4635"],[o*.62-1.4*this.dpr,"#2d1f17"],[o*.22,"#5d4635"],[o*.22-1.4*this.dpr,"#2d1f17"]].filter(l=>l[0]>.3);for(let l=0;l<t.length-1;l+=5)for(let[c,h]of a){n.beginPath();let f=!1;for(let u=l;u<=Math.min(l+6,t.length-1);u++){let m=t[u];if(!m){f=!1;continue}f?n.lineTo(s(m),r(m)):n.moveTo(s(m),r(m)),f=!0}n.lineWidth=c,n.strokeStyle=h,n.stroke()}n.restore()}markers(t,e,n,s){let r=t?`${Math.round(t.x*this.S*2)},${Math.round(t.z*this.S*2)},${Math.round(t.yaw*40)},${e?.length??0},${e?.length?Math.round(n*12):0}`:"x";if(r===this.key)return;this.key=r;let o=this.t,a=this.dpr,l=this.pad*a,c=f=>l+(f-this.b.minX)*this.S,h=f=>l+(f-this.b.minZ)*this.S;o.clearRect(0,0,this.top.width,this.top.height),o.lineJoin="round",o.beginPath(),this.def.polygon.forEach(([f,u],m)=>m?o.lineTo(c(f),h(u)):o.moveTo(c(f),h(u))),o.closePath(),o.strokeStyle="#211610",o.lineWidth=5*a,o.stroke(),o.strokeStyle="#f6ead0",o.lineWidth=2*a,o.stroke();for(let f of this.def.obstacles)o.beginPath(),o.arc(c(f.x),h(f.z),2.1*a,0,7),o.fillStyle="#f6ead0",o.fill(),o.lineWidth=a,o.strokeStyle="#211610",o.stroke();if(e)for(let f=0;f<Math.min(6,e.length);f++){let u=e[f],m=Math.max(4,Math.sqrt(u.area??4)*this.k*.7)+n*3.5;o.beginPath(),o.arc(c(u.x),h(u.z),m*a,0,7),o.strokeStyle="#211610",o.lineWidth=4*a,o.stroke(),o.strokeStyle="#ffd166",o.lineWidth=2*a,o.stroke()}t&&(o.save(),o.translate(c(t.x),h(t.z)),o.rotate(-t.yaw),o.scale(a,a),o.beginPath(),o.moveTo(0,-8),o.lineTo(5.4,5.5),o.lineTo(0,2.6),o.lineTo(-5.4,5.5),o.closePath(),o.fillStyle=s,o.strokeStyle="#f6ead0",o.lineWidth=3.4,o.stroke(),o.lineWidth=1.2,o.fill(),o.restore())}};var Ia=92,y2=i=>{let t=ui(Math.abs(i)-3,0,Ia)/Ia;return Math.sign(i)*(.42*t+.58*t*t)};function Xg(i){let t=i.touch,n=ct("div",{class:"t-wheel",html:'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 132 132" fill="none"><g class="halo"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><g class="ink"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><path d="M58 12h16" stroke="var(--gold)" stroke-width="7"/><circle cx="66" cy="66" r="11" fill="#f6ead0"/></svg>'}),s=ct("div",{class:"t-zone","aria-hidden":"true"},n),r=null,o=0,a=A=>{t.steer=A,n.firstChild.style.transform=`rotate(${(A*110).toFixed(1)}deg)`};s.addEventListener("pointerdown",A=>{r===null&&(r=A.pointerId,o=A.clientX,s.setPointerCapture(r),n.classList.add("on"),A.preventDefault())}),s.addEventListener("pointermove",A=>{if(A.pointerId!==r)return;let R=A.clientX-o;Math.abs(R)>Ia+3&&(o=A.clientX-Math.sign(R)*(Ia+3),R=Math.sign(R)*(Ia+3)),a(y2(R))});let l=A=>{A&&A.pointerId!==r||(r=null,a(0),n.classList.remove("on"))};for(let A of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(A,l);let c=ct("i"),h=ct("b"),f=ct("div",{class:"t-lever",role:"slider",tabindex:"-1","aria-label":"Throttle","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":"0","aria-orientation":"vertical"},h,c,ct("span",{},"Throttle")),u=null,m=0,d=0,x=0;function p(A){x=A<.06?0:A>.94?1:A,g||(t.throttle=x),f.style.setProperty("--v",x.toFixed(3)),f.setAttribute("aria-valuenow",Math.round(x*100))}f.addEventListener("pointerdown",A=>{if(u!==null)return;u=A.pointerId,f.setPointerCapture(u),A.preventDefault();let R=f.getBoundingClientRect(),C=ui(1-(A.clientY-R.top-24)/(R.height-48),0,1);Math.abs(C-x)>.2&&p(C),m=A.clientY,d=x}),f.addEventListener("pointermove",A=>{A.pointerId===u&&p(ui(d-(A.clientY-m)/(f.clientHeight-48),0,1))});for(let A of["pointerup","pointercancel","lostpointercapture"])f.addEventListener(A,R=>{R.pointerId===u&&(u=null)});let g=!1;function v(A,R,C){let L=null;A.addEventListener("pointerdown",N=>{L===null&&(L=N.pointerId,A.setPointerCapture(L),A.classList.add("on"),R(),N.preventDefault())});let P=N=>{N.pointerId===L&&(L=null,A.classList.remove("on"),C())};for(let N of["pointerup","pointercancel","lostpointercapture"])A.addEventListener(N,P);return()=>{L=null,A.classList.remove("on")}}let M=ct("button",{class:"t-btn t-brake",type:"button",tabindex:"-1"},ct("span",{},"Brake")),y=ct("button",{class:"t-btn t-lapse",type:"button",tabindex:"-1"},ct("span",{},"Time",ct("br"),"lapse")),S=ct("button",{class:"t-btn t-lower",type:"button"},ct("span",{},"Lower")),b=ct("button",{class:"t-btn t-fold",type:"button"},ct("span",{},"Unfold")),_=v(M,()=>{g=!0,p(0),t.throttle=-1},()=>{g=!1,t.throttle=0}),w=v(y,()=>{t.boost=!0},()=>{t.boost=!1});for(let[A,R]of[[S,"lower"],[b,"fold"]])A.addEventListener("click",()=>{i.fire(R),navigator.vibrate?.(12)});function E(){r!==null&&(r=null,n.classList.remove("on")),g=!1,u=null,_(),w(),a(0),p(0),t.boost=!1}return i.on("touchrelease",E),{el:ct("div",{class:"touch"},s,b,ct("div",{class:"t-right"},ct("div",{class:"t-acts"},y,S),ct("div",{class:"t-pedals"},f,M))),reset:E,update(A){let R=A.targetUnfold??1,C=A.targetLower??A.lower>.5;Oe(S.firstChild,C?"Lift":"Lower"),Oe(b.firstChild,R?"Fold":"Unfold"),b.hidden=!A.def?.sections?.some(L=>L.hinge!=null),S.classList.toggle("ready",!!R&&!C),b.classList.toggle("ready",!R)}}}var Oh=i=>i===5||i===10||i===25||i>=50&&i%50===0,er=i=>(i.turns??1)>=.97&&i.label!=="ARC",Bh=i=>i>=.92?3:i>=.75?2:i>=.5?1:0,qg=i=>(1-i)*Xr.lineTol;var $g={25:"A quarter done",50:"Half the field",75:"Three quarters done",90:"Nearly there"},Yg={off:"Assist off",soft:"Soft assist",gps:"GPS assist"},b2={keyboard:{drive:"W",unfold:"F",lower:"Space",lapse:"Shift",steer:"A D"},gamepad:{drive:"RT",unfold:"X",lower:"A",lapse:"RB",steer:"Stick"},touch:{}};function Zg(i){let t=i.input,e=ct("b",{class:"pct"},"0"),n=ct("span",{class:"left-note"}),s=ct("div",{class:"map-slot"}),r=ct("div",{class:"streak"},ct("span"),ct("b")),o=ct("div",{class:"plan"},ct("div",{class:"progress",role:"img","aria-label":"Field progress"},e,ct("span",{class:"unit"},"%"),ct("span",{class:"tilled"},"tilled")),s,n,r),a=Array.from({length:21},(ft,Lt)=>{let Tt=10+Lt*10,V=Lt%5===0;return`<path d="M${Tt} 6v${Lt===10?0:V?13:7}"/>`}).join(""),l=ct("div",{class:"gauge",role:"img","aria-label":"Line accuracy",html:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" aria-hidden="true"><rect x="1" y="5" width="218" height="20" rx="2" fill="#f6ead0" stroke="#211610" stroke-width="2"/><rect x="104" y="6" width="12" height="18" fill="var(--gold)"/><g stroke="#211610" stroke-width="1.2">${a}</g></svg><i class="needle"></i>`}),c=ct("div",{class:"gauge-read"}),h=ct("span",{class:"tick","aria-hidden":"true",html:'<svg viewBox="0 0 26 26" fill="none"><path d="M4 14l6 7L22 5" stroke="#211610" stroke-width="8.5"/><path d="M4 14l6 7L22 5" stroke="currentColor" stroke-width="4"/></svg>'});l.append(c,h);function f(ft){I=W+.8,N=Math.max(N,I),ln(h,"best",ft===3),h.classList.remove("pop"),h.offsetWidth,h.classList.add("pop")}let u=ct("div",{class:"say",role:"status","aria-live":"polite"}),m=ct("div",{class:"prompt"}),d=ct("div",{class:"centre"},l,ct("div",{class:"slot"},u,m)),x=ct("b",{class:"num"},"0"),p=ct("span",{class:"lapse","aria-hidden":"true"}),g=ct("div",{class:"rig-slot"}),v=ct("span",{class:"rig-state"}),M=ct("span",{class:"lamp"},"Cruise"),y=ct("span",{class:"lamp on"}),S=ct("div",{class:"dash"},ct("div",{class:"dash-rig"},g,v),ct("div",{class:"dash-row"},ct("span",{class:"speed"},x,ct("small",{},"km/h")),p),ct("div",{class:"dash-row lamps"},y,M)),b=ct("button",{type:"button",class:"icon","aria-label":"Pause",title:"Pause (Esc)",html:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" fill="currentColor"/></svg>',onclick:()=>{b.blur(),i.pause?i.pause():t?.fire("pause")}}),_=t?.touch?Xg(t):null,w=ct("div",{class:"screen hud"},o,d,S,b,_?.el),E=null,T=null,A=null,R=null,C=0,L=0,P=0,N=0,I=0,D=0,U=!1,z=to.get("longest",0),G=to.get("longest",0),W=0,q=performance.now(),O=null,$="",J=null,Q=to.get("learnt",{}),j=null,dt=0,xt=0,st=0,rt=0,_t=0;function vt(ft){let Lt=innerWidth<700||innerHeight<520;ft.field&&(A!==(ft.field.def??ft.fieldDef)||Lt!==J)&&(A=ft.field.def??ft.fieldDef,E=A?new no(A,Lt?96:150,innerHeight<520?150:Lt?128:196):null,s.replaceChildren(...E?[E.el]:[])),(R!==ft.implement.def||Lt!==J)&&(R=ft.implement.def,T=R?Vg(R,Lt?132:188,Lt?60:74):null,g.replaceChildren(...T?[T.el]:[])),J=Lt}function It(ft,Lt="",{rank:Tt=1,glyph:V=null,lit:qt=3,ms:Bt=1700,perfect:Ft=!1,small:mt=!1}={}){C>W&&Tt<P&&W-L<.9||(P=Tt,L=W,C=W+Bt/1e3,u.replaceChildren(ct("div",{class:`decal${Ft?" perfect":""}${mt?" small":""}`},V?ct("span",{class:"glyph",html:Ug(V,qt)}):null,ct("span",{class:"words"},ct("strong",{},ft),Lt?ct("span",{class:"sub"},Lt):null))),ln(w,"talking",!0))}let Ct=()=>{let ft=wt?.multiplier;return ft>1.01?`${+ft.toFixed(1)}\xD7 streak`:""},wt=null;function Et(ft,Lt,Tt){let V=ft.implement,qt=V.targetUnfold??1,Bt=Lt>4,Ft=V.def?.sections?.some(Vt=>Vt.hinge!=null);qt&&Ft&&at("unfold"),(V.working||V.targetLower)&&at("lower"),Bt&&(st+=Tt),st>1.5&&at("drive"),V.working&&Bt&&(xt+=Tt),Math.abs(ft.vehicle.steer??0)>.08&&Bt&&(rt+=Tt),rt>1&&at("steer"),t?.sample&&$!==""&&(_t+=Tt),_t>1&&at("lapse");let $t=Ft&&Object.values(V.wings??{}).some(Vt=>Vt.t>.002&&Vt.t<.998)?null:!qt&&Ft?Q.unfold&&W<20?null:"unfold":V.targetLower??V.working?Q.drive?!Q.steer&&xt>3?"steer":!Q.lapse&&xt>7?"lapse":null:"drive":Q.lower?null:"lower",Rt=$t&&`${$t}/${t?.device??"keyboard"}`;Rt!==j&&(j=Rt,dt=W,bt($t)),ln(m,"on",!!$t&&W-dt>.35&&C<=W)}function at(ft){Q[ft]||(Q[ft]=1,to.set("learnt",Q))}function bt(ft){if(!ft)return;let Lt=t?.device??"keyboard",Tt=b2[Lt]?.[ft],V=Tt?Tt.split(" ").map(Ft=>ct("kbd",{},Ft)):[],qt=R?.name??"implement",Bt={drive:["Hold "," to pull away","Push the throttle up"],unfold:["Press ",` to unfold the ${qt}`,"Tap Unfold to open the wings"],lower:["Press "," to drop it in","Tap Lower to drop it in"],steer:[Tt==="Stick"?"":"Tap "," to trim, hold to turn","Slide your left thumb to steer"],lapse:["Hold "," for timelapse","Hold Timelapse to speed up"]}[ft];m.replaceChildren(...V.length?[Bt[0],...V,Bt[1]]:[Bt[2]])}return{el:w,first:null,reset(){E=null,A=null,C=0,u.replaceChildren(),ln(w,"talking",!1),xt=st=rt=_t=0,j=null,O=null,W=0,N=I=0,G=z,h.classList.remove("pop"),_?.reset()},releaseTouch(){_?.reset()},frame(ft){let Lt=performance.now(),Tt=Math.min(.25,(Lt-q)/1e3);q=Lt,W+=Tt;let{sim:V}=ft;if(!V)return;vt(V);let qt=V.implement,Bt=V.vehicle,Ft=V.field.progress??0;wt=V.score?.stats,Oe(e,V.finished||Ft>=.99995?"100":Ft>.99?(Math.floor(Ft*1e3)/10).toFixed(1):String(Math.floor(Ft*100)));let mt=Ft>.9&&Ft<1&&!V.finished?V.field.remainingPatches?.():null;E?.update(V.field,qt,(qt.def?.width??8)/2),E?.markers(Bt,mt,.5+.5*Math.sin(W*4),R?.color??"#c81e5a"),Oe(n,mt?.length?`${mt.length} ${mt.length===1?"patch":"patches"} left`:"");let $t=wt?.streak??0;ln(r,"on",$t>=2),$t>=2&&(Oe(r.firstChild,`${$t} in a row`),Oe(r.lastChild,`${+(wt.multiplier??1).toFixed(1)}\xD7`)),T?.update(qt);let Rt=qt.wings?Object.values(qt.wings):[],Vt=Rt.some(ot=>ot.t>.002&&ot.t<.998),B=qt.targetUnfold??1;Oe(v,Vt?B?"Unfolding":"Folding":!B&&Rt.length?"Folded":qt.working?"Working":qt.targetLower?"Lowered":"Raised"),ln(v,"live",qt.working),Oe(x,String(Math.round(ft.speedKmh??0)));let F=ft.timeScale??1,K=F>1.06?`${F.toFixed(1)}\xD7`:"";$=K,ln(p,"on",!!K),K&&Oe(p,K),ln(w,"boosting",F>1.5),Oe(y,Yg[ft.assist]??"Assist off"),ln(y,"on",ft.assist!=="off"),ln(M,"on",ft.cruise),O!==null&&O!==ft.assist&&It(Yg[ft.assist]??"","",{rank:1,ms:1100,small:!0}),O=ft.assist;let ht=V.assist?.state;if(ht?.tracking&&qt.working&&Math.abs(ht.dev)<.9){D=N>W?D+(ht.dev-D)*(1-Math.exp(-Tt/.07)):ht.dev,N=Math.max(N,W+.5);let ot=Math.round(Math.abs(D)*100);U=ot<=(U?4:3),Dg(l,"--x",`${Math.round(ui(ht.side==="L"?-D:D,-.5,.5)*400)/2}px`),Oe(c,U?"Spot on":`${ot} cm ${D>0?"overlap":"gap"}`),ln(l,"perfect",U)}ln(l,"on",N>W),C&&C<=W&&(C=0,P=0,ln(w,"talking",!1)),Et(V,ft.speedKmh??0,Tt),_&&_.update(qt)},event(ft){let Lt=ui(ft.quality??0,0,1),Tt=Bh(Lt),V=Tt===3&&(ft.type==="corner"||ft.type==="orbit"&&er(ft));if(ft.type==="line"){let qt=ft.streak??wt?.streak??0,Bt=G>=5&&qt===G+1;(Bt||Oh(qt))&&(V=!0,It(Bt?"Your longest streak":`${qt} good lines`,`Last one ${Math.round(qg(Lt)*100)} cm off, ${Ct()}`,{rank:2,glyph:"line",lit:Tt,perfect:Tt===3})),qt<2&&(G=z),qt>z&&to.set("longest",z=qt),Tt>=2&&f(Tt)}else ft.type==="corner"?Tt===3?It("Square corner",Ct(),{rank:3,glyph:"corner",perfect:!0}):It(Tt===2?"Tidy corner":"Corner filled","",{rank:1,glyph:"corner",lit:Tt,small:!0,ms:1300}):ft.type==="orbit"?er(ft)?Tt===3?It("Perfect orbit",Ct(),{rank:4,glyph:"orbit",perfect:!0,ms:2300}):It(Tt===2?"Clean orbit":Tt===1?"Orbit closed":"Wide orbit","",{rank:2,glyph:"orbit",lit:Tt,small:!0,ms:1500}):Tt>=2&&f(Tt):ft.type==="bump"&&(ft.speed??1)>.6?It("Mind the pole","",{rank:1,ms:1200,small:!0}):ft.type==="milestone"&&$g[ft.pct]?It($g[ft.pct],"",{rank:2,ms:1800}):ft.type==="complete"&&It("Field finished","",{rank:9,ms:4e3,perfect:!0});t?.device==="touch"&&(V||ft.type==="wing-down"||ft.type==="lower")&&navigator.vibrate?.(V?[10,40,18]:14)}}}var M2=[["W S","Drive, brake and reverse"],["A D","Steer"],["F","Fold or unfold"],["Space","Lower or lift"],["Shift","Hold for timelapse"],["X","Cruise"],["C","Camera"],["G","Steering assist"],["R","Back to the start"],["M","Sound"]],S2=[["RT LT","Drive, brake and reverse"],["Stick","Steer"],["X","Fold or unfold"],["A","Lower or lift"],["RB","Hold for timelapse"],["B","Cruise"],["Y","Camera"],["Up","Steering assist"],["View","Back to the start"],["L3","Sound"]],w2=[["Left thumb","Slide to steer"],["Throttle","Stays where you leave it"],["Brake","Hold to stop, then reverse"],["Lower","Drop or lift the implement"],["Timelapse","Hold to speed up"]];function Jg(i){let t=ct("button",{type:"button",class:"btn go",onclick:()=>i.resume()},"Resume"),e=Ef("Restart field","Lose this field?",()=>i.restart()),n=Ef("Change machine","Leave this field?",()=>i.menu()),s=zh("Steering assist",[["off","Off"],["soft","Soft"],["gps","GPS"]],h=>i.setAssist(h)),r=zh("Graphics",[["low","Fast"],["high","Fine"]],h=>{i.setQuality(h),Oe(a,"Graphics change when you next start a field.")}),o=zh("Sound",[["on","On"],["off","Off"]],h=>i.setMuted(h==="off")),a=ct("p",{class:"note",role:"status"}),l=ct("dl",{class:"keys"});return{el:ct("div",{class:"screen pause",role:"dialog","aria-modal":"true","aria-label":"Paused"},Ca("three","Paused",ct("div",{class:"col acts"},ct("h1",{},"Paused"),t,e,n),ct("div",{class:"col settings"},s.el,r.el,o.el,a),ct("div",{class:"col"},ct("h2",{class:"kind"},"Controls"),l))),first:t,sync(h){e.disarm(),n.disarm(),s.set(h?.assist??i.assist??"soft"),r.set(i.quality??"high"),this.sound(i.muted),Oe(a,"");let f=i.input?.device,u=f==="touch"?w2:f==="gamepad"?S2:M2;l.replaceChildren(...u.map(([m,d])=>ct("div",{},ct("dt",{},f==="touch"?m:m.split(" ").map(x=>ct("kbd",{},x))),ct("dd",{},d))))},sound(h){o.set(h?"off":"on")}}}var Kg=i=>Array.isArray(i)?i.length:typeof i=="object"&&i?i.count??i.n??0:i??0,Vh=i=>i==null||!Number.isFinite(i)?null:ui(i>1.5?i/100:i,0,1),Hh=i=>i==null?"n/a":`${Math.round(i*100)}%`,E2=i=>{i=Math.max(0,Math.round(i||0));let t=Math.floor(i/60);return t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}:${String(i%60).padStart(2,"0")}`:`${t}:${String(i%60).padStart(2,"0")}`};function T2(i,t){let e=Vh(i.lineAccuracy)??.8,n=Vh(i.efficiency)??.8,s=[...t.orbits,...t.corners].sort((a,l)=>l-a).slice(0,8),r=s.length?s.reduce((a,l)=>a+l,0)/s.length:e,o=.45*e+.35*n+.2*r;return{score:o,place:o>=.9?1:o>=.8?2:o>=.66?3:0}}function jg(i){let t=ct("h1"),e=ct("p",{class:"blurb"}),n=ct("div",{class:"rosette"}),s=ct("dl",{class:"stats"}),r=ct("div",{class:"plot"}),o=ct("button",{type:"button",class:"btn go"}),a=ct("button",{type:"button",class:"btn",onclick:()=>i.restart()},"Till again"),l=ct("button",{type:"button",class:"btn",onclick:()=>i.replay()},"Watch timelapse"),c=ct("button",{type:"button",class:"btn quiet",onclick:()=>i.menu()},"Change machine"),h=null;return o.addEventListener("click",()=>i.start({fieldId:h})),{el:ct("div",{class:"screen complete",role:"dialog","aria-label":"Field finished"},Ca("finish","Field finished",r,ct("div",{class:"col award"},n,ct("div",{},t,e)),s,ct("div",{class:"col acts"},o,l,a,c))),first:o,sync(u,m){let d=u?.sim,x=m.stats??d?.score?.stats??{},p=d?.implement?.def,g=d?.field?.def??d?.fieldDef??i.fields[0],{place:v}=T2(x,m);n.innerHTML=Gg(p??{color:"#c81e5a",dark:"#6d0f31"},v),Oe(t,["Field finished","First prize","Second prize","Third prize"][v]),Oe(e,[`${g.name} is all turned. Straighter lines win ribbons.`,`${g.name}, worked like a champion.`,`${g.name}, very nearly flawless.`,`${g.name}, a good honest job.`][v]);let M=i.fields.findIndex(E=>E.id===g.id),y=i.fields[(M+1)%i.fields.length];h=y.id,Oe(o,`Next: ${y.name}`);let S=[...m.orbits].sort((E,T)=>T-E).slice(0,3),b=Math.max(Kg(x.orbits),m.orbits.length),_=Math.max(Kg(x.corners),m.corners.length),w=[["Time",E2(x.time??d?.time)],["Line accuracy",Hh(Vh(x.lineAccuracy))],["Efficiency",Hh(Vh(x.efficiency))],["Overlap",x.overlapArea==null?"n/a":`${(x.overlapArea/1e4).toFixed(2)} ha`],["Corners",String(_)],[S.length?"Best orbits":"Orbits",S.length?[Hh(S[0]),...S.slice(1).map(E=>ct("span",{class:"extra"},`  ${Hh(E)}`))]:String(b)]];if(s.replaceChildren(...w.map(([E,T])=>ct("div",{},ct("dt",{},E),ct("dd",{},T)))),d?.field?.state){let E=new no(g,...innerWidth<700?[84,118]:innerHeight<520?[130,190]:[230,210]);E.refresh(d.field),m.track.length>2&&E.passes(m.track,p?.width??8),E.markers(null,null,0,""),r.replaceChildren(E.el)}}}}function Qg(i){let t=ct("button",{type:"button",class:"btn small",onclick:()=>(i.endReplay??i.menu)()},"Skip"),e=ct("i"),n=ct("b"),s=ct("div",{class:"screen replay"},ct("div",{class:"reel"},ct("span",{},"Timelapse "),n,ct("div",{class:"reel-bar"},e)),t),r=-1;return{el:s,first:t,frame(o){let a=Math.round((o.sim?.field?.progress??0)*200)/200;a!==r&&(r=a,e.style.transform=`scaleX(${a})`),Oe(n,`${Math.round(o.timeScale??1)}\xD7`)}}}var tx={KeyW:"go",ArrowUp:"go",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost"},A2={Space:"lower",KeyF:"fold",KeyX:"cruise",KeyC:"camera",KeyG:"assist",KeyR:"reset",Escape:"pause",KeyP:"pause",KeyM:"mute"},R2=new Set(["pause","mute"]),ex={0:"lower",2:"fold",3:"camera",1:"cruise",8:"reset",9:"pause",12:"assist",10:"mute"},C2=i=>i<-1?-1:i>1?1:i;function I2(i,t=.09){let e=Math.abs(i);if(e<=t)return 0;let n=Math.min(1,(e-t)/(.97-t));return Math.sign(i)*(.38*n+.62*n*n*n)}function Lf(){try{return navigator.getGamepads?.()??[]}catch{return[]}}function P2(i){let t=i.target;return!t||t.nodeType!==1||!t.closest||i.code==="Escape"?!1:t.closest("input,select,textarea,[contenteditable]")?!0:!!t.closest('button,[role="button"],[role="radio"],a[href],summary')&&(i.code==="Space"||i.code==="Enter"||i.code.startsWith("Arrow"))}function nx(i=window){let t=new Set,e=new Map,n={},s=[],r={steer:0,throttle:0,boost:!1},o={throttle:0,steer:0,brake:0,boost:!1,analog:!1,device:"keyboard"},a=!0,l=!0,c=!1,h=!0,f=i.document??i.ownerDocument??document,u=f.defaultView??window,m=(b,_)=>{let w=e.get(b);if(w)for(let E of[...w])E(_)},d=(b,_)=>{(a||R2.has(b))&&m(b,_)};function x(b){o.device!==b&&(o.device=b,m("device",b))}let p=b=>{for(let _ of t)if(tx[_]===b)return!0;return!1};function g(){r.steer=r.throttle=0,r.boost=!1,m("touchrelease")}function v(){t.clear(),g(),h=!0,M(!1)}function M(b){b!==c&&(c=b,m("timelapse",b))}let y=(b,_,w,E)=>{b.addEventListener(_,w,E),s.push(()=>b.removeEventListener(_,w,E))};y(i,"keydown",b=>{if(b.ctrlKey||b.metaKey||b.altKey||P2(b))return;let _=tx[b.code],w=A2[b.code];!_&&!w||(a&&b.preventDefault(),!b.repeat&&(x("keyboard"),_?a&&t.add(b.code):d(w)))}),y(i,"keyup",b=>{t.delete(b.code),b.key==="Shift"&&(t.delete("ShiftLeft"),t.delete("ShiftRight")),b.key==="Meta"&&t.clear()}),y(u,"blur",v),y(f,"visibilitychange",()=>{f.hidden&&v()}),y(i,"wheel",b=>{!a||b.ctrlKey||b.target?.closest?.("[data-scroll]")||(b.preventDefault(),d("zoom",Math.max(-.3,Math.min(.3,b.deltaY*(b.deltaMode===1?33:b.deltaMode===2?400:1)*.001))))},{passive:!1}),y(i,"pointerdown",b=>{b.pointerType==="touch"&&x("touch")},{passive:!0}),y(i,"contextmenu",b=>{a&&b.preventDefault()});function S(){let b=Lf(),_=null;for(let L of b)if(L&&L.connected&&(!_||L.mapping==="standard")&&(_=L,L.mapping==="standard"))break;if(!_)return null;let w=L=>_.buttons[L]?.value??0;for(let L in ex){let P=w(L)>.5;P&&!n[L]&&!h&&(x("gamepad"),d(ex[L])),n[L]=P}h=!1;let E=I2(_.axes[0]??0),T=w(15)>.5?.22:w(14)>.5?-.22:0,A=w(7),R=w(6),C=Math.abs(_.axes[3]??0)>.25?_.axes[3]:0;return(E||T||A>.05||R>.05)&&x("gamepad"),C&&d("zoom",C*.02),{steer:E||T,throttle:(A>.04?A:0)-(R>.04?R:0),boost:w(5)>.5||w(4)>.5}}return{touch:r,get enabled(){return a},get device(){return o.device},sample(){let b=S();if(!a)return o.throttle=o.steer=o.brake=0,o.boost=!1,o;let _=(p("right")?1:0)-(p("left")?1:0),w=(p("go")?1:0)-(p("back")?1:0),E=l?r:null;return _||p("left")?(o.steer=_,o.analog=!1):b?.steer?(o.steer=b.steer,o.analog=!0):E?.steer?(o.steer=E.steer,o.analog=!0):(o.steer=0,o.analog=o.device!=="keyboard"),o.throttle=C2(w||b?.throttle||E?.throttle||0),o.brake=0,o.boost=p("boost")||!!b?.boost||!!E?.boost,M(o.boost),o},on(b,_){return e.has(b)||e.set(b,new Set),e.get(b).add(_),()=>e.get(b).delete(_)},fire:d,setTouch(b){l=!!b,b||g()},setEnabled(b){b=!!b,b!==a&&(b||v(),a=b,h=!0)},releaseAll:v,dispose(){v();for(let b of s)b();e.clear()}}}function ix(i,t){let e=0,n=null,s=0,r=l=>!l.disabled&&l.offsetParent!==null&&l.getClientRects().length;function o(l,c){let h=[...i().querySelectorAll("button,a[href]")].filter(r);if(!h.length)return;let f=document.activeElement;if(!h.includes(f)){h[0].focus();return}let u=f.getBoundingClientRect(),m=u.left+u.width/2,d=u.top+u.height/2,x=null,p=1e9;for(let g of h){if(g===f)continue;let v=g.getBoundingClientRect(),M=v.left+v.width/2-m,y=v.top+v.height/2-d,S=M*l+y*c,b=Math.abs(M*c)+Math.abs(y*l);if(S<6)continue;let _=S+b*2.4;_<p&&(p=_,x=g)}x&&(x.focus(),x.scrollIntoView({block:"nearest"}),x.getAttribute("role")==="radio"&&x.parentElement===f.parentElement&&x.click())}function a(l){e=requestAnimationFrame(a);let c=null;for(let d of Lf())if(d?.connected){c=d;break}if(!c)return;let h=d=>c.buttons[d]?.pressed,f=(h(15)?1:0)-(h(14)?1:0)||(Math.abs(c.axes[0])>.55?Math.sign(c.axes[0]):0),u=(h(13)?1:0)-(h(12)?1:0)||(Math.abs(c.axes[1])>.55?Math.sign(c.axes[1]):0),m={a:h(0),b:h(1),m:h(9),d:f||u?`${f},${u}`:""};if(n){if(m.a&&!n.a){let d=document.activeElement;d&&i().contains(d)?d.click():o(0,0)}(m.b&&!n.b||m.m&&!n.m)&&t(m.m&&!n.m),m.d&&(m.d!==n.d||l>s)&&(s=l+(m.d!==n.d?380:130),Math.abs(f)>Math.abs(u)||!u?o(f,0):o(0,u))}n=m}return{start(){n=null,e||(e=requestAnimationFrame(a))},stop(){cancelAnimationFrame(e),e=0}}}function sx(i,t){let e=ct("style",{id:"fauramin-ui"});e.textContent=Lg,document.getElementById(e.id)||document.head.append(e);let n=ct("div",{class:"fm"});i.append(n);let s=T=>{T&&(n.style.setProperty("--paint",T.color),n.style.setProperty("--paint-dark",T.dark),n.style.setProperty("--paint-ink",kh(T.color)))},r=Wg(t,s),o=Zg(t),a=Jg(t),l=jg(t),c=Qg(t),h={title:r,hud:o,pause:a,complete:l,replay:c};for(let T in h)h[T].el.inert=!0,n.append(h[T].el);let f=ct("button",{type:"button",class:"icon mute",onclick:()=>{t.setMuted(!t.muted),y()}});r.el.append(f);let u=window.FAURAMIN_VERSIONS_URL;u&&window.top===window&&r.el.append(ct("a",{class:"past",href:u},"Versions"));let m='<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/>',d=null,x=null,p=null,g=v();function v(){return{orbits:[],corners:[],stats:null,track:[]}}function M(T){let A=g.track,R=A[A.length-1];if(!T?.working){R&&A.push(null);return}(!R||Math.hypot(T.x-R.x,T.z-R.z)>1.5)&&A.length<12e3&&A.push({x:T.x,z:T.z})}function y(){let T=!!t.muted;T!==d&&(d=T,f.innerHTML=`${m}${T?'<path d="M13 8l4 4M17 8l-4 4"/>':'<path d="M13 7.4q2 2.6 0 5.2M15.4 5.2q3.6 4.8 0 9.6"/>'}</svg>`,f.setAttribute("aria-label",T?"Turn sound on":"Turn sound off"),a.sound(T))}let S=ix(()=>h[x].el,T=>{x==="pause"?t.resume():x==="replay"?t.endReplay?.():x==="title"&&T&&r.first.click()}),b=matchMedia("(pointer: coarse)").matches;ln(n,"touching",b),t.input?.on?.("device",T=>ln(n,"touching",T==="touch")),addEventListener("keydown",T=>{T.code==="Enter"&&!T.repeat&&x&&x!=="hud"&&(!document.activeElement||document.activeElement===document.body)&&(T.preventDefault(),h[x].first?.click())});let _={el:n,get inset(){return h[x]?.el.querySelector(".shelf")?.offsetHeight??0},get screen(){return x},get choice(){return r.choice},show(T){if(!h[T])return;let A=x;x=T,T==="hud"&&(A!=="pause"&&(g=v(),o.reset()),s(p?.sim?.implement?.def??r.selected().i)),A==="hud"&&T!=="hud"&&o.releaseTouch(),T==="title"?r.sync():r.stop(),T==="pause"&&a.sync(p),T==="complete"&&l.sync(p,g);for(let R in h){let C=R===T;h[R].el.classList.toggle("show",C),h[R].el.inert=!C}t.input?.setEnabled?.(T==="hud"),T==="hud"?document.activeElement?.blur?.():h[T].first?.focus({preventScroll:!0}),T==="hud"?S.stop():S.start(),y()},frame(T){p=T,y(),x==="hud"?(T.sim?.implement?.def&&E(T.sim.implement.def),M(T.sim?.implement),o.frame(T)):x==="replay"&&c.frame(T)},event(T){T.type==="orbit"&&er(T)?g.orbits.push(T.quality??0):T.type==="corner"?g.corners.push(T.quality??0):T.type==="complete"&&(g.stats=T.stats?{...T.stats}:null),x==="hud"&&o.event(T)}},w=null;function E(T){T!==w&&(w=T,s(T))}return _}function Gh(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var Df=(i,t)=>{let e=i.createBuffer(1,t.length,i.sampleRate);return e.copyToChannel(t,0),e};function Nf(i,t){let e=0,n=0;for(let r of i)n+=r;n/=i.length;for(let r=0;r<i.length;r++)i[r]-=n,e+=i[r]*i[r];let s=t/Math.sqrt(e/i.length||1);for(let r=0;r<i.length;r++)i[r]*=s;return i}function rx(i,t,e,n){let s=i.sampleRate,r=Gh(n),o=120/t,a=Math.max(4,Math.round(1.7/o)),l=Math.round(a*o*s),c=new Float32Array(l),h=Math.round(.11*s),f=[];for(let x=0;x<6;x++){let p=new Float32Array(h),g=1+(r()-.5)*.07,v=r()*.3,M=0,y=0,S=0;for(let b=0;b<h;b++){let _=b/s,w=1-Math.exp(-_/.0012),E=0;E+=.5*Math.exp(-_/.026)*Math.sin(6.2832*58*g*_+v),E+=(.6+.2*e)*Math.exp(-_/.017)*Math.sin(6.2832*104*g*_),E+=(.75+.5*e)*Math.exp(-_/.0105)*Math.sin(6.2832*193*g*_),E+=(.5+.75*e)*Math.exp(-_/.0075)*Math.sin(6.2832*371*g*_+1),E+=(.16+.5*e)*Math.exp(-_/.0048)*Math.sin(6.2832*720*g*_);let T=r()*2-1;M+=.32*(T-M);let A=2*Math.sin(3.1416*1900/s);y+=A*S,S+=A*(T-y-.35*S),E+=(.5-.1*e)*Math.exp(-_/.0034)*S*.9+(.06+.22*e)*Math.exp(-_/.02)*M,p[b]=E*w}f.push(p)}let u=[1,.9,1.06,.86,1.03,.95],m=a*6,d=l/m;for(let x=0;x<m;x++){let p=u[x%6]*(1+(r()-.5)*(.14-.05*e)),g=Math.round(x*d+(r()-.5)*d*.03+(x%6-2.5)*d*.008),v=f[x*5%6];for(let M=0;M<h;M++){let y=(g+M+l)%l;c[y]+=v[M]*p}}return Df(i,Nf(c,.2))}function Wh(i,t,e,n){let s=Math.round(t*i.sampleRate),r=Math.round(.12*i.sampleRate),o=Gh(n),a=new Float32Array(s+r),l=0,c=0,h=0;for(let u=0;u<s+r;u++){let m=o()*2-1;e==="white"?a[u]=m:e==="brown"?(l=l*.996+m*.06,a[u]=l):(l=.99765*l+m*.099,c=.963*c+m*.2965,h=.57*h+m*1.0527,a[u]=l+c+h+m*.1848)}let f=a.slice(0,s);for(let u=0;u<r;u++){let m=u/r;f[u]=a[u]*Math.sqrt(m)+a[s+u]*Math.sqrt(1-m)}return Df(i,Nf(f,.2))}function ox(i,t,e){let n=i.sampleRate,s=Math.round(t*n),r=Gh(e),o=new Float32Array(s);for(let a=0;a<t*330;a++){let l=r()<.09,c=l?130+r()*190:420+r()*r()*2600,h=l?.014+r()*.012:.0015+r()*.005,f=(l?1.5:.75)*r()**1.6,u=Math.floor(r()*s),m=Math.round(h*6*n),d=r();for(let x=0;x<m;x++){let p=x/n;o[(u+x)%s]+=f*Math.exp(-p/h)*(Math.sin(6.2832*c*p)*(1-d*.6)+(r()*2-1)*d)}}return Df(i,Nf(o,.2))}function ax(i){let t=i.sampleRate,e=Math.round(1.5*t),n=i.createBuffer(2,e,t);for(let s=0;s<2;s++){let r=Gh(91+s),o=n.getChannelData(s),a=0;for(let l=0;l<e;l++){let c=l/t;a+=(.34-.2*(c/1.5))*(r()*2-1-a),o[l]=c<.012?0:a*Math.exp(-c/.33)*.5}for(let l of[.031,.067,.113])o[Math.round((l+s*.004)*t)]+=.22}return n}var L2=750,D2=2150,ys=[800,1300,2e3],vn=(i,t=0,e=1)=>i<t?t:i>e?e:i,N2=(i,t,e)=>i+(t-i)*e,F2=[0,2,4,7,9],Ci=i=>293.66*2**((F2[(i%5+5)%5]+12*Math.floor(i/5))/12);function lx(i={}){let t=i.ctx??null,e=null,n=!1,s=!1,r=0,o=0,a=0,l=.5,c=0,h=0,f=0,u=0,m=0,d=-1,x=new WeakMap;function p(I,D,U=.06){let z=x.get(I);z!==void 0&&Math.abs(z-D)<Math.max(1e-4,Math.abs(D)*.004)||(x.set(I,D),I.setTargetAtTime(D,t.currentTime,U))}let g=(I,D)=>{let U=t.createGain();return U.gain.value=I,D&&U.connect(D),U},v=(I,D,U,z,G)=>{let W=t.createBiquadFilter();return W.type=I,W.frequency.value=D,W.Q.value=U,G!=null&&(W.gain.value=G),z&&W.connect(z),W},M=(I,D,U=0)=>{let z=t.createBufferSource();return z.buffer=I,z.loop=!0,z.connect(D),z.start(0,U),z};function y(){let I=t.createWaveShaper(),D=new Float32Array(1025);for(let it=0;it<=1024;it++){let et=it/512-1,yt=Math.abs(et);D[it]=Math.sign(et)*(yt<.7?yt:.7+.22*Math.tanh((yt-.7)/.22))}I.curve=D,I.connect(t.destination);let U=t.createDynamicsCompressor();U.threshold.value=-12,U.knee.value=9,U.ratio.value=10,U.attack.value=.004,U.release.value=.22,U.connect(I);let z=v("highpass",42,.7,U),G=g(0,z),W=t.createConvolver();W.normalize=!1,W.buffer=ax(t),W.connect(g(.16,G));let q=g(0,G),O=g(1,G),$=g(1,G),J=g(.62,G),Q=g(.42,G),j=g(1,G);J.connect(g(.35,W)),Q.connect(g(.9,W)),q.connect(g(.12,W));let dt=v("lowpass",900,.5,q),xt=v("peaking",260,.9,dt,4),st=v("lowshelf",110,.7,xt,0),rt=[];ys.forEach((it,et)=>{for(let yt of[0,1]){let kt=g(0,st);rt.push({r:it,i:et,L:yt,g:kt,s:M(rx(t,it,yt?.95:.12,11+et*7+yt*3),kt,et*.13)})}});let _t=Wh(t,2.3,"white",5),vt=Wh(t,3.7,"pink",6),It=Wh(t,4.3,"brown",7),Ct=ox(t,3.1,8),wt=g(0,q),Et=t.createOscillator();Et.type="sine",Et.connect(wt),Et.start();let at=v("bandpass",2400,9,g(1.4,wt));M(_t,at);let bt=g(0,q),ft=v("bandpass",700,.8,bt);M(vt,ft,1.1);let Lt=g(0,O),Tt=v("lowpass",130,.8,Lt);M(It,Tt);let V=g(0,O),qt=v("lowpass",1500,.4,v("highpass",170,.4,V)),Bt=M(Ct,qt),Ft=g(0,O),mt=v("bandpass",620,.7,Ft);M(vt,mt,.6);let $t=g(0,O),Rt=v("bandpass",4300,.6,$t);M(_t,Rt,.9);let Vt=g(0,$),B=v("bandpass",520,1.3,Vt),F=[1,2.004,3.01].map((it,et)=>{let yt=t.createOscillator();return yt.type=et?"triangle":"sawtooth",yt.frequency.value=220*it,yt.connect(g([.5,.45,.2][et],B)),yt.start(),{o:yt,m:it}}),K=g(0,$),ht=v("bandpass",2900,1.2,K);M(_t,ht,1.4);let ot=g(0,j),pt=v("lowpass",420,.3,v("highpass",90,.4,ot));M(vt,pt,2);let gt=g(0,j);M(vt,v("bandpass",2600,.5,gt),.3),e={master:G,engine:q,tone:dt,chest:st,layers:rt,whG:wt,whistle:Et,whB:at,intakeG:bt,intake:ft,rumG:Lt,rum:Tt,tearG:V,tear:qt,crumb:Bt,ripG:Ft,rip:mt,strawG:$t,pumpG:Vt,pumpF:B,pump:F,hissG:K,windG:ot,wind:pt,leafG:gt,fx:J,bells:Q,amb:j,white:_t,pink:vt},G.gain.setTargetAtTime(n?0:.56,t.currentTime,.25),a=t.currentTime+1.5}let S=(I,D,U,z,G)=>{I.gain.setValueAtTime(1e-4,D),I.gain.linearRampToValueAtTime(z,D+U),I.gain.exponentialRampToValueAtTime(1e-4,D+U+G)};function b(I,D,U,z,G,{type:W="sine",to:q,a:O=.002,glide:$=G}={}){let J=t.createOscillator(),Q=g(0,I);J.type=W,J.frequency.setValueAtTime(U,D),q&&J.frequency.exponentialRampToValueAtTime(q,D+$),S(Q,D,O,z,G),J.connect(Q),J.start(D),J.stop(D+O+G+.05)}function _(I,D,U,z,G,W,q,{to:O,a:$=.001,src:J=e.white}={}){let Q=t.createBufferSource(),j=g(0,I),dt=v(U,z,G,j);Q.buffer=J,Q.loop=!0,O&&(dt.frequency.setValueAtTime(z,D),dt.frequency.exponentialRampToValueAtTime(O,D+q)),S(j,D,$,W,q),Q.connect(dt),Q.start(D,Math.random()*1.5),Q.stop(D+$+q+.05)}let w=(I,D,U=1)=>[187,331,524,811,1290,2070].forEach((z,G)=>b(e.fx,I,z*U*(1+(Math.random()-.5)*.02),D*[.2,.17,.12,.08,.05,.03][G],[.5,.42,.3,.22,.15,.09][G]));function E(I,D=1){b(e.fx,I,128,.85*D,.24,{to:44,glide:.12}),_(e.fx,I,"lowpass",1100,.7,.5*D,.07),w(I,D),_(e.fx,I+.075,"bandpass",1500,2,.13*D,.05),w(I+.082,D*.3,1.13),_(e.fx,I+.15,"bandpass",1900,3,.06*D,.04)}function T(I){b(e.fx,I,86,.95,.3,{to:36,glide:.16}),_(e.fx,I,"lowpass",340,.6,.75,.16,{src:e.pink}),_(e.fx,I+.03,"bandpass",700,.6,.35,.28,{src:e.pink,a:.03}),w(I,.16,.8)}function A(I,D,U=1,z=.7){b(e.bells,I,D,.34*U,z),b(e.bells,I,D*2.001,.07*U,z*1.5,{a:.006}),b(e.bells,I,D*3.93,.1*U,z*.28),b(e.bells,I,D*9.2,.03*U,.05),_(e.bells,I,"bandpass",1300,1.5,.12*U,.018)}function R(I){let D=2+Math.floor(Math.random()*4),U=2500+Math.random()*1900,z=Math.random()>.5,G=.006+Math.random()*.009,W=t.createStereoPanner();W.pan.value=Math.random()*1.6-.8,W.connect(e.amb),C(W,D*.2+1);for(let q=0;q<D;q++)b(W,I+q*(.09+Math.random()*.05),U*(1+.05*q),G,.06+Math.random()*.05,{to:U*(z?1.28:.78),a:.012})}let C=(I,D)=>{i.ctx||setTimeout(()=>I.disconnect(),D*1e3)};function L(I,D){let U=t.currentTime,z=Bh(D),G=I.type;if(G==="line"&&(r=I.streak??(z>=2?r+1:0)),G==="line"||G==="orbit"&&!er(I)){if(G==="line"&&Oh(r)){[0,2,4].forEach((O,$)=>A(U+$*.085,Ci(O+2),.75)),A(U+.27,Ci(7),.5,1.3);return}z>=2&&U-d>.9&&(d=U,A(U,Ci(o++%5),z===3?.26:.17,.4));return}if(!z)return;let W=Math.min(4,Math.floor(r/5)),q=z===3?1:.5;A(U,Ci(W),q),z>=2&&A(U+.085,Ci(W+2),q),G==="orbit"&&z>=2&&A(U+.18,Ci(W+4),q,1),z===3&&A(U+(G==="corner"?.17:.3),Ci(W+5),.5,1.3)}function P(I){[[0,4],[.17,3],[.34,2],[.62,4],[.79,5],[.96,7],[1.36,9]].forEach(([D,U],z)=>A(I+D,Ci(U),z===6?1.05:.85,z===6?2:.8));for(let[D,U]of[[.05,146.83],[.05,220],[1.36,146.83],[1.36,220],[1.36,369.99]])b(e.bells,I+D,U,.13,D>1?2.6:1.3,{a:.09,type:"triangle"})}let N={get context(){return t},unlock(){if(!t){let I=globalThis.AudioContext??globalThis.webkitAudioContext;if(!I)return;try{t=new I({latencyHint:"interactive"})}catch{return}}e||y(),!s&&t.state==="suspended"&&t.resume&&!i.ctx&&t.resume().catch(()=>{})},frame(I){if(!e||s)return;let D=t.currentTime,U=vn(D-m,0,.1);if(U<.012)return;m=D;let z=I.mode==="title"||I.mode==="complete",G=I.mode==="complete",W=G?0:Math.abs(I.v||0),q=vn(((I.timeScale||1)-1)/3),O=I.working&&!G&&W>.15,$=(Ct,wt,Et)=>Ct+(wt-Ct)*(1-Math.exp(-U/Et));f=$(f,G?0:vn(I.rpm||0),.07),h=$(h,G?0:vn(I.load||0,0,1.4),.1),c=$(c,vn(f*(.35+.75*h)),h>c?.55:.3),u=$(u,I.unfolding&&!G?1:0,I.unfolding?.12:.06);let J=N2(L2,D2,f)*(1+.04*q),Q=vn(h),j=J<=ys[1]?vn((J-ys[0])/(ys[1]-ys[0])):1+vn((J-ys[1])/(ys[2]-ys[1]));for(let Ct of e.layers){let wt=vn(1-Math.abs(j-Ct.i)),Et=Math.sin(wt*1.5708)*(Ct.L?Math.sin(Q*1.5708):Math.cos(Q*1.5708));p(Ct.g.gain,Et,.05),p(Ct.s.playbackRate,J/Ct.r,.04)}let dt=vn(h-.55,0,.6)*vn(1.15-f);p(e.engine.gain,(z?.4:1)*(.17+.12*f+.13*Q+.03*q)),p(e.tone.frequency,900+700*f+1900*Q+600*q),p(e.chest.gain,8*dt-1,.12),p(e.whistle.frequency,1500+2300*c,.08),p(e.whB.frequency,1500+2300*c,.08),p(e.whG.gain,.03*c*c,.08),p(e.intake.frequency,420+700*f),p(e.intakeG.gain,.05+.16*f*(.4+.6*Q));let xt=vn(W/9.5,0,1.3),st=Math.sqrt(vn((I.width||10)/16,.2,1.5)),rt=O?xt**.7*st:0,_t=1+.45*q,vt=z?.45:1;p(e.rumG.gain,vt*((O?.42*rt:.12*xt)*_t),.09),p(e.rum.frequency,95+70*xt+40*q),p(e.tearG.gain,vt*.76*rt*_t,.05),p(e.tear.frequency,900+1500*xt+1600*q),p(e.crumb.playbackRate,.72+.36*Math.min(1,xt)+.14*q),p(e.ripG.gain,vt*.36*rt*_t,.06),p(e.rip.frequency,420+330*xt+220*q),p(e.strawG.gain,vt*(.05*rt+.012*xt)*(1+q),.06);let It=205+120*f+46*u;for(let Ct of e.pump)p(Ct.o.frequency,It*Ct.m,.09);p(e.pumpF.frequency,It*2.3,.09),p(e.pumpG.gain,vt*.26*u,.04),p(e.hissG.gain,vt*.06*u,.04),l+=(Math.random()-.5)*U*.9+(.5-l)*U*.25,l=vn(l,.1,1),p(e.windG.gain,(.07+.13*l)*(1+.9*q+.3*xt),.3),p(e.wind.frequency,260+330*l+420*q,.3),p(e.leafG.gain,.012+.02*l*l,.4),D>a&&(a=D+1.8+Math.random()*5.5,q<.3&&R(D+.02))},event(I){if(!e||s||!I)return;let D=t.currentTime,U=vn(I.quality??0);switch(I.type){case"unfold-start":_(e.fx,D,"bandpass",2300,2,.3,.03),w(D,.22,1.5);break;case"wing-down":E(D,.9+Math.random()*.15);break;case"unfold-done":b(e.fx,D+.05,96,.4,.16,{to:60});break;case"fold-done":E(D,.5);break;case"lower":T(D);break;case"lift":_(e.hissG,D,"bandpass",1800,1,1.6,.3,{a:.05}),b(e.fx,D,190,.07,.38,{to:265,type:"triangle",a:.05}),w(D+.36,.12,.9);break;case"soil-enter":_(e.fx,D,"bandpass",480,.5,.5,.35,{a:.02,src:e.pink}),b(e.fx,D,64,.4,.22,{to:42});break;case"soil-exit":_(e.fx,D,"bandpass",900,.6,.16,.22,{a:.02,to:500,src:e.pink});break;case"line":case"corner":case"orbit":L(I,U);break;case"bump":{r=0;let z=vn((I.speed??2)/5,.2,1);E(D,.55*z),_(e.fx,D+.02,"bandpass",2700,9,.9*z,.42,{to:1250,a:.03}),_(e.fx,D+.05,"bandpass",3900,14,.6*z,.3,{to:2300,a:.04});break}case"flip":_(e.fx,D,"bandpass",2100,2,.22,.04),E(D+1.45,.6);break;case"milestone":A(D,Ci(0),.8,1),A(D+.14,Ci(3),.8,1.2);break;case"complete":P(D+.25);break}},setMuted(I){n=!!I,e&&e.master.gain.setTargetAtTime(n?0:.56,t.currentTime,.04)},suspend(){s=!0,t&&!i.ctx&&t.suspend().catch(()=>{})},resume(){s=!1,e&&t&&!i.ctx&&t.resume().catch(()=>{})},dispose(){t&&!i.ctx&&t.close().catch(()=>{}),t=e=null}};if(!i.ctx&&typeof addEventListener=="function"){let I=()=>{if(N.unlock(),t?.state==="running"||e)for(let D of["pointerdown","keydown"])removeEventListener(D,I,!0)};for(let D of["pointerdown","keydown"])addEventListener(D,I,!0)}return N}var Ff=Math.PI/180;function U2({vfov:i,horizon:t,line:e,frac:n,aspect:s}){let r=Math.tan(i*Ff/2),o=Math.atan((.5-t)*2*r),a=16/(n*2*r*s),l=Math.atan((e-.5)*2*r),c=a/Math.cos(l);return{up:c*Math.sin(o+l),back:c*Math.cos(o+l)+2.4,pitch:o/Ff,fov:i}}var nr=(i,t,e)=>i+(t-i)*e;function k2(i){let t=Math.min(1,Math.max(0,(i-.6)/.9));return U2({vfov:nr(110,84,t),horizon:nr(.2,.17,t),line:.53,frac:nr(.405,.215,t),aspect:i})}var Pa=[{id:"clip",lag:.055,rig:k2},{id:"near",lag:.09,rig:()=>({back:15,up:8,fov:68,pitch:24})},{id:"drone",lag:.12,rig:()=>({back:6,up:46,fov:60,pitch:82})}],Ii=(i,t,e,n)=>e<=0?t:t+(i-t)*Math.exp(-n/e),z2=i=>Math.atan2(Math.sin(i),Math.cos(i)),Xh=class{constructor(t){this.camera=t,this.mode=0,this.zoom=1,this.zoomT=1,this.yaw=0,this.back=20,this.up=17.8,this.fov=110,this.pitch=40,this.kick=0,this.shake=0,this.dodge=new Pt,this.t=0,this.obstacles=[],this.cine=0,this.cineT=0}cycle(){return this.mode=(this.mode+1)%Pa.length,Pa[this.mode].id}addZoom(t){this.zoomT=Math.min(1.7,Math.max(.45,this.zoomT*Math.exp(t)))}snap(t){this.yaw=t.yaw;let e=Pa[this.mode].rig(this.aspect??1.6);this.back=e.back,this.up=e.up,this.fov=e.fov,this.pitch=e.pitch,this.zoom=this.zoomT,this.dodge.set(0,0)}thump(t){this.shake=Math.min(1,this.shake+t)}update(t,e,{boost:n=0,aspect:s=1,reduced:r=!1}={}){this.t+=e;let o=this.camera,a=Pa[this.mode].lag;this.aspect=s;let l=Pa[this.mode].rig(s);this.back=Ii(this.back,l.back,.25,e),this.up=Ii(this.up,l.up,.25,e),this.fov=Ii(this.fov,l.fov,.25,e),this.pitch=Ii(this.pitch,l.pitch,.25,e),this.zoom=Ii(this.zoom,this.zoomT,.12,e),this.kick=Ii(this.kick,n,.3,e),this.yaw=this.yaw+z2(t.yaw-this.yaw)*(1-Math.exp(-e/(a/(1+n*3)))),this.cine=Ii(this.cine,this.cineT,.9,e);let c=this.yaw+this.cine*(.6+.22*Math.sin(this.t*.09)),h=nr(this.back*this.zoom,19,this.cine),f=nr(this.up*this.zoom,7,this.cine),u=t.x+Math.sin(c)*h,m=t.z+Math.cos(c)*h,d=0,x=0;for(let M of this.obstacles){let y=u-M.x,S=m-M.z,b=Math.hypot(y,S)||.001,_=5;if(b<_){let w=(1-b/_)**2*_,E=Math.cos(c),T=-Math.sin(c),A=y*E+S*T>=0?1:-1;d+=E*A*w,x+=T*A*w}}this.dodge.x=Ii(this.dodge.x,d,.12,e),this.dodge.y=Ii(this.dodge.y,x,.12,e),u+=this.dodge.x,m+=this.dodge.y,this.shake=Ii(this.shake,0,.16,e);let p=r?0:this.shake*.35;o.position.set(u+Math.sin(this.t*71)*p,f+Math.sin(this.t*93)*p,m);let g=nr(this.pitch,13,this.cine)*Ff;o.rotation.set(-g,c,0,"YXZ");let v=nr(this.fov,s>1?58:74,this.cine)+this.kick*3;(Math.abs(o.fov-v)>.001||o.aspect!==s)&&(o.fov=v,o.aspect=s,o.updateProjectionMatrix()),o.updateMatrixWorld()}};var di=1/120,Uf=4,O2=24,bs=new URLSearchParams(location.search),qh=(i,t)=>i.find(e=>e.id===t)??i[0],Ms={get(i,t){try{return JSON.parse(localStorage.getItem("fauramin."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fauramin."+i,JSON.stringify(t))}catch{}}},ir=(i,t,e)=>i+(t-i)*e,cx=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e;function B2(){let i=document.getElementById("view"),t;try{t=new Vc({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{document.getElementById("fatal").style.display="grid";return}let e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new Mn(62,1,.5,6e3),s=new Xh(n),r=nx(window),o=lx(),a=bs.get("quality")??Ms.get("quality",matchMedia("(pointer: coarse)").matches?"low":"high"),l=Ms.get("muted",!1),c=Ms.get("assist","soft"),h={fieldId:bs.get("field")??Ms.get("field","windrow"),tractorId:bs.get("tractor")??"verdant",implementId:bs.get("implement")??"talon16"},f,u,m,d,x,p,g,v,M=null,y=null,S="title",b=0,_=0,w=1,E=!1,T=60,A=1,R=0,C=!1,L=null,P=0,N=0,I=new H,D={x:0,z:0,yaw:0,v:0};function U(){for(let at of[m,u,p,g,d,x])at?.dispose?.()}function z(){U();let at=qh(Xc,h.fieldId),bt=qh(Sd,h.tractorId),ft=qh(wd,h.implementId);v=new va({fieldDef:at,tractorDef:bt,implementDef:ft}),v.assist.mode=c,f=new Ps,u=cg({renderer:t,scene:f,fieldDef:at,quality:a}),m=Bm({renderer:t,scene:f,fieldSim:v.field,fieldDef:at,quality:a}),d=Ig({scene:f,quality:a}),x=Pg({scene:f,quality:a}),p=gf(bt),g=bf(ft,bt),f.add(p.group,g.group),s.obstacles=at.obstacles,y=null,b=0,W()}function G(){return y??v}function W(){let at=G().vehicle;s.snap({x:at.x,z:at.z,yaw:at.yaw})}function q(at){S=at,s.cineT=at==="title"?1:0,$.show(at==="play"?"hud":at),r.setTouch?.(at==="play"),at==="pause"?o.suspend():o.resume()}let O={tractors:Sd,implements:wd,fields:Xc,input:r,choice:h,get quality(){return a},get muted(){return l},get assist(){return c},preview(at){h={...h,...at},O.choice=h,z(),M=uh(v),s.cine=1},start(at={}){h={...h,...at},O.choice=h,Ms.set("field",h.fieldId),o.unlock(),z(),M=bs.has("auto")?uh(v):null,E=!1,w=1,q("play"),s.cine=e?0:.7,i.focus?.()},resume(){S==="pause"&&q("play")},pause(){S==="play"&&q("pause")},restart(){O.start()},menu(){E=!1,O.preview({}),q("title")},setAssist(at){c=at,Ms.set("assist",at),v.assist.mode=at},setQuality(at){a=at,Ms.set("quality",at)},setMuted(at){l=at,Ms.set("muted",at),o.setMuted(at)},replay(){y=v.makeReplay(),m.reset(),d.reset(),b=0,W(),q("replay")},endReplay(){J()}},$=sx(document.getElementById("ui"),O);o.setMuted(l);function J(){if(y){for(;!y.finished;)y.step(di),y.strokes.length>2e3&&Q(y,!0);Q(y,!0),m.syncFromSim?.(),y=null,q("complete")}}function Q(at,bt){if(at.strokes.length){if(bt)m.paintMany(at.strokes,{dry:!0});else for(let ft of at.strokes)m.paint(ft);at.strokes.length=0}}let j=()=>S==="play";r.on("fold",()=>j()&&v.implement.toggleFold()),r.on("lower",()=>j()&&v.implement.toggleLower()),r.on("cruise",()=>{j()&&(E=!E)}),r.on("camera",()=>{(S==="play"||S==="replay")&&s.cycle()}),r.on("assist",()=>{j()&&O.setAssist({off:"soft",soft:"gps",gps:"off"}[c])}),r.on("reset",()=>{j()&&(v.vehicle.reset(v.field.def?.start??qh(Xc,h.fieldId).start),v.implement.reset(v.vehicle),W())}),r.on("pause",()=>{S==="play"?O.pause():S==="pause"?O.resume():S==="replay"&&J()}),r.on("mute",()=>O.setMuted(!l)),r.on("zoom",at=>{(S==="play"||S==="replay")&&s.addZoom(at)}),addEventListener("blur",()=>{S==="play"&&!C&&O.pause()});let dt={throttle:0,steer:0,brake:0,boost:!1,analog:!1};function xt(at){if(L)return Object.assign(dt,{throttle:0,steer:0,brake:0,boost:!1,analog:!1},L);if(M&&!y)return Object.assign(dt,{boost:!1,brake:0,analog:!0},M.controls(at));let bt=r.sample();return Object.assign(dt,bt),E&&(bt.throttle<-.1||bt.brake>.1?E=!1:dt.throttle=1),dt}function st(at){let bt=G(),ft=1;S==="replay"?ft=Math.max(6,v.time/O2):M?ft=S==="play"?Number(bs.get("speed")??1):1:S==="play"&&(ft=xt(0).boost?Uf:1),w=ir(w,ft,1-Math.exp(-at/.18)),b+=at*w;let Lt=Math.min(Math.floor(b/di),S==="replay"?2400:240);for(b-=Lt*di,b>di*4&&(b=0);Lt-- >0&&!bt.finished;)y?y.step(di):(M&&xt(di),v.step(dt,di));Q(bt);for(let Tt of bt.events)rt(Tt,bt);bt.events.length=0,y?.finished&&J()}function rt(at,bt){S!=="title"&&(y||($.event(at),o.event(at)),at.type==="lower"?(d.burst("drop",bt.implement.x,bt.implement.z,{yaw:bt.implement.yaw,width:bt.implement.def.width}),s.thump(.5)):at.type==="wing-down"?s.thump(.35):at.type==="bump"?s.thump(Math.min(1,at.speed/6)):(at.type==="corner"||at.type==="orbit")&&at.quality>.85?d.burst("perfect",at.x??bt.implement.x,at.z??bt.implement.z):at.type==="complete"&&!y&&(m.syncFromSim?.(),d.burst("complete",bt.vehicle.x,bt.vehicle.z),m.setHighlight?.(null),setTimeout(()=>{S==="play"&&q("complete")},C?0:1800)))}function _t(at){_+=at,S!=="pause"&&S!=="complete"&&st(at);let bt=G(),ft=bt.vehicle,Lt=bt.implement,Tt=Math.min(1,b/di),V=ft.prev??ft,qt=Lt.prev??Lt;D.x=ir(V.x,ft.x,Tt),D.z=ir(V.z,ft.z,Tt),D.yaw=cx(V.yaw,ft.yaw,Tt),D.v=ft.v,p.group.position.set(D.x,0,D.z),p.group.rotation.y=D.yaw;let Bt=ir(qt.x,Lt.x,Tt),Ft=ir(qt.z,Lt.z,Tt),mt=cx(qt.yaw,Lt.yaw,Tt);g.group.position.set(Bt,0,Ft),g.group.rotation.y=mt;let $t=S==="pause"?0:at*w;p.update(ft,$t),g.update(Lt,ft,$t),s.update(D,at,{boost:Math.min(1,(w-1)/(Uf-1)),aspect:n.aspect0??1,reduced:e}),N=ir(N,$.inset??0,1-Math.exp(-at/.2)),N>1?n.setViewOffset(innerWidth,innerHeight,0,N/2,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),Lt.working&&d.emitSoil(Bt,Ft,mt,Lt.def?.width??10,ft.v,Lt.segments()),p.exhaustPoint&&(p.exhaustPoint(I),d.emitExhaust(I.x,I.y,I.z,ft.load));let Rt={dt:$t,time:_,camera:n,focus:D};u.update(Rt),Rt.time=bt.time,m.update(Rt),d.update($t,n),x.update({dt:at,sim:bt,visible:S==="play"&&!y&&!M&&w<1.5}),v.field.progress>.9&&!y&&S==="play"&&(P&31)===0&&m.setHighlight?.(v.field.remainingPatches()),$.frame({sim:bt,speedKmh:Math.abs(ft.v)*3.6,timeScale:w,paused:S==="pause",assist:c,cruise:E,fps:T,mode:S}),o.frame({rpm:ft.rpm,load:ft.load,v:ft.v,working:Lt.working,width:Lt.def?.width??10,unfolding:Object.values(Lt.wings).some(Vt=>Vt.t>.001&&Vt.t<.999),timeScale:S==="replay"?Math.min(w,Uf):w,mode:S}),t.render(f,n),P++}function vt(){let at=innerWidth,bt=innerHeight;n.aspect0=at/bt,A=Math.min(devicePixelRatio||1,a==="low"?1.25:2)*It,t.setPixelRatio(A),t.setSize(at,bt,!1)}let It=1;function Ct(at){T=ir(T,1/Math.max(at,.001),.05),R=T<45?R+at:0,R>2.5&&It>.55&&(It*=.82,R=0,vt())}addEventListener("resize",vt),O.preview({}),q("title"),vt(),(bs.has("play")||bs.has("auto"))&&O.start();let wt=performance.now();function Et(at){if(requestAnimationFrame(Et),C)return;let bt=Math.min(.05,(at-wt)/1e3);wt=at,!document.hidden&&(Ct(bt),_t(bt))}requestAnimationFrame(Et),window.__game={api:O,rig:s,renderer:t,get sim(){return v},get mode(){return S},get surface(){return m},get guide(){return x},get fps(){return T},get timeScale(){return w},get replaying(){return y},manual(at){C=at,wt=performance.now()},frame:_t,setForced(at){L=at},setPilot(at){M=at?uh(v):null},run(at,bt=1/60){for(let ft=0;ft<at;ft+=bt)_t(bt)},fastForward(at){for(let bt=0;bt<at/di&&!v.finished;bt++)xt(di),v.step(dt,di),(bt&4095)===0&&Q(v,!0);Q(v,!0);for(let bt of v.events)rt(bt,v);v.events.length=0,W()}}}B2();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
