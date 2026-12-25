(()=>{var xp=0,hd=1,vp=2;var qs=1,yp=2,Xr=3,ds=0,ui=1,ye=2,Xn=0,qr=1,ud=2,dd=3,fd=4,pc=5;var qn=100,_p=101,bp=102,Mp=103,wp=104,Sp=200,Ep=201,Tp=202,Ap=203,pd=204,md=205,ho=206,uo=207,Rp=208,Cp=209,Pp=210,Ip=211,Lp=212,Dp=213,kp=214,Il=0,Ll=1,Pr=2,Ir=3,Dl=4,kl=5,Nl=6,Fl=7,mc=0,Np=1,Fp=2,Rn=0,gd=1,xd=2,vd=3,fo=4,yd=5,_d=6,bd=7,Qu="attached",Up="detached",Md=300,$n=301,fs=302,po=303,mo=304,as=1e3,xi=1001,Ul=1002,Te=1003,gc=1004;var wd=1005;var ke=1006,zp=1007;var Pi=1008;var Xe=1009,Sd=1010,Ed=1011,$r=1012,xc=1013,dn=1014,Ii=1015,Gi=1016,vc=1017,yc=1018,$s=1020,Td=35902,Ad=35899,Rd=1021,Cd=1022,ii=1023,wn=1026,Cn=1027,ps=1028,_c=1029,ms=1030,bc=1031;var Mc=1033,go=33776,xo=33777,vo=33778,yo=33779,wc=35840,Sc=35841,Ec=35842,Tc=35843,Ac=36196,Rc=37492,Cc=37496,Pc=37488,Ic=37489,_o=37490,Lc=37491,Dc=37808,kc=37809,Nc=37810,Fc=37811,Uc=37812,zc=37813,Oc=37814,Bc=37815,Hc=37816,Vc=37817,Gc=37818,Wc=37819,Xc=37820,qc=37821,$c=36492,Yc=36494,Zc=36495,Kc=36283,Jc=36284,bo=36285,jc=36286;var Pa=2300,zl=2301,Cl=2302,td=2303,ed=2400,id=2401,nd=2402;var Op=3200,Pd=3201;var Mo=0,Bp=1,Li="",Si="srgb",Ia="srgb-linear",La="linear",Se="srgb";var Pl=7680;var Hp=519,Vp=512,Gp=513,Wp=514,Id=515,Xp=516,qp=517,Ld=518,Dd=519,kd=35044,Wi=35048;var Yr="300 es",Zi=2e3,Lr=2001;function Zx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Kx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kx.Float16Array=Float16Array);function Jx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Da(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $p(){let s=Da("canvas");return s.style.display="block",s}var T0={},Dr=null;function ka(...s){let t="THREE."+s.shift();Dr?Dr("log",t,...s):console.log(t,...s)}function Yp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ae(...s){s=Yp(s);let t="THREE."+s.shift();if(Dr)Dr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function oe(...s){s=Yp(s);let t="THREE."+s.shift();if(Dr)Dr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Mn(...s){let t=s.join(" ");t in T0||(T0[t]=!0,ae(...s))}function Zp(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Kp={[Il]:Il,[Pr]:Nl,[Dl]:Dl,[Ir]:kl,[Ll]:Ll,[Nl]:Pr,[Fl]:Fl,[kl]:Ir},Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wu=Math.PI/180,Ol=180/Math.PI;function Yn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[s&255]+mi[s>>8&255]+mi[s>>16&255]+mi[s>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function jx(s,t){return(s%t+t)%t}function Su(s,t,e){return(1-e)*s+e*t}function Qc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function th(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function jp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],m=r[a+1],f=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==m||h!==f){let p=l*d+c*m+h*f+u*x;p<0&&(d=-d,m=-m,f=-f,x=-x,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+d*o,c=c*g+m*o,h=h*g+f*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+m*o,h=h*g+f*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],m=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*m-c*d,t[e+1]=l*f+h*d+c*u-o*m,t[e+2]=c*f+h*m+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),m=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u-d*m*f;break;case"YXZ":this._x=d*h*u+c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u+d*m*f;break;case"ZXY":this._x=d*h*u-c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u-d*m*f;break;case"ZYX":this._x=d*h*u-c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u+d*m*f;break;case"YZX":this._x=d*h*u+c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u-d*m*f;break;case"XZY":this._x=d*h*u-c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u+d*m*f;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-n)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(r-c)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-n)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(A0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(A0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Eu.copy(this).projectOnVector(t),this.sub(Eu)}reflect(t){return this.sub(Eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eu=new $,A0=new We,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],m=i[5],f=i[8],x=n[0],p=n[3],g=n[6],y=n[1],M=n[4],_=n[7],w=n[2],b=n[5],v=n[8];return r[0]=a*x+o*y+l*w,r[3]=a*p+o*M+l*b,r[6]=a*g+o*_+l*v,r[1]=c*x+h*y+u*w,r[4]=c*p+h*M+u*b,r[7]=c*g+h*_+u*v,r[2]=d*x+m*y+f*w,r[5]=d*p+m*M+f*b,r[8]=d*g+m*_+f*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,f=e*u+i*d+n*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tu.makeScale(t,e)),this}rotate(t){return Mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tu.makeRotation(-t)),this}translate(t,e){return Mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tu=new ce,R0=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C0=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qx(){let s={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(n.r=Gn(n.r),n.g=Gn(n.g),n.b=Gn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(n.r=Cr(n.r),n.g=Cr(n.g),n.b=Cr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Li?La:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ia]:{primaries:t,whitePoint:i,transfer:La,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),s}var ve=Qx();function Gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mr,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{mr===void 0&&(mr=Da("canvas")),mr.width=t.width,mr.height=t.height;let n=mr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t1=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Au(n[a].image)):r.push(Au(n[a]))}else r=Au(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Au(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var e1=0,Ru=new $,Ci=class s extends Sn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=xi,n=xi,r=ke,a=Pi,o=ii,l=Xe,c=s.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Yn(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ru).x}get height(){return this.source.getSize(Ru).y}get depth(){return this.source.getSize(Ru).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=Md;Ci.DEFAULT_ANISOTROPY=1;var se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],f=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(m+1)/2,w=(g+1)/2,b=(h+d)/4,v=(u+x)/4,S=(f+p)/4;return M>_&&M>w?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=b/i,r=v/i):_>w?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=b/n,r=S/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=v/r,n=S/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-f)*(p-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-f)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends Sn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ci({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Hl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Na=class extends Ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Te,this.minFilter=Te,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends Ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Te,this.minFilter=Te,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,m,f,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,m,f,x,p)}set(t,e,i,n,r,a,o,l,c,h,u,d,m,f,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=m,g[7]=f,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+f*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=f+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,f=c*h,x=c*u;e[0]=d+x*o,e[4]=f*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-f,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,f=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=f+m*o,e[1]=m+f*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=f*c-m,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=m*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=f*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,m=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=m*u-f,e[2]=f*u-m,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i1,t,n1)}lookAt(t,e,i){let n=this.elements;return zi.subVectors(t,e),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),is.crossVectors(i,zi),is.lengthSq()===0&&(Math.abs(i.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),is.crossVectors(i,zi)),is.normalize(),jo.crossVectors(zi,is),n[0]=is.x,n[4]=jo.x,n[8]=zi.x,n[1]=is.y,n[5]=jo.y,n[9]=zi.y,n[2]=is.z,n[6]=jo.z,n[10]=zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],m=i[13],f=i[2],x=i[6],p=i[10],g=i[14],y=i[3],M=i[7],_=i[11],w=i[15],b=n[0],v=n[4],S=n[8],E=n[12],T=n[1],R=n[5],P=n[9],C=n[13],k=n[2],I=n[6],N=n[10],A=n[14],D=n[3],F=n[7],q=n[11],B=n[15];return r[0]=a*b+o*T+l*k+c*D,r[4]=a*v+o*R+l*I+c*F,r[8]=a*S+o*P+l*N+c*q,r[12]=a*E+o*C+l*A+c*B,r[1]=h*b+u*T+d*k+m*D,r[5]=h*v+u*R+d*I+m*F,r[9]=h*S+u*P+d*N+m*q,r[13]=h*E+u*C+d*A+m*B,r[2]=f*b+x*T+p*k+g*D,r[6]=f*v+x*R+p*I+g*F,r[10]=f*S+x*P+p*N+g*q,r[14]=f*E+x*C+p*A+g*B,r[3]=y*b+M*T+_*k+w*D,r[7]=y*v+M*R+_*I+w*F,r[11]=y*S+M*P+_*N+w*q,r[15]=y*E+M*C+_*A+w*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],f=t[3],x=t[7],p=t[11],g=t[15],y=l*m-c*d,M=o*m-c*u,_=o*d-l*u,w=a*m-c*h,b=a*d-l*h,v=a*u-o*h;return e*(x*y-p*M+g*_)-i*(f*y-p*w+g*b)+n*(f*M-x*w+g*v)-r*(f*_-x*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],f=t[12],x=t[13],p=t[14],g=t[15],y=e*o-i*a,M=e*l-n*a,_=e*c-r*a,w=i*l-n*o,b=i*c-r*o,v=n*c-r*l,S=h*x-u*f,E=h*p-d*f,T=h*g-m*f,R=u*p-d*x,P=u*g-m*x,C=d*g-m*p,k=y*C-M*P+_*R+w*T-b*E+v*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/k;return t[0]=(o*C-l*P+c*R)*I,t[1]=(n*P-i*C-r*R)*I,t[2]=(x*v-p*b+g*w)*I,t[3]=(d*b-u*v-m*w)*I,t[4]=(l*T-a*C-c*E)*I,t[5]=(e*C-n*T+r*E)*I,t[6]=(p*_-f*v-g*M)*I,t[7]=(h*v-d*_+m*M)*I,t[8]=(a*P-o*T+c*S)*I,t[9]=(i*T-e*P-r*S)*I,t[10]=(f*b-x*_+g*y)*I,t[11]=(u*_-h*b-m*y)*I,t[12]=(o*E-a*R-l*S)*I,t[13]=(e*R-i*E+n*S)*I,t[14]=(x*M-f*w-p*y)*I,t[15]=(h*w-u*M+d*y)*I,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,f=r*u,x=a*h,p=a*u,g=o*u,y=l*c,M=l*h,_=l*u,w=i.x,b=i.y,v=i.z;return n[0]=(1-(x+g))*w,n[1]=(m+_)*w,n[2]=(f-M)*w,n[3]=0,n[4]=(m-_)*b,n[5]=(1-(d+g))*b,n[6]=(p+y)*b,n[7]=0,n[8]=(f+M)*v,n[9]=(p-y)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=gr.set(n[0],n[1],n[2]).length(),o=gr.set(n[4],n[5],n[6]).length(),l=gr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),an.copy(this);let c=1/a,h=1/o,u=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Zi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),m=(i+n)/(i-n),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===Zi)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Lr)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Zi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),m=-(i+n)/(i-n),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===Zi)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Lr)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gr=new $,an=new Kt,i1=new $(0,0,0),n1=new $(1,1,1),is=new $,jo=new $,zi=new $,P0=new Kt,I0=new We,ci=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return P0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(P0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return I0.setFromEuler(this),this.setFromQuaternion(I0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s1=0,L0=new $,xr=new We,zn=new Kt,Qo=new $,va=new $,r1=new $,a1=new We,D0=new $(1,0,0),k0=new $(0,1,0),N0=new $(0,0,1),F0={type:"added"},o1={type:"removed"},vr={type:"childadded",child:null},Cu={type:"childremoved",child:null},Pu=!0,Iu=!0,Ke=class s extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new $,e=new ci,i=new We,n=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ce}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Pu,this.matrixWorldAutoUpdate=Iu,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(D0,t)}rotateY(t){return this.rotateOnAxis(k0,t)}rotateZ(t){return this.rotateOnAxis(N0,t)}translateOnAxis(t,e){return L0.copy(t).applyQuaternion(this.quaternion),this.position.add(L0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(D0,t)}translateY(t){return this.translateOnAxis(k0,t)}translateZ(t){return this.translateOnAxis(N0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qo.copy(t):Qo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(va,Qo,this.up):zn.lookAt(Qo,va,this.up),this.quaternion.setFromRotationMatrix(zn),n&&(zn.extractRotation(n.matrixWorld),xr.setFromRotationMatrix(zn),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(F0),vr.child=t,this.dispatchEvent(vr),vr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o1),Cu.child=t,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(F0),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,t,r1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,a1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Iu=t}};Ke.DEFAULT_UP=new $(0,1,0);var He=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},l1={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,f=.005;c.inputState.pinching&&d>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l1)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Lu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ve.workingColorSpace){if(t=jx(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Lu(a,r,t+1/3),this.g=Lu(a,r,t),this.b=Lu(a,r,t-1/3)}return ve.colorSpaceToWorking(this,n),this}setStyle(t,e=Si){function i(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Si){let i=Qp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Si){return ve.workingToColorSpace(gi.copy(this),t),Math.round(ge(gi.r*255,0,255))*65536+Math.round(ge(gi.g*255,0,255))*256+Math.round(ge(gi.b*255,0,255))}getHexString(t=Si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(gi.copy(this),e);let i=gi.r,n=gi.g,r=gi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=Si){ve.workingToColorSpace(gi.copy(this),t);let e=gi.r,i=gi.g,n=gi.b;return t!==Si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(on),t.getHSL(ks),on.s===0&&(on.h=ks.h),ks.s===0&&(ks.h=on.h);let i=Su(on.h,ks.h,e),n=Su(on.s,ks.s,e),r=Su(on.l,ks.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new Yt;Yt.NAMES=Qp;var Ua=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Os=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ln=new $,On=new $,Du=new $,Bn=new $,yr=new $,_r=new $,U0=new $,ku=new $,Nu=new $,Fu=new $,Uu=new se,zu=new se,Ou=new se,za=class s{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ln.subVectors(t,e),n.cross(ln);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ln.subVectors(n,e),On.subVectors(i,e),Du.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(On),l=ln.dot(Du),c=On.dot(On),h=On.dot(Du),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-m-f,f,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Uu.setScalar(0),zu.setScalar(0),Ou.setScalar(0),Uu.fromBufferAttribute(t,e),zu.fromBufferAttribute(t,i),Ou.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Uu,r.x),a.addScaledVector(zu,r.y),a.addScaledVector(Ou,r.z),a}static isFrontFacing(t,e,i,n){return ln.subVectors(i,e),On.subVectors(t,e),ln.cross(On).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),On.subVectors(this.a,this.b),ln.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;yr.subVectors(n,i),_r.subVectors(r,i),ku.subVectors(t,i);let l=yr.dot(ku),c=_r.dot(ku);if(l<=0&&c<=0)return e.copy(i);Nu.subVectors(t,n);let h=yr.dot(Nu),u=_r.dot(Nu);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(yr,a);Fu.subVectors(t,r);let m=yr.dot(Fu),f=_r.dot(Fu);if(f>=0&&m<=f)return e.copy(r);let x=m*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(_r,o);let p=h*f-m*u;if(p<=0&&u-h>=0&&m-f>=0)return U0.subVectors(r,n),o=(u-h)/(u-h+(m-f)),e.copy(n).addScaledVector(U0,o);let g=1/(p+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(yr,a).addScaledVector(_r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tl.copy(i.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ya),el.subVectors(this.max,ya),br.subVectors(t.a,ya),Mr.subVectors(t.b,ya),wr.subVectors(t.c,ya),!Bu(c1,br,Mr,wr,el)))return!1;ns.subVectors(Mr,br),ss.subVectors(wr,Mr),Ns.subVectors(br,wr);let e=[0,-ns.z,ns.y,0,-ss.z,ss.y,0,-Ns.z,Ns.y,ns.z,0,-ns.x,ss.z,0,-ss.x,Ns.z,0,-Ns.x,-ns.y,ns.x,0,-ss.y,ss.x,0,-Ns.y,Ns.x,0];return Bu(e,br,Mr,wr,el)?(il.crossVectors(ns,ss),e=[il.x,il.y,il.z],Bu(e,br,Mr,wr,el)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hn=[new $,new $,new $,new $,new $,new $,new $,new $],cn=new $,tl=new un,br=new $,Mr=new $,wr=new $,ns=new $,ss=new $,Ns=new $,ya=new $,el=new $,il=new $,Fs=new $,c1=[1,0,0,0,1,0,0,0,1];function Bu(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Fs.fromArray(s,r);let o=n.x*Math.abs(Fs.x)+n.y*Math.abs(Fs.y)+n.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=i.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new $,nl=new Bt,h1=0,Ce=class extends Sn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kd,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=t!==void 0?th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jp(t,this.array)}};var Bs=class extends Ce{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Hs=class extends Ce{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Ce{constructor(t,e,i){super(new Float32Array(t),e,i)}},u1=new un,_a=new $,Hu=new $,hi=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):u1.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(_a,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(Hu)),this.expandByPoint(_a.copy(t.center).sub(Hu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},d1=0,Yi=new Kt,Vu=new Ke,Sr=new $,Oi=new un,ba=new un,_n=new $,sl=new $,rl=new $,_e=class s extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zx(t)?Hs:Bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yi.makeRotationFromQuaternion(t),this.applyMatrix4(Yi),this}rotateX(t){return Yi.makeRotationX(t),this.applyMatrix4(Yi),this}rotateY(t){return Yi.makeRotationY(t),this.applyMatrix4(Yi),this}rotateZ(t){return Yi.makeRotationZ(t),this.applyMatrix4(Yi),this}translate(t,e,i){return Yi.makeTranslation(t,e,i),this.applyMatrix4(Yi),this}scale(t,e,i){return Yi.makeScale(t,e,i),this.applyMatrix4(Yi),this}lookAt(t){return Vu.lookAt(t),Vu.updateMatrix(),this.applyMatrix4(Vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Oi.setFromBufferAttribute(r),this.morphTargetsRelative?(sl.addVectors(this.boundingBox.min,Oi.min),rl.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(sl),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Oi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(sl.addVectors(Oi.min,ba.min),rl.addVectors(Oi.max,ba.max),Oi.expandByPoint(sl),Oi.expandByPoint(rl)):(Oi.expandByPoint(ba.min),Oi.expandByPoint(ba.max))}Oi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(t,c),_n.add(Sr)),n=Math.max(n,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ce(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new $,l[E]=new $;let h=new $,u=new $,d=new $,m=new Bt,f=new Bt,x=new Bt,p=new $,g=new $;function y(E,T,R){c[E]=c[T]=c[R]=1,h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,R),m.fromBufferAttribute(r,E),f.fromBufferAttribute(r,T),x.fromBufferAttribute(r,R),u.sub(h),d.sub(h),f.sub(m),x.sub(m);let P=1/(f.x*x.y-x.x*f.y);isFinite(P)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(P),o[E].add(p),o[T].add(p),o[R].add(p),l[E].add(g),l[T].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,T=M.length;E<T;++E){let R=M[E],P=R.start,C=R.count;for(let k=P,I=Math.min(t.count,P+C);k<I;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new $,w=new $,b=new $,v=new $;function S(E){b.fromBufferAttribute(n,E),v.copy(b);let T=o[E];_.copy(T),_.sub(b.multiplyScalar(b.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),w.crossVectors(v,T);let P=w.dot(l[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,P)}for(let E=0,T=i.count;E<T;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let n=new $,r=new $,a=new $,o=new $,l=new $,c=new $,h=new $,u=new $;if(t)for(let d=0,m=t.count;d<m;d+=3){let f=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,f=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let g=0;g<h;g++)d[f++]=c[m++]}return new Ce(d,h,u)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kd,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=z0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=z0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function z0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Yn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var wi=new $,Ai=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?th(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)wi.fromBufferAttribute(this,e),wi.applyMatrix4(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)wi.fromBufferAttribute(this,e),wi.applyNormalMatrix(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)wi.fromBufferAttribute(this,e),wi.transformDirection(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jp(t,this.data.array)}},Gu=new $,f1=new $,p1=new ce,hn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Gu.subVectors(i,e).cross(f1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Gu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||p1.getNormalMatrix(t),n=this.coplanarPoint(Gu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},m1=0,En=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=qr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vn=new $,Wu=new $,al=new $,ol=new $,Fr=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wu.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),ol.copy(this.origin).sub(Wu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(al),o=ol.dot(this.direction),l=-ol.dot(al),c=ol.lengthSq(),h=Math.abs(1-a*a),u,d,m,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Wu).addScaledVector(al,d),m}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);let i=Vn.dot(this.direction),n=Vn.dot(Vn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,m=t.z-a.z,f=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,_=Math.abs(l),w=Math.abs(c),b=Math.abs(h),v,S,E,T,R,P,C,k,I,N,A,D;if(_>=w&&_>=b?(E=l,P=u,I=f,D=g,l>=0?(v=c,S=h,T=d,R=m,C=x,k=p,N=y,A=M):(v=h,S=c,T=m,R=d,C=p,k=x,N=M,A=y)):w>=b?(E=c,P=d,I=x,D=y,c>=0?(v=h,S=l,T=m,R=u,C=p,k=f,N=M,A=g):(v=l,S=h,T=u,R=m,C=f,k=p,N=g,A=M)):(E=h,P=m,I=p,D=M,h>=0?(v=l,S=c,T=u,R=d,C=f,k=x,N=g,A=y):(v=c,S=l,T=d,R=u,C=x,k=f,N=y,A=g)),E===0)return null;let F=v/E,q=S/E,B=1/E,X=T-F*P,O=R-q*P,U=C-F*I,Z=k-q*I,nt=N-F*D,Y=A-q*D,st=nt*Z-Y*U,xt=X*Y-O*nt,Et=U*O-Z*X;if(n){if(st<0||xt<0||Et<0)return null}else if((st<0||xt<0||Et<0)&&(st>0||xt>0||Et>0))return null;let lt=st+xt+Et;if(lt===0)return null;let ct=B*(st*P+xt*I+Et*D);return(lt>0?ct<0:ct>0)?null:this.at(ct/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gl=class extends En{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},O0=new Kt,Us=new Fr,ll=new hi,B0=new $,cl=new $,hl=new $,ul=new $,H0=new $,V0=new $,G0=new $,dl=new Bt,fl=new Bt,pl=new Bt,Xu=new se,ml=new se,W0=new $,gl=new $,fe=class extends Ke{constructor(t=new _e,e=new Gl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ml.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Xu.fromBufferAttribute(a[c],e),o?ml.addScaledVector(Xu,u):ml.addScaledVector(Xu.sub(i),u))}i.add(ml)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(ll.containsPoint(Us.origin)===!1&&(Us.intersectSphere(ll,B0)===null||Us.origin.distanceToSquared(B0)>(t.far-t.near)**2))&&(O0.copy(r).invert(),Us.copy(t.ray).applyMatrix4(O0),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let p=d[f],g=a[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,w=M;_<w;_+=3){let b=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);n=xl(this,g,t,i,c,h,u,b,v,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let f=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=f,g=x;p<g;p+=3){let y=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);n=xl(this,a,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let p=d[f],g=a[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,w=M;_<w;_+=3){let b=_,v=_+1,S=_+2;n=xl(this,g,t,i,c,h,u,b,v,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let f=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=f,g=x;p<g;p+=3){let y=p,M=p+1,_=p+2;n=xl(this,a,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function g1(s,t,e,i,n,r,a,o){let l;if(t.side===ui?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===ds,o),l===null)return null;gl.copy(o),gl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(gl);return c<e.near||c>e.far?null:{distance:c,point:gl.clone(),object:s}}function xl(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,cl),s.getVertexAttribute("position",l,hl),s.getVertexAttribute("position",c,ul);let h=g1(s,t,e,i,cl,hl,ul,W0);if(h){let u=new $;za.getBarycoord(W0,cl,hl,ul,u),n&&(s.getVertexAttribute("uv",o,dl),s.getVertexAttribute("uv",l,fl),s.getVertexAttribute("uv",c,pl),h.uv=new Bt().addScaledVector(dl,u.x).addScaledVector(fl,u.y).addScaledVector(pl,u.z)),r&&(s.getVertexAttribute("uv1",o,dl),s.getVertexAttribute("uv1",l,fl),s.getVertexAttribute("uv1",c,pl),h.uv1=new Bt().addScaledVector(dl,u.x).addScaledVector(fl,u.y).addScaledVector(pl,u.z)),a&&(s.getVertexAttribute("normal",o,H0),s.getVertexAttribute("normal",l,V0),s.getVertexAttribute("normal",c,G0),h.normal=new $().addScaledVector(H0,u.x).addScaledVector(V0,u.y).addScaledVector(G0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new $,materialIndex:0};za.getNormal(cl,hl,ul,d.normal),h.face=d,h.barycoord=u}return h}var Ma=new se,X0=new se,q0=new se,$0=new se,wa=new se,vl=new $,qu=new hi,Y0=new Kt,$u=new Fr,Oa=class extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qu,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,vl),this.boundingBox.expandByPoint(vl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,vl),this.boundingSphere.expandByPoint(vl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qu.copy(this.boundingSphere),qu.applyMatrix4(n),t.ray.intersectsSphere(qu)!==!1&&(Y0.copy(n).invert(),$u.copy(t.ray).applyMatrix4(Y0),!(this.boundingBox!==null&&$u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,$u)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(wa.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,wa),i.x=wa.x,i.y=wa.y,i.z=wa.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new se,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;X0.fromBufferAttribute(n.attributes.skinIndex,t),q0.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Ma.copy(e),e.set(0,0,0,0)):(Ma.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ma.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=q0.getComponent(r);if(a!==0){let o=X0.getComponent(r);$0.copy(Ma).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector($0,a)}}return e.isVector4&&(e.w=Ma.w),e.applyMatrix4(this.bindMatrixInverse)}},Wl=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},vi=class extends Ci{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Te,h=Te,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Z0=new Kt,x1=new Kt,Ba=class s{constructor(t=[],e=[]){this.uuid=Yn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Kt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:x1;Z0.multiplyMatrices(o,e[r]),Z0.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new vi(e,t,t,ii,Ii);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(ae("Skeleton: No bone found with UUID:",r),a=new Wl),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},Tn=class extends Ce{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new Kt,K0=new Kt,yl=[],J0=new un,v1=new Kt,Sa=new fe,Ea=new hi,yi=class extends fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,v1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),J0.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(J0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),Ea.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),t.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Er),K0.multiplyMatrices(i,Er),Sa.matrixWorld=K0,Sa.raycast(t,yl);for(let a=0,o=yl.length;a<o;a++){let l=yl[a];l.instanceId=r,l.object=this,e.push(l)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(n*this.count),n,this.count,ps,Ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new hi,y1=new Bt(.5,.5),_l=new $,Ji=class{constructor(t=new hn,e=new hn,i=new hn,n=new hn,r=new hn,a=new hn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],f=r[8],x=r[9],p=r[10],g=r[11],y=r[12],M=r[13],_=r[14],w=r[15];if(n[0].setComponents(c-a,m-h,g-f,w-y).normalize(),n[1].setComponents(c+a,m+h,g+f,w+y).normalize(),n[2].setComponents(c+o,m+u,g+x,w+M).normalize(),n[3].setComponents(c-o,m-u,g-x,w-M).normalize(),i)n[4].setComponents(l,d,p,_).normalize(),n[5].setComponents(c-l,m-d,g-p,w-_).normalize();else if(n[4].setComponents(c-l,m-d,g-p,w-_).normalize(),e===Zi)n[5].setComponents(c+l,m+d,g+p,w+_).normalize();else if(e===Lr)n[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=y1.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(_l.x=n.normal.x>0?t.max.x:t.min.x,_l.y=n.normal.y>0?t.max.y:t.min.y,_l.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},j0=new Kt,Xl=class s{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];j0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ji),i[n].setFromProjectionMatrix(j0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ji),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ur=class extends En{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ql=new $,$l=new $,Q0=new Kt,Ta=new Fr,bl=new hi,Yu=new $,tp=new $,Yl=class extends Ke{constructor(t=new _e,e=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)ql.fromBufferAttribute(e,n-1),$l.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=ql.distanceTo($l);t.setAttribute("lineDistance",new ne(i,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(n),bl.radius+=r,t.ray.intersectsSphere(bl)===!1)return;Q0.copy(n).invert(),Ta.copy(t.ray).applyMatrix4(Q0);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let m=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=m,p=f-1;x<p;x+=c){let g=h.getX(x),y=h.getX(x+1),M=Ml(this,t,Ta,l,g,y,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(f-1),p=h.getX(m),g=Ml(this,t,Ta,l,x,p,f-1);g&&e.push(g)}}else{let m=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let x=m,p=f-1;x<p;x+=c){let g=Ml(this,t,Ta,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ml(this,t,Ta,l,f-1,m,f-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ml(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(ql.fromBufferAttribute(o,n),$l.fromBufferAttribute(o,r),e.distanceSqToSegment(ql,$l,Yu,tp)>i)return;Yu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Yu);if(!(c<t.near||c>t.far))return{distance:c,point:tp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var ep=new $,ip=new $,Ha=class extends Yl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)ep.fromBufferAttribute(e,n),ip.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+ep.distanceTo(ip);t.setAttribute("lineDistance",new ne(i,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Va=class extends Ci{constructor(t=[],e=$n,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Wn=class extends Ci{constructor(t,e,i=dn,n,r,a,o=Te,l=Te,c,h=wn,u=1){if(h!==wn&&h!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends Wn{constructor(t,e=dn,i=$n,n,r,a=Te,o=Te,l,c=wn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wa=class extends Ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zr=class s extends _e{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function f(x,p,g,y,M,_,w,b,v,S,E){let T=_/v,R=w/S,P=_/2,C=w/2,k=b/2,I=v+1,N=S+1,A=0,D=0,F=new $;for(let q=0;q<N;q++){let B=q*R-C;for(let X=0;X<I;X++){let O=X*T-P;F[x]=O*y,F[p]=B*M,F[g]=k,c.push(F.x,F.y,F.z),F[x]=0,F[p]=0,F[g]=b>0?1:-1,h.push(F.x,F.y,F.z),u.push(X/v),u.push(1-q/S),A+=1}}for(let q=0;q<S;q++)for(let B=0;B<v;B++){let X=d+B+I*q,O=d+B+I*(q+1),U=d+(B+1)+I*(q+1),Z=d+(B+1)+I*q;l.push(X,O,Z),l.push(O,U,Z),D+=6}o.addGroup(m,D,E),m+=D,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zl=class s extends _e{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],m=[],f=0,x=[],p=i/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(m,2));function y(){let _=new $,w=new $,b=0,v=(e-t)/i;for(let S=0;S<=r;S++){let E=[],T=S/r,R=T*(e-t)+t;for(let P=0;P<=n;P++){let C=P/n,k=C*l+o,I=Math.sin(k),N=Math.cos(k);w.x=R*I,w.y=-T*i+p,w.z=R*N,u.push(w.x,w.y,w.z),_.set(I,v,N).normalize(),d.push(_.x,_.y,_.z),m.push(C,1-T),E.push(f++)}x.push(E)}for(let S=0;S<n;S++)for(let E=0;E<r;E++){let T=x[E][S],R=x[E+1][S],P=x[E+1][S+1],C=x[E][S+1];(t>0||E!==0)&&(h.push(T,R,C),b+=3),(e>0||E!==r-1)&&(h.push(R,P,C),b+=3)}c.addGroup(g,b,0),g+=b}function M(_){let w=f,b=new Bt,v=new $,S=0,E=_===!0?t:e,T=_===!0?1:-1;for(let P=1;P<=n;P++)u.push(0,p*T,0),d.push(0,T,0),m.push(.5,.5),f++;let R=f;for(let P=0;P<=n;P++){let k=P/n*l+o,I=Math.cos(k),N=Math.sin(k);v.x=E*N,v.y=p*T,v.z=E*I,u.push(v.x,v.y,v.z),d.push(0,T,0),b.x=I*.5+.5,b.y=N*.5*T+.5,m.push(b.x,b.y),f++}for(let P=0;P<n;P++){let C=w+P,k=R+P;_===!0?h.push(k,k+1,C):h.push(k+1,k,C),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class s extends Zl{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qa=class s extends _e{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new $,_=new $,w=new $;for(let b=0;b<e.length;b+=3)m(e[b+0],M),m(e[b+1],_),m(e[b+2],w),l(M,_,w,y)}function l(y,M,_,w){let b=w+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let E=y.clone().lerp(_,S/b),T=M.clone().lerp(_,S/b),R=b-S;for(let P=0;P<=R;P++)P===0&&S===b?v[S][P]=E:v[S][P]=E.clone().lerp(T,P/R)}for(let S=0;S<b;S++)for(let E=0;E<2*(b-S)-1;E++){let T=Math.floor(E/2);E%2===0?(d(v[S][T+1]),d(v[S+1][T]),d(v[S][T])):(d(v[S][T+1]),d(v[S+1][T+1]),d(v[S+1][T]))}}function c(y){let M=new $;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new $;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=p(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(_,1-w)}f(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],w=a[y+4],b=Math.max(M,_,w),v=Math.min(M,_,w);b>.9&&v<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function f(){let y=new $,M=new $,_=new $,w=new $,b=new Bt,v=new Bt,S=new Bt;for(let E=0,T=0;E<r.length;E+=9,T+=6){y.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),b.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(y).add(M).add(_).divideScalar(3);let R=p(w);x(b,T+0,y,R),x(v,T+2,M,R),x(S,T+4,_,R)}}function x(y,M,_,w){w<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,m=(a-h)/d;return(n+m)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new Bt:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,n=[],r=[],a=[],o=new $,l=new Kt;for(let m=0;m<=t;m++){let f=m/t;n[m]=this.getTangentAt(f,new $)}r[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(n[m-1],n[m]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ge(n[m-1].dot(n[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,f))}a[m].crossVectors(n[m],r[m])}if(e===!0){let m=Math.acos(ge(r[0].dot(r[t]),-1,1));m/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],m*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends Bi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Bt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends Or{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nd(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,n(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var np=new $,sp=new $,Zu=new Nd,Ku=new Nd,Ju=new Nd,Br=class extends Bi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new $){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(sp.subVectors(n[0],n[1]).add(n[0]),c=sp);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(np.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=np),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);x<1e-4&&(x=1),f<1e-4&&(f=x),p<1e-4&&(p=x),Zu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,x,p),Ku.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,x,p),Ju.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,x,p)}else this.curveType==="catmullrom"&&(Zu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ku.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ju.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Zu.calc(l),Ku.calc(l),Ju.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new $().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rp(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function _1(s,t){let e=1-s;return e*e*t}function b1(s,t){return 2*(1-s)*s*t}function M1(s,t){return s*s*t}function Ra(s,t,e,i){return _1(s,t)+b1(s,e)+M1(s,i)}function w1(s,t){let e=1-s;return e*e*e*t}function S1(s,t){let e=1-s;return 3*e*e*s*t}function E1(s,t){return 3*(1-s)*s*s*t}function T1(s,t){return s*s*s*t}function Ca(s,t,e,i,n){return w1(s,t)+S1(s,e)+E1(s,i)+T1(s,n)}var $a=class extends Bi{constructor(t=new Bt,e=new Bt,i=new Bt,n=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Bt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ca(t,n.x,r.x,a.x,o.x),Ca(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends Bi{constructor(t=new $,e=new $,i=new $,n=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new $){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ca(t,n.x,r.x,a.x,o.x),Ca(t,n.y,r.y,a.y,o.y),Ca(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends Bi{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends Bi{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Bi{constructor(t=new Bt,e=new Bt,i=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Bt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ra(t,n.x,r.x,a.x),Ra(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends Bi{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ra(t,n.x,r.x,a.x),Ra(t,n.y,r.y,a.y),Ra(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends Bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(rp(o,l.x,c.x,h.x,u.x),rp(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Bt().fromArray(n))}return this}},ap=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Br,CubicBezierCurve:$a,CubicBezierCurve3:Jl,EllipseCurve:Or,LineCurve:Ya,LineCurve3:jl,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Ql,SplineCurve:Ka}),tc=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ap[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ap[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ja=class extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ya(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Za(this.currentPoint.clone(),new Bt(t,e),new Bt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new $a(this.currentPoint.clone(),new Bt(t,e),new Bt(i,n),new Bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ka(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Or(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hr=class extends Ja{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ja().fromJSON(n))}return this}};function A1(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=tm(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=L1(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let m=s[d],f=s[d+1];m<o&&(o=m),f<l&&(l=f),m>h&&(h=m),f>u&&(u=f)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ja(r,a,e,o,l,c,0),a}function tm(s,t,e,i,n){let r;if(n===G1(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=op(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=op(a/i|0,s[a],s[a+1],r);return r&&Vr(r,r.next)&&(to(r),r=r.next),r}function Vs(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Vr(e,e.next)||Be(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ja(s,t,e,i,n,r,a){if(!s)return;!a&&r&&U1(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?C1(s,i,n,r):R1(s)){t.push(l.i,s.i,c.i),to(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=P1(Vs(s),t),ja(s,t,e,i,n,r,2)):a===2&&I1(s,t,e,i,n,r):ja(Vs(s),t,e,i,n,r,1);break}}}function R1(s){let t=s.prev,e=s,i=s.next;if(Be(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),m=Math.max(o,l,c),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=m&&Aa(n,o,r,l,a,c,f.x,f.y)&&Be(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function C1(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Be(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,m=Math.min(o,l,c),f=Math.min(h,u,d),x=Math.max(o,l,c),p=Math.max(h,u,d),g=sd(m,f,t,e,i),y=sd(x,p,t,e,i),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=m&&M.x<=x&&M.y>=f&&M.y<=p&&M!==n&&M!==a&&Aa(o,h,l,u,c,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=m&&_.x<=x&&_.y>=f&&_.y<=p&&_!==n&&_!==a&&Aa(o,h,l,u,c,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=x&&M.y>=f&&M.y<=p&&M!==n&&M!==a&&Aa(o,h,l,u,c,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=m&&_.x<=x&&_.y>=f&&_.y<=p&&_!==n&&_!==a&&Aa(o,h,l,u,c,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function P1(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Vr(i,n)&&im(i,e,e.next,n)&&Qa(i,n)&&Qa(n,i)&&(t.push(i.i,e.i,n.i),to(e),to(e.next),e=s=n),e=e.next}while(e!==s);return Vs(e)}function I1(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&B1(a,o)){let l=nm(a,o);a=Vs(a,a.next),l=Vs(l,l.next),ja(a,t,e,i,n,r,0),ja(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function L1(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=tm(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(O1(c))}n.sort(D1);for(let r=0;r<n.length;r++)e=k1(n[r],e);return e}function D1(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function k1(s,t){let e=N1(s,t);if(!e)return t;let i=nm(e,s);return Vs(i,i.next),Vs(e,e.next)}function N1(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Vr(s,e))return e;do{if(Vr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&em(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Qa(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&F1(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function F1(s,t){return Be(s.prev,s,t.prev)<0&&Be(t.next,s,s.next)<0}function U1(s,t,e,i){let n=s;do n.z===0&&(n.z=sd(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,z1(n)}function z1(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function sd(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function O1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function em(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Aa(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&em(s,t,e,i,n,r,a,o)}function B1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!H1(s,t)&&(Qa(s,t)&&Qa(t,s)&&V1(s,t)&&(Be(s.prev,s,t.prev)||Be(s,t.prev,t))||Vr(s,t)&&Be(s.prev,s,s.next)>0&&Be(t.prev,t,t.next)>0)}function Be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Vr(s,t){return s.x===t.x&&s.y===t.y}function im(s,t,e,i){let n=Sl(Be(s,t,e)),r=Sl(Be(s,t,i)),a=Sl(Be(e,i,s)),o=Sl(Be(e,i,t));return!!(n!==r&&a!==o||n===0&&wl(s,e,t)||r===0&&wl(s,i,t)||a===0&&wl(e,s,i)||o===0&&wl(e,t,i))}function wl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Sl(s){return s>0?1:s<0?-1:0}function H1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&im(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Qa(s,t){return Be(s.prev,s,s.next)<0?Be(s,t,s.next)>=0&&Be(s,s.prev,t)>=0:Be(s,t,s.prev)<0||Be(s,s.next,t)<0}function V1(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function nm(s,t){let e=rd(s.i,s.x,s.y),i=rd(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function op(s,t,e,i){let n=rd(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function to(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function rd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G1(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var ad=class{static triangulate(t,e,i=2){return A1(t,e,i)}},Ki=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];lp(t),cp(i,t);let a=t.length;e.forEach(lp);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,cp(i,e[l]);let o=ad.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function cp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Gs=class s extends qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var eo=class s extends qa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},An=class s extends _e{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,m=[],f=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*d-a;for(let M=0;M<c;M++){let _=M*u-r;f.push(_,-y,0),x.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,_=y+c*(g+1),w=y+1+c*(g+1),b=y+1+c*g;m.push(M,_,b),m.push(_,w,b)}this.setIndex(m),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var io=class s extends _e{constructor(t=new Hr([new Bt(0,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ne(n,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function c(h){let u=n.length/3,d=h.extractPoints(e),m=d.shape,f=d.holes;Ki.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=f.length;p<g;p++){let y=f[p];Ki.isClockWise(y)===!0&&(f[p]=y.reverse())}let x=Ki.triangulateShape(m,f);for(let p=0,g=f.length;p<g;p++){let y=f[p];m=m.concat(y)}for(let p=0,g=m.length;p<g;p++){let y=m[p];n.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],M=y[0]+u,_=y[1]+u,w=y[2]+u;i.push(M,_,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return W1(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};function W1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var no=class s extends _e{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new $,d=new $,m=[],f=[],x=[],p=[];for(let g=0;g<=i;g++){let y=[],M=g/i,_=a+M*o,w=t*Math.cos(_),b=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let E=S/e,T=n+E*r;u.x=-b*Math.cos(T),u.y=w,u.z=b*Math.sin(T),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(E+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],w=h[g+1][y],b=h[g+1][y+1];(g!==0||a>0)&&m.push(M,_,b),(g!==i-1||l<Math.PI)&&m.push(_,w,b)}this.setIndex(m),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ys(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(hp(n))n.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(hp(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function _i(s){let t={};for(let e=0;e<s.length;e++){let i=Ys(s[e]);for(let n in i)t[n]=i[n]}return t}function hp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function X1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var sm={clone:Ys,merge:_i},q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends En{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q1,this.fragmentShader=$1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=X1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new $().fromArray(n.value);break;case"v4":this.uniforms[i].value=new se().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Kt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ws=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ls=class extends En{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Je=class extends En{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gr=class extends En{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends En{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function El(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];t:{e:{let a;i:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break e}a=i,i=0;break i}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ic=class extends cs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ed,endingEnd:ed}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case id:r=t,o=2*e-i;break;case nd:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case id:a=t,l=2*i-e;break;case nd:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(i-e)/(n-e),x=f*f,p=x*f,g=-d*p+2*d*x-d*f,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*f+1,M=(-1-m)*p+(1.5+m)*x+.5*f,_=m*p-m*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+y*a[c+w]+M*a[l+w]+_*a[u+w];return r}},nc=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},sc=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},rc=class extends cs{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(n-e),x=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*f;return r}let d=o*2,m=t-1;for(let f=0;f!==o;++f){let x=a[c+f],p=a[l+f],g=m*d+f*2,y=u[g],M=u[g+1],_=t*d+f*2,w=h[_],b=h[_+1],v=Z1(i,e,y,w,n);r[f]=rm(v,x,M,b,p)}return r}};function rm(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Y1(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Z1(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=rm(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Y1(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),El(t.settings)&&(i.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case Cl:e=this.InterpolantFactoryMethodSmooth;break;case td:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return td}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;El(this.settings)&&(up(this.settings.inTangents,t),up(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;El(this.settings)&&(dp(this.settings.inTangents,t),dp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Jx(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Cl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,m=u+i;for(let f=0;f!==i;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[m+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let m=0;m!==i;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,El(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function up(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function dp(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Hi.prototype.ValueTypeName="";Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=zl;var hs=class extends Hi{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Pa;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Hi{constructor(t,e,i,n){super(t,e,i,n)}};ac.prototype.ValueTypeName="color";var oc=class extends Hi{constructor(t,e,i,n){super(t,e,i,n)}};oc.prototype.ValueTypeName="number";var lc=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)We.slerpFlat(r,0,a,c-o,a,c,l);return r}},so=class extends Hi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Hi{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Pa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Hi{constructor(t,e,i,n){super(t,e,i,n)}};cc.prototype.ValueTypeName="vector";var hc=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],f=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},am=new hc,uc=class{constructor(t){this.manager=t!==void 0?t:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ao=class extends ro{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ju=new Kt,fp=new $,pp=new $,dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Xe,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),pp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){ju.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ju,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ju)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tl=new $,Al=new We,bn=new $,oo=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tl,Al,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Tl,Al,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,bn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},rs=new $,mp=new Bt,gp=new Bt,Ei=class extends oo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(wu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,mp,gp),e.subVectors(gp,mp)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wu*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xs=class extends oo{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},od=class extends dc{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new od}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vi=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},co=class extends os{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ar=-90,Rr=1,Wr=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ei(Ar,Rr,t,e);n.layers=this.layers,this.add(n);let r=new Ei(Ar,Rr,t,e);r.layers=this.layers,this.add(r);let a=new Ei(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let o=new Ei(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let l=new Ei(Ar,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Ei(Ar,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},fc=class extends Ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ud="\\[\\]\\.:\\/",K1=new RegExp("["+Ud+"]","g"),zd="[^"+Ud+"]",J1="[^"+Ud.replace("\\.","")+"]",j1=/((?:WC+[\/:])*)/.source.replace("WC",zd),Q1=/(WCOD+)?/.source.replace("WCOD",J1),tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),iv=new RegExp("^"+j1+Q1+tv+ev+"$"),nv=["material","materials","bones","map"],Rl=["__proto__","constructor","prototype"],ld=class{constructor(t,e,i){let n=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K1,"")}static parseTrackName(t){let e=iv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);nv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rl.includes(i)||Rl.includes(e.objectIndex)||Rl.includes(n)||Rl.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=ld;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zw=new Float32Array(1);var cd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Od(s,t,e,i){let n=sv(i);switch(e){case Rd:return s*t;case ps:return s*t/n.components*n.byteLength;case _c:return s*t/n.components*n.byteLength;case ms:return s*t*2/n.components*n.byteLength;case bc:return s*t*2/n.components*n.byteLength;case Cd:return s*t*3/n.components*n.byteLength;case ii:return s*t*4/n.components*n.byteLength;case Mc:return s*t*4/n.components*n.byteLength;case go:case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vo:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Tc:return Math.max(s,16)*Math.max(t,8)/4;case wc:case Ec:return Math.max(s,8)*Math.max(t,8)/2;case Ac:case Rc:case Pc:case Ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Cc:case _o:case Lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $c:case Yc:case Zc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Kc:case Jc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bo:case jc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sv(s){switch(s){case Xe:case Sd:return{byteLength:1,components:1};case $r:case Ed:case Gi:return{byteLength:2,components:1};case vc:case yc:return{byteLength:2,components:4};case dn:case xc:case Ii:return{byteLength:4,components:1};case Td:case Ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rm(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function av(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let m=0;for(let f=1;f<d.length;f++){let x=d[m],p=d[f];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,d[m]=p)}d.length=m+1;for(let f=0,x=d.length;f<x;f++){let p=d[f];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lv=`#ifdef USE_ALPHAHASH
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
#endif`,cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fv=`#ifdef USE_AOMAP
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
#endif`,pv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mv=`#ifdef USE_BATCHING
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
#endif`,gv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_v=`#ifdef USE_IRIDESCENCE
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
#endif`,bv=`#ifdef USE_BUMPMAP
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pv=`#define PI 3.141592653589793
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
} // validated`,Iv=`vec3 transformedNormal = objectNormal;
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
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$v=`#ifdef USE_GRADIENTMAP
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
}`,Yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jv=`#ifdef USE_ANISOTROPY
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ny=`PhysicalMaterial material;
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
#endif`,sy=`uniform sampler2D dfgLUT;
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
}`,ry=`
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ly=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,my=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gy=`#if defined( USE_POINTS_UV )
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
#endif`,xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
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
#endif`,by=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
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
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cy=`#ifdef USE_NORMALMAP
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
#endif`,Py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xy=`float getShadowMask() {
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
}`,qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,y_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,w_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,A_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,C_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,D_=`#define TOON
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
}`,k_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,U_=`uniform vec3 color;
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
}`,z_=`uniform float rotation;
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
}`,O_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:ov,alphahash_pars_fragment:lv,alphamap_fragment:cv,alphamap_pars_fragment:hv,alphatest_fragment:uv,alphatest_pars_fragment:dv,aomap_fragment:fv,aomap_pars_fragment:pv,batching_pars_vertex:mv,batching_vertex:gv,begin_vertex:xv,beginnormal_vertex:vv,bsdfs:yv,iridescence_fragment:_v,bumpmap_pars_fragment:bv,clipping_planes_fragment:Mv,clipping_planes_pars_fragment:wv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:Ev,color_fragment:Tv,color_pars_fragment:Av,color_pars_vertex:Rv,color_vertex:Cv,common:Pv,defaultnormal_vertex:Iv,displacementmap_pars_vertex:Lv,displacementmap_vertex:Dv,emissivemap_fragment:kv,emissivemap_pars_fragment:Nv,colorspace_fragment:Fv,colorspace_pars_fragment:Uv,envmap_fragment:zv,envmap_common_pars_fragment:Ov,envmap_pars_fragment:Bv,envmap_pars_vertex:Hv,envmap_physical_pars_fragment:jv,envmap_vertex:Vv,fog_vertex:Gv,fog_pars_vertex:Wv,fog_fragment:Xv,fog_pars_fragment:qv,gradientmap_pars_fragment:$v,lightmap_pars_fragment:Yv,lights_lambert_fragment:Zv,lights_lambert_pars_fragment:Kv,lights_pars_begin:Jv,lights_toon_fragment:Qv,lights_toon_pars_fragment:ty,lights_phong_fragment:ey,lights_phong_pars_fragment:iy,lights_physical_fragment:ny,lights_physical_pars_fragment:sy,lights_fragment_begin:ry,lights_fragment_maps:ay,lights_fragment_end:oy,lightprobes_pars_fragment:ly,logdepthbuf_fragment:cy,logdepthbuf_pars_fragment:hy,logdepthbuf_pars_vertex:uy,logdepthbuf_vertex:dy,map_fragment:fy,map_pars_fragment:py,map_particle_fragment:my,map_particle_pars_fragment:gy,metalnessmap_fragment:xy,metalnessmap_pars_fragment:vy,morphinstance_vertex:yy,morphcolor_vertex:_y,morphnormal_vertex:by,morphtarget_pars_vertex:My,morphtarget_vertex:wy,normal_fragment_begin:Sy,normal_fragment_maps:Ey,normal_pars_fragment:Ty,normal_pars_vertex:Ay,normal_vertex:Ry,normalmap_pars_fragment:Cy,clearcoat_normal_fragment_begin:Py,clearcoat_normal_fragment_maps:Iy,clearcoat_pars_fragment:Ly,iridescence_pars_fragment:Dy,opaque_fragment:ky,packing:Ny,premultiplied_alpha_fragment:Fy,project_vertex:Uy,dithering_fragment:zy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:Vy,shadowmap_pars_vertex:Gy,shadowmap_vertex:Wy,shadowmask_pars_fragment:Xy,skinbase_vertex:qy,skinning_pars_vertex:$y,skinning_vertex:Yy,skinnormal_vertex:Zy,specularmap_fragment:Ky,specularmap_pars_fragment:Jy,tonemapping_fragment:jy,tonemapping_pars_fragment:Qy,transmission_fragment:t_,transmission_pars_fragment:e_,uv_pars_fragment:i_,uv_pars_vertex:n_,uv_vertex:s_,worldpos_vertex:r_,background_vert:a_,background_frag:o_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:h_,cube_frag:u_,depth_vert:d_,depth_frag:f_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:x_,linedashed_vert:v_,linedashed_frag:y_,meshbasic_vert:__,meshbasic_frag:b_,meshlambert_vert:M_,meshlambert_frag:w_,meshmatcap_vert:S_,meshmatcap_frag:E_,meshnormal_vert:T_,meshnormal_frag:A_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:L_,meshtoon_frag:D_,points_vert:k_,points_frag:N_,shadow_vert:F_,shadow_frag:U_,sprite_vert:z_,sprite_frag:O_},Eo=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Va(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new zr(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:Xn});r.uniforms.tEquirect.value=e;let a=new fe(n,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=ke),new Wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},nh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new fe(new zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===$n||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=om(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sh(s,t,e){return new Eo(s,{minFilter:Pi,generateMipmaps:t,type:Gi,colorSpace:Ia,depthBuffer:e})}function Kr(s,t,e){return new Ne({name:s,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:ui,blending:Xn,depthTest:!1,depthWrite:!1})}function om(s){return Kr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lm(s){return Kr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var B_=256,cm=256,H_=512,Vd=class{constructor(t){this._cubeMapGenerator=new nh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Qc(6/r),16),B_),o=Math.min(2*a,cm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=sh(a,!1,!1),i.texture.minFilter=ke);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=V_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===$n||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qc(n),cm),H_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function V_(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},In={basic:{uniforms:_i([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:_i([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:_i([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:_i([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:_i([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:_i([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:_i([Xt.points,Xt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:_i([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:_i([Xt.common,Xt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:_i([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:_i([Xt.sprite,Xt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:_i([Xt.common,Xt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:_i([Xt.lights,Xt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};In.physical={uniforms:_i([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var eh={r:0,b:0,g:0},G_=new Kt,Cm=new ce;Cm.set(-1,0,0,0,1,0,0,0,1);function W_(s,t,e,i,n,r){let a=new Yt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,f=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===$n||v===fs||v===po||v===mo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,v=m.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},m.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;f===null&&(f=new Vd(s)),v.renderTarget=f.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(w){let b=!1,v=x(w);v===null?M(a,o):v&&v.isColor&&(M(v,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new fe(new zr(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Ys(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cm),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Se,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new fe(new An(2,2),new Ne({name:"BackgroundMaterial",uniforms:Ys(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(eh,Fd(s)),e.buffers.color.setClear(eh.r,eh.g,eh.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:y,dispose:_}}function X_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(R,P,C,k,I){let N=!1,A=u(R,k,C,P);r!==A&&(r=A,c(r.object)),N=m(R,k,C,I),N&&f(R,k,C,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,_(R,P,C,k),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function u(R,P,C,k){let I=k.wireframe===!0,N=i[P.id];N===void 0&&(N={},i[P.id]=N);let A=R.isInstancedMesh===!0?R.id:0,D=N[A];D===void 0&&(D={},N[A]=D);let F=D[C.id];F===void 0&&(F={},D[C.id]=F);let q=F[I];return q===void 0&&(q=d(l()),F[I]=q),q}function d(R){let P=[],C=[],k=[];for(let I=0;I<e;I++)P[I]=0,C[I]=0,k[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:k,object:R,attributes:{},index:null}}function m(R,P,C,k){let I=r.attributes,N=P.attributes,A=0,D=C.getAttributes();for(let F in D)if(D[F].location>=0){let B=I[F],X=N[F];if(X===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),B===void 0||B.attribute!==X||X&&B.data!==X.data)return!0;A++}return r.attributesNum!==A||r.index!==k}function f(R,P,C,k){let I={},N=P.attributes,A=0,D=C.getAttributes();for(let F in D)if(D[F].location>=0){let B=N[F];B===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(B=R.instanceColor));let X={};X.attribute=B,B&&B.data&&(X.data=B.data),I[F]=X,A++}r.attributes=I,r.attributesNum=A,r.index=k}function x(){let R=r.newAttributes;for(let P=0,C=R.length;P<C;P++)R[P]=0}function p(R){g(R,0)}function g(R,P){let C=r.newAttributes,k=r.enabledAttributes,I=r.attributeDivisors;C[R]=1,k[R]===0&&(s.enableVertexAttribArray(R),k[R]=1),I[R]!==P&&(s.vertexAttribDivisor(R,P),I[R]=P)}function y(){let R=r.newAttributes,P=r.enabledAttributes;for(let C=0,k=P.length;C<k;C++)P[C]!==R[C]&&(s.disableVertexAttribArray(C),P[C]=0)}function M(R,P,C,k,I,N,A){A===!0?s.vertexAttribIPointer(R,P,C,I,N):s.vertexAttribPointer(R,P,C,k,I,N)}function _(R,P,C,k){x();let I=k.attributes,N=C.getAttributes(),A=P.defaultAttributeValues;for(let D in N){let F=N[D];if(F.location>=0){let q=I[D];if(q===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){let B=q.normalized,X=q.itemSize,O=t.get(q);if(O===void 0)continue;let U=O.buffer,Z=O.type,nt=O.bytesPerElement,Y=Z===s.INT||Z===s.UNSIGNED_INT||q.gpuType===xc;if(q.isInterleavedBufferAttribute){let st=q.data,xt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Et=q.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let lt=0;lt<F.locationSize;lt++)g(F.location+lt,st.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let lt=0;lt<F.locationSize;lt++)p(F.location+lt);s.bindBuffer(s.ARRAY_BUFFER,U);for(let lt=0;lt<F.locationSize;lt++)M(F.location+lt,X/F.locationSize,Z,B,xt*nt,(Et+X/F.locationSize*lt)*nt,Y)}else{if(q.isInstancedBufferAttribute){for(let st=0;st<F.locationSize;st++)g(F.location+st,q.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let st=0;st<F.locationSize;st++)p(F.location+st);s.bindBuffer(s.ARRAY_BUFFER,U);for(let st=0;st<F.locationSize;st++)M(F.location+st,X/F.locationSize,Z,B,X*nt,X/F.locationSize*st*nt,Y)}}else if(A!==void 0){let B=A[D];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(F.location,B);break;case 3:s.vertexAttrib3fv(F.location,B);break;case 4:s.vertexAttrib4fv(F.location,B);break;default:s.vertexAttrib1fv(F.location,B)}}}}y()}function w(){E();for(let R in i){let P=i[R];for(let C in P){let k=P[C];for(let I in k){let N=k[I];for(let A in N)h(N[A].object),delete N[A];delete k[I]}}delete i[R]}}function b(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let C in P){let k=P[C];for(let I in k){let N=k[I];for(let A in N)h(N[A].object),delete N[A];delete k[I]}}delete i[R.id]}function v(R){for(let P in i){let C=i[P];for(let k in C){let I=C[k];if(I[R.id]===void 0)continue;let N=I[R.id];for(let A in N)h(N[A].object),delete N[A];delete I[R.id]}}}function S(R){for(let P in i){let C=i[P],k=R.isInstancedMesh===!0?R.id:0,I=C[k];if(I!==void 0){for(let N in I){let A=I[N];for(let D in A)h(A[D].object),delete A[D];delete I[N]}delete C[k],Object.keys(C).length===0&&delete i[P]}}}function E(){T(),a=!0,r!==n&&(r=n,c(r.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function q_(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $_(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==ii&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Xe&&v!==Ii&&!S&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:b}}function Y_(s){let t=this,e=null,i=0,n=!1,r=!1,a=new hn,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||n;return n=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let f=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||f===null||f.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,M=y*4,_=g.clippingState||null;l.value=_,_=h(f,d,M,m);for(let w=0;w!==M;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,f){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,f!==!0||p===null){let g=m+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,_=m;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var hm=256,Z_=3,K_=20,Pm=256,Im=16,J_=3,j_=new $,Q_=new Yt,rh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=j_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Q_));let p=new Wr(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hm,Qc(t))}_fromTexture(t,e){t.mapping===$n||t.mapping===fs?this._setSize(t.image.length===0?hm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=sh(t,!1,!1),i=Math.log2(t)-Z_;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tb(),this._integrationMaterial=eb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Im);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-J_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Pm*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ib());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function tb(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pm}u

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
	`)}function eb(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Im}},`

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
	`)}function ib(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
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
	`)}function nb(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===po||m===mo)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Eo(f.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,f=m===po||m===mo,x=m===$n||m===fs;if(f||x){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new rh(s)),p=f?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return f&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new rh(s)),p=f?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,m){return m===po?d.mapping=$n:m===mo&&(d.mapping=fs),d}function l(d){let m=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&m++;return m===f}function c(d){let m=d.target;m.removeEventListener("dispose",c);let f=t.get(m);f!==void 0&&(t.delete(m),f.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let f=e.get(m);f!==void 0&&(e.delete(m),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function sb(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Mn("WebGLRenderer: "+i+" extension not supported."),n}}}function rb(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function u(f){let x=f.index,p=f.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,M=p.count>=65535?Hs:Bs,_=new M(Math.ceil(y/3)*6,1),w=_.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,E=0;S<y;S+=3){let T=v[S+0],R=v[S+1],P=v[S+2];w[E++]=T,w[E++]=R,w[E++]=R,w[E++]=P,w[E++]=P,w[E++]=T}}else{g=p.version;for(let v=0,S=0;v<y;v+=3){let E=v+0,T=v+1,R=v+2;w[S++]=E,w[S++]=T,w[S++]=T,w[S++]=R,w[S++]=R,w[S++]=E}}_.version=g;let b=r.get(f);b&&t.remove(b),r.set(f,_)}function d(f){let x=r.get(f);if(x){let p=f.index;p!==null&&x.version<p.version&&u(f)}else u(f);return r.get(f)}function m(){for(let f in n){let x=n[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function ab(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,m){m!==0&&(s.drawElementsInstanced(i,d,r,u*a,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ob(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function lb(s,t,e){let i=new WeakMap,n=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let E=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;m===!0&&(M=1),f===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*w*4*u),v=new Na(b,_,w,u);v.type=Ii,v.needsUpdate=!0;let S=M*4;for(let T=0;T<u;T++){let R=p[T],P=g[T],C=y[T],k=_*w*4*T;for(let I=0;I<R.count;I++){let N=I*S;m===!0&&(n.fromBufferAttribute(R,I),b[k+N+0]=n.x,b[k+N+1]=n.y,b[k+N+2]=n.z,b[k+N+3]=0),f===!0&&(n.fromBufferAttribute(P,I),b[k+N+4]=n.x,b[k+N+5]=n.y,b[k+N+6]=n.z,b[k+N+7]=0),x===!0&&(n.fromBufferAttribute(C,I),b[k+N+8]=n.x,b[k+N+9]=n.y,b[k+N+10]=n.z,b[k+N+11]=C.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new Bt(_,w)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let f=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function cb(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hb={[gd]:"LINEAR_TONE_MAPPING",[xd]:"REINHARD_TONE_MAPPING",[vd]:"CINEON_TONE_MAPPING",[fo]:"ACES_FILMIC_TONE_MAPPING",[_d]:"AGX_TONE_MAPPING",[bd]:"NEUTRAL_TONE_MAPPING",[yd]:"CUSTOM_TONE_MAPPING"};function ub(s,t,e,i,n,r){let a=new Ti(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new Ws({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fe(h,u),m=new Xs(-1,1,1,-1,0,1),f=null,x=null,p=!1,g,y=null,M=[],_=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<M.length;S++){let E=M[S];E.setSize&&E.setSize(b,v)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let v=a.width,S=a.height;M.length>0&&o===null&&(o=new Ti(v,S,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(v,S,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let E=n===!0&&M.some(T=>T.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Wn(v,S),r===!0&&(c.format=Cn,c.type=$s)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let T=0;T<M.length;T++){let R=M[T];R.setSize&&R.setSize(v,S),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===Rn&&M.length===0)return!1;if(y=v,v!==null){let S=v.width,E=v.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return _===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Rn,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=g,p=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let E=a,T=o;for(let R=0;R<M.length;R++){let P=M[R];P.enabled!==!1&&(P.render(b,T,E,S),P.needsSwap!==!1&&(E=T,T=T===o?l:o))}if(f!==b.outputColorSpace||x!==b.toneMapping){f=b.outputColorSpace,x=b.toneMapping,u.defines={},ve.getTransfer(f)===Se&&(u.defines.SRGB_TRANSFER="");let R=hb[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(y),b.render(d,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Lm=new Ci,Dm=new Wn(1,1),km=new Ga(1),Nm=new Na,Fm=new Vl,Um=new Va,um=[],dm=[],fm=new Float32Array(16),pm=new Float32Array(9),mm=new Float32Array(4);function Jr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=um[n];if(r===void 0&&(r=new Float32Array(n),um[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ni(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function si(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function oh(s,t){let e=dm[t];e===void 0&&(e=new Int32Array(t),dm[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function db(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2fv(this.addr,t),si(e,t)}}function pb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;s.uniform3fv(this.addr,t),si(e,t)}}function mb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4fv(this.addr,t),si(e,t)}}function gb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;mm.set(i),s.uniformMatrix2fv(this.addr,!1,mm),si(e,i)}}function xb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;pm.set(i),s.uniformMatrix3fv(this.addr,!1,pm),si(e,i)}}function vb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;fm.set(i),s.uniformMatrix4fv(this.addr,!1,fm),si(e,i)}}function yb(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _b(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2iv(this.addr,t),si(e,t)}}function bb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3iv(this.addr,t),si(e,t)}}function Mb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4iv(this.addr,t),si(e,t)}}function wb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2uiv(this.addr,t),si(e,t)}}function Eb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3uiv(this.addr,t),si(e,t)}}function Tb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4uiv(this.addr,t),si(e,t)}}function lh(s){return s.version===0&&(s.compareFunction=Dd,s.needsUpdate=!0),s}function Ab(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=lh(Dm):r=Lm,e.setTexture2D(t||r,n)}function Rb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Fm,n)}function Cb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=lh(km):r=Um,e.setTextureCube(t||r,n)}function Pb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Nm,n)}function Ib(s){switch(s){case 5126:return db;case 35664:return fb;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return xb;case 35676:return vb;case 5124:case 35670:return yb;case 35667:case 35671:return _b;case 35668:case 35672:return bb;case 35669:case 35673:return Mb;case 5125:return wb;case 36294:return Sb;case 36295:return Eb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Pb}}function Lb(s,t){s.uniform1fv(this.addr,t)}function Db(s,t){let e=Jr(t,this.size,2);s.uniform2fv(this.addr,e)}function kb(s,t){let e=Jr(t,this.size,3);s.uniform3fv(this.addr,e)}function Nb(s,t){let e=Jr(t,this.size,4);s.uniform4fv(this.addr,e)}function Fb(s,t){let e=Jr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ub(s,t){let e=Jr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zb(s,t){let e=Jr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ob(s,t){s.uniform1iv(this.addr,t)}function Bb(s,t){s.uniform2iv(this.addr,t)}function Hb(s,t){s.uniform3iv(this.addr,t)}function Vb(s,t){s.uniform4iv(this.addr,t)}function Gb(s,t){s.uniform1uiv(this.addr,t)}function Wb(s,t){s.uniform2uiv(this.addr,t)}function Xb(s,t){s.uniform3uiv(this.addr,t)}function qb(s,t){s.uniform4uiv(this.addr,t)}function $b(s,t,e){let i=this.cache,n=t.length,r=oh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=lh(Dm):a=Lm;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Yb(s,t,e){let i=this.cache,n=t.length,r=oh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Fm,r[a])}function Zb(s,t,e){let i=this.cache,n=t.length,r=oh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=lh(km):a=Um;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Kb(s,t,e){let i=this.cache,n=t.length,r=oh(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Nm,r[a])}function Jb(s){switch(s){case 5126:return Lb;case 35664:return Db;case 35665:return kb;case 35666:return Nb;case 35674:return Fb;case 35675:return Ub;case 35676:return zb;case 5124:case 35670:return Ob;case 35667:case 35671:return Bb;case 35668:case 35672:return Hb;case 35669:case 35673:return Vb;case 5125:return Gb;case 36294:return Wb;case 36295:return Xb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return Zb;case 36289:case 36303:case 36311:case 36292:return Kb}}var Gd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ib(e.type)}},Wd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jb(e.type)}},Xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function gm(s,t){s.seq.push(t),s.map[t.id]=t}function jb(s,t,e){let i=s.name,n=i.length;for(Bd.lastIndex=0;;){let r=Bd.exec(i),a=Bd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){gm(e,c===void 0?new Gd(o,s,t):new Wd(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Xd(o),gm(e,u)),e=u}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jb(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function xm(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Qb=37297,tM=0;function eM(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var vm=new ce;function iM(s){ve._getMatrix(vm,ve.workingColorSpace,s);let t=`mat3( ${vm.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(s)){case La:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ym(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+eM(s.getShaderSource(t),o)}else return r}function nM(s,t){let e=iM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sM={[gd]:"Linear",[xd]:"Reinhard",[vd]:"Cineon",[fo]:"ACESFilmic",[_d]:"AgX",[bd]:"Neutral",[yd]:"Custom"};function rM(s,t){let e=sM[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ih=new $;function aM(){ve.getLuminanceCoefficients(ih);let s=ih.x.toFixed(4),t=ih.y.toFixed(4),e=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function lM(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cM(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function So(s){return s!==""}function _m(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hM=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(s){return s.replace(hM,uM)}function uM(s,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qd(e)}var dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mm(s){return s.replace(dM,fM)}function fM(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function wm(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var pM={[qs]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function mM(s){return pM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gM={[fs]:"ENVMAP_MODE_REFRACTION"};function xM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vM={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Fp]:"ENVMAP_BLENDING_ADD"};function yM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":vM[s.combine]||"ENVMAP_BLENDING_NONE"}function _M(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xM(e),u=yM(e),d=oM(e),m=lM(r),f=n.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(So).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(So).join(`
`),p.length>0&&(p+=`
`)):(x=[wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?de.tonemapping_pars_fragment:"",e.toneMapping!==Rn?rM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,nM("linearToOutputTexel",e.outputColorSpace),aM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),a=qd(a),a=_m(a,e),a=bm(a,e),o=qd(o),o=_m(o,e),o=bm(o,e),a=Mm(a),o=Mm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+a,M=g+p+o,_=xm(n,n.VERTEX_SHADER,y),w=xm(n,n.FRAGMENT_SHADER,M);n.attachShader(f,_),n.attachShader(f,w),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function b(T){if(s.debug.checkShaderErrors){let R=n.getProgramInfoLog(f)||"",P=n.getShaderInfoLog(_)||"",C=n.getShaderInfoLog(w)||"",k=R.trim(),I=P.trim(),N=C.trim(),A=!0,D=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(A=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,_,w);else{let F=ym(n,_,"vertex"),q=ym(n,w,"fragment");oe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+F+`
`+q)}else k!==""?ae("WebGLProgram: Program Info Log:",k):(I===""||N==="")&&(D=!1);D&&(T.diagnostics={runnable:A,programLog:k,vertexShader:{log:I,prefix:x},fragmentShader:{log:N,prefix:p}})}n.deleteShader(_),n.deleteShader(w),v=new Zr(n,f),S=cM(n,f)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(f,Qb)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tM++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=w,this}var bM=0,$d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yd(t),e.set(t,i)),i}},Yd=class{constructor(t){this.id=bM++,this.code=t,this.usedTimes=0}};function MM(s){return s===ms||s===_o||s===bo}function wM(s,t,e,i,n,r){let a=new Fa,o=new $d,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,S,E,T,R,P){let C=T.fog,k=R.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,A=t.get(v.envMap||I,N),D=d[v.type],F=i.precision;v.precision!==null&&(F=i.getMaxPrecision(v.precision),F!==v.precision&&ae("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,B=q!==void 0?q.length:0,X=0;k.morphAttributes.position!==void 0&&(X=1),k.morphAttributes.normal!==void 0&&(X=2),k.morphAttributes.color!==void 0&&(X=3);let O,U,Z,nt;if(D){let Ht=In[D];O=Ht.vertexShader,U=Ht.fragmentShader}else{O=v.vertexShader,U=v.fragmentShader;let Ht=o.getVertexShaderStage(v),ue=o.getFragmentShaderStage(v);o.update(v,Ht,ue),Z=Ht.id,nt=ue.id}let Y=s.getRenderTarget(),st=s.state.buffers.depth.getReversed(),xt=R.isInstancedMesh===!0,Et=R.isBatchedMesh===!0,lt=!!v.map,ct=!!v.matcap,_t=!!A,yt=_t&&A.isPMREMTexture===!0,Ut=!!v.aoMap,kt=!!v.lightMap,It=!!v.bumpMap&&v.wireframe===!1,Ot=!!v.normalMap,zt=!!v.displacementMap,Nt=!!v.emissiveMap,ot=!!v.metalnessMap,At=!!v.roughnessMap,bt=v.anisotropy>0,G=v.clearcoat>0,Ct=v.diffuseRoughness>0,Mt=v.dispersion>0,wt=v.retroreflectivity>0,pt=v.iridescence>0,Ft=v.sheen>0,Pt=v.transmission>0,Lt=bt&&!!v.anisotropyMap,V=G&&!!v.clearcoatMap,L=G&&!!v.clearcoatNormalMap,j=G&&!!v.clearcoatRoughnessMap,K=Ct&&!!v.diffuseRoughnessMap,rt=pt&&!!v.iridescenceMap,ht=pt&&!!v.iridescenceThicknessMap,ut=Ft&&!!v.sheenColorMap,J=Ft&&!!v.sheenRoughnessMap,H=!!v.specularMap,Q=!!v.specularColorMap,at=!!v.specularIntensityMap,W=Pt&&!!v.transmissionMap,it=Pt&&!!v.thicknessMap,mt=!!v.gradientMap,St=!!v.alphaMap,Rt=v.alphaTest>0,Dt=!!v.alphaHash,Wt=!!v.extensions,Tt=Rn;v.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Tt=s.toneMapping);let ee=yt?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,qt={shaderID:D,shaderType:v.type,shaderName:v.name,vertexShader:O,fragmentShader:U,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:Et,batchingColor:Et&&R._colorsTexture!==null,instancing:xt,instancingColor:xt&&R.instanceColor!==null,instancingMorph:xt&&R.morphTexture!==null,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:lt,matcap:ct,envMap:_t,envMapMode:_t&&A.mapping,envMapPMREM:yt,envMapMaxLod:yt?ee.length-1:null,envMapSize:yt?ee[0].width:null,aoMap:Ut,lightMap:kt,bumpMap:It,normalMap:Ot,displacementMap:zt,emissiveMap:Nt,normalMapObjectSpace:Ot&&v.normalMapType===Bp,normalMapTangentSpace:Ot&&v.normalMapType===Mo,packedNormalMap:Ot&&v.normalMapType===Mo&&MM(v.normalMap.format),metalnessMap:ot,roughnessMap:At,anisotropy:bt,anisotropyMap:Lt,clearcoat:G,clearcoatMap:V,clearcoatNormalMap:L,clearcoatRoughnessMap:j,diffuseRoughness:Ct,diffuseRoughnessMap:K,dispersion:Mt,retroreflection:wt,iridescence:pt,iridescenceMap:rt,iridescenceThicknessMap:ht,sheen:Ft,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:H,specularColorMap:Q,specularIntensityMap:at,transmission:Pt,transmissionMap:W,thicknessMap:it,gradientMap:mt,opaque:v.transparent===!1&&v.blending===qr&&v.alphaToCoverage===!1,alphaMap:St,alphaTest:Rt,alphaHash:Dt,combine:v.combine,mapUv:lt&&m(v.map.channel),aoMapUv:Ut&&m(v.aoMap.channel),lightMapUv:kt&&m(v.lightMap.channel),bumpMapUv:It&&m(v.bumpMap.channel),normalMapUv:Ot&&m(v.normalMap.channel),displacementMapUv:zt&&m(v.displacementMap.channel),emissiveMapUv:Nt&&m(v.emissiveMap.channel),metalnessMapUv:ot&&m(v.metalnessMap.channel),roughnessMapUv:At&&m(v.roughnessMap.channel),anisotropyMapUv:Lt&&m(v.anisotropyMap.channel),clearcoatMapUv:V&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:L&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(v.sheenRoughnessMap.channel),specularMapUv:H&&m(v.specularMap.channel),specularColorMapUv:Q&&m(v.specularColorMap.channel),specularIntensityMapUv:at&&m(v.specularIntensityMap.channel),transmissionMapUv:W&&m(v.transmissionMap.channel),thicknessMapUv:it&&m(v.thicknessMap.channel),alphaMapUv:St&&m(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ot||bt),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!k.attributes.uv&&(lt||St),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Ot===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:X,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Tt,decodeVideoTexture:lt&&v.map.isVideoTexture===!0&&ve.getTransfer(v.map.colorSpace)===Se,decodeVideoTextureEmissive:Nt&&v.emissiveMap.isVideoTexture===!0&&ve.getTransfer(v.emissiveMap.colorSpace)===Se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ye,flipSided:v.side===ui,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Wt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&v.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)S.push(E),S.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=d[v.type],E;if(S){let T=In[S];E=sm.clone(T.uniforms)}else E=v.uniforms;return E}function M(v,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new _M(s,S,v,n),c.push(E),h.set(S,E)),E}function _(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:b}}function SM(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function EM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Sm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Em(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,f,x,p,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:f,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=f,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=g),t++,y}function l(d,m,f,x,p,g,y){y.reversedDepth===!0&&(p=-p);let M=o(d,m,f,x,p,g);f.transmission>0?i.push(M):f.transparent===!0?n.push(M):e.push(M)}function c(d,m,f,x,p,g){let y=o(d,m,f,x,p,g);f.transmission>0?i.unshift(y):f.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,m){e.length>1&&e.sort(d||EM),i.length>1&&i.sort(m||Sm),n.length>1&&n.sort(m||Sm)}function u(){for(let d=t,m=s.length;d<m;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function TM(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Em,s.set(i,[a])):n>=r.length?(a=new Em,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function AM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Yt};break;case"SpotLight":e={position:new $,direction:new $,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new $,halfWidth:new $,halfHeight:new $};break}return s[t.id]=e,e}}}function RM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var CM=0;function PM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function IM(s){let t=new AM,e=RM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new $,r=new Kt,a=new Kt;function o(c){let h=0,u=0,d=0,m=0,f=0,x=0,p=0,g=0,y=0,M=0,_=0,w=0,b=0,v=0,S=0,E=0;c.sort(PM);for(let R=0,P=c.length;R<P;R++){let C=c[R],k=C.color,I=C.intensity,N=C.distance,A=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ms?A=C.shadow.map.texture:A=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=k.r*I,u+=k.g*I,d+=k.b*I;else if(C.isSunLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,q=e.get(C);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[f]=q,i.sunShadowMap[f]=A;let B=F.getViewportCount();for(let X=0;X<B;X++)i.sunShadowMatrix[x+X]=F.getMatrix(X),i.sunShadowCascade[x+X]=F._cascadeData[X];x+=B,f++}i.sun[m]=D,m++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,q=e.get(C);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=A,i.directionalShadowMatrix[p]=C.shadow.matrix,w++}i.directional[p]=D,p++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(k).multiplyScalar(I),D.distance=N,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,i.spot[y]=D;let F=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,F.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[y]=F.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=A,v++}y++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(k).multiplyScalar(I),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=D,M++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let F=C.shadow,q=e.get(C);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,q.shadowCameraNear=F.camera.near,q.shadowCameraFar=F.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=A,i.pointShadowMatrix[g]=C.shadow.matrix,b++}i.point[g]=D,g++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(I),D.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[_]=D,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==M||T.hemiLength!==_||T.numSunShadows!==f||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==S)&&(i.sun.length=m,i.directional.length=p,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,T.sunLength=m,T.directionalLength=p,T.pointLength=g,T.spotLength=y,T.rectAreaLength=M,T.hemiLength=_,T.numSunShadows=f,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=S,i.version=CM++)}function l(c,h){let u=0,d=0,m=0,f=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),d++}else if(_.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=i.point[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),m++}else if(_.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Tm(s){let t=new IM(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function LM(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Tm(s),t.set(n,[o])):r>=a.length?(o=new Tm(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kM=`uniform sampler2D shadow_pass;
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
}`,NM=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],FM=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Am=new Kt,wo=new $,Hd=new $;function UM(s,t,e){let i=new Ji,n=new Bt,r=new Bt,a=new se,o=new Gr,l=new ec,c={},h=e.maxTextureSize,u={[ds]:ui,[ui]:ds,[ye]:ye},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:DM,fragmentShader:kM}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let f=new _e;f.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(f,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let g=this.type;this.render=function(b,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===yp&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let E=s.getRenderTarget(),T=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Xn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=g!==this.type;C&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(I=>I.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,I=b.length;k<I;k++){let N=b[k],A=N.shadow;if(A===void 0){ae("WebGLShadowMap:",N,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;n.copy(A.mapSize);let D=A.getFrameExtents();n.multiply(D),r.copy(A.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/D.x),n.x=r.x*D.x,A.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/D.y),n.y=r.y*D.y,A.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(A.camera._reversedDepth=F,A.map===null||C===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Xr){if(N.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Ti(n.x,n.y,{format:ms,type:Gi,minFilter:ke,magFilter:ke,generateMipmaps:!1}),A.map.texture.name=N.name+".shadowMap",A.map.depthTexture=new Wn(n.x,n.y,Ii),A.map.depthTexture.name=N.name+".shadowMapDepth",A.map.depthTexture.format=wn,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Te,A.map.depthTexture.magFilter=Te}else N.isPointLight?(A.map=new Eo(n.x),A.map.depthTexture=new Ga(n.x,dn)):(A.map=new Ti(n.x,n.y),A.map.depthTexture=new Wn(n.x,n.y,dn)),A.map.depthTexture.name=N.name+".shadowMap",A.map.depthTexture.format=wn,this.type===qs?(A.map.depthTexture.compareFunction=F?Ld:Id,A.map.depthTexture.minFilter=ke,A.map.depthTexture.magFilter=ke):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Te,A.map.depthTexture.magFilter=Te);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==n.x||A.map.height!==n.y)&&A.map.setSize(n.x,n.y);let q=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();N.isPointLight!==!0&&A.updateMatrices(N,S);let B=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let X=0;X<q;X++){let O=A.getCamera(X);if(N.isPointLight){let U=A.camera,Z=A.matrix,nt=N.distance||U.far;nt!==U.far&&(U.far=nt,U.updateProjectionMatrix()),wo.setFromMatrixPosition(N.matrixWorld),U.position.copy(wo),Hd.copy(U.position),Hd.add(NM[X]),U.up.copy(FM[X]),U.lookAt(Hd),U.updateMatrixWorld(),Z.makeTranslation(-wo.x,-wo.y,-wo.z),Am.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Am,U.coordinateSystem,U.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)s.setRenderTarget(A.map,X),s.clear();else{X===0&&(s.setRenderTarget(A.map),s.clear());let U=A.getViewport(X);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),P.viewport(a)}i=A.getFrustum(X),_(v,S,O,N,B,this.type)}A.isPointLightShadow!==!0&&this.type===Xr&&y(A,S),A.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(E,T,R)};function y(b,v){let S=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ti(n.x,n.y,{format:ms,type:Gi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,S,d,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,S,m,x,null)}function M(b,v,S,E){let T=null,R=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=T.uuid,C=v.uuid,k=c[P];k===void 0&&(k={},c[P]=k);let I=k[C];I===void 0&&(I=T.clone(),k[C]=I,v.addEventListener("dispose",w)),T=I}if(T.visible=v.visible,T.wireframe=v.wireframe,E===Xr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:u[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=s.properties.get(T);P.light=S}return T}function _(b,v,S,E,T,R){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Xr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let k=t.update(b),I=b.material;if(Array.isArray(I)){let N=k.groups;for(let A=0,D=N.length;A<D;A++){let F=N[A],q=I[F.materialIndex];if(q&&q.visible){let B=M(b,q,E,R);b.onBeforeShadow(s,b,v,S,k,B,F),s.renderBufferDirect(S,null,k,B,b,F),b.onAfterShadow(s,b,v,S,k,B,F)}}}else if(I.visible){let N=M(b,I,E,R);b.onBeforeShadow(s,b,v,S,k,N,null),s.renderBufferDirect(S,null,k,N,b,null),b.onAfterShadow(s,b,v,S,k,N,null)}}let C=b.children;for(let k=0,I=C.length;k<I;k++)_(C[k],v,S,E,T,R)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let E=c[S],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function zM(s,t){function e(){let W=!1,it=new se,mt=null,St=new se(0,0,0,0);return{setMask:function(Rt){mt!==Rt&&!W&&(s.colorMask(Rt,Rt,Rt,Rt),mt=Rt)},setLocked:function(Rt){W=Rt},setClear:function(Rt,Dt,Wt,Tt,ee){ee===!0&&(Rt*=Tt,Dt*=Tt,Wt*=Tt),it.set(Rt,Dt,Wt,Tt),St.equals(it)===!1&&(s.clearColor(Rt,Dt,Wt,Tt),St.copy(it))},reset:function(){W=!1,mt=null,St.set(-1,0,0,0)}}}function i(){let W=!1,it=!1,mt=null,St=null,Rt=null;return{setReversed:function(Dt){if(it!==Dt){let Wt=t.get("EXT_clip_control");Dt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),it=Dt;let Tt=Rt;Rt=null,this.setClear(Tt)}},getReversed:function(){return it},setTest:function(Dt){Dt?st(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(Dt){mt!==Dt&&!W&&(s.depthMask(Dt),mt=Dt)},setFunc:function(Dt){if(it&&(Dt=Kp[Dt]),St!==Dt){switch(Dt){case Il:s.depthFunc(s.NEVER);break;case Ll:s.depthFunc(s.ALWAYS);break;case Pr:s.depthFunc(s.LESS);break;case Ir:s.depthFunc(s.LEQUAL);break;case Dl:s.depthFunc(s.EQUAL);break;case kl:s.depthFunc(s.GEQUAL);break;case Nl:s.depthFunc(s.GREATER);break;case Fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=Dt}},setLocked:function(Dt){W=Dt},setClear:function(Dt){Rt!==Dt&&(Rt=Dt,it&&(Dt=1-Dt),s.clearDepth(Dt))},reset:function(){W=!1,mt=null,St=null,Rt=null,it=!1}}}function n(){let W=!1,it=null,mt=null,St=null,Rt=null,Dt=null,Wt=null,Tt=null,ee=null;return{setTest:function(qt){W||(qt?st(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(qt){it!==qt&&!W&&(s.stencilMask(qt),it=qt)},setFunc:function(qt,Ht,ue){(mt!==qt||St!==Ht||Rt!==ue)&&(s.stencilFunc(qt,Ht,ue),mt=qt,St=Ht,Rt=ue)},setOp:function(qt,Ht,ue){(Dt!==qt||Wt!==Ht||Tt!==ue)&&(s.stencilOp(qt,Ht,ue),Dt=qt,Wt=Ht,Tt=ue)},setLocked:function(qt){W=qt},setClear:function(qt){ee!==qt&&(s.clearStencil(qt),ee=qt)},reset:function(){W=!1,it=null,mt=null,St=null,Rt=null,Dt=null,Wt=null,Tt=null,ee=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,f=[],x=null,p=!1,g=null,y=null,M=null,_=null,w=null,b=null,v=null,S=new Yt(0,0,0),E=0,T=!1,R=null,P=null,C=null,k=null,I=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,D=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(F)[1]),A=D>=1):F.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),A=D>=2);let q=null,B={},X=s.getParameter(s.SCISSOR_BOX),O=s.getParameter(s.VIEWPORT),U=new se().fromArray(X),Z=new se().fromArray(O);function nt(W,it,mt,St){let Rt=new Uint8Array(4),Dt=s.createTexture();s.bindTexture(W,Dt),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<mt;Wt++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(it+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return Dt}let Y={};Y[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(Ir),Ot(!1),zt(hd),st(s.CULL_FACE),kt(Xn);function st(W){h[W]!==!0&&(s.enable(W),h[W]=!0)}function xt(W){h[W]!==!1&&(s.disable(W),h[W]=!1)}function Et(W,it){return W===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===it&&d[s.READ_FRAMEBUFFER]===it?!1:(s.bindFramebuffer(s.FRAMEBUFFER,it),d[s.DRAW_FRAMEBUFFER]=it,d[s.READ_FRAMEBUFFER]=it,!0):d[W]===it?!1:(s.bindFramebuffer(W,it),d[W]=it,!0)}function lt(W){return W===s.FRAMEBUFFER&&(W=s.DRAW_FRAMEBUFFER),d[W]||null}function ct(W,it){let mt=f,St=!1;if(W){mt=m.get(it),mt===void 0&&(mt=[],m.set(it,mt));let Rt=W.textures;if(mt.length!==Rt.length||mt[0]!==s.COLOR_ATTACHMENT0){for(let Dt=0,Wt=Rt.length;Dt<Wt;Dt++)mt[Dt]=s.COLOR_ATTACHMENT0+Dt;mt.length=Rt.length,St=!0}}else mt[0]!==s.BACK&&(mt[0]=s.BACK,St=!0);St&&s.drawBuffers(mt)}function _t(W){return x!==W?(s.useProgram(W),x=W,!0):!1}let yt={[qn]:s.FUNC_ADD,[_p]:s.FUNC_SUBTRACT,[bp]:s.FUNC_REVERSE_SUBTRACT};yt[Mp]=s.MIN,yt[wp]=s.MAX;let Ut={[Sp]:s.ZERO,[Ep]:s.ONE,[Tp]:s.SRC_COLOR,[pd]:s.SRC_ALPHA,[Pp]:s.SRC_ALPHA_SATURATE,[Rp]:s.DST_COLOR,[ho]:s.DST_ALPHA,[Ap]:s.ONE_MINUS_SRC_COLOR,[md]:s.ONE_MINUS_SRC_ALPHA,[Cp]:s.ONE_MINUS_DST_COLOR,[uo]:s.ONE_MINUS_DST_ALPHA,[Ip]:s.CONSTANT_COLOR,[Lp]:s.ONE_MINUS_CONSTANT_COLOR,[Dp]:s.CONSTANT_ALPHA,[kp]:s.ONE_MINUS_CONSTANT_ALPHA};function kt(W,it,mt,St,Rt,Dt,Wt,Tt,ee,qt){if(W===Xn){p===!0&&(xt(s.BLEND),p=!1);return}if(p===!1&&(st(s.BLEND),p=!0),W!==pc){if(W!==g||qt!==T){if((y!==qn||w!==qn)&&(s.blendEquation(s.FUNC_ADD),y=qn,w=qn),qt)switch(W){case qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ud:s.blendFunc(s.ONE,s.ONE);break;case dd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:oe("WebGLState: Invalid blending: ",W);break}else switch(W){case qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ud:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case dd:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fd:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",W);break}M=null,_=null,b=null,v=null,S.set(0,0,0),E=0,g=W,T=qt}return}Rt=Rt||it,Dt=Dt||mt,Wt=Wt||St,(it!==y||Rt!==w)&&(s.blendEquationSeparate(yt[it],yt[Rt]),y=it,w=Rt),(mt!==M||St!==_||Dt!==b||Wt!==v)&&(s.blendFuncSeparate(Ut[mt],Ut[St],Ut[Dt],Ut[Wt]),M=mt,_=St,b=Dt,v=Wt),(Tt.equals(S)===!1||ee!==E)&&(s.blendColor(Tt.r,Tt.g,Tt.b,ee),S.copy(Tt),E=ee),g=W,T=!1}function It(W,it){W.side===ye?xt(s.CULL_FACE):st(s.CULL_FACE);let mt=W.side===ui;it&&(mt=!mt),Ot(mt),W.blending===qr&&W.transparent===!1?kt(Xn):kt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let St=W.stencilWrite;o.setTest(St),St&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ot(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(W){R!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),R=W)}function zt(W){W!==xp?(st(s.CULL_FACE),W!==P&&(W===hd?s.cullFace(s.BACK):W===vp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),P=W}function Nt(W){W!==C&&(A&&s.lineWidth(W),C=W)}function ot(W,it,mt){W?(st(s.POLYGON_OFFSET_FILL),(k!==it||I!==mt)&&(k=it,I=mt,a.getReversed()&&(it=-it,mt=-mt),s.polygonOffset(it,mt))):xt(s.POLYGON_OFFSET_FILL)}function At(W){W?st(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function bt(W){W===void 0&&(W=s.TEXTURE0+N-1),q!==W&&(s.activeTexture(W),q=W)}function G(W,it,mt){mt===void 0&&(q===null?mt=s.TEXTURE0+N-1:mt=q);let St=B[mt];St===void 0&&(St={type:void 0,texture:void 0},B[mt]=St),(St.type!==W||St.texture!==it)&&(q!==mt&&(s.activeTexture(mt),q=mt),s.bindTexture(W,it||Y[W]),St.type=W,St.texture=it)}function Ct(){let W=B[q];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Mt(){try{s.compressedTexImage2D(...arguments)}catch(W){oe("WebGLState:",W)}}function wt(){try{s.compressedTexImage3D(...arguments)}catch(W){oe("WebGLState:",W)}}function pt(){try{s.texSubImage2D(...arguments)}catch(W){oe("WebGLState:",W)}}function Ft(){try{s.texSubImage3D(...arguments)}catch(W){oe("WebGLState:",W)}}function Pt(){try{s.compressedTexSubImage2D(...arguments)}catch(W){oe("WebGLState:",W)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(W){oe("WebGLState:",W)}}function V(){try{s.texStorage2D(...arguments)}catch(W){oe("WebGLState:",W)}}function L(){try{s.texStorage3D(...arguments)}catch(W){oe("WebGLState:",W)}}function j(){try{s.texImage2D(...arguments)}catch(W){oe("WebGLState:",W)}}function K(){try{s.texImage3D(...arguments)}catch(W){oe("WebGLState:",W)}}function rt(W){return u[W]!==void 0?u[W]:s.getParameter(W)}function ht(W,it){u[W]!==it&&(s.pixelStorei(W,it),u[W]=it)}function ut(W){U.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),U.copy(W))}function J(W){Z.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function H(W,it){let mt=c.get(it);mt===void 0&&(mt=new WeakMap,c.set(it,mt));let St=mt.get(W);St===void 0&&(St=s.getUniformBlockIndex(it,W.name),s.uniformBlockBinding(it,St,St),mt.set(W,St))}function Q(W,it,mt){let Rt=c.get(it).get(W);l[Rt]!==mt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Rt,mt),l[Rt]=mt)}function at(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,B={},d={},l={},m=new WeakMap,f=[],x=null,p=!1,g=null,y=null,M=null,_=null,w=null,b=null,v=null,S=new Yt(0,0,0),E=0,T=!1,R=null,P=null,C=null,k=null,I=null,U.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:xt,bindFramebuffer:Et,getBoundFramebuffer:lt,drawBuffers:ct,useProgram:_t,setBlending:kt,setMaterial:It,setFlipSided:Ot,setCullFace:zt,setLineWidth:Nt,setPolygonOffset:ot,setScissorTest:At,activeTexture:bt,bindTexture:G,unbindTexture:Ct,compressedTexImage2D:Mt,compressedTexImage3D:wt,texImage2D:j,texImage3D:K,pixelStorei:ht,getParameter:rt,updateUBOMapping:H,uniformBlockBinding:Q,texStorage2D:V,texStorage3D:L,texSubImage2D:pt,texSubImage3D:Ft,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Lt,scissor:ut,viewport:J,reset:at}}function OM(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u=new Set,d,m=new WeakMap,f=new Set,x=new FinalizationRegistry(V=>f.delete(V)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(V,L){return p?new OffscreenCanvas(V,L):Da("canvas")}function y(V,L,j){let K=1,rt=Lt(V);if((rt.width>j||rt.height>j)&&(K=j/Math.max(rt.width,rt.height)),K<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let ht=Math.floor(K*rt.width),ut=Math.floor(K*rt.height);d===void 0&&(d=g(ht,ut));let J=L?g(ht,ut):d;return J.width=ht,J.height=ut,J.getContext("2d").drawImage(V,0,0,ht,ut),ae("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+ht+"x"+ut+")."),J}else return"data"in V&&ae("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),V;return V}function M(V){return V.type===Ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:V.generateMipmaps}function _(V){s.generateMipmap(V)}function w(V){return V.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?s.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(V,L,j,K,rt,ht=!1){if(V!==null){if(s[V]!==void 0)return s[V];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let ut;K&&(ut=t.get("EXT_texture_norm16"),ut||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=L;if(L===s.RED&&(j===s.FLOAT&&(J=s.R32F),j===s.HALF_FLOAT&&(J=s.R16F),j===s.UNSIGNED_BYTE&&(J=s.R8),j===s.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),j===s.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),L===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(J=s.R8UI),j===s.UNSIGNED_SHORT&&(J=s.R16UI),j===s.UNSIGNED_INT&&(J=s.R32UI),j===s.BYTE&&(J=s.R8I),j===s.SHORT&&(J=s.R16I),j===s.INT&&(J=s.R32I)),L===s.RG&&(j===s.FLOAT&&(J=s.RG32F),j===s.HALF_FLOAT&&(J=s.RG16F),j===s.UNSIGNED_BYTE&&(J=s.RG8),j===s.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),j===s.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),L===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(J=s.RG8UI),j===s.UNSIGNED_SHORT&&(J=s.RG16UI),j===s.UNSIGNED_INT&&(J=s.RG32UI),j===s.BYTE&&(J=s.RG8I),j===s.SHORT&&(J=s.RG16I),j===s.INT&&(J=s.RG32I)),L===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(J=s.RGB8UI),j===s.UNSIGNED_SHORT&&(J=s.RGB16UI),j===s.UNSIGNED_INT&&(J=s.RGB32UI),j===s.BYTE&&(J=s.RGB8I),j===s.SHORT&&(J=s.RGB16I),j===s.INT&&(J=s.RGB32I)),L===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),j===s.UNSIGNED_INT&&(J=s.RGBA32UI),j===s.BYTE&&(J=s.RGBA8I),j===s.SHORT&&(J=s.RGBA16I),j===s.INT&&(J=s.RGBA32I)),L===s.RGB&&(j===s.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),j===s.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),L===s.RGBA){let H=ht?La:ve.getTransfer(rt);j===s.FLOAT&&(J=s.RGBA32F),j===s.HALF_FLOAT&&(J=s.RGBA16F),j===s.UNSIGNED_BYTE&&(J=H===Se?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),j===s.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(V,L){let j;return V?L===null||L===dn||L===$s?j=s.DEPTH24_STENCIL8:L===Ii?j=s.DEPTH32F_STENCIL8:L===$r&&(j=s.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===dn||L===$s?j=s.DEPTH_COMPONENT24:L===Ii?j=s.DEPTH_COMPONENT32F:L===$r&&(j=s.DEPTH_COMPONENT16),j}function S(V,L){return M(V)===!0||V.isFramebufferTexture&&V.minFilter!==Te&&V.minFilter!==ke?Math.log2(Math.max(L.width,L.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?L.mipmaps.length:1}function E(V){let L=new WeakRef(V);i.get(V).__ref=L,f.add(L),x.register(V,L,L)}function T(V){let L=i.get(V).__ref;L!==void 0&&(f.delete(L),x.unregister(L))}function R(V){C(V.target)}function P(V){k(V.target)}function C(V){V.removeEventListener("dispose",R),T(V),N(V),V.isVideoTexture&&h.delete(V),V.isHTMLTexture&&u.delete(V)}function k(V){V.removeEventListener("dispose",P),T(V),D(V)}function I(){for(let V of f){let L=V.deref();L!==void 0&&(L.isRenderTarget===!0?k(L):C(L))}f.clear(),u.clear()}function N(V){let L=i.get(V);if(L.__webglInit===void 0)return;let j=V.source,K=m.get(j);if(K){let rt=K[L.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&A(V),Object.keys(K).length===0&&m.delete(j)}i.remove(V)}function A(V){let L=i.get(V);s.deleteTexture(L.__webglTexture);let j=V.source,K=m.get(j);delete K[L.__cacheKey],a.memory.textures--}function D(V){let L=i.get(V);L.__depthDisposeCallback&&L.__depthDisposeCallback();let j=V.depthTexture;if(j&&j.renderTarget===V&&C(j),V.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(L.__webglFramebuffer[rt]))for(let ht=0;ht<L.__webglFramebuffer[rt].length;ht++)s.deleteFramebuffer(L.__webglFramebuffer[rt][ht]);else s.deleteFramebuffer(L.__webglFramebuffer[rt]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[rt])}else{if(Array.isArray(L.__webglFramebuffer))for(let rt=0;rt<L.__webglFramebuffer.length;rt++)s.deleteFramebuffer(L.__webglFramebuffer[rt]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let rt=0;rt<L.__webglColorRenderbuffer.length;rt++)L.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[rt]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let K=V.textures;for(let rt=0,ht=K.length;rt<ht;rt++){let ut=i.get(K[rt]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(K[rt])}i.remove(V)}let F=0;function q(){F=0}function B(){return F}function X(V){F=V}function O(){let V=F;return V>=n.maxTextures&&ae("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+n.maxTextures),F+=1,V}function U(V){let L=[];return L.push(V.wrapS),L.push(V.wrapT),L.push(V.wrapR||0),L.push(V.magFilter),L.push(V.minFilter),L.push(V.anisotropy),L.push(V.internalFormat),L.push(V.format),L.push(V.type),L.push(V.generateMipmaps),L.push(V.mipmapsAutoUpdate),L.push(V.premultiplyAlpha),L.push(V.flipY),L.push(V.unpackAlignment),L.push(V.colorSpace),L.join()}function Z(V,L){let j=i.get(V);if(V.isVideoTexture&&Ft(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&j.__version!==V.version){let K=V.image;if(K===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(j,V,L);return}}else V.isExternalTexture&&(j.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+L)}function nt(V,L){let j=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&j.__version!==V.version){kt(j,V,L);return}else V.isExternalTexture&&(j.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+L)}function Y(V,L){let j=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&j.__version!==V.version){kt(j,V,L);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+L)}function st(V,L){let j=i.get(V);if(V.version>0&&j.__version!==V.version){It(j,V,L);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+L)}let xt={[as]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[Ul]:s.MIRRORED_REPEAT},Et={[Te]:s.NEAREST,[gc]:s.NEAREST_MIPMAP_NEAREST,[wd]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[zp]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},lt={[Vp]:s.NEVER,[Dd]:s.ALWAYS,[Gp]:s.LESS,[Id]:s.LEQUAL,[Wp]:s.EQUAL,[Ld]:s.GEQUAL,[Xp]:s.GREATER,[qp]:s.NOTEQUAL};function ct(V,L){let j=L.magFilter,K=L.minFilter;if(L.type===Ii&&L.format!==wn&&L.format!==Cn&&t.has("OES_texture_float_linear")===!1&&((j!==Te||K!==Te&&K!==gc)&&Mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Te,K=K!==Te&&K!==ke&&L.mipmaps.length>0?gc:Te),s.texParameteri(V,s.TEXTURE_WRAP_S,xt[L.wrapS]),s.texParameteri(V,s.TEXTURE_WRAP_T,xt[L.wrapT]),(V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY)&&s.texParameteri(V,s.TEXTURE_WRAP_R,xt[L.wrapR]),s.texParameteri(V,s.TEXTURE_MAG_FILTER,Et[j]),s.texParameteri(V,s.TEXTURE_MIN_FILTER,Et[K]),L.compareFunction&&(s.texParameteri(V,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(V,s.TEXTURE_COMPARE_FUNC,lt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Te||L.minFilter!==wd&&L.minFilter!==Pi||L.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(V,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,n.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function _t(V,L){let j=!1;V.__webglInit===void 0&&(V.__webglInit=!0,L.addEventListener("dispose",R),E(L));let K=L.source,rt=m.get(K);rt===void 0&&(rt={},m.set(K,rt));let ht=U(L);if(ht!==V.__cacheKey){rt[ht]===void 0&&(rt[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),rt[ht].usedTimes++;let ut=rt[V.__cacheKey];ut!==void 0&&(rt[V.__cacheKey].usedTimes--,ut.usedTimes===0&&A(L)),V.__cacheKey=ht,V.__webglTexture=rt[ht].texture}return j}function yt(V,L,j){return Math.floor(Math.floor(V/j)/L)}function Ut(V,L,j,K){let ht=V.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,j,K,L.data);else{ht.sort((at,W)=>at.start-W.start);let ut=0;for(let at=1;at<ht.length;at++){let W=ht[ut],it=ht[at],mt=W.start+W.count,St=yt(it.start,L.width,4),Rt=yt(W.start,L.width,4);it.start<=mt+1&&St===Rt&&yt(it.start+it.count-1,L.width,4)===St?W.count=Math.max(W.count,it.start+it.count-W.start):(++ut,ht[ut]=it)}ht.length=ut+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),H=e.getParameter(s.UNPACK_SKIP_PIXELS),Q=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let at=0,W=ht.length;at<W;at++){let it=ht[at],mt=Math.floor(it.start/4),St=Math.ceil(it.count/4),Rt=mt%L.width,Dt=Math.floor(mt/L.width),Wt=St,Tt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,Rt,Dt,Wt,Tt,j,K,L.data)}V.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,H),e.pixelStorei(s.UNPACK_SKIP_ROWS,Q)}}function kt(V,L,j){let K=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(K=s.TEXTURE_3D);let rt=_t(V,L),ht=L.source;e.bindTexture(K,V.__webglTexture,s.TEXTURE0+j);let ut=i.get(ht);if(ht.version!==ut.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let Tt=ve.getPrimaries(ve.workingColorSpace),ee=L.colorSpace===Li?null:ve.getPrimaries(L.colorSpace),qt=L.colorSpace===Li||Tt===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment);let H=y(L.image,!1,n.maxTextureSize);H=Pt(L,H);let Q=r.convert(L.format,L.colorSpace),at=r.convert(L.type),W=b(L.internalFormat,Q,at,L.normalized,L.colorSpace,L.isVideoTexture);ct(K,L);let it,mt=L.mipmaps,St=L.isVideoTexture!==!0,Rt=ut.__version===void 0||rt===!0,Dt=ht.dataReady,Wt=S(L,H);if(L.isDepthTexture)W=v(L.format===Cn,L.type),Rt&&(St?e.texStorage2D(s.TEXTURE_2D,1,W,H.width,H.height):e.texImage2D(s.TEXTURE_2D,0,W,H.width,H.height,0,Q,at,null));else if(L.isDataTexture)if(mt.length>0){St&&Rt&&e.texStorage2D(s.TEXTURE_2D,Wt,W,mt[0].width,mt[0].height);for(let Tt=0,ee=mt.length;Tt<ee;Tt++)it=mt[Tt],St?Dt&&e.texSubImage2D(s.TEXTURE_2D,Tt,0,0,it.width,it.height,Q,at,it.data):e.texImage2D(s.TEXTURE_2D,Tt,W,it.width,it.height,0,Q,at,it.data);L.generateMipmaps=!1}else St?(Rt&&e.texStorage2D(s.TEXTURE_2D,Wt,W,H.width,H.height),Dt&&Ut(L,H,Q,at)):e.texImage2D(s.TEXTURE_2D,0,W,H.width,H.height,0,Q,at,H.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){St&&Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,W,mt[0].width,mt[0].height,H.depth);for(let Tt=0,ee=mt.length;Tt<ee;Tt++)if(it=mt[Tt],L.format!==ii)if(Q!==null)if(St){if(Dt)if(L.layerUpdates.size>0){let qt=Od(it.width,it.height,L.format,L.type);for(let Ht of L.layerUpdates){let ue=it.data.subarray(Ht*qt/it.data.BYTES_PER_ELEMENT,(Ht+1)*qt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,Ht,it.width,it.height,1,Q,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,0,it.width,it.height,H.depth,Q,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Tt,W,it.width,it.height,H.depth,0,it.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,0,it.width,it.height,H.depth,Q,at,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Tt,W,it.width,it.height,H.depth,0,Q,at,it.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{St&&Rt&&e.texStorage2D(s.TEXTURE_2D,Wt,W,mt[0].width,mt[0].height);for(let Tt=0,ee=mt.length;Tt<ee;Tt++)it=mt[Tt],L.format!==ii?Q!==null?St?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Tt,0,0,it.width,it.height,Q,it.data):e.compressedTexImage2D(s.TEXTURE_2D,Tt,W,it.width,it.height,0,it.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Dt&&e.texSubImage2D(s.TEXTURE_2D,Tt,0,0,it.width,it.height,Q,at,it.data):e.texImage2D(s.TEXTURE_2D,Tt,W,it.width,it.height,0,Q,at,it.data)}else if(L.isDataArrayTexture)if(St){if(Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,W,H.width,H.height,H.depth),Dt)if(L.layerUpdates.size>0){let Tt=Od(H.width,H.height,L.format,L.type);for(let ee of L.layerUpdates){let qt=H.data.subarray(ee*Tt/H.data.BYTES_PER_ELEMENT,(ee+1)*Tt/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,H.width,H.height,1,Q,at,qt)}L.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,Q,at,H.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,W,H.width,H.height,H.depth,0,Q,at,H.data);else if(L.isData3DTexture)St?(Rt&&e.texStorage3D(s.TEXTURE_3D,Wt,W,H.width,H.height,H.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,Q,at,H.data)):e.texImage3D(s.TEXTURE_3D,0,W,H.width,H.height,H.depth,0,Q,at,H.data);else if(L.isFramebufferTexture){if(Rt)if(St)e.texStorage2D(s.TEXTURE_2D,Wt,W,H.width,H.height);else{let Tt=H.width,ee=H.height;for(let qt=0;qt<Wt;qt++)e.texImage2D(s.TEXTURE_2D,qt,W,Tt,ee,0,Q,at,null),Tt>>=1,ee>>=1}}else if(L.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Tt=s.canvas;if(Tt.getAttribute("content")!=="drawable"&&Tt.setAttribute("content","drawable"),H.hasAttribute("drawable")||H.setAttribute("drawable",""),H.parentNode!==Tt){Tt.appendChild(H),u.add(L),Tt.onpaint=ue=>{let Ye=ue.changedElements;for(let sn of u)Ye.includes(sn.image)&&(sn.needsUpdate=!0)},Tt.requestPaint();return}let ee;try{ee=Tt.getElementImageDefaultSize(H)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;Tt.requestPaint();return}let qt=Math.ceil(ee.width),Ht=Math.ceil(ee.height);if(qt===0||Ht===0)return;(Rt||V.__width!==qt||V.__height!==Ht)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,qt,Ht,0,s.RGBA,s.UNSIGNED_BYTE,null),V.__width=qt,V.__height=Ht),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,H,{width:qt,height:Ht}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(mt.length>0){if(St&&Rt){let Tt=Lt(mt[0]);e.texStorage2D(s.TEXTURE_2D,Wt,W,Tt.width,Tt.height)}for(let Tt=0,ee=mt.length;Tt<ee;Tt++)it=mt[Tt],St?Dt&&e.texSubImage2D(s.TEXTURE_2D,Tt,0,0,Q,at,it):e.texImage2D(s.TEXTURE_2D,Tt,W,Q,at,it);L.generateMipmaps=!1}else if(St){if(Rt){let Tt=Lt(H);e.texStorage2D(s.TEXTURE_2D,Wt,W,Tt.width,Tt.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q,at,H)}else e.texImage2D(s.TEXTURE_2D,0,W,Q,at,H);M(L)&&L.mipmapsAutoUpdate===!0&&_(K),ut.__version=ht.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function It(V,L,j){if(L.image.length!==6)return;let K=_t(V,L),rt=L.source;e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+j);let ht=i.get(rt);if(rt.version!==ht.__version||K===!0){e.activeTexture(s.TEXTURE0+j);let ut=ve.getPrimaries(ve.workingColorSpace),J=L.colorSpace===Li?null:ve.getPrimaries(L.colorSpace),H=L.colorSpace===Li||ut===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let Q=L.isCompressedTexture||L.image[0].isCompressedTexture,at=L.image[0]&&L.image[0].isDataTexture,W=[];for(let Ht=0;Ht<6;Ht++)!Q&&!at?W[Ht]=y(L.image[Ht],!0,n.maxCubemapSize):W[Ht]=at?L.image[Ht].image:L.image[Ht],W[Ht]=Pt(L,W[Ht]);let it=W[0],mt=r.convert(L.format,L.colorSpace),St=r.convert(L.type),Rt=b(L.internalFormat,mt,St,L.normalized,L.colorSpace),Dt=L.isVideoTexture!==!0,Wt=ht.__version===void 0||K===!0,Tt=rt.dataReady,ee=S(L,it);ct(s.TEXTURE_CUBE_MAP,L);let qt;if(L.isDepthTexture){if(Rt=v(L.format===Cn,L.type),Wt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Rt,it.width,it.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Rt,it.width,it.height,0,mt,St,null)}else if(Q){Dt&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Rt,it.width,it.height);for(let Ht=0;Ht<6;Ht++){qt=W[Ht].mipmaps;for(let ue=0;ue<qt.length;ue++){let Ye=qt[ue];L.format!==ii?mt!==null?Dt?Tt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,ue,0,0,Ye.width,Ye.height,mt,Ye.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,ue,Rt,Ye.width,Ye.height,0,Ye.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,ue,0,0,Ye.width,Ye.height,mt,St,Ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,ue,Rt,Ye.width,Ye.height,0,mt,St,Ye.data)}}}else{if(qt=L.mipmaps,Dt&&Wt){qt.length>0&&ee++;let Ht=Lt(W[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Rt,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(at){Dt?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,W[Ht].width,W[Ht].height,mt,St,W[Ht].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Rt,W[Ht].width,W[Ht].height,0,mt,St,W[Ht].data);for(let ue=0;ue<qt.length;ue++){let sn=qt[ue].image[Ht].image;Dt?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,ue+1,0,0,sn.width,sn.height,mt,St,sn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,ue+1,Rt,sn.width,sn.height,0,mt,St,sn.data)}}else{Dt?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,mt,St,W[Ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Rt,mt,St,W[Ht]);for(let ue=0;ue<qt.length;ue++){let Ye=qt[ue];Dt?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,ue+1,0,0,mt,St,Ye.image[Ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,ue+1,Rt,mt,St,Ye.image[Ht])}}}M(L)&&L.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ht.__version=rt.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function Ot(V,L,j,K,rt,ht){let ut=r.convert(j.format,j.colorSpace),J=r.convert(j.type),H=b(j.internalFormat,ut,J,j.normalized,j.colorSpace),Q=i.get(L),at=i.get(j);if(at.__renderTarget=L,!Q.__hasExternalTextures){let W=Math.max(1,L.width>>ht),it=Math.max(1,L.height>>ht);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,ht,H,W,it,L.depth,0,ut,J,null):e.texImage2D(rt,ht,H,W,it,0,ut,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,V),pt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,rt,at.__webglTexture,0,wt(L)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,rt,at.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(V,L,j){if(s.bindRenderbuffer(s.RENDERBUFFER,V),L.depthBuffer){let K=L.depthTexture,rt=K&&K.isDepthTexture?K.type:null,ht=v(L.stencilBuffer,rt),ut=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(L)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt(L),ht,L.width,L.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt(L),ht,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,ht,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,V)}else{let K=L.textures;for(let rt=0;rt<K.length;rt++){let ht=K[rt],ut=r.convert(ht.format,ht.colorSpace),J=r.convert(ht.type),H=b(ht.internalFormat,ut,J,ht.normalized,ht.colorSpace);pt(L)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt(L),H,L.width,L.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt(L),H,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,H,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(V,L,j){let K=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,V),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(L.depthTexture);rt.__renderTarget=L;let ht=K?L.depthTexture.image[0]:L.depthTexture.image;(!rt.__webglTexture||ht.width!==L.width||ht.height!==L.height)&&(ht.width=L.width,ht.height=L.height,L.depthTexture.needsUpdate=!0),K?st(L.depthTexture,0):Z(L.depthTexture,0);let ut=rt.__webglTexture,J=wt(L),H=K?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,Q=L.depthTexture.format===Cn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(L.depthTexture.format===wn)pt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,H,ut,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,Q,H,ut,0);else if(L.depthTexture.format===Cn)pt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,H,ut,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,Q,H,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(V){let L=i.get(V),j=V.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==V.depthTexture){let K=V.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),K){let rt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,K.removeEventListener("dispose",rt)};K.addEventListener("dispose",rt),L.__depthDisposeCallback=rt}L.__boundDepthTexture=K}if(V.depthTexture&&!L.__autoAllocateDepthBuffer)if(j)for(let K=0;K<6;K++)Nt(L.__webglFramebuffer[K],V,K);else V.texture.mipmaps.length>0?Nt(L.__webglFramebuffer[0],V,0):Nt(L.__webglFramebuffer,V,0);else if(j){L.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[K]),L.__webglDepthbuffer[K]===void 0)L.__webglDepthbuffer[K]=s.createRenderbuffer(),zt(L.__webglDepthbuffer[K],V,!1);else{let rt=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=L.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,ht)}}else if(V.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),zt(L.__webglDepthbuffer,V,!1);else{let rt=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(V,L,j){let K=i.get(V);L!==void 0&&Ot(K.__webglFramebuffer,V,V.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&ot(V)}function bt(V){let L=V.texture,j=i.get(V),K=i.get(L);V.addEventListener("dispose",P),E(V);let rt=V.textures,ht=V.isWebGLCubeRenderTarget===!0,ut=rt.length>1;if(ut||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=L.version,a.memory.textures++),ht){j.__webglFramebuffer=[];for(let J=0;J<6;J++)if(L.mipmaps.length>0){j.__webglFramebuffer[J]=[];for(let H=0;H<L.mipmaps.length;H++)j.__webglFramebuffer[J][H]=s.createFramebuffer()}else j.__webglFramebuffer[J]=s.createFramebuffer()}else{if(L.mipmaps.length>0){j.__webglFramebuffer=[];for(let J=0;J<L.mipmaps.length;J++)j.__webglFramebuffer[J]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(ut)for(let J=0,H=rt.length;J<H;J++){let Q=i.get(rt[J]);Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture(),a.memory.textures++)}if(V.samples>0&&pt(V)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let J=0;J<rt.length;J++){let H=rt[J];j.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[J]);let Q=r.convert(H.format,H.colorSpace),at=r.convert(H.type),W=b(H.internalFormat,Q,at,H.normalized,H.colorSpace,V.isXRRenderTarget===!0),it=wt(V);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,W,V.width,V.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,j.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),V.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),zt(j.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),ct(s.TEXTURE_CUBE_MAP,L);for(let J=0;J<6;J++)if(L.mipmaps.length>0)for(let H=0;H<L.mipmaps.length;H++)Ot(j.__webglFramebuffer[J][H],V,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,H);else Ot(j.__webglFramebuffer[J],V,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(L)?_(s.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,H=rt.length;J<H;J++){let Q=rt[J],at=i.get(Q),W=s.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(W=V.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(W,at.__webglTexture),ct(W,Q),Ot(j.__webglFramebuffer,V,Q,s.COLOR_ATTACHMENT0+J,W,0),M(Q)&&_(W)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(J=V.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,K.__webglTexture),ct(J,L),L.mipmaps.length>0)for(let H=0;H<L.mipmaps.length;H++)Ot(j.__webglFramebuffer[H],V,L,s.COLOR_ATTACHMENT0,J,H);else Ot(j.__webglFramebuffer,V,L,s.COLOR_ATTACHMENT0,J,0);M(L)?_(J):L.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}V.depthBuffer&&ot(V)}function G(V){let L=V.textures;for(let j=0,K=L.length;j<K;j++){let rt=L[j];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let ht=w(V),ut=i.get(rt).__webglTexture;e.bindTexture(ht,ut),_(ht),e.unbindTexture()}}}let Ct=[];function Mt(V){if(V.samples>0){if(pt(V)===!1){let L=V.textures,j=V.width,K=V.height,rt=s.COLOR_BUFFER_BIT,ht=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(V),J=L.length>1;if(J)for(let Q=0;Q<L.length;Q++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Q=0;Q<L.length;Q++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[Q]);let at=i.get(L[Q]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,j,K,0,0,j,K,rt,s.NEAREST),l===!0&&(Ct.length=0,Ct.push(s.COLOR_ATTACHMENT0+Q),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&Ct.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let Q=0;Q<L.length;Q++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,ut.__webglColorRenderbuffer[Q]);let at=i.get(L[Q]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,at,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&l){let L=V.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function wt(V){return Math.min(n.maxSamples,V.samples)}function pt(V){let L=i.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ft(V){let L=a.render.frame;h.get(V)!==L&&(h.set(V,L),V.update())}function Pt(V,L){let j=V.colorSpace,K=V.format,rt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||j!==Ia&&j!==Li&&(ve.getTransfer(j)===Se?(K!==ii||rt!==Xe)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",j)),L}function Lt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=q,this.getTextureUnits=B,this.setTextureUnits=X,this.setTexture2D=Z,this.setTexture2DArray=nt,this.setTexture3D=Y,this.setTextureCube=st,this.rebindTextures=At,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=pt,this.dispose=I}function BM(s,t){function e(i,n=Li){let r,a=ve.getTransfer(n);if(i===Xe)return s.UNSIGNED_BYTE;if(i===vc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===yc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sd)return s.BYTE;if(i===Ed)return s.SHORT;if(i===$r)return s.UNSIGNED_SHORT;if(i===xc)return s.INT;if(i===dn)return s.UNSIGNED_INT;if(i===Ii)return s.FLOAT;if(i===Gi)return s.HALF_FLOAT;if(i===Rd)return s.ALPHA;if(i===Cd)return s.RGB;if(i===ii)return s.RGBA;if(i===wn)return s.DEPTH_COMPONENT;if(i===Cn)return s.DEPTH_STENCIL;if(i===ps)return s.RED;if(i===_c)return s.RED_INTEGER;if(i===ms)return s.RG;if(i===bc)return s.RG_INTEGER;if(i===Mc)return s.RGBA_INTEGER;if(i===go||i===xo||i===vo||i===yo)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Sc||i===Ec||i===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===_o||i===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Rc)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pc)return r.COMPRESSED_R11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_o)return r.COMPRESSED_RG11_EAC;if(i===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dc||i===kc||i===Nc||i===Fc||i===Uc||i===zc||i===Oc||i===Bc||i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$c||i===Yc||i===Zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$c)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kc||i===Jc||i===bo||i===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var HM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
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

}`,Zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ne({vertexShader:HM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kd=class extends Sn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,f=null,x=typeof XRWebGLBinding<"u",p=new Zd,g={},y=e.getContextAttributes(),M=null,_=null,w=[],b=[],v=new Bt,S=null,E=null,T=new Ei;T.viewport=new se;let R=new Ei;R.viewport=new se;let P=[T,R],C=new fc,k=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Z=w[U];return Z===void 0&&(Z=new Nr,w[U]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(U){let Z=w[U];return Z===void 0&&(Z=new Nr,w[U]=Z),Z.getGripSpace()},this.getHand=function(U){let Z=w[U];return Z===void 0&&(Z=new Nr,w[U]=Z),Z.getHandSpace()};function N(U){let Z=b.indexOf(U.inputSource);if(Z===-1)return;let nt=w[Z];nt!==void 0&&(nt.update(U.inputSource,U.frame,c||a),nt.dispatchEvent({type:U.type,data:U.inputSource}))}function A(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",A),n.removeEventListener("inputsourceschange",D);for(let U=0;U<w.length;U++){let Z=b[U];Z!==null&&(b[U]=null,w[U].disconnect(Z))}k=null,I=null,p.reset();for(let U in g)delete g[U];if(t.setRenderTarget(M),m=null,d=null,u=null,n=null,_=null,O.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),E!==null){let U=E.camera;U.fov=E.fov,U.zoom=E.zoom,U.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(U){if(n=U,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",A),n.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Y=null,st=null;y.depth&&(st=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=y.stencil?Cn:wn,Y=y.stencil?$s:dn);let xt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(xt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ti(d.textureWidth,d.textureHeight,{format:ii,type:Xe,depthTexture:new Wn(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,nt),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Ti(m.framebufferWidth,m.framebufferHeight,{format:ii,type:Xe,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),O.setContext(n),O.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(U){for(let Z=0;Z<U.removed.length;Z++){let nt=U.removed[Z],Y=b.indexOf(nt);Y>=0&&(b[Y]=null,w[Y].disconnect(nt))}for(let Z=0;Z<U.added.length;Z++){let nt=U.added[Z],Y=b.indexOf(nt);if(Y===-1){for(let xt=0;xt<w.length;xt++)if(xt>=b.length){b.push(nt),Y=xt;break}else if(b[xt]===null){b[xt]=nt,Y=xt;break}if(Y===-1)break}let st=w[Y];st&&st.connect(nt)}}function F(U,Z){Z===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Z.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(n===null)return;let Z=U.near,nt=U.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(nt=p.depthFar)),C.near=R.near=T.near=Z,C.far=R.far=T.far=nt,(k!==C.near||I!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,I=C.far),C.layers.mask=U.layers.mask|6,T.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;let Y=U.parent,st=C.cameras;F(C,Y);for(let xt=0;xt<st.length;xt++)F(st[xt],Y);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&U.isPerspectiveCamera&&(E={camera:U,fov:U.fov,zoom:U.zoom}),q(U,C,Y)};function q(U,Z,nt){nt===null?U.matrix.copy(Z.matrixWorld):(U.matrix.copy(nt.matrixWorld),U.matrix.invert(),U.matrix.multiply(Z.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Z.projectionMatrix),U.projectionMatrixInverse.copy(Z.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ol*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=U)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(U){return g[U]};let B=null;function X(U,Z){if(h=Z.getViewerPose(c||a),f=Z,h!==null){let nt=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let Y=!1;nt.length!==C.cameras.length&&(C.cameras.length=0,Y=!0);for(let lt=0;lt<nt.length;lt++){let ct=nt[lt],_t=null;if(m!==null)_t=m.getViewport(ct);else{let Ut=u.getViewSubImage(d,ct);_t=Ut.viewport,lt===0&&(t.setRenderTargetTextures(_,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(_))}let yt=P[lt];yt===void 0&&(yt=new Ei,yt.layers.enable(lt),yt.viewport=new se,P[lt]=yt),yt.matrix.fromArray(ct.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(ct.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(_t.x,_t.y,_t.width,_t.height),lt===0&&(C.matrix.copy(yt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Y===!0&&C.cameras.push(yt)}let st=n.enabledFeatures;if(st&&st.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let lt=u.getDepthInformation(nt[0]);lt&&lt.isValid&&lt.texture&&p.init(lt,n.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let lt=0;lt<nt.length;lt++){let ct=nt[lt].camera;if(ct){let _t=g[ct];_t||(_t=new Wa,g[ct]=_t);let yt=u.getCameraImage(ct);_t.sourceTexture=yt}}}}for(let nt=0;nt<w.length;nt++){let Y=b[nt],st=w[nt];Y!==null&&st!==void 0&&st.update(Y,Z,c||a)}B&&B(U,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),f=null}let O=new Rm;O.setAnimationLoop(X),this.setAnimationLoop=function(U){B=U},this.dispose=function(){}}},GM=new Kt,zm=new ce;zm.set(-1,0,0,0,1,0,0,0,1);function WM(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Fd(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&m(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),f(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ui&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ui&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ui&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function XM(s,t,e,i){let n={},r={};function a(y,M){let _=M.program;i.uniformBlockBinding(y,_,n[y.id])}function o(y,M){let _=n[y.id];_===void 0&&(f(y),_=l(y),n[y.id]=_,y.addEventListener("dispose",p));let w=M.program;i.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=s.createBuffer(),_=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=n[y.id],_=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,v=_.length;b<v;b++){let S=_[b];if(Array.isArray(S))for(let E=0,T=S.length;E<T;E++)h(S[E],b,E,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,_,w){if(d(y,M,_,w)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let E=0;E<v.length;E++){let T=v[E],R=x(T,!0);u(T,y.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function d(y,M,_,w){let b=y.value,v=M+"_"+_;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let S=w[v],E=!1;for(let T=0;T<b.length;T++)m(b[T],S,T)===!0&&(E=!0);return E}return m(b,w,v)}function m(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let w=M[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function f(y){let M=y.uniforms,_=0,w=16;for(let v=0,S=M.length;v<S;v++){let E=Array.isArray(M[v])?M[v]:[M[v]];for(let T=0,R=E.length;T<R;T++){let P=E[T],C=Array.isArray(P.value)?P.value:[P.value],k=Array.isArray(M[v])||Array.isArray(P.value),I=_;for(let A=0,D=C.length;A<D;A++){let F=C[A],q=x(F,k),B=_%w,X=B%q.boundary,O=B+X;_+=X,O!==0&&w-O<q.storage&&(_+=w-O),A===0&&(I=_),_+=q.storage}let N=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new N((_-I)/Float32Array.BYTES_PER_ELEMENT),P.__offset=I}}let b=_%w;return b>0&&(_+=w-b),y.__size=_,y.__cache={},this}function x(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let M=y.target;M.removeEventListener("dispose",p),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:g}}var qM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function $M(){return Pn===null&&(Pn=new vi(qM,16,16,ms,Gi),Pn.name="DFG_LUT",Pn.minFilter=ke,Pn.magFilter=ke,Pn.wrapS=xi,Pn.wrapT=xi,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var ah=class{constructor(t={}){let{canvas:e=$p(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Xe}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=m,p=new Set([Mc,bc,_c]),g=new Set([Xe,dn,$r,$s,vc,yc]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,P=null,C=null,k=null,I=null;this._outputColorSpace=Si;let N=0,A=0,D=null,F=-1,q=null,B=new se,X=new se,O=null,U=new Yt(0),Z=0,nt=e.width,Y=e.height,st=1,xt=null,Et=null,lt=new se(0,0,nt,Y),ct=new se(0,0,nt,Y),_t=!1,yt=new Ji,Ut=new Xl,kt=!1,It=!1,Ot=new Kt,zt=new $,Nt=new se,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function bt(){return D===null?st:1}let G=i;function Ct(z,tt){return e.getContext(z,tt)}let Mt,wt,pt,Ft,Pt,Lt,V,L,j,K,rt,ht,ut,J,H,Q,at,W,it,mt,St,Rt,Dt;try{let z={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),G===null){let tt="webgl2";if(G=Ct(tt,z),G===null)throw Ct(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(z){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),oe("WebGLRenderer: "+z.message),z}function Wt(){Mt=new sb(G),Mt.init(),St=new BM(G,Mt),wt=new $_(G,Mt,t,St),pt=new zM(G,Mt),wt.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),C=G.createFramebuffer(),k=G.createFramebuffer(),I=G.createFramebuffer(),Ft=new ob(G),Pt=new SM,Lt=new OM(G,Mt,pt,Pt,wt,St,Ft),V=new nb(T),L=new av(G),Rt=new X_(G,L),j=new rb(G,L,Ft,Rt),K=new cb(G,j,L,Rt,Ft),W=new lb(G,wt,Lt),H=new Y_(Pt),rt=new wM(T,V,Mt,wt,Rt,H),ht=new WM(T,Pt),ut=new TM,J=new LM(Mt),at=new W_(T,V,pt,K,f,l),Q=new UM(T,K,wt),Dt=new XM(G,Ft,wt,pt),it=new q_(G,Mt,Ft),mt=new ab(G,Mt,Ft),Ft.programs=rt.programs,T.capabilities=wt,T.extensions=Mt,T.properties=Pt,T.renderLists=ut,T.shadowMap=Q,T.state=pt,T.info=Ft}x!==Xe&&(E=new ub(x,e.width,e.height,o,n,r));let Tt=new Kd(T,G);this.xr=Tt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let z=Mt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Mt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(z){z===void 0||z===st||(st=z,this.setSize(nt,Y,!1))},this.getSize=function(z){return z.set(nt,Y)},this.setSize=function(z,tt,vt=!0){if(Tt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=z,Y=tt,e.width=Math.floor(z*st),e.height=Math.floor(tt*st),vt===!0&&(e.style.width=z+"px",e.style.height=tt+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,z,tt)},this.getDrawingBufferSize=function(z){return z.set(nt*st,Y*st).floor()},this.setDrawingBufferSize=function(z,tt,vt){nt=z,Y=tt,st=vt,e.width=Math.floor(z*vt),e.height=Math.floor(tt*vt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,z,tt)},this.setEffects=function(z){if(x===Xe){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let tt=0;tt<z.length;tt++)if(z[tt].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(B)},this.getViewport=function(z){return z.copy(lt)},this.setViewport=function(z,tt,vt,ft){z.isVector4?lt.set(z.x,z.y,z.z,z.w):lt.set(z,tt,vt,ft),pt.viewport(B.copy(lt).multiplyScalar(bt()).round())},this.getScissor=function(z){return z.copy(ct)},this.setScissor=function(z,tt,vt,ft){z.isVector4?ct.set(z.x,z.y,z.z,z.w):ct.set(z,tt,vt,ft),pt.scissor(X.copy(ct).multiplyScalar(bt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(z){pt.setScissorTest(_t=z)},this.setOpaqueSort=function(z){xt=z},this.setTransparentSort=function(z){Et=z},this.getClearColor=function(z){return z.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(z=!0,tt=!0,vt=!0){let ft=0;if(z){let gt=!1;if(D!==null){let Vt=D.texture.format;gt=p.has(Vt)}if(gt){let Vt=D.texture.type,jt=g.has(Vt),Gt=at.getClearColor(),$t=at.getClearAlpha(),re=Gt.r,le=Gt.g,xe=Gt.b;jt?(y[0]=re,y[1]=le,y[2]=xe,y[3]=$t,G.clearBufferuiv(G.COLOR,0,y)):(M[0]=re,M[1]=le,M[2]=xe,M[3]=$t,G.clearBufferiv(G.COLOR,0,M))}else ft|=G.COLOR_BUFFER_BIT}tt&&(ft|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(ft|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&G.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),P=z},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),E!==null&&E.dispose(),at.dispose(),ut.dispose(),J.dispose(),Lt.dispose(),Pt.dispose(),V.dispose(),K.dispose(),j.dispose(),Rt.dispose(),Dt.dispose(),rt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",g0),Tt.removeEventListener("sessionend",x0),Is.stop()};function ee(z){z.preventDefault(),ka("WebGLRenderer: Context Lost."),R=!0}function qt(){ka("WebGLRenderer: Context Restored."),R=!1;let z=Ft.autoReset,tt=Q.enabled,vt=Q.autoUpdate,ft=Q.needsUpdate,gt=Q.type;Wt(),Ft.autoReset=z,Q.enabled=tt,Q.autoUpdate=vt,Q.needsUpdate=ft,Q.type=gt}function Ht(z){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function ue(z){let tt=z.target;tt.removeEventListener("dispose",ue),Ye(tt)}function Ye(z){sn(z),Pt.remove(z)}function sn(z){let tt=Pt.get(z).programs;tt!==void 0&&(tt.forEach(function(vt){rt.releaseProgram(vt)}),(z.isShaderMaterial||z.isNodeMaterial)&&rt.releaseShaderCache(z))}this.renderBufferDirect=function(z,tt,vt,ft,gt,Vt){tt===null&&(tt=ot);let jt=gt.isMesh&&gt.matrixWorld.determinantAffine()<0,Gt=qx(z,tt,vt,ft,gt);pt.setMaterial(ft,jt);let $t=vt.index,re=1;if(ft.wireframe===!0){if($t=j.getWireframeAttribute(vt),$t===void 0)return;re=2}let le=vt.drawRange,xe=vt.attributes.position,te=le.start*re,me=(le.start+le.count)*re;Vt!==null&&(te=Math.max(te,Vt.start*re),me=Math.min(me,(Vt.start+Vt.count)*re)),$t!==null?(te=Math.max(te,0),me=Math.min(me,$t.count)):xe!=null&&(te=Math.max(te,0),me=Math.min(me,xe.count));let Ge=me-te;if(Ge<0||Ge===1/0)return;Rt.setup(gt,ft,Gt,vt,$t);let Re,Ae=it;if($t!==null&&(Re=L.get($t),Ae=mt,Ae.setIndex(Re)),gt.isMesh)ft.wireframe===!0?(pt.setLineWidth(ft.wireframeLinewidth*bt()),Ae.setMode(G.LINES)):Ae.setMode(G.TRIANGLES);else if(gt.isLine){let fi=ft.linewidth;fi===void 0&&(fi=1),pt.setLineWidth(fi*bt()),gt.isLineSegments?Ae.setMode(G.LINES):gt.isLineLoop?Ae.setMode(G.LINE_LOOP):Ae.setMode(G.LINE_STRIP)}else gt.isPoints?Ae.setMode(G.POINTS):gt.isSprite&&Ae.setMode(G.TRIANGLES);if(gt.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount);else{let fi=gt._multiDrawStarts,Qt=gt._multiDrawCounts,Mi=gt._multiDrawCount,we=$t?L.get($t).bytesPerElement:1,Ls=Pt.get(ft).currentProgram.getUniforms();for(let pi=0;pi<Mi;pi++)Ls.setValue(G,"_gl_DrawID",pi),Ae.render(fi[pi]/we,Qt[pi])}else if(gt.isInstancedMesh)Ae.renderInstances(te,Ge,gt.count);else if(vt.isInstancedBufferGeometry){let fi=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Qt=Math.min(vt.instanceCount,fi);Ae.renderInstances(te,Ge,Qt)}else Ae.render(te,Ge)};function m0(z,tt,vt,ft){P!==null&&z.isNodeMaterial&&P.setObject(ft,z),kt===!0&&H.setState(z,vt,!1),z.transparent===!0&&z.side===ye&&z.forceSinglePass===!1?(z.side=ui,z.needsUpdate=!0,xa(z,tt,ft),z.side=ds,z.needsUpdate=!0,xa(z,tt,ft),z.side=ye):xa(z,tt,ft)}this.compile=function(z,tt,vt=null){vt===null&&(vt=z),P!==null&&P.renderStart(z,tt,vt),b=J.get(vt),b.init(tt),S.push(b),vt.traverseVisible(function(gt){gt.isLight&&gt.layers.test(tt.layers)&&(b.pushLight(gt),gt.castShadow&&b.pushShadow(gt))}),z!==vt&&z.traverseVisible(function(gt){gt.isLight&&gt.layers.test(tt.layers)&&(b.pushLight(gt),gt.castShadow&&b.pushShadow(gt))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),It=this.localClippingEnabled,kt=H.init(this.clippingPlanes,It),kt===!0&&H.setGlobalState(this.clippingPlanes,tt),P!==null&&Q.render(b.state.shadowsArray,vt,tt);let ft=new Set;return z.traverse(function(gt){if(!(gt.isMesh||gt.isPoints||gt.isLine||gt.isSprite))return;let Vt=gt.material;if(Vt)if(Array.isArray(Vt))for(let jt=0;jt<Vt.length;jt++){let Gt=Vt[jt];m0(Gt,vt,tt,gt),ft.add(Gt)}else m0(Vt,vt,tt,gt),ft.add(Vt)}),b=S.pop(),P!==null&&P.renderEnd(),ft},this.compileAsync=function(z,tt,vt=null){let ft=this.compile(z,tt,vt);return new Promise(gt=>{function Vt(){if(ft.forEach(function(jt){let $t=Pt.get(jt).currentProgram;($t===void 0||$t.isReady())&&ft.delete(jt)}),ft.size===0){gt(z);return}setTimeout(Vt,10)}Mt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let bu=null;function Wx(z){bu&&bu(z)}function g0(){Is.stop()}function x0(){Is.start()}let Is=new Rm;Is.setAnimationLoop(Wx),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(z){bu=z,Tt.setAnimationLoop(z),z===null?Is.stop():Is.start()},Tt.addEventListener("sessionstart",g0),Tt.addEventListener("sessionend",x0),this.render=function(z,tt){if(tt!==void 0&&tt.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(z,tt);let vt=Tt.enabled===!0&&Tt.isPresenting===!0,ft=E!==null&&(D===null||vt)&&E.begin(T,D);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(tt),tt=Tt.getCamera()),z.isScene===!0&&z.onBeforeRender(T,z,tt,D),b=J.get(z,S.length),b.init(tt),b.state.textureUnits=Lt.getTextureUnits(),S.push(b),Ot.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?Ut.setFromArrayCamera(tt):yt.setFromProjectionMatrix(Ot,Zi,tt.reversedDepth),It=this.localClippingEnabled,kt=H.init(this.clippingPlanes,It),w=ut.get(z,v.length),w.init(),v.push(w),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let jt=T.xr.getDepthSensingMesh();jt!==null&&Mu(jt,tt,-1/0,T.sortObjects)}Mu(z,tt,0,T.sortObjects),w.finish(),P!==null&&P.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(xt,Et),At=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,At&&at.addToRenderList(w,z),this.info.autoReset===!0&&this.info.reset(),kt===!0&&H.beginShadows();let gt=b.state.shadowsArray;if(Q.render(gt,z,tt),kt===!0&&H.endShadows(),(ft&&E.hasRenderPass())===!1){let jt=w.opaque,Gt=w.transmissive;if(b.setupLights(),tt.isArrayCamera){let $t=tt.cameras;if(Gt.length>0)for(let re=0,le=$t.length;re<le;re++){let xe=$t[re];y0(jt,Gt,z,xe)}At&&at.render(z);for(let re=0,le=$t.length;re<le;re++){let xe=$t[re];v0(w,z,xe,xe.viewport)}}else Gt.length>0&&y0(jt,Gt,z,tt),At&&at.render(z),v0(w,z,tt)}D!==null&&A===0&&(Lt.updateMultisampleRenderTarget(D),Lt.updateRenderTargetMipmap(D)),ft&&E.end(T),z.isScene===!0&&z.onAfterRender(T,z,tt),Rt.resetDefaultState(),F=-1,q=null,S.pop(),S.length>0?(b=S[S.length-1],Lt.setTextureUnits(b.state.textureUnits),kt===!0&&H.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,P!==null&&P.renderEnd()};function Mu(z,tt,vt,ft){if(z.visible===!1)return;if(z.layers.test(tt.layers)){if(z.isGroup)vt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(tt);else if(z.isLight)b.pushLight(z),z.castShadow&&b.pushShadow(z);else if(z.isSprite){let jt=tt.isArrayCamera?Ut:yt;if(!z.frustumCulled||z.intersectsFrustum(jt)){ft&&Nt.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Ot);let Gt=K.update(z),$t=z.material;$t.visible&&w.push(z,Gt,$t,vt,Nt.z,null,tt)}}else if(z.isMesh||z.isLine||z.isPoints){let jt=tt.isArrayCamera?Ut:yt;if(!z.frustumCulled||z.intersectsFrustum(jt)){let Gt=K.update(z),$t=z.material;if(ft&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Nt.copy(z.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Nt.copy(Gt.boundingSphere.center)),Nt.applyMatrix4(z.matrixWorld).applyMatrix4(Ot)),Array.isArray($t)){let re=Gt.groups;for(let le=0,xe=re.length;le<xe;le++){let te=re[le],me=$t[te.materialIndex];me&&me.visible&&w.push(z,Gt,me,vt,Nt.z,te,tt)}}else $t.visible&&w.push(z,Gt,$t,vt,Nt.z,null,tt)}}}let Vt=z.children;for(let jt=0,Gt=Vt.length;jt<Gt;jt++)Mu(Vt[jt],tt,vt,ft)}function v0(z,tt,vt,ft){let{opaque:gt,transmissive:Vt,transparent:jt}=z;b.setupLightsView(vt),kt===!0&&H.setGlobalState(T.clippingPlanes,vt),ft&&pt.viewport(B.copy(ft)),gt.length>0&&Ko(gt,tt,vt),Vt.length>0&&Ko(Vt,tt,vt),jt.length>0&&Ko(jt,tt,vt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function y0(z,tt,vt,ft){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ft.id]===void 0){let te=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ft.id]=new Ti(1,1,{generateMipmaps:!0,type:te?Gi:Xe,minFilter:Pi,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Vt=b.state.transmissionRenderTarget[ft.id],jt=ft.viewport||B;Vt.setSize(jt.z*T.transmissionResolutionScale,jt.w*T.transmissionResolutionScale);let Gt=T.getRenderTarget(),$t=T.getActiveCubeFace(),re=T.getActiveMipmapLevel();T.setRenderTarget(Vt),T.getClearColor(U),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),At&&at.render(vt);let le=T.toneMapping;T.toneMapping=Rn;let xe=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),b.setupLightsView(ft),kt===!0&&H.setGlobalState(T.clippingPlanes,ft),Ko(z,vt,ft),Lt.updateMultisampleRenderTarget(Vt),Lt.updateRenderTargetMipmap(Vt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let me=0,Ge=tt.length;me<Ge;me++){let Re=tt[me],{object:Ae,geometry:fi,material:Qt,group:Mi}=Re;if(Qt.side===ye&&Ae.layers.test(ft.layers)){let we=Qt.side;Qt.side=ui,Qt.needsUpdate=!0,_0(Ae,vt,ft,fi,Qt,Mi),Qt.side=we,Qt.needsUpdate=!0,te=!0}}te===!0&&(Lt.updateMultisampleRenderTarget(Vt),Lt.updateRenderTargetMipmap(Vt))}T.setRenderTarget(Gt,$t,re),T.setClearColor(U,Z),xe!==void 0&&(ft.viewport=xe),T.toneMapping=le}function Ko(z,tt,vt){let ft=tt.isScene===!0?tt.overrideMaterial:null;for(let gt=0,Vt=z.length;gt<Vt;gt++){let jt=z[gt],{object:Gt,geometry:$t,group:re}=jt,le=jt.material;le.allowOverride===!0&&ft!==null&&(le=ft),Gt.layers.test(vt.layers)&&_0(Gt,tt,vt,$t,le,re)}}function _0(z,tt,vt,ft,gt,Vt){P!==null&&gt.isNodeMaterial&&P.setObject(z,gt),z.onBeforeRender(T,tt,vt,ft,gt,Vt),z.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),gt.onBeforeRender(T,tt,vt,ft,z,Vt),gt.transparent===!0&&gt.side===ye&&gt.forceSinglePass===!1?(gt.side=ui,gt.needsUpdate=!0,T.renderBufferDirect(vt,tt,ft,gt,z,Vt),gt.side=ds,gt.needsUpdate=!0,T.renderBufferDirect(vt,tt,ft,gt,z,Vt),gt.side=ye):T.renderBufferDirect(vt,tt,ft,gt,z,Vt),z.onAfterRender(T,tt,vt,ft,gt,Vt)}function b0(z){let tt=0;for(let vt of z)vt.texture!==null&&tt++;return tt}function xa(z,tt,vt){tt.isScene!==!0&&(tt=ot);let ft=Pt.get(z),gt=b.state.lights,Vt=b.state.shadowsArray,jt=gt.state.version,Gt=rt.getParameters(z,gt.state,Vt,tt,vt,b.state.lightProbeGridArray),$t=rt.getProgramCacheKey(Gt),re=ft.programs;ft.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?tt.environment:null,ft.fog=tt.fog;let le=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;ft.envMap=V.get(z.envMap||ft.environment,le),ft.envMapRotation=ft.environment!==null&&z.envMap===null?tt.environmentRotation:z.envMapRotation,re===void 0&&(z.addEventListener("dispose",ue),re=new Map,ft.programs=re,ft.programVariants=new Map);let xe=re.get($t);if(xe!==void 0){if(ft.currentProgram===xe&&ft.lightsStateVersion===jt)return w0(z,Gt),xe}else Gt.uniforms=rt.getUniforms(z),P!==null&&z.isNodeMaterial&&P.build(z,vt,Gt),z.onBeforeCompile(Gt,T),xe=rt.acquireProgram(Gt,$t),re.set($t,xe),ft.uniforms=Gt.uniforms;let te=ft.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(te.clippingPlanes=H.uniform),w0(z,Gt),ft.needsLights=Yx(z),ft.lightsStateVersion=jt,ft.needsLights&&(te.ambientLightColor.value=gt.state.ambient,te.sunLights.value=gt.state.sun,te.sunLightShadows.value=gt.state.sunShadow,te.directionalLights.value=gt.state.directional,te.directionalLightShadows.value=gt.state.directionalShadow,te.spotLights.value=gt.state.spot,te.spotLightShadows.value=gt.state.spotShadow,te.rectAreaLights.value=gt.state.rectArea,te.ltc_1.value=gt.state.rectAreaLTC1,te.ltc_2.value=gt.state.rectAreaLTC2,te.pointLights.value=gt.state.point,te.pointLightShadows.value=gt.state.pointShadow,te.hemisphereLights.value=gt.state.hemi,te.sunShadowMatrix.value=gt.state.sunShadowMatrix,te.sunShadowCascade.value=gt.state.sunShadowCascade,te.directionalShadowMatrix.value=gt.state.directionalShadowMatrix,te.spotLightMatrix.value=gt.state.spotLightMatrix,te.spotLightMap.value=gt.state.spotLightMap,te.pointShadowMatrix.value=gt.state.pointShadowMatrix),ft.numLightProbeGrids=b0(b.state.lightProbeGridArray),ft.currentProgram=xe,ft.uniformsList=null,xe}function Xx(z,tt,vt,ft,gt){let Vt=Pt.get(z),jt=Vt.currentProgram.id+","+ft+","+gt,Gt=Vt.programVariants.get(jt);return Gt===void 0?(Gt=xa(z,tt,vt),Vt.programVariants.set(jt,Gt)):(Vt.currentProgram=Gt,Vt.uniformsList=null,Vt.outputColorSpace=ft,Vt.toneMapping=gt),Gt}function M0(z){if(z.uniformsList===null){let tt=z.currentProgram.getUniforms();z.uniformsList=Zr.seqWithValue(tt.seq,z.uniforms)}return z.uniformsList}function w0(z,tt){let vt=Pt.get(z);vt.outputColorSpace=tt.outputColorSpace,vt.batching=tt.batching,vt.batchingColor=tt.batchingColor,vt.instancing=tt.instancing,vt.instancingColor=tt.instancingColor,vt.instancingMorph=tt.instancingMorph,vt.skinning=tt.skinning,vt.morphTargets=tt.morphTargets,vt.morphNormals=tt.morphNormals,vt.morphColors=tt.morphColors,vt.morphTargetsCount=tt.morphTargetsCount,vt.numClippingPlanes=tt.numClippingPlanes,vt.numIntersection=tt.numClipIntersection,vt.vertexAlphas=tt.vertexAlphas,vt.vertexTangents=tt.vertexTangents,vt.toneMapping=tt.toneMapping}function qx(z,tt,vt,ft,gt){tt.isScene!==!0&&(tt=ot),Lt.resetTextureUnits();let Vt=tt.fog,jt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?tt.environment:null,Gt=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ve.workingColorSpace,$t=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,re=V.get(ft.envMap||jt,$t),le=ft.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,xe=!!vt.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),te=!!vt.morphAttributes.position,me=!!vt.morphAttributes.normal,Ge=!!vt.morphAttributes.color,Re=Rn;ft.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Re=T.toneMapping);let Ae=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,fi=Ae!==void 0?Ae.length:0,Qt=Pt.get(ft),Mi=b.state.lights;if(kt===!0&&(It===!0||z!==q)){let Le=z===q&&ft.id===F;H.setState(ft,z,Le)}let we=!1,Ls=!1;ft.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==Mi.state.version||gt.isBatchedMesh&&Qt.batching===!1||!gt.isBatchedMesh&&Qt.batching===!0||gt.isBatchedMesh&&Qt.batchingColor===!0&&gt._colorsTexture===null||gt.isBatchedMesh&&Qt.batchingColor===!1&&gt._colorsTexture!==null||gt.isInstancedMesh&&Qt.instancing===!1||!gt.isInstancedMesh&&Qt.instancing===!0||gt.isSkinnedMesh&&Qt.skinning===!1||!gt.isSkinnedMesh&&Qt.skinning===!0||gt.isInstancedMesh&&Qt.instancingColor===!0&&gt.instanceColor===null||gt.isInstancedMesh&&Qt.instancingColor===!1&&gt.instanceColor!==null||gt.isInstancedMesh&&Qt.instancingMorph===!0&&gt.morphTexture===null||gt.isInstancedMesh&&Qt.instancingMorph===!1&&gt.morphTexture!==null||Qt.envMap!==re||ft.fog===!0&&Qt.fog!==Vt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==H.numPlanes||Qt.numIntersection!==H.numIntersection)||Qt.vertexAlphas!==le||Qt.vertexTangents!==xe||Qt.morphTargets!==te||Qt.morphNormals!==me||Qt.morphColors!==Ge||Qt.morphTargetsCount!==fi||Qt.numLightProbeGrids!==b0(b.state.lightProbeGridArray)?we=!0:(Qt.outputColorSpace!==Gt||Qt.toneMapping!==Re)&&(Ls=!0):(we=!0,Qt.__version=ft.version);let pi=Qt.currentProgram;(we===!0||Ls===!0)&&(pi=Ls===!0?Xx(ft,tt,gt,Gt,Re):xa(ft,tt,gt),P&&ft.isNodeMaterial&&P.onUpdateProgram(ft,pi,Qt));let Jo=!1,es=!1,Ds=!1,Me=pi.getUniforms(),ai=Qt.uniforms;if(pt.useProgram(pi.program)&&(Jo=!0,es=!0,Ds=!0),ft.id!==F&&(F=ft.id,es=!0),Jo||q!==z){pt.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Me.setValue(G,"projectionMatrix",z.projectionMatrix),Me.setValue(G,"viewMatrix",z.matrixWorldInverse);let ei=Me.map.cameraPosition;ei!==void 0&&ei.setValue(G,zt.setFromMatrixPosition(z.matrixWorld)),wt.logarithmicDepthBuffer&&Me.setValue(G,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Me.setValue(G,"isOrthographic",z.isOrthographicCamera===!0),q!==z&&(q=z,es=!0,Ds=!0)}if(Qt.needsLights&&(Mi.state.sunShadowMap.length>0&&Me.setValue(G,"sunShadowMap",Mi.state.sunShadowMap,Lt),Mi.state.directionalShadowMap.length>0&&Me.setValue(G,"directionalShadowMap",Mi.state.directionalShadowMap,Lt),Mi.state.spotShadowMap.length>0&&Me.setValue(G,"spotShadowMap",Mi.state.spotShadowMap,Lt),Mi.state.pointShadowMap.length>0&&Me.setValue(G,"pointShadowMap",Mi.state.pointShadowMap,Lt)),gt.isSkinnedMesh){Me.setOptional(G,gt,"bindMatrix"),Me.setOptional(G,gt,"bindMatrixInverse");let Le=gt.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Me.setValue(G,"boneTexture",Le.boneTexture,Lt))}gt.isBatchedMesh&&(Me.setOptional(G,gt,"batchingTexture"),Me.setValue(G,"batchingTexture",gt._matricesTexture,Lt),Me.setOptional(G,gt,"batchingIdTexture"),Me.setValue(G,"batchingIdTexture",gt._indirectTexture,Lt),Me.setOptional(G,gt,"batchingColorTexture"),gt._colorsTexture!==null&&Me.setValue(G,"batchingColorTexture",gt._colorsTexture,Lt));let rn=vt.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&W.update(gt,vt,pi),(es||Qt.receiveShadow!==gt.receiveShadow)&&(Qt.receiveShadow=gt.receiveShadow,Me.setValue(G,"receiveShadow",gt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&tt.environment!==null&&(ai.envMapIntensity.value=tt.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=$M()),es){if(Me.setValue(G,"toneMappingExposure",T.toneMappingExposure),Qt.needsLights&&$x(ai,Ds),Vt&&ft.fog===!0&&ht.refreshFogUniforms(ai,Vt),ht.refreshMaterialUniforms(ai,ft,st,Y,b.state.transmissionRenderTarget[z.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Le=_,ei=0;for(let yn of b.state.lightProbeGridArray)yn.texture!==null&&(Le.textures[ei]=yn.texture,Le.min[ei]=yn.boundingBox.min,Le.max[ei]=yn.boundingBox.max,Le.resolution[ei]=yn.resolution,Le.intensity[ei]=yn.intensity,ei++);for(let yn in Le)Le[yn].length=ei;ai.probesSH.value=Le.textures,ai.probesMin.value=Le.min,ai.probesMax.value=Le.max,ai.probesResolution.value=Le.resolution,ai.probesIntensity.value=Le.intensity}Zr.upload(G,M0(Qt),ai,Lt)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Zr.upload(G,M0(Qt),ai,Lt),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Me.setValue(G,"center",gt.center),Me.setValue(G,"modelViewMatrix",gt.modelViewMatrix),Me.setValue(G,"normalMatrix",gt.normalMatrix),Me.setValue(G,"modelMatrix",gt.matrixWorld),ft.uniformsGroups!==void 0){let Le=ft.uniformsGroups;for(let ei=0,yn=Le.length;ei<yn;ei++){let E0=Le[ei];Dt.update(E0,pi),Dt.bind(E0,pi)}}return pi}function $x(z,tt){z.ambientLightColor.needsUpdate=tt,z.sunLights.needsUpdate=tt,z.sunLightShadows.needsUpdate=tt,z.directionalLights.needsUpdate=tt,z.directionalLightShadows.needsUpdate=tt,z.pointLights.needsUpdate=tt,z.pointLightShadows.needsUpdate=tt,z.spotLights.needsUpdate=tt,z.spotLightShadows.needsUpdate=tt,z.rectAreaLights.needsUpdate=tt,z.hemisphereLights.needsUpdate=tt}function Yx(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(z,tt,vt){let ft=Pt.get(z);ft.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),Pt.get(z.texture).__webglTexture=tt,Pt.get(z.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:vt,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,tt){let vt=Pt.get(z);vt.__webglFramebuffer=tt,vt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(z,tt=0,vt=0){D=z,N=tt,A=vt;let ft=null,gt=!1,Vt=!1;if(z){let Gt=Pt.get(z);if(Gt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(G.FRAMEBUFFER,Gt.__webglFramebuffer),B.copy(z.viewport),X.copy(z.scissor),O=z.scissorTest,pt.viewport(B),pt.scissor(X),pt.setScissorTest(O),F=-1;return}else if(Gt.__webglFramebuffer===void 0)Lt.setupRenderTarget(z);else if(Gt.__hasExternalTextures)Lt.rebindTextures(z,Pt.get(z.texture).__webglTexture,Pt.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let le=z.depthTexture;if(Gt.__boundDepthTexture!==le){if(le!==null&&Pt.has(le)&&(z.width!==le.image.width||z.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(z)}}let $t=z.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Vt=!0);let re=Pt.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(re[tt])?ft=re[tt][vt]:ft=re[tt],gt=!0):z.samples>0&&Lt.useMultisampledRTT(z)===!1?ft=Pt.get(z).__webglMultisampledFramebuffer:Array.isArray(re)?ft=re[vt]:ft=re,B.copy(z.viewport),X.copy(z.scissor),O=z.scissorTest}else B.copy(lt).multiplyScalar(st).round(),X.copy(ct).multiplyScalar(st).round(),O=_t;if(vt!==0&&(ft=C),pt.bindFramebuffer(G.FRAMEBUFFER,ft)&&pt.drawBuffers(z,ft),pt.viewport(B),pt.scissor(X),pt.setScissorTest(O),gt){let Gt=Pt.get(z.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Gt.__webglTexture,vt)}else if(Vt){let Gt=tt;for(let $t=0;$t<z.textures.length;$t++){let re=Pt.get(z.textures[$t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+$t,re.__webglTexture,vt,Gt)}}else if(z!==null&&vt!==0){let Gt=Pt.get(z.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Gt.__webglTexture,vt)}F=-1};function S0(z){let tt=Pt.get(z);return(tt.__readFormat!==z.format||tt.__readType!==z.type)&&(tt.__readFormat=z.format,tt.__readType=z.type,tt.__formatReadable=wt.textureFormatReadable(z.format),tt.__typeReadable=wt.textureTypeReadable(z.type)),tt}this.readRenderTargetPixels=function(z,tt,vt,ft,gt,Vt,jt,Gt=0){if(!(z&&z.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Pt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&jt!==void 0&&($t=$t[jt]),Array.isArray($t)&&($t=$t[0]),$t){let re=pt.getBoundFramebuffer(G.READ_FRAMEBUFFER);pt.bindFramebuffer(G.READ_FRAMEBUFFER,$t);try{let le=z.textures[Gt],xe=le.format,te=le.type;z.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Gt);let me=S0(le);if(me.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=z.width-ft&&vt>=0&&vt<=z.height-gt&&G.readPixels(tt,vt,ft,gt,St.convert(xe),St.convert(te),Vt)}finally{pt.bindFramebuffer(G.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(z,tt,vt,ft,gt,Vt,jt,Gt=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Pt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&jt!==void 0&&($t=$t[jt]),Array.isArray($t)&&($t=$t[0]),$t)if(tt>=0&&tt<=z.width-ft&&vt>=0&&vt<=z.height-gt){let re=pt.getBoundFramebuffer(G.READ_FRAMEBUFFER);pt.bindFramebuffer(G.READ_FRAMEBUFFER,$t);let le=z.textures[Gt],xe=le.format,te=le.type;z.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Gt);let me=S0(le);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ge),G.bufferData(G.PIXEL_PACK_BUFFER,Vt.byteLength,G.STREAM_READ),G.readPixels(tt,vt,ft,gt,St.convert(xe),St.convert(te),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(G.READ_FRAMEBUFFER,re);let Re=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zp(G,Re,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ge),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Vt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ge),G.deleteSync(Re),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,tt=null,vt=0){let ft=Math.pow(2,-vt),gt=Math.floor(z.image.width*ft),Vt=Math.floor(z.image.height*ft),jt=tt!==null?tt.x:0,Gt=tt!==null?tt.y:0;Lt.setTexture2D(z,0),pt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,vt,0,0,jt,Gt,gt,Vt),pt.unbindTexture()},this.copyTextureToTexture=function(z,tt,vt=null,ft=null,gt=0,Vt=0){let jt,Gt,$t,re,le,xe,te,me,Ge,Re=z.isCompressedTexture?z.mipmaps[Vt]:z.image;if(vt!==null)jt=vt.max.x-vt.min.x,Gt=vt.max.y-vt.min.y,$t=vt.isBox3?vt.max.z-vt.min.z:1,re=vt.min.x,le=vt.min.y,xe=vt.isBox3?vt.min.z:0;else{let Me=Math.pow(2,-gt);jt=Math.floor(z.width*Me),Gt=Math.floor(z.height*Me),z.isDataArrayTexture?$t=Re.depth:z.isData3DTexture?$t=Math.floor(Re.depth*Me):$t=1,re=0,le=0,xe=0}ft!==null?(te=ft.x,me=ft.y,Ge=ft.z):(te=0,me=0,Ge=0);let Ae=St.convert(tt.format),fi=St.convert(tt.type),Qt;tt.isData3DTexture?(Lt.setTexture3D(tt,0),Qt=G.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(Lt.setTexture2DArray(tt,0),Qt=G.TEXTURE_2D_ARRAY):(Lt.setTexture2D(tt,0),Qt=G.TEXTURE_2D),pt.activeTexture(G.TEXTURE0),pt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,tt.flipY),pt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),pt.pixelStorei(G.UNPACK_ALIGNMENT,tt.unpackAlignment);let Mi=pt.getParameter(G.UNPACK_ROW_LENGTH),we=pt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ls=pt.getParameter(G.UNPACK_SKIP_PIXELS),pi=pt.getParameter(G.UNPACK_SKIP_ROWS),Jo=pt.getParameter(G.UNPACK_SKIP_IMAGES);pt.pixelStorei(G.UNPACK_ROW_LENGTH,Re.width),pt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re.height),pt.pixelStorei(G.UNPACK_SKIP_PIXELS,re),pt.pixelStorei(G.UNPACK_SKIP_ROWS,le),pt.pixelStorei(G.UNPACK_SKIP_IMAGES,xe);let es=z.isDataArrayTexture||z.isData3DTexture,Ds=tt.isDataArrayTexture||tt.isData3DTexture;if(z.isDepthTexture){let Me=Pt.get(z),ai=Pt.get(tt),rn=Pt.get(Me.__renderTarget),Le=Pt.get(ai.__renderTarget);pt.bindFramebuffer(G.READ_FRAMEBUFFER,rn.__webglFramebuffer),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let ei=0;ei<$t;ei++)es&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.get(z).__webglTexture,gt,xe+ei),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.get(tt).__webglTexture,Vt,Ge+ei)),G.blitFramebuffer(re,le,re+jt,le+Gt,te,me,te+jt,me+Gt,G.DEPTH_BUFFER_BIT,G.NEAREST);pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(gt!==0||z.isRenderTargetTexture||Pt.has(z)){let Me=Pt.get(z),ai=Pt.get(tt);pt.bindFramebuffer(G.READ_FRAMEBUFFER,k),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,I);for(let rn=0;rn<$t;rn++)es?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Me.__webglTexture,gt,xe+rn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Me.__webglTexture,gt),Ds?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ai.__webglTexture,Vt,Ge+rn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ai.__webglTexture,Vt),gt!==0?G.blitFramebuffer(re,le,re+jt,le+Gt,te,me,te+jt,me+Gt,G.COLOR_BUFFER_BIT,G.NEAREST):Ds?G.copyTexSubImage3D(Qt,Vt,te,me,Ge+rn,re,le,jt,Gt):G.copyTexSubImage2D(Qt,Vt,te,me,re,le,jt,Gt);pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ds?z.isDataTexture||z.isData3DTexture?G.texSubImage3D(Qt,Vt,te,me,Ge,jt,Gt,$t,Ae,fi,Re.data):tt.isCompressedArrayTexture?G.compressedTexSubImage3D(Qt,Vt,te,me,Ge,Re.width,Re.height,$t,Ae,Re.data):G.texSubImage3D(Qt,Vt,te,me,Ge,jt,Gt,$t,Ae,fi,Re):z.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Vt,te,me,jt,Gt,Ae,fi,Re.data):z.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Vt,te,me,Re.width,Re.height,Ae,Re.data):G.texSubImage2D(G.TEXTURE_2D,Vt,te,me,jt,Gt,Ae,fi,Re);pt.pixelStorei(G.UNPACK_ROW_LENGTH,Mi),pt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,we),pt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ls),pt.pixelStorei(G.UNPACK_SKIP_ROWS,pi),pt.pixelStorei(G.UNPACK_SKIP_IMAGES,Jo),Vt===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&G.generateMipmap(Qt),pt.unbindTexture()},this.initRenderTarget=function(z){Pt.get(z).__webglFramebuffer===void 0&&Lt.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Lt.setTextureCube(z,0):z.isData3DTexture?Lt.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Lt.setTexture2DArray(z,0):Lt.setTexture2D(z,0),pt.unbindTexture()},this.resetState=function(){N=0,A=0,D=null,pt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Jd=[{id:"verdant",name:"Verdant 370",tag:"All-rounder",blurb:"Balanced row-crop power. Planted, precise, forgiving.",colors:{body:"#19c52a",dark:"#0d5a1c",accent:"#ffd21f",rim:"#ffd21f",cab:"#10161a"},drive:"wheels",articulated:!1,duals:!1,length:5.6,width:2.6,wheelbase:3.05,rearAxleToHitch:1.25,frontOverhang:1.3,maxSpeed:12.5,workSpeed:9,reverseSpeed:4.5,mass:12500,power:272,maxSteer:.62,steerRate:1.7,steerReturn:2.4,slide:.95,slideQuick:1},{id:"bluebell",name:"Bluebell 120",tag:"Nimble",blurb:"Light, eager and quick to turn. Struggles with the wide gear.",colors:{body:"#2f6fe0",dark:"#173a80",accent:"#f3f6fa",rim:"#f3f6fa",cab:"#141a22"},drive:"wheels",articulated:!1,duals:!1,length:4.3,width:2.2,wheelbase:2.45,rearAxleToHitch:1,frontOverhang:.95,maxSpeed:11,workSpeed:8,reverseSpeed:4.5,mass:5600,power:110,maxSteer:.78,steerRate:2.4,steerReturn:3.2,slide:1.1,slideQuick:1.25},{id:"goliath",name:"Goliath 620 Artic",tag:"Heavyweight",blurb:"Bends in the middle. Enormous pull, enormous momentum.",colors:{body:"#e8b21a",dark:"#5b4408",accent:"#1d1d1d",rim:"#2a2a2a",cab:"#15130c"},drive:"wheels",articulated:!0,duals:!0,length:7.4,width:3.9,wheelbase:3.9,rearAxleToHitch:1.55,frontOverhang:2,maxSpeed:11.5,workSpeed:9.5,reverseSpeed:4,mass:25500,power:462,maxSteer:.7,steerRate:1.6,steerReturn:2.2,slide:.82,slideQuick:.72},{id:"rustler",name:"Rustler 450 Trac",tag:"Tracks",blurb:"Rubber tracks. Glued to its line, turns with calm authority.",colors:{body:"#d8322a",dark:"#5d120e",accent:"#e9e4da",rim:"#33302c",cab:"#17110f"},drive:"tracks",articulated:!1,duals:!1,length:6.1,width:3,wheelbase:3,rearAxleToHitch:1.35,frontOverhang:1.2,maxSpeed:11,workSpeed:9.5,reverseSpeed:4.5,mass:19e3,power:336,maxSteer:.58,steerRate:1.65,steerReturn:2.3,slide:.66,slideQuick:.85}];var jd=[{id:"talon16",name:"Talon 16",kind:"cultivator",tag:"Folding cultivator",blurb:"16 m folding tine cultivator. Two wings flip out over the top.",color:"#c81e5a",dark:"#6d0f31",hitch:"mounted",width:16,transportWidth:7.2,hitchToWork:1.15,draft:.62,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.35},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.95,dur:1.35}],lowerTime:.75,furrow:{spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},minPower:160},{id:"ripsaw10",name:"Ripsaw 10",kind:"disc",tag:"Trailed disc",blurb:"Trailed disc harrow. It follows you, so plan your corners.",color:"#1f8f6a",dark:"#0f4735",hitch:"trailed",width:10,transportWidth:4.4,hitchToWork:4.2,draft:.5,sections:[{id:"C",a:-2.2,b:2.2},{id:"R",a:2.2,b:5,hinge:2.2,foldAngle:1.72,delay:0,dur:1.5},{id:"L",a:-5,b:-2.2,hinge:-2.2,foldAngle:1.72,delay:.25,dur:1.5}],lowerTime:.9,furrow:{spacing:.32,depth:.08,sharp:.3,clod:.55,tint:"#40302a"},minPower:100},{id:"heritage5",name:"Heritage 5",kind:"plow",tag:"Reversible plough",blurb:"Five big mouldboards. Rolls over at every headland, lays deep glossy furrows.",color:"#2458c9",dark:"#132e69",hitch:"mounted",width:4,transportWidth:2.2,hitchToWork:1.8,draft:.75,sections:[{id:"C",a:-2,b:2}],reversible:!0,flipTime:1.6,lowerTime:.8,furrow:{spacing:.8,depth:.26,sharp:.85,clod:.35,tint:"#2b1f1a"},minPower:80},{id:"featherbed6",name:"Featherbed 6",kind:"tiller",tag:"Power harrow",blurb:"6 m power harrow and roller. Tight, velvety finish for detail work.",color:"#e07b1c",dark:"#7a3f08",hitch:"mounted",width:6,transportWidth:3,hitchToWork:.95,draft:.4,sections:[{id:"C",a:-1.5,b:1.5},{id:"R",a:1.5,b:3,hinge:1.5,foldAngle:1.57,delay:0,dur:1},{id:"L",a:-3,b:-1.5,hinge:-1.5,foldAngle:1.57,delay:0,dur:1}],lowerTime:.6,furrow:{spacing:.2,depth:.035,sharp:.2,clod:.15,tint:"#4a382f"},minPower:70},{id:"leviathan24",name:"Leviathan 24",kind:"cultivator",tag:"Monster",blurb:"24 m of steel in five sections. Wants the big tractors.",color:"#d43a1e",dark:"#6b1a0c",hitch:"mounted",width:24,transportWidth:7.2,hitchToWork:1.1,draft:.95,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.4},{id:"R2",a:8,b:12,hinge:8,foldAngle:2.9,parent:"R",delay:1,dur:1.2},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.5,dur:1.4},{id:"L2",a:-12,b:-8,hinge:-8,foldAngle:2.9,parent:"L",delay:1.5,dur:1.2}],lowerTime:.95,furrow:{spacing:.65,depth:.16,sharp:.6,clod:.3,tint:"#33251e"},minPower:300}];var ch=[{id:"windrow",name:"Turbine Row",blurb:"Six turbines beside a farm track. Orbit every one.",size:"Large",polygon:[[-50,145],[-50,-145],[50,-145],[50,145]],start:{x:-42,z:144.2,yaw:0},obstacles:[105,63,21,-21,-63,-105].map((s,t)=>({type:"turbine",x:-30.5,z:s,towerR:1.5,keepR:3.5,pad:4.6,bushy:[1,0,1,1,0,1][t]})),crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"wheat",north:"village",south:"ripe"}}},{id:"paddock",name:"Home Paddock",blurb:"A small square with one pole in the middle. Learn the orbit here.",size:"Small",polygon:[[-40,32],[-40,-32],[40,-32],[40,32]],start:{x:-32,z:31.2,yaw:0},obstacles:[{type:"turbine",x:0,z:0,towerR:1.5,keepR:3.5,pad:4.6,bushy:1}],crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"ripe",north:"soil",south:"grass"}}},{id:"dogleg",name:"Dogleg Hollow",blurb:"Angled corners, a kinked edge, two pylons and an old oak.",size:"Medium",polygon:[[-70,60],[-70,-20],[-38,-72],[44,-72],[72,-34],[72,60]],start:{x:-62,z:59.2,yaw:0},obstacles:[{type:"pylon",x:-18,z:-14,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"pylon",x:34,z:-30,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"oak",x:30,z:26,towerR:1.3,keepR:5,pad:5.6,bushy:1}],crop:"stubble",cropAngle:0,scenery:{trackSide:"south",neighbours:{west:"ripe",east:"orange",north:"soil",south:"orange"}}}];var Qd=.008333333333333333,Zn=Math.PI*2,Jt=(s,t,e)=>s<t?t:s>e?e:s;var Xi=(s,t,e)=>{let i=Jt((e-s)/(t-s),0,1);return i*i*(3-2*i)};var je=s=>(s=(s+Math.PI)%Zn,s<0&&(s+=Zn),s-Math.PI),Zs=(s,t)=>1-Math.exp(-s/t);var YM=9.81,fn={powerK:1.25,vPowerFloor:1,govKp:1/1.1,govKi:.9,tauUp:.26,tauDown:.1,thrustTau:.11,roll0:.22,roll1:.018,eng0:.32,eng1:.085,retard:1.6,brake:6.8,brakeTau:.07,shiftBeat:.2,holdTime:.42,rate0:.3,relaxLen:.9,relaxLenTracks:1.35,relaxTau0:.28,soilLock:.28,swing:.3,swingV0:.4,swingV1:3.5,slideMin:2.5,slideFull:5.5,slideW:4.6,slideZeta:.72,slideLat:9.5,biteLat:17,biteTau:.13,slideDrag:1,slideScrub:2.5,lockDrag:5.2,slideTight:2.6,slideDraft:.55,pitchPerAccel:.0125,rollPerLat:.0058,bodyW:9.5,bodyZeta:.38},he=fn,To=class{constructor(t){this.def=t,this.tracked=t.drive==="tracks",this.articulated=!!t.articulated,this.L=t.wheelbase,this._counter=this.articulated?.45:.8,this.mu=this.tracked?.8:t.duals?.68:.6,this.pm=t.power*1e3*he.powerK/t.mass,this.draftRef=this.pm/t.workSpeed,this.relax=this.tracked?he.relaxLenTracks:he.relaxLen,this.wheelR=t.rearWheelR||(this.tracked?.6:.95),this._hitch={x:0,z:0},this.prev={x:0,z:0,yaw:0,steer:0,artic:0,pitch:0,roll:0,wheelAngle:0,v:0,slide:0},this.reset({x:0,z:0,yaw:0})}reset(t){this.x=t.x,this.z=t.z,this.yaw=t.yaw||0,this.soil=0,this.v=0,this.steer=0,this.yawRate=0,this.artic=0,this.kappa=0,this.rpm=.22,this.throttle=0,this.load=0,this.slip=0,this.pitch=0,this.roll=0,this.pitchV=0,this.rollV=0,this.wheelAngle=0,this.accel=0,this.gear=1,this.dist=0,this.power=0,this.demand=0,this.braking=0,this.slide=0,this.slideRate=0,this.loose=!1,this.hand=!1,this._gi=0,this._aDrive=0,this._beat=0,this._hold=0,this._holdSign=0,this._brake=0,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.steer=this.steer,t.artic=this.artic,t.pitch=this.pitch,t.roll=this.roll,t.slide=this.slide,t.wheelAngle=this.wheelAngle,t.v=this.v}get course(){return this.yaw-this.slide}slideMax(){return(this.def.slide??.95)*(1-.25*this.soil)}soilFactor(){return 1-he.soilLock*this.soil}lockAt(t){let e=this.def,i=this.tracked?.14:.27;return e.maxSteer*(1-i*Xi(4,e.maxSpeed+1,Math.abs(t)))*this.soilFactor()}swingAt(t){return he.swing*(1-Xi(he.swingV0,he.swingV1,Math.abs(t)))}curvatureFor(t){return this.articulated?Math.tan(t*.5)/(this.L*.5):Math.tan(t)/this.L}steerFor(t){return this.articulated?2*Math.atan(t*this.L*.5):Math.atan(t*this.L)}minRadius(t){return 1/this.curvatureFor(this.lockAt(t))}hitch(){let t=this._hitch,e=this.def.rearAxleToHitch;return t.x=this.x+Math.sin(this.yaw)*e,t.z=this.z+Math.cos(this.yaw)*e,t}step(t,e,i){this._savePrev();let n=this.def,r=Jt(+t.throttle||0,-1,1),a=Jt(+t.steer||0,-1,1),o=Jt(+t.brake||0,0,1);e=e>0?e:0;let l=Math.abs(this.v),c=!!t.hand;this.hand=c,c&&!this.loose&&this.v>he.slideMin&&(this.loose=!0,this.slideRate=0);let h=this.lockAt(l),u=this.loose&&c?Jt(this.slide*this._counter,-h,h):a*h*(t.cap>0&&t.cap<1?t.cap:1),d=a>.05?1:a<-.05?-1:0;d!==0&&d===this._holdSign?this._hold=Math.min(1,this._hold+i/he.holdTime):d!==0?(this._holdSign=d,this._hold=0):(this._hold=Math.max(0,this._hold-i/.15),this._hold===0&&(this._holdSign=0));let m=u-this.steer,f=this.steer;if(m!==0){let xt=Math.abs(u)>Math.abs(this.steer)&&u*this.steer>=0,Et;if(xt){let ct=1/(1+l/15*(l/15)),_t=!t.analog&&Math.abs(a)>=.999;Et=n.steerRate*ct*(_t?he.rate0+(1-he.rate0)*this._hold:1)}else{let ct=.3+.7*Math.min(1,Math.abs(m)/.1);Et=n.steerReturn*(.55+.45*Math.min(1,l/3))*ct}let lt=Et*i;this.steer=Math.abs(m)<=lt?u:this.steer+(m>0?lt:-lt)}this.articulated&&(this.artic=this.steer);let x=c&&!this.loose?Math.max(o,.75):o,p=r>.02?1:r<-.02?-1:0;p!==0&&p!==this.gear?this.v*this.gear>.05?(x=Math.max(x,Math.abs(r)),this._beat=0):(x=Math.max(x,.6),this._beat+=i,this._beat>=he.shiftBeat&&(this.gear=p,this._beat=0)):this._beat=0;let g=this.gear,y=x<.02&&Math.abs(r)>.02&&r*g>0,M=this.v*g,_=g>0?t.boost?n.maxSpeed:n.workSpeed:n.reverseSpeed,w=y?Math.abs(r)*_:0,b=0,v=0;if(y){v=w-M;let xt=he.govKp*v;(xt<1||v<0)&&(this._gi=Jt(this._gi+he.govKi*v*i,0,1)),b=Jt(xt+this._gi,0,1)}else this._gi=0;this.demand=b,this.power+=(b-this.power)*Zs(i,b>this.power?he.tauUp:he.tauDown),this.power<1e-4&&b===0&&(this.power=0);let S=this.power,E=this.mu*YM,T=S*this.pm/Math.max(M,he.vPowerFloor);this._aDrive+=(Math.min(E,T)-this._aDrive)*Zs(i,he.thrustTau),S===0&&this._aDrive<1e-4&&(this._aDrive=0);let R=this._aDrive;this._brake+=(x-this._brake)*Zs(i,he.brakeTau),x===0&&this._brake<.001&&(this._brake=0);let P=Math.abs(this.kappa),C=(this.tracked?.07:.028)*l*l*P,k=this.loose?Math.min(1,Math.abs(this.slide)/.5):0,I=(1-(1-he.slideDraft)*k)*e*this.draftRef*(.45+.55*l/n.workSpeed),N=he.roll0+he.roll1*l+(he.eng0+he.eng1*l)*(1-S)+C+I+he.brake*this._brake;y&&v<-.3&&(N+=he.retard*Jt((-v-.3)/1.2,0,1)),this.loose&&(N+=c?he.slideDrag+he.slideScrub*k+he.lockDrag*(1-k)*(1-Math.abs(a))+he.slideTight*k*Math.max(0,(t.slideGain??1)-1):he.slideScrub*k);let A=this.v+g*R*i,D=N*i;A>D?A-=D:A<-D?A+=D:A=0,this.accel=(A-this.v)/i,this.v=A,this.throttle=r,this.load=e,this.braking=this._brake,this.slip=Jt((T>E?.35+.65*Xi(1,4,T/E):.35*T/E)*(this.tracked?.5:1)*(S>.02?1:0),0,1);let F=b>=1&&v>.4&&M>1.5?Jt((v-.4)/2.5,0,1):0,q=.22+.36*Math.abs(r)+.34*S+(t.boost&&y?.06:0)-.26*Jt(b-S,0,1)*Math.min(1,M/2+e)-.2*F;this.rpm+=(Jt(q,.16,1)-this.rpm)*Zs(i,.16);let B=this.curvatureFor(this.loose?c?this.steer-Jt(this.slide*this._counter,-h,h):a*h*(1-Math.min(1,Math.abs(this.slide)/.5)):this.steer),X=Math.abs(this.v);this.kappa+=(B-this.kappa)*(1-Math.exp(-i*(X/this.relax+1/he.relaxTau0))),B===0&&Math.abs(this.kappa)<1e-9&&(this.kappa=0);let O=-this.v*this.kappa;if(this.articulated){let xt=(this.steer-f)/i,Et=this.L*.5;O+=this.swingAt(this.v)*(Et*xt)/(Et*Math.cos(this.steer)+Et)}if(this.loose)return this._slideStep(O,a,c,e,i,t.slideGain??1);let U=O*i,Z=U*.5,nt=Math.abs(Z)<1e-6?1-Z*Z/6:Math.sin(Z)/Z,Y=this.v*i*nt,st=this.yaw+Z;this.x-=Math.sin(st)*Y,this.z-=Math.cos(st)*Y,this.yaw+=U,this.yawRate=O,this.dist+=X*i,this.wheelAngle+=this.v*i/this.wheelR,this._body(this.kappa,e,i)}_slideStep(t,e,i,n,r,a=1){let o=Math.max(this.v,.5),l;if(i){let h=-e*this.slideMax()*Xi(he.slideMin*.6,he.slideFull,this.v),u=he.slideW*(this.def.slideQuick??1);this.slideRate+=(u*u*(h-this.slide)-2*he.slideZeta*u*this.slideRate)*r,l=t+a*he.slideLat*Math.sin(this.slide)/o,this.slide=Jt(this.slide+this.slideRate*r,-1.35,1.35),this.yawRate=l+this.slideRate}else{let h=he.biteLat/o,u=Jt(this.slide/he.biteTau,-h,h);this.slideRate*=Math.exp(-r/.12),l=t+u+this.slideRate,this.slide-=u*r,this.yawRate=t+this.slideRate,Math.abs(this.slide)<.004&&(this.slide=0,this.slideRate=0,this.loose=!1)}this.v<.4&&i&&(this.slideRate=0,this.slide*=Math.exp(-r/.5),Math.abs(this.slide)<.01&&(this.slide=0,this.loose=!1));let c=this.course;this.yaw+=this.yawRate*r,this.x-=Math.sin(c)*this.v*r,this.z-=Math.cos(c)*this.v*r,this.dist+=Math.abs(this.v)*r,this.wheelAngle+=i?0:this.v*r/this.wheelR,this._body(-l/o,n,r)}_body(t,e,i){let n=he.bodyW,r=he.bodyZeta,a=Jt(he.pitchPerAccel*this.accel+.012*Math.min(e,1.5),-.09,.09),o=Jt(-he.rollPerLat*this.v*this.v*t,-.075,.075);this.pitchV+=(n*n*(a-this.pitch)-2*r*n*this.pitchV)*i,this.pitch+=this.pitchV*i,this.rollV+=(n*n*(o-this.roll)-2*r*n*this.rollV)*i,this.roll+=this.rollV*i}};var ZM={strokeDist:.15,strokeAngle:.0175,clockAccel:6,flexW:13,flexZeta:.2,flexC:.2,downAt:.985,minCutSpeed:.2},Ln=ZM,Om=Object.freeze([]),jr=128,tf=(()=>{let s=new Float64Array(jr+1),t=0,e=i=>.03+Math.pow(i,1.25)*Math.pow(1-i,.4)+.3*i*i*i;for(let i=1;i<=jr;i++)t+=.5*(e((i-1)/jr)+e(i/jr)),s[i]=t;for(let i=0;i<=jr;i++)s[i]/=t;return s})();function KM(s){if(s<=0)return 0;if(s>=1)return 1;let t=s*jr,e=t|0;return tf[e]+(tf[e+1]-tf[e])*(t-e)}var Ks=class{constructor(t){this.def=t,this.trailed=t.hitch==="trailed",this.secs=t.sections.map((e,i)=>({id:e.id,a:e.a,b:e.b,hinged:e.hinge!=null,foldAngle:e.foldAngle||0,delay:e.delay||0,dur:e.dur||1,parent:e.parent||null,bit:1<<i,def:e}));for(let e of this.secs)e.parentSec=e.parent?this.secs.find(i=>i.id===e.parent):null;this.T=0;for(let e of this.secs)e.hinged&&(this.T=Math.max(this.T,e.delay+e.dur));this.wings={};for(let e of this.secs)this.wings[e.id]={t:0,angle:0,flex:0,flexV:0,ref:0,refV:0};this._segCache=new Map,this._strokes=[],this.prev={x:0,z:0,yaw:0,lower:0,flip:1},this.passId=0,this.x=0,this.z=0,this.yaw=0,this._resetState()}_resetState(){this.clock=0,this.clockV=0,this.targetUnfold=this.T>0?0:1,this.unfolded=this.T===0,this.folded=this.T>0,this.lower=0,this.lowerV=0,this.targetLower=0,this.side=1,this.flip=1,this._flipArmed=!1,this._cutSinceFlip=!1,this.working=!1,this.load=0,this.cutWidth=0,this._cut=!1,this._cutKey=-1,this._cutSegs=Om,this.s=0,this._lx=0,this._lz=0,this._lyaw=0,this._flatKey=0,this._wasDown=!1,this._strokes.length=0;for(let t of this.secs){let e=this.wings[t.id];e.t=t.hinged?0:1,e.flex=0,e.flexV=0,e.ref=t.hinged?t.foldAngle:0,e.refV=0,e.angle=e.ref}this._updateFlatKey()}reset(t){this._resetState();let e=t.hitch(),i=this.def.hitchToWork;this.yaw=t.yaw,this.x=e.x+Math.sin(this.yaw)*i,this.z=e.z+Math.cos(this.yaw)*i,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.lower=this.lower,t.flip=this.flip}toggleFold(){this.T>0&&(this.targetUnfold=this.targetUnfold?0:1)}toggleLower(){this.targetLower=this.targetLower?0:1}setFold(t){this.T>0&&(this.targetUnfold=t?1:0)}setLower(t){this.targetLower=t?1:0}flipNow(){this.def.reversible&&(this._flipArmed=!0)}_updateFlatKey(){let t=0;for(let e of this.secs)(!e.hinged||this.wings[e.id].t>=1&&(!e.parentSec||this.wings[e.parentSec.id].t>=1))&&(t|=e.bit);this._flatKey=t}flatSegments(){let t=this._flatKey,e=this._segCache.get(t);if(!e){let i=this.secs.filter(n=>t&n.bit).map(n=>({a:Math.min(n.a,n.b),b:Math.max(n.a,n.b)})).sort((n,r)=>n.a-r.a);e=[];for(let n of i){let r=e[e.length-1];r&&n.a<=r.b+1e-6?r.b=Math.max(r.b,n.b):e.push({a:n.a,b:n.b})}this._segCache.set(t,e)}return e}segments(){return this.lower>=Ln.downAt&&this.flip>=1?this.flatSegments():Om}strokes(){return this._strokes}step(t,e,i,n){this._savePrev();let r=this.def,a=null;if(this.T>0){let S=this.targetUnfold*this.T,E=this.lower<=.02,T=0;if(E&&S!==this.clock&&(T=S>this.clock?1:-1),T!==0&&this.clockV===0&&n){n.push({type:"unfold-start",x:this.x,z:this.z,dir:T});for(let P of this.secs)P.hinged&&(this.wings[P.id].flexV+=T>0?-.5:.35)}let R=Ln.clockAccel*i;this.clockV+=Jt(T-this.clockV,-R,R),this.clockV!==0&&(this.clock+=this.clockV*i,this.clock>=this.T&&this.clockV>0?(this.clock=this.T,this.clockV=0,a="unfold-done"):this.clock<=0&&this.clockV<0&&(this.clock=0,this.clockV=0,a="fold-done")),this.unfolded=this.clock>=this.T,this.folded=this.clock<=0}let o=this.T>0&&(this.clockV!==0||this.clock!==this.targetUnfold*this.T),l=Ln.flexW,c=Ln.flexZeta,h=!1;for(let S of this.secs){let E=this.wings[S.id];if(S.hinged){let T=this.clock>=this.T?1:this.clock<=0?0:Jt((this.clock-S.delay)/S.dur,0,1),R=S.foldAngle*(1-KM(T)),P=(R-E.ref)/i;E.flexV-=Ln.flexC*(P-E.refV),T!==E.t&&(T>=1?(h=!0,n&&n.push({type:"wing-down",x:this.x,z:this.z,section:S.id,speed:Math.abs(E.refV)})):E.t>=1&&(h=!0)),E.t=T,E.ref=R,E.refV=P}E.flexV+=(-l*l*E.flex-2*c*l*E.flexV)*i,E.flex+=E.flexV*i,S.hinged&&E.t<=0&&E.flex>.015&&(E.flex=.015,E.flexV>0&&(E.flexV*=-.25)),E.flex>.22?E.flex=.22:E.flex<-.22&&(E.flex=-.22),E.angle=E.ref+E.flex}h&&this._updateFlatKey(),a&&n&&n.push({type:a,x:this.x,z:this.z}),r.reversible&&(this._flipArmed&&this.flip>=1&&this.lower<=.35&&(this._flipArmed=!1,this.side=-this.side,this.flip=0,n&&n.push({type:"flip",x:this.x,z:this.z,side:this.side})),this.flip<1&&(this.flip=Math.min(1,this.flip+i/(r.flipTime||1.5))));let u=t.v<-.15,d=this.targetLower&&!o&&this.flip>=1?u?.5:1:0,m=1.2/r.lowerTime,f=m/(.3*r.lowerTime),x=d-this.lower,p=x>0?m:Math.max(-m,x*9);this.lowerV+=Jt(p-this.lowerV,-f*i,f*i);let g=this.lower>=Ln.downAt;if(this.lower+=this.lowerV*i,this.lower>=d&&this.lowerV>0){let S=this.lowerV;if(this.lower=d,this.lowerV=0,d>=1){n&&n.push({type:"lower",x:this.x,z:this.z,speed:S});for(let E of this.secs)this.wings[E.id].flexV-=.35*(E.hinged?1:.3)}}else this.lower<=0&&(this.lower=0,this.lowerV<0&&(this.lowerV=0));g&&this.lower<Ln.downAt&&(n&&n.push({type:"lift",x:this.x,z:this.z}),r.reversible&&this._cutSinceFlip&&!this.targetLower&&(this._flipArmed=!0,this._cutSinceFlip=!1));let y=t.hitch(),M=r.hitchToWork;if(!this.trailed)this.yaw=t.yaw,this.x=y.x+Math.sin(this.yaw)*M,this.z=y.z+Math.cos(this.yaw)*M;else{let S=y.x-this.x,E=y.z-this.z;if(Math.hypot(S,E)>1e-9){let R=this.yaw+je(Math.atan2(-S,-E)-this.yaw),P=je(R-t.yaw);P>1.25?R=t.yaw+1.25+(R-t.yaw-P):P<-1.25&&(R=t.yaw-1.25+(R-t.yaw-P)),this.yaw=R,this.x=y.x+Math.sin(R)*M,this.z=y.z+Math.cos(R)*M}}let _=this.segments(),w=_.length>0&&t.v>Ln.minCutSpeed;this._strokes.length=0,w?(!this._cut||this._flatKey!==this._cutKey?(this._cut&&this._flush(!0,t.v),this.passId++,this.s=0,this._cut=!0,this._cutKey=this._flatKey,this._cutSegs=_,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw):this._flush(!1,t.v),this._cutSinceFlip=!0):this._cut&&(this._flush(!0,t.v),this._cut=!1),w!==this.working&&(this.working=w,n&&n.push({type:w?"soil-enter":"soil-exit",x:this.x,z:this.z}));let b=0,v=this.flatSegments();for(let S=0;S<v.length;S++)b+=v[S].b-v[S].a;this.cutWidth=w?b:0,this.load=Xi(.55,1,this.lower)*(b/r.width)}_flush(t,e){let i=this.x-this._lx,n=this.z-this._lz,r=Math.hypot(i,n),a=Math.abs(this.yaw-this._lyaw);if(!t&&r<Ln.strokeDist&&a<Ln.strokeAngle||r<1e-5&&a<1e-5)return;let o=this._lyaw,l=this.yaw,c=Math.cos(o),h=-Math.sin(o),u=Math.cos(l),d=-Math.sin(l),m=(o+l)*.5,f=-Math.sin(m),x=-Math.cos(m),p=i*f+n*x,g=(u-c)*f+(d-h)*x,y=Math.abs(g)>1e-12?-p/g:1/0,M=this.s,_=this.s+r,w=this._cutSegs;for(let b=0;b<w.length;b++){let v=w[b].a,S=w[b].b;y>v+.02&&y<S-.02?(this._push(v,y,c,h,u,d,M,_,e,p+v*g<0),this._push(y,S,c,h,u,d,M,_,e,p+S*g<0)):this._push(v,S,c,h,u,d,M,_,e,p+(v+S)*.5*g<0)}this.s=_,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw}_push(t,e,i,n,r,a,o,l,c,h){this._strokes.push({l0:{x:this._lx+t*i,z:this._lz+t*n},r0:{x:this._lx+e*i,z:this._lz+e*n},l1:{x:this.x+t*r,z:this.z+t*a},r1:{x:this.x+e*r,z:this.z+e*a},a:t,b:e,s0:o,s1:l,passId:this.passId,side:this.side,def:this.def,v:c,back:h})}};var uh=class{constructor(){this.cap=4096,this.px=new Float64Array(this.cap),this.pz=new Float64Array(this.cap),this.ps=new Float32Array(this.cap),this.pass=new Int32Array(this.cap),this.nxt=new Int32Array(this.cap),this.prv=new Int32Array(this.cap),this.buckets=new Map,this.reset()}reset(){this.n=0,this.buckets.clear(),this._last=[-1,-1],this._lastPass=[-1,-1]}_grow(){let t=this.cap*2;for(let e of["px","pz","ps","pass","nxt","prv"]){let i=new this[e].constructor(t);i.set(this[e]),this[e]=i}this.cap=t}add(t,e,i,n,r,a){let o=this._last[e];if(this._lastPass[e]!==t&&(o=-1),o>=0){let c=i-this.px[o],h=n-this.pz[o];if(c*c+h*h<(a?.0025:.16))return}this.n>=this.cap&&this._grow();let l=this.n++;if(this.px[l]=i,this.pz[l]=n,this.ps[l]=r,this.pass[l]=t,this.nxt[l]=-1,this.prv[l]=o,o>=0){this.nxt[o]=l;let c=Math.floor(this.px[o]/4)+4096<<13|Math.floor(this.pz[o]/4)+4096,h=this.buckets.get(c);h||(h=[],this.buckets.set(c,h)),h.push(o)}this._last[e]=l,this._lastPass[e]=t}};function Bm(s,t,e,i,n){let r=Math.floor((t-i)/4),a=Math.floor((t+i)/4),o=Math.floor((e-i)/4),l=Math.floor((e+i)/4),c=i*i,h=!1;for(let u=r;u<=a;u++)for(let d=o;d<=l;d++){let m=s.buckets.get(u+4096<<13|d+4096);if(m)for(let f=0;f<m.length;f++){let x=m[f],p=s.nxt[x],g=s.px[p]-s.px[x],y=s.pz[p]-s.pz[x],M=g*g+y*y;if(M<1e-8)continue;let _=((t-s.px[x])*g+(e-s.pz[x])*y)/M;_=_<0?0:_>1?1:_;let w=s.px[x]+_*g,b=s.pz[x]+_*y,v=(t-w)*(t-w)+(e-b)*(e-b);if(v>=c)continue;let S=1/Math.sqrt(M);c=v,h=!0,n.x=w,n.z=b,n.nx=y*S,n.nz=-g*S}}return h}function hh(){return{valid:!1,kind:"line",eTip:0,ov:0,dev:0,kff:0,eR:0,sinPsi:0,c:0,Ra:0,pole:-1,r:0,ahead:0,dT:0,sinT:0}}function dh(){return{L:{line:hh(),orbit:hh()},R:{line:hh(),orbit:hh()}}}var Dn={overlap:.1,ringOverlap:.1,boundaryOverlap:.1};function fh(s,t,e,i,n,r=-1,a=-1){let o=e.flatSegments(),l=o[0].a,c=o[o.length-1].b,h=t.yaw,u=t.x,d=t.z,m=-Math.sin(h),f=-Math.cos(h),x=Math.cos(h),p=-Math.sin(h),g=e.yaw,y=Math.cos(g),M=-Math.sin(g),_=-Math.sin(g),w=-Math.cos(g),b=t.def.rearAxleToHitch,v=e.def.hitchToWork,S=b+v,E=e.trailed,T=t.minRadius(0)*1.02,R=s.passEdges,P=e._cut?e.passId:-1,C=e.s;for(let k=0;k<2;k++){let I=k?c:l,N=k?1:-1,A=Math.abs(I),D=k?n.R:n.L,F=D.line,q=D.orbit;F.valid=!1,q.valid=!1;let B=e.x+I*y,X=e.z+I*M,O=N*y,U=N*M,Z=(lt,ct,_t,yt,Ut,kt,It,Ot)=>{let zt=_t*x+yt*p>=0?1:-1,Nt=(u-Ut)*_t+(d-kt)*yt-(It-A);lt.valid=!0,lt.kind=ct,lt.eTip=Ot,lt.ov=It,lt.dev=Ot-It,lt.kff=0,lt.eR=Nt*zt,lt.sinPsi=zt*(m*_t+f*yt),lt.c=0,lt.Ra=0,lt.pole=-1},nt=(lt,ct,_t,yt,Ut,kt,It,Ot,zt)=>{let Nt=(_t-u)*x+(yt-d)*p>0?1:-1,ot=Ut-It*kt,At=N===Nt,bt;if(E){let wt=At?ot+A:ot-A,pt=wt*wt+v*v-b*b;if(wt<=0||pt<=0)return!1;bt=Math.sqrt(pt)}else{let wt=ot*ot-S*S;if(wt<=0)return!1;bt=At?A+Math.sqrt(wt):Math.sqrt(wt)-A}if(!(bt>=T))return!1;let G=_t-u,Ct=yt-d,Mt=Math.hypot(G,Ct);return Mt<1e-6?!1:(lt.valid=!0,lt.kind=ct,lt.eTip=Ot,lt.ov=It,lt.dev=Ot-It,lt.kff=Nt/bt,lt.eR=-Nt*(Mt-bt),lt.sinPsi=Nt*(m*G+f*Ct)/Mt,lt.c=Nt,lt.Ra=bt,lt.pole=zt,lt.r=Mt,lt.ahead=m*G+f*Ct,Mt>bt?(lt.dT=Math.sqrt(Mt*Mt-bt*bt),lt.sinT=Math.sin(Math.atan2(-G,-Ct)+Nt*Math.asin(bt/Mt)-h)):(lt.dT=0,lt.sinT=lt.sinPsi),!0)},Y=i,st=s.edges;for(let lt=0;lt<st.length;lt++){let ct=st[lt];if(O*ct.nx+U*ct.nz<.8)continue;let _t=(B-ct.x0)*ct.dx+(X-ct.z0)*ct.dz;if(_t<0||_t>ct.len)continue;let yt=(B-ct.x0)*ct.nx+(X-ct.z0)*ct.nz,Ut=Math.abs(yt-Dn.boundaryOverlap);Ut<Y&&(Y=Ut,Z(F,"edge",ct.nx,ct.nz,B-yt*ct.nx,X-yt*ct.nz,Dn.boundaryOverlap,yt))}if(R.n>1){let lt=i+.6,ct=Math.floor((B-lt)/4),_t=Math.floor((B+lt)/4),yt=Math.floor((X-lt)/4),Ut=Math.floor((X+lt)/4),kt=-1,It=0,Ot=0,zt=0,Nt=0,ot=0,At=Dn.overlap;for(let bt=ct;bt<=_t;bt++)for(let G=yt;G<=Ut;G++){let Ct=R.buckets.get(bt+4096<<13|G+4096);if(Ct)for(let Mt=0;Mt<Ct.length;Mt++){let wt=Ct[Mt],pt=R.nxt[wt];if(R.pass[wt]===P&&R.ps[wt]>C-8)continue;let Ft=R.px[pt]-R.px[wt],Pt=R.pz[pt]-R.pz[wt],Lt=Ft*Ft+Pt*Pt;if(Lt<1e-8)continue;let V=((B-R.px[wt])*Ft+(X-R.pz[wt])*Pt)/Lt;if(V<0||V>1)continue;let L=1/Math.sqrt(Lt),j=Pt*L,K=-Ft*L,rt=j*O+K*U;if(rt<0&&(j=-j,K=-K,rt=-rt),rt<.85)continue;let ht=R.px[wt]+V*Ft,ut=R.pz[wt]+V*Pt,J=(B-ht)*j+(X-ut)*K,H=Math.abs(J-At);if(H>=Y)continue;let Q=(Ft*_+Pt*w)*L>=0?L:-L,at=ht+Ft*Q*1.2,W=ut+Pt*Q*1.2,it=s.stateAt(at+j*.4,W+K*.4);it!==2&&it!==4||s.stateAt(at-j*.5,W-K*.5)===1&&(Y=H,kt=wt,It=j,Ot=K,zt=ht,Nt=ut,ot=J)}}if(kt>=0){let bt=kt,G=kt;for(let Mt=0;Mt<5;Mt++)R.prv[bt]>=0&&(bt=R.prv[bt]),R.nxt[G]>=0&&(G=R.nxt[G]);let Ct=!1;if(bt!==kt&&G!==kt){let Mt=R.px[bt],wt=R.pz[bt],pt=R.px[kt],Ft=R.pz[kt],Pt=R.px[G],Lt=R.pz[G],V=(pt-Mt)*(Lt-wt)-(Ft-wt)*(Pt-Mt),L=Math.hypot(pt-Mt,Ft-wt),j=Math.hypot(Pt-pt,Lt-Ft),K=Math.hypot(Pt-Mt,Lt-wt),rt=2*V/(L*j*K+1e-12);if(Math.abs(rt)>1/150){let ht=2*(Mt*(Ft-Lt)+pt*(Lt-wt)+Pt*(wt-Ft)),ut=Mt*Mt+wt*wt,J=pt*pt+Ft*Ft,H=Pt*Pt+Lt*Lt,Q=(ut*(Ft-Lt)+J*(Lt-wt)+H*(wt-Ft))/ht,at=(ut*(Pt-pt)+J*(Mt-Pt)+H*(pt-Mt))/ht,W=Math.hypot(zt-Q,Nt-at),it=It*(Q-zt)+Ot*(at-Nt)>0?1:-1;Ct=nt(F,"line",Q,at,W,it,At,ot,-1)}}Ct||Z(F,"line",It,Ot,zt,Nt,At,ot)}}let xt=s.obstacles,Et=24;for(let lt=0;lt<xt.length;lt++){let ct=xt[lt],_t=ct.x-B,yt=ct.z-X,Ut=Math.hypot(_t,yt);if(Ut<1e-6)continue;let kt=ct.keepR-Ut,It=Math.abs(kt-Dn.ringOverlap);if(r===lt&&a===k){if(It<26&&nt(q,"orbit",ct.x,ct.z,ct.keepR,1,Dn.ringOverlap,kt,lt))break;continue}Ut>ct.keepR+Et+1||O*_t+U*yt<=0||It<Et&&nt(q,"orbit",ct.x,ct.z,ct.keepR,1,Dn.ringOverlap,kt,lt)&&(Et=It)}}return n}var ef=0,ri=1,nf=2,sf=3,JM=4,jM=5,be=16,ph=.08,Qe=1e-9,mh=2,gh=class{constructor(t){this.def=t,this.cell=.25;let e=t.polygon,i=1/0,n=-1/0,r=1/0,a=-1/0;for(let[h,u]of e)h<i&&(i=h),h>n&&(n=h),u<r&&(r=u),u>a&&(a=u);this.bounds={minX:i,maxX:n,minZ:r,maxZ:a};let o=this.cell;this.minX=Math.floor(i/o)*o-o,this.minZ=Math.floor(r/o)*o-o,this.nx=Math.ceil((n-this.minX)/o)+1,this.nz=Math.ceil((a-this.minZ)/o)+1,this.state=new Uint8Array(this.nx*this.nz),this.bnx=Math.ceil(this.nx/be),this.bnz=Math.ceil(this.nz/be),this.blocks=new Int32Array(this.bnx*this.bnz);let l=0;for(let h=0;h<e.length;h++){let u=e[h],d=e[(h+1)%e.length];l+=u[0]*d[1]-d[0]*u[1]}let c=l>0?1:-1;this.edges=[];for(let h=0;h<e.length;h++){let u=e[h],d=e[(h+1)%e.length],m=Math.hypot(d[0]-u[0],d[1]-u[1]),f=(d[0]-u[0])/m,x=(d[1]-u[1])/m;this.edges.push({x0:u[0],z0:u[1],x1:d[0],z1:d[1],dx:f,dz:x,len:m,nx:x*c,nz:-f*c})}this.obstacles=t.obstacles||[],this.passEdges=new uh,this._res={fresh:0,overlap:0,optional:0},this._init=null,this.dirtyRegion={x0:0,z0:0,x1:0,z1:0},this.reset()}reset(){let{nx:t,nz:e,cell:i,state:n}=this;if(this._init)n.set(this._init);else{let o=this.def.polygon,l=o.length,c=[];for(let h=0;h<e;h++){let u=this.minZ+(h+.5)*i;c.length=0;for(let d=0;d<l;d++){let m=o[d],f=o[(d+1)%l];m[1]>u!=f[1]>u&&c.push(m[0]+(u-m[1])/(f[1]-m[1])*(f[0]-m[0]))}c.sort((d,m)=>d-m);for(let d=0;d+1<c.length;d+=2){let m=Math.max(0,Math.ceil((c[d]-this.minX)/i-.5)),f=Math.min(t-1,Math.floor((c[d+1]-this.minX)/i-.5-1e-12));for(let x=m;x<=f;x++)n[h*t+x]=ri}}for(let h of this.obstacles){let u=h.keepR,d=Math.max(0,Math.floor((h.x-u-this.minX)/i)),m=Math.min(t-1,Math.ceil((h.x+u-this.minX)/i)),f=Math.max(0,Math.floor((h.z-u-this.minZ)/i)),x=Math.min(e-1,Math.ceil((h.z+u-this.minZ)/i));for(let p=f;p<=x;p++)for(let g=d;g<=m;g++){let y=this.minX+(g+.5)*i-h.x,M=this.minZ+(p+.5)*i-h.z,_=y*y+M*M,w=p*t+g;n[w]!==ef&&(_<h.towerR*h.towerR?n[w]=jM:_<u*u&&(n[w]=sf))}}this._init=n.slice()}this.blocks.fill(0);let r=0;for(let o=0;o<e;o++)for(let l=0;l<t;l++)n[o*t+l]===ri&&(r++,this.blocks[(o/be|0)*this.bnx+(l/be|0)]++);this.required=r,this.remaining=r,this.requiredArea=r*i*i,this.version=0,this._patchVersion=-1,this._patches=[],this._coreVersion=-1,this._core=!0,this.dirty=!0;let a=this.dirtyRegion;a.x0=0,a.z0=0,a.x1=t-1,a.z1=e-1,this.passEdges.reset()}clearDirty(){this.dirty=!1;let t=this.dirtyRegion;t.x0=this.nx,t.z0=this.nz,t.x1=-1,t.z1=-1}get progress(){return this.required?1-this.remaining/this.required:1}get remainingArea(){return this.remaining*this.cell*this.cell}stateAt(t,e){let i=Math.floor((t-this.minX)/this.cell),n=Math.floor((e-this.minZ)/this.cell);return i<0||n<0||i>=this.nx||n>=this.nz?ef:this.state[n*this.nx+i]}tillable(t,e){let i=this.stateAt(t,e);return i===ri||i===sf}inside(t,e){let i=this.def.polygon,n=!1;for(let r=0,a=i.length-1;r<i.length;a=r++){let o=i[r][0],l=i[r][1],c=i[a][0],h=i[a][1];l>e!=h>e&&t<(c-o)*(e-l)/(h-l)+o&&(n=!n)}return n}paint(t){let e=this._res;e.fresh=0,e.overlap=0,e.optional=0;let i=this.cell,n=this.nx,r=this.nz,a=this.minX,o=this.minZ,l=this.state,c=t.l0.x,h=t.l0.z,u=t.r0.x,d=t.r0.z,m=t.r1.x,f=t.r1.z,x=t.l1.x,p=t.l1.z,g=u-c,y=d-h,M=Math.hypot(g,y);M>1e-9&&(g*=ph/M,y*=ph/M,c-=g,h-=y,u+=g,d+=y),g=m-x,y=f-p,M=Math.hypot(g,y),M>1e-9&&(g*=ph/M,y*=ph/M,x-=g,p-=y,m+=g,f+=y);let _=Math.min(h,d,f,p),w=Math.max(h,d,f,p),b=Math.ceil((_-o)/i-.5-Qe),v=Math.floor((w-o)/i-.5+Qe);b<0&&(b=0),v>r-1&&(v=r-1);let S=0,E=0,T=0,R=n,P=-1;for(let k=b;k<=v;k++){let I=o+(k+.5)*i,N=1/0,A=-1/0,D;if(h<=I+Qe&&d>=I-Qe||d<=I+Qe&&h>=I-Qe)if(Math.abs(d-h)<1e-12)c<N&&(N=c),c>A&&(A=c),u<N&&(N=u),u>A&&(A=u);else{let U=(I-h)/(d-h);U=U<0?0:U>1?1:U,D=c+U*(u-c),D<N&&(N=D),D>A&&(A=D)}if(d<=I+Qe&&f>=I-Qe||f<=I+Qe&&d>=I-Qe)if(Math.abs(f-d)<1e-12)u<N&&(N=u),u>A&&(A=u),m<N&&(N=m),m>A&&(A=m);else{let U=(I-d)/(f-d);U=U<0?0:U>1?1:U,D=u+U*(m-u),D<N&&(N=D),D>A&&(A=D)}if(f<=I+Qe&&p>=I-Qe||p<=I+Qe&&f>=I-Qe)if(Math.abs(p-f)<1e-12)m<N&&(N=m),m>A&&(A=m),x<N&&(N=x),x>A&&(A=x);else{let U=(I-f)/(p-f);U=U<0?0:U>1?1:U,D=m+U*(x-m),D<N&&(N=D),D>A&&(A=D)}if(p<=I+Qe&&h>=I-Qe||h<=I+Qe&&p>=I-Qe)if(Math.abs(h-p)<1e-12)x<N&&(N=x),x>A&&(A=x),c<N&&(N=c),c>A&&(A=c);else{let U=(I-p)/(h-p);U=U<0?0:U>1?1:U,D=x+U*(c-x),D<N&&(N=D),D>A&&(A=D)}if(A<N)continue;let F=Math.ceil((N-a)/i-.5-Qe),q=Math.floor((A-a)/i-.5+Qe);if(F<0&&(F=0),q>n-1&&(q=n-1),q<F)continue;let B=k*n,X=(k/be|0)*this.bnx,O=!1;for(let U=F;U<=q;U++){let Z=l[B+U];Z===ri?(l[B+U]=nf,S++,this.blocks[X+(U/be|0)]--,O=!0):Z===nf?E++:Z===sf&&(l[B+U]=JM,T++,O=!0)}if(O){F<R&&(R=F),q>P&&(P=q);let U=this.dirtyRegion;k<U.z0&&(U.z0=k),k>U.z1&&(U.z1=k)}}if(S||T){this.remaining-=S,this.version++,this.dirty=!0;let k=this.dirtyRegion;R<k.x0&&(k.x0=R),P>k.x1&&(k.x1=P)}let C=i*i;return e.fresh=S*C,e.overlap=E*C,e.optional=T*C,e}remainingPatches(){if(this._patchVersion===this.version)return this._patches;this._patchVersion=this.version;let{bnx:t,bnz:e,blocks:i,cell:n,nx:r,nz:a,state:o}=this,l=[];if(this.remaining>0){let c=this.remaining<this.required*.25,h=[];if(c){let u=r+1>>1,d=a+1>>1,m=this._occ||(this._occ=new Uint8Array(u*d));m.fill(0);for(let f=0;f<i.length;f++){if(!i[f])continue;let x=f%t,p=f/t|0,g=Math.min(r,(x+1)*be),y=Math.min(a,(p+1)*be);for(let M=p*be;M<y;M++)for(let _=x*be;_<g;_++)o[M*r+_]===ri&&(m[(M>>1)*u+(_>>1)]=1)}for(let f=0;f<m.length;f++){if(m[f]!==1)continue;let x=0,p=0,g=0,y=1/0,M=-1/0,_=1/0,w=-1/0;for(h.push(f),m[f]=2;h.length;){let b=h.pop(),v=b%u,S=b/u|0;for(let E=S*2;E<S*2+2&&E<a;E++)for(let T=v*2;T<v*2+2&&T<r;T++)o[E*r+T]===ri&&(x++,p+=T,g+=E,T<y&&(y=T),T>M&&(M=T),E<_&&(_=E),E>w&&(w=E));for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){let R=v+T,P=S+E;if(R<0||P<0||R>=u||P>=d)continue;let C=P*u+R;m[C]===1&&(m[C]=2,h.push(C))}}l.push({x:this.minX+(p/x+.5)*n,z:this.minZ+(g/x+.5)*n,area:x*n*n,minX:this.minX+y*n,maxX:this.minX+(M+1)*n,minZ:this.minZ+_*n,maxZ:this.minZ+(w+1)*n})}}else{let u=new Uint8Array(t*e);for(let d=0;d<i.length;d++){if(!i[d]||u[d])continue;let m=0,f=0,x=0,p=1/0,g=-1/0,y=1/0,M=-1/0;for(h.push(d),u[d]=1;h.length;){let _=h.pop(),w=_%t,b=_/t|0,v=i[_];m+=v,f+=v*(w*be+be/2-.5),x+=v*(b*be+be/2-.5),w*be<p&&(p=w*be),w*be+be-1>g&&(g=w*be+be-1),b*be<y&&(y=b*be),b*be+be-1>M&&(M=b*be+be-1);for(let S=-1;S<=1;S++)for(let E=-1;E<=1;E++){let T=w+E,R=b+S;if(T<0||R<0||T>=t||R>=e)continue;let P=R*t+T;i[P]&&!u[P]&&(u[P]=1,h.push(P))}}l.push({x:this.minX+(f/m+.5)*n,z:this.minZ+(x/m+.5)*n,area:m*n*n,minX:this.minX+p*n,maxX:this.minX+(g+1)*n,minZ:this.minZ+y*n,maxZ:this.minZ+(M+1)*n})}}l.sort((u,d)=>d.area-u.area)}return this._patches=l,l}hasCore(){if(this._coreVersion===this.version)return this._core;this._coreVersion=this.version;let{nx:t,nz:e,state:i,bnx:n,blocks:r}=this,a=!1;t:for(let o=0;o<r.length;o++){if(!r[o])continue;let l=o%n,c=o/n|0,h=Math.min(t,(l+1)*be),u=Math.min(e,(c+1)*be);for(let d=c*be;d<u;d++)for(let m=l*be;m<h;m++){if(i[d*t+m]!==ri)continue;let f=!0;for(let x=-mh;x<=mh&&f;x++){let p=d+x;if(!(p<0||p>=e))for(let g=-mh;g<=mh;g++){let y=m+g;if(y<0||y>=t)continue;let M=i[p*t+y];if(M!==ri&&M!==ef){f=!1;break}}}if(f){a=!0;break t}}}return this._core=a,a}canFinish(){return this.remaining===0||this.progress>=.995&&!this.hasCore()}finishSlivers(){let{nx:t,nz:e,state:i,bnx:n,blocks:r,cell:a}=this,o=[];for(let l=0;l<r.length;l++){if(!r[l])continue;let c=l%n,h=l/n|0,u=Math.min(t,(c+1)*be),d=Math.min(e,(h+1)*be);for(let m=h*be;m<d;m++){let f=-1;for(let x=c*be;x<=u;x++)if(x<u&&i[m*t+x]===ri)i[m*t+x]=nf,f<0&&(f=x);else if(f>=0){let g=this.minX+f*a,y=this.minX+x*a,M=this.minZ+m*a,_=M+a;o.push({l0:{x:g,z:_},r0:{x:y,z:_},l1:{x:g,z:M},r1:{x:y,z:M},a:0,b:y-g,s0:0,s1:a,passId:-1,side:1,def:null,v:0,sliver:!0}),f=-1}}r[l]=0}if(o.length){this.remaining=0,this.version++,this.dirty=!0;let l=this.dirtyRegion;l.x0=0,l.z0=0,l.x1=t-1,l.z1=e-1}return o}};var Qr={length:26,step:.5,catchE:2.2,catchPsi:Math.sin(17*Math.PI/180),goldE:1.9,goldPsi:Math.sin(13*Math.PI/180),after:2.5,trim:.6,fit:{lo:.32,hi:2.4,miss:1},notch:1},Kn=Qr;function Vm(){let s=Math.ceil(Kn.length/Kn.step)+2;return{n:0,lx:new Float32Array(s),lz:new Float32Array(s),rx:new Float32Array(s),rz:new Float32Array(s),s:new Float32Array(s),good:!1,side:"",x:0,z:0,tx:0,tz:1,dev:0,_v:{def:null,x:0,z:0,yaw:0,minRadius:()=>0},_i:{def:null,x:0,z:0,yaw:0,trailed:!1,segs:null,_cut:!1,passId:0,s:0,flatSegments(){return this.segs}},_s:dh()}}function Gm(s,t,e,i){let n=s._v,r=s._i,a=e.def.rearAxleToHitch,o=i.def.hitchToWork,l=Math.max(e.v,.5),c=1/60,h=i.flatSegments();if(s.n=0,s.good=!1,!h.length)return s;let u=h[0].a,d=h[h.length-1].b,m=fn.biteLat/l,f=e.x,x=e.z,p=e.yaw,g=e.slide,y=e.slideRate,M=i.yaw,_=0,w=0,b=0,v=1/0;n.def=e.def,n.minRadius=()=>e.minRadius(0),r.def=i.def,r.trailed=i.trailed,r.segs=h,r._cut=i._cut,r.passId=i.passId,r.s=i.s;for(let S=0;S<900&&_<Kn.length;S++){let E=f+Math.sin(p)*a,T=x+Math.cos(p)*a,R=E+Math.sin(M)*o,P=T+Math.cos(M)*o;if(_>=w&&s.n<s.s.length){let I=Math.cos(M),N=Math.sin(M),A=s.n++;if(s.lx[A]=R+I*u,s.lz[A]=P-N*u,s.rx[A]=R+I*d,s.rz[A]=P-N*d,s.s[A]=_,w+=Kn.step,Math.abs(g)<.02&&(A&7)===0&&b<4){b++,n.x=f,n.z=x,n.yaw=p,r.x=R,r.z=P,r.yaw=M;let D=fh(t,n,r,Kn.catchE,s._s);for(let F=0;F<2;F++){let q=(F?D.R:D.L).line;!q.valid||Math.abs(q.eR)>Kn.goldE||Math.abs(q.sinPsi)>Kn.goldPsi||Math.abs(q.eR)>=v||(v=Math.abs(q.eR),s.good=!0,s.side=F?"R":"L",s.dev=q.eR,s.x=F?s.rx[A]:s.lx[A],s.z=F?s.rz[A]:s.lz[A],s.tx=-N,s.tz=-I)}}}let C=Jt(g/fn.biteTau,-m,m);y*=Math.exp(-c/.12),g-=C*c,Math.abs(g)<.004&&(g=0,y=0);let k=p-g;if(p+=y*c,f-=Math.sin(k)*l*c,x-=Math.cos(k)*l*c,_+=l*c,i.trailed){let I=f+Math.sin(p)*a,N=x+Math.cos(p)*a;M=Math.atan2(R-I,P-N)}else M=p}return s}function Hm(s,t,e,i,n,r,a,o){let l=.016666666666666666,c=Math.max(s.v,1),h=fn.slideW*(s.def.slideQuick??1),u=-t*s.slideMax(),d=fn.biteLat/c,m=Math.sign(-t),f=s.x,x=s.z,p=s.yaw,g=s.slide,y=s.slideRate,M=0;for(;M<420&&(e-p)*m>0;M++){y+=(h*h*(u-g)-2*fn.slideZeta*h*y)*l;let _=i*fn.slideLat*Math.sin(g)/c;g+=y*l,p+=(_+y)*l;let w=p-g;f-=Math.sin(w)*c*l,x-=Math.cos(w)*c*l}for(M=0;M<90&&Math.abs(g)>.004;M++){let _=Jt(g/fn.biteTau,-d,d);g-=_*l;let w=p-g;f-=Math.sin(w)*c*l,x-=Math.cos(w)*c*l}return(f-n)*a+(x-r)*o}var xh=class{constructor(t){this.field=t,this.reset()}reset(){this.len=0,this.age=99,this.x=this.z=this.yaw=0,this.gain=1,this.want=1,this.dir=0,this.tick=0,this.on=!1,this.notch=0,this.took=0,this.landed=!1}hold(t,e,i){let n=+t.steer||0;if(this.landed=!1,this.notch>0)if(Math.abs(n)>.3&&Math.sign(n)!==this.took)this.notch=0;else return this.notch-=i,!t.hand&&Math.abs(n)<.1&&(this.notch=Math.min(this.notch,.3)),t.hand=!1,t.steer=0,t.analog=!0,!0;if(!this.on||!this.fitted||!e.loose||!t.hand)return!1;let r=this.yaw-this.dir*Math.PI,a=(e.yaw-r)*this.dir;return a>-e.slideRate*this.dir*.12+.02||a<-.3?!1:(this.notch=Kn.notch,this.took=this.dir,this.on=!1,this.landed=!0,t.hand=!1,t.steer=0,t.analog=!0,!0)}step(t,e,i,n,r,a){if(!t.loose)return e.working&&t.v>1&&Math.abs(t.kappa)<.012?(this.len+=t.v*a,this.len>8&&(this.x=t.x,this.z=t.z,this.yaw=t.yaw,this.age=0)):(this.len=0,this.age+=a),this.dir=0,this.gain=this.want=1,this.on=!1,1;if(this.age+=a,this.len=0,!r||!n||Math.abs(i)<.35)return this.gain;let o=i>0?1:-1;return this.dir!==o&&(this.dir=o,this.on=this.age<5,this.fitted=!1,this.tick=0,this.want=1),this.on&&this.tick--<=0&&(this.tick=11,this._fit(t,e,i,o)),this.gain+=(this.want-this.gain)*Math.min(1,a/.12),this.gain}_fit(t,e,i,n){let r=Kn.fit,a=this.yaw-n*Math.PI,o=(t.yaw-a)*n;if(o<.35)return;if(o>Math.PI+.6){this.on=!1,this.want=1;return}let l=Math.cos(this.yaw)*n,c=-Math.sin(this.yaw)*n,h=e.def.width-.1,u=this.x+l*h,d=this.z+c*h,m=Math.sin(this.yaw),f=Math.cos(this.yaw);if(!this.field.inside(u+m*14,d+f*14)||this.field.stateAt(u+m*14,d+f*14)!==1){this.on=!1,this.want=1;return}let x=r.lo,p=r.hi;for(let g=0;g<7;g++){let y=(x+p)/2;Hm(t,i,a,y,this.x,this.z,l,c)>h?x=y:p=y}this.want=(x+p)/2,this.fitted=Math.abs(Hm(t,i,a,this.want,this.x,this.z,l,c)-h)<r.miss}};var vh=fn,lf={dt:1/60,step:.5,length:30,minTurn:.6,maxTurn:2.55,reach:40,lamMin:.45,cueLead:.3,react:.2},Di=lf,Mh=0,wh=0,bi=0,pn=0,Ro=0,gs=0,yh=0,Js=0,js=0,kn=0,af=-1,Wm=0,Sh=0,mn=0,qm=0,$m=0,_h=1,of=!1,Ym=0,Zm=1,Km=1,Jm=1,Co=0,ea=0,Ah=!1,Po=0,Io=0;function cf(s,t,e){let i=s.def;Mh=s.x,wh=s.z,bi=s.yaw,pn=s.steer,Ro=s.kappa,gs=s._hold,yh=s._holdSign,Js=t.x,js=t.z,kn=t.yaw,Sh=Math.max(s.v,e),mn=Math.abs(Sh),qm=s.lockAt(mn),$m=1/(1+mn/15*(mn/15)),_h=s.L,of=s.articulated,Ym=s.swingAt(mn),Zm=i.steerRate,Km=i.steerReturn*(.55+.45*Math.min(1,mn/3)),Jm=mn/s.relax+1/vh.relaxTau0,Co=i.rearAxleToHitch,ea=t.def.hitchToWork,Ah=t.trailed;let n=t.flatSegments();Po=n[0].a,Io=n[n.length-1].b,af=-1}function ta(s,t,e,i=1){let n=s*qm*i,r=s>.05?1:s<-.05?-1:0;r!==0&&r===yh?gs=Math.min(1,gs+e/vh.holdTime):r!==0?(yh=r,gs=0):(gs=Math.max(0,gs-e/.15),gs===0&&(yh=0));let a=n-pn,o=pn;if(a!==0){let p=Math.abs(n)>Math.abs(pn)&&n*pn>=0,g;p?g=Zm*$m*(!t&&Math.abs(s)>=.999?vh.rate0+(1-vh.rate0)*gs:1):g=Km*(.3+.7*Math.min(1,Math.abs(a)/.1));let y=g*e;pn=Math.abs(a)<=y?n:pn+(a>0?y:-y)}let l=(o+pn)*.5,c=of?Math.tan(l*.5)/(_h*.5):Math.tan(l)/_h;e!==af&&(af=e,Wm=1-Math.exp(-e*Jm)),Ro+=(c-Ro)*Wm;let h=-Sh*Ro;if(of){let p=_h*.5;h+=Ym*(p*(pn-o)/e)/(p*Math.cos(pn)+p)}let u=h*e,d=u*.5,m=Math.abs(d)<1e-6?1-d*d/6:Math.sin(d)/d,f=Sh*e*m,x=bi+d;if(Mh-=Math.sin(x)*f,wh-=Math.cos(x)*f,bi+=u,Ah){let p=Mh+Math.sin(bi)*Co,g=wh+Math.cos(bi)*Co,y=p-Js,M=g-js;if(y*y+M*M>1e-18){let _=kn+je(Math.atan2(-y,-M)-kn),w=je(_-bi);w>1.25?_=bi+1.25+(_-bi-w):w<-1.25&&(_=bi-1.25+(_-bi-w)),kn=_,Js=p+Math.sin(_)*ea,js=g+Math.cos(_)*ea}}}function jm(){Ah||(kn=bi,Js=Mh+Math.sin(bi)*(Co+ea),js=wh+Math.cos(bi)*(Co+ea))}var Qm=()=>Math.abs(pn)<1e-4&&Math.abs(Ro)<15e-5;function tg(s=64){return{n:0,cap:s,lx:new Float32Array(s),lz:new Float32Array(s),rx:new Float32Array(s),rz:new Float32Array(s),yaw:new Float32Array(s),s:new Float32Array(s),endYaw:0}}function Xm(s,t){jm();let e=s.n++,i=Math.cos(kn),n=-Math.sin(kn);s.lx[e]=Js+Po*i,s.lz[e]=js+Po*n,s.rx[e]=Js+Io*i,s.rz[e]=js+Io*n,s.yaw[e]=kn,s.s[e]=t}function ia(s,t,e,i,n){let r=!!(n&&n.analog),a=n&&n.cap||1,o=n&&n.hold!==void 0?n.hold:1/0,l=n&&n.wait||0,c=n&&n.length||Di.length,h=n&&n.step||Di.step;cf(t,e,1.5),s.n=0,Xm(s,0);let u=Math.min(Di.dt,h*.5/mn),d=0,m=h,f=0;for(;d<c&&s.n<s.cap;)ta(f<l?0:f<l+o?i:0,r,u,a),f+=u,d+=mn*u,d>=m&&(Xm(s,d),m+=h);return s.endYaw=bi,s}var Eh=0,Th=0,bh=0;function rf(s,t,e,i,n,r){cf(s,t,1.5);let o=Di.dt,l=0;for(;l<n-1e-9;l+=o)ta(e,!1,Math.min(o,n-l),i);for(let h=0;h<240&&!(h>2&&Qm());h++)ta(0,!1,o);if(Ah)for(let h=0,u=Math.ceil(4*ea/(mn*o));h<u;h++)ta(0,!1,o);let c=r>0?Io:Po;jm(),Eh=Js+c*Math.cos(kn),Th=js-c*Math.sin(kn),bh=bi}function hf(s,t,e,i,n,r,a){let o=Math.abs(je(n-s.yaw)),l=0,c=.4;for(let u=0;u<6&&(rf(s,t,e,i,c,a),!(-r*(bh-s.yaw)>=o));u++)l=c,c*=2;if(-r*(bh-s.yaw)<o)return-1;for(let u=0;u<8;u++){let d=(l+c)*.5;rf(s,t,e,i,d,a),-r*(bh-s.yaw)>=o?c=d:l=d}let h=(l+c)*.5;return rf(s,t,e,i,h,a),h}function uf(){return{valid:!1,kind:"edge",qx:0,qz:0,nx:0,nz:0,dist:0,x0:0,z0:0,x1:0,z1:0}}var Ao={x:0,z:0,nx:0,nz:0};function df(s,t,e,i){s.valid=!1;let n=i.x,r=i.z,a=-Math.sin(e.yaw),o=-Math.cos(e.yaw),l=Di.reach,c=null,h=t.edges;for(let u=0;u<h.length;u++){let d=h[u],m=a*d.nx+o*d.nz;if(m<.2)continue;let f=((d.x0-n)*d.nx+(d.z0-r)*d.nz)/m;if(f<-1||f>=l)continue;let x=(n+a*f-d.x0)*d.dx+(r+o*f-d.z0)*d.dz;x<-.5||x>d.len+.5||(l=f,c=d)}if(t.passEdges.n>1){let u=0;for(let d=1;d<l-.5;d+=.5){let m=t.stateAt(n+a*d,r+o*d);if(m===1)u+=.5;else if(m===2&&u>=2){if(Bm(t.passEdges,n+a*(d-.25),r+o*(d-.25),1.2,Ao)){let f=Ao.nx,x=Ao.nz,p=a*f+o*x;if(p<0&&(f=-f,x=-x,p=-p),p>=.2)return s.valid=!0,s.kind="line",s.qx=Ao.x,s.qz=Ao.z,s.nx=f,s.nz=x,s.dist=(s.qx-n)*f+(s.qz-r)*x,s.x0=s.qx-x*60,s.z0=s.qz+f*60,s.x1=s.qx+x*60,s.z1=s.qz-f*60,!0}break}else u=0}}return c?(s.valid=!0,s.kind="edge",s.nx=c.nx,s.nz=c.nz,s.dist=(c.x0-n)*c.nx+(c.z0-r)*c.nz,s.qx=n+a*l,s.qz=r+o*l,s.x0=c.x0,s.z0=c.z0,s.x1=c.x1,s.z1=c.z1,!0):!1}function ff(){return{valid:!1,dir:0,kind:"edge",turn:0,hold:0,dist:0,early:0,yawT:0,tx:0,tz:0,markX:0,markZ:0,landX:0,landZ:0,edge:uf()}}var eg=s=>s==="edge"?Dn.boundaryOverlap:Dn.overlap;function ig(s,t){return t>0?Math.atan2(s.nz,-s.nx):Math.atan2(-s.nz,s.nx)}function pf(s,t,e,i,n,r){s.valid=!1,s.dir=n;let a=r||(df(s.edge,t,e,i)?s.edge:null);if(!a||!a.valid||Math.abs(e.steer)>.05||Math.abs(e.kappa)>.012)return!1;let o=ig(a,n),l=je(o-e.yaw),c=Math.abs(l);if(l*n>0||c<Di.minTurn||c>Di.maxTurn)return!1;let h=hf(e,i,n,1,o,n,-n);if(h<0)return!1;let u=-Math.sin(e.yaw),d=-Math.cos(e.yaw),m=u*a.nx+d*a.nz,x=-((Eh-a.qx)*a.nx+(Th-a.qz)*a.nz-eg(a.kind))/m;if(x>Di.reach||x<-12)return!1;let p=n>0?Po:Io;return s.valid=!0,s.kind=a.kind,s.turn=c,s.hold=h,s.dist=x,s.early=x/mn,s.yawT=o,s.tx=-Math.sin(o),s.tz=-Math.cos(o),s.markX=i.x+p*Math.cos(i.yaw)+u*x,s.markZ=i.z-p*Math.sin(i.yaw)+d*x,s.landX=Eh+u*x,s.landZ=Th+d*x,r&&r!==s.edge&&Object.assign(s.edge,r),!0}function ng(){return{valid:!1,lam:1,hold:0,err:0,short:0,yawT:0}}function sg(s,t,e,i,n){s.valid=!1;let r=ig(n,i),a=je(r-t.yaw),o=Math.abs(a);if(a*i>0||o<.35||o>Di.maxTurn)return!1;let l=eg(n.kind),c=-i,h=x=>{let p=hf(t,e,i,x,r,i,c);return p<0?NaN:(s.hold=p,(Eh-n.qx)*n.nx+(Th-n.qz)*n.nz-l)},u=h(1);if(u!==u)return!1;if(s.err=u,s.yawT=r,s.lam=1,s.short=0,u>=0)return s.valid=!0,!0;let d=Di.lamMin,m=1,f=h(d);if(f!==f)return!1;if(f<0)return s.lam=d,s.short=-f,s.valid=!0,!0;for(let x=0;x<9;x++){let p=(d+m)*.5;h(p)>=0?d=p:m=p}return s.lam=d,h(d),s.valid=!0,!0}function rg(s,t,e,i,n=0,r=0,a=1){cf(s,t,1.5);for(let o=0;o<n-1e-9;o+=Di.dt)ta(r,!1,Di.dt,a);for(let o=0;o<240&&!(o>2&&Qm());o++)ta(0,!1,Di.dt);return-i*je(bi-e)>=0}function ag(s,t,e,i,n){return je(n-s.yaw)*e>0?0:hf(s,t,e,i,n,e,-e)}function og(){return{valid:!1,pole:-1,side:0,early:0,off:0,Ra:0,x:0,z:0,r:0}}function lg(s,t,e,i){s.valid=!1;let n=t.obstacles,r=e.yaw,a=-Math.sin(r),o=-Math.cos(r),l=Math.cos(r),c=-Math.sin(r),h=i.flatSegments(),u=e.def.rearAxleToHitch,d=i.def.hitchToWork,m=u+d,f=Math.max(Math.abs(e.v),1.5),x=Di.reach;for(let p=0;p<n.length;p++){let g=n[p],y=g.x-e.x,M=g.z-e.z,_=y*a+M*o,w=y*l+M*c;if(_<-2||_>x)continue;let b=w>0?1:-1,v=Math.abs(b>0?h[h.length-1].b:h[0].a),S=g.keepR-Dn.ringOverlap,E;if(i.trailed){let P=S+v,C=P*P+d*d-u*u;if(C<=0)continue;E=Math.sqrt(C)}else{let P=S*S-m*m;if(P<=0)continue;E=v+Math.sqrt(P)}if(E<e.minRadius(0)*1.02||Math.abs(w)>E+6)continue;let T=e.def.steerRate/(1+f/15*(f/15)),R=f*(.1+.5*Math.abs(e.steerFor(1/E))/T);x=_,s.valid=!0,s.pole=p,s.side=b,s.Ra=E,s.off=Math.abs(w)-E,s.early=(_-R)/f,s.x=g.x,s.z=g.z,s.r=g.keepR}return s.valid}var qi={soft:{capE:.9,capPsi:Math.sin(8*Math.PI/180),Ld:4.5,trim:.3,inLo:.1,inHi:.3,orbE:1,orbPsi:Math.sin(16*Math.PI/180),orbAhead:14,orbIn:1.2,orbOut:2,landE:2.5,landPsi:Math.sin(22*Math.PI/180),landTrim:.55,rise:.22},gps:{capE:2.5,capPsi:Math.sin(25*Math.PI/180),Ld:3.6,trim:.75,inLo:.35,inHi:.7,orbE:2.2,orbPsi:Math.sin(28*Math.PI/180),orbAhead:22,orbIn:2,orbOut:4,landE:0,landPsi:0,landTrim:.75,rise:.15},zeta:1,lockout:.35,hyst:1.6,orbitHold:.14,landMemory:3,orbitFb:.55,turnIn:!0,tiHold:.12,tiLate:1.5,tiEarly:2.5,tiGrace:.5,tiInsist:.8},Rh=class{constructor(t){this.field=t,this.mode="soft",this.fit=new xh(t),this.sense=dh(),this._edge=uf(),this._shape=ng(),this.state={engaged:!1,side:"L",kind:"line",error:0,strength:0,dev:0,tracking:!1,ready:!1,turnIn:0,key:0,ring:-1},this.reset()}reset(){this.fit.reset(),this._slid=0,this._lock=0,this._orbAbeam=!1,this._inSign=0,this._inT=99,this._orbJoined=!1,this._orbHold=0,this._orbPole=-1,this._orbLatch=!1,this._cmd=0,this._side="",this._kind="",this._ti=0,this._cap=1,this._tiDir=0,this._tiLam=1,this._tiYaw=0,this._tiT=0,this._tiHeld=0,this._tiSign=0,this._tiTried=!1,this._tiAgo=9,this._tiLast=0,this.state.turnIn=0;let t=this.state;t.engaged=!1,t.strength=0,t.error=0,t.dev=0,t.tracking=!1}_turnIn(t,e,i,n,r){let a=qi,o=t>.5?1:t<-.5?-1:0;if(this._cap=1,this._tiAgo+=r,(o===0||o!==this._tiSign)&&(this._ti>0&&(this._tiAgo=0,this._tiLast=this._tiDir),this._tiSign=o,this._tiHeld=0,this._ti=0,this._tiTried=o!==0&&o===this._tiLast&&this._tiAgo<a.tiInsist,o===0))return t;if(this._tiHeld+=r,!n||!i.working)return this._ti=0,t;if(this._ti===0){if(this._tiTried||this._tiHeld<a.tiHold)return t;this._tiTried=!0;for(let c=0;c<2;c++){let h=(c?this.sense.R:this.sense.L).line,u=Math.abs(h.dev);if(h.valid&&u>.35&&u<2.8&&Math.abs(h.sinPsi)<.5)return t}let l=this._shape;if(!df(this._edge,this.field,e,i)||!sg(l,e,i,o,this._edge)||l.err>a.tiLate||l.short>a.tiEarly)return t;this._ti=1,this._tiDir=o,this._tiLam=l.lam,this._tiYaw=l.yawT,this._tiT=l.hold+1,this._kind!=="orbit"&&(this.state.strength=0)}if(this._ti===1){if(this._tiT-=r,this._tiT<0)return this._ti=0,t;if(!rg(e,i,this._tiYaw,this._tiDir))return this._cap=this._tiLam,t;this._ti=2,this._tiT=a.tiGrace}return this._tiT-=r,this._tiT<0?(this._ti=0,t):0}step(t,e,i,n){let r=this.state,a=this.mode;r.landed=a!=="off"&&!t.pilot&&this.fit.hold(t,e,n)&&this.fit.landed;let o=a==="gps"?qi.gps:qi.soft,l=this._kind==="orbit"&&r.strength>.3,c=Jt(+t.steer||0,-1,1);e.loose?this._slid=Qr.after:this._slid>0&&(this._slid-=n),t.slideGain=this.fit.step(e,i,c,!!t.hand,a!=="off"&&!t.pilot,n);let h=!e.loose&&this._slid>0&&a!=="off",u=h?Math.max(o.capE,Qr.catchE):o.capE,d=h?Math.max(o.capPsi,Qr.catchPsi):o.capPsi,m=fh(this.field,e,i,Math.max(u*qi.hyst,o.landE+.3),this.sense,l?this._orbPole:-1,l?this._side==="R"?1:0:-1),f=Jt(+t.steer||0,-1,1),x=a!=="off"&&e.v>.5&&!t.pilot&&!e.loose&&!t.hand,p=qi.turnIn?this._turnIn(f,e,i,x&&!l,n):f,g=Math.abs(p),y=null,M="",_=!1,w=!1,b=-1;for(let A=0;A<2;A++){let D=A?"R":"L",F=m[D].orbit;if(!F.valid)continue;let q=this._kind==="orbit"&&this._orbPole===F.pole&&r.strength>.3,B=Math.sqrt(Math.max(0,F.r*F.r-F.ahead*F.ahead))-F.Ra,X=F.ahead>0&&F.r>F.Ra,O=B>-o.orbIn&&B<o.orbOut,U=Math.abs(e.steer)/e.soilFactor()<1.5*Math.abs(e.steerFor(F.kff))+.03,Z=q?Math.abs(F.eR)<3.5&&Math.abs(F.sinPsi)<.5||X&&F.ahead<o.orbAhead*1.3&&B>-2.5&&B<4.5:(Math.abs(F.dev)<o.orbE||Math.abs(F.eR)<o.orbE)&&Math.abs(F.sinPsi)<o.orbPsi||X&&U&&O&&F.ahead<o.orbAhead;Z&&x&&!q&&(b=F.pole);let nt=p*F.c;nt>.12&&(w=!0);let Y=nt>.12&&(q||this._orbHold>=qi.orbitHold)||a==="gps"&&q&&this._orbLatch&&nt>-.1;Z&&Y&&(!y||Math.abs(F.eR)<Math.abs(y.eR))&&(y=F,M=D,_=!0)}this._orbHold=w?this._orbHold+n:0;let v=null,S="",E=!1;g>.3?(this._inSign=p>0?1:-1,this._inT=0):this._ti===2?(this._inSign=this._tiDir,this._inT=0):this._inT+=n;for(let A=0;A<2;A++){let D=A?"R":"L",F=m[D].line;F.valid&&(!v||Math.abs(F.dev)<Math.abs(v.dev)*(this._side===S?.6:1))&&(v=F,S=D)}if(!y&&v){let A=this._kind!=="orbit"&&this._side===S&&r.strength>.3,D=A?qi.hyst:1;Math.abs(v.eR)<u*D&&Math.abs(v.sinPsi)<d*D&&Math.abs(v.dev)<u*D?(y=v,M=S):v.eR*v.sinPsi<0&&Math.abs(v.eR)<o.landE&&Math.abs(v.sinPsi)<o.landPsi&&Math.abs(v.sinPsi)>Math.abs(v.eR)/16&&(A||this._inT<qi.landMemory&&this._inSign*v.eR<0)&&(y=v,M=S,E=!0)}g>o.inHi&&!_?this._lock=qi.lockout:this._lock>0&&(this._lock-=n);let T=0;x&&y&&(_?T=1:(this._lock<=0||E)&&(T=1-Xi(o.inLo,o.inHi,g)));let R=y?_?"orbit":y.kind:this._kind,P=y?M:this._side;y&&r.strength>0&&(R!==this._kind||P!==this._side)&&R==="orbit"!=(this._kind==="orbit")&&(r.strength=0);let C=r.strength;r.strength+=(T-C)*Zs(n,T>C?_||E?.1:o.rise:this._kind==="orbit"?.12:.05),r.strength<.001&&T===0&&(r.strength=0);let k=p;if(y){let A=o.Ld,D=(_?.3:.6)*A,F=Jt(y.eR,-D,D)/(A*A)+2*qi.zeta*y.sinPsi/A,q=y.kff-(_?Jt(F,-qi.orbitFb*Math.abs(y.kff),qi.orbitFb*Math.abs(y.kff)):F);if(_){(this._kind!=="orbit"||this._orbPole!==y.pole)&&(this._orbJoined=!1,this._orbAbeam=!1);let U=Math.abs(e.v),Z=e.def.steerRate/(1+U/15*(U/15)),nt=U*(.1+.5*Math.abs(e.steerFor(y.kff))/Z),Y=Math.abs(y.sinT)*14>y.dT,st=Y?y.ahead:y.dT;y.ahead>0&&y.r>y.Ra+.02&&st>.5*nt||(this._orbJoined=!0),this._orbJoined||(q=y.kff*(1-Xi(.5*nt,1.5*nt,st))-(Y?0:Jt(2*qi.zeta*y.sinT/A,-.07,.07)))}let B=e.lockAt(e.v),X=e.steerFor(q)/B,O=E?o.landTrim:h?Math.max(o.trim,Qr.trim):o.trim;this._cmd=_?Jt(X,-1,1):Jt(X,-O,O),this._side=M,this._kind=_?"orbit":y.kind,_&&(this._orbPole=y.pole,this._orbLatch=!0)}else r.strength===0&&(this._kind="",this._side="",this._orbLatch=!1);!_&&this._kind==="orbit"&&a!=="gps"&&(this._orbLatch=!1),r.strength>0?(this._kind==="orbit"?k=p+(this._cmd-p)*r.strength:k=Jt(p+this._cmd*r.strength,-1,1),t.steer=k,t.analog=!0):this._ti===2&&(t.steer=k),this._ti===1&&!_&&(t.cap=this._cap),_&&(this._ti=0),r.turnIn=this._ti,r.key=f>.5?1:f<-.5?-1:0,r.ring=b;let I=A=>A.valid&&Math.abs(A.dev)<2,N=_?y:v||(I(m.L.orbit)?m.L.orbit:I(m.R.orbit)?m.R.orbit:null);return r.engaged=r.strength>.5,r.ready=a!=="off"&&!!y,r.tracking=!!N&&Math.abs(N.dev)<1.5,N?(r.side=_?M:v?S:N===m.L.orbit?"L":"R",r.kind=N.kind,r.error=N.eTip,r.dev=N.dev):(r.error=0,r.dev=0),k}};var Qs={lineLen:20,lineTol:.45,streakAt:.8,orbitTouch:1.2,orbitKeep:4,ringBand:.75,cornerR:3,cornerRun:12,cornerLeave:14,driftTurn:1.9,driftFrom:9,driftTo:20,driftTol:.8,driftWait:6},mf=[.25,.5,.75,.9];var gf=s=>s>=.92?"PERFECT":s>=.78?"GREAT":s>=.55?"GOOD":"OK",Ch=class{constructor(t){this.field=t,this.stats={area:0,overlapArea:0,efficiency:1,lineAccuracy:1,streak:0,bestStreak:0,multiplier:1,points:0,corners:0,orbits:0,time:0,distance:0,lines:0,bumps:0,drifts:0};let e=t,i=e.cell,n=Qs.cornerR,r=e.edges,a=r.length;this.corners=e.def.polygon.map(([o,l],c)=>{let h=r[c],u=r[(c+a-1)%a],d=[],m=Math.max(0,Math.floor((o-2*n-e.minX)/i)),f=Math.min(e.nx-1,Math.ceil((o+2*n-e.minX)/i)),x=Math.max(0,Math.floor((l-2*n-e.minZ)/i)),p=Math.min(e.nz-1,Math.ceil((l+2*n-e.minZ)/i));for(let g=x;g<=p;g++)for(let y=m;y<=f;y++){let M=e.minX+(y+.5)*i,_=e.minZ+(g+.5)*i,w=-((M-h.x0)*h.nx+(_-h.z0)*h.nz),b=-((M-u.x0)*u.nx+(_-u.z0)*u.nz);w>0&&w<n&&b>0&&b<n&&e.state[g*e.nx+y]===ri&&d.push(g*e.nx+y)}return{x:o,z:l,cells:d,eA:h,eB:u,done:d.length===0,sum:[0,0],len:[0,0],at:[-9,-9],best:[1/0,1/0],filled:!1}}),this.orb=e.obstacles.map(o=>{let l=[],c=o.keepR+Qs.ringBand,h=Math.max(0,Math.floor((o.x-c-e.minX)/i)),u=Math.min(e.nx-1,Math.ceil((o.x+c-e.minX)/i)),d=Math.max(0,Math.floor((o.z-c-e.minZ)/i)),m=Math.min(e.nz-1,Math.ceil((o.z+c-e.minZ)/i));for(let f=d;f<=m;f++)for(let x=h;x<=u;x++)Math.hypot(e.minX+(x+.5)*i-o.x,e.minZ+(f+.5)*i-o.z)<c&&e.state[f*e.nx+x]===ri&&l.push(f*e.nx+x);return{ang:0,last:0,on:!1,gap:0,started:!1,n:0,k:0,dev:new Float32Array(1024),cells:l}}),this.reset()}reset(){let t=this.stats;t.area=0,t.overlapArea=0,t.efficiency=1,t.lineAccuracy=1,t.streak=0,t.bestStreak=0,t.multiplier=1,t.points=0,t.corners=0,t.orbits=0,t.time=0,t.distance=0,t.lines=0,t.bumps=0,t.drifts=0,this._dr={on:!1,turn:0,last:0,wait:0,d:0,sum:0,len:0,x:0,z:0},this._workD=0,this._lineD=0,this._lineGap=0,this._lineAbs=0,this._lineSigned=0,this._qSum=0,this._qLen=0,this._mile=0,this._cornerT=0;for(let e of this.corners)e.done=e.cells.length===0,e.filled=!1,e.sum[0]=e.sum[1]=e.len[0]=e.len[1]=0,e.at[0]=e.at[1]=-9,e.best[0]=e.best[1]=1/0;for(let e of this.orb)e.ang=0,e.on=!1,e.gap=0,e.n=0,e.k=0,e.started=!1}_endLine(t,e,i,n){let r=Qs,a=this.stats;if(this._lineD>=(n?r.lineLen*.5:r.lineLen)){let o=this._lineAbs/this._lineD,l=Jt(1-o/r.lineTol,0,1);this._qSum+=l*this._lineD,this._qLen+=this._lineD,a.lineAccuracy=this._qSum/this._qLen,a.lines++,l>=r.streakAt?(a.streak++,a.streak>a.bestStreak&&(a.bestStreak=a.streak)):a.streak=0,a.multiplier=1+Math.min(a.streak,10)*.1,a.points+=Math.round(40*l*a.multiplier),t.push({type:"line",x:e,z:i,quality:l,error:this._lineSigned/this._lineD,streak:a.streak}),this._lineD=0,this._lineAbs=0,this._lineSigned=0}else n&&(this._lineD=0,this._lineAbs=0,this._lineSigned=0)}step(t,e,i){let n=this.stats,r=this.field,a=t.vehicle,o=t.implement,l=Qs;n.time+=e;let c=Math.abs(a.v)*e;n.distance+=c,(t.fresh||t.overlap)&&(n.area+=t.fresh,n.overlapArea+=t.overlap,n.efficiency=n.area/(n.area+n.overlapArea||1),n.points+=t.fresh*n.multiplier);let h=o.working,u=t.assist.sense,d=null;if(h&&Math.abs(a.slide)<.12){let y=u.L.line,M=u.R.line;y.valid&&Math.abs(y.dev)<1&&(d=y),M.valid&&Math.abs(M.dev)<1&&(!d||Math.abs(M.dev)<Math.abs(d.dev))&&(d=M)}d?(this._lineD+=c,this._lineAbs+=Math.abs(d.dev)*c,this._lineSigned+=d.dev*c,this._lineGap=0,this._lineD>=l.lineLen&&this._endLine(i,o.x,o.z,!1)):this._lineD>0&&(this._lineGap+=e,(this._lineGap>.6||!h)&&this._endLine(i,o.x,o.z,!0)),this._drift(d,a,o,c,e,i);let m=r.obstacles;for(let y=0;y<m.length;y++){let M=m[y],_=this.orb[y],w=a.x-M.x,b=a.z-M.z;if(!_.on&&w*w+b*b>1600)continue;let v=u.L.orbit.valid&&u.L.orbit.pole===y?u.L.orbit:u.R.orbit.valid&&u.R.orbit.pole===y?u.R.orbit:null,S=v?Math.abs(v.dev):1/0,E=_.on||(M.x-o.x)*-Math.sin(o.yaw)+(M.z-o.z)*-Math.cos(o.yaw)<a.def.rearAxleToHitch+o.def.hitchToWork+1,T=h&&E&&(_.on?S<l.orbitKeep:S<l.orbitTouch),R=Math.atan2(b,w);T?(_.on?_.ang+=je(R-_.last):(_.on=!0,_.ang=0,_.n=0,_.k=0,_.started=!1),_.gap=0,(_.k++&3)===0&&_.n<_.dev.length&&(_.dev[_.n++]=S),!_.started&&Math.abs(_.ang)>.5&&(_.started=!0,i.push({type:"orbit-start",x:M.x,z:M.z,pole:y})),Math.abs(_.ang)>=2*Math.PI+1.2&&this._endOrbit(y,i)):_.on&&(_.gap+=e,_.ang+=je(R-_.last),_.gap>.5&&this._endOrbit(y,i)),_.last=R}this._cornerT-=e;let f=this._cornerT<=0;f&&(this._cornerT=.25);let x=o.flatSegments(),p=Math.cos(o.yaw),g=-Math.sin(o.yaw);for(let y=0;y<this.corners.length;y++){let M=this.corners[y];if(M.done)continue;let _=o.x-M.x,w=o.z-M.z,b=_*_+w*w;if(b>1600){M.filled&&f&&this._cornerDone(M,1,i);continue}if(h&&c>0)for(let v=0;v<2;v++){let S=v?x[x.length-1].b:x[0].a,E=o.x+S*p,T=o.z+S*g;for(let R=0;R<2;R++){let P=R?M.eB:M.eA,C=R?P.len-((E-P.x0)*P.dx+(T-P.z0)*P.dz):(E-P.x0)*P.dx+(T-P.z0)*P.dz;if(C<-1.5||C>l.cornerRun)continue;let k=Math.abs((E-P.x0)*P.nx+(T-P.z0)*P.nz-.1);k<1.5&&(n.time-M.at[R]>1&&this._cornerVisit(M,R),M.sum[R]+=k*c,M.len[R]+=c,M.at[R]=n.time)}}if(f){if(!M.filled){let v=0;for(let S=0;S<M.cells.length;S++)r.state[M.cells[S]]===ri&&v++;v<=M.cells.length*.03&&(M.filled=!0)}M.filled&&(!h||b>l.cornerLeave*l.cornerLeave)&&this._cornerDone(M,1,i)}}for(;this._mile<mf.length&&r.progress>=mf[this._mile];)i.push({type:"milestone",x:a.x,z:a.z,pct:Math.round(mf[this._mile]*100)}),this._mile++}_cornerDone(t,e,i){let n=this.stats;t.done=!0,this._cornerVisit(t,0),this._cornerVisit(t,1);let r=Math.min(t.best[0],t.best[1])===1/0?null:Math.min(t.best[0],t.best[1]),a=r===null?.25:Jt(1-(r-.05)/.45,0,1),o=e*(.3+.7*a);n.corners++,n.points+=Math.round(100*o*n.multiplier),i.push({type:"corner",x:t.x,z:t.z,quality:o,label:gf(o),fill:e,flush:r})}_cornerVisit(t,e){if(t.len[e]>=4){let i=t.sum[e]/t.len[e];i<t.best[e]&&(t.best[e]=i)}t.sum[e]=0,t.len[e]=0}_drift(t,e,i,n,r,a){let o=Qs,l=this._dr,c=this.stats,h=e.course;if(e.loose&&Math.abs(e.slide)>.2){l.on?l.turn+=je(h-l.last):(l.on=!0,l.turn=0),l.last=h,l.wait=0;return}if(l.on&&!e.loose&&(l.on=!1,Math.abs(l.turn+je(h-l.last))>=o.driftTurn&&(l.wait=o.driftWait,l.d=l.sum=l.len=0,l.x=i.x,l.z=i.z)),l.wait<=0||(l.wait-=r,t&&(l.d+=n),t&&l.d>o.driftFrom&&(l.sum+=Math.abs(t.dev)*n,l.len+=n),l.d<o.driftTo))return;let u=l.sum/l.len,d=Jt(1-u/o.driftTol,0,1);l.wait=0,!(d<.55)&&(c.drifts++,c.points+=Math.round(80*d*c.multiplier),a.push({type:"drift",x:i.x,z:i.z,quality:d,label:gf(d),turn:Math.abs(l.turn),error:u}))}finalCorners(t){let e=this.field;for(let i of this.corners){if(i.done)continue;let n=0;for(let a=0;a<i.cells.length;a++)e.state[i.cells[a]]===ri&&n++;let r=1-n/i.cells.length;if(r<.4){i.done=!0;continue}this._cornerDone(i,i.filled?1:r,t)}}_endOrbit(t,e){let i=this.orb[t],n=this.field.obstacles[t],r=this.stats,a=this.field,o=Math.abs(i.ang)/(2*Math.PI);if(o>=.4&&i.n>4){let l=i.dev.subarray(0,i.n).slice().sort(),c=0,h=0,u=Math.max(1,Math.floor(i.n*.8));for(let _=0;_<i.n;_++)c+=l[_]*l[_],_<u&&(h+=l[_]*l[_]);let d=Math.sqrt(c/i.n),m=Math.sqrt(h/u),f=o>=.97,x=Jt(1-(m-.03)/.5,0,1),p=Jt(1-d/1.2,0,1),g=1;if(i.cells.length){let _=0;for(let w=0;w<i.cells.length;w++)a.state[i.cells[w]]===ri&&_++;g=1-_/i.cells.length}let y=Jt((g-.85)/.145,0,1),M=f?.45*x+.35*y+.2*p:.7*x+.3*p;f&&r.orbits++,r.points+=Math.round(300*M*Math.min(1,o)*r.multiplier),e.push({type:"orbit",x:n.x,z:n.z,pole:t,quality:M,label:f?gf(M):"ARC",turns:Math.min(1,o),rms:d,ring:g})}i.on=!1,i.ang=0,i.gap=0,i.started=!1,i.n=0}};var xs=25,Ph=class{constructor(t){this.field=t,this._cool=0,this.contact=!1}reset(){this._cool=0,this.contact=!1}step(t,e,i,n){let r=this.field.obstacles,a=t.def;this._cool>0&&(this._cool-=i);let o=!1,l=0,c=0,h=0,u=t.yaw,d=-Math.sin(u),m=-Math.cos(u),f=t.course,x=-Math.sin(f),p=-Math.cos(f),g=a.width*.5,y=a.wheelbase+a.frontOverhang-g,M=Math.min(0,g-a.rearAxleToHitch);for(let v=0;v<r.length;v++){let S=r[v],E=S.x-t.x,T=S.z-t.z;if(E*E+T*T>1600)continue;{let Y=Jt(E*d+T*m,M,y),st=t.x+d*Y,xt=t.z+m*Y,Et=st-S.x,lt=xt-S.z,ct=Math.hypot(Et,lt),_t=S.towerR+g-ct;if(_t>0&&ct>1e-6){let yt=Et/ct,Ut=lt/ct;t.x+=yt*_t,t.z+=Ut*_t;let kt=-(x*yt+p*Ut)*t.v,It=Y*(m*yt-d*Ut);Math.abs(It)>.5&&(t.yaw+=Jt(.3*_t/It,-.02,.02)),kt>0&&(t.v*=Math.max(0,1-4*i*Math.min(1,kt/Math.max(.5,Math.abs(t.v))))),o=!0,l=Math.max(l,kt),c=st,h=xt}}let R=e.flatSegments(),P=R[0].a,C=R[R.length-1].b,k=e.def.transportWidth*.5;P>-k&&(P=-k),C<k&&(C=k);let I=e.trailed?e.yaw:t.yaw,N=Math.cos(I),A=-Math.sin(I),D,F;if(e.trailed)D=e.x,F=e.z;else{let Y=a.rearAxleToHitch+e.def.hitchToWork;D=t.x-d*Y,F=t.z-m*Y}let q=Jt((S.x-D)*N+(S.z-F)*A,P,C),B=D+N*q,X=F+A*q,O=B-S.x,U=X-S.z,Z=Math.hypot(O,U),nt=S.towerR+.3-Z;if(nt>0&&Z>1e-6){let Y=O/Z,st=U/Z,xt=B-t.x,Et=X-t.z,lt=t.yawRate,ct=x*t.v+lt*Et,_t=p*t.v-lt*xt,yt=-(ct*Y+_t*st),Ut=Et*Y-xt*st,kt=0;Math.abs(Ut)>1.5&&(kt=Jt(.6*nt/Ut,-.012,.012),t.yaw+=kt);let It=nt-kt*Ut;t.x+=Y*It,t.z+=st*It,e.trailed&&(e.x+=Y*nt,e.z+=st*nt),yt>0&&(t.v*=Math.max(0,1-3*i)),o=!0,l=Math.max(l,yt),c=B,h=X}}o&&!this.contact&&this._cool<=0&&l>.3&&(n.push({type:"bump",x:c,z:h,speed:l}),this._cool=.5),this.contact=o;let _=this.field.bounds,w=0,b=0;if(t.x<_.minX-xs?w=_.minX-xs-t.x:t.x>_.maxX+xs&&(w=_.maxX+xs-t.x),t.z<_.minZ-xs?b=_.minZ-xs-t.z:t.z>_.maxZ+xs&&(b=_.maxZ+xs-t.z),w!==0||b!==0){let v=1-Math.exp(-5*i),S=Math.hypot(w,b);t.x+=w*v,t.z+=b*v;let E=-(x*w+p*b)/S*Math.sign(t.v||1);E>0&&(t.v*=Math.max(0,1-Math.min(1,S/4)*5*i*E))}}};var cg=["off","soft","gps"],QM=1.1,xf=class{constructor(){this.reset()}reset(){this.cap=1024,this.n=0,this.steps=0,this.dt=Qd,this.at=new Uint32Array(this.cap),this.thr=new Float32Array(this.cap),this.steer=new Float32Array(this.cap),this.brake=new Float32Array(this.cap),this.flags=new Uint8Array(this.cap),this.teleports=[]}push(t,e,i,n){let r=this.n-1;if(r<0||this.thr[r]!==t||this.steer[r]!==e||this.brake[r]!==i||this.flags[r]!==n){if(this.n>=this.cap){let o=this.cap*2;for(let l of["at","thr","steer","brake","flags"]){let c=new this[l].constructor(o);c.set(this[l]),this[l]=c}this.cap=o}let a=this.n++;this.at[a]=this.steps,this.thr[a]=t,this.steer[a]=e,this.brake[a]=i,this.flags[a]=n}this.steps++}get duration(){return this.steps*this.dt}get bytes(){return this.n*17+this.teleports.length*32}},Lo=class{constructor({fieldDef:t,tractorDef:e,implementDef:i,record:n=!0}){this.fieldDef=t,this.tractorDef=e,this.implementDef=i,this.vehicle=new To(e),this.implement=new Ks(i),this.field=new gh(t),this.assist=new Rh(this.field),this.score=new Ch(this.field),this.collider=new Ph(this.field),this.events=[],this.strokes=[],this.recorder=n?new xf:null,this.loadScale=Jt(i.minPower/e.power*QM,0,3),this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,hand:!1,cap:1},this._ctx={vehicle:this.vehicle,implement:this.implement,assist:this.assist,field:this.field,fresh:0,overlap:0},this._pendFold=!1,this._pendLower=!1;let r=this,a=this.implement,o=this.vehicle,l=Ks.prototype,c=To.prototype;a.toggleFold=()=>{r._pendFold=!r._pendFold},a.toggleLower=()=>{r._pendLower=!r._pendLower},a.setFold=h=>{!!h!=!!(a.targetUnfold^(r._pendFold?1:0))&&(r._pendFold=!r._pendFold)},a.setLower=h=>{!!h!=!!(a.targetLower^(r._pendLower?1:0))&&(r._pendLower=!r._pendLower)},o.reset=h=>{c.reset.call(o,h),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"vehicle",x:h.x,z:h.z,yaw:h.yaw||0})},a.reset=h=>{l.reset.call(a,h||o),r.assist.reset(),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"implement"})},this.reset()}reset(){this._quiet=!0,this.field.reset(),this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle),this._quiet=!1,this.assist.reset(),this.score.reset(),this.collider.reset(),this.events.length=0,this.strokes.length=0,this.time=0,this.stepCount=0,this.finished=!1,this._finCheck=0,this._freshT=0,this._pendFold=!1,this._pendLower=!1,this.recorder&&this.recorder.reset()}toggleFold(){this.implement.toggleFold()}toggleLower(){this.implement.toggleLower()}respawn(){this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle)}step(t,e=Qd){let i=this._c,n=this.implement,r=this.vehicle,a=this.events;i.throttle=Math.fround(Jt(+t.throttle||0,-1,1)),i.steer=Math.fround(Jt(+t.steer||0,-1,1)),i.brake=Math.fround(Jt(+t.brake||0,0,1)),i.boost=!!t.boost,i.analog=!!t.analog,i.pilot=!!t.pilot,i.hand=!!t.hand,i.cap=1;let o=this._pendFold!==!!t.fold,l=this._pendLower!==!!t.lower;this._pendFold=!1,this._pendLower=!1,this.recorder&&(this.recorder.steps===0&&(this.recorder.dt=e),this.recorder.push(i.throttle,i.steer,i.brake,(i.boost?1:0)|(o?2:0)|(l?4:0)|(i.analog?8:0)|Math.max(0,cg.indexOf(this.assist.mode))<<4|(i.pilot?64:0)|(i.hand?128:0))),o&&Ks.prototype.toggleFold.call(n),l&&Ks.prototype.toggleLower.call(n),r.soil=Math.min(1,n.load*this.loadScale)*Math.min(1,n.def.width/12),this.assist.step(i,r,n,e),r.step(i,n.load*this.loadScale,e),this.collider.step(r,n,e,a),n.step(r,i,e,a);let c=0,h=0,u=n.strokes();if(u.length){let m=n._cutSegs,f=m[0].a,x=m[m.length-1].b,p=this.field.passEdges;for(let g=0;g<u.length;g++){let y=u[g],M=this.field.paint(y);c+=M.fresh,h+=M.overlap,y.a===f&&(y.s0===0&&p.add(y.passId,0,y.l0.x,y.l0.z,0,!0),p.add(y.passId,0,y.l1.x,y.l1.z,y.s1,!1)),y.b===x&&(y.s0===0&&p.add(y.passId,1,y.r0.x,y.r0.z,0,!0),p.add(y.passId,1,y.r1.x,y.r1.z,y.s1,!1)),this.strokes.push(y)}}let d=this._ctx;if(d.fresh=c,d.overlap=h,!this.finished){this.score.step(d,e,a);for(let m=a.length-1;m>=0&&a[m].type==="bump"&&!a[m]._n;m--)a[m]._n=1,this.score.stats.bumps++;if(c>0?this._freshT=0:this._freshT+=e,this.field.progress>=.995&&(this._freshT>.4||this.field.remaining===0)&&--this._finCheck<=0&&(this._finCheck=24,this.field.canFinish())){let m=this.field.remainingArea;this.score.finalCorners(a);let f=this.field.finishSlivers();for(let x=0;x<f.length;x++)f[x].def=this.implementDef,this.strokes.push(f[x]);this.score.stats.area+=m,this.finished=!0,a.push({type:"complete",x:r.x,z:r.z,stats:{...this.score.stats},slivers:m})}}this.time+=e,this.stepCount++}makeReplay(){return new vf(this)}},vf=class{constructor(t){let e=t.recorder;this.rec=e,this.sim=new Lo({fieldDef:t.fieldDef,tractorDef:t.tractorDef,implementDef:t.implementDef,record:!1}),this.total=e.steps,this.dt=e.dt,this.duration=e.steps*e.dt,this._i=0,this._k=0,this._t=0,this._acc=0,this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,hand:!1,fold:!1,lower:!1}}get vehicle(){return this.sim.vehicle}get implement(){return this.sim.implement}get field(){return this.sim.field}get assist(){return this.sim.assist}get score(){return this.sim.score}get events(){return this.sim.events}get strokes(){return this.sim.strokes}get time(){return this.sim.time}get finished(){return this.sim.finished}get done(){return this._i>=this.total}get progress(){return this.total?this._i/this.total:1}step(t){this._acc+=t;let e=this.rec,i=this.sim,n=this._c;for(;this._acc>=this.dt-1e-12&&this._i<this.total;){for(this._acc-=this.dt;this._t<e.teleports.length&&e.teleports[this._t].step===this._i;){let l=e.teleports[this._t++];l.kind==="vehicle"?i.vehicle.reset(l):i.implement.reset(i.vehicle)}for(;this._k+1<e.n&&e.at[this._k+1]<=this._i;)this._k++;let r=this._k,a=e.flags[r],o=e.at[r]===this._i;n.throttle=e.thr[r],n.steer=e.steer[r],n.brake=e.brake[r],n.boost=!!(a&1),n.fold=!!(a&2),n.lower=!!(a&4),n.analog=!!(a&8),n.pilot=!!(a&64),n.hand=!!(a&128),i.assist.mode=cg[a>>4&3],i.step(n,this.dt),this._i++}this._i>=this.total&&(this._acc=0)}};var oi=s=>(s%=Zn,s<0?s+Zn:s);function t2(s,t,e){let i=Math.sin(t),n=Math.sin(e),r=Math.cos(t),a=Math.cos(e),o=Math.cos(t-e),l=[],c=2+s*s-2*o+2*s*(i-n);if(c>=0){let u=Math.atan2(a-r,s+i-n);l.push(["L",oi(-t+u),"S",Math.sqrt(c),"L",oi(e-u)])}if(c=2+s*s-2*o+2*s*(n-i),c>=0){let u=Math.atan2(r-a,s-i+n);l.push(["R",oi(t-u),"S",Math.sqrt(c),"R",oi(-e+u)])}if(c=-2+s*s+2*o+2*s*(i+n),c>=0){let u=Math.sqrt(c),d=Math.atan2(-r-a,s+i+n)-Math.atan2(-2,u);l.push(["L",oi(-t+d),"S",u,"R",oi(-oi(e)+d)])}if(c=s*s-2+2*o-2*s*(i+n),c>=0){let u=Math.sqrt(c),d=Math.atan2(r+a,s-i-n)-Math.atan2(2,u);l.push(["R",oi(t-d),"S",u,"L",oi(e-d)])}let h=(6-s*s+2*o+2*s*(i-n))/8;if(Math.abs(h)<=1){let u=oi(Zn-Math.acos(h)),d=oi(t-Math.atan2(r-a,s-i+n)+u/2);l.push(["R",d,"L",u,"R",oi(t-e-d+u)])}if(h=(6-s*s+2*o+2*s*(n-i))/8,Math.abs(h)<=1){let u=oi(Zn-Math.acos(h)),d=oi(-t-Math.atan2(r-a,s+i-n)+u/2);l.push(["L",d,"R",u,"L",oi(oi(e)-t-d+u)])}return l}var Ih=class s{constructor(t,e,i){this.x=t,this.z=e,this.yaw=i,this.prims=[]}line(t,e=!1){return t<=1e-6?this:(this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:t,dir:0,r:1/0,work:e}),this.x-=Math.sin(this.yaw)*t,this.z-=Math.cos(this.yaw)*t,this)}arc(t,e,i,n=!1){if(i<=1e-6)return this;let r=Math.cos(this.yaw),a=-Math.sin(this.yaw),o=this.x+t*e*r,l=this.z+t*e*a;return this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:e*i,dir:t,r:e,cx:o,cz:l,phi0:Math.atan2(this.z-l,this.x-o),work:n}),this.yaw-=t*i,this.x=o-t*e*Math.cos(this.yaw),this.z=l+t*e*Math.sin(this.yaw),this}dubinsTo(t,e,i,n,r){let a=this.x,o=-this.z,l=this.yaw+Math.PI/2,c=t,h=-e,u=i+Math.PI/2,d=c-a,m=h-o,f=Math.hypot(d,m),x=Math.atan2(m,d),p=t2(f/n,oi(l-x),oi(u-x)),g=null,y=1/0;for(let M of p){let _=new s(this.x,this.z,this.yaw),w=0;for(let v=0;v<6;v+=2){let S=M[v],E=M[v+1];w+=E*n,S==="S"?_.line(E*n):_.arc(S==="R"?1:-1,n,E)}if(Math.hypot(_.x-t,_.z-e)>.05||Math.abs(je(_.yaw-i))>.01)continue;let b=w+(r?r(_.prims):0);b<y&&(y=b,g=_)}if(!g)return!1;for(let M of g.prims)this.prims.push(M);return this.x=g.x,this.z=g.z,this.yaw=g.yaw,this.cost=y,!0}};function e2(s,t,e){if(s.dir===0)e.x=s.x0-Math.sin(s.yaw0)*t,e.z=s.z0-Math.cos(s.yaw0)*t;else{let i=s.phi0+s.dir*t/s.r;e.x=s.cx+s.r*Math.cos(i),e.z=s.cz+s.r*Math.sin(i)}return e}function Do(s,t={}){return new yf(s,t)}var yf=class{constructor(t,e={}){this.sim=t,this.opts=e,this.done=!1,this.phase="prep",this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0,pilot:!0,fold:!1,lower:!1},this.route=[],this.idx=0,this.s=0,this.cleanups=0,this.skip=[],this.tried=[],this._target=null,this._stuck=0,this._wait=0;let i=t.vehicle,n=t.implement,r=i.def,a=n.def;this.half=a.width/2,this.h=r.rearAxleToHitch,this.d=a.hitchToWork,this.D=this.h+this.d,this.vWork=r.workSpeed,this.Rslow=i.minRadius(4.5)*(r.maxSteer/r.steerRate>.4?1.5:1.22),this.Rfillet=Math.max(i.minRadius(this.vWork)*(r.maxSteer/r.steerRate>.4?1.55:1.3),6),this.Ld=r.articulated?5.2:r.drive==="tracks"?4.6:4,this.lowerLead=this.vWork*a.lowerTime*1.25+2.5,this.preview=.15+.3*r.maxSteer/r.steerRate,this.slowSteer=r.maxSteer/r.steerRate>.4,this._tmp={x:0,z:0}}orbitRadius(t){let e;if(this.sim.implement.trailed){let i=t+this.half;e=Math.sqrt(Math.max(0,i*i+this.d*this.d-this.h*this.h))}else{let i=t*t-this.D*this.D;e=i>.04?this.half+Math.sqrt(i):NaN}return e}speedFor(t){let e=this.sim.vehicle;for(let i of[this.vWork,7.5,6,4.8])if(e.minRadius(i)*(this.slowSteer?1.5:1.18)<=t)return i;return 3.6}clearance(){return Math.hypot(this.half,this.D)+.8}avoidCost(t){let e=this.sim.field.obstacles,i=this.clearance(),n=this._tmp,r=0;for(let a of t)for(let o=0;o<=a.len;o+=1.5){e2(a,o,n);for(let l of e)Math.hypot(n.x-l.x,n.z-l.z)-l.towerR-i<0&&(r+=60)}return r}spanAt(t,e,i,n){let r=this.sim.fieldDef.polygon,a=1/0,o=-1/0;for(let l of[e,(e+i)/2,i])for(let c=0;c<r.length;c++){let h=r[c],u=r[(c+1)%r.length],d=n?h[0]:h[1],m=n?u[0]:u[1],f=n?h[1]:h[0],x=n?u[1]:u[0];if(d<=l&&m>=l||m<=l&&d>=l)if(Math.abs(m-d)<1e-9)a=Math.min(a,f,x),o=Math.max(o,f,x);else{let p=f+(l-d)/(m-d)*(x-f);a=Math.min(a,p),o=Math.max(o,p)}}return[a,o]}planLanes(){let t=this.sim,e=t.field,i=e.bounds,n=t.vehicle,r=this.half*2,a=.15,o=r-.12,l=i.maxX-i.minX+2*a-r,c=l<=0?1:Math.ceil(l/o-1e-6)+1,h=o,u=[];for(let y=0;y<c;y++)u.push(c>1?Math.min(i.minX-a+this.half+y*h,i.maxX+a-this.half):(i.minX+i.maxX)/2);Math.abs(n.x-u[c-1])<Math.abs(n.x-u[0])&&u.reverse();let d=n.z>(i.minZ+i.maxZ)/2,m=Math.max(this.Rslow,Math.min(h/2,n.minRadius(this.vWork)*1.3)),f=t.implement.trailed?10:this.slowSteer?9:5,x=new Ih(n.x,n.z,n.yaw),p=new Set,g=y=>y.keepR-.1;for(let y=0;y<c;y++){let M=u[y],[_,w]=this.spanAt(M,M-this.half,M+this.half,!0),b=d?-1:1,v=d?0:Math.PI,S=(d?w:_)-b*(this.D+1.2),E=(d?_:w)+b*(this.D+1),T=(x.z-S)*b,R=Math.abs(x.x-M),P=S;y===0&&R<2&&Math.abs(je(x.yaw-v))<.2&&T>-40&&(x.z-(d?w:_))*b<this.D-.3?(P=x.z,x.x=M,x.yaw=v):(x.dubinsTo(M,S-b*f,v,m,k=>this.avoidCost(k))||(x.x=M,x.z=S-b*f,x.yaw=v),x.line(f)),this.buildLane(x,M,P,E,b,p,g),d=!d}return x.prims}buildLane(t,e,i,n,r,a,o){let l=this.sim.field.obstacles,c=this.sim.vehicle,h=r<0?1:-1,u=0,d=(n-i)*r,m=l.map((f,x)=>({o:f,k:x,tp:(f.z-i)*r,yp:(f.x-e)*h})).sort((f,x)=>f.tp-x.tp);for(let f of m){let x=f.o,p=this.orbitRadius(o(x)),g=Math.max(this.Rslow,x.towerR+c.def.width/2+.9),y=p>=g;if(y||(p=Math.max(g,x.towerR+this.half+2.2)),!(Math.abs(f.yp)<Math.min(p,this.half+x.keepR-.05))||f.tp<0||f.tp>d)continue;let _=Math.abs(f.yp),w=f.yp<=0?1:-1,b=this.Rfillet;if(y)for(;b>this.Rslow+.5;b-=.5){let I=p+1,N=Math.sqrt(Math.max(0,(I+b)*(I+b)-(_+b)*(_+b)));if(Math.hypot(this.half+.3,N)<Math.hypot(p+this.half,this.sim.implement.trailed?0:this.D)-.5)break}let v=I=>I+b-Math.hypot(b+this.half,this.D),S=y?Jt(x.towerR+1-v(p),0,2):0,E=p+S,T=Math.sqrt(Math.max(0,(E+b)*(E+b)-(_+b)*(_+b))),R=Math.atan2(T,_+b);if(f.tp-T<u+.5||f.tp+T>d-.5)continue;let P=a.has(f.k)?0:1;a.add(f.k);let C=2*R+P*Zn;t.line(f.tp-T-u,!0);let k=t.prims.length;if(t.arc(w,b,R,!0),S>.05&&P){let I=Math.min(.2,C*.1),N=Math.min(R,8/E);t.arc(-w,E,I,!0),t.x+=(t.x-x.x)*(p/E-1),t.z+=(t.z-x.z)*(p/E-1),t.arc(-w,p,C-I-N,!0),t.x+=(t.x-x.x)*(E/p-1),t.z+=(t.z-x.z)*(E/p-1),t.arc(-w,E,N,!0)}else t.arc(-w,E,C,!0);t.arc(w,b,R,!0),this.slowSteer&&(t.prims[k].vmax=5.5,t.prims[k+1].vEntry=5.5,t.prims[t.prims.length-1].vmax=5.5),u=f.tp+T}t.line(d-u,!0)}planCleanup(){let t=this.sim,e=t.field,i=t.vehicle;if(t.finished||this.cleanups>=60)return null;let n=e.remainingPatches().filter(m=>!this.skip.some(f=>Math.hypot(f.x-m.x,f.z-m.z)<2.5));if(!n.length)return null;let r=n[0],a=this.half*2,o=e.cell,l=m=>m.keepR-.1+this.half,c=[],h=m=>{let f=m?r.minX:r.minZ,x=m?r.maxX:r.maxZ,p=(f+x)/2,g=x-f<=a-.6?[p,x-this.half+.3,f+this.half-.3]:[f+this.half-.3,x-this.half+.3];for(let y of e.obstacles){let M=m?y.x:y.z;g.push(M+l(y),M-l(y))}for(let y of g)this.tried.some(M=>M.axisZ===m&&Math.abs(M.u-y)<.6&&Math.hypot(M.x-r.x,M.z-r.z)<5)||c.push({axisZ:m,u:y})};h(!0),h(!1);let u=null;for(let m of c){let f=0,x=1/0,p=-1/0,g=Math.max(0,Math.floor((r.minX-e.minX)/o)),y=Math.min(e.nx-1,Math.ceil((r.maxX-e.minX)/o)),M=Math.max(0,Math.floor((r.minZ-e.minZ)/o)),_=Math.min(e.nz-1,Math.ceil((r.maxZ-e.minZ)/o));for(let S=M;S<=_;S++)for(let E=g;E<=y;E++){if(e.state[S*e.nx+E]!==1)continue;let T=e.minX+(E+.5)*o,R=e.minZ+(S+.5)*o,P=m.axisZ?T:R,C=m.axisZ?R:T;Math.abs(P-m.u)>this.half-.1||(f++,C<x&&(x=C),C>p&&(p=C))}if(!f)continue;let w=!0,b=this.D+this.lowerLead+1,v=this.D+2.5;for(let S of e.obstacles){let E=Math.abs((m.axisZ?S.x:S.z)-m.u),T=m.axisZ?S.z:S.x;E<this.half+S.towerR+.7&&T>x-b-3&&T<p+b+3&&(w=!1)}w&&(!u||f>u.n)&&(u={...m,n:f,a0:x,a1:p,lead:b,tail:v})}if(this._target={x:r.x,z:r.z,area:r.area},!u)return this.skip.push({x:r.x,z:r.z}),this.planCleanup();let d=null;for(let m of[1,-1]){let f=new Ih(i.x,i.z,i.yaw),x=u.axisZ?m>0?Math.PI:0:m>0?-Math.PI/2:Math.PI/2,p=m>0?u.a0-u.lead:u.a1+u.lead,g=u.a1-u.a0+u.lead+u.tail,y=u.axisZ?u.u:p,M=u.axisZ?p:u.u;if(!f.dubinsTo(y,M,x,this.Rslow*1.15,w=>this.avoidCost(w)))continue;let _=f.cost;f.line(this.lowerLead,!1),f.line(g-this.lowerLead,!0),(!d||_<d.cost)&&(d={prims:f.prims,cost:_})}return d?(this.cleanups++,this.tried.push({axisZ:u.axisZ,u:u.u,x:r.x,z:r.z}),d.prims):(this.skip.push({x:r.x,z:r.z}),this.planCleanup())}controls(t){let e=this.sim,i=e.vehicle,n=e.implement,r=this.out;if(r.fold=!1,r.lower=!1,r.throttle=0,r.steer=0,r.brake=0,this.phase==="prep"){if(!n.unfolded)return n.targetUnfold||(r.fold=!0),r.brake=1,r;this.route=this.planLanes(),this.idx=0,this.s=0,this.phase="route"}if(e.finished&&this.phase!=="stop"&&(this.phase="stop"),this.phase==="stop")return n.targetLower&&(r.lower=!0),r.brake=1,Math.abs(i.v)<.05&&(this.done=!0),r;let a=this.route[this.idx],o=a?this.measure(a):null;for(;a&&this.s>=a.len;)this.idx++,this.s=0,a=this.route[this.idx],o=a?this.measure(a):null;if(!a){if(this._target){let _=this._target,w=e.field.remainingPatches().find(b=>Math.hypot(b.x-_.x,b.z-_.z)<2.5);this._target=null}if((this._idle=(this._idle||0)+t)<.8)return n.targetLower&&(r.lower=!0),r.throttle=.3,r;this._idle=0;let M=this.planCleanup();return M?(this.route=M,this.idx=0,this.s=0,this.controls(t)):(this.phase="stop",this.controls(t))}let l=Math.abs(i.v),c=a.dir===0?0:a.dir/a.r,h=this.route[this.idx+1];if(h){let M=h.dir===0?0:h.dir/h.r,_=i.def.steerRate/(1+l/15*(l/15)),w=.08+.5*Math.abs(i.steerFor(M)-i.steerFor(c))/_;a.len-this.s<l*w&&(c=M)}let u=this.Ld+Math.max(0,l-6)*.25,d=c-Jt(o.eR,-.6*u,.6*u)/(u*u)-2*o.sinPsi/u;r.steer=Jt(i.steerFor(d)/i.lockAt(i.v),-1,1);let m=this.vWork,f=0,x=this.idx,p=this.s,g=3+l*l/6;for(;x<this.route.length&&f<g;){let M=this.route[x];M.dir!==0&&(m=Math.min(m,this.speedFor(M.r))),M.vmax&&(m=Math.min(m,M.vmax)),M.vEntry&&(x>this.idx||this.s<8)&&(m=Math.min(m,M.vEntry)),f+=M.len-p,p=0,x++}(Math.abs(o.eR)>2.5||Math.abs(o.sinPsi)>.5)&&(m=Math.min(m,5)),r.throttle=Jt(m/this.vWork,0,1),r.brake=l>m+.4?Jt((l-m-.4)/1.2,0,1):0,r.brake>0&&(r.throttle=0);let y=a.work;if(!y){let M=a.len-this.s,_=this.idx+1,w=l*n.def.lowerTime*1.3+1.5;for(;_<this.route.length&&!this.route[_].work&&M<w;)M+=this.route[_].len,_++;_<this.route.length&&this.route[_].work&&M<w&&(y=!0)}return!!n.targetLower!==y&&(r.lower=!0),l<.3&&r.throttle>.3?this._stuck+=t:l>1&&(this._stuck=0),this._stuck>3&&(this._wait=1.6,this._stuck=0),this._wait>0&&(this._wait-=t,r.throttle=-.7,r.brake=0,r.steer=-r.steer),r}measure(t){let e=this.sim.vehicle,i=this._m||(this._m={eR:0,sinPsi:0}),n=-Math.sin(e.yaw),r=-Math.cos(e.yaw);if(t.dir===0){let a=-Math.sin(t.yaw0),o=-Math.cos(t.yaw0),l=Math.cos(t.yaw0),c=-Math.sin(t.yaw0),h=e.x-t.x0,u=e.z-t.z0;this.s=h*a+u*o,i.eR=h*l+u*c,i.sinPsi=n*l+r*c}else{let a=e.x-t.cx,o=e.z-t.cz,l=Math.hypot(a,o)||1e-6,c=t.dir*(Math.atan2(o,a)-t.phi0),h=this.s/t.r;c=h+je(c-h),c<-1&&(c+=Zn),this.s=c*t.r,i.eR=-t.dir*(l-t.r),i.sinPsi=-t.dir*(n*a+r*o)/l}return i}};var i2={turnEase:.38,nearEase:.3,nearIn:16,dropLead:1.2,dropMin:2.5,liftLook:1.3,liftWait:.2,hardTurn:.5,paceMax:3,paceT:1.4,paceWait:.45,ringWait:.45,lookMax:80,turnRoom:8,parkWait:1.4,handPace:1.5},ti=i2,Nn=.6,na=.07;function hg(s,t,e=1){if(t<0)return Math.max(-1,t/s.reverseSpeed);let i=t/s.workSpeed,n=i*e;return n<=1?n*Nn:Math.min(1,Nn+(1-Nn)*(n-1)/(ti.paceMax-1))}var Lh=class{constructor(){this.out={throttle:0,steer:0,brake:0,boost:!1,hand:!1,analog:!0},this.reset()}reset(){this.started=!1,this.parked=!1,this.pace=1,this.clear=0,this.stalled=!1,this._idle=0,this._away=0,this._lift=0,this._stall=0,this._slide=0,this._sx=0,this._sz=0,this._scan=0}_crop(t,e){let i=t.vehicle,n=t.implement,r=n.flatSegments(),a=r[0].a,o=r[r.length-1].b,l=i.kappa*.6,c=n.yaw-l*e,h=n.yaw-i.slide-l*e*.5,u=n.x-Math.sin(h)*e,d=n.z-Math.cos(h)*e,m=Math.cos(c),f=-Math.sin(c),x=Math.max(4,Math.round((o-a)/.5)),p=0;for(let g=0;g<x;g++){let y=a+.3+(o-a-.6)*g/(x-1);t.field.stateAt(u+m*y,d+f*y)===ri&&p++}return p/x}_implement(t,e){let i=t.implement,n=t.vehicle,r=Math.max(0,n.v);if(i.targetLower){let h=Math.max(2.5,r*ti.liftLook),u=!1;for(let d=.2;d<=h&&!u;d+=1)u=this._crop(t,d)>0;this._lift=u?0:this._lift+e,this._lift>ti.liftWait&&(t.toggleLower(),this._lift=0);return}if(n.v<-.1)return;let a=Math.max(ti.dropMin,r*i.def.lowerTime*ti.dropLead+.6),o=Math.abs(n.steer)/n.lockAt(n.v)>ti.hardTurn,l=t.field.progress>.9,c=0;for(let h=0;h<=a;h+=.8)c=Math.max(c,this._crop(t,h));c>(o?l?.12:.6:0)&&t.toggleLower()}_look(t){let e=t.vehicle,i=t.implement,n=t.field,r=-Math.sin(e.yaw),a=-Math.cos(e.yaw),o=i.def.width/2,l=ti.lookMax,c=0;for(let h=1;h<ti.lookMax;h+=1)if(c=this._cropAhead(n,i,r,a,h,o)?0:c+1,c>=6){l=h-6;break}l-=o+ti.turnRoom;for(let h of n.obstacles){let u=h.x-e.x,d=h.z-e.z,m=u*r+d*a,f=Math.abs(u*a-d*r);if(m<-4||f>o+h.keepR+7)continue;let x=f<o+h.towerR+1;for(let p=0;p<10&&!x;p++){let g=p*.6283;x=n.stateAt(h.x+Math.cos(g)*(h.keepR+.6),h.z+Math.sin(g)*(h.keepR+.6))===ri}x&&(l=Math.min(l,m-8))}return Math.max(0,l)}_cropAhead(t,e,i,n,r,a){for(let o=-2;o<=2;o++){let l=o*.45*a;if(t.stateAt(e.x+i*r-n*l,e.z+n*r+i*l)===ri)return!0}return!1}_away_(t){let e=t.vehicle,i=-Math.sin(e.yaw),n=-Math.cos(e.yaw);for(let r=0;r<=60;r+=3)if(t.field.inside(e.x+i*r,e.z+n*r))return!1;return!0}controls(t,e,i){let n=this.out,r=e.implement,a=e.vehicle,o=t.speed??null,l=!!t.hand,c=t.held||!!t.grip||!!t.tap||l;if(n.throttle=0,n.brake=0,n.steer=t.steer,n.analog=!0,n.hand=!1,e.finished)return this.pace=1,n.brake=1,n.steer=0,n;if(!this.started){if(!c)return this.pace=1,n;this.started=!0,r.T>0&&!r.targetUnfold&&e.toggleFold()}if(this._idle=c?0:this._idle+i/this.pace,!r.unfolded)return this.pace=1,n.brake=Math.abs(a.v)>.05?1:0,n;if(i>0&&this._implement(e,i),o!==null&&o<na)return this.pace=1,this.parked=!1,this._stall=0,this.stalled=!1,o>-na||a.v>.05?n.brake=1:n.throttle=-Jt((-o-na)/(.9-na),.2,1),n;if(this._away=!c&&this._away_(e)?this._away+i:0,c?this.parked=!1:this._away>ti.parkWait&&(this.parked=!0),this.parked)return this.pace=1,n.brake=.5,n;if(a.v<.2&&r.targetLower&&r.lower<.9)return this.pace=1,n;if(n.hand=l,l||a.loose)return this.pace=1,this._idle=this._slide=this._stall=0,this.stalled=!1,n.throttle=o!==null?Jt(o/Nn,.12,1):1,n;(this._scan-=i)<=0&&(this._scan=.05,this.clear=this._look(e));let h=e.assist.state,u=h.kind==="orbit"&&h.strength>.3,d=Math.abs(t.steer),m=r.working&&!u?1-Xi(0,ti.nearIn,this.clear):0;if(o!==null?n.throttle=Jt(o/Nn,.12,1):n.throttle=1-(u?0:Math.max(ti.turnEase*Xi(.45,.95,d),ti.nearEase*m)),h.turnIn===1&&d>.5&&(n.steer=Math.sign(t.steer)),this._slide=d>.12?this._slide+i:0,h.ring>=0&&!u&&d>.12&&this._slide<ti.ringWait){let x=e.field.obstacles[h.ring];if(((x.x-a.x)*Math.cos(a.yaw)-(x.z-a.z)*Math.sin(a.yaw))*n.steer>0){let g=1.25*a.steerFor(1/(r.def.width/2+x.keepR-1))*a.soilFactor()/a.lockAt(a.v);n.steer=Jt(n.steer,-g,g)}}n.analog=Math.abs(n.steer)<.999;let f=this._idle>ti.paceWait&&r.working&&Math.abs(a.steer)<.05&&a.v>.6*a.def.workSpeed*n.throttle;return o!==null?this.pace=Math.min(1+(ti.paceMax-1)*Jt((o-Nn)/(1-Nn),0,1),d>.3&&!h.engaged?ti.handPace:ti.paceMax):this.pace=f?Jt(this.clear/(Math.max(3,a.v)*ti.paceT),1,ti.paceMax):1,Math.hypot(a.x-this._sx,a.z-this._sz)>.8?(this._sx=a.x,this._sz=a.z,this._stall=0):this._stall+=i,this.stalled=this._stall>1.5,n}};var vs=16,ys=8;function n2(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ug(s=256){let t=n2(1337),e=f=>{let x=new Float32Array(f*f);for(let p=0;p<x.length;p++)x[p]=t();return{g:x,freq:f}},i=(f,x,p)=>{let g=f.freq,y=x*g,M=p*g,_=Math.floor(y),w=Math.floor(M),b=y-_,v=M-w,S=b*b*(3-2*b),E=v*v*(3-2*v),T=(_%g+g)%g,R=(w%g+g)%g,P=(T+1)%g,C=(R+1)%g,k=f.g[R*g+T],I=f.g[R*g+P],N=f.g[C*g+T],A=f.g[C*g+P];return(k+(I-k)*S)*(1-E)+(N+(A-N)*S)*E},n=[4,8,16,32].map(e),r=[24,48,96].map(e),a=[64,128].map(e),o=(f,x,p)=>{let g=0,y=.5,M=0;for(let _ of f)g+=i(_,x,p)*y,M+=y,y*=.5;return g/M},l=new Float32Array(s*s),c=new Float32Array(s*s),h=new Float32Array(s*s);for(let f=0;f<s;f++)for(let x=0;x<s;x++){let p=(x+.5)/s,g=(f+.5)/s,y=f*s+x,M=o(r,p,g);M=Math.pow(Math.min(1,Math.max(0,(M-.28)*2.2)),1.5),l[y]=M,c[y]=o(n,p,g),h[y]=o(a,p,g)}let u=f=>{let x=1e9,p=-1e9;for(let g of f)x=Math.min(x,g),p=Math.max(p,g);for(let g=0;g<f.length;g++)f[g]=(f[g]-x)/(p-x)};u(l),u(c),u(h);let d=new Uint8Array(s*s*4);for(let f=0;f<s;f++)for(let x=0;x<s;x++){let p=f*s+x,g=f*s+(x+s-1)%s,y=f*s+(x+1)%s,M=(f+s-1)%s*s+x,_=(f+1)%s*s+x;d[p*4]=Math.max(0,Math.min(255,127.5+(l[y]-l[g])*420)),d[p*4+1]=Math.max(0,Math.min(255,127.5+(l[_]-l[M])*420)),d[p*4+2]=c[p]*255,d[p*4+3]=(.6*h[p]+.4*l[p])*255}let m=new vi(d,s,s,ii,Xe);return m.wrapS=m.wrapT=as,m.minFilter=Pi,m.magFilter=ke,m.generateMipmaps=!0,m.anisotropy=4,m.colorSpace=Li,m.needsUpdate=!0,m}function s2(s,t,e,i,n,r){let a=n-e,o=r-i,l=a*a+o*o,c=l>0?((s-e)*a+(t-i)*o)/l:0;return c=c<0?0:c>1?1:c,Math.hypot(s-e-a*c,t-i-o*c)}function r2(s,t,e){let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++){let[a,o]=s[n],[l,c]=s[r];o>e!=c>e&&t<(l-a)*(e-o)/(c-o)+a&&(i=!i)}return i}var _f=4,a2=4,bf=8;function dg(s,t,e=5){let i=Math.ceil(t.sizeX*e),n=Math.ceil(t.sizeZ*e),r=new Uint8Array(i*n*4),a=s.polygon,o=s.obstacles??[];for(let c=0;c<n;c++)for(let h=0;h<i;h++){let u=t.minX+(h+.5)/i*t.sizeX,d=t.minZ+(c+.5)/n*t.sizeZ,m=(c*i+h)*4,f=1e9;for(let M=0,_=a.length-1;M<a.length;_=M++)f=Math.min(f,s2(u,d,a[_][0],a[_][1],a[M][0],a[M][1]));let x=r2(a,u,d),p=-1e9,g=0,y=1e9;for(let M of o){let _=(M.pad??0)-Math.max(Math.abs(u-M.x),Math.abs(d-M.z));_>p&&(p=_,g=M.bushy?1:0),y=Math.min(y,Math.hypot(u-M.x,d-M.z))}r[m]=x?Math.max(1,Math.min(255,f/_f*255)):0,r[m+1]=Math.max(0,Math.min(255,(.5+p/a2)*255)),r[m+2]=g*255,r[m+3]=Math.min(255,y/bf*255)}let l=new vi(r,i,n,ii,Xe);return l.minFilter=Pi,l.magFilter=ke,l.generateMipmaps=!0,l.wrapS=l.wrapT=xi,l.colorSpace=Li,l.needsUpdate=!0,l}function fg(s,t=2){let e=1e9,i=1e9,n=-1e9,r=-1e9;for(let[a,o]of s.polygon)e=Math.min(e,a),n=Math.max(n,a),i=Math.min(i,o),r=Math.max(r,o);return e-=t,i-=t,n+=t,r+=t,{minX:e,minZ:i,maxX:n,maxZ:r,sizeX:n-e,sizeZ:r-i}}var sa=s=>{let t=new Yt(s);return new $(t.r,t.g,t.b)},Mf={wheat:{farA:"#bb8a4e",farB:"#ab7a44",under:"#6b4b2b",top:"#b98f5c",base:"#5e4124",height:.62,size:.44,lean:.3,wind:.05,row:.5,rowContrast:.13},stubble:{farA:"#d0b47c",farB:"#bfa06a",under:"#7d6642",top:"#d8c08c",base:"#86704a",height:.32,size:.5,lean:.42,wind:.02,row:.5,rowContrast:.2}};function pg(){let s=t=>Array.from({length:t},()=>new se);return{uMask:{value:null},uData:{value:null},uCover:{value:null},uNoise:{value:null},uMap:{value:new se},uMapPx:{value:new Bt},uTime:{value:0},uWind:{value:0},uPulse:{value:0},uImplA:{value:s(vs)},uImplB:{value:s(vs)},uHi:{value:s(ys)},uCropP:{value:new se(.5,1,0,0)},uCropGrid:{value:new se(0,0,100,50)},uCrop3D:{value:new $},uCropShape:{value:new se(1,1,.3,.05)},uCropLod:{value:new $(26,42,1)},uCropFarA:{value:new $},uCropFarB:{value:new $},uCropUnder:{value:new $},uCropTop:{value:new $},uCropBase:{value:new $},uTune:{value:new se(1.25,1,1,1)},uTune2:{value:new se(.13,2.4,1,1)}}}var ra=`
uniform sampler2D uMask; uniform sampler2D uData; uniform sampler2D uCover; uniform sampler2D uNoise;
uniform vec4 uMap; uniform vec2 uMapPx; uniform float uTime; uniform float uWind; uniform float uPulse;
uniform vec4 uHi[${ys}];
uniform vec4 uCropP; uniform vec4 uCropGrid; uniform vec3 uCrop3D; uniform vec4 uCropShape; uniform vec3 uCropLod;
uniform vec3 uCropFarA; uniform vec3 uCropFarB; uniform vec3 uCropUnder; uniform vec3 uCropTop; uniform vec3 uCropBase;
uniform vec4 uTune; uniform vec4 uTune2;
`;var ko=10,Dh=6,wf={spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},kh=class{constructor(t,e,i,n,r=4096){this.renderer=t,this.bounds=e,this.uniforms=n,this.capacity=r;let a=Math.min(4096,t.capabilities.maxTextureSize);i=Math.min(i,a/e.sizeX,a/e.sizeZ),this.ppm=i,this.w=Math.round(e.sizeX*i),this.h=Math.round(e.sizeZ*i);let o=this.rt=new Ti(this.w,this.h,{count:2,depthBuffer:!1,stencilBuffer:!1,format:ii,type:Xe,minFilter:Pi,magFilter:ke,generateMipmaps:!0,colorSpace:Li});this.mask=o.textures[0],this.data=o.textures[1],this.mask.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.mask.name="surface.mask",this.data.type=Gi,this.data.minFilter=this.data.magFilter=Te,this.data.generateMipmaps=!1,this.data.name="surface.data",n.uMask.value=this.mask,n.uData.value=this.data,n.uMap.value.set(e.minX,e.minZ,1/e.sizeX,1/e.sizeZ),n.uMapPx.value.set(this.w,this.h),this.buf=new Float32Array(r*Dh*ko),this.n=0;let l=this.ib=new os(this.buf,ko);l.setUsage(Wi);let c=this.geo=new _e;c.setAttribute("aPos",new Ai(l,2,0)),c.setAttribute("aU",new Ai(l,1,2)),c.setAttribute("aAcross",new Ai(l,2,3)),c.setAttribute("aExt",new Ai(l,2,5)),c.setAttribute("aMeta",new Ai(l,3,7)),this.mat=new Ws({glslVersion:Yr,depthTest:!1,depthWrite:!1,side:ye,blending:Xn,uniforms:{uMap:n.uMap},vertexShader:`precision highp float;
        in vec2 aPos; in float aU; in vec2 aAcross; in vec2 aExt; in vec3 aMeta; uniform vec4 uMap;
        out float vU; out vec2 vAcross; flat out vec2 vExt; flat out vec3 vMeta;
        void main(){ vU = aU; vAcross = aAcross; vExt = aExt; vMeta = aMeta; gl_Position = vec4((aPos - uMap.xy) * uMap.zw * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in float vU; in vec2 vAcross; flat in vec2 vExt; flat in vec3 vMeta;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          float e = min(vU - vExt.x, vExt.y - vU);
          o0 = vec4(1.0, 1.0 - smoothstep(0.0, 0.42, e), (vMeta.y * 16.0 + vMeta.z + 0.25) / 255.0, 1.0);
          o1 = vec4(vU, atan(vAcross.y, vAcross.x), vMeta.x, 1.0);
        }`}),this.mesh=new fe(c,this.mat),this.mesh.frustumCulled=!1,this.scene=new Os,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,this.cam=new Xs(-1,1,1,-1,0,1),this.fillMat=new Ws({glslVersion:Yr,depthTest:!1,depthWrite:!1,blending:pc,blendEquation:qn,blendSrc:uo,blendDst:ho,blendSrcAlpha:uo,blendDstAlpha:ho,uniforms:{uState:{value:null},uRect:{value:new se},uMap:n.uMap,uGen:{value:new se},uAll:{value:0}},vertexShader:`precision highp float; in vec3 position; out vec2 vP; uniform vec4 uMap;
        void main(){ vP = (position.xy * 0.5 + 0.5) / uMap.zw + uMap.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; precision highp sampler2D; in vec2 vP; uniform sampler2D uState; uniform vec4 uRect; uniform vec4 uGen; uniform float uAll;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          if (uAll < 0.5) { vec2 c = (vP - uRect.xy) * uRect.zw; if (c.x < 0.0 || c.y < 0.0 || c.x >= 1.0 || c.y >= 1.0) discard;
            float s = texelFetch(uState, ivec2(c * vec2(textureSize(uState, 0))), 0).r * 255.0; if (!(abs(s - 2.0) < 0.5 || abs(s - 4.0) < 0.5)) discard; }
          vec2 ax = vec2(cos(uGen.x), sin(uGen.x));
          o0 = vec4(1.0, 0.0, (uGen.y * 16.0 + 3.25) / 255.0, 1.0);
          o1 = vec4(dot(vP, ax), uGen.x, uGen.z, 1.0);
        }`}),this.fillMesh=new fe(new An(2,2),this.fillMat),this.fillMesh.frustumCulled=!1,this.fillMesh.visible=!1,this.scene.add(this.fillMesh),this.slots=new Map,this.nSlots=1,this.lastSlot=1,this.time=0,this.dirty=!1,this.total=0,this.flushes=0,this._prevClear=new Yt,this._setSlot(0,wf,0),this.clear()}_setSlot(t,e,i){let n=new Yt(e.tint??wf.tint);this.uniforms.uImplA.value[t].set(e.spacing??.6,e.depth??.14,e.sharp??.5,e.clod??.25),this.uniforms.uImplB.value[t].set(n.r,n.g,n.b,i)}slotFor(t,e){let i=t?(t.id??t.name??"x")+"|"+(t.reversible?e<0?-1:1:0):"?",n=this.slots.get(i);if(n===void 0){n=this.nSlots<vs?this.nSlots++:vs-1,this.slots.set(i,n);let r=t?.kind;this._setSlot(n,t?.furrow??wf,r==="plow"?e<0?-1:1:r==="disc"?.35:0)}return this.lastSlot=n}add(t,e=this.time){this.n>=this.capacity&&this.flush(!1);let i=t.l0,n=t.r0,r=t.l1,a=t.r1,o=t.a??-.5*Math.hypot(n.x-i.x,n.z-i.z),l=t.b??-o,c=this.slotFor(t.def,t.side??1),h=((t.passId??0)*7+3)%16,u=n.x-i.x,d=n.z-i.z,m=a.x-r.x,f=a.z-r.z,x=Math.hypot(u,d)||1,p=Math.hypot(m,f)||1;u/=x,d/=x,m/=p,f/=p;let g=this.buf,y=this.n*Dh*ko,M=(R,P,C,k,I)=>{g[y]=R,g[y+1]=P,g[y+2]=C,g[y+3]=k,g[y+4]=I,g[y+5]=o,g[y+6]=l,g[y+7]=e,g[y+8]=c,g[y+9]=h,y+=ko},_=n.x-i.x,w=n.z-i.z,b=a.x-r.x,v=a.z-r.z,S=_*v-w*b,E=-1,T=-1;if(Math.abs(S)>1e-12){let R=r.x-i.x,P=r.z-i.z;E=(R*v-P*b)/S,T=(R*w-P*_)/S}if(E>0&&E<1&&T>0&&T<1){let R=i.x+_*E,P=i.z+w*E,C=o+(l-o)*(E+T)*.5,k=(u+m)*.5,I=(d+f)*.5,N=.15;M(i.x,i.z,o,u,d),M(r.x,r.z,o,m,f),M(R+k*N,P+I*N,C+N,k,I),M(n.x,n.z,l,u,d),M(a.x,a.z,l,m,f),M(R-k*N,P-I*N,C-N,k,I)}else M(i.x,i.z,o,u,d),M(n.x,n.z,l,u,d),M(r.x,r.z,o,m,f),M(n.x,n.z,l,u,d),M(a.x,a.z,l,m,f),M(r.x,r.z,o,m,f);this.n++,this.total++}_render(t){let e=this.renderer,i=e.getRenderTarget(),n=e.autoClear;this.mask.mipmapsAutoUpdate=t,e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(i),e.autoClear=n,this.flushes++}flush(t=!0){if(this.n===0&&!(t&&this.dirty))return!1;let e=this.n*Dh*ko;return this.ib.clearUpdateRanges(),e>0&&(this.ib.addUpdateRange(0,e),this.ib.needsUpdate=!0),this.geo.setDrawRange(0,this.n*Dh),this.mesh.visible=this.n>0,this._render(t),this.n=0,this.dirty=!t,!0}clear(){let t=this.renderer,e=t.getRenderTarget(),i=t.getClearAlpha();t.getClearColor(this._prevClear),t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),t.setClearColor(this._prevClear,i),this.n=0,this.total=0,this.dirty=!0,this.flush(!0)}fillFromGrid(t,e,i,n,r,a,o=0,l=-1e3){this.flush(!1),(!this.stateTex||this.stateTex.image.width!==e||this.stateTex.image.height!==i)&&(this.stateTex?.dispose(),this.stateTex=new vi(new Uint8Array(e*i),e,i,ps,Xe),this.stateTex.minFilter=this.stateTex.magFilter=Te,this.stateTex.unpackAlignment=1),this.stateTex.image.data.set(t),this.stateTex.needsUpdate=!0;let c=this.fillMat.uniforms;c.uState.value=this.stateTex,c.uRect.value.set(n,r,1/(e*a),1/(i*a)),c.uGen.value.set(o,this.lastSlot,l,0),c.uAll.value=0,this._fill()}fillAll(t=0,e=-1e3){this.flush(!1);let i=this.fillMat.uniforms;i.uGen.value.set(t,this.lastSlot,e,0),i.uAll.value=1,this._fill()}_fill(){this.mesh.visible=!1,this.fillMesh.visible=!0,this._render(!0),this.fillMesh.visible=!1,this.dirty=!1}sample(t,e){let i=Math.floor((t-this.bounds.minX)/this.bounds.sizeX*this.w),n=Math.floor((e-this.bounds.minZ)/this.bounds.sizeZ*this.h);if(i<0||n<0||i>=this.w||n>=this.h)return null;let r=new Uint8Array(4),a=new Float32Array(4);return this.renderer.readRenderTargetPixels(this.rt,i,n,1,1,r,void 0,0),this.renderer.readRenderTargetPixels(this.rt,i,n,1,1,a,void 0,1),{tilled:r[0]>127,berm:r[1]/255,slot:r[2]>>4,u:a[0],angle:a[1],time:a[2]}}dispose(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose(),this.fillMat.dispose(),this.fillMesh.geometry.dispose(),this.stateTex?.dispose()}};var o2=`
varying vec3 vFsWorld;
${ra}
uniform vec4 uImplA[${vs}]; uniform vec4 uImplB[${vs}];
float fsHash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec3 fsNormalW; float fsRough; vec3 fsEmit;
`,l2=`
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
    // From the air single furrows fuse, but their lay still catches the light: passes read as stripes and rings, like a rolled lawn.
    vec2 vw = normalize(cameraPosition.xz - fp + 1e-4), fwd = vec2(sin(fD.g), -cos(fD.g));
    float lay = dot(fwd, vw), air = smoothstep(0.09, 0.24, pix) * painted;
    soilCol *= 1.0 + air * (0.16 + 0.62 * lay + 0.5 * (lay * lay - 0.35) + 0.8 * smoothstep(0.25, 0.9, fM.g) + 0.10 * (seed - 0.5));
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
    float vd = fC.r * ${_f.toFixed(1)};
    float verge = 1.0 - smoothstep(0.25, 0.75, vd + (nz1.b - 0.5) * 0.9 + (nz3.a - 0.5) * 0.5);
    vec3 grass = mix(vec3(0.115, 0.36, 0.035), vec3(0.24, 0.52, 0.06), nz1.b) * (0.8 + 0.4 * nz3.b) * uTune2.z;
    baseCol = mix(baseCol, grass * 0.8, verge * 0.85);

    // pole pads
    float pad = smoothstep(0.49, 0.51, fC.g);
    float bushy = step(0.5, fC.b);
    float poleD = fC.a * ${bf.toFixed(1)};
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
  for (int i = 0; i < ${ys}; i++) {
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
`;function mg(s,t){let e=new Hr(s.polygon.map(([c,h])=>new Bt(c,h))),i=new io(e),n=i.attributes.position;for(let c=0;c<n.count;c++){let h=n.getX(c),u=n.getY(c);n.setXYZ(c,h,0,u)}let r=i.attributes.normal;for(let c=0;c<r.count;c++)r.setXYZ(c,0,1,0);let a=i.index;if(a){let c=a.getX(0),h=a.getX(1),u=a.getX(2);if((n.getZ(h)-n.getZ(c))*(n.getX(u)-n.getX(c))-(n.getX(h)-n.getX(c))*(n.getZ(u)-n.getZ(c))<0)for(let m=0;m<a.count;m+=3){let f=a.getX(m+1);a.setX(m+1,a.getX(m+2)),a.setX(m+2,f)}}i.computeBoundingSphere(),i.computeBoundingBox();let o=new ls({color:16777215,roughness:1,metalness:0});o.onBeforeCompile=c=>{Object.assign(c.uniforms,t),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFsWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vFsWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+o2).replace("#include <map_fragment>",l2).replace("#include <roughnessmap_fragment>","float roughnessFactor = fsRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(fsNormalW, 0.0)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fsEmit;")},o.customProgramCacheKey=()=>"fauramin-ground-v1";let l=new fe(i,o);return l.receiveShadow=!0,l.name="surface.ground",l.matrixAutoUpdate=!1,{mesh:l,dispose(){i.dispose(),o.dispose()}}}function c2(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function h2(s,t,e=7){let i=c2(e),n=[],r=[],a=[],o=[],l=[];for(let f=0;f<s;f++)l.push(f);let c=[];for(let f=0;f<t;f++)c.push(Math.floor(f*s/t));let h=l.filter(f=>!c.includes(f)),u=[...c,...h],d=[];for(let f=0;f<s;f++){let x=(f+.2+.6*i())/s*Math.PI*2,p=s>1?.2+.3*i():0,g=i()*Math.PI*2,y=g+1.2+i()*.8;d.push({ox:Math.cos(x)*p,oz:Math.sin(x)*p,ca:Math.cos(g),sa:Math.sin(g),tx:Math.cos(y),tz:Math.sin(y),top:.68+.32*i(),lean:.16+.26*i(),w1:.1+.05*i(),sh:.8+.4*i()})}u.forEach((f,x)=>{let{ox:p,oz:g,ca:y,sa:M,tx:_,tz:w,top:b,lean:v,w1:S,sh:E}=d[f],T=.07,R=n.length/3,P=x>=t?1:0,C=(k,I,N,A)=>{n.push(p+y*k+_*N*A,I,g+M*k+w*N*A),a.push(E,1,P),o.push(p,g)};C(0,0,-1,T),C(0,0,1,T),C(v,b,-1,S),C(v,b,1,S),r.push(R,R+1,R+2,R+1,R+3,R+2)});let m=new _e;return m.setAttribute("position",new ne(n,3)),m.setIndex(r),m.setAttribute("normal",new ne(a,3)),m.setAttribute("uv",new ne(o,2)),m}var Ef=196,u2=`
uniform float uTiles[${Ef}]; uniform vec4 uTileP; uniform vec4 uTileQ; // per-slot tile ids (ti + tj*T) | instances per tile, per tile side, tiles per side, lattice spacing | near instances, near slots, instances kept per far tile
${ra}
varying vec3 vCropCol;
float cRnd(uint i){ i = i * 747796405u + 2891336453u; i = ((i >> ((i >> 28u) + 4u)) ^ i) * 277803737u; i ^= i >> 22u; return float(i >> 8u) * (1.0 / 16777216.0); }
`,d2=`
  // No per-instance buffers: an instance is (slot, local index). The slot's tile comes from uTiles, everything else is hashed from the lattice
  // index, so any set of tiles can be drawn in ONE call and a clump looks the same whichever call draws it.
  int cPer = int(uTileP.x), cM = int(uTileP.y), cT = int(uTileP.z), cNear = int(uTileQ.x), cKeep = int(uTileQ.z), cSlot, cIx;
  // slots of near tiles come first and hold every instance; far tiles follow and hold only the first cKeep (the LOD survivors)
  if (gl_InstanceID < cNear) { cSlot = gl_InstanceID / cPer; cIx = gl_InstanceID - cSlot * cPer; }
  else { int cR = gl_InstanceID - cNear; cSlot = int(uTileQ.y) + cR / cKeep; cIx = cR - (cR / cKeep) * cKeep; }
  float cDetail = cIx < cKeep ? 0.0 : 1.0;
  int cTile = int(uTiles[cSlot] + 0.5), cSc = cIx * 211; cSc -= (cSc / cPer) * cPer;              // scatter the index over the tile so survivors are spread evenly
  int cI = (cTile - (cTile / cT) * cT) * cM + (cSc - (cSc / cM) * cM), cJ = (cTile / cT) * cM + cSc / cM;
  uint cK = uint(cJ * cM * cT + cI) * 6u;
  vec2 iPos = vec2(float(cI) + 0.5 + (cRnd(cK) - 0.5) * 0.22, float(cJ) + 0.5 + (cRnd(cK + 1u) - 0.5) * 0.7) * uTileP.w;
  vec4 iRnd = vec4(cRnd(cK + 2u), cRnd(cK + 3u), cRnd(cK + 4u), cRnd(cK + 5u));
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
  // distance LOD, continuous: 'detail' clumps shrink into the ground while the surviving clumps widen their bunches to keep the cover
  float cLod = smoothstep(uCropLod.x, uCropLod.y, distance(cameraPosition, vec3(cBase.x, 0.0, cBase.y)));
  vec2 cLoc = mix(uv + (position.xz - uv) * (1.0 + uCropLod.z * cLod), position.xz * (1.0 - cLod), cDetail);
  cH *= mix(1.0, 1.0 - cLod, cDetail);
  vec2 cXZ = vec2(cCa * cLoc.x - cSa * cLoc.y, cSa * cLoc.x + cCa * cLoc.y);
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
  for (int i = 0; i < ${ys}; i++) { vec4 hl = uHi[i]; if (hl.z > 0.0) cGlow = max(cGlow, 1.0 - smoothstep(hl.z * 0.45, hl.z, distance(cBase, hl.xy))); }
  vCropCol = mix(vCropCol, vec3(1.0, 0.86, 0.25) * 1.3, cGlow * (0.25 + 0.5 * uPulse));
`,gg=new Ji,Sf=new Kt,Nh=new hi,xg=new $,vg=(s,t)=>s-t*Math.floor(s/t+.5);function f2(s,t,e){let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++){let a=s[n][0],o=s[n][1],l=s[r][0],c=s[r][1];o>e!=c>e&&t<(l-a)*(e-o)/(c-o)+a&&(i=!i)}return i}function yg(s,{spacing:t,grid:e,blades:i,core:n,tiles:r,lod:a,polygon:o=null}){let l=r,c=Math.max(1,Math.round(e/t/l)),h=c*l,u=h*t,d=h*h,m=c*c,f=h2(i,i);s.uCropLod.value.set(a[0],a[1],i/n*.8-1);let x=Math.max(1,Math.round(m*n/i)),p={value:new se(m,c,l,t)},g={value:new se(0,0,x,0)},y=new Float32Array(Ef),M=new Float32Array(Ef),_=new Je({color:16777215,side:ye});_.onBeforeCompile=C=>{Object.assign(C.uniforms,s),C.uniforms.uTiles={value:y},C.uniforms.uTileP=p,C.uniforms.uTileQ=g,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
`+u2).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",d2),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCropCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vCropCol;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},_.customProgramCacheKey=()=>"fauramin-crop-v4";let w=new Vi;w.setAttribute("position",f.attributes.position),w.setAttribute("normal",f.attributes.normal),w.setAttribute("uv",f.attributes.uv),w.setIndex(f.index),w.instanceCount=0;let b=new fe(w,_);b.frustumCulled=!1,b.receiveShadow=!0,b.castShadow=!1,b.matrixAutoUpdate=!1,b.visible=!1,b.name="surface.crop";let v=[];for(let C=0;C<l;C++)for(let k=0;k<l;k++)v.push({id:k+C*l,x0:k*c*t,x1:(k+1)*c*t,y0:C*c*t,y1:(C+1)*c*t});let S=u/2,E=i*2,T=.5*s.uCropShape.value.y+.6,R={tris:0,tiles:0,noCull:!1};function P(C,k,I,N,A){C.updateMatrixWorld(),Sf.copy(C.matrixWorld).invert(),Sf.premultiply(C.projectionMatrix),gg.setFromProjectionMatrix(Sf),C.getWorldPosition(xg);let D=0,F=0,q=s.uCropLod.value.y;for(let B=0;B<v.length;B++){let X=v[B],O=X.x1-X.x0,U=X.y1-X.y0,Z=vg(X.x0-k,u),nt=vg(X.y0-I,u),Y=!1,st=1e9;for(let xt=0;xt<2;xt++)for(let Et=0;Et<2;Et++){let lt=Math.max(Z-xt*u,-S),ct=Math.min(Z-xt*u+O,S),_t=Math.max(nt-Et*u,-S),yt=Math.min(nt-Et*u+U,S);if(ct<=lt||yt<=_t)continue;let Ut=Math.max(lt,Math.min(0,ct)),kt=Math.max(_t,Math.min(0,yt));if(Ut*Ut+kt*kt>S*S*.97)continue;let It=k+(lt+ct)/2,Ot=I+(_t+yt)/2,zt=Math.hypot(ct-lt,yt-_t)/2+T;if(Nh.center.set(N*It-A*Ot,.45,A*It+N*Ot),Nh.radius=zt,!!gg.intersectsSphere(Nh)){if(o){let Nt=!0;for(let ot=0;ot<4&&Nt;ot++){let At=k+(ot&1?ct:lt),bt=I+(ot&2?yt:_t);f2(o,N*At-A*bt,A*At+N*bt)&&(Nt=!1)}for(let ot=0;ot<o.length&&Nt;ot++){let At=o[ot][0],bt=o[ot][1],G=N*At+A*bt-k,Ct=-A*At+N*bt-I;G>lt&&G<ct&&Ct>_t&&Ct<yt&&(Nt=!1)}if(Nt)continue}Y=!0,st=Math.min(st,Nh.center.distanceTo(xg)-zt)}}R.noCull&&(Y=!0,st=0),Y&&(st>q?M[F++]=X.id:y[D++]=X.id)}for(let B=0;B<F;B++)y[D+B]=M[B];g.value.x=D*m,g.value.y=D,w.instanceCount=D*m+F*x,b.visible=w.instanceCount>0,R.tris=w.instanceCount*E,R.tiles=D+F}return{mesh:b,G:u,radius:S,count:d,state:R,update:P,dispose(){w.dispose(),_.dispose(),f.dispose()}}}function Tf(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fh(s,t,{depth:e=!1,grow:i=.3,tuft:n=!1,leaf:r=!1}={}){return s.onBeforeCompile=a=>{Object.assign(a.uniforms,t),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vPadW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vPadW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`),(n||r)&&(a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"));let o=`
      vec2 pUv = (vPadW.xz - uMap.xy) * uMap.zw;
      if (textureLod(uMask, pUv, 0.0).r > 0.5) discard;
      if (textureLod(uCover, pUv, 0.0).g < ${(.5-i/4).toFixed(4)}) discard;`;a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;
`+ra),e?a.fragmentShader=a.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+o):a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${o}
      float pN = texture2D(uNoise, vPadW.xz * 0.9 + vPadW.y * 0.37).b;
      diffuseColor.rgb *= ${r?"mix(0.6, 1.12, smoothstep(0.1, 1.1, vPadW.y))":`mix(0.42, 1.2, smoothstep(0.05, ${n?"0.3":"1.0"}, vPadW.y))`} * (0.82 + 0.36 * pN) * uTune2.z;
      ${n||r?"":"diffuseColor.rgb *= 0.55 + 0.9 * smoothstep(0.35, 0.75, texture2D(uNoise, vPadW.xz * 2.3 + vPadW.y * 1.7).a); if (!gl_FrontFacing) diffuseColor.rgb *= 0.28;"}`),(n||r)&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`))},s.customProgramCacheKey=()=>"fauramin-pad-"+(e?"d":"c")+i+n+r,s}function _g(s,t,e){let i=new He;i.name="surface.pads";let n=Tf(4242),r=s.obstacles??[],a=[],o=0,l=0,c=[],h=[],u=new Gs(1,e==="low"?0:1),d=u.attributes.position,m=Tf(5),f=new Map;for(let B=0;B<d.count;B++){let X=d.getX(B).toFixed(3)+d.getY(B).toFixed(3)+d.getZ(B).toFixed(3),O=f.get(X);O===void 0&&(O=.86+.28*m(),f.set(X,O)),d.setXYZ(B,d.getX(B)*O,d.getY(B)*O,d.getZ(B)*O)}for(let B=0;B<d.count;B++){let X=Math.hypot(d.getX(B),d.getY(B),d.getZ(B));u.attributes.normal.setXYZ(B,d.getX(B)/X,d.getY(B)/X,d.getZ(B)/X)}let x=Fh(new Je({color:16777215,side:ye}),t),p=Fh(new Gr({depthPacking:Pd,side:ye}),t,{depth:!0}),g=e==="low"?12:34,y=[],M=[],_=Tf(77);for(let B=0;B<3;B++){let X=B/3*Math.PI*2+_(),O=Math.cos(X),U=Math.sin(X),Z=y.length/3,nt=.8+.4*_(),Y=.35+.5*_(),st=.3;y.push(0,0,0,O*nt*.5-U*st,Y*.6,U*nt*.5+O*st,O*nt*.5+U*st,Y*.6,U*nt*.5-O*st,O*nt,Y,U*nt),M.push(Z,Z+1,Z+2,Z+1,Z+3,Z+2)}let w=new _e;w.setAttribute("position",new ne(y,3)),w.setIndex(M),w.computeVertexNormals();let b=Fh(new Je({color:16777215,side:ye}),t,{leaf:!0});a.push(u,x,p,w,b);let v=new Kt,S=new We,E=new ci,T=new Yt,R=new $,P=new $,C=new $,k=new $(0,1,0),I=new We,N=new We;for(let B of r){if(!B.bushy||!B.pad)continue;let X=[],O=e==="low"?.95:.72,U=Math.ceil(B.pad*2/O);for(let Y=0;Y<U;Y++)for(let st=0;st<U;st++){let xt=B.x-B.pad+(st+.5+(n()-.5)*.7)*O,Et=B.z-B.pad+(Y+.5+(n()-.5)*.7)*O,lt=Math.hypot(xt-B.x,Et-B.z),ct=(.5+.3*n())*(e==="low"?1.2:1);lt<(B.towerR??1.5)+ct*.55||X.push({x:xt,z:Et,rad:ct,sy:.85+.6*n(),rot:n()*6.283,tone:n(),lift:.25+.3*n()})}if(!X.length)continue;let Z=new hi(new $(B.x,.6,B.z),B.pad*1.42+1.2);X.forEach((Y,st)=>{E.set((n()-.5)*.6,Y.rot,(n()-.5)*.6),S.setFromEuler(E),R.set(Y.rad,Y.rad*Y.sy,Y.rad),P.set(Y.x,Y.rad*Y.sy*Y.lift+.12,Y.z),v.compose(P,S,R),c.push({m:v.clone(),c:[.022+.02*Y.tone,.075+.05*Y.tone,.012+.01*Y.tone]}),Y.q=S.clone(),Y.cy=P.y}),o+=X.length;let nt=[];for(let Y of X)for(let st=0;st<g;st++){let xt=_()*1.25-.25,Et=_()*Math.PI*2,lt=Math.sqrt(Math.max(0,1-xt*xt));C.set(lt*Math.cos(Et),xt,lt*Math.sin(Et)),P.set(C.x*Y.rad,C.y*Y.rad*Y.sy,C.z*Y.rad).multiplyScalar(.97).applyQuaternion(Y.q),P.x+=Y.x,P.y+=Y.cy,P.z+=Y.z,P.y<.03&&(P.y=.03),C.applyQuaternion(Y.q),C.y+=.9,C.normalize(),I.setFromUnitVectors(k,C),N.setFromAxisAngle(k,_()*6.283),I.multiply(N);let ct=(.15+.12*_())*(e==="low"?1.5:1.3);R.set(ct,ct,ct),v.compose(P,I,R);let _t=_(),yt=_()<.22?1:0;nt.push({m:v.clone(),c:[.05+.06*_t+.07*yt,.15+.15*_t+.13*yt,.024+.014*_t+.02*yt],k:_()})}for(let Y of nt)h.push(Y)}let A=[];for(let B of r){if(B.bushy||!B.pad)continue;let X=e==="low"?.5:.3,O=Math.ceil(B.pad*2/X);for(let U=0;U<O;U++)for(let Z=0;Z<O;Z++){let nt=B.x-B.pad+(Z+n())*X,Y=B.z-B.pad+(U+n())*X;Math.hypot(nt-B.x,Y-B.z)<(B.towerR??1.5)+1||A.push({x:nt,z:Y,s:.22+.2*n(),h:.16+.2*n(),rot:n()*6.283,tone:n()})}}let D=0;if(A.length){let B=new Xa(1,1,5,1,!0);B.translate(0,.5,0),B.rotateX(Math.PI),B.translate(0,1,0);let X=Fh(new Je({color:16777215,side:ye}),t,{grow:.05,tuft:!0}),O=new yi(B,X,A.length),U=new Kt,Z=new We,nt=new ci,Y=new Yt,st=new $,xt=new $;A.forEach((Et,lt)=>{nt.set(0,Et.rot,0),Z.setFromEuler(nt),st.set(Et.s,Et.h,Et.s),xt.set(Et.x,0,Et.z),U.compose(xt,Z,st),O.setMatrixAt(lt,U),Y.setRGB(.1+.09*Et.tone,.36+.16*Et.tone,.03+.03*Et.tone),O.setColorAt(lt,Y)}),O.instanceMatrix.needsUpdate=!0,O.instanceColor.needsUpdate=!0,O.receiveShadow=!0,O.frustumCulled=!1,O.name="surface.padgrass",i.add(O),D=A.length,a.push(B,X,O)}if(c.length){let B=new yi(u,x,c.length);c.forEach((X,O)=>{B.setMatrixAt(O,X.m),B.setColorAt(O,T.setRGB(X.c[0],X.c[1],X.c[2]))}),B.instanceMatrix.needsUpdate=!0,B.instanceColor.needsUpdate=!0,B.castShadow=!0,B.receiveShadow=!0,B.frustumCulled=!1,B.name="surface.bushes",B.customDepthMaterial=p,i.add(B),a.push(B)}if(h.length){let B=new yi(w,b,h.length);h.forEach((X,O)=>{B.setMatrixAt(O,X.m),B.setColorAt(O,T.setRGB(X.c[0],X.c[1],X.c[2]))}),B.instanceMatrix.needsUpdate=!0,B.instanceColor.needsUpdate=!0,B.receiveShadow=!0,B.frustumCulled=!1,B.name="surface.leaves",i.add(B),l=h.length,a.push(B)}let F={leaves:l,noCull:!1};function q(){}return{group:i,bushCount:o,leafCount:l,tuftCount:D,state:F,update:q,dispose(){for(let B of a)B.dispose?.()}}}var bg={high:{ppm:14,cropSpacing:.37,cropGrid:104,blades:7,core:3,tiles:11,lod:[22,35],coverPpm:6},low:{ppm:8,cropSpacing:.54,cropGrid:86,blades:5,core:3,tiles:8,lod:[24,38],coverPpm:4}};function Mg({renderer:s,scene:t,fieldSim:e=null,fieldDef:i,quality:n="high"}){let r=bg[n]??bg.high,a=pg(),o=fg(i,2),l=ug(256),c=dg(i,o,r.coverPpm);a.uNoise.value=l,a.uCover.value=c;let h=new kh(s,o,r.ppm,a),u=Mf[i.crop]??Mf.wheat,d=i.cropAngle??0,m=Math.cos(d),f=Math.sin(d);a.uCropP.value.set(u.row,m,f,1),a.uCropShape.value.set(u.height,u.size*r.cropSpacing/.37,u.lean,u.wind),a.uCropFarA.value.copy(sa(u.farA)),a.uCropFarB.value.copy(sa(u.farB)),a.uCropUnder.value.copy(sa(u.under)),a.uCropTop.value.copy(sa(u.top)),a.uCropBase.value.copy(sa(u.base)),a.uTune2.value.x=u.rowContrast;let x=Math.max(1.2,...(i.obstacles??[]).map(T=>T.towerR??1.5));a.uTune2.value.y=x+.9;let p=new He;p.name="surface";let g=mg(i,a);p.add(g.mesh);let y=r.cropSpacing;a.uCropP.value.x=y;let M=yg(a,{spacing:y,grid:r.cropGrid,blades:r.blades,core:r.core,tiles:r.tiles,lod:r.lod,polygon:i.polygon});p.add(M.mesh),a.uCropGrid.value.set(0,0,M.G,M.radius),a.uCrop3D.value.set(0,0,M.radius);let _=_g(i,a,n);p.add(_.group),t.add(p);let w=new $,b=new $,v=0,S=!0,E={group:p,map:h,quality:n,debug:{crop:M.state,pads:_.state},paint(T){h.add(T)},paintMany(T,{dry:R=!1}={}){let P=R?-1e3:h.time;for(let C=0;C<T.length;C++)h.add(T[C],P)},update({dt:T=0,time:R=0,camera:P,focus:C}={}){v++,h.time=R,a.uTime.value=R,h.flush(!0);let k=performance.now()*.001;a.uWind.value=k%3600,a.uPulse.value=.5+.5*Math.sin(k*5.2);let I=C?.x??0,N=C?.z??0;if(P){P.getWorldPosition(b),P.getWorldDirection(w);let A=Math.hypot(w.x,w.z),F=M.radius*.6;w.y<-.001&&A>.001?F=Math.min(F,Math.max(0,b.y)*A/-w.y):A<=.001&&(F=0),I=b.x+(A>.001?w.x/A:0)*F,N=b.z+(A>.001?w.z/A:0)*F}a.uCrop3D.value.set(I,N,M.radius),a.uCropGrid.value.x=m*I+f*N,a.uCropGrid.value.y=-f*I+m*N,P&&_.update(b),P&&S&&M.update(P,a.uCropGrid.value.x,a.uCropGrid.value.y,m,f)},reset(){h.clear(),E.setHighlight(null)},syncFromSim(){let T=e;T?.state&&h.fillFromGrid(T.state,T.nx,T.nz,T.minX,T.minZ,T.cell??.25,Math.atan2(f,m))},fillAll(){h.fillAll(Math.atan2(f,m))},setHighlight(T){let R=a.uHi.value;for(let P=0;P<ys;P++){let C=T?.[P];C?R[P].set(C.x,C.z,Math.min(7,Math.max(1.6,Math.sqrt((C.area??1)/Math.PI)*1.5+1.3)),0):R[P].set(0,0,0,0)}},tune(T={}){let R=a.uTune.value,P=a.uTune2.value;T.soilGain!==void 0&&(R.x=T.soilGain),T.cropGain!==void 0&&(R.y=T.cropGain),T.wet!==void 0&&(R.z=T.wet),T.relief!==void 0&&(R.w=T.relief),T.rowContrast!==void 0&&(P.x=T.rowContrast),T.grassGain!==void 0&&(P.z=T.grassGain),T.crop3D!==void 0&&(a.uCropP.value.w=T.crop3D?1:0,S=!!T.crop3D,S||(M.mesh.visible=!1))},stats(){return{quality:n,map:[h.w,h.h],ppm:+h.ppm.toFixed(2),strokes:h.total,flushes:h.flushes,cropInstances:M.count,cropTris:M.state.tris,cropTiles:M.state.tiles,cropRadius:M.radius,bushInstances:_.bushCount,leafInstances:_.leafCount,padTufts:_.tuftCount}},sampleDebug(T,R){try{return h.sample(T,R)}catch{return null}},dispose(){t.remove(p),g.dispose(),M.dispose(),_.dispose(),h.dispose(),l.dispose(),c.dispose()}};return E}var Af=70*Math.PI/180,Pf=[.62,-.785],wg=Math.hypot(...Pf),ji=new $(Pf[0]/wg*Math.cos(Af),Math.sin(Af),Pf[1]/wg*Math.cos(Af)).normalize(),If=new Yt("#fff2df"),Lf=3,Df=new Yt("#d5e0ff"),Sg=new Yt("#a8896c"),kf=1,No="#a5afda",Eg="#2f74d6",Tg=s=>new ce().set(...s).invert(),p2=Tg([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),m2=Tg([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),_s=new $,Rf=s=>{s=Math.min(Math.max(s,0),.98);let t=1-.983729*s,e=.0245786-.432951*s,i=-90537e-9-.238081*s;return(-e+Math.sqrt(Math.max(e*e-4*t*i,0)))/(2*t)};function Ag(s,t=new Yt){return t.set(s),_s.set(t.r,t.g,t.b).applyMatrix3(m2),_s.set(Rf(_s.x),Rf(_s.y),Rf(_s.z)).applyMatrix3(p2).multiplyScalar(.6),t.setRGB(Math.max(_s.x,4e-4),Math.max(_s.y,4e-4),Math.max(_s.z,4e-4))}var Cf=["r","g","b"].map(s=>(If[s]*Lf*ji.y+Df[s]*kf)/Math.PI);function ie(s,t=1){let e=Ag(s);return e.setRGB(e.r/Cf[0]*t,e.g/Cf[1]*t,e.b/Cf[2]*t)}function di(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var g2={},Uh=(s,t)=>g2[s]??=t();function x2(s,t){let e=di(t),i=new Float32Array(s*s);for(let n=0;n<i.length;n++)i[n]=e();return i}function tr(s,t,e,i=.5){let n=[],r=1,a=0;for(let o=0;o<t;o++)n.push({n:s<<o,a:x2(s<<o,e+o*17),amp:r}),a+=r,r*=i;return(o,l)=>{let c=0;for(let{n:h,a:u,amp:d}of n){let m=(o-Math.floor(o))*h,f=(l-Math.floor(l))*h,x=Math.floor(m)%h,p=Math.floor(f)%h,g=m-Math.floor(m),y=f-Math.floor(f);g=g*g*(3-2*g),y=y*y*(3-2*y);let M=(x+1)%h,_=(p+1)%h;c+=d*((u[p*h+x]*(1-g)+u[p*h+M]*g)*(1-y)+(u[_*h+x]*(1-g)+u[_*h+M]*g)*y)}return c/a}}function zh(s,t,e,{wrap:i=as,aniso:n=8,mips:r=!0}={}){let a=new vi(s,t,e,ii,Xe);return a.wrapS=a.wrapT=i,a.magFilter=ke,a.minFilter=r?Pi:ke,a.generateMipmaps=r,a.anisotropy=n,a.needsUpdate=!0,a}function Rg(){let t=Uh("noise",()=>{let e=new Uint8Array(1048576),i=52,n=di(5),r=new Float32Array(i*i),a=new Float32Array(i*i),o=new Float32Array(i*i);for(let p=0;p<i*i;p++)r[p]=n(),a[p]=n(),o[p]=n();let l=tr(8,5,11,.6),c=tr(110,2,23,.7),h=tr(4,5,37,.5),u=new Float32Array(512*512),d=new Float32Array(512*512),m=new Float32Array(512*512),f=new Float32Array(512*512);for(let p=0;p<512;p++)for(let g=0;g<512;g++){let y=g/512,M=p/512,_=p*512+g,w=y*i,b=M*i,v=Math.floor(w),S=Math.floor(b),E=9,T=0;for(let R=-1;R<2;R++)for(let P=-1;P<2;P++){let C=(S+R+i)%i*i+(v+P+i)%i,k=v+P+r[C]-w,I=S+R+a[C]-b,N=k*k+I*I;N<E&&(E=N,T=o[C])}u[_]=l(y,M),d[_]=c(y,M),m[_]=h(y,M),f[_]=(1-Math.sqrt(E))*.62+T*.28+d[_]*.35}let x=(p,g)=>{let y=0,M=0;for(let _ of p)y+=_;y/=p.length;for(let _ of p)M+=(_-y)**2;M=Math.sqrt(M/p.length);for(let _=0;_<p.length;_++)e[_*4+g]=Math.max(0,Math.min(255,128+(p[_]-y)/M*48))};return x(f,0),x(u,1),x(d,2),x(m,3),e});return zh(t,512,512)}function Cg(s,t,e,i){let n=document.createElement("canvas");n.width=s,n.height=t;let r=n.getContext("2d",{willReadFrequently:!0});r.fillStyle=`rgb(${e},0,0)`,r.fillRect(0,0,s,t),i(r);let a=r.getImageData(0,0,s,t).data,o=new Uint8Array(s*t*4);for(let l=0;l<t;l++)for(let c=0;c<s;c++){let h=((t-1-l)*s+c)*4,u=(l*s+c)*4;o[h]=o[h+1]=o[h+2]=a[u],o[h+3]=a[u+1]}return o}var Fo=s=>`rgb(${Math.max(0,Math.min(255,s|0))},255,0)`;function Pg(){let s=Uh("leaf",()=>Cg(512,256,150,t=>{let e=di(77);t.save(),t.beginPath(),t.rect(0,0,254,256),t.clip();for(let i=0;i<330;i++){let n=e()*6.283,r=Math.sqrt(e())*(92+26*Math.sin(n*5+1)),a=128+Math.cos(n)*r,o=128+Math.sin(n)*r;t.save(),t.translate(a,o),t.rotate(e()*6.283),t.fillStyle=Fo(95+i/330*90+e()*70),t.beginPath(),t.ellipse(0,0,11+e()*6,5+e()*3,0,0,7),t.fill(),t.restore()}t.restore(),t.fillStyle="rgb(255,255,0)",t.fillRect(256,0,256,256)}));return zh(s,512,256,{wrap:xi,aniso:4})}function Ig(){let s=Uh("tuft",()=>Cg(512,512,140,t=>{let e=di(31);t.lineCap="round";for(let i of[128,384]){t.save(),t.beginPath(),t.rect(i-126,2,252,252),t.clip();let n=i>200,r=n?11:10;for(let a=0;a<r;a++){let o=a*2.4+e()*.5,l=Math.sqrt((a+.3)/r)*88,c=i+Math.cos(o)*l,h=128+Math.sin(o)*l,u=e()*90,d=(n?20:25)+e()*14;for(let m=0;m<17;m++){let f=m/17,x=e()*6.283,p=n?d*(.55+e()*.75)*(1-f*.4):13+e()*14,g=n?0:d*Math.sqrt(e())*1.15,y=e()*6.283,M=c+Math.cos(y)*g,_=h+Math.sin(y)*g;t.strokeStyle=Fo(40+u+f*95+e()*45),t.lineWidth=n?5:8+e()*5,t.beginPath(),t.moveTo(M,_),t.lineTo(M+Math.cos(x)*p,_+Math.sin(x)*p),t.stroke()}}t.restore()}t.translate(0,256),t.save(),t.beginPath(),t.rect(2,0,252,256),t.clip();for(let i=0;i<74;i++){let n=34+e()*188,r=120+e()*100,a=(e()-.5)*60+(n-128)*.22,o=i/74;t.strokeStyle=Fo(70+o*80+e()*30),t.lineWidth=3+e()*3,t.beginPath(),t.moveTo(n,256),t.quadraticCurveTo(n,256-r*.6,n+a,256-r),t.stroke(),t.strokeStyle=Fo(135+o*80+e()*50),t.lineWidth=8+e()*5;let l=n+a,c=256-r;t.beginPath(),t.moveTo(l,c),t.lineTo(l+a*.22,Math.max(8,c-20-e()*12)),t.stroke()}t.restore(),t.save(),t.beginPath(),t.rect(258,0,252,256),t.clip();for(let i=0;i<80;i++){let n=300+e()*168,r=70+e()*150,a=(e()-.5)*120+(n-384)*.4,o=i/80;t.fillStyle=Fo(90+o*100+e()*50);let l=5+e()*5;t.beginPath(),t.moveTo(n-l,256),t.quadraticCurveTo(n-l*.5,256-r*.7,n+a,256-r),t.quadraticCurveTo(n+l,256-r*.6,n+l,256),t.fill()}t.restore()}));return zh(s,512,512,{wrap:xi,aniso:4})}function Lg(){let n=Uh("cloud",()=>{let r=new Uint8Array(1310720),a=tr(4,5,91,.6),o=tr(4,5,191,.6),l=di(1234);for(let c=0;c<8;c++){let h=c>=5,u=h?12:17,d=[],m=c%4*256,f=(c>>2)*160;for(let x=0;x<u;x++){let p=l()*2-1,g=1-Math.abs(p)**1.7,y=(h?9:12)+g*(h?14:24)*(.5+l()*.6);d.push([128+p*(h?88:74),48+(h?3:8)*l()+l()*g*(h?12:42),y])}for(let x=0;x<160;x++)for(let p=0;p<256;p++){let g=p/256*.8+c*.137,y=x/160*.5+c*.31,M=p+(a(g,y)-.5)*46,_=x+(o(g,y)-.5)*38,w=0,b=0,v=0;for(let[k,I,N]of d){let A=(M-k)/N,D=(_-I)/N,F=1-A*A-D*D;if(F>-.35){let q=Math.max(0,F+.35);w=Math.max(w,q);let B=q*q*q;b+=B*(.5+.5*Math.max(-1,Math.min(1,D*1.1-A*.25))),v+=B}}let S=Math.max(0,Math.min(1,(_-34)/16)),E=Math.max(0,Math.min(1,w*1.9-.12))*S,T=Math.max(0,Math.min(1,(_-40)/60)),R=v>0?.55*(b/v)+.45*T:0,P=Math.min(1,p/12,(255-p)/12,x/8,(159-x)/8),C=((f+x)*1024+m+p)*4;r[C]=r[C+1]=r[C+2]=Math.min(255,(R*1.05+(o(g*2.3,y*2.3)-.5)*.35)*255|0)<0?0:Math.max(0,Math.min(255,(R*1.05+(o(g*2.3,y*2.3)-.5)*.35)*255)),r[C+3]=E*E*(3-2*E)*P*255}}return r});return zh(n,1024,320,{wrap:xi,aniso:1})}var aa={grass:0,wheat:1,ripe:2,orange:3,soil:4,village:5,green:6,stubble:7,wood:8},Pe=1536,Qi=1024,Dg=[["#45662c","#83a148"],["#976638","#d3a963"],["#8a5019","#d2943a"],["#9a4f2d","#de9060"],["#231a18","#4b3a33"],["#6a8042","#a9a486"],["#4f7a2a","#93bd4e"],["#a98a55","#dcc48e"],["#2c4f22","#56803a"]];function v2(s,t,e){let i=1e12,n=1;for(let r=0,a=s.length-1;r<s.length;a=r++){let o=s[a][0]-s[r][0],l=s[a][1]-s[r][1],c=t-s[r][0],h=e-s[r][1],u=Math.max(0,Math.min(1,(c*o+h*l)/(o*o+l*l))),d=c-o*u,m=h-l*u;i=Math.min(i,d*d+m*m);let f=e>=s[r][1],x=e<s[a][1],p=o*h>l*c;(f&&x&&p||!f&&!x&&!p)&&(n=-n)}return n*Math.sqrt(i)}function kg(s){let t=s.polygon,e=t.map(I=>I[0]),i=t.map(I=>I[1]),n=Math.min(...e),r=Math.max(...e),a=Math.min(...i),o=Math.max(...i),l=s.scenery,c=l.neighbours,h=di([...s.id].reduce((I,N)=>I*31+N.charCodeAt(0),7)),u=[],d=(n+r)/2,m=9,f=(I,N,A,D,F)=>{let q=[];for(let B=0;B<I.length;B++){let X=I[B],O=I[(B+1)%I.length],U=(X[0]*N+X[1]*A-D)*F,Z=(O[0]*N+O[1]*A-D)*F;if(U<=0&&q.push(X),U*Z<0){let nt=U/(U-Z);q.push([X[0]+(O[0]-X[0])*nt,X[1]+(O[1]-X[1])*nt])}}return q},x=I=>N=>{let A={type:aa[I]??0,tint:h(),ang:h(),poly:N};return u.push(A),{leaf:A}},p=(I,N,A,D,F,q=!1)=>B=>{let X=f(B,I,N,A,1),O=f(B,I,N,A,-1);return{nx:I,nz:N,d:A,hid:q,a:D(X),b:F(O)}},g=(I,N,A,D)=>p(1,0,I,N,A,D),y=(I,N,A,D)=>p(0,1,I,N,A,D),M=["wheat","wheat","ripe","orange","soil","soil","grass","green","stubble","wheat","wood"],_=I=>N=>{let A=1e9,D=-1e9,F=1e9,q=-1e9,B=0,X=0;for(let[yt,Ut]of N)A=Math.min(A,yt),D=Math.max(D,yt),F=Math.min(F,Ut),q=Math.max(q,Ut),B+=yt,X+=Ut;if(N.length<3)return x("grass")(N);B/=N.length,X/=N.length;let O=D-A,U=q-F,Z=Math.hypot(B,X),nt=150+Z*.22+h()*130;if(Math.max(O,U)<nt)return x(I??M[h()*M.length|0])(N);let Y=(h()-.5)*.34,st=Math.cos(Y),xt=Math.sin(Y),Et=.36+h()*.28,lt,ct,_t;return O>U?(lt=st,ct=xt,_t=(A+O*Et)*st+X*xt):(lt=-xt,ct=st,_t=-B*xt+(F+U*Et)*st),p(lt,ct,_t,_(),_())(N)},w=[],b,v=(I,N,A,D,F)=>w.push({axis:I,pos:N,a:A,b:D,w:F}),S=c.north,E=c.south,T=g(r+130,y(a-215,_(),x(S)),_()),R=g(r+185,x(c.east),_());if(l.trackSide==="west"){let I=n-3,N=o+m+6;v(0,I,-Pe,Pe,2),v(1,N,-Pe,I,2.7),v(1,a-232,-Pe,Pe,2.6),v(1,o+190,I,Pe,2.4),b=g(I,y(a-62,y(a-150,_(),g(I-90,x("grass"),x("wood"))),y(N,g(n-290,_(),x(c.west)),g(I-170,_(),y(o+190,x(E==="grass"?"wheat":"soil"),_())))),y(a-2.4,T,y(o+m-1.5,R,y(o+190,g(r+70,x(E),_()),g(r+160,x("soil"),_())))))}else{let I=o+m+3;v(1,I,-Pe,Pe,2),v(0,n-16,I,Pe,2.5),v(0,r+200,-Pe,Pe,2.4),v(1,a-240,-Pe,Pe,2.6),b=y(I,y(a-2.4,g(n-40,_(),T),y(o+2,g(d,g(n-210,_(),x(c.west)),g(r+200,x(c.east),_()),!0),x("grass"))),g(n-16,g(n-220,_(),x("ripe")),y(I+180,g(r+90,x(E),x("soil")),_())))}let P=b([[-Pe,-Pe],[Pe,-Pe],[Pe,Pe],[-Pe,Pe]]),C=(I,N)=>{let A=P,D=1e9;for(;!A.leaf;){let F=A.nx*I+A.nz*N-A.d;A.hid||(D=Math.min(D,Math.abs(F))),A=F<0?A.a:A.b}return C.d=D,A.leaf};return{def:s,poly:t,x0:n,x1:r,z0:a,z1:o,headZ:o,H:m,leaves:u,roads:w,find:C,roadDist:(I,N)=>{let A=1e9;for(let D of w){let F=D.axis?N:I,q=D.axis?I:N,B=Math.max(D.a-q,q-D.b,0);A=Math.min(A,Math.hypot(F-D.pos,B)-D.w)}return A},dist:(I,N)=>v2(t,I,N)}}var Ng=s=>`
#define NP ${s.poly.length}
#define NR ${s.roads.length}
uniform sampler2D uLandA, uLandD, uNoise; uniform vec2 uPoly[NP]; uniform vec4 uRoad[NR]; uniform float uRoadW[NR]; uniform vec4 uHead; uniform vec3 uLo[9], uHi[9]; uniform float uTime;
float polyD(vec2 p){ float d=1e12,s=1.; for(int i=0;i<NP;i++){ int j=i==0?NP-1:i-1; vec2 e=uPoly[j]-uPoly[i],w=p-uPoly[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=uPoly[i].y,p.y<uPoly[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
float roadD(vec2 p){ float d=1e4; for(int i=0;i<NR;i++){ vec4 r=uRoad[i]; vec2 q=r.x<.5?p:p.yx; float al=max(max(r.z-q.y,q.y-r.w),0.),e=length(vec2(q.x-r.y,al))-uRoadW[i],k=9.,h=max(k-abs(d-e),0.)/k; d=min(d,e)-h*h*k*.25; } return d; }
vec2 landUV(vec2 p){ return p/${(2*Pe).toFixed(1)}+.5; }
`,y2=`
varying vec3 vW; float gH = 0.;
uniform vec3 uDirt, uDirtLo, uVerge, uVergeLo; uniform float uTuft; uniform vec3 uTuftC;
vec3 groundColor(vec2 p, float dist){
  vec4 a = texture2D(uNoise, p*.0427), b = texture2D(uNoise, mat2(.8,-.6,.6,.8)*p*.0157+.37), m = texture2D(uNoise, p*.0031);
  float dp = polyD(p), dr = roadD(p); vec4 la = texture2D(uLandA, landUV(p)); int t = int(la.r*255.+.5);
  float dq = texture2D(uLandD, landUV(p)).r*25.5, ed = (b.g-.5)*1.5+(a.g-.5)*1.1, px = max(fwidth(p.x)+fwidth(p.y),.02), pr = clamp(fwidth(dr),.03,3.), pq = clamp(fwidth(dq),.03,3.), pp = clamp(fwidth(dp),.03,3.);
  if(max(abs(p.x),abs(p.y))>${(Pe-8).toFixed(1)}) { t=0; dq=20.; }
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
`;function Fg({layout:s,tex:t,quality:e,shared:i}){let n=new Uint8Array(Qi*Qi*4),r=new Uint8Array(Qi*Qi),a=2*Pe/Qi;for(let v=0;v<Qi;v++)for(let S=0;S<Qi;S++){let E=(S+.5)*a-Pe,T=(v+.5)*a-Pe,R=s.find(E,T),P=v*Qi+S;n[P*4]=R.type,n[P*4+1]=R.tint*255,n[P*4+2]=R.ang*255,n[P*4+3]=255,r[P]=Math.min(255,s.find.d*10)}let o=new vi(n,Qi,Qi),l=new vi(r,Qi,Qi,ps);o.needsUpdate=l.needsUpdate=!0,l.minFilter=l.magFilter=ke,o.minFilter=o.magFilter=Te;let c={uLandA:{value:o},uLandD:{value:l},uNoise:{value:t.noise},uPoly:{value:s.poly.map(v=>new Bt(...v))},uRoad:{value:s.roads.map(v=>new se(v.axis,v.pos,v.a,v.b))},uRoadW:{value:s.roads.map(v=>v.w)},uHead:{value:new se(s.headZ,s.H,s.x0-1.5,0)},uLo:{value:Dg.map(v=>ie(v[0]))},uHi:{value:Dg.map(v=>ie(v[1]))},uTime:i.uTime,uDirt:{value:ie("#d2b6ae")},uDirtLo:{value:ie("#9b7f78")},uVerge:{value:ie("#b4b47c")},uVergeLo:{value:ie("#5f7d3c")},uTuft:{value:e==="high"?1:.6},uTuftC:i.uTuftC,uGain:{value:.93}},h=(v,S)=>new Bt(v,S),u=420,d=3400,m=[],f=[],x=-.06,p=s.poly.map((v,S)=>{let E=s.poly.length,T=s.poly[(S+E-1)%E],R=s.poly[(S+1)%E],P=T[0]-v[0],C=T[1]-v[1],k=R[0]-v[0],I=R[1]-v[1],N=Math.hypot(P,C),A=Math.hypot(k,I);return h(v[0]+(P/N+k/A)*.3,v[1]+(C/N+I/A)*.3)}),g=(v,S)=>{let E=m.length/3,T=Ki.triangulateShape(v,[S]);for(let P of[...v,...S])m.push(P.x,x,P.y);let R=[...v,...S];for(let[P,C,k]of T)(R[C].x-R[P].x)*(R[k].y-R[P].y)-(R[C].y-R[P].y)*(R[k].x-R[P].x)>0?f.push(E+P,E+k,E+C):f.push(E+P,E+C,E+k)},y=v=>[h(-v,-v),h(v,-v),h(v,v),h(-v,v)],M=Ki.isClockWise(p)?p:p.slice().reverse();g(y(u),M),g(y(d),y(u).reverse());let _=new _e;_.setAttribute("position",new ne(m,3)),_.setAttribute("normal",new ne(m.map((v,S)=>S%3===1?1:0),3)),_.setIndex(f);let w=new Je;w.userData.u=c,w.onBeforeCompile=v=>{Object.assign(v.uniforms,c),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
`+Ng(s)+y2).replace("#include <color_fragment>","diffuseColor.rgb = groundColor(vW.xz, length(vViewPosition));").replace("#include <normal_fragment_maps>","{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gd=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gd); }")},w.customProgramCacheKey=()=>"land"+s.poly.length+"_"+s.roads.length;let b=new fe(_,w);return b.receiveShadow=!0,b.name="world-ground",b.renderOrder=2,{mesh:b,uniforms:c,dispose(){_.dispose(),w.dispose(),o.dispose(),l.dispose()}}}function Ug({layout:s,tex:t,quality:e,shared:i,land:n}){let r=e==="high",a=r?106e3:23e3,o=r?104:88,l=new _e,c=[],h=[],u=[];for(let X=0;X<2;X++){let O=X?0:1,U=X?1:0,Z=X*4;for(let[nt,Y]of[[-1,0],[1,0],[1,1],[-1,1]])c.push(nt*O,Y,nt*U),h.push(nt*.5+.5,Y);u.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}for(let[X,O]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.push(X*1.2,.72+X*.2+O*.14,O*1.2),h.push(X*.5+.5,O*.5+1.5);u.push(8,10,9,8,11,10),l.setAttribute("position",new ne(c,3)),l.setAttribute("normal",new ne(c.map((X,O)=>O%3===1?1:0),3)),l.setAttribute("uv",new ne(h,2)),l.setIndex(u),i.uTuftC.value.z=o;let m=(()=>{let X=new Je({map:t.tuft,alphaTest:.4,side:ye});return X.onBeforeCompile=O=>{Object.assign(O.uniforms,n.uniforms,X.userData.tiles),O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
`+Ng(s)+`
      uniform float uTiles[196]; uniform vec4 uTileP; uniform vec3 uTuftLod; uniform float uGain, uTuft;
      float tRnd(uint i){ i=i*747796405u+2891336453u; i=((i>>((i>>28u)+4u))^i)*277803737u; i^=i>>22u; return float(i>>8u)*(1./16777216.); } uniform vec3 uTuftC, uVerge, uVergeLo; varying vec3 vC;`).replace("#include <uv_vertex>",`#include <uv_vertex>
      /* no per-instance buffers: instance = (slot, local). uTiles gives the slot's tile, the rest is hashed, so any set of tiles is ONE draw.
         uTileP = instances kept in a far tile, instances per tile, tiles per side, number of near slots (near tiles first, all instances; then far tiles). local/perTile is the LOD rank (far draws only the first KEEP share). */
      int tKeep=int(uTileP.x), tPer=int(uTileP.y), tT=int(uTileP.z), tNear=int(uTileP.w), tSlot, tLoc; if(gl_InstanceID<tNear*tPer){ tSlot=gl_InstanceID/tPer; tLoc=gl_InstanceID-tSlot*tPer; } else { int q=gl_InstanceID-tNear*tPer; tSlot=tNear+q/tKeep; tLoc=q-(q/tKeep)*tKeep; } int tTile=int(uTiles[tSlot]+.5); uint tK=uint(tTile*tPer+tLoc)*4u;
      vec4 aO=vec4((vec2(float(tTile-(tTile/tT)*tT),float(tTile/tT))+vec2(tRnd(tK),tRnd(tK+1u)))/float(tT), tRnd(tK+2u), tRnd(tK+3u)); float aR=(float(tLoc)+.5)/float(tPer);
      vec2 tp = uTuftC.z*(aO.xy+floor(uTuftC.xy/uTuftC.z-aO.xy+.5)); vec2 e2=abs(tp-uTuftC.xy)/uTuftC.z; float fd=1.-smoothstep(.0,.05,length(e2)-.27-.18*fract(aO.w*7.31));
      vec4 la=texture2D(uLandA,landUV(tp)); int t=int(la.r*255.+.5); float dq=texture2D(uLandD,landUV(tp)).r*25.5, dp=polyD(tp), dr=roadD(tp);
      vec4 nn=texture2D(uNoise,tp*.0427), nb=texture2D(uNoise,mat2(.8,-.6,.6,.8)*tp*.0157+.37); float ed=(nb.g-.5)*1.5+(nn.g-.5)*1.1;
      bool verge = dq+ed*.7<1.5 || dp+ed*.5<1.7 || dr+ed*.75<.95 || (tp.y>uHead.x-.5&&tp.x>uHead.z&&dp+ed<uHead.y); bool crop=!verge&&(t==1||t==2||t==3||t==6||t==7);
      float sz=0.,ht=0.; float k=aO.w; vec3 lo,hi;
      if(crop){ sz=.15+.11*k; ht=(t==7?.3:.55)+.42*aO.z*k; lo=uLo[t]*.5; hi=uHi[t]*(1.05+.3*(nb.g-.5)); hi=mix(hi,hi*vec3(1.07,.95,.85),nb.a)*(.9+.2*la.g); }
      else { sz=.13+.2*k*k; ht=.12+.5*k*k*nn.g*1.6; lo=uLo[0]*.8; hi=mix(uHi[0],uVerge,dr<1.6?step(.6,aO.z)*.9:step(.86,aO.z)*.7); if(!verge&&t!=0&&t!=8) sz=0.; if(aO.z<.25) sz=0.; }
      if(dp<.15||dr+ed*.28<.1) sz=0.; { float lf=smoothstep(uTuftLod.x,uTuftLod.y,distance(cameraPosition,vec3(tp.x,0.,tp.y))); float kk=aR>uTuftLod.z?1.-lf:1.+.45*lf; sz*=kk; ht*=min(kk,1.); } sz*=fd*${r?"1.06":"1.75"}; ht*=fd; if(sz<=0.) ht=0.; /* suppressed tufts collapse to ONE point: zero-width slivers used to leak sparkle pixels over the soil */
      float top=step(1.5,abs(position.x)+abs(position.z)); vMapUv = vec2(uv.x*.5+(crop?0.:.5), top>.5?(uv.y*.492+.004):(uv.y*.49+.005)); if(aO.z>.5) vMapUv.x=(crop?.5:1.5)-vMapUv.x; vC=mix(lo,hi,top>.5?.92:smoothstep(.1,.95,uv.y))*(crop?uGain*(.56+.5*nn.r+.36*fract(aO.w*13.7)):.75+.4*k);
      /* toward the rim of the tuft disc the clumps take the colour of the ground they stand on, so the 3D zone melts into the flat shading (no ring) */
      if(crop){ float rim=smoothstep(.2,.46,length(e2)); vec3 gm=mix(uLo[t],uHi[t],.56)*(.9+.2*la.g)*(1.-.4*uTuft*(1.-smoothstep(.26,.46,length(e2)))); vC=mix(vC,gm*1.04,rim*.85); }`).replace("#include <begin_vertex>",`float an=aO.z*6.283, cc=cos(an), ss=sin(an); float sw=(sin(uTime*1.6+tp.x*.22+tp.y*.16)+.5*sin(uTime*2.7+tp.x*.7))*.05*min(uv.y,1.)*ht;
      vec3 transformed=vec3(tp.x+(position.x*cc-position.z*ss)*sz+sw, position.y*ht-.08, tp.y+(position.x*ss+position.z*cc)*sz+sw*.6);`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); diffuseColor=vec4(vC*(.12+tx.r*1.25), tx.a*(1.+max(0.,log2(max(length(dFdx(vMapUv*vec2(512.))),length(dFdy(vMapUv*vec2(512.)))))) *(vMapUv.x<.5&&vMapUv.y>.5?.13:.3)));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},X.customProgramCacheKey=()=>"tufts2"+e+s.poly.length+"_"+s.roads.length,X})(),f=r?11:8,x=.45,p=r?[24,40]:[20,32];n.uniforms.uTuftLod={value:new $(p[0],p[1],x)};let g=Math.floor(a/(f*f)),y=Math.floor(g*x);n.uniforms.uTuftLod.value.z=y/g;let M=new Float32Array(196),_=new Float32Array(196),w={value:new se(y,g,f,0)},b=new Vi;for(let X of["position","normal","uv"])b.setAttribute(X,l.attributes[X]);b.setIndex(l.index),b.instanceCount=0,m.userData.tiles={uTiles:{value:M},uTileP:w};let v=new fe(b,m);v.frustumCulled=!1,v.receiveShadow=!0,v.matrixAutoUpdate=!1,v.visible=!1,v.name="world-tufts";let S=[];for(let X=0;X<f*f;X++)S.push({id:X,x0:X%f/f*o,y0:Math.floor(X/f)/f*o});let E=new Ji,T=new Kt,R=new hi,P=new $,C=X=>X-o*Math.floor(X/o+.5),k=o/f,I=o*.5,N={tris:0,tiles:0,noCull:!1},A=[Math.min(...s.poly.map(X=>X[0])),Math.min(...s.poly.map(X=>X[1])),Math.max(...s.poly.map(X=>X[0])),Math.max(...s.poly.map(X=>X[1]))],D=(X,O,U,Z)=>{for(let nt=0;nt<s.poly.length;nt++){let Y=s.poly[nt];if(Y[0]>X&&Y[0]<O&&Y[1]>U&&Y[1]<Z)return!0}return!1},F=s.poly,q=(X,O)=>{let U=!1;for(let Z=0,nt=F.length-1;Z<F.length;nt=Z++){let[Y,st]=F[Z],[xt,Et]=F[nt];st>O!=Et>O&&X<(xt-Y)*(O-st)/(Et-st)+Y&&(U=!U)}return U};function B(X){X.updateMatrixWorld(),T.copy(X.matrixWorld).invert().premultiply(X.projectionMatrix),E.setFromProjectionMatrix(T),X.getWorldPosition(P);let O=i.uTuftC.value.x,U=i.uTuftC.value.y,Z=0,nt=0;for(let Y of S){let st=C(Y.x0-O),xt=C(Y.y0-U),Et=!1,lt=1e9;for(let ct=0;ct<2;ct++)for(let _t=0;_t<2;_t++){let yt=Math.max(st-ct*o,-I),Ut=Math.min(st-ct*o+k,I),kt=Math.max(xt-_t*o,-I),It=Math.min(xt-_t*o+k,I);if(Ut<=yt||It<=kt)continue;let Ot=Math.max(yt,Math.min(0,Ut)),zt=Math.max(kt,Math.min(0,It));if(Ot*Ot+zt*zt>I*I)continue;let Nt=O+yt,ot=O+Ut,At=U+kt,bt=U+It,G=.8;R.center.set((Nt+ot)/2,.4,(At+bt)/2),R.radius=Math.hypot(ot-Nt,bt-At)/2+1.8,E.intersectsSphere(R)&&(Nt-G>A[0]&&ot+G<A[2]&&At-G>A[1]&&bt+G<A[3]&&q(Nt-G,At-G)&&q(ot+G,At-G)&&q(ot+G,bt+G)&&q(Nt-G,bt+G)&&!D(Nt-G,ot+G,At-G,bt+G)||(Et=!0,lt=Math.min(lt,R.center.distanceTo(P)-R.radius)))}N.noCull&&(Et=!0,lt=0),Et&&(lt>p[1]?_[nt++]=Y.id:M[Z++]=Y.id)}for(let Y=0;Y<nt;Y++)M[Z+Y]=_[Y];w.value.w=Z,b.instanceCount=Z*g+nt*y,v.visible=b.instanceCount>0,N.tris=b.instanceCount*6,N.tiles=Z+nt}return{mesh:v,state:N,update:B,dispose(){b.dispose(),l.dispose(),m.dispose()}}}var er=s=>{let t=new Yt(s);return t.convertLinearToSRGB(),t};function zg({tex:s,quality:t,shared:e}){let i=new He;i.name="world-sky";let n=new no(1,32,24,0,Math.PI*2,0,Math.PI*.56),r=new Ne({side:ui,depthWrite:!1,toneMapped:!1,uniforms:{uH:{value:er(No)},uL:{value:er("#7fa6ea")},uM:{value:er("#4f92e6")},uZ:{value:er(Eg)},uNoise:{value:s.noise},uTime:e.uTime,uSun:{value:ji}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*500.),1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }",fragmentShader:`varying vec3 vD; uniform vec3 uH,uL,uM,uZ,uSun; uniform sampler2D uNoise; uniform float uTime;
    void main(){ vec3 d=normalize(vD); float e=max(d.y,0.); vec3 c=mix(uH,uL,smoothstep(0.,.06,e)); c=mix(c,uM,smoothstep(.035,.2,e)); c=mix(c,uZ,smoothstep(.2,.95,e));
      vec2 q=d.xz/(e+.12); vec2 w=vec2(q.x*.8+q.y*.6,-q.x*.6+q.y*.8); float t=uTime*.0006;
      float s=texture2D(uNoise,w*vec2(.05,.21)+vec2(t,.13)).g*.55+texture2D(uNoise,w*vec2(.11,.62)+vec2(t*1.7,.4)).a*.3+texture2D(uNoise,w*vec2(.34,1.7)).g*.15, k=texture2D(uNoise,q*.045+.21+t*.5).a;
      float ci=smoothstep(.5,.78,s)*smoothstep(.45,.66,k)*smoothstep(.02,.1,e); c=mix(c,vec3(.86,.89,.97),ci*.42);
      c+=vec3(1.,.93,.8)*(pow(max(dot(d,uSun),0.),900.)*1.2+pow(max(dot(d,uSun),0.),24.)*.13);
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }`}),a=new fe(n,r);a.frustumCulled=!1,a.renderOrder=5,i.add(a);let o=t==="high"?150:96,l=di(4242),c=new Float32Array(o*4),h=new Float32Array(o*4);for(let f=0;f<o;f++){let x=f/o,p=x<.42?.03+l()*.09:x<.86?.1+l()*.24:.4+l()*.75,g=p<.13,y=(g?.022+p*.16:.036+l()*.05)*(.7+l()*.7);c.set([l()*6.283,p,y,g?5+(l()*3|0):l()*5|0],f*4),h.set([.78+l()*.22,(g?.52:.8)+l()*.25,l()<.5?-1:1,l()],f*4)}let u=new Vi;u.setAttribute("position",new ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),u.setIndex([0,1,2,0,2,3]),u.setAttribute("aA",new Tn(c,4)),u.setAttribute("aB",new Tn(h,4)),u.instanceCount=o;let d=new Ne({transparent:!0,side:ye,depthWrite:!1,toneMapped:!1,uniforms:{uMap:{value:s.cloud},uTime:e.uTime,uTop:{value:er("#f3edf6")},uBase:{value:er("#a7a2cf")},uHaze:{value:er("#d3b6cf")}},vertexShader:`attribute vec4 aA,aB; varying vec2 vU; varying vec4 vB; varying float vE; uniform float uTime; void main(){ float az=aA.x+uTime*.0011*(.7+.6*aB.w), el=aA.y; vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el)), r=vec3(-sin(az),0.,cos(az)), u=cross(d,r); if(u.y<0.)u=-u;
      vec3 p=d+(r*position.x*aB.z+u*position.y*.625*aB.y)*aA.z; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*(p*500.),1.); gl_Position=q; gl_Position.z=q.w*.999998; vec2 c=vec2(mod(aA.w,4.),floor(aA.w/4.)); vU=(c+position.xy*.5+.5)*vec2(.25,.5); vB=aB; vE=el; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTop,uBase,uHaze; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ vec4 t=texture2D(uMap,vU); vec3 c=mix(uBase,uTop,smoothstep(.12,.72,t.r)); float h=1.-smoothstep(.03,.17,vE); c=mix(c,uHaze,h*.55); gl_FragColor=vec4(c,t.a*vB.x*(1.-.25*h)); }"}),m=new fe(u,d);return m.frustumCulled=!1,m.renderOrder=-5,i.add(m),{group:i,dispose(){n.dispose(),r.dispose(),u.dispose(),d.dispose()}}}var Ue=new $,tn=new $,Fn=new $,Ie=new $,Oh=new $,Bh=[.75,.5],ki=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.f=[],this.i=[]}get count(){return this.p.length/3}vert(t,e,i,n,r,a,o,l=Bh[0],c=Bh[1],h=0){return this.p.push(t,e,i),this.n.push(n,r,a),this.c.push(o.r,o.g,o.b),this.u.push(l,c),this.f.push(h),this.count-1}quad(t,e,i,n,r){Ue.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),tn.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Ie.crossVectors(Ue,tn).normalize();let a=this.count;for(let o of[t,e,i,n])this.vert(...o,Ie.x,Ie.y,Ie.z,r);this.i.push(a,a+1,a+2,a,a+2,a+3)}tri(t,e,i,n){Ue.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),tn.set(i[0]-t[0],i[1]-t[1],i[2]-t[2]),Ie.crossVectors(Ue,tn).normalize();let r=this.count;for(let a of[t,e,i])this.vert(...a,Ie.x,Ie.y,Ie.z,n);this.i.push(r,r+1,r+2)}box(t,e,i,n,r,a,o,l=0,c=o){let h=Math.cos(l),u=Math.sin(l),d=(m,f,x)=>{let p=m*n/2,g=x*a/2;return[t+p*h+g*u,e+f*r,i-p*u+g*h]};this.quad(d(-1,0,1),d(1,0,1),d(1,1,1),d(-1,1,1),o),this.quad(d(1,0,-1),d(-1,0,-1),d(-1,1,-1),d(1,1,-1),o),this.quad(d(1,0,1),d(1,0,-1),d(1,1,-1),d(1,1,1),o),this.quad(d(-1,0,-1),d(-1,0,1),d(-1,1,1),d(-1,1,-1),o),this.quad(d(-1,1,1),d(1,1,1),d(1,1,-1),d(-1,1,-1),c)}house(t,e,i,n,r,a,o,l,c,h=0){let u=Math.cos(h),d=Math.sin(h),m=.5,f=(y,M,_)=>[t+y*u+_*d,e+M,i-y*d+_*u],x=n/2,p=a/2;this.quad(f(-x,0,p),f(x,0,p),f(x,r,p),f(-x,r,p),l),this.quad(f(x,0,-p),f(-x,0,-p),f(-x,r,-p),f(x,r,-p),l),this.quad(f(x,0,p),f(x,0,-p),f(x,r,-p),f(x,r,p),l),this.quad(f(-x,0,-p),f(-x,0,p),f(-x,r,p),f(-x,r,-p),l),this.tri(f(x,r,p),f(x,r,-p),f(x,r+o,0),l),this.tri(f(-x,r,-p),f(-x,r,p),f(-x,r+o,0),l);let g=o/p*m;this.quad(f(-x-m,r-g,p+m),f(x+m,r-g,p+m),f(x+m,r+o+.05,0),f(-x-m,r+o+.05,0),c),this.quad(f(x+m,r-g,-p-m),f(-x-m,r-g,-p-m),f(-x-m,r+o+.05,0),f(x+m,r+o+.05,0),c)}lathe(t,e,i,n,r=16,a=!0){for(let o=0;o<n.length-1;o++){let[l,c]=n[o],[h,u]=n[o+1],d=n[o][2],m=l-h,f=u-c,x=Math.hypot(m,f)||1,p=m/x,g=f/x,y=this.count;for(let M=0;M<=r;M++){let _=M/r*Math.PI*2,w=Math.cos(_),b=Math.sin(_);this.vert(t+w*l,e+c,i+b*l,w*g,p,b*g,d),this.vert(t+w*h,e+u,i+b*h,w*g,p,b*g,d)}for(let M=0;M<r;M++){let _=y+M*2;this.i.push(_,_+1,_+3,_,_+3,_+2)}}if(a){let[o,l,c]=n[n.length-1];if(o>.01){let h=this.vert(t,e+l,i,0,1,0,c??n[n.length-2][2]);for(let u=0;u<=r;u++){let d=u/r*Math.PI*2;this.vert(t+Math.cos(d)*o,e+l,i+Math.sin(d)*o,0,1,0,c??n[n.length-2][2])}for(let u=0;u<r;u++)this.i.push(h,h+2+u,h+1+u)}}}tube(t,e,i,n,r,a=5){Fn.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),Oh.set(Math.abs(Fn.y)>.9?1:0,Math.abs(Fn.y)>.9?0:1,0),Ue.crossVectors(Oh,Fn).normalize(),tn.crossVectors(Fn,Ue);let o=this.count;for(let l=0;l<=a;l++){let c=l/a*Math.PI*2,h=Math.cos(c),u=Math.sin(c);Ie.set(Ue.x*h+tn.x*u,Ue.y*h+tn.y*u,Ue.z*h+tn.z*u),this.vert(t[0]+Ie.x*i,t[1]+Ie.y*i,t[2]+Ie.z*i,Ie.x,Ie.y,Ie.z,r),this.vert(e[0]+Ie.x*n,e[1]+Ie.y*n,e[2]+Ie.z*n,Ie.x,Ie.y,Ie.z,r)}for(let l=0;l<a;l++){let c=o+l*2;this.i.push(c,c+2,c+1,c+1,c+2,c+3)}}blob(t,e,i,n,r,a,o,l,c=1,h=.12,u=Math.random,d=0){let m=new Gs(1,c),f=m.attributes.position,x=new Map,p=new Yt;for(let g=0;g<f.count;g++){Ue.fromBufferAttribute(f,g);let y=`${Ue.x.toFixed(3)},${Ue.y.toFixed(3)},${Ue.z.toFixed(3)}`,M=x.get(y);if(M===void 0){let _=1+(u()-.5)*2*h;Ie.set(Ue.x/n,Ue.y/r,Ue.z/a).normalize(),p.copy(o).lerp(l,Math.max(0,Math.min(1,Ie.y*.5+.5))),M=this.vert(t+Ue.x*n*_,e+Ue.y*r*_,i+Ue.z*a*_,Ie.x,Ie.y,Ie.z,p,Bh[0],Bh[1],d),x.set(y,M)}this.i.push(M)}m.dispose()}card(t,e,i,n,r,a,o,l,c,h,u,d,m,f,x){Fn.set(n,r,a).normalize(),Oh.set(Math.abs(Fn.y)>.9?1:0,Math.abs(Fn.y)>.9?0:1,0),Ue.crossVectors(Oh,Fn).normalize(),tn.crossVectors(Fn,Ue);let p=Math.cos(l)*o,g=Math.sin(l)*o,y=this.count;for(let[M,_,w,b]of[[-1,-1,u,d],[1,-1,m,d],[1,1,m,f],[-1,1,u,f]]){let v=M*p-_*g,S=M*g+_*p;this.vert(t+Ue.x*v+tn.x*S,e+Ue.y*v+tn.y*S,i+Ue.z*v+tn.z*S,c[0],c[1],c[2],h,w,b,x)}this.i.push(y,y+1,y+2,y,y+2,y+3)}build(){let t=new _e;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new ne(this.n,3)),t.setAttribute("color",new ne(this.c,3)),t.setAttribute("uv",new ne(this.u,2)),t.setAttribute("aFlag",new ne(this.f,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}};var oa=ie("#7a5c4c",1.1),Hh=ie("#4b382f"),Bg=[.004,.004,.496,.996];function la(s,t,e,i,n,r,a,o=1,l=.72,c=0){let h=e.reduce((m,f)=>m+f[3]*f[4],0),u=new Yt,d=new $;for(let[m,f,x,p,g]of e){s.blob(m,f,x,p*l,g*l,p*l,r,a,c,.1,t,o);let y=Math.max(3,Math.round(i*p*g/h));for(let M=0;M<y;M++){let _=(M+.5)/y*2-1,w=M*2.39996+t()*.6,b=Math.sqrt(1-_*_),v=b*Math.cos(w),S=b*Math.sin(w),E=_,T=n*(.75+t()*.5);d.set(v/p,E/g,S/p).normalize();let R=Math.max(0,Math.min(1,E*.55+.5+(t()-.5)*.3));u.copy(r).lerp(a,R).multiplyScalar(1.45),d.y+=.35,d.normalize(),s.card(m+v*p*.84,f+E*g*.84,x+S*p*.84,v+(t()-.5)*1.1,E+(t()-.5)*1.1+.25,S+(t()-.5)*1.1,T,t()*6.28,[d.x,d.y,d.z],u,...Bg,o)}}}var Vh=(s,t,e=.1)=>{let i=ie("#1e2a18",.55);for(let n=0;n<2;n++)s.card(n*.8,e+n*.01,n*.5,0,1,0,t,n*1.1,[0,1,0],i,...Bg,2)};function Nf(s,t,e=0){let i=di(s),n=new ki,r=ie("#26381a"),a=ie("#6d8238");if(t==="vfar")return n.tube([0,-.2,0],[.2,5,0],.34,.2,Hh,3),la(n,i,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],7,3.4,r,a,1,.8),Vh(n,6.2,.22),n.build();if(t==="far")return n.tube([0,-.2,0],[.2,5,0],.34,.2,Hh,3),la(n,i,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],20,2.3,r,a,1,.8),Vh(n,6.2,.22),n.build();let o=[],l=6,c=[.25,2.7,.1];n.tube([0,-.2,0],c,.42,.3,oa,6);for(let h=0;h<l;h++){let u=h/l*6.283+i()*.7,d=h===0?.6:2.5+i()*1.5,m=Math.cos(u)*d,f=Math.sin(u)*d,x=5.7+i()*1.1+(h===0?.9:0);o.push([m,x,f,2.1+i()*.8,1.05+i()*.4]),n.tube(c,[m*.8,x-.5,f*.8],.2,.07,Hh,4)}if(e===2){let h=[o[0],o[1],o[3],o[5]].map(([u,d,m,f,x])=>[u,d,m,f*1.22,x*1.12]);la(n,i,h,44,1.95,r,a)}else la(n,i,o,e?78:130,e?1.6:1.25,r,a);return Vh(n,5.6),n.build()}function Og(s,t,e=!1){let i=di(s),n=new ki,r=ie("#1f431c"),a=ie("#568a3a"),o=[],l=t?7:3;for(let c=0;c<l;c++){let h=c/l*6.283,u=c?.75+i()*.35:0;o.push([Math.cos(h)*u,.42+i()*.3+(c?0:.22),Math.sin(h)*u*.8,.72+i()*.28,.55+i()*.25])}return la(n,i,o,t?e?150:250:e?12:15,t?e?.29:.225:e?.8:.72,r,a,1,.86,t&&!e?1:0),t||Vh(n,1.7,.08),n.build()}function _2(){let s=di(8),t=new ki,e=ie("#2c481d"),i=ie("#7d9c40"),n=[];t.lathe(0,-.2,0,[[1.35,0,oa],[.85,.7,oa],[.68,2,oa],[.74,3.3,oa]],10,!1);let r=[[-2.6,6.2,.8],[2.7,6.4,1.2],[.6,6.6,-2.8],[-.6,6,2.9],[.3,9,.2],[-3.2,7.6,-2],[3,8,-1.9]];for(let[a,o,l]of r){let c=[a*.45,3.1+(o-3.1)*.5,l*.45];t.tube([a*.06,2.7,l*.06],c,.5,.3,oa,6),t.tube(c,[a,o,l],.3,.12,Hh,5)}for(let a=0;a<15;a++){let o=a*2.4,l=a/15,c=a<9?3.6+s()*1.3:1.9+s()*1.2,h=a<9?6.3+s()*1.7:9+s()*1.7;n.push([Math.cos(o)*c,h,Math.sin(o)*c,2+s()*.7,1.45+s()*.5])}return n.push([0,11,0,2.3,1.6],[0,8,0,3,2.2]),la(t,s,n,1050,.72,e,i,1,.74,1),t.build()}function Hg({layout:s,tex:t,quality:e,shared:i}){let n=new He;n.name="world-flora";let r=e==="high",a=[],o=I=>{let N=new Je({map:t.leaf,vertexColors:!0,alphaTest:.42,side:ye});return a.push(N),N.onBeforeCompile=A=>{A.uniforms.uTime=i.uTime,A.uniforms.uCam=i.uCam,A.uniforms.uFoc=i.uFoc,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute float aFlag; uniform float uTime; varying vec3 vWP; varying float vSh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { vec3 o=instanceMatrix[3].xyz; if(aFlag>.5&&aFlag<1.5){ float ph=o.x*.13+o.z*.17; float s=sin(uTime*1.1+ph+position.y*.4)*.6+sin(uTime*2.3+position.x*1.7+position.z*1.3+ph)*.4; transformed.xz+=s*.018*max(position.y,.3); } }`).replace("#include <project_vertex>",`mat4 iM=instanceMatrix; vec4 wp=modelMatrix*iM*vec4(transformed,1.); if(aFlag>1.5) wp.xz+=vec2(-1.35,1.7)*length(iM[1].xyz)*step(3.,length(position.xz)); vWP=wp.xyz; vSh=aFlag;
        vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying float vSh; uniform vec3 uCam,uFoc;`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); vec2 tq=vMapUv*vec2(512.,256.); tx.a*=1.+max(0.,.5*log2(max(dot(dFdx(tq),dFdx(tq)),dot(dFdy(tq),dFdy(tq)))))*.28; diffuseColor.rgb*=vMapUv.x>.5?vec3(1.):vec3(.3+1.15*tx.r); diffuseColor.a=tx.a;
        ${I?"{ vec3 ax=uFoc+vec3(0.,1.5,0.)-uCam; float tt=dot(vWP-uCam,ax)/dot(ax,ax); float dd=length(vWP-uCam-ax*clamp(tt,0.,1.)); float k=(1.-smoothstep(4.,8.5,dd))*smoothstep(1.02,.93,tt)*step(3.2,vWP.y); float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(k*.86>ig) discard; }":""}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},N.customProgramCacheKey=()=>"leaf"+I,N},l=o(!1),c=new Kt,h=new We,u=new $,d=new $,m=new $(0,1,0),f=new Yt,x=(I,N,A=l,D=!1,F=!1)=>{if(a.push(I),!N.length)return;let q=new Map;for(let X of N){let O=F?Math.floor((Math.atan2(X[2],X[0])/6.2832+.5)*F*.9999):0;(q.get(O)??q.set(O,[]).get(O)).push(X)}let B=[...q.values()];for(let X of B){if(!X.length)continue;let O=new yi(I,A,X.length);X.forEach(([U,Z,nt,Y,st,xt,Et,lt,ct,_t],yt)=>{c.compose(u.set(U,Z,nt),h.setFromAxisAngle(m,Et),d.set(Y,st,xt)),O.setMatrixAt(yt,c),O.setColorAt(yt,f.setRGB(lt,ct,_t))}),O.castShadow=D,O.receiveShadow=D,O.computeBoundingSphere(),O.frustumCulled=!0,n.add(O),a.push(O)}},p=di(s.def.id.length*977+3),g=[[],[]],y=[],M=[],_=500,w=()=>{let I=p();return I<.12?[1.7,.8,.66]:I<.3?[1.35,.98,.8]:I<.6?[.72,.9,.72]:[1,1,1]},b=(I,N,A=1)=>{let D=s.dist(I,N);if(D<75||s.roadDist(I,N)<5||Math.max(Math.abs(I),Math.abs(N))>1500)return;A*=.85+p()*.5;let F=w(),q=.8+p()*.4,B=[I,-.06,N,A*(.9+p()*.25),A*(.9+p()*.3),A,p()*6.28,F[0]*q,F[1]*q,F[2]*q,D];(D<240?g[p()*2|0]:y).push(B)},v=(I,N,A)=>{if(s.dist(I,N)<9||s.roadDist(I,N)<2.4)return;let F=.75+p()*.5;M.push([I,-.1,N,A*(1.2+p()*.5),A*(.8+p()*.4),A,p()*6.28,F*(p()<.15?1.35:1),F,F])};for(let I of s.leaves){let N=I.poly,A=0,D=0;for(let q of N)A+=q[0]/N.length,D+=q[1]/N.length;let F=s.dist(A,D);if(I.type===aa.wood){let q=N.map(O=>O[0]),B=N.map(O=>O[1]),X=F<400?8.5:14;for(let O=Math.min(...q);O<Math.max(...q);O+=X)for(let U=Math.min(...B);U<Math.max(...B);U+=X){let Z=O+(p()-.5)*X,nt=U+(p()-.5)*X;s.find(Z,nt)===I&&p()<.85&&b(Z,nt,1.05)}}if(I.type===aa.soil||I.type===aa.grass||I.type===aa.wheat)for(let q=0,B=p()*3|0;q<B;q++){let X=p()*N.length|0,O=.25+p()*.5;b(A+(N[X][0]-A)*O,D+(N[X][1]-D)*O,1.15)}for(let q=0;q<N.length;q++){let B=N[q],X=N[(q+1)%N.length],O=X[0]-B[0],U=X[1]-B[1],Z=Math.hypot(O,U);if(Z<24||Math.hypot((B[0]+X[0])/2,(B[1]+X[1])/2)>1480)continue;let nt=s.dist((B[0]+X[0])/2,(B[1]+X[1])/2),Y=p();if(Y<.3&&nt<620)for(let st=0;st<Z;st+=2.6+p()*1.4)p()<.12&&(st+=5+p()*14),v(B[0]+O*st/Z+(p()-.5),B[1]+U*st/Z+(p()-.5),.8+p()*.7);else if(Y<.72){let st=1+(p()*2.4|0),xt=nt>600?12:8;for(let Et=0;Et<st;Et++)for(let lt=0;lt<Z;lt+=xt*(.7+p()*.7)){let ct=(Et-(st-1)/2)*8+(p()-.5)*4;b(B[0]+O*lt/Z-U/Z*ct,B[1]+U*lt/Z+O/Z*ct)}}else if(Y<.86)for(let st=p()*40;st<Z;st+=25+p()*50)b(B[0]+O*st/Z,B[1]+U*st/Z,1.1)}}for(let I=0;I<(r?900:420);I++){let N=I*2.39996,A=620+640*Math.sqrt(I*.618%1),D=A+90*Math.sin(N*3),F=Math.round(N*14)/14;b(Math.cos(F+(p()-.5)*.06)*D,Math.sin(F+(p()-.5)*.06)*D,1.25)}if(s.def.scenery.neighbours.north==="village")for(let I=0;I<230;I++){let N=s.x0-3+p()*180,A=s.z0-76-p()**1.5*130;!i.blocked(N,A,7)&&(p()<.62||A>s.z0-105)&&b(N,A)}let S=(I,N)=>{for(;I.length>N;)I[p()*I.length|0]=I[I.length-1],I.pop()};g.forEach(I=>S(I,r?300:90)),S(y,r?2600:540),S(M,r?1500:400);let E=r?105:60,T=[...g[0],...g[1]];x(Nf(1,"near",r?0:1),T.filter(I=>I[10]<E)),x(Nf(2,"near",r?1:2),T.filter(I=>I[10]>=E)),x(Nf(3,"vfar"),y,l,!1,5),x(Og(4,!1,!r),M,l,!1,2);let R=[],P=s.def.start,C=(I,N=1)=>{let A=s.z1+6.6+(p()-.5)*.5;for(let D=0;D<2;D++)R.push([I+(D-.5)*2.1*N,-.05,A+(p()-.5)*.8,1.45*N,(1.05+p()*.25)*N,1.15*N,p()*6.28,.95+p()*.1,1,.9])};C(P.x-1.2),C(P.x+4.6,1.05),C(P.x+7.6,1);for(let I=P.x+17;I<s.x1-4;I+=9+p()*22)C(I,.75+p()*.4),p()<.5&&C(I+3.4,.8+p()*.3);x(Og(6,!0,!r),R,l,!0);let k=s.def.obstacles.filter(I=>I.type==="oak");if(k.length){let I=_2();x(I,k.map(N=>[N.x,0,N.z,1,1,1,.6,1,1,1]),o(!0),!0)}return{group:n,counts:{near:g[0].length+g[1].length,far:y.length,hedge:M.length},dispose(){a.forEach(I=>I.dispose())}}}var ca=36,ir=13.5,b2=1.42;function M2(s=28){let t=new ki,e=ie("#e4e8f4"),i=["#1c5a2c","#2f7446","#55936a","#86b295","#b4cbc4"].map(p=>ie(p,2.2)),n=ie("#b7b2b0");t.lathe(0,-.1,0,[[2.35,0,n],[2.3,.3,n],[1.9,.42,n],[1.5,.44,n]],s,!1);let r=p=>1.5+(.8-1.5)*Math.pow(p/ca,.85),a=[],o=.3;for(let p of i)a.push([r(o),o,p]),o+=.8;for(let p of[o,12,20,28,ca-1.2])a.push([r(p),p,e]);t.lathe(0,0,0,a,s);let l=ie("#dbdfee");for(let p of[13,25])t.lathe(0,p,0,[[r(p)+.03,0,l],[r(p)+.03,.16,l]],s,!1);let c=ie("#7d8794",1.6);t.box(-1.44,.55,0,.16,2.1,.95,c),t.box(-1.75,-.1,0,.9,.62,1.3,n),t.box(-2.3,-.1,0,.5,.32,1.3,n);let h=ie("#eceefc"),u=ie("#c3c9ea"),d=[[.01,-2.74],[.4,-2.7],[.8,-2.5],[1,-1.7],[1.08,0],[1,1.4],[.84,1.9]],m=14,f=t.count,x=new $;d.forEach(([p,g])=>{for(let y=0;y<=m;y++){let M=y/m*6.28318,_=Math.cos(M),w=Math.sin(M),b=1/Math.pow(Math.abs(_)**4+Math.abs(w)**4,.25);x.set(Math.sign(_)*Math.abs(_)**2,Math.sign(w)*Math.abs(w)**2,0).normalize(),t.vert(_*p*b,ca+w*p*b,g,x.x,x.y,x.z,w<-.2?u:h)}});for(let p=0;p<d.length-1;p++)for(let g=0;g<m;g++){let y=f+p*(m+1)+g;t.i.push(y,y+1,y+m+2,y,y+m+2,y+m+1)}return t.box(0,ca+1,-1.6,.8,.5,1,u),t.build()}function w2(){let s=new ki,t=ie("#eef0fc"),e=ie("#e0202c",1.15),i=ie("#dfe3f6"),n=new $,r=[[.9,-.6],[.95,.1],[.74,.65],[.35,1.05],[.02,1.18]],a=14,o=s.count;r.forEach(([u,d])=>{for(let m=0;m<=a;m++){let f=m/a*6.28318;n.set(Math.cos(f)*.9,Math.sin(f)*.9,d>0?d*.7:0).normalize(),s.vert(Math.cos(f)*u,Math.sin(f)*u,d,n.x,n.y,n.z,i)}});for(let u=0;u<r.length-1;u++)for(let d=0;d<a;d++){let m=o+u*(a+1)+d;s.i.push(m,m+1,m+a+2,m,m+a+2,m+a+1)}let l=[.5,1.5,2.6,4,6,8.3,8.3,10.1,10.1,11.7,11.7,ir-.35,ir],c=u=>u<1.6?.7:u<3.2?.7+(u-1.6)/1.6*.65:u>ir-.2?.14:1.35-(u-3.2)/(ir-3.2)*.85,h=u=>u===6||u>=10?e:t;for(let u=0;u<3;u++){let d=u*2.0943951,m=Math.cos(d),f=Math.sin(d);for(let x=0;x<l.length-1;x++){if(l[x]===l[x+1])continue;let p=h(x),g=_=>{let w=c(_),b=_<1.6?.6:.42*(1-_/ir)+.1,v=.5*(1-_/ir)**1.5+.06,S=Math.cos(v),E=Math.sin(v);return[[-.32*w,0],[0,b*.5],[.68*w,0],[0,-b*.5]].map(([T,R])=>{let P=T*S-R*E,C=T*E+R*S;return[P*m-_*f,P*f+_*m,C]})},y=g(l[x]),M=g(l[x+1]);for(let _=0;_<4;_++){let w=(_+1)%4;s.quad(y[w],y[_],M[_],M[w],p)}}}return s.build()}function S2(){let s=new ki,t=ie("#b3bccb",1.1),e=ie("#8f99ab"),i=ie("#5c7d76"),n=ie("#b1aca8"),r=38,a=l=>l<26?1.45-(1.45-.62)*l/26:.62-.3*(l-26)/12;for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){s.box(l*1.45,-.1,c*1.45,.55,.5,.55,n);let h=[0,26,r];for(let u=0;u<2;u++)s.tube([l*a(h[u]),h[u],c*a(h[u])],[l*a(h[u+1]),h[u+1],c*a(h[u+1])],.1,.085,t,4)}let o=.4;for(;o<r-1;){let l=Math.max(1.3,a(o)*1.9),c=Math.min(r,o+l),h=a(o),u=a(c),d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let f=d[m],x=d[(m+1)%4];s.tube([f[0]*h,o,f[1]*h],[x[0]*u,c,x[1]*u],.05,.05,e,3),s.tube([x[0]*h,o,x[1]*h],[f[0]*u,c,f[1]*u],.05,.05,e,3),s.tube([f[0]*u,c,f[1]*u],[x[0]*u,c,x[1]*u],.05,.05,e,3)}o=c}for(let[l,c]of[[28,4.6],[32,5.8],[35.8,3.8]])for(let h of[-1,1]){let u=a(l);for(let d of[-1,1])s.tube([h*u,l,d*u],[h*c,l+.15,0],.07,.05,t,3),s.tube([h*u,l+1.5,d*u],[h*c,l+.2,0],.06,.05,t,3);for(let d=1;d<4;d++){let m=h*(u+(c-u)*d/4);s.tube([m,l+.05,u*(1-d/4)],[m,l+1.4*(1-d/4)+.1,0],.04,.04,e,3)}s.tube([h*c,l+.1,0],[h*c,l-1.5,0],.1,.13,i,5)}return s.build()}var E2=[[28,4.6],[32,5.8],[35.8,3.8]];function Ff(s,t,e,i,n,r){let a=Math.cos(i),o=Math.sin(i),l=[],c=(w,b)=>[t+w*a+b*o,e-w*o+b*a],h=["#e9e2dc","#d9cfc6","#efe6d2","#c9b9ae","#b8765a"].map(w=>ie(w)),u=["#a5523a","#8d4a3b","#6b6f86","#56607e","#b56a4a"].map(w=>ie(w)),d=ie("#6f89b4",1.3),m=ie("#56698f",1.5),f=ie("#c9d2e4"),x=ie("#e6e9f2"),p=ie("#33415a"),g=(w,b,v)=>{let S=c(w,b);return l.push([S[0],S[1],v]),S};for(let w=0;w<(r?13:8);w++){let b=w%2,v=-70+w*11.5+n()*4,S=24-b*26-n()*8,E=g(v,S,8),T=i+(n()<.3?Math.PI/2:0)+(n()-.5)*.2,R=9+n()*4,P=3.4+(n()<.4?2.6:0);s.house(E[0],0,E[1],R,P,7+n()*2,2.8+n(),h[n()*5|0],u[n()*5|0],T);let C=c(v+2,S);s.box(C[0],P+1.6,C[1],.8,2.3,.8,u[1],T);for(let k=-1;k<2;k+=2){let I=c(v+k*R*.22,S+4.2);s.box(I[0],1.1,I[1],1.4,1.3,.3,p,i)}}for(let[w,b,v,S,E]of[[40,-34,46,17,6],[-44,-48,34,15,5.5],[96,-14,30,13,5]]){let T=g(w,b,v*.55);s.house(T[0],0,T[1],v,E,S,3,ie("#a9b4c9"),d,i+.05)}for(let w=0;w<8;w++){let b=g(74+w%4*7.6,-52-(w>>2)*8,5);s.lathe(b[0],0,b[1],[[3.6,0,f],[3.6,13,x],[.5,15.6,x]],14)}let y=g(62,-58,9);s.box(y[0],0,y[1],13,21,10,m,i,d),y=c(62,-58),s.box(y[0],21,y[1],6,9,6,m,i,d),y=g(118,-66,8),s.box(y[0],0,y[1],20,11,12,d,i,ie("#8396bd"));for(let[w,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=c(118+w*5,-66+b*4),S=c(118+w*2.4,-66+b*2.4);s.tube([v[0],11,v[1]],[S[0],36,S[1]],.4,.35,m,4)}for(let w=14;w<36;w+=5){let b=c(118,-66),v=9.5-(w-11)*.19;s.box(b[0],w,b[1],v,.5,v*.85,m,i)}y=c(118,-66),s.box(y[0],36,y[1],7,2.6,6,m,i);let M=c(66,-58),_=c(88,-52);if(s.tube([M[0],27,M[1]],[_[0],17,_[1]],.7,.7,d,4),y=c(62,-58),s.tube([y[0],30,y[1]],[y[0],44,y[1]],.18,.06,m,4),r)for(let w=0;w<14;w++){let b=c(-30+w%7*4.2,-10-(w>6?9:0));s.box(b[0],.1,b[1],1.9,1.3,4.2,ie(["#e8ecf5","#b03038","#3b4a66","#d8d2c8"][w&3]),i)}return l}function Vg(s){return s.def.scenery.neighbours.north==="village"?{x:s.x0+78,z:s.z0-128,rot:.06,full:!0}:{x:s.x1+250,z:s.z0-380,rot:-.4,full:!1}}function Gg({layout:s,quality:t,shared:e}){let i=new He;i.name="world-structures";let n=[],r=t==="high",a=di(51),o=new Kt,l=new Kt,c=new Kt,h=new Je({vertexColors:!0});n.push(h);let u=new Je({vertexColors:!0,emissive:new Yt("#8ea6e6"),emissiveIntensity:.24});n.push(u),u.onBeforeCompile=O=>{O.fragmentShader=O.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vColor.rgb;")};let d=s.def.obstacles.filter(O=>O.type==="turbine").map(O=>({x:O.x,z:O.z,s:1})),m=d.length;for(let[O,U]of[[-230,-760],[-90,-900],[60,-840],[210,-980],[420,-700],[820,260],[900,60],[-820,420],[-950,180],[120,980],[-140,1060]])s.roadDist(O,U)>6&&d.push({x:O,z:U,s:1.05});d.forEach((O,U)=>{O.yaw=b2+Math.sin(U*2.7)*.09,O.ph=(U*1.37+.4)%2.0944,O.w=.8+.16*Math.sin(U*4.1)});let f=M2(r?28:14),x=w2();n.push(f,x);let p=new yi(f,u,d.length),g=new yi(x,u,d.length);n.push(p,g),d.forEach((O,U)=>{o.makeRotationY(O.yaw).scale(new $(O.s,O.s,O.s)).setPosition(O.x,0,O.z),p.setMatrixAt(U,o),O.base=o.clone().multiply(l.makeTranslation(0,ca,2.6)).multiply(c.makeRotationX(-.07))});let y=O=>{for(let U=0;U<d.length;U++){let Z=d[U];o.makeRotationZ(Z.ph-O*Z.w),l.multiplyMatrices(Z.base,o),l.toArray(g.instanceMatrix.array,U*16)}g.instanceMatrix.needsUpdate=!0};g.instanceMatrix.setUsage(Wi),y(0);for(let O of[p,g])O.castShadow=!0,O.receiveShadow=!1,O.frustumCulled=!1,i.add(O);let M=new Ne({transparent:!0,side:ye,depthFunc:Pr,uniforms:{uSun:{value:ji},uBoxC:e.uBoxC,uBoxR:e.uBoxR,uBoxU:e.uBoxU,uBoxH:e.uBoxH},vertexShader:"uniform vec3 uSun; varying vec3 vP; varying float vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.xyz-=uSun*(w.y-.15)/uSun.y; vP=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; vec4 q=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.z,1.); gl_Position.z=q.z/max(q.w,.01)*gl_Position.w; }",fragmentShader:"uniform vec3 uBoxC,uBoxR,uBoxU; uniform float uBoxH; varying vec3 vP; varying float vD; void main(){ vec3 d=vP-uBoxC; if(abs(dot(d,uBoxR))<uBoxH&&abs(dot(d,uBoxU))<uBoxH) discard; float a=.6*(1.-smoothstep(260.,520.,vD)); if(a<.01) discard; gl_FragColor=vec4(.10,.065,.06,a); }"});n.push(M);for(let O of[p,g]){let U=O.geometry,Z=new yi(U,M,0);Z.instanceMatrix=O.instanceMatrix,Z.count=m,Z.frustumCulled=!1,Z.renderOrder=-8,m&&i.add(Z)}let _=s.def.obstacles.filter(O=>O.type==="pylon");if(_.length){let O=_[0],U=_[1]??{x:O.x+100,z:O.z},Z=U.x-O.x,nt=U.z-O.z,Y=Math.hypot(Z,nt),st=Z/Y,xt=nt/Y,Et=[[O.x-st*420,O.z-xt*420],[O.x-st*285,O.z-xt*285],[O.x-st*145,O.z-xt*145],[O.x,O.z],[U.x,U.z],[U.x+st*150,U.z+xt*150],[U.x+st*300,U.z+xt*300],[U.x+st*450,U.z+xt*450]],lt=S2();n.push(lt);let ct=Math.atan2(-xt,st)+Math.PI/2,_t=new yi(lt,h,Et.length);n.push(_t),Et.forEach(([Nt,ot],At)=>_t.setMatrixAt(At,o.makeRotationY(ct).setPosition(Nt,0,ot))),_t.castShadow=!0,_t.frustumCulled=!1,i.add(_t);let yt=[],Ut=Math.cos(ct),kt=-Math.sin(ct);for(let Nt=0;Nt<Et.length-1;Nt++)for(let[ot,At]of E2)for(let bt of[-1,1]){let G=Et[Nt],Ct=Et[Nt+1],Mt=Math.hypot(Ct[0]-G[0],Ct[1]-G[1]),wt=Math.min(4.5,Mt*Mt/5200),pt=14;for(let Ft=0;Ft<pt;Ft++)for(let Pt of[Ft/pt,(Ft+1)/pt])yt.push(G[0]+(Ct[0]-G[0])*Pt+Ut*At*bt,ot-1.5-wt*4*Pt*(1-Pt),G[1]+(Ct[1]-G[1])*Pt+kt*At*bt)}let It=new _e;It.setAttribute("position",new ne(yt,3));let Ot=new Ur({color:"#2f3440",transparent:!0,opacity:.75,toneMapped:!1});n.push(It,Ot);let zt=new Ha(It,Ot);zt.frustumCulled=!1,i.add(zt)}let w=new ki,b=e.village,v=Ff(w,b.x,b.z,b.rot,a,b.full);e.foot.push(...v),b.full?Ff(w,640,520,2.2,a,!1):Ff(w,-560,420,1.1,a,!1);for(let[O,U]of[[-470,-330],[430,-260],[390,330],[-420,260]]){if(s.roadDist(O,U)<16)continue;let Z=a()*3;w.house(O,0,U,12,4.5,8,3,ie("#ece3d8"),ie("#a5523a"),Z),w.house(O+20,0,U+9,26,5.5,13,3.4,ie("#a8715a"),ie("#6b6f86"),Z);for(let nt=0;nt<2;nt++)w.lathe(O-14-nt*6,0,U+6,[[2.6,0,ie("#c9d2e4")],[2.6,11,ie("#e6e9f2")],[.3,13,ie("#e6e9f2")]],12)}let S=w.build();n.push(S);let E=new fe(S,h);E.name="world-village",i.add(E);let T=260,R=13,P=[],C=[],k=[],I=ie("#7d564b"),N=ie("#b28672"),A=ie("#6d6a42"),D=new Yt,F=e.fbm;for(let O=0;O<=R;O++)for(let U=0;U<=T;U++){let Z=O/R,nt=U/T*6.28318,Y=1560+1750*Z,st=U/T,xt=Math.cos(nt)*Y,Et=Math.sin(nt)*Y,lt=Math.max(0,F(st*2,.17)-.5)*2.6,ct=Math.max(0,F(st*5,Z*.7+.2)-.42),_t=Math.sin(Math.min(1,Z*1.25)*Math.PI*.5),yt=Math.exp(-(((Z-.28)/.16)**2)),Ut=-3+_t*20+yt*(lt*165+ct*130)+_t*ct*120*(.5+lt);P.push(xt,Ut,Et);let kt=F(st*9+.3,Z*3);D.copy(I).lerp(N,Math.min(1,Math.max(0,(kt-.3)*2.2))),Ut<16?D.lerp(A,.75):kt>.62&&D.lerp(A,.5),C.push(D.r,D.g,D.b)}for(let O=0;O<R;O++)for(let U=0;U<T;U++){let Z=O*(T+1)+U,nt=Z+T+1;k.push(Z,Z+1,nt,Z+1,nt+1,nt)}let q=new _e;q.setAttribute("position",new ne(P,3)),q.setAttribute("color",new ne(C,3)),q.setIndex(k),q.computeVertexNormals();let B=new Je({vertexColors:!0,side:ye});n.push(q,B),B.onBeforeCompile=O=>{O.uniforms.uNoise={value:e.noise},O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uNoise;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 hn=texture2D(uNoise,vW.xz*.0045+vW.y*.006); diffuseColor.rgb*=.62+.76*hn.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022),smoothstep(.62,.74,hn.r)*.75);`)};let X=new fe(q,B);return X.frustumCulled=!1,X.name="world-hills",X.renderOrder=1,i.add(X),{group:i,spin:y,turbines:d,dispose(){n.forEach(O=>O.dispose())}}}function Wg({layout:s,shared:t}){let e=new He;e.name="world-life";let i=9,n=new Vi;n.setAttribute("position",new ne([0,0,-.35,0,0,.3,-.62,.1,-.05,-1.25,0,.16,0,0,-.35,0,0,.3,.62,.1,-.05,1.25,0,.16],3)),n.setIndex([0,1,2,1,3,2,4,6,5,5,6,7]),n.setAttribute("aS",new Tn(new Float32Array(Array.from({length:i*4},(b,v)=>(v*.6180339+.13)%1)),4)),n.instanceCount=i;let r=new Ne({side:ye,toneMapped:!1,uniforms:{uTime:t.uTime,uC:{value:new $(s.x1*.3,0,(s.z0+s.z1)/2)}},vertexShader:"attribute vec4 aS; uniform float uTime; uniform vec3 uC; varying float vS; void main(){ float t=uTime*(.09+.02*aS.y)+aS.x*1.7+floor(aS.z*2.)*3.1, R=70.+45.*aS.y; vec2 c=vec2(cos(t),sin(t*1.0)); vec3 o=uC+vec3(c.x*R,25.+9.*aS.w+2.*sin(uTime*.5+aS.x*9.),c.y*R*1.2); vec2 f=normalize(vec2(-c.y,c.x*1.2)); float gl=smoothstep(-.2,.5,sin(uTime*.7+aS.z*20.)); float fl=sin(uTime*9.+aS.x*30.)*.6*gl+.12; vec3 p=position; p.y+=abs(p.x)*fl; p.x*=1.-.2*abs(fl); vec3 w=o+vec3(f.y*p.x+f.x*-p.z,p.y,-f.x*p.x-f.y*p.z); vS=p.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float vS; void main(){ gl_FragColor=vec4(mix(vec3(.2,.2,.27),vec3(.9,.9,.96),smoothstep(-.05,.35,vS)),1.); }"}),a=new fe(n,r);a.frustumCulled=!1,e.add(a);let o=new ki,l=ie("#1a1a1f"),c=ie("#2f6fe0"),h=ie("#c8362c"),u=ie("#eef0f6");o.box(0,.9,-1.2,1.2,1.1,2.4,c),o.box(0,.9,.7,1.5,2,1.5,l),o.box(0,2.9,.7,1.7,.2,1.7,u);for(let b of[-1,1])o.box(b,0,.8,.55,1.8,1.8,l),o.box(b*.9,0,-1.8,.4,1.1,1.1,l);o.box(0,.9,5.2,2.3,1.7,5.4,h),o.box(0,0,6.2,2.1,.9,1,l);let d=o.build(),m=new ki;m.box(0,.35,0,1.8,.75,4.3,u),m.box(0,1.1,.2,1.6,.6,2.3,l,0,u);for(let b of[-1.4,1.4])m.box(0,0,b,1.9,.65,.7,l);let f=m.build(),x=new Je({vertexColors:!0}),p=new fe(d,x),g=new fe(f,x);e.add(p,g);let y=s.roads.filter(b=>b.axis===1).sort((b,v)=>b.pos-v.pos),M=y[0],_=s.roads[s.roads.length-1]===M?s.roads[0]:s.roads[s.roads.length-1],w=(b,v,S,E,T)=>{let R=(S%(E*2)+E*2)%(E*2),P=R<E?1:-1,C=(R<E?R:E*2-R)-E/2+(Math.max(-1200,v.a)+Math.min(1200,v.b))/2;v.axis?(b.position.set(C,-.05,v.pos+T*P),b.rotation.y=P>0?-Math.PI/2:Math.PI/2):(b.position.set(v.pos+T*P,-.05,C),b.rotation.y=P>0?Math.PI:0)};return{group:e,update(b){w(p,M,420+b*5,700,1.1),w(g,_,90+b*17,1200,1.1)},dispose(){n.dispose(),r.dispose(),d.dispose(),f.dispose(),x.dispose()}}}function Xg({renderer:s,scene:t,fieldDef:e,quality:i="high"}){let n=i==="high";s.outputColorSpace=Si,s.toneMapping=fo,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=qs;let r={fog:t.fog,bg:t.background};t.fog=new Ua(No,34e-5),t.background=new Yt(No);let a=new He;a.name="world",t.add(a);let o=n?86:78,l=n?4096:2048,c=190,h=new lo(If,Lf);h.name="sun",h.castShadow=!0,h.shadow.mapSize.set(l,l),Object.assign(h.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:20,far:330}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-4e-4,h.shadow.normalBias=n?.05:.09,h.shadow.radius=n?1.6:1.2;let u=new ao(Df,Sg,kf);a.add(h,h.target,u);let d={noise:Rg(),leaf:Pg(),tuft:Ig(),cloud:Lg()},m=new $().crossVectors(new $(0,1,0),ji).normalize(),f=new $().crossVectors(ji,m).normalize(),x=kg(e),p=[],g={uTime:{value:0},uTuftC:{value:new $(0,0,100)},uCam:{value:new $},uFoc:{value:new $},uBoxC:{value:new $},uBoxR:{value:m},uBoxU:{value:f},uBoxH:{value:o*.995},noise:d.noise,fbm:tr(6,5,401,.5),village:Vg(x),foot:p,blocked:(k,I,N)=>p.some(([A,D,F])=>Math.hypot(A-k,D-I)<F+N)},y={layout:x,tex:d,quality:i,shared:g},M=Fg(y),_=Ug({...y,land:M}),w=Gg(y),b=Hg(y),v=zg(y),S=Wg(y);a.add(M.mesh,_.mesh,w.group,b.group,v.group,S.group),a.traverse(k=>{k!==h&&k!==h.target&&!k.isLight&&(k.updateMatrix(),k.matrixAutoUpdate=k.parent===S.group)});let E=new $,T=new $,R=2*o/l,P=0;function C({dt:k=0,time:I,camera:N,focus:A}){P=I??P+k,g.uTime.value=P,N.getWorldDirection(E),E.y=0;let D=E.length();D>1e-4&&E.multiplyScalar(1/D);let F=34*D;g.uCam.value.copy(N.position),g.uFoc.value.set(A.x,0,A.z),g.uTuftC.value.x=N.position.x+E.x*F,g.uTuftC.value.y=N.position.z+E.z*F,T.set(A.x+E.x*24,0,A.z+E.z*24);let q=Math.round(T.dot(m)/R)*R,B=Math.round(T.dot(f)/R)*R,X=T.dot(ji);T.set(0,0,0).addScaledVector(m,q).addScaledVector(f,B).addScaledVector(ji,X),g.uBoxC.value.copy(T),h.target.position.copy(T),h.position.copy(T).addScaledVector(ji,c),_.update(N),w.spin(P),S.update(P)}return{sun:h,hemi:u,group:a,layout:x,debug:{tufts:_.state},turbines:w.turbines,counts:b.counts,update:C,dispose(){t.remove(a);for(let k of[M,_,w,b,v,S])k.dispose();for(let k in d)d[k].dispose();h.shadow.map?.depthTexture?.dispose(),h.shadow.map?.dispose(),h.shadow.map=null,h.dispose(),u.dispose(),t.fog=r.fog,t.background=r.bg}}}var qg=`
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLp; varying float vWy;
`,$g=`
vSurf = vec4(aSurf.xyz / 255.0, aSurf.w); vLp = position; vWy = (modelMatrix * vec4(transformed, 1.0)).y;
`,Yg=`
varying vec4 vSurf; varying vec3 vLp; varying float vWy;
float fH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(fH(i),fH(i+vec3(1,0,0)),f.x),mix(fH(i+vec3(0,1,0)),fH(i+vec3(1,1,0)),f.x),f.y),mix(mix(fH(i+vec3(0,0,1)),fH(i+vec3(1,0,1)),f.x),mix(fH(i+vec3(0,1,1)),fH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,Zg=`
vec3 fEnv(vec3 d, float r){
  float s = mix(0.035, 0.75, r);
  vec3 sky = mix(vec3(1.02, 1.05, 1.08), vec3(0.24, 0.46, 0.92), smoothstep(0.02, 0.75 + r * 0.3, d.y));
  vec3 gnd = mix(vec3(0.36, 0.25, 0.14), vec3(0.16, 0.11, 0.07), smoothstep(0.0, -0.8, d.y));
  vec3 c = mix(gnd, sky, smoothstep(-s, s, d.y));
  c *= 1.0 - 0.45 * (1.0 - r) * smoothstep(0.13, 0.03, abs(d.y - 0.04));
  return c * 0.85;
}
vec3 fBrdf(vec3 f0, float r, float nv){ vec4 c = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(c.x*c.x, exp2(-9.28*nv))*c.x + c.y; vec2 ab = vec2(-1.04, 1.04)*a + c.zw; return f0*ab.x + ab.y; }
`;function Gh(s){let t=new ls({color:16777215,vertexColors:!0,roughness:1,metalness:1});return t.onBeforeCompile=e=>{e.uniforms.uLamps={value:s},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>"+qg).replace("#include <fog_vertex>","#include <fog_vertex>"+$g),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uLamps;`+Yg+Zg).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"fauramin-machine-1",t}function Kg(){let s=new ls({color:16777215,vertexColors:!0,roughness:.06,metalness:0,transparent:!0,opacity:.5,depthWrite:!1});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+qg).replace("#include <fog_vertex>","#include <fog_vertex>"+$g),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+Yg+Zg).replace("#include <opaque_fragment>",`
      { vec3 fV = normalize(vViewPosition); float fnv = saturate(abs(dot(normal, fV))); vec3 fR = normalize(inverseTransformDirection(reflect(-fV, normal), viewMatrix));
        float F = 0.05 + 0.95 * pow(1.0 - fnv, 5.0); float a0 = diffuseColor.a, a1 = clamp(a0 + F, 0.0, 1.0);
        outgoingLight = (outgoingLight * a0 + fEnv(fR, 0.05) * (F + 0.03)) / a1; diffuseColor.a = a1; }
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"fauramin-glass-1",s}var Jn=Math.PI,T2=s=>{let t=new Yt(s);return[t.r,t.g,t.b]},pe=(s,t=.5,e=0,i=.5,n=0)=>({c:T2(s),r:t,m:e,d:i,l:n,glass:!1}),A2={"#19c52a":"#00ae10","#e8b21a":"#dba600","#d8322a":"#cf160e","#2f6fe0":"#1c5ae2","#ffd21f":"#ffc400","#c81e5a":"#ea1062","#1f8f6a":"#0a8a5c","#2458c9":"#174fd2","#e07b1c":"#e46a04","#d43a1e":"#da2a0a"},sr=(s,...t)=>pe(A2[s]??s,...t),et={rubber:pe("#1c1b1a",.88,0,.9),tread:pe("#232120",.92,0,1),black:pe("#141416",.55,0,.35),plastic:pe("#1f2023",.62,0,.45),gloss:pe("#0b0c0e",.22,0,.15),chassis:pe("#26282b",.6,.25,.8),iron:pe("#3a3c40",.5,.7,.7),steel:pe("#a9adb2",.34,.95,.25),worn:pe("#aeb2b7",.26,1,.12),chrome:pe("#e3e6ea",.12,1,.05),brass:pe("#b98a3a",.35,.9,.3),tine:pe("#2c2a2d",.48,.55,.5),seat:pe("#2a2c30",.85,0,0),skin:pe("#c98f6b",.7,0,0),denim:pe("#39547f",.9,0,0),hose:pe("#17181a",.6,0,.3),hydr:pe("#33307a",.4,.2,.3),red:pe("#c4161a",.28,0,.1,1),amber:pe("#ff9a14",.3,0,.1,3),amberRef:pe("#f08a1c",.3,0,.2),lamp:pe("#f4f6f2",.16,.1,.05,2),head:pe("#f4f6f2",.14,.1,.05,4),white:pe("#f1f1ee",.45,0,.3),redRef:pe("#d3201f",.35,0,.2)};et.glass={...pe("#0d1a1e",.06,0,0),glass:!0};var Uf=4e3,R2=131072;function Oo(s,t,e=.95){{let f=0,x=0,p=0,g=0,y=s.length/3;for(let M=0;M<s.length;M+=3)f+=s[M]/y,x+=s[M+1]/y,p+=s[M+2]/y;for(let M=0;M<t.length;M+=3){let _=t[M]*3,w=t[M+1]*3,b=t[M+2]*3,v=s[_]-f,S=s[_+1]-x,E=s[_+2]-p,T=s[w]-f,R=s[w+1]-x,P=s[w+2]-p,C=s[b]-f,k=s[b+1]-x,I=s[b+2]-p;g+=v*(R*I-P*k)+S*(P*C-T*I)+E*(T*k-R*C)}if(g<0)for(let M=0;M<t.length;M+=3){let _=t[M+1];t[M+1]=t[M+2],t[M+2]=_}}let i=t.length/3,n=new Float64Array(i*3),r=new Float64Array(i*3),a=new Map,o=Math.cos(e),l=f=>((Math.round(s[f*3]*Uf)+65536)*R2+Math.round(s[f*3+1]*Uf)+65536)*131072+Math.round(s[f*3+2]*Uf)+65536,c=new Array(s.length/3);for(let f=0;f<c.length;f++)c[f]=l(f);for(let f=0;f<i;f++){let x=t[f*3]*3,p=t[f*3+1]*3,g=t[f*3+2]*3,y=s[p]-s[x],M=s[p+1]-s[x+1],_=s[p+2]-s[x+2],w=s[g]-s[x],b=s[g+1]-s[x+1],v=s[g+2]-s[x+2],S=M*v-_*b,E=_*w-y*v,T=y*b-M*w,R=Math.hypot(S,E,T)||1e-12;if(n[f*3]=S,n[f*3+1]=E,n[f*3+2]=T,r[f*3]=S/R,r[f*3+1]=E/R,r[f*3+2]=T/R,!(R<1e-10))for(let P=0;P<3;P++){let C=c[t[f*3+P]],k=a.get(C);k?k.push(f):a.set(C,[f])}}let h=[],u=[],d=[],m=new Map;for(let f=0;f<i;f++)if(!(Math.hypot(n[f*3],n[f*3+1],n[f*3+2])<1e-10))for(let x=0;x<3;x++){let p=t[f*3+x],g=c[p],y=0,M=0,_=0;for(let S of a.get(g))(S===f||r[f*3]*r[S*3]+r[f*3+1]*r[S*3+1]+r[f*3+2]*r[S*3+2]>=o)&&(y+=n[S*3],M+=n[S*3+1],_+=n[S*3+2]);let w=Math.hypot(y,M,_)||1;y/=w,M/=w,_/=w;let b=m.get(g),v=-1;b||m.set(g,b=[]);for(let S of b)if(u[S*3]*y+u[S*3+1]*M+u[S*3+2]*_>.9995){v=S;break}v<0&&(v=h.length/3,h.push(s[p*3],s[p*3+1],s[p*3+2]),u.push(y,M,_),b.push(v)),d.push(v)}return{p:h,n:u,i:d}}var Jg=new Map,ex=(s,t)=>{let e=Jg.get(s);return e||Jg.set(s,e=t()),e};function bs(s,t,e,i={}){let n=Math.min(i.b??.02,s*.45,t*.45,e*.45),{tx:r=1,tz:a=1,sx:o=0,sz:l=0,fy:c=0}=i;return ex(`b${s.toFixed(4)},${t.toFixed(4)},${e.toFixed(4)},${n.toFixed(4)},${r},${a},${o},${l},${c}`,()=>{let h=[],u=[],d=(p,g,y,M)=>{let _=p*(s/2-(M===0?0:n)),w=g*(t/2-(M===1?0:n)),b=y*(e/2-(M===2?0:n)),v=w/t+.5;return h.push(_*(1+(r-1)*v)+o*v,w-(b<0?c*v*(-b/e*2):0),b*(1+(a-1)*v)+l*v),h.length/3-1},m={};for(let p of[-1,1])for(let g of[-1,1])for(let y of[-1,1])for(let M of[0,1,2])m[`${p}${g}${y}${M}`]=d(p,g,y,M);let f=(p,g,y,M)=>m[`${p}${g}${y}${M}`],x=(p,g,y,M,_,w,b)=>{let v=D=>[h[D*3],h[D*3+1],h[D*3+2]],S=v(p),E=v(g),T=v(y),R=E[0]-S[0],P=E[1]-S[1],C=E[2]-S[2],k=T[0]-S[0],I=T[1]-S[1],N=T[2]-S[2],A=(P*N-C*I)*_+(C*k-R*N)*w+(R*I-P*k)*b;A>=0?u.push(p,g,y):u.push(p,y,g),M!==null&&(A>=0?u.push(p,y,M):u.push(p,M,y))};for(let p of[-1,1]){x(f(p,-1,-1,0),f(p,1,-1,0),f(p,1,1,0),f(p,-1,1,0),p,0,0),x(f(-1,p,-1,1),f(1,p,-1,1),f(1,p,1,1),f(-1,p,1,1),0,p,0),x(f(-1,-1,p,2),f(1,-1,p,2),f(1,1,p,2),f(-1,1,p,2),0,0,p);for(let g of[-1,1]){x(f(p,g,-1,0),f(p,g,1,0),f(p,g,1,1),f(p,g,-1,1),p,g,0),x(f(p,-1,g,0),f(p,1,g,0),f(p,1,g,2),f(p,-1,g,2),p,0,g),x(f(-1,p,g,1),f(1,p,g,1),f(1,p,g,2),f(-1,p,g,2),0,p,g);for(let y of[-1,1])x(f(p,g,y,0),f(p,g,y,1),f(p,g,y,2),null,p,g,y)}}return Oo(h,u,.98)})}function qe(s,{closed:t=!0,caps:e=!0,crease:i=.75,loop:n=!1,flip:r=!1}={}){let a=s[0].length,o=[],l=[];for(let u of s)for(let d of u)o.push(d[0],d[1],d[2]);let c=s.length,h=(u,d,m)=>r?l.push(u,m,d):l.push(u,d,m);for(let u=0;u<(n?c:c-1);u++)for(let d=0;d<(t?a:a-1);d++){let m=u*a+d,f=u*a+(d+1)%a,x=(u+1)%c*a+(d+1)%a,p=(u+1)%c*a+d;h(m,f,x),h(m,x,p)}if(e&&!n)for(let[u,d]of[[0,1],[c-1,0]]){let m=[0,0,0];for(let x of s[u])m[0]+=x[0]/a,m[1]+=x[1]/a,m[2]+=x[2]/a;let f=o.length/3;o.push(...m);for(let x=0;x<a;x++){let p=u*a+x,g=u*a+(x+1)%a;d?h(f,g,p):h(f,p,g)}}return Oo(o,l,i)}function Ee(s,t=24,{a0:e=0,a1:i=Jn*2,closed:n=!1,crease:r=.6,scallop:a=0}={}){let o=Math.abs(i-e)>Jn*2-1e-6,l=[],c=o?t:t+1;for(let h=0;h<c;h++){let u=e+(i-e)*h/t,d=Math.cos(u),m=Math.sin(u),f=a&&h%2?1-a:1;l.push(s.map(([x,p],g)=>{let y=g===0||!a||p<.05?p:p*f;return[x,y*d,y*m]}))}return qe(l,{closed:n,caps:n&&!o,loop:o,crease:r})}var Ms=(s,t,e=12,i=.12)=>ex(`cx${s},${t},${e},${i}`,()=>{let n=Math.min(i*s,t*.3),r=t/2;return Ee([[-r,0],[-r,s-n],[-r+n,s],[r-n,s],[r,s-n],[r,0]],e)});function ws(s,t,{up:e=[0,1,0],caps:i=!0,crease:n=.7,scale:r=null}={}){let a=s.map(f=>new $(...f)),o=e?new $(...e):null,l=new $(1,0,0),c=new $,h=new $,u=new $,d=new $,m=a.map((f,x)=>{c.set(0,0,0),x>0&&c.add(d.subVectors(f,a[x-1]).normalize()),x<a.length-1&&c.add(d.subVectors(a[x+1],f).normalize()),c.normalize(),o?(h.crossVectors(c,o),h.lengthSq()<1e-6&&h.set(1,0,0),h.normalize()):(Math.abs(l.dot(c))>.95&&l.set(0,0,1),h.copy(l).addScaledVector(c,-l.dot(c)).normalize(),l.copy(h)),u.crossVectors(h,c).normalize();let p=r?r[x]:1;return t.map(([g,y])=>[f.x+h.x*g*p+u.x*y*p,f.y+h.y*g*p+u.y*y*p,f.z+h.z*g*p+u.z*y*p])});return qe(m,{caps:i,crease:n,flip:!0})}var Hf=(s,t=8)=>Array.from({length:t},(e,i)=>[Math.cos(i/t*Jn*2)*s,Math.sin(i/t*Jn*2)*s]),Bo=(s,t,e=0)=>e?[[s/2-e,t/2],[-s/2+e,t/2],[-s/2,t/2-e],[-s/2,-t/2+e],[-s/2+e,-t/2],[s/2-e,-t/2],[s/2,-t/2+e],[s/2,t/2-e]]:[[s/2,t/2],[-s/2,t/2],[-s/2,-t/2],[s/2,-t/2]];function rr(s,t){return new Br(s.map(i=>new $(...i)),!1,"centripetal").getPoints(t).map(i=>[i.x,i.y,i.z])}function $e(s,t,e,i,n,r,a="xy",o=4,l=0){let c=[],h=(u,d,m,f)=>{for(let x=0;x<=o;x++){let p=f+x/o*Jn/2;c.push([l+u+Math.cos(p)*m,d+Math.sin(p)*m])}};return h(s-i,e-i,i,0),h(-s+i,e-i,i,Jn/2),h(-s+n,t+n,n,Jn),h(s-n,t+n,n,Jn*1.5),c.map(([u,d])=>a==="xy"?[u,d,r]:[u,r,d])}function gn(s,t,e=.012){let i=s.map(m=>new Bt(m[0],m[1]));Ki.area(i)<0&&i.reverse();let n=i.length,r=i.map((m,f)=>{let x=i[(f+n-1)%n],p=i[(f+1)%n],g=m.clone().sub(x).normalize(),y=p.clone().sub(m).normalize(),M=-(g.y+y.y),_=g.x+y.x,w=Math.hypot(M,_)||1,b=e/Math.max(.35,Math.sqrt((1+g.dot(y))/2));return new Bt(m.x+M/w*b,m.y+_/w*b)}),a=[],o=[],l=Ki.triangulateShape(r,[]),c=t/2,h=Math.min(e,t*.4),u=(m,f)=>{let x=a.length/3;for(let p of m)a.push(f,p.y,p.x);return x},d=[u(r,c),u(i,c-h),u(i,-c+h),u(r,-c)];for(let m of l)o.push(d[0]+m[0],d[0]+m[2],d[0]+m[1]),o.push(d[3]+m[0],d[3]+m[1],d[3]+m[2]);for(let m=0;m<3;m++)for(let f=0;f<n;f++){let x=d[m]+f,p=d[m]+(f+1)%n,g=d[m+1]+(f+1)%n,y=d[m+1]+f;o.push(x,p,g,x,g,y)}return Oo(a,o,.9)}var C2=new Kt,zf=new Kt,jg=new We,Wh=new ci,Xh=new $,Qg=new $(1,1,1),$i=new $,Of=new $(0,0,1),Uo=new $,zo=new $,Bf=class{constructor(t,e,i,n){this.rig=t,this.obj=e,this.index=i,this.base=n,this.pre=n.clone()}add(t,e,i=[0,0,0],n=null,r=null){return Wh.set(n?.[0]??0,n?.[1]??0,n?.[2]??0),jg.setFromEuler(Wh),Xh.set(i[0],i[1],i[2]),Qg.set(r?.[0]??1,r?.[1]??1,r?.[2]??1),this.addM(t,e,C2.compose(Xh,jg,Qg))}addM(t,e,i){zf.multiplyMatrices(this.pre,i);let n=zf.elements,r=e.glass?this.rig.glass:this.rig.solid,a=r.pos.length/3,o=zf.determinant()<0,{p:l,n:c,i:h}=t,u=n[5]*n[10]-n[9]*n[6],d=n[8]*n[6]-n[4]*n[10],m=n[4]*n[9]-n[8]*n[5],f=n[9]*n[2]-n[1]*n[10],x=n[0]*n[10]-n[8]*n[2],p=n[8]*n[1]-n[0]*n[9],g=n[1]*n[6]-n[5]*n[2],y=n[4]*n[2]-n[0]*n[6],M=n[0]*n[5]-n[4]*n[1],_=o?-1:1;for(let w=0;w<l.length;w+=3){let b=l[w],v=l[w+1],S=l[w+2],E=c[w],T=c[w+1],R=c[w+2];r.pos.push(n[0]*b+n[4]*v+n[8]*S+n[12],n[1]*b+n[5]*v+n[9]*S+n[13],n[2]*b+n[6]*v+n[10]*S+n[14]);let P=(u*E+f*T+g*R)*_,C=(d*E+x*T+y*R)*_,k=(m*E+p*T+M*R)*_,I=Math.hypot(P,C,k)||1;r.nor.push(P/I,C/I,k/I),r.col.push(e.c[0],e.c[1],e.c[2]),r.surf.push(e.r*255,e.m*255,e.d*255,e.l),r.bone.push(this.index,0,0,0)}if(o)for(let w=0;w<h.length;w+=3)r.idx.push(a+h[w],a+h[w+2],a+h[w+1]);else for(let w=0;w<h.length;w++)r.idx.push(a+h[w]);return this}box(t,e,i,n,r,a,o){return this.add(bs(t,e,i,o),n,r,a)}cyl(t,e,i,n,r,a=12){return this.add(Ms(t,e,a),i,n,r)}bar(t,e,i,n,r={}){Uo.set(...t),zo.set(...e),$i.subVectors(zo,Uo);let a=$i.length();$i.normalize();let o=Math.abs($i.y)>.98?Xh.set(0,0,1):Xh.set(0,1,0),l=new $().crossVectors(o,$i).normalize(),c=new $().crossVectors($i,l),h=new Kt().makeBasis(l,c,$i.clone()).setPosition((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);if(typeof i=="number"){let u=Ms(i,a,r.seg??8,.2);return this.addM(u,n,h.multiply(new Kt().makeRotationY(-Jn/2)))}return this.addM(bs(i[0],i[1],a,{b:r.b??Math.min(i[0],i[1])*.14}),n,h)}hose(t,e,i=et.hose,n=10,r=6){return this.add(ws(rr(t,n),Hf(e,r),{up:null}),i)}sym(t){t(1);let e=this.pre;return this.pre=e.clone().multiply(new Kt().makeScale(-1,1,1)),t(-1),this.pre=e,this}mirrorY(t){let e=this.pre;return this.pre=e.clone().multiply(new Kt().makeScale(1,-1,1)),t(),this.pre=e,this}within(t,e,i){let n=this.pre;return Wh.set(...e??[0,0,0]),this.pre=n.clone().multiply(new Kt().compose(new $(...t),new We().setFromEuler(Wh),new $(1,1,1))),i(),this.pre=n,this}},tx=()=>({pos:[],nor:[],col:[],surf:[],bone:[],idx:[]}),nr=class{constructor(t){this.group=new He,this.group.name=t,this.bones=[],this.solid=tx(),this.glass=tx(),this.meshes=[],this.lamps=new se(0,0,0,0),this.rams=[]}bone(t,e=null,i=[0,0,0],n=!1){let r=new Ke;if(r.name=t,r.position.set(...i),e&&n){let l=e.obj;for(;l!==this.group;)r.position.sub(l.position),l=l.parent}(e?.obj??this.group).add(r);let a=new Kt;n&&a.makeTranslation(-i[0],-i[1],-i[2]);let o=new Bf(this,r,this.bones.length,a);return this.bones.push(r),o}ram(t,e,i,n,r,a=.045,o=et.hydr){let l=this.bone("barrel"),c=this.bone("rod"),h=r*.86;l.bar([0,0,.04],[0,0,h],a,o,{seg:10}),l.bar([0,0,h-.03],[0,0,h+.03],a*1.18,et.black,{seg:10}),l.cyl(a*.9,a*3,et.iron,[0,0,0]),c.bar([0,0,.02],[0,0,h],a*.52,et.chrome,{seg:8}),c.cyl(a*.85,a*3,et.iron,[0,0,0]),this.rams.push({pa:t.obj,a:new $(...e),pb:i.obj,b:new $(...n),barrel:l.obj,rod:c.obj})}link(t,e,i,n=.05){let r=this.bone(t);r.bar([0,0,0],[0,0,1],e,i);let a=this.bone(t+"E"),o=this.bone(t+"F");return n&&(a.cyl(n,n*1.5,et.iron,[0,0,0],null,10),o.cyl(n,n*1.5,et.iron,[0,0,0],null,10)),{bar:r.obj,e1:a.obj,e2:o.obj}}placeLink(t,e,i){$i.subVectors(i,e);let n=$i.length()||1e-4;t.bar.position.copy(e),t.bar.quaternion.setFromUnitVectors(Of,$i.multiplyScalar(1/n)),t.bar.scale.set(1,1,n),t.e1.position.copy(e),t.e2.position.copy(i)}toGroup(t,e,i){for(i.copy(e);t!==this.group;)t.updateMatrix(),i.applyMatrix4(t.matrix),t=t.parent;return i}updateRams(){for(let t of this.rams)this.toGroup(t.pa,t.a,Uo),this.toGroup(t.pb,t.b,zo),$i.subVectors(zo,Uo).normalize(),t.barrel.position.copy(Uo),t.barrel.quaternion.setFromUnitVectors(Of,$i),t.rod.position.copy(zo),t.rod.quaternion.setFromUnitVectors(Of,$i.negate())}build(){let t=this.bones.map(()=>new Kt);this.skeleton=new Ba(this.bones,t),this.material=Gh(this.lamps),this.glassMaterial=this.glass.idx.length?Kg():null,this.tris=0;for(let[e,i]of[[this.solid,this.material],[this.glass,this.glassMaterial]]){if(!e.idx.length)continue;let n=new _e,r=e.pos.length/3,a=new Uint8Array(r*4);for(let h=0;h<r;h++)a[h*4]=255;n.setAttribute("position",new ne(e.pos,3));let o=new Int8Array(r*4);for(let h=0;h<r;h++)o[h*4]=Math.round(e.nor[h*3]*127),o[h*4+1]=Math.round(e.nor[h*3+1]*127),o[h*4+2]=Math.round(e.nor[h*3+2]*127);let l=new os(o,4);n.setAttribute("normal",new Ai(l,3,0,!0)),n.setAttribute("color",new ne(e.col,3)),n.setAttribute("aSurf",new Ce(new Uint8Array(e.surf.map(Math.round)),4)),n.setAttribute("skinIndex",new Ce(new Uint8Array(e.bone),4)),n.setAttribute("skinWeight",new Ce(a,4,!0)),n.setIndex(r>65535?new Hs(e.idx,1):new Bs(e.idx,1));let c=new Oa(n,i);c.bind(this.skeleton,new Kt),c.frustumCulled=!1,c.castShadow=i===this.material,c.receiveShadow=i===this.material,c.renderOrder=i===this.material?0:5,this.group.add(c),this.meshes.push(c),this.tris+=e.idx.length/3}return this.solid=this.glass=null,this}dispose(){for(let t of this.meshes)t.geometry.dispose();this.material?.dispose(),this.glassMaterial?.dispose(),this.skeleton?.dispose(),this.group.removeFromParent()}};var ar=Math.PI;function Ho(s,t,e=0){let{R:i,w:n,rim:r,lugs:a=21,lugH:o=.055,rimMat:l,dish:c=.1,seg:h=40,hub:u=.13,nuts:d=10,inner:m=!0}=t,f=n/2,x=i-o,p=x-r;s.add(Ee([[-f*.74,r-.03],[-f*.8,r+p*.1],[-f*.99,r+p*.42],[-f*.98,r+p*.68],[-f*.84,x-.022],[-f*.4,x-.002],[0,x+.004],[f*.4,x-.002],[f*.84,x-.022],[f*.98,r+p*.68],[f*.99,r+p*.42],[f*.8,r+p*.1],[f*.74,r-.03]],h,{crease:.9}),et.rubber,[e,0,0]);let g=f*1.05/i,y=Math.min(.036*i/1.02,ar*i/a*.24)/i,M=[[-.02,x-.01,i-.004,0,.9],[f*.45,x-.012,i,.5,1],[f*.93,x-.04,i-.014,1,1.15],[f*1.02,r+p*.72,r+p*.8,1.08,1]];for(let v of[1,-1])for(let S=0;S<a;S++){let E=(S+(v>0?0:.5))/a*ar*2;s.add(qe(M.map(([T,R,P,C,k],I)=>{let N=E+C*g,A=y*k,D=I===3?.03:0,F=(q,B,X)=>[X*v+e,B*Math.cos(q),B*Math.sin(q)];return[F(N-A*1.25,R,T),F(N-A*.8,P,T+D),F(N+A*.8,P,T+D),F(N+A*1.25,R,T)]}),{crease:.5}),et.tread)}let _=c,w=f*.74;s.add(Ee([[w-_-.07,r-.075],[w-_-.07,r-.02],[w,r+.02],[w+.02,r+.035],[w+.05,r+.03],[w+.05,r-.01],[w+.02,r-.055]],32,{closed:!0,crease:.6}),l,[e,0,0]),s.add(Ee([[-w-.045,r-.02],[-w-.045,r+.03],[-w,r+.02],[-w+.1,r-.02],[-w+.1,r-.06]],28,{closed:!0,crease:.6}),l,[e,0,0]),s.add(Ee([[-w+.06,0],[-w+.06,r-.03],[-w+.1,r-.03],[-w+.1,0]],24,{crease:.5}),et.chassis,[e,0,0]),s.add(Ee([[w-_-.12,0],[w-_-.12,r*.96],[w-_-.05,r-.05],[w-_-.03,r*.78],[w-_+.05,r*.6],[w-_+.06,r*.42],[w-_+.02,u*1.25],[w-_+.02,0]],28,{crease:.5}),l,[e,0,0]);let b=t.windows??8;for(let v=0;v<b;v++){let S=(v+.5)/b*ar*2,E=r*.79;s.add(bs(.03,r*.13,r*.24,{b:.012}),et.black,[e+w-_-.024,E*Math.cos(S),E*Math.sin(S)],[S,0,0])}for(let v=0;v<d;v++){let S=v/d*ar*2,E=r*.36;s.add(Ms(.021,.05,6,.2),et.steel,[e+w-_+.06,E*Math.cos(S),E*Math.sin(S)])}s.add(Ms(u,.22,16,.25),t.hubMat??l,[e+w-_+.08,0,0]),s.add(Ms(u*.55,.06,12,.3),et.iron,[e+w-_+.2,0,0]),m&&s.add(Ms(u*1.5,.12,14),et.chassis,[e-w+.02,0,0])}function $h(s,t,e,i,n=0,r=0,a=0,o=!0){let l=e/2;s.within([n,r,a],null,()=>{if(s.add(Ee([[-l*.8,t*.56],[-l,t*.72],[-l*.92,t*.92],[-l*.5,t],[l*.5,t],[l*.92,t*.92],[l,t*.72],[l*.8,t*.56]],22,{crease:.8}),et.rubber),s.add(Ee([[-l*.45,0],[-l*.5,t*.3],[-l*.84,t*.58],[l*.84,t*.58],[l*.5,t*.3],[l*.55,0]],16,{crease:.5}),i),s.add(Ms(t*.16,e*1.05,8),et.iron),o)for(let c=0;c<14;c++){let h=c/14*ar*2;s.add(bs(e*.86,.022,.035,{b:.006}),et.tread,[0,t*Math.cos(h),t*Math.sin(h)],[h,0,0])}})}var qh=class{constructor(t,e,i,n,r,a){let o=t-n,l=e-r,c=Math.hypot(o,l),h=Math.atan2(l,o),u=Math.asin((i-a)/c);this.at=-(h+u),this.ab=-(h-u)+0,this.c=[t,e,i,n,r,a];let d=Math.sqrt(c*c-(i-a)**2);this.run=d,this.T=this.at,this.B=ar-(h-u),this.l0=i*(this.B-this.T),this.l1=a*(ar*2-(this.B-this.T)),this.len=this.l0+this.l1+d*2}at_(t,e){let[i,n,r,a,o,l]=this.c;t=(t%this.len+this.len)%this.len;let c,h,u,d;if(t<this.l0)c=this.T+t/r,h=i,u=n,d=r;else if((t-=this.l0)<this.run){c=this.B;let m=t/this.run;h=i+(a-i)*m,u=n+(o-n)*m,d=r+(l-r)*m}else if((t-=this.run)<this.l1)c=this.B+t/l,h=a,u=o,d=l;else{t-=this.l1,c=this.T;let m=t/this.run;h=a+(i-a)*m,u=o+(n-o)*m,d=l+(r-l)*m}return e.a=c,e.z=h+Math.sin(c)*d,e.y=u+Math.cos(c)*d,e}};var ze=Math.PI,P2=s=>{let t=s.colors;return{body:sr(t.body,.3,0,.3),dark:pe(t.dark,.42,.05,.5),accent:sr(t.accent,.34,0,.3),rim:sr(t.rim,.38,0,.45),cab:pe(t.cab,.36,0,.2)}};function Kh(s,t,e){let{z0:i,z1:n,y0:r,y1:a,wb:o,wt:l,rf:c=.12,rr:h=-.1,pr:u=.035,mid:d=.5}=e,m=i+(n-i)*d,f=(E,T,R)=>[o+(l-o)*E,r+(a-r)*E,T+R*E],x=.012,p=E=>{let T=o+(l-o)*E-x,R=r+(a-r)*E,P=i+c*E+x,C=n+h*E-x,k=.07;return[[-T,R,C],[-T,R,P],[-T*.5,R,P-k],[T*.5,R,P-k],[T,R,P],[T,R,C],[T*.5,R,C+.03],[-T*.5,R,C+.03]]};s.add(qe([p(.02),p(.98)],{caps:!1,crease:.3}),et.glass),s.sym(()=>{s.bar(f(0,i,c),f(1,i,c),[.065,.09],t.cab),s.bar(f(0,n,h),f(1,n,h),[.075,.1],t.cab),s.bar(f(0,m,0),f(1,m,0),[.05,.06],t.cab),s.bar(f(0,i,0),f(0,n,0),[.07,.08],t.cab),s.bar(f(.985,i,c),f(.985,n,h),[.06,.06],t.cab),s.bar([o*1.02,r+.62,m-.1],[o*1.04,r+.62,m-.34],.014,et.steel)});let g=f(0,i,0),y=f(0,n,0);s.bar([-g[0],r,i],[g[0],r,i],[.07,.08],t.cab),s.bar([-y[0],r,n],[y[0],r,n],[.07,.08],t.cab);let M=.42,_=f(M,n,h);s.bar([-_[0],_[1]-.25,_[2]+.02],[_[0],_[1]-.25,_[2]+.02],[.03,.035],t.cab),s.bar([-.08,_[1]+.55,n+h*.85+.05],[.28,_[1]+.15,n+h*.6+.05],.009,et.black);let w=m+.18,b=r+.5;s.box(o*1.86,.05,n-i-.06,et.black,[0,r+.02,(i+n)/2]),s.box(.5,.42,.44,et.black,[0,r+.24,w]),s.box(.52,.12,.5,et.seat,[0,b,w],null,{b:.05}),s.box(.48,.62,.12,et.seat,[0,b+.36,w+.26],[.14,0,0],{b:.05}),s.box(.2,.32,.6,et.plastic,[.4,b+.03,w-.05],null,{b:.04}),s.box(.26,.2,.03,et.gloss,[.5,b+.42,w-.4],[-.3,-.35,0]),s.bar([0,r,i+.22],[0,r+.66,i+.42],[.16,.12],et.plastic),s.add(Ee([[-.014,.17],[0,.156],[.014,.17],[0,.186]],18,{closed:!0}),et.black,[0,r+.72,i+.46],[0,0,ze/2-0].map((E,T)=>T===0?0:E));let v=e.shirt??pe("#b8452f",.9,0,0),S=e.hat??t.body;s.add(qe([$e(.17,-.1,.1,.08,.08,b+.05,"xz"),$e(.2,-.12,.12,.1,.1,b+.34,"xz"),$e(.19,-.1,.1,.09,.09,b+.5,"xz"),$e(.07,-.06,.06,.05,.05,b+.58,"xz")]),v,[0,0,w+.06]),s.add(Ee([[-.1,0],[-.085,.06],[0,.105],[.09,.07],[.11,0]],12,{crease:2}),et.skin,[0,b+.68,w+.04],[0,0,ze/2]),s.add(Ee([[.02,0],[.02,.118],[.07,.112],[.13,.06],[.14,0]],12,{crease:1.2}),S,[0,b+.69,w+.04],[0,0,ze/2]),s.box(.16,.018,.14,S,[0,b+.72,w-.12],[.12,0,0]),s.sym(()=>{s.bar([.2,b+.44,w+.04],[.25,b+.2,w-.14],.05,v),s.bar([.25,b+.2,w-.14],[.13,b+.24,i+.5],.04,et.skin),s.bar([.1,b+.08,w],[.12,b+.06,w-.38],.075,et.denim),s.bar([.12,b+.06,w-.38],[.12,r+.06,w-.44],.06,et.denim)})}function Jh(s,t,e,{z0:i,z1:n,w:r,y:a,h:o,r:l=.16,crown:c=.3}){let h=(i+n)/2,u=(n-i)/2,d=(m,f,x)=>$e(r*m,h-u*m-(x??0),h+u*m,l*m,l*m,f,"xz",4);s.add(qe([d(.9,a-.05),d(.94,a)],{crease:.5}),e),s.add(qe([d(.95,a-.005),d(1,a+o*.16),d(1.005,a+o*.42),d(.96,a+o*.68),d(.82,a+o*.88),d(.5,a+o*.985),d(.2,a+o)],{crease:.95}),t)}var Vo=(s,t,e,i,n,r,a,o=.045,l=.07,c=16)=>s.add(Ee([[e,n-l*.2],[e,n+o],[i-.05,n+o],[i,n+o*.5],[i+.01,n-l],[i-.025,n-l],[i-.05,n]],c,{a0:r,a1:a,closed:!0,crease:.7}),t);function jh(s,t,e,i,n,r=.42){s.sym(()=>{s.hose([[e,i,n],[e+r*.6,i+.04,n-.1],[e+r,i-.06,n-.12]],.018,et.black,6),s.box(.2,.36,.06,et.black,[e+r+.02,i-.24,n-.12],[0,.18,0],{b:.03}),s.box(.16,.3,.012,et.chrome,[e+r+.02,i-.24,n-.086],[0,.18,0],{b:.004})})}var Go=(s,t,e,i)=>{s.cyl(.05,.06,et.black,[t,e,i],[0,0,ze/2],10),s.add(Ee([[0,.062],[.08,.06],[.13,.04],[.145,0]],12),et.amber,[t,e+.02,i],[0,0,ze/2])},jn=(s,t,e,i,n=1,r=et.lamp,a=0)=>{s.box(.17,.11,.07,et.black,[t,e,i],[0,a,0],{b:.02}),s.box(.14,.08,.02,r,[t,e,i+.035*n],[0,a,0],{b:.008})};function Vf(s,t,e,i,n,r=.065){s.bar([t,i,e],[t,i+(n-i)*.62,e],r*1.45,et.black,{seg:14});for(let a=0;a<6;a++)s.box(.018,(n-i)*.075,.012,et.gloss,[t,i+(n-i)*(.1+a*.09),e+r*1.45],null,{b:.003});s.add(ws(rr([[t,i+(n-i)*.55,e],[t,n-.14,e],[t,n-.03,e+.03],[t,n+.03,e+.12]],8),Hf(r*.8,12),{up:null}),et.chrome),s.cyl(r*.62,.02,et.gloss,[t,n+.034,e+.128],[0,ze/2,.55],10)}function Qh(s,t,{zb:e,y:i=.95,w:n=.46,zh:r}){s.box(n*1.55,.62,.5,et.chassis,[0,i-.08,e-.22],null,{b:.05}),s.box(.3,.34,.12,et.iron,[0,i+.24,e+.04],null,{b:.03}),s.sym(()=>{s.box(.07,.16,.5,et.iron,[n*.7,i+.34,e+.12],[-.2,0,0],{b:.02}),s.bar([n*.88,.62,e-.25],[n*.88,.62,e+.02],[.08,.14],et.iron)}),s.box(.34,.12,.1,et.black,[.26,i+.2,e+.07],null,{b:.02});for(let a=0;a<4;a++)s.cyl(.028,.06,[et.redRef,et.amberRef,et.hydr,et.steel][a],[.14+a*.075,i+.2,e+.13],[0,ze/2,0],8);s.cyl(.035,.24,et.steel,[0,i-.22,e+.1],[0,ze/2,0],8),s.box(.26,.2,.18,et.black,[0,i-.1,e+.1],null,{b:.03}),s.box(.14,.05,Math.max(.3,r-e+.35),et.iron,[0,.46,(e+r)/2-.12])}var Gf=(s,t,e,i,n=1)=>{s.box(.24*n,.13,.07,et.black,[t,e,i],null,{b:.02}),s.box(.12*n,.09,.02,et.red,[t+.05*n,e,i+.034],null,{b:.006}),s.box(.07*n,.09,.02,et.amberRef,[t-.06*n,e,i+.034],null,{b:.006})},tu=(s,t,e,i,n,r,a,o=et.gloss)=>{for(let l=0;l<r;l++){let c=i+(n-i)*(l+.5)/r;s.box(.02,a,Math.abs(n-i)/r*.55,o,[t,e,c],[0,0,0],{b:.006})}};function ix(s,t,e){let i={rear:{R:1.03,w:.68,rim:.56,lugs:21,rimMat:e.rim,dish:.14,seg:44},front:{R:.79,w:.54,rim:.4,lugs:19,rimMat:e.rim,dish:.03,seg:38}},n=t.wheelbase,r=s.bone("chassis"),a=s.bone("body",null,[0,.95,-1.4],!0);r.box(.62,.62,2.5,et.chassis,[0,.98,-.95],null,{b:.08}),r.bar([-.8,1.03,0],[.8,1.03,0],.17,et.chassis,{seg:14}),r.box(.46,.34,1.7,et.chassis,[0,.86,-2.8],null,{b:.05}),r.bar([-.62,.72,-n],[.62,.72,-n],[.2,.2],e.dark),r.cyl(.05,1.5,et.steel,[0,.62,-n+.2],null,8),r.sym(()=>{r.box(.36,.42,1,e.dark,[.52,.86,-1.5],null,{b:.07});for(let c=0;c<3;c++)r.box(.34,.04,.4,et.iron,[.72,.55+c*.28,-1.42+c*.05]);r.bar([.88,.5,-1.62],[.86,1.3,-1.5],[.03,.05],et.black)}),Qh(r,e,{zb:.42,zh:t.rearAxleToHitch,y:1.02});let o=(c,h,u,d,m)=>$e(h,u,d,m,.05,c,"xy",4);a.add(qe([o(-1.42,.44,1.3,2.24,.18),o(-2.2,.45,1.28,2.21,.2),o(-3,.44,1.25,2.12,.21),o(-3.55,.41,1.2,1.99,.22),o(-3.84,.37,1.16,1.84,.22),o(-3.97,.3,1.14,1.66,.17)],{crease:.9}),e.body),a.add(qe([[-1.5,2.23,.2],[-2.3,2.215,.21],[-3.1,2.12,.18],[-3.6,2,.12]].map(([c,h,u])=>[[-u,h-.03,c],[u,h-.03,c],[u-.05,h+.035,c],[-u+.05,h+.035,c]]),{crease:.5}),e.body),a.box(.24,.02,.5,et.black,[0,2.245,-1.85],[-.02,0,0]),a.box(.74,.6,2.35,et.black,[0,1.08,-2.65],null,{b:.06}),a.add(qe([$e(.31,.86,1.46,.12,.08,-3.98),$e(.34,.84,1.5,.13,.08,-3.86),$e(.34,.84,1.5,.13,.08,-3.5)],{crease:.7}),et.black);for(let c=0;c<6;c++)a.box(.5,.018,.03,et.gloss,[0,.96+c*.075,-3.99]);a.sym(()=>{tu(a,.432,1.55,-2.1,-3.35,9,.3),a.add(gn([[-1.5,1.98],[-3.72,1.7],[-3.72,1.645],[-1.5,1.9]],.02,.004),e.accent,[.452,0,0],[0,-.012,0]),a.box(.2,.1,.05,et.head,[.2,1.66,-3.93],[-.5,.25,0],{b:.02}),a.box(.12,.09,.05,et.head,[.24,.98,-3.97],[0,.2,0],{b:.02})});for(let c=-3;c<=3;c++)r.box(.105,.42,.34,c%2?et.chassis:e.dark,[c*.113,.78,-4.18],null,{b:.035});r.box(.5,.14,.4,et.iron,[0,.74,-3.86]),a.box(1.22,.3,1.75,e.dark,[0,1.3,-.62],null,{b:.06,tx:1.04}),Kh(a,e,{z0:-1.5,z1:.2,y0:1.42,y1:2.95,wb:.64,wt:.69,rf:.14,rr:.04,mid:.52}),Jh(a,e.body,et.black,{z0:-1.56,z1:.44,w:.8,y:2.97,h:.34,r:.3});for(let c of[-.5,.5])jn(a,c,2.93,.4),jn(a,c,2.93,-1.55,-1);for(let c of[-.28,.28])jn(a,c,2.93,-1.57,-1);Go(a,-.52,3.22,.1),jh(a,e,.7,2.72,-1.36,.5),Vf(a,.58,-1.7,1.5,3.12),a.bar([-.58,1.4,-1.7],[-.58,2.35,-1.7],.085,et.black,{seg:12}),a.cyl(.1,.12,et.black,[-.58,2.4,-1.7],[0,0,ze/2]),a.within([0,1.03,0],null,()=>a.sym(()=>{Vo(a,e.body,.52,.9,1.13,-1.02,1.12,.05,.09,20),Vo(a,et.black,.87,1.02,1.125,-.95,1.05,.03,.03,18),a.add(gn([[-.98,.1],[-.96,.6],[-.55,1.05],[0,1.17],[.5,1.06],[.92,.66],[1,.3],[.5,.05]],.05),e.body,[.55,0,0]),a.box(.26,.05,.5,e.dark,[.72,1.195,-.05],null,{b:.02})})),a.sym(()=>{Gf(a,.74,1.7,1)}),a.box(1.1,.5,.12,e.body,[0,1.5,.34],[-.1,0,0],{b:.04}),a.box(.5,.24,.04,e.dark,[0,1.52,.41],[-.1,0,0]);let l=nx(s,r,i,{xr:1,xf:.97,wb:n,fender:c=>Vo(c,et.black,-.24,.16,.87,-.35,1,.03,.04,12)});return{body:a,wheels:l,exhaust:[.58,3.18,-1.52],pivotY:.9}}function nx(s,t,e,{xr:i,xf:n,wb:r,fender:a}){let o=[];for(let l of[1,-1]){let c=s.bone("wr"+l,null,[l*i,e.rear.R-.02,0]);c.within([0,0,0],[0,l>0?0:ze,0],()=>Ho(c,e.rear)),o.push({o:c.obj,R:e.rear.R,x:l*i,z:0});let h=s.bone("k"+l,null,[l*n,e.front.R-.015,-r]);h.box(.2,.4,.24,et.chassis,[-l*.26,.02,0],null,{b:.04}),h.cyl(.15,.2,et.chassis,[-l*.18,0,0],null,14),a&&(h.within([0,0,0],null,()=>{if(l<0){let d=h.pre;h.pre=d.clone().multiply(new Kt().makeScale(-1,1,1)),a(h),h.pre=d}else a(h)}),h.bar([-l*.2,.2,.05],[-l*.2,e.front.R+.1,.1],[.05,.05],et.black));let u=s.bone("wf"+l,h,[0,0,0]);u.within([0,0,0],[0,l>0?0:ze,0],()=>Ho(u,e.front)),o.push({o:u.obj,R:e.front.R,x:l*n,z:-r,k:h.obj})}return o}function I2(s,t,e){let i={rear:{R:.86,w:.5,rim:.46,lugs:19,lugH:.048,rimMat:e.rim,dish:.12,seg:38,nuts:8,windows:6},front:{R:.56,w:.36,rim:.28,lugs:17,lugH:.036,rimMat:e.rim,dish:.03,seg:32,hub:.09,nuts:6,windows:6}},n=t.wheelbase,r=pe("#f3f1e6",.34,0,.3),a=s.bone("chassis"),o=s.bone("body",null,[0,.8,-1.1],!0);a.box(.5,.5,2,et.chassis,[0,.82,-.75],null,{b:.09}),a.bar([-.62,.86,0],[.62,.86,0],.13,et.chassis,{seg:14}),a.box(.34,.26,1.4,et.chassis,[0,.66,-2.2],null,{b:.05}),a.bar([-.6,.54,-n],[.6,.54,-n],[.14,.14],e.dark),Qh(a,e,{zb:.32,zh:t.rearAxleToHitch,y:.92,w:.4}),a.sym(()=>{a.box(.26,.3,.7,e.dark,[.44,.66,-1.3],null,{b:.09});for(let h=0;h<2;h++)a.box(.28,.035,.34,et.iron,[.66,.42+h*.27,-1.02])});let l=(h,u,d,m,f,x=.1)=>$e(u,d,m,f,x,h,"xy",6);o.add(qe([l(-1.16,.4,.98,1.74,.3),l(-1.9,.4,.96,1.72,.32),l(-2.6,.385,.93,1.66,.33),l(-2.98,.35,.92,1.58,.32,.13),l(-3.16,.28,.98,1.46,.23,.16),l(-3.22,.18,1.06,1.34,.13,.12)],{crease:1.2}),e.body),o.add(qe([$e(.27,.84,1.24,.17,.09,-3.2,"xy",5),$e(.29,.82,1.26,.18,.1,-3.1,"xy",5),$e(.29,.82,1.26,.18,.1,-2.7,"xy",5)],{crease:.8}),r),o.add(qe([$e(.21,.89,1.19,.13,.06,-3.215,"xy",5),$e(.21,.89,1.19,.13,.06,-3.1,"xy",5)],{crease:.7}),et.black);for(let h=-3;h<=3;h++)o.box(.018,.26,.02,et.chrome,[h*.052,1.03,-3.22]);o.sym(()=>{o.add(Ee([[0,0],[0,.1],[.05,.118],[.2,.1],[.24,.05],[.25,0]],18,{crease:.7}),e.body,[.33,1.38,-3.12],[0,-ze/2,0]),o.cyl(.118,.03,et.chrome,[.33,1.38,-3.13],[0,ze/2,0],18),o.cyl(.095,.03,et.head,[.33,1.38,-3.145],[0,ze/2,0],16),tu(o,.397,1.24,-1.75,-2.6,7,.2),o.box(.02,.05,1.75,r,[.4,1.42,-2.08],[0,0,0],{b:.008})});for(let h=-1;h<=1;h++)a.box(.13,.28,.22,e.dark,[h*.14,.66,-3.24],null,{b:.05});a.box(.32,.1,.5,et.iron,[0,.66,-2.95]),o.box(1.16,.26,1.4,e.dark,[0,1.13,-.46],null,{b:.08}),Kh(o,e,{z0:-1.16,z1:.18,y0:1.24,y1:2.6,wb:.6,wt:.62,rf:.02,rr:-.02,mid:.6,shirt:pe("#e9c04a",.9,0,0),hat:pe("#d9c08a",.9,0,0)}),Jh(o,r,e.dark,{z0:-1.36,z1:.36,w:.75,y:2.61,h:.3,r:.3});for(let h of[-.46,.46])jn(o,h,2.57,.3);for(let h of[-.46,.46])jn(o,h,2.57,-1.32,-1);Go(o,.4,2.85,.02),jh(o,e,.62,2.4,-1.1,.34),o.bar([.26,1.66,-1.9],[.26,2.2,-1.9],.055,et.black,{seg:12}),o.bar([.26,2.16,-1.9],[.26,2.6,-1.9],.035,et.chrome,{seg:10}),o.box(.09,.012,.09,et.chrome,[.26,2.63,-1.88],[.5,0,0]),o.within([0,.86,0],null,()=>o.sym(()=>{Vo(o,e.body,.46,1.05,.95,-1.35,1.12,.05,.13,22),o.add(gn([[-.93,.02],[-.86,.45],[-.5,.84],[0,.98],[.5,.84],[.83,.48],[.8,.2],[.4,-.05]],.05),e.body,[.5,0,0])})),o.sym(()=>{o.add(Ee([[0,0],[0,.07],[.05,.06],[.07,0]],12),et.red,[.8,1.36,.89],[0,-ze/2,0]),o.cyl(.085,.05,et.chrome,[.8,1.36,.875],[0,ze/2,0],14)}),o.box(.86,.36,.1,e.body,[0,1.3,.28],null,{b:.05});let c=nx(s,a,i,{xr:.8,xf:.74,wb:n,fender:h=>Vo(h,e.body,-.17,.2,.63,-.7,1.15,.03,.06,12)});return{body:o,wheels:c,exhaust:[.26,2.68,-1.86],pivotY:.7}}function L2(s,t,e){let i={R:1.04,w:.62,rim:.56,lugs:20,rimMat:e.rim,dish:.12,seg:40,hubMat:e.body,hub:.17},n=t.wheelbase,r=-n/2,a=s.bone("chassis"),o=s.bone("front",null,[0,0,r],!0),l=s.bone("bodyR",null,[0,1,-.4],!0),c=s.bone("body",o,[0,1.1,-3.6],!0),h=[.86,1.58];for(let[m,f]of[[a,0],[o,-n]])m.bar([-1.7,1.02,f],[1.7,1.02,f],.19,et.chassis,{seg:14}),m.sym(()=>m.cyl(.3,.3,et.chassis,[.4,1.02,f],null,18)),m.box(.62,.52,1.5,et.chassis,[0,1,f],null,{b:.08});a.sym(()=>a.box(.12,.42,2.2,e.dark,[.4,1.02,-.62],null,{b:.03})),o.sym(()=>o.box(.12,.42,3.4,e.dark,[.42,1.02,-3.75],null,{b:.03})),a.box(.5,.1,.75,e.dark,[0,1.3,r+.24],null,{b:.03}),a.box(.5,.1,.75,e.dark,[0,.72,r+.24],null,{b:.03}),o.box(.44,.1,.7,et.iron,[0,1.18,r-.22],null,{b:.03}),o.box(.44,.1,.7,et.iron,[0,.84,r-.22],null,{b:.03}),a.cyl(.11,.78,et.steel,[0,1,r],[0,0,ze/2],14);for(let m of[1,-1])s.ram(a,[m*.52,1,-1],o,[m*.52,1,-.72+0],.95,.06,et.black);Qh(a,e,{zb:.72,zh:t.rearAxleToHitch,y:1.1,w:.56}),l.box(1,.42,1.9,e.body,[0,1.52,-.32],null,{b:.06}),l.box(.86,.05,1.7,et.iron,[0,1.75,-.32]);for(let m=0;m<6;m++)l.box(.8,.02,.05,et.chassis,[0,1.78,-1+m*.27]);l.add(Ee([[-.52,0],[-.52,.24],[-.48,.28],[.48,.28],[.52,.24],[.52,0]],22,{crease:.6}),e.dark,[0,2.02,-.82]),l.cyl(.07,.07,et.chrome,[.3,2.31,-.82],[0,0,ze/2]),l.sym(()=>l.box(.06,.6,.08,et.chassis,[.4,2.02,-.82])),l.sym(()=>{l.box(1.36,.06,1.5,e.body,[1.2,2.2,.02],null,{b:.025}),l.box(1.36,.34,.06,e.body,[1.2,2.05,.88],[-.42,0,0],{b:.02}),l.box(1.36,.36,.06,e.body,[1.2,2.04,-.84],[.45,0,0],{b:.02}),l.box(.08,.6,1.2,e.dark,[.54,1.9,0],null,{b:.02}),l.box(1.2,.02,.14,et.black,[1.2,2.235,.5]),l.box(1.2,.02,.14,et.black,[1.2,2.235,-.42]),Gf(l,1.62,2.06,.94,1.3),l.box(.2,.2,.02,et.redRef,[.7,1.55,.7])}),l.box(1,.42,.08,e.body,[0,1.56,.66],null,{b:.03}),l.box(.74,.12,.03,et.black,[0,1.62,.71]);let u=(m,f,x,p,g)=>$e(f,x,p,g,.04,m,"xy",3);c.add(qe([u(-3.1,.56,1.3,2.5,.12),u(-4.3,.56,1.28,2.44,.12),u(-5.3,.54,1.26,2.34,.13),u(-5.72,.52,1.24,2.24,.14),u(-5.84,.47,1.26,2.12,.1)],{crease:.7}),e.body),c.box(.66,.05,2.3,et.black,[0,2.44,-4.4],[-.062,0,0],{b:.02});for(let m=0;m<8;m++)c.box(.56,.03,.1,et.gloss,[0,2.505-m*.0155,-3.6-m*.25],[-.062,0,0]);c.box(.86,.72,.08,et.black,[0,1.72,-5.83],null,{b:.03});for(let m=0;m<7;m++)c.box(.78,.03,.05,et.iron,[0,1.45+m*.09,-5.875]);c.box(.94,.08,.07,e.body,[0,2.12,-5.85],null,{b:.02}),c.sym(()=>{c.box(.22,.14,.05,et.head,[.3,2.02,-5.89],null,{b:.02}),c.box(.02,.16,2.2,et.black,[.562,2.2,-4.4],[-.045,0,0]),tu(c,.555,1.75,-3.5,-5.2,10,.42)}),o.box(1.2,.5,.3,e.dark,[0,1,-5.78],null,{b:.06}),o.box(1,.16,.1,e.body,[0,1.06,-5.92],null,{b:.03}),c.sym(()=>{c.box(1.3,.06,1.7,e.body,[1.2,2.2,-3.94],null,{b:.025}),c.box(1.3,.34,.06,e.body,[1.2,2.05,-4.86],[.42,0,0],{b:.02}),c.box(1.2,.02,.14,et.black,[1.2,2.235,-4.5]);for(let m=0;m<4;m++)c.box(.4,.035,.2,et.iron,[1.3,.75+m*.36,-2.8+m*.03]);c.bar([1.5,.7,-2.75],[1.5,2.15,-2.72],[.035,.05],et.black),c.bar([1.1,.7,-2.75],[1.1,2.15,-2.72],[.035,.05],et.black),c.hose([[1.78,2.22,-3.2],[1.78,2.95,-3.2],[1.78,3,-3.3],[1.78,3,-4.3],[1.78,2.95,-4.45],[1.78,2.22,-4.45]],.022,et.amberRef,16)}),c.box(1.6,.36,1.7,e.dark,[0,1.95,-2.75],null,{b:.05}),Kh(c,e,{z0:-3.45,z1:-1.86,y0:2.12,y1:3.55,wb:.86,wt:.88,rf:.18,rr:-.02,mid:.5,pr:.05,shirt:pe("#4a5a3a",.9,0,0),hat:pe("#26282b",.9,0,0)}),Jh(c,e.body,et.black,{z0:-3.6,z1:-1.62,w:1.02,y:3.56,h:.24,r:.14}),c.box(1.3,.1,1.1,et.black,[0,3.79,-2.55],null,{b:.04}),c.box(.7,.06,.6,e.dark,[0,3.85,-2.55],null,{b:.02});for(let m of[-.8,-.5,.5,.8])jn(c,m,3.52,-1.68),jn(c,m,3.52,-3.56,-1);Go(c,-.8,3.78,-1.85),Go(c,.8,3.78,-1.85),jh(c,e,.92,3.3,-3.3,.5);for(let m of[1,-1])Vf(c,m*.74,-3.66,2.25,3.95,.085);let d=[];for(let[m,f]of[[a,0],[o,-n]])for(let x of[1,-1]){let p=s.bone("w",m===o?o:null,[0,i.R-.02,f],m===o),g=p.pre;p.pre=new Kt,p.within([0,0,0],[0,x>0?0:ze,0],()=>{Ho(p,{...i,dish:.26,inner:!1,hub:.1},h[0]),Ho(p,i,h[1]),p.cyl(.22,.2,e.dark,[(h[0]+h[1])/2,0,0],null,16)}),d.push({o:p.obj,R:i.R,x:x*1.22,z:f})}return{body:c,bodyR:l,front:o,wheels:d,exhaust:[.74,4,-3.5],exhaust2:[-.74,4,-3.5],exhaustFront:!0,pivotY:1}}function D2(s,t,e){let i=s.bone("chassis"),n=s.bone("body",null,[0,1,-1.5],!0),r=1.14,a=.66,o=e.accent,l=new qh(0,.93,.84,-t.wheelbase,.69,.6),c={},h=[],u=72,d=[[-a/2,0],[-a/2,.035],[a/2,.035],[a/2,0]];for(let p=0;p<u;p++){l.at_(p/u*l.len,c);let g=Math.cos(c.a),y=Math.sin(c.a);h.push(d.map(([M,_])=>[M,c.y+g*_,c.z+y*_]))}let m=qe(h,{loop:!0,crease:.6});i.box(.7,.66,3.3,et.chassis,[0,1,-1.35],null,{b:.08}),i.bar([-.95,.93,0],[.95,.93,0],.2,et.chassis,{seg:14}),i.box(1.7,.26,.4,et.chassis,[0,.82,-2],null,{b:.05}),Qh(i,e,{zb:.6,zh:t.rearAxleToHitch,y:1.06,w:.5});let f=[];i.sym(()=>{i.add(m,et.rubber,[r,0,0]),i.box(.2,.3,2.1,e.dark,[r,.56,-1.5],null,{b:.06}),i.box(.24,.16,1.2,et.chassis,[r,.78,-1.5],null,{b:.05}),i.box(.3,.1,.5,e.body,[r+.02,.76,-1.5],null,{b:.03})});for(let p of[1,-1]){let g=(y,M,_,w)=>{let b=s.bone("tw",null,[p*r,M,y]);b.within([0,0,0],[0,p>0?0:ze,0],()=>{if(w){b.add(Ee([[-.27,_-.09],[-.27,_-.01],[.27,_-.01],[.27,_-.09]],32,{closed:!0}),et.black),b.add(Ee([[.02,0],[.02,_-.1],[.16,_-.09],[.2,_-.14],[.12,_*.62],[.16,_*.3],[.2,0]],28,{crease:.5}),e.dark);for(let v=0;v<10;v++){let S=v/10*ze*2,E=_*.74;b.box(.06,_*.24,_*.2,et.gloss,[.165,E*Math.cos(S),E*Math.sin(S)],[S,0,0],{b:.02})}b.cyl(_*.26,.2,e.body,[.2,0,0],null,18);for(let v=0;v<8;v++){let S=v/8*ze*2;b.cyl(.022,.05,et.steel,[.3,_*.19*Math.cos(S),_*.19*Math.sin(S)],null,6)}}else{b.add(Ee([[.03,0],[.03,_],[.25,_],[.27,_-.03],[.24,_*.6],[.26,0]],18,{crease:.5}),et.black),b.add(Ee([[-.25,0],[-.25,_],[-.03,_],[-.03,0]],18),et.black),b.cyl(_*.4,.05,e.dark,[.27,0,0],null,12);for(let v=0;v<5;v++){let S=v/5*ze*2;b.box(.02,_*.2,_*.16,et.steel,[.265,_*.66*Math.cos(S),_*.66*Math.sin(S)],[S,0,0])}}}),f.push({o:b.obj,R:_,x:p*r,z:y})};g(0,.93,.84,!0),g(-3,.69,.6,!0);for(let y of[-.95,-1.5,-2.05])g(y,.33,.235,!1)}let x=(p,g,y,M,_)=>$e(g,y,M,_,.03,p,"xy",2);n.add(qe([x(-1.75,.5,1.4,2.32,.1),x(-2.7,.5,1.36,2.2,.11),x(-3.6,.46,1.28,2,.12),x(-4.05,.41,1.2,1.82,.13),x(-4.24,.33,1.14,1.6,.1)],{crease:.55}),e.body),n.add(qe([[[-.3,2.34,-1.8],[.3,2.34,-1.8],[.34,2.3,-1.8],[-.34,2.3,-1.8]],[[-.24,2.225,-2.7],[.24,2.225,-2.7],[.28,2.17,-2.7],[-.28,2.17,-2.7]],[[-.12,2.02,-3.65],[.12,2.02,-3.65],[.15,1.97,-3.65],[-.15,1.97,-3.65]]],{crease:.4}),et.gloss),n.box(.8,.66,2.3,et.black,[0,1.16,-3],null,{b:.06}),n.add(qe([$e(.34,.84,1.5,.1,.06,-4.27,"xy",2),$e(.39,.82,1.56,.1,.06,-4.1,"xy",2),$e(.4,.82,1.6,.1,.06,-3.6,"xy",2)],{crease:.6}),et.black);for(let p=0;p<5;p++)n.box(.56,.022,.03,e.body,[0,.95+p*.1,-4.275]);n.sym(()=>{n.add(gn([[-1.85,2.1],[-3.95,1.68],[-3.6,1.62],[-1.85,1.92]],.02,.004),o,[.498,0,0],[0,-.03,0]),tu(n,.487,1.62,-2.2,-3.4,7,.3),n.box(.24,.07,.06,et.head,[.21,1.6,-4.2],[-.6,.35,-.2],{b:.02}),n.box(.14,.06,.05,et.head,[.24,1.38,-4.26],[0,.25,0],{b:.015})}),i.box(.86,.3,.26,e.dark,[0,.74,-4.2],null,{b:.06}),n.box(1.5,.34,1.9,e.dark,[0,1.6,-.86],null,{b:.05}),Kh(n,e,{z0:-1.78,z1:.08,y0:1.75,y1:3.12,wb:.76,wt:.84,rf:.3,rr:-.12,mid:.52,shirt:pe("#3a4d63",.9,0,0),hat:e.accent}),Jh(n,e.body,et.black,{z0:-1.7,z1:.2,w:.96,y:3.13,h:.2,r:.12}),n.sym(()=>n.box(.13,.05,1.7,o,[.74,3.31,-.75],[0,0,-.1],{b:.02})),n.box(.9,.08,.7,et.black,[0,3.34,-.5],null,{b:.03}),n.box(1.7,.07,.16,et.black,[0,3.18,.24],null,{b:.03});for(let p of[-.72,-.44,.44,.72])jn(n,p,3.09,.16);for(let p of[-.7,-.35,.35,.7])jn(n,p,3.12,-1.68,-1);return Go(n,.7,3.33,.02),jh(n,e,.86,2.95,-1.5,.52),Vf(n,.68,-1.98,1.7,3.35,.075),n.bar([-.66,1.7,-1.98],[-.66,2.7,-1.98],.1,et.black,{seg:12}),n.sym(()=>{n.box(.74,.05,1.5,e.body,[r,1.93,-.2],null,{b:.02}),n.box(.74,.05,.62,e.body,[r,1.79,.76],[.5,0,0],{b:.02}),n.box(.74,.05,.8,e.body,[r,1.78,-1.28],[-.4,0,0],{b:.02}),n.box(.05,.5,2,e.dark,[r-.36,1.7,-.2],null,{b:.02}),n.box(.5,.02,1.2,et.black,[r,1.96,-.2]),Gf(n,r+.1,1.62,1.08,1.2);for(let p=0;p<3;p++)n.box(.42,.035,.2,et.iron,[r+.1,1+p*.28,-1.72+p*.06])}),n.box(1.3,.44,.1,e.body,[0,1.62,.34],[-.08,0,0],{b:.03}),n.box(.66,.18,.03,et.black,[0,1.64,.4],[-.08,0,0]),{body:n,wheels:f,exhaust:[.68,3.42,-1.82],pivotY:.9,track:{path:l,x:r,bw:a}}}var k2={verdant:ix,bluebell:I2,goliath:L2,rustler:D2},Yh=new Ke,ha={},Zh=(s,t,e)=>s<t?t:s>e?e:s,en=s=>Number.isFinite(s)?s:0;function Wf(s){let t=new nr("tractor-"+s.id),e=P2(s),i=(k2[s.id]??ix)(t,s,e);t.build();let n=null,r=null;if(i.track){let{path:C,bw:k}=i.track,I=Math.round(C.len/.17),N=new nr("lug"),A=N.bone("b");for(let F of[1,-1])A.box(k*.52,.055,.062,et.tread,[F*k*.235,.03,F>0?0:.03],[0,F*.32,0],{b:.012});A.box(.07,.09,.07,et.tread,[0,-.07,0],null,{b:.015}),N.build();let D=N.meshes[0].geometry;D.deleteAttribute("skinIndex"),D.deleteAttribute("skinWeight"),r=Gh(t.lamps),n=new yi(D,r,I*2),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n.instanceMatrix.setUsage(Wi),t.group.add(n),t.tris+=D.index.count/3*I*2,i.lugN=I,N.material.dispose()}let a=i.body.obj.position.clone(),o=i.bodyR?.obj.position.clone(),l=i.wheels.map((C,k)=>k*.7),c=[0,0],h=Math.max(...i.wheels.map(C=>Math.abs(C.x))),u=NaN,d=0,m=0,f=0,x=0,p=0,g=0,y=0,M=0,_=0,w=0,b=0,v=0,S=new $(...i.exhaust);function E(){let{path:C,x:k}=i.track,I=i.lugN,N=C.len/I;for(let A=0;A<2;A++)for(let D=0;D<I;D++){C.at_(D*N+c[A],ha);let F=.035;Yh.position.set(A?-k:k,ha.y+Math.cos(ha.a)*F,ha.z+Math.sin(ha.a)*F),Yh.rotation.set(ha.a,0,0),Yh.updateMatrix(),n.setMatrixAt(A*I+D,Yh.matrix)}n.instanceMatrix.needsUpdate=!0}let T={group:t.group,rig:t,drawCalls:t.meshes.length+(n?1:0),tris:t.tris,exhaustPoint(C){return t.group.updateWorldMatrix(!0,!1),t.toGroup(i.body.obj,R.copy(S).sub(P),C),C.applyMatrix4(t.group.matrixWorld)},jolt(C,k=0,I=0){y-=C,_+=k,b-=I},update(C,k){let I=en(C.x),N=en(C.z),A=en(C.yaw),D=en(C.v),F=en(C.rpm),q=en(C.load);f+=k;let B=0,X=0;u===u&&(B=-(Math.sin(A)*(I-u)+Math.cos(A)*(N-d)),X=Math.atan2(Math.sin(A-m),Math.cos(A-m)),Math.hypot(I-u,N-d)>15&&(B=X=0)),u=I,d=N,m=A;let O=1/(1-Zh(en(C.slip),0,.5)*.8),U=en(C.steer),Z=en(C.artic);for(let kt=0;kt<i.wheels.length;kt++){let It=i.wheels[kt],Ot=B+X*It.x;It.k?Ot/=Math.max(.6,Math.cos(U)):C.loose&&C.hand&&!i.front&&(Ot*=.12),l[kt]=(l[kt]-Ot*O/It.R)%(ze*2),It.o.rotation.x=l[kt]}if(n&&(c[0]-=(B+X*i.track.x)*O,c[1]-=(B-X*i.track.x)*O,E()),Math.abs(U)>1e-4){let kt=s.wheelbase/Math.tan(U);for(let It of i.wheels)It.k&&(It.k.rotation.y=-Math.atan(s.wheelbase/(kt-It.x)))}else for(let kt of i.wheels)kt.k&&(kt.k.rotation.y=0);i.front&&(i.front.obj.rotation.y=-Z,t.updateRams());let nt=.25+F*.75,Y=1+q*.8,st=-.012*q,xt=Math.min(k,.033);y+=((st-g)*160-y*12)*xt,g+=y*xt,g=Math.max(-.1,g),_+=(-130*M-9*_)*xt,M+=_*xt,b+=(-110*w-7*b)*xt,w+=b*xt;let Et=Math.sin(f*71.3)*.0011*Y*nt,lt=Math.sin(f*83.1+1)*.0016*Y*nt+g,ct=Math.sin(f*59.7+2)*.0013*Y*nt,_t=Zh(en(C.pitch)+M,-.2,.2),yt=-Zh(en(C.roll)*(1+1.3*Math.abs(en(C.slide))),-.2,.2)+w;if(i.body.obj.position.set(a.x+Et,a.y+lt,a.z),i.body.obj.rotation.set(_t,0,yt+ct),i.bodyR&&(i.bodyR.obj.position.set(o.x,o.y+lt*.6,o.z),i.bodyR.obj.rotation.set(_t*.5,0,yt*.8+ct*.5)),k>0){let kt=(D-p)/Math.max(k,.001);p=D;let It=C.brake>.05||Math.abs(D)>.3&&kt*Math.sign(D)<-2.2?1:0;x+=(It-x)*Math.min(1,k*14),v+=(Zh(q*2,0,1)-v)*Math.min(1,k*3)}let Ut=f*1.5%1;t.lamps.set(.12+x*2.6,.25+v*.9,.25+2.4*Math.max(0,1-Math.abs(Ut-.2)*9)+1.6*Math.max(0,1-Math.abs(Ut-.42)*10),.7)},dispose(){n&&(n.geometry.dispose(),r.dispose(),n.dispose()),t.dispose()}},R=new $,P=new $;{let C=i.body.obj;for(;C!==t.group;)P.add(C.position),C=C.parent}return T.update({rpm:.2},0),u=NaN,T}var Ni=Math.PI,sx={verdant:{low:[.4,.62,.44],top:[0,1.26,.5],arm:[.32,1.42,.76]},bluebell:{low:[.35,.6,.34],top:[0,1.16,.4],arm:[.28,1.32,.66]},goliath:{low:[.49,.64,.74],top:[0,1.34,.8],arm:[.39,1.5,1.06]},rustler:{low:[.44,.62,.62],top:[0,1.3,.68],arm:[.35,1.46,.94]}},iu=s=>({body:sr(s.color,.34,0,.2),dark:pe(s.dark,.42,.05,.5),hi:sr(s.color,.28,0,.12)}),$f=(s,t)=>{let e=s.pre;s.pre=e.clone().multiply(new Kt().makeScale(-1,1,1)),t(),s.pre=e},Ss=s=>(s.pre=new Kt,s),Xf=new Map;function N2(s,t=.27,e=.05,i=.026){let n=`${s.toFixed(3)},${t},${e},${i}`;if(Xf.has(n))return Xf.get(n);let r=(l,c)=>[0,-c*s,l*t/.27],a=rr([r(-.05,0),r(.05,.03),r(.2,.13),r(.28,.32),r(.255,.54),r(.13,.76),r(0,.92),r(-.07,1)],11),o=ws(a,Bo(i,e),{up:[1,0,0],crease:.8});return Xf.set(n,o),o}function F2(s,t,e,i,n,r,a={}){s.add(N2(n,a.back,a.w),et.tine,[t,e,i]),s.box(.1,.13,.13,r.dark,[t,e+.03,i],null,{b:.018}),s.add(bs(a.share??.1,.022,.2,{b:.006}),et.worn,[t,e-n+.035,i-.055*((a.back??.27)/.27)],[.62,0,0]),a.spring&&s.add(Ee([[-.035,.045],[-.03,.062],[.03,.062],[.035,.045]],10,{closed:!0}),et.iron,[t,e-.01,i+.09])}function rx(s,t,e,i,n,r,a,{t:o=.125,rungs:l=5}={}){let c=(e+i)/2,h=Math.abs(i-e),u=(r+a)/2;s.box(h,o,o,t.body,[c,n,r],null,{b:.018}),s.box(h,o,o,t.body,[c,n,a],null,{b:.018}),s.box(h,o*.62,o*.62,t.dark,[c,n-.02,u],null,{b:.012});for(let d=0;d<=l;d++){let m=x=>e+(i-e)*(.03+.94*x/l),f=m(d);s.box(.09,o*.72,a-r,t.body,[f,n,u],null,{b:.014}),d<l&&s.bar([d%2?f:m(d+1),n+.005,r+.04],[d%2?m(d+1):f,n+.005,a-.04],[.07,.07],t.hi)}}function Yf(s,t,e,i,n,{w:r=.46,low:a=.62,top:o=1.24,back:l=i+.55}={}){s.sym(()=>{s.add(gn([[e-.07,a-.1],[e+.09,a-.1],[e+.24,o-.05],[e+.2,o+.07],[e+.06,o+.07],[e-.05,a+.16]],.05),t.body,[r-.06,0,0]),s.cyl(.03,.2,et.steel,[r,a,e],null,10),s.bar([r-.06,a+.04,e+.05],[r-.02,n,i],[.09,.12],t.body),s.bar([r-.1,o-.02,e+.14],[r-.02,n+.05,l],[.07,.09],t.body)}),s.box(r*2-.06,.1,.1,t.body,[0,o,e+.13],null,{b:.02}),s.box(r*2-.06,.1,.1,t.dark,[0,a+.02,e+.06],null,{b:.02}),s.box(.16,.16,.14,t.dark,[0,o+.02,e+.05],null,{b:.03}),s.cyl(.028,.2,et.steel,[0,o+.03,e+.02],null,10)}var or=(s,t,e,i,n,r)=>{for(let a of n){for(let o of r?[0]:[-.06,.06])s.box(.24,.2,.05,t.dark,[e+(r?.07:-.07),i-.045,a+o],null,{b:.02});r||s.cyl(.042,.24,et.steel,[e,i,a],[0,Ni/2,0],10)}},nu=(s,t,e,i)=>{s.box(.22,.1,.05,et.black,[t,e,i],null,{b:.015}),s.box(.09,.07,.02,et.red,[t+.05,e,i+.028],null,{b:.006}),s.box(.08,.07,.02,et.amberRef,[t-.055,e,i+.028],null,{b:.006})},lx=(s,t,e,i)=>{s.box(.26,.26,.02,et.white,[t,e,i],null,{b:.005});for(let n=-1;n<=1;n++)s.box(.055,n?.14:.3,.012,et.redRef,[t+n*.075,e-n*.075,i+.01],[0,0,.785],{b:.003})},cx=(s,t,e,i)=>{s.box(.24,.12,.14,et.hydr,[t,e,i],null,{b:.02});for(let n=0;n<4;n++)s.cyl(.018,.05,et.steel,[t-.08+n*.053,e+.08,i],[0,0,Ni/2],6)};function ax(s,t,e,i){let n=iu(t),r=Object.fromEntries(t.sections.map(P=>[P.id,P])),a=-t.hitchToWork,o=i?.86:.8,l=o+.17,c=i?.17:.15,h=i?-.62:-.46,u=i?.66:.5,d=(h+u)/2,m=[h,d,u],f=o-.05+.1,x=[],p=[],g=t.furrow.spacing/2,y=Math.floor(t.width/g/2)*2,M=-(y-1)/2*g,_=(P,C,k)=>{for(let I=0;I<y;I++){let N=M+I*g;N<C||N>=k||F2(P,N,o-.05,m[[0,2,1,2][I%4]],f,n,{back:i?.3:.27,w:i?.06:.05,spring:I%2===0,share:i?.13:.1})}},w=pe("#6f6c6a",.42,.85,.5),b=(P,C,k)=>{let I=k-C-.16,N=.21,A=(C+k)/2,D=Ss(s.bone("roller",P,[A,.19,1.2],!0));for(let F of[-.5,-.17,.17,.5])D.add(Ee([[-.012,.03],[-.012,N],[.012,N],[.012,.03]],18,{closed:!0}),n.dark,[F*I,0,0]);for(let F=0;F<10;F++){let q=[];for(let B=0;B<=6;B++){let X=F/10*Ni*2+B/6*1.1;q.push([(B/6-.5)*I,Math.cos(X)*N,Math.sin(X)*N])}D.add(ws(q,Bo(.03,.03)),w)}D.cyl(.03,I+.1,et.iron,[0,0,0],null,8),x.push({o:D.obj,R:N,x:A});for(let F of[-1,1])P.bar([A+F*(I/2+.05),.19,1.2],[A+F*(I/2+.05),o,u],[.03,.09],n.body);P.bar([C+.1,.5,1.02],[k-.1,.5,1.02],[.07,.07],n.body)},v=(P,C,k,I=.31)=>{let N=Ss(s.bone("gauge",P,[C,I,k],!0)),A=k>0?k-.22:k+.22;$h(N,I,.2,n.body),x.push({o:N.obj,R:I,x:C});for(let D of[-1,1])P.bar([C+D*.15,I,k],[C+D*.15,o-.02,A],[.03,.09],n.dark);P.bar([C-.17,o-.02,A],[C+.17,o-.02,A],[.09,.09],n.dark),P.bar([C,o-.02,A],[C,o-.02,k>0?u:h],[.09,.09],n.dark)},S=r.C.a,E=r.C.b;rx(e,n,S+.14,E-.14,o,h,u,{t:c,rungs:8}),_(e,S,E),Yf(e,n,a,h,o,{w:.46,top:i?1.34:1.24,back:u}),e.sym(()=>{or(e,n,E,l,[h,u],!1),e.bar([E-.14,o,h],[E-.14,o,u],[.1,c],n.body)}),i&&(b(e,S,-.02),b(e,.02,E),e.sym(()=>e.bar([1.3,o+.04,h],[.36,1.34,a+.14],[.08,.08],n.body))),e.within([0,o+.02,u+.02],[.5,0,0],()=>{let P=i?1.1:.92;e.sym(()=>{e.bar([.36,0,0],[.36,0,P],[.085,.085],n.hi),nu(e,.24,.09,P+.03)}),e.bar([-.4,0,P],[.4,0,P],[.085,.085],n.hi)}),cx(e,0,o+.13,d);for(let P of[1,-1])v(e,P*2.55,i?-1.12:-.98);e.sym(()=>e.hose([[.1,o+.2,.02],[.6,o+.26,.06],[1.3,o+.12,.12],[1.7,o+.13,.1]],.016));for(let P of[1,-1])e.hose([[P*.04,o+.15,0],[P*.07,o+.17,-.36],[P*.08,1.36,a+.1],[.06+P*.05,1.2,a-.35]],.018,et.hose,12);let T=i?{R:1.85/2.79,L:1.85/2.79,R2:1,L2:1}:{R:2.7/2.79,L:3.07/2.79},R={};for(let P of i?["R","R2","L","L2"]:["R","L"]){let C=r[P],k=C.hinge>0?1:-1,I=C.parent?R[C.parent]:e,N=R[P]=s.bone(P,I,[C.hinge,l,0],!0),A=Math.min(Math.abs(C.a),Math.abs(C.b)),D=Math.max(Math.abs(C.a),Math.abs(C.b)),F=P.length===1,q=F?c:c*.9,B=i&&F?D-.14:D-.06,X=()=>{rx(N,n,A+.14,B,o,h,u,{t:q,rungs:F?5:4});for(let Y of[A+.14,B-.02])N.bar([Y,o,h],[Y,o,u],[.1,q],n.body);or(N,n,A,l,[h,u],!0),N.add(gn([[-.1,o],[.1,o],[.06,l+.1],[-.06,l+.1]],.14),n.dark,[A+.42,0,d]),i&&F&&or(N,n,D,l,[h,u],!1),(!i||!F)&&(N.box(.03,.12,.12,et.amberRef,[D-.03,o,u-.2]),lx(N,D-.24,o+.17,u+.09),N.box(.03,.4,.04,n.dark,[D-.24,o+.1,u+.06])),N.hose([[A-.12,o+.12,u-.14],[A+.05,l+.1,u-.14],[A+.35,o+.1,u-.14],[A+1.6,o+.08,u-.14]],.014)};k<0?$f(N,X):X();let O=k>0?A:-D,U=k>0?D:-A;_(N,O,U),i&&b(N,O,U),(!i||!F)&&v(N,k*(D-.95),i?-1.1:-.96,.29);let Z=k*(A-(F?1.75:1.6)),nt=C.parent?r[C.parent].hinge:0;I.box(.14,.14,.16,n.dark,[Z,o+.08,d],null,{b:.03}),s.ram(I,[Z-nt,o+.1-(C.parent?l:0),d],N,[k*.42,.07,d],F?1.3:1.15,F?.062:.052),p.push({id:P,o:N.obj,k:T[P]*k})}return{wings:p,spins:x,lift:i?.95:.9,tilt:.055,low:[.46,.62,0],top:[0,i?1.37:1.27,.02]}}function U2(s,t,e){let i=iu(t),n=.74,r=t.furrow.spacing,a=[],o=[],l=.31,c=l-.09,h=-.78,u=.8,d=.22,m=[-.98,.34,1],f=Ee([[-.052,0],[-.05,.08],[-.02,.2],[.05,l],[.056,l-.012],[-.006,.19],[-.034,.075],[-.036,0]],20,{crease:.5}),x=Ee([[-.1,0],[-.1,.05],[-.06,.036],[.06,.036],[.1,.05],[.1,0]],9),p=ws(rr([[0,0,0],[0,.03,.16],[0,-.16,.2],[0,-.34,.1],[0,-.44,0]],8),Bo(.026,.06),{up:[1,0,0]}),g=(v,S,E,T,R)=>{let P=(S+E)/2,C=E-S,k=Math.round(C/r),I=A=>(A-(k-1)/2)*(C/k),N=Ss(s.bone("gang",v,[P,c,T],!0));N.obj.rotation.order="YXZ",N.obj.rotation.y=R*d;for(let A=0;A<k;A++)N.add(f,A%2?et.worn:et.steel,[I(A),0,0],null,[R,1,1]),A<k-1&&N.add(x,et.iron,[I(A)+C/k/2,0,0]),N.box(.012,.05,.12,et.iron,[I(A)-R*.04,.09,0],[A,0,0],{b:.003});N.cyl(.024,C*.98,et.iron,[0,0,0],null,6);for(let A of[-1,1])N.cyl(.05,.05,et.steel,[A*C*.485,0,0],null,6);a.push({o:N.obj,R:l,x:P}),v.within([P,0,T],[0,R*d,0],()=>{v.box(C*.98,.13,.13,i.body,[0,n-.06,0],null,{b:.018});for(let A of[-.36,.36])v.add(p,i.dark,[A*C,n-.09,0]),v.box(.09,.09,.11,et.iron,[A*C,c,0],null,{b:.02});for(let A=0;A<k;A++)v.bar([I(A)+R*.09,n-.1,.09],[I(A)+R*.03,l+.02,.17],[.045,.012],i.dark)})},y=(v,S,E)=>{let T=(S+E)/2,R=E-S,P=Math.max(2,Math.round(R/.95));for(let C of[-.98,-.3,.34,1])v.box(R,.11,.11,i.body,[T,n+.06,C],null,{b:.016});for(let C=0;C<=P;C++)v.box(.1,.1,2.05,i.body,[S+R*(.03+.94*C/P),n+.04,.01],null,{b:.016})};y(e,-2.08,2.08),g(e,-2.12,-.04,h,1),g(e,.04,2.12,h,-1),g(e,-2.12,-.04,u,-1),g(e,.04,2.12,u,1);let M=n+.2;e.sym(()=>{or(e,i,2.2,M,m,!1),e.bar([1,n+.1,-.98],[.42,1.5,-.62],[.09,.09],i.body),e.bar([.42,1.5,-.62],[1,n+.1,.34],[.07,.07],i.body),nu(e,1.5,n+.16,1.07)}),e.box(.96,.12,.12,i.dark,[0,1.5,-.62],null,{b:.02}),cx(e,0,1.63,-.62);for(let v of["R","L"]){let S=t.sections.find(k=>k.id===v),E=S.hinge>0?1:-1,T=s.bone(v,e,[S.hinge,M,0],!0),R=E>0?2.24:-4.98,P=E>0?4.98:-2.24,C=()=>{y(T,2.34,4.94),or(T,i,2.2,M,m,!0),T.add(gn([[-.1,n],[.1,n],[.05,M+.26],[-.05,M+.26]],.14),i.dark,[2.85,0,-.62]),T.box(.03,.1,.14,et.amberRef,[4.96,n+.05,.6]),lx(T,4.7,n+.22,1.08),T.box(.03,.3,.04,i.dark,[4.7,n+.16,1.05])};E<0?$f(T,C):C(),g(T,R,P,h,-E),g(T,R,P,u,E),s.ram(e,[E*.52,1.46,-.62],T,[E*.65,.2,-.62],1.5,.055),o.push({id:v,o:T.obj,k:E})}let _=Ss(s.bone("axle",e,[0,n,-.52],!0));_.cyl(.07,2.6,et.chassis,[0,0,0],null,12),_.sym(()=>{for(let v of[.62,1.12])_.bar([v,0,0],[v,0,.8],[.09,.13],i.dark);_.cyl(.04,.6,et.iron,[.87,0,.8],null,8)});for(let v of[1,-1]){let S=s.bone("tw",_,[v*.87,0,.8]);$h(S,.38,.32,i.hi),a.push({o:S.obj,R:.38,x:v*.87,road:!0})}let w=Math.hypot(t.hitchToWork-.98,.26),b=Ss(s.bone("drawbar",e,[0,n,-.98],!0));b.sym(()=>{b.bar([.95,0,0],[.09,0,-w+.42],[.13,.16],i.body),b.cyl(.05,.24,et.steel,[.95,0,0],null,10)}),b.box(1.05,.1,.1,i.body,[0,0,-w*.38],null,{b:.02}),b.box(.22,.17,.5,i.dark,[0,0,-w+.3],null,{b:.03}),b.add(Ee([[-.03,.04],[-.03,.09],[.03,.09],[.03,.04]],14,{closed:!0}),et.iron,[0,0,-w],[0,0,Ni/2]),b.bar([.2,-.36,-w+.75],[.2,.34,-w+.75],.04,et.iron),b.box(.18,.02,.18,et.iron,[.2,-.36,-w+.75]),b.box(.3,.2,.36,et.plastic,[0,.17,-w+1],null,{b:.04});for(let v of[1,-1])b.hose([[v*.05,.1,-w+1],[v*.05,.42,-w+.5],[v*.05,.55,-w],[.1+v*.05,.6,-w-.45]],.018);return{wings:o,spins:a,lift:.4,tilt:0,trailed:!0,axle:_.obj,axleY:n,axleL:.8,wheelR:.38,drawbar:b.obj,dbAt:[0,n,-.98],pin:.48}}function z2(){let e=(o,l,c)=>[.05+.5*Math.pow(o,1.25)+l*(-.13+.46*o*o)+.1*l*l*o-c*.8,.02+l*(.62-.1*o)+.16*o*o*(1-l)-c*.15,-.02+1.02*o-l*.03*(1-o)+.1*l*o+c*.4],i=[],n=[],r=(o,l,c)=>o*13*8+l*8+c;for(let o of[0,1])for(let l=0;l<=12;l++)for(let c=0;c<=7;c++)i.push(...e(l/12,c/7,o*.022));let a=(o,l,c,h)=>n.push(o,l,c,o,c,h);for(let o=0;o<12;o++)for(let l=0;l<7;l++)a(r(0,o,l),r(0,o,l+1),r(0,o+1,l+1),r(0,o+1,l)),a(r(1,o,l),r(1,o+1,l),r(1,o+1,l+1),r(1,o,l+1));for(let o=0;o<12;o++)a(r(0,o,0),r(0,o+1,0),r(1,o+1,0),r(1,o,0)),a(r(0,o,7),r(1,o,7),r(1,o+1,7),r(0,o+1,7));for(let o=0;o<7;o++)a(r(0,0,o),r(1,0,o),r(1,0,o+1),r(0,0,o+1)),a(r(0,12,o),r(0,12,o+1),r(1,12,o+1),r(1,12,o));return Oo(i,n,.7)}function O2(s,t,e){let i=iu(t),n=-t.hitchToWork,r=1,a=.2,o=[],l=z2();Yf(e,i,n,n+.5,r,{w:.42,top:1.3,back:n+.6}),e.box(.56,.5,.34,i.dark,[0,r,n+.52],null,{b:.06}),e.cyl(.17,.36,et.iron,[0,r,n+.78],[0,Ni/2,0],18);let c=Ss(s.bone("roll",e,[0,r,0],!0));c.bar([0,0,n+.86],[0,0,.5],[.2,.2],i.body),c.cyl(.2,.1,i.dark,[0,0,n+.96],[0,Ni/2,0],18);let h=y=>[1.6-.8*y,-1.42+.74*y],[u,d]=h(-.45),[m,f]=h(4.5);c.bar([u,0,d],[m,0,f],[.2,.2],i.body),c.bar([.02,0,n+1],[1.55,0,-1.36],[.11,.14],i.hi),c.bar([0,0,-.75],[-.75,0,.72],[.09,.12],i.hi);let x=()=>{for(let y=0;y<5;y++){let[M,_]=h(y),w=-r-a,b=r+a;c.within([M-.36,w,_-.42],null,()=>{c.add(l,et.worn),c.box(.07,.09,.42,et.iron,[.06,.035,-.02],[.12,.12,0],{b:.02}),c.box(.035,.14,.78,et.steel,[-.02,.1,.46],null,{b:.01}),c.add(ws(rr([[.02,.26,.2],[.02,.6,.16],[.08,.92,.2],[.2,b-.12,.34],[.36,b-.02,.42]],8),Bo(.09,.2,.02),{up:[1,0,0]}),i.body),c.bar([.03,.44,.26],[.33,.42,.62],[.04,.05],i.dark),c.box(.26,.3,.26,i.dark,[.36,b-.01,.42],[0,-.82,0],{b:.03})}),c.within([M-.2,w+.36,_-.86],null,()=>c.add(l,et.steel,[0,0,0],null,[.42,.42,.42])),c.bar([M-.17,w+.55,_-.72],[M+.02,-.08,_-.1],[.05,.08],i.dark)}};x(),c.mirrorY(x);let p=s.bone("pend",c,[m+.1,0,f-.05]);p.box(.14,.2,.2,i.dark,[0,0,0],null,{b:.03}),p.bar([0,0,0],[0,-r+.36,.42],[.08,.12],i.dark);let g=s.bone("dw",p,[.18,-r+.36,.42]);$h(g,.36,.24,i.hi),o.push({o:g.obj,R:.36,x:0}),nu(c,m,0,f+.14);for(let y of[1,-1])s.ram(e,[y*.3,r+.42,n+.66],c,[-y*.13,.02,n+1.04],.36,.045),e.box(.1,.24,.1,i.dark,[y*.3,r+.34,n+.58],null,{b:.02}),e.hose([[y*.1,r+.4,n+.6],[y*.09,1.52,n+.2],[.08+y*.06,1.25,n-.4]],.018);return{wings:[],spins:o,lift:.9,tilt:.03,low:[.42,.62,0],top:[0,1.33,.02],roll:c.obj,pend:p.obj,flipLift:.62}}function B2(s,t,e){let i=iu(t),n=-t.hitchToWork,r=[],a=[],o=[],l=.42,c=.25,h=.72,u=l+.3,d=(f,x,p)=>{let g=p-x-.06,y=Ss(s.bone("packer",f,[(x+p)/2,c-.02,h],!0)),M=Math.round(g/.115);y.cyl(c*.78,g,et.iron,[0,0,0],null,22);let _=Ee([[-.028,c*.77],[-.01,c],[.01,c],[.028,c*.77]],26),w=bs(.05,.035,.05,{b:.008});for(let b=0;b<M;b++){let v=(b-(M-1)/2)*g/M;y.add(_,et.steel,[v,0,0]);for(let S=0;S<8;S++){let E=(S/8+b%4/32)*Ni*2;y.add(w,et.worn,[v,Math.cos(E)*c,Math.sin(E)*c],[E,0,0])}}r.push({o:y.obj,R:c,x:(x+p)/2})},m=(f,x,p)=>{let g=(x+p)/2,y=p-x,M=b=>[[b,l-.08,-.3],[b,l+.02,-.33],[b,l+.13,-.2],[b,l+.13,.2],[b,l+.02,.33],[b,l-.08,.3]];f.add(qe([M(x+.02),M(p-.02)],{crease:.3}),i.body),f.box(y-.06,.12,.14,i.dark,[g,l+.24,.02],null,{b:.02});for(let b=0;b<=3;b++)f.box(.05,.14,.42,i.dark,[x+.08+(y-.16)*b/3,l+.17,0],null,{b:.012});let _=Math.round(y/.25);for(let b=0;b<_;b++)f.cyl(.05,.03,et.iron,[x+.125+b*.25,l+.14,b%2?.1:-.1],[0,0,Ni/2],8);for(let b of[x+.03,p-.03])f.add(gn([[-.42,.03],[.42,.03],[.5,l],[.25,l+.1],[-.3,l+.1],[-.46,l-.12]],.022),i.dark,[b,0,0]),f.add(gn([[.1,l+.02],[h-.02,c+.1],[h+.07,c-.02],[h+.02,c-.1],[.1,l-.12]],.035),i.body,[b,0,0]);f.box(y-.1,.07,.07,i.body,[g,l+.1,h+.3],null,{b:.012});for(let b of[x+.2,p-.2])f.bar([b,l+.1,h+.3],[b,l+.16,.22],[.05,.07],i.body);f.box(y-.1,.16,.025,i.dark,[g,.16,.42],[.12,0,0]);let w=Math.round(y/.12);for(let b=0;b<w;b++)f.box(.055,.17,.016,i.dark,[x+.08+b*(y-.16)/(w-1),l-.03,h+.27],[-.35,0,0],{b:.004});for(let b=0;b<_;b++){let v=Ss(s.bone("rotor",f,[x+y*(b+.5)/_,l-.1,0],!0));v.box(.2,.05,.07,et.iron,[0,0,0],null,{b:.012});for(let S of[-1,1])v.box(.07,.38,.018,et.worn,[S*.085,-.2,0],null,{b:.005});a.push({o:v.obj,d:b%2?1:-1})}};m(e,-1.5,1.5),d(e,-1.5,1.5),Yf(e,i,n,-.12,u,{w:.44,top:1.2,back:.2}),e.box(.42,.36,.4,et.chassis,[0,l+.42,-.1],null,{b:.07}),e.cyl(.2,.06,et.iron,[0,l+.42,-.32],[0,Ni/2,0],16),e.bar([-1.3,l+.42,-.02],[1.3,l+.42,-.02],.055,et.black,{seg:12}),e.box(.9,.02,.3,i.hi,[0,l+.34,.34],[.2,0,0]),e.sym(()=>{e.box(.2,.24,.26,i.dark,[1.28,l+.38,0],null,{b:.04}),or(e,i,1.5,u,[-.2,.2],!1),e.box(.12,.24,.5,i.body,[1.38,l+.17,0],null,{b:.03}),nu(e,1.12,l+.2,h+.36),e.bar([.36,1.2,n+.16],[1.2,l+.3,.02],[.06,.08],i.body)});for(let f of["R","L"]){let x=t.sections.find(w=>w.id===f),p=x.hinge>0?1:-1,g=s.bone(f,e,[x.hinge,u,0],!0),y=p>0?1.5:-3,M=p>0?3:-1.5;m(g,y,M),d(g,y,M);let _=()=>{or(g,i,1.5,u,[-.2,.2],!0),g.box(.2,.22,.26,i.dark,[1.78,l+.32,0],null,{b:.04}),g.box(.025,.1,.1,et.amberRef,[2.99,l+.05,.2])};p<0?$f(g,_):_(),s.ram(e,[p*.62,l+.56,.17],g,[p*.42,.14,.17],.72,.045),e.box(.1,.34,.1,i.dark,[p*.62,l+.4,.17],null,{b:.02}),o.push({id:f,o:g.obj,k:p})}return{wings:o,spins:r,rotors:a,lift:.8,tilt:.05,low:[.44,.62,0],top:[0,1.23,.02],pto:[0,l+.42,-.36]}}var ox={talon16:(s,t,e)=>ax(s,t,e,!1),leviathan24:(s,t,e)=>ax(s,t,e,!0),ripsaw10:U2,heritage5:O2,featherbed6:B2},H2={cultivator:"talon16",disc:"ripsaw10",plow:"heritage5",tiller:"featherbed6"},qf=()=>new $,eu=(s,t,e)=>s<t?t:s>e?e:s,nn=(s,t=0)=>Number.isFinite(s)?s:t;function Zf(s,t){let e=new nr("implement-"+s.id),i=e.bone("frame"),n=(ox[s.id]??ox[H2[s.kind]])(e,s,i),r=sx[t?.id]??sx.verdant,a=t?.rearAxleToHitch??1.25,o=n.trailed?null:{r:e.link("low",[.06,.1],et.iron,.05),l:e.link("low",[.06,.1],et.iron,.05),t:e.link("top",.032,et.steel,.045),tb:e.link("topb",.048,et.redRef,0),rr:e.link("rod",.024,et.steel,.03),rl:e.link("rod",.024,et.steel,.03)},l=n.pto?e.link("pto",.06,et.black,0):null;e.build();let c=qf(),h=qf(),u=qf(),d={x:0,z:0,c:1,s:0},m=new $(0,0,-1),f=e.lamps,x=n.spins.map((A,D)=>D*.9);f.set(.12,0,0,0);let p=r.top,g=[0,r.top[1]-.46,r.top[2]+.1],y=NaN,M=0,_=0,w=0,b=NaN,v=0,S=0,E=0,T=0,R=0,P=0,C=(A,D,F)=>{let q=A[0]*D,B=A[2];return F.set(d.x+q*d.c+B*d.s,A[1],d.z-q*d.s+B*d.c)},k=(A,D,F)=>e.toGroup(i.obj,F.set(A[0]*D,A[1],-s.hitchToWork+A[2]),F),I={group:e.group,rig:e,drawCalls:e.meshes.length,tris:e.tris,jolt(A,D=0){P-=A,v-=D},update(A,D,F){w+=F;let q=Math.min(F,.033),B=nn(A.x),X=nn(A.z),O=nn(A.yaw),U=nn(D?.v),Z=eu(nn(A.lower),0,1),nt=1-Z,Y=0,st=0;y===y&&(Y=-(Math.sin(O)*(B-y)+Math.cos(O)*(X-M)),st=Math.atan2(Math.sin(O-_),Math.cos(O-_)),Math.hypot(B-y,X-M)>15&&(Y=st=0)),y=B,M=X,_=O;let xt=nn(D?.x)-B,Et=nn(D?.z)-X,lt=Math.cos(O),ct=Math.sin(O),_t=nn(D?.yaw)-O,yt=-(s.hitchToWork+a);d.x=xt*lt-Et*ct,d.z=xt*ct+Et*lt,d.c=Math.cos(_t),d.s=Math.sin(_t),(!D||Math.hypot(d.x,d.z)>s.hitchToWork+a+1)&&(d.x=0,d.z=yt,d.c=1,d.s=0);let Ut=0;if(n.roll){let zt=eu(nn(A.flip,1),0,1),Nt=Ni*N(A.side===-1?-1:1,zt);Ut=Math.sin(Math.abs(Math.sin(Nt))*Ni/2)*n.flipLift,n.roll.rotation.z=Nt,n.pend.rotation.z=-Nt}let kt=nt*(.65+.35*nt*(3-2*nt))*n.lift+Ut;b!==b||F===0?(b=kt,v=0):(v+=((kt-b)*900-v*34)*q,b+=v*q),P+=(-170*R-7*P)*q,R+=P*q;let It=A.working?Math.min(1,Math.abs(U)/8):0;i.obj.position.y=Math.max(-.05,b)+(Math.sin(w*47)+Math.sin(w*29.3))*.004*It,i.obj.rotation.set(-nt*n.tilt+Math.sin(w*37)*.0016*It,0,Math.sin(w*23.7)*.0012*It+R*(.25+.75*nt));for(let zt of n.wings){let Nt=A.wings?.[zt.id];Nt&&(zt.o.rotation.z=zt.k*nn(Nt.ref??Nt.angle)+Math.sign(zt.k)*(nn(Nt.flex)+Math.sin(w*33+zt.k)*.0018*It))}let Ot=eu(1-nt*2.2,0,1);for(let zt=0;zt<n.spins.length;zt++){let Nt=n.spins[zt];x[zt]=(x[zt]-(Y+st*Nt.x)*(Nt.road?1:Ot)/Nt.R)%(Ni*2),Nt.o.rotation.x=x[zt]}if(n.rotors){T=(T+F*(3+15*Z)*(.3+nn(D?.rpm)*.9))%(Ni*2);for(let zt=0;zt<n.rotors.length;zt++)n.rotors[zt].o.rotation.y=T*n.rotors[zt].d+zt%2*Ni/2}if(n.trailed){let zt=i.obj.position.y;n.axle.rotation.x=Math.asin(eu((n.axleY+zt-n.wheelR)/n.axleL,-1,1)),c.set(d.x+a*d.s,n.pin,d.z+a*d.c),u.set(n.dbAt[0],n.dbAt[1]+zt,n.dbAt[2]),n.drawbar.quaternion.setFromUnitVectors(m,c.sub(u).normalize())}else{for(let zt=-1;zt<=1;zt+=2)C(r.low,zt,c),k(n.low,zt,h),e.placeLink(zt>0?o.r:o.l,c,h),u.lerpVectors(c,h,.6),C(r.arm,zt,c),e.placeLink(zt>0?o.rr:o.rl,c,u);C(p,1,c),k(n.top,1,h),e.placeLink(o.t,c,h),u.lerpVectors(c,h,.72),c.lerp(h,.24),e.placeLink(o.tb,c,u),l&&(C(g,1,c),e.toGroup(i.obj,h.set(n.pto[0],n.pto[1],n.pto[2]),h),e.placeLink(l,c,h))}if(e.updateRams(),F>0){let zt=(U-S)/Math.max(F,.001);S=U;let Nt=Math.abs(U)>.3&&zt*Math.sign(U)<-2.2?1:0;E+=(Nt-E)*Math.min(1,F*14),f.x=.12+E*2.4}},dispose(){e.dispose()}};function N(A,D){let F=D*D*(3-2*D);return A>0?1-F:F}return I.update({wings:Object.fromEntries(s.sections.filter(A=>A.hinge!=null).map(A=>[A.id,{angle:A.foldAngle,flex:0}])),lower:0,side:1,flip:1},null,0),y=NaN,I}var lr=12,hx=0,Wo=1,su=2,V2=0,G2=1,jf=`
attribute vec4 iA, iB, iC; uniform float uTime; varying vec3 vCol; varying float vA;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
`,W2=jf+`
varying vec3 vN; varying float vGlow;
mat3 rot(vec3 a, float t){ float c = cos(t), s = sin(t), k = 1.0 - c; return mat3(c+a.x*a.x*k, a.y*a.x*k+a.z*s, a.z*a.x*k-a.y*s, a.x*a.y*k-a.z*s, c+a.y*a.y*k, a.z*a.y*k+a.x*s, a.x*a.z*k+a.y*s, a.y*a.z*k-a.x*s, c+a.z*a.z*k); }
void main(){
  float age = uTime - iA.w, life = iB.w; vA = 1.0; vGlow = 0.0; vCol = vec3(0.0); vN = vec3(0.0, 1.0, 0.0);
  if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float kind = iC.y, seed = iC.z, g = kind < 0.5 ? 9.8 : 2.3, drag = kind < 0.5 ? 0.7 : 1.7;
  float land = (iB.y + sqrt(max(0.0, iB.y * iB.y + 2.0 * g * iA.y))) / g, t = min(age, land), e = (1.0 - exp(-drag * t)) / drag;
  vec3 p = iA.xyz + vec3(iB.x * e, iB.y * t - 0.5 * g * t * t, iB.z * e);
  float sz = iC.x * smoothstep(0.0, 0.05, age) * (1.0 - smoothstep(life * 0.72, life, age));
  if (kind < 0.5) sz = max(sz, (0.0010 + 0.050 * iC.x) * smoothstep(0.0, 0.04, age) * (1.0 - smoothstep(life * 0.72, life, age)) * distance(cameraPosition, p));
  if (kind > 1.5) sz = max(sz, 0.055 * iC.x * smoothstep(0.0, 0.05, age) * (1.0 - smoothstep(life * 0.72, life, age)) * distance(cameraPosition, p)); sz = min(sz, 0.0165 * distance(cameraPosition, p) + step(kind, 0.5)); // flecks stay visible from the chase camera, never huge at the lens
  vec3 q = position; float spin = t * mix(6.0, 13.0, h1(seed));
  if (kind > 0.5) { q *= vec3(1.0, 0.12, kind > 1.5 ? 0.46 : 0.34); p.xz += 0.16 * vec2(sin(t * 5.0 + seed * 40.0), cos(t * 4.3 + seed * 23.0)) * min(1.0, t * 2.0); }
  else q *= vec3(1.0, 0.72 + 0.3 * h1(seed + 2.0), 0.85);
  mat3 R = rot(normalize(vec3(h1(seed + 1.0) - 0.5, h1(seed + 3.0) - 0.3, h1(seed + 5.0) - 0.5)), spin + seed * 20.0);
  vN = R * (kind > 0.5 ? vec3(0.0, sign(normal.y), 0.0) : normal);
  vec3 c0 = kind < 0.5 ? mix(vec3(0.045, 0.027, 0.017), vec3(0.23, 0.148, 0.096), iC.w) : kind < 1.5 ? mix(vec3(0.50, 0.29, 0.095), vec3(0.80, 0.58, 0.26), iC.w) : mix(vec3(1.0, 0.46, 0.03), vec3(1.0, 0.74, 0.20), iC.w);
  vGlow = kind > 1.5 ? 0.38 : 0.0; vCol = c0; p.y = max(p.y, 0.01) + sz * 0.3;
  gl_Position = projectionMatrix * viewMatrix * vec4(p + R * q * sz, 1.0);
}`,X2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vCol, vN; varying float vA, vGlow;
void main(){ vec3 n = normalize(vN); float d = dot(n, uSun); vec3 L = uSunCol * (max(d, 0.0) * 0.8 + 0.2 * abs(d)) + mix(uGnd, uSky, n.y * 0.5 + 0.5);
  gl_FragColor = vec4(vCol * (L * 0.3183 + vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,q2=jf+`
uniform vec2 uWind; varying vec2 vUv; varying float vH, vSeed;
void main(){
  float age = uTime - iA.w, life = iB.w; vUv = position.xy; vSeed = iC.z; vA = 0.0; vCol = vec3(0.0); vH = 1.0;
  if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float u = age / life, smoke = iC.y, drag = mix(1.5, 1.1, smoke), e = (1.0 - exp(-drag * age)) / drag;
  vec3 p = iA.xyz + iB.xyz * e + vec3(uWind.x, 0.0, uWind.y) * (age - e) + vec3(0.0, mix(0.03, 0.25, smoke) * age * age, 0.0); // puffs relax to the wind
  float sz = iC.x * mix(1.0 + 2.1 * sqrt(u), 1.0 + 5.0 * sqrt(u), smoke), a = iC.z * 6.28 + age * (iC.z - 0.5) * 1.4;
  vec2 r = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * sz; if (smoke < 0.5) r.y *= 0.62;
  vec4 mv = viewMatrix * vec4(p, 1.0); mv.xy += r; vH = smoke > 0.5 ? 1.0 : clamp((p.y + r.y) * 3.0, 0.0, 1.0);
  vA = iC.w * smoothstep(0.0, mix(0.22, 0.10, smoke), u) * (1.0 - u) * (1.0 - u * 0.4);
  vCol = smoke > 0.5 ? mix(vec3(0.15), vec3(0.045, 0.042, 0.040), smoothstep(0.08, 0.28, iC.w)) : vec3(0.52, 0.39, 0.27);
  gl_Position = projectionMatrix * mv;
}`,$2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying vec2 vUv; varying float vA, vH, vSeed;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float r = length(vUv) * 2.0; if (r > 1.0 || vA <= 0.0) discard; float n = n2(vUv * 5.0 + vSeed * 37.0) * 0.65 + n2(vUv * 11.0 - vSeed * 19.0) * 0.35;
  float a = vA * vH * smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
  gl_FragColor = vec4(vCol * (uSunCol * 0.62 + uSky) * 0.3183, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Y2=`
uniform vec4 uPose, uSeg; uniform float uW, uAmp, uHeave, uRoll, uSp, uTurn; varying vec3 vP; varying float vK, vN;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
float seg(float u, vec2 s){ return smoothstep(s.x, s.x + 0.12, u) * (1.0 - smoothstep(s.y - 0.12, s.y, u)); }
void main(){
  float u = position.x * uW, s = position.y, on = max(seg(u, uSeg.xy), seg(u, uSeg.zw));
  float z = mix(-0.12, 0.62 + uAmp * 0.8, s), zh = mix(-0.85, 1.25, s), hk = clamp(uHeave * 5.0, 0.0, 1.0); z = mix(z, zh, hk);
  float tine = 0.5 + 0.5 * cos(6.2832 * u / uSp), lump = n2(vec2(u * 4.3, z * 3.4 - uRoll)), fine = n2(vec2(u * 10.5, z * 8.0 - uRoll * 1.7) + 9.0);
  float wave = smoothstep(0.0, 0.28, s) * (1.0 - smoothstep(0.30, 1.0, s)), hump = smoothstep(0.0, 0.5, s) * (1.0 - smoothstep(0.5, 1.0, s));
  float a = uAmp * clamp(1.0 + uTurn * position.x, 0.15, 1.9);
  float h = on * (a * wave * (0.35 + 0.65 * tine) * (0.35 + 1.15 * lump) + uHeave * hump * (0.35 + 1.1 * lump)) * (0.72 + 0.56 * fine);
  z += h * (0.55 - 0.9 * hk * (0.5 - s)); // the crest leans back over itself
  vK = h; vN = lump * 0.6 + fine * 0.4; vec3 w = vec3(uPose.x + u * uPose.z + z * uPose.w, h - 0.012, uPose.y - u * uPose.w + z * uPose.z); vP = w;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,Z2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vP; varying float vK, vN;
void main(){ if (vK < 0.022 + 0.03 * vN) discard; vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); if (n.y < 0.0) n = -n;
  vec3 c = mix(vec3(0.050, 0.031, 0.021), vec3(0.30, 0.195, 0.125), smoothstep(0.28, 0.72, vN)) * mix(0.55, 1.12, smoothstep(0.02, 0.2, vK));
  gl_FragColor = vec4(c * (uSunCol * max(dot(n, uSun), 0.0) + mix(uGnd, uSky, n.y * 0.5 + 0.5)) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,K2=jf+`
uniform vec2 uWind; varying float vS;
void main(){
  float age = uTime - iA.w, life = iB.w; vA = 1.0; vCol = vec3(0.0); vS = 0.0; if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float seed = iC.z, e = age - 0.55 * (1.0 - exp(-age / 0.55)), up = 1.0 - exp(-0.85 * age);
  float bend = (h1(seed) - 0.5) * 0.9; vec2 d = normalize(iB.xz); float a = bend * min(age, 2.5) * 0.6; d = mat2(cos(a), sin(a), -sin(a), cos(a)) * d;
  vec3 p = iA.xyz + vec3(d.x, 0.0, d.y) * length(iB.xz) * e + vec3(uWind.x, 0.0, uWind.y) * 0.5 * e; p.y += iB.y * up + 0.35 * sin(age * 2.2 + seed * 30.0) * up;
  float glide = smoothstep(1.5, 2.6, age) * smoothstep(-0.2, 0.5, sin(age * 1.7 + seed * 20.0)), fl = sin(age * mix(24.0, 15.0, smoothstep(0.3, 1.6, age)) + seed * 40.0) * mix(0.75, 0.10, glide) + 0.14;
  float sz = iC.x * smoothstep(0.0, 0.16, age) * (1.0 - smoothstep(life * 0.86, life, age)) * smoothstep(7.0, 15.0, distance(cameraPosition, p)); vec3 q = position; float span = abs(q.x); q.y += span * fl; q.x *= 1.0 - 0.22 * abs(fl); q *= sz;
  vCol = mix(vec3(0.86, 0.87, 0.90), vec3(0.06, 0.06, 0.07), smoothstep(0.95, 1.2, span)); vCol *= mix(0.62, 1.0, smoothstep(-0.5, 0.6, fl));
  gl_Position = projectionMatrix * viewMatrix * vec4(p + vec3(-d.y * q.x - d.x * q.z, q.y, d.x * q.x - d.y * q.z), 1.0);
}`,J2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying float vA, vS;
void main(){ gl_FragColor = vec4(vCol * (uSunCol * 0.85 + uSky) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,j2=`
attribute float aBorn, aSide; uniform float uTime; varying float vA, vS; varying vec2 vP;
void main(){ float age = uTime - aBorn; vA = age < 0.0 ? 0.0 : 1.0 - smoothstep(5.0, 14.0, age); vS = aSide; vP = position.xz; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,Q2=`
uniform vec3 uSunCol, uSky; varying float vA, vS; varying vec2 vP;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ float r = abs(vS), e = 1.0 - smoothstep(0.7, 1.0, r), g = h(floor(vP * 7.0)), berm = smoothstep(0.55, 0.8, r);
  vec3 c = mix(vec3(0.20, 0.132, 0.088), vec3(0.05, 0.031, 0.021), berm) * (0.75 + 0.5 * g); // packed smear between two dark ridges
  gl_FragColor = vec4(c * (uSunCol * 0.8 + uSky) * 0.3183, vA * e * 0.78);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Jf=class{constructor(t){this.cap=t,this.pos=new Float32Array(t*12),this.born=new Float32Array(t*4).fill(-1e6),this.head=0,this.until=-1,this.last=[null,null];let e=new Float32Array(t*4),i=new Uint16Array(t*6);for(let r=0;r<t;r++){e.set([-1,1,-1,1],r*4);let a=r*4;i.set([a,a+2,a+1,a+1,a+2,a+3],r*6)}let n=this.geo=new _e;n.setAttribute("position",new Ce(this.pos,3).setUsage(Wi)),n.setAttribute("aBorn",new Ce(this.born,1).setUsage(Wi)),n.setAttribute("aSide",new Ce(e,1)),n.setIndex(new Ce(i,1))}build(t){return this.mesh=new fe(this.geo,new Ne({uniforms:{uTime:t.uTime,uSunCol:t.uSunCol,uSky:t.uSky},vertexShader:j2,fragmentShader:Q2,transparent:!0,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2,this.mesh.name="fx-marks",this}lift(){this.last[0]=this.last[1]=null}lay(t,e,i,n,r){let a=this.last[t];if(!a){this.last[t]={x:e,z:i,nx:0,nz:0,ok:!1};return}let o=e-a.x,l=i-a.z,c=Math.hypot(o,l);if(c<.22)return;if(c>3){a.x=e,a.z=i,a.ok=!1;return}let h=-l/c*n,u=o/c*n,d=a.ok?a.nx:h,m=a.ok?a.nz:u,f=this.head*12,x=.035;this.pos.set([a.x-d,x,a.z-m,a.x+d,x,a.z+m,e-h,x,i-u,e+h,x,i+u],f),this.born.fill(r,this.head*4,this.head*4+4),this.head=(this.head+1)%this.cap,a.x=e,a.z=i,a.nx=h,a.nz=u,a.ok=!0,this.until=r+14,this.geo.attributes.position.needsUpdate=this.geo.attributes.aBorn.needsUpdate=!0}clear(){this.born.fill(-1e6),this.geo.attributes.aBorn.needsUpdate=!0,this.until=-1,this.lift()}},Xo=class{constructor(t,e,i,n){this.cap=e,this.data=new Float32Array(e*lr),this.buf=new co(this.data,lr,1),this.buf.setUsage(Wi);let r=this.geo=new Vi;r.setAttribute("position",t.attributes.position),t.attributes.normal&&r.setAttribute("normal",t.attributes.normal),t.index&&r.setIndex(t.index),r.setAttribute("iA",new Ai(this.buf,4,0)),r.setAttribute("iB",new Ai(this.buf,4,4)),r.setAttribute("iC",new Ai(this.buf,4,8)),r.instanceCount=0,this.mesh=new fe(r,i),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=n,this.mesh.name="fx",this.head=0,this.high=0,this.from=0,this.pending=0,this.dieAt=-1,this.r0={start:0,count:0},this.r1={start:0,count:0},this.clear()}clear(){for(let t=0;t<this.cap;t++)this.data[t*lr+3]=-1e6;this.head=this.high=this.from=this.pending=0,this.dieAt=-1,this.buf.updateRanges.length=0,this.buf.needsUpdate=!0,this.geo.instanceCount=0,this.mesh.visible=!1}add(t,e,i,n,r,a,o,l,c,h,u,d){let m=this.data,f=this.head*lr;m[f]=t,m[f+1]=e,m[f+2]=i,m[f+3]=n,m[f+4]=r,m[f+5]=a,m[f+6]=o,m[f+7]=l,m[f+8]=c,m[f+9]=h,m[f+10]=u,m[f+11]=d,this.head=(this.head+1)%this.cap,this.pending<this.cap&&this.pending++,this.high<this.cap&&this.high++,n+l>this.dieAt&&(this.dieAt=n+l)}flush(t){if(this.pending){let e=this.buf.updateRanges;e.length=0;let i=this.from+this.pending;this.r0.start=this.from*lr,this.r0.count=(Math.min(i,this.cap)-this.from)*lr,e.push(this.r0),i>this.cap&&(this.r1.start=0,this.r1.count=(i-this.cap)*lr,e.push(this.r1)),this.buf.needsUpdate=!0,this.from=this.head,this.pending=0,this.geo.instanceCount=this.high}this.mesh.visible=t<this.dieAt}dispose(){this.geo.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},Kf={v:9,base:.14,gain:.32},tw=()=>{let s=new _e;return s.setAttribute("position",new ne([0,.02,-.42,0,.02,.36,-.62,.08,-.06,-1.25,0,.14,.62,.08,-.06,1.25,0,.14,-.13,0,.62,.13,0,.62],3)),s.setIndex([0,1,2,1,3,2,0,4,1,1,4,5,1,7,6]),s},ew=(s,t,e)=>{let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++)s[n][1]>e!=s[r][1]>e&&t<(s[r][0]-s[n][0])*(e-s[n][1])/(s[r][1]-s[n][1])+s[n][0]&&(i=!i);return i};function ux({scene:s,quality:t="high"}){let e=t!=="low",i=e?1:.45,n=Math.random,r={uTime:{value:0},uWind:{value:new Bt(2.6,1)},uSun:{value:new $(.25,.93,-.27)},uSunCol:{value:new Yt(3,2.85,2.6)},uSky:{value:new Yt(.75,.85,1)},uGnd:{value:new Yt(.4,.3,.2)}},a=new eo(.62,0);{let ot=a.attributes.position;for(let At=0;At<ot.count;At++){let bt=ot.getX(At),G=ot.getY(At),Ct=ot.getZ(At);ot.setXYZ(At,bt*(1+G*.25),G*(1-bt*.3),Ct*(1+bt*.35))}a.computeVertexNormals()}let o=new An(1,1),l=tw(),c=new Xo(a,e?4096:1500,new Ne({uniforms:r,vertexShader:W2,fragmentShader:X2}),1),h=new Xo(o,e?640:220,new Ne({uniforms:r,vertexShader:q2,fragmentShader:$2,transparent:!0,depthWrite:!1}),6),u=new Xo(l,e?48:24,new Ne({uniforms:r,vertexShader:K2,fragmentShader:J2,side:ye}),1),d={...r,uPose:{value:new se(0,0,1,0)},uSeg:{value:new se},uW:{value:8},uAmp:{value:0},uHeave:{value:0},uRoll:{value:0},uSp:{value:.6},uTurn:{value:0}},m=new An(2,1,e?260:130,e?9:6);m.translate(0,.5,0);let f=new fe(m,new Ne({uniforms:d,vertexShader:Y2,fragmentShader:Z2,side:ye}));f.frustumCulled=!1,f.visible=!1,f.renderOrder=1,f.name="fx-curl";let x=new Jf(e?700:360).build(r),p=0;s.add(c.mesh,h.mesh,u.mesh,f,x.mesh);let g=0,y=1/60,M=NaN,_=0,w=0,b=-9,v=0,S=0,E=0,T=0,R=0,P=0,C=0,k=null,I=null,N=0,A=null,D=0,F=0,q=0,B=-9,X=-9,O=0,U=0,Z=0,nt=0,Y=0,st=8,xt=Array.from({length:6},()=>({kind:"",t:0,dur:0,x:0,z:0,carry:0,r:0,a0:0,e:null,poly:null,flocks:0,side:1,yaw:0}));function Et(){N++,s.traverse(ot=>{ot.isDirectionalLight&&(!k||ot.intensity>k.intensity)&&(k=ot),ot.isHemisphereLight&&(I=ot)})}let lt=(ot,At,bt,G,Ct,Mt,wt=1,pt=.35+n()*.4)=>{let Ft=n();c.add(ot,At,bt,g-n()*y,G,Ct,Mt,pt,(.028+.075*Ft*Ft*Ft)*wt,hx,n(),n())},ct=(ot,At,bt,G,Ct,Mt,wt,pt,Ft=1)=>c.add(ot,At,bt,g-n()*y,G,Ct,Mt,pt,(.07+n()*.09)*Ft,wt,n(),n()),_t=(ot,At,bt,G,Ct,Mt,wt,pt,Ft)=>h.add(ot,At,bt,g-n()*y,G,Ct,Mt,wt,pt,V2,n(),Ft),yt=(ot,At,bt,G,Ct)=>{let Mt=Math.atan2(G,bt)+(n()-.5)*1.3,wt=6.5+n()*4.5;u.add(ot+(n()-.5)*5,.4,At+(n()-.5)*5,g+Ct+n()*.45,Math.cos(Mt)*wt,6.5+n()*5,Math.sin(Mt)*wt,4.2+n()*1.6,.62+n()*.16,0,n(),0)},Ut=(ot,At,bt,G,Ct,Mt=0)=>{for(let wt=0;wt<Ct;wt++)yt(ot,At,bt,G,Mt)},kt=(ot,At,bt,G)=>{let Ct=xt[0];for(let Mt of xt)if(Mt.t>=Mt.dur){Ct=Mt;break}return Ct.kind=ot,Ct.t=0,Ct.dur=G,Ct.x=At,Ct.z=bt,Ct.carry=0,Ct.flocks=0,Ct.e=Ct.poly=null,Ct},It=(ot,At,bt,G,Ct)=>{let Mt=ot+n()*At;return n()*Math.max(.001,Math.abs(bt)+Math.abs(G)*Ct*.5)<=Math.max(0,bt+G*Mt)?Mt:ot+n()*At},Ot=(ot,At)=>{if(!A)return!0;let bt=A.matrixWorldInverse.elements,G=A.projectionMatrix.elements,Ct=-(bt[2]*ot+bt[10]*At+bt[14]);return Ct>5&&Math.abs(G[0]*(bt[0]*ot+bt[8]*At+bt[12])-G[8]*Ct)<Ct*1.05&&Math.abs(G[5]*(bt[1]*ot+bt[9]*At+bt[13])-G[9]*Ct)<Ct*1.05};function zt(ot,At){let bt=ot.t/ot.dur;if(ot.t+=At,ot.kind==="ring"){ot.carry+=At*420*i;let G=Math.min(ot.carry|0,60);for(ot.carry-=ot.carry|0;G-- >0;){let Ct=ot.a0+(n()<.5?-1:1)*Math.PI*Math.min(1,bt*1.35)*Math.sqrt(n()),Mt=ot.r+.1+n()*.9,wt=Math.cos(Ct),pt=Math.sin(Ct),Ft=1.6+n()*1.4;ct(ot.x+wt*Mt,.25,ot.z+pt*Mt,wt*.9-pt*Ft,3.2+n()*3.6,pt*.9+wt*Ft,n()<.7?su:Wo,1.5+n()*1.1,1.4)}}else if(ot.kind==="edges"){ot.carry+=At*380*i;let G=Math.min(ot.carry|0,60);for(ot.carry-=ot.carry|0;G-- >0;){let Ct=ot.e[n()<.5?0:1],Mt=9*Math.min(1,.12+bt*1.2)*Math.sqrt(n());ct(ot.x+Ct[0]*Mt+(n()-.5)*.5,.2,ot.z+Ct[1]*Mt+(n()-.5)*.5,Ct[0]*1.2+(n()-.5)*.7,3+n()*3.4,Ct[1]*1.2+(n()-.5)*.7,n()<.7?su:Wo,1.4+n()*1,1.4)}}else if(ot.kind==="tip"){ot.carry+=At*170*i;let G=Math.min(ot.carry|0,40);ot.carry-=ot.carry|0;let Ct=Math.cos(Z),Mt=Math.sin(Z);for(;G-- >0;){let wt=ot.side*(st/2-n()*1.6),pt=ot.side*(.6+n()*1.6);ct(O+Ct*wt,.4,U-Mt*wt,Ct*pt-Mt*nt*.35,2.8+n()*3.2,-Mt*pt-Ct*nt*.35,n()<.6?su:Wo,1.2+n()*.8,1.3)}}else{let G=4+62*bt;ot.carry+=At*950*Math.max(.36,i*i)*(.45+bt);let Ct=Math.min(ot.carry|0,200);for(ot.carry-=ot.carry|0;Ct-- >0;){let Mt=!1,wt=0,pt=0,Ft=0;for(let Pt=0;Pt<7&&!Mt;Pt++){wt=n()*6.283;let Lt=n()<.8?G*(.86+.14*n()):G*Math.sqrt(n());pt=ot.x+Math.cos(wt)*Lt,Ft=ot.z+Math.sin(wt)*Lt,Mt=Ot(pt,Ft)&&(!ot.poly||ew(ot.poly,pt,Ft))}Mt&&(ct(pt,.2,Ft,Math.cos(wt)*2.4+.8,3+n()*4.2,Math.sin(wt)*2.4+.4,n()<.35?su:Wo,1.6+n()*1.4,1.25),n()<.045&&_t(pt,.5,Ft,Math.cos(wt)*5,.8,Math.sin(wt)*5,1.1+n()*.8,2.2+n()*1.6,.3))}for(;ot.flocks<4&&bt>ot.flocks*.2;){let Mt=A?.matrixWorld.elements,wt=Mt&&Math.hypot(Mt[8],Mt[10])||1,pt=Mt?-Mt[8]/wt:0,Ft=Mt?-Mt[10]/wt:-1,Pt=(ot.flocks%2?1:-1)*(5+9*n()),Lt=22+9*ot.flocks,V=A?A.position.x:ot.x,L=A?A.position.z:ot.z;Ut(V+pt*Lt-Ft*Pt,L+Ft*Lt+pt*Pt,pt-Ft*Pt*.05,Ft+pt*Pt*.05,e?10:6),ot.flocks++}}}let Nt={pose(ot,At,bt,G,Ct,Mt){O=ot,U=At,Z=bt,nt=G,Y=Ct,st=Mt.def.width,d.uPose.value.set(ot,At,Math.cos(bt),Math.sin(bt)),d.uW.value=st/2,d.uSp.value=Math.max(.4,Mt.def.furrow.spacing);let wt=Mt.flatSegments(),pt=d.uSeg.value;wt.length?pt.set(wt[0].a,wt[0].b,wt.length>1?wt[1].a:9e3,wt.length>1?wt[1].b:9001):pt.set(9e3,9001,9e3,9001),F=Mt.working?(Kf.base+Kf.gain*Math.min(1.25,Math.abs(G)/Kf.v))*(.8+.4*Math.min(1,Ct))*(.62+2.6*Mt.def.furrow.depth):0;let Ft=g-X;if(Ft<.75){let Pt=1-Ft/.75;R+=y*st*85*i*Pt;let Lt=Math.min(R|0,130);R-=R|0;let V=Math.cos(bt),L=Math.sin(bt),j=.7+Math.min(.6,Ft*1.3);for(;Lt-- >0;){let K=(n()-.5)*st,rt=(n()-.4)*.8;lt(ot+V*K+L*rt,j*(.5+.5*n()),At-L*K+V*rt,-L*G*.4+(n()-.5)*.7,n()*.9,-V*G*.4+(n()-.5)*.7,2.3,.55+n()*.4),n()<.08&&_t(ot+V*K,j*.6,At-L*K,-L*G*.5,-.1,-V*G*.5,1+n()*.8,.8+n()*.6,.3)}}},emitSoil(ot,At,bt,G,Ct,Mt,wt=.6){let pt=-Math.sin(bt),Ft=-Math.cos(bt),Pt=Math.cos(bt),Lt=-Math.sin(bt),V=M===M&&g-b<.25,L=V?(ot-M)*pt+(At-_)*Ft:Ct*y,j=V?Math.atan2(Math.sin(bt-w),Math.cos(bt-w)):0;Math.abs(L)>8&&(L=0,j=0),M=ot,_=At,w=bt,b=g;let K=Mt?Mt.length:0,rt=Math.min(1.25,Math.abs(Ct)/9),ht=(.25+.75*rt)*(.8+.4*Math.min(1,Y));if(L<=0&&j===0)return;d.uRoll.value=(d.uRoll.value+L*1.5)%512;let ut=Math.max(-.9,Math.min(.9,j*G*.5/Math.max(.02,Math.abs(L))));q+=(ut-q)*Math.min(1,y*7);for(let H=0;H<(K||1);H++){let Q=K?Mt[H].a:-G/2,at=K?Mt[H].b:G/2,W=at-Q,it=(Q+at)/2,mt=Math.max(0,L+j*it)*W;v+=mt*9*i*ht,S+=mt*.62*i*ht*(.35+.65*wt),E+=mt*1.7*i*wt*ht;let St=Math.min(v|0,160*i+20);for(v=v>St+1?0:v-St;St-- >0;){let Dt=It(Q,W,L,j,G),Wt=n()*.5-.1,Tt=n()*L,ee=(.9+n()*n()*2.8)*ht,qt=(n()-.5)*1.6*ht,Ht=Ct*(.12+n()*.3);lt(ot+Pt*Dt-pt*(Wt+Tt),.06+n()*.12,At+Lt*Dt-Ft*(Wt+Tt),pt*Ht+Pt*qt,ee,Ft*Ht+Lt*qt)}St=Math.min(S|0,14),S=S>St+1?0:S-St;let Rt=(r.uWind.value.x*Pt+r.uWind.value.y*Lt)/2.8;for(;St-- >0;){let Dt=n()*(n()<Math.abs(Rt)?.4*n():1),Wt=Rt>0?at-Dt*W:Q+Dt*W,Tt=.6+n()*1+n()*L,ee=Ct*.12;_t(ot+Pt*Wt-pt*Tt,.15+n()*.2,At+Lt*Wt-Ft*Tt,pt*ee+(n()-.5)*.6,.35+n()*.5*ht,Ft*ee+(n()-.5)*.6,1.3+n()*1.5,.9+n()*1.1,(.05+n()*.06)*ht*(1-.5*Math.min(1,Math.abs(q))))}for(St=Math.min(E|0,60),E=E>St+1?0:E-St;St-- >0;){let Dt=It(Q,W,L,j,G),Wt=-.5+n()*.5,Tt=Ct*(.1+n()*.25);ct(ot+Pt*Dt-pt*Wt,.25+n()*.4,At+Lt*Dt-Ft*Wt,pt*Tt+(n()-.5)*1.6,.8+n()*2*ht,Ft*Tt+(n()-.5)*1.6,Wo,.5+n()*.6,.85)}}let J=Math.abs(q)-.22;if(J>0&&K){let H=q>0?1:-1,Q=H>0?Mt[K-1].b:Mt[0].a;P+=y*420*i*Math.min(1,J*1.8)*ht;let at=Math.min(P|0,40);for(P-=P|0;at-- >0;){let W=Q-H*n()*n()*2.6,it=H*(1.2+n()*2.8)*ht,mt=Ct*(.1+n()*.3),St=n()*.4;lt(ot+Pt*W-pt*St,.1,At+Lt*W-Ft*St,pt*mt+Pt*it,(2+n()*3)*ht,Ft*mt+Lt*it,2.1,.5+n()*.5),n()<.11&&_t(ot+Pt*Q-pt*.5,.2,At+Lt*Q-Ft*.5,pt*mt+Pt*it*.8,.5+n()*.5,Ft*mt+Lt*it*.8,1.2+n()*1.2,.9+n()*.8,.24+n()*.12)}}},skid(ot,At,bt,G,Ct){let Mt=Math.min(1,Math.abs(G.slide)/.6),wt=Math.abs(G.v);if(!G.loose||Mt<.15||wt<1.2||y<=0){x.lift();return}let pt=Math.cos(bt),Ft=Math.sin(bt),Pt=bt-G.slide,Lt=-Math.sin(Pt),V=-Math.cos(Pt),L=G.def.width*.5-.35,j=Mt*Math.min(1,wt/7);for(let K=0;K<2;K++){let rt=K?L:-L,ht=ot+pt*rt,ut=At-Ft*rt;Ct||x.lay(K,ht,ut,G.def.drive==="tracks"?.42:.32,g),p+=y*190*i*j;let J=Math.min(p|0,20);for(p-=p|0;J-- >0;){let H=wt*(.85+n()*.65),Q=(n()-.5)*3.2,at=n();c.add(ht+Lt*.7+(n()-.5)*.9,.12,ut+V*.7+(n()-.5)*.9,g-n()*y,Lt*H-V*Q,(1.8+n()*n()*3.4)*j,V*H+Lt*Q,.7+n()*.6,.09+.19*at*at,hx,n(),.45+n()*.75),n()<.05&&_t(ht+Lt*.8,.2,ut+V*.8,Lt*H*.5,.35,V*H*.5,.9+n()*.7,.9+n()*.7,.12*j)}}Ct&&x.lift()},emitExhaust(ot,At,bt,G=0,Ct=1){let Mt=Math.max(0,G-C);C+=(G-C)*Math.min(1,y*2.2);let wt=Math.min(1,G*.5*Ct+Mt+.95*Math.exp((B-g)*3.6));T+=y*(6+30*wt)*(e?1:.6);let pt=Math.min(T|0,4);for(T-=T|0;pt-- >0;)h.add(ot+(n()-.5)*.05,At,bt+(n()-.5)*.05,g-n()*y,(n()-.5)*.35,1.2+2.6*wt+n()*.5,(n()-.5)*.35,.5+.5*n()+.5*wt,.17+.13*wt,G2,n(),.035+.27*wt*wt)},burst(ot,At,bt,G){let Ct=G?.yaw??0,Mt=Math.cos(Ct),wt=-Math.sin(Ct),pt=-Math.sin(Ct),Ft=-Math.cos(Ct);if(ot==="drop"){B=g;let Pt=G&&G.width,Lt=Pt?G.width:5,V=Math.round((40+Lt*26)*i),L=Math.round((6+Lt*3.6)*i);for(let j=0;j<V;j++){let K=(n()-.5)*Lt,rt=n()<.62?-1:1,ht=rt*(.6+n()*2.2);lt(At+Mt*K,.1,bt+wt*K,pt*(ht+nt*.4)+Mt*(n()-.5)*1.4,2.2+n()*3.6,Ft*(ht+nt*.4)+wt*(n()-.5)*1.4,1.7,.6+n()*.5)}for(let j=0;j<L;j++){let K=(n()-.5)*Lt*1.04,rt=j&1?-1:1,ht=rt*(1.6+n()*2.2);_t(At+Mt*K+pt*rt*.4,.18,bt+wt*K+Ft*rt*.4,pt*(ht+nt*.3),.3+n()*.5,Ft*(ht+nt*.3),1+n()*1.1,1.1+n()*1,.42+n()*.22)}}else if(ot==="lift")X=g;else if(ot==="shake"){let Pt=G.b-G.a,Lt=Math.round(Pt*30*i),V=Math.round(Pt*4.5*i)+2;for(let L=0;L<Lt;L++){let j=G.a+n()*Pt,K=(n()-.5)*.9;lt(At+Mt*j+pt*K,.7+n()*.9,bt+wt*j+Ft*K,(n()-.5)*1.2,n()*1.1-.4,(n()-.5)*1.2,1.3,.55+n()*.4)}for(let L=0;L<V;L++){let j=G.a+n()*Pt,K=(n()-.5)*1.2;_t(At+Mt*j+pt*K,.5+n()*.6,bt+wt*j+Ft*K,(n()-.5)*1.6,-.25+n()*.3,(n()-.5)*1.6,.9+n()*.9,.9+n()*.8,.42+n()*.2)}}else if(ot==="perfect"){let Pt=G?.tipX??At,Lt=G?.tipZ??bt,V=G?.side??1;if(G?.radius){let j=kt("ring",At,bt,.9);j.r=G.radius,j.a0=Math.atan2(Lt-bt,Pt-At)}else G?.edges&&(kt("edges",At,bt,.8).e=G.edges);let L=kt("tip",At,bt,.55);L.side=V,Ut(Pt+pt*9+Mt*V*4,Lt+Ft*9+wt*V*4,pt+Mt*V*.8,Ft+wt*V*.8,e?9:6)}else ot==="complete"&&(kt("field",At,bt,1.7).poly=G?.polygon??null)},update(ot,At){A=At,ot=Math.min(ot,.5),g+=ot,ot>0&&(y=Math.min(ot,.1)),g>2e3&&Nt.reset(),!k&&N<20&&Et(),k&&(r.uSun.value.copy(k.position).sub(k.target.position).normalize(),r.uSunCol.value.copy(k.color).multiplyScalar(k.intensity)),I&&(r.uSky.value.copy(I.color).multiplyScalar(I.intensity),r.uGnd.value.copy(I.groundColor).multiplyScalar(I.intensity));for(let G of xt)G.t<G.dur&&zt(G,ot);D+=(F-D)*Math.min(1,ot*(F>D?9:14)),F||(q*=Math.exp(-ot*6));let bt=g-B;d.uAmp.value=D,d.uTurn.value=q,d.uHeave.value=bt<1.4?1*Math.min(1,bt/.07+.25)*Math.exp(-Math.max(0,bt-.07)*4.2):0,f.visible=D>.012||d.uHeave.value>.02,r.uTime.value=g,c.flush(g),h.flush(g),u.flush(g),x.mesh.visible=g<x.until},reset(){g=0,M=NaN,b=B=X=-9,D=F=q=0,v=S=E=T=R=P=C=0;for(let ot of xt)ot.t=ot.dur=0;c.clear(),h.clear(),u.clear(),x.clear(),p=0},stats(){return{solids:c.high,soft:h.high,birds:u.high,drawCalls:5}},dispose(){c.dispose(),h.dispose(),u.dispose(),m.dispose(),f.material.dispose(),f.removeFromParent(),a.dispose(),o.dispose(),l.dispose(),x.geo.dispose(),x.mesh.material.dispose(),x.mesh.removeFromParent()}};return Nt}var iw={width:.7,widthFar:.6,dash:1.7,duty:.6,alpha:.95,calm:0,open:.72,cueFrom:2.6,lift:3.2},Ri=iw,ru=lf,ua=420,nw=`
attribute vec2 aUv; attribute vec3 aP; uniform float uLift; varying vec2 vUv; varying vec3 vP; varying vec2 vW;
void main(){
  vUv = aUv; vP = aP; vW = position.xz;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mv;
  // same place on screen, a little nearer in depth: reads over 0.6 m of wheat, still hidden by the tractor and towers
  vec4 near = projectionMatrix * vec4(mv.xyz * (1.0 - uLift / max(length(mv.xyz), uLift * 2.0)), 1.0);
  clip.z = near.z / near.w * clip.w;
  gl_Position = clip;
}`,sw=`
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
}`,cr=(s,t,e,i,n)=>s+(t-s)*(1-Math.exp(-e/(t>s?i:n))),xn=(s,t,e)=>{let i=Math.min(1,Math.max(0,(e-s)/(t-s)));return i*i*(3-2*i)};function dx({scene:s,quality:t="high"}){let e=new Float32Array(ua*12),i=new Float32Array(ua*8),n=new Float32Array(ua*12),r=new Uint16Array(ua*6);for(let Y=0;Y<ua;Y++)r.set([Y*4,Y*4+1,Y*4+2,Y*4+2,Y*4+1,Y*4+3],Y*6);let a=new _e,o=new Ce(e,3),l=new Ce(i,2),c=new Ce(n,3);for(let Y of[o,l,c])Y.setUsage(Wi);a.setAttribute("position",o),a.setAttribute("aUv",l),a.setAttribute("aP",c),a.setIndex(new Ce(r,1));let h=new Ne({vertexShader:nw,fragmentShader:sw,transparent:!0,depthWrite:!1,side:ye,uniforms:{uAlpha:{value:0},uLift:{value:Ri.lift},uDash:{value:Ri.dash},uDuty:{value:Ri.duty}}}),u=new fe(a,h);u.frustumCulled=!1,u.renderOrder=12,u.visible=!1,u.name="guide";let d={x:0,y:18,z:0,on:!1};u.onBeforeRender=(Y,st,xt)=>{let Et=xt.matrixWorld.elements;d.x=Et[12],d.y=Et[13],d.z=Et[14],d.on=!0},s.add(u);let m=tg(t==="low"?48:64),f=ff(),x=ff(),p=og(),g=Vm(),y=0,M=72,_=new Float32Array(M),w=new Float32Array(M),b=new Float32Array(M),v=new Float32Array(M),S=new Float32Array(M),E=0,T=0,R=0,P=0,C=0,k=0,I=0,N=0,A=!1,D=!1,F={analog:!1,cap:1,hold:1/0,wait:0},q=(Y,st,xt,Et)=>(F.analog=Y,F.cap=st,F.hold=xt,F.wait=Et,F),B={x:0,z:0,tx:0,tz:1,on:!1},X={x:0,z:0,r:0,a0:0,on:!1},O=.06;function U(Y,st,xt){for(let Et=0;Et+1<Y&&E<ua;Et++){if(v[Et]<=.004&&v[Et+1]<=.004)continue;let lt=E*12,ct=E*8;for(let _t=0;_t<2;_t++){let yt=Et+_t,Ut=yt>0?yt-1:yt,kt=yt+1<Y?yt+1:yt,It=_[kt]-_[Ut],Ot=w[kt]-w[Ut],zt=Math.hypot(It,Ot)||1;It/=zt,Ot/=zt;let Nt=b[yt]*.5,ot=lt+_t*6,At=ct+_t*4;if(d.on){let bt=_[yt]-d.x,G=w[yt]-d.z,Ct=bt*bt+G*G,Mt=Ct+d.y*d.y,wt=Ct>1e-6?(-Ot*bt+It*G)**2/Ct:0;Nt/=Math.max(.34,Math.sqrt(wt*(d.y*d.y/Mt)+1-wt))}e[ot]=_[yt]-Ot*Nt,e[ot+1]=O,e[ot+2]=w[yt]+It*Nt,e[ot+3]=_[yt]+Ot*Nt,e[ot+4]=O,e[ot+5]=w[yt]-It*Nt,i[At]=-1,i[At+1]=S[yt],i[At+2]=1,i[At+3]=S[yt],n[ot]=st,n[ot+1]=v[yt],n[ot+2]=xt,n[ot+3]=st,n[ot+4]=v[yt],n[ot+5]=xt}E++}}function Z(Y,st,xt){let Et=Y.edge,lt=Y.landX-Et.nx*xt,ct=Y.landZ-Et.nz*xt;return st.inside(lt+Y.tx*5,ct+Y.tz*5)?st.stateAt(lt+Y.tx*4,ct+Y.tz*4)===1||st.stateAt(lt+Y.tx*11,ct+Y.tz*11)===1:!1}function nt({dt:Y,sim:st,visible:xt,raised:Et=!1}){let lt=st.sim||st,ct=lt.vehicle,_t=lt.implement,yt=lt.assist,Ut=yt.state,kt=lt._c,It=lt.field,Ot=Math.min(.1,Math.max(Y,1/240)),zt=Ut.key,Nt=Ut.turnIn,ot=Ut.kind==="orbit"&&Ut.strength>.5,At=xt&&yt.mode!=="off"&&_t.unfolded&&(Et||_t.targetLower===1)?xn(.6,2,ct.v):0;if(T=cr(T,At,Ot,.25,.18),T<.01&&At===0){u.visible=!1,R=0,P=0,C=0,k=0,I=0,B.on=!1;return}if(ct.loose){E=0,R=P=C=k=I=0,B.on=X.on=!1,A=D=!1,Gm(g,It,ct,_t),y=cr(y,g.good&&kt?.hand?1:0,Ot,.03,.09);let ut=Math.min(g.n,M),J=g.s[ut-1]||1;for(let H=0;H<2;H++){let Q=H?g.rx:g.lx,at=H?g.rz:g.lz,W=g.side===(H?"R":"L")?1:.35,it=0;for(let mt=0;mt<ut;mt++)it+=mt?Math.hypot(Q[mt]-Q[mt-1],at[mt]-at[mt-1]):0,_[mt]=Q[mt],w[mt]=at[mt],S[mt]=it,b[mt]=Ri.width*(1+.45*y*W),v[mt]=T*Ri.alpha*(.62+.38*y)*xn(.6,3,g.s[mt])*(1-xn(J*.6,J,g.s[mt]));U(ut,y,1-y*W)}a.setDrawRange(0,E*6),o.needsUpdate=l.needsUpdate=c.needsUpdate=!0,h.uniforms.uAlpha.value=T,u.visible=E>0;return}if(y=0,zt===0&&Nt===0&&Math.abs(ct.steer)<.05&&!ot)if((N&3)===0){let ut=_t.def.width*.5;A=pf(f,It,ct,_t,1)&&Z(f,It,ut),D=pf(x,It,ct,_t,-1,f.edge.valid?f.edge:null)&&Z(x,It,ut)}else f.early-=Ot,x.early-=Ot,f.dist=f.early*ct.v,x.dist=x.early*ct.v;else A=!1,D=!1;N++;let G=A!==D?A?f:x:null,Ct=ut=>ut.early<Ri.cueFrom&&ut.early>-.4,Mt=A&&Ct(f)||D&&Ct(x),wt=ut=>ut.early<=ru.cueLead&&ut.early>-.15;Nt===1?ia(m,ct,_t,yt._tiDir,q(!1,yt._tiLam,Math.max(0,ag(ct,_t,yt._tiDir,yt._tiLam,yt._tiYaw)),0)):Nt===2?ia(m,ct,_t,0,q(!1,1,0,0)):zt!==0&&!ot?ia(m,ct,_t,zt,q(!1,1,ru.react,0)):G&&Ct(G)?ia(m,ct,_t,G.dir,q(!1,1,G.hold,Math.max(0,G.early))):ia(m,ct,_t,kt?kt.steer:0,q(kt?kt.analog:!0,kt?kt.cap:1,1/0,0));let pt=Ut.tracking&&Math.abs(Ut.dev)<.35&&zt===0&&Math.abs(ct.steer)<.04||ot&&Math.abs(Ut.dev)<.6,Ft=zt!==0||Nt!==0||Math.abs(ct.steer)>.05,Pt=Mt||Ft&&!ot?Ri.alpha:pt?Ri.calm:Ri.open;R=cr(R,Pt,Ot,.18,.45);let Lt=0,V=A&&Ct(f)&&(!D||f.early<=x.early)?f:D&&Ct(x)?x:null;V?(B.x=V.landX,B.z=V.landZ,B.tx=V.tx,B.tz=V.tz,B.on=!0,wt(V)&&(Lt=1)):B.on&&(Nt!==0||zt!==0&&P>.3)?Lt=1:B.on&&P<.03&&(B.on=!1),P=cr(P,Lt,Ot,.05,.4),C=cr(C,B.on&&(V||P>.03)?1:0,Ot,.2,.3);let L=!ot&&lg(p,It,ct,_t)&&p.early<Ri.cueFrom&&p.early>-1&&p.off>-2.5&&p.off<4.5;L&&(X.x=p.x,X.z=p.z,X.r=p.r,X.a0=Math.atan2(_t.z-p.z,_t.x-p.x),X.on=!0),k=cr(k,L?1:0,Ot,.2,.35),I=cr(I,L&&Ut.ring===p.pole?1:0,Ot,.06,.35),k<.02&&(X.on=!1),E=0;let j=-Math.sin(_t.yaw),K=-Math.cos(_t.yaw),rt=m.n,ht=m.s[rt-1]||1;for(let ut=0;ut<2&&R>.01;ut++){let J=ut?m.rx:m.lx,H=ut?m.rz:m.lz,Q=0,at=0;for(let W=0;W<rt&&Q<M;W++){let it=m.s[W],mt=W?Math.hypot(J[W]-J[W-1],H[W]-H[W-1]):ru.step;at+=W?mt:0;let St=(J[W]-_t.x)*j+(H[W]-_t.z)*K<-.05;_[Q]=J[W],w[Q]=H[W],S[Q]=at,b[Q]=Ri.width+(Ri.widthFar-Ri.width)*(it/ht),v[Q]=St?0:R*xn(.6,2.2,it)*(1-xn(ht*.6,ht,it))*xn(.35,.8,mt/ru.step),Q++}U(Q,0,1)}for(let ut=0;ut<2;ut++){let J=ut?x:f;if(!(ut?D:A)||!Ct(J)||J.dist<.3)continue;let H=T*xn(Ri.cueFrom,Ri.cueFrom-.8,J.early),Q=Math.cos(ct.yaw),at=-Math.sin(ct.yaw),W=1.7;_[0]=J.markX-Q*W,w[0]=J.markZ-at*W,_[1]=J.markX+Q*W,w[1]=J.markZ+at*W,b[0]=b[1]=.6,v[0]=v[1]=H,S[0]=0,S[1]=2*W,U(2,wt(J)?1:0,0)}if(B.on&&C>.01){for(let H=0;H<7;H++){let Q=H/6,at=-1.5+Q*15;_[H]=B.x+B.tx*at,w[H]=B.z+B.tz*at,S[H]=at,b[H]=.9-.35*Q,v[H]=T*C*(.4+.6*P)*xn(0,.12,Q)*(1-xn(.45,1,Q))}U(7,P,0)}if(X.on&&k>.01){for(let H=0;H<21;H++){let Q=H/20,at=X.a0+(Q-.5)*2.5;_[H]=X.x+Math.cos(at)*X.r,w[H]=X.z+Math.sin(at)*X.r,S[H]=Q*2.5*X.r,b[H]=.6,v[H]=T*k*(.4+.6*I)*xn(0,.25,Q)*(1-xn(.75,1,Q))}U(21,I,0)}a.setDrawRange(0,E*6),o.needsUpdate=!0,l.needsUpdate=!0,c.needsUpdate=!0,h.uniforms.uAlpha.value=T,u.visible=E>0}return{update:nt,reset(){T=0,R=0,P=0,C=0,k=0,I=0,B.on=!1,X.on=!1,A=D=!1,u.visible=!1},dispose(){s.remove(u),a.dispose(),h.dispose()},get debug(){return{aim:g.good,aimGold:y,show:T,track:R,gold:P,landA:C,ringA:k,ringGold:I,quads:E,okR:A,okL:D,earlyR:f.early,earlyL:x.early}}}}var fx=`.fm{--cream:#f6ead0;--soil:#211610;--loam:#2d1f17;--ridge:#3a2a20;--gold:#e2ab50;--dim:#c9b594;--paint:#c81e5a;--paint-dark:#6d0f31;--paint-ink:#f6ead0;
  --slab:Rockwell,"Rockwell Nova","Roboto Slab","Bookman Old Style","Sitka Heading",Georgia,serif;
  --plate:Bahnschrift,"DIN Alternate","Avenir Next Condensed","Roboto Condensed","Arial Narrow",Arial,sans-serif;
  --edge:max(18px,env(safe-area-inset-left));--spring:cubic-bezier(.3,1.5,.5,1);--out:cubic-bezier(.2,.8,.2,1);
  position:absolute;inset:0;overflow:hidden;color:var(--cream);font:400 15px/1.4 var(--plate);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;pointer-events:none;-webkit-tap-highlight-color:transparent}
.fm *{box-sizing:border-box;margin:0}
.fm button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
.fm [hidden]{display:none!important}
.fm :focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.fm :focus:not(:focus-visible){outline:none}
.screen{position:absolute;inset:0;visibility:hidden;opacity:0;transition:opacity .16s linear,visibility 0s .16s}
.screen.show{visibility:visible;opacity:1;transition:opacity .16s linear}
.screen.show .shelf,.screen.show button{pointer-events:auto}

/* the shelf: an implement bar with worked soil below it. Tine pitch and furrow pitch are the same 24px */
.shelf{position:absolute;left:0;right:0;bottom:0;max-height:92%;display:flex;flex-direction:column}
.bar{position:relative;z-index:1;height:17px;flex:none;margin-bottom:-8px}
.bar i{position:absolute;top:0;height:17px;background:linear-gradient(var(--paint) 0 4px,var(--paint-dark) 4px 6px,var(--paint) 6px 9px,transparent 9px),repeating-linear-gradient(90deg,transparent 0 11px,var(--paint-dark) 11px 13px,transparent 13px 24px)}
.bar .mid{left:27%;right:27%}.bar .l{left:0;width:27%;transform-origin:100% 5px}.bar .r{right:0;width:27%;transform-origin:0 5px}
.soil{background:repeating-linear-gradient(90deg,var(--soil) 0 9px,var(--loam) 9px 15px,var(--soil) 15px 24px);padding:26px max(36px,env(safe-area-inset-right)) max(24px,env(safe-area-inset-bottom)) max(36px,env(safe-area-inset-left));display:grid;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:var(--paint) transparent}
.show .soil{animation:till .42s var(--out) backwards}
.show .bar .r{animation:wingr .62s var(--spring) backwards}.show .bar .l{animation:wingl .62s .12s var(--spring) backwards}
.title.show .soil{animation-delay:.42s}
@keyframes till{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
@keyframes wingr{from{transform:rotate(-158deg)}}@keyframes wingl{from{transform:rotate(158deg)}}

.fm h1,.fm h2,.fm strong{font-family:var(--slab);font-weight:700;line-height:1.1;letter-spacing:-.005em}
.kind{color:var(--dim);font:400 14px/1.2 var(--plate)!important}
.btn{min-height:46px;padding:0 20px!important;border-radius:3px;border:1.5px solid rgba(246,234,208,.45)!important;font:600 17px/1 var(--plate)!important;background:var(--soil)!important;text-align:center;transition:background .12s,transform .08s}.finish .btn.go{font-size:19px!important;padding:0 10px!important}
.btn:hover{border-color:var(--cream)!important;background:var(--ridge)!important}.btn:active{transform:translateY(2px)}
.btn.go{background:var(--gold)!important;color:var(--soil)!important;border-color:var(--gold)!important;box-shadow:inset 0 0 0 3px var(--gold),inset 0 0 0 4.5px rgba(33,22,16,.55);font:700 21px/1 var(--slab)!important;min-height:58px}
.btn.go:hover{background:#f0bd66!important}.btn.go:focus-visible{outline-color:var(--cream)}
.btn.armed{background:var(--cream)!important;color:var(--soil)!important}
.btn.quiet{border-color:transparent!important;color:var(--dim)}.btn.small{min-height:40px}
.icon{position:absolute;top:max(16px,env(safe-area-inset-top));right:var(--edge);width:46px;height:46px;display:grid;place-items:center;border-radius:3px;background:var(--soil)!important;box-shadow:inset 0 0 0 3px var(--soil),inset 0 0 0 4px rgba(246,234,208,.35)}
.icon svg{width:22px}.icon:hover{background:var(--ridge)!important}

/* title */
.mark{position:absolute;left:34px;top:26px;width:min(430px,46vw)}.mark svg{display:block;width:100%}
.show .mark{animation:lay 1s .1s cubic-bezier(.45,.1,.3,1) backwards}
@keyframes lay{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
.garage .soil{grid-template-columns:3fr 4fr 5fr minmax(190px,2.6fr);gap:0 34px;align-items:start}
.group{min-width:0}.group-head{display:flex;flex-direction:column;gap:2px;margin-bottom:10px}.group-head h2{font-size:22px;white-space:nowrap}
.tiles{display:flex;gap:6px}
.tile{flex:1;min-width:0;max-width:92px;height:66px;border-radius:3px;background:rgba(20,13,9,.55)!important;box-shadow:inset 0 0 0 1px rgba(246,234,208,.16);display:grid!important;place-items:center;transition:background .12s}
.tile svg{width:100%;height:100%;display:block}.tile:hover{background:var(--ridge)!important}
.tile[aria-checked=true]{background:#4b3728!important;box-shadow:inset 0 0 0 2px var(--cream)}
.more{margin-top:12px;min-height:112px}.blurb{color:var(--cream);max-width:36ch;min-height:2.8em;text-wrap:pretty}
.short{display:none;color:var(--gold)}.more dl{margin-top:8px;display:grid;gap:5px;max-width:330px}
.spec{display:grid;grid-template-columns:52px 1fr;align-items:center;gap:10px;line-height:1.15}.fm dt{color:var(--dim)}.fm dd{margin:0}
.spec dd{display:grid;grid-template-columns:1fr 74px;gap:10px;align-items:center}.spec b{font-weight:400;white-space:nowrap}
.meter{position:relative;height:5px;background:rgba(246,234,208,.17)}.meter:before{content:"";position:absolute;inset:0;background:var(--cream);width:calc(var(--f)*100%)}
.meter i{position:absolute;top:-4px;bottom:-4px;width:3px;left:calc(var(--m)*100% - 1px);background:var(--paint);outline:1px solid var(--soil)}
.facts div{display:grid;grid-template-columns:96px 1fr;line-height:1.2}
.launch{align-self:stretch;display:flex;flex-direction:column;gap:12px;padding-top:47px}.launch .btn{min-height:66px;font-size:26px!important}.warn{color:var(--gold);min-height:4.2em;text-wrap:pretty}

/* hud */
.hud{--shadow:0 0 3px rgba(33,22,16,.9),0 1px 2px rgba(33,22,16,.9)}
.plan{position:absolute;left:var(--edge);top:max(16px,env(safe-area-inset-top));display:flex;flex-direction:column;align-items:flex-start}
.progress{display:flex;align-items:baseline;background:var(--soil);border-radius:3px;padding:5px 12px 6px;box-shadow:inset 0 0 0 3px var(--soil),inset 0 0 0 4px rgba(246,234,208,.28);margin-bottom:12px}
.pct{font:600 34px/1 var(--plate);min-width:1.12em;text-align:right}.unit{font-size:19px;margin-left:2px}.tilled{margin-left:7px;color:var(--dim)}
.map{position:relative;margin-left:3px}.map canvas{position:absolute;display:block}
.left-note{margin-top:10px;font-weight:600;color:#ffd166;text-shadow:var(--shadow);min-height:1.4em}
.streak{display:flex;gap:9px;align-items:center;padding:4px 10px;background:var(--soil);border-radius:3px;opacity:0;transform:translateX(-10px);transition:opacity .2s,transform .25s var(--out)}
.streak.on{opacity:1;transform:none}.streak b{color:var(--gold);font-size:18px;line-height:1}
.centre{position:absolute;top:max(16px,env(safe-area-inset-top));left:50%;width:min(480px,46vw);transform:translateX(-50%);display:flex;flex-direction:column;align-items:center}
.gauge{--x:0px;position:relative;width:220px;height:52px;opacity:0;transform:translateY(-8px);transition:opacity .2s,transform .25s var(--out)}
.gauge.on{opacity:1;transform:none}.gauge>svg{display:block;width:220px}
.needle{position:absolute;left:107px;top:1px;width:6px;height:28px;background:var(--paint);border:1.5px solid var(--soil);border-radius:1px;transform:translateX(var(--x));transition:transform .09s linear}
.gauge-read{text-align:center;margin-top:-1px;font-size:18px;font-weight:600;text-shadow:var(--shadow);line-height:22px}.gauge.perfect .gauge-read{color:#ffdf94}
.tick{position:absolute;left:228px;top:2px;width:26px;opacity:0;color:var(--cream)}.tick svg{display:block}.tick.best{color:#ffd166}.tick.pop{animation:tick .8s var(--out)}
@keyframes tick{0%{opacity:0;transform:scale(.4)}18%{opacity:1;transform:scale(1.15)}32%,70%{opacity:1;transform:none}100%{opacity:0}}
.slot{position:relative;height:56px;width:100%;margin-top:8px}
.say,.prompt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.say{opacity:0;transition:opacity .25s}.talking .say{opacity:1}
.decal{display:flex;align-items:center;gap:12px;animation:slap .34s var(--spring)}.glyph{width:46px;flex:none}.glyph svg{display:block}
.decal .pass{stroke-dasharray:1;animation:pass .5s calc(var(--i)*70ms) var(--out) backwards}
.words{display:flex;flex-direction:column}.decal strong{font-size:27px;line-height:1.05;white-space:nowrap}.decal strong,.sub{-webkit-text-stroke:5px var(--soil);paint-order:stroke fill}.decal strong{position:relative;z-index:1}.sub{margin-top:5px;font-size:16px;line-height:1.2;font-weight:600;color:#ffdf94;white-space:nowrap}
.decal.perfect strong{color:#ffdf94}
.decal.small{gap:8px}.small .glyph{width:26px}.decal.small strong{font:600 18px/1.2 var(--plate)}
@keyframes slap{from{transform:scale(1.18);opacity:0}}@keyframes pass{from{stroke-dashoffset:1}}
.prompt{gap:8px;opacity:0;transition:opacity .2s;width:max-content;max-width:100%;margin:auto;height:42px;padding:0 16px;background:var(--cream);color:var(--soil);border-radius:3px;box-shadow:inset 0 0 0 3px var(--cream),inset 0 0 0 4px rgba(33,22,16,.4);font-size:18px;white-space:pre}
.prompt.on{opacity:1}
.fm kbd{display:inline-block;min-width:27px;padding:0 7px;border-radius:3px;font:600 15px/25px var(--plate);text-align:center;background:var(--soil);color:var(--cream)}
.dash{position:absolute;right:var(--edge);bottom:max(18px,env(safe-area-inset-bottom));width:212px;padding:10px 12px;background:var(--soil);border-radius:3px;box-shadow:inset 0 0 0 3px var(--soil),inset 0 0 0 4px rgba(246,234,208,.28)}
.dash-rig{position:relative}.rig svg{display:block;width:100%;overflow:visible}.rig-soil{transition:opacity .2s}.rig-state{display:block;text-align:center;color:var(--dim);line-height:1.2;margin-top:4px}.rig-state.live{color:var(--cream)}
.dash-row{display:flex;justify-content:space-between;align-items:baseline}.speed{display:flex;align-items:baseline;gap:5px}.num{font:600 38px/1.05 var(--plate);min-width:1.15em;text-align:right}.speed small{font-size:15px;color:var(--dim)}
.lapse{background:var(--gold);color:var(--soil);font-weight:700;font-size:19px;line-height:26px;padding:0 8px;border-radius:2px;opacity:0;transition:opacity .15s}.lapse.on{opacity:1}
.lamps{justify-content:flex-start;gap:14px;font-size:14px}.lamp{color:#9c8869}.lamp:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;background:#5a4636}.lamp.on{color:var(--cream)}.lamp.on:before{background:var(--gold)}

.plan,.dash,.hud>.icon,.touch{transition:opacity .5s}.aside .plan,.aside .dash,.aside .gauge,.aside>.icon,.aside .touch{opacity:0}.aside .streak{opacity:0}
.finder{position:absolute;left:0;top:0;opacity:0;transition:opacity .2s;pointer-events:none}.finder.on{opacity:1}.aside .finder{opacity:0}
.finder i{position:absolute;left:-17px;top:-17px;width:34px;height:34px}.finder svg{display:block}.finder b{position:absolute;top:-46px;left:-40px;width:80px;text-align:center;font:600 18px/1 var(--plate);color:#ffdf94;-webkit-text-stroke:5px var(--soil);paint-order:stroke fill}

/* pause, complete */
.pause:before,.complete:before{content:"";position:absolute;inset:0;background:rgba(33,22,16,.22)}
.three .soil{grid-template-columns:minmax(200px,250px) minmax(230px,310px) minmax(300px,560px);gap:0 56px;justify-content:center;padding-top:32px}
.col{display:flex;flex-direction:column;gap:10px;min-width:0}.fm .col h1{font-size:34px;margin-bottom:6px}
.setting{display:flex;flex-direction:column;gap:6px;margin-bottom:6px}.setting-name{color:var(--dim)}
.seg{display:flex;border-radius:3px;box-shadow:inset 0 0 0 1.5px rgba(246,234,208,.4)}.seg button{flex:1;min-height:42px;border-radius:3px;font-size:16px}.seg button:hover{background:var(--ridge)}.seg button[aria-checked=true]{background:var(--cream);color:var(--soil);font-weight:600}
.note{color:var(--gold);min-height:1.4em}
.keys{display:grid;grid-template-columns:1fr 1fr;gap:9px 26px;margin-top:4px}.keys div{display:grid;grid-template-columns:72px 1fr;align-items:center;gap:10px;line-height:1.2}.keys dt{display:flex;gap:4px;color:var(--cream)}.keys kbd{background:#4b3728}
.finish .soil{grid-template-columns:auto minmax(200px,250px) minmax(230px,300px) minmax(200px,250px);gap:0 48px;justify-content:center;align-items:center;padding-top:36px}
.plot{padding:4px 0}.award{align-items:center;text-align:center;gap:6px}.rosette svg{display:block;width:132px}.ros{font:700 24px var(--slab)}.fm .award h1{font-size:30px;margin-bottom:4px}
.stats{display:grid;gap:0}.stats div{display:flex;justify-content:space-between;align-items:baseline;padding:7px 0;border-bottom:1px solid rgba(246,234,208,.18)}.stats dd{font-size:21px;font-weight:600;line-height:1.1;white-space:pre}

/* replay */
.reel{position:absolute;left:var(--edge);top:max(18px,env(safe-area-inset-top));font-size:18px;background:var(--soil);padding:8px 14px 10px;border-radius:3px;width:180px}.reel b{color:var(--gold);float:right}.reel-bar{height:4px;margin-top:6px;background:rgba(246,234,208,.2)}.reel-bar i{display:block;height:100%;background:var(--paint);transform-origin:0 0;transform:scaleX(0)}
.replay .btn{position:absolute;right:var(--edge);top:max(18px,env(safe-area-inset-top))}

/* touch */
.touching .dash{top:calc(max(16px,env(safe-area-inset-top)) + 56px);bottom:auto}
.keys dt{white-space:nowrap}.touching .keys div{grid-template-columns:78px 1fr}
.touch{display:none}.touching .touch{display:block}
.t-zone{position:absolute;left:0;bottom:0;width:54%;height:36%;touch-action:none;pointer-events:none}.hud.show .t-zone,.hud.show .t-lever{pointer-events:auto}
.t-wheel{position:absolute;left:calc(var(--edge) - 2px);bottom:max(26px,env(safe-area-inset-bottom));width:132px;height:132px;opacity:.85}.t-wheel.on{opacity:1}
.t-wheel svg{display:block;overflow:visible}.halo{stroke:rgba(33,22,16,.6);stroke-width:9}.ink{stroke:var(--cream);stroke-width:4}
.t-right{position:absolute;right:max(12px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));display:flex;align-items:flex-end;gap:10px}.t-acts,.t-pedals{display:flex;flex-direction:column;gap:10px}
.t-btn{width:62px;height:62px;border-radius:50%!important;background:rgba(33,22,16,.6)!important;box-shadow:inset 0 0 0 2.5px var(--cream);font:600 14px/1.05 var(--plate)!important;touch-action:none!important;display:grid!important;place-items:center;text-align:center}
.t-btn.on,.t-btn:active{background:var(--gold)!important;color:var(--soil)!important}.t-btn.ready{box-shadow:inset 0 0 0 2.5px var(--cream),0 0 0 4px var(--gold)}
.t-brake{border-radius:6px!important;height:54px}
.t-fold{position:absolute;left:var(--edge);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 146px);width:auto;height:44px;padding:0 16px!important;border-radius:4px!important;font-size:16px!important}
.t-lever{position:relative;width:62px;height:178px;border-radius:6px;background:rgba(33,22,16,.6);box-shadow:inset 0 0 0 2.5px var(--cream);touch-action:none;--v:0}
.t-lever b{position:absolute;left:29px;width:4px;bottom:24px;top:24px;background:linear-gradient(var(--gold),var(--gold)) bottom/100% calc(var(--v)*100%) no-repeat rgba(246,234,208,.3)}
.t-lever i{position:absolute;left:7px;right:7px;height:26px;bottom:calc(11px + var(--v)*130px);background:var(--gold);border:2px solid var(--soil);border-radius:4px}
.t-lever span{position:absolute;left:0;right:0;top:-21px;text-align:center;font-size:14px;text-shadow:var(--shadow)}

/* simple driving: a steering bar that jumps to the thumb, and a speed bar that stays in the corner */
.s-zone{position:absolute;inset:0;touch-action:none;pointer-events:none}.hud.show .s-zone{pointer-events:auto}
.hud>.icon{z-index:2}
.s-track{position:absolute;width:0;height:0;opacity:0;transition:opacity .18s;pointer-events:none}.s-track.on{opacity:1;transition-duration:.06s}
.s-track b{position:absolute;left:calc(var(--l) - 13px);width:calc(var(--w) + 26px);top:-71px;height:26px;border-radius:13px;background:rgba(33,22,16,.55);box-shadow:inset 0 0 0 2px var(--line)}
.s-track b:after{content:"";position:absolute;left:calc(12px - var(--l));top:7px;width:2px;height:12px;background:var(--cream)}
.s-track i{position:absolute;left:-10px;top:-68px;width:20px;height:20px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 2px var(--soil)}
.simple{--line:rgba(246,234,208,.58);--sw:126px;--sh:186px;--sb:max(24px,calc(env(safe-area-inset-bottom) + 8px));--chev:7px}
.s-speed{position:absolute;left:0;bottom:0;width:calc(var(--sw) + env(safe-area-inset-left));padding:10px 0 var(--sb) calc(var(--edge) + 6px);touch-action:none;pointer-events:none;color:var(--cream)}.hud.show .s-speed{pointer-events:auto}
.s-gate{position:relative;width:58px;border-radius:29px;padding:var(--chev) 0;display:flex;flex-direction:column;align-items:center;background:rgba(33,22,16,.6);box-shadow:inset 0 0 0 2px var(--line)}
.s-gate>span,.s-rest>span{width:12px;height:12px;margin:0;opacity:.75}.s-rest>span{margin:7px}.s-gate>span:first-child{margin-bottom:12px}.s-gate>span:last-child{margin-top:12px}.s-gate svg,.s-rest svg{display:block;width:12px}
.s-rail{position:relative;width:4px;height:var(--sh);border-radius:2px;background:rgba(246,234,208,.3);--k:.7;--x:0px;--lo:.28;--n:0}
.s-rail em{position:absolute;inset:0;background:var(--gold);transform-origin:50% 100%;transform:translateY(calc(var(--lo)*-100%)) scaleY(var(--n))}
.s-rail s{position:absolute;width:20px;height:5px;margin-bottom:-2.5px;border-radius:3px;background:rgba(246,234,208,.42)}.s-rail .r{left:2px}.s-rail .l{right:2px}.s-rail .home{background:var(--gold)}
.s-rail u{position:absolute;left:-15px;width:34px;height:2px;bottom:calc(28% - 1px);background:rgba(246,234,208,.42)}
.s-rail i{position:absolute;left:-8px;bottom:-10px;width:20px;height:20px;transform:translateY(calc(var(--k)*var(--sh)*-1))}.s-rail i b{display:block;height:100%;border-radius:50%;background:var(--gold);box-shadow:0 0 0 2px var(--soil);transform:translateX(var(--x));transition:transform .12s var(--out)}.s-rail.slotted i{transition:transform .12s var(--out)}
.on .s-gate{background:rgba(33,22,16,.8)}.on .s-gate{box-shadow:inset 0 0 0 2px var(--line),0 0 0 3px rgba(226,172,76,.7)}.ready .s-gate{box-shadow:inset 0 0 0 2px var(--line),0 0 0 4px var(--gold)}
.s-drift{position:absolute;left:0;bottom:calc(var(--sb) + var(--sh) + 2*var(--chev) + 48px + 8px);width:calc(var(--sw) + env(safe-area-inset-left));height:100px;touch-action:none;pointer-events:none;color:var(--cream)}.hud.show .s-drift{pointer-events:auto}
.s-hand{position:absolute;left:calc(var(--edge) - 1px);bottom:8px;width:72px;height:72px;border-radius:50%;display:grid;place-content:center;justify-items:center;gap:2px;background:rgba(33,22,16,.6);box-shadow:inset 0 0 0 2px var(--line);font:600 14px/1 var(--plate);transition:transform .1s var(--out)}.s-hand svg{width:32px;display:block}
.s-drift.coach .s-hand{animation:coach .9s ease-in-out infinite alternate}@keyframes coach{from{box-shadow:inset 0 0 0 2px var(--line),0 0 0 0 rgba(226,172,76,0)}to{box-shadow:inset 0 0 0 2px var(--gold),0 0 0 5px rgba(226,172,76,.75)}}
.s-drift.on .s-hand{background:var(--gold);color:var(--soil);transform:scale(.95)}.s-drift.on.going .s-hand{box-shadow:inset 0 0 0 2px var(--soil),0 0 0 3px rgba(226,172,76,.6)}
.s-rest{position:absolute;left:calc(var(--sw) + env(safe-area-inset-left) + 6px);bottom:var(--sb);width:162px;height:30px;border-radius:15px;display:flex;justify-content:space-between;align-items:center;background:rgba(33,22,16,.6);box-shadow:inset 0 0 0 2px var(--line);color:var(--cream);pointer-events:none;transition:opacity .2s}.s-rest.off{opacity:0;transition-duration:.06s}
.s-rest i{width:20px;height:20px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 2px var(--soil)}
.easy .dash-rig,.easy .lamps{display:none}.easy .dash{width:auto!important;padding:5px 12px 6px!important;min-width:0}.easy .dash-row{gap:8px;flex-direction:row-reverse}.easy .dash .num{font-size:24px}.easy .lapse{font-size:16px;line-height:22px;padding:0 6px}.easy .lapse:not(.on){display:none}

/* phones and other narrow windows */
@media (max-width:1080px) and (min-width:700px){.garage .soil{grid-template-columns:1fr 1fr;gap:16px 28px}.launch{padding-top:0}.more{min-height:0}.keys{grid-template-columns:1fr}.three .soil,.finish .soil{gap:20px 30px}.three .soil{grid-template-columns:200px minmax(210px,250px) minmax(230px,1fr)}.finish .soil{grid-template-columns:auto 1fr 1fr}.finish .acts{grid-column:1/-1;flex-direction:row;flex-wrap:wrap}}
@media (max-width:699px){
  .fm{--edge:max(12px,env(safe-area-inset-left))}
  .soil{padding:24px 16px max(16px,env(safe-area-inset-bottom))}
  .mark{left:12px;top:14px;width:min(276px,70vw)}
  .garage .soil{grid-template-columns:1fr;gap:10px}.group{display:contents}
  .group-head{flex-direction:row;align-items:baseline;gap:9px;margin:0 0 -4px}.group-head .kind{min-width:66px}.group-head h2{font-size:18px}
  .tile{height:50px;max-width:none}.group .more{display:none}.group.open .more{display:block;order:5;margin:0;min-height:112px}.more dl{max-width:none;margin-top:6px}.blurb{max-width:none;min-height:1.4em}
  .launch{order:6;padding:0;gap:6px;flex-direction:column-reverse}.launch .btn{min-height:56px}.warn{display:none}.weak .blurb{display:none}.weak .short{display:block}
  .pct{font-size:28px}.progress{padding:4px 9px 5px;margin-bottom:9px}.tilled{display:none}.streak{position:absolute;left:104px;top:5px;white-space:nowrap}.left-note{min-height:0}
  .dash{top:calc(max(16px,env(safe-area-inset-top)) + 54px);bottom:auto;width:150px;padding:8px 9px}.num{font-size:28px}.lapse{font-size:16px;line-height:22px;padding:0 6px}.lamps{font-size:13px;gap:8px}.lamp:before{margin-right:4px}.lamp:not(.on):last-child{display:none}
  .centre{top:max(232px,calc(env(safe-area-inset-top) + 216px));width:100%}.slot{margin-top:4px}
  .easy .centre{top:calc(max(16px,env(safe-area-inset-top)) + 104px)}.easy .slot{margin-top:22px}
  .three .soil{grid-template-columns:1fr;gap:18px}.three .acts{display:grid;grid-template-columns:1fr 1fr}.three .acts h1,.three .acts .go{grid-column:1/-1}.fm .col h1{font-size:28px;margin:0}.setting{display:grid;grid-template-columns:112px 1fr;align-items:center;margin:0}.note{min-height:0}
  .keys{grid-template-columns:1fr;gap:7px}
  .finish .soil{grid-template-columns:auto 1fr;gap:16px 20px}.award{align-items:flex-start;text-align:left;flex-direction:row;align-items:center;gap:12px}.rosette svg{width:78px}.fm .award h1{font-size:23px}.stats,.finish .acts{grid-column:1/-1}.stats{grid-template-columns:1fr 1fr;gap:0 22px}.stats dd{font-size:18px}.extra{display:none}.stats dt{white-space:nowrap}.finish .acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}.finish .acts .go{grid-column:1/-1}.finish .acts .quiet{grid-column:1/-1;min-height:36px}
}
@media (max-height:520px) and (min-width:700px){
  .soil{padding:20px 24px 12px}.garage .soil{grid-template-columns:3fr 4fr 5fr 150px;gap:0 18px}.more{display:none}.launch{padding-top:0;gap:5px}.launch .btn{min-height:56px}.group-head h2{font-size:17px}.group-head{margin-bottom:6px}.tile{height:50px}.warn{font-size:13px;line-height:1.2;min-height:3.6em}.mark{width:260px;top:12px}
  .streak{position:absolute;left:126px;top:8px;white-space:nowrap}.left-note{margin-top:0;position:absolute;left:130px;top:44px;white-space:nowrap}.plan .map{margin-top:-2px}
  .touching .dash,.dash{top:max(12px,env(safe-area-inset-top));right:calc(var(--edge) + 56px);bottom:auto;width:150px;padding:7px 9px}.num{font-size:26px}.lapse{font-size:16px;line-height:21px;padding:0 6px}.lamps,.rig-state{display:none}
  .centre{width:260px}.t-lever{height:120px}.t-lever i{bottom:calc(11px + var(--v)*72px)}.t-right{gap:8px}.t-acts{flex-direction:row}.t-zone{height:60%;width:50%}.t-wheel,.t-fold{bottom:max(14px,env(safe-area-inset-bottom))}.t-wheel{width:116px;height:116px}.t-fold{left:calc(var(--edge) + 128px)}
  .simple{--sh:116px;--sb:max(12px,env(safe-area-inset-bottom));--chev:4px}.s-speed{padding-top:16px}.s-drift{left:calc(var(--edge) + 72px);width:96px;height:96px;bottom:calc(var(--sb) + 76px)}.s-hand{left:8px;bottom:12px;width:66px;height:66px}.s-gate>span:first-child{margin-bottom:9px}.s-gate>span:last-child{margin-top:9px}
  .three .soil{grid-template-columns:190px 250px 1fr;gap:0 26px;padding-top:24px}.fm .col h1{font-size:24px;margin:0}.col{gap:7px}.btn{min-height:42px}.btn.go{min-height:48px}.setting{gap:3px;margin:0}.seg button{min-height:38px}.keys{gap:6px}
  .finish .soil{grid-template-columns:auto 170px 1fr 190px;gap:0 22px;padding-top:24px}.finish .acts{grid-column:auto;flex-direction:column;flex-wrap:nowrap}.rosette svg{width:88px}.fm .award h1{font-size:22px}.stats div{padding:5px 0}.stats dd{font-size:18px}.finish .btn.go{font-size:16px!important}
}
@media (prefers-reduced-motion:reduce){.fm *,.fm *:before{animation:none!important;transition-duration:.01ms!important}.tick.pop{opacity:1}}
`;function dt(s,t,...e){let i=document.createElement(s);for(let n in t){let r=t[n];r==null||r===!1||(n==="class"?i.className=r:n==="html"?i.innerHTML=r:n.startsWith("on")?i.addEventListener(n.slice(2),r):i.setAttribute(n,r===!0?"":r))}for(let n of e.flat())n!=null&&n!==!1&&i.append(n);return i}function Oe(s,t){s._t!==t&&(s._t=t,s.textContent=t)}function e0(s,t,e){let i=s._a??={};i[t]!==e&&(i[t]=e,e==null?s.removeAttribute(t):s.setAttribute(t,e))}function Fe(s,t,e){let i=s._c??={};e=!!e,i[t]!==e&&(i[t]=e,s.classList.toggle(t,e))}function hr(s,t,e){let i=s._v??={};i[t]!==e&&(i[t]=e,s.style.setProperty(t,e))}var Qf=s=>s<=.04045?s/12.92:((s+.055)/1.055)**2.4,t0=s=>{let t=parseInt(s.slice(1),16);return .2126*Qf((t>>16)/255)+.7152*Qf((t>>8&255)/255)+.0722*Qf((t&255)/255)};function au(s){let t=t0(s);return(t0("#f6ead0")+.05)/(t+.05)>(t+.05)/(t0("#211610")+.05)?"#f6ead0":"#211610"}var da={get(s,t){try{return JSON.parse(localStorage.getItem("fauramin.ui."+s))??t}catch{return t}},set(s,t){try{localStorage.setItem("fauramin.ui."+s,JSON.stringify(t))}catch{}}},Fi=(s,t,e)=>s<t?t:s>e?e:s;function qo(s,t,...e){let i=dt("div",{class:"bar","aria-hidden":"true"},dt("i",{class:"wing l"}),dt("i",{class:"mid"}),dt("i",{class:"wing r"}));return dt("section",{class:`shelf ${s}`,"aria-label":t},i,dt("div",{class:"soil","data-scroll":!0},...e))}function i0(s,t,e,i="btn"){let n=0,r=dt("button",{type:"button",class:i},s),a=()=>{clearTimeout(n),n=0,r.textContent=s,r.classList.remove("armed")};return r.addEventListener("click",()=>{n?(a(),e()):(r.textContent=t,r.classList.add("armed"),n=setTimeout(a,3500))}),r.addEventListener("blur",()=>n&&a()),r.disarm=a,r}function $o(s,t,e){let i=dt("div",{class:"seg",role:"radiogroup","aria-label":s}),n=t.map(([a,o])=>{let l=dt("button",{type:"button",role:"radio","data-v":a,onclick:()=>{r(a),e(a)}},o);return i.append(l),l});function r(a){for(let o of n){let l=o.dataset.v===String(a);o.setAttribute("aria-checked",l),o.tabIndex=l?0:-1}}return n0(i),{el:dt("div",{class:"setting"},dt("span",{class:"setting-name"},s),i),set:r}}function n0(s){s.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.code];if(!e)return;let i=[...s.querySelectorAll("[role=radio]")],n=i.indexOf(document.activeElement);if(n<0)return;let r=i[(n+e+i.length)%i.length];r.focus(),r.click(),t.preventDefault(),t.stopPropagation()})}var ur='xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"',Zt=s=>Math.round(s*100)/100,aw=[[24,"M8 72V20A14 14 0 0 1 22 6H27","M-6 34H25"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[42,"M0 30V51A21 21 0 0 0 42 51","M42 30V72"],[23,"M0 51A21 21 0 0 1 21 30H25","M0 30V72"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[68,"M34 47A17 17 0 0 1 68 47V72","M0 47A17 17 0 0 1 34 47V72","M0 30V72"],[0,"M0 30V72"],[42,"M0 51A21 21 0 0 1 42 51V72","M0 30V72"]];function mx(){let s=16,t="",e="";aw.forEach(([n,...r],a)=>{let o=`transform="translate(${s} 10)"`;t+=`<g ${o}>${r.map(l=>`<path d="${l}" stroke="#211610" stroke-width="27" stroke-linejoin="round" stroke-linecap="square"/>`).join("")}</g>`,e+=`<g ${o}>${r.map(l=>`<path d="${l}" stroke="#f6ead0" stroke-width="17"/><path d="${l}" stroke="#211610" stroke-width="10.4"/><path d="${l}" stroke="#f6ead0" stroke-width="3.8"/>`).join("")}</g>`,a===6&&(t+=`<circle cx="${s}" cy="20" r="14" fill="#211610" stroke="none"/>`,e+=`<circle cx="${s}" cy="20" r="8.5" fill="var(--paint)" stroke="none"/>`),s+=n+26});let i=s-26+16;return`<svg ${ur} viewBox="0 0 ${i} 97" fill="none">${t}${e}</svg>`}function gx(s,t){let e={orbit:n=>`M${22+n} 22A${n} ${n} 0 1 1 ${22+n-.01} 21.9`,corner:n=>`M${44-n*2} 42V${44-n*2}H42`,line:n=>`M${n*2-1} 42V2`,drift:n=>`M${n-1} 42V22A${23-n} ${23-n} 0 0 1 ${45-n} 22V36`}[s]??(n=>`M2 ${n*2-1}H42`),i=s==="orbit"?[6,12,18]:s==="corner"?[6,13,20]:[5,11.5,18];return`<svg ${ur} viewBox="0 0 44 44" fill="none">${i.map(n=>`<path d="${e(n)}" stroke="#211610" stroke-width="7.5"/>`).join("")}${i.map((n,r)=>`<path class="pass" style="--i:${r}" pathLength="1" d="${e(n)}" stroke="${r<t?"var(--gold)":"rgba(246,234,208,.32)"}" stroke-width="3.6"/>`).join("")}</svg>`}function s0(s){let t=1e9,e=1e9,i=-1e9,n=-1e9;for(let[r,a]of s.polygon)t=Math.min(t,r),i=Math.max(i,r),e=Math.min(e,a),n=Math.max(n,a);return{minX:t,minZ:e,maxX:i,maxZ:n,w:i-t,h:n-e}}function xx(s){let t=0,e=s.polygon;return e.forEach(([i,n],r)=>{let[a,o]=e[(r+1)%e.length];t+=i*o-a*n}),Math.abs(t)/2/1e4}function vx(s){let t=s0(s),e=46/Math.max(t.w,t.h),i=o=>Zt(32+(o-t.minX-t.w/2)*e),n=o=>Zt(27+(o-t.minZ-t.h/2)*e),r=s.polygon.map(([o,l])=>`${i(o)},${n(l)}`).join(" "),a=s.obstacles.map(o=>`<circle cx="${i(o.x)}" cy="${n(o.z)}" r="${Math.max(1.9,Zt(o.keepR*e))}" fill="${o.type==="oak"?"#4f7a33":"#f6ead0"}" stroke="#211610" stroke-width="1"/>`).join("");return`<svg ${ur} viewBox="0 0 64 54"><polygon points="${r}" fill="var(--gold)" stroke="#f6ead0" stroke-width="1.4" stroke-linejoin="round"/>${a}</svg>`}function yx(s){let i=s.length*7,n=s.colors,r=s.mass/25500,a=s.articulated?6.6:s.drive==="tracks"?6:5.4+r*2.4,o=32-i/2,l=o+a*.95,c=s.wheelbase*7,h=l+c,u=s.articulated?a:a*.72,d=46-a*1.15,m=6+r*3.4,f=10+r*3,x=10+r*2,p=o+i,g=s.articulated?l+c*.42:l-f*.32,y=(w,b)=>`<circle cx="${Zt(w)}" cy="${Zt(46-b)}" r="${Zt(b)}" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${Zt(w)}" cy="${Zt(46-b)}" r="${Zt(b*.46)}" fill="${n.rim}"/>`,M=`<path d="M${Zt(l-4)} 46H${Zt(h+4)}Q${Zt(h+8)} 46 ${Zt(h+6)} 41L${Zt(h+2)} 37L${Zt(l+1)} 33Q${Zt(l-5)} 32 ${Zt(l-7)} 40Q${Zt(l-8)} 46 ${Zt(l-4)} 46Z" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${Zt(l)}" cy="${46-7.5}" r="3.6" fill="${n.rim}"/><circle cx="${Zt(h+2)}" cy="${46-4.5}" r="2.6" fill="${n.rim}"/>`,_=s.articulated?`<path d="M${Zt(o+1)} ${Zt(d+1)}h${Zt(c*.55)}v4h${Zt(-c*.55)}z" fill="${n.dark}"/><path d="M${Zt(g)} ${Zt(d+4)}V${Zt(d-m)}H${Zt(p-2)}q2 0 2 3V${Zt(d+4)}z" fill="${n.body}"/>`:`<path d="M${Zt(l-a*.9)} ${Zt(d+4)}q1-6 6-6H${Zt(g+f)}V${Zt(d-m+1)}L${Zt(p-3)} ${Zt(d-m+2.5)}q3 0 3 4V${Zt(d+4)}z" fill="${n.body}"/>`;return`<svg ${ur} viewBox="0 0 64 54"><path d="M2 ${46+.5}H62" stroke="#f6ead0" stroke-opacity=".25"/>${_}
    <path d="M${Zt(g)} ${Zt(d-1)}V${Zt(d-m-x+2)}H${Zt(g+f-1.5)}L${Zt(g+f+1)} ${Zt(d-1)}Z" fill="${n.cab}" stroke="${n.body}" stroke-width="1.3"/><path d="M${Zt(g-1.4)} ${Zt(d-m-x+1.2)}h${Zt(f+1.6)}" stroke="${n.body}" stroke-width="2.4"/>
    <path d="M${Zt(g+f+3)} ${Zt(d-m+2)}v-6" stroke="#15100d" stroke-width="1.5"/><path d="M${Zt(g+f+1.5)} ${Zt(d-m*.35)}H${Zt(p-1)}" stroke="${n.accent}" stroke-width="1.3"/>
    ${s.drive==="tracks"?M:y(l,a)+y(h,u)}</svg>`}function px(s,t,e,i,n){let r=s.furrow.spacing,a=Math.max(1,Math.round((e-t)/Math.max(r,2.6/i))),o=(e-t)/a,l="";for(let c=0;c<a;c++){let h=Zt((t+(c+.5)*o)*i);if(s.kind==="disc")l+=`<ellipse cx="${h}" cy="${n+5}" rx="1" ry="4"/>`;else if(s.kind==="plow"){let u=Math.min(5,o*i*.72);l+=`<path d="M${Zt(h-u/2)} ${n}l${Zt(u*.3)} 8.5h${Zt(u)}l${Zt(-u*.5)}-8.5z"/>`}else l+=`<path d="M${h} ${n}v${s.kind==="tiller"?5:7.5}" />`}return`<g class="tines" ${s.kind==="cultivator"||s.kind==="tiller"?'fill="none" stroke="#f6ead0" stroke-opacity=".75" stroke-width="1"':'fill="#f6ead0" fill-opacity=".8"'}>${l}</g>`}function r0(s,t,e,i){let n=t.a*e,r=(t.b-t.a)*e,a=s.sections.filter(h=>h.parent===t.id).map(h=>r0(s,h,e,i)).join(""),o=`<rect x="${Zt(n)}" y="-3" width="${Zt(r)}" height="5.4" rx="1" fill="${s.color}" stroke="#211610" stroke-width=".6"/><path d="M${Zt(n+1)} -.3h${Zt(r-2)}" stroke="#211610" stroke-opacity=".45" stroke-width=".9"/>`,l=s.kind==="tiller"?`<rect x="${Zt(n+.6)}" y="6.6" width="${Zt(r-1.2)}" height="3" rx="1.4" fill="#f6ead0" fill-opacity=".5"/>`:"",c=s.reversible?`<g transform="scale(1 -1)">${px(s,t.a,t.b,e,2.4)}</g>`:"";return`<g${t.hinge!=null?` data-wing="${t.id}" data-hinge="${Zt(t.hinge*e)}"`:""}>${px(s,t.a,t.b,e,2.4)}${c}${o}${l}${t.hinge!=null?`<circle cx="${Zt(t.hinge*e)}" cy="0" r="2" fill="#f6ead0" stroke="#211610" stroke-width=".7"/>`:""}${a}</g>`}var _x=s=>s.sections.filter(t=>!t.parent).sort((t,e)=>(t.hinge!=null)-(e.hinge!=null));function bx(s){let t=2.4166666666666665;return`<svg ${ur} viewBox="0 0 64 54"><path d="M2 38.5H62" stroke="#f6ead0" stroke-opacity=".25"/><path d="M${Zt(32-s.width/2*t)} 41v4M${Zt(32+s.width/2*t)} 41v4M${Zt(32-s.width/2*t)} 43H${Zt(32+s.width/2*t)}" stroke="#f6ead0" stroke-opacity=".5"/><g transform="translate(32 28)">${_x(s).map(e=>r0(s,e,t)).join("")}<path d="M-3 -3L0 -9L3 -3" fill="none" stroke="${s.color}" stroke-width="1.6"/></g></svg>`}function Mx(s,t=188,e=74){let i=Math.max(s.width,10),n=(t-12)/i,r=e-12,a=document.createElement("div");a.className="rig",a.innerHTML=`<svg ${ur} viewBox="0 0 ${t} ${e}"><g class="rig-crop" stroke="var(--gold)" stroke-width="1.4">${Array.from({length:Math.floor(t/5)},(m,f)=>`<path d="M${f*5+3} ${r+9}v${-7-f*7%4}"/>`).join("")}</g>
    <rect class="rig-soil" x="${Zt(t/2-s.width/2*n)}" y="${r-3}" width="${Zt(s.width*n)}" height="13" fill="#5a4334"/><path d="M0 ${r+9.5}H${t}" stroke="#f6ead0" stroke-opacity=".35"/>
    <g class="rig-frame">${_x(s).map(m=>r0(s,m,n)).join("")}<path d="M-6 -3L0 -13L6 -3" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`;let o=a.querySelector(".rig-frame"),l=a.querySelector(".rig-soil"),c=[...a.querySelectorAll("[data-wing]")].map(m=>({el:m,id:m.dataset.wing,h:Number(m.dataset.hinge),last:""})),h=Object.fromEntries(s.sections.map(m=>[m.id,m])),u="",d="";return{el:a,update(m){let f=m.lower??0,x=r-25+f*17,p=s.reversible?(m.flip??(m.side<0?1:0))*180:0,g=`translate(${t/2} ${Zt(x)})${p?` rotate(${Math.round(p)})`:""}`;g!==u&&(u=g,o.setAttribute("transform",g));let y=m.working?"1":"0";y!==d&&(d=y,l.style.opacity=y);for(let M of c){let _=m.wings?.[M.id];if(!_)continue;let w=(Math.abs(_.angle??(1-_.t)*h[M.id].foldAngle)+(_.flex??0))*180/Math.PI*(M.h>0?-1:1),b=`rotate(${Math.round(w*4)/4} ${M.h} 0)`;b!==M.last&&(M.last=b,M.el.setAttribute("transform",b))}}}}function wx(s,t){let e=t?s.color:"#8a6b4c",i=au(e),n="";for(let r=0;r<20;r++){let a=r/20*360;n+=`<path transform="rotate(${a} 60 56)" d="M52 22Q60 4 68 22L60 56Z" fill="${r%2?"#f6ead0":e}"/>`}return`<svg ${ur} viewBox="0 0 120 150"><path d="M44 84L30 146L46 134L56 146L62 88ZM76 84L90 146L74 134L64 146L58 88Z" fill="${s.dark}"/><path d="M50 84L42 138L56 146L62 88Z" fill="${e}"/>${n}<circle cx="60" cy="56" r="29" fill="${e}" stroke="#f6ead0" stroke-width="2.4"/><circle cx="60" cy="56" r="24" fill="none" stroke="${i}" stroke-opacity=".45"/><text x="60" y="${t?66:64}" text-anchor="middle" fill="${i}" class="ros">${["Done","1st","2nd","3rd"][t]}</text></svg>`}var Es=(s,t)=>s.find(e=>e.id===t)??s[0],fa=(s,t,e,i)=>dt("div",{class:"spec"},dt("dt",{},s),dt("dd",{},dt("span",{class:"meter",style:`--f:${Fi(e,.03,1).toFixed(3)}`},i?dt("i",{style:`--m:${i.toFixed(3)}`,title:"Needed by this implement"}):null),dt("b",{},t))),ow={turbine:["turbine","turbines"],pylon:["pylon","pylons"],oak:["oak","oaks"]},a0=s=>s.wheelbase/Math.tan(s.maxSteer)*(s.articulated?.8:1);function Sx(s,t){let e={fieldId:Es(s.fields,s.choice?.fieldId).id,tractorId:Es(s.tractors,s.choice?.tractorId).id,implementId:Es(s.implements,s.choice?.implementId).id},i=0,n=[],r=Math.max(...s.tractors.map(y=>y.power)),a=Math.max(...s.tractors.map(y=>y.mass)),o=Math.max(...s.implements.map(y=>y.width)),l=Math.max(...s.tractors.map(a0));function c(y,M,_,w,b){let v=dt("div",{class:"tiles",role:"radiogroup","aria-label":y}),S=dt("h2"),E=dt("div",{class:"more"});for(let C of _)v.append(dt("button",{type:"button",role:"radio",class:"tile","data-id":C.id,"aria-label":`${C.name}. ${C.blurb}`,html:w(C),onclick:()=>P(C.id)}));n0(v);let T=dt("div",{class:"group"},dt("div",{class:"group-head"},dt("span",{class:"kind"},y),S),v,E),R={el:T,sync(){let C=Es(_,e[M]);Oe(S,C.name);for(let k of v.children){let I=k.dataset.id===C.id;k.setAttribute("aria-checked",I),k.tabIndex=I?0:-1}E.replaceChildren(...[dt("p",{class:"blurb"},C.blurb),M==="fieldId"?null:dt("p",{class:"blurb short"},f()),b(C)].filter(Boolean)),E.classList.toggle("weak",M!=="fieldId"&&!!f())}};function P(C){for(let k of n)k.el.classList.toggle("open",k===R);e[M]!==C&&(e[M]=C,x(),clearTimeout(i),i=setTimeout(()=>s.preview?.({...e}),260))}return n.push(R),T}let h=dt("p",{class:"warn",role:"status"}),u=dt("button",{type:"button",class:"btn go",onclick:d},"Start");function d(){clearTimeout(i),s.start({...e})}let m=()=>({t:Es(s.tractors,e.tractorId),i:Es(s.implements,e.implementId),f:Es(s.fields,e.fieldId)});function f(){let{t:y,i:M}=m();return y.power<M.minPower?`${y.name} makes ${y.power} kW. ${M.name} likes ${M.minPower}, so it will be slow going.`:""}function x(){for(let y of n)y.sync();t(m().i),Oe(h,f())}let p=qo("garage","Choose your field and machine",c("Field","fieldId",s.fields,vx,y=>{let M={};for(let _ of y.obstacles)M[_.type]=(M[_.type]??0)+1;return dt("dl",{class:"facts"},dt("div",{},dt("dt",{},"Area"),dt("dd",{},`${xx(y).toFixed(1)} ha`)),dt("div",{},dt("dt",{},"Obstacles"),dt("dd",{},Object.entries(M).map(([_,w])=>`${w} ${ow[_]?.[w>1?1:0]??_}`).join(", "))))}),c("Tractor","tractorId",s.tractors,yx,y=>dt("dl",{},fa("Power",`${y.power} kW`,y.power/r,Es(s.implements,e.implementId).minPower/r),fa("Agility",`${a0(y).toFixed(1)} m turn`,1.25-a0(y)/l),fa("Weight",`${(y.mass/1e3).toFixed(1)} t`,y.mass/a))),c("Implement","implementId",s.implements,bx,y=>dt("dl",{},fa("Width",`${y.width} m`,y.width/o),fa("Pull",`${y.minPower} kW`,y.minPower/r),fa("Depth",`${Math.round(y.furrow.depth*100)} cm`,y.furrow.depth/.26))),dt("div",{class:"launch"},u,h));n[2].el.classList.add("open");let g=dt("div",{class:"screen title"},dt("h1",{class:"mark","aria-label":"Fauramin",html:mx()}),p);return g.addEventListener("keydown",y=>{y.code==="Enter"&&!y.repeat&&y.target.getAttribute("role")==="radio"&&(y.preventDefault(),d())}),x(),{el:g,first:u,sync(){Object.assign(e,Object.fromEntries(Object.entries(s.choice??{}).filter(([y,M])=>M&&y in e))),x()},get choice(){return{...e}},selected:m,stop(){clearTimeout(i)}}}var lw=[221,170,84],cw=[196,143,66],o0=[48,33,25],l0=[104,146,66],pa=class{constructor(t,e,i){this.def=t;let n=this.b=s0(t),r=Math.min(3,window.devicePixelRatio||1);this.k=Math.min(e/n.w,i/n.h),this.pad=7,this.dpr=r,this.S=this.k*r,this.cssW=Math.round(n.w*this.k),this.cssH=Math.round(n.h*this.k),this.W=Math.max(1,Math.round(this.cssW*r)),this.H=Math.max(1,Math.round(this.cssH*r)),this.el=document.createElement("div"),this.el.className="map",this.el.style.cssText=`width:${this.cssW}px;height:${this.cssH}px`,this.ground=this._cv(this.W,this.H,"map-ground",0);let a=this.pad*r;this.top=this._cv(this.W+2*a,this.H+2*a,"map-top",this.pad),this.g=this.ground.getContext("2d",{alpha:!0}),this.t=this.top.getContext("2d"),this.img=this.g.createImageData(this.W,this.H),this.row=0,this.src=null,this.ox=null,this.key=""}_cv(t,e,i,n){let r=document.createElement("canvas");return r.width=t,r.height=e,r.className=i,r.style.cssText=`left:${-n}px;top:${-n}px;width:${this.cssW+2*n}px;height:${this.cssH+2*n}px`,this.el.append(r),r}_bind(t){this.src=t.state;let{b:e,S:i}=this,n=t.cell??.25;this.cx=new Int32Array(this.W+1),this.cz=new Int32Array(this.H+1);for(let r=0;r<=this.W;r++)this.cx[r]=Math.max(0,Math.min(t.nx,Math.round((e.minX+r/i-t.minX)/n)));for(let r=0;r<=this.H;r++)this.cz[r]=Math.max(0,Math.min(t.nz,Math.round((e.minZ+r/i-t.minZ)/n)));this._scan(t,0,0,this.W,this.H),this.g.putImageData(this.img,0,0),this.ox=null,this.key=""}_scan(t,e,i,n,r){let a=t.state,o=t.nx,l=this.img.data;for(let c=i;c<r;c++){let h=this.cz[c],u=Math.max(h+1,this.cz[c+1]);for(let d=e;d<n;d++){let m=this.cx[d],f=Math.max(m+1,this.cx[d+1]),x=0,p=0,g=0,y=0;for(let E=h;E<u&&E<t.nz;E++)for(let T=m;T<f&&T<o;T++){let R=a[E*o+T];x++,R===0?p++:R===2||R===4?g++:(R===3||R===5)&&y++}let M=(c*this.W+d)*4;if(!x||p===x){l[M+3]=0;continue}let _=x-p,w=g/_,b=y/_,v=1-w-b,S=(d+c)%Math.round(5*this.dpr)<this.dpr?cw:lw;l[M]=S[0]*v+o0[0]*w+l0[0]*b,l[M+1]=S[1]*v+o0[1]*w+l0[1]*b,l[M+2]=S[2]*v+o0[2]*w+l0[2]*b,l[M+3]=255*_/x}}}refresh(t){t?.state&&this._bind(t)}update(t,e,i){if(!t?.state)return;t.state!==this.src&&this._bind(t);let{b:n,S:r}=this,a=i+2,o=this.ox??e.x,l=this.oz??e.z;this.ox=e.x,this.oz=e.z;let c=Math.max(0,Math.floor((Math.min(o,e.x)-a-n.minX)*r)),h=Math.min(this.W,Math.ceil((Math.max(o,e.x)+a-n.minX)*r)),u=Math.max(0,Math.floor((Math.min(l,e.z)-a-n.minZ)*r)),d=Math.min(this.H,Math.ceil((Math.max(l,e.z)+a-n.minZ)*r));e.working&&h>c&&d>u&&(this._scan(t,c,u,h,d),this.g.putImageData(this.img,0,0,c,u,h-c,d-u));let m=Math.max(2,Math.ceil(this.H/60)),f=Math.min(this.H,this.row+m);this._scan(t,0,this.row,this.W,f),this.g.putImageData(this.img,0,0,0,this.row,this.W,f-this.row),this.row=f>=this.H?0:f}passes(t,e){let i=this.g,n=l=>(l.x-this.b.minX)*this.S,r=l=>(l.z-this.b.minZ)*this.S,a=e*this.S;i.save(),i.globalCompositeOperation="source-atop",i.lineJoin="round";let o=[[a,"#8a6a4c"],[a-1.6*this.dpr,"#2d1f17"],[a*.62,"#5d4635"],[a*.62-1.4*this.dpr,"#2d1f17"],[a*.22,"#5d4635"],[a*.22-1.4*this.dpr,"#2d1f17"]].filter(l=>l[0]>.3);for(let l=0;l<t.length-1;l+=5)for(let[c,h]of o){i.beginPath();let u=!1;for(let d=l;d<=Math.min(l+6,t.length-1);d++){let m=t[d];if(!m){u=!1;continue}u?i.lineTo(n(m),r(m)):i.moveTo(n(m),r(m)),u=!0}i.lineWidth=c,i.strokeStyle=h,i.stroke()}i.restore()}markers(t,e,i,n){let r=t?`${Math.round(t.x*this.S*2)},${Math.round(t.z*this.S*2)},${Math.round(t.yaw*40)},${e?.length??0},${e?.length?Math.round(i*12):0}`:"x";if(r===this.key)return;this.key=r;let a=this.t,o=this.dpr,l=this.pad*o,c=u=>l+(u-this.b.minX)*this.S,h=u=>l+(u-this.b.minZ)*this.S;a.clearRect(0,0,this.top.width,this.top.height),a.lineJoin="round",a.beginPath(),this.def.polygon.forEach(([u,d],m)=>m?a.lineTo(c(u),h(d)):a.moveTo(c(u),h(d))),a.closePath(),a.strokeStyle="#211610",a.lineWidth=5*o,a.stroke(),a.strokeStyle="#f6ead0",a.lineWidth=2*o,a.stroke();for(let u of this.def.obstacles)a.beginPath(),a.arc(c(u.x),h(u.z),2.1*o,0,7),a.fillStyle="#f6ead0",a.fill(),a.lineWidth=o,a.strokeStyle="#211610",a.stroke();if(e)for(let u=0;u<Math.min(6,e.length);u++){let d=e[u],m=Math.max(4,Math.sqrt(d.area??4)*this.k*.7)+i*3.5;a.beginPath(),a.arc(c(d.x),h(d.z),m*o,0,7),a.strokeStyle="#211610",a.lineWidth=4*o,a.stroke(),a.strokeStyle="#ffd166",a.lineWidth=2*o,a.stroke()}t&&(a.save(),a.translate(c(t.x),h(t.z)),a.rotate(-t.yaw),a.scale(o,o),a.beginPath(),a.moveTo(0,-8),a.lineTo(5.4,5.5),a.lineTo(0,2.6),a.lineTo(-5.4,5.5),a.closePath(),a.fillStyle=n,a.strokeStyle="#f6ead0",a.lineWidth=3.4,a.stroke(),a.lineWidth=1.2,a.fill(),a.restore())}};var hw=(s,t,e)=>s<t?t:s>e?e:s,Ts=[{u:0,side:-1},{u:.2,side:1},{u:.4,side:-1},{u:Nn,side:1},{u:.8,side:-1},{u:1,side:1}],dr=3,uw={zero:.28,seg:12,slant:1.3,wait:1.3,glide:1.8,catch:.21},ma=uw,fr=ma.zero,As=s=>s<0?fr*(1+s):fr+(1-fr)*s,ou=s=>hw(s<fr?s/fr-1:(s-fr)/(1-fr),-1,1),lu=class{constructor(){this.reset()}reset(){this.u=Nn,this.slot=dr,this.grip=!1,this._wait=0,this._x=this._y=0}get speed(){return this.slot===dr?null:this.slot===null&&Math.abs(this.u)<na?0:this.u}get side(){return this.slot===null?0:Ts[this.slot].side}grab(t){this.grip=!0,this._x=this._y=0,t!==void 0&&(this.u=t,this.slot=null)}move(t,e,i){if(!this.grip||(this._x+=t,this._y+=e,this.slot===null&&(this.u=ou(As(this.u)+e/i)),Math.hypot(this._x,this._y)<ma.seg))return!1;let n=this._x,r=this._y,a=Math.abs(n)>ma.slant*Math.abs(r);if(this._x=this._y=0,this.slot!==null)return a?n*this.side<0&&(this.slot=null):(this.slot=null,this.u=ou(As(this.u)+r/i)),!1;if(!a)return!1;let o=-1;return Ts.forEach((l,c)=>{l.side*n>0&&Math.abs(l.u-this.u)<(o<0?ma.catch:Math.abs(Ts[o].u-this.u))&&(o=c)}),o<0?!1:(this.slot=o,this.u=Ts[o].u,!0)}release(){this.grip=!1,this._wait=0}step(t){if(this.grip||this.slot!==null||(this._wait+=t)<ma.wait)return;let e=Ts[dr].u-this.u,i=ma.glide*t;Math.abs(e)<=i?(this.u=Ts[dr].u,this.slot=dr):this.u+=Math.sign(e)*i}};var hu=92,cu=68,Ex=(s,t=hu)=>{let e=Fi(Math.abs(s)-3,0,t)/t;return Math.sign(s)*(.42*e+.58*e*e)},c0='xmlns="http://www.w3.org/2000/svg" aria-hidden="true"';function uu(s,t,e){let i=null;s.addEventListener("pointerdown",r=>{i===null&&(i=r.pointerId,s.setPointerCapture(i),s.classList.add("on"),t(r),r.preventDefault())});let n=r=>{r.pointerId===i&&(i=null,s.classList.remove("on"),e())};for(let r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,n);return()=>{i=null,s.classList.remove("on")}}var dw=`<svg ${c0} viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 17C6 9 13 5 22 5M10 18c2-4 6-7 12-7.4M18 1.5L24 5.2l-4 5.6"/></svg>`;function fw(s){let t=s.touch,e=O=>dt("span",{html:`<svg ${c0} viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"><path d="${O}"/></svg>`}),i=dt("i"),n=dt("div",{class:"s-track"},dt("b"),i),r=dt("div",{class:"s-zone","aria-hidden":"true"},n),a=dt("div",{class:"s-rest","aria-hidden":"true"},e("M8 2L4 6l4 4"),dt("i"),e("M4 2l4 4-4 4")),o=null,l=0,c=cu,h=cu,u=O=>{t.steer=O};function d(O){l=O,h=Fi(innerWidth-O-6,18,cu),c=Fi(O-6,18,cu)}function m(O){i.style.transform=`translateX(${O.toFixed(1)}px)`,n.style.setProperty("--l",`${-c}px`),n.style.setProperty("--w",`${c+h}px`)}let f=0,x=0;function p(){let O=E.getBoundingClientRect(),U=x-58;f=U>O.top-16&&U<O.bottom+16?Math.max(0,O.right+4-(l-c-13)):0,n.style.left=`${l+f}px`,n.style.top=`${x}px`}function g(O){o=O.pointerId,r.setPointerCapture(o),d(O.clientX),x=O.clientY,t.held=t.tap=!0,u(0),s.fire("thumb"),p(),m(0),n.classList.add("on"),a.classList.add("off")}function y(O){let U=O.clientX-l,Z=U>0?h:c;if(Math.abs(U)>Z+3){let nt=Math.sign(U);l=O.clientX-nt*(Z+3),U=nt*(Z+3),n.style.left=`${l+f}px`}u(Ex(U,Z)),m(Fi(U,-c,h))}function M(){o=null,t.held=!1,u(0),n.classList.remove("on"),a.classList.remove("off")}let _=10,w=28,b=new lu,v=dt("i",{},dt("b")),S=dt("div",{class:"s-rail"},dt("u"),Ts.map((O,U)=>dt("s",{class:`${O.side<0?"l":"r"}${U===dr?" home":""}`,style:`bottom:${(As(O.u)*100).toFixed(1)}%`})),dt("em"),v),E=dt("div",{class:"s-gate"},e("M2 8l4-4 4 4"),S,e("M2 4l4 4 4-4")),T=dt("div",{class:"s-speed","aria-hidden":"true"},E),R=null,P=0,C=0,k=!1,I=1;function N(){t.speed=b.speed,t.grip=b.grip,t.slotted=b.slot!==null}function A(O){k=!0,b.grab(O),T.classList.add("on"),N()}function D(O,U){R=O.pointerId,P=O.clientX,C=O.clientY,k=!1;let Z=S.getBoundingClientRect();if(I=Z.height,!U)return;let nt=(Z.bottom-C)/I,Y=Math.abs(P-(Z.left+Z.right)/2)<w&&Math.abs(nt-As(b.u))>.2;A(Y?ou(nt):void 0),t.tap=!0,s.fire("thumb")}function F(O){if(!k){if(Math.abs(O.clientY-C)<_)return;A()}b.move(O.clientX-P,C-O.clientY,I)&&navigator.vibrate?.(10),P=O.clientX,C=O.clientY,N()}function q(){R=null,k=!1,b.release(),T.classList.remove("on"),N()}let B=dt("div",{class:"s-drift","aria-hidden":"true"},dt("div",{class:"s-hand",html:dw},dt("span",{},"Drift"))),X=uu(B,()=>{t.hand=t.tap=!0,s.fire("thumb"),navigator.vibrate?.(14)},()=>{t.hand=!1});r.addEventListener("pointerdown",O=>{O.preventDefault(),o===null?g(O):R===null&&(r.setPointerCapture(O.pointerId),D(O,!1))}),T.addEventListener("pointerdown",O=>{O.preventDefault(),R===null&&(T.setPointerCapture(O.pointerId),D(O,!0))});for(let O of[r,T]){O.addEventListener("pointermove",U=>{U.pointerId===o?y(U):U.pointerId===R&&F(U)});for(let U of["pointerup","pointercancel","lostpointercapture"])O.addEventListener(U,Z=>{Z.pointerId===o?M():Z.pointerId===R&&q()})}return{el:dt("div",{class:"simple"},r,a,T,B),reset(O){M(),q(),X(),t.hand=!1,O&&b.reset(),N()},update(O,U,Z,nt){b.step(nt),N(),Fe(T,"ready",!!O?.stalled),Fe(B,"going",Math.abs(U.slide)>.2),Fe(B,"coach",!!t.coach&&!t.hand);let Y=O?hg(U.def,U.v,Z):0,st=As(0),xt=As(Y),Et=Math.min(xt,st);hr(S,"--k",As(b.u).toFixed(3)),hr(S,"--x",`${b.side*15}px`),Fe(S,"slotted",b.slot!==null),hr(S,"--lo",Et.toFixed(3)),hr(S,"--n",(Math.max(xt,st)-Et).toFixed(3))}}}function pw(s){let t=s.touch,e=dt("div",{class:"t-wheel",html:`<svg ${c0} viewBox="0 0 132 132" fill="none"><g class="halo"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><g class="ink"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><path d="M58 12h16" stroke="var(--gold)" stroke-width="7"/><circle cx="66" cy="66" r="11" fill="#f6ead0"/></svg>`}),i=dt("div",{class:"t-zone","aria-hidden":"true"},e),n=null,r=0,a=E=>{t.steer=E,e.firstChild.style.transform=`rotate(${(E*110).toFixed(1)}deg)`};i.addEventListener("pointerdown",E=>{n===null&&(n=E.pointerId,r=E.clientX,i.setPointerCapture(n),e.classList.add("on"),E.preventDefault())}),i.addEventListener("pointermove",E=>{if(E.pointerId!==n)return;let T=E.clientX-r;Math.abs(T)>hu+3&&(r=E.clientX-Math.sign(T)*(hu+3),T=Math.sign(T)*(hu+3)),a(Ex(T))});let o=E=>{E&&E.pointerId!==n||(n=null,a(0),e.classList.remove("on"))};for(let E of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(E,o);let l=dt("i"),c=dt("b"),h=dt("div",{class:"t-lever",role:"slider",tabindex:"-1","aria-label":"Throttle","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":"0","aria-orientation":"vertical"},c,l,dt("span",{},"Throttle")),u=null,d=0,m=0,f=0,x=!1;function p(E){f=E<.06?0:E>.94?1:E,x||(t.throttle=f),h.style.setProperty("--v",f.toFixed(3)),h.setAttribute("aria-valuenow",Math.round(f*100))}h.addEventListener("pointerdown",E=>{if(u!==null)return;u=E.pointerId,h.setPointerCapture(u),E.preventDefault();let T=h.getBoundingClientRect(),R=Fi(1-(E.clientY-T.top-24)/(T.height-48),0,1);Math.abs(R-f)>.2&&p(R),d=E.clientY,m=f}),h.addEventListener("pointermove",E=>{E.pointerId===u&&p(Fi(m-(E.clientY-d)/(h.clientHeight-48),0,1))});for(let E of["pointerup","pointercancel","lostpointercapture"])h.addEventListener(E,T=>{T.pointerId===u&&(u=null)});let g=dt("button",{class:"t-btn t-brake",type:"button",tabindex:"-1"},dt("span",{},"Brake")),y=dt("button",{class:"t-btn t-lapse",type:"button",tabindex:"-1"},dt("span",{},"Time",dt("br"),"lapse")),M=dt("button",{class:"t-btn t-hand",type:"button",tabindex:"-1"},dt("span",{},"Drift")),_=dt("button",{class:"t-btn t-lower",type:"button"},dt("span",{},"Lower")),w=dt("button",{class:"t-btn t-fold",type:"button"},dt("span",{},"Unfold")),b=uu(g,()=>{x=!0,p(0),t.throttle=-1},()=>{x=!1,t.throttle=0}),v=uu(M,()=>{t.hand=!0},()=>{t.hand=!1}),S=uu(y,()=>{t.boost=!0},()=>{t.boost=!1});for(let[E,T]of[[_,"lower"],[w,"fold"]])E.addEventListener("click",()=>{s.fire(T),navigator.vibrate?.(12)});return{el:dt("div",{class:"full"},i,w,dt("div",{class:"t-right"},dt("div",{class:"t-acts"},M,y,_),dt("div",{class:"t-pedals"},h,g))),reset(){n!==null&&(n=null,e.classList.remove("on")),x=!1,u=null,b(),S(),v(),t.hand=!1,a(0),p(0),t.boost=!1},update(E){let T=E.targetUnfold??1,R=E.targetLower??E.lower>.5;Oe(_.firstChild,R?"Lift":"Lower"),Oe(w.firstChild,T?"Fold":"Unfold"),w.hidden=!E.def?.sections?.some(P=>P.hinge!=null),_.classList.toggle("ready",!!T&&!R),w.classList.toggle("ready",!T)}}}function Tx(s){let t=fw(s),e=pw(s),i=dt("div",{class:"touch"},t.el,e.el),n=r=>{t.reset(r),e.reset()};return s.on("touchrelease",()=>n()),{el:i,reset:n,update(r,a,o,l,c,h){let u=a!=="full";e0(t.el,"hidden",u?null:""),e0(e.el,"hidden",u?"":null),u?t.update(o,l,c,h):e.update(r)}}}var du=s=>s===5||s===10||s===25||s>=50&&s%50===0,pr=s=>(s.turns??1)>=.97&&s.label!=="ARC",fu=s=>s>=.92?3:s>=.75?2:s>=.5?1:0,Ax=s=>(1-s)*Qs.lineTol;var Rx={25:"A quarter done",50:"Half the field",75:"Three quarters done",90:"Nearly there"},Cx={off:"Assist off",soft:"Soft assist",gps:"GPS assist"},mw={keyboard:{drive:"W",unfold:"F",lower:"Space",lapse:"Shift",steer:"A D",drift:"E"},gamepad:{drive:"RT",unfold:"X",lower:"A",lapse:"RB",steer:"Stick",drift:"LB"},touch:{}};function Px(s){let t=s.input,e=dt("b",{class:"pct"},"0"),i=dt("span",{class:"left-note"}),n=dt("div",{class:"map-slot"}),r=dt("div",{class:"streak"},dt("span"),dt("b")),a=dt("div",{class:"plan"},dt("div",{class:"progress",role:"img","aria-label":"Field progress"},e,dt("span",{class:"unit"},"%"),dt("span",{class:"tilled"},"tilled")),n,i,r),o=Array.from({length:21},(K,rt)=>{let ht=10+rt*10,ut=rt%5===0;return`<path d="M${ht} 6v${rt===10?0:ut?13:7}"/>`}).join(""),l=dt("div",{class:"gauge",role:"img","aria-label":"Line accuracy",html:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" aria-hidden="true"><rect x="1" y="5" width="218" height="20" rx="2" fill="#f6ead0" stroke="#211610" stroke-width="2"/><rect x="104" y="6" width="12" height="18" fill="var(--gold)"/><g stroke="#211610" stroke-width="1.2">${o}</g></svg><i class="needle"></i>`}),c=dt("div",{class:"gauge-read"}),h=dt("span",{class:"tick","aria-hidden":"true",html:'<svg viewBox="0 0 26 26" fill="none"><path d="M4 14l6 7L22 5" stroke="#211610" stroke-width="8.5"/><path d="M4 14l6 7L22 5" stroke="currentColor" stroke-width="4"/></svg>'});l.append(c,h);function u(K){X=Y+.8,B=Math.max(B,X),Fe(h,"best",K===3),h.classList.remove("pop"),h.offsetWidth,h.classList.add("pop")}let d=dt("div",{class:"say",role:"status","aria-live":"polite"}),m=dt("div",{class:"prompt"}),f=dt("div",{class:"centre"},l,dt("div",{class:"slot"},d,m)),x=dt("b",{class:"num"},"0"),p=dt("span",{class:"lapse","aria-hidden":"true"}),g=dt("div",{class:"rig-slot"}),y=dt("span",{class:"rig-state"}),M=dt("span",{class:"lamp"},"Cruise"),_=dt("span",{class:"lamp on"}),w=dt("div",{class:"dash"},dt("div",{class:"dash-rig"},g,y),dt("div",{class:"dash-row"},dt("span",{class:"speed"},x,dt("small",{},"km/h")),p),dt("div",{class:"dash-row lamps"},_,M)),b=dt("button",{type:"button",class:"icon","aria-label":"Pause",title:"Pause (Esc)",html:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" fill="currentColor"/></svg>',onclick:()=>{b.blur(),s.pause?s.pause():t?.fire("pause")}}),v=t?.touch?Tx(t):null,S=dt("i",{html:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 18-9-4.5L3 20z" fill="var(--gold)" stroke="var(--soil)" stroke-width="2.4" stroke-linejoin="round"/></svg>'}),E=dt("b"),T=dt("div",{class:"finder","aria-hidden":"true"},S,E),R=0,P=0,C=dt("div",{class:"screen hud"},a,f,w,b,v?.el,T),k=null,I=null,N=null,A=null,D=0,F=0,q=0,B=0,X=0,O=0,U=!1,Z=da.get("longest",0),nt=da.get("longest",0),Y=0,st=performance.now(),xt=null,Et="",lt=null,ct=da.get("learnt",{}),_t=null,yt=0,Ut=0,kt=0,It=0,Ot=0;function zt(K){let rt=innerWidth<700||innerHeight<520;K.field&&(N!==(K.field.def??K.fieldDef)||rt!==lt)&&(N=K.field.def??K.fieldDef,k=N?new pa(N,rt?96:150,innerHeight<520?118:rt?128:196):null,n.replaceChildren(...k?[k.el]:[])),(A!==K.implement.def||rt!==lt)&&(A=K.implement.def,I=A?Mx(A,rt?132:188,rt?60:74):null,g.replaceChildren(...I?[I.el]:[])),lt=rt}function Nt(K,rt="",{rank:ht=1,glyph:ut=null,lit:J=3,ms:H=1700,perfect:Q=!1,small:at=!1}={}){D>Y&&ht<q&&Y-F<.9||(q=ht,F=Y,D=Y+H/1e3,d.replaceChildren(dt("div",{class:`decal${Q?" perfect":""}${at?" small":""}`},ut?dt("span",{class:"glyph",html:gx(ut,J)}):null,dt("span",{class:"words"},dt("strong",{},K),rt?dt("span",{class:"sub"},rt):null))),Fe(C,"talking",!0))}let ot=()=>{let K=At?.multiplier;return K>1.01?`${+K.toFixed(1)}\xD7 streak`:""},At=null,bt=0,G=0,Ct=0,Mt=0,wt=0,pt=0;function Ft(K,rt){let ht=K.vehicle,ut=K.field,J=Math.sin(ht.yaw),H=Math.cos(ht.yaw);return ct.drift||pt>16||ht.v<3?!1:(K.implement.working&&Ut>6&&Math.abs(ht.steer)<.08&&ut.inside(ht.x,ht.z)&&!ut.inside(ht.x-J*20,ht.z-H*20)?wt=2.5:wt-=rt,wt>0&&(pt+=rt),wt>0)}function Pt(K,rt,ht,ut){let J=t.touch;return rt.finished?null:K.stalled?"stuck":K.started?K.parked?"parked":!rt.implement.unfolded||!ht&&!J.grip&&J.speed!==0?null:(Math.abs(J.steer)>.15&&(bt+=ut),bt>.8&&L("slide"),ct.slide&&!J.held&&(G+=ut),G>2.5&&L("letgo"),J.grip&&J.speed!==null&&(Ct+=ut),Ct>.6&&L("speed"),J.slotted&&J.speed!==null&&L("slot"),J.speed===0&&J.slotted&&J.held?"halt":!ct.slot&&J.grip&&!J.slotted&&Ct>1.2?"slot":(ct.slide&&rt.implement.working&&(Mt+=ut),!ct.slide&&!J.held?"slide":!ct.letgo&&J.held&&bt>2.5&&Math.abs(J.steer)<.15?"letgo":ct.letgo&&Ft(rt,ut)?"drift":!ct.speed&&ct.letgo&&J.speed===null&&Mt>5&&Mt<14?"speed":null)):rt.implement.def?.sections?.some(H=>H.hinge!=null)?"open":"go"}function Lt(K,rt,ht,ut){let J=rt.implement,H=J.targetUnfold??1,Q=ht>4,at=J.def?.sections?.some(St=>St.hinge!=null);H&&at&&L("unfold"),(J.working||J.targetLower)&&L("lower"),Q&&(kt+=ut),kt>1.5&&L("drive"),J.working&&Q&&(Ut+=ut),Math.abs(rt.vehicle.steer??0)>.08&&Q&&(It+=ut),It>1&&L("steer"),t?.sample&&Et!==""&&(Ot+=ut),Ot>1&&L("lapse"),Math.abs(rt.vehicle.slide)>.4&&L("drift");let W=at&&Object.values(J.wings??{}).some(St=>St.t>.002&&St.t<.998),it=K.easy?Pt(K.easy,rt,Q,ut):W?null:!H&&at?ct.unfold&&Y<20?null:"unfold":J.targetLower??J.working?ct.drive?!ct.steer&&Ut>3?"steer":Ft(rt,ut)?"drift":!ct.lapse&&Ut>7?"lapse":null:"drive":ct.lower?null:"lower";t&&(t.touch.coach=it==="drift");let mt=it&&`${it}/${t?.device??"keyboard"}`;mt!==_t&&(_t=mt,yt=Y,j(it)),Fe(m,"on",!!it&&Y-yt>(it==="slide"?1:.35)&&D<=Y)}function V(K,rt){let ht=!!K?.on,ut=T.classList.contains("on");if(Fe(T,"on",ht),!ht)return;let J=innerWidth,H=innerHeight,Q=H>J,at=K.seen?K.sx*J:J*(.5+.36*Math.sin(K.angle)),W=K.seen?Math.max(K.sy*H-34,H*(Q?.31:.16)):H*(.48-(Q?.2:.27)*Math.cos(K.angle)),it=ut?1-Math.exp(-rt/.09):1;R+=(at-R)*it,P+=(W-P)*it,T.style.transform=`translate(${R.toFixed(1)}px,${P.toFixed(1)}px)`,S.style.transform=`rotate(${K.seen?180:(K.angle*57.2958).toFixed(1)}deg)`,Oe(E,`${Math.round(K.dist)} m`)}function L(K){ct[K]||(ct[K]=1,da.set("learnt",ct))}function j(K){if(!K)return;let rt=t?.device??"keyboard",ht=mw[rt]?.[K],ut=ht?ht.split(" ").map(Q=>dt("kbd",{},Q)):[],J=A?.name??"implement",H={drive:["Hold "," to pull away","Push the throttle up"],unfold:["Press ",` to unfold the ${J}`,"Tap Unfold to open the wings"],lower:["Press "," to drop it in","Tap Lower to drop it in"],steer:[ht==="Stick"?"":"Tap "," to trim, hold to turn","Slide your left thumb to steer"],lapse:["Hold "," for timelapse","Hold Timelapse to speed up"],open:["","",`Tap to unfold the ${J}`],go:["","","Tap to set off"],slide:["","","Slide a thumb to steer"],letgo:["","","Let go to run straight"],parked:["","","Tap to drive on"],drift:["Hold "," and steer to drift round","Hold Drift and steer round"],speed:["","","Slide the lever for speed"],slot:["","","Push it into a slot to keep it"],halt:["","","Slide the lever up to go"],stuck:["","","Pull the lever down"]}[K];m.replaceChildren(...ut.length?[H[0],...ut,H[1]]:[H[2]])}return{el:C,first:null,reset(){k=null,N=null,D=0,d.replaceChildren(),Fe(C,"talking",!1),Ut=kt=It=Ot=bt=G=Ct=Mt=wt=0,_t=null,xt=null,Y=0,B=X=0,nt=Z,h.classList.remove("pop"),v?.reset(!0)},releaseTouch(){v?.reset()},frame(K){let rt=performance.now(),ht=Math.min(.25,(rt-st)/1e3);st=rt,Y+=ht;let{sim:ut}=K;if(!ut)return;zt(ut);let J=ut.implement,H=ut.vehicle,Q=ut.field.progress??0;At=ut.score?.stats,Oe(e,ut.finished||Q>=.99995?"100":Q>.99?(Math.floor(Q*1e3)/10).toFixed(1):String(Math.floor(Q*100)));let at=Q>.9&&Q<1&&!ut.finished?ut.field.remainingPatches?.():null;k?.update(ut.field,J,(J.def?.width??8)/2),k?.markers(H,at,.5+.5*Math.sin(Y*4),A?.color??"#c81e5a"),Oe(i,at?.length?`${at.length} ${at.length===1?"patch":"patches"} left`:"");let W=At?.streak??0;Fe(r,"on",W>=2),W>=2&&(Oe(r.firstChild,`${W} in a row`),Oe(r.lastChild,`${+(At.multiplier??1).toFixed(1)}\xD7`)),I?.update(J);let it=J.wings?Object.values(J.wings):[],mt=it.some(Tt=>Tt.t>.002&&Tt.t<.998),St=J.targetUnfold??1;Oe(y,mt?St?"Unfolding":"Folding":!St&&it.length?"Folded":J.working?"Working":J.targetLower?"Lowered":"Raised"),Fe(y,"live",J.working),Oe(x,String(Math.round(K.speedKmh??0)));let Rt=K.timeScale??1,Dt=Rt>1.06?`${Rt.toFixed(1)}\xD7`:"";Et=Dt,Fe(p,"on",!!Dt),Dt&&Oe(p,Dt),Fe(C,"boosting",Rt>1.5),Oe(_,Cx[K.assist]??"Assist off"),Fe(_,"on",K.assist!=="off"),Fe(M,"on",K.cruise),xt!==null&&xt!==K.assist&&Nt(Cx[K.assist]??"","",{rank:1,ms:1100,small:!0}),xt=K.assist;let Wt=ut.assist?.state;if(Wt?.tracking&&J.working&&Math.abs(Wt.dev)<.9){O=B>Y?O+(Wt.dev-O)*(1-Math.exp(-ht/.07)):Wt.dev,B=Math.max(B,Y+.5);let Tt=Math.round(Math.abs(O)*100);U=Tt<=(U?4:3),hr(l,"--x",`${Math.round(Fi(Wt.side==="L"?-O:O,-.5,.5)*400)/2}px`),Oe(c,U?"Spot on":`${Tt} cm ${O>0?"overlap":"gap"}`),Fe(l,"perfect",U)}Fe(l,"on",B>Y),D&&D<=Y&&(D=0,q=0,Fe(C,"talking",!1)),Fe(C,"aside",!!K.finale),V(K.finder,ht),Lt(K,ut,K.speedKmh??0,ht),Fe(C,"easy",!!K.easy),v&&v.update(J,s.touchMode,K.easy,H,Rt,K.real??0)},event(K){let rt=Fi(K.quality??0,0,1),ht=fu(rt),ut=ht===3&&(K.type==="corner"||K.type==="drift"||K.type==="orbit"&&pr(K));if(K.type==="line"){let J=K.streak??At?.streak??0,H=nt>=5&&J===nt+1;(H||du(J))&&(ut=!0,Nt(H?"Your longest streak":`${J} good lines`,`Last one ${Math.round(Ax(rt)*100)} cm off, ${ot()}`,{rank:2,glyph:"line",lit:ht,perfect:ht===3})),J<2&&(nt=Z),J>Z&&da.set("longest",Z=J),ht>=2&&u(ht)}else K.type==="corner"?ht===3?Nt("Square corner",ot(),{rank:3,glyph:"corner",perfect:!0}):Nt(ht===2?"Tidy corner":"Corner filled","",{rank:1,glyph:"corner",lit:ht,small:!0,ms:1300}):K.type==="drift"?ht===3?Nt("Landed it",ot(),{rank:3,glyph:"drift",perfect:!0}):ht===2&&Nt("Drift landed","",{rank:1,glyph:"drift",lit:ht,small:!0,ms:1400}):K.type==="orbit"?pr(K)?ht===3?Nt("Perfect orbit",ot(),{rank:4,glyph:"orbit",perfect:!0,ms:2300}):Nt(ht===2?"Clean orbit":ht===1?"Orbit closed":"Wide orbit","",{rank:2,glyph:"orbit",lit:ht,small:!0,ms:1500}):ht>=2&&u(ht):K.type==="bump"&&(K.speed??1)>.6?Nt("Mind the pole","",{rank:1,ms:1200,small:!0}):K.type==="milestone"&&Rx[K.pct]?Nt(Rx[K.pct],"",{rank:2,ms:1800}):K.type==="complete"&&Nt("Field finished","",{rank:9,ms:4e3,perfect:!0});t?.device==="touch"&&(ut||K.type==="wing-down"||K.type==="lower")&&navigator.vibrate?.(ut?[10,40,18]:14)}}}var gw=[["W S","Drive, brake and reverse"],["A D","Steer"],["F","Fold or unfold"],["Space","Lower or lift"],["Shift","Hold for timelapse"],["E","Hold to drift"],["X","Cruise"],["C","Camera"],["G","Steering assist"],["R","Back to the start"],["M","Sound"]],xw=[["RT LT","Drive, brake and reverse"],["Stick","Steer"],["X","Fold or unfold"],["A","Lower or lift"],["RB","Hold for timelapse"],["LB","Hold to drift"],["B","Cruise"],["Y","Camera"],["Up","Steering assist"],["View","Back to the start"],["L3","Sound"]],vw=[["Left thumb","Slide to steer"],["Throttle","Stays where you leave it"],["Brake","Hold to stop, then reverse"],["Lower","Drop or lift the implement"],["Drift","Hold it and steer"],["Timelapse","Hold to speed up"]],yw=[["Slide","Steer, from anywhere on the screen"],["Lever","Up for faster, down to stop and reverse"],["Slots","Push the lever sideways to keep a speed"],["Drift","Hold it and steer. Let go to grip"],["Let go","Runs straight at its own speed"],["The till","Drops and lifts by itself"]];function Ix(s){let t=dt("button",{type:"button",class:"btn go",onclick:()=>s.resume()},"Resume"),e=i0("Restart field","Lose this field?",()=>s.restart()),i=i0("Change machine","Leave this field?",()=>s.menu()),n=$o("Steering assist",[["off","Off"],["soft","Soft"],["gps","GPS"]],d=>s.setAssist(d)),r=$o("Controls",[["simple","Simple"],["full","Full"]],d=>{s.setTouchMode?.(d),u()}),a=$o("Graphics",[["low","Fast"],["high","Fine"]],d=>{s.setQuality(d),Oe(l,"Graphics change when you next start a field.")}),o=$o("Sound",[["on","On"],["off","Off"]],d=>s.setMuted(d==="off")),l=dt("p",{class:"note",role:"status"}),c=dt("dl",{class:"keys"}),h=dt("div",{class:"screen pause",role:"dialog","aria-modal":"true","aria-label":"Paused"},qo("three","Paused",dt("div",{class:"col acts"},dt("h1",{},"Paused"),t,e,i),dt("div",{class:"col settings"},r.el,n.el,a.el,o.el,l),dt("div",{class:"col"},dt("h2",{class:"kind"},"How to drive"),c)));function u(){let d=s.input?.device,m=d==="touch"?s.touchMode==="full"?vw:yw:d==="gamepad"?xw:gw;c.replaceChildren(...m.map(([f,x])=>dt("div",{},dt("dt",{},d==="touch"?f:f.split(" ").map(p=>dt("kbd",{},p))),dt("dd",{},x))))}return{el:h,first:t,sync(d){r.el.hidden=s.input?.device!=="touch",r.set(s.touchMode??"simple"),e.disarm(),i.disarm(),n.set(d?.assist??s.assist??"soft"),a.set(s.quality??"high"),this.sound(s.muted),Oe(l,""),u()},sound(d){o.set(d?"off":"on")}}}var pu=s=>Array.isArray(s)?s.length:typeof s=="object"&&s?s.count??s.n??0:s??0,gu=s=>s==null||!Number.isFinite(s)?null:Fi(s>1.5?s/100:s,0,1),mu=s=>s==null?"n/a":`${Math.round(s*100)}%`,_w=s=>{s=Math.max(0,Math.round(s||0));let t=Math.floor(s/60);return t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`:`${t}:${String(s%60).padStart(2,"0")}`};function bw(s,t){let e=gu(s.lineAccuracy)??.8,i=gu(s.efficiency)??.8,n=[...t.orbits,...t.corners].sort((o,l)=>l-o).slice(0,8),r=n.length?n.reduce((o,l)=>o+l,0)/n.length:e,a=.45*e+.35*i+.2*r;return{score:a,place:a>=.9?1:a>=.8?2:a>=.66?3:0}}function Lx(s){let t=dt("h1"),e=dt("p",{class:"blurb"}),i=dt("div",{class:"rosette"}),n=dt("dl",{class:"stats"}),r=dt("div",{class:"plot"}),a=dt("button",{type:"button",class:"btn go"}),o=dt("button",{type:"button",class:"btn",onclick:()=>s.restart()},"Till again"),l=dt("button",{type:"button",class:"btn",onclick:()=>s.replay()},"Watch timelapse"),c=dt("button",{type:"button",class:"btn quiet",onclick:()=>s.menu()},"Change machine"),h=null;return a.addEventListener("click",()=>s.start({fieldId:h})),{el:dt("div",{class:"screen complete",role:"dialog","aria-label":"Field finished"},qo("finish","Field finished",r,dt("div",{class:"col award"},i,dt("div",{},t,e)),n,dt("div",{class:"col acts"},a,l,o,c))),first:a,sync(d,m){let f=d?.sim,x=m.stats??f?.score?.stats??{},p=f?.implement?.def,g=f?.field?.def??f?.fieldDef??s.fields[0],{place:y}=bw(x,m);i.innerHTML=wx(p??{color:"#c81e5a",dark:"#6d0f31"},y),Oe(t,["Field finished","First prize","Second prize","Third prize"][y]),Oe(e,[`${g.name} is all turned. Straighter lines win ribbons.`,`${g.name}, worked like a champion.`,`${g.name}, very nearly flawless.`,`${g.name}, a good honest job.`][y]);let M=s.fields.findIndex(E=>E.id===g.id),_=s.fields[(M+1)%s.fields.length];h=_.id,Oe(a,`Next: ${_.name}`);let w=[...m.orbits].sort((E,T)=>T-E).slice(0,3),b=Math.max(pu(x.orbits),m.orbits.length),v=Math.max(pu(x.corners),m.corners.length),S=[["Time",_w(x.time??f?.time)],["Line accuracy",mu(gu(x.lineAccuracy))],["Efficiency",mu(gu(x.efficiency))],["Overlap",x.overlapArea==null?"n/a":`${(x.overlapArea/1e4).toFixed(2)} ha`],["Corners",String(v)],[w.length?"Best orbits":"Orbits",w.length?[mu(w[0]),...w.slice(1).map(E=>dt("span",{class:"extra"},`  ${mu(E)}`))]:String(b)]];if(pu(x.drifts)&&S.push(["Drifts landed",String(pu(x.drifts))]),n.replaceChildren(...S.map(([E,T])=>dt("div",{},dt("dt",{},E),dt("dd",{},T)))),f?.field?.state){let E=new pa(g,...innerWidth<700?[84,118]:innerHeight<520?[130,190]:[230,210]);E.refresh(f.field),m.track.length>2&&E.passes(m.track,p?.width??8),E.markers(null,null,0,""),r.replaceChildren(E.el)}}}}function Dx(s){let t=dt("button",{type:"button",class:"btn small",onclick:()=>(s.endReplay??s.menu)()},"Skip"),e=dt("i"),i=dt("b"),n=dt("div",{class:"screen replay"},dt("div",{class:"reel"},dt("span",{},"Timelapse "),i,dt("div",{class:"reel-bar"},e)),t),r=-1;return{el:n,first:t,frame(a){let o=Math.round((a.sim?.field?.progress??0)*200)/200;o!==r&&(r=o,e.style.transform=`scaleX(${o})`),Oe(i,`${Math.round(a.timeScale??1)}\xD7`)}}}var kx={KeyW:"go",ArrowUp:"go",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost",KeyE:"hand"},Mw={Space:"lower",KeyF:"fold",KeyX:"cruise",KeyC:"camera",KeyG:"assist",KeyR:"reset",Escape:"pause",KeyP:"pause",KeyM:"mute"},ww=new Set(["pause","mute"]),Nx={0:"lower",2:"fold",3:"camera",1:"cruise",8:"reset",9:"pause",12:"assist",10:"mute"},Sw=s=>s<-1?-1:s>1?1:s;function Ew(s,t=.09){let e=Math.abs(s);if(e<=t)return 0;let i=Math.min(1,(e-t)/(.97-t));return Math.sign(s)*(.38*i+.62*i*i*i)}function h0(){try{return navigator.getGamepads?.()??[]}catch{return[]}}function Tw(s){let t=s.target;return!t||t.nodeType!==1||!t.closest||s.code==="Escape"?!1:t.closest("input,select,textarea,[contenteditable]")?!0:!!t.closest('button,[role="button"],[role="radio"],a[href],summary')&&(s.code==="Space"||s.code==="Enter"||s.code.startsWith("Arrow"))}function Fx(s=window){let t=new Set,e=new Map,i={},n=[],r={steer:0,throttle:0,boost:!1,held:!1,tap:!1,speed:null,grip:!1,slotted:!0,hand:!1},a={throttle:0,steer:0,brake:0,boost:!1,hand:!1,analog:!1,device:matchMedia("(pointer: coarse)").matches?"touch":"keyboard"},o=!0,l=!0,c=!1,h=!0,u=s.document??s.ownerDocument??document,d=u.defaultView??window,m=(b,v)=>{let S=e.get(b);if(S)for(let E of[...S])E(v)},f=(b,v)=>{(o||ww.has(b))&&m(b,v)};function x(b){a.device!==b&&(a.device=b,m("device",b))}let p=b=>{for(let v of t)if(kx[v]===b)return!0;return!1};function g(){r.steer=r.throttle=0,r.boost=r.held=r.tap=r.grip=r.hand=!1,r.speed=null,m("touchrelease")}function y(){t.clear(),g(),h=!0,M(!1)}function M(b){b!==c&&(c=b,m("timelapse",b))}let _=(b,v,S,E)=>{b.addEventListener(v,S,E),n.push(()=>b.removeEventListener(v,S,E))};_(s,"keydown",b=>{if(b.ctrlKey||b.metaKey||b.altKey||Tw(b))return;let v=kx[b.code],S=Mw[b.code];!v&&!S||(o&&b.preventDefault(),!b.repeat&&(x("keyboard"),v?o&&t.add(b.code):f(S)))}),_(s,"keyup",b=>{t.delete(b.code),b.key==="Shift"&&(t.delete("ShiftLeft"),t.delete("ShiftRight")),b.key==="Meta"&&t.clear()}),_(d,"blur",y),_(u,"visibilitychange",()=>{u.hidden&&y()}),_(s,"wheel",b=>{!o||b.ctrlKey||b.target?.closest?.("[data-scroll]")||(b.preventDefault(),f("zoom",Math.max(-.3,Math.min(.3,b.deltaY*(b.deltaMode===1?33:b.deltaMode===2?400:1)*.001))))},{passive:!1}),_(s,"pointerdown",b=>{b.pointerType==="touch"&&x("touch")},{passive:!0}),_(s,"contextmenu",b=>{o&&b.preventDefault()});function w(){let b=h0(),v=null;for(let k of b)if(k&&k.connected&&(!v||k.mapping==="standard")&&(v=k,k.mapping==="standard"))break;if(!v)return null;let S=k=>v.buttons[k]?.value??0;for(let k in Nx){let I=S(k)>.5;I&&!i[k]&&!h&&(x("gamepad"),f(Nx[k])),i[k]=I}h=!1;let E=Ew(v.axes[0]??0),T=S(15)>.5?.22:S(14)>.5?-.22:0,R=S(7),P=S(6),C=Math.abs(v.axes[3]??0)>.25?v.axes[3]:0;return(E||T||R>.05||P>.05)&&x("gamepad"),C&&f("zoom",C*.02),{steer:E||T,throttle:(R>.04?R:0)-(P>.04?P:0),boost:S(5)>.5,hand:S(4)>.5}}return{touch:r,get enabled(){return o},get device(){return a.device},sample(){let b=w();if(!o)return a.throttle=a.steer=a.brake=0,a.boost=a.hand=!1,a;let v=(p("right")?1:0)-(p("left")?1:0),S=(p("go")?1:0)-(p("back")?1:0),E=l?r:null;return v||p("left")?(a.steer=v,a.analog=!1):b?.steer?(a.steer=b.steer,a.analog=!0):E?.steer?(a.steer=E.steer,a.analog=!0):(a.steer=0,a.analog=a.device!=="keyboard"),a.throttle=Sw(S||b?.throttle||E?.throttle||0),a.brake=0,a.hand=p("hand")||!!b?.hand||!!E?.hand,a.boost=p("boost")||!!b?.boost||!!E?.boost,M(a.boost),a},on(b,v){return e.has(b)||e.set(b,new Set),e.get(b).add(v),()=>e.get(b).delete(v)},fire:f,setTouch(b){l=!!b,b||g()},setEnabled(b){b=!!b,b!==o&&(b||y(),o=b,h=!0)},releaseAll:y,dispose(){y();for(let b of n)b();e.clear()}}}function Ux(s,t){let e=0,i=null,n=0,r=l=>!l.disabled&&l.offsetParent!==null&&l.getClientRects().length;function a(l,c){let h=[...s().querySelectorAll("button,a[href]")].filter(r);if(!h.length)return;let u=document.activeElement;if(!h.includes(u)){h[0].focus();return}let d=u.getBoundingClientRect(),m=d.left+d.width/2,f=d.top+d.height/2,x=null,p=1e9;for(let g of h){if(g===u)continue;let y=g.getBoundingClientRect(),M=y.left+y.width/2-m,_=y.top+y.height/2-f,w=M*l+_*c,b=Math.abs(M*c)+Math.abs(_*l);if(w<6)continue;let v=w+b*2.4;v<p&&(p=v,x=g)}x&&(x.focus(),x.scrollIntoView({block:"nearest"}),x.getAttribute("role")==="radio"&&x.parentElement===u.parentElement&&x.click())}function o(l){e=requestAnimationFrame(o);let c=null;for(let f of h0())if(f?.connected){c=f;break}if(!c)return;let h=f=>c.buttons[f]?.pressed,u=(h(15)?1:0)-(h(14)?1:0)||(Math.abs(c.axes[0])>.55?Math.sign(c.axes[0]):0),d=(h(13)?1:0)-(h(12)?1:0)||(Math.abs(c.axes[1])>.55?Math.sign(c.axes[1]):0),m={a:h(0),b:h(1),m:h(9),d:u||d?`${u},${d}`:""};if(i){if(m.a&&!i.a){let f=document.activeElement;f&&s().contains(f)?f.click():a(0,0)}(m.b&&!i.b||m.m&&!i.m)&&t(m.m&&!i.m),m.d&&(m.d!==i.d||l>n)&&(n=l+(m.d!==i.d?380:130),Math.abs(u)>Math.abs(d)||!d?a(u,0):a(0,d))}i=m}return{start(){i=null,e||(e=requestAnimationFrame(o))},stop(){cancelAnimationFrame(e),e=0}}}function zx(s,t){let e=dt("style",{id:"fauramin-ui"});e.textContent=fx,document.getElementById(e.id)||document.head.append(e);let i=dt("div",{class:"fm"});s.append(i);let n=E=>{E&&(i.style.setProperty("--paint",E.color),i.style.setProperty("--paint-dark",E.dark),i.style.setProperty("--paint-ink",au(E.color)))},r=Sx(t,n),a=Px(t),o=Ix(t),l=Lx(t),c=Dx(t),h={title:r,hud:a,pause:o,complete:l,replay:c};for(let E in h)h[E].el.inert=!0,i.append(h[E].el);let u=dt("button",{type:"button",class:"icon mute",onclick:()=>{t.setMuted(!t.muted),M()}});r.el.append(u);let d='<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/>',m=null,f=null,x=null,p=g();function g(){return{orbits:[],corners:[],stats:null,track:[]}}function y(E){let T=p.track,R=T[T.length-1];if(!E?.working){R&&T.push(null);return}(!R||Math.hypot(E.x-R.x,E.z-R.z)>1.5)&&T.length<12e3&&T.push({x:E.x,z:E.z})}function M(){let E=!!t.muted;E!==m&&(m=E,u.innerHTML=`${d}${E?'<path d="M13 8l4 4M17 8l-4 4"/>':'<path d="M13 7.4q2 2.6 0 5.2M15.4 5.2q3.6 4.8 0 9.6"/>'}</svg>`,u.setAttribute("aria-label",E?"Turn sound on":"Turn sound off"),o.sound(E))}let _=Ux(()=>h[f].el,E=>{f==="pause"?t.resume():f==="replay"?t.endReplay?.():f==="title"&&E&&r.first.click()}),w=matchMedia("(pointer: coarse)").matches;Fe(i,"touching",w),t.input?.on?.("device",E=>Fe(i,"touching",E==="touch")),addEventListener("keydown",E=>{E.code==="Enter"&&!E.repeat&&f&&f!=="hud"&&(!document.activeElement||document.activeElement===document.body)&&(E.preventDefault(),h[f].first?.click())});let b={el:i,get inset(){return h[f]?.el.querySelector(".shelf")?.offsetHeight??0},get screen(){return f},get choice(){return r.choice},show(E){if(!h[E])return;let T=f;f=E,E==="hud"&&(T!=="pause"&&(p=g(),a.reset()),n(x?.sim?.implement?.def??r.selected().i)),T==="hud"&&E!=="hud"&&a.releaseTouch(),E==="title"?r.sync():r.stop(),E==="pause"&&o.sync(x),E==="complete"&&l.sync(x,p);for(let R in h){let P=R===E;h[R].el.classList.toggle("show",P),h[R].el.inert=!P}t.input?.setEnabled?.(E==="hud"),E==="hud"?document.activeElement?.blur?.():h[E].first?.focus({preventScroll:!0}),E==="hud"?_.stop():_.start(),M()},frame(E){x=E,M(),f==="hud"?(E.sim?.implement?.def&&S(E.sim.implement.def),y(E.sim?.implement),a.frame(E)):f==="replay"&&c.frame(E)},event(E){E.type==="orbit"&&pr(E)?p.orbits.push(E.quality??0):E.type==="corner"?p.corners.push(E.quality??0):E.type==="complete"&&(p.stats=E.stats?{...E.stats}:null),f==="hud"&&a.event(E)}},v=null;function S(E){E!==v&&(v=E,n(E))}return b}function xu(s){let t=s>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var u0=(s,t)=>{let e=s.createBuffer(1,t.length,s.sampleRate);return e.copyToChannel(t,0),e};function d0(s,t){let e=0,i=0;for(let r of s)i+=r;i/=s.length;for(let r=0;r<s.length;r++)s[r]-=i,e+=s[r]*s[r];let n=t/Math.sqrt(e/s.length||1);for(let r=0;r<s.length;r++)s[r]*=n;return s}function Ox(s,t,e,i){let n=s.sampleRate,r=xu(i),a=120/t,o=Math.max(4,Math.round(1.7/a)),l=Math.round(o*a*n),c=new Float32Array(l),h=Math.round(.11*n),u=[];for(let x=0;x<6;x++){let p=new Float32Array(h),g=1+(r()-.5)*.07,y=r()*.3,M=0,_=0,w=0;for(let b=0;b<h;b++){let v=b/n,S=1-Math.exp(-v/.0012),E=0;E+=.5*Math.exp(-v/.026)*Math.sin(6.2832*58*g*v+y),E+=(.6+.2*e)*Math.exp(-v/.017)*Math.sin(6.2832*104*g*v),E+=(.75+.5*e)*Math.exp(-v/.0105)*Math.sin(6.2832*193*g*v),E+=(.5+.75*e)*Math.exp(-v/.0075)*Math.sin(6.2832*371*g*v+1),E+=(.16+.5*e)*Math.exp(-v/.0048)*Math.sin(6.2832*720*g*v);let T=r()*2-1;M+=.32*(T-M);let R=2*Math.sin(3.1416*1900/n);_+=R*w,w+=R*(T-_-.35*w),E+=(.5-.1*e)*Math.exp(-v/.0034)*w*.9+(.06+.22*e)*Math.exp(-v/.02)*M,p[b]=E*S}u.push(p)}let d=[1,.9,1.06,.86,1.03,.95],m=o*6,f=l/m;for(let x=0;x<m;x++){let p=d[x%6]*(1+(r()-.5)*(.14-.05*e)),g=Math.round(x*f+(r()-.5)*f*.03+(x%6-2.5)*f*.008),y=u[x*5%6];for(let M=0;M<h;M++){let _=(g+M+l)%l;c[_]+=y[M]*p}}return u0(s,d0(c,.2))}function vu(s,t,e,i){let n=Math.round(t*s.sampleRate),r=Math.round(.12*s.sampleRate),a=xu(i),o=new Float32Array(n+r),l=0,c=0,h=0;for(let d=0;d<n+r;d++){let m=a()*2-1;e==="white"?o[d]=m:e==="brown"?(l=l*.996+m*.06,o[d]=l):(l=.99765*l+m*.099,c=.963*c+m*.2965,h=.57*h+m*1.0527,o[d]=l+c+h+m*.1848)}let u=o.slice(0,n);for(let d=0;d<r;d++){let m=d/r;u[d]=o[d]*Math.sqrt(m)+o[n+d]*Math.sqrt(1-m)}return u0(s,d0(u,.2))}function Bx(s,t,e){let i=s.sampleRate,n=Math.round(t*i),r=xu(e),a=new Float32Array(n);for(let o=0;o<t*330;o++){let l=r()<.09,c=l?130+r()*190:420+r()*r()*2600,h=l?.014+r()*.012:.0015+r()*.005,u=(l?1.5:.75)*r()**1.6,d=Math.floor(r()*n),m=Math.round(h*6*i),f=r();for(let x=0;x<m;x++){let p=x/i;a[(d+x)%n]+=u*Math.exp(-p/h)*(Math.sin(6.2832*c*p)*(1-f*.6)+(r()*2-1)*f)}}return u0(s,d0(a,.2))}function Hx(s){let t=s.sampleRate,e=Math.round(1.5*t),i=s.createBuffer(2,e,t);for(let n=0;n<2;n++){let r=xu(91+n),a=i.getChannelData(n),o=0;for(let l=0;l<e;l++){let c=l/t;o+=(.34-.2*(c/1.5))*(r()*2-1-o),a[l]=c<.012?0:o*Math.exp(-c/.33)*.5}for(let l of[.031,.067,.113])a[Math.round((l+n*.004)*t)]+=.22}return i}var Aw=750,Rw=2150,Rs=[800,1300,2e3],li=(s,t=0,e=1)=>s<t?t:s>e?e:s,Cw=(s,t,e)=>s+(t-s)*e,Pw=[0,2,4,7,9],Ui=s=>293.66*2**((Pw[(s%5+5)%5]+12*Math.floor(s/5))/12);function Vx(s={}){let t=s.ctx??null,e=null,i=!1,n=!1,r=0,a=0,o=0,l=.5,c=0,h=0,u=0,d=0,m=0,f=-1,x=new WeakMap;function p(A,D,F=.06){let q=x.get(A);q!==void 0&&Math.abs(q-D)<Math.max(1e-4,Math.abs(D)*.004)||(x.set(A,D),A.setTargetAtTime(D,t.currentTime,F))}let g=(A,D)=>{let F=t.createGain();return F.gain.value=A,D&&F.connect(D),F},y=(A,D,F,q,B)=>{let X=t.createBiquadFilter();return X.type=A,X.frequency.value=D,X.Q.value=F,B!=null&&(X.gain.value=B),q&&X.connect(q),X},M=(A,D,F=0)=>{let q=t.createBufferSource();return q.buffer=A,q.loop=!0,q.connect(D),q.start(0,F),q};function _(){let A=t.createWaveShaper(),D=new Float32Array(1025);for(let mt=0;mt<=1024;mt++){let St=mt/512-1,Rt=Math.abs(St);D[mt]=Math.sign(St)*(Rt<.7?Rt:.7+.22*Math.tanh((Rt-.7)/.22))}A.curve=D,A.connect(t.destination);let F=t.createDynamicsCompressor();F.threshold.value=-12,F.knee.value=9,F.ratio.value=10,F.attack.value=.004,F.release.value=.22,F.connect(A);let q=y("highpass",42,.7,F),B=g(0,q),X=t.createConvolver();X.normalize=!1,X.buffer=Hx(t),X.connect(g(.16,B));let O=g(0,B),U=g(1,B),Z=g(1,B),nt=g(.62,B),Y=g(.42,B),st=g(1,B);nt.connect(g(.35,X)),Y.connect(g(.9,X)),O.connect(g(.12,X));let xt=y("lowpass",900,.5,O),Et=y("peaking",260,.9,xt,4),lt=y("lowshelf",110,.7,Et,0),ct=[];Rs.forEach((mt,St)=>{for(let Rt of[0,1]){let Dt=g(0,lt);ct.push({r:mt,i:St,L:Rt,g:Dt,s:M(Ox(t,mt,Rt?.95:.12,11+St*7+Rt*3),Dt,St*.13)})}});let _t=vu(t,2.3,"white",5),yt=vu(t,3.7,"pink",6),Ut=vu(t,4.3,"brown",7),kt=Bx(t,3.1,8),It=g(0,O),Ot=t.createOscillator();Ot.type="sine",Ot.connect(It),Ot.start();let zt=y("bandpass",2400,9,g(1.4,It));M(_t,zt);let Nt=g(0,O),ot=y("bandpass",700,.8,Nt);M(yt,ot,1.1);let At=g(0,U),bt=y("lowpass",130,.8,At);M(Ut,bt);let G=g(0,U),Ct=y("lowpass",1500,.4,y("highpass",170,.4,G)),Mt=M(kt,Ct),wt=g(0,U),pt=y("bandpass",620,.7,wt);M(yt,pt,.6);let Ft=g(0,U),Pt=y("bandpass",4300,.6,Ft);M(_t,Pt,.9);let Lt=g(0,U),V=y("bandpass",240,1.1,Lt),L=g(0,U),j=y("bandpass",1500,.8,L),K=t.createOscillator(),rt=g(0,null);M(Ut,V,1.3),M(kt,j,.7),K.type="triangle",K.frequency.value=17,K.connect(rt),rt.connect(Lt.gain),K.start();let ht=g(0,Z),ut=y("bandpass",520,1.3,ht),J=[1,2.004,3.01].map((mt,St)=>{let Rt=t.createOscillator();return Rt.type=St?"triangle":"sawtooth",Rt.frequency.value=220*mt,Rt.connect(g([.5,.45,.2][St],ut)),Rt.start(),{o:Rt,m:mt}}),H=g(0,Z),Q=y("bandpass",2900,1.2,H);M(_t,Q,1.4);let at=g(0,st),W=y("lowpass",420,.3,y("highpass",90,.4,at));M(yt,W,2);let it=g(0,st);M(yt,y("bandpass",2600,.5,it),.3),e={master:B,engine:O,tone:xt,chest:lt,layers:ct,whG:It,whistle:Ot,whB:zt,intakeG:Nt,intake:ot,rumG:At,rum:bt,tearG:G,tear:Ct,crumb:Mt,ripG:wt,rip:pt,strawG:Ft,skidG:Lt,skid:V,gritG:L,grit:j,chat:K,chatG:rt,pumpG:ht,pumpF:ut,pump:J,hissG:H,windG:at,wind:W,leafG:it,fx:nt,bells:Y,amb:st,white:_t,pink:yt},B.gain.setTargetAtTime(i?0:.56,t.currentTime,.25),o=t.currentTime+1.5}let w=(A,D,F,q,B)=>{A.gain.setValueAtTime(1e-4,D),A.gain.linearRampToValueAtTime(q,D+F),A.gain.exponentialRampToValueAtTime(1e-4,D+F+B)};function b(A,D,F,q,B,{type:X="sine",to:O,a:U=.002,glide:Z=B}={}){let nt=t.createOscillator(),Y=g(0,A);nt.type=X,nt.frequency.setValueAtTime(F,D),O&&nt.frequency.exponentialRampToValueAtTime(O,D+Z),w(Y,D,U,q,B),nt.connect(Y),nt.start(D),nt.stop(D+U+B+.05)}function v(A,D,F,q,B,X,O,{to:U,a:Z=.001,src:nt=e.white}={}){let Y=t.createBufferSource(),st=g(0,A),xt=y(F,q,B,st);Y.buffer=nt,Y.loop=!0,U&&(xt.frequency.setValueAtTime(q,D),xt.frequency.exponentialRampToValueAtTime(U,D+O)),w(st,D,Z,X,O),Y.connect(xt),Y.start(D,Math.random()*1.5),Y.stop(D+Z+O+.05)}let S=(A,D,F=1)=>[187,331,524,811,1290,2070].forEach((q,B)=>b(e.fx,A,q*F*(1+(Math.random()-.5)*.02),D*[.2,.17,.12,.08,.05,.03][B],[.5,.42,.3,.22,.15,.09][B]));function E(A,D=1){b(e.fx,A,128,.85*D,.24,{to:44,glide:.12}),v(e.fx,A,"lowpass",1100,.7,.5*D,.07),S(A,D),v(e.fx,A+.075,"bandpass",1500,2,.13*D,.05),S(A+.082,D*.3,1.13),v(e.fx,A+.15,"bandpass",1900,3,.06*D,.04)}function T(A){b(e.fx,A,86,.95,.3,{to:36,glide:.16}),v(e.fx,A,"lowpass",340,.6,.75,.16,{src:e.pink}),v(e.fx,A+.03,"bandpass",700,.6,.35,.28,{src:e.pink,a:.03}),S(A,.16,.8)}function R(A,D,F=1,q=.7){b(e.bells,A,D,.34*F,q),b(e.bells,A,D*2.001,.07*F,q*1.5,{a:.006}),b(e.bells,A,D*3.93,.1*F,q*.28),b(e.bells,A,D*9.2,.03*F,.05),v(e.bells,A,"bandpass",1300,1.5,.12*F,.018)}function P(A){let D=2+Math.floor(Math.random()*4),F=2500+Math.random()*1900,q=Math.random()>.5,B=.006+Math.random()*.009,X=t.createStereoPanner();X.pan.value=Math.random()*1.6-.8,X.connect(e.amb),C(X,D*.2+1);for(let O=0;O<D;O++)b(X,A+O*(.09+Math.random()*.05),F*(1+.05*O),B,.06+Math.random()*.05,{to:F*(q?1.28:.78),a:.012})}let C=(A,D)=>{s.ctx||setTimeout(()=>A.disconnect(),D*1e3)};function k(A,D){let F=t.currentTime,q=fu(D),B=A.type;if(B==="line"&&(r=A.streak??(q>=2?r+1:0)),B==="line"||B==="orbit"&&!pr(A)){if(B==="line"&&du(r)){[0,2,4].forEach((U,Z)=>R(F+Z*.085,Ui(U+2),.75)),R(F+.27,Ui(7),.5,1.3);return}q>=2&&F-f>.9&&(f=F,R(F,Ui(a++%5),q===3?.26:.17,.4));return}if(B==="drift"){if(q<2)return;b(e.bells,F,Ui(0)/2,.16,.3,{to:Ui(2),glide:.16,type:"triangle",a:.02}),R(F+.17,Ui(4),q===3?1:.5),q===3&&R(F+.3,Ui(7),.6,1.3);return}if(!q)return;let X=Math.min(4,Math.floor(r/5)),O=q===3?1:.5;R(F,Ui(X),O),q>=2&&R(F+.085,Ui(X+2),O),B==="orbit"&&q>=2&&R(F+.18,Ui(X+4),O,1),q===3&&R(F+(B==="corner"?.17:.3),Ui(X+5),.5,1.3)}function I(A){[[0,4],[.17,3],[.34,2],[.62,4],[.79,5],[.96,7],[1.36,9]].forEach(([D,F],q)=>R(A+D,Ui(F),q===6?1.05:.85,q===6?2:.8));for(let[D,F]of[[.05,146.83],[.05,220],[1.36,146.83],[1.36,220],[1.36,369.99]])b(e.bells,A+D,F,.13,D>1?2.6:1.3,{a:.09,type:"triangle"})}let N={get context(){return t},unlock(){if(!t){let A=globalThis.AudioContext??globalThis.webkitAudioContext;if(!A)return;try{t=new A({latencyHint:"interactive"})}catch{return}}e||_(),!n&&t.state==="suspended"&&t.resume&&!s.ctx&&t.resume().catch(()=>{})},frame(A){if(!e||n)return;let D=t.currentTime,F=li(D-m,0,.1);if(F<.012)return;m=D;let q=A.mode==="title"||A.mode==="complete",B=A.mode==="complete",X=B?0:Math.abs(A.v||0),O=li(((A.timeScale||1)-1)/3),U=A.working&&!B&&X>.15,Z=(It,Ot,zt)=>It+(Ot-It)*(1-Math.exp(-F/zt));u=Z(u,B?0:li(A.rpm||0),.07),h=Z(h,B?0:li(A.load||0,0,1.4),.1),c=Z(c,li(u*(.35+.75*h)),h>c?.55:.3),d=Z(d,A.unfolding&&!B?1:0,A.unfolding?.12:.06);let nt=Cw(Aw,Rw,u)*(1+.04*O),Y=li(h),st=nt<=Rs[1]?li((nt-Rs[0])/(Rs[1]-Rs[0])):1+li((nt-Rs[1])/(Rs[2]-Rs[1]));for(let It of e.layers){let Ot=li(1-Math.abs(st-It.i)),zt=Math.sin(Ot*1.5708)*(It.L?Math.sin(Y*1.5708):Math.cos(Y*1.5708));p(It.g.gain,zt,.05),p(It.s.playbackRate,nt/It.r,.04)}let xt=li(h-.55,0,.6)*li(1.15-u);p(e.engine.gain,(q?.4:1)*(.17+.12*u+.13*Y+.03*O)),p(e.tone.frequency,900+700*u+1900*Y+600*O),p(e.chest.gain,8*xt-1,.12),p(e.whistle.frequency,1500+2300*c,.08),p(e.whB.frequency,1500+2300*c,.08),p(e.whG.gain,.03*c*c,.08),p(e.intake.frequency,420+700*u),p(e.intakeG.gain,.05+.16*u*(.4+.6*Y));let Et=li(X/9.5,0,1.3),lt=Math.sqrt(li((A.width||10)/16,.2,1.5)),ct=U?Et**.7*lt:0,_t=1+.45*O,yt=q?.45:1;p(e.rumG.gain,yt*((U?.42*ct:.12*Et)*_t),.09),p(e.rum.frequency,95+70*Et+40*O),p(e.tearG.gain,yt*.76*ct*_t,.05),p(e.tear.frequency,900+1500*Et+1600*O),p(e.crumb.playbackRate,.72+.36*Math.min(1,Et)+.14*O),p(e.ripG.gain,yt*.36*ct*_t,.06),p(e.rip.frequency,420+330*Et+220*O),p(e.strawG.gain,yt*(.05*ct+.012*Et)*(1+O),.06);let Ut=(B||q?0:li(A.slide||0))*Math.min(1,Et*1.5);p(e.skidG.gain,1.5*Ut,.05),p(e.chatG.gain,.55*Ut,.05),p(e.gritG.gain,.55*Ut,.05),p(e.skid.frequency,170+190*Et+60*Ut,.08),p(e.grit.frequency,1050+900*Et,.08),p(e.chat.frequency,(A.tracks?26:13)+8*Et,.1);let kt=205+120*u+46*d;for(let It of e.pump)p(It.o.frequency,kt*It.m,.09);p(e.pumpF.frequency,kt*2.3,.09),p(e.pumpG.gain,yt*.26*d,.04),p(e.hissG.gain,yt*.06*d,.04),l+=(Math.random()-.5)*F*.9+(.5-l)*F*.25,l=li(l,.1,1),p(e.windG.gain,(.07+.13*l)*(1+.9*O+.3*Et),.3),p(e.wind.frequency,260+330*l+420*O,.3),p(e.leafG.gain,.012+.02*l*l,.4),D>o&&(o=D+1.8+Math.random()*5.5,O<.3&&P(D+.02))},event(A){if(!e||n||!A)return;let D=t.currentTime,F=li(A.quality??0);switch(A.type){case"unfold-start":v(e.fx,D,"bandpass",2300,2,.3,.03),S(D,.22,1.5);break;case"wing-down":E(D,.9+Math.random()*.15);break;case"unfold-done":b(e.fx,D+.05,96,.4,.16,{to:60});break;case"fold-done":E(D,.5);break;case"lower":T(D);break;case"lift":v(e.hissG,D,"bandpass",1800,1,1.6,.3,{a:.05}),b(e.fx,D,190,.07,.38,{to:265,type:"triangle",a:.05}),S(D+.36,.12,.9);break;case"soil-enter":v(e.fx,D,"bandpass",480,.5,.5,.35,{a:.02,src:e.pink}),b(e.fx,D,64,.4,.22,{to:42});break;case"soil-exit":v(e.fx,D,"bandpass",900,.6,.16,.22,{a:.02,to:500,src:e.pink});break;case"line":case"corner":case"orbit":case"drift":k(A,F);break;case"bump":{r=0;let q=li((A.speed??2)/5,.2,1);E(D,.55*q),v(e.fx,D+.02,"bandpass",2700,9,.9*q,.42,{to:1250,a:.03}),v(e.fx,D+.05,"bandpass",3900,14,.6*q,.3,{to:2300,a:.04});break}case"bite":{let q=li((A.speed??6)/9,.3,1);b(e.fx,D,92,.6*q,.2,{to:48,glide:.1}),v(e.fx,D,"bandpass",420,.7,.45*q,.16,{src:e.pink});break}case"flip":v(e.fx,D,"bandpass",2100,2,.22,.04),E(D+1.45,.6);break;case"milestone":R(D,Ui(0),.8,1),R(D+.14,Ui(3),.8,1.2);break;case"complete":I(D+.25);break}},setMuted(A){i=!!A,e&&e.master.gain.setTargetAtTime(i?0:.56,t.currentTime,.04)},suspend(){n=!0,t&&!s.ctx&&t.suspend().catch(()=>{})},resume(){n=!1,e&&t&&!s.ctx&&t.resume().catch(()=>{})},dispose(){t&&!s.ctx&&t.close().catch(()=>{}),t=e=null}};if(!s.ctx&&typeof addEventListener=="function"){let A=()=>{if(N.unlock(),t?.state==="running"||e)for(let D of["pointerdown","keydown"])removeEventListener(D,A,!0)};for(let D of["pointerdown","keydown"])addEventListener(D,A,!0)}return N}var Zo=Math.PI/180;function Iw({vfov:s,horizon:t,line:e,frac:i,aspect:n}){let r=Math.tan(s*Zo/2),a=Math.atan((.5-t)*2*r),o=16/(i*2*r*n),l=Math.atan((e-.5)*2*r),c=o/Math.cos(l);return{up:c*Math.sin(a+l),back:c*Math.cos(a+l)+2.4,pitch:a/Zo,fov:s}}var Cs=(s,t,e)=>s+(t-s)*e;function Lw(s){let t=Math.min(1,Math.max(0,(s-.6)/.9));return Iw({vfov:Cs(110,84,t),horizon:Cs(.2,.17,t),line:.53,frac:Cs(.405,.215,t),aspect:s})}var Yo=[{id:"clip",lag:.055,rig:Lw},{id:"near",lag:.09,rig:()=>({back:15,up:8,fov:68,pitch:24})},{id:"drone",lag:.12,rig:()=>({back:6,up:46,fov:60,pitch:82})}],ga={w:11,zeta:.5,kick:9,max:9},Qn=(s,t,e,i)=>e<=0?t:t+(s-t)*Math.exp(-i/e),f0=s=>Math.atan2(Math.sin(s),Math.cos(s)),yu=class{constructor(t){this.camera=t,this.mode=0,this.zoom=1,this.zoomT=1,this.yaw=0,this.back=20,this.up=17.8,this.fov=110,this.pitch=40,this.kick=0,this.dip=0,this.dipV=0,this.dodge=new Bt,this.t=0,this.obstacles=[],this.cine=0,this.cineT=0,this.reveal=0,this.revealT=0,this.revealGoal=null,this.revealYaw=0,this.bounds=null,this.revealPos=new $,this.revealQ=new We,this.e=new ci(0,0,0,"YXZ")}cycle(){return this.mode=(this.mode+1)%Yo.length,Yo[this.mode].id}addZoom(t){this.zoomT=Math.min(1.7,Math.max(.45,this.zoomT*Math.exp(t)))}snap(t){this.yaw=t.look??t.yaw;let e=Yo[this.mode].rig(this.aspect??1.6);this.back=e.back,this.up=e.up,this.fov=e.fov,this.pitch=e.pitch,this.zoom=this.zoomT,this.dodge.set(0,0)}setField(t){let e=1/0,i=-1/0,n=1/0,r=-1/0;for(let[a,o]of t)e=Math.min(e,a),i=Math.max(i,a),n=Math.min(n,o),r=Math.max(r,o);this.bounds={x:(e+i)/2,z:(n+r)/2,hx:(i-e)/2,hz:(r-n)/2},this.reveal=this.revealT=0}startReveal(){this.revealT||(this.revealT=1,this.revealGoal=null)}endReveal(t){this.revealT=0,t&&(this.reveal=0)}thump(t){this.dipV=Math.max(-ga.max,this.dipV-t*ga.kick)}update(t,e,{boost:i=0,aspect:n=1,reduced:r=!1,visible:a=1}={}){this.t+=e;let o=this.camera,l=Yo[this.mode].lag;this.aspect=n;let c=Yo[this.mode].rig(n);this.back=Qn(this.back,c.back,.25,e),this.up=Qn(this.up,c.up,.25,e),this.fov=Qn(this.fov,c.fov,.25,e),this.pitch=Qn(this.pitch,c.pitch,.25,e),this.zoom=Qn(this.zoom,this.zoomT,.12,e),this.kick=Qn(this.kick,i,.3,e),this.yaw=this.yaw+f0((t.look??t.yaw)-this.yaw)*(1-Math.exp(-e/(l/(1+i*3)))),this.cine=Qn(this.cine,this.cineT,.9,e);let h=this.yaw+this.cine*(.6+.22*Math.sin(this.t*.09)),u=Cs(this.back*this.zoom,19,this.cine),d=Cs(this.up*this.zoom,7,this.cine),m=t.x+Math.sin(h)*u,f=t.z+Math.cos(h)*u,x=0,p=0;for(let w of this.obstacles){let b=m-w.x,v=f-w.z,S=Math.hypot(b,v)||.001,E=5;if(S<E){let T=(1-S/E)**2*E,R=Math.cos(h),P=-Math.sin(h),C=b*R+v*P>=0?1:-1;x+=R*C*T,p+=P*C*T}}this.dodge.x=Qn(this.dodge.x,x,.12,e),this.dodge.y=Qn(this.dodge.y,p,.12,e),m+=this.dodge.x,f+=this.dodge.y;for(let w=Math.min(e,.1);w>1e-6;w-=1/120){let b=Math.min(w,.008333333333333333);this.dipV+=(-ga.w*ga.w*this.dip-2*ga.zeta*ga.w*this.dipV)*b,this.dip+=this.dipV*b}let g=r?0:this.dip*(1-this.cine);o.position.set(m,d+g*d/17,f);let y=(Cs(this.pitch,13,this.cine)-g*.9)*Zo;o.rotation.set(-y,h,0,"YXZ");let M=Cs(this.fov,n>1?58:74,this.cine)+this.kick*3;this.reveal=this.revealT?Math.min(1,this.reveal+e/(r?.01:3.6)):Math.max(0,this.reveal-e/.9);let _=M;if(this.reveal>0&&this.bounds){let w=this.bounds,b=this.reveal*this.reveal*this.reveal*(this.reveal*(6*this.reveal-15)+10),v=50*Zo,S=50,E=Math.tan(S*Zo/2),T=(A,D)=>Math.max(A/(E*n)+D*Math.cos(v),D*Math.sin(v)/(E*a)+D*Math.cos(v)*.35)*1.05+6;if(this.revealGoal===null){let A=1e9;for(let D=-2;D<2;D++){let F=D*Math.PI/2+.2,q=Math.abs(D%2)===1,B=(q?T(w.hz,w.hx):T(w.hx,w.hz))+Math.abs(f0(F-this.yaw))*6;B<A&&(A=B,this.revealGoal=F)}}r||(this.revealGoal+=e*.02),this.revealYaw=this.yaw+f0(this.revealGoal-this.yaw);let R=this.revealYaw,P=Math.sin(R),C=Math.cos(R),k=Math.abs(C)*w.hx+Math.abs(P)*w.hz,I=Math.abs(P)*w.hx+Math.abs(C)*w.hz,N=T(k,I);this.revealPos.set(w.x+P*N*Math.cos(v),N*Math.sin(v),w.z+C*N*Math.cos(v)),this.revealQ.setFromEuler(this.e.set(-v,R,0)),o.position.lerp(this.revealPos,b),o.quaternion.slerp(this.revealQ,b),_=Cs(M,S,b)}(Math.abs(o.fov-_)>.001||o.aspect!==n)&&(o.fov=_,o.aspect=n,o.updateProjectionMatrix()),o.updateMatrixWorld()}};var Dw=.72,vn=1/120,p0=4,kw=1.25,Nw=.35,Fw=24,Ps=new URLSearchParams(location.search),_u=(s,t)=>s.find(e=>e.id===t)??s[0],Un={get(s,t){try{return JSON.parse(localStorage.getItem("fauramin."+s))??t}catch{return t}},set(s,t){try{localStorage.setItem("fauramin."+s,JSON.stringify(t))}catch{}}},ts=(s,t,e)=>s+(t-s)*e,Gx=(s,t,e)=>s+Math.atan2(Math.sin(t-s),Math.cos(t-s))*e;function Uw(){let s=document.getElementById("view"),t;try{t=new ah({canvas:s,antialias:!0,powerPreference:"high-performance"})}catch{document.getElementById("fatal").style.display="grid";return}let e=matchMedia("(prefers-reduced-motion: reduce)").matches,i=new Ei(62,1,.5,6e3),n=new yu(i),r=Fx(window),a=Vx(),o=Ps.get("quality")??Un.get("quality",matchMedia("(pointer: coarse)").matches?"low":"high"),l=Un.get("muted",!1),c=Un.get("assist","soft"),h=Un.get("touch","simple"),u=new Lh,d=()=>h==="simple"&&r.device==="touch"&&!b&&!v&&!D,m={fieldId:Ps.get("field")??Un.get("field","windrow"),tractorId:Ps.get("tractor")??"verdant",implementId:Ps.get("implement")??"talon16"},f,x,p,g,y,M,_,w,b=null,v=null,S="title",E=0,T=0,R=1,P=!1,C=0,k=60,I=1,N=0,A=!1,D=null,F=0,q=0,B=new $,X={x:0,z:0,yaw:0,v:0,look:0},O=-1,U={on:!1,seen:!1,id:null,idle:0,area:0,dist:0,angle:0,sx:.5,sy:.5,p:new $,v:new $};function Z(){for(let H of[p,x,M,_,g,y])H?.dispose?.()}function nt(){Z();let H=_u(ch,m.fieldId),Q=_u(Jd,m.tractorId),at=_u(jd,m.implementId);w=new Lo({fieldDef:H,tractorDef:Q,implementDef:at}),w.assist.mode=c,f=new Os,x=Xg({renderer:t,scene:f,fieldDef:H,quality:o}),p=Mg({renderer:t,scene:f,fieldSim:w.field,fieldDef:H,quality:o}),g=ux({scene:f,quality:o}),y=dx({scene:f,quality:o}),M=Wf(Q),_=Zf(at,Q),f.add(M.group,_.group),n.obstacles=H.obstacles,n.setField(H.polygon),v=null,O=-1,U.id=null,E=0,u.reset(),ct()}function Y(H){O<0||S!=="play"||(O+=H,(A||O>.9)&&n.startReveal(),(A||O>6.4)&&st())}function st(){O=-1,n.startReveal(),_t("complete")}let xt=()=>{S==="play"&&O>1.2&&st()};function Et(H,Q){let at=H.field,W=H.implement;if(U.on=!1,U.idle=H.score.stats.area>U.area+.001?0:U.idle+Q,U.area=H.score.stats.area,S!=="play"||v||H.finished||at.progress<.9||U.idle<1)return U;let it=null,mt=1e9;for(let Rt of at.remainingPatches()){let Dt=(Rt.maxX-Rt.minX)*(Rt.maxZ-Rt.minZ),Wt=Dt<Rt.area*3+4,Tt=Wt?Math.max(Rt.minX,Math.min(Rt.maxX,W.x)):Rt.x,ee=Wt?Math.max(Rt.minZ,Math.min(Rt.maxZ,W.z)):Rt.z,qt=Math.hypot(Tt-W.x,ee-W.z)*(U.id&&Math.hypot(Rt.x-U.id.x,Rt.z-U.id.z)<3?.7:1);qt<mt&&(mt=qt,it={x:Tt,z:ee,id:Rt})}if(!it)return U;U.id={x:it.id.x,z:it.id.z},U.dist=Math.hypot(it.x-W.x,it.z-W.z),U.on=U.dist>W.def.width*.75,U.p.set(it.x,1.2,it.z).project(i),U.v.set(it.x,1.2,it.z).applyMatrix4(i.matrixWorldInverse);let St=U.v.z<0&&Math.abs(U.p.x)<.88&&U.p.y<.62&&U.p.y>-.6;return i.getWorldDirection(U.v),U.angle=Math.atan2(it.x-X.x,-(it.z-X.z))-Math.atan2(U.v.x,-U.v.z),U.seen=St,U.sx=(U.p.x+1)/2,U.sy=(1-U.p.y)/2,U}function lt(){return v??w}function ct(){let H=lt().vehicle;n.snap({x:H.x,z:H.z,yaw:H.yaw})}function _t(H){S=H,n.cineT=H==="title"?1:0,Ot.show(H==="play"?"hud":H),r.setTouch?.(H==="play"),H==="pause"?a.suspend():a.resume(),kt(H==="play"||H==="replay")}let yt=null,Ut=!1;function kt(H){Ut=H,H?!yt&&navigator.wakeLock&&r.device==="touch"&&!document.hidden&&navigator.wakeLock.request("screen").then(Q=>{if(!Ut)return Q.release();yt=Q,Q.addEventListener("release",()=>{yt===Q&&(yt=null)})}).catch(()=>{}):(yt?.release?.().catch(()=>{}),yt=null)}let It={tractors:Jd,implements:jd,fields:ch,input:r,choice:m,get quality(){return o},get muted(){return l},get assist(){return c},get touchMode(){return h},preview(H){m={...m,...H},It.choice=m,nt(),b=Do(w),n.cine=1},start(H={}){m={...m,...H},It.choice=m,Un.set("field",m.fieldId),a.unlock(),nt(),b=Ps.has("auto")?Do(w):null,P=!1,R=1,_t("play"),n.cine=e?0:.7,s.focus?.()},resume(){S==="pause"&&_t("play")},pause(){S==="play"&&_t("pause")},restart(){It.start()},menu(){P=!1,It.preview({}),_t("title")},setAssist(H){c=H,Un.set("assist",H),w.assist.mode=H},setTouchMode(H){h=H,Un.set("touch",H),r.releaseAll(),w.implement.targetUnfold&&w.vehicle.dist>1&&(u.started=!0)},setQuality(H){o=H,Un.set("quality",H)},setMuted(H){l=H,Un.set("muted",H),a.setMuted(H)},replay(){n.endReveal(!0),v=w.makeReplay(),p.reset(),g.reset(),E=0,ct(),_t("replay")},endReplay(){zt()}},Ot=zx(document.getElementById("ui"),It);a.setMuted(l);function zt(){if(v){for(;!v.finished;)v.step(vn),v.strokes.length>2e3&&Nt(v,!0);Nt(v,!0),p.syncFromSim?.(),v=null,n.startReveal(),_t("complete")}}function Nt(H,Q){if(H.strokes.length){if(Q)p.paintMany(H.strokes,{dry:!0});else for(let at of H.strokes)p.paint(at);H.strokes.length=0}}let ot=()=>S==="play";r.on("fold",()=>ot()&&w.implement.toggleFold()),r.on("lower",()=>ot()&&w.implement.toggleLower()),r.on("lower",xt),r.on("thumb",xt),s.addEventListener("pointerdown",xt),addEventListener("keydown",H=>{H.code!=="Enter"||H.repeat||S!=="play"||O<=1.2||(H.preventDefault(),H.stopImmediatePropagation(),xt())}),r.on("cruise",()=>{ot()&&(P=!P)}),r.on("camera",()=>{(S==="play"||S==="replay")&&n.cycle()}),r.on("assist",()=>{ot()&&It.setAssist({off:"soft",soft:"gps",gps:"off"}[c])}),r.on("reset",()=>{ot()&&(w.vehicle.reset(w.field.def?.start??_u(ch,m.fieldId).start),w.implement.reset(w.vehicle),ct())}),r.on("pause",()=>{S==="play"?It.pause():S==="pause"?It.resume():S==="replay"&&zt()}),r.on("mute",()=>It.setMuted(!l)),r.on("zoom",H=>{(S==="play"||S==="replay")&&n.addZoom(H)}),addEventListener("blur",()=>{S==="play"&&!A&&It.pause()});let At={throttle:0,steer:0,brake:0,hand:!1,boost:!1,analog:!1};function bt(H){if(At.pilot=!1,D)return Object.assign(At,{throttle:0,steer:0,brake:0,hand:!1,boost:!1,analog:!1},D);if(b&&!v)return Object.assign(At,{boost:!1,hand:!1,brake:0,analog:!0},b.controls(H));if(d())return r.sample(),P=!1,Object.assign(At,u.controls(r.touch,w,H)),r.touch.tap=!1,At;let Q=r.sample();return Object.assign(At,Q),P&&(Q.throttle<-.1||Q.brake>.1?P=!1:At.throttle=1),At}function G(H){let Q=lt(),at=1;if(S==="replay")at=Math.max(6,w.time/Fw);else if(b)at=S==="play"?Number(Ps.get("speed")??1):1;else if(S==="play"){let it=bt(H*R);C=Math.abs(it.steer)>.3&&!w.assist.state.engaged?Nw:C-H,at=d()?u.pace:it.boost&&!w.vehicle.loose?C>0?kw:p0:1}R=ts(R,at,1-Math.exp(-H/(at<R?.09:.18))),E+=H*R;let W=Math.min(Math.floor(E/vn),S==="replay"?2400:240);for(E-=W*vn,E>vn*4&&(E=0);W-- >0&&!Q.finished;)v?v.step(vn):(b&&bt(vn),w.step(At,vn));Nt(Q);for(let it of Q.events)L(it,Q);Q.events.length=0,v?.finished&&(n.revealT?n.reveal>=1&&zt():(Nt(v,!0),p.syncFromSim?.(),n.startReveal()))}function Ct(H,Q,at){if(H.type==="lower")n.thump(.55*at),M.jolt(.95*at,.42*at);else if(H.type==="lift")n.thump(-.12*at),M.jolt(-.3*at,-.25*at);else if(H.type==="wing-down"){let W=H.section[0]==="R"?1:-1,it=at*Math.min(1.2,.5+(H.speed??1)*.25);n.thump(.4*it),M.jolt(.35*it,0,W*.3*it),_.jolt(W*.5*it,.5*it)}}let Mt=0;function wt(H){let Q=H.loose&&Math.abs(H.slide)>.2?Math.sign(H.slide):0;Q!==Mt&&((S==="play"||S==="replay")&&(Q?(M.jolt(.12,.1,-Q*.55),n.thump(.12)):(M.jolt(.45,-.3,Mt*.4),n.thump(.3),v||a.event({type:"bite",speed:H.v}))),Mt=Q)}function pt(H,Q){let at=Q.implement,W=at.flatSegments(),it=Math.cos(at.yaw),mt=-Math.sin(at.yaw),St=(H.x-at.x)*it+(H.z-at.z)*mt>=0?1:-1,Rt=St>0?W[W.length-1].b:W[0].a,Dt={yaw:at.yaw,tipX:at.x+it*Rt,tipZ:at.z+mt*Rt,side:St,quality:H.quality};if(H.type==="orbit")return Dt.radius=w.fieldDef.obstacles[H.pole].keepR,Dt;let Wt=w.fieldDef.polygon,Tt=Wt.findIndex(([ee,qt])=>Math.hypot(ee-H.x,qt-H.z)<.1);return Tt<0||(Dt.edges=[Wt[(Tt+1)%Wt.length],Wt[(Tt+Wt.length-1)%Wt.length]].map(([ee,qt])=>{let Ht=Math.hypot(ee-H.x,qt-H.z);return[(ee-H.x)/Ht,(qt-H.z)/Ht]})),Dt}let Ft=1,Pt=0,Lt=0;function V(H){let Q=H.score.stats,at=Q.area-Pt,W=Q.overlapArea-Lt;return Pt=Q.area,Lt=Q.overlapArea,at<0||W<0?Ft=1:at+W>0&&(Ft=ts(Ft,at/(at+W),.3)),Ft}function L(H,Q){if(S==="title")return;v||(Ot.event(H),a.event(H));let at=Q.implement,W=Math.min(1.25,.55+at.def.width/32);if(v||Ct(H,at,W),H.type==="lower")g.burst("drop",at.x,at.z,{yaw:at.yaw,width:at.def.width});else if(H.type==="lift")g.burst("lift",at.x,at.z);else if(H.type==="wing-down"){let it=at.def.sections.find(mt=>mt.id===H.section);it&&g.burst("shake",at.x,at.z,{yaw:at.yaw,a:it.a,b:it.b})}else H.type==="bump"?n.thump(Math.min(1,H.speed/6)):(H.type==="corner"||H.type==="orbit"||H.type==="drift")&&H.quality>.85?g.burst("perfect",H.x,H.z,pt(H,Q)):H.type==="complete"&&!v&&(p.syncFromSim?.(),g.burst("complete",Q.vehicle.x,Q.vehicle.z,{polygon:w.fieldDef.polygon}),p.setHighlight?.(null),O=0)}function j(H){T+=H,Y(H),S!=="pause"&&S!=="complete"&&G(H);let Q=lt(),at=Q.vehicle,W=Q.implement,it=Math.min(1,E/vn),mt=at.prev??at,St=W.prev??W;X.x=ts(mt.x,at.x,it),X.z=ts(mt.z,at.z,it),X.yaw=Gx(mt.yaw,at.yaw,it),X.v=at.v,X.look=X.yaw-Dw*ts(mt.slide??0,at.slide??0,it),M.group.position.set(X.x,0,X.z),M.group.rotation.y=X.yaw;let Rt=ts(St.x,W.x,it),Dt=ts(St.z,W.z,it),Wt=Gx(St.yaw,W.yaw,it);_.group.position.set(Rt,0,Dt),_.group.rotation.y=Wt;let Tt=S==="pause"?0:H*R;M.update(at,Tt),_.update(W,at,Tt),n.update(X,H,{boost:Math.min(1,(R-1)/(p0-1)),aspect:i.aspect0??1,reduced:e,visible:1-q/innerHeight}),q=ts(q,Ot.inset??0,1-Math.exp(-H/.2)),q>1?i.setViewOffset(innerWidth,innerHeight,0,q/2,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),g.pose(Rt,Dt,Wt,at.v,at.load,W),W.working&&g.emitSoil(Rt,Dt,Wt,W.def?.width??10,at.v,W.segments(),V(Q)),g.skid(X.x,X.z,X.yaw,at,W.working),wt(at),M.exhaustPoint&&(M.exhaustPoint(B),g.emitExhaust(B.x,B.y,B.z,at.load,at.power));let ee={dt:Tt,time:T,camera:i,focus:X};x.update(ee),ee.time=Q.time,p.update(ee),g.update(Tt,i),y.update({dt:H,sim:Q,visible:S==="play"&&!v&&!b&&R<1.5,raised:d()}),w.field.progress>.9&&!v&&S==="play"&&(F&31)===0&&p.setHighlight?.(w.field.remainingPatches()),Ot.frame({real:S==="play"?H:0,sim:Q,speedKmh:Math.abs(at.v)*3.6,timeScale:R,paused:S==="pause",assist:c,cruise:P,fps:k,mode:S,finale:O>.6,finder:Et(Q,Tt),easy:d()?u:null}),a.frame({rpm:at.rpm,load:at.load,v:at.v,working:W.working,width:W.def?.width??10,slide:at.loose?Math.min(1,Math.abs(at.slide)/.7):0,tracks:at.def.drive==="tracks",unfolding:Object.values(W.wings).some(qt=>qt.t>.001&&qt.t<.999),timeScale:S==="replay"?Math.min(R,p0):R,mode:S}),t.render(f,i),F++}function K(){let H=innerWidth,Q=innerHeight;i.aspect0=H/Q,I=Math.min(devicePixelRatio||1,o==="low"?1.25:2)*rt,t.setPixelRatio(I),t.setSize(H,Q,!1)}let rt=1;function ht(H){k=ts(k,1/Math.max(H,.001),.05),N=k<45?N+H:0,N>2.5&&rt>.55&&(rt*=.82,N=0,K())}addEventListener("resize",K),It.preview({}),_t("title"),K(),(Ps.has("play")||Ps.has("auto"))&&It.start();let ut=performance.now();function J(H){if(requestAnimationFrame(J),A)return;let Q=Math.min(.05,(H-ut)/1e3);ut=H,!document.hidden&&(ht(Q),j(Q))}requestAnimationFrame(J),window.__game={api:It,rig:n,renderer:t,finder:U,easy:u,input:r,get fx(){return g},get sim(){return w},get mode(){return S},get surface(){return p},get guide(){return y},get fps(){return k},get timeScale(){return R},get replaying(){return v},manual(H){A=H,ut=performance.now()},frame:j,setForced(H){D=H},setPilot(H){b=H?Do(w):null},pilotFor:Do,run(H,Q=1/60){for(let at=0;at<H;at+=Q)j(Q)},fastForward(H){for(let Q=0;Q<H/vn&&!w.finished;Q++)bt(vn),w.step(At,vn),(Q&4095)===0&&Nt(w,!0);Nt(w,!0);for(let Q of w.events)L(Q,w);w.events.length=0,ct()}}}Uw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
