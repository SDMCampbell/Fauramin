(()=>{var op=0,nd=1,lp=2;var Ws=1,cp=2,Hr=3,cs=0,un=1,ve=2,Vi=0,Vr=1,id=2,sd=3,rd=4,uc=5;var Gi=100,hp=101,up=102,dp=103,fp=104,pp=200,mp=201,gp=202,xp=203,ad=204,od=205,oo=206,lo=207,vp=208,_p=209,yp=210,bp=211,Mp=212,wp=213,Sp=214,Rl=0,Cl=1,Tr=2,Ar=3,Pl=4,Il=5,Ll=6,Dl=7,dc=0,Ep=1,Tp=2,Ei=0,ld=1,cd=2,hd=3,co=4,ud=5,dd=6,fd=7,Xu="attached",Ap="detached",pd=300,Wi=301,hs=302,ho=303,uo=304,is=1e3,xn=1001,kl=1002,Te=1003,fc=1004;var md=1005;var De=1006,Rp=1007;var Pn=1008;var We=1009,gd=1010,xd=1011,Gr=1012,pc=1013,ci=1014,In=1015,Vn=1016,mc=1017,gc=1018,Xs=1020,vd=35902,_d=35899,yd=1021,bd=1022,en=1023,yi=1026,Ti=1027,us=1028,xc=1029,ds=1030,vc=1031;var _c=1033,fo=33776,po=33777,mo=33778,go=33779,yc=35840,bc=35841,Mc=35842,wc=35843,Sc=36196,Ec=37492,Tc=37496,Ac=37488,Rc=37489,xo=37490,Cc=37491,Pc=37808,Ic=37809,Lc=37810,Dc=37811,kc=37812,Nc=37813,Fc=37814,Uc=37815,zc=37816,Oc=37817,Bc=37818,Hc=37819,Vc=37820,Gc=37821,Wc=36492,Xc=36494,qc=36495,$c=36283,Yc=36284,vo=36285,Zc=36286;var Aa=2300,Nl=2301,Tl=2302,qu=2303,$u=2400,Yu=2401,Zu=2402;var Cp=3200,Md=3201;var _o=0,Pp=1,Ln="",En="srgb",Ra="srgb-linear",Ca="linear",we="srgb";var Al=7680;var Ip=519,Lp=512,Dp=513,kp=514,wd=515,Np=516,Fp=517,Sd=518,Ed=519,Td=35044,hi=35048;var Wr="300 es",$n=2e3,Rr=2001;function Hx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Vx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vx.Float16Array=Float16Array);function Gx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Up(){let s=Pa("canvas");return s.style.display="block",s}var g0={},Cr=null;function Ia(...s){let t="THREE."+s.shift();Cr?Cr("log",t,...s):console.log(t,...s)}function zp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function se(...s){s=zp(s);let t="THREE."+s.shift();if(Cr)Cr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ae(...s){s=zp(s);let t="THREE."+s.shift();if(Cr)Cr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function _i(...s){let t=s.join(" ");t in g0||(g0[t]=!0,se(...s))}function Op(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bp={[Rl]:Rl,[Tr]:Ll,[Pl]:Pl,[Ar]:Il,[Cl]:Cl,[Ll]:Tr,[Dl]:Dl,[Il]:Ar},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mu=Math.PI/180,Fl=180/Math.PI;function Xi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function pe(s,t,e){return Math.max(t,Math.min(e,s))}function Wx(s,t){return(s%t+t)%t}function gu(s,t,e){return(1-e)*s+e*t}function Kc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Jc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Vp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[a+0],m=r[a+1],u=r[a+2],v=r[a+3];if(d!==v||l!==f||c!==m||h!==u){let p=l*f+c*m+h*u+d*v;p<0&&(f=-f,m=-m,u=-u,v=-v,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+f*o,c=c*g+m*o,h=h*g+u*o,d=d*g+v*o}else{l=l*g+f*o,c=c*g+m*o,h=h*g+u*o,d=d*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],f=r[a+1],m=r[a+2],u=r[a+3];return t[e]=o*u+h*d+l*m-c*f,t[e+1]=l*u+h*f+c*d-o*m,t[e+2]=c*u+h*m+o*f-l*d,t[e+3]=h*u-o*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),m=l(i/2),u=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*m*u,this._y=c*m*d-f*h*u,this._z=c*h*u+f*m*d,this._w=c*h*d-f*m*u;break;case"YXZ":this._x=f*h*d+c*m*u,this._y=c*m*d-f*h*u,this._z=c*h*u-f*m*d,this._w=c*h*d+f*m*u;break;case"ZXY":this._x=f*h*d-c*m*u,this._y=c*m*d+f*h*u,this._z=c*h*u+f*m*d,this._w=c*h*d-f*m*u;break;case"ZYX":this._x=f*h*d-c*m*u,this._y=c*m*d+f*h*u,this._z=c*h*u-f*m*d,this._w=c*h*d+f*m*u;break;case"YZX":this._x=f*h*d+c*m*u,this._y=c*m*d+f*h*u,this._z=c*h*u-f*m*d,this._w=c*h*d-f*m*u;break;case"XZY":this._x=f*h*d-c*m*u,this._y=c*m*d-f*h*u,this._z=c*h*u+f*m*d,this._w=c*h*d+f*m*u;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-i)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(x0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(x0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xu.copy(this).projectOnVector(t),this.sub(xu)}reflect(t){return this.sub(xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new X,x0=new Ge,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],u=n[8],v=i[0],p=i[3],g=i[6],_=i[1],M=i[4],y=i[7],w=i[2],b=i[5],x=i[8];return r[0]=a*v+o*_+l*w,r[3]=a*p+o*M+l*b,r[6]=a*g+o*y+l*x,r[1]=c*v+h*_+d*w,r[4]=c*p+h*M+d*b,r[7]=c*g+h*y+d*x,r[2]=f*v+m*_+u*w,r[5]=f*p+m*M+u*b,r[8]=f*g+m*y+u*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,m=c*r-a*l,u=e*d+n*f+i*m;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/u;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vu.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vu.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vu=new le,v0=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_0=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xx(){let s={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(i.r=Er(i.r),i.g=Er(i.g),i.b=Er(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?Ca:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ra]:{primaries:t,whitePoint:n,transfer:Ca,toXYZ:v0,fromXYZ:_0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:n,transfer:we,toXYZ:v0,fromXYZ:_0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),s}var xe=Xx();function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Er(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ur,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=Pa("canvas")),ur.width=t.width,ur.height=t.height;let i=ur.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qx=0,Pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_u(i[a].image)):r.push(_u(i[a]))}else r=_u(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _u(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ul.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var $x=0,yu=new X,Cn=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=xn,i=xn,r=De,a=Pn,o=en,l=We,c=s.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Xi(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yu).x}get height(){return this.source.getSize(yu).y}get depth(){return this.source.getSize(yu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=pd;Cn.DEFAULT_ANISOTROPY=1;var ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],u=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(u-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(u+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(m+1)/2,w=(g+1)/2,b=(h+f)/4,x=(d+v)/4,S=(u+p)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-u)*(p-u)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-u)/_,this.y=(d-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends zl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},La=class extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,d,f,m,u,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,f,m,u,v,p)}set(t,e,n,i,r,a,o,l,c,h,d,f,m,u,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=m,g[7]=u,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*d,u=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+u*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=u+m*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,m=l*d,u=c*h,v=c*d;e[0]=f+v*o,e[4]=u*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-u,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,m=l*d,u=c*h,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=u+m*o,e[1]=m+u*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,m=a*d,u=o*h,v=o*d;e[0]=l*h,e[4]=u*c-m,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=m*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*c,u=o*l,v=o*c;e[0]=l*h,e[4]=v-f*d,e[8]=u*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+u,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*l,m=a*c,u=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=a*h,e[9]=m*d-u,e[2]=u*d-m,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yx,t,Zx)}lookAt(t,e,n){let i=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Qi.crossVectors(n,Un),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Qi.crossVectors(n,Un)),Qi.normalize(),Zo.crossVectors(Un,Qi),i[0]=Qi.x,i[4]=Zo.x,i[8]=Un.x,i[1]=Qi.y,i[5]=Zo.y,i[9]=Un.y,i[2]=Qi.z,i[6]=Zo.z,i[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],u=n[2],v=n[6],p=n[10],g=n[14],_=n[3],M=n[7],y=n[11],w=n[15],b=i[0],x=i[4],S=i[8],E=i[12],T=i[1],R=i[5],I=i[9],C=i[13],F=i[2],P=i[6],k=i[10],A=i[14],D=i[3],O=i[7],W=i[11],U=i[15];return r[0]=a*b+o*T+l*F+c*D,r[4]=a*x+o*R+l*P+c*O,r[8]=a*S+o*I+l*k+c*W,r[12]=a*E+o*C+l*A+c*U,r[1]=h*b+d*T+f*F+m*D,r[5]=h*x+d*R+f*P+m*O,r[9]=h*S+d*I+f*k+m*W,r[13]=h*E+d*C+f*A+m*U,r[2]=u*b+v*T+p*F+g*D,r[6]=u*x+v*R+p*P+g*O,r[10]=u*S+v*I+p*k+g*W,r[14]=u*E+v*C+p*A+g*U,r[3]=_*b+M*T+y*F+w*D,r[7]=_*x+M*R+y*P+w*O,r[11]=_*S+M*I+y*k+w*W,r[15]=_*E+M*C+y*A+w*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],u=t[3],v=t[7],p=t[11],g=t[15],_=l*m-c*f,M=o*m-c*d,y=o*f-l*d,w=a*m-c*h,b=a*f-l*h,x=a*d-o*h;return e*(v*_-p*M+g*y)-n*(u*_-p*w+g*b)+i*(u*M-v*w+g*x)-r*(u*y-v*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],u=t[12],v=t[13],p=t[14],g=t[15],_=e*o-n*a,M=e*l-i*a,y=e*c-r*a,w=n*l-i*o,b=n*c-r*o,x=i*c-r*l,S=h*v-d*u,E=h*p-f*u,T=h*g-m*u,R=d*p-f*v,I=d*g-m*v,C=f*g-m*p,F=_*C-M*I+y*R+w*T-b*E+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/F;return t[0]=(o*C-l*I+c*R)*P,t[1]=(i*I-n*C-r*R)*P,t[2]=(v*x-p*b+g*w)*P,t[3]=(f*b-d*x-m*w)*P,t[4]=(l*T-a*C-c*E)*P,t[5]=(e*C-i*T+r*E)*P,t[6]=(p*y-u*x-g*M)*P,t[7]=(h*x-f*y+m*M)*P,t[8]=(a*I-o*T+c*S)*P,t[9]=(n*T-e*I-r*S)*P,t[10]=(u*b-v*y+g*_)*P,t[11]=(d*y-h*b-m*_)*P,t[12]=(o*E-a*R-l*S)*P,t[13]=(e*R-n*E+i*S)*P,t[14]=(v*M-u*w-p*_)*P,t[15]=(h*w-d*M+f*_)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,m=r*h,u=r*d,v=a*h,p=a*d,g=o*d,_=l*c,M=l*h,y=l*d,w=n.x,b=n.y,x=n.z;return i[0]=(1-(v+g))*w,i[1]=(m+y)*w,i[2]=(u-M)*w,i[3]=0,i[4]=(m-y)*b,i[5]=(1-(f+g))*b,i[6]=(p+_)*b,i[7]=0,i[8]=(u+M)*x,i[9]=(p-_)*x,i[10]=(1-(f+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=dr.set(i[0],i[1],i[2]).length(),o=dr.set(i[4],i[5],i[6]).length(),l=dr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,h=1/o,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,e.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=$n,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),m=(n+i)/(n-i),u,v;if(l)u=r/(a-r),v=a*r/(a-r);else if(o===$n)u=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Rr)u=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=$n,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),m=-(n+i)/(n-i),u,v;if(l)u=1/(a-r),v=a/(a-r);else if(o===$n)u=-2/(a-r),v=-(a+r)/(a-r);else if(o===Rr)u=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},dr=new X,ii=new Yt,Yx=new X(0,0,0),Zx=new X(1,1,1),Qi=new X,Zo=new X,Un=new X,y0=new Yt,b0=new Ge,cn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return y0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(y0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return b0.setFromEuler(this),this.setFromQuaternion(b0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kx=0,M0=new X,fr=new Ge,Ni=new Yt,Ko=new X,ma=new X,Jx=new X,jx=new Ge,w0=new X(1,0,0),S0=new X(0,1,0),E0=new X(0,0,1),T0={type:"added"},Qx={type:"removed"},pr={type:"childadded",child:null},bu={type:"childremoved",child:null},Mu=!0,wu=!0,Ke=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new X,e=new cn,n=new Ge,i=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new le}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Mu,this.matrixWorldAutoUpdate=wu,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(w0,t)}rotateY(t){return this.rotateOnAxis(S0,t)}rotateZ(t){return this.rotateOnAxis(E0,t)}translateOnAxis(t,e){return M0.copy(t).applyQuaternion(this.quaternion),this.position.add(M0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(w0,t)}translateY(t){return this.translateOnAxis(S0,t)}translateZ(t){return this.translateOnAxis(E0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ko.copy(t):Ko.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ma,Ko,this.up):Ni.lookAt(Ko,ma,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),fr.setFromRotationMatrix(Ni),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(T0),pr.child=t,this.dispatchEvent(pr),pr.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qx),bu.child=t,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(T0),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,Jx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,jx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),u.length>0&&(n.nodes=u)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu=t}};Ke.DEFAULT_UP=new X(0,1,0);var Oe=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},t1={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,u=.005;c.inputState.pinching&&f>m+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Su(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Wx(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Su(a,r,t+1/3),this.g=Su(a,r,t),this.b=Su(a,r,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let n=Gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return xe.workingToColorSpace(gn.copy(this),t),Math.round(pe(gn.r*255,0,255))*65536+Math.round(pe(gn.g*255,0,255))*256+Math.round(pe(gn.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(gn.copy(this),e);let n=gn.r,i=gn.g,r=gn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=En){xe.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,i=gn.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Ls),si.s===0&&(si.h=Ls.h),Ls.s===0&&(Ls.h=si.h);let n=gu(si.h,Ls.h,e),i=gu(si.s,Ls.s,e),r=gu(si.l,Ls.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new qt;qt.NAMES=Gp;var ka=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Us=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new X,Fi=new X,Eu=new X,Ui=new X,mr=new X,gr=new X,A0=new X,Tu=new X,Au=new X,Ru=new X,Cu=new ne,Pu=new ne,Iu=new ne,Na=class s{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ri.subVectors(t,e),i.cross(ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ri.subVectors(i,e),Fi.subVectors(n,e),Eu.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Fi),l=ri.dot(Eu),c=Fi.dot(Fi),h=Fi.dot(Eu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-o*h)*f,u=(a*h-o*l)*f;return r.set(1-m-u,u,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Cu.setScalar(0),Pu.setScalar(0),Iu.setScalar(0),Cu.fromBufferAttribute(t,e),Pu.fromBufferAttribute(t,n),Iu.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Cu,r.x),a.addScaledVector(Pu,r.y),a.addScaledVector(Iu,r.z),a}static isFrontFacing(t,e,n,i){return ri.subVectors(n,e),Fi.subVectors(t,e),ri.cross(Fi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ri.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;mr.subVectors(i,n),gr.subVectors(r,n),Tu.subVectors(t,n);let l=mr.dot(Tu),c=gr.dot(Tu);if(l<=0&&c<=0)return e.copy(n);Au.subVectors(t,i);let h=mr.dot(Au),d=gr.dot(Au);if(h>=0&&d<=h)return e.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(mr,a);Ru.subVectors(t,r);let m=mr.dot(Ru),u=gr.dot(Ru);if(u>=0&&m<=u)return e.copy(r);let v=m*c-l*u;if(v<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(gr,o);let p=h*u-m*d;if(p<=0&&d-h>=0&&m-u>=0)return A0.subVectors(r,i),o=(d-h)/(d-h+(m-u)),e.copy(i).addScaledVector(A0,o);let g=1/(p+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(mr,a).addScaledVector(gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ga),jo.subVectors(this.max,ga),xr.subVectors(t.a,ga),vr.subVectors(t.b,ga),_r.subVectors(t.c,ga),!Lu(e1,xr,vr,_r,jo)))return!1;ts.subVectors(vr,xr),es.subVectors(_r,vr),Ds.subVectors(xr,_r);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ds.z,Ds.y,ts.z,0,-ts.x,es.z,0,-es.x,Ds.z,0,-Ds.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ds.y,Ds.x,0];return Lu(e,xr,vr,_r,jo)?(Qo.crossVectors(ts,es),e=[Qo.x,Qo.y,Qo.z],Lu(e,xr,vr,_r,jo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new X,new X,new X,new X,new X,new X,new X,new X],ai=new X,Jo=new li,xr=new X,vr=new X,_r=new X,ts=new X,es=new X,Ds=new X,ga=new X,jo=new X,Qo=new X,ks=new X,e1=[1,0,0,0,1,0,0,0,1];function Lu(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ks.fromArray(s,r);let o=i.x*Math.abs(ks.x)+i.y*Math.abs(ks.y)+i.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new X,tl=new Ut,n1=0,qe=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}};var zs=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Os=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},i1=new li,xa=new X,Du=new X,hn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i1.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xa.subVectors(t,this.center);let e=xa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xa.copy(t.center).add(Du)),this.expandByPoint(xa.copy(t.center).sub(Du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},s1=0,qn=new Yt,ku=new Ke,yr=new X,zn=new li,va=new li,xi=new X,el=new X,nl=new X,_e=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hx(t)?Os:zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return ku.lookAt(t),ku.updateMatrix(),this.applyMatrix4(ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(el.addVectors(this.boundingBox.min,zn.min),nl.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(el),this.boundingBox.expandByPoint(nl)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];va.setFromBufferAttribute(o),this.morphTargetsRelative?(el.addVectors(zn.min,va.min),nl.addVectors(zn.max,va.max),zn.expandByPoint(el),zn.expandByPoint(nl)):(zn.expandByPoint(va.min),zn.expandByPoint(va.max))}zn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)xi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xi.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(t,c),xi.add(yr)),i=Math.max(i,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new X,l[E]=new X;let h=new X,d=new X,f=new X,m=new Ut,u=new Ut,v=new Ut,p=new X,g=new X;function _(E,T,R){c[E]=c[T]=c[R]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,R),m.fromBufferAttribute(r,E),u.fromBufferAttribute(r,T),v.fromBufferAttribute(r,R),d.sub(h),f.sub(h),u.sub(m),v.sub(m);let I=1/(u.x*v.y-v.x*u.y);isFinite(I)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(f,-u.y).multiplyScalar(I),g.copy(f).multiplyScalar(u.x).addScaledVector(d,-v.x).multiplyScalar(I),o[E].add(p),o[T].add(p),o[R].add(p),l[E].add(g),l[T].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,T=M.length;E<T;++E){let R=M[E],I=R.start,C=R.count;for(let F=I,P=Math.min(t.count,I+C);F<P;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new X,w=new X,b=new X,x=new X;function S(E){b.fromBufferAttribute(i,E),x.copy(b);let T=o[E];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,T);let I=w.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,I)}for(let E=0,T=n.count;E<T;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let i=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,d=new X;if(t)for(let f=0,m=t.count;f<m;f+=3){let u=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,u),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),m=0,u=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let g=0;g<h;g++)f[u++]=c[m++]}return new qe(f,h,d)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ss=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Td,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=R0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=R0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function R0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Xi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Sn=new X,Rn=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Jc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.data.array)}},Nu=new X,r1=new X,a1=new le,oi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Nu.subVectors(n,e).cross(r1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Nu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||a1.getNormalMatrix(t),i=this.coplanarPoint(Nu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o1=0,Mi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Vr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ad,this.blendDst=od,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Oi=new X,Fu=new X,il=new X,sl=new X,Lr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fu.copy(t).add(e).multiplyScalar(.5),il.copy(e).sub(t).normalize(),sl.copy(this.origin).sub(Fu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(il),o=sl.dot(this.direction),l=-sl.dot(il),c=sl.lengthSq(),h=Math.abs(1-a*a),d,f,m,u;if(h>0)if(d=a*l-o,f=a*o-l,u=r*h,d>=0)if(f>=-u)if(f<=u){let v=1/h;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-u?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=u?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fu).addScaledVector(il,f),m}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,m=t.z-a.z,u=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,S,E,T,R,I,C,F,P,k,A,D;if(y>=w&&y>=b?(E=l,I=d,P=u,D=g,l>=0?(x=c,S=h,T=f,R=m,C=v,F=p,k=_,A=M):(x=h,S=c,T=m,R=f,C=p,F=v,k=M,A=_)):w>=b?(E=c,I=f,P=v,D=_,c>=0?(x=h,S=l,T=m,R=d,C=p,F=u,k=M,A=g):(x=l,S=h,T=d,R=m,C=u,F=p,k=g,A=M)):(E=h,I=m,P=p,D=M,h>=0?(x=l,S=c,T=d,R=f,C=u,F=v,k=g,A=_):(x=c,S=l,T=f,R=d,C=v,F=u,k=_,A=g)),E===0)return null;let O=x/E,W=S/E,U=1/E,V=T-O*I,H=R-W*I,B=C-O*P,Z=F-W*P,it=k-O*D,j=A-W*D,rt=it*Z-j*B,mt=V*j-H*it,Mt=B*H-Z*V;if(i){if(rt<0||mt<0||Mt<0)return null}else if((rt<0||mt<0||Mt<0)&&(rt>0||mt>0||Mt>0))return null;let st=rt+mt+Mt;if(st===0)return null;let ot=U*(rt*I+mt*P+Mt*D);return(st>0?ot<0:ot>0)?null:this.at(ot/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bl=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},C0=new Yt,Ns=new Lr,rl=new hn,P0=new X,al=new X,ol=new X,ll=new X,I0=new X,L0=new X,D0=new X,cl=new Ut,hl=new Ut,ul=new Ut,Uu=new ne,dl=new ne,k0=new X,fl=new X,me=class extends Ke{constructor(t=new _e,e=new Bl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){dl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Uu.fromBufferAttribute(a[c],e),o?dl.addScaledVector(Uu,d):dl.addScaledVector(Uu.sub(n),d))}n.add(dl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(rl.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(rl,P0)===null||Ns.origin.distanceToSquared(P0)>(t.far-t.near)**2))&&(C0.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(C0),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,v=f.length;u<v;u++){let p=f[u],g=a[p.materialIndex],_=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=_,w=M;y<w;y+=3){let b=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);i=pl(this,g,t,n,c,h,d,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let u=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=u,g=v;p<g;p+=3){let _=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);i=pl(this,a,t,n,c,h,d,_,M,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,v=f.length;u<v;u++){let p=f[u],g=a[p.materialIndex],_=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=_,w=M;y<w;y+=3){let b=y,x=y+1,S=y+2;i=pl(this,g,t,n,c,h,d,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let u=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=u,g=v;p<g;p+=3){let _=p,M=p+1,y=p+2;i=pl(this,a,t,n,c,h,d,_,M,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function l1(s,t,e,n,i,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===cs,o),l===null)return null;fl.copy(o),fl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fl);return c<e.near||c>e.far?null:{distance:c,point:fl.clone(),object:s}}function pl(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,al),s.getVertexAttribute("position",l,ol),s.getVertexAttribute("position",c,ll);let h=l1(s,t,e,n,al,ol,ll,k0);if(h){let d=new X;Na.getBarycoord(k0,al,ol,ll,d),i&&(s.getVertexAttribute("uv",o,cl),s.getVertexAttribute("uv",l,hl),s.getVertexAttribute("uv",c,ul),h.uv=new Ut().addScaledVector(cl,d.x).addScaledVector(hl,d.y).addScaledVector(ul,d.z)),r&&(s.getVertexAttribute("uv1",o,cl),s.getVertexAttribute("uv1",l,hl),s.getVertexAttribute("uv1",c,ul),h.uv1=new Ut().addScaledVector(cl,d.x).addScaledVector(hl,d.y).addScaledVector(ul,d.z)),a&&(s.getVertexAttribute("normal",o,I0),s.getVertexAttribute("normal",l,L0),s.getVertexAttribute("normal",c,D0),h.normal=new X().addScaledVector(I0,d.x).addScaledVector(L0,d.y).addScaledVector(D0,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new X,materialIndex:0};Na.getNormal(al,ol,ll,f.normal),h.face=f,h.barycoord=d}return h}var _a=new ne,N0=new ne,F0=new ne,U0=new ne,ya=new ne,ml=new X,zu=new hn,z0=new Yt,Ou=new Lr,Fa=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xu,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ml),this.boundingBox.expandByPoint(ml)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ml),this.boundingSphere.expandByPoint(ml)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zu.copy(this.boundingSphere),zu.applyMatrix4(i),t.ray.intersectsSphere(zu)!==!1&&(z0.copy(i).invert(),Ou.copy(t.ray).applyMatrix4(z0),!(this.boundingBox!==null&&Ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ou)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ya.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ya),n.x=ya.x,n.y=ya.y,n.z=ya.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;N0.fromBufferAttribute(i.attributes.skinIndex,t),F0.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(_a.copy(e),e.set(0,0,0,0)):(_a.set(e.x,e.y,e.z,1),e.set(0,0,0)),_a.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=F0.getComponent(r);if(a!==0){let o=N0.getComponent(r);U0.copy(_a).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(U0,a)}}return e.isVector4&&(e.w=_a.w),e.applyMatrix4(this.bindMatrixInverse)}},Hl=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},vn=class extends Cn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Te,h=Te,d,f){super(null,a,o,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},O0=new Yt,c1=new Yt,Ua=class s{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:c1;O0.multiplyMatrices(o,e[r]),O0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vn(e,t,t,en,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(se("Skeleton: No bone found with UUID:",r),a=new Hl),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},wi=class extends qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new Yt,B0=new Yt,gl=[],H0=new li,h1=new Yt,ba=new me,Ma=new hn,_n=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,h1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),H0.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(H0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),Ma.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,br),B0.multiplyMatrices(n,br),ba.matrixWorld=B0,ba.raycast(t,gl);for(let a=0,o=gl.length;a<o;a++){let l=gl[a];l.instanceId=r,l.object=this,e.push(l)}gl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(i*this.count),i,this.count,us,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new hn,u1=new Ut(.5,.5),xl=new X,Zn=class{constructor(t=new oi,e=new oi,n=new oi,i=new oi,r=new oi,a=new oi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],m=r[7],u=r[8],v=r[9],p=r[10],g=r[11],_=r[12],M=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,m-h,g-u,w-_).normalize(),i[1].setComponents(c+a,m+h,g+u,w+_).normalize(),i[2].setComponents(c+o,m+d,g+v,w+M).normalize(),i[3].setComponents(c-o,m-d,g-v,w-M).normalize(),n)i[4].setComponents(l,f,p,y).normalize(),i[5].setComponents(c-l,m-f,g-p,w-y).normalize();else if(i[4].setComponents(c-l,m-f,g-p,w-y).normalize(),e===$n)i[5].setComponents(c+l,m+f,g+p,w+y).normalize();else if(e===Rr)i[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=u1.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(xl.x=i.normal.x>0?t.max.x:t.min.x,xl.y=i.normal.y>0?t.max.y:t.min.y,xl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},V0=new Yt,Vl=class s{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];V0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zn),n[i].setFromProjectionMatrix(V0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Zn),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Dr=class extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gl=new X,Wl=new X,G0=new Yt,wa=new Lr,vl=new hn,Bu=new X,W0=new X,Xl=class extends Ke{constructor(t=new _e,e=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Gl.fromBufferAttribute(e,i-1),Wl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Gl.distanceTo(Wl);t.setAttribute("lineDistance",new ee(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(i),vl.radius+=r,t.ray.intersectsSphere(vl)===!1)return;G0.copy(i).invert(),wa.copy(t.ray).applyMatrix4(G0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let v=m,p=u-1;v<p;v+=c){let g=h.getX(v),_=h.getX(v+1),M=_l(this,t,wa,l,g,_,v);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(u-1),p=h.getX(m),g=_l(this,t,wa,l,v,p,u-1);g&&e.push(g)}}else{let m=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let v=m,p=u-1;v<p;v+=c){let g=_l(this,t,wa,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=_l(this,t,wa,l,u-1,m,u-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _l(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Gl.fromBufferAttribute(o,i),Wl.fromBufferAttribute(o,r),e.distanceSqToSegment(Gl,Wl,Bu,W0)>n)return;Bu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Bu);if(!(c<t.near||c>t.far))return{distance:c,point:W0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var X0=new X,q0=new X,za=class extends Xl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)X0.fromBufferAttribute(e,i),q0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+X0.distanceTo(q0);t.setAttribute("lineDistance",new ee(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oa=class extends Cn{constructor(t=[],e=Wi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Hi=class extends Cn{constructor(t,e,n=ci,i,r,a,o=Te,l=Te,c,h=yi,d=1){if(h!==yi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ba=class extends Hi{constructor(t,e=ci,n=Wi,i,r,a=Te,o=Te,l,c=yi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ha=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kr=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,m=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,i,a,2),u("x","z","y",1,-1,t,n,-e,i,a,3),u("x","y","z",1,-1,t,e,n,i,r,4),u("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function u(v,p,g,_,M,y,w,b,x,S,E){let T=y/x,R=w/S,I=y/2,C=w/2,F=b/2,P=x+1,k=S+1,A=0,D=0,O=new X;for(let W=0;W<k;W++){let U=W*R-C;for(let V=0;V<P;V++){let H=V*T-I;O[v]=H*_,O[p]=U*M,O[g]=F,c.push(O.x,O.y,O.z),O[v]=0,O[p]=0,O[g]=b>0?1:-1,h.push(O.x,O.y,O.z),d.push(V/x),d.push(1-W/S),A+=1}}for(let W=0;W<S;W++)for(let U=0;U<x;U++){let V=f+U+P*W,H=f+U+P*(W+1),B=f+(U+1)+P*(W+1),Z=f+(U+1)+P*W;l.push(V,H,Z),l.push(H,B,Z),D+=6}o.addGroup(m,D,E),m+=D,f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ql=class s extends _e{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],m=[],u=0,v=[],p=n/2,g=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(m,2));function _(){let y=new X,w=new X,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let E=[],T=S/r,R=T*(e-t)+t;for(let I=0;I<=i;I++){let C=I/i,F=C*l+o,P=Math.sin(F),k=Math.cos(F);w.x=R*P,w.y=-T*n+p,w.z=R*k,d.push(w.x,w.y,w.z),y.set(P,x,k).normalize(),f.push(y.x,y.y,y.z),m.push(C,1-T),E.push(u++)}v.push(E)}for(let S=0;S<i;S++)for(let E=0;E<r;E++){let T=v[E][S],R=v[E+1][S],I=v[E+1][S+1],C=v[E][S+1];(t>0||E!==0)&&(h.push(T,R,C),b+=3),(e>0||E!==r-1)&&(h.push(R,I,C),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let w=u,b=new Ut,x=new X,S=0,E=y===!0?t:e,T=y===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,p*T,0),f.push(0,T,0),m.push(.5,.5),u++;let R=u;for(let I=0;I<=i;I++){let F=I/i*l+o,P=Math.cos(F),k=Math.sin(F);x.x=E*k,x.y=p*T,x.z=E*P,d.push(x.x,x.y,x.z),f.push(0,T,0),b.x=P*.5+.5,b.y=k*.5*T+.5,m.push(b.x,b.y),u++}for(let I=0;I<i;I++){let C=w+I,F=R+I;y===!0?h.push(F,F+1,C):h.push(F+1,F,C),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class s extends ql{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ga=class s extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new X,y=new X,w=new X;for(let b=0;b<e.length;b+=3)m(e[b+0],M),m(e[b+1],y),m(e[b+2],w),l(M,y,w,_)}function l(_,M,y,w){let b=w+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let E=_.clone().lerp(y,S/b),T=M.clone().lerp(y,S/b),R=b-S;for(let I=0;I<=R;I++)I===0&&S===b?x[S][I]=E:x[S][I]=E.clone().lerp(T,I/R)}for(let S=0;S<b;S++)for(let E=0;E<2*(b-S)-1;E++){let T=Math.floor(E/2);E%2===0?(f(x[S][T+1]),f(x[S+1][T]),f(x[S][T])):(f(x[S][T+1]),f(x[S+1][T+1]),f(x[S+1][T]))}}function c(_){let M=new X;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new X;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=p(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(y,1-w)}u(),d()}function d(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],w=a[_+4],b=Math.max(M,y,w),x=Math.min(M,y,w);b>.9&&x<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function m(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function u(){let _=new X,M=new X,y=new X,w=new X,b=new Ut,x=new Ut,S=new Ut;for(let E=0,T=0;E<r.length;E+=9,T+=6){_.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),b.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(_).add(M).add(y).divideScalar(3);let R=p(w);v(b,T+0,_,R),v(x,T+2,M,R),v(S,T+4,y,R)}}function v(_,M,y,w){w<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,m=(a-h)/f;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Ut:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,i=[],r=[],a=[],o=new X,l=new Yt;for(let m=0;m<=t;m++){let u=m/t;i[m]=this.getTangentAt(u,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(pe(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,u))}a[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(pe(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(i[u],m*u)),a[u].crossVectors(i[u],r[u])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends On{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ut){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$l=class extends Nr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ad(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,m*=h,i(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var $0=new X,Y0=new X,Hu=new Ad,Vu=new Ad,Gu=new Ad,Fr=class extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new X){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Y0.subVectors(i[0],i[1]).add(i[0]),c=Y0);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:($0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=$0),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);v<1e-4&&(v=1),u<1e-4&&(u=v),p<1e-4&&(p=v),Hu.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,u,v,p),Vu.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,u,v,p),Gu.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,u,v,p)}else this.curveType==="catmullrom"&&(Hu.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Vu.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Gu.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Hu.calc(l),Vu.calc(l),Gu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new X().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Z0(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function d1(s,t){let e=1-s;return e*e*t}function f1(s,t){return 2*(1-s)*s*t}function p1(s,t){return s*s*t}function Ea(s,t,e,n){return d1(s,t)+f1(s,e)+p1(s,n)}function m1(s,t){let e=1-s;return e*e*e*t}function g1(s,t){let e=1-s;return 3*e*e*s*t}function x1(s,t){return 3*(1-s)*s*s*t}function v1(s,t){return s*s*s*t}function Ta(s,t,e,n,i){return m1(s,t)+g1(s,e)+x1(s,n)+v1(s,i)}var Wa=class extends On{constructor(t=new Ut,e=new Ut,n=new Ut,i=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ut){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ta(t,i.x,r.x,a.x,o.x),Ta(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yl=class extends On{constructor(t=new X,e=new X,n=new X,i=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new X){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ta(t,i.x,r.x,a.x,o.x),Ta(t,i.y,r.y,a.y,o.y),Ta(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends On{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends On{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends On{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ea(t,i.x,r.x,a.x),Ea(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends On{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ea(t,i.x,r.x,a.x),Ea(t,i.y,r.y,a.y),Ea(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Z0(o,l.x,c.x,h.x,d.x),Z0(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ut().fromArray(i))}return this}},K0=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:Fr,CubicBezierCurve:Wa,CubicBezierCurve3:Yl,EllipseCurve:Nr,LineCurve:Xa,LineCurve3:Zl,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Kl,SplineCurve:$a}),Jl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new K0[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new K0[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ya=class extends Jl{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xa(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new qa(this.currentPoint.clone(),new Ut(t,e),new Ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Wa(this.currentPoint.clone(),new Ut(t,e),new Ut(n,i),new Ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $a(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Nr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ur=class extends Ya{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ya().fromJSON(i))}return this}};function _1(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Wp(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=S1(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let f=e;f<i;f+=e){let m=s[f],u=s[f+1];m<o&&(o=m),u<l&&(l=u),m>h&&(h=m),u>d&&(d=u)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Za(r,a,e,o,l,c,0),a}function Wp(s,t,e,n,i){let r;if(i===N1(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=J0(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=J0(a/n|0,s[a],s[a+1],r);return r&&zr(r,r.next)&&(Ja(r),r=r.next),r}function Bs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(zr(e,e.next)||ze(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Za(s,t,e,n,i,r,a){if(!s)return;!a&&r&&C1(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?b1(s,n,i,r):y1(s)){t.push(l.i,s.i,c.i),Ja(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=M1(Bs(s),t),Za(s,t,e,n,i,r,2)):a===2&&w1(s,t,e,n,i,r):Za(Bs(s),t,e,n,i,r,1);break}}}function y1(s){let t=s.prev,e=s,n=s.next;if(ze(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),f=Math.max(i,r,a),m=Math.max(o,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=f&&u.y>=d&&u.y<=m&&Sa(i,o,r,l,a,c,u.x,u.y)&&ze(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function b1(s,t,e,n){let i=s.prev,r=s,a=s.next;if(ze(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,f=a.y,m=Math.min(o,l,c),u=Math.min(h,d,f),v=Math.max(o,l,c),p=Math.max(h,d,f),g=Ku(m,u,t,e,n),_=Ku(v,p,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=m&&M.x<=v&&M.y>=u&&M.y<=p&&M!==i&&M!==a&&Sa(o,h,l,d,c,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=m&&y.x<=v&&y.y>=u&&y.y<=p&&y!==i&&y!==a&&Sa(o,h,l,d,c,f,y.x,y.y)&&ze(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=v&&M.y>=u&&M.y<=p&&M!==i&&M!==a&&Sa(o,h,l,d,c,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=m&&y.x<=v&&y.y>=u&&y.y<=p&&y!==i&&y!==a&&Sa(o,h,l,d,c,f,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function M1(s,t){let e=s;do{let n=e.prev,i=e.next.next;!zr(n,i)&&qp(n,e,e.next,i)&&Ka(n,i)&&Ka(i,n)&&(t.push(n.i,e.i,i.i),Ja(e),Ja(e.next),e=s=i),e=e.next}while(e!==s);return Bs(e)}function w1(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&L1(a,o)){let l=$p(a,o);a=Bs(a,a.next),l=Bs(l,l.next),Za(a,t,e,n,i,r,0),Za(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function S1(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Wp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(I1(c))}i.sort(E1);for(let r=0;r<i.length;r++)e=T1(i[r],e);return e}function E1(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function T1(s,t){let e=A1(s,t);if(!e)return t;let n=$p(e,s);return Bs(n,n.next),Bs(e,e.next)}function A1(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(zr(s,e))return e;do{if(zr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xp(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Ka(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&R1(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function R1(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function C1(s,t,e,n){let i=s;do i.z===0&&(i.z=Ku(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,P1(i)}function P1(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Ku(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function I1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Xp(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Sa(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Xp(s,t,e,n,i,r,a,o)}function L1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!D1(s,t)&&(Ka(s,t)&&Ka(t,s)&&k1(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||zr(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function zr(s,t){return s.x===t.x&&s.y===t.y}function qp(s,t,e,n){let i=bl(ze(s,t,e)),r=bl(ze(s,t,n)),a=bl(ze(e,n,s)),o=bl(ze(e,n,t));return!!(i!==r&&a!==o||i===0&&yl(s,e,t)||r===0&&yl(s,n,t)||a===0&&yl(e,s,n)||o===0&&yl(e,t,n))}function yl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function bl(s){return s>0?1:s<0?-1:0}function D1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&qp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ka(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function k1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function $p(s,t){let e=Ju(s.i,s.x,s.y),n=Ju(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function J0(s,t,e,n){let i=Ju(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ja(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ju(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N1(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ju=class{static triangulate(t,e,n=2){return _1(t,e,n)}},Yn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];j0(t),Q0(n,t);let a=t.length;e.forEach(j0);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Q0(n,e[l]);let o=ju.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function j0(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Q0(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Hs=class s extends Ga{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ja=class s extends Ga{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Si=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,f=e/l,m=[],u=[],v=[],p=[];for(let g=0;g<h;g++){let _=g*f-a;for(let M=0;M<c;M++){let y=M*d-r;u.push(y,-_,0),v.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,y=_+c*(g+1),w=_+1+c*(g+1),b=_+1+c*g;m.push(M,y,b),m.push(y,w,b)}this.setIndex(m),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qa=class s extends _e{constructor(t=new Ur([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(i,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function c(h){let d=i.length/3,f=h.extractPoints(e),m=f.shape,u=f.holes;Yn.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=u.length;p<g;p++){let _=u[p];Yn.isClockWise(_)===!0&&(u[p]=_.reverse())}let v=Yn.triangulateShape(m,u);for(let p=0,g=u.length;p<g;p++){let _=u[p];m=m.concat(_)}for(let p=0,g=m.length;p<g;p++){let _=m[p];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=v.length;p<g;p++){let _=v[p],M=_[0]+d,y=_[1]+d,w=_[2]+d;n.push(M,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return F1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function F1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var to=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new X,f=new X,m=[],u=[],v=[],p=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=a+M*o,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let E=S/e,T=i+E*r;d.x=-b*Math.cos(T),d.y=w,d.z=b*Math.sin(T),u.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(E+x,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=h[g][_+1],y=h[g][_],w=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&m.push(M,y,b),(g!==n-1||l<Math.PI)&&m.push(y,w,b)}this.setIndex(m),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function qs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(tp(i))i.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(tp(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(s){let t={};for(let e=0;e<s.length;e++){let n=qs(s[e]);for(let i in n)t[i]=n[i]}return t}function tp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function U1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Yp={clone:qs,merge:yn},z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z1,this.fragmentShader=O1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=U1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new X().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vs=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rs=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Je=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Or=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jl=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ml(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var as=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends as{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yu:r=t,o=2*e-n;break;case Zu:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yu:a=t,l=2*n-e;break;case Zu:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,u=(n-e)/(i-e),v=u*u,p=v*u,g=-f*p+2*f*v-f*u,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*u+1,M=(-1-m)*p+(1.5+m)*v+.5*u,y=m*p-m*v;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+_*a[c+w]+M*a[l+w]+y*a[d+w];return r}},tc=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},ec=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},nc=class extends as{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(n-e)/(i-e),v=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*u;return r}let f=o*2,m=t-1;for(let u=0;u!==o;++u){let v=a[c+u],p=a[l+u],g=m*f+u*2,_=d[g],M=d[g+1],y=t*f+u*2,w=h[y],b=h[y+1],x=H1(n,e,_,w,i);r[u]=Zp(x,v,M,b,p)}return r}};function Zp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function B1(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function H1(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Zp(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=B1(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ml(t.settings)&&(n.settings={inTangents:Mr(t.settings.inTangents,Array),outTangents:Mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break;case qu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return Tl;case this.InterpolantFactoryMethodBezier:return qu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ml(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ml(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ae("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Gx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Tl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,f=d-n,m=d+n;for(let u=0;u!==n;++u){let v=e[d+u];if(v!==e[f+u]||v!==e[m+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ml(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ep(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function np(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Nl;var os=class extends Bn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Aa;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};ic.prototype.ValueTypeName="color";var sc=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};sc.prototype.ValueTypeName="number";var rc=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ge.slerpFlat(r,0,a,c-o,a,c,l);return r}},eo=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Bn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Aa;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};ac.prototype.ValueTypeName="vector";var oc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],u=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kp=new oc,lc=class{constructor(t){this.manager=t!==void 0?t:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},io=class extends no{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wu=new Yt,ip=new X,sp=new X,cc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=We,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(ip),sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wl=new X,Sl=new Ge,vi=new X,so=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wl,Sl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Sl,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wl,Sl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Sl,vi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ns=new X,rp=new Ut,ap=new Ut,Tn=class extends so{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fl*2*Math.atan(Math.tan(mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,rp,ap),e.subVectors(ap,rp)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mu*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gs=class extends so{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qu=class extends cc{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends no{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Qu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hn=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},ao=class extends ss{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var wr=-90,Sr=1,Br=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Tn(wr,Sr,t,e);i.layers=this.layers,this.add(i);let r=new Tn(wr,Sr,t,e);r.layers=this.layers,this.add(r);let a=new Tn(wr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new Tn(wr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new Tn(wr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new Tn(wr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},hc=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cd="\\[\\]\\.:\\/",V1=new RegExp("["+Cd+"]","g"),Pd="[^"+Cd+"]",G1="[^"+Cd.replace("\\.","")+"]",W1=/((?:WC+[\/:])*)/.source.replace("WC",Pd),X1=/(WCOD+)?/.source.replace("WCOD",G1),q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),$1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),Y1=new RegExp("^"+W1+X1+q1+$1+"$"),Z1=["material","materials","bones","map"],El=["__proto__","constructor","prototype"],td=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V1,"")}static parseTrackName(t){let e=Y1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Z1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(El.includes(n)||El.includes(e.objectIndex)||El.includes(i)||El.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=td;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Aw=new Float32Array(1);var ed=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Id(s,t,e,n){let i=K1(n);switch(e){case yd:return s*t;case us:return s*t/i.components*i.byteLength;case xc:return s*t/i.components*i.byteLength;case ds:return s*t*2/i.components*i.byteLength;case vc:return s*t*2/i.components*i.byteLength;case bd:return s*t*3/i.components*i.byteLength;case en:return s*t*4/i.components*i.byteLength;case _c:return s*t*4/i.components*i.byteLength;case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bc:case wc:return Math.max(s,16)*Math.max(t,8)/4;case yc:case Mc:return Math.max(s,8)*Math.max(t,8)/2;case Sc:case Ec:case Ac:case Rc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tc:case xo:case Cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $c:case Yc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case vo:case Zc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K1(s){switch(s){case We:case gd:return{byteLength:1,components:1};case Gr:case xd:case Vn:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case ci:case pc:case In:return{byteLength:4,components:1};case vd:case _d:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vm(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function j1(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,h,d),l.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=s.HALF_FLOAT;else if(h instanceof Uint16Array)u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,d);else{f.sort(i);let m=0;for(let u=1;u<f.length;u++){let v=f[m],p=f[u];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,f[m]=p)}f.length=m+1;for(let u=0,v=f.length;u<v;u++){let p=f[u];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tv=`#ifdef USE_ALPHAHASH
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
#endif`,ev=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rv=`#ifdef USE_AOMAP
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
#endif`,av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ov=`#ifdef USE_BATCHING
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
#endif`,lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dv=`#ifdef USE_IRIDESCENCE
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
#endif`,fv=`#ifdef USE_BUMPMAP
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mv=`#define PI 3.141592653589793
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
} // validated`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wv=`#ifdef USE_ANISOTROPY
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
#endif`,Xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zv=`PhysicalMaterial material;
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
#endif`,Kv=`uniform sampler2D dfgLUT;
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
}`,Jv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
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
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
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
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,B_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q_=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform float backgroundBlurriness;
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`#include <common>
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
}`,ry=`#if DEPTH_PACKING == 3200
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
}`,ay=`#define DISTANCE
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
}`,oy=`#define DISTANCE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,uy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#define LAMBERT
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
}`,my=`#define LAMBERT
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
}`,gy=`#define MATCAP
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
}`,xy=`#define MATCAP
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
}`,vy=`#define NORMAL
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
}`,_y=`#define NORMAL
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
}`,yy=`#define PHONG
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
}`,by=`#define PHONG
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
}`,My=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,Ey=`#define TOON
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
}`,Ty=`uniform float size;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Cy=`uniform vec3 color;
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
}`,Py=`uniform float rotation;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Q1,alphahash_pars_fragment:tv,alphamap_fragment:ev,alphamap_pars_fragment:nv,alphatest_fragment:iv,alphatest_pars_fragment:sv,aomap_fragment:rv,aomap_pars_fragment:av,batching_pars_vertex:ov,batching_vertex:lv,begin_vertex:cv,beginnormal_vertex:hv,bsdfs:uv,iridescence_fragment:dv,bumpmap_pars_fragment:fv,clipping_planes_fragment:pv,clipping_planes_pars_fragment:mv,clipping_planes_pars_vertex:gv,clipping_planes_vertex:xv,color_fragment:vv,color_pars_fragment:_v,color_pars_vertex:yv,color_vertex:bv,common:Mv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Sv,displacementmap_vertex:Ev,emissivemap_fragment:Tv,emissivemap_pars_fragment:Av,colorspace_fragment:Rv,colorspace_pars_fragment:Cv,envmap_fragment:Pv,envmap_common_pars_fragment:Iv,envmap_pars_fragment:Lv,envmap_pars_vertex:Dv,envmap_physical_pars_fragment:Wv,envmap_vertex:kv,fog_vertex:Nv,fog_pars_vertex:Fv,fog_fragment:Uv,fog_pars_fragment:zv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Bv,lights_lambert_fragment:Hv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Gv,lights_toon_fragment:Xv,lights_toon_pars_fragment:qv,lights_phong_fragment:$v,lights_phong_pars_fragment:Yv,lights_physical_fragment:Zv,lights_physical_pars_fragment:Kv,lights_fragment_begin:Jv,lights_fragment_maps:jv,lights_fragment_end:Qv,lightprobes_pars_fragment:t_,logdepthbuf_fragment:e_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:s_,map_fragment:r_,map_pars_fragment:a_,map_particle_fragment:o_,map_particle_pars_fragment:l_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:h_,morphinstance_vertex:u_,morphcolor_vertex:d_,morphnormal_vertex:f_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:x_,normal_pars_fragment:v_,normal_pars_vertex:__,normal_vertex:y_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:E_,opaque_fragment:T_,packing:A_,premultiplied_alpha_fragment:R_,project_vertex:C_,dithering_fragment:P_,dithering_pars_fragment:I_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:N_,shadowmap_vertex:F_,shadowmask_pars_fragment:U_,skinbase_vertex:z_,skinning_pars_vertex:O_,skinning_vertex:B_,skinnormal_vertex:H_,specularmap_fragment:V_,specularmap_pars_fragment:G_,tonemapping_fragment:W_,tonemapping_pars_fragment:X_,transmission_fragment:q_,transmission_pars_fragment:$_,uv_pars_fragment:Y_,uv_pars_vertex:Z_,uv_vertex:K_,worldpos_vertex:J_,background_vert:j_,background_frag:Q_,backgroundCube_vert:ty,backgroundCube_frag:ey,cube_vert:ny,cube_frag:iy,depth_vert:sy,depth_frag:ry,distance_vert:ay,distance_frag:oy,equirect_vert:ly,equirect_frag:cy,linedashed_vert:hy,linedashed_frag:uy,meshbasic_vert:dy,meshbasic_frag:fy,meshlambert_vert:py,meshlambert_frag:my,meshmatcap_vert:gy,meshmatcap_frag:xy,meshnormal_vert:vy,meshnormal_frag:_y,meshphong_vert:yy,meshphong_frag:by,meshphysical_vert:My,meshphysical_frag:wy,meshtoon_vert:Sy,meshtoon_frag:Ey,points_vert:Ty,points_frag:Ay,shadow_vert:Ry,shadow_frag:Cy,sprite_vert:Py,sprite_frag:Iy},Mo=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Oa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kr(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Vi});r.uniforms.tEquirect.value=e;let a=new me(i,r),o=e.minFilter;return e.minFilter===Pn&&(e.minFilter=De),new Br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},th=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Br(1,10,null),this._boxMesh=new me(new kr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eh(s,t,e){return new Mo(s,{minFilter:Pn,generateMipmaps:t,type:Vn,colorSpace:Ra,depthBuffer:e})}function qr(s,t,e){return new ke({name:s,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:un,blending:Vi,depthTest:!1,depthWrite:!1})}function Jp(s){return qr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jp(s){return qr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ly=256,Qp=256,Dy=512,kd=class{constructor(t){this._cubeMapGenerator=new th(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Kc(6/r),16),Ly),o=Math.min(2*a,Qp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=eh(a,!1,!1),n.texture.minFilter=De);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ky());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Wi||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Kc(i),Qp),Dy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ky(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ri={basic:{uniforms:yn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:yn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:yn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:yn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:yn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:yn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:yn([Wt.points,Wt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:yn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:yn([Wt.common,Wt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:yn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:yn([Wt.sprite,Wt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:yn([Wt.common,Wt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:yn([Wt.lights,Wt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ri.physical={uniforms:yn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var jc={r:0,b:0,g:0},Ny=new Yt,_m=new le;_m.set(-1,0,0,0,1,0,0,0,1);function Fy(s,t,e,n,i,r){let a=new qt(0),o=i===!0?0:1,l,c,h=null,d=0,f=null,m=new WeakMap,u=null;function v(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Wi||x===hs||x===ho||x===uo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,x=m.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;u===null&&(u=new kd(s)),x.renderTarget=u.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(w){let b=!1,x=v(w);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(w,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new me(new kr(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:qs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_m),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==we,(h!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new me(new Si(2,2),new ke({name:"BackgroundMaterial",uniforms:qs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(jc,Rd(s)),e.buffers.color.setClear(jc.r,jc.g,jc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:_,dispose:y}}function Uy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(R,I,C,F,P){let k=!1,A=d(R,F,C,I);r!==A&&(r=A,c(r.object)),k=m(R,F,C,P),k&&u(R,F,C,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(R,I,C,F),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function d(R,I,C,F){let P=F.wireframe===!0,k=n[I.id];k===void 0&&(k={},n[I.id]=k);let A=R.isInstancedMesh===!0?R.id:0,D=k[A];D===void 0&&(D={},k[A]=D);let O=D[C.id];O===void 0&&(O={},D[C.id]=O);let W=O[P];return W===void 0&&(W=f(l()),O[P]=W),W}function f(R){let I=[],C=[],F=[];for(let P=0;P<e;P++)I[P]=0,C[P]=0,F[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:F,object:R,attributes:{},index:null}}function m(R,I,C,F){let P=r.attributes,k=I.attributes,A=0,D=C.getAttributes();for(let O in D)if(D[O].location>=0){let U=P[O],V=k[O];if(V===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),U===void 0||U.attribute!==V||V&&U.data!==V.data)return!0;A++}return r.attributesNum!==A||r.index!==F}function u(R,I,C,F){let P={},k=I.attributes,A=0,D=C.getAttributes();for(let O in D)if(D[O].location>=0){let U=k[O];U===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(U=R.instanceColor));let V={};V.attribute=U,U&&U.data&&(V.data=U.data),P[O]=V,A++}r.attributes=P,r.attributesNum=A,r.index=F}function v(){let R=r.newAttributes;for(let I=0,C=R.length;I<C;I++)R[I]=0}function p(R){g(R,0)}function g(R,I){let C=r.newAttributes,F=r.enabledAttributes,P=r.attributeDivisors;C[R]=1,F[R]===0&&(s.enableVertexAttribArray(R),F[R]=1),P[R]!==I&&(s.vertexAttribDivisor(R,I),P[R]=I)}function _(){let R=r.newAttributes,I=r.enabledAttributes;for(let C=0,F=I.length;C<F;C++)I[C]!==R[C]&&(s.disableVertexAttribArray(C),I[C]=0)}function M(R,I,C,F,P,k,A){A===!0?s.vertexAttribIPointer(R,I,C,P,k):s.vertexAttribPointer(R,I,C,F,P,k)}function y(R,I,C,F){v();let P=F.attributes,k=C.getAttributes(),A=I.defaultAttributeValues;for(let D in k){let O=k[D];if(O.location>=0){let W=P[D];if(W===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){let U=W.normalized,V=W.itemSize,H=t.get(W);if(H===void 0)continue;let B=H.buffer,Z=H.type,it=H.bytesPerElement,j=Z===s.INT||Z===s.UNSIGNED_INT||W.gpuType===pc;if(W.isInterleavedBufferAttribute){let rt=W.data,mt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Mt=W.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let st=0;st<O.locationSize;st++)g(O.location+st,rt.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let st=0;st<O.locationSize;st++)p(O.location+st);s.bindBuffer(s.ARRAY_BUFFER,B);for(let st=0;st<O.locationSize;st++)M(O.location+st,V/O.locationSize,Z,U,mt*it,(Mt+V/O.locationSize*st)*it,j)}else{if(W.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)g(O.location+rt,W.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let rt=0;rt<O.locationSize;rt++)p(O.location+rt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let rt=0;rt<O.locationSize;rt++)M(O.location+rt,V/O.locationSize,Z,U,V*it,V/O.locationSize*rt*it,j)}}else if(A!==void 0){let U=A[D];if(U!==void 0)switch(U.length){case 2:s.vertexAttrib2fv(O.location,U);break;case 3:s.vertexAttrib3fv(O.location,U);break;case 4:s.vertexAttrib4fv(O.location,U);break;default:s.vertexAttrib1fv(O.location,U)}}}}_()}function w(){E();for(let R in n){let I=n[R];for(let C in I){let F=I[C];for(let P in F){let k=F[P];for(let A in k)h(k[A].object),delete k[A];delete F[P]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let C in I){let F=I[C];for(let P in F){let k=F[P];for(let A in k)h(k[A].object),delete k[A];delete F[P]}}delete n[R.id]}function x(R){for(let I in n){let C=n[I];for(let F in C){let P=C[F];if(P[R.id]===void 0)continue;let k=P[R.id];for(let A in k)h(k[A].object),delete k[A];delete P[R.id]}}}function S(R){for(let I in n){let C=n[I],F=R.isInstancedMesh===!0?R.id:0,P=C[F];if(P!==void 0){for(let k in P){let A=P[k];for(let D in A)h(A[D].object),delete A[D];delete P[k]}delete C[F],Object.keys(C).length===0&&delete n[I]}}}function E(){T(),a=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function zy(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Oy(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==en&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==We&&x!==In&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function By(s){let t=this,e=null,n=0,i=!1,r=!1,a=new oi,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||i;return i=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let u=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!i||u===null||u.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=h(u,f,M,m);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,u){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,u!==!0||p===null){let g=m+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=m;M!==v;++M,y+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var tm=256,Hy=3,Vy=20,ym=256,bm=16,Gy=3,Wy=new X,Xy=new qt,nh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new th(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Wy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,u=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Xy));let p=new Br(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=u,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tm,Kc(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===hs?this._setSize(t.image.length===0?tm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=eh(t,!1,!1),n=Math.log2(t)-Hy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qy(),this._integrationMaterial=$y());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bm);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Gy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ym*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qy(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ym}u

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
	`)}function $y(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bm}},`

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
	`)}function Yy(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vy}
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
	`)}function Zy(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===ho||m===uo)if(t.has(f)){let u=t.get(f).texture;return o(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let v=new Mo(u.height);return v.fromEquirectangularTexture(s,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,u=m===ho||m===uo,v=m===Wi||m===hs;if(u||v){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new nh(s)),p=u?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return u&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new nh(s)),p=u?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,m){return m===ho?f.mapping=Wi:m===uo&&(f.mapping=hs),f}function l(f){let m=0,u=6;for(let v=0;v<u;v++)f[v]!==void 0&&m++;return m===u}function c(f){let m=f.target;m.removeEventListener("dispose",c);let u=t.get(m);u!==void 0&&(t.delete(m),u.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let u=e.get(m);u!==void 0&&(e.delete(m),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Ky(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&_i("WebGLRenderer: "+n+" extension not supported."),i}}}function Jy(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(u=>delete i[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete i[u.id],a.unregister(u);let v=r.get(u);v&&(t.remove(v),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(u){let v=u.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function d(u){let v=u.index,p=u.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,M=p.count>=65535?Os:zs,y=new M(Math.ceil(_/3)*6,1),w=y.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,E=0;S<_;S+=3){let T=x[S+0],R=x[S+1],I=x[S+2];w[E++]=T,w[E++]=R,w[E++]=R,w[E++]=I,w[E++]=I,w[E++]=T}}else{g=p.version;for(let x=0,S=0;x<_;x+=3){let E=x+0,T=x+1,R=x+2;w[S++]=E,w[S++]=T,w[S++]=T,w[S++]=R,w[S++]=R,w[S++]=E}}y.version=g;let b=r.get(u);b&&t.remove(b),r.set(u,y)}function f(u){let v=r.get(u);if(v){let p=u.index;p!==null&&v.version<p.version&&d(u)}else d(u);return r.get(u)}function m(){for(let u in i){let v=i[u].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function jy(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let v=0;for(let p=0;p<m;p++)v+=f[p];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function tb(s,t,e){let n=new WeakMap,i=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let E=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;m===!0&&(M=1),u===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*d),x=new La(b,y,w,d);x.type=In,x.needsUpdate=!0;let S=M*4;for(let T=0;T<d;T++){let R=p[T],I=g[T],C=_[T],F=y*w*4*T;for(let P=0;P<R.count;P++){let k=P*S;m===!0&&(i.fromBufferAttribute(R,P),b[F+k+0]=i.x,b[F+k+1]=i.y,b[F+k+2]=i.z,b[F+k+3]=0),u===!0&&(i.fromBufferAttribute(I,P),b[F+k+4]=i.x,b[F+k+5]=i.y,b[F+k+6]=i.z,b[F+k+7]=0),v===!0&&(i.fromBufferAttribute(C,P),b[F+k+8]=i.x,b[F+k+9]=i.y,b[F+k+10]=i.z,b[F+k+11]=C.itemSize===4?i.w:1)}}f={count:d,texture:x,size:new Ut(y,w)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let u=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",u),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function eb(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var nb={[ld]:"LINEAR_TONE_MAPPING",[cd]:"REINHARD_TONE_MAPPING",[hd]:"CINEON_TONE_MAPPING",[co]:"ACES_FILMIC_TONE_MAPPING",[dd]:"AGX_TONE_MAPPING",[fd]:"NEUTRAL_TONE_MAPPING",[ud]:"CUSTOM_TONE_MAPPING"};function ib(s,t,e,n,i,r){let a=new An(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new Vs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new me(h,d),m=new Gs(-1,1,1,-1,0,1),u=null,v=null,p=!1,g,_=null,M=[],y=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let E=M[S];E.setSize&&E.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new An(x,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new An(x,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&M.some(T=>T.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Hi(x,S),r===!0&&(c.format=Ti,c.type=Xs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let T=0;T<M.length;T++){let R=M[T];R.setSize&&R.setSize(x,S),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===Ei&&M.length===0)return!1;if(_=x,x!==null){let S=x.width,E=x.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ei,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let E=a,T=o;for(let R=0;R<M.length;R++){let I=M[R];I.enabled!==!1&&(I.render(b,T,E,S),I.needsSwap!==!1&&(E=T,T=T===o?l:o))}if(u!==b.outputColorSpace||v!==b.toneMapping){u=b.outputColorSpace,v=b.toneMapping,d.defines={},xe.getTransfer(u)===we&&(d.defines.SRGB_TRANSFER="");let R=nb[v];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(_),b.render(f,m),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Mm=new Cn,wm=new Hi(1,1),Sm=new Ba(1),Em=new La,Tm=new Ol,Am=new Oa,em=[],nm=[],im=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function $r(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=em[i];if(r===void 0&&(r=new Float32Array(i),em[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function nn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function sh(s,t){let e=nm[t];e===void 0&&(e=new Int32Array(t),nm[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function sb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2fv(this.addr,t),sn(e,t)}}function ab(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;s.uniform3fv(this.addr,t),sn(e,t)}}function ob(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4fv(this.addr,t),sn(e,t)}}function lb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;rm.set(n),s.uniformMatrix2fv(this.addr,!1,rm),sn(e,n)}}function cb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;sm.set(n),s.uniformMatrix3fv(this.addr,!1,sm),sn(e,n)}}function hb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;im.set(n),s.uniformMatrix4fv(this.addr,!1,im),sn(e,n)}}function ub(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function db(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2iv(this.addr,t),sn(e,t)}}function fb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3iv(this.addr,t),sn(e,t)}}function pb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4iv(this.addr,t),sn(e,t)}}function mb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2uiv(this.addr,t),sn(e,t)}}function xb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3uiv(this.addr,t),sn(e,t)}}function vb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4uiv(this.addr,t),sn(e,t)}}function rh(s){return s.version===0&&(s.compareFunction=Ed,s.needsUpdate=!0),s}function _b(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=rh(wm):r=Mm,e.setTexture2D(t||r,i)}function yb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Tm,i)}function bb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=rh(Sm):r=Am,e.setTextureCube(t||r,i)}function Mb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Em,i)}function wb(s){switch(s){case 5126:return sb;case 35664:return rb;case 35665:return ab;case 35666:return ob;case 35674:return lb;case 35675:return cb;case 35676:return hb;case 5124:case 35670:return ub;case 35667:case 35671:return db;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return xb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return Mb}}function Sb(s,t){s.uniform1fv(this.addr,t)}function Eb(s,t){let e=$r(t,this.size,2);s.uniform2fv(this.addr,e)}function Tb(s,t){let e=$r(t,this.size,3);s.uniform3fv(this.addr,e)}function Ab(s,t){let e=$r(t,this.size,4);s.uniform4fv(this.addr,e)}function Rb(s,t){let e=$r(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cb(s,t){let e=$r(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pb(s,t){let e=$r(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ib(s,t){s.uniform1iv(this.addr,t)}function Lb(s,t){s.uniform2iv(this.addr,t)}function Db(s,t){s.uniform3iv(this.addr,t)}function kb(s,t){s.uniform4iv(this.addr,t)}function Nb(s,t){s.uniform1uiv(this.addr,t)}function Fb(s,t){s.uniform2uiv(this.addr,t)}function Ub(s,t){s.uniform3uiv(this.addr,t)}function zb(s,t){s.uniform4uiv(this.addr,t)}function Ob(s,t,e){let n=this.cache,i=t.length,r=sh(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=rh(wm):a=Mm;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Bb(s,t,e){let n=this.cache,i=t.length,r=sh(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Tm,r[a])}function Hb(s,t,e){let n=this.cache,i=t.length,r=sh(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=rh(Sm):a=Am;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Vb(s,t,e){let n=this.cache,i=t.length,r=sh(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Em,r[a])}function Gb(s){switch(s){case 5126:return Sb;case 35664:return Eb;case 35665:return Tb;case 35666:return Ab;case 35674:return Rb;case 35675:return Cb;case 35676:return Pb;case 5124:case 35670:return Ib;case 35667:case 35671:return Lb;case 35668:case 35672:return Db;case 35669:case 35673:return kb;case 5125:return Nb;case 36294:return Fb;case 36295:return Ub;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Vb}}var Nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wb(e.type)}},Fd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gb(e.type)}},Ud=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Ld=/(\w+)(\])?(\[|\.)?/g;function am(s,t){s.seq.push(t),s.map[t.id]=t}function Wb(s,t,e){let n=s.name,i=n.length;for(Ld.lastIndex=0;;){let r=Ld.exec(n),a=Ld.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){am(e,c===void 0?new Nd(o,s,t):new Fd(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Ud(o),am(e,d)),e=d}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Wb(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function om(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Xb=37297,qb=0;function $b(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var lm=new le;function Yb(s){xe._getMatrix(lm,xe.workingColorSpace,s);let t=`mat3( ${lm.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case Ca:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function cm(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$b(s.getShaderSource(t),o)}else return r}function Zb(s,t){let e=Yb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kb={[ld]:"Linear",[cd]:"Reinhard",[hd]:"Cineon",[co]:"ACESFilmic",[dd]:"AgX",[fd]:"Neutral",[ud]:"Custom"};function Jb(s,t){let e=Kb[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qc=new X;function jb(){xe.getLuminanceCoefficients(Qc);let s=Qc.x.toFixed(4),t=Qc.y.toFixed(4),e=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function tM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function bo(s){return s!==""}function hm(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function um(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nM=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(s){return s.replace(nM,iM)}function iM(s,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zd(e)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(s){return s.replace(sM,rM)}function rM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function fm(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var aM={[Ws]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function oM(s){return aM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lM={[hs]:"ENVMAP_MODE_REFRACTION"};function cM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":lM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hM={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function uM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":hM[s.combine]||"ENVMAP_BLENDING_NONE"}function dM(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=oM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cM(e),d=uM(e),f=Qb(e),m=tM(r),u=i.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(v=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Jb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Zb("linearToOutputTexel",e.outputColorSpace),jb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),a=zd(a),a=hm(a,e),a=um(a,e),o=zd(o),o=hm(o,e),o=um(o,e),a=dm(a),o=dm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Wr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+a,M=g+p+o,y=om(i,i.VERTEX_SHADER,_),w=om(i,i.FRAGMENT_SHADER,M);i.attachShader(u,y),i.attachShader(u,w),e.index0AttributeName!==void 0?i.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u);function b(T){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(u)||"",I=i.getShaderInfoLog(y)||"",C=i.getShaderInfoLog(w)||"",F=R.trim(),P=I.trim(),k=C.trim(),A=!0,D=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(A=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,u,y,w);else{let O=cm(i,y,"vertex"),W=cm(i,w,"fragment");ae("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+O+`
`+W)}else F!==""?se("WebGLProgram: Program Info Log:",F):(P===""||k==="")&&(D=!1);D&&(T.diagnostics={runnable:A,programLog:F,vertexShader:{log:P,prefix:v},fragmentShader:{log:k,prefix:p}})}i.deleteShader(y),i.deleteShader(w),x=new Xr(i,u),S=eM(i,u)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(u,Xb)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qb++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=y,this.fragmentShader=w,this}var fM=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bd(t),e.set(t,n)),n}},Bd=class{constructor(t){this.id=fM++,this.code=t,this.usedTimes=0}};function pM(s){return s===ds||s===xo||s===vo}function mM(s,t,e,n,i,r){let a=new Da,o=new Od,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function u(x,S,E,T,R,I){let C=T.fog,F=R.geometry,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,A=t.get(x.envMap||P,k),D=f[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&se("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,U=W!==void 0?W.length:0,V=0;F.morphAttributes.position!==void 0&&(V=1),F.morphAttributes.normal!==void 0&&(V=2),F.morphAttributes.color!==void 0&&(V=3);let H,B,Z,it;if(D){let Gt=Ri[D];H=Gt.vertexShader,B=Gt.fragmentShader}else{H=x.vertexShader,B=x.fragmentShader;let Gt=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,Gt,he),Z=Gt.id,it=he.id}let j=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),mt=R.isInstancedMesh===!0,Mt=R.isBatchedMesh===!0,st=!!x.map,ot=!!x.matcap,Et=!!A,yt=Et&&A.isPMREMTexture===!0,zt=!!x.aoMap,Lt=!!x.lightMap,Ft=!!x.bumpMap&&x.wireframe===!1,Bt=!!x.normalMap,nt=!!x.displacementMap,ft=!!x.emissiveMap,St=!!x.metalnessMap,vt=!!x.roughnessMap,_t=x.anisotropy>0,G=x.clearcoat>0,Dt=x.diffuseRoughness>0,Pt=x.dispersion>0,Rt=x.retroreflectivity>0,gt=x.iridescence>0,Ot=x.sheen>0,Ct=x.transmission>0,kt=_t&&!!x.anisotropyMap,N=G&&!!x.clearcoatMap,L=G&&!!x.clearcoatNormalMap,J=G&&!!x.clearcoatRoughnessMap,lt=Dt&&!!x.diffuseRoughnessMap,Q=gt&&!!x.iridescenceMap,xt=gt&&!!x.iridescenceThicknessMap,q=Ot&&!!x.sheenColorMap,Y=Ot&&!!x.sheenRoughnessMap,K=!!x.specularMap,at=!!x.specularColorMap,wt=!!x.specularIntensityMap,$=Ct&&!!x.transmissionMap,ct=Ct&&!!x.thicknessMap,bt=!!x.gradientMap,Tt=!!x.alphaMap,It=x.alphaTest>0,Nt=!!x.alphaHash,Zt=!!x.extensions,At=Ei;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(At=s.toneMapping);let ce=yt?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Qt={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:H,fragmentShader:B,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Mt,batchingColor:Mt&&R._colorsTexture!==null,instancing:mt,instancingColor:mt&&R.instanceColor!==null,instancingMorph:mt&&R.morphTexture!==null,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:ot,envMap:Et,envMapMode:Et&&A.mapping,envMapPMREM:yt,envMapMaxLod:yt?ce.length-1:null,envMapSize:yt?ce[0].width:null,aoMap:zt,lightMap:Lt,bumpMap:Ft,normalMap:Bt,displacementMap:nt,emissiveMap:ft,normalMapObjectSpace:Bt&&x.normalMapType===Pp,normalMapTangentSpace:Bt&&x.normalMapType===_o,packedNormalMap:Bt&&x.normalMapType===_o&&pM(x.normalMap.format),metalnessMap:St,roughnessMap:vt,anisotropy:_t,anisotropyMap:kt,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:L,clearcoatRoughnessMap:J,diffuseRoughness:Dt,diffuseRoughnessMap:lt,dispersion:Pt,retroreflection:Rt,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:xt,sheen:Ot,sheenColorMap:q,sheenRoughnessMap:Y,specularMap:K,specularColorMap:at,specularIntensityMap:wt,transmission:Ct,transmissionMap:$,thicknessMap:ct,gradientMap:bt,opaque:x.transparent===!1&&x.blending===Vr&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:It,alphaHash:Nt,combine:x.combine,mapUv:st&&m(x.map.channel),aoMapUv:zt&&m(x.aoMap.channel),lightMapUv:Lt&&m(x.lightMap.channel),bumpMapUv:Ft&&m(x.bumpMap.channel),normalMapUv:Bt&&m(x.normalMap.channel),displacementMapUv:nt&&m(x.displacementMap.channel),emissiveMapUv:ft&&m(x.emissiveMap.channel),metalnessMapUv:St&&m(x.metalnessMap.channel),roughnessMapUv:vt&&m(x.roughnessMap.channel),anisotropyMapUv:kt&&m(x.anisotropyMap.channel),clearcoatMapUv:N&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:L&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:q&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(x.sheenRoughnessMap.channel),specularMapUv:K&&m(x.specularMap.channel),specularColorMapUv:at&&m(x.specularColorMap.channel),specularIntensityMapUv:wt&&m(x.specularIntensityMap.channel),transmissionMapUv:$&&m(x.transmissionMap.channel),thicknessMapUv:ct&&m(x.thicknessMap.channel),alphaMapUv:Tt&&m(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Bt||_t),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(st||Tt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:rt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:V,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ve,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)S.push(E),S.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=f[x.type],E;if(S){let T=Ri[S];E=Yp.clone(T.uniforms)}else E=x.uniforms;return E}function M(x,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new dM(s,S,x,i),c.push(E),h.set(S,E)),E}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function gM(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function xM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function pm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function mm(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,u,v,p,g){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:m,material:u,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},s[t]=_):(_.id=f.id,_.object=f,_.geometry=m,_.material=u,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function l(f,m,u,v,p,g,_){_.reversedDepth===!0&&(p=-p);let M=o(f,m,u,v,p,g);u.transmission>0?n.push(M):u.transparent===!0?i.push(M):e.push(M)}function c(f,m,u,v,p,g){let _=o(f,m,u,v,p,g);u.transmission>0?n.unshift(_):u.transparent===!0?i.unshift(_):e.unshift(_)}function h(f,m){e.length>1&&e.sort(f||xM),n.length>1&&n.sort(m||pm),i.length>1&&i.sort(m||pm)}function d(){for(let f=t,m=s.length;f<m;f++){let u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function vM(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new mm,s.set(n,[a])):i>=r.length?(a=new mm,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function _M(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new qt};break;case"SpotLight":e={position:new X,direction:new X,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function yM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var bM=0;function MM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wM(s){let t=new _M,e=yM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new X,r=new Yt,a=new Yt;function o(c){let h=0,d=0,f=0,m=0,u=0,v=0,p=0,g=0,_=0,M=0,y=0,w=0,b=0,x=0,S=0,E=0;c.sort(MM);for(let R=0,I=c.length;R<I;R++){let C=c[R],F=C.color,P=C.intensity,k=C.distance,A=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ds?A=C.shadow.map.texture:A=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=F.r*P,d+=F.g*P,f+=F.b*P;else if(C.isSunLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,W=e.get(C);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[u]=W,n.sunShadowMap[u]=A;let U=O.getViewportCount();for(let V=0;V<U;V++)n.sunShadowMatrix[v+V]=O.getMatrix(V),n.sunShadowCascade[v+V]=O._cascadeData[V];v+=U,u++}n.sun[m]=D,m++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,W=e.get(C);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=A,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=D,p++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(F).multiplyScalar(P),D.distance=k,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[_]=D;let O=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,O.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=O.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=A,x++}_++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(F).multiplyScalar(P),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=D,M++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let O=C.shadow,W=e.get(C);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=A,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=D,g++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(P),D.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[y]=D,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let T=n.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==u||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,T.sunLength=m,T.directionalLength=p,T.pointLength=g,T.spotLength=_,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=u,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=x,T.numSpotMaps=S,n.version=bM++)}function l(c,h){let d=0,f=0,m=0,u=0,v=0,p=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),f++}else if(y.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),m++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function gm(s){let t=new wM(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function SM(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new gm(s),t.set(i,[o])):r>=a.length?(o=new gm(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var EM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TM=`uniform sampler2D shadow_pass;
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
}`,AM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],RM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],xm=new Yt,yo=new X,Dd=new X;function CM(s,t,e){let n=new Zn,i=new Ut,r=new Ut,a=new ne,o=new Or,l=new jl,c={},h=e.maxTextureSize,d={[cs]:un,[un]:cs,[ve]:ve},f=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:EM,fragmentShader:TM}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let u=new _e;u.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new me(u,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let g=this.type;this.render=function(b,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===cp&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let E=s.getRenderTarget(),T=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Vi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(P=>P.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,P=b.length;F<P;F++){let k=b[F],A=k.shadow;if(A===void 0){se("WebGLShadowMap:",k,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);let D=A.getFrameExtents();i.multiply(D),r.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/D.x),i.x=r.x*D.x,A.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/D.y),i.y=r.y*D.y,A.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(A.camera._reversedDepth=O,A.map===null||C===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Hr){if(k.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new An(i.x,i.y,{format:ds,type:Vn,minFilter:De,magFilter:De,generateMipmaps:!1}),A.map.texture.name=k.name+".shadowMap",A.map.depthTexture=new Hi(i.x,i.y,In),A.map.depthTexture.name=k.name+".shadowMapDepth",A.map.depthTexture.format=yi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Te,A.map.depthTexture.magFilter=Te}else k.isPointLight?(A.map=new Mo(i.x),A.map.depthTexture=new Ba(i.x,ci)):(A.map=new An(i.x,i.y),A.map.depthTexture=new Hi(i.x,i.y,ci)),A.map.depthTexture.name=k.name+".shadowMap",A.map.depthTexture.format=yi,this.type===Ws?(A.map.depthTexture.compareFunction=O?Sd:wd,A.map.depthTexture.minFilter=De,A.map.depthTexture.magFilter=De):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Te,A.map.depthTexture.magFilter=Te);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==i.x||A.map.height!==i.y)&&A.map.setSize(i.x,i.y);let W=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();k.isPointLight!==!0&&A.updateMatrices(k,S);let U=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:S.layers;for(let V=0;V<W;V++){let H=A.getCamera(V);if(k.isPointLight){let B=A.camera,Z=A.matrix,it=k.distance||B.far;it!==B.far&&(B.far=it,B.updateProjectionMatrix()),yo.setFromMatrixPosition(k.matrixWorld),B.position.copy(yo),Dd.copy(B.position),Dd.add(AM[V]),B.up.copy(RM[V]),B.lookAt(Dd),B.updateMatrixWorld(),Z.makeTranslation(-yo.x,-yo.y,-yo.z),xm.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),A._frustum.setFromProjectionMatrix(xm,B.coordinateSystem,B.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)s.setRenderTarget(A.map,V),s.clear();else{V===0&&(s.setRenderTarget(A.map),s.clear());let B=A.getViewport(V);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),I.viewport(a)}n=A.getFrustum(V),y(x,S,H,k,U,this.type)}A.isPointLightShadow!==!0&&this.type===Hr&&_(A,S),A.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(E,T,R)};function _(b,x){let S=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new An(i.x,i.y,{format:ds,type:Vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,S,f,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,S,m,v,null)}function M(b,x,S,E){let T=null,R=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,C=x.uuid,F=c[I];F===void 0&&(F={},c[I]=F);let P=F[C];P===void 0&&(P=T.clone(),F[C]=P,x.addEventListener("dispose",w)),T=P}if(T.visible=x.visible,T.wireframe=x.wireframe,E===Hr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=s.properties.get(T);I.light=S}return T}function y(b,x,S,E,T,R){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Hr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let F=t.update(b),P=b.material;if(Array.isArray(P)){let k=F.groups;for(let A=0,D=k.length;A<D;A++){let O=k[A],W=P[O.materialIndex];if(W&&W.visible){let U=M(b,W,E,R);b.onBeforeShadow(s,b,x,S,F,U,O),s.renderBufferDirect(S,null,F,U,b,O),b.onAfterShadow(s,b,x,S,F,U,O)}}}else if(P.visible){let k=M(b,P,E,R);b.onBeforeShadow(s,b,x,S,F,k,null),s.renderBufferDirect(S,null,F,k,b,null),b.onAfterShadow(s,b,x,S,F,k,null)}}let C=b.children;for(let F=0,P=C.length;F<P;F++)y(C[F],x,S,E,T,R)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let E=c[S],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function PM(s,t){function e(){let $=!1,ct=new ne,bt=null,Tt=new ne(0,0,0,0);return{setMask:function(It){bt!==It&&!$&&(s.colorMask(It,It,It,It),bt=It)},setLocked:function(It){$=It},setClear:function(It,Nt,Zt,At,ce){ce===!0&&(It*=At,Nt*=At,Zt*=At),ct.set(It,Nt,Zt,At),Tt.equals(ct)===!1&&(s.clearColor(It,Nt,Zt,At),Tt.copy(ct))},reset:function(){$=!1,bt=null,Tt.set(-1,0,0,0)}}}function n(){let $=!1,ct=!1,bt=null,Tt=null,It=null;return{setReversed:function(Nt){if(ct!==Nt){let Zt=t.get("EXT_clip_control");Nt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),ct=Nt;let At=It;It=null,this.setClear(At)}},getReversed:function(){return ct},setTest:function(Nt){Nt?rt(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(Nt){bt!==Nt&&!$&&(s.depthMask(Nt),bt=Nt)},setFunc:function(Nt){if(ct&&(Nt=Bp[Nt]),Tt!==Nt){switch(Nt){case Rl:s.depthFunc(s.NEVER);break;case Cl:s.depthFunc(s.ALWAYS);break;case Tr:s.depthFunc(s.LESS);break;case Ar:s.depthFunc(s.LEQUAL);break;case Pl:s.depthFunc(s.EQUAL);break;case Il:s.depthFunc(s.GEQUAL);break;case Ll:s.depthFunc(s.GREATER);break;case Dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=Nt}},setLocked:function(Nt){$=Nt},setClear:function(Nt){It!==Nt&&(It=Nt,ct&&(Nt=1-Nt),s.clearDepth(Nt))},reset:function(){$=!1,bt=null,Tt=null,It=null,ct=!1}}}function i(){let $=!1,ct=null,bt=null,Tt=null,It=null,Nt=null,Zt=null,At=null,ce=null;return{setTest:function(Qt){$||(Qt?rt(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(Qt){ct!==Qt&&!$&&(s.stencilMask(Qt),ct=Qt)},setFunc:function(Qt,Gt,he){(bt!==Qt||Tt!==Gt||It!==he)&&(s.stencilFunc(Qt,Gt,he),bt=Qt,Tt=Gt,It=he)},setOp:function(Qt,Gt,he){(Nt!==Qt||Zt!==Gt||At!==he)&&(s.stencilOp(Qt,Gt,he),Nt=Qt,Zt=Gt,At=he)},setLocked:function(Qt){$=Qt},setClear:function(Qt){ce!==Qt&&(s.clearStencil(Qt),ce=Qt)},reset:function(){$=!1,ct=null,bt=null,Tt=null,It=null,Nt=null,Zt=null,At=null,ce=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},f={},m=new WeakMap,u=[],v=null,p=!1,g=null,_=null,M=null,y=null,w=null,b=null,x=null,S=new qt(0,0,0),E=0,T=!1,R=null,I=null,C=null,F=null,P=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,D=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(O)[1]),A=D>=1):O.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),A=D>=2);let W=null,U={},V=s.getParameter(s.SCISSOR_BOX),H=s.getParameter(s.VIEWPORT),B=new ne().fromArray(V),Z=new ne().fromArray(H);function it($,ct,bt,Tt){let It=new Uint8Array(4),Nt=s.createTexture();s.bindTexture($,Nt),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<bt;Zt++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,Tt,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(ct+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return Nt}let j={};j[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Ar),Bt(!1),nt(nd),rt(s.CULL_FACE),Lt(Vi);function rt($){h[$]!==!0&&(s.enable($),h[$]=!0)}function mt($){h[$]!==!1&&(s.disable($),h[$]=!1)}function Mt($,ct){return $===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===ct&&f[s.READ_FRAMEBUFFER]===ct?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ct),f[s.DRAW_FRAMEBUFFER]=ct,f[s.READ_FRAMEBUFFER]=ct,!0):f[$]===ct?!1:(s.bindFramebuffer($,ct),f[$]=ct,!0)}function st($){return $===s.FRAMEBUFFER&&($=s.DRAW_FRAMEBUFFER),f[$]||null}function ot($,ct){let bt=u,Tt=!1;if($){bt=m.get(ct),bt===void 0&&(bt=[],m.set(ct,bt));let It=$.textures;if(bt.length!==It.length||bt[0]!==s.COLOR_ATTACHMENT0){for(let Nt=0,Zt=It.length;Nt<Zt;Nt++)bt[Nt]=s.COLOR_ATTACHMENT0+Nt;bt.length=It.length,Tt=!0}}else bt[0]!==s.BACK&&(bt[0]=s.BACK,Tt=!0);Tt&&s.drawBuffers(bt)}function Et($){return v!==$?(s.useProgram($),v=$,!0):!1}let yt={[Gi]:s.FUNC_ADD,[hp]:s.FUNC_SUBTRACT,[up]:s.FUNC_REVERSE_SUBTRACT};yt[dp]=s.MIN,yt[fp]=s.MAX;let zt={[pp]:s.ZERO,[mp]:s.ONE,[gp]:s.SRC_COLOR,[ad]:s.SRC_ALPHA,[yp]:s.SRC_ALPHA_SATURATE,[vp]:s.DST_COLOR,[oo]:s.DST_ALPHA,[xp]:s.ONE_MINUS_SRC_COLOR,[od]:s.ONE_MINUS_SRC_ALPHA,[_p]:s.ONE_MINUS_DST_COLOR,[lo]:s.ONE_MINUS_DST_ALPHA,[bp]:s.CONSTANT_COLOR,[Mp]:s.ONE_MINUS_CONSTANT_COLOR,[wp]:s.CONSTANT_ALPHA,[Sp]:s.ONE_MINUS_CONSTANT_ALPHA};function Lt($,ct,bt,Tt,It,Nt,Zt,At,ce,Qt){if($===Vi){p===!0&&(mt(s.BLEND),p=!1);return}if(p===!1&&(rt(s.BLEND),p=!0),$!==uc){if($!==g||Qt!==T){if((_!==Gi||w!==Gi)&&(s.blendEquation(s.FUNC_ADD),_=Gi,w=Gi),Qt)switch($){case Vr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case id:s.blendFunc(s.ONE,s.ONE);break;case sd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ae("WebGLState: Invalid blending: ",$);break}else switch($){case Vr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case id:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sd:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",$);break}M=null,y=null,b=null,x=null,S.set(0,0,0),E=0,g=$,T=Qt}return}It=It||ct,Nt=Nt||bt,Zt=Zt||Tt,(ct!==_||It!==w)&&(s.blendEquationSeparate(yt[ct],yt[It]),_=ct,w=It),(bt!==M||Tt!==y||Nt!==b||Zt!==x)&&(s.blendFuncSeparate(zt[bt],zt[Tt],zt[Nt],zt[Zt]),M=bt,y=Tt,b=Nt,x=Zt),(At.equals(S)===!1||ce!==E)&&(s.blendColor(At.r,At.g,At.b,ce),S.copy(At),E=ce),g=$,T=!1}function Ft($,ct){$.side===ve?mt(s.CULL_FACE):rt(s.CULL_FACE);let bt=$.side===un;ct&&(bt=!bt),Bt(bt),$.blending===Vr&&$.transparent===!1?Lt(Vi):Lt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let Tt=$.stencilWrite;o.setTest(Tt),Tt&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),St($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt($){R!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),R=$)}function nt($){$!==op?(rt(s.CULL_FACE),$!==I&&($===nd?s.cullFace(s.BACK):$===lp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),I=$}function ft($){$!==C&&(A&&s.lineWidth($),C=$)}function St($,ct,bt){$?(rt(s.POLYGON_OFFSET_FILL),(F!==ct||P!==bt)&&(F=ct,P=bt,a.getReversed()&&(ct=-ct,bt=-bt),s.polygonOffset(ct,bt))):mt(s.POLYGON_OFFSET_FILL)}function vt($){$?rt(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function _t($){$===void 0&&($=s.TEXTURE0+k-1),W!==$&&(s.activeTexture($),W=$)}function G($,ct,bt){bt===void 0&&(W===null?bt=s.TEXTURE0+k-1:bt=W);let Tt=U[bt];Tt===void 0&&(Tt={type:void 0,texture:void 0},U[bt]=Tt),(Tt.type!==$||Tt.texture!==ct)&&(W!==bt&&(s.activeTexture(bt),W=bt),s.bindTexture($,ct||j[$]),Tt.type=$,Tt.texture=ct)}function Dt(){let $=U[W];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Pt(){try{s.compressedTexImage2D(...arguments)}catch($){ae("WebGLState:",$)}}function Rt(){try{s.compressedTexImage3D(...arguments)}catch($){ae("WebGLState:",$)}}function gt(){try{s.texSubImage2D(...arguments)}catch($){ae("WebGLState:",$)}}function Ot(){try{s.texSubImage3D(...arguments)}catch($){ae("WebGLState:",$)}}function Ct(){try{s.compressedTexSubImage2D(...arguments)}catch($){ae("WebGLState:",$)}}function kt(){try{s.compressedTexSubImage3D(...arguments)}catch($){ae("WebGLState:",$)}}function N(){try{s.texStorage2D(...arguments)}catch($){ae("WebGLState:",$)}}function L(){try{s.texStorage3D(...arguments)}catch($){ae("WebGLState:",$)}}function J(){try{s.texImage2D(...arguments)}catch($){ae("WebGLState:",$)}}function lt(){try{s.texImage3D(...arguments)}catch($){ae("WebGLState:",$)}}function Q($){return d[$]!==void 0?d[$]:s.getParameter($)}function xt($,ct){d[$]!==ct&&(s.pixelStorei($,ct),d[$]=ct)}function q($){B.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),B.copy($))}function Y($){Z.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),Z.copy($))}function K($,ct){let bt=c.get(ct);bt===void 0&&(bt=new WeakMap,c.set(ct,bt));let Tt=bt.get($);Tt===void 0&&(Tt=s.getUniformBlockIndex(ct,$.name),s.uniformBlockBinding(ct,Tt,Tt),bt.set($,Tt))}function at($,ct,bt){let It=c.get(ct).get($);l[It]!==bt&&(s.bindBufferBase(s.UNIFORM_BUFFER,It,bt),l[It]=bt)}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,U={},f={},l={},m=new WeakMap,u=[],v=null,p=!1,g=null,_=null,M=null,y=null,w=null,b=null,x=null,S=new qt(0,0,0),E=0,T=!1,R=null,I=null,C=null,F=null,P=null,B.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:mt,bindFramebuffer:Mt,getBoundFramebuffer:st,drawBuffers:ot,useProgram:Et,setBlending:Lt,setMaterial:Ft,setFlipSided:Bt,setCullFace:nt,setLineWidth:ft,setPolygonOffset:St,setScissorTest:vt,activeTexture:_t,bindTexture:G,unbindTexture:Dt,compressedTexImage2D:Pt,compressedTexImage3D:Rt,texImage2D:J,texImage3D:lt,pixelStorei:xt,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:at,texStorage2D:N,texStorage3D:L,texSubImage2D:gt,texSubImage3D:Ot,compressedTexSubImage2D:Ct,compressedTexSubImage3D:kt,scissor:q,viewport:Y,reset:wt}}function IM(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,d=new Set,f,m=new WeakMap,u=new Set,v=new FinalizationRegistry(N=>u.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,L){return p?new OffscreenCanvas(N,L):Pa("canvas")}function _(N,L,J){let lt=1,Q=kt(N);if((Q.width>J||Q.height>J)&&(lt=J/Math.max(Q.width,Q.height)),lt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let xt=Math.floor(lt*Q.width),q=Math.floor(lt*Q.height);f===void 0&&(f=g(xt,q));let Y=L?g(xt,q):f;return Y.width=xt,Y.height=q,Y.getContext("2d").drawImage(N,0,0,xt,q),se("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+xt+"x"+q+")."),Y}else return"data"in N&&se("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),N;return N}function M(N){return N.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){s.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(N,L,J,lt,Q,xt=!1){if(N!==null){if(s[N]!==void 0)return s[N];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let q;lt&&(q=t.get("EXT_texture_norm16"),q||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=L;if(L===s.RED&&(J===s.FLOAT&&(Y=s.R32F),J===s.HALF_FLOAT&&(Y=s.R16F),J===s.UNSIGNED_BYTE&&(Y=s.R8),J===s.UNSIGNED_SHORT&&q&&(Y=q.R16_EXT),J===s.SHORT&&q&&(Y=q.R16_SNORM_EXT)),L===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(Y=s.R8UI),J===s.UNSIGNED_SHORT&&(Y=s.R16UI),J===s.UNSIGNED_INT&&(Y=s.R32UI),J===s.BYTE&&(Y=s.R8I),J===s.SHORT&&(Y=s.R16I),J===s.INT&&(Y=s.R32I)),L===s.RG&&(J===s.FLOAT&&(Y=s.RG32F),J===s.HALF_FLOAT&&(Y=s.RG16F),J===s.UNSIGNED_BYTE&&(Y=s.RG8),J===s.UNSIGNED_SHORT&&q&&(Y=q.RG16_EXT),J===s.SHORT&&q&&(Y=q.RG16_SNORM_EXT)),L===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(Y=s.RG8UI),J===s.UNSIGNED_SHORT&&(Y=s.RG16UI),J===s.UNSIGNED_INT&&(Y=s.RG32UI),J===s.BYTE&&(Y=s.RG8I),J===s.SHORT&&(Y=s.RG16I),J===s.INT&&(Y=s.RG32I)),L===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),J===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),J===s.UNSIGNED_INT&&(Y=s.RGB32UI),J===s.BYTE&&(Y=s.RGB8I),J===s.SHORT&&(Y=s.RGB16I),J===s.INT&&(Y=s.RGB32I)),L===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),J===s.UNSIGNED_INT&&(Y=s.RGBA32UI),J===s.BYTE&&(Y=s.RGBA8I),J===s.SHORT&&(Y=s.RGBA16I),J===s.INT&&(Y=s.RGBA32I)),L===s.RGB&&(J===s.UNSIGNED_SHORT&&q&&(Y=q.RGB16_EXT),J===s.SHORT&&q&&(Y=q.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),L===s.RGBA){let K=xt?Ca:xe.getTransfer(Q);J===s.FLOAT&&(Y=s.RGBA32F),J===s.HALF_FLOAT&&(Y=s.RGBA16F),J===s.UNSIGNED_BYTE&&(Y=K===we?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&q&&(Y=q.RGBA16_EXT),J===s.SHORT&&q&&(Y=q.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(N,L){let J;return N?L===null||L===ci||L===Xs?J=s.DEPTH24_STENCIL8:L===In?J=s.DEPTH32F_STENCIL8:L===Gr&&(J=s.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ci||L===Xs?J=s.DEPTH_COMPONENT24:L===In?J=s.DEPTH_COMPONENT32F:L===Gr&&(J=s.DEPTH_COMPONENT16),J}function S(N,L){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Te&&N.minFilter!==De?Math.log2(Math.max(L.width,L.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?L.mipmaps.length:1}function E(N){let L=new WeakRef(N);n.get(N).__ref=L,u.add(L),v.register(N,L,L)}function T(N){let L=n.get(N).__ref;L!==void 0&&(u.delete(L),v.unregister(L))}function R(N){C(N.target)}function I(N){F(N.target)}function C(N){N.removeEventListener("dispose",R),T(N),k(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function F(N){N.removeEventListener("dispose",I),T(N),D(N)}function P(){for(let N of u){let L=N.deref();L!==void 0&&(L.isRenderTarget===!0?F(L):C(L))}u.clear(),d.clear()}function k(N){let L=n.get(N);if(L.__webglInit===void 0)return;let J=N.source,lt=m.get(J);if(lt){let Q=lt[L.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&A(N),Object.keys(lt).length===0&&m.delete(J)}n.remove(N)}function A(N){let L=n.get(N);s.deleteTexture(L.__webglTexture);let J=N.source,lt=m.get(J);delete lt[L.__cacheKey],a.memory.textures--}function D(N){let L=n.get(N);L.__depthDisposeCallback&&L.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&C(J),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(L.__webglFramebuffer[Q]))for(let xt=0;xt<L.__webglFramebuffer[Q].length;xt++)s.deleteFramebuffer(L.__webglFramebuffer[Q][xt]);else s.deleteFramebuffer(L.__webglFramebuffer[Q]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[Q])}else{if(Array.isArray(L.__webglFramebuffer))for(let Q=0;Q<L.__webglFramebuffer.length;Q++)s.deleteFramebuffer(L.__webglFramebuffer[Q]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Q=0;Q<L.__webglColorRenderbuffer.length;Q++)L.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[Q]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let lt=N.textures;for(let Q=0,xt=lt.length;Q<xt;Q++){let q=n.get(lt[Q]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(lt[Q])}n.remove(N)}let O=0;function W(){O=0}function U(){return O}function V(N){O=N}function H(){let N=O;return N>=i.maxTextures&&se("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,N}function B(N){let L=[];return L.push(N.wrapS),L.push(N.wrapT),L.push(N.wrapR||0),L.push(N.magFilter),L.push(N.minFilter),L.push(N.anisotropy),L.push(N.internalFormat),L.push(N.format),L.push(N.type),L.push(N.generateMipmaps),L.push(N.mipmapsAutoUpdate),L.push(N.premultiplyAlpha),L.push(N.flipY),L.push(N.unpackAlignment),L.push(N.colorSpace),L.join()}function Z(N,L){let J=n.get(N);if(N.isVideoTexture&&Ot(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let lt=N.image;if(lt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(J,N,L);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+L)}function it(N,L){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Lt(J,N,L);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+L)}function j(N,L){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Lt(J,N,L);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+L)}function rt(N,L){let J=n.get(N);if(N.version>0&&J.__version!==N.version){Ft(J,N,L);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+L)}let mt={[is]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[kl]:s.MIRRORED_REPEAT},Mt={[Te]:s.NEAREST,[fc]:s.NEAREST_MIPMAP_NEAREST,[md]:s.NEAREST_MIPMAP_LINEAR,[De]:s.LINEAR,[Rp]:s.LINEAR_MIPMAP_NEAREST,[Pn]:s.LINEAR_MIPMAP_LINEAR},st={[Lp]:s.NEVER,[Ed]:s.ALWAYS,[Dp]:s.LESS,[wd]:s.LEQUAL,[kp]:s.EQUAL,[Sd]:s.GEQUAL,[Np]:s.GREATER,[Fp]:s.NOTEQUAL};function ot(N,L){let J=L.magFilter,lt=L.minFilter;if(L.type===In&&L.format!==yi&&L.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((J!==Te||lt!==Te&&lt!==fc)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Te,lt=lt!==Te&&lt!==De&&L.mipmaps.length>0?fc:Te),s.texParameteri(N,s.TEXTURE_WRAP_S,mt[L.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,mt[L.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,mt[L.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Mt[J]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Mt[lt]),L.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,st[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Te||L.minFilter!==md&&L.minFilter!==Pn||L.type===In&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Et(N,L){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,L.addEventListener("dispose",R),E(L));let lt=L.source,Q=m.get(lt);Q===void 0&&(Q={},m.set(lt,Q));let xt=B(L);if(xt!==N.__cacheKey){Q[xt]===void 0&&(Q[xt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),Q[xt].usedTimes++;let q=Q[N.__cacheKey];q!==void 0&&(Q[N.__cacheKey].usedTimes--,q.usedTimes===0&&A(L)),N.__cacheKey=xt,N.__webglTexture=Q[xt].texture}return J}function yt(N,L,J){return Math.floor(Math.floor(N/J)/L)}function zt(N,L,J,lt){let xt=N.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,J,lt,L.data);else{xt.sort((wt,$)=>wt.start-$.start);let q=0;for(let wt=1;wt<xt.length;wt++){let $=xt[q],ct=xt[wt],bt=$.start+$.count,Tt=yt(ct.start,L.width,4),It=yt($.start,L.width,4);ct.start<=bt+1&&Tt===It&&yt(ct.start+ct.count-1,L.width,4)===Tt?$.count=Math.max($.count,ct.start+ct.count-$.start):(++q,xt[q]=ct)}xt.length=q+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let wt=0,$=xt.length;wt<$;wt++){let ct=xt[wt],bt=Math.floor(ct.start/4),Tt=Math.ceil(ct.count/4),It=bt%L.width,Nt=Math.floor(bt/L.width),Zt=Tt,At=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,It),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,It,Nt,Zt,At,J,lt,L.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function Lt(N,L,J){let lt=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(lt=s.TEXTURE_3D);let Q=Et(N,L),xt=L.source;e.bindTexture(lt,N.__webglTexture,s.TEXTURE0+J);let q=n.get(xt);if(xt.version!==q.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let At=xe.getPrimaries(xe.workingColorSpace),ce=L.colorSpace===Ln?null:xe.getPrimaries(L.colorSpace),Qt=L.colorSpace===Ln||At===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment);let K=_(L.image,!1,i.maxTextureSize);K=Ct(L,K);let at=r.convert(L.format,L.colorSpace),wt=r.convert(L.type),$=b(L.internalFormat,at,wt,L.normalized,L.colorSpace,L.isVideoTexture);ot(lt,L);let ct,bt=L.mipmaps,Tt=L.isVideoTexture!==!0,It=q.__version===void 0||Q===!0,Nt=xt.dataReady,Zt=S(L,K);if(L.isDepthTexture)$=x(L.format===Ti,L.type),It&&(Tt?e.texStorage2D(s.TEXTURE_2D,1,$,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,$,K.width,K.height,0,at,wt,null));else if(L.isDataTexture)if(bt.length>0){Tt&&It&&e.texStorage2D(s.TEXTURE_2D,Zt,$,bt[0].width,bt[0].height);for(let At=0,ce=bt.length;At<ce;At++)ct=bt[At],Tt?Nt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,ct.width,ct.height,at,wt,ct.data):e.texImage2D(s.TEXTURE_2D,At,$,ct.width,ct.height,0,at,wt,ct.data);L.generateMipmaps=!1}else Tt?(It&&e.texStorage2D(s.TEXTURE_2D,Zt,$,K.width,K.height),Nt&&zt(L,K,at,wt)):e.texImage2D(s.TEXTURE_2D,0,$,K.width,K.height,0,at,wt,K.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Tt&&It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,$,bt[0].width,bt[0].height,K.depth);for(let At=0,ce=bt.length;At<ce;At++)if(ct=bt[At],L.format!==en)if(at!==null)if(Tt){if(Nt)if(L.layerUpdates.size>0){let Qt=Id(ct.width,ct.height,L.format,L.type);for(let Gt of L.layerUpdates){let he=ct.data.subarray(Gt*Qt/ct.data.BYTES_PER_ELEMENT,(Gt+1)*Qt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,Gt,ct.width,ct.height,1,at,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,ct.width,ct.height,K.depth,at,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,At,$,ct.width,ct.height,K.depth,0,ct.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,ct.width,ct.height,K.depth,at,wt,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,At,$,ct.width,ct.height,K.depth,0,at,wt,ct.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Tt&&It&&e.texStorage2D(s.TEXTURE_2D,Zt,$,bt[0].width,bt[0].height);for(let At=0,ce=bt.length;At<ce;At++)ct=bt[At],L.format!==en?at!==null?Tt?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,At,0,0,ct.width,ct.height,at,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,At,$,ct.width,ct.height,0,ct.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Nt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,ct.width,ct.height,at,wt,ct.data):e.texImage2D(s.TEXTURE_2D,At,$,ct.width,ct.height,0,at,wt,ct.data)}else if(L.isDataArrayTexture)if(Tt){if(It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,$,K.width,K.height,K.depth),Nt)if(L.layerUpdates.size>0){let At=Id(K.width,K.height,L.format,L.type);for(let ce of L.layerUpdates){let Qt=K.data.subarray(ce*At/K.data.BYTES_PER_ELEMENT,(ce+1)*At/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,K.width,K.height,1,at,wt,Qt)}L.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,wt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,$,K.width,K.height,K.depth,0,at,wt,K.data);else if(L.isData3DTexture)Tt?(It&&e.texStorage3D(s.TEXTURE_3D,Zt,$,K.width,K.height,K.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,wt,K.data)):e.texImage3D(s.TEXTURE_3D,0,$,K.width,K.height,K.depth,0,at,wt,K.data);else if(L.isFramebufferTexture){if(It)if(Tt)e.texStorage2D(s.TEXTURE_2D,Zt,$,K.width,K.height);else{let At=K.width,ce=K.height;for(let Qt=0;Qt<Zt;Qt++)e.texImage2D(s.TEXTURE_2D,Qt,$,At,ce,0,at,wt,null),At>>=1,ce>>=1}}else if(L.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let At=s.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==At){At.appendChild(K),d.add(L),At.onpaint=he=>{let Ye=he.changedElements;for(let ei of d)Ye.includes(ei.image)&&(ei.needsUpdate=!0)},At.requestPaint();return}let ce;try{ce=At.getElementImageDefaultSize(K)}catch(he){if(he.name!=="InvalidStateError")throw he;At.requestPaint();return}let Qt=Math.ceil(ce.width),Gt=Math.ceil(ce.height);if(Qt===0||Gt===0)return;(It||N.__width!==Qt||N.__height!==Gt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Qt,Gt,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Qt,N.__height=Gt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Qt,height:Gt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Tt&&It){let At=kt(bt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,$,At.width,At.height)}for(let At=0,ce=bt.length;At<ce;At++)ct=bt[At],Tt?Nt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,at,wt,ct):e.texImage2D(s.TEXTURE_2D,At,$,at,wt,ct);L.generateMipmaps=!1}else if(Tt){if(It){let At=kt(K);e.texStorage2D(s.TEXTURE_2D,Zt,$,At.width,At.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,wt,K)}else e.texImage2D(s.TEXTURE_2D,0,$,at,wt,K);M(L)&&L.mipmapsAutoUpdate===!0&&y(lt),q.__version=xt.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Ft(N,L,J){if(L.image.length!==6)return;let lt=Et(N,L),Q=L.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+J);let xt=n.get(Q);if(Q.version!==xt.__version||lt===!0){e.activeTexture(s.TEXTURE0+J);let q=xe.getPrimaries(xe.workingColorSpace),Y=L.colorSpace===Ln?null:xe.getPrimaries(L.colorSpace),K=L.colorSpace===Ln||q===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=L.isCompressedTexture||L.image[0].isCompressedTexture,wt=L.image[0]&&L.image[0].isDataTexture,$=[];for(let Gt=0;Gt<6;Gt++)!at&&!wt?$[Gt]=_(L.image[Gt],!0,i.maxCubemapSize):$[Gt]=wt?L.image[Gt].image:L.image[Gt],$[Gt]=Ct(L,$[Gt]);let ct=$[0],bt=r.convert(L.format,L.colorSpace),Tt=r.convert(L.type),It=b(L.internalFormat,bt,Tt,L.normalized,L.colorSpace),Nt=L.isVideoTexture!==!0,Zt=xt.__version===void 0||lt===!0,At=Q.dataReady,ce=S(L,ct);ot(s.TEXTURE_CUBE_MAP,L);let Qt;if(L.isDepthTexture){if(It=x(L.format===Ti,L.type),Zt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,It,ct.width,ct.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,It,ct.width,ct.height,0,bt,Tt,null)}else if(at){Nt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,It,ct.width,ct.height);for(let Gt=0;Gt<6;Gt++){Qt=$[Gt].mipmaps;for(let he=0;he<Qt.length;he++){let Ye=Qt[he];L.format!==en?bt!==null?Nt?At&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,0,0,Ye.width,Ye.height,bt,Ye.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,It,Ye.width,Ye.height,0,Ye.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,0,0,Ye.width,Ye.height,bt,Tt,Ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,It,Ye.width,Ye.height,0,bt,Tt,Ye.data)}}}else{if(Qt=L.mipmaps,Nt&&Zt){Qt.length>0&&ce++;let Gt=kt($[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,It,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(wt){Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,$[Gt].width,$[Gt].height,bt,Tt,$[Gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,It,$[Gt].width,$[Gt].height,0,bt,Tt,$[Gt].data);for(let he=0;he<Qt.length;he++){let ei=Qt[he].image[Gt].image;Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,0,0,ei.width,ei.height,bt,Tt,ei.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,It,ei.width,ei.height,0,bt,Tt,ei.data)}}else{Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,bt,Tt,$[Gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,It,bt,Tt,$[Gt]);for(let he=0;he<Qt.length;he++){let Ye=Qt[he];Nt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,0,0,bt,Tt,Ye.image[Gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,It,bt,Tt,Ye.image[Gt])}}}M(L)&&L.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),xt.__version=Q.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Bt(N,L,J,lt,Q,xt){let q=r.convert(J.format,J.colorSpace),Y=r.convert(J.type),K=b(J.internalFormat,q,Y,J.normalized,J.colorSpace),at=n.get(L),wt=n.get(J);if(wt.__renderTarget=L,!at.__hasExternalTextures){let $=Math.max(1,L.width>>xt),ct=Math.max(1,L.height>>xt);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,xt,K,$,ct,L.depth,0,q,Y,null):e.texImage2D(Q,xt,K,$,ct,0,q,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),gt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Q,wt.__webglTexture,0,Rt(L)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,Q,wt.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(N,L,J){if(s.bindRenderbuffer(s.RENDERBUFFER,N),L.depthBuffer){let lt=L.depthTexture,Q=lt&&lt.isDepthTexture?lt.type:null,xt=x(L.stencilBuffer,Q),q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(L)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(L),xt,L.width,L.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(L),xt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,xt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,N)}else{let lt=L.textures;for(let Q=0;Q<lt.length;Q++){let xt=lt[Q],q=r.convert(xt.format,xt.colorSpace),Y=r.convert(xt.type),K=b(xt.internalFormat,q,Y,xt.normalized,xt.colorSpace);gt(L)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(L),K,L.width,L.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(L),K,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,K,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ft(N,L,J){let lt=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(L.depthTexture);Q.__renderTarget=L;let xt=lt?L.depthTexture.image[0]:L.depthTexture.image;(!Q.__webglTexture||xt.width!==L.width||xt.height!==L.height)&&(xt.width=L.width,xt.height=L.height,L.depthTexture.needsUpdate=!0),lt?rt(L.depthTexture,0):Z(L.depthTexture,0);let q=Q.__webglTexture,Y=Rt(L),K=lt?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,at=L.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(L.depthTexture.format===yi)gt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,K,q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,at,K,q,0);else if(L.depthTexture.format===Ti)gt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,K,q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,at,K,q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(N){let L=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==N.depthTexture){let lt=N.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),lt){let Q=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,lt.removeEventListener("dispose",Q)};lt.addEventListener("dispose",Q),L.__depthDisposeCallback=Q}L.__boundDepthTexture=lt}if(N.depthTexture&&!L.__autoAllocateDepthBuffer)if(J)for(let lt=0;lt<6;lt++)ft(L.__webglFramebuffer[lt],N,lt);else N.texture.mipmaps.length>0?ft(L.__webglFramebuffer[0],N,0):ft(L.__webglFramebuffer,N,0);else if(J){L.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[lt]),L.__webglDepthbuffer[lt]===void 0)L.__webglDepthbuffer[lt]=s.createRenderbuffer(),nt(L.__webglDepthbuffer[lt],N,!1);else{let Q=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=L.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,xt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),nt(L.__webglDepthbuffer,N,!1);else{let Q=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(N,L,J){let lt=n.get(N);L!==void 0&&Bt(lt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&St(N)}function _t(N){let L=N.texture,J=n.get(N),lt=n.get(L);N.addEventListener("dispose",I),E(N);let Q=N.textures,xt=N.isWebGLCubeRenderTarget===!0,q=Q.length>1;if(q||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=L.version,a.memory.textures++),xt){J.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(L.mipmaps.length>0){J.__webglFramebuffer[Y]=[];for(let K=0;K<L.mipmaps.length;K++)J.__webglFramebuffer[Y][K]=s.createFramebuffer()}else J.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(L.mipmaps.length>0){J.__webglFramebuffer=[];for(let Y=0;Y<L.mipmaps.length;Y++)J.__webglFramebuffer[Y]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(q)for(let Y=0,K=Q.length;Y<K;Y++){let at=n.get(Q[Y]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&gt(N)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let K=Q[Y];J.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[Y]);let at=r.convert(K.format,K.colorSpace),wt=r.convert(K.type),$=b(K.internalFormat,at,wt,K.normalized,K.colorSpace,N.isXRRenderTarget===!0),ct=Rt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,$,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,J.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),ot(s.TEXTURE_CUBE_MAP,L);for(let Y=0;Y<6;Y++)if(L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)Bt(J.__webglFramebuffer[Y][K],N,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else Bt(J.__webglFramebuffer[Y],N,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(L)?y(s.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(q){for(let Y=0,K=Q.length;Y<K;Y++){let at=Q[Y],wt=n.get(at),$=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&($=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,wt.__webglTexture),ot($,at),Bt(J.__webglFramebuffer,N,at,s.COLOR_ATTACHMENT0+Y,$,0),M(at)&&y($)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Y=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,lt.__webglTexture),ot(Y,L),L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)Bt(J.__webglFramebuffer[K],N,L,s.COLOR_ATTACHMENT0,Y,K);else Bt(J.__webglFramebuffer,N,L,s.COLOR_ATTACHMENT0,Y,0);M(L)?y(Y):L.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&St(N)}function G(N){let L=N.textures;for(let J=0,lt=L.length;J<lt;J++){let Q=L[J];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let xt=w(N),q=n.get(Q).__webglTexture;e.bindTexture(xt,q),y(xt),e.unbindTexture()}}}let Dt=[];function Pt(N){if(N.samples>0){if(gt(N)===!1){let L=N.textures,J=N.width,lt=N.height,Q=s.COLOR_BUFFER_BIT,xt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=n.get(N),Y=L.length>1;if(Y)for(let at=0;at<L.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let at=0;at<L.length;at++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,q.__webglColorRenderbuffer[at]);let wt=n.get(L[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,wt,0)}s.blitFramebuffer(0,0,J,lt,0,0,J,lt,Q,s.NEAREST),l===!0&&(Dt.length=0,Dt.push(s.COLOR_ATTACHMENT0+at),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Dt.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<L.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,q.__webglColorRenderbuffer[at]);let wt=n.get(L[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let L=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function Rt(N){return Math.min(i.maxSamples,N.samples)}function gt(N){let L=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ot(N){let L=a.render.frame;h.get(N)!==L&&(h.set(N,L),N.update())}function Ct(N,L){let J=N.colorSpace,lt=N.format,Q=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Ra&&J!==Ln&&(xe.getTransfer(J)===we?(lt!==en||Q!==We)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",J)),L}function kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.getTextureUnits=U,this.setTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=it,this.setTexture3D=j,this.setTextureCube=rt,this.rebindTextures=vt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=gt,this.dispose=P}function LM(s,t){function e(n,i=Ln){let r,a=xe.getTransfer(i);if(n===We)return s.UNSIGNED_BYTE;if(n===mc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_d)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===gd)return s.BYTE;if(n===xd)return s.SHORT;if(n===Gr)return s.UNSIGNED_SHORT;if(n===pc)return s.INT;if(n===ci)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===Vn)return s.HALF_FLOAT;if(n===yd)return s.ALPHA;if(n===bd)return s.RGB;if(n===en)return s.RGBA;if(n===yi)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===us)return s.RED;if(n===xc)return s.RED_INTEGER;if(n===ds)return s.RG;if(n===vc)return s.RG_INTEGER;if(n===_c)return s.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===bc||n===Mc||n===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===xo||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===Ec)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ac)return r.COMPRESSED_R11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc||n===kc||n===Nc||n===Fc||n===Uc||n===zc||n===Oc||n===Bc||n===Hc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Yc||n===vo||n===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var DM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kM=`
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

}`,Hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:DM,fragmentShader:kM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends bi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,u=null,v=typeof XRWebGLBinding<"u",p=new Hd,g={},_=e.getContextAttributes(),M=null,y=null,w=[],b=[],x=new Ut,S=null,E=null,T=new Tn;T.viewport=new ne;let R=new Tn;R.viewport=new ne;let I=[T,R],C=new hc,F=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=w[B];return Z===void 0&&(Z=new Ir,w[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=w[B];return Z===void 0&&(Z=new Ir,w[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=w[B];return Z===void 0&&(Z=new Ir,w[B]=Z),Z.getHandSpace()};function k(B){let Z=b.indexOf(B.inputSource);if(Z===-1)return;let it=w[Z];it!==void 0&&(it.update(B.inputSource,B.frame,c||a),it.dispatchEvent({type:B.type,data:B.inputSource}))}function A(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",A),i.removeEventListener("inputsourceschange",D);for(let B=0;B<w.length;B++){let Z=b[B];Z!==null&&(b[B]=null,w[B].disconnect(Z))}F=null,P=null,p.reset();for(let B in g)delete g[B];if(t.setRenderTarget(M),m=null,f=null,d=null,i=null,y=null,H.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),E!==null){let B=E.camera;B.fov=E.fov,B.zoom=E.zoom,B.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",A),i.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,j=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?Ti:yi,j=_.stencil?Xs:ci);let mt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(mt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new An(f.textureWidth,f.textureHeight,{format:en,type:We,depthTexture:new Hi(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new An(m.framebufferWidth,m.framebufferHeight,{format:en,type:We,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),H.setContext(i),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(B){for(let Z=0;Z<B.removed.length;Z++){let it=B.removed[Z],j=b.indexOf(it);j>=0&&(b[j]=null,w[j].disconnect(it))}for(let Z=0;Z<B.added.length;Z++){let it=B.added[Z],j=b.indexOf(it);if(j===-1){for(let mt=0;mt<w.length;mt++)if(mt>=b.length){b.push(it),j=mt;break}else if(b[mt]===null){b[mt]=it,j=mt;break}if(j===-1)break}let rt=w[j];rt&&rt.connect(it)}}function O(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let Z=B.near,it=B.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(it=p.depthFar)),C.near=R.near=T.near=Z,C.far=R.far=T.far=it,(F!==C.near||P!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,P=C.far),C.layers.mask=B.layers.mask|6,T.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;let j=B.parent,rt=C.cameras;O(C,j);for(let mt=0;mt<rt.length;mt++)O(rt[mt],j);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&B.isPerspectiveCamera&&(E={camera:B,fov:B.fov,zoom:B.zoom}),W(B,C,j)};function W(B,Z,it){it===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(it.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Fl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(B){return g[B]};let U=null;function V(B,Z){if(h=Z.getViewerPose(c||a),u=Z,h!==null){let it=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let j=!1;it.length!==C.cameras.length&&(C.cameras.length=0,j=!0);for(let st=0;st<it.length;st++){let ot=it[st],Et=null;if(m!==null)Et=m.getViewport(ot);else{let zt=d.getViewSubImage(f,ot);Et=zt.viewport,st===0&&(t.setRenderTargetTextures(y,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(y))}let yt=I[st];yt===void 0&&(yt=new Tn,yt.layers.enable(st),yt.viewport=new ne,I[st]=yt),yt.matrix.fromArray(ot.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(ot.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Et.x,Et.y,Et.width,Et.height),st===0&&(C.matrix.copy(yt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),j===!0&&C.cameras.push(yt)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let st=d.getDepthInformation(it[0]);st&&st.isValid&&st.texture&&p.init(st,i.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let st=0;st<it.length;st++){let ot=it[st].camera;if(ot){let Et=g[ot];Et||(Et=new Ha,g[ot]=Et);let yt=d.getCameraImage(ot);Et.sourceTexture=yt}}}}for(let it=0;it<w.length;it++){let j=b[it],rt=w[it];j!==null&&rt!==void 0&&rt.update(j,Z,c||a)}U&&U(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),u=null}let H=new vm;H.setAnimationLoop(V),this.setAnimationLoop=function(B){U=B},this.dispose=function(){}}},NM=new Yt,Rm=new le;Rm.set(-1,0,0,0,1,0,0,0,1);function FM(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Rd(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&m(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),u(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===un&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===un&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(NM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function u(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function UM(s,t,e,n){let i={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,i[_.id])}function o(_,M){let y=i[_.id];y===void 0&&(u(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=s.createBuffer(),y=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let E=0,T=S.length;E<T;E++)h(S[E],b,E,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,y,w){if(f(_,M,y,w)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let E=0;E<x.length;E++){let T=x[E],R=v(T,!0);d(T,_.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function d(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,w){let b=_.value,x=M+"_"+y;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],E=!1;for(let T=0;T<b.length;T++)m(b[T],S,T)===!0&&(E=!0);return E}return m(b,w,x)}function m(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let w=M[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function u(_){let M=_.uniforms,y=0,w=16;for(let x=0,S=M.length;x<S;x++){let E=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,R=E.length;T<R;T++){let I=E[T],C=Array.isArray(I.value)?I.value:[I.value],F=Array.isArray(M[x])||Array.isArray(I.value),P=y;for(let A=0,D=C.length;A<D;A++){let O=C[A],W=v(O,F),U=y%w,V=U%W.boundary,H=U+V;y+=V,H!==0&&w-H<W.storage&&(y+=w-H),A===0&&(P=y),y+=W.storage}let k=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new k((y-P)/Float32Array.BYTES_PER_ELEMENT),I.__offset=P}}let b=y%w;return b>0&&(y+=w-b),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:g}}var zM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function OM(){return Ai===null&&(Ai=new vn(zM,16,16,ds,Vn),Ai.name="DFG_LUT",Ai.minFilter=De,Ai.magFilter=De,Ai.wrapS=xn,Ai.wrapT=xn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var ih=class{constructor(t={}){let{canvas:e=Up(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=We}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let v=m,p=new Set([_c,vc,xc]),g=new Set([We,ci,Gr,Xs,mc,gc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,I=null,C=null,F=null,P=null;this._outputColorSpace=En;let k=0,A=0,D=null,O=-1,W=null,U=new ne,V=new ne,H=null,B=new qt(0),Z=0,it=e.width,j=e.height,rt=1,mt=null,Mt=null,st=new ne(0,0,it,j),ot=new ne(0,0,it,j),Et=!1,yt=new Zn,zt=new Vl,Lt=!1,Ft=!1,Bt=new Yt,nt=new X,ft=new ne,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function _t(){return D===null?rt:1}let G=n;function Dt(z,tt){return e.getContext(z,tt)}let Pt,Rt,gt,Ot,Ct,kt,N,L,J,lt,Q,xt,q,Y,K,at,wt,$,ct,bt,Tt,It,Nt;try{let z={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),G===null){let tt="webgl2";if(G=Dt(tt,z),G===null)throw Dt(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(z){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),ae("WebGLRenderer: "+z.message),z}function Zt(){Pt=new Ky(G),Pt.init(),Tt=new LM(G,Pt),Rt=new Oy(G,Pt,t,Tt),gt=new PM(G,Pt),Rt.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),C=G.createFramebuffer(),F=G.createFramebuffer(),P=G.createFramebuffer(),Ot=new Qy(G),Ct=new gM,kt=new IM(G,Pt,gt,Ct,Rt,Tt,Ot),N=new Zy(T),L=new j1(G),It=new Uy(G,L),J=new Jy(G,L,Ot,It),lt=new eb(G,J,L,It,Ot),$=new tb(G,Rt,kt),K=new By(Ct),Q=new mM(T,N,Pt,Rt,It,K),xt=new FM(T,Ct),q=new vM,Y=new SM(Pt),wt=new Fy(T,N,gt,lt,u,l),at=new CM(T,lt,Rt),Nt=new UM(G,Ot,Rt,gt),ct=new zy(G,Pt,Ot),bt=new jy(G,Pt,Ot),Ot.programs=Q.programs,T.capabilities=Rt,T.extensions=Pt,T.properties=Ct,T.renderLists=q,T.shadowMap=at,T.state=gt,T.info=Ot}v!==We&&(E=new ib(v,e.width,e.height,o,i,r));let At=new Vd(T,G);this.xr=At,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let z=Pt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Pt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(z){z===void 0||z===rt||(rt=z,this.setSize(it,j,!1))},this.getSize=function(z){return z.set(it,j)},this.setSize=function(z,tt,pt=!0){if(At.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}it=z,j=tt,e.width=Math.floor(z*rt),e.height=Math.floor(tt*rt),pt===!0&&(e.style.width=z+"px",e.style.height=tt+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,z,tt)},this.getDrawingBufferSize=function(z){return z.set(it*rt,j*rt).floor()},this.setDrawingBufferSize=function(z,tt,pt){it=z,j=tt,rt=pt,e.width=Math.floor(z*pt),e.height=Math.floor(tt*pt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,z,tt)},this.setEffects=function(z){if(v===We){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let tt=0;tt<z.length;tt++)if(z[tt].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(U)},this.getViewport=function(z){return z.copy(st)},this.setViewport=function(z,tt,pt,ht){z.isVector4?st.set(z.x,z.y,z.z,z.w):st.set(z,tt,pt,ht),gt.viewport(U.copy(st).multiplyScalar(_t()).round())},this.getScissor=function(z){return z.copy(ot)},this.setScissor=function(z,tt,pt,ht){z.isVector4?ot.set(z.x,z.y,z.z,z.w):ot.set(z,tt,pt,ht),gt.scissor(V.copy(ot).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(z){gt.setScissorTest(Et=z)},this.setOpaqueSort=function(z){mt=z},this.setTransparentSort=function(z){Mt=z},this.getClearColor=function(z){return z.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(z=!0,tt=!0,pt=!0){let ht=0;if(z){let dt=!1;if(D!==null){let Ht=D.texture.format;dt=p.has(Ht)}if(dt){let Ht=D.texture.type,Kt=g.has(Ht),Vt=wt.getClearColor(),Xt=wt.getClearAlpha(),ie=Vt.r,oe=Vt.g,ge=Vt.b;Kt?(_[0]=ie,_[1]=oe,_[2]=ge,_[3]=Xt,G.clearBufferuiv(G.COLOR,0,_)):(M[0]=ie,M[1]=oe,M[2]=ge,M[3]=Xt,G.clearBufferiv(G.COLOR,0,M))}else ht|=G.COLOR_BUFFER_BIT}tt&&(ht|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ht|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&G.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),I=z},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),E!==null&&E.dispose(),wt.dispose(),q.dispose(),Y.dispose(),kt.dispose(),Ct.dispose(),N.dispose(),lt.dispose(),J.dispose(),It.dispose(),Nt.dispose(),Q.dispose(),At.dispose(),At.removeEventListener("sessionstart",a0),At.removeEventListener("sessionend",o0),Cs.stop()};function ce(z){z.preventDefault(),Ia("WebGLRenderer: Context Lost."),R=!0}function Qt(){Ia("WebGLRenderer: Context Restored."),R=!1;let z=Ot.autoReset,tt=at.enabled,pt=at.autoUpdate,ht=at.needsUpdate,dt=at.type;Zt(),Ot.autoReset=z,at.enabled=tt,at.autoUpdate=pt,at.needsUpdate=ht,at.type=dt}function Gt(z){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function he(z){let tt=z.target;tt.removeEventListener("dispose",he),Ye(tt)}function Ye(z){ei(z),Ct.remove(z)}function ei(z){let tt=Ct.get(z).programs;tt!==void 0&&(tt.forEach(function(pt){Q.releaseProgram(pt)}),(z.isShaderMaterial||z.isNodeMaterial)&&Q.releaseShaderCache(z))}this.renderBufferDirect=function(z,tt,pt,ht,dt,Ht){tt===null&&(tt=St);let Kt=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,Vt=zx(z,tt,pt,ht,dt);gt.setMaterial(ht,Kt);let Xt=pt.index,ie=1;if(ht.wireframe===!0){if(Xt=J.getWireframeAttribute(pt),Xt===void 0)return;ie=2}let oe=pt.drawRange,ge=pt.attributes.position,jt=oe.start*ie,fe=(oe.start+oe.count)*ie;Ht!==null&&(jt=Math.max(jt,Ht.start*ie),fe=Math.min(fe,(Ht.start+Ht.count)*ie)),Xt!==null?(jt=Math.max(jt,0),fe=Math.min(fe,Xt.count)):ge!=null&&(jt=Math.max(jt,0),fe=Math.min(fe,ge.count));let Ve=fe-jt;if(Ve<0||Ve===1/0)return;It.setup(dt,ht,Vt,pt,Xt);let Re,Ae=ct;if(Xt!==null&&(Re=L.get(Xt),Ae=bt,Ae.setIndex(Re)),dt.isMesh)ht.wireframe===!0?(gt.setLineWidth(ht.wireframeLinewidth*_t()),Ae.setMode(G.LINES)):Ae.setMode(G.TRIANGLES);else if(dt.isLine){let fn=ht.linewidth;fn===void 0&&(fn=1),gt.setLineWidth(fn*_t()),dt.isLineSegments?Ae.setMode(G.LINES):dt.isLineLoop?Ae.setMode(G.LINE_LOOP):Ae.setMode(G.LINE_STRIP)}else dt.isPoints?Ae.setMode(G.POINTS):dt.isSprite&&Ae.setMode(G.TRIANGLES);if(dt.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let fn=dt._multiDrawStarts,Jt=dt._multiDrawCounts,wn=dt._multiDrawCount,Me=Xt?L.get(Xt).bytesPerElement:1,Ps=Ct.get(ht).currentProgram.getUniforms();for(let pn=0;pn<wn;pn++)Ps.setValue(G,"_gl_DrawID",pn),Ae.render(fn[pn]/Me,Jt[pn])}else if(dt.isInstancedMesh)Ae.renderInstances(jt,Ve,dt.count);else if(pt.isInstancedBufferGeometry){let fn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Jt=Math.min(pt.instanceCount,fn);Ae.renderInstances(jt,Ve,Jt)}else Ae.render(jt,Ve)};function r0(z,tt,pt,ht){I!==null&&z.isNodeMaterial&&I.setObject(ht,z),Lt===!0&&K.setState(z,pt,!1),z.transparent===!0&&z.side===ve&&z.forceSinglePass===!1?(z.side=un,z.needsUpdate=!0,pa(z,tt,ht),z.side=cs,z.needsUpdate=!0,pa(z,tt,ht),z.side=ve):pa(z,tt,ht)}this.compile=function(z,tt,pt=null){pt===null&&(pt=z),I!==null&&I.renderStart(z,tt,pt),b=Y.get(pt),b.init(tt),S.push(b),pt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(tt.layers)&&(b.pushLight(dt),dt.castShadow&&b.pushShadow(dt))}),z!==pt&&z.traverseVisible(function(dt){dt.isLight&&dt.layers.test(tt.layers)&&(b.pushLight(dt),dt.castShadow&&b.pushShadow(dt))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),Ft=this.localClippingEnabled,Lt=K.init(this.clippingPlanes,Ft),Lt===!0&&K.setGlobalState(this.clippingPlanes,tt),I!==null&&at.render(b.state.shadowsArray,pt,tt);let ht=new Set;return z.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Ht=dt.material;if(Ht)if(Array.isArray(Ht))for(let Kt=0;Kt<Ht.length;Kt++){let Vt=Ht[Kt];r0(Vt,pt,tt,dt),ht.add(Vt)}else r0(Ht,pt,tt,dt),ht.add(Ht)}),b=S.pop(),I!==null&&I.renderEnd(),ht},this.compileAsync=function(z,tt,pt=null){let ht=this.compile(z,tt,pt);return new Promise(dt=>{function Ht(){if(ht.forEach(function(Kt){let Xt=Ct.get(Kt).currentProgram;(Xt===void 0||Xt.isReady())&&ht.delete(Kt)}),ht.size===0){dt(z);return}setTimeout(Ht,10)}Pt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let fu=null;function Fx(z){fu&&fu(z)}function a0(){Cs.stop()}function o0(){Cs.start()}let Cs=new vm;Cs.setAnimationLoop(Fx),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(z){fu=z,At.setAnimationLoop(z),z===null?Cs.stop():Cs.start()},At.addEventListener("sessionstart",a0),At.addEventListener("sessionend",o0),this.render=function(z,tt){if(tt!==void 0&&tt.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(z,tt);let pt=At.enabled===!0&&At.isPresenting===!0,ht=E!==null&&(D===null||pt)&&E.begin(T,D);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(tt),tt=At.getCamera()),z.isScene===!0&&z.onBeforeRender(T,z,tt,D),b=Y.get(z,S.length),b.init(tt),b.state.textureUnits=kt.getTextureUnits(),S.push(b),Bt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?zt.setFromArrayCamera(tt):yt.setFromProjectionMatrix(Bt,$n,tt.reversedDepth),Ft=this.localClippingEnabled,Lt=K.init(this.clippingPlanes,Ft),w=q.get(z,x.length),w.init(),x.push(w),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Kt=T.xr.getDepthSensingMesh();Kt!==null&&pu(Kt,tt,-1/0,T.sortObjects)}pu(z,tt,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(mt,Mt),vt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,vt&&wt.addToRenderList(w,z),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&K.beginShadows();let dt=b.state.shadowsArray;if(at.render(dt,z,tt),Lt===!0&&K.endShadows(),(ht&&E.hasRenderPass())===!1){let Kt=w.opaque,Vt=w.transmissive;if(b.setupLights(),tt.isArrayCamera){let Xt=tt.cameras;if(Vt.length>0)for(let ie=0,oe=Xt.length;ie<oe;ie++){let ge=Xt[ie];c0(Kt,Vt,z,ge)}vt&&wt.render(z);for(let ie=0,oe=Xt.length;ie<oe;ie++){let ge=Xt[ie];l0(w,z,ge,ge.viewport)}}else Vt.length>0&&c0(Kt,Vt,z,tt),vt&&wt.render(z),l0(w,z,tt)}D!==null&&A===0&&(kt.updateMultisampleRenderTarget(D),kt.updateRenderTargetMipmap(D)),ht&&E.end(T),z.isScene===!0&&z.onAfterRender(T,z,tt),It.resetDefaultState(),O=-1,W=null,S.pop(),S.length>0?(b=S[S.length-1],kt.setTextureUnits(b.state.textureUnits),Lt===!0&&K.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,I!==null&&I.renderEnd()};function pu(z,tt,pt,ht){if(z.visible===!1)return;if(z.layers.test(tt.layers)){if(z.isGroup)pt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(tt);else if(z.isLight)b.pushLight(z),z.castShadow&&b.pushShadow(z);else if(z.isSprite){let Kt=tt.isArrayCamera?zt:yt;if(!z.frustumCulled||z.intersectsFrustum(Kt)){ht&&ft.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Bt);let Vt=lt.update(z),Xt=z.material;Xt.visible&&w.push(z,Vt,Xt,pt,ft.z,null,tt)}}else if(z.isMesh||z.isLine||z.isPoints){let Kt=tt.isArrayCamera?zt:yt;if(!z.frustumCulled||z.intersectsFrustum(Kt)){let Vt=lt.update(z),Xt=z.material;if(ht&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),ft.copy(z.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),ft.copy(Vt.boundingSphere.center)),ft.applyMatrix4(z.matrixWorld).applyMatrix4(Bt)),Array.isArray(Xt)){let ie=Vt.groups;for(let oe=0,ge=ie.length;oe<ge;oe++){let jt=ie[oe],fe=Xt[jt.materialIndex];fe&&fe.visible&&w.push(z,Vt,fe,pt,ft.z,jt,tt)}}else Xt.visible&&w.push(z,Vt,Xt,pt,ft.z,null,tt)}}}let Ht=z.children;for(let Kt=0,Vt=Ht.length;Kt<Vt;Kt++)pu(Ht[Kt],tt,pt,ht)}function l0(z,tt,pt,ht){let{opaque:dt,transmissive:Ht,transparent:Kt}=z;b.setupLightsView(pt),Lt===!0&&K.setGlobalState(T.clippingPlanes,pt),ht&&gt.viewport(U.copy(ht)),dt.length>0&&$o(dt,tt,pt),Ht.length>0&&$o(Ht,tt,pt),Kt.length>0&&$o(Kt,tt,pt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function c0(z,tt,pt,ht){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ht.id]===void 0){let jt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ht.id]=new An(1,1,{generateMipmaps:!0,type:jt?Vn:We,minFilter:Pn,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Ht=b.state.transmissionRenderTarget[ht.id],Kt=ht.viewport||U;Ht.setSize(Kt.z*T.transmissionResolutionScale,Kt.w*T.transmissionResolutionScale);let Vt=T.getRenderTarget(),Xt=T.getActiveCubeFace(),ie=T.getActiveMipmapLevel();T.setRenderTarget(Ht),T.getClearColor(B),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),vt&&wt.render(pt);let oe=T.toneMapping;T.toneMapping=Ei;let ge=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),b.setupLightsView(ht),Lt===!0&&K.setGlobalState(T.clippingPlanes,ht),$o(z,pt,ht),kt.updateMultisampleRenderTarget(Ht),kt.updateRenderTargetMipmap(Ht),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let fe=0,Ve=tt.length;fe<Ve;fe++){let Re=tt[fe],{object:Ae,geometry:fn,material:Jt,group:wn}=Re;if(Jt.side===ve&&Ae.layers.test(ht.layers)){let Me=Jt.side;Jt.side=un,Jt.needsUpdate=!0,h0(Ae,pt,ht,fn,Jt,wn),Jt.side=Me,Jt.needsUpdate=!0,jt=!0}}jt===!0&&(kt.updateMultisampleRenderTarget(Ht),kt.updateRenderTargetMipmap(Ht))}T.setRenderTarget(Vt,Xt,ie),T.setClearColor(B,Z),ge!==void 0&&(ht.viewport=ge),T.toneMapping=oe}function $o(z,tt,pt){let ht=tt.isScene===!0?tt.overrideMaterial:null;for(let dt=0,Ht=z.length;dt<Ht;dt++){let Kt=z[dt],{object:Vt,geometry:Xt,group:ie}=Kt,oe=Kt.material;oe.allowOverride===!0&&ht!==null&&(oe=ht),Vt.layers.test(pt.layers)&&h0(Vt,tt,pt,Xt,oe,ie)}}function h0(z,tt,pt,ht,dt,Ht){I!==null&&dt.isNodeMaterial&&I.setObject(z,dt),z.onBeforeRender(T,tt,pt,ht,dt,Ht),z.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),dt.onBeforeRender(T,tt,pt,ht,z,Ht),dt.transparent===!0&&dt.side===ve&&dt.forceSinglePass===!1?(dt.side=un,dt.needsUpdate=!0,T.renderBufferDirect(pt,tt,ht,dt,z,Ht),dt.side=cs,dt.needsUpdate=!0,T.renderBufferDirect(pt,tt,ht,dt,z,Ht),dt.side=ve):T.renderBufferDirect(pt,tt,ht,dt,z,Ht),z.onAfterRender(T,tt,pt,ht,dt,Ht)}function u0(z){let tt=0;for(let pt of z)pt.texture!==null&&tt++;return tt}function pa(z,tt,pt){tt.isScene!==!0&&(tt=St);let ht=Ct.get(z),dt=b.state.lights,Ht=b.state.shadowsArray,Kt=dt.state.version,Vt=Q.getParameters(z,dt.state,Ht,tt,pt,b.state.lightProbeGridArray),Xt=Q.getProgramCacheKey(Vt),ie=ht.programs;ht.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?tt.environment:null,ht.fog=tt.fog;let oe=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;ht.envMap=N.get(z.envMap||ht.environment,oe),ht.envMapRotation=ht.environment!==null&&z.envMap===null?tt.environmentRotation:z.envMapRotation,ie===void 0&&(z.addEventListener("dispose",he),ie=new Map,ht.programs=ie,ht.programVariants=new Map);let ge=ie.get(Xt);if(ge!==void 0){if(ht.currentProgram===ge&&ht.lightsStateVersion===Kt)return f0(z,Vt),ge}else Vt.uniforms=Q.getUniforms(z),I!==null&&z.isNodeMaterial&&I.build(z,pt,Vt),z.onBeforeCompile(Vt,T),ge=Q.acquireProgram(Vt,Xt),ie.set(Xt,ge),ht.uniforms=Vt.uniforms;let jt=ht.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(jt.clippingPlanes=K.uniform),f0(z,Vt),ht.needsLights=Bx(z),ht.lightsStateVersion=Kt,ht.needsLights&&(jt.ambientLightColor.value=dt.state.ambient,jt.sunLights.value=dt.state.sun,jt.sunLightShadows.value=dt.state.sunShadow,jt.directionalLights.value=dt.state.directional,jt.directionalLightShadows.value=dt.state.directionalShadow,jt.spotLights.value=dt.state.spot,jt.spotLightShadows.value=dt.state.spotShadow,jt.rectAreaLights.value=dt.state.rectArea,jt.ltc_1.value=dt.state.rectAreaLTC1,jt.ltc_2.value=dt.state.rectAreaLTC2,jt.pointLights.value=dt.state.point,jt.pointLightShadows.value=dt.state.pointShadow,jt.hemisphereLights.value=dt.state.hemi,jt.sunShadowMatrix.value=dt.state.sunShadowMatrix,jt.sunShadowCascade.value=dt.state.sunShadowCascade,jt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,jt.spotLightMatrix.value=dt.state.spotLightMatrix,jt.spotLightMap.value=dt.state.spotLightMap,jt.pointShadowMatrix.value=dt.state.pointShadowMatrix),ht.numLightProbeGrids=u0(b.state.lightProbeGridArray),ht.currentProgram=ge,ht.uniformsList=null,ge}function Ux(z,tt,pt,ht,dt){let Ht=Ct.get(z),Kt=Ht.currentProgram.id+","+ht+","+dt,Vt=Ht.programVariants.get(Kt);return Vt===void 0?(Vt=pa(z,tt,pt),Ht.programVariants.set(Kt,Vt)):(Ht.currentProgram=Vt,Ht.uniformsList=null,Ht.outputColorSpace=ht,Ht.toneMapping=dt),Vt}function d0(z){if(z.uniformsList===null){let tt=z.currentProgram.getUniforms();z.uniformsList=Xr.seqWithValue(tt.seq,z.uniforms)}return z.uniformsList}function f0(z,tt){let pt=Ct.get(z);pt.outputColorSpace=tt.outputColorSpace,pt.batching=tt.batching,pt.batchingColor=tt.batchingColor,pt.instancing=tt.instancing,pt.instancingColor=tt.instancingColor,pt.instancingMorph=tt.instancingMorph,pt.skinning=tt.skinning,pt.morphTargets=tt.morphTargets,pt.morphNormals=tt.morphNormals,pt.morphColors=tt.morphColors,pt.morphTargetsCount=tt.morphTargetsCount,pt.numClippingPlanes=tt.numClippingPlanes,pt.numIntersection=tt.numClipIntersection,pt.vertexAlphas=tt.vertexAlphas,pt.vertexTangents=tt.vertexTangents,pt.toneMapping=tt.toneMapping}function zx(z,tt,pt,ht,dt){tt.isScene!==!0&&(tt=St),kt.resetTextureUnits();let Ht=tt.fog,Kt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?tt.environment:null,Vt=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xe.workingColorSpace,Xt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,ie=N.get(ht.envMap||Kt,Xt),oe=ht.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,ge=!!pt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),jt=!!pt.morphAttributes.position,fe=!!pt.morphAttributes.normal,Ve=!!pt.morphAttributes.color,Re=Ei;ht.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Re=T.toneMapping);let Ae=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,fn=Ae!==void 0?Ae.length:0,Jt=Ct.get(ht),wn=b.state.lights;if(Lt===!0&&(Ft===!0||z!==W)){let Ie=z===W&&ht.id===O;K.setState(ht,z,Ie)}let Me=!1,Ps=!1;ht.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==wn.state.version||dt.isBatchedMesh&&Jt.batching===!1||!dt.isBatchedMesh&&Jt.batching===!0||dt.isBatchedMesh&&Jt.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&Jt.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&Jt.instancing===!1||!dt.isInstancedMesh&&Jt.instancing===!0||dt.isSkinnedMesh&&Jt.skinning===!1||!dt.isSkinnedMesh&&Jt.skinning===!0||dt.isInstancedMesh&&Jt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Jt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Jt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Jt.instancingMorph===!1&&dt.morphTexture!==null||Jt.envMap!==ie||ht.fog===!0&&Jt.fog!==Ht||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==K.numPlanes||Jt.numIntersection!==K.numIntersection)||Jt.vertexAlphas!==oe||Jt.vertexTangents!==ge||Jt.morphTargets!==jt||Jt.morphNormals!==fe||Jt.morphColors!==Ve||Jt.morphTargetsCount!==fn||Jt.numLightProbeGrids!==u0(b.state.lightProbeGridArray)?Me=!0:(Jt.outputColorSpace!==Vt||Jt.toneMapping!==Re)&&(Ps=!0):(Me=!0,Jt.__version=ht.version);let pn=Jt.currentProgram;(Me===!0||Ps===!0)&&(pn=Ps===!0?Ux(ht,tt,dt,Vt,Re):pa(ht,tt,dt),I&&ht.isNodeMaterial&&I.onUpdateProgram(ht,pn,Jt));let Yo=!1,ji=!1,Is=!1,be=pn.getUniforms(),an=Jt.uniforms;if(gt.useProgram(pn.program)&&(Yo=!0,ji=!0,Is=!0),ht.id!==O&&(O=ht.id,ji=!0),Yo||W!==z){gt.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),be.setValue(G,"projectionMatrix",z.projectionMatrix),be.setValue(G,"viewMatrix",z.matrixWorldInverse);let tn=be.map.cameraPosition;tn!==void 0&&tn.setValue(G,nt.setFromMatrixPosition(z.matrixWorld)),Rt.logarithmicDepthBuffer&&be.setValue(G,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&be.setValue(G,"isOrthographic",z.isOrthographicCamera===!0),W!==z&&(W=z,ji=!0,Is=!0)}if(Jt.needsLights&&(wn.state.sunShadowMap.length>0&&be.setValue(G,"sunShadowMap",wn.state.sunShadowMap,kt),wn.state.directionalShadowMap.length>0&&be.setValue(G,"directionalShadowMap",wn.state.directionalShadowMap,kt),wn.state.spotShadowMap.length>0&&be.setValue(G,"spotShadowMap",wn.state.spotShadowMap,kt),wn.state.pointShadowMap.length>0&&be.setValue(G,"pointShadowMap",wn.state.pointShadowMap,kt)),dt.isSkinnedMesh){be.setOptional(G,dt,"bindMatrix"),be.setOptional(G,dt,"bindMatrixInverse");let Ie=dt.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),be.setValue(G,"boneTexture",Ie.boneTexture,kt))}dt.isBatchedMesh&&(be.setOptional(G,dt,"batchingTexture"),be.setValue(G,"batchingTexture",dt._matricesTexture,kt),be.setOptional(G,dt,"batchingIdTexture"),be.setValue(G,"batchingIdTexture",dt._indirectTexture,kt),be.setOptional(G,dt,"batchingColorTexture"),dt._colorsTexture!==null&&be.setValue(G,"batchingColorTexture",dt._colorsTexture,kt));let ni=pt.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&$.update(dt,pt,pn),(ji||Jt.receiveShadow!==dt.receiveShadow)&&(Jt.receiveShadow=dt.receiveShadow,be.setValue(G,"receiveShadow",dt.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&tt.environment!==null&&(an.envMapIntensity.value=tt.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=OM()),ji){if(be.setValue(G,"toneMappingExposure",T.toneMappingExposure),Jt.needsLights&&Ox(an,Is),Ht&&ht.fog===!0&&xt.refreshFogUniforms(an,Ht),xt.refreshMaterialUniforms(an,ht,rt,j,b.state.transmissionRenderTarget[z.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ie=y,tn=0;for(let gi of b.state.lightProbeGridArray)gi.texture!==null&&(Ie.textures[tn]=gi.texture,Ie.min[tn]=gi.boundingBox.min,Ie.max[tn]=gi.boundingBox.max,Ie.resolution[tn]=gi.resolution,Ie.intensity[tn]=gi.intensity,tn++);for(let gi in Ie)Ie[gi].length=tn;an.probesSH.value=Ie.textures,an.probesMin.value=Ie.min,an.probesMax.value=Ie.max,an.probesResolution.value=Ie.resolution,an.probesIntensity.value=Ie.intensity}Xr.upload(G,d0(Jt),an,kt)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Xr.upload(G,d0(Jt),an,kt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&be.setValue(G,"center",dt.center),be.setValue(G,"modelViewMatrix",dt.modelViewMatrix),be.setValue(G,"normalMatrix",dt.normalMatrix),be.setValue(G,"modelMatrix",dt.matrixWorld),ht.uniformsGroups!==void 0){let Ie=ht.uniformsGroups;for(let tn=0,gi=Ie.length;tn<gi;tn++){let m0=Ie[tn];Nt.update(m0,pn),Nt.bind(m0,pn)}}return pn}function Ox(z,tt){z.ambientLightColor.needsUpdate=tt,z.sunLights.needsUpdate=tt,z.sunLightShadows.needsUpdate=tt,z.directionalLights.needsUpdate=tt,z.directionalLightShadows.needsUpdate=tt,z.pointLights.needsUpdate=tt,z.pointLightShadows.needsUpdate=tt,z.spotLights.needsUpdate=tt,z.spotLightShadows.needsUpdate=tt,z.rectAreaLights.needsUpdate=tt,z.hemisphereLights.needsUpdate=tt}function Bx(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(z,tt,pt){let ht=Ct.get(z);ht.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Ct.get(z.texture).__webglTexture=tt,Ct.get(z.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:pt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,tt){let pt=Ct.get(z);pt.__webglFramebuffer=tt,pt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(z,tt=0,pt=0){D=z,k=tt,A=pt;let ht=null,dt=!1,Ht=!1;if(z){let Vt=Ct.get(z);if(Vt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(G.FRAMEBUFFER,Vt.__webglFramebuffer),U.copy(z.viewport),V.copy(z.scissor),H=z.scissorTest,gt.viewport(U),gt.scissor(V),gt.setScissorTest(H),O=-1;return}else if(Vt.__webglFramebuffer===void 0)kt.setupRenderTarget(z);else if(Vt.__hasExternalTextures)kt.rebindTextures(z,Ct.get(z.texture).__webglTexture,Ct.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let oe=z.depthTexture;if(Vt.__boundDepthTexture!==oe){if(oe!==null&&Ct.has(oe)&&(z.width!==oe.image.width||z.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(z)}}let Xt=z.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ht=!0);let ie=Ct.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(ie[tt])?ht=ie[tt][pt]:ht=ie[tt],dt=!0):z.samples>0&&kt.useMultisampledRTT(z)===!1?ht=Ct.get(z).__webglMultisampledFramebuffer:Array.isArray(ie)?ht=ie[pt]:ht=ie,U.copy(z.viewport),V.copy(z.scissor),H=z.scissorTest}else U.copy(st).multiplyScalar(rt).round(),V.copy(ot).multiplyScalar(rt).round(),H=Et;if(pt!==0&&(ht=C),gt.bindFramebuffer(G.FRAMEBUFFER,ht)&&gt.drawBuffers(z,ht),gt.viewport(U),gt.scissor(V),gt.setScissorTest(H),dt){let Vt=Ct.get(z.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Vt.__webglTexture,pt)}else if(Ht){let Vt=tt;for(let Xt=0;Xt<z.textures.length;Xt++){let ie=Ct.get(z.textures[Xt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Xt,ie.__webglTexture,pt,Vt)}}else if(z!==null&&pt!==0){let Vt=Ct.get(z.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Vt.__webglTexture,pt)}O=-1};function p0(z){let tt=Ct.get(z);return(tt.__readFormat!==z.format||tt.__readType!==z.type)&&(tt.__readFormat=z.format,tt.__readType=z.type,tt.__formatReadable=Rt.textureFormatReadable(z.format),tt.__typeReadable=Rt.textureTypeReadable(z.type)),tt}this.readRenderTargetPixels=function(z,tt,pt,ht,dt,Ht,Kt,Vt=0){if(!(z&&z.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Ct.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let ie=gt.getBoundFramebuffer(G.READ_FRAMEBUFFER);gt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);try{let oe=z.textures[Vt],ge=oe.format,jt=oe.type;z.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Vt);let fe=p0(oe);if(fe.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=z.width-ht&&pt>=0&&pt<=z.height-dt&&G.readPixels(tt,pt,ht,dt,Tt.convert(ge),Tt.convert(jt),Ht)}finally{gt.bindFramebuffer(G.READ_FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(z,tt,pt,ht,dt,Ht,Kt,Vt=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Ct.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(tt>=0&&tt<=z.width-ht&&pt>=0&&pt<=z.height-dt){let ie=gt.getBoundFramebuffer(G.READ_FRAMEBUFFER);gt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);let oe=z.textures[Vt],ge=oe.format,jt=oe.type;z.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Vt);let fe=p0(oe);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ve),G.bufferData(G.PIXEL_PACK_BUFFER,Ht.byteLength,G.STREAM_READ),G.readPixels(tt,pt,ht,dt,Tt.convert(ge),Tt.convert(jt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(G.READ_FRAMEBUFFER,ie);let Re=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Op(G,Re,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ve),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ht),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ve),G.deleteSync(Re),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,tt=null,pt=0){let ht=Math.pow(2,-pt),dt=Math.floor(z.image.width*ht),Ht=Math.floor(z.image.height*ht),Kt=tt!==null?tt.x:0,Vt=tt!==null?tt.y:0;kt.setTexture2D(z,0),gt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,pt,0,0,Kt,Vt,dt,Ht),gt.unbindTexture()},this.copyTextureToTexture=function(z,tt,pt=null,ht=null,dt=0,Ht=0){let Kt,Vt,Xt,ie,oe,ge,jt,fe,Ve,Re=z.isCompressedTexture?z.mipmaps[Ht]:z.image;if(pt!==null)Kt=pt.max.x-pt.min.x,Vt=pt.max.y-pt.min.y,Xt=pt.isBox3?pt.max.z-pt.min.z:1,ie=pt.min.x,oe=pt.min.y,ge=pt.isBox3?pt.min.z:0;else{let be=Math.pow(2,-dt);Kt=Math.floor(z.width*be),Vt=Math.floor(z.height*be),z.isDataArrayTexture?Xt=Re.depth:z.isData3DTexture?Xt=Math.floor(Re.depth*be):Xt=1,ie=0,oe=0,ge=0}ht!==null?(jt=ht.x,fe=ht.y,Ve=ht.z):(jt=0,fe=0,Ve=0);let Ae=Tt.convert(tt.format),fn=Tt.convert(tt.type),Jt;tt.isData3DTexture?(kt.setTexture3D(tt,0),Jt=G.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(kt.setTexture2DArray(tt,0),Jt=G.TEXTURE_2D_ARRAY):(kt.setTexture2D(tt,0),Jt=G.TEXTURE_2D),gt.activeTexture(G.TEXTURE0),gt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,tt.flipY),gt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),gt.pixelStorei(G.UNPACK_ALIGNMENT,tt.unpackAlignment);let wn=gt.getParameter(G.UNPACK_ROW_LENGTH),Me=gt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ps=gt.getParameter(G.UNPACK_SKIP_PIXELS),pn=gt.getParameter(G.UNPACK_SKIP_ROWS),Yo=gt.getParameter(G.UNPACK_SKIP_IMAGES);gt.pixelStorei(G.UNPACK_ROW_LENGTH,Re.width),gt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re.height),gt.pixelStorei(G.UNPACK_SKIP_PIXELS,ie),gt.pixelStorei(G.UNPACK_SKIP_ROWS,oe),gt.pixelStorei(G.UNPACK_SKIP_IMAGES,ge);let ji=z.isDataArrayTexture||z.isData3DTexture,Is=tt.isDataArrayTexture||tt.isData3DTexture;if(z.isDepthTexture){let be=Ct.get(z),an=Ct.get(tt),ni=Ct.get(be.__renderTarget),Ie=Ct.get(an.__renderTarget);gt.bindFramebuffer(G.READ_FRAMEBUFFER,ni.__webglFramebuffer),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let tn=0;tn<Xt;tn++)ji&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ct.get(z).__webglTexture,dt,ge+tn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ct.get(tt).__webglTexture,Ht,Ve+tn)),G.blitFramebuffer(ie,oe,ie+Kt,oe+Vt,jt,fe,jt+Kt,fe+Vt,G.DEPTH_BUFFER_BIT,G.NEAREST);gt.bindFramebuffer(G.READ_FRAMEBUFFER,null),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(dt!==0||z.isRenderTargetTexture||Ct.has(z)){let be=Ct.get(z),an=Ct.get(tt);gt.bindFramebuffer(G.READ_FRAMEBUFFER,F),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,P);for(let ni=0;ni<Xt;ni++)ji?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.__webglTexture,dt,ge+ni):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,dt),Is?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,an.__webglTexture,Ht,Ve+ni):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,an.__webglTexture,Ht),dt!==0?G.blitFramebuffer(ie,oe,ie+Kt,oe+Vt,jt,fe,jt+Kt,fe+Vt,G.COLOR_BUFFER_BIT,G.NEAREST):Is?G.copyTexSubImage3D(Jt,Ht,jt,fe,Ve+ni,ie,oe,Kt,Vt):G.copyTexSubImage2D(Jt,Ht,jt,fe,ie,oe,Kt,Vt);gt.bindFramebuffer(G.READ_FRAMEBUFFER,null),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Is?z.isDataTexture||z.isData3DTexture?G.texSubImage3D(Jt,Ht,jt,fe,Ve,Kt,Vt,Xt,Ae,fn,Re.data):tt.isCompressedArrayTexture?G.compressedTexSubImage3D(Jt,Ht,jt,fe,Ve,Re.width,Re.height,Xt,Ae,Re.data):G.texSubImage3D(Jt,Ht,jt,fe,Ve,Kt,Vt,Xt,Ae,fn,Re):z.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ht,jt,fe,Kt,Vt,Ae,fn,Re.data):z.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ht,jt,fe,Re.width,Re.height,Ae,Re.data):G.texSubImage2D(G.TEXTURE_2D,Ht,jt,fe,Kt,Vt,Ae,fn,Re);gt.pixelStorei(G.UNPACK_ROW_LENGTH,wn),gt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Me),gt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ps),gt.pixelStorei(G.UNPACK_SKIP_ROWS,pn),gt.pixelStorei(G.UNPACK_SKIP_IMAGES,Yo),Ht===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&G.generateMipmap(Jt),gt.unbindTexture()},this.initRenderTarget=function(z){Ct.get(z).__webglFramebuffer===void 0&&kt.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?kt.setTextureCube(z,0):z.isData3DTexture?kt.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?kt.setTexture2DArray(z,0):kt.setTexture2D(z,0),gt.unbindTexture()},this.resetState=function(){k=0,A=0,D=null,gt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Gd=[{id:"verdant",name:"Verdant 370",tag:"All-rounder",blurb:"Balanced row-crop power. Planted, precise, forgiving.",colors:{body:"#19c52a",dark:"#0d5a1c",accent:"#ffd21f",rim:"#ffd21f",cab:"#10161a"},drive:"wheels",articulated:!1,duals:!1,length:5.6,width:2.6,wheelbase:3.05,rearAxleToHitch:1.25,frontOverhang:1.3,maxSpeed:12.5,workSpeed:9,reverseSpeed:4.5,mass:12500,power:272,maxSteer:.62,steerRate:1.7,steerReturn:2.4},{id:"bluebell",name:"Bluebell 120",tag:"Nimble",blurb:"Light, eager and quick to turn. Struggles with the wide gear.",colors:{body:"#2f6fe0",dark:"#173a80",accent:"#f3f6fa",rim:"#f3f6fa",cab:"#141a22"},drive:"wheels",articulated:!1,duals:!1,length:4.3,width:2.2,wheelbase:2.45,rearAxleToHitch:1,frontOverhang:.95,maxSpeed:11,workSpeed:8,reverseSpeed:4.5,mass:5600,power:110,maxSteer:.78,steerRate:2.4,steerReturn:3.2},{id:"goliath",name:"Goliath 620 Artic",tag:"Heavyweight",blurb:"Bends in the middle. Enormous pull, enormous momentum.",colors:{body:"#e8b21a",dark:"#5b4408",accent:"#1d1d1d",rim:"#2a2a2a",cab:"#15130c"},drive:"wheels",articulated:!0,duals:!0,length:7.4,width:3.9,wheelbase:3.9,rearAxleToHitch:1.55,frontOverhang:2,maxSpeed:11.5,workSpeed:9.5,reverseSpeed:4,mass:25500,power:462,maxSteer:.7,steerRate:1.6,steerReturn:2.2},{id:"rustler",name:"Rustler 450 Trac",tag:"Tracks",blurb:"Rubber tracks. Glued to its line, turns with calm authority.",colors:{body:"#d8322a",dark:"#5d120e",accent:"#e9e4da",rim:"#33302c",cab:"#17110f"},drive:"tracks",articulated:!1,duals:!1,length:6.1,width:3,wheelbase:3,rearAxleToHitch:1.35,frontOverhang:1.2,maxSpeed:11,workSpeed:9.5,reverseSpeed:4.5,mass:19e3,power:336,maxSteer:.58,steerRate:1.65,steerReturn:2.3}];var Wd=[{id:"talon16",name:"Talon 16",kind:"cultivator",tag:"Folding cultivator",blurb:"16 m folding tine cultivator. Two wings flip out over the top.",color:"#c81e5a",dark:"#6d0f31",hitch:"mounted",width:16,transportWidth:7.2,hitchToWork:1.15,draft:.62,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.35},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.95,dur:1.35}],lowerTime:.75,furrow:{spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},minPower:160},{id:"ripsaw10",name:"Ripsaw 10",kind:"disc",tag:"Trailed disc",blurb:"Trailed disc harrow. It follows you, so plan your corners.",color:"#1f8f6a",dark:"#0f4735",hitch:"trailed",width:10,transportWidth:4.4,hitchToWork:4.2,draft:.5,sections:[{id:"C",a:-2.2,b:2.2},{id:"R",a:2.2,b:5,hinge:2.2,foldAngle:1.72,delay:0,dur:1.5},{id:"L",a:-5,b:-2.2,hinge:-2.2,foldAngle:1.72,delay:.25,dur:1.5}],lowerTime:.9,furrow:{spacing:.32,depth:.08,sharp:.3,clod:.55,tint:"#40302a"},minPower:100},{id:"heritage5",name:"Heritage 5",kind:"plow",tag:"Reversible plough",blurb:"Five big mouldboards. Rolls over at every headland, lays deep glossy furrows.",color:"#2458c9",dark:"#132e69",hitch:"mounted",width:4,transportWidth:2.2,hitchToWork:1.8,draft:.75,sections:[{id:"C",a:-2,b:2}],reversible:!0,flipTime:1.6,lowerTime:.8,furrow:{spacing:.8,depth:.26,sharp:.85,clod:.35,tint:"#2b1f1a"},minPower:80},{id:"featherbed6",name:"Featherbed 6",kind:"tiller",tag:"Power harrow",blurb:"6 m power harrow and roller. Tight, velvety finish for detail work.",color:"#e07b1c",dark:"#7a3f08",hitch:"mounted",width:6,transportWidth:3,hitchToWork:.95,draft:.4,sections:[{id:"C",a:-1.5,b:1.5},{id:"R",a:1.5,b:3,hinge:1.5,foldAngle:1.57,delay:0,dur:1},{id:"L",a:-3,b:-1.5,hinge:-1.5,foldAngle:1.57,delay:0,dur:1}],lowerTime:.6,furrow:{spacing:.2,depth:.035,sharp:.2,clod:.15,tint:"#4a382f"},minPower:70},{id:"leviathan24",name:"Leviathan 24",kind:"cultivator",tag:"Monster",blurb:"24 m of steel in five sections. Wants the big tractors.",color:"#d43a1e",dark:"#6b1a0c",hitch:"mounted",width:24,transportWidth:7.2,hitchToWork:1.1,draft:.95,sections:[{id:"C",a:-3.6,b:3.6},{id:"R",a:3.6,b:8,hinge:3.6,foldAngle:2.79,delay:0,dur:1.4},{id:"R2",a:8,b:12,hinge:8,foldAngle:2.9,parent:"R",delay:1,dur:1.2},{id:"L",a:-8,b:-3.6,hinge:-3.6,foldAngle:2.79,delay:.5,dur:1.4},{id:"L2",a:-12,b:-8,hinge:-8,foldAngle:2.9,parent:"L",delay:1.5,dur:1.2}],lowerTime:.95,furrow:{spacing:.65,depth:.16,sharp:.6,clod:.3,tint:"#33251e"},minPower:300}];var ah=[{id:"windrow",name:"Turbine Row",blurb:"Six turbines beside a farm track. Orbit every one.",size:"Large",polygon:[[-50,145],[-50,-145],[50,-145],[50,145]],start:{x:-42,z:144.2,yaw:0},obstacles:[105,63,21,-21,-63,-105].map((s,t)=>({type:"turbine",x:-30.5,z:s,towerR:1.5,keepR:3.5,pad:4.6,bushy:[1,0,1,1,0,1][t]})),crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"wheat",north:"village",south:"ripe"}}},{id:"paddock",name:"Home Paddock",blurb:"A small square with one pole in the middle. Learn the orbit here.",size:"Small",polygon:[[-40,32],[-40,-32],[40,-32],[40,32]],start:{x:-32,z:31.2,yaw:0},obstacles:[{type:"turbine",x:0,z:0,towerR:1.5,keepR:3.5,pad:4.6,bushy:1}],crop:"wheat",cropAngle:0,scenery:{trackSide:"west",neighbours:{west:"orange",east:"ripe",north:"soil",south:"grass"}}},{id:"dogleg",name:"Dogleg Hollow",blurb:"Angled corners, a kinked edge, two pylons and an old oak.",size:"Medium",polygon:[[-70,60],[-70,-20],[-38,-72],[44,-72],[72,-34],[72,60]],start:{x:-62,z:59.2,yaw:0},obstacles:[{type:"pylon",x:-18,z:-14,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"pylon",x:34,z:-30,towerR:1.6,keepR:3.5,pad:4.2,bushy:0},{type:"oak",x:30,z:26,towerR:1.3,keepR:5,pad:5.6,bushy:1}],crop:"stubble",cropAngle:0,scenery:{trackSide:"south",neighbours:{west:"ripe",east:"orange",north:"soil",south:"orange"}}}];var Xd=.008333333333333333,qi=Math.PI*2,re=(s,t,e)=>s<t?t:s>e?e:s;var Kn=(s,t,e)=>{let n=re((e-s)/(t-s),0,1);return n*n*(3-2*n)};var on=s=>(s=(s+Math.PI)%qi,s<0&&(s+=qi),s-Math.PI),$s=(s,t)=>1-Math.exp(-s/t);var BM=9.81,qd={powerK:1.25,vPowerFloor:1,govKp:1/1.1,govKi:.9,tauUp:.26,tauDown:.1,thrustTau:.11,roll0:.22,roll1:.018,eng0:.32,eng1:.085,retard:1.6,brake:6.8,brakeTau:.07,shiftBeat:.2,holdTime:.42,rate0:.3,relaxLen:.9,relaxLenTracks:1.35,relaxTau0:.28,soilLock:.28,swing:.3,swingV0:.4,swingV1:3.5,pitchPerAccel:.0125,rollPerLat:.0058,bodyW:9.5,bodyZeta:.38},Se=qd,wo=class{constructor(t){this.def=t,this.tracked=t.drive==="tracks",this.articulated=!!t.articulated,this.L=t.wheelbase,this.mu=this.tracked?.8:t.duals?.68:.6,this.pm=t.power*1e3*Se.powerK/t.mass,this.draftRef=this.pm/t.workSpeed,this.relax=this.tracked?Se.relaxLenTracks:Se.relaxLen,this.wheelR=t.rearWheelR||(this.tracked?.6:.95),this._hitch={x:0,z:0},this.prev={x:0,z:0,yaw:0,steer:0,artic:0,pitch:0,roll:0,wheelAngle:0,v:0},this.reset({x:0,z:0,yaw:0})}reset(t){this.x=t.x,this.z=t.z,this.yaw=t.yaw||0,this.soil=0,this.v=0,this.steer=0,this.yawRate=0,this.artic=0,this.kappa=0,this.rpm=.22,this.throttle=0,this.load=0,this.slip=0,this.pitch=0,this.roll=0,this.pitchV=0,this.rollV=0,this.wheelAngle=0,this.accel=0,this.gear=1,this.dist=0,this.power=0,this.demand=0,this.braking=0,this._gi=0,this._aDrive=0,this._beat=0,this._hold=0,this._holdSign=0,this._brake=0,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.steer=this.steer,t.artic=this.artic,t.pitch=this.pitch,t.roll=this.roll,t.wheelAngle=this.wheelAngle,t.v=this.v}soilFactor(){return 1-Se.soilLock*this.soil}lockAt(t){let e=this.def,n=this.tracked?.14:.27;return e.maxSteer*(1-n*Kn(4,e.maxSpeed+1,Math.abs(t)))*this.soilFactor()}swingAt(t){return Se.swing*(1-Kn(Se.swingV0,Se.swingV1,Math.abs(t)))}curvatureFor(t){return this.articulated?Math.tan(t*.5)/(this.L*.5):Math.tan(t)/this.L}steerFor(t){return this.articulated?2*Math.atan(t*this.L*.5):Math.atan(t*this.L)}minRadius(t){return 1/this.curvatureFor(this.lockAt(t))}hitch(){let t=this._hitch,e=this.def.rearAxleToHitch;return t.x=this.x+Math.sin(this.yaw)*e,t.z=this.z+Math.cos(this.yaw)*e,t}step(t,e,n){this._savePrev();let i=this.def,r=re(+t.throttle||0,-1,1),a=re(+t.steer||0,-1,1),o=re(+t.brake||0,0,1);e=e>0?e:0;let l=Math.abs(this.v),c=this.lockAt(l),h=a*c*(t.cap>0&&t.cap<1?t.cap:1),d=a>.05?1:a<-.05?-1:0;d!==0&&d===this._holdSign?this._hold=Math.min(1,this._hold+n/Se.holdTime):d!==0?(this._holdSign=d,this._hold=0):(this._hold=Math.max(0,this._hold-n/.15),this._hold===0&&(this._holdSign=0));let f=h-this.steer,m=this.steer;if(f!==0){let st=Math.abs(h)>Math.abs(this.steer)&&h*this.steer>=0,ot;if(st){let yt=1/(1+l/15*(l/15)),zt=!t.analog&&Math.abs(a)>=.999;ot=i.steerRate*yt*(zt?Se.rate0+(1-Se.rate0)*this._hold:1)}else{let yt=.3+.7*Math.min(1,Math.abs(f)/.1);ot=i.steerReturn*(.55+.45*Math.min(1,l/3))*yt}let Et=ot*n;this.steer=Math.abs(f)<=Et?h:this.steer+(f>0?Et:-Et)}this.articulated&&(this.artic=this.steer);let u=o,v=r>.02?1:r<-.02?-1:0;v!==0&&v!==this.gear?this.v*this.gear>.05?(u=Math.max(u,Math.abs(r)),this._beat=0):(u=Math.max(u,.6),this._beat+=n,this._beat>=Se.shiftBeat&&(this.gear=v,this._beat=0)):this._beat=0;let p=this.gear,g=u<.02&&Math.abs(r)>.02&&r*p>0,_=this.v*p,M=p>0?t.boost?i.maxSpeed:i.workSpeed:i.reverseSpeed,y=g?Math.abs(r)*M:0,w=0,b=0;if(g){b=y-_;let st=Se.govKp*b;(st<1||b<0)&&(this._gi=re(this._gi+Se.govKi*b*n,0,1)),w=re(st+this._gi,0,1)}else this._gi=0;this.demand=w,this.power+=(w-this.power)*$s(n,w>this.power?Se.tauUp:Se.tauDown),this.power<1e-4&&w===0&&(this.power=0);let x=this.power,S=this.mu*BM,E=x*this.pm/Math.max(_,Se.vPowerFloor);this._aDrive+=(Math.min(S,E)-this._aDrive)*$s(n,Se.thrustTau),x===0&&this._aDrive<1e-4&&(this._aDrive=0);let T=this._aDrive;this._brake+=(u-this._brake)*$s(n,Se.brakeTau),u===0&&this._brake<.001&&(this._brake=0);let R=Math.abs(this.kappa),I=(this.tracked?.07:.028)*l*l*R,C=e*this.draftRef*(.45+.55*l/i.workSpeed),F=Se.roll0+Se.roll1*l+(Se.eng0+Se.eng1*l)*(1-x)+I+C+Se.brake*this._brake;g&&b<-.3&&(F+=Se.retard*re((-b-.3)/1.2,0,1));let P=this.v+p*T*n,k=F*n;P>k?P-=k:P<-k?P+=k:P=0,this.accel=(P-this.v)/n,this.v=P,this.throttle=r,this.load=e,this.braking=this._brake,this.slip=re((E>S?.35+.65*Kn(1,4,E/S):.35*E/S)*(this.tracked?.5:1)*(x>.02?1:0),0,1);let A=w>=1&&b>.4&&_>1.5?re((b-.4)/2.5,0,1):0,D=.22+.36*Math.abs(r)+.34*x+(t.boost&&g?.06:0)-.26*re(w-x,0,1)*Math.min(1,_/2+e)-.2*A;this.rpm+=(re(D,.16,1)-this.rpm)*$s(n,.16);let O=this.curvatureFor(this.steer),W=Math.abs(this.v);this.kappa+=(O-this.kappa)*(1-Math.exp(-n*(W/this.relax+1/Se.relaxTau0))),O===0&&Math.abs(this.kappa)<1e-9&&(this.kappa=0);let U=-this.v*this.kappa;if(this.articulated){let st=(this.steer-m)/n,ot=this.L*.5;U+=this.swingAt(this.v)*(ot*st)/(ot*Math.cos(this.steer)+ot)}let V=U*n,H=V*.5,B=Math.abs(H)<1e-6?1-H*H/6:Math.sin(H)/H,Z=this.v*n*B,it=this.yaw+H;this.x-=Math.sin(it)*Z,this.z-=Math.cos(it)*Z,this.yaw+=V,this.yawRate=U,this.dist+=W*n,this.wheelAngle+=this.v*n/this.wheelR;let j=Se.bodyW,rt=Se.bodyZeta,mt=re(Se.pitchPerAccel*this.accel+.012*Math.min(e,1.5),-.09,.09),Mt=re(-Se.rollPerLat*this.v*this.v*this.kappa,-.075,.075);this.pitchV+=(j*j*(mt-this.pitch)-2*rt*j*this.pitchV)*n,this.pitch+=this.pitchV*n,this.rollV+=(j*j*(Mt-this.roll)-2*rt*j*this.rollV)*n,this.roll+=this.rollV*n}};var HM={strokeDist:.15,strokeAngle:.0175,clockAccel:6,flexW:13,flexZeta:.2,flexC:.2,downAt:.985,minCutSpeed:.2},Ci=HM,Cm=Object.freeze([]),Yr=128,$d=(()=>{let s=new Float64Array(Yr+1),t=0,e=n=>.03+Math.pow(n,1.25)*Math.pow(1-n,.4)+.3*n*n*n;for(let n=1;n<=Yr;n++)t+=.5*(e((n-1)/Yr)+e(n/Yr)),s[n]=t;for(let n=0;n<=Yr;n++)s[n]/=t;return s})();function VM(s){if(s<=0)return 0;if(s>=1)return 1;let t=s*Yr,e=t|0;return $d[e]+($d[e+1]-$d[e])*(t-e)}var Ys=class{constructor(t){this.def=t,this.trailed=t.hitch==="trailed",this.secs=t.sections.map((e,n)=>({id:e.id,a:e.a,b:e.b,hinged:e.hinge!=null,foldAngle:e.foldAngle||0,delay:e.delay||0,dur:e.dur||1,parent:e.parent||null,bit:1<<n,def:e}));for(let e of this.secs)e.parentSec=e.parent?this.secs.find(n=>n.id===e.parent):null;this.T=0;for(let e of this.secs)e.hinged&&(this.T=Math.max(this.T,e.delay+e.dur));this.wings={};for(let e of this.secs)this.wings[e.id]={t:0,angle:0,flex:0,flexV:0,ref:0,refV:0};this._segCache=new Map,this._strokes=[],this.prev={x:0,z:0,yaw:0,lower:0,flip:1},this.passId=0,this.x=0,this.z=0,this.yaw=0,this._resetState()}_resetState(){this.clock=0,this.clockV=0,this.targetUnfold=this.T>0?0:1,this.unfolded=this.T===0,this.folded=this.T>0,this.lower=0,this.lowerV=0,this.targetLower=0,this.side=1,this.flip=1,this._flipArmed=!1,this._cutSinceFlip=!1,this.working=!1,this.load=0,this.cutWidth=0,this._cut=!1,this._cutKey=-1,this._cutSegs=Cm,this.s=0,this._lx=0,this._lz=0,this._lyaw=0,this._flatKey=0,this._wasDown=!1,this._strokes.length=0;for(let t of this.secs){let e=this.wings[t.id];e.t=t.hinged?0:1,e.flex=0,e.flexV=0,e.ref=t.hinged?t.foldAngle:0,e.refV=0,e.angle=e.ref}this._updateFlatKey()}reset(t){this._resetState();let e=t.hitch(),n=this.def.hitchToWork;this.yaw=t.yaw,this.x=e.x+Math.sin(this.yaw)*n,this.z=e.z+Math.cos(this.yaw)*n,this._savePrev()}_savePrev(){let t=this.prev;t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.lower=this.lower,t.flip=this.flip}toggleFold(){this.T>0&&(this.targetUnfold=this.targetUnfold?0:1)}toggleLower(){this.targetLower=this.targetLower?0:1}setFold(t){this.T>0&&(this.targetUnfold=t?1:0)}setLower(t){this.targetLower=t?1:0}flipNow(){this.def.reversible&&(this._flipArmed=!0)}_updateFlatKey(){let t=0;for(let e of this.secs)(!e.hinged||this.wings[e.id].t>=1&&(!e.parentSec||this.wings[e.parentSec.id].t>=1))&&(t|=e.bit);this._flatKey=t}flatSegments(){let t=this._flatKey,e=this._segCache.get(t);if(!e){let n=this.secs.filter(i=>t&i.bit).map(i=>({a:Math.min(i.a,i.b),b:Math.max(i.a,i.b)})).sort((i,r)=>i.a-r.a);e=[];for(let i of n){let r=e[e.length-1];r&&i.a<=r.b+1e-6?r.b=Math.max(r.b,i.b):e.push({a:i.a,b:i.b})}this._segCache.set(t,e)}return e}segments(){return this.lower>=Ci.downAt&&this.flip>=1?this.flatSegments():Cm}strokes(){return this._strokes}step(t,e,n,i){this._savePrev();let r=this.def,a=null;if(this.T>0){let S=this.targetUnfold*this.T,E=this.lower<=.02,T=0;if(E&&S!==this.clock&&(T=S>this.clock?1:-1),T!==0&&this.clockV===0&&i){i.push({type:"unfold-start",x:this.x,z:this.z,dir:T});for(let I of this.secs)I.hinged&&(this.wings[I.id].flexV+=T>0?-.5:.35)}let R=Ci.clockAccel*n;this.clockV+=re(T-this.clockV,-R,R),this.clockV!==0&&(this.clock+=this.clockV*n,this.clock>=this.T&&this.clockV>0?(this.clock=this.T,this.clockV=0,a="unfold-done"):this.clock<=0&&this.clockV<0&&(this.clock=0,this.clockV=0,a="fold-done")),this.unfolded=this.clock>=this.T,this.folded=this.clock<=0}let o=this.T>0&&(this.clockV!==0||this.clock!==this.targetUnfold*this.T),l=Ci.flexW,c=Ci.flexZeta,h=!1;for(let S of this.secs){let E=this.wings[S.id];if(S.hinged){let T=this.clock>=this.T?1:this.clock<=0?0:re((this.clock-S.delay)/S.dur,0,1),R=S.foldAngle*(1-VM(T)),I=(R-E.ref)/n;E.flexV-=Ci.flexC*(I-E.refV),T!==E.t&&(T>=1?(h=!0,i&&i.push({type:"wing-down",x:this.x,z:this.z,section:S.id,speed:Math.abs(E.refV)})):E.t>=1&&(h=!0)),E.t=T,E.ref=R,E.refV=I}E.flexV+=(-l*l*E.flex-2*c*l*E.flexV)*n,E.flex+=E.flexV*n,S.hinged&&E.t<=0&&E.flex>.015&&(E.flex=.015,E.flexV>0&&(E.flexV*=-.25)),E.flex>.22?E.flex=.22:E.flex<-.22&&(E.flex=-.22),E.angle=E.ref+E.flex}h&&this._updateFlatKey(),a&&i&&i.push({type:a,x:this.x,z:this.z}),r.reversible&&(this._flipArmed&&this.flip>=1&&this.lower<=.35&&(this._flipArmed=!1,this.side=-this.side,this.flip=0,i&&i.push({type:"flip",x:this.x,z:this.z,side:this.side})),this.flip<1&&(this.flip=Math.min(1,this.flip+n/(r.flipTime||1.5))));let d=t.v<-.15,f=this.targetLower&&!o&&this.flip>=1?d?.5:1:0,m=1.2/r.lowerTime,u=m/(.3*r.lowerTime),v=f-this.lower,p=v>0?m:Math.max(-m,v*9);this.lowerV+=re(p-this.lowerV,-u*n,u*n);let g=this.lower>=Ci.downAt;if(this.lower+=this.lowerV*n,this.lower>=f&&this.lowerV>0){let S=this.lowerV;if(this.lower=f,this.lowerV=0,f>=1){i&&i.push({type:"lower",x:this.x,z:this.z,speed:S});for(let E of this.secs)this.wings[E.id].flexV-=.35*(E.hinged?1:.3)}}else this.lower<=0&&(this.lower=0,this.lowerV<0&&(this.lowerV=0));g&&this.lower<Ci.downAt&&(i&&i.push({type:"lift",x:this.x,z:this.z}),r.reversible&&this._cutSinceFlip&&!this.targetLower&&(this._flipArmed=!0,this._cutSinceFlip=!1));let _=t.hitch(),M=r.hitchToWork;if(!this.trailed)this.yaw=t.yaw,this.x=_.x+Math.sin(this.yaw)*M,this.z=_.z+Math.cos(this.yaw)*M;else{let S=_.x-this.x,E=_.z-this.z;if(Math.hypot(S,E)>1e-9){let R=this.yaw+on(Math.atan2(-S,-E)-this.yaw),I=on(R-t.yaw);I>1.25?R=t.yaw+1.25+(R-t.yaw-I):I<-1.25&&(R=t.yaw-1.25+(R-t.yaw-I)),this.yaw=R,this.x=_.x+Math.sin(R)*M,this.z=_.z+Math.cos(R)*M}}let y=this.segments(),w=y.length>0&&t.v>Ci.minCutSpeed;this._strokes.length=0,w?(!this._cut||this._flatKey!==this._cutKey?(this._cut&&this._flush(!0,t.v),this.passId++,this.s=0,this._cut=!0,this._cutKey=this._flatKey,this._cutSegs=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw):this._flush(!1,t.v),this._cutSinceFlip=!0):this._cut&&(this._flush(!0,t.v),this._cut=!1),w!==this.working&&(this.working=w,i&&i.push({type:w?"soil-enter":"soil-exit",x:this.x,z:this.z}));let b=0,x=this.flatSegments();for(let S=0;S<x.length;S++)b+=x[S].b-x[S].a;this.cutWidth=w?b:0,this.load=Kn(.55,1,this.lower)*(b/r.width)}_flush(t,e){let n=this.x-this._lx,i=this.z-this._lz,r=Math.hypot(n,i),a=Math.abs(this.yaw-this._lyaw);if(!t&&r<Ci.strokeDist&&a<Ci.strokeAngle||r<1e-5&&a<1e-5)return;let o=this._lyaw,l=this.yaw,c=Math.cos(o),h=-Math.sin(o),d=Math.cos(l),f=-Math.sin(l),m=(o+l)*.5,u=-Math.sin(m),v=-Math.cos(m),p=n*u+i*v,g=(d-c)*u+(f-h)*v,_=Math.abs(g)>1e-12?-p/g:1/0,M=this.s,y=this.s+r,w=this._cutSegs;for(let b=0;b<w.length;b++){let x=w[b].a,S=w[b].b;_>x+.02&&_<S-.02?(this._push(x,_,c,h,d,f,M,y,e,p+x*g<0),this._push(_,S,c,h,d,f,M,y,e,p+S*g<0)):this._push(x,S,c,h,d,f,M,y,e,p+(x+S)*.5*g<0)}this.s=y,this._lx=this.x,this._lz=this.z,this._lyaw=this.yaw}_push(t,e,n,i,r,a,o,l,c,h){this._strokes.push({l0:{x:this._lx+t*n,z:this._lz+t*i},r0:{x:this._lx+e*n,z:this._lz+e*i},l1:{x:this.x+t*r,z:this.z+t*a},r1:{x:this.x+e*r,z:this.z+e*a},a:t,b:e,s0:o,s1:l,passId:this.passId,side:this.side,def:this.def,v:c,back:h})}};var lh=class{constructor(){this.cap=4096,this.px=new Float64Array(this.cap),this.pz=new Float64Array(this.cap),this.ps=new Float32Array(this.cap),this.pass=new Int32Array(this.cap),this.nxt=new Int32Array(this.cap),this.prv=new Int32Array(this.cap),this.buckets=new Map,this.reset()}reset(){this.n=0,this.buckets.clear(),this._last=[-1,-1],this._lastPass=[-1,-1]}_grow(){let t=this.cap*2;for(let e of["px","pz","ps","pass","nxt","prv"]){let n=new this[e].constructor(t);n.set(this[e]),this[e]=n}this.cap=t}add(t,e,n,i,r,a){let o=this._last[e];if(this._lastPass[e]!==t&&(o=-1),o>=0){let c=n-this.px[o],h=i-this.pz[o];if(c*c+h*h<(a?.0025:.16))return}this.n>=this.cap&&this._grow();let l=this.n++;if(this.px[l]=n,this.pz[l]=i,this.ps[l]=r,this.pass[l]=t,this.nxt[l]=-1,this.prv[l]=o,o>=0){this.nxt[o]=l;let c=Math.floor(this.px[o]/4)+4096<<13|Math.floor(this.pz[o]/4)+4096,h=this.buckets.get(c);h||(h=[],this.buckets.set(c,h)),h.push(o)}this._last[e]=l,this._lastPass[e]=t}};function Pm(s,t,e,n,i){let r=Math.floor((t-n)/4),a=Math.floor((t+n)/4),o=Math.floor((e-n)/4),l=Math.floor((e+n)/4),c=n*n,h=!1;for(let d=r;d<=a;d++)for(let f=o;f<=l;f++){let m=s.buckets.get(d+4096<<13|f+4096);if(m)for(let u=0;u<m.length;u++){let v=m[u],p=s.nxt[v],g=s.px[p]-s.px[v],_=s.pz[p]-s.pz[v],M=g*g+_*_;if(M<1e-8)continue;let y=((t-s.px[v])*g+(e-s.pz[v])*_)/M;y=y<0?0:y>1?1:y;let w=s.px[v]+y*g,b=s.pz[v]+y*_,x=(t-w)*(t-w)+(e-b)*(e-b);if(x>=c)continue;let S=1/Math.sqrt(M);c=x,h=!0,i.x=w,i.z=b,i.nx=_*S,i.nz=-g*S}}return h}function oh(){return{valid:!1,kind:"line",eTip:0,ov:0,dev:0,kff:0,eR:0,sinPsi:0,c:0,Ra:0,pole:-1,r:0,ahead:0,dT:0,sinT:0}}function Im(){return{L:{line:oh(),orbit:oh()},R:{line:oh(),orbit:oh()}}}var Pi={overlap:.1,ringOverlap:.1,boundaryOverlap:.1};function Lm(s,t,e,n,i,r=-1,a=-1){let o=e.flatSegments(),l=o[0].a,c=o[o.length-1].b,h=t.yaw,d=t.x,f=t.z,m=-Math.sin(h),u=-Math.cos(h),v=Math.cos(h),p=-Math.sin(h),g=e.yaw,_=Math.cos(g),M=-Math.sin(g),y=-Math.sin(g),w=-Math.cos(g),b=t.def.rearAxleToHitch,x=e.def.hitchToWork,S=b+x,E=e.trailed,T=t.minRadius(0)*1.02,R=s.passEdges,I=e._cut?e.passId:-1,C=e.s;for(let F=0;F<2;F++){let P=F?c:l,k=F?1:-1,A=Math.abs(P),D=F?i.R:i.L,O=D.line,W=D.orbit;O.valid=!1,W.valid=!1;let U=e.x+P*_,V=e.z+P*M,H=k*_,B=k*M,Z=(st,ot,Et,yt,zt,Lt,Ft,Bt)=>{let nt=Et*v+yt*p>=0?1:-1,ft=(d-zt)*Et+(f-Lt)*yt-(Ft-A);st.valid=!0,st.kind=ot,st.eTip=Bt,st.ov=Ft,st.dev=Bt-Ft,st.kff=0,st.eR=ft*nt,st.sinPsi=nt*(m*Et+u*yt),st.c=0,st.Ra=0,st.pole=-1},it=(st,ot,Et,yt,zt,Lt,Ft,Bt,nt)=>{let ft=(Et-d)*v+(yt-f)*p>0?1:-1,St=zt-Ft*Lt,vt=k===ft,_t;if(E){let Rt=vt?St+A:St-A,gt=Rt*Rt+x*x-b*b;if(Rt<=0||gt<=0)return!1;_t=Math.sqrt(gt)}else{let Rt=St*St-S*S;if(Rt<=0)return!1;_t=vt?A+Math.sqrt(Rt):Math.sqrt(Rt)-A}if(!(_t>=T))return!1;let G=Et-d,Dt=yt-f,Pt=Math.hypot(G,Dt);return Pt<1e-6?!1:(st.valid=!0,st.kind=ot,st.eTip=Bt,st.ov=Ft,st.dev=Bt-Ft,st.kff=ft/_t,st.eR=-ft*(Pt-_t),st.sinPsi=ft*(m*G+u*Dt)/Pt,st.c=ft,st.Ra=_t,st.pole=nt,st.r=Pt,st.ahead=m*G+u*Dt,Pt>_t?(st.dT=Math.sqrt(Pt*Pt-_t*_t),st.sinT=Math.sin(Math.atan2(-G,-Dt)+ft*Math.asin(_t/Pt)-h)):(st.dT=0,st.sinT=st.sinPsi),!0)},j=n,rt=s.edges;for(let st=0;st<rt.length;st++){let ot=rt[st];if(H*ot.nx+B*ot.nz<.8)continue;let Et=(U-ot.x0)*ot.dx+(V-ot.z0)*ot.dz;if(Et<0||Et>ot.len)continue;let yt=(U-ot.x0)*ot.nx+(V-ot.z0)*ot.nz,zt=Math.abs(yt-Pi.boundaryOverlap);zt<j&&(j=zt,Z(O,"edge",ot.nx,ot.nz,U-yt*ot.nx,V-yt*ot.nz,Pi.boundaryOverlap,yt))}if(R.n>1){let st=n+.6,ot=Math.floor((U-st)/4),Et=Math.floor((U+st)/4),yt=Math.floor((V-st)/4),zt=Math.floor((V+st)/4),Lt=-1,Ft=0,Bt=0,nt=0,ft=0,St=0,vt=Pi.overlap;for(let _t=ot;_t<=Et;_t++)for(let G=yt;G<=zt;G++){let Dt=R.buckets.get(_t+4096<<13|G+4096);if(Dt)for(let Pt=0;Pt<Dt.length;Pt++){let Rt=Dt[Pt],gt=R.nxt[Rt];if(R.pass[Rt]===I&&R.ps[Rt]>C-8)continue;let Ot=R.px[gt]-R.px[Rt],Ct=R.pz[gt]-R.pz[Rt],kt=Ot*Ot+Ct*Ct;if(kt<1e-8)continue;let N=((U-R.px[Rt])*Ot+(V-R.pz[Rt])*Ct)/kt;if(N<0||N>1)continue;let L=1/Math.sqrt(kt),J=Ct*L,lt=-Ot*L,Q=J*H+lt*B;if(Q<0&&(J=-J,lt=-lt,Q=-Q),Q<.85)continue;let xt=R.px[Rt]+N*Ot,q=R.pz[Rt]+N*Ct,Y=(U-xt)*J+(V-q)*lt,K=Math.abs(Y-vt);if(K>=j)continue;let at=(Ot*y+Ct*w)*L>=0?L:-L,wt=xt+Ot*at*1.2,$=q+Ct*at*1.2,ct=s.stateAt(wt+J*.4,$+lt*.4);ct!==2&&ct!==4||s.stateAt(wt-J*.5,$-lt*.5)===1&&(j=K,Lt=Rt,Ft=J,Bt=lt,nt=xt,ft=q,St=Y)}}if(Lt>=0){let _t=Lt,G=Lt;for(let Pt=0;Pt<5;Pt++)R.prv[_t]>=0&&(_t=R.prv[_t]),R.nxt[G]>=0&&(G=R.nxt[G]);let Dt=!1;if(_t!==Lt&&G!==Lt){let Pt=R.px[_t],Rt=R.pz[_t],gt=R.px[Lt],Ot=R.pz[Lt],Ct=R.px[G],kt=R.pz[G],N=(gt-Pt)*(kt-Rt)-(Ot-Rt)*(Ct-Pt),L=Math.hypot(gt-Pt,Ot-Rt),J=Math.hypot(Ct-gt,kt-Ot),lt=Math.hypot(Ct-Pt,kt-Rt),Q=2*N/(L*J*lt+1e-12);if(Math.abs(Q)>1/150){let xt=2*(Pt*(Ot-kt)+gt*(kt-Rt)+Ct*(Rt-Ot)),q=Pt*Pt+Rt*Rt,Y=gt*gt+Ot*Ot,K=Ct*Ct+kt*kt,at=(q*(Ot-kt)+Y*(kt-Rt)+K*(Rt-Ot))/xt,wt=(q*(Ct-gt)+Y*(Pt-Ct)+K*(gt-Pt))/xt,$=Math.hypot(nt-at,ft-wt),ct=Ft*(at-nt)+Bt*(wt-ft)>0?1:-1;Dt=it(O,"line",at,wt,$,ct,vt,St,-1)}}Dt||Z(O,"line",Ft,Bt,nt,ft,vt,St)}}let mt=s.obstacles,Mt=24;for(let st=0;st<mt.length;st++){let ot=mt[st],Et=ot.x-U,yt=ot.z-V,zt=Math.hypot(Et,yt);if(zt<1e-6)continue;let Lt=ot.keepR-zt,Ft=Math.abs(Lt-Pi.ringOverlap);if(r===st&&a===F){if(Ft<26&&it(W,"orbit",ot.x,ot.z,ot.keepR,1,Pi.ringOverlap,Lt,st))break;continue}zt>ot.keepR+Mt+1||H*Et+B*yt<=0||Ft<Mt&&it(W,"orbit",ot.x,ot.z,ot.keepR,1,Pi.ringOverlap,Lt,st)&&(Mt=Ft)}}return i}var Yd=0,rn=1,Zd=2,Kd=3,GM=4,WM=5,ye=16,ch=.08,je=1e-9,hh=2,uh=class{constructor(t){this.def=t,this.cell=.25;let e=t.polygon,n=1/0,i=-1/0,r=1/0,a=-1/0;for(let[h,d]of e)h<n&&(n=h),h>i&&(i=h),d<r&&(r=d),d>a&&(a=d);this.bounds={minX:n,maxX:i,minZ:r,maxZ:a};let o=this.cell;this.minX=Math.floor(n/o)*o-o,this.minZ=Math.floor(r/o)*o-o,this.nx=Math.ceil((i-this.minX)/o)+1,this.nz=Math.ceil((a-this.minZ)/o)+1,this.state=new Uint8Array(this.nx*this.nz),this.bnx=Math.ceil(this.nx/ye),this.bnz=Math.ceil(this.nz/ye),this.blocks=new Int32Array(this.bnx*this.bnz);let l=0;for(let h=0;h<e.length;h++){let d=e[h],f=e[(h+1)%e.length];l+=d[0]*f[1]-f[0]*d[1]}let c=l>0?1:-1;this.edges=[];for(let h=0;h<e.length;h++){let d=e[h],f=e[(h+1)%e.length],m=Math.hypot(f[0]-d[0],f[1]-d[1]),u=(f[0]-d[0])/m,v=(f[1]-d[1])/m;this.edges.push({x0:d[0],z0:d[1],x1:f[0],z1:f[1],dx:u,dz:v,len:m,nx:v*c,nz:-u*c})}this.obstacles=t.obstacles||[],this.passEdges=new lh,this._res={fresh:0,overlap:0,optional:0},this._init=null,this.dirtyRegion={x0:0,z0:0,x1:0,z1:0},this.reset()}reset(){let{nx:t,nz:e,cell:n,state:i}=this;if(this._init)i.set(this._init);else{let o=this.def.polygon,l=o.length,c=[];for(let h=0;h<e;h++){let d=this.minZ+(h+.5)*n;c.length=0;for(let f=0;f<l;f++){let m=o[f],u=o[(f+1)%l];m[1]>d!=u[1]>d&&c.push(m[0]+(d-m[1])/(u[1]-m[1])*(u[0]-m[0]))}c.sort((f,m)=>f-m);for(let f=0;f+1<c.length;f+=2){let m=Math.max(0,Math.ceil((c[f]-this.minX)/n-.5)),u=Math.min(t-1,Math.floor((c[f+1]-this.minX)/n-.5-1e-12));for(let v=m;v<=u;v++)i[h*t+v]=rn}}for(let h of this.obstacles){let d=h.keepR,f=Math.max(0,Math.floor((h.x-d-this.minX)/n)),m=Math.min(t-1,Math.ceil((h.x+d-this.minX)/n)),u=Math.max(0,Math.floor((h.z-d-this.minZ)/n)),v=Math.min(e-1,Math.ceil((h.z+d-this.minZ)/n));for(let p=u;p<=v;p++)for(let g=f;g<=m;g++){let _=this.minX+(g+.5)*n-h.x,M=this.minZ+(p+.5)*n-h.z,y=_*_+M*M,w=p*t+g;i[w]!==Yd&&(y<h.towerR*h.towerR?i[w]=WM:y<d*d&&(i[w]=Kd))}}this._init=i.slice()}this.blocks.fill(0);let r=0;for(let o=0;o<e;o++)for(let l=0;l<t;l++)i[o*t+l]===rn&&(r++,this.blocks[(o/ye|0)*this.bnx+(l/ye|0)]++);this.required=r,this.remaining=r,this.requiredArea=r*n*n,this.version=0,this._patchVersion=-1,this._patches=[],this._coreVersion=-1,this._core=!0,this.dirty=!0;let a=this.dirtyRegion;a.x0=0,a.z0=0,a.x1=t-1,a.z1=e-1,this.passEdges.reset()}clearDirty(){this.dirty=!1;let t=this.dirtyRegion;t.x0=this.nx,t.z0=this.nz,t.x1=-1,t.z1=-1}get progress(){return this.required?1-this.remaining/this.required:1}get remainingArea(){return this.remaining*this.cell*this.cell}stateAt(t,e){let n=Math.floor((t-this.minX)/this.cell),i=Math.floor((e-this.minZ)/this.cell);return n<0||i<0||n>=this.nx||i>=this.nz?Yd:this.state[i*this.nx+n]}tillable(t,e){let n=this.stateAt(t,e);return n===rn||n===Kd}inside(t,e){let n=this.def.polygon,i=!1;for(let r=0,a=n.length-1;r<n.length;a=r++){let o=n[r][0],l=n[r][1],c=n[a][0],h=n[a][1];l>e!=h>e&&t<(c-o)*(e-l)/(h-l)+o&&(i=!i)}return i}paint(t){let e=this._res;e.fresh=0,e.overlap=0,e.optional=0;let n=this.cell,i=this.nx,r=this.nz,a=this.minX,o=this.minZ,l=this.state,c=t.l0.x,h=t.l0.z,d=t.r0.x,f=t.r0.z,m=t.r1.x,u=t.r1.z,v=t.l1.x,p=t.l1.z,g=d-c,_=f-h,M=Math.hypot(g,_);M>1e-9&&(g*=ch/M,_*=ch/M,c-=g,h-=_,d+=g,f+=_),g=m-v,_=u-p,M=Math.hypot(g,_),M>1e-9&&(g*=ch/M,_*=ch/M,v-=g,p-=_,m+=g,u+=_);let y=Math.min(h,f,u,p),w=Math.max(h,f,u,p),b=Math.ceil((y-o)/n-.5-je),x=Math.floor((w-o)/n-.5+je);b<0&&(b=0),x>r-1&&(x=r-1);let S=0,E=0,T=0,R=i,I=-1;for(let F=b;F<=x;F++){let P=o+(F+.5)*n,k=1/0,A=-1/0,D;if(h<=P+je&&f>=P-je||f<=P+je&&h>=P-je)if(Math.abs(f-h)<1e-12)c<k&&(k=c),c>A&&(A=c),d<k&&(k=d),d>A&&(A=d);else{let B=(P-h)/(f-h);B=B<0?0:B>1?1:B,D=c+B*(d-c),D<k&&(k=D),D>A&&(A=D)}if(f<=P+je&&u>=P-je||u<=P+je&&f>=P-je)if(Math.abs(u-f)<1e-12)d<k&&(k=d),d>A&&(A=d),m<k&&(k=m),m>A&&(A=m);else{let B=(P-f)/(u-f);B=B<0?0:B>1?1:B,D=d+B*(m-d),D<k&&(k=D),D>A&&(A=D)}if(u<=P+je&&p>=P-je||p<=P+je&&u>=P-je)if(Math.abs(p-u)<1e-12)m<k&&(k=m),m>A&&(A=m),v<k&&(k=v),v>A&&(A=v);else{let B=(P-u)/(p-u);B=B<0?0:B>1?1:B,D=m+B*(v-m),D<k&&(k=D),D>A&&(A=D)}if(p<=P+je&&h>=P-je||h<=P+je&&p>=P-je)if(Math.abs(h-p)<1e-12)v<k&&(k=v),v>A&&(A=v),c<k&&(k=c),c>A&&(A=c);else{let B=(P-p)/(h-p);B=B<0?0:B>1?1:B,D=v+B*(c-v),D<k&&(k=D),D>A&&(A=D)}if(A<k)continue;let O=Math.ceil((k-a)/n-.5-je),W=Math.floor((A-a)/n-.5+je);if(O<0&&(O=0),W>i-1&&(W=i-1),W<O)continue;let U=F*i,V=(F/ye|0)*this.bnx,H=!1;for(let B=O;B<=W;B++){let Z=l[U+B];Z===rn?(l[U+B]=Zd,S++,this.blocks[V+(B/ye|0)]--,H=!0):Z===Zd?E++:Z===Kd&&(l[U+B]=GM,T++,H=!0)}if(H){O<R&&(R=O),W>I&&(I=W);let B=this.dirtyRegion;F<B.z0&&(B.z0=F),F>B.z1&&(B.z1=F)}}if(S||T){this.remaining-=S,this.version++,this.dirty=!0;let F=this.dirtyRegion;R<F.x0&&(F.x0=R),I>F.x1&&(F.x1=I)}let C=n*n;return e.fresh=S*C,e.overlap=E*C,e.optional=T*C,e}remainingPatches(){if(this._patchVersion===this.version)return this._patches;this._patchVersion=this.version;let{bnx:t,bnz:e,blocks:n,cell:i,nx:r,nz:a,state:o}=this,l=[];if(this.remaining>0){let c=this.remaining<this.required*.25,h=[];if(c){let d=r+1>>1,f=a+1>>1,m=this._occ||(this._occ=new Uint8Array(d*f));m.fill(0);for(let u=0;u<n.length;u++){if(!n[u])continue;let v=u%t,p=u/t|0,g=Math.min(r,(v+1)*ye),_=Math.min(a,(p+1)*ye);for(let M=p*ye;M<_;M++)for(let y=v*ye;y<g;y++)o[M*r+y]===rn&&(m[(M>>1)*d+(y>>1)]=1)}for(let u=0;u<m.length;u++){if(m[u]!==1)continue;let v=0,p=0,g=0,_=1/0,M=-1/0,y=1/0,w=-1/0;for(h.push(u),m[u]=2;h.length;){let b=h.pop(),x=b%d,S=b/d|0;for(let E=S*2;E<S*2+2&&E<a;E++)for(let T=x*2;T<x*2+2&&T<r;T++)o[E*r+T]===rn&&(v++,p+=T,g+=E,T<_&&(_=T),T>M&&(M=T),E<y&&(y=E),E>w&&(w=E));for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){let R=x+T,I=S+E;if(R<0||I<0||R>=d||I>=f)continue;let C=I*d+R;m[C]===1&&(m[C]=2,h.push(C))}}l.push({x:this.minX+(p/v+.5)*i,z:this.minZ+(g/v+.5)*i,area:v*i*i,minX:this.minX+_*i,maxX:this.minX+(M+1)*i,minZ:this.minZ+y*i,maxZ:this.minZ+(w+1)*i})}}else{let d=new Uint8Array(t*e);for(let f=0;f<n.length;f++){if(!n[f]||d[f])continue;let m=0,u=0,v=0,p=1/0,g=-1/0,_=1/0,M=-1/0;for(h.push(f),d[f]=1;h.length;){let y=h.pop(),w=y%t,b=y/t|0,x=n[y];m+=x,u+=x*(w*ye+ye/2-.5),v+=x*(b*ye+ye/2-.5),w*ye<p&&(p=w*ye),w*ye+ye-1>g&&(g=w*ye+ye-1),b*ye<_&&(_=b*ye),b*ye+ye-1>M&&(M=b*ye+ye-1);for(let S=-1;S<=1;S++)for(let E=-1;E<=1;E++){let T=w+E,R=b+S;if(T<0||R<0||T>=t||R>=e)continue;let I=R*t+T;n[I]&&!d[I]&&(d[I]=1,h.push(I))}}l.push({x:this.minX+(u/m+.5)*i,z:this.minZ+(v/m+.5)*i,area:m*i*i,minX:this.minX+p*i,maxX:this.minX+(g+1)*i,minZ:this.minZ+_*i,maxZ:this.minZ+(M+1)*i})}}l.sort((d,f)=>f.area-d.area)}return this._patches=l,l}hasCore(){if(this._coreVersion===this.version)return this._core;this._coreVersion=this.version;let{nx:t,nz:e,state:n,bnx:i,blocks:r}=this,a=!1;t:for(let o=0;o<r.length;o++){if(!r[o])continue;let l=o%i,c=o/i|0,h=Math.min(t,(l+1)*ye),d=Math.min(e,(c+1)*ye);for(let f=c*ye;f<d;f++)for(let m=l*ye;m<h;m++){if(n[f*t+m]!==rn)continue;let u=!0;for(let v=-hh;v<=hh&&u;v++){let p=f+v;if(!(p<0||p>=e))for(let g=-hh;g<=hh;g++){let _=m+g;if(_<0||_>=t)continue;let M=n[p*t+_];if(M!==rn&&M!==Yd){u=!1;break}}}if(u){a=!0;break t}}}return this._core=a,a}canFinish(){return this.remaining===0||this.progress>=.995&&!this.hasCore()}finishSlivers(){let{nx:t,nz:e,state:n,bnx:i,blocks:r,cell:a}=this,o=[];for(let l=0;l<r.length;l++){if(!r[l])continue;let c=l%i,h=l/i|0,d=Math.min(t,(c+1)*ye),f=Math.min(e,(h+1)*ye);for(let m=h*ye;m<f;m++){let u=-1;for(let v=c*ye;v<=d;v++)if(v<d&&n[m*t+v]===rn)n[m*t+v]=Zd,u<0&&(u=v);else if(u>=0){let g=this.minX+u*a,_=this.minX+v*a,M=this.minZ+m*a,y=M+a;o.push({l0:{x:g,z:y},r0:{x:_,z:y},l1:{x:g,z:M},r1:{x:_,z:M},a:0,b:_-g,s0:0,s1:a,passId:-1,side:1,def:null,v:0,sliver:!0}),u=-1}}r[l]=0}if(o.length){this.remaining=0,this.version++,this.dirty=!0;let l=this.dirtyRegion;l.x0=0,l.z0=0,l.x1=t-1,l.z1=e-1}return o}};var dh=qd,tf={dt:1/60,step:.5,length:30,minTurn:.6,maxTurn:2.55,reach:40,lamMin:.45,cueLead:.3,react:.2},Dn=tf,gh=0,xh=0,bn=0,ui=0,Eo=0,fs=0,fh=0,Zs=0,Ks=0,Ii=0,jd=-1,Dm=0,vh=0,di=0,Nm=0,Fm=0,ph=1,Qd=!1,Um=0,zm=1,Om=1,Bm=1,To=0,Kr=0,bh=!1,Ao=0,Ro=0;function ef(s,t,e){let n=s.def;gh=s.x,xh=s.z,bn=s.yaw,ui=s.steer,Eo=s.kappa,fs=s._hold,fh=s._holdSign,Zs=t.x,Ks=t.z,Ii=t.yaw,vh=Math.max(s.v,e),di=Math.abs(vh),Nm=s.lockAt(di),Fm=1/(1+di/15*(di/15)),ph=s.L,Qd=s.articulated,Um=s.swingAt(di),zm=n.steerRate,Om=n.steerReturn*(.55+.45*Math.min(1,di/3)),Bm=di/s.relax+1/dh.relaxTau0,To=n.rearAxleToHitch,Kr=t.def.hitchToWork,bh=t.trailed;let i=t.flatSegments();Ao=i[0].a,Ro=i[i.length-1].b,jd=-1}function Zr(s,t,e,n=1){let i=s*Nm*n,r=s>.05?1:s<-.05?-1:0;r!==0&&r===fh?fs=Math.min(1,fs+e/dh.holdTime):r!==0?(fh=r,fs=0):(fs=Math.max(0,fs-e/.15),fs===0&&(fh=0));let a=i-ui,o=ui;if(a!==0){let p=Math.abs(i)>Math.abs(ui)&&i*ui>=0,g;p?g=zm*Fm*(!t&&Math.abs(s)>=.999?dh.rate0+(1-dh.rate0)*fs:1):g=Om*(.3+.7*Math.min(1,Math.abs(a)/.1));let _=g*e;ui=Math.abs(a)<=_?i:ui+(a>0?_:-_)}let l=(o+ui)*.5,c=Qd?Math.tan(l*.5)/(ph*.5):Math.tan(l)/ph;e!==jd&&(jd=e,Dm=1-Math.exp(-e*Bm)),Eo+=(c-Eo)*Dm;let h=-vh*Eo;if(Qd){let p=ph*.5;h+=Um*(p*(ui-o)/e)/(p*Math.cos(ui)+p)}let d=h*e,f=d*.5,m=Math.abs(f)<1e-6?1-f*f/6:Math.sin(f)/f,u=vh*e*m,v=bn+f;if(gh-=Math.sin(v)*u,xh-=Math.cos(v)*u,bn+=d,bh){let p=gh+Math.sin(bn)*To,g=xh+Math.cos(bn)*To,_=p-Zs,M=g-Ks;if(_*_+M*M>1e-18){let y=Ii+on(Math.atan2(-_,-M)-Ii),w=on(y-bn);w>1.25?y=bn+1.25+(y-bn-w):w<-1.25&&(y=bn-1.25+(y-bn-w)),Ii=y,Zs=p+Math.sin(y)*Kr,Ks=g+Math.cos(y)*Kr}}}function Hm(){bh||(Ii=bn,Zs=gh+Math.sin(bn)*(To+Kr),Ks=xh+Math.cos(bn)*(To+Kr))}var Vm=()=>Math.abs(ui)<1e-4&&Math.abs(Eo)<15e-5;function Gm(s=64){return{n:0,cap:s,lx:new Float32Array(s),lz:new Float32Array(s),rx:new Float32Array(s),rz:new Float32Array(s),yaw:new Float32Array(s),s:new Float32Array(s),endYaw:0}}function km(s,t){Hm();let e=s.n++,n=Math.cos(Ii),i=-Math.sin(Ii);s.lx[e]=Zs+Ao*n,s.lz[e]=Ks+Ao*i,s.rx[e]=Zs+Ro*n,s.rz[e]=Ks+Ro*i,s.yaw[e]=Ii,s.s[e]=t}function Jr(s,t,e,n,i){let r=!!(i&&i.analog),a=i&&i.cap||1,o=i&&i.hold!==void 0?i.hold:1/0,l=i&&i.wait||0,c=i&&i.length||Dn.length,h=i&&i.step||Dn.step;ef(t,e,1.5),s.n=0,km(s,0);let d=Math.min(Dn.dt,h*.5/di),f=0,m=h,u=0;for(;f<c&&s.n<s.cap;)Zr(u<l?0:u<l+o?n:0,r,d,a),u+=d,f+=di*d,f>=m&&(km(s,f),m+=h);return s.endYaw=bn,s}var _h=0,yh=0,mh=0;function Jd(s,t,e,n,i,r){ef(s,t,1.5);let o=Dn.dt,l=0;for(;l<i-1e-9;l+=o)Zr(e,!1,Math.min(o,i-l),n);for(let h=0;h<240&&!(h>2&&Vm());h++)Zr(0,!1,o);if(bh)for(let h=0,d=Math.ceil(4*Kr/(di*o));h<d;h++)Zr(0,!1,o);let c=r>0?Ro:Ao;Hm(),_h=Zs+c*Math.cos(Ii),yh=Ks-c*Math.sin(Ii),mh=bn}function nf(s,t,e,n,i,r,a){let o=Math.abs(on(i-s.yaw)),l=0,c=.4;for(let d=0;d<6&&(Jd(s,t,e,n,c,a),!(-r*(mh-s.yaw)>=o));d++)l=c,c*=2;if(-r*(mh-s.yaw)<o)return-1;for(let d=0;d<8;d++){let f=(l+c)*.5;Jd(s,t,e,n,f,a),-r*(mh-s.yaw)>=o?c=f:l=f}let h=(l+c)*.5;return Jd(s,t,e,n,h,a),h}function sf(){return{valid:!1,kind:"edge",qx:0,qz:0,nx:0,nz:0,dist:0,x0:0,z0:0,x1:0,z1:0}}var So={x:0,z:0,nx:0,nz:0};function rf(s,t,e,n){s.valid=!1;let i=n.x,r=n.z,a=-Math.sin(e.yaw),o=-Math.cos(e.yaw),l=Dn.reach,c=null,h=t.edges;for(let d=0;d<h.length;d++){let f=h[d],m=a*f.nx+o*f.nz;if(m<.2)continue;let u=((f.x0-i)*f.nx+(f.z0-r)*f.nz)/m;if(u<-1||u>=l)continue;let v=(i+a*u-f.x0)*f.dx+(r+o*u-f.z0)*f.dz;v<-.5||v>f.len+.5||(l=u,c=f)}if(t.passEdges.n>1){let d=0;for(let f=1;f<l-.5;f+=.5){let m=t.stateAt(i+a*f,r+o*f);if(m===1)d+=.5;else if(m===2&&d>=2){if(Pm(t.passEdges,i+a*(f-.25),r+o*(f-.25),1.2,So)){let u=So.nx,v=So.nz,p=a*u+o*v;if(p<0&&(u=-u,v=-v,p=-p),p>=.2)return s.valid=!0,s.kind="line",s.qx=So.x,s.qz=So.z,s.nx=u,s.nz=v,s.dist=(s.qx-i)*u+(s.qz-r)*v,s.x0=s.qx-v*60,s.z0=s.qz+u*60,s.x1=s.qx+v*60,s.z1=s.qz-u*60,!0}break}else d=0}}return c?(s.valid=!0,s.kind="edge",s.nx=c.nx,s.nz=c.nz,s.dist=(c.x0-i)*c.nx+(c.z0-r)*c.nz,s.qx=i+a*l,s.qz=r+o*l,s.x0=c.x0,s.z0=c.z0,s.x1=c.x1,s.z1=c.z1,!0):!1}function af(){return{valid:!1,dir:0,kind:"edge",turn:0,hold:0,dist:0,early:0,yawT:0,tx:0,tz:0,markX:0,markZ:0,landX:0,landZ:0,edge:sf()}}var Wm=s=>s==="edge"?Pi.boundaryOverlap:Pi.overlap;function Xm(s,t){return t>0?Math.atan2(s.nz,-s.nx):Math.atan2(-s.nz,s.nx)}function of(s,t,e,n,i,r){s.valid=!1,s.dir=i;let a=r||(rf(s.edge,t,e,n)?s.edge:null);if(!a||!a.valid||Math.abs(e.steer)>.05||Math.abs(e.kappa)>.012)return!1;let o=Xm(a,i),l=on(o-e.yaw),c=Math.abs(l);if(l*i>0||c<Dn.minTurn||c>Dn.maxTurn)return!1;let h=nf(e,n,i,1,o,i,-i);if(h<0)return!1;let d=-Math.sin(e.yaw),f=-Math.cos(e.yaw),m=d*a.nx+f*a.nz,v=-((_h-a.qx)*a.nx+(yh-a.qz)*a.nz-Wm(a.kind))/m;if(v>Dn.reach||v<-12)return!1;let p=i>0?Ao:Ro;return s.valid=!0,s.kind=a.kind,s.turn=c,s.hold=h,s.dist=v,s.early=v/di,s.yawT=o,s.tx=-Math.sin(o),s.tz=-Math.cos(o),s.markX=n.x+p*Math.cos(n.yaw)+d*v,s.markZ=n.z-p*Math.sin(n.yaw)+f*v,s.landX=_h+d*v,s.landZ=yh+f*v,r&&r!==s.edge&&Object.assign(s.edge,r),!0}function qm(){return{valid:!1,lam:1,hold:0,err:0,short:0,yawT:0}}function $m(s,t,e,n,i){s.valid=!1;let r=Xm(i,n),a=on(r-t.yaw),o=Math.abs(a);if(a*n>0||o<.35||o>Dn.maxTurn)return!1;let l=Wm(i.kind),c=-n,h=v=>{let p=nf(t,e,n,v,r,n,c);return p<0?NaN:(s.hold=p,(_h-i.qx)*i.nx+(yh-i.qz)*i.nz-l)},d=h(1);if(d!==d)return!1;if(s.err=d,s.yawT=r,s.lam=1,s.short=0,d>=0)return s.valid=!0,!0;let f=Dn.lamMin,m=1,u=h(f);if(u!==u)return!1;if(u<0)return s.lam=f,s.short=-u,s.valid=!0,!0;for(let v=0;v<9;v++){let p=(f+m)*.5;h(p)>=0?f=p:m=p}return s.lam=f,h(f),s.valid=!0,!0}function Ym(s,t,e,n,i=0,r=0,a=1){ef(s,t,1.5);for(let o=0;o<i-1e-9;o+=Dn.dt)Zr(r,!1,Dn.dt,a);for(let o=0;o<240&&!(o>2&&Vm());o++)Zr(0,!1,Dn.dt);return-n*on(bn-e)>=0}function Zm(s,t,e,n,i){return on(i-s.yaw)*e>0?0:nf(s,t,e,n,i,e,-e)}function Km(){return{valid:!1,pole:-1,side:0,early:0,off:0,Ra:0,x:0,z:0,r:0}}function Jm(s,t,e,n){s.valid=!1;let i=t.obstacles,r=e.yaw,a=-Math.sin(r),o=-Math.cos(r),l=Math.cos(r),c=-Math.sin(r),h=n.flatSegments(),d=e.def.rearAxleToHitch,f=n.def.hitchToWork,m=d+f,u=Math.max(Math.abs(e.v),1.5),v=Dn.reach;for(let p=0;p<i.length;p++){let g=i[p],_=g.x-e.x,M=g.z-e.z,y=_*a+M*o,w=_*l+M*c;if(y<-2||y>v)continue;let b=w>0?1:-1,x=Math.abs(b>0?h[h.length-1].b:h[0].a),S=g.keepR-Pi.ringOverlap,E;if(n.trailed){let I=S+x,C=I*I+f*f-d*d;if(C<=0)continue;E=Math.sqrt(C)}else{let I=S*S-m*m;if(I<=0)continue;E=x+Math.sqrt(I)}if(E<e.minRadius(0)*1.02||Math.abs(w)>E+6)continue;let T=e.def.steerRate/(1+u/15*(u/15)),R=u*(.1+.5*Math.abs(e.steerFor(1/E))/T);v=y,s.valid=!0,s.pole=p,s.side=b,s.Ra=E,s.off=Math.abs(w)-E,s.early=(y-R)/u,s.x=g.x,s.z=g.z,s.r=g.keepR}return s.valid}var Gn={soft:{capE:.9,capPsi:Math.sin(8*Math.PI/180),Ld:4.5,trim:.3,inLo:.1,inHi:.3,orbE:1,orbPsi:Math.sin(16*Math.PI/180),orbAhead:14,orbIn:1.2,orbOut:2,landE:2.5,landPsi:Math.sin(22*Math.PI/180),landTrim:.55,rise:.22},gps:{capE:2.5,capPsi:Math.sin(25*Math.PI/180),Ld:3.6,trim:.75,inLo:.35,inHi:.7,orbE:2.2,orbPsi:Math.sin(28*Math.PI/180),orbAhead:22,orbIn:2,orbOut:4,landE:0,landPsi:0,landTrim:.75,rise:.15},zeta:1,lockout:.35,hyst:1.6,orbitHold:.14,landMemory:3,orbitFb:.55,turnIn:!0,tiHold:.12,tiLate:1.5,tiEarly:2.5,tiGrace:.5,tiInsist:.8},Mh=class{constructor(t){this.field=t,this.mode="soft",this.sense=Im(),this._edge=sf(),this._shape=qm(),this.state={engaged:!1,side:"L",kind:"line",error:0,strength:0,dev:0,tracking:!1,ready:!1,turnIn:0,key:0,ring:-1},this.reset()}reset(){this._lock=0,this._orbAbeam=!1,this._inSign=0,this._inT=99,this._orbJoined=!1,this._orbHold=0,this._orbPole=-1,this._orbLatch=!1,this._cmd=0,this._side="",this._kind="",this._ti=0,this._cap=1,this._tiDir=0,this._tiLam=1,this._tiYaw=0,this._tiT=0,this._tiHeld=0,this._tiSign=0,this._tiTried=!1,this._tiAgo=9,this._tiLast=0,this.state.turnIn=0;let t=this.state;t.engaged=!1,t.strength=0,t.error=0,t.dev=0,t.tracking=!1}_turnIn(t,e,n,i,r){let a=Gn,o=t>.5?1:t<-.5?-1:0;if(this._cap=1,this._tiAgo+=r,(o===0||o!==this._tiSign)&&(this._ti>0&&(this._tiAgo=0,this._tiLast=this._tiDir),this._tiSign=o,this._tiHeld=0,this._ti=0,this._tiTried=o!==0&&o===this._tiLast&&this._tiAgo<a.tiInsist,o===0))return t;if(this._tiHeld+=r,!i||!n.working)return this._ti=0,t;if(this._ti===0){if(this._tiTried||this._tiHeld<a.tiHold)return t;this._tiTried=!0;for(let c=0;c<2;c++){let h=(c?this.sense.R:this.sense.L).line,d=Math.abs(h.dev);if(h.valid&&d>.35&&d<2.8&&Math.abs(h.sinPsi)<.5)return t}let l=this._shape;if(!rf(this._edge,this.field,e,n)||!$m(l,e,n,o,this._edge)||l.err>a.tiLate||l.short>a.tiEarly)return t;this._ti=1,this._tiDir=o,this._tiLam=l.lam,this._tiYaw=l.yawT,this._tiT=l.hold+1,this._kind!=="orbit"&&(this.state.strength=0)}if(this._ti===1){if(this._tiT-=r,this._tiT<0)return this._ti=0,t;if(!Ym(e,n,this._tiYaw,this._tiDir))return this._cap=this._tiLam,t;this._ti=2,this._tiT=a.tiGrace}return this._tiT-=r,this._tiT<0?(this._ti=0,t):0}step(t,e,n,i){let r=this.state,a=this.mode,o=a==="gps"?Gn.gps:Gn.soft,l=this._kind==="orbit"&&r.strength>.3,c=Lm(this.field,e,n,Math.max(o.capE*Gn.hyst,o.landE+.3),this.sense,l?this._orbPole:-1,l?this._side==="R"?1:0:-1),h=re(+t.steer||0,-1,1),d=a!=="off"&&e.v>.5&&!t.pilot,f=Gn.turnIn?this._turnIn(h,e,n,d&&!l,i):h,m=Math.abs(f),u=null,v="",p=!1,g=!1,_=-1;for(let C=0;C<2;C++){let F=C?"R":"L",P=c[F].orbit;if(!P.valid)continue;let k=this._kind==="orbit"&&this._orbPole===P.pole&&r.strength>.3,A=Math.sqrt(Math.max(0,P.r*P.r-P.ahead*P.ahead))-P.Ra,D=P.ahead>0&&P.r>P.Ra,O=A>-o.orbIn&&A<o.orbOut,W=Math.abs(e.steer)/e.soilFactor()<1.5*Math.abs(e.steerFor(P.kff))+.03,U=k?Math.abs(P.eR)<3.5&&Math.abs(P.sinPsi)<.5||D&&P.ahead<o.orbAhead*1.3&&A>-2.5&&A<4.5:(Math.abs(P.dev)<o.orbE||Math.abs(P.eR)<o.orbE)&&Math.abs(P.sinPsi)<o.orbPsi||D&&W&&O&&P.ahead<o.orbAhead;U&&d&&!k&&(_=P.pole);let V=f*P.c;V>.12&&(g=!0);let H=V>.12&&(k||this._orbHold>=Gn.orbitHold)||a==="gps"&&k&&this._orbLatch&&V>-.1;U&&H&&(!u||Math.abs(P.eR)<Math.abs(u.eR))&&(u=P,v=F,p=!0)}this._orbHold=g?this._orbHold+i:0;let M=null,y="",w=!1;m>.3?(this._inSign=f>0?1:-1,this._inT=0):this._ti===2?(this._inSign=this._tiDir,this._inT=0):this._inT+=i;for(let C=0;C<2;C++){let F=C?"R":"L",P=c[F].line;P.valid&&(!M||Math.abs(P.dev)<Math.abs(M.dev)*(this._side===y?.6:1))&&(M=P,y=F)}if(!u&&M){let C=this._kind!=="orbit"&&this._side===y&&r.strength>.3,F=C?Gn.hyst:1;Math.abs(M.eR)<o.capE*F&&Math.abs(M.sinPsi)<o.capPsi*F&&Math.abs(M.dev)<o.capE*F?(u=M,v=y):M.eR*M.sinPsi<0&&Math.abs(M.eR)<o.landE&&Math.abs(M.sinPsi)<o.landPsi&&Math.abs(M.sinPsi)>Math.abs(M.eR)/16&&(C||this._inT<Gn.landMemory&&this._inSign*M.eR<0)&&(u=M,v=y,w=!0)}m>o.inHi&&!p?this._lock=Gn.lockout:this._lock>0&&(this._lock-=i);let b=0;d&&u&&(p?b=1:(this._lock<=0||w)&&(b=1-Kn(o.inLo,o.inHi,m)));let x=u?p?"orbit":u.kind:this._kind,S=u?v:this._side;u&&r.strength>0&&(x!==this._kind||S!==this._side)&&x==="orbit"!=(this._kind==="orbit")&&(r.strength=0);let E=r.strength;r.strength+=(b-E)*$s(i,b>E?p||w?.1:o.rise:this._kind==="orbit"?.12:.05),r.strength<.001&&b===0&&(r.strength=0);let T=f;if(u){let C=o.Ld,F=(p?.3:.6)*C,P=re(u.eR,-F,F)/(C*C)+2*Gn.zeta*u.sinPsi/C,k=u.kff-(p?re(P,-Gn.orbitFb*Math.abs(u.kff),Gn.orbitFb*Math.abs(u.kff)):P);if(p){(this._kind!=="orbit"||this._orbPole!==u.pole)&&(this._orbJoined=!1,this._orbAbeam=!1);let W=Math.abs(e.v),U=e.def.steerRate/(1+W/15*(W/15)),V=W*(.1+.5*Math.abs(e.steerFor(u.kff))/U),H=Math.abs(u.sinT)*14>u.dT,B=H?u.ahead:u.dT;u.ahead>0&&u.r>u.Ra+.02&&B>.5*V||(this._orbJoined=!0),this._orbJoined||(k=u.kff*(1-Kn(.5*V,1.5*V,B))-(H?0:re(2*Gn.zeta*u.sinT/C,-.07,.07)))}let A=e.lockAt(e.v),D=e.steerFor(k)/A,O=w?o.landTrim:o.trim;this._cmd=p?re(D,-1,1):re(D,-O,O),this._side=v,this._kind=p?"orbit":u.kind,p&&(this._orbPole=u.pole,this._orbLatch=!0)}else r.strength===0&&(this._kind="",this._side="",this._orbLatch=!1);!p&&this._kind==="orbit"&&a!=="gps"&&(this._orbLatch=!1),r.strength>0?(this._kind==="orbit"?T=f+(this._cmd-f)*r.strength:T=re(f+this._cmd*r.strength,-1,1),t.steer=T,t.analog=!0):this._ti===2&&(t.steer=T),this._ti===1&&!p&&(t.cap=this._cap),p&&(this._ti=0),r.turnIn=this._ti,r.key=h>.5?1:h<-.5?-1:0,r.ring=_;let R=C=>C.valid&&Math.abs(C.dev)<2,I=p?u:M||(R(c.L.orbit)?c.L.orbit:R(c.R.orbit)?c.R.orbit:null);return r.engaged=r.strength>.5,r.ready=a!=="off"&&!!u,r.tracking=!!I&&Math.abs(I.dev)<1.5,I?(r.side=p?v:M?y:I===c.L.orbit?"L":"R",r.kind=I.kind,r.error=I.eTip,r.dev=I.dev):(r.error=0,r.dev=0),T}};var jr={lineLen:20,lineTol:.45,streakAt:.8,orbitTouch:1.2,orbitKeep:4,ringBand:.75,cornerR:3,cornerRun:12,cornerLeave:14},lf=[.25,.5,.75,.9];var jm=s=>s>=.92?"PERFECT":s>=.78?"GREAT":s>=.55?"GOOD":"OK",wh=class{constructor(t){this.field=t,this.stats={area:0,overlapArea:0,efficiency:1,lineAccuracy:1,streak:0,bestStreak:0,multiplier:1,points:0,corners:0,orbits:0,time:0,distance:0,lines:0,bumps:0};let e=t,n=e.cell,i=jr.cornerR,r=e.edges,a=r.length;this.corners=e.def.polygon.map(([o,l],c)=>{let h=r[c],d=r[(c+a-1)%a],f=[],m=Math.max(0,Math.floor((o-2*i-e.minX)/n)),u=Math.min(e.nx-1,Math.ceil((o+2*i-e.minX)/n)),v=Math.max(0,Math.floor((l-2*i-e.minZ)/n)),p=Math.min(e.nz-1,Math.ceil((l+2*i-e.minZ)/n));for(let g=v;g<=p;g++)for(let _=m;_<=u;_++){let M=e.minX+(_+.5)*n,y=e.minZ+(g+.5)*n,w=-((M-h.x0)*h.nx+(y-h.z0)*h.nz),b=-((M-d.x0)*d.nx+(y-d.z0)*d.nz);w>0&&w<i&&b>0&&b<i&&e.state[g*e.nx+_]===rn&&f.push(g*e.nx+_)}return{x:o,z:l,cells:f,eA:h,eB:d,done:f.length===0,sum:[0,0],len:[0,0],at:[-9,-9],best:[1/0,1/0],filled:!1}}),this.orb=e.obstacles.map(o=>{let l=[],c=o.keepR+jr.ringBand,h=Math.max(0,Math.floor((o.x-c-e.minX)/n)),d=Math.min(e.nx-1,Math.ceil((o.x+c-e.minX)/n)),f=Math.max(0,Math.floor((o.z-c-e.minZ)/n)),m=Math.min(e.nz-1,Math.ceil((o.z+c-e.minZ)/n));for(let u=f;u<=m;u++)for(let v=h;v<=d;v++)Math.hypot(e.minX+(v+.5)*n-o.x,e.minZ+(u+.5)*n-o.z)<c&&e.state[u*e.nx+v]===rn&&l.push(u*e.nx+v);return{ang:0,last:0,on:!1,gap:0,started:!1,n:0,k:0,dev:new Float32Array(1024),cells:l}}),this.reset()}reset(){let t=this.stats;t.area=0,t.overlapArea=0,t.efficiency=1,t.lineAccuracy=1,t.streak=0,t.bestStreak=0,t.multiplier=1,t.points=0,t.corners=0,t.orbits=0,t.time=0,t.distance=0,t.lines=0,t.bumps=0,this._workD=0,this._lineD=0,this._lineGap=0,this._lineAbs=0,this._lineSigned=0,this._qSum=0,this._qLen=0,this._mile=0,this._cornerT=0;for(let e of this.corners)e.done=e.cells.length===0,e.filled=!1,e.sum[0]=e.sum[1]=e.len[0]=e.len[1]=0,e.at[0]=e.at[1]=-9,e.best[0]=e.best[1]=1/0;for(let e of this.orb)e.ang=0,e.on=!1,e.gap=0,e.n=0,e.k=0,e.started=!1}_endLine(t,e,n,i){let r=jr,a=this.stats;if(this._lineD>=(i?r.lineLen*.5:r.lineLen)){let o=this._lineAbs/this._lineD,l=re(1-o/r.lineTol,0,1);this._qSum+=l*this._lineD,this._qLen+=this._lineD,a.lineAccuracy=this._qSum/this._qLen,a.lines++,l>=r.streakAt?(a.streak++,a.streak>a.bestStreak&&(a.bestStreak=a.streak)):a.streak=0,a.multiplier=1+Math.min(a.streak,10)*.1,a.points+=Math.round(40*l*a.multiplier),t.push({type:"line",x:e,z:n,quality:l,error:this._lineSigned/this._lineD,streak:a.streak}),this._lineD=0,this._lineAbs=0,this._lineSigned=0}else i&&(this._lineD=0,this._lineAbs=0,this._lineSigned=0)}step(t,e,n){let i=this.stats,r=this.field,a=t.vehicle,o=t.implement,l=jr;i.time+=e;let c=Math.abs(a.v)*e;i.distance+=c,(t.fresh||t.overlap)&&(i.area+=t.fresh,i.overlapArea+=t.overlap,i.efficiency=i.area/(i.area+i.overlapArea||1),i.points+=t.fresh*i.multiplier);let h=o.working,d=t.assist.sense,f=null;if(h){let _=d.L.line,M=d.R.line;_.valid&&Math.abs(_.dev)<1&&(f=_),M.valid&&Math.abs(M.dev)<1&&(!f||Math.abs(M.dev)<Math.abs(f.dev))&&(f=M)}f?(this._lineD+=c,this._lineAbs+=Math.abs(f.dev)*c,this._lineSigned+=f.dev*c,this._lineGap=0,this._lineD>=l.lineLen&&this._endLine(n,o.x,o.z,!1)):this._lineD>0&&(this._lineGap+=e,(this._lineGap>.6||!h)&&this._endLine(n,o.x,o.z,!0));let m=r.obstacles;for(let _=0;_<m.length;_++){let M=m[_],y=this.orb[_],w=a.x-M.x,b=a.z-M.z;if(!y.on&&w*w+b*b>1600)continue;let x=d.L.orbit.valid&&d.L.orbit.pole===_?d.L.orbit:d.R.orbit.valid&&d.R.orbit.pole===_?d.R.orbit:null,S=x?Math.abs(x.dev):1/0,E=y.on||(M.x-o.x)*-Math.sin(o.yaw)+(M.z-o.z)*-Math.cos(o.yaw)<a.def.rearAxleToHitch+o.def.hitchToWork+1,T=h&&E&&(y.on?S<l.orbitKeep:S<l.orbitTouch),R=Math.atan2(b,w);T?(y.on?y.ang+=on(R-y.last):(y.on=!0,y.ang=0,y.n=0,y.k=0,y.started=!1),y.gap=0,(y.k++&3)===0&&y.n<y.dev.length&&(y.dev[y.n++]=S),!y.started&&Math.abs(y.ang)>.5&&(y.started=!0,n.push({type:"orbit-start",x:M.x,z:M.z,pole:_})),Math.abs(y.ang)>=2*Math.PI+1.2&&this._endOrbit(_,n)):y.on&&(y.gap+=e,y.ang+=on(R-y.last),y.gap>.5&&this._endOrbit(_,n)),y.last=R}this._cornerT-=e;let u=this._cornerT<=0;u&&(this._cornerT=.25);let v=o.flatSegments(),p=Math.cos(o.yaw),g=-Math.sin(o.yaw);for(let _=0;_<this.corners.length;_++){let M=this.corners[_];if(M.done)continue;let y=o.x-M.x,w=o.z-M.z,b=y*y+w*w;if(b>1600){M.filled&&u&&this._cornerDone(M,1,n);continue}if(h&&c>0)for(let x=0;x<2;x++){let S=x?v[v.length-1].b:v[0].a,E=o.x+S*p,T=o.z+S*g;for(let R=0;R<2;R++){let I=R?M.eB:M.eA,C=R?I.len-((E-I.x0)*I.dx+(T-I.z0)*I.dz):(E-I.x0)*I.dx+(T-I.z0)*I.dz;if(C<-1.5||C>l.cornerRun)continue;let F=Math.abs((E-I.x0)*I.nx+(T-I.z0)*I.nz-.1);F<1.5&&(i.time-M.at[R]>1&&this._cornerVisit(M,R),M.sum[R]+=F*c,M.len[R]+=c,M.at[R]=i.time)}}if(u){if(!M.filled){let x=0;for(let S=0;S<M.cells.length;S++)r.state[M.cells[S]]===rn&&x++;x<=M.cells.length*.03&&(M.filled=!0)}M.filled&&(!h||b>l.cornerLeave*l.cornerLeave)&&this._cornerDone(M,1,n)}}for(;this._mile<lf.length&&r.progress>=lf[this._mile];)n.push({type:"milestone",x:a.x,z:a.z,pct:Math.round(lf[this._mile]*100)}),this._mile++}_cornerDone(t,e,n){let i=this.stats;t.done=!0,this._cornerVisit(t,0),this._cornerVisit(t,1);let r=Math.min(t.best[0],t.best[1])===1/0?null:Math.min(t.best[0],t.best[1]),a=r===null?.25:re(1-(r-.05)/.45,0,1),o=e*(.3+.7*a);i.corners++,i.points+=Math.round(100*o*i.multiplier),n.push({type:"corner",x:t.x,z:t.z,quality:o,label:jm(o),fill:e,flush:r})}_cornerVisit(t,e){if(t.len[e]>=4){let n=t.sum[e]/t.len[e];n<t.best[e]&&(t.best[e]=n)}t.sum[e]=0,t.len[e]=0}finalCorners(t){let e=this.field;for(let n of this.corners){if(n.done)continue;let i=0;for(let a=0;a<n.cells.length;a++)e.state[n.cells[a]]===rn&&i++;let r=1-i/n.cells.length;if(r<.4){n.done=!0;continue}this._cornerDone(n,n.filled?1:r,t)}}_endOrbit(t,e){let n=this.orb[t],i=this.field.obstacles[t],r=this.stats,a=this.field,o=Math.abs(n.ang)/(2*Math.PI);if(o>=.4&&n.n>4){let l=n.dev.subarray(0,n.n).slice().sort(),c=0,h=0,d=Math.max(1,Math.floor(n.n*.8));for(let y=0;y<n.n;y++)c+=l[y]*l[y],y<d&&(h+=l[y]*l[y]);let f=Math.sqrt(c/n.n),m=Math.sqrt(h/d),u=o>=.97,v=re(1-(m-.03)/.5,0,1),p=re(1-f/1.2,0,1),g=1;if(n.cells.length){let y=0;for(let w=0;w<n.cells.length;w++)a.state[n.cells[w]]===rn&&y++;g=1-y/n.cells.length}let _=re((g-.85)/.145,0,1),M=u?.45*v+.35*_+.2*p:.7*v+.3*p;u&&r.orbits++,r.points+=Math.round(300*M*Math.min(1,o)*r.multiplier),e.push({type:"orbit",x:i.x,z:i.z,pole:t,quality:M,label:u?jm(M):"ARC",turns:Math.min(1,o),rms:f,ring:g})}n.on=!1,n.ang=0,n.gap=0,n.started=!1,n.n=0}};var ps=25,Sh=class{constructor(t){this.field=t,this._cool=0,this.contact=!1}reset(){this._cool=0,this.contact=!1}step(t,e,n,i){let r=this.field.obstacles,a=t.def;this._cool>0&&(this._cool-=n);let o=!1,l=0,c=0,h=0,d=t.yaw,f=-Math.sin(d),m=-Math.cos(d),u=a.width*.5,v=a.wheelbase+a.frontOverhang-u,p=Math.min(0,u-a.rearAxleToHitch);for(let y=0;y<r.length;y++){let w=r[y],b=w.x-t.x,x=w.z-t.z;if(b*b+x*x>1600)continue;{let B=re(b*f+x*m,p,v),Z=t.x+f*B,it=t.z+m*B,j=Z-w.x,rt=it-w.z,mt=Math.hypot(j,rt),Mt=w.towerR+u-mt;if(Mt>0&&mt>1e-6){let st=j/mt,ot=rt/mt;t.x+=st*Mt,t.z+=ot*Mt;let Et=-(f*st+m*ot)*t.v,yt=B*(m*st-f*ot);Math.abs(yt)>.5&&(t.yaw+=re(.3*Mt/yt,-.02,.02)),Et>0&&(t.v*=Math.max(0,1-4*n*Math.min(1,Et/Math.max(.5,Math.abs(t.v))))),o=!0,l=Math.max(l,Et),c=Z,h=it}}let S=e.flatSegments(),E=S[0].a,T=S[S.length-1].b,R=e.def.transportWidth*.5;E>-R&&(E=-R),T<R&&(T=R);let I=e.trailed?e.yaw:t.yaw,C=Math.cos(I),F=-Math.sin(I),P,k;if(e.trailed)P=e.x,k=e.z;else{let B=a.rearAxleToHitch+e.def.hitchToWork;P=t.x-f*B,k=t.z-m*B}let A=re((w.x-P)*C+(w.z-k)*F,E,T),D=P+C*A,O=k+F*A,W=D-w.x,U=O-w.z,V=Math.hypot(W,U),H=w.towerR+.3-V;if(H>0&&V>1e-6){let B=W/V,Z=U/V,it=D-t.x,j=O-t.z,rt=t.yawRate,mt=f*t.v+rt*j,Mt=m*t.v-rt*it,st=-(mt*B+Mt*Z),ot=j*B-it*Z,Et=0;Math.abs(ot)>1.5&&(Et=re(.6*H/ot,-.012,.012),t.yaw+=Et);let yt=H-Et*ot;t.x+=B*yt,t.z+=Z*yt,e.trailed&&(e.x+=B*H,e.z+=Z*H),st>0&&(t.v*=Math.max(0,1-3*n)),o=!0,l=Math.max(l,st),c=D,h=O}}o&&!this.contact&&this._cool<=0&&l>.3&&(i.push({type:"bump",x:c,z:h,speed:l}),this._cool=.5),this.contact=o;let g=this.field.bounds,_=0,M=0;if(t.x<g.minX-ps?_=g.minX-ps-t.x:t.x>g.maxX+ps&&(_=g.maxX+ps-t.x),t.z<g.minZ-ps?M=g.minZ-ps-t.z:t.z>g.maxZ+ps&&(M=g.maxZ+ps-t.z),_!==0||M!==0){let y=1-Math.exp(-5*n),w=Math.hypot(_,M);t.x+=_*y,t.z+=M*y;let b=-(f*_+m*M)/w*Math.sign(t.v||1);b>0&&(t.v*=Math.max(0,1-Math.min(1,w/4)*5*n*b))}}};var Qm=["off","soft","gps"],XM=1.1,cf=class{constructor(){this.reset()}reset(){this.cap=1024,this.n=0,this.steps=0,this.dt=Xd,this.at=new Uint32Array(this.cap),this.thr=new Float32Array(this.cap),this.steer=new Float32Array(this.cap),this.brake=new Float32Array(this.cap),this.flags=new Uint8Array(this.cap),this.teleports=[]}push(t,e,n,i){let r=this.n-1;if(r<0||this.thr[r]!==t||this.steer[r]!==e||this.brake[r]!==n||this.flags[r]!==i){if(this.n>=this.cap){let o=this.cap*2;for(let l of["at","thr","steer","brake","flags"]){let c=new this[l].constructor(o);c.set(this[l]),this[l]=c}this.cap=o}let a=this.n++;this.at[a]=this.steps,this.thr[a]=t,this.steer[a]=e,this.brake[a]=n,this.flags[a]=i}this.steps++}get duration(){return this.steps*this.dt}get bytes(){return this.n*17+this.teleports.length*32}},Co=class{constructor({fieldDef:t,tractorDef:e,implementDef:n,record:i=!0}){this.fieldDef=t,this.tractorDef=e,this.implementDef=n,this.vehicle=new wo(e),this.implement=new Ys(n),this.field=new uh(t),this.assist=new Mh(this.field),this.score=new wh(this.field),this.collider=new Sh(this.field),this.events=[],this.strokes=[],this.recorder=i?new cf:null,this.loadScale=re(n.minPower/e.power*XM,0,3),this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,cap:1},this._ctx={vehicle:this.vehicle,implement:this.implement,assist:this.assist,field:this.field,fresh:0,overlap:0},this._pendFold=!1,this._pendLower=!1;let r=this,a=this.implement,o=this.vehicle,l=Ys.prototype,c=wo.prototype;a.toggleFold=()=>{r._pendFold=!r._pendFold},a.toggleLower=()=>{r._pendLower=!r._pendLower},a.setFold=h=>{!!h!=!!(a.targetUnfold^(r._pendFold?1:0))&&(r._pendFold=!r._pendFold)},a.setLower=h=>{!!h!=!!(a.targetLower^(r._pendLower?1:0))&&(r._pendLower=!r._pendLower)},o.reset=h=>{c.reset.call(o,h),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"vehicle",x:h.x,z:h.z,yaw:h.yaw||0})},a.reset=h=>{l.reset.call(a,h||o),r.assist.reset(),r.recorder&&!r._quiet&&r.recorder.teleports.push({step:r.recorder.steps,kind:"implement"})},this.reset()}reset(){this._quiet=!0,this.field.reset(),this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle),this._quiet=!1,this.assist.reset(),this.score.reset(),this.collider.reset(),this.events.length=0,this.strokes.length=0,this.time=0,this.stepCount=0,this.finished=!1,this._finCheck=0,this._freshT=0,this._pendFold=!1,this._pendLower=!1,this.recorder&&this.recorder.reset()}toggleFold(){this.implement.toggleFold()}toggleLower(){this.implement.toggleLower()}respawn(){this.vehicle.reset(this.fieldDef.start),this.implement.reset(this.vehicle)}step(t,e=Xd){let n=this._c,i=this.implement,r=this.vehicle,a=this.events;n.throttle=Math.fround(re(+t.throttle||0,-1,1)),n.steer=Math.fround(re(+t.steer||0,-1,1)),n.brake=Math.fround(re(+t.brake||0,0,1)),n.boost=!!t.boost,n.analog=!!t.analog,n.pilot=!!t.pilot,n.cap=1;let o=this._pendFold!==!!t.fold,l=this._pendLower!==!!t.lower;this._pendFold=!1,this._pendLower=!1,this.recorder&&(this.recorder.steps===0&&(this.recorder.dt=e),this.recorder.push(n.throttle,n.steer,n.brake,(n.boost?1:0)|(o?2:0)|(l?4:0)|(n.analog?8:0)|Math.max(0,Qm.indexOf(this.assist.mode))<<4|(n.pilot?64:0))),o&&Ys.prototype.toggleFold.call(i),l&&Ys.prototype.toggleLower.call(i),r.soil=Math.min(1,i.load*this.loadScale)*Math.min(1,i.def.width/12),this.assist.step(n,r,i,e),r.step(n,i.load*this.loadScale,e),this.collider.step(r,i,e,a),i.step(r,n,e,a);let c=0,h=0,d=i.strokes();if(d.length){let m=i._cutSegs,u=m[0].a,v=m[m.length-1].b,p=this.field.passEdges;for(let g=0;g<d.length;g++){let _=d[g],M=this.field.paint(_);c+=M.fresh,h+=M.overlap,_.a===u&&(_.s0===0&&p.add(_.passId,0,_.l0.x,_.l0.z,0,!0),p.add(_.passId,0,_.l1.x,_.l1.z,_.s1,!1)),_.b===v&&(_.s0===0&&p.add(_.passId,1,_.r0.x,_.r0.z,0,!0),p.add(_.passId,1,_.r1.x,_.r1.z,_.s1,!1)),this.strokes.push(_)}}let f=this._ctx;if(f.fresh=c,f.overlap=h,!this.finished){this.score.step(f,e,a);for(let m=a.length-1;m>=0&&a[m].type==="bump"&&!a[m]._n;m--)a[m]._n=1,this.score.stats.bumps++;if(c>0?this._freshT=0:this._freshT+=e,this.field.progress>=.995&&(this._freshT>.4||this.field.remaining===0)&&--this._finCheck<=0&&(this._finCheck=24,this.field.canFinish())){let m=this.field.remainingArea;this.score.finalCorners(a);let u=this.field.finishSlivers();for(let v=0;v<u.length;v++)u[v].def=this.implementDef,this.strokes.push(u[v]);this.score.stats.area+=m,this.finished=!0,a.push({type:"complete",x:r.x,z:r.z,stats:{...this.score.stats},slivers:m})}}this.time+=e,this.stepCount++}makeReplay(){return new hf(this)}},hf=class{constructor(t){let e=t.recorder;this.rec=e,this.sim=new Co({fieldDef:t.fieldDef,tractorDef:t.tractorDef,implementDef:t.implementDef,record:!1}),this.total=e.steps,this.dt=e.dt,this.duration=e.steps*e.dt,this._i=0,this._k=0,this._t=0,this._acc=0,this._c={throttle:0,steer:0,brake:0,boost:!1,analog:!1,pilot:!1,fold:!1,lower:!1}}get vehicle(){return this.sim.vehicle}get implement(){return this.sim.implement}get field(){return this.sim.field}get assist(){return this.sim.assist}get score(){return this.sim.score}get events(){return this.sim.events}get strokes(){return this.sim.strokes}get time(){return this.sim.time}get finished(){return this.sim.finished}get done(){return this._i>=this.total}get progress(){return this.total?this._i/this.total:1}step(t){this._acc+=t;let e=this.rec,n=this.sim,i=this._c;for(;this._acc>=this.dt-1e-12&&this._i<this.total;){for(this._acc-=this.dt;this._t<e.teleports.length&&e.teleports[this._t].step===this._i;){let l=e.teleports[this._t++];l.kind==="vehicle"?n.vehicle.reset(l):n.implement.reset(n.vehicle)}for(;this._k+1<e.n&&e.at[this._k+1]<=this._i;)this._k++;let r=this._k,a=e.flags[r],o=e.at[r]===this._i;i.throttle=e.thr[r],i.steer=e.steer[r],i.brake=e.brake[r],i.boost=!!(a&1),i.fold=!!(a&2),i.lower=!!(a&4),i.analog=!!(a&8),i.pilot=!!(a&64),n.assist.mode=Qm[a>>4&3],n.step(i,this.dt),this._i++}this._i>=this.total&&(this._acc=0)}};var ln=s=>(s%=qi,s<0?s+qi:s);function qM(s,t,e){let n=Math.sin(t),i=Math.sin(e),r=Math.cos(t),a=Math.cos(e),o=Math.cos(t-e),l=[],c=2+s*s-2*o+2*s*(n-i);if(c>=0){let d=Math.atan2(a-r,s+n-i);l.push(["L",ln(-t+d),"S",Math.sqrt(c),"L",ln(e-d)])}if(c=2+s*s-2*o+2*s*(i-n),c>=0){let d=Math.atan2(r-a,s-n+i);l.push(["R",ln(t-d),"S",Math.sqrt(c),"R",ln(-e+d)])}if(c=-2+s*s+2*o+2*s*(n+i),c>=0){let d=Math.sqrt(c),f=Math.atan2(-r-a,s+n+i)-Math.atan2(-2,d);l.push(["L",ln(-t+f),"S",d,"R",ln(-ln(e)+f)])}if(c=s*s-2+2*o-2*s*(n+i),c>=0){let d=Math.sqrt(c),f=Math.atan2(r+a,s-n-i)-Math.atan2(2,d);l.push(["R",ln(t-f),"S",d,"L",ln(e-f)])}let h=(6-s*s+2*o+2*s*(n-i))/8;if(Math.abs(h)<=1){let d=ln(qi-Math.acos(h)),f=ln(t-Math.atan2(r-a,s-n+i)+d/2);l.push(["R",f,"L",d,"R",ln(t-e-f+d)])}if(h=(6-s*s+2*o+2*s*(i-n))/8,Math.abs(h)<=1){let d=ln(qi-Math.acos(h)),f=ln(-t-Math.atan2(r-a,s+n-i)+d/2);l.push(["L",f,"R",d,"L",ln(ln(e)-t-f+d)])}return l}var Eh=class s{constructor(t,e,n){this.x=t,this.z=e,this.yaw=n,this.prims=[]}line(t,e=!1){return t<=1e-6?this:(this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:t,dir:0,r:1/0,work:e}),this.x-=Math.sin(this.yaw)*t,this.z-=Math.cos(this.yaw)*t,this)}arc(t,e,n,i=!1){if(n<=1e-6)return this;let r=Math.cos(this.yaw),a=-Math.sin(this.yaw),o=this.x+t*e*r,l=this.z+t*e*a;return this.prims.push({x0:this.x,z0:this.z,yaw0:this.yaw,len:e*n,dir:t,r:e,cx:o,cz:l,phi0:Math.atan2(this.z-l,this.x-o),work:i}),this.yaw-=t*n,this.x=o-t*e*Math.cos(this.yaw),this.z=l+t*e*Math.sin(this.yaw),this}dubinsTo(t,e,n,i,r){let a=this.x,o=-this.z,l=this.yaw+Math.PI/2,c=t,h=-e,d=n+Math.PI/2,f=c-a,m=h-o,u=Math.hypot(f,m),v=Math.atan2(m,f),p=qM(u/i,ln(l-v),ln(d-v)),g=null,_=1/0;for(let M of p){let y=new s(this.x,this.z,this.yaw),w=0;for(let x=0;x<6;x+=2){let S=M[x],E=M[x+1];w+=E*i,S==="S"?y.line(E*i):y.arc(S==="R"?1:-1,i,E)}if(Math.hypot(y.x-t,y.z-e)>.05||Math.abs(on(y.yaw-n))>.01)continue;let b=w+(r?r(y.prims):0);b<_&&(_=b,g=y)}if(!g)return!1;for(let M of g.prims)this.prims.push(M);return this.x=g.x,this.z=g.z,this.yaw=g.yaw,this.cost=_,!0}};function $M(s,t,e){if(s.dir===0)e.x=s.x0-Math.sin(s.yaw0)*t,e.z=s.z0-Math.cos(s.yaw0)*t;else{let n=s.phi0+s.dir*t/s.r;e.x=s.cx+s.r*Math.cos(n),e.z=s.cz+s.r*Math.sin(n)}return e}function Po(s,t={}){return new uf(s,t)}var uf=class{constructor(t,e={}){this.sim=t,this.opts=e,this.done=!1,this.phase="prep",this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0,pilot:!0,fold:!1,lower:!1},this.route=[],this.idx=0,this.s=0,this.cleanups=0,this.skip=[],this.tried=[],this._target=null,this._stuck=0,this._wait=0;let n=t.vehicle,i=t.implement,r=n.def,a=i.def;this.half=a.width/2,this.h=r.rearAxleToHitch,this.d=a.hitchToWork,this.D=this.h+this.d,this.vWork=r.workSpeed,this.Rslow=n.minRadius(4.5)*(r.maxSteer/r.steerRate>.4?1.5:1.22),this.Rfillet=Math.max(n.minRadius(this.vWork)*(r.maxSteer/r.steerRate>.4?1.55:1.3),6),this.Ld=r.articulated?5.2:r.drive==="tracks"?4.6:4,this.lowerLead=this.vWork*a.lowerTime*1.25+2.5,this.preview=.15+.3*r.maxSteer/r.steerRate,this.slowSteer=r.maxSteer/r.steerRate>.4,this._tmp={x:0,z:0}}orbitRadius(t){let e;if(this.sim.implement.trailed){let n=t+this.half;e=Math.sqrt(Math.max(0,n*n+this.d*this.d-this.h*this.h))}else{let n=t*t-this.D*this.D;e=n>.04?this.half+Math.sqrt(n):NaN}return e}speedFor(t){let e=this.sim.vehicle;for(let n of[this.vWork,7.5,6,4.8])if(e.minRadius(n)*(this.slowSteer?1.5:1.18)<=t)return n;return 3.6}clearance(){return Math.hypot(this.half,this.D)+.8}avoidCost(t){let e=this.sim.field.obstacles,n=this.clearance(),i=this._tmp,r=0;for(let a of t)for(let o=0;o<=a.len;o+=1.5){$M(a,o,i);for(let l of e)Math.hypot(i.x-l.x,i.z-l.z)-l.towerR-n<0&&(r+=60)}return r}spanAt(t,e,n,i){let r=this.sim.fieldDef.polygon,a=1/0,o=-1/0;for(let l of[e,(e+n)/2,n])for(let c=0;c<r.length;c++){let h=r[c],d=r[(c+1)%r.length],f=i?h[0]:h[1],m=i?d[0]:d[1],u=i?h[1]:h[0],v=i?d[1]:d[0];if(f<=l&&m>=l||m<=l&&f>=l)if(Math.abs(m-f)<1e-9)a=Math.min(a,u,v),o=Math.max(o,u,v);else{let p=u+(l-f)/(m-f)*(v-u);a=Math.min(a,p),o=Math.max(o,p)}}return[a,o]}planLanes(){let t=this.sim,e=t.field,n=e.bounds,i=t.vehicle,r=this.half*2,a=.15,o=r-.12,l=n.maxX-n.minX+2*a-r,c=l<=0?1:Math.ceil(l/o-1e-6)+1,h=o,d=[];for(let _=0;_<c;_++)d.push(c>1?Math.min(n.minX-a+this.half+_*h,n.maxX+a-this.half):(n.minX+n.maxX)/2);Math.abs(i.x-d[c-1])<Math.abs(i.x-d[0])&&d.reverse();let f=i.z>(n.minZ+n.maxZ)/2,m=Math.max(this.Rslow,Math.min(h/2,i.minRadius(this.vWork)*1.3)),u=t.implement.trailed?10:this.slowSteer?9:5,v=new Eh(i.x,i.z,i.yaw),p=new Set,g=_=>_.keepR-.1;for(let _=0;_<c;_++){let M=d[_],[y,w]=this.spanAt(M,M-this.half,M+this.half,!0),b=f?-1:1,x=f?0:Math.PI,S=(f?w:y)-b*(this.D+1.2),E=(f?y:w)+b*(this.D+1),T=(v.z-S)*b,R=Math.abs(v.x-M),I=S;_===0&&R<2&&Math.abs(on(v.yaw-x))<.2&&T>-40&&(v.z-(f?w:y))*b<this.D-.3?(I=v.z,v.x=M,v.yaw=x):(v.dubinsTo(M,S-b*u,x,m,F=>this.avoidCost(F))||(v.x=M,v.z=S-b*u,v.yaw=x),v.line(u)),this.buildLane(v,M,I,E,b,p,g),f=!f}return v.prims}buildLane(t,e,n,i,r,a,o){let l=this.sim.field.obstacles,c=this.sim.vehicle,h=r<0?1:-1,d=0,f=(i-n)*r,m=l.map((u,v)=>({o:u,k:v,tp:(u.z-n)*r,yp:(u.x-e)*h})).sort((u,v)=>u.tp-v.tp);for(let u of m){let v=u.o,p=this.orbitRadius(o(v)),g=Math.max(this.Rslow,v.towerR+c.def.width/2+.9),_=p>=g;if(_||(p=Math.max(g,v.towerR+this.half+2.2)),!(Math.abs(u.yp)<Math.min(p,this.half+v.keepR-.05))||u.tp<0||u.tp>f)continue;let y=Math.abs(u.yp),w=u.yp<=0?1:-1,b=this.Rfillet;if(_)for(;b>this.Rslow+.5;b-=.5){let P=p+1,k=Math.sqrt(Math.max(0,(P+b)*(P+b)-(y+b)*(y+b)));if(Math.hypot(this.half+.3,k)<Math.hypot(p+this.half,this.sim.implement.trailed?0:this.D)-.5)break}let x=P=>P+b-Math.hypot(b+this.half,this.D),S=_?re(v.towerR+1-x(p),0,2):0,E=p+S,T=Math.sqrt(Math.max(0,(E+b)*(E+b)-(y+b)*(y+b))),R=Math.atan2(T,y+b);if(u.tp-T<d+.5||u.tp+T>f-.5)continue;let I=a.has(u.k)?0:1;a.add(u.k);let C=2*R+I*qi;t.line(u.tp-T-d,!0);let F=t.prims.length;if(t.arc(w,b,R,!0),S>.05&&I){let P=Math.min(.2,C*.1),k=Math.min(R,8/E);t.arc(-w,E,P,!0),t.x+=(t.x-v.x)*(p/E-1),t.z+=(t.z-v.z)*(p/E-1),t.arc(-w,p,C-P-k,!0),t.x+=(t.x-v.x)*(E/p-1),t.z+=(t.z-v.z)*(E/p-1),t.arc(-w,E,k,!0)}else t.arc(-w,E,C,!0);t.arc(w,b,R,!0),this.slowSteer&&(t.prims[F].vmax=5.5,t.prims[F+1].vEntry=5.5,t.prims[t.prims.length-1].vmax=5.5),d=u.tp+T}t.line(f-d,!0)}planCleanup(){let t=this.sim,e=t.field,n=t.vehicle;if(t.finished||this.cleanups>=60)return null;let i=e.remainingPatches().filter(m=>!this.skip.some(u=>Math.hypot(u.x-m.x,u.z-m.z)<2.5));if(!i.length)return null;let r=i[0],a=this.half*2,o=e.cell,l=m=>m.keepR-.1+this.half,c=[],h=m=>{let u=m?r.minX:r.minZ,v=m?r.maxX:r.maxZ,p=(u+v)/2,g=v-u<=a-.6?[p,v-this.half+.3,u+this.half-.3]:[u+this.half-.3,v-this.half+.3];for(let _ of e.obstacles){let M=m?_.x:_.z;g.push(M+l(_),M-l(_))}for(let _ of g)this.tried.some(M=>M.axisZ===m&&Math.abs(M.u-_)<.6&&Math.hypot(M.x-r.x,M.z-r.z)<5)||c.push({axisZ:m,u:_})};h(!0),h(!1);let d=null;for(let m of c){let u=0,v=1/0,p=-1/0,g=Math.max(0,Math.floor((r.minX-e.minX)/o)),_=Math.min(e.nx-1,Math.ceil((r.maxX-e.minX)/o)),M=Math.max(0,Math.floor((r.minZ-e.minZ)/o)),y=Math.min(e.nz-1,Math.ceil((r.maxZ-e.minZ)/o));for(let S=M;S<=y;S++)for(let E=g;E<=_;E++){if(e.state[S*e.nx+E]!==1)continue;let T=e.minX+(E+.5)*o,R=e.minZ+(S+.5)*o,I=m.axisZ?T:R,C=m.axisZ?R:T;Math.abs(I-m.u)>this.half-.1||(u++,C<v&&(v=C),C>p&&(p=C))}if(!u)continue;let w=!0,b=this.D+this.lowerLead+1,x=this.D+2.5;for(let S of e.obstacles){let E=Math.abs((m.axisZ?S.x:S.z)-m.u),T=m.axisZ?S.z:S.x;E<this.half+S.towerR+.7&&T>v-b-3&&T<p+b+3&&(w=!1)}w&&(!d||u>d.n)&&(d={...m,n:u,a0:v,a1:p,lead:b,tail:x})}if(this._target={x:r.x,z:r.z,area:r.area},!d)return this.skip.push({x:r.x,z:r.z}),this.planCleanup();let f=null;for(let m of[1,-1]){let u=new Eh(n.x,n.z,n.yaw),v=d.axisZ?m>0?Math.PI:0:m>0?-Math.PI/2:Math.PI/2,p=m>0?d.a0-d.lead:d.a1+d.lead,g=d.a1-d.a0+d.lead+d.tail,_=d.axisZ?d.u:p,M=d.axisZ?p:d.u;if(!u.dubinsTo(_,M,v,this.Rslow*1.15,w=>this.avoidCost(w)))continue;let y=u.cost;u.line(this.lowerLead,!1),u.line(g-this.lowerLead,!0),(!f||y<f.cost)&&(f={prims:u.prims,cost:y})}return f?(this.cleanups++,this.tried.push({axisZ:d.axisZ,u:d.u,x:r.x,z:r.z}),f.prims):(this.skip.push({x:r.x,z:r.z}),this.planCleanup())}controls(t){let e=this.sim,n=e.vehicle,i=e.implement,r=this.out;if(r.fold=!1,r.lower=!1,r.throttle=0,r.steer=0,r.brake=0,this.phase==="prep"){if(!i.unfolded)return i.targetUnfold||(r.fold=!0),r.brake=1,r;this.route=this.planLanes(),this.idx=0,this.s=0,this.phase="route"}if(e.finished&&this.phase!=="stop"&&(this.phase="stop"),this.phase==="stop")return i.targetLower&&(r.lower=!0),r.brake=1,Math.abs(n.v)<.05&&(this.done=!0),r;let a=this.route[this.idx],o=a?this.measure(a):null;for(;a&&this.s>=a.len;)this.idx++,this.s=0,a=this.route[this.idx],o=a?this.measure(a):null;if(!a){if(this._target){let y=this._target,w=e.field.remainingPatches().find(b=>Math.hypot(b.x-y.x,b.z-y.z)<2.5);this._target=null}if((this._idle=(this._idle||0)+t)<.8)return i.targetLower&&(r.lower=!0),r.throttle=.3,r;this._idle=0;let M=this.planCleanup();return M?(this.route=M,this.idx=0,this.s=0,this.controls(t)):(this.phase="stop",this.controls(t))}let l=Math.abs(n.v),c=a.dir===0?0:a.dir/a.r,h=this.route[this.idx+1];if(h){let M=h.dir===0?0:h.dir/h.r,y=n.def.steerRate/(1+l/15*(l/15)),w=.08+.5*Math.abs(n.steerFor(M)-n.steerFor(c))/y;a.len-this.s<l*w&&(c=M)}let d=this.Ld+Math.max(0,l-6)*.25,f=c-re(o.eR,-.6*d,.6*d)/(d*d)-2*o.sinPsi/d;r.steer=re(n.steerFor(f)/n.lockAt(n.v),-1,1);let m=this.vWork,u=0,v=this.idx,p=this.s,g=3+l*l/6;for(;v<this.route.length&&u<g;){let M=this.route[v];M.dir!==0&&(m=Math.min(m,this.speedFor(M.r))),M.vmax&&(m=Math.min(m,M.vmax)),M.vEntry&&(v>this.idx||this.s<8)&&(m=Math.min(m,M.vEntry)),u+=M.len-p,p=0,v++}(Math.abs(o.eR)>2.5||Math.abs(o.sinPsi)>.5)&&(m=Math.min(m,5)),r.throttle=re(m/this.vWork,0,1),r.brake=l>m+.4?re((l-m-.4)/1.2,0,1):0,r.brake>0&&(r.throttle=0);let _=a.work;if(!_){let M=a.len-this.s,y=this.idx+1,w=l*i.def.lowerTime*1.3+1.5;for(;y<this.route.length&&!this.route[y].work&&M<w;)M+=this.route[y].len,y++;y<this.route.length&&this.route[y].work&&M<w&&(_=!0)}return!!i.targetLower!==_&&(r.lower=!0),l<.3&&r.throttle>.3?this._stuck+=t:l>1&&(this._stuck=0),this._stuck>3&&(this._wait=1.6,this._stuck=0),this._wait>0&&(this._wait-=t,r.throttle=-.7,r.brake=0,r.steer=-r.steer),r}measure(t){let e=this.sim.vehicle,n=this._m||(this._m={eR:0,sinPsi:0}),i=-Math.sin(e.yaw),r=-Math.cos(e.yaw);if(t.dir===0){let a=-Math.sin(t.yaw0),o=-Math.cos(t.yaw0),l=Math.cos(t.yaw0),c=-Math.sin(t.yaw0),h=e.x-t.x0,d=e.z-t.z0;this.s=h*a+d*o,n.eR=h*l+d*c,n.sinPsi=i*l+r*c}else{let a=e.x-t.cx,o=e.z-t.cz,l=Math.hypot(a,o)||1e-6,c=t.dir*(Math.atan2(o,a)-t.phi0),h=this.s/t.r;c=h+on(c-h),c<-1&&(c+=qi),this.s=c*t.r,n.eR=-t.dir*(l-t.r),n.sinPsi=-t.dir*(i*a+r*o)/l}return n}};var YM={turnEase:.38,nearEase:.3,nearIn:16,dropLead:1.2,dropMin:2.5,liftLook:1.3,liftWait:.2,hardTurn:.5,paceMax:3,paceT:1.4,paceWait:.45,ringWait:.45,lookMax:80,turnRoom:8,parkWait:1.4,handPace:1.5},Qe=YM,$i=.6,Qr=.07;function tg(s,t,e=1){if(t<0)return Math.max(-1,t/s.reverseSpeed);let n=t/s.workSpeed,i=n*e;return i<=1?i*$i:Math.min(1,$i+(1-$i)*(i-1)/(Qe.paceMax-1))}var Th=class{constructor(){this.out={throttle:0,steer:0,brake:0,boost:!1,analog:!0},this.reset()}reset(){this.started=!1,this.parked=!1,this.pace=1,this.clear=0,this.stalled=!1,this._idle=0,this._away=0,this._lift=0,this._stall=0,this._slide=0,this._sx=0,this._sz=0,this._scan=0}_crop(t,e){let n=t.vehicle,i=t.implement,r=i.flatSegments(),a=r[0].a,o=r[r.length-1].b,l=n.kappa*.6,c=i.yaw-l*e,h=i.yaw-l*e*.5,d=i.x-Math.sin(h)*e,f=i.z-Math.cos(h)*e,m=Math.cos(c),u=-Math.sin(c),v=Math.max(4,Math.round((o-a)/.5)),p=0;for(let g=0;g<v;g++){let _=a+.3+(o-a-.6)*g/(v-1);t.field.stateAt(d+m*_,f+u*_)===rn&&p++}return p/v}_implement(t,e){let n=t.implement,i=t.vehicle,r=Math.max(0,i.v);if(n.targetLower){let h=Math.max(2.5,r*Qe.liftLook),d=!1;for(let f=.2;f<=h&&!d;f+=1)d=this._crop(t,f)>0;this._lift=d?0:this._lift+e,this._lift>Qe.liftWait&&(t.toggleLower(),this._lift=0);return}if(i.v<-.1)return;let a=Math.max(Qe.dropMin,r*n.def.lowerTime*Qe.dropLead+.6),o=Math.abs(i.steer)/i.lockAt(i.v)>Qe.hardTurn,l=t.field.progress>.9,c=0;for(let h=0;h<=a;h+=.8)c=Math.max(c,this._crop(t,h));c>(o?l?.12:.6:0)&&t.toggleLower()}_look(t){let e=t.vehicle,n=t.implement,i=t.field,r=-Math.sin(e.yaw),a=-Math.cos(e.yaw),o=n.def.width/2,l=Qe.lookMax,c=0;for(let h=1;h<Qe.lookMax;h+=1)if(c=this._cropAhead(i,n,r,a,h,o)?0:c+1,c>=6){l=h-6;break}l-=o+Qe.turnRoom;for(let h of i.obstacles){let d=h.x-e.x,f=h.z-e.z,m=d*r+f*a,u=Math.abs(d*a-f*r);if(m<-4||u>o+h.keepR+7)continue;let v=u<o+h.towerR+1;for(let p=0;p<10&&!v;p++){let g=p*.6283;v=i.stateAt(h.x+Math.cos(g)*(h.keepR+.6),h.z+Math.sin(g)*(h.keepR+.6))===rn}v&&(l=Math.min(l,m-8))}return Math.max(0,l)}_cropAhead(t,e,n,i,r,a){for(let o=-2;o<=2;o++){let l=o*.45*a;if(t.stateAt(e.x+n*r-i*l,e.z+i*r+n*l)===rn)return!0}return!1}_away_(t){let e=t.vehicle,n=-Math.sin(e.yaw),i=-Math.cos(e.yaw);for(let r=0;r<=60;r+=3)if(t.field.inside(e.x+n*r,e.z+i*r))return!1;return!0}controls(t,e,n){let i=this.out,r=e.implement,a=e.vehicle,o=t.speed??null,l=t.held||!!t.grip||!!t.tap;if(i.throttle=0,i.brake=0,i.steer=t.steer,i.analog=!0,e.finished)return this.pace=1,i.brake=1,i.steer=0,i;if(!this.started){if(!l)return this.pace=1,i;this.started=!0,r.T>0&&!r.targetUnfold&&e.toggleFold()}if(this._idle=l?0:this._idle+n/this.pace,!r.unfolded)return this.pace=1,i.brake=Math.abs(a.v)>.05?1:0,i;if(n>0&&this._implement(e,n),o!==null&&o<Qr)return this.pace=1,this.parked=!1,this._stall=0,this.stalled=!1,o>-Qr||a.v>.05?i.brake=1:i.throttle=-re((-o-Qr)/(.9-Qr),.2,1),i;if(this._away=!l&&this._away_(e)?this._away+n:0,l?this.parked=!1:this._away>Qe.parkWait&&(this.parked=!0),this.parked)return this.pace=1,i.brake=.5,i;if(a.v<.2&&r.targetLower&&r.lower<.9)return this.pace=1,i;(this._scan-=n)<=0&&(this._scan=.05,this.clear=this._look(e));let c=e.assist.state,h=c.kind==="orbit"&&c.strength>.3,d=Math.abs(t.steer),f=r.working&&!h?1-Kn(0,Qe.nearIn,this.clear):0;if(o!==null?i.throttle=re(o/$i,.12,1):i.throttle=1-(h?0:Math.max(Qe.turnEase*Kn(.45,.95,d),Qe.nearEase*f)),c.turnIn===1&&d>.5&&(i.steer=Math.sign(t.steer)),this._slide=d>.12?this._slide+n:0,c.ring>=0&&!h&&d>.12&&this._slide<Qe.ringWait){let u=e.field.obstacles[c.ring];if(((u.x-a.x)*Math.cos(a.yaw)-(u.z-a.z)*Math.sin(a.yaw))*i.steer>0){let p=1.25*a.steerFor(1/(r.def.width/2+u.keepR-1))*a.soilFactor()/a.lockAt(a.v);i.steer=re(i.steer,-p,p)}}i.analog=Math.abs(i.steer)<.999;let m=this._idle>Qe.paceWait&&r.working&&Math.abs(a.steer)<.05&&a.v>.6*a.def.workSpeed*i.throttle;return o!==null?this.pace=Math.min(1+(Qe.paceMax-1)*re((o-$i)/(1-$i),0,1),d>.3&&!c.engaged?Qe.handPace:Qe.paceMax):this.pace=m?re(this.clear/(Math.max(3,a.v)*Qe.paceT),1,Qe.paceMax):1,Math.hypot(a.x-this._sx,a.z-this._sz)>.8?(this._sx=a.x,this._sz=a.z,this._stall=0):this._stall+=n,this.stalled=this._stall>1.5,i}};var ms=16,gs=8;function ZM(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function eg(s=256){let t=ZM(1337),e=u=>{let v=new Float32Array(u*u);for(let p=0;p<v.length;p++)v[p]=t();return{g:v,freq:u}},n=(u,v,p)=>{let g=u.freq,_=v*g,M=p*g,y=Math.floor(_),w=Math.floor(M),b=_-y,x=M-w,S=b*b*(3-2*b),E=x*x*(3-2*x),T=(y%g+g)%g,R=(w%g+g)%g,I=(T+1)%g,C=(R+1)%g,F=u.g[R*g+T],P=u.g[R*g+I],k=u.g[C*g+T],A=u.g[C*g+I];return(F+(P-F)*S)*(1-E)+(k+(A-k)*S)*E},i=[4,8,16,32].map(e),r=[24,48,96].map(e),a=[64,128].map(e),o=(u,v,p)=>{let g=0,_=.5,M=0;for(let y of u)g+=n(y,v,p)*_,M+=_,_*=.5;return g/M},l=new Float32Array(s*s),c=new Float32Array(s*s),h=new Float32Array(s*s);for(let u=0;u<s;u++)for(let v=0;v<s;v++){let p=(v+.5)/s,g=(u+.5)/s,_=u*s+v,M=o(r,p,g);M=Math.pow(Math.min(1,Math.max(0,(M-.28)*2.2)),1.5),l[_]=M,c[_]=o(i,p,g),h[_]=o(a,p,g)}let d=u=>{let v=1e9,p=-1e9;for(let g of u)v=Math.min(v,g),p=Math.max(p,g);for(let g=0;g<u.length;g++)u[g]=(u[g]-v)/(p-v)};d(l),d(c),d(h);let f=new Uint8Array(s*s*4);for(let u=0;u<s;u++)for(let v=0;v<s;v++){let p=u*s+v,g=u*s+(v+s-1)%s,_=u*s+(v+1)%s,M=(u+s-1)%s*s+v,y=(u+1)%s*s+v;f[p*4]=Math.max(0,Math.min(255,127.5+(l[_]-l[g])*420)),f[p*4+1]=Math.max(0,Math.min(255,127.5+(l[y]-l[M])*420)),f[p*4+2]=c[p]*255,f[p*4+3]=(.6*h[p]+.4*l[p])*255}let m=new vn(f,s,s,en,We);return m.wrapS=m.wrapT=is,m.minFilter=Pn,m.magFilter=De,m.generateMipmaps=!0,m.anisotropy=4,m.colorSpace=Ln,m.needsUpdate=!0,m}function KM(s,t,e,n,i,r){let a=i-e,o=r-n,l=a*a+o*o,c=l>0?((s-e)*a+(t-n)*o)/l:0;return c=c<0?0:c>1?1:c,Math.hypot(s-e-a*c,t-n-o*c)}function JM(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){let[a,o]=s[i],[l,c]=s[r];o>e!=c>e&&t<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}var df=4,jM=4,ff=8;function ng(s,t,e=5){let n=Math.ceil(t.sizeX*e),i=Math.ceil(t.sizeZ*e),r=new Uint8Array(n*i*4),a=s.polygon,o=s.obstacles??[];for(let c=0;c<i;c++)for(let h=0;h<n;h++){let d=t.minX+(h+.5)/n*t.sizeX,f=t.minZ+(c+.5)/i*t.sizeZ,m=(c*n+h)*4,u=1e9;for(let M=0,y=a.length-1;M<a.length;y=M++)u=Math.min(u,KM(d,f,a[y][0],a[y][1],a[M][0],a[M][1]));let v=JM(a,d,f),p=-1e9,g=0,_=1e9;for(let M of o){let y=(M.pad??0)-Math.max(Math.abs(d-M.x),Math.abs(f-M.z));y>p&&(p=y,g=M.bushy?1:0),_=Math.min(_,Math.hypot(d-M.x,f-M.z))}r[m]=v?Math.max(1,Math.min(255,u/df*255)):0,r[m+1]=Math.max(0,Math.min(255,(.5+p/jM)*255)),r[m+2]=g*255,r[m+3]=Math.min(255,_/ff*255)}let l=new vn(r,n,i,en,We);return l.minFilter=Pn,l.magFilter=De,l.generateMipmaps=!0,l.wrapS=l.wrapT=xn,l.colorSpace=Ln,l.needsUpdate=!0,l}function ig(s,t=2){let e=1e9,n=1e9,i=-1e9,r=-1e9;for(let[a,o]of s.polygon)e=Math.min(e,a),i=Math.max(i,a),n=Math.min(n,o),r=Math.max(r,o);return e-=t,n-=t,i+=t,r+=t,{minX:e,minZ:n,maxX:i,maxZ:r,sizeX:i-e,sizeZ:r-n}}var ta=s=>{let t=new qt(s);return new X(t.r,t.g,t.b)},pf={wheat:{farA:"#bb8a4e",farB:"#ab7a44",under:"#6b4b2b",top:"#b98f5c",base:"#5e4124",height:.62,size:.44,lean:.3,wind:.05,row:.5,rowContrast:.13},stubble:{farA:"#d0b47c",farB:"#bfa06a",under:"#7d6642",top:"#d8c08c",base:"#86704a",height:.32,size:.5,lean:.42,wind:.02,row:.5,rowContrast:.2}};function sg(){let s=t=>Array.from({length:t},()=>new ne);return{uMask:{value:null},uData:{value:null},uCover:{value:null},uNoise:{value:null},uMap:{value:new ne},uMapPx:{value:new Ut},uTime:{value:0},uWind:{value:0},uPulse:{value:0},uImplA:{value:s(ms)},uImplB:{value:s(ms)},uHi:{value:s(gs)},uCropP:{value:new ne(.5,1,0,0)},uCropGrid:{value:new ne(0,0,100,50)},uCrop3D:{value:new X},uCropShape:{value:new ne(1,1,.3,.05)},uCropLod:{value:new X(26,42,1)},uCropFarA:{value:new X},uCropFarB:{value:new X},uCropUnder:{value:new X},uCropTop:{value:new X},uCropBase:{value:new X},uTune:{value:new ne(1.25,1,1,1)},uTune2:{value:new ne(.13,2.4,1,1)}}}var ea=`
uniform sampler2D uMask; uniform sampler2D uData; uniform sampler2D uCover; uniform sampler2D uNoise;
uniform vec4 uMap; uniform vec2 uMapPx; uniform float uTime; uniform float uWind; uniform float uPulse;
uniform vec4 uHi[${gs}];
uniform vec4 uCropP; uniform vec4 uCropGrid; uniform vec3 uCrop3D; uniform vec4 uCropShape; uniform vec3 uCropLod;
uniform vec3 uCropFarA; uniform vec3 uCropFarB; uniform vec3 uCropUnder; uniform vec3 uCropTop; uniform vec3 uCropBase;
uniform vec4 uTune; uniform vec4 uTune2;
`;var Io=10,Ah=6,mf={spacing:.6,depth:.14,sharp:.55,clod:.25,tint:"#34261f"},Rh=class{constructor(t,e,n,i,r=4096){this.renderer=t,this.bounds=e,this.uniforms=i,this.capacity=r;let a=Math.min(4096,t.capabilities.maxTextureSize);n=Math.min(n,a/e.sizeX,a/e.sizeZ),this.ppm=n,this.w=Math.round(e.sizeX*n),this.h=Math.round(e.sizeZ*n);let o=this.rt=new An(this.w,this.h,{count:2,depthBuffer:!1,stencilBuffer:!1,format:en,type:We,minFilter:Pn,magFilter:De,generateMipmaps:!0,colorSpace:Ln});this.mask=o.textures[0],this.data=o.textures[1],this.mask.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.mask.name="surface.mask",this.data.type=Vn,this.data.minFilter=this.data.magFilter=Te,this.data.generateMipmaps=!1,this.data.name="surface.data",i.uMask.value=this.mask,i.uData.value=this.data,i.uMap.value.set(e.minX,e.minZ,1/e.sizeX,1/e.sizeZ),i.uMapPx.value.set(this.w,this.h),this.buf=new Float32Array(r*Ah*Io),this.n=0;let l=this.ib=new ss(this.buf,Io);l.setUsage(hi);let c=this.geo=new _e;c.setAttribute("aPos",new Rn(l,2,0)),c.setAttribute("aU",new Rn(l,1,2)),c.setAttribute("aAcross",new Rn(l,2,3)),c.setAttribute("aExt",new Rn(l,2,5)),c.setAttribute("aMeta",new Rn(l,3,7)),this.mat=new Vs({glslVersion:Wr,depthTest:!1,depthWrite:!1,side:ve,blending:Vi,uniforms:{uMap:i.uMap},vertexShader:`precision highp float;
        in vec2 aPos; in float aU; in vec2 aAcross; in vec2 aExt; in vec3 aMeta; uniform vec4 uMap;
        out float vU; out vec2 vAcross; flat out vec2 vExt; flat out vec3 vMeta;
        void main(){ vU = aU; vAcross = aAcross; vExt = aExt; vMeta = aMeta; gl_Position = vec4((aPos - uMap.xy) * uMap.zw * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`precision highp float;
        in float vU; in vec2 vAcross; flat in vec2 vExt; flat in vec3 vMeta;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          float e = min(vU - vExt.x, vExt.y - vU);
          o0 = vec4(1.0, 1.0 - smoothstep(0.0, 0.42, e), (vMeta.y * 16.0 + vMeta.z + 0.25) / 255.0, 1.0);
          o1 = vec4(vU, atan(vAcross.y, vAcross.x), vMeta.x, 1.0);
        }`}),this.mesh=new me(c,this.mat),this.mesh.frustumCulled=!1,this.scene=new Us,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,this.cam=new Gs(-1,1,1,-1,0,1),this.fillMat=new Vs({glslVersion:Wr,depthTest:!1,depthWrite:!1,blending:uc,blendEquation:Gi,blendSrc:lo,blendDst:oo,blendSrcAlpha:lo,blendDstAlpha:oo,uniforms:{uState:{value:null},uRect:{value:new ne},uMap:i.uMap,uGen:{value:new ne},uAll:{value:0}},vertexShader:`precision highp float; in vec3 position; out vec2 vP; uniform vec4 uMap;
        void main(){ vP = (position.xy * 0.5 + 0.5) / uMap.zw + uMap.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; precision highp sampler2D; in vec2 vP; uniform sampler2D uState; uniform vec4 uRect; uniform vec4 uGen; uniform float uAll;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          if (uAll < 0.5) { vec2 c = (vP - uRect.xy) * uRect.zw; if (c.x < 0.0 || c.y < 0.0 || c.x >= 1.0 || c.y >= 1.0) discard;
            float s = texelFetch(uState, ivec2(c * vec2(textureSize(uState, 0))), 0).r * 255.0; if (!(abs(s - 2.0) < 0.5 || abs(s - 4.0) < 0.5)) discard; }
          vec2 ax = vec2(cos(uGen.x), sin(uGen.x));
          o0 = vec4(1.0, 0.0, (uGen.y * 16.0 + 3.25) / 255.0, 1.0);
          o1 = vec4(dot(vP, ax), uGen.x, uGen.z, 1.0);
        }`}),this.fillMesh=new me(new Si(2,2),this.fillMat),this.fillMesh.frustumCulled=!1,this.fillMesh.visible=!1,this.scene.add(this.fillMesh),this.slots=new Map,this.nSlots=1,this.lastSlot=1,this.time=0,this.dirty=!1,this.total=0,this.flushes=0,this._prevClear=new qt,this._setSlot(0,mf,0),this.clear()}_setSlot(t,e,n){let i=new qt(e.tint??mf.tint);this.uniforms.uImplA.value[t].set(e.spacing??.6,e.depth??.14,e.sharp??.5,e.clod??.25),this.uniforms.uImplB.value[t].set(i.r,i.g,i.b,n)}slotFor(t,e){let n=t?(t.id??t.name??"x")+"|"+(t.reversible?e<0?-1:1:0):"?",i=this.slots.get(n);if(i===void 0){i=this.nSlots<ms?this.nSlots++:ms-1,this.slots.set(n,i);let r=t?.kind;this._setSlot(i,t?.furrow??mf,r==="plow"?e<0?-1:1:r==="disc"?.35:0)}return this.lastSlot=i}add(t,e=this.time){this.n>=this.capacity&&this.flush(!1);let n=t.l0,i=t.r0,r=t.l1,a=t.r1,o=t.a??-.5*Math.hypot(i.x-n.x,i.z-n.z),l=t.b??-o,c=this.slotFor(t.def,t.side??1),h=((t.passId??0)*7+3)%16,d=i.x-n.x,f=i.z-n.z,m=a.x-r.x,u=a.z-r.z,v=Math.hypot(d,f)||1,p=Math.hypot(m,u)||1;d/=v,f/=v,m/=p,u/=p;let g=this.buf,_=this.n*Ah*Io,M=(R,I,C,F,P)=>{g[_]=R,g[_+1]=I,g[_+2]=C,g[_+3]=F,g[_+4]=P,g[_+5]=o,g[_+6]=l,g[_+7]=e,g[_+8]=c,g[_+9]=h,_+=Io},y=i.x-n.x,w=i.z-n.z,b=a.x-r.x,x=a.z-r.z,S=y*x-w*b,E=-1,T=-1;if(Math.abs(S)>1e-12){let R=r.x-n.x,I=r.z-n.z;E=(R*x-I*b)/S,T=(R*w-I*y)/S}if(E>0&&E<1&&T>0&&T<1){let R=n.x+y*E,I=n.z+w*E,C=o+(l-o)*(E+T)*.5,F=(d+m)*.5,P=(f+u)*.5,k=.15;M(n.x,n.z,o,d,f),M(r.x,r.z,o,m,u),M(R+F*k,I+P*k,C+k,F,P),M(i.x,i.z,l,d,f),M(a.x,a.z,l,m,u),M(R-F*k,I-P*k,C-k,F,P)}else M(n.x,n.z,o,d,f),M(i.x,i.z,l,d,f),M(r.x,r.z,o,m,u),M(i.x,i.z,l,d,f),M(a.x,a.z,l,m,u),M(r.x,r.z,o,m,u);this.n++,this.total++}_render(t){let e=this.renderer,n=e.getRenderTarget(),i=e.autoClear;this.mask.mipmapsAutoUpdate=t,e.autoClear=!1,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(n),e.autoClear=i,this.flushes++}flush(t=!0){if(this.n===0&&!(t&&this.dirty))return!1;let e=this.n*Ah*Io;return this.ib.clearUpdateRanges(),e>0&&(this.ib.addUpdateRange(0,e),this.ib.needsUpdate=!0),this.geo.setDrawRange(0,this.n*Ah),this.mesh.visible=this.n>0,this._render(t),this.n=0,this.dirty=!t,!0}clear(){let t=this.renderer,e=t.getRenderTarget(),n=t.getClearAlpha();t.getClearColor(this._prevClear),t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setRenderTarget(e),t.setClearColor(this._prevClear,n),this.n=0,this.total=0,this.dirty=!0,this.flush(!0)}fillFromGrid(t,e,n,i,r,a,o=0,l=-1e3){this.flush(!1),(!this.stateTex||this.stateTex.image.width!==e||this.stateTex.image.height!==n)&&(this.stateTex?.dispose(),this.stateTex=new vn(new Uint8Array(e*n),e,n,us,We),this.stateTex.minFilter=this.stateTex.magFilter=Te,this.stateTex.unpackAlignment=1),this.stateTex.image.data.set(t),this.stateTex.needsUpdate=!0;let c=this.fillMat.uniforms;c.uState.value=this.stateTex,c.uRect.value.set(i,r,1/(e*a),1/(n*a)),c.uGen.value.set(o,this.lastSlot,l,0),c.uAll.value=0,this._fill()}fillAll(t=0,e=-1e3){this.flush(!1);let n=this.fillMat.uniforms;n.uGen.value.set(t,this.lastSlot,e,0),n.uAll.value=1,this._fill()}_fill(){this.mesh.visible=!1,this.fillMesh.visible=!0,this._render(!0),this.fillMesh.visible=!1,this.dirty=!1}sample(t,e){let n=Math.floor((t-this.bounds.minX)/this.bounds.sizeX*this.w),i=Math.floor((e-this.bounds.minZ)/this.bounds.sizeZ*this.h);if(n<0||i<0||n>=this.w||i>=this.h)return null;let r=new Uint8Array(4),a=new Float32Array(4);return this.renderer.readRenderTargetPixels(this.rt,n,i,1,1,r,void 0,0),this.renderer.readRenderTargetPixels(this.rt,n,i,1,1,a,void 0,1),{tilled:r[0]>127,berm:r[1]/255,slot:r[2]>>4,u:a[0],angle:a[1],time:a[2]}}dispose(){this.rt.dispose(),this.geo.dispose(),this.mat.dispose(),this.fillMat.dispose(),this.fillMesh.geometry.dispose(),this.stateTex?.dispose()}};var QM=`
varying vec3 vFsWorld;
${ea}
uniform vec4 uImplA[${ms}]; uniform vec4 uImplB[${ms}];
float fsHash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
vec3 fsNormalW; float fsRough; vec3 fsEmit;
`,t2=`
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
    float vd = fC.r * ${df.toFixed(1)};
    float verge = 1.0 - smoothstep(0.25, 0.75, vd + (nz1.b - 0.5) * 0.9 + (nz3.a - 0.5) * 0.5);
    vec3 grass = mix(vec3(0.115, 0.36, 0.035), vec3(0.24, 0.52, 0.06), nz1.b) * (0.8 + 0.4 * nz3.b) * uTune2.z;
    baseCol = mix(baseCol, grass * 0.8, verge * 0.85);

    // pole pads
    float pad = smoothstep(0.49, 0.51, fC.g);
    float bushy = step(0.5, fC.b);
    float poleD = fC.a * ${ff.toFixed(1)};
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
  for (int i = 0; i < ${gs}; i++) {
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
`;function rg(s,t){let e=new Ur(s.polygon.map(([c,h])=>new Ut(c,h))),n=new Qa(e),i=n.attributes.position;for(let c=0;c<i.count;c++){let h=i.getX(c),d=i.getY(c);i.setXYZ(c,h,0,d)}let r=n.attributes.normal;for(let c=0;c<r.count;c++)r.setXYZ(c,0,1,0);let a=n.index;if(a){let c=a.getX(0),h=a.getX(1),d=a.getX(2);if((i.getZ(h)-i.getZ(c))*(i.getX(d)-i.getX(c))-(i.getX(h)-i.getX(c))*(i.getZ(d)-i.getZ(c))<0)for(let m=0;m<a.count;m+=3){let u=a.getX(m+1);a.setX(m+1,a.getX(m+2)),a.setX(m+2,u)}}n.computeBoundingSphere(),n.computeBoundingBox();let o=new rs({color:16777215,roughness:1,metalness:0});o.onBeforeCompile=c=>{Object.assign(c.uniforms,t),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFsWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vFsWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+QM).replace("#include <map_fragment>",t2).replace("#include <roughnessmap_fragment>","float roughnessFactor = fsRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(fsNormalW, 0.0)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fsEmit;")},o.customProgramCacheKey=()=>"fauramin-ground-v1";let l=new me(n,o);return l.receiveShadow=!0,l.name="surface.ground",l.matrixAutoUpdate=!1,{mesh:l,dispose(){n.dispose(),o.dispose()}}}function e2(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function n2(s,t,e=7){let n=e2(e),i=[],r=[],a=[],o=[],l=[];for(let u=0;u<s;u++)l.push(u);let c=[];for(let u=0;u<t;u++)c.push(Math.floor(u*s/t));let h=l.filter(u=>!c.includes(u)),d=[...c,...h],f=[];for(let u=0;u<s;u++){let v=(u+.2+.6*n())/s*Math.PI*2,p=s>1?.2+.3*n():0,g=n()*Math.PI*2,_=g+1.2+n()*.8;f.push({ox:Math.cos(v)*p,oz:Math.sin(v)*p,ca:Math.cos(g),sa:Math.sin(g),tx:Math.cos(_),tz:Math.sin(_),top:.68+.32*n(),lean:.16+.26*n(),w1:.1+.05*n(),sh:.8+.4*n()})}d.forEach((u,v)=>{let{ox:p,oz:g,ca:_,sa:M,tx:y,tz:w,top:b,lean:x,w1:S,sh:E}=f[u],T=.07,R=i.length/3,I=v>=t?1:0,C=(F,P,k,A)=>{i.push(p+_*F+y*k*A,P,g+M*F+w*k*A),a.push(E,1,I),o.push(p,g)};C(0,0,-1,T),C(0,0,1,T),C(x,b,-1,S),C(x,b,1,S),r.push(R,R+1,R+2,R+1,R+3,R+2)});let m=new _e;return m.setAttribute("position",new ee(i,3)),m.setIndex(r),m.setAttribute("normal",new ee(a,3)),m.setAttribute("uv",new ee(o,2)),m}var xf=196,i2=`
uniform float uTiles[${xf}]; uniform vec4 uTileP; uniform vec4 uTileQ; // per-slot tile ids (ti + tj*T) | instances per tile, per tile side, tiles per side, lattice spacing | near instances, near slots, instances kept per far tile
${ea}
varying vec3 vCropCol;
float cRnd(uint i){ i = i * 747796405u + 2891336453u; i = ((i >> ((i >> 28u) + 4u)) ^ i) * 277803737u; i ^= i >> 22u; return float(i >> 8u) * (1.0 / 16777216.0); }
`,s2=`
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
  for (int i = 0; i < ${gs}; i++) { vec4 hl = uHi[i]; if (hl.z > 0.0) cGlow = max(cGlow, 1.0 - smoothstep(hl.z * 0.45, hl.z, distance(cBase, hl.xy))); }
  vCropCol = mix(vCropCol, vec3(1.0, 0.86, 0.25) * 1.3, cGlow * (0.25 + 0.5 * uPulse));
`,ag=new Zn,gf=new Yt,Ch=new hn,og=new X,lg=(s,t)=>s-t*Math.floor(s/t+.5);function r2(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){let a=s[i][0],o=s[i][1],l=s[r][0],c=s[r][1];o>e!=c>e&&t<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}function cg(s,{spacing:t,grid:e,blades:n,core:i,tiles:r,lod:a,polygon:o=null}){let l=r,c=Math.max(1,Math.round(e/t/l)),h=c*l,d=h*t,f=h*h,m=c*c,u=n2(n,n);s.uCropLod.value.set(a[0],a[1],n/i*.8-1);let v=Math.max(1,Math.round(m*i/n)),p={value:new ne(m,c,l,t)},g={value:new ne(0,0,v,0)},_=new Float32Array(xf),M=new Float32Array(xf),y=new Je({color:16777215,side:ve});y.onBeforeCompile=C=>{Object.assign(C.uniforms,s),C.uniforms.uTiles={value:_},C.uniforms.uTileP=p,C.uniforms.uTileQ=g,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
`+i2).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);").replace("#include <begin_vertex>",s2),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCropCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vCropCol;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},y.customProgramCacheKey=()=>"fauramin-crop-v4";let w=new Hn;w.setAttribute("position",u.attributes.position),w.setAttribute("normal",u.attributes.normal),w.setAttribute("uv",u.attributes.uv),w.setIndex(u.index),w.instanceCount=0;let b=new me(w,y);b.frustumCulled=!1,b.receiveShadow=!0,b.castShadow=!1,b.matrixAutoUpdate=!1,b.visible=!1,b.name="surface.crop";let x=[];for(let C=0;C<l;C++)for(let F=0;F<l;F++)x.push({id:F+C*l,x0:F*c*t,x1:(F+1)*c*t,y0:C*c*t,y1:(C+1)*c*t});let S=d/2,E=n*2,T=.5*s.uCropShape.value.y+.6,R={tris:0,tiles:0,noCull:!1};function I(C,F,P,k,A){C.updateMatrixWorld(),gf.copy(C.matrixWorld).invert(),gf.premultiply(C.projectionMatrix),ag.setFromProjectionMatrix(gf),C.getWorldPosition(og);let D=0,O=0,W=s.uCropLod.value.y;for(let U=0;U<x.length;U++){let V=x[U],H=V.x1-V.x0,B=V.y1-V.y0,Z=lg(V.x0-F,d),it=lg(V.y0-P,d),j=!1,rt=1e9;for(let mt=0;mt<2;mt++)for(let Mt=0;Mt<2;Mt++){let st=Math.max(Z-mt*d,-S),ot=Math.min(Z-mt*d+H,S),Et=Math.max(it-Mt*d,-S),yt=Math.min(it-Mt*d+B,S);if(ot<=st||yt<=Et)continue;let zt=Math.max(st,Math.min(0,ot)),Lt=Math.max(Et,Math.min(0,yt));if(zt*zt+Lt*Lt>S*S*.97)continue;let Ft=F+(st+ot)/2,Bt=P+(Et+yt)/2,nt=Math.hypot(ot-st,yt-Et)/2+T;if(Ch.center.set(k*Ft-A*Bt,.45,A*Ft+k*Bt),Ch.radius=nt,!!ag.intersectsSphere(Ch)){if(o){let ft=!0;for(let St=0;St<4&&ft;St++){let vt=F+(St&1?ot:st),_t=P+(St&2?yt:Et);r2(o,k*vt-A*_t,A*vt+k*_t)&&(ft=!1)}for(let St=0;St<o.length&&ft;St++){let vt=o[St][0],_t=o[St][1],G=k*vt+A*_t-F,Dt=-A*vt+k*_t-P;G>st&&G<ot&&Dt>Et&&Dt<yt&&(ft=!1)}if(ft)continue}j=!0,rt=Math.min(rt,Ch.center.distanceTo(og)-nt)}}R.noCull&&(j=!0,rt=0),j&&(rt>W?M[O++]=V.id:_[D++]=V.id)}for(let U=0;U<O;U++)_[D+U]=M[U];g.value.x=D*m,g.value.y=D,w.instanceCount=D*m+O*v,b.visible=w.instanceCount>0,R.tris=w.instanceCount*E,R.tiles=D+O}return{mesh:b,G:d,radius:S,count:f,state:R,update:I,dispose(){w.dispose(),y.dispose(),u.dispose()}}}function vf(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ph(s,t,{depth:e=!1,grow:n=.3,tuft:i=!1,leaf:r=!1}={}){return s.onBeforeCompile=a=>{Object.assign(a.uniforms,t),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vPadW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vPadW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`),(i||r)&&(a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0, 1.0, 0.0);"));let o=`
      vec2 pUv = (vPadW.xz - uMap.xy) * uMap.zw;
      if (textureLod(uMask, pUv, 0.0).r > 0.5) discard;
      if (textureLod(uCover, pUv, 0.0).g < ${(.5-n/4).toFixed(4)}) discard;`;a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPadW;
`+ea),e?a.fragmentShader=a.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+o):a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${o}
      float pN = texture2D(uNoise, vPadW.xz * 0.9 + vPadW.y * 0.37).b;
      diffuseColor.rgb *= ${r?"mix(0.6, 1.12, smoothstep(0.1, 1.1, vPadW.y))":`mix(0.42, 1.2, smoothstep(0.05, ${i?"0.3":"1.0"}, vPadW.y))`} * (0.82 + 0.36 * pN) * uTune2.z;
      ${i||r?"":"diffuseColor.rgb *= 0.55 + 0.9 * smoothstep(0.35, 0.75, texture2D(uNoise, vPadW.xz * 2.3 + vPadW.y * 1.7).a); if (!gl_FrontFacing) diffuseColor.rgb *= 0.28;"}`),(i||r)&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`))},s.customProgramCacheKey=()=>"fauramin-pad-"+(e?"d":"c")+n+i+r,s}function hg(s,t,e){let n=new Oe;n.name="surface.pads";let i=vf(4242),r=s.obstacles??[],a=[],o=0,l=0,c=[],h=[],d=new Hs(1,e==="low"?0:1),f=d.attributes.position,m=vf(5),u=new Map;for(let U=0;U<f.count;U++){let V=f.getX(U).toFixed(3)+f.getY(U).toFixed(3)+f.getZ(U).toFixed(3),H=u.get(V);H===void 0&&(H=.86+.28*m(),u.set(V,H)),f.setXYZ(U,f.getX(U)*H,f.getY(U)*H,f.getZ(U)*H)}for(let U=0;U<f.count;U++){let V=Math.hypot(f.getX(U),f.getY(U),f.getZ(U));d.attributes.normal.setXYZ(U,f.getX(U)/V,f.getY(U)/V,f.getZ(U)/V)}let v=Ph(new Je({color:16777215,side:ve}),t),p=Ph(new Or({depthPacking:Md,side:ve}),t,{depth:!0}),g=e==="low"?12:34,_=[],M=[],y=vf(77);for(let U=0;U<3;U++){let V=U/3*Math.PI*2+y(),H=Math.cos(V),B=Math.sin(V),Z=_.length/3,it=.8+.4*y(),j=.35+.5*y(),rt=.3;_.push(0,0,0,H*it*.5-B*rt,j*.6,B*it*.5+H*rt,H*it*.5+B*rt,j*.6,B*it*.5-H*rt,H*it,j,B*it),M.push(Z,Z+1,Z+2,Z+1,Z+3,Z+2)}let w=new _e;w.setAttribute("position",new ee(_,3)),w.setIndex(M),w.computeVertexNormals();let b=Ph(new Je({color:16777215,side:ve}),t,{leaf:!0});a.push(d,v,p,w,b);let x=new Yt,S=new Ge,E=new cn,T=new qt,R=new X,I=new X,C=new X,F=new X(0,1,0),P=new Ge,k=new Ge;for(let U of r){if(!U.bushy||!U.pad)continue;let V=[],H=e==="low"?.95:.72,B=Math.ceil(U.pad*2/H);for(let j=0;j<B;j++)for(let rt=0;rt<B;rt++){let mt=U.x-U.pad+(rt+.5+(i()-.5)*.7)*H,Mt=U.z-U.pad+(j+.5+(i()-.5)*.7)*H,st=Math.hypot(mt-U.x,Mt-U.z),ot=(.5+.3*i())*(e==="low"?1.2:1);st<(U.towerR??1.5)+ot*.55||V.push({x:mt,z:Mt,rad:ot,sy:.85+.6*i(),rot:i()*6.283,tone:i(),lift:.25+.3*i()})}if(!V.length)continue;let Z=new hn(new X(U.x,.6,U.z),U.pad*1.42+1.2);V.forEach((j,rt)=>{E.set((i()-.5)*.6,j.rot,(i()-.5)*.6),S.setFromEuler(E),R.set(j.rad,j.rad*j.sy,j.rad),I.set(j.x,j.rad*j.sy*j.lift+.12,j.z),x.compose(I,S,R),c.push({m:x.clone(),c:[.022+.02*j.tone,.075+.05*j.tone,.012+.01*j.tone]}),j.q=S.clone(),j.cy=I.y}),o+=V.length;let it=[];for(let j of V)for(let rt=0;rt<g;rt++){let mt=y()*1.25-.25,Mt=y()*Math.PI*2,st=Math.sqrt(Math.max(0,1-mt*mt));C.set(st*Math.cos(Mt),mt,st*Math.sin(Mt)),I.set(C.x*j.rad,C.y*j.rad*j.sy,C.z*j.rad).multiplyScalar(.97).applyQuaternion(j.q),I.x+=j.x,I.y+=j.cy,I.z+=j.z,I.y<.03&&(I.y=.03),C.applyQuaternion(j.q),C.y+=.9,C.normalize(),P.setFromUnitVectors(F,C),k.setFromAxisAngle(F,y()*6.283),P.multiply(k);let ot=(.15+.12*y())*(e==="low"?1.5:1.3);R.set(ot,ot,ot),x.compose(I,P,R);let Et=y(),yt=y()<.22?1:0;it.push({m:x.clone(),c:[.05+.06*Et+.07*yt,.15+.15*Et+.13*yt,.024+.014*Et+.02*yt],k:y()})}for(let j of it)h.push(j)}let A=[];for(let U of r){if(U.bushy||!U.pad)continue;let V=e==="low"?.5:.3,H=Math.ceil(U.pad*2/V);for(let B=0;B<H;B++)for(let Z=0;Z<H;Z++){let it=U.x-U.pad+(Z+i())*V,j=U.z-U.pad+(B+i())*V;Math.hypot(it-U.x,j-U.z)<(U.towerR??1.5)+1||A.push({x:it,z:j,s:.22+.2*i(),h:.16+.2*i(),rot:i()*6.283,tone:i()})}}let D=0;if(A.length){let U=new Va(1,1,5,1,!0);U.translate(0,.5,0),U.rotateX(Math.PI),U.translate(0,1,0);let V=Ph(new Je({color:16777215,side:ve}),t,{grow:.05,tuft:!0}),H=new _n(U,V,A.length),B=new Yt,Z=new Ge,it=new cn,j=new qt,rt=new X,mt=new X;A.forEach((Mt,st)=>{it.set(0,Mt.rot,0),Z.setFromEuler(it),rt.set(Mt.s,Mt.h,Mt.s),mt.set(Mt.x,0,Mt.z),B.compose(mt,Z,rt),H.setMatrixAt(st,B),j.setRGB(.1+.09*Mt.tone,.36+.16*Mt.tone,.03+.03*Mt.tone),H.setColorAt(st,j)}),H.instanceMatrix.needsUpdate=!0,H.instanceColor.needsUpdate=!0,H.receiveShadow=!0,H.frustumCulled=!1,H.name="surface.padgrass",n.add(H),D=A.length,a.push(U,V,H)}if(c.length){let U=new _n(d,v,c.length);c.forEach((V,H)=>{U.setMatrixAt(H,V.m),U.setColorAt(H,T.setRGB(V.c[0],V.c[1],V.c[2]))}),U.instanceMatrix.needsUpdate=!0,U.instanceColor.needsUpdate=!0,U.castShadow=!0,U.receiveShadow=!0,U.frustumCulled=!1,U.name="surface.bushes",U.customDepthMaterial=p,n.add(U),a.push(U)}if(h.length){let U=new _n(w,b,h.length);h.forEach((V,H)=>{U.setMatrixAt(H,V.m),U.setColorAt(H,T.setRGB(V.c[0],V.c[1],V.c[2]))}),U.instanceMatrix.needsUpdate=!0,U.instanceColor.needsUpdate=!0,U.receiveShadow=!0,U.frustumCulled=!1,U.name="surface.leaves",n.add(U),l=h.length,a.push(U)}let O={leaves:l,noCull:!1};function W(){}return{group:n,bushCount:o,leafCount:l,tuftCount:D,state:O,update:W,dispose(){for(let U of a)U.dispose?.()}}}var ug={high:{ppm:14,cropSpacing:.37,cropGrid:104,blades:7,core:3,tiles:11,lod:[22,35],coverPpm:6},low:{ppm:8,cropSpacing:.54,cropGrid:86,blades:5,core:3,tiles:8,lod:[24,38],coverPpm:4}};function dg({renderer:s,scene:t,fieldSim:e=null,fieldDef:n,quality:i="high"}){let r=ug[i]??ug.high,a=sg(),o=ig(n,2),l=eg(256),c=ng(n,o,r.coverPpm);a.uNoise.value=l,a.uCover.value=c;let h=new Rh(s,o,r.ppm,a),d=pf[n.crop]??pf.wheat,f=n.cropAngle??0,m=Math.cos(f),u=Math.sin(f);a.uCropP.value.set(d.row,m,u,1),a.uCropShape.value.set(d.height,d.size*r.cropSpacing/.37,d.lean,d.wind),a.uCropFarA.value.copy(ta(d.farA)),a.uCropFarB.value.copy(ta(d.farB)),a.uCropUnder.value.copy(ta(d.under)),a.uCropTop.value.copy(ta(d.top)),a.uCropBase.value.copy(ta(d.base)),a.uTune2.value.x=d.rowContrast;let v=Math.max(1.2,...(n.obstacles??[]).map(T=>T.towerR??1.5));a.uTune2.value.y=v+.9;let p=new Oe;p.name="surface";let g=rg(n,a);p.add(g.mesh);let _=r.cropSpacing;a.uCropP.value.x=_;let M=cg(a,{spacing:_,grid:r.cropGrid,blades:r.blades,core:r.core,tiles:r.tiles,lod:r.lod,polygon:n.polygon});p.add(M.mesh),a.uCropGrid.value.set(0,0,M.G,M.radius),a.uCrop3D.value.set(0,0,M.radius);let y=hg(n,a,i);p.add(y.group),t.add(p);let w=new X,b=new X,x=0,S=!0,E={group:p,map:h,quality:i,debug:{crop:M.state,pads:y.state},paint(T){h.add(T)},paintMany(T,{dry:R=!1}={}){let I=R?-1e3:h.time;for(let C=0;C<T.length;C++)h.add(T[C],I)},update({dt:T=0,time:R=0,camera:I,focus:C}={}){x++,h.time=R,a.uTime.value=R,h.flush(!0);let F=performance.now()*.001;a.uWind.value=F%3600,a.uPulse.value=.5+.5*Math.sin(F*5.2);let P=C?.x??0,k=C?.z??0;if(I){I.getWorldPosition(b),I.getWorldDirection(w);let A=Math.hypot(w.x,w.z),O=M.radius*.6;w.y<-.001&&A>.001?O=Math.min(O,Math.max(0,b.y)*A/-w.y):A<=.001&&(O=0),P=b.x+(A>.001?w.x/A:0)*O,k=b.z+(A>.001?w.z/A:0)*O}a.uCrop3D.value.set(P,k,M.radius),a.uCropGrid.value.x=m*P+u*k,a.uCropGrid.value.y=-u*P+m*k,I&&y.update(b),I&&S&&M.update(I,a.uCropGrid.value.x,a.uCropGrid.value.y,m,u)},reset(){h.clear(),E.setHighlight(null)},syncFromSim(){let T=e;T?.state&&h.fillFromGrid(T.state,T.nx,T.nz,T.minX,T.minZ,T.cell??.25,Math.atan2(u,m))},fillAll(){h.fillAll(Math.atan2(u,m))},setHighlight(T){let R=a.uHi.value;for(let I=0;I<gs;I++){let C=T?.[I];C?R[I].set(C.x,C.z,Math.min(7,Math.max(1.6,Math.sqrt((C.area??1)/Math.PI)*1.5+1.3)),0):R[I].set(0,0,0,0)}},tune(T={}){let R=a.uTune.value,I=a.uTune2.value;T.soilGain!==void 0&&(R.x=T.soilGain),T.cropGain!==void 0&&(R.y=T.cropGain),T.wet!==void 0&&(R.z=T.wet),T.relief!==void 0&&(R.w=T.relief),T.rowContrast!==void 0&&(I.x=T.rowContrast),T.grassGain!==void 0&&(I.z=T.grassGain),T.crop3D!==void 0&&(a.uCropP.value.w=T.crop3D?1:0,S=!!T.crop3D,S||(M.mesh.visible=!1))},stats(){return{quality:i,map:[h.w,h.h],ppm:+h.ppm.toFixed(2),strokes:h.total,flushes:h.flushes,cropInstances:M.count,cropTris:M.state.tris,cropTiles:M.state.tiles,cropRadius:M.radius,bushInstances:y.bushCount,leafInstances:y.leafCount,padTufts:y.tuftCount}},sampleDebug(T,R){try{return h.sample(T,R)}catch{return null}},dispose(){t.remove(p),g.dispose(),M.dispose(),y.dispose(),h.dispose(),l.dispose(),c.dispose()}};return E}var _f=70*Math.PI/180,Mf=[.62,-.785],fg=Math.hypot(...Mf),Jn=new X(Mf[0]/fg*Math.cos(_f),Math.sin(_f),Mf[1]/fg*Math.cos(_f)).normalize(),wf=new qt("#fff2df"),Sf=3,Ef=new qt("#d5e0ff"),pg=new qt("#a8896c"),Tf=1,Lo="#a5afda",mg="#2f74d6",gg=s=>new le().set(...s).invert(),a2=gg([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),o2=gg([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),xs=new X,yf=s=>{s=Math.min(Math.max(s,0),.98);let t=1-.983729*s,e=.0245786-.432951*s,n=-90537e-9-.238081*s;return(-e+Math.sqrt(Math.max(e*e-4*t*n,0)))/(2*t)};function xg(s,t=new qt){return t.set(s),xs.set(t.r,t.g,t.b).applyMatrix3(o2),xs.set(yf(xs.x),yf(xs.y),yf(xs.z)).applyMatrix3(a2).multiplyScalar(.6),t.setRGB(Math.max(xs.x,4e-4),Math.max(xs.y,4e-4),Math.max(xs.z,4e-4))}var bf=["r","g","b"].map(s=>(wf[s]*Sf*Jn.y+Ef[s]*Tf)/Math.PI);function te(s,t=1){let e=xg(s);return e.setRGB(e.r/bf[0]*t,e.g/bf[1]*t,e.b/bf[2]*t)}function dn(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var l2={},Ih=(s,t)=>l2[s]??=t();function c2(s,t){let e=dn(t),n=new Float32Array(s*s);for(let i=0;i<n.length;i++)n[i]=e();return n}function Js(s,t,e,n=.5){let i=[],r=1,a=0;for(let o=0;o<t;o++)i.push({n:s<<o,a:c2(s<<o,e+o*17),amp:r}),a+=r,r*=n;return(o,l)=>{let c=0;for(let{n:h,a:d,amp:f}of i){let m=(o-Math.floor(o))*h,u=(l-Math.floor(l))*h,v=Math.floor(m)%h,p=Math.floor(u)%h,g=m-Math.floor(m),_=u-Math.floor(u);g=g*g*(3-2*g),_=_*_*(3-2*_);let M=(v+1)%h,y=(p+1)%h;c+=f*((d[p*h+v]*(1-g)+d[p*h+M]*g)*(1-_)+(d[y*h+v]*(1-g)+d[y*h+M]*g)*_)}return c/a}}function Lh(s,t,e,{wrap:n=is,aniso:i=8,mips:r=!0}={}){let a=new vn(s,t,e,en,We);return a.wrapS=a.wrapT=n,a.magFilter=De,a.minFilter=r?Pn:De,a.generateMipmaps=r,a.anisotropy=i,a.needsUpdate=!0,a}function vg(){let t=Ih("noise",()=>{let e=new Uint8Array(1048576),n=52,i=dn(5),r=new Float32Array(n*n),a=new Float32Array(n*n),o=new Float32Array(n*n);for(let p=0;p<n*n;p++)r[p]=i(),a[p]=i(),o[p]=i();let l=Js(8,5,11,.6),c=Js(110,2,23,.7),h=Js(4,5,37,.5),d=new Float32Array(512*512),f=new Float32Array(512*512),m=new Float32Array(512*512),u=new Float32Array(512*512);for(let p=0;p<512;p++)for(let g=0;g<512;g++){let _=g/512,M=p/512,y=p*512+g,w=_*n,b=M*n,x=Math.floor(w),S=Math.floor(b),E=9,T=0;for(let R=-1;R<2;R++)for(let I=-1;I<2;I++){let C=(S+R+n)%n*n+(x+I+n)%n,F=x+I+r[C]-w,P=S+R+a[C]-b,k=F*F+P*P;k<E&&(E=k,T=o[C])}d[y]=l(_,M),f[y]=c(_,M),m[y]=h(_,M),u[y]=(1-Math.sqrt(E))*.62+T*.28+f[y]*.35}let v=(p,g)=>{let _=0,M=0;for(let y of p)_+=y;_/=p.length;for(let y of p)M+=(y-_)**2;M=Math.sqrt(M/p.length);for(let y=0;y<p.length;y++)e[y*4+g]=Math.max(0,Math.min(255,128+(p[y]-_)/M*48))};return v(u,0),v(d,1),v(f,2),v(m,3),e});return Lh(t,512,512)}function _g(s,t,e,n){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d",{willReadFrequently:!0});r.fillStyle=`rgb(${e},0,0)`,r.fillRect(0,0,s,t),n(r);let a=r.getImageData(0,0,s,t).data,o=new Uint8Array(s*t*4);for(let l=0;l<t;l++)for(let c=0;c<s;c++){let h=((t-1-l)*s+c)*4,d=(l*s+c)*4;o[h]=o[h+1]=o[h+2]=a[d],o[h+3]=a[d+1]}return o}var Do=s=>`rgb(${Math.max(0,Math.min(255,s|0))},255,0)`;function yg(){let s=Ih("leaf",()=>_g(512,256,150,t=>{let e=dn(77);t.save(),t.beginPath(),t.rect(0,0,254,256),t.clip();for(let n=0;n<330;n++){let i=e()*6.283,r=Math.sqrt(e())*(92+26*Math.sin(i*5+1)),a=128+Math.cos(i)*r,o=128+Math.sin(i)*r;t.save(),t.translate(a,o),t.rotate(e()*6.283),t.fillStyle=Do(95+n/330*90+e()*70),t.beginPath(),t.ellipse(0,0,11+e()*6,5+e()*3,0,0,7),t.fill(),t.restore()}t.restore(),t.fillStyle="rgb(255,255,0)",t.fillRect(256,0,256,256)}));return Lh(s,512,256,{wrap:xn,aniso:4})}function bg(){let s=Ih("tuft",()=>_g(512,512,140,t=>{let e=dn(31);t.lineCap="round";for(let n of[128,384]){t.save(),t.beginPath(),t.rect(n-126,2,252,252),t.clip();let i=n>200,r=i?11:10;for(let a=0;a<r;a++){let o=a*2.4+e()*.5,l=Math.sqrt((a+.3)/r)*88,c=n+Math.cos(o)*l,h=128+Math.sin(o)*l,d=e()*90,f=(i?20:25)+e()*14;for(let m=0;m<17;m++){let u=m/17,v=e()*6.283,p=i?f*(.55+e()*.75)*(1-u*.4):13+e()*14,g=i?0:f*Math.sqrt(e())*1.15,_=e()*6.283,M=c+Math.cos(_)*g,y=h+Math.sin(_)*g;t.strokeStyle=Do(40+d+u*95+e()*45),t.lineWidth=i?5:8+e()*5,t.beginPath(),t.moveTo(M,y),t.lineTo(M+Math.cos(v)*p,y+Math.sin(v)*p),t.stroke()}}t.restore()}t.translate(0,256),t.save(),t.beginPath(),t.rect(2,0,252,256),t.clip();for(let n=0;n<74;n++){let i=34+e()*188,r=120+e()*100,a=(e()-.5)*60+(i-128)*.22,o=n/74;t.strokeStyle=Do(70+o*80+e()*30),t.lineWidth=3+e()*3,t.beginPath(),t.moveTo(i,256),t.quadraticCurveTo(i,256-r*.6,i+a,256-r),t.stroke(),t.strokeStyle=Do(135+o*80+e()*50),t.lineWidth=8+e()*5;let l=i+a,c=256-r;t.beginPath(),t.moveTo(l,c),t.lineTo(l+a*.22,Math.max(8,c-20-e()*12)),t.stroke()}t.restore(),t.save(),t.beginPath(),t.rect(258,0,252,256),t.clip();for(let n=0;n<80;n++){let i=300+e()*168,r=70+e()*150,a=(e()-.5)*120+(i-384)*.4,o=n/80;t.fillStyle=Do(90+o*100+e()*50);let l=5+e()*5;t.beginPath(),t.moveTo(i-l,256),t.quadraticCurveTo(i-l*.5,256-r*.7,i+a,256-r),t.quadraticCurveTo(i+l,256-r*.6,i+l,256),t.fill()}t.restore()}));return Lh(s,512,512,{wrap:xn,aniso:4})}function Mg(){let i=Ih("cloud",()=>{let r=new Uint8Array(1310720),a=Js(4,5,91,.6),o=Js(4,5,191,.6),l=dn(1234);for(let c=0;c<8;c++){let h=c>=5,d=h?12:17,f=[],m=c%4*256,u=(c>>2)*160;for(let v=0;v<d;v++){let p=l()*2-1,g=1-Math.abs(p)**1.7,_=(h?9:12)+g*(h?14:24)*(.5+l()*.6);f.push([128+p*(h?88:74),48+(h?3:8)*l()+l()*g*(h?12:42),_])}for(let v=0;v<160;v++)for(let p=0;p<256;p++){let g=p/256*.8+c*.137,_=v/160*.5+c*.31,M=p+(a(g,_)-.5)*46,y=v+(o(g,_)-.5)*38,w=0,b=0,x=0;for(let[F,P,k]of f){let A=(M-F)/k,D=(y-P)/k,O=1-A*A-D*D;if(O>-.35){let W=Math.max(0,O+.35);w=Math.max(w,W);let U=W*W*W;b+=U*(.5+.5*Math.max(-1,Math.min(1,D*1.1-A*.25))),x+=U}}let S=Math.max(0,Math.min(1,(y-34)/16)),E=Math.max(0,Math.min(1,w*1.9-.12))*S,T=Math.max(0,Math.min(1,(y-40)/60)),R=x>0?.55*(b/x)+.45*T:0,I=Math.min(1,p/12,(255-p)/12,v/8,(159-v)/8),C=((u+v)*1024+m+p)*4;r[C]=r[C+1]=r[C+2]=Math.min(255,(R*1.05+(o(g*2.3,_*2.3)-.5)*.35)*255|0)<0?0:Math.max(0,Math.min(255,(R*1.05+(o(g*2.3,_*2.3)-.5)*.35)*255)),r[C+3]=E*E*(3-2*E)*I*255}}return r});return Lh(i,1024,320,{wrap:xn,aniso:1})}var na={grass:0,wheat:1,ripe:2,orange:3,soil:4,village:5,green:6,stubble:7,wood:8},Ce=1536,jn=1024,wg=[["#45662c","#83a148"],["#976638","#d3a963"],["#8a5019","#d2943a"],["#9a4f2d","#de9060"],["#231a18","#4b3a33"],["#6a8042","#a9a486"],["#4f7a2a","#93bd4e"],["#a98a55","#dcc48e"],["#2c4f22","#56803a"]];function h2(s,t,e){let n=1e12,i=1;for(let r=0,a=s.length-1;r<s.length;a=r++){let o=s[a][0]-s[r][0],l=s[a][1]-s[r][1],c=t-s[r][0],h=e-s[r][1],d=Math.max(0,Math.min(1,(c*o+h*l)/(o*o+l*l))),f=c-o*d,m=h-l*d;n=Math.min(n,f*f+m*m);let u=e>=s[r][1],v=e<s[a][1],p=o*h>l*c;(u&&v&&p||!u&&!v&&!p)&&(i=-i)}return i*Math.sqrt(n)}function Sg(s){let t=s.polygon,e=t.map(P=>P[0]),n=t.map(P=>P[1]),i=Math.min(...e),r=Math.max(...e),a=Math.min(...n),o=Math.max(...n),l=s.scenery,c=l.neighbours,h=dn([...s.id].reduce((P,k)=>P*31+k.charCodeAt(0),7)),d=[],f=(i+r)/2,m=9,u=(P,k,A,D,O)=>{let W=[];for(let U=0;U<P.length;U++){let V=P[U],H=P[(U+1)%P.length],B=(V[0]*k+V[1]*A-D)*O,Z=(H[0]*k+H[1]*A-D)*O;if(B<=0&&W.push(V),B*Z<0){let it=B/(B-Z);W.push([V[0]+(H[0]-V[0])*it,V[1]+(H[1]-V[1])*it])}}return W},v=P=>k=>{let A={type:na[P]??0,tint:h(),ang:h(),poly:k};return d.push(A),{leaf:A}},p=(P,k,A,D,O,W=!1)=>U=>{let V=u(U,P,k,A,1),H=u(U,P,k,A,-1);return{nx:P,nz:k,d:A,hid:W,a:D(V),b:O(H)}},g=(P,k,A,D)=>p(1,0,P,k,A,D),_=(P,k,A,D)=>p(0,1,P,k,A,D),M=["wheat","wheat","ripe","orange","soil","soil","grass","green","stubble","wheat","wood"],y=P=>k=>{let A=1e9,D=-1e9,O=1e9,W=-1e9,U=0,V=0;for(let[yt,zt]of k)A=Math.min(A,yt),D=Math.max(D,yt),O=Math.min(O,zt),W=Math.max(W,zt),U+=yt,V+=zt;if(k.length<3)return v("grass")(k);U/=k.length,V/=k.length;let H=D-A,B=W-O,Z=Math.hypot(U,V),it=150+Z*.22+h()*130;if(Math.max(H,B)<it)return v(P??M[h()*M.length|0])(k);let j=(h()-.5)*.34,rt=Math.cos(j),mt=Math.sin(j),Mt=.36+h()*.28,st,ot,Et;return H>B?(st=rt,ot=mt,Et=(A+H*Mt)*rt+V*mt):(st=-mt,ot=rt,Et=-U*mt+(O+B*Mt)*rt),p(st,ot,Et,y(),y())(k)},w=[],b,x=(P,k,A,D,O)=>w.push({axis:P,pos:k,a:A,b:D,w:O}),S=c.north,E=c.south,T=g(r+130,_(a-215,y(),v(S)),y()),R=g(r+185,v(c.east),y());if(l.trackSide==="west"){let P=i-3,k=o+m+6;x(0,P,-Ce,Ce,2),x(1,k,-Ce,P,2.7),x(1,a-232,-Ce,Ce,2.6),x(1,o+190,P,Ce,2.4),b=g(P,_(a-62,_(a-150,y(),g(P-90,v("grass"),v("wood"))),_(k,g(i-290,y(),v(c.west)),g(P-170,y(),_(o+190,v(E==="grass"?"wheat":"soil"),y())))),_(a-2.4,T,_(o+m-1.5,R,_(o+190,g(r+70,v(E),y()),g(r+160,v("soil"),y())))))}else{let P=o+m+3;x(1,P,-Ce,Ce,2),x(0,i-16,P,Ce,2.5),x(0,r+200,-Ce,Ce,2.4),x(1,a-240,-Ce,Ce,2.6),b=_(P,_(a-2.4,g(i-40,y(),T),_(o+2,g(f,g(i-210,y(),v(c.west)),g(r+200,v(c.east),y()),!0),v("grass"))),g(i-16,g(i-220,y(),v("ripe")),_(P+180,g(r+90,v(E),v("soil")),y())))}let I=b([[-Ce,-Ce],[Ce,-Ce],[Ce,Ce],[-Ce,Ce]]),C=(P,k)=>{let A=I,D=1e9;for(;!A.leaf;){let O=A.nx*P+A.nz*k-A.d;A.hid||(D=Math.min(D,Math.abs(O))),A=O<0?A.a:A.b}return C.d=D,A.leaf};return{def:s,poly:t,x0:i,x1:r,z0:a,z1:o,headZ:o,H:m,leaves:d,roads:w,find:C,roadDist:(P,k)=>{let A=1e9;for(let D of w){let O=D.axis?k:P,W=D.axis?P:k,U=Math.max(D.a-W,W-D.b,0);A=Math.min(A,Math.hypot(O-D.pos,U)-D.w)}return A},dist:(P,k)=>h2(t,P,k)}}var Eg=s=>`
#define NP ${s.poly.length}
#define NR ${s.roads.length}
uniform sampler2D uLandA, uLandD, uNoise; uniform vec2 uPoly[NP]; uniform vec4 uRoad[NR]; uniform float uRoadW[NR]; uniform vec4 uHead; uniform vec3 uLo[9], uHi[9]; uniform float uTime;
float polyD(vec2 p){ float d=1e12,s=1.; for(int i=0;i<NP;i++){ int j=i==0?NP-1:i-1; vec2 e=uPoly[j]-uPoly[i],w=p-uPoly[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=uPoly[i].y,p.y<uPoly[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
float roadD(vec2 p){ float d=1e4; for(int i=0;i<NR;i++){ vec4 r=uRoad[i]; vec2 q=r.x<.5?p:p.yx; float al=max(max(r.z-q.y,q.y-r.w),0.),e=length(vec2(q.x-r.y,al))-uRoadW[i],k=9.,h=max(k-abs(d-e),0.)/k; d=min(d,e)-h*h*k*.25; } return d; }
vec2 landUV(vec2 p){ return p/${(2*Ce).toFixed(1)}+.5; }
`,u2=`
varying vec3 vW; float gH = 0.;
uniform vec3 uDirt, uDirtLo, uVerge, uVergeLo; uniform float uTuft; uniform vec3 uTuftC;
vec3 groundColor(vec2 p, float dist){
  vec4 a = texture2D(uNoise, p*.0427), b = texture2D(uNoise, mat2(.8,-.6,.6,.8)*p*.0157+.37), m = texture2D(uNoise, p*.0031);
  float dp = polyD(p), dr = roadD(p); vec4 la = texture2D(uLandA, landUV(p)); int t = int(la.r*255.+.5);
  float dq = texture2D(uLandD, landUV(p)).r*25.5, ed = (b.g-.5)*1.5+(a.g-.5)*1.1, px = max(fwidth(p.x)+fwidth(p.y),.02), pr = clamp(fwidth(dr),.03,3.), pq = clamp(fwidth(dq),.03,3.), pp = clamp(fwidth(dp),.03,3.);
  if(max(abs(p.x),abs(p.y))>${(Ce-8).toFixed(1)}) { t=0; dq=20.; }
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
`;function Tg({layout:s,tex:t,quality:e,shared:n}){let i=new Uint8Array(jn*jn*4),r=new Uint8Array(jn*jn),a=2*Ce/jn;for(let x=0;x<jn;x++)for(let S=0;S<jn;S++){let E=(S+.5)*a-Ce,T=(x+.5)*a-Ce,R=s.find(E,T),I=x*jn+S;i[I*4]=R.type,i[I*4+1]=R.tint*255,i[I*4+2]=R.ang*255,i[I*4+3]=255,r[I]=Math.min(255,s.find.d*10)}let o=new vn(i,jn,jn),l=new vn(r,jn,jn,us);o.needsUpdate=l.needsUpdate=!0,l.minFilter=l.magFilter=De,o.minFilter=o.magFilter=Te;let c={uLandA:{value:o},uLandD:{value:l},uNoise:{value:t.noise},uPoly:{value:s.poly.map(x=>new Ut(...x))},uRoad:{value:s.roads.map(x=>new ne(x.axis,x.pos,x.a,x.b))},uRoadW:{value:s.roads.map(x=>x.w)},uHead:{value:new ne(s.headZ,s.H,s.x0-1.5,0)},uLo:{value:wg.map(x=>te(x[0]))},uHi:{value:wg.map(x=>te(x[1]))},uTime:n.uTime,uDirt:{value:te("#d2b6ae")},uDirtLo:{value:te("#9b7f78")},uVerge:{value:te("#b4b47c")},uVergeLo:{value:te("#5f7d3c")},uTuft:{value:e==="high"?1:.6},uTuftC:n.uTuftC,uGain:{value:.93}},h=(x,S)=>new Ut(x,S),d=420,f=3400,m=[],u=[],v=-.06,p=s.poly.map((x,S)=>{let E=s.poly.length,T=s.poly[(S+E-1)%E],R=s.poly[(S+1)%E],I=T[0]-x[0],C=T[1]-x[1],F=R[0]-x[0],P=R[1]-x[1],k=Math.hypot(I,C),A=Math.hypot(F,P);return h(x[0]+(I/k+F/A)*.3,x[1]+(C/k+P/A)*.3)}),g=(x,S)=>{let E=m.length/3,T=Yn.triangulateShape(x,[S]);for(let I of[...x,...S])m.push(I.x,v,I.y);let R=[...x,...S];for(let[I,C,F]of T)(R[C].x-R[I].x)*(R[F].y-R[I].y)-(R[C].y-R[I].y)*(R[F].x-R[I].x)>0?u.push(E+I,E+F,E+C):u.push(E+I,E+C,E+F)},_=x=>[h(-x,-x),h(x,-x),h(x,x),h(-x,x)],M=Yn.isClockWise(p)?p:p.slice().reverse();g(_(d),M),g(_(f),_(d).reverse());let y=new _e;y.setAttribute("position",new ee(m,3)),y.setAttribute("normal",new ee(m.map((x,S)=>S%3===1?1:0),3)),y.setIndex(u);let w=new Je;w.userData.u=c,w.onBeforeCompile=x=>{Object.assign(x.uniforms,c),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+Eg(s)+u2).replace("#include <color_fragment>","diffuseColor.rgb = groundColor(vW.xz, length(vViewPosition));").replace("#include <normal_fragment_maps>","{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gd=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gd); }")},w.customProgramCacheKey=()=>"land"+s.poly.length+"_"+s.roads.length;let b=new me(y,w);return b.receiveShadow=!0,b.name="world-ground",b.renderOrder=2,{mesh:b,uniforms:c,dispose(){y.dispose(),w.dispose(),o.dispose(),l.dispose()}}}function Ag({layout:s,tex:t,quality:e,shared:n,land:i}){let r=e==="high",a=r?106e3:23e3,o=r?104:88,l=new _e,c=[],h=[],d=[];for(let V=0;V<2;V++){let H=V?0:1,B=V?1:0,Z=V*4;for(let[it,j]of[[-1,0],[1,0],[1,1],[-1,1]])c.push(it*H,j,it*B),h.push(it*.5+.5,j);d.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}for(let[V,H]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.push(V*1.2,.72+V*.2+H*.14,H*1.2),h.push(V*.5+.5,H*.5+1.5);d.push(8,10,9,8,11,10),l.setAttribute("position",new ee(c,3)),l.setAttribute("normal",new ee(c.map((V,H)=>H%3===1?1:0),3)),l.setAttribute("uv",new ee(h,2)),l.setIndex(d),n.uTuftC.value.z=o;let m=(()=>{let V=new Je({map:t.tuft,alphaTest:.4,side:ve});return V.onBeforeCompile=H=>{Object.assign(H.uniforms,i.uniforms,V.userData.tiles),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
`+Eg(s)+`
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
      vec3 transformed=vec3(tp.x+(position.x*cc-position.z*ss)*sz+sw, position.y*ht-.08, tp.y+(position.x*ss+position.z*cc)*sz+sw*.6);`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); diffuseColor=vec4(vC*(.12+tx.r*1.25), tx.a*(1.+max(0.,log2(max(length(dFdx(vMapUv*vec2(512.))),length(dFdy(vMapUv*vec2(512.)))))) *(vMapUv.x<.5&&vMapUv.y>.5?.13:.3)));").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},V.customProgramCacheKey=()=>"tufts2"+e+s.poly.length+"_"+s.roads.length,V})(),u=r?11:8,v=.45,p=r?[24,40]:[20,32];i.uniforms.uTuftLod={value:new X(p[0],p[1],v)};let g=Math.floor(a/(u*u)),_=Math.floor(g*v);i.uniforms.uTuftLod.value.z=_/g;let M=new Float32Array(196),y=new Float32Array(196),w={value:new ne(_,g,u,0)},b=new Hn;for(let V of["position","normal","uv"])b.setAttribute(V,l.attributes[V]);b.setIndex(l.index),b.instanceCount=0,m.userData.tiles={uTiles:{value:M},uTileP:w};let x=new me(b,m);x.frustumCulled=!1,x.receiveShadow=!0,x.matrixAutoUpdate=!1,x.visible=!1,x.name="world-tufts";let S=[];for(let V=0;V<u*u;V++)S.push({id:V,x0:V%u/u*o,y0:Math.floor(V/u)/u*o});let E=new Zn,T=new Yt,R=new hn,I=new X,C=V=>V-o*Math.floor(V/o+.5),F=o/u,P=o*.5,k={tris:0,tiles:0,noCull:!1},A=[Math.min(...s.poly.map(V=>V[0])),Math.min(...s.poly.map(V=>V[1])),Math.max(...s.poly.map(V=>V[0])),Math.max(...s.poly.map(V=>V[1]))],D=(V,H,B,Z)=>{for(let it=0;it<s.poly.length;it++){let j=s.poly[it];if(j[0]>V&&j[0]<H&&j[1]>B&&j[1]<Z)return!0}return!1},O=s.poly,W=(V,H)=>{let B=!1;for(let Z=0,it=O.length-1;Z<O.length;it=Z++){let[j,rt]=O[Z],[mt,Mt]=O[it];rt>H!=Mt>H&&V<(mt-j)*(H-rt)/(Mt-rt)+j&&(B=!B)}return B};function U(V){V.updateMatrixWorld(),T.copy(V.matrixWorld).invert().premultiply(V.projectionMatrix),E.setFromProjectionMatrix(T),V.getWorldPosition(I);let H=n.uTuftC.value.x,B=n.uTuftC.value.y,Z=0,it=0;for(let j of S){let rt=C(j.x0-H),mt=C(j.y0-B),Mt=!1,st=1e9;for(let ot=0;ot<2;ot++)for(let Et=0;Et<2;Et++){let yt=Math.max(rt-ot*o,-P),zt=Math.min(rt-ot*o+F,P),Lt=Math.max(mt-Et*o,-P),Ft=Math.min(mt-Et*o+F,P);if(zt<=yt||Ft<=Lt)continue;let Bt=Math.max(yt,Math.min(0,zt)),nt=Math.max(Lt,Math.min(0,Ft));if(Bt*Bt+nt*nt>P*P)continue;let ft=H+yt,St=H+zt,vt=B+Lt,_t=B+Ft,G=.8;R.center.set((ft+St)/2,.4,(vt+_t)/2),R.radius=Math.hypot(St-ft,_t-vt)/2+1.8,E.intersectsSphere(R)&&(ft-G>A[0]&&St+G<A[2]&&vt-G>A[1]&&_t+G<A[3]&&W(ft-G,vt-G)&&W(St+G,vt-G)&&W(St+G,_t+G)&&W(ft-G,_t+G)&&!D(ft-G,St+G,vt-G,_t+G)||(Mt=!0,st=Math.min(st,R.center.distanceTo(I)-R.radius)))}k.noCull&&(Mt=!0,st=0),Mt&&(st>p[1]?y[it++]=j.id:M[Z++]=j.id)}for(let j=0;j<it;j++)M[Z+j]=y[j];w.value.w=Z,b.instanceCount=Z*g+it*_,x.visible=b.instanceCount>0,k.tris=b.instanceCount*6,k.tiles=Z+it}return{mesh:x,state:k,update:U,dispose(){b.dispose(),l.dispose(),m.dispose()}}}var js=s=>{let t=new qt(s);return t.convertLinearToSRGB(),t};function Rg({tex:s,quality:t,shared:e}){let n=new Oe;n.name="world-sky";let i=new to(1,32,24,0,Math.PI*2,0,Math.PI*.56),r=new ke({side:un,depthWrite:!1,toneMapped:!1,uniforms:{uH:{value:js(Lo)},uL:{value:js("#7fa6ea")},uM:{value:js("#4f92e6")},uZ:{value:js(mg)},uNoise:{value:s.noise},uTime:e.uTime,uSun:{value:Jn}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*500.),1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }",fragmentShader:`varying vec3 vD; uniform vec3 uH,uL,uM,uZ,uSun; uniform sampler2D uNoise; uniform float uTime;
    void main(){ vec3 d=normalize(vD); float e=max(d.y,0.); vec3 c=mix(uH,uL,smoothstep(0.,.06,e)); c=mix(c,uM,smoothstep(.035,.2,e)); c=mix(c,uZ,smoothstep(.2,.95,e));
      vec2 q=d.xz/(e+.12); vec2 w=vec2(q.x*.8+q.y*.6,-q.x*.6+q.y*.8); float t=uTime*.0006;
      float s=texture2D(uNoise,w*vec2(.05,.21)+vec2(t,.13)).g*.55+texture2D(uNoise,w*vec2(.11,.62)+vec2(t*1.7,.4)).a*.3+texture2D(uNoise,w*vec2(.34,1.7)).g*.15, k=texture2D(uNoise,q*.045+.21+t*.5).a;
      float ci=smoothstep(.5,.78,s)*smoothstep(.45,.66,k)*smoothstep(.02,.1,e); c=mix(c,vec3(.86,.89,.97),ci*.42);
      c+=vec3(1.,.93,.8)*(pow(max(dot(d,uSun),0.),900.)*1.2+pow(max(dot(d,uSun),0.),24.)*.13);
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }`}),a=new me(i,r);a.frustumCulled=!1,a.renderOrder=5,n.add(a);let o=t==="high"?150:96,l=dn(4242),c=new Float32Array(o*4),h=new Float32Array(o*4);for(let u=0;u<o;u++){let v=u/o,p=v<.42?.03+l()*.09:v<.86?.1+l()*.24:.4+l()*.75,g=p<.13,_=(g?.022+p*.16:.036+l()*.05)*(.7+l()*.7);c.set([l()*6.283,p,_,g?5+(l()*3|0):l()*5|0],u*4),h.set([.78+l()*.22,(g?.52:.8)+l()*.25,l()<.5?-1:1,l()],u*4)}let d=new Hn;d.setAttribute("position",new ee([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),d.setIndex([0,1,2,0,2,3]),d.setAttribute("aA",new wi(c,4)),d.setAttribute("aB",new wi(h,4)),d.instanceCount=o;let f=new ke({transparent:!0,side:ve,depthWrite:!1,toneMapped:!1,uniforms:{uMap:{value:s.cloud},uTime:e.uTime,uTop:{value:js("#f3edf6")},uBase:{value:js("#a7a2cf")},uHaze:{value:js("#d3b6cf")}},vertexShader:`attribute vec4 aA,aB; varying vec2 vU; varying vec4 vB; varying float vE; uniform float uTime; void main(){ float az=aA.x+uTime*.0011*(.7+.6*aB.w), el=aA.y; vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el)), r=vec3(-sin(az),0.,cos(az)), u=cross(d,r); if(u.y<0.)u=-u;
      vec3 p=d+(r*position.x*aB.z+u*position.y*.625*aB.y)*aA.z; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*(p*500.),1.); gl_Position=q; gl_Position.z=q.w*.999998; vec2 c=vec2(mod(aA.w,4.),floor(aA.w/4.)); vU=(c+position.xy*.5+.5)*vec2(.25,.5); vB=aB; vE=el; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTop,uBase,uHaze; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ vec4 t=texture2D(uMap,vU); vec3 c=mix(uBase,uTop,smoothstep(.12,.72,t.r)); float h=1.-smoothstep(.03,.17,vE); c=mix(c,uHaze,h*.55); gl_FragColor=vec4(c,t.a*vB.x*(1.-.25*h)); }"}),m=new me(d,f);return m.frustumCulled=!1,m.renderOrder=-5,n.add(m),{group:n,dispose(){i.dispose(),r.dispose(),d.dispose(),f.dispose()}}}var Ne=new X,Qn=new X,Li=new X,Pe=new X,Dh=new X,kh=[.75,.5],kn=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.f=[],this.i=[]}get count(){return this.p.length/3}vert(t,e,n,i,r,a,o,l=kh[0],c=kh[1],h=0){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o.r,o.g,o.b),this.u.push(l,c),this.f.push(h),this.count-1}quad(t,e,n,i,r){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Qn.set(i[0]-t[0],i[1]-t[1],i[2]-t[2]),Pe.crossVectors(Ne,Qn).normalize();let a=this.count;for(let o of[t,e,n,i])this.vert(...o,Pe.x,Pe.y,Pe.z,r);this.i.push(a,a+1,a+2,a,a+2,a+3)}tri(t,e,n,i){Ne.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Qn.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]),Pe.crossVectors(Ne,Qn).normalize();let r=this.count;for(let a of[t,e,n])this.vert(...a,Pe.x,Pe.y,Pe.z,i);this.i.push(r,r+1,r+2)}box(t,e,n,i,r,a,o,l=0,c=o){let h=Math.cos(l),d=Math.sin(l),f=(m,u,v)=>{let p=m*i/2,g=v*a/2;return[t+p*h+g*d,e+u*r,n-p*d+g*h]};this.quad(f(-1,0,1),f(1,0,1),f(1,1,1),f(-1,1,1),o),this.quad(f(1,0,-1),f(-1,0,-1),f(-1,1,-1),f(1,1,-1),o),this.quad(f(1,0,1),f(1,0,-1),f(1,1,-1),f(1,1,1),o),this.quad(f(-1,0,-1),f(-1,0,1),f(-1,1,1),f(-1,1,-1),o),this.quad(f(-1,1,1),f(1,1,1),f(1,1,-1),f(-1,1,-1),c)}house(t,e,n,i,r,a,o,l,c,h=0){let d=Math.cos(h),f=Math.sin(h),m=.5,u=(_,M,y)=>[t+_*d+y*f,e+M,n-_*f+y*d],v=i/2,p=a/2;this.quad(u(-v,0,p),u(v,0,p),u(v,r,p),u(-v,r,p),l),this.quad(u(v,0,-p),u(-v,0,-p),u(-v,r,-p),u(v,r,-p),l),this.quad(u(v,0,p),u(v,0,-p),u(v,r,-p),u(v,r,p),l),this.quad(u(-v,0,-p),u(-v,0,p),u(-v,r,p),u(-v,r,-p),l),this.tri(u(v,r,p),u(v,r,-p),u(v,r+o,0),l),this.tri(u(-v,r,-p),u(-v,r,p),u(-v,r+o,0),l);let g=o/p*m;this.quad(u(-v-m,r-g,p+m),u(v+m,r-g,p+m),u(v+m,r+o+.05,0),u(-v-m,r+o+.05,0),c),this.quad(u(v+m,r-g,-p-m),u(-v-m,r-g,-p-m),u(-v-m,r+o+.05,0),u(v+m,r+o+.05,0),c)}lathe(t,e,n,i,r=16,a=!0){for(let o=0;o<i.length-1;o++){let[l,c]=i[o],[h,d]=i[o+1],f=i[o][2],m=l-h,u=d-c,v=Math.hypot(m,u)||1,p=m/v,g=u/v,_=this.count;for(let M=0;M<=r;M++){let y=M/r*Math.PI*2,w=Math.cos(y),b=Math.sin(y);this.vert(t+w*l,e+c,n+b*l,w*g,p,b*g,f),this.vert(t+w*h,e+d,n+b*h,w*g,p,b*g,f)}for(let M=0;M<r;M++){let y=_+M*2;this.i.push(y,y+1,y+3,y,y+3,y+2)}}if(a){let[o,l,c]=i[i.length-1];if(o>.01){let h=this.vert(t,e+l,n,0,1,0,c??i[i.length-2][2]);for(let d=0;d<=r;d++){let f=d/r*Math.PI*2;this.vert(t+Math.cos(f)*o,e+l,n+Math.sin(f)*o,0,1,0,c??i[i.length-2][2])}for(let d=0;d<r;d++)this.i.push(h,h+2+d,h+1+d)}}}tube(t,e,n,i,r,a=5){Li.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),Dh.set(Math.abs(Li.y)>.9?1:0,Math.abs(Li.y)>.9?0:1,0),Ne.crossVectors(Dh,Li).normalize(),Qn.crossVectors(Li,Ne);let o=this.count;for(let l=0;l<=a;l++){let c=l/a*Math.PI*2,h=Math.cos(c),d=Math.sin(c);Pe.set(Ne.x*h+Qn.x*d,Ne.y*h+Qn.y*d,Ne.z*h+Qn.z*d),this.vert(t[0]+Pe.x*n,t[1]+Pe.y*n,t[2]+Pe.z*n,Pe.x,Pe.y,Pe.z,r),this.vert(e[0]+Pe.x*i,e[1]+Pe.y*i,e[2]+Pe.z*i,Pe.x,Pe.y,Pe.z,r)}for(let l=0;l<a;l++){let c=o+l*2;this.i.push(c,c+2,c+1,c+1,c+2,c+3)}}blob(t,e,n,i,r,a,o,l,c=1,h=.12,d=Math.random,f=0){let m=new Hs(1,c),u=m.attributes.position,v=new Map,p=new qt;for(let g=0;g<u.count;g++){Ne.fromBufferAttribute(u,g);let _=`${Ne.x.toFixed(3)},${Ne.y.toFixed(3)},${Ne.z.toFixed(3)}`,M=v.get(_);if(M===void 0){let y=1+(d()-.5)*2*h;Pe.set(Ne.x/i,Ne.y/r,Ne.z/a).normalize(),p.copy(o).lerp(l,Math.max(0,Math.min(1,Pe.y*.5+.5))),M=this.vert(t+Ne.x*i*y,e+Ne.y*r*y,n+Ne.z*a*y,Pe.x,Pe.y,Pe.z,p,kh[0],kh[1],f),v.set(_,M)}this.i.push(M)}m.dispose()}card(t,e,n,i,r,a,o,l,c,h,d,f,m,u,v){Li.set(i,r,a).normalize(),Dh.set(Math.abs(Li.y)>.9?1:0,Math.abs(Li.y)>.9?0:1,0),Ne.crossVectors(Dh,Li).normalize(),Qn.crossVectors(Li,Ne);let p=Math.cos(l)*o,g=Math.sin(l)*o,_=this.count;for(let[M,y,w,b]of[[-1,-1,d,f],[1,-1,m,f],[1,1,m,u],[-1,1,d,u]]){let x=M*p-y*g,S=M*g+y*p;this.vert(t+Ne.x*x+Qn.x*S,e+Ne.y*x+Qn.y*S,n+Ne.z*x+Qn.z*S,c[0],c[1],c[2],h,w,b,v)}this.i.push(_,_+1,_+2,_,_+2,_+3)}build(){let t=new _e;return t.setAttribute("position",new ee(this.p,3)),t.setAttribute("normal",new ee(this.n,3)),t.setAttribute("color",new ee(this.c,3)),t.setAttribute("uv",new ee(this.u,2)),t.setAttribute("aFlag",new ee(this.f,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}};var ia=te("#7a5c4c",1.1),Nh=te("#4b382f"),Pg=[.004,.004,.496,.996];function sa(s,t,e,n,i,r,a,o=1,l=.72,c=0){let h=e.reduce((m,u)=>m+u[3]*u[4],0),d=new qt,f=new X;for(let[m,u,v,p,g]of e){s.blob(m,u,v,p*l,g*l,p*l,r,a,c,.1,t,o);let _=Math.max(3,Math.round(n*p*g/h));for(let M=0;M<_;M++){let y=(M+.5)/_*2-1,w=M*2.39996+t()*.6,b=Math.sqrt(1-y*y),x=b*Math.cos(w),S=b*Math.sin(w),E=y,T=i*(.75+t()*.5);f.set(x/p,E/g,S/p).normalize();let R=Math.max(0,Math.min(1,E*.55+.5+(t()-.5)*.3));d.copy(r).lerp(a,R).multiplyScalar(1.45),f.y+=.35,f.normalize(),s.card(m+x*p*.84,u+E*g*.84,v+S*p*.84,x+(t()-.5)*1.1,E+(t()-.5)*1.1+.25,S+(t()-.5)*1.1,T,t()*6.28,[f.x,f.y,f.z],d,...Pg,o)}}}var Fh=(s,t,e=.1)=>{let n=te("#1e2a18",.55);for(let i=0;i<2;i++)s.card(i*.8,e+i*.01,i*.5,0,1,0,t,i*1.1,[0,1,0],n,...Pg,2)};function Af(s,t,e=0){let n=dn(s),i=new kn,r=te("#26381a"),a=te("#6d8238");if(t==="vfar")return i.tube([0,-.2,0],[.2,5,0],.34,.2,Nh,3),sa(i,n,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],7,3.4,r,a,1,.8),Fh(i,6.2,.22),i.build();if(t==="far")return i.tube([0,-.2,0],[.2,5,0],.34,.2,Nh,3),sa(i,n,[[0,6.6,0,5,1.9],[-2.4,6,1.6,2.6,1.2]],20,2.3,r,a,1,.8),Fh(i,6.2,.22),i.build();let o=[],l=6,c=[.25,2.7,.1];i.tube([0,-.2,0],c,.42,.3,ia,6);for(let h=0;h<l;h++){let d=h/l*6.283+n()*.7,f=h===0?.6:2.5+n()*1.5,m=Math.cos(d)*f,u=Math.sin(d)*f,v=5.7+n()*1.1+(h===0?.9:0);o.push([m,v,u,2.1+n()*.8,1.05+n()*.4]),i.tube(c,[m*.8,v-.5,u*.8],.2,.07,Nh,4)}if(e===2){let h=[o[0],o[1],o[3],o[5]].map(([d,f,m,u,v])=>[d,f,m,u*1.22,v*1.12]);sa(i,n,h,44,1.95,r,a)}else sa(i,n,o,e?78:130,e?1.6:1.25,r,a);return Fh(i,5.6),i.build()}function Cg(s,t,e=!1){let n=dn(s),i=new kn,r=te("#1f431c"),a=te("#568a3a"),o=[],l=t?7:3;for(let c=0;c<l;c++){let h=c/l*6.283,d=c?.75+n()*.35:0;o.push([Math.cos(h)*d,.42+n()*.3+(c?0:.22),Math.sin(h)*d*.8,.72+n()*.28,.55+n()*.25])}return sa(i,n,o,t?e?150:250:e?12:15,t?e?.29:.225:e?.8:.72,r,a,1,.86,t&&!e?1:0),t||Fh(i,1.7,.08),i.build()}function d2(){let s=dn(8),t=new kn,e=te("#2c481d"),n=te("#7d9c40"),i=[];t.lathe(0,-.2,0,[[1.35,0,ia],[.85,.7,ia],[.68,2,ia],[.74,3.3,ia]],10,!1);let r=[[-2.6,6.2,.8],[2.7,6.4,1.2],[.6,6.6,-2.8],[-.6,6,2.9],[.3,9,.2],[-3.2,7.6,-2],[3,8,-1.9]];for(let[a,o,l]of r){let c=[a*.45,3.1+(o-3.1)*.5,l*.45];t.tube([a*.06,2.7,l*.06],c,.5,.3,ia,6),t.tube(c,[a,o,l],.3,.12,Nh,5)}for(let a=0;a<15;a++){let o=a*2.4,l=a/15,c=a<9?3.6+s()*1.3:1.9+s()*1.2,h=a<9?6.3+s()*1.7:9+s()*1.7;i.push([Math.cos(o)*c,h,Math.sin(o)*c,2+s()*.7,1.45+s()*.5])}return i.push([0,11,0,2.3,1.6],[0,8,0,3,2.2]),sa(t,s,i,1050,.72,e,n,1,.74,1),t.build()}function Ig({layout:s,tex:t,quality:e,shared:n}){let i=new Oe;i.name="world-flora";let r=e==="high",a=[],o=P=>{let k=new Je({map:t.leaf,vertexColors:!0,alphaTest:.42,side:ve});return a.push(k),k.onBeforeCompile=A=>{A.uniforms.uTime=n.uTime,A.uniforms.uCam=n.uCam,A.uniforms.uFoc=n.uFoc,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute float aFlag; uniform float uTime; varying vec3 vWP; varying float vSh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        { vec3 o=instanceMatrix[3].xyz; if(aFlag>.5&&aFlag<1.5){ float ph=o.x*.13+o.z*.17; float s=sin(uTime*1.1+ph+position.y*.4)*.6+sin(uTime*2.3+position.x*1.7+position.z*1.3+ph)*.4; transformed.xz+=s*.018*max(position.y,.3); } }`).replace("#include <project_vertex>",`mat4 iM=instanceMatrix; vec4 wp=modelMatrix*iM*vec4(transformed,1.); if(aFlag>1.5) wp.xz+=vec2(-1.35,1.7)*length(iM[1].xyz)*step(3.,length(position.xz)); vWP=wp.xyz; vSh=aFlag;
        vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying float vSh; uniform vec3 uCam,uFoc;`).replace("#include <map_fragment>",`vec4 tx=texture2D(map,vMapUv); vec2 tq=vMapUv*vec2(512.,256.); tx.a*=1.+max(0.,.5*log2(max(dot(dFdx(tq),dFdx(tq)),dot(dFdy(tq),dFdy(tq)))))*.28; diffuseColor.rgb*=vMapUv.x>.5?vec3(1.):vec3(.3+1.15*tx.r); diffuseColor.a=tx.a;
        ${P?"{ vec3 ax=uFoc+vec3(0.,1.5,0.)-uCam; float tt=dot(vWP-uCam,ax)/dot(ax,ax); float dd=length(vWP-uCam-ax*clamp(tt,0.,1.)); float k=(1.-smoothstep(4.,8.5,dd))*smoothstep(1.02,.93,tt)*step(3.2,vWP.y); float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(k*.86>ig) discard; }":""}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},k.customProgramCacheKey=()=>"leaf"+P,k},l=o(!1),c=new Yt,h=new Ge,d=new X,f=new X,m=new X(0,1,0),u=new qt,v=(P,k,A=l,D=!1,O=!1)=>{if(a.push(P),!k.length)return;let W=new Map;for(let V of k){let H=O?Math.floor((Math.atan2(V[2],V[0])/6.2832+.5)*O*.9999):0;(W.get(H)??W.set(H,[]).get(H)).push(V)}let U=[...W.values()];for(let V of U){if(!V.length)continue;let H=new _n(P,A,V.length);V.forEach(([B,Z,it,j,rt,mt,Mt,st,ot,Et],yt)=>{c.compose(d.set(B,Z,it),h.setFromAxisAngle(m,Mt),f.set(j,rt,mt)),H.setMatrixAt(yt,c),H.setColorAt(yt,u.setRGB(st,ot,Et))}),H.castShadow=D,H.receiveShadow=D,H.computeBoundingSphere(),H.frustumCulled=!0,i.add(H),a.push(H)}},p=dn(s.def.id.length*977+3),g=[[],[]],_=[],M=[],y=500,w=()=>{let P=p();return P<.12?[1.7,.8,.66]:P<.3?[1.35,.98,.8]:P<.6?[.72,.9,.72]:[1,1,1]},b=(P,k,A=1)=>{let D=s.dist(P,k);if(D<75||s.roadDist(P,k)<5||Math.max(Math.abs(P),Math.abs(k))>1500)return;A*=.85+p()*.5;let O=w(),W=.8+p()*.4,U=[P,-.06,k,A*(.9+p()*.25),A*(.9+p()*.3),A,p()*6.28,O[0]*W,O[1]*W,O[2]*W,D];(D<240?g[p()*2|0]:_).push(U)},x=(P,k,A)=>{if(s.dist(P,k)<9||s.roadDist(P,k)<2.4)return;let O=.75+p()*.5;M.push([P,-.1,k,A*(1.2+p()*.5),A*(.8+p()*.4),A,p()*6.28,O*(p()<.15?1.35:1),O,O])};for(let P of s.leaves){let k=P.poly,A=0,D=0;for(let W of k)A+=W[0]/k.length,D+=W[1]/k.length;let O=s.dist(A,D);if(P.type===na.wood){let W=k.map(H=>H[0]),U=k.map(H=>H[1]),V=O<400?8.5:14;for(let H=Math.min(...W);H<Math.max(...W);H+=V)for(let B=Math.min(...U);B<Math.max(...U);B+=V){let Z=H+(p()-.5)*V,it=B+(p()-.5)*V;s.find(Z,it)===P&&p()<.85&&b(Z,it,1.05)}}if(P.type===na.soil||P.type===na.grass||P.type===na.wheat)for(let W=0,U=p()*3|0;W<U;W++){let V=p()*k.length|0,H=.25+p()*.5;b(A+(k[V][0]-A)*H,D+(k[V][1]-D)*H,1.15)}for(let W=0;W<k.length;W++){let U=k[W],V=k[(W+1)%k.length],H=V[0]-U[0],B=V[1]-U[1],Z=Math.hypot(H,B);if(Z<24||Math.hypot((U[0]+V[0])/2,(U[1]+V[1])/2)>1480)continue;let it=s.dist((U[0]+V[0])/2,(U[1]+V[1])/2),j=p();if(j<.3&&it<620)for(let rt=0;rt<Z;rt+=2.6+p()*1.4)p()<.12&&(rt+=5+p()*14),x(U[0]+H*rt/Z+(p()-.5),U[1]+B*rt/Z+(p()-.5),.8+p()*.7);else if(j<.72){let rt=1+(p()*2.4|0),mt=it>600?12:8;for(let Mt=0;Mt<rt;Mt++)for(let st=0;st<Z;st+=mt*(.7+p()*.7)){let ot=(Mt-(rt-1)/2)*8+(p()-.5)*4;b(U[0]+H*st/Z-B/Z*ot,U[1]+B*st/Z+H/Z*ot)}}else if(j<.86)for(let rt=p()*40;rt<Z;rt+=25+p()*50)b(U[0]+H*rt/Z,U[1]+B*rt/Z,1.1)}}for(let P=0;P<(r?900:420);P++){let k=P*2.39996,A=620+640*Math.sqrt(P*.618%1),D=A+90*Math.sin(k*3),O=Math.round(k*14)/14;b(Math.cos(O+(p()-.5)*.06)*D,Math.sin(O+(p()-.5)*.06)*D,1.25)}if(s.def.scenery.neighbours.north==="village")for(let P=0;P<230;P++){let k=s.x0-3+p()*180,A=s.z0-76-p()**1.5*130;!n.blocked(k,A,7)&&(p()<.62||A>s.z0-105)&&b(k,A)}let S=(P,k)=>{for(;P.length>k;)P[p()*P.length|0]=P[P.length-1],P.pop()};g.forEach(P=>S(P,r?300:90)),S(_,r?2600:540),S(M,r?1500:400);let E=r?105:60,T=[...g[0],...g[1]];v(Af(1,"near",r?0:1),T.filter(P=>P[10]<E)),v(Af(2,"near",r?1:2),T.filter(P=>P[10]>=E)),v(Af(3,"vfar"),_,l,!1,5),v(Cg(4,!1,!r),M,l,!1,2);let R=[],I=s.def.start,C=(P,k=1)=>{let A=s.z1+6.6+(p()-.5)*.5;for(let D=0;D<2;D++)R.push([P+(D-.5)*2.1*k,-.05,A+(p()-.5)*.8,1.45*k,(1.05+p()*.25)*k,1.15*k,p()*6.28,.95+p()*.1,1,.9])};C(I.x-1.2),C(I.x+4.6,1.05),C(I.x+7.6,1);for(let P=I.x+17;P<s.x1-4;P+=9+p()*22)C(P,.75+p()*.4),p()<.5&&C(P+3.4,.8+p()*.3);v(Cg(6,!0,!r),R,l,!0);let F=s.def.obstacles.filter(P=>P.type==="oak");if(F.length){let P=d2();v(P,F.map(k=>[k.x,0,k.z,1,1,1,.6,1,1,1]),o(!0),!0)}return{group:i,counts:{near:g[0].length+g[1].length,far:_.length,hedge:M.length},dispose(){a.forEach(P=>P.dispose())}}}var ra=36,Qs=13.5,f2=1.42;function p2(s=28){let t=new kn,e=te("#e4e8f4"),n=["#1c5a2c","#2f7446","#55936a","#86b295","#b4cbc4"].map(p=>te(p,2.2)),i=te("#b7b2b0");t.lathe(0,-.1,0,[[2.35,0,i],[2.3,.3,i],[1.9,.42,i],[1.5,.44,i]],s,!1);let r=p=>1.5+(.8-1.5)*Math.pow(p/ra,.85),a=[],o=.3;for(let p of n)a.push([r(o),o,p]),o+=.8;for(let p of[o,12,20,28,ra-1.2])a.push([r(p),p,e]);t.lathe(0,0,0,a,s);let l=te("#dbdfee");for(let p of[13,25])t.lathe(0,p,0,[[r(p)+.03,0,l],[r(p)+.03,.16,l]],s,!1);let c=te("#7d8794",1.6);t.box(-1.44,.55,0,.16,2.1,.95,c),t.box(-1.75,-.1,0,.9,.62,1.3,i),t.box(-2.3,-.1,0,.5,.32,1.3,i);let h=te("#eceefc"),d=te("#c3c9ea"),f=[[.01,-2.74],[.4,-2.7],[.8,-2.5],[1,-1.7],[1.08,0],[1,1.4],[.84,1.9]],m=14,u=t.count,v=new X;f.forEach(([p,g])=>{for(let _=0;_<=m;_++){let M=_/m*6.28318,y=Math.cos(M),w=Math.sin(M),b=1/Math.pow(Math.abs(y)**4+Math.abs(w)**4,.25);v.set(Math.sign(y)*Math.abs(y)**2,Math.sign(w)*Math.abs(w)**2,0).normalize(),t.vert(y*p*b,ra+w*p*b,g,v.x,v.y,v.z,w<-.2?d:h)}});for(let p=0;p<f.length-1;p++)for(let g=0;g<m;g++){let _=u+p*(m+1)+g;t.i.push(_,_+1,_+m+2,_,_+m+2,_+m+1)}return t.box(0,ra+1,-1.6,.8,.5,1,d),t.build()}function m2(){let s=new kn,t=te("#eef0fc"),e=te("#e0202c",1.15),n=te("#dfe3f6"),i=new X,r=[[.9,-.6],[.95,.1],[.74,.65],[.35,1.05],[.02,1.18]],a=14,o=s.count;r.forEach(([d,f])=>{for(let m=0;m<=a;m++){let u=m/a*6.28318;i.set(Math.cos(u)*.9,Math.sin(u)*.9,f>0?f*.7:0).normalize(),s.vert(Math.cos(u)*d,Math.sin(u)*d,f,i.x,i.y,i.z,n)}});for(let d=0;d<r.length-1;d++)for(let f=0;f<a;f++){let m=o+d*(a+1)+f;s.i.push(m,m+1,m+a+2,m,m+a+2,m+a+1)}let l=[.5,1.5,2.6,4,6,8.3,8.3,10.1,10.1,11.7,11.7,Qs-.35,Qs],c=d=>d<1.6?.7:d<3.2?.7+(d-1.6)/1.6*.65:d>Qs-.2?.14:1.35-(d-3.2)/(Qs-3.2)*.85,h=d=>d===6||d>=10?e:t;for(let d=0;d<3;d++){let f=d*2.0943951,m=Math.cos(f),u=Math.sin(f);for(let v=0;v<l.length-1;v++){if(l[v]===l[v+1])continue;let p=h(v),g=y=>{let w=c(y),b=y<1.6?.6:.42*(1-y/Qs)+.1,x=.5*(1-y/Qs)**1.5+.06,S=Math.cos(x),E=Math.sin(x);return[[-.32*w,0],[0,b*.5],[.68*w,0],[0,-b*.5]].map(([T,R])=>{let I=T*S-R*E,C=T*E+R*S;return[I*m-y*u,I*u+y*m,C]})},_=g(l[v]),M=g(l[v+1]);for(let y=0;y<4;y++){let w=(y+1)%4;s.quad(_[w],_[y],M[y],M[w],p)}}}return s.build()}function g2(){let s=new kn,t=te("#b3bccb",1.1),e=te("#8f99ab"),n=te("#5c7d76"),i=te("#b1aca8"),r=38,a=l=>l<26?1.45-(1.45-.62)*l/26:.62-.3*(l-26)/12;for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){s.box(l*1.45,-.1,c*1.45,.55,.5,.55,i);let h=[0,26,r];for(let d=0;d<2;d++)s.tube([l*a(h[d]),h[d],c*a(h[d])],[l*a(h[d+1]),h[d+1],c*a(h[d+1])],.1,.085,t,4)}let o=.4;for(;o<r-1;){let l=Math.max(1.3,a(o)*1.9),c=Math.min(r,o+l),h=a(o),d=a(c),f=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let m=0;m<4;m++){let u=f[m],v=f[(m+1)%4];s.tube([u[0]*h,o,u[1]*h],[v[0]*d,c,v[1]*d],.05,.05,e,3),s.tube([v[0]*h,o,v[1]*h],[u[0]*d,c,u[1]*d],.05,.05,e,3),s.tube([u[0]*d,c,u[1]*d],[v[0]*d,c,v[1]*d],.05,.05,e,3)}o=c}for(let[l,c]of[[28,4.6],[32,5.8],[35.8,3.8]])for(let h of[-1,1]){let d=a(l);for(let f of[-1,1])s.tube([h*d,l,f*d],[h*c,l+.15,0],.07,.05,t,3),s.tube([h*d,l+1.5,f*d],[h*c,l+.2,0],.06,.05,t,3);for(let f=1;f<4;f++){let m=h*(d+(c-d)*f/4);s.tube([m,l+.05,d*(1-f/4)],[m,l+1.4*(1-f/4)+.1,0],.04,.04,e,3)}s.tube([h*c,l+.1,0],[h*c,l-1.5,0],.1,.13,n,5)}return s.build()}var x2=[[28,4.6],[32,5.8],[35.8,3.8]];function Rf(s,t,e,n,i,r){let a=Math.cos(n),o=Math.sin(n),l=[],c=(w,b)=>[t+w*a+b*o,e-w*o+b*a],h=["#e9e2dc","#d9cfc6","#efe6d2","#c9b9ae","#b8765a"].map(w=>te(w)),d=["#a5523a","#8d4a3b","#6b6f86","#56607e","#b56a4a"].map(w=>te(w)),f=te("#6f89b4",1.3),m=te("#56698f",1.5),u=te("#c9d2e4"),v=te("#e6e9f2"),p=te("#33415a"),g=(w,b,x)=>{let S=c(w,b);return l.push([S[0],S[1],x]),S};for(let w=0;w<(r?13:8);w++){let b=w%2,x=-70+w*11.5+i()*4,S=24-b*26-i()*8,E=g(x,S,8),T=n+(i()<.3?Math.PI/2:0)+(i()-.5)*.2,R=9+i()*4,I=3.4+(i()<.4?2.6:0);s.house(E[0],0,E[1],R,I,7+i()*2,2.8+i(),h[i()*5|0],d[i()*5|0],T);let C=c(x+2,S);s.box(C[0],I+1.6,C[1],.8,2.3,.8,d[1],T);for(let F=-1;F<2;F+=2){let P=c(x+F*R*.22,S+4.2);s.box(P[0],1.1,P[1],1.4,1.3,.3,p,n)}}for(let[w,b,x,S,E]of[[40,-34,46,17,6],[-44,-48,34,15,5.5],[96,-14,30,13,5]]){let T=g(w,b,x*.55);s.house(T[0],0,T[1],x,E,S,3,te("#a9b4c9"),f,n+.05)}for(let w=0;w<8;w++){let b=g(74+w%4*7.6,-52-(w>>2)*8,5);s.lathe(b[0],0,b[1],[[3.6,0,u],[3.6,13,v],[.5,15.6,v]],14)}let _=g(62,-58,9);s.box(_[0],0,_[1],13,21,10,m,n,f),_=c(62,-58),s.box(_[0],21,_[1],6,9,6,m,n,f),_=g(118,-66,8),s.box(_[0],0,_[1],20,11,12,f,n,te("#8396bd"));for(let[w,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let x=c(118+w*5,-66+b*4),S=c(118+w*2.4,-66+b*2.4);s.tube([x[0],11,x[1]],[S[0],36,S[1]],.4,.35,m,4)}for(let w=14;w<36;w+=5){let b=c(118,-66),x=9.5-(w-11)*.19;s.box(b[0],w,b[1],x,.5,x*.85,m,n)}_=c(118,-66),s.box(_[0],36,_[1],7,2.6,6,m,n);let M=c(66,-58),y=c(88,-52);if(s.tube([M[0],27,M[1]],[y[0],17,y[1]],.7,.7,f,4),_=c(62,-58),s.tube([_[0],30,_[1]],[_[0],44,_[1]],.18,.06,m,4),r)for(let w=0;w<14;w++){let b=c(-30+w%7*4.2,-10-(w>6?9:0));s.box(b[0],.1,b[1],1.9,1.3,4.2,te(["#e8ecf5","#b03038","#3b4a66","#d8d2c8"][w&3]),n)}return l}function Lg(s){return s.def.scenery.neighbours.north==="village"?{x:s.x0+78,z:s.z0-128,rot:.06,full:!0}:{x:s.x1+250,z:s.z0-380,rot:-.4,full:!1}}function Dg({layout:s,quality:t,shared:e}){let n=new Oe;n.name="world-structures";let i=[],r=t==="high",a=dn(51),o=new Yt,l=new Yt,c=new Yt,h=new Je({vertexColors:!0});i.push(h);let d=new Je({vertexColors:!0,emissive:new qt("#8ea6e6"),emissiveIntensity:.24});i.push(d),d.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vColor.rgb;")};let f=s.def.obstacles.filter(H=>H.type==="turbine").map(H=>({x:H.x,z:H.z,s:1})),m=f.length;for(let[H,B]of[[-230,-760],[-90,-900],[60,-840],[210,-980],[420,-700],[820,260],[900,60],[-820,420],[-950,180],[120,980],[-140,1060]])s.roadDist(H,B)>6&&f.push({x:H,z:B,s:1.05});f.forEach((H,B)=>{H.yaw=f2+Math.sin(B*2.7)*.09,H.ph=(B*1.37+.4)%2.0944,H.w=.8+.16*Math.sin(B*4.1)});let u=p2(r?28:14),v=m2();i.push(u,v);let p=new _n(u,d,f.length),g=new _n(v,d,f.length);i.push(p,g),f.forEach((H,B)=>{o.makeRotationY(H.yaw).scale(new X(H.s,H.s,H.s)).setPosition(H.x,0,H.z),p.setMatrixAt(B,o),H.base=o.clone().multiply(l.makeTranslation(0,ra,2.6)).multiply(c.makeRotationX(-.07))});let _=H=>{for(let B=0;B<f.length;B++){let Z=f[B];o.makeRotationZ(Z.ph-H*Z.w),l.multiplyMatrices(Z.base,o),l.toArray(g.instanceMatrix.array,B*16)}g.instanceMatrix.needsUpdate=!0};g.instanceMatrix.setUsage(hi),_(0);for(let H of[p,g])H.castShadow=!0,H.receiveShadow=!1,H.frustumCulled=!1,n.add(H);let M=new ke({transparent:!0,side:ve,depthFunc:Tr,uniforms:{uSun:{value:Jn},uBoxC:e.uBoxC,uBoxR:e.uBoxR,uBoxU:e.uBoxU,uBoxH:e.uBoxH},vertexShader:"uniform vec3 uSun; varying vec3 vP; varying float vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.xyz-=uSun*(w.y-.15)/uSun.y; vP=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; vec4 q=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.z,1.); gl_Position.z=q.z/max(q.w,.01)*gl_Position.w; }",fragmentShader:"uniform vec3 uBoxC,uBoxR,uBoxU; uniform float uBoxH; varying vec3 vP; varying float vD; void main(){ vec3 d=vP-uBoxC; if(abs(dot(d,uBoxR))<uBoxH&&abs(dot(d,uBoxU))<uBoxH) discard; float a=.6*(1.-smoothstep(260.,520.,vD)); if(a<.01) discard; gl_FragColor=vec4(.10,.065,.06,a); }"});i.push(M);for(let H of[p,g]){let B=H.geometry,Z=new _n(B,M,0);Z.instanceMatrix=H.instanceMatrix,Z.count=m,Z.frustumCulled=!1,Z.renderOrder=-8,m&&n.add(Z)}let y=s.def.obstacles.filter(H=>H.type==="pylon");if(y.length){let H=y[0],B=y[1]??{x:H.x+100,z:H.z},Z=B.x-H.x,it=B.z-H.z,j=Math.hypot(Z,it),rt=Z/j,mt=it/j,Mt=[[H.x-rt*420,H.z-mt*420],[H.x-rt*285,H.z-mt*285],[H.x-rt*145,H.z-mt*145],[H.x,H.z],[B.x,B.z],[B.x+rt*150,B.z+mt*150],[B.x+rt*300,B.z+mt*300],[B.x+rt*450,B.z+mt*450]],st=g2();i.push(st);let ot=Math.atan2(-mt,rt)+Math.PI/2,Et=new _n(st,h,Mt.length);i.push(Et),Mt.forEach(([ft,St],vt)=>Et.setMatrixAt(vt,o.makeRotationY(ot).setPosition(ft,0,St))),Et.castShadow=!0,Et.frustumCulled=!1,n.add(Et);let yt=[],zt=Math.cos(ot),Lt=-Math.sin(ot);for(let ft=0;ft<Mt.length-1;ft++)for(let[St,vt]of x2)for(let _t of[-1,1]){let G=Mt[ft],Dt=Mt[ft+1],Pt=Math.hypot(Dt[0]-G[0],Dt[1]-G[1]),Rt=Math.min(4.5,Pt*Pt/5200),gt=14;for(let Ot=0;Ot<gt;Ot++)for(let Ct of[Ot/gt,(Ot+1)/gt])yt.push(G[0]+(Dt[0]-G[0])*Ct+zt*vt*_t,St-1.5-Rt*4*Ct*(1-Ct),G[1]+(Dt[1]-G[1])*Ct+Lt*vt*_t)}let Ft=new _e;Ft.setAttribute("position",new ee(yt,3));let Bt=new Dr({color:"#2f3440",transparent:!0,opacity:.75,toneMapped:!1});i.push(Ft,Bt);let nt=new za(Ft,Bt);nt.frustumCulled=!1,n.add(nt)}let w=new kn,b=e.village,x=Rf(w,b.x,b.z,b.rot,a,b.full);e.foot.push(...x),b.full?Rf(w,640,520,2.2,a,!1):Rf(w,-560,420,1.1,a,!1);for(let[H,B]of[[-470,-330],[430,-260],[390,330],[-420,260]]){if(s.roadDist(H,B)<16)continue;let Z=a()*3;w.house(H,0,B,12,4.5,8,3,te("#ece3d8"),te("#a5523a"),Z),w.house(H+20,0,B+9,26,5.5,13,3.4,te("#a8715a"),te("#6b6f86"),Z);for(let it=0;it<2;it++)w.lathe(H-14-it*6,0,B+6,[[2.6,0,te("#c9d2e4")],[2.6,11,te("#e6e9f2")],[.3,13,te("#e6e9f2")]],12)}let S=w.build();i.push(S);let E=new me(S,h);E.name="world-village",n.add(E);let T=260,R=13,I=[],C=[],F=[],P=te("#7d564b"),k=te("#b28672"),A=te("#6d6a42"),D=new qt,O=e.fbm;for(let H=0;H<=R;H++)for(let B=0;B<=T;B++){let Z=H/R,it=B/T*6.28318,j=1560+1750*Z,rt=B/T,mt=Math.cos(it)*j,Mt=Math.sin(it)*j,st=Math.max(0,O(rt*2,.17)-.5)*2.6,ot=Math.max(0,O(rt*5,Z*.7+.2)-.42),Et=Math.sin(Math.min(1,Z*1.25)*Math.PI*.5),yt=Math.exp(-(((Z-.28)/.16)**2)),zt=-3+Et*20+yt*(st*165+ot*130)+Et*ot*120*(.5+st);I.push(mt,zt,Mt);let Lt=O(rt*9+.3,Z*3);D.copy(P).lerp(k,Math.min(1,Math.max(0,(Lt-.3)*2.2))),zt<16?D.lerp(A,.75):Lt>.62&&D.lerp(A,.5),C.push(D.r,D.g,D.b)}for(let H=0;H<R;H++)for(let B=0;B<T;B++){let Z=H*(T+1)+B,it=Z+T+1;F.push(Z,Z+1,it,Z+1,it+1,it)}let W=new _e;W.setAttribute("position",new ee(I,3)),W.setAttribute("color",new ee(C,3)),W.setIndex(F),W.computeVertexNormals();let U=new Je({vertexColors:!0,side:ve});i.push(W,U),U.onBeforeCompile=H=>{H.uniforms.uNoise={value:e.noise},H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uNoise;`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 hn=texture2D(uNoise,vW.xz*.0045+vW.y*.006); diffuseColor.rgb*=.62+.76*hn.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022),smoothstep(.62,.74,hn.r)*.75);`)};let V=new me(W,U);return V.frustumCulled=!1,V.name="world-hills",V.renderOrder=1,n.add(V),{group:n,spin:_,turbines:f,dispose(){i.forEach(H=>H.dispose())}}}function kg({layout:s,shared:t}){let e=new Oe;e.name="world-life";let n=9,i=new Hn;i.setAttribute("position",new ee([0,0,-.35,0,0,.3,-.62,.1,-.05,-1.25,0,.16,0,0,-.35,0,0,.3,.62,.1,-.05,1.25,0,.16],3)),i.setIndex([0,1,2,1,3,2,4,6,5,5,6,7]),i.setAttribute("aS",new wi(new Float32Array(Array.from({length:n*4},(b,x)=>(x*.6180339+.13)%1)),4)),i.instanceCount=n;let r=new ke({side:ve,toneMapped:!1,uniforms:{uTime:t.uTime,uC:{value:new X(s.x1*.3,0,(s.z0+s.z1)/2)}},vertexShader:"attribute vec4 aS; uniform float uTime; uniform vec3 uC; varying float vS; void main(){ float t=uTime*(.09+.02*aS.y)+aS.x*1.7+floor(aS.z*2.)*3.1, R=70.+45.*aS.y; vec2 c=vec2(cos(t),sin(t*1.0)); vec3 o=uC+vec3(c.x*R,25.+9.*aS.w+2.*sin(uTime*.5+aS.x*9.),c.y*R*1.2); vec2 f=normalize(vec2(-c.y,c.x*1.2)); float gl=smoothstep(-.2,.5,sin(uTime*.7+aS.z*20.)); float fl=sin(uTime*9.+aS.x*30.)*.6*gl+.12; vec3 p=position; p.y+=abs(p.x)*fl; p.x*=1.-.2*abs(fl); vec3 w=o+vec3(f.y*p.x+f.x*-p.z,p.y,-f.x*p.x-f.y*p.z); vS=p.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float vS; void main(){ gl_FragColor=vec4(mix(vec3(.2,.2,.27),vec3(.9,.9,.96),smoothstep(-.05,.35,vS)),1.); }"}),a=new me(i,r);a.frustumCulled=!1,e.add(a);let o=new kn,l=te("#1a1a1f"),c=te("#2f6fe0"),h=te("#c8362c"),d=te("#eef0f6");o.box(0,.9,-1.2,1.2,1.1,2.4,c),o.box(0,.9,.7,1.5,2,1.5,l),o.box(0,2.9,.7,1.7,.2,1.7,d);for(let b of[-1,1])o.box(b,0,.8,.55,1.8,1.8,l),o.box(b*.9,0,-1.8,.4,1.1,1.1,l);o.box(0,.9,5.2,2.3,1.7,5.4,h),o.box(0,0,6.2,2.1,.9,1,l);let f=o.build(),m=new kn;m.box(0,.35,0,1.8,.75,4.3,d),m.box(0,1.1,.2,1.6,.6,2.3,l,0,d);for(let b of[-1.4,1.4])m.box(0,0,b,1.9,.65,.7,l);let u=m.build(),v=new Je({vertexColors:!0}),p=new me(f,v),g=new me(u,v);e.add(p,g);let _=s.roads.filter(b=>b.axis===1).sort((b,x)=>b.pos-x.pos),M=_[0],y=s.roads[s.roads.length-1]===M?s.roads[0]:s.roads[s.roads.length-1],w=(b,x,S,E,T)=>{let R=(S%(E*2)+E*2)%(E*2),I=R<E?1:-1,C=(R<E?R:E*2-R)-E/2+(Math.max(-1200,x.a)+Math.min(1200,x.b))/2;x.axis?(b.position.set(C,-.05,x.pos+T*I),b.rotation.y=I>0?-Math.PI/2:Math.PI/2):(b.position.set(x.pos+T*I,-.05,C),b.rotation.y=I>0?Math.PI:0)};return{group:e,update(b){w(p,M,420+b*5,700,1.1),w(g,y,90+b*17,1200,1.1)},dispose(){i.dispose(),r.dispose(),f.dispose(),u.dispose(),v.dispose()}}}function Ng({renderer:s,scene:t,fieldDef:e,quality:n="high"}){let i=n==="high";s.outputColorSpace=En,s.toneMapping=co,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=Ws;let r={fog:t.fog,bg:t.background};t.fog=new ka(Lo,34e-5),t.background=new qt(Lo);let a=new Oe;a.name="world",t.add(a);let o=i?86:78,l=i?4096:2048,c=190,h=new ro(wf,Sf);h.name="sun",h.castShadow=!0,h.shadow.mapSize.set(l,l),Object.assign(h.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:20,far:330}),h.shadow.camera.updateProjectionMatrix(),h.shadow.bias=-4e-4,h.shadow.normalBias=i?.05:.09,h.shadow.radius=i?1.6:1.2;let d=new io(Ef,pg,Tf);a.add(h,h.target,d);let f={noise:vg(),leaf:yg(),tuft:bg(),cloud:Mg()},m=new X().crossVectors(new X(0,1,0),Jn).normalize(),u=new X().crossVectors(Jn,m).normalize(),v=Sg(e),p=[],g={uTime:{value:0},uTuftC:{value:new X(0,0,100)},uCam:{value:new X},uFoc:{value:new X},uBoxC:{value:new X},uBoxR:{value:m},uBoxU:{value:u},uBoxH:{value:o*.995},noise:f.noise,fbm:Js(6,5,401,.5),village:Lg(v),foot:p,blocked:(F,P,k)=>p.some(([A,D,O])=>Math.hypot(A-F,D-P)<O+k)},_={layout:v,tex:f,quality:n,shared:g},M=Tg(_),y=Ag({..._,land:M}),w=Dg(_),b=Ig(_),x=Rg(_),S=kg(_);a.add(M.mesh,y.mesh,w.group,b.group,x.group,S.group),a.traverse(F=>{F!==h&&F!==h.target&&!F.isLight&&(F.updateMatrix(),F.matrixAutoUpdate=F.parent===S.group)});let E=new X,T=new X,R=2*o/l,I=0;function C({dt:F=0,time:P,camera:k,focus:A}){I=P??I+F,g.uTime.value=I,k.getWorldDirection(E),E.y=0;let D=E.length();D>1e-4&&E.multiplyScalar(1/D);let O=34*D;g.uCam.value.copy(k.position),g.uFoc.value.set(A.x,0,A.z),g.uTuftC.value.x=k.position.x+E.x*O,g.uTuftC.value.y=k.position.z+E.z*O,T.set(A.x+E.x*24,0,A.z+E.z*24);let W=Math.round(T.dot(m)/R)*R,U=Math.round(T.dot(u)/R)*R,V=T.dot(Jn);T.set(0,0,0).addScaledVector(m,W).addScaledVector(u,U).addScaledVector(Jn,V),g.uBoxC.value.copy(T),h.target.position.copy(T),h.position.copy(T).addScaledVector(Jn,c),y.update(k),w.spin(I),S.update(I)}return{sun:h,hemi:d,group:a,layout:v,debug:{tufts:y.state},turbines:w.turbines,counts:b.counts,update:C,dispose(){t.remove(a);for(let F of[M,y,w,b,x,S])F.dispose();for(let F in f)f[F].dispose();h.shadow.map?.depthTexture?.dispose(),h.shadow.map?.dispose(),h.shadow.map=null,h.dispose(),d.dispose(),t.fog=r.fog,t.background=r.bg}}}var Fg=`
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLp; varying float vWy;
`,Ug=`
vSurf = vec4(aSurf.xyz / 255.0, aSurf.w); vLp = position; vWy = (modelMatrix * vec4(transformed, 1.0)).y;
`,zg=`
varying vec4 vSurf; varying vec3 vLp; varying float vWy;
float fH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(fH(i),fH(i+vec3(1,0,0)),f.x),mix(fH(i+vec3(0,1,0)),fH(i+vec3(1,1,0)),f.x),f.y),mix(mix(fH(i+vec3(0,0,1)),fH(i+vec3(1,0,1)),f.x),mix(fH(i+vec3(0,1,1)),fH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,Og=`
vec3 fEnv(vec3 d, float r){
  float s = mix(0.035, 0.75, r);
  vec3 sky = mix(vec3(1.02, 1.05, 1.08), vec3(0.24, 0.46, 0.92), smoothstep(0.02, 0.75 + r * 0.3, d.y));
  vec3 gnd = mix(vec3(0.36, 0.25, 0.14), vec3(0.16, 0.11, 0.07), smoothstep(0.0, -0.8, d.y));
  vec3 c = mix(gnd, sky, smoothstep(-s, s, d.y));
  c *= 1.0 - 0.45 * (1.0 - r) * smoothstep(0.13, 0.03, abs(d.y - 0.04));
  return c * 0.85;
}
vec3 fBrdf(vec3 f0, float r, float nv){ vec4 c = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(c.x*c.x, exp2(-9.28*nv))*c.x + c.y; vec2 ab = vec2(-1.04, 1.04)*a + c.zw; return f0*ab.x + ab.y; }
`;function Uh(s){let t=new rs({color:16777215,vertexColors:!0,roughness:1,metalness:1});return t.onBeforeCompile=e=>{e.uniforms.uLamps={value:s},e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>"+Fg).replace("#include <fog_vertex>","#include <fog_vertex>"+Ug),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uLamps;`+zg+Og).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"fauramin-machine-1",t}function Bg(){let s=new rs({color:16777215,vertexColors:!0,roughness:.06,metalness:0,transparent:!0,opacity:.5,depthWrite:!1});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+Fg).replace("#include <fog_vertex>","#include <fog_vertex>"+Ug),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+zg+Og).replace("#include <opaque_fragment>",`
      { vec3 fV = normalize(vViewPosition); float fnv = saturate(abs(dot(normal, fV))); vec3 fR = normalize(inverseTransformDirection(reflect(-fV, normal), viewMatrix));
        float F = 0.05 + 0.95 * pow(1.0 - fnv, 5.0); float a0 = diffuseColor.a, a1 = clamp(a0 + F, 0.0, 1.0);
        outgoingLight = (outgoingLight * a0 + fEnv(fR, 0.05) * (F + 0.03)) / a1; diffuseColor.a = a1; }
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"fauramin-glass-1",s}var Yi=Math.PI,v2=s=>{let t=new qt(s);return[t.r,t.g,t.b]},de=(s,t=.5,e=0,n=.5,i=0)=>({c:v2(s),r:t,m:e,d:n,l:i,glass:!1}),_2={"#19c52a":"#00ae10","#e8b21a":"#dba600","#d8322a":"#cf160e","#2f6fe0":"#1c5ae2","#ffd21f":"#ffc400","#c81e5a":"#ea1062","#1f8f6a":"#0a8a5c","#2458c9":"#174fd2","#e07b1c":"#e46a04","#d43a1e":"#da2a0a"},er=(s,...t)=>de(_2[s]??s,...t),et={rubber:de("#1c1b1a",.88,0,.9),tread:de("#232120",.92,0,1),black:de("#141416",.55,0,.35),plastic:de("#1f2023",.62,0,.45),gloss:de("#0b0c0e",.22,0,.15),chassis:de("#26282b",.6,.25,.8),iron:de("#3a3c40",.5,.7,.7),steel:de("#a9adb2",.34,.95,.25),worn:de("#aeb2b7",.26,1,.12),chrome:de("#e3e6ea",.12,1,.05),brass:de("#b98a3a",.35,.9,.3),tine:de("#2c2a2d",.48,.55,.5),seat:de("#2a2c30",.85,0,0),skin:de("#c98f6b",.7,0,0),denim:de("#39547f",.9,0,0),hose:de("#17181a",.6,0,.3),hydr:de("#33307a",.4,.2,.3),red:de("#c4161a",.28,0,.1,1),amber:de("#ff9a14",.3,0,.1,3),amberRef:de("#f08a1c",.3,0,.2),lamp:de("#f4f6f2",.16,.1,.05,2),head:de("#f4f6f2",.14,.1,.05,4),white:de("#f1f1ee",.45,0,.3),redRef:de("#d3201f",.35,0,.2)};et.glass={...de("#0d1a1e",.06,0,0),glass:!0};var Cf=4e3,y2=131072;function Fo(s,t,e=.95){{let u=0,v=0,p=0,g=0,_=s.length/3;for(let M=0;M<s.length;M+=3)u+=s[M]/_,v+=s[M+1]/_,p+=s[M+2]/_;for(let M=0;M<t.length;M+=3){let y=t[M]*3,w=t[M+1]*3,b=t[M+2]*3,x=s[y]-u,S=s[y+1]-v,E=s[y+2]-p,T=s[w]-u,R=s[w+1]-v,I=s[w+2]-p,C=s[b]-u,F=s[b+1]-v,P=s[b+2]-p;g+=x*(R*P-I*F)+S*(I*C-T*P)+E*(T*F-R*C)}if(g<0)for(let M=0;M<t.length;M+=3){let y=t[M+1];t[M+1]=t[M+2],t[M+2]=y}}let n=t.length/3,i=new Float64Array(n*3),r=new Float64Array(n*3),a=new Map,o=Math.cos(e),l=u=>((Math.round(s[u*3]*Cf)+65536)*y2+Math.round(s[u*3+1]*Cf)+65536)*131072+Math.round(s[u*3+2]*Cf)+65536,c=new Array(s.length/3);for(let u=0;u<c.length;u++)c[u]=l(u);for(let u=0;u<n;u++){let v=t[u*3]*3,p=t[u*3+1]*3,g=t[u*3+2]*3,_=s[p]-s[v],M=s[p+1]-s[v+1],y=s[p+2]-s[v+2],w=s[g]-s[v],b=s[g+1]-s[v+1],x=s[g+2]-s[v+2],S=M*x-y*b,E=y*w-_*x,T=_*b-M*w,R=Math.hypot(S,E,T)||1e-12;if(i[u*3]=S,i[u*3+1]=E,i[u*3+2]=T,r[u*3]=S/R,r[u*3+1]=E/R,r[u*3+2]=T/R,!(R<1e-10))for(let I=0;I<3;I++){let C=c[t[u*3+I]],F=a.get(C);F?F.push(u):a.set(C,[u])}}let h=[],d=[],f=[],m=new Map;for(let u=0;u<n;u++)if(!(Math.hypot(i[u*3],i[u*3+1],i[u*3+2])<1e-10))for(let v=0;v<3;v++){let p=t[u*3+v],g=c[p],_=0,M=0,y=0;for(let S of a.get(g))(S===u||r[u*3]*r[S*3]+r[u*3+1]*r[S*3+1]+r[u*3+2]*r[S*3+2]>=o)&&(_+=i[S*3],M+=i[S*3+1],y+=i[S*3+2]);let w=Math.hypot(_,M,y)||1;_/=w,M/=w,y/=w;let b=m.get(g),x=-1;b||m.set(g,b=[]);for(let S of b)if(d[S*3]*_+d[S*3+1]*M+d[S*3+2]*y>.9995){x=S;break}x<0&&(x=h.length/3,h.push(s[p*3],s[p*3+1],s[p*3+2]),d.push(_,M,y),b.push(x)),f.push(x)}return{p:h,n:d,i:f}}var Hg=new Map,Xg=(s,t)=>{let e=Hg.get(s);return e||Hg.set(s,e=t()),e};function vs(s,t,e,n={}){let i=Math.min(n.b??.02,s*.45,t*.45,e*.45),{tx:r=1,tz:a=1,sx:o=0,sz:l=0,fy:c=0}=n;return Xg(`b${s.toFixed(4)},${t.toFixed(4)},${e.toFixed(4)},${i.toFixed(4)},${r},${a},${o},${l},${c}`,()=>{let h=[],d=[],f=(p,g,_,M)=>{let y=p*(s/2-(M===0?0:i)),w=g*(t/2-(M===1?0:i)),b=_*(e/2-(M===2?0:i)),x=w/t+.5;return h.push(y*(1+(r-1)*x)+o*x,w-(b<0?c*x*(-b/e*2):0),b*(1+(a-1)*x)+l*x),h.length/3-1},m={};for(let p of[-1,1])for(let g of[-1,1])for(let _ of[-1,1])for(let M of[0,1,2])m[`${p}${g}${_}${M}`]=f(p,g,_,M);let u=(p,g,_,M)=>m[`${p}${g}${_}${M}`],v=(p,g,_,M,y,w,b)=>{let x=D=>[h[D*3],h[D*3+1],h[D*3+2]],S=x(p),E=x(g),T=x(_),R=E[0]-S[0],I=E[1]-S[1],C=E[2]-S[2],F=T[0]-S[0],P=T[1]-S[1],k=T[2]-S[2],A=(I*k-C*P)*y+(C*F-R*k)*w+(R*P-I*F)*b;A>=0?d.push(p,g,_):d.push(p,_,g),M!==null&&(A>=0?d.push(p,_,M):d.push(p,M,_))};for(let p of[-1,1]){v(u(p,-1,-1,0),u(p,1,-1,0),u(p,1,1,0),u(p,-1,1,0),p,0,0),v(u(-1,p,-1,1),u(1,p,-1,1),u(1,p,1,1),u(-1,p,1,1),0,p,0),v(u(-1,-1,p,2),u(1,-1,p,2),u(1,1,p,2),u(-1,1,p,2),0,0,p);for(let g of[-1,1]){v(u(p,g,-1,0),u(p,g,1,0),u(p,g,1,1),u(p,g,-1,1),p,g,0),v(u(p,-1,g,0),u(p,1,g,0),u(p,1,g,2),u(p,-1,g,2),p,0,g),v(u(-1,p,g,1),u(1,p,g,1),u(1,p,g,2),u(-1,p,g,2),0,p,g);for(let _ of[-1,1])v(u(p,g,_,0),u(p,g,_,1),u(p,g,_,2),null,p,g,_)}}return Fo(h,d,.98)})}function Xe(s,{closed:t=!0,caps:e=!0,crease:n=.75,loop:i=!1,flip:r=!1}={}){let a=s[0].length,o=[],l=[];for(let d of s)for(let f of d)o.push(f[0],f[1],f[2]);let c=s.length,h=(d,f,m)=>r?l.push(d,m,f):l.push(d,f,m);for(let d=0;d<(i?c:c-1);d++)for(let f=0;f<(t?a:a-1);f++){let m=d*a+f,u=d*a+(f+1)%a,v=(d+1)%c*a+(f+1)%a,p=(d+1)%c*a+f;h(m,u,v),h(m,v,p)}if(e&&!i)for(let[d,f]of[[0,1],[c-1,0]]){let m=[0,0,0];for(let v of s[d])m[0]+=v[0]/a,m[1]+=v[1]/a,m[2]+=v[2]/a;let u=o.length/3;o.push(...m);for(let v=0;v<a;v++){let p=d*a+v,g=d*a+(v+1)%a;f?h(u,g,p):h(u,p,g)}}return Fo(o,l,n)}function Ee(s,t=24,{a0:e=0,a1:n=Yi*2,closed:i=!1,crease:r=.6,scallop:a=0}={}){let o=Math.abs(n-e)>Yi*2-1e-6,l=[],c=o?t:t+1;for(let h=0;h<c;h++){let d=e+(n-e)*h/t,f=Math.cos(d),m=Math.sin(d),u=a&&h%2?1-a:1;l.push(s.map(([v,p],g)=>{let _=g===0||!a||p<.05?p:p*u;return[v,_*f,_*m]}))}return Xe(l,{closed:i,caps:i&&!o,loop:o,crease:r})}var _s=(s,t,e=12,n=.12)=>Xg(`cx${s},${t},${e},${n}`,()=>{let i=Math.min(n*s,t*.3),r=t/2;return Ee([[-r,0],[-r,s-i],[-r+i,s],[r-i,s],[r,s-i],[r,0]],e)});function ys(s,t,{up:e=[0,1,0],caps:n=!0,crease:i=.7,scale:r=null}={}){let a=s.map(u=>new X(...u)),o=e?new X(...e):null,l=new X(1,0,0),c=new X,h=new X,d=new X,f=new X,m=a.map((u,v)=>{c.set(0,0,0),v>0&&c.add(f.subVectors(u,a[v-1]).normalize()),v<a.length-1&&c.add(f.subVectors(a[v+1],u).normalize()),c.normalize(),o?(h.crossVectors(c,o),h.lengthSq()<1e-6&&h.set(1,0,0),h.normalize()):(Math.abs(l.dot(c))>.95&&l.set(0,0,1),h.copy(l).addScaledVector(c,-l.dot(c)).normalize(),l.copy(h)),d.crossVectors(h,c).normalize();let p=r?r[v]:1;return t.map(([g,_])=>[u.x+h.x*g*p+d.x*_*p,u.y+h.y*g*p+d.y*_*p,u.z+h.z*g*p+d.z*_*p])});return Xe(m,{caps:n,crease:i,flip:!0})}var Df=(s,t=8)=>Array.from({length:t},(e,n)=>[Math.cos(n/t*Yi*2)*s,Math.sin(n/t*Yi*2)*s]),Uo=(s,t,e=0)=>e?[[s/2-e,t/2],[-s/2+e,t/2],[-s/2,t/2-e],[-s/2,-t/2+e],[-s/2+e,-t/2],[s/2-e,-t/2],[s/2,-t/2+e],[s/2,t/2-e]]:[[s/2,t/2],[-s/2,t/2],[-s/2,-t/2],[s/2,-t/2]];function nr(s,t){return new Fr(s.map(n=>new X(...n)),!1,"centripetal").getPoints(t).map(n=>[n.x,n.y,n.z])}function $e(s,t,e,n,i,r,a="xy",o=4,l=0){let c=[],h=(d,f,m,u)=>{for(let v=0;v<=o;v++){let p=u+v/o*Yi/2;c.push([l+d+Math.cos(p)*m,f+Math.sin(p)*m])}};return h(s-n,e-n,n,0),h(-s+n,e-n,n,Yi/2),h(-s+i,t+i,i,Yi),h(s-i,t+i,i,Yi*1.5),c.map(([d,f])=>a==="xy"?[d,f,r]:[d,r,f])}function fi(s,t,e=.012){let n=s.map(m=>new Ut(m[0],m[1]));Yn.area(n)<0&&n.reverse();let i=n.length,r=n.map((m,u)=>{let v=n[(u+i-1)%i],p=n[(u+1)%i],g=m.clone().sub(v).normalize(),_=p.clone().sub(m).normalize(),M=-(g.y+_.y),y=g.x+_.x,w=Math.hypot(M,y)||1,b=e/Math.max(.35,Math.sqrt((1+g.dot(_))/2));return new Ut(m.x+M/w*b,m.y+y/w*b)}),a=[],o=[],l=Yn.triangulateShape(r,[]),c=t/2,h=Math.min(e,t*.4),d=(m,u)=>{let v=a.length/3;for(let p of m)a.push(u,p.y,p.x);return v},f=[d(r,c),d(n,c-h),d(n,-c+h),d(r,-c)];for(let m of l)o.push(f[0]+m[0],f[0]+m[2],f[0]+m[1]),o.push(f[3]+m[0],f[3]+m[1],f[3]+m[2]);for(let m=0;m<3;m++)for(let u=0;u<i;u++){let v=f[m]+u,p=f[m]+(u+1)%i,g=f[m+1]+(u+1)%i,_=f[m+1]+u;o.push(v,p,g,v,g,_)}return Fo(a,o,.9)}var b2=new Yt,Pf=new Yt,Vg=new Ge,zh=new cn,Oh=new X,Gg=new X(1,1,1),Wn=new X,If=new X(0,0,1),ko=new X,No=new X,Lf=class{constructor(t,e,n,i){this.rig=t,this.obj=e,this.index=n,this.base=i,this.pre=i.clone()}add(t,e,n=[0,0,0],i=null,r=null){return zh.set(i?.[0]??0,i?.[1]??0,i?.[2]??0),Vg.setFromEuler(zh),Oh.set(n[0],n[1],n[2]),Gg.set(r?.[0]??1,r?.[1]??1,r?.[2]??1),this.addM(t,e,b2.compose(Oh,Vg,Gg))}addM(t,e,n){Pf.multiplyMatrices(this.pre,n);let i=Pf.elements,r=e.glass?this.rig.glass:this.rig.solid,a=r.pos.length/3,o=Pf.determinant()<0,{p:l,n:c,i:h}=t,d=i[5]*i[10]-i[9]*i[6],f=i[8]*i[6]-i[4]*i[10],m=i[4]*i[9]-i[8]*i[5],u=i[9]*i[2]-i[1]*i[10],v=i[0]*i[10]-i[8]*i[2],p=i[8]*i[1]-i[0]*i[9],g=i[1]*i[6]-i[5]*i[2],_=i[4]*i[2]-i[0]*i[6],M=i[0]*i[5]-i[4]*i[1],y=o?-1:1;for(let w=0;w<l.length;w+=3){let b=l[w],x=l[w+1],S=l[w+2],E=c[w],T=c[w+1],R=c[w+2];r.pos.push(i[0]*b+i[4]*x+i[8]*S+i[12],i[1]*b+i[5]*x+i[9]*S+i[13],i[2]*b+i[6]*x+i[10]*S+i[14]);let I=(d*E+u*T+g*R)*y,C=(f*E+v*T+_*R)*y,F=(m*E+p*T+M*R)*y,P=Math.hypot(I,C,F)||1;r.nor.push(I/P,C/P,F/P),r.col.push(e.c[0],e.c[1],e.c[2]),r.surf.push(e.r*255,e.m*255,e.d*255,e.l),r.bone.push(this.index,0,0,0)}if(o)for(let w=0;w<h.length;w+=3)r.idx.push(a+h[w],a+h[w+2],a+h[w+1]);else for(let w=0;w<h.length;w++)r.idx.push(a+h[w]);return this}box(t,e,n,i,r,a,o){return this.add(vs(t,e,n,o),i,r,a)}cyl(t,e,n,i,r,a=12){return this.add(_s(t,e,a),n,i,r)}bar(t,e,n,i,r={}){ko.set(...t),No.set(...e),Wn.subVectors(No,ko);let a=Wn.length();Wn.normalize();let o=Math.abs(Wn.y)>.98?Oh.set(0,0,1):Oh.set(0,1,0),l=new X().crossVectors(o,Wn).normalize(),c=new X().crossVectors(Wn,l),h=new Yt().makeBasis(l,c,Wn.clone()).setPosition((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);if(typeof n=="number"){let d=_s(n,a,r.seg??8,.2);return this.addM(d,i,h.multiply(new Yt().makeRotationY(-Yi/2)))}return this.addM(vs(n[0],n[1],a,{b:r.b??Math.min(n[0],n[1])*.14}),i,h)}hose(t,e,n=et.hose,i=10,r=6){return this.add(ys(nr(t,i),Df(e,r),{up:null}),n)}sym(t){t(1);let e=this.pre;return this.pre=e.clone().multiply(new Yt().makeScale(-1,1,1)),t(-1),this.pre=e,this}mirrorY(t){let e=this.pre;return this.pre=e.clone().multiply(new Yt().makeScale(1,-1,1)),t(),this.pre=e,this}within(t,e,n){let i=this.pre;return zh.set(...e??[0,0,0]),this.pre=i.clone().multiply(new Yt().compose(new X(...t),new Ge().setFromEuler(zh),new X(1,1,1))),n(),this.pre=i,this}},Wg=()=>({pos:[],nor:[],col:[],surf:[],bone:[],idx:[]}),tr=class{constructor(t){this.group=new Oe,this.group.name=t,this.bones=[],this.solid=Wg(),this.glass=Wg(),this.meshes=[],this.lamps=new ne(0,0,0,0),this.rams=[]}bone(t,e=null,n=[0,0,0],i=!1){let r=new Ke;if(r.name=t,r.position.set(...n),e&&i){let l=e.obj;for(;l!==this.group;)r.position.sub(l.position),l=l.parent}(e?.obj??this.group).add(r);let a=new Yt;i&&a.makeTranslation(-n[0],-n[1],-n[2]);let o=new Lf(this,r,this.bones.length,a);return this.bones.push(r),o}ram(t,e,n,i,r,a=.045,o=et.hydr){let l=this.bone("barrel"),c=this.bone("rod"),h=r*.86;l.bar([0,0,.04],[0,0,h],a,o,{seg:10}),l.bar([0,0,h-.03],[0,0,h+.03],a*1.18,et.black,{seg:10}),l.cyl(a*.9,a*3,et.iron,[0,0,0]),c.bar([0,0,.02],[0,0,h],a*.52,et.chrome,{seg:8}),c.cyl(a*.85,a*3,et.iron,[0,0,0]),this.rams.push({pa:t.obj,a:new X(...e),pb:n.obj,b:new X(...i),barrel:l.obj,rod:c.obj})}link(t,e,n,i=.05){let r=this.bone(t);r.bar([0,0,0],[0,0,1],e,n);let a=this.bone(t+"E"),o=this.bone(t+"F");return i&&(a.cyl(i,i*1.5,et.iron,[0,0,0],null,10),o.cyl(i,i*1.5,et.iron,[0,0,0],null,10)),{bar:r.obj,e1:a.obj,e2:o.obj}}placeLink(t,e,n){Wn.subVectors(n,e);let i=Wn.length()||1e-4;t.bar.position.copy(e),t.bar.quaternion.setFromUnitVectors(If,Wn.multiplyScalar(1/i)),t.bar.scale.set(1,1,i),t.e1.position.copy(e),t.e2.position.copy(n)}toGroup(t,e,n){for(n.copy(e);t!==this.group;)t.updateMatrix(),n.applyMatrix4(t.matrix),t=t.parent;return n}updateRams(){for(let t of this.rams)this.toGroup(t.pa,t.a,ko),this.toGroup(t.pb,t.b,No),Wn.subVectors(No,ko).normalize(),t.barrel.position.copy(ko),t.barrel.quaternion.setFromUnitVectors(If,Wn),t.rod.position.copy(No),t.rod.quaternion.setFromUnitVectors(If,Wn.negate())}build(){let t=this.bones.map(()=>new Yt);this.skeleton=new Ua(this.bones,t),this.material=Uh(this.lamps),this.glassMaterial=this.glass.idx.length?Bg():null,this.tris=0;for(let[e,n]of[[this.solid,this.material],[this.glass,this.glassMaterial]]){if(!e.idx.length)continue;let i=new _e,r=e.pos.length/3,a=new Uint8Array(r*4);for(let h=0;h<r;h++)a[h*4]=255;i.setAttribute("position",new ee(e.pos,3));let o=new Int8Array(r*4);for(let h=0;h<r;h++)o[h*4]=Math.round(e.nor[h*3]*127),o[h*4+1]=Math.round(e.nor[h*3+1]*127),o[h*4+2]=Math.round(e.nor[h*3+2]*127);let l=new ss(o,4);i.setAttribute("normal",new Rn(l,3,0,!0)),i.setAttribute("color",new ee(e.col,3)),i.setAttribute("aSurf",new qe(new Uint8Array(e.surf.map(Math.round)),4)),i.setAttribute("skinIndex",new qe(new Uint8Array(e.bone),4)),i.setAttribute("skinWeight",new qe(a,4,!0)),i.setIndex(r>65535?new Os(e.idx,1):new zs(e.idx,1));let c=new Fa(i,n);c.bind(this.skeleton,new Yt),c.frustumCulled=!1,c.castShadow=n===this.material,c.receiveShadow=n===this.material,c.renderOrder=n===this.material?0:5,this.group.add(c),this.meshes.push(c),this.tris+=e.idx.length/3}return this.solid=this.glass=null,this}dispose(){for(let t of this.meshes)t.geometry.dispose();this.material?.dispose(),this.glassMaterial?.dispose(),this.skeleton?.dispose(),this.group.removeFromParent()}};var ir=Math.PI;function zo(s,t,e=0){let{R:n,w:i,rim:r,lugs:a=21,lugH:o=.055,rimMat:l,dish:c=.1,seg:h=40,hub:d=.13,nuts:f=10,inner:m=!0}=t,u=i/2,v=n-o,p=v-r;s.add(Ee([[-u*.74,r-.03],[-u*.8,r+p*.1],[-u*.99,r+p*.42],[-u*.98,r+p*.68],[-u*.84,v-.022],[-u*.4,v-.002],[0,v+.004],[u*.4,v-.002],[u*.84,v-.022],[u*.98,r+p*.68],[u*.99,r+p*.42],[u*.8,r+p*.1],[u*.74,r-.03]],h,{crease:.9}),et.rubber,[e,0,0]);let g=u*1.05/n,_=Math.min(.036*n/1.02,ir*n/a*.24)/n,M=[[-.02,v-.01,n-.004,0,.9],[u*.45,v-.012,n,.5,1],[u*.93,v-.04,n-.014,1,1.15],[u*1.02,r+p*.72,r+p*.8,1.08,1]];for(let x of[1,-1])for(let S=0;S<a;S++){let E=(S+(x>0?0:.5))/a*ir*2;s.add(Xe(M.map(([T,R,I,C,F],P)=>{let k=E+C*g,A=_*F,D=P===3?.03:0,O=(W,U,V)=>[V*x+e,U*Math.cos(W),U*Math.sin(W)];return[O(k-A*1.25,R,T),O(k-A*.8,I,T+D),O(k+A*.8,I,T+D),O(k+A*1.25,R,T)]}),{crease:.5}),et.tread)}let y=c,w=u*.74;s.add(Ee([[w-y-.07,r-.075],[w-y-.07,r-.02],[w,r+.02],[w+.02,r+.035],[w+.05,r+.03],[w+.05,r-.01],[w+.02,r-.055]],32,{closed:!0,crease:.6}),l,[e,0,0]),s.add(Ee([[-w-.045,r-.02],[-w-.045,r+.03],[-w,r+.02],[-w+.1,r-.02],[-w+.1,r-.06]],28,{closed:!0,crease:.6}),l,[e,0,0]),s.add(Ee([[-w+.06,0],[-w+.06,r-.03],[-w+.1,r-.03],[-w+.1,0]],24,{crease:.5}),et.chassis,[e,0,0]),s.add(Ee([[w-y-.12,0],[w-y-.12,r*.96],[w-y-.05,r-.05],[w-y-.03,r*.78],[w-y+.05,r*.6],[w-y+.06,r*.42],[w-y+.02,d*1.25],[w-y+.02,0]],28,{crease:.5}),l,[e,0,0]);let b=t.windows??8;for(let x=0;x<b;x++){let S=(x+.5)/b*ir*2,E=r*.79;s.add(vs(.03,r*.13,r*.24,{b:.012}),et.black,[e+w-y-.024,E*Math.cos(S),E*Math.sin(S)],[S,0,0])}for(let x=0;x<f;x++){let S=x/f*ir*2,E=r*.36;s.add(_s(.021,.05,6,.2),et.steel,[e+w-y+.06,E*Math.cos(S),E*Math.sin(S)])}s.add(_s(d,.22,16,.25),t.hubMat??l,[e+w-y+.08,0,0]),s.add(_s(d*.55,.06,12,.3),et.iron,[e+w-y+.2,0,0]),m&&s.add(_s(d*1.5,.12,14),et.chassis,[e-w+.02,0,0])}function Hh(s,t,e,n,i=0,r=0,a=0,o=!0){let l=e/2;s.within([i,r,a],null,()=>{if(s.add(Ee([[-l*.8,t*.56],[-l,t*.72],[-l*.92,t*.92],[-l*.5,t],[l*.5,t],[l*.92,t*.92],[l,t*.72],[l*.8,t*.56]],22,{crease:.8}),et.rubber),s.add(Ee([[-l*.45,0],[-l*.5,t*.3],[-l*.84,t*.58],[l*.84,t*.58],[l*.5,t*.3],[l*.55,0]],16,{crease:.5}),n),s.add(_s(t*.16,e*1.05,8),et.iron),o)for(let c=0;c<14;c++){let h=c/14*ir*2;s.add(vs(e*.86,.022,.035,{b:.006}),et.tread,[0,t*Math.cos(h),t*Math.sin(h)],[h,0,0])}})}var Bh=class{constructor(t,e,n,i,r,a){let o=t-i,l=e-r,c=Math.hypot(o,l),h=Math.atan2(l,o),d=Math.asin((n-a)/c);this.at=-(h+d),this.ab=-(h-d)+0,this.c=[t,e,n,i,r,a];let f=Math.sqrt(c*c-(n-a)**2);this.run=f,this.T=this.at,this.B=ir-(h-d),this.l0=n*(this.B-this.T),this.l1=a*(ir*2-(this.B-this.T)),this.len=this.l0+this.l1+f*2}at_(t,e){let[n,i,r,a,o,l]=this.c;t=(t%this.len+this.len)%this.len;let c,h,d,f;if(t<this.l0)c=this.T+t/r,h=n,d=i,f=r;else if((t-=this.l0)<this.run){c=this.B;let m=t/this.run;h=n+(a-n)*m,d=i+(o-i)*m,f=r+(l-r)*m}else if((t-=this.run)<this.l1)c=this.B+t/l,h=a,d=o,f=l;else{t-=this.l1,c=this.T;let m=t/this.run;h=a+(n-a)*m,d=o+(i-o)*m,f=l+(r-l)*m}return e.a=c,e.z=h+Math.sin(c)*f,e.y=d+Math.cos(c)*f,e}};var Fe=Math.PI,M2=s=>{let t=s.colors;return{body:er(t.body,.3,0,.3),dark:de(t.dark,.42,.05,.5),accent:er(t.accent,.34,0,.3),rim:er(t.rim,.38,0,.45),cab:de(t.cab,.36,0,.2)}};function Wh(s,t,e){let{z0:n,z1:i,y0:r,y1:a,wb:o,wt:l,rf:c=.12,rr:h=-.1,pr:d=.035,mid:f=.5}=e,m=n+(i-n)*f,u=(E,T,R)=>[o+(l-o)*E,r+(a-r)*E,T+R*E],v=.012,p=E=>{let T=o+(l-o)*E-v,R=r+(a-r)*E,I=n+c*E+v,C=i+h*E-v,F=.07;return[[-T,R,C],[-T,R,I],[-T*.5,R,I-F],[T*.5,R,I-F],[T,R,I],[T,R,C],[T*.5,R,C+.03],[-T*.5,R,C+.03]]};s.add(Xe([p(.02),p(.98)],{caps:!1,crease:.3}),et.glass),s.sym(()=>{s.bar(u(0,n,c),u(1,n,c),[.065,.09],t.cab),s.bar(u(0,i,h),u(1,i,h),[.075,.1],t.cab),s.bar(u(0,m,0),u(1,m,0),[.05,.06],t.cab),s.bar(u(0,n,0),u(0,i,0),[.07,.08],t.cab),s.bar(u(.985,n,c),u(.985,i,h),[.06,.06],t.cab),s.bar([o*1.02,r+.62,m-.1],[o*1.04,r+.62,m-.34],.014,et.steel)});let g=u(0,n,0),_=u(0,i,0);s.bar([-g[0],r,n],[g[0],r,n],[.07,.08],t.cab),s.bar([-_[0],r,i],[_[0],r,i],[.07,.08],t.cab);let M=.42,y=u(M,i,h);s.bar([-y[0],y[1]-.25,y[2]+.02],[y[0],y[1]-.25,y[2]+.02],[.03,.035],t.cab),s.bar([-.08,y[1]+.55,i+h*.85+.05],[.28,y[1]+.15,i+h*.6+.05],.009,et.black);let w=m+.18,b=r+.5;s.box(o*1.86,.05,i-n-.06,et.black,[0,r+.02,(n+i)/2]),s.box(.5,.42,.44,et.black,[0,r+.24,w]),s.box(.52,.12,.5,et.seat,[0,b,w],null,{b:.05}),s.box(.48,.62,.12,et.seat,[0,b+.36,w+.26],[.14,0,0],{b:.05}),s.box(.2,.32,.6,et.plastic,[.4,b+.03,w-.05],null,{b:.04}),s.box(.26,.2,.03,et.gloss,[.5,b+.42,w-.4],[-.3,-.35,0]),s.bar([0,r,n+.22],[0,r+.66,n+.42],[.16,.12],et.plastic),s.add(Ee([[-.014,.17],[0,.156],[.014,.17],[0,.186]],18,{closed:!0}),et.black,[0,r+.72,n+.46],[0,0,Fe/2-0].map((E,T)=>T===0?0:E));let x=e.shirt??de("#b8452f",.9,0,0),S=e.hat??t.body;s.add(Xe([$e(.17,-.1,.1,.08,.08,b+.05,"xz"),$e(.2,-.12,.12,.1,.1,b+.34,"xz"),$e(.19,-.1,.1,.09,.09,b+.5,"xz"),$e(.07,-.06,.06,.05,.05,b+.58,"xz")]),x,[0,0,w+.06]),s.add(Ee([[-.1,0],[-.085,.06],[0,.105],[.09,.07],[.11,0]],12,{crease:2}),et.skin,[0,b+.68,w+.04],[0,0,Fe/2]),s.add(Ee([[.02,0],[.02,.118],[.07,.112],[.13,.06],[.14,0]],12,{crease:1.2}),S,[0,b+.69,w+.04],[0,0,Fe/2]),s.box(.16,.018,.14,S,[0,b+.72,w-.12],[.12,0,0]),s.sym(()=>{s.bar([.2,b+.44,w+.04],[.25,b+.2,w-.14],.05,x),s.bar([.25,b+.2,w-.14],[.13,b+.24,n+.5],.04,et.skin),s.bar([.1,b+.08,w],[.12,b+.06,w-.38],.075,et.denim),s.bar([.12,b+.06,w-.38],[.12,r+.06,w-.44],.06,et.denim)})}function Xh(s,t,e,{z0:n,z1:i,w:r,y:a,h:o,r:l=.16,crown:c=.3}){let h=(n+i)/2,d=(i-n)/2,f=(m,u,v)=>$e(r*m,h-d*m-(v??0),h+d*m,l*m,l*m,u,"xz",4);s.add(Xe([f(.9,a-.05),f(.94,a)],{crease:.5}),e),s.add(Xe([f(.95,a-.005),f(1,a+o*.16),f(1.005,a+o*.42),f(.96,a+o*.68),f(.82,a+o*.88),f(.5,a+o*.985),f(.2,a+o)],{crease:.95}),t)}var Oo=(s,t,e,n,i,r,a,o=.045,l=.07,c=16)=>s.add(Ee([[e,i-l*.2],[e,i+o],[n-.05,i+o],[n,i+o*.5],[n+.01,i-l],[n-.025,i-l],[n-.05,i]],c,{a0:r,a1:a,closed:!0,crease:.7}),t);function qh(s,t,e,n,i,r=.42){s.sym(()=>{s.hose([[e,n,i],[e+r*.6,n+.04,i-.1],[e+r,n-.06,i-.12]],.018,et.black,6),s.box(.2,.36,.06,et.black,[e+r+.02,n-.24,i-.12],[0,.18,0],{b:.03}),s.box(.16,.3,.012,et.chrome,[e+r+.02,n-.24,i-.086],[0,.18,0],{b:.004})})}var Bo=(s,t,e,n)=>{s.cyl(.05,.06,et.black,[t,e,n],[0,0,Fe/2],10),s.add(Ee([[0,.062],[.08,.06],[.13,.04],[.145,0]],12),et.amber,[t,e+.02,n],[0,0,Fe/2])},Zi=(s,t,e,n,i=1,r=et.lamp,a=0)=>{s.box(.17,.11,.07,et.black,[t,e,n],[0,a,0],{b:.02}),s.box(.14,.08,.02,r,[t,e,n+.035*i],[0,a,0],{b:.008})};function kf(s,t,e,n,i,r=.065){s.bar([t,n,e],[t,n+(i-n)*.62,e],r*1.45,et.black,{seg:14});for(let a=0;a<6;a++)s.box(.018,(i-n)*.075,.012,et.gloss,[t,n+(i-n)*(.1+a*.09),e+r*1.45],null,{b:.003});s.add(ys(nr([[t,n+(i-n)*.55,e],[t,i-.14,e],[t,i-.03,e+.03],[t,i+.03,e+.12]],8),Df(r*.8,12),{up:null}),et.chrome),s.cyl(r*.62,.02,et.gloss,[t,i+.034,e+.128],[0,Fe/2,.55],10)}function $h(s,t,{zb:e,y:n=.95,w:i=.46,zh:r}){s.box(i*1.55,.62,.5,et.chassis,[0,n-.08,e-.22],null,{b:.05}),s.box(.3,.34,.12,et.iron,[0,n+.24,e+.04],null,{b:.03}),s.sym(()=>{s.box(.07,.16,.5,et.iron,[i*.7,n+.34,e+.12],[-.2,0,0],{b:.02}),s.bar([i*.88,.62,e-.25],[i*.88,.62,e+.02],[.08,.14],et.iron)}),s.box(.34,.12,.1,et.black,[.26,n+.2,e+.07],null,{b:.02});for(let a=0;a<4;a++)s.cyl(.028,.06,[et.redRef,et.amberRef,et.hydr,et.steel][a],[.14+a*.075,n+.2,e+.13],[0,Fe/2,0],8);s.cyl(.035,.24,et.steel,[0,n-.22,e+.1],[0,Fe/2,0],8),s.box(.26,.2,.18,et.black,[0,n-.1,e+.1],null,{b:.03}),s.box(.14,.05,Math.max(.3,r-e+.35),et.iron,[0,.46,(e+r)/2-.12])}var Nf=(s,t,e,n,i=1)=>{s.box(.24*i,.13,.07,et.black,[t,e,n],null,{b:.02}),s.box(.12*i,.09,.02,et.red,[t+.05*i,e,n+.034],null,{b:.006}),s.box(.07*i,.09,.02,et.amberRef,[t-.06*i,e,n+.034],null,{b:.006})},Yh=(s,t,e,n,i,r,a,o=et.gloss)=>{for(let l=0;l<r;l++){let c=n+(i-n)*(l+.5)/r;s.box(.02,a,Math.abs(i-n)/r*.55,o,[t,e,c],[0,0,0],{b:.006})}};function qg(s,t,e){let n={rear:{R:1.03,w:.68,rim:.56,lugs:21,rimMat:e.rim,dish:.14,seg:44},front:{R:.79,w:.54,rim:.4,lugs:19,rimMat:e.rim,dish:.03,seg:38}},i=t.wheelbase,r=s.bone("chassis"),a=s.bone("body",null,[0,.95,-1.4],!0);r.box(.62,.62,2.5,et.chassis,[0,.98,-.95],null,{b:.08}),r.bar([-.8,1.03,0],[.8,1.03,0],.17,et.chassis,{seg:14}),r.box(.46,.34,1.7,et.chassis,[0,.86,-2.8],null,{b:.05}),r.bar([-.62,.72,-i],[.62,.72,-i],[.2,.2],e.dark),r.cyl(.05,1.5,et.steel,[0,.62,-i+.2],null,8),r.sym(()=>{r.box(.36,.42,1,e.dark,[.52,.86,-1.5],null,{b:.07});for(let c=0;c<3;c++)r.box(.34,.04,.4,et.iron,[.72,.55+c*.28,-1.42+c*.05]);r.bar([.88,.5,-1.62],[.86,1.3,-1.5],[.03,.05],et.black)}),$h(r,e,{zb:.42,zh:t.rearAxleToHitch,y:1.02});let o=(c,h,d,f,m)=>$e(h,d,f,m,.05,c,"xy",4);a.add(Xe([o(-1.42,.44,1.3,2.24,.18),o(-2.2,.45,1.28,2.21,.2),o(-3,.44,1.25,2.12,.21),o(-3.55,.41,1.2,1.99,.22),o(-3.84,.37,1.16,1.84,.22),o(-3.97,.3,1.14,1.66,.17)],{crease:.9}),e.body),a.add(Xe([[-1.5,2.23,.2],[-2.3,2.215,.21],[-3.1,2.12,.18],[-3.6,2,.12]].map(([c,h,d])=>[[-d,h-.03,c],[d,h-.03,c],[d-.05,h+.035,c],[-d+.05,h+.035,c]]),{crease:.5}),e.body),a.box(.24,.02,.5,et.black,[0,2.245,-1.85],[-.02,0,0]),a.box(.74,.6,2.35,et.black,[0,1.08,-2.65],null,{b:.06}),a.add(Xe([$e(.31,.86,1.46,.12,.08,-3.98),$e(.34,.84,1.5,.13,.08,-3.86),$e(.34,.84,1.5,.13,.08,-3.5)],{crease:.7}),et.black);for(let c=0;c<6;c++)a.box(.5,.018,.03,et.gloss,[0,.96+c*.075,-3.99]);a.sym(()=>{Yh(a,.432,1.55,-2.1,-3.35,9,.3),a.add(fi([[-1.5,1.98],[-3.72,1.7],[-3.72,1.645],[-1.5,1.9]],.02,.004),e.accent,[.452,0,0],[0,-.012,0]),a.box(.2,.1,.05,et.head,[.2,1.66,-3.93],[-.5,.25,0],{b:.02}),a.box(.12,.09,.05,et.head,[.24,.98,-3.97],[0,.2,0],{b:.02})});for(let c=-3;c<=3;c++)r.box(.105,.42,.34,c%2?et.chassis:e.dark,[c*.113,.78,-4.18],null,{b:.035});r.box(.5,.14,.4,et.iron,[0,.74,-3.86]),a.box(1.22,.3,1.75,e.dark,[0,1.3,-.62],null,{b:.06,tx:1.04}),Wh(a,e,{z0:-1.5,z1:.2,y0:1.42,y1:2.95,wb:.64,wt:.69,rf:.14,rr:.04,mid:.52}),Xh(a,e.body,et.black,{z0:-1.56,z1:.44,w:.8,y:2.97,h:.34,r:.3});for(let c of[-.5,.5])Zi(a,c,2.93,.4),Zi(a,c,2.93,-1.55,-1);for(let c of[-.28,.28])Zi(a,c,2.93,-1.57,-1);Bo(a,-.52,3.22,.1),qh(a,e,.7,2.72,-1.36,.5),kf(a,.58,-1.7,1.5,3.12),a.bar([-.58,1.4,-1.7],[-.58,2.35,-1.7],.085,et.black,{seg:12}),a.cyl(.1,.12,et.black,[-.58,2.4,-1.7],[0,0,Fe/2]),a.within([0,1.03,0],null,()=>a.sym(()=>{Oo(a,e.body,.52,.9,1.13,-1.02,1.12,.05,.09,20),Oo(a,et.black,.87,1.02,1.125,-.95,1.05,.03,.03,18),a.add(fi([[-.98,.1],[-.96,.6],[-.55,1.05],[0,1.17],[.5,1.06],[.92,.66],[1,.3],[.5,.05]],.05),e.body,[.55,0,0]),a.box(.26,.05,.5,e.dark,[.72,1.195,-.05],null,{b:.02})})),a.sym(()=>{Nf(a,.74,1.7,1)}),a.box(1.1,.5,.12,e.body,[0,1.5,.34],[-.1,0,0],{b:.04}),a.box(.5,.24,.04,e.dark,[0,1.52,.41],[-.1,0,0]);let l=$g(s,r,n,{xr:1,xf:.97,wb:i,fender:c=>Oo(c,et.black,-.24,.16,.87,-.35,1,.03,.04,12)});return{body:a,wheels:l,exhaust:[.58,3.18,-1.52],pivotY:.9}}function $g(s,t,e,{xr:n,xf:i,wb:r,fender:a}){let o=[];for(let l of[1,-1]){let c=s.bone("wr"+l,null,[l*n,e.rear.R-.02,0]);c.within([0,0,0],[0,l>0?0:Fe,0],()=>zo(c,e.rear)),o.push({o:c.obj,R:e.rear.R,x:l*n,z:0});let h=s.bone("k"+l,null,[l*i,e.front.R-.015,-r]);h.box(.2,.4,.24,et.chassis,[-l*.26,.02,0],null,{b:.04}),h.cyl(.15,.2,et.chassis,[-l*.18,0,0],null,14),a&&(h.within([0,0,0],null,()=>{if(l<0){let f=h.pre;h.pre=f.clone().multiply(new Yt().makeScale(-1,1,1)),a(h),h.pre=f}else a(h)}),h.bar([-l*.2,.2,.05],[-l*.2,e.front.R+.1,.1],[.05,.05],et.black));let d=s.bone("wf"+l,h,[0,0,0]);d.within([0,0,0],[0,l>0?0:Fe,0],()=>zo(d,e.front)),o.push({o:d.obj,R:e.front.R,x:l*i,z:-r,k:h.obj})}return o}function w2(s,t,e){let n={rear:{R:.86,w:.5,rim:.46,lugs:19,lugH:.048,rimMat:e.rim,dish:.12,seg:38,nuts:8,windows:6},front:{R:.56,w:.36,rim:.28,lugs:17,lugH:.036,rimMat:e.rim,dish:.03,seg:32,hub:.09,nuts:6,windows:6}},i=t.wheelbase,r=de("#f3f1e6",.34,0,.3),a=s.bone("chassis"),o=s.bone("body",null,[0,.8,-1.1],!0);a.box(.5,.5,2,et.chassis,[0,.82,-.75],null,{b:.09}),a.bar([-.62,.86,0],[.62,.86,0],.13,et.chassis,{seg:14}),a.box(.34,.26,1.4,et.chassis,[0,.66,-2.2],null,{b:.05}),a.bar([-.6,.54,-i],[.6,.54,-i],[.14,.14],e.dark),$h(a,e,{zb:.32,zh:t.rearAxleToHitch,y:.92,w:.4}),a.sym(()=>{a.box(.26,.3,.7,e.dark,[.44,.66,-1.3],null,{b:.09});for(let h=0;h<2;h++)a.box(.28,.035,.34,et.iron,[.66,.42+h*.27,-1.02])});let l=(h,d,f,m,u,v=.1)=>$e(d,f,m,u,v,h,"xy",6);o.add(Xe([l(-1.16,.4,.98,1.74,.3),l(-1.9,.4,.96,1.72,.32),l(-2.6,.385,.93,1.66,.33),l(-2.98,.35,.92,1.58,.32,.13),l(-3.16,.28,.98,1.46,.23,.16),l(-3.22,.18,1.06,1.34,.13,.12)],{crease:1.2}),e.body),o.add(Xe([$e(.27,.84,1.24,.17,.09,-3.2,"xy",5),$e(.29,.82,1.26,.18,.1,-3.1,"xy",5),$e(.29,.82,1.26,.18,.1,-2.7,"xy",5)],{crease:.8}),r),o.add(Xe([$e(.21,.89,1.19,.13,.06,-3.215,"xy",5),$e(.21,.89,1.19,.13,.06,-3.1,"xy",5)],{crease:.7}),et.black);for(let h=-3;h<=3;h++)o.box(.018,.26,.02,et.chrome,[h*.052,1.03,-3.22]);o.sym(()=>{o.add(Ee([[0,0],[0,.1],[.05,.118],[.2,.1],[.24,.05],[.25,0]],18,{crease:.7}),e.body,[.33,1.38,-3.12],[0,-Fe/2,0]),o.cyl(.118,.03,et.chrome,[.33,1.38,-3.13],[0,Fe/2,0],18),o.cyl(.095,.03,et.head,[.33,1.38,-3.145],[0,Fe/2,0],16),Yh(o,.397,1.24,-1.75,-2.6,7,.2),o.box(.02,.05,1.75,r,[.4,1.42,-2.08],[0,0,0],{b:.008})});for(let h=-1;h<=1;h++)a.box(.13,.28,.22,e.dark,[h*.14,.66,-3.24],null,{b:.05});a.box(.32,.1,.5,et.iron,[0,.66,-2.95]),o.box(1.16,.26,1.4,e.dark,[0,1.13,-.46],null,{b:.08}),Wh(o,e,{z0:-1.16,z1:.18,y0:1.24,y1:2.6,wb:.6,wt:.62,rf:.02,rr:-.02,mid:.6,shirt:de("#e9c04a",.9,0,0),hat:de("#d9c08a",.9,0,0)}),Xh(o,r,e.dark,{z0:-1.36,z1:.36,w:.75,y:2.61,h:.3,r:.3});for(let h of[-.46,.46])Zi(o,h,2.57,.3);for(let h of[-.46,.46])Zi(o,h,2.57,-1.32,-1);Bo(o,.4,2.85,.02),qh(o,e,.62,2.4,-1.1,.34),o.bar([.26,1.66,-1.9],[.26,2.2,-1.9],.055,et.black,{seg:12}),o.bar([.26,2.16,-1.9],[.26,2.6,-1.9],.035,et.chrome,{seg:10}),o.box(.09,.012,.09,et.chrome,[.26,2.63,-1.88],[.5,0,0]),o.within([0,.86,0],null,()=>o.sym(()=>{Oo(o,e.body,.46,1.05,.95,-1.35,1.12,.05,.13,22),o.add(fi([[-.93,.02],[-.86,.45],[-.5,.84],[0,.98],[.5,.84],[.83,.48],[.8,.2],[.4,-.05]],.05),e.body,[.5,0,0])})),o.sym(()=>{o.add(Ee([[0,0],[0,.07],[.05,.06],[.07,0]],12),et.red,[.8,1.36,.89],[0,-Fe/2,0]),o.cyl(.085,.05,et.chrome,[.8,1.36,.875],[0,Fe/2,0],14)}),o.box(.86,.36,.1,e.body,[0,1.3,.28],null,{b:.05});let c=$g(s,a,n,{xr:.8,xf:.74,wb:i,fender:h=>Oo(h,e.body,-.17,.2,.63,-.7,1.15,.03,.06,12)});return{body:o,wheels:c,exhaust:[.26,2.68,-1.86],pivotY:.7}}function S2(s,t,e){let n={R:1.04,w:.62,rim:.56,lugs:20,rimMat:e.rim,dish:.12,seg:40,hubMat:e.body,hub:.17},i=t.wheelbase,r=-i/2,a=s.bone("chassis"),o=s.bone("front",null,[0,0,r],!0),l=s.bone("bodyR",null,[0,1,-.4],!0),c=s.bone("body",o,[0,1.1,-3.6],!0),h=[.86,1.58];for(let[m,u]of[[a,0],[o,-i]])m.bar([-1.7,1.02,u],[1.7,1.02,u],.19,et.chassis,{seg:14}),m.sym(()=>m.cyl(.3,.3,et.chassis,[.4,1.02,u],null,18)),m.box(.62,.52,1.5,et.chassis,[0,1,u],null,{b:.08});a.sym(()=>a.box(.12,.42,2.2,e.dark,[.4,1.02,-.62],null,{b:.03})),o.sym(()=>o.box(.12,.42,3.4,e.dark,[.42,1.02,-3.75],null,{b:.03})),a.box(.5,.1,.75,e.dark,[0,1.3,r+.24],null,{b:.03}),a.box(.5,.1,.75,e.dark,[0,.72,r+.24],null,{b:.03}),o.box(.44,.1,.7,et.iron,[0,1.18,r-.22],null,{b:.03}),o.box(.44,.1,.7,et.iron,[0,.84,r-.22],null,{b:.03}),a.cyl(.11,.78,et.steel,[0,1,r],[0,0,Fe/2],14);for(let m of[1,-1])s.ram(a,[m*.52,1,-1],o,[m*.52,1,-.72+0],.95,.06,et.black);$h(a,e,{zb:.72,zh:t.rearAxleToHitch,y:1.1,w:.56}),l.box(1,.42,1.9,e.body,[0,1.52,-.32],null,{b:.06}),l.box(.86,.05,1.7,et.iron,[0,1.75,-.32]);for(let m=0;m<6;m++)l.box(.8,.02,.05,et.chassis,[0,1.78,-1+m*.27]);l.add(Ee([[-.52,0],[-.52,.24],[-.48,.28],[.48,.28],[.52,.24],[.52,0]],22,{crease:.6}),e.dark,[0,2.02,-.82]),l.cyl(.07,.07,et.chrome,[.3,2.31,-.82],[0,0,Fe/2]),l.sym(()=>l.box(.06,.6,.08,et.chassis,[.4,2.02,-.82])),l.sym(()=>{l.box(1.36,.06,1.5,e.body,[1.2,2.2,.02],null,{b:.025}),l.box(1.36,.34,.06,e.body,[1.2,2.05,.88],[-.42,0,0],{b:.02}),l.box(1.36,.36,.06,e.body,[1.2,2.04,-.84],[.45,0,0],{b:.02}),l.box(.08,.6,1.2,e.dark,[.54,1.9,0],null,{b:.02}),l.box(1.2,.02,.14,et.black,[1.2,2.235,.5]),l.box(1.2,.02,.14,et.black,[1.2,2.235,-.42]),Nf(l,1.62,2.06,.94,1.3),l.box(.2,.2,.02,et.redRef,[.7,1.55,.7])}),l.box(1,.42,.08,e.body,[0,1.56,.66],null,{b:.03}),l.box(.74,.12,.03,et.black,[0,1.62,.71]);let d=(m,u,v,p,g)=>$e(u,v,p,g,.04,m,"xy",3);c.add(Xe([d(-3.1,.56,1.3,2.5,.12),d(-4.3,.56,1.28,2.44,.12),d(-5.3,.54,1.26,2.34,.13),d(-5.72,.52,1.24,2.24,.14),d(-5.84,.47,1.26,2.12,.1)],{crease:.7}),e.body),c.box(.66,.05,2.3,et.black,[0,2.44,-4.4],[-.062,0,0],{b:.02});for(let m=0;m<8;m++)c.box(.56,.03,.1,et.gloss,[0,2.505-m*.0155,-3.6-m*.25],[-.062,0,0]);c.box(.86,.72,.08,et.black,[0,1.72,-5.83],null,{b:.03});for(let m=0;m<7;m++)c.box(.78,.03,.05,et.iron,[0,1.45+m*.09,-5.875]);c.box(.94,.08,.07,e.body,[0,2.12,-5.85],null,{b:.02}),c.sym(()=>{c.box(.22,.14,.05,et.head,[.3,2.02,-5.89],null,{b:.02}),c.box(.02,.16,2.2,et.black,[.562,2.2,-4.4],[-.045,0,0]),Yh(c,.555,1.75,-3.5,-5.2,10,.42)}),o.box(1.2,.5,.3,e.dark,[0,1,-5.78],null,{b:.06}),o.box(1,.16,.1,e.body,[0,1.06,-5.92],null,{b:.03}),c.sym(()=>{c.box(1.3,.06,1.7,e.body,[1.2,2.2,-3.94],null,{b:.025}),c.box(1.3,.34,.06,e.body,[1.2,2.05,-4.86],[.42,0,0],{b:.02}),c.box(1.2,.02,.14,et.black,[1.2,2.235,-4.5]);for(let m=0;m<4;m++)c.box(.4,.035,.2,et.iron,[1.3,.75+m*.36,-2.8+m*.03]);c.bar([1.5,.7,-2.75],[1.5,2.15,-2.72],[.035,.05],et.black),c.bar([1.1,.7,-2.75],[1.1,2.15,-2.72],[.035,.05],et.black),c.hose([[1.78,2.22,-3.2],[1.78,2.95,-3.2],[1.78,3,-3.3],[1.78,3,-4.3],[1.78,2.95,-4.45],[1.78,2.22,-4.45]],.022,et.amberRef,16)}),c.box(1.6,.36,1.7,e.dark,[0,1.95,-2.75],null,{b:.05}),Wh(c,e,{z0:-3.45,z1:-1.86,y0:2.12,y1:3.55,wb:.86,wt:.88,rf:.18,rr:-.02,mid:.5,pr:.05,shirt:de("#4a5a3a",.9,0,0),hat:de("#26282b",.9,0,0)}),Xh(c,e.body,et.black,{z0:-3.6,z1:-1.62,w:1.02,y:3.56,h:.24,r:.14}),c.box(1.3,.1,1.1,et.black,[0,3.79,-2.55],null,{b:.04}),c.box(.7,.06,.6,e.dark,[0,3.85,-2.55],null,{b:.02});for(let m of[-.8,-.5,.5,.8])Zi(c,m,3.52,-1.68),Zi(c,m,3.52,-3.56,-1);Bo(c,-.8,3.78,-1.85),Bo(c,.8,3.78,-1.85),qh(c,e,.92,3.3,-3.3,.5);for(let m of[1,-1])kf(c,m*.74,-3.66,2.25,3.95,.085);let f=[];for(let[m,u]of[[a,0],[o,-i]])for(let v of[1,-1]){let p=s.bone("w",m===o?o:null,[0,n.R-.02,u],m===o),g=p.pre;p.pre=new Yt,p.within([0,0,0],[0,v>0?0:Fe,0],()=>{zo(p,{...n,dish:.26,inner:!1,hub:.1},h[0]),zo(p,n,h[1]),p.cyl(.22,.2,e.dark,[(h[0]+h[1])/2,0,0],null,16)}),f.push({o:p.obj,R:n.R,x:v*1.22,z:u})}return{body:c,bodyR:l,front:o,wheels:f,exhaust:[.74,4,-3.5],exhaust2:[-.74,4,-3.5],exhaustFront:!0,pivotY:1}}function E2(s,t,e){let n=s.bone("chassis"),i=s.bone("body",null,[0,1,-1.5],!0),r=1.14,a=.66,o=e.accent,l=new Bh(0,.93,.84,-t.wheelbase,.69,.6),c={},h=[],d=72,f=[[-a/2,0],[-a/2,.035],[a/2,.035],[a/2,0]];for(let p=0;p<d;p++){l.at_(p/d*l.len,c);let g=Math.cos(c.a),_=Math.sin(c.a);h.push(f.map(([M,y])=>[M,c.y+g*y,c.z+_*y]))}let m=Xe(h,{loop:!0,crease:.6});n.box(.7,.66,3.3,et.chassis,[0,1,-1.35],null,{b:.08}),n.bar([-.95,.93,0],[.95,.93,0],.2,et.chassis,{seg:14}),n.box(1.7,.26,.4,et.chassis,[0,.82,-2],null,{b:.05}),$h(n,e,{zb:.6,zh:t.rearAxleToHitch,y:1.06,w:.5});let u=[];n.sym(()=>{n.add(m,et.rubber,[r,0,0]),n.box(.2,.3,2.1,e.dark,[r,.56,-1.5],null,{b:.06}),n.box(.24,.16,1.2,et.chassis,[r,.78,-1.5],null,{b:.05}),n.box(.3,.1,.5,e.body,[r+.02,.76,-1.5],null,{b:.03})});for(let p of[1,-1]){let g=(_,M,y,w)=>{let b=s.bone("tw",null,[p*r,M,_]);b.within([0,0,0],[0,p>0?0:Fe,0],()=>{if(w){b.add(Ee([[-.27,y-.09],[-.27,y-.01],[.27,y-.01],[.27,y-.09]],32,{closed:!0}),et.black),b.add(Ee([[.02,0],[.02,y-.1],[.16,y-.09],[.2,y-.14],[.12,y*.62],[.16,y*.3],[.2,0]],28,{crease:.5}),e.dark);for(let x=0;x<10;x++){let S=x/10*Fe*2,E=y*.74;b.box(.06,y*.24,y*.2,et.gloss,[.165,E*Math.cos(S),E*Math.sin(S)],[S,0,0],{b:.02})}b.cyl(y*.26,.2,e.body,[.2,0,0],null,18);for(let x=0;x<8;x++){let S=x/8*Fe*2;b.cyl(.022,.05,et.steel,[.3,y*.19*Math.cos(S),y*.19*Math.sin(S)],null,6)}}else{b.add(Ee([[.03,0],[.03,y],[.25,y],[.27,y-.03],[.24,y*.6],[.26,0]],18,{crease:.5}),et.black),b.add(Ee([[-.25,0],[-.25,y],[-.03,y],[-.03,0]],18),et.black),b.cyl(y*.4,.05,e.dark,[.27,0,0],null,12);for(let x=0;x<5;x++){let S=x/5*Fe*2;b.box(.02,y*.2,y*.16,et.steel,[.265,y*.66*Math.cos(S),y*.66*Math.sin(S)],[S,0,0])}}}),u.push({o:b.obj,R:y,x:p*r,z:_})};g(0,.93,.84,!0),g(-3,.69,.6,!0);for(let _ of[-.95,-1.5,-2.05])g(_,.33,.235,!1)}let v=(p,g,_,M,y)=>$e(g,_,M,y,.03,p,"xy",2);i.add(Xe([v(-1.75,.5,1.4,2.32,.1),v(-2.7,.5,1.36,2.2,.11),v(-3.6,.46,1.28,2,.12),v(-4.05,.41,1.2,1.82,.13),v(-4.24,.33,1.14,1.6,.1)],{crease:.55}),e.body),i.add(Xe([[[-.3,2.34,-1.8],[.3,2.34,-1.8],[.34,2.3,-1.8],[-.34,2.3,-1.8]],[[-.24,2.225,-2.7],[.24,2.225,-2.7],[.28,2.17,-2.7],[-.28,2.17,-2.7]],[[-.12,2.02,-3.65],[.12,2.02,-3.65],[.15,1.97,-3.65],[-.15,1.97,-3.65]]],{crease:.4}),et.gloss),i.box(.8,.66,2.3,et.black,[0,1.16,-3],null,{b:.06}),i.add(Xe([$e(.34,.84,1.5,.1,.06,-4.27,"xy",2),$e(.39,.82,1.56,.1,.06,-4.1,"xy",2),$e(.4,.82,1.6,.1,.06,-3.6,"xy",2)],{crease:.6}),et.black);for(let p=0;p<5;p++)i.box(.56,.022,.03,e.body,[0,.95+p*.1,-4.275]);i.sym(()=>{i.add(fi([[-1.85,2.1],[-3.95,1.68],[-3.6,1.62],[-1.85,1.92]],.02,.004),o,[.498,0,0],[0,-.03,0]),Yh(i,.487,1.62,-2.2,-3.4,7,.3),i.box(.24,.07,.06,et.head,[.21,1.6,-4.2],[-.6,.35,-.2],{b:.02}),i.box(.14,.06,.05,et.head,[.24,1.38,-4.26],[0,.25,0],{b:.015})}),n.box(.86,.3,.26,e.dark,[0,.74,-4.2],null,{b:.06}),i.box(1.5,.34,1.9,e.dark,[0,1.6,-.86],null,{b:.05}),Wh(i,e,{z0:-1.78,z1:.08,y0:1.75,y1:3.12,wb:.76,wt:.84,rf:.3,rr:-.12,mid:.52,shirt:de("#3a4d63",.9,0,0),hat:e.accent}),Xh(i,e.body,et.black,{z0:-1.7,z1:.2,w:.96,y:3.13,h:.2,r:.12}),i.sym(()=>i.box(.13,.05,1.7,o,[.74,3.31,-.75],[0,0,-.1],{b:.02})),i.box(.9,.08,.7,et.black,[0,3.34,-.5],null,{b:.03}),i.box(1.7,.07,.16,et.black,[0,3.18,.24],null,{b:.03});for(let p of[-.72,-.44,.44,.72])Zi(i,p,3.09,.16);for(let p of[-.7,-.35,.35,.7])Zi(i,p,3.12,-1.68,-1);return Bo(i,.7,3.33,.02),qh(i,e,.86,2.95,-1.5,.52),kf(i,.68,-1.98,1.7,3.35,.075),i.bar([-.66,1.7,-1.98],[-.66,2.7,-1.98],.1,et.black,{seg:12}),i.sym(()=>{i.box(.74,.05,1.5,e.body,[r,1.93,-.2],null,{b:.02}),i.box(.74,.05,.62,e.body,[r,1.79,.76],[.5,0,0],{b:.02}),i.box(.74,.05,.8,e.body,[r,1.78,-1.28],[-.4,0,0],{b:.02}),i.box(.05,.5,2,e.dark,[r-.36,1.7,-.2],null,{b:.02}),i.box(.5,.02,1.2,et.black,[r,1.96,-.2]),Nf(i,r+.1,1.62,1.08,1.2);for(let p=0;p<3;p++)i.box(.42,.035,.2,et.iron,[r+.1,1+p*.28,-1.72+p*.06])}),i.box(1.3,.44,.1,e.body,[0,1.62,.34],[-.08,0,0],{b:.03}),i.box(.66,.18,.03,et.black,[0,1.64,.4],[-.08,0,0]),{body:i,wheels:u,exhaust:[.68,3.42,-1.82],pivotY:.9,track:{path:l,x:r,bw:a}}}var T2={verdant:qg,bluebell:w2,goliath:S2,rustler:E2},Vh=new Ke,aa={},Gh=(s,t,e)=>s<t?t:s>e?e:s,pi=s=>Number.isFinite(s)?s:0;function Ff(s){let t=new tr("tractor-"+s.id),e=M2(s),n=(T2[s.id]??qg)(t,s,e);t.build();let i=null,r=null;if(n.track){let{path:C,bw:F}=n.track,P=Math.round(C.len/.17),k=new tr("lug"),A=k.bone("b");for(let O of[1,-1])A.box(F*.52,.055,.062,et.tread,[O*F*.235,.03,O>0?0:.03],[0,O*.32,0],{b:.012});A.box(.07,.09,.07,et.tread,[0,-.07,0],null,{b:.015}),k.build();let D=k.meshes[0].geometry;D.deleteAttribute("skinIndex"),D.deleteAttribute("skinWeight"),r=Uh(t.lamps),i=new _n(D,r,P*2),i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.instanceMatrix.setUsage(hi),t.group.add(i),t.tris+=D.index.count/3*P*2,n.lugN=P,k.material.dispose()}let a=n.body.obj.position.clone(),o=n.bodyR?.obj.position.clone(),l=n.wheels.map((C,F)=>F*.7),c=[0,0],h=Math.max(...n.wheels.map(C=>Math.abs(C.x))),d=NaN,f=0,m=0,u=0,v=0,p=0,g=0,_=0,M=0,y=0,w=0,b=0,x=0,S=new X(...n.exhaust);function E(){let{path:C,x:F}=n.track,P=n.lugN,k=C.len/P;for(let A=0;A<2;A++)for(let D=0;D<P;D++){C.at_(D*k+c[A],aa);let O=.035;Vh.position.set(A?-F:F,aa.y+Math.cos(aa.a)*O,aa.z+Math.sin(aa.a)*O),Vh.rotation.set(aa.a,0,0),Vh.updateMatrix(),i.setMatrixAt(A*P+D,Vh.matrix)}i.instanceMatrix.needsUpdate=!0}let T={group:t.group,rig:t,drawCalls:t.meshes.length+(i?1:0),tris:t.tris,exhaustPoint(C){return t.group.updateWorldMatrix(!0,!1),t.toGroup(n.body.obj,R.copy(S).sub(I),C),C.applyMatrix4(t.group.matrixWorld)},jolt(C,F=0,P=0){_-=C,y+=F,b-=P},update(C,F){let P=pi(C.x),k=pi(C.z),A=pi(C.yaw),D=pi(C.v),O=pi(C.rpm),W=pi(C.load);u+=F;let U=0,V=0;d===d&&(U=-(Math.sin(A)*(P-d)+Math.cos(A)*(k-f)),V=Math.atan2(Math.sin(A-m),Math.cos(A-m)),Math.hypot(P-d,k-f)>15&&(U=V=0)),d=P,f=k,m=A;let H=1/(1-Gh(pi(C.slip),0,.5)*.8),B=pi(C.steer),Z=pi(C.artic);for(let Lt=0;Lt<n.wheels.length;Lt++){let Ft=n.wheels[Lt],Bt=U+V*Ft.x;Ft.k&&(Bt/=Math.max(.6,Math.cos(B))),l[Lt]=(l[Lt]-Bt*H/Ft.R)%(Fe*2),Ft.o.rotation.x=l[Lt]}if(i&&(c[0]-=(U+V*n.track.x)*H,c[1]-=(U-V*n.track.x)*H,E()),Math.abs(B)>1e-4){let Lt=s.wheelbase/Math.tan(B);for(let Ft of n.wheels)Ft.k&&(Ft.k.rotation.y=-Math.atan(s.wheelbase/(Lt-Ft.x)))}else for(let Lt of n.wheels)Lt.k&&(Lt.k.rotation.y=0);n.front&&(n.front.obj.rotation.y=-Z,t.updateRams());let it=.25+O*.75,j=1+W*.8,rt=-.012*W,mt=Math.min(F,.033);_+=((rt-g)*160-_*12)*mt,g+=_*mt,g=Math.max(-.1,g),y+=(-130*M-9*y)*mt,M+=y*mt,b+=(-110*w-7*b)*mt,w+=b*mt;let Mt=Math.sin(u*71.3)*.0011*j*it,st=Math.sin(u*83.1+1)*.0016*j*it+g,ot=Math.sin(u*59.7+2)*.0013*j*it,Et=Gh(pi(C.pitch)+M,-.2,.2),yt=-Gh(pi(C.roll),-.2,.2)+w;if(n.body.obj.position.set(a.x+Mt,a.y+st,a.z),n.body.obj.rotation.set(Et,0,yt+ot),n.bodyR&&(n.bodyR.obj.position.set(o.x,o.y+st*.6,o.z),n.bodyR.obj.rotation.set(Et*.5,0,yt*.8+ot*.5)),F>0){let Lt=(D-p)/Math.max(F,.001);p=D;let Ft=C.brake>.05||Math.abs(D)>.3&&Lt*Math.sign(D)<-2.2?1:0;v+=(Ft-v)*Math.min(1,F*14),x+=(Gh(W*2,0,1)-x)*Math.min(1,F*3)}let zt=u*1.5%1;t.lamps.set(.12+v*2.6,.25+x*.9,.25+2.4*Math.max(0,1-Math.abs(zt-.2)*9)+1.6*Math.max(0,1-Math.abs(zt-.42)*10),.7)},dispose(){i&&(i.geometry.dispose(),r.dispose(),i.dispose()),t.dispose()}},R=new X,I=new X;{let C=n.body.obj;for(;C!==t.group;)I.add(C.position),C=C.parent}return T.update({rpm:.2},0),d=NaN,T}var Nn=Math.PI,Yg={verdant:{low:[.4,.62,.44],top:[0,1.26,.5],arm:[.32,1.42,.76]},bluebell:{low:[.35,.6,.34],top:[0,1.16,.4],arm:[.28,1.32,.66]},goliath:{low:[.49,.64,.74],top:[0,1.34,.8],arm:[.39,1.5,1.06]},rustler:{low:[.44,.62,.62],top:[0,1.3,.68],arm:[.35,1.46,.94]}},Kh=s=>({body:er(s.color,.34,0,.2),dark:de(s.dark,.42,.05,.5),hi:er(s.color,.28,0,.12)}),Of=(s,t)=>{let e=s.pre;s.pre=e.clone().multiply(new Yt().makeScale(-1,1,1)),t(),s.pre=e},bs=s=>(s.pre=new Yt,s),Uf=new Map;function A2(s,t=.27,e=.05,n=.026){let i=`${s.toFixed(3)},${t},${e},${n}`;if(Uf.has(i))return Uf.get(i);let r=(l,c)=>[0,-c*s,l*t/.27],a=nr([r(-.05,0),r(.05,.03),r(.2,.13),r(.28,.32),r(.255,.54),r(.13,.76),r(0,.92),r(-.07,1)],11),o=ys(a,Uo(n,e),{up:[1,0,0],crease:.8});return Uf.set(i,o),o}function R2(s,t,e,n,i,r,a={}){s.add(A2(i,a.back,a.w),et.tine,[t,e,n]),s.box(.1,.13,.13,r.dark,[t,e+.03,n],null,{b:.018}),s.add(vs(a.share??.1,.022,.2,{b:.006}),et.worn,[t,e-i+.035,n-.055*((a.back??.27)/.27)],[.62,0,0]),a.spring&&s.add(Ee([[-.035,.045],[-.03,.062],[.03,.062],[.035,.045]],10,{closed:!0}),et.iron,[t,e-.01,n+.09])}function Zg(s,t,e,n,i,r,a,{t:o=.125,rungs:l=5}={}){let c=(e+n)/2,h=Math.abs(n-e),d=(r+a)/2;s.box(h,o,o,t.body,[c,i,r],null,{b:.018}),s.box(h,o,o,t.body,[c,i,a],null,{b:.018}),s.box(h,o*.62,o*.62,t.dark,[c,i-.02,d],null,{b:.012});for(let f=0;f<=l;f++){let m=v=>e+(n-e)*(.03+.94*v/l),u=m(f);s.box(.09,o*.72,a-r,t.body,[u,i,d],null,{b:.014}),f<l&&s.bar([f%2?u:m(f+1),i+.005,r+.04],[f%2?m(f+1):u,i+.005,a-.04],[.07,.07],t.hi)}}function Bf(s,t,e,n,i,{w:r=.46,low:a=.62,top:o=1.24,back:l=n+.55}={}){s.sym(()=>{s.add(fi([[e-.07,a-.1],[e+.09,a-.1],[e+.24,o-.05],[e+.2,o+.07],[e+.06,o+.07],[e-.05,a+.16]],.05),t.body,[r-.06,0,0]),s.cyl(.03,.2,et.steel,[r,a,e],null,10),s.bar([r-.06,a+.04,e+.05],[r-.02,i,n],[.09,.12],t.body),s.bar([r-.1,o-.02,e+.14],[r-.02,i+.05,l],[.07,.09],t.body)}),s.box(r*2-.06,.1,.1,t.body,[0,o,e+.13],null,{b:.02}),s.box(r*2-.06,.1,.1,t.dark,[0,a+.02,e+.06],null,{b:.02}),s.box(.16,.16,.14,t.dark,[0,o+.02,e+.05],null,{b:.03}),s.cyl(.028,.2,et.steel,[0,o+.03,e+.02],null,10)}var sr=(s,t,e,n,i,r)=>{for(let a of i){for(let o of r?[0]:[-.06,.06])s.box(.24,.2,.05,t.dark,[e+(r?.07:-.07),n-.045,a+o],null,{b:.02});r||s.cyl(.042,.24,et.steel,[e,n,a],[0,Nn/2,0],10)}},Jh=(s,t,e,n)=>{s.box(.22,.1,.05,et.black,[t,e,n],null,{b:.015}),s.box(.09,.07,.02,et.red,[t+.05,e,n+.028],null,{b:.006}),s.box(.08,.07,.02,et.amberRef,[t-.055,e,n+.028],null,{b:.006})},jg=(s,t,e,n)=>{s.box(.26,.26,.02,et.white,[t,e,n],null,{b:.005});for(let i=-1;i<=1;i++)s.box(.055,i?.14:.3,.012,et.redRef,[t+i*.075,e-i*.075,n+.01],[0,0,.785],{b:.003})},Qg=(s,t,e,n)=>{s.box(.24,.12,.14,et.hydr,[t,e,n],null,{b:.02});for(let i=0;i<4;i++)s.cyl(.018,.05,et.steel,[t-.08+i*.053,e+.08,n],[0,0,Nn/2],6)};function Kg(s,t,e,n){let i=Kh(t),r=Object.fromEntries(t.sections.map(I=>[I.id,I])),a=-t.hitchToWork,o=n?.86:.8,l=o+.17,c=n?.17:.15,h=n?-.62:-.46,d=n?.66:.5,f=(h+d)/2,m=[h,f,d],u=o-.05+.1,v=[],p=[],g=t.furrow.spacing/2,_=Math.floor(t.width/g/2)*2,M=-(_-1)/2*g,y=(I,C,F)=>{for(let P=0;P<_;P++){let k=M+P*g;k<C||k>=F||R2(I,k,o-.05,m[[0,2,1,2][P%4]],u,i,{back:n?.3:.27,w:n?.06:.05,spring:P%2===0,share:n?.13:.1})}},w=de("#6f6c6a",.42,.85,.5),b=(I,C,F)=>{let P=F-C-.16,k=.21,A=(C+F)/2,D=bs(s.bone("roller",I,[A,.19,1.2],!0));for(let O of[-.5,-.17,.17,.5])D.add(Ee([[-.012,.03],[-.012,k],[.012,k],[.012,.03]],18,{closed:!0}),i.dark,[O*P,0,0]);for(let O=0;O<10;O++){let W=[];for(let U=0;U<=6;U++){let V=O/10*Nn*2+U/6*1.1;W.push([(U/6-.5)*P,Math.cos(V)*k,Math.sin(V)*k])}D.add(ys(W,Uo(.03,.03)),w)}D.cyl(.03,P+.1,et.iron,[0,0,0],null,8),v.push({o:D.obj,R:k,x:A});for(let O of[-1,1])I.bar([A+O*(P/2+.05),.19,1.2],[A+O*(P/2+.05),o,d],[.03,.09],i.body);I.bar([C+.1,.5,1.02],[F-.1,.5,1.02],[.07,.07],i.body)},x=(I,C,F,P=.31)=>{let k=bs(s.bone("gauge",I,[C,P,F],!0)),A=F>0?F-.22:F+.22;Hh(k,P,.2,i.body),v.push({o:k.obj,R:P,x:C});for(let D of[-1,1])I.bar([C+D*.15,P,F],[C+D*.15,o-.02,A],[.03,.09],i.dark);I.bar([C-.17,o-.02,A],[C+.17,o-.02,A],[.09,.09],i.dark),I.bar([C,o-.02,A],[C,o-.02,F>0?d:h],[.09,.09],i.dark)},S=r.C.a,E=r.C.b;Zg(e,i,S+.14,E-.14,o,h,d,{t:c,rungs:8}),y(e,S,E),Bf(e,i,a,h,o,{w:.46,top:n?1.34:1.24,back:d}),e.sym(()=>{sr(e,i,E,l,[h,d],!1),e.bar([E-.14,o,h],[E-.14,o,d],[.1,c],i.body)}),n&&(b(e,S,-.02),b(e,.02,E),e.sym(()=>e.bar([1.3,o+.04,h],[.36,1.34,a+.14],[.08,.08],i.body))),e.within([0,o+.02,d+.02],[.5,0,0],()=>{let I=n?1.1:.92;e.sym(()=>{e.bar([.36,0,0],[.36,0,I],[.085,.085],i.hi),Jh(e,.24,.09,I+.03)}),e.bar([-.4,0,I],[.4,0,I],[.085,.085],i.hi)}),Qg(e,0,o+.13,f);for(let I of[1,-1])x(e,I*2.55,n?-1.12:-.98);e.sym(()=>e.hose([[.1,o+.2,.02],[.6,o+.26,.06],[1.3,o+.12,.12],[1.7,o+.13,.1]],.016));for(let I of[1,-1])e.hose([[I*.04,o+.15,0],[I*.07,o+.17,-.36],[I*.08,1.36,a+.1],[.06+I*.05,1.2,a-.35]],.018,et.hose,12);let T=n?{R:1.85/2.79,L:1.85/2.79,R2:1,L2:1}:{R:2.7/2.79,L:3.07/2.79},R={};for(let I of n?["R","R2","L","L2"]:["R","L"]){let C=r[I],F=C.hinge>0?1:-1,P=C.parent?R[C.parent]:e,k=R[I]=s.bone(I,P,[C.hinge,l,0],!0),A=Math.min(Math.abs(C.a),Math.abs(C.b)),D=Math.max(Math.abs(C.a),Math.abs(C.b)),O=I.length===1,W=O?c:c*.9,U=n&&O?D-.14:D-.06,V=()=>{Zg(k,i,A+.14,U,o,h,d,{t:W,rungs:O?5:4});for(let j of[A+.14,U-.02])k.bar([j,o,h],[j,o,d],[.1,W],i.body);sr(k,i,A,l,[h,d],!0),k.add(fi([[-.1,o],[.1,o],[.06,l+.1],[-.06,l+.1]],.14),i.dark,[A+.42,0,f]),n&&O&&sr(k,i,D,l,[h,d],!1),(!n||!O)&&(k.box(.03,.12,.12,et.amberRef,[D-.03,o,d-.2]),jg(k,D-.24,o+.17,d+.09),k.box(.03,.4,.04,i.dark,[D-.24,o+.1,d+.06])),k.hose([[A-.12,o+.12,d-.14],[A+.05,l+.1,d-.14],[A+.35,o+.1,d-.14],[A+1.6,o+.08,d-.14]],.014)};F<0?Of(k,V):V();let H=F>0?A:-D,B=F>0?D:-A;y(k,H,B),n&&b(k,H,B),(!n||!O)&&x(k,F*(D-.95),n?-1.1:-.96,.29);let Z=F*(A-(O?1.75:1.6)),it=C.parent?r[C.parent].hinge:0;P.box(.14,.14,.16,i.dark,[Z,o+.08,f],null,{b:.03}),s.ram(P,[Z-it,o+.1-(C.parent?l:0),f],k,[F*.42,.07,f],O?1.3:1.15,O?.062:.052),p.push({id:I,o:k.obj,k:T[I]*F})}return{wings:p,spins:v,lift:n?.95:.9,tilt:.055,low:[.46,.62,0],top:[0,n?1.37:1.27,.02]}}function C2(s,t,e){let n=Kh(t),i=.74,r=t.furrow.spacing,a=[],o=[],l=.31,c=l-.09,h=-.78,d=.8,f=.22,m=[-.98,.34,1],u=Ee([[-.052,0],[-.05,.08],[-.02,.2],[.05,l],[.056,l-.012],[-.006,.19],[-.034,.075],[-.036,0]],20,{crease:.5}),v=Ee([[-.1,0],[-.1,.05],[-.06,.036],[.06,.036],[.1,.05],[.1,0]],9),p=ys(nr([[0,0,0],[0,.03,.16],[0,-.16,.2],[0,-.34,.1],[0,-.44,0]],8),Uo(.026,.06),{up:[1,0,0]}),g=(x,S,E,T,R)=>{let I=(S+E)/2,C=E-S,F=Math.round(C/r),P=A=>(A-(F-1)/2)*(C/F),k=bs(s.bone("gang",x,[I,c,T],!0));k.obj.rotation.order="YXZ",k.obj.rotation.y=R*f;for(let A=0;A<F;A++)k.add(u,A%2?et.worn:et.steel,[P(A),0,0],null,[R,1,1]),A<F-1&&k.add(v,et.iron,[P(A)+C/F/2,0,0]),k.box(.012,.05,.12,et.iron,[P(A)-R*.04,.09,0],[A,0,0],{b:.003});k.cyl(.024,C*.98,et.iron,[0,0,0],null,6);for(let A of[-1,1])k.cyl(.05,.05,et.steel,[A*C*.485,0,0],null,6);a.push({o:k.obj,R:l,x:I}),x.within([I,0,T],[0,R*f,0],()=>{x.box(C*.98,.13,.13,n.body,[0,i-.06,0],null,{b:.018});for(let A of[-.36,.36])x.add(p,n.dark,[A*C,i-.09,0]),x.box(.09,.09,.11,et.iron,[A*C,c,0],null,{b:.02});for(let A=0;A<F;A++)x.bar([P(A)+R*.09,i-.1,.09],[P(A)+R*.03,l+.02,.17],[.045,.012],n.dark)})},_=(x,S,E)=>{let T=(S+E)/2,R=E-S,I=Math.max(2,Math.round(R/.95));for(let C of[-.98,-.3,.34,1])x.box(R,.11,.11,n.body,[T,i+.06,C],null,{b:.016});for(let C=0;C<=I;C++)x.box(.1,.1,2.05,n.body,[S+R*(.03+.94*C/I),i+.04,.01],null,{b:.016})};_(e,-2.08,2.08),g(e,-2.12,-.04,h,1),g(e,.04,2.12,h,-1),g(e,-2.12,-.04,d,-1),g(e,.04,2.12,d,1);let M=i+.2;e.sym(()=>{sr(e,n,2.2,M,m,!1),e.bar([1,i+.1,-.98],[.42,1.5,-.62],[.09,.09],n.body),e.bar([.42,1.5,-.62],[1,i+.1,.34],[.07,.07],n.body),Jh(e,1.5,i+.16,1.07)}),e.box(.96,.12,.12,n.dark,[0,1.5,-.62],null,{b:.02}),Qg(e,0,1.63,-.62);for(let x of["R","L"]){let S=t.sections.find(F=>F.id===x),E=S.hinge>0?1:-1,T=s.bone(x,e,[S.hinge,M,0],!0),R=E>0?2.24:-4.98,I=E>0?4.98:-2.24,C=()=>{_(T,2.34,4.94),sr(T,n,2.2,M,m,!0),T.add(fi([[-.1,i],[.1,i],[.05,M+.26],[-.05,M+.26]],.14),n.dark,[2.85,0,-.62]),T.box(.03,.1,.14,et.amberRef,[4.96,i+.05,.6]),jg(T,4.7,i+.22,1.08),T.box(.03,.3,.04,n.dark,[4.7,i+.16,1.05])};E<0?Of(T,C):C(),g(T,R,I,h,-E),g(T,R,I,d,E),s.ram(e,[E*.52,1.46,-.62],T,[E*.65,.2,-.62],1.5,.055),o.push({id:x,o:T.obj,k:E})}let y=bs(s.bone("axle",e,[0,i,-.52],!0));y.cyl(.07,2.6,et.chassis,[0,0,0],null,12),y.sym(()=>{for(let x of[.62,1.12])y.bar([x,0,0],[x,0,.8],[.09,.13],n.dark);y.cyl(.04,.6,et.iron,[.87,0,.8],null,8)});for(let x of[1,-1]){let S=s.bone("tw",y,[x*.87,0,.8]);Hh(S,.38,.32,n.hi),a.push({o:S.obj,R:.38,x:x*.87,road:!0})}let w=Math.hypot(t.hitchToWork-.98,.26),b=bs(s.bone("drawbar",e,[0,i,-.98],!0));b.sym(()=>{b.bar([.95,0,0],[.09,0,-w+.42],[.13,.16],n.body),b.cyl(.05,.24,et.steel,[.95,0,0],null,10)}),b.box(1.05,.1,.1,n.body,[0,0,-w*.38],null,{b:.02}),b.box(.22,.17,.5,n.dark,[0,0,-w+.3],null,{b:.03}),b.add(Ee([[-.03,.04],[-.03,.09],[.03,.09],[.03,.04]],14,{closed:!0}),et.iron,[0,0,-w],[0,0,Nn/2]),b.bar([.2,-.36,-w+.75],[.2,.34,-w+.75],.04,et.iron),b.box(.18,.02,.18,et.iron,[.2,-.36,-w+.75]),b.box(.3,.2,.36,et.plastic,[0,.17,-w+1],null,{b:.04});for(let x of[1,-1])b.hose([[x*.05,.1,-w+1],[x*.05,.42,-w+.5],[x*.05,.55,-w],[.1+x*.05,.6,-w-.45]],.018);return{wings:o,spins:a,lift:.4,tilt:0,trailed:!0,axle:y.obj,axleY:i,axleL:.8,wheelR:.38,drawbar:b.obj,dbAt:[0,i,-.98],pin:.48}}function P2(){let e=(o,l,c)=>[.05+.5*Math.pow(o,1.25)+l*(-.13+.46*o*o)+.1*l*l*o-c*.8,.02+l*(.62-.1*o)+.16*o*o*(1-l)-c*.15,-.02+1.02*o-l*.03*(1-o)+.1*l*o+c*.4],n=[],i=[],r=(o,l,c)=>o*13*8+l*8+c;for(let o of[0,1])for(let l=0;l<=12;l++)for(let c=0;c<=7;c++)n.push(...e(l/12,c/7,o*.022));let a=(o,l,c,h)=>i.push(o,l,c,o,c,h);for(let o=0;o<12;o++)for(let l=0;l<7;l++)a(r(0,o,l),r(0,o,l+1),r(0,o+1,l+1),r(0,o+1,l)),a(r(1,o,l),r(1,o+1,l),r(1,o+1,l+1),r(1,o,l+1));for(let o=0;o<12;o++)a(r(0,o,0),r(0,o+1,0),r(1,o+1,0),r(1,o,0)),a(r(0,o,7),r(1,o,7),r(1,o+1,7),r(0,o+1,7));for(let o=0;o<7;o++)a(r(0,0,o),r(1,0,o),r(1,0,o+1),r(0,0,o+1)),a(r(0,12,o),r(0,12,o+1),r(1,12,o+1),r(1,12,o));return Fo(n,i,.7)}function I2(s,t,e){let n=Kh(t),i=-t.hitchToWork,r=1,a=.2,o=[],l=P2();Bf(e,n,i,i+.5,r,{w:.42,top:1.3,back:i+.6}),e.box(.56,.5,.34,n.dark,[0,r,i+.52],null,{b:.06}),e.cyl(.17,.36,et.iron,[0,r,i+.78],[0,Nn/2,0],18);let c=bs(s.bone("roll",e,[0,r,0],!0));c.bar([0,0,i+.86],[0,0,.5],[.2,.2],n.body),c.cyl(.2,.1,n.dark,[0,0,i+.96],[0,Nn/2,0],18);let h=_=>[1.6-.8*_,-1.42+.74*_],[d,f]=h(-.45),[m,u]=h(4.5);c.bar([d,0,f],[m,0,u],[.2,.2],n.body),c.bar([.02,0,i+1],[1.55,0,-1.36],[.11,.14],n.hi),c.bar([0,0,-.75],[-.75,0,.72],[.09,.12],n.hi);let v=()=>{for(let _=0;_<5;_++){let[M,y]=h(_),w=-r-a,b=r+a;c.within([M-.36,w,y-.42],null,()=>{c.add(l,et.worn),c.box(.07,.09,.42,et.iron,[.06,.035,-.02],[.12,.12,0],{b:.02}),c.box(.035,.14,.78,et.steel,[-.02,.1,.46],null,{b:.01}),c.add(ys(nr([[.02,.26,.2],[.02,.6,.16],[.08,.92,.2],[.2,b-.12,.34],[.36,b-.02,.42]],8),Uo(.09,.2,.02),{up:[1,0,0]}),n.body),c.bar([.03,.44,.26],[.33,.42,.62],[.04,.05],n.dark),c.box(.26,.3,.26,n.dark,[.36,b-.01,.42],[0,-.82,0],{b:.03})}),c.within([M-.2,w+.36,y-.86],null,()=>c.add(l,et.steel,[0,0,0],null,[.42,.42,.42])),c.bar([M-.17,w+.55,y-.72],[M+.02,-.08,y-.1],[.05,.08],n.dark)}};v(),c.mirrorY(v);let p=s.bone("pend",c,[m+.1,0,u-.05]);p.box(.14,.2,.2,n.dark,[0,0,0],null,{b:.03}),p.bar([0,0,0],[0,-r+.36,.42],[.08,.12],n.dark);let g=s.bone("dw",p,[.18,-r+.36,.42]);Hh(g,.36,.24,n.hi),o.push({o:g.obj,R:.36,x:0}),Jh(c,m,0,u+.14);for(let _ of[1,-1])s.ram(e,[_*.3,r+.42,i+.66],c,[-_*.13,.02,i+1.04],.36,.045),e.box(.1,.24,.1,n.dark,[_*.3,r+.34,i+.58],null,{b:.02}),e.hose([[_*.1,r+.4,i+.6],[_*.09,1.52,i+.2],[.08+_*.06,1.25,i-.4]],.018);return{wings:[],spins:o,lift:.9,tilt:.03,low:[.42,.62,0],top:[0,1.33,.02],roll:c.obj,pend:p.obj,flipLift:.62}}function L2(s,t,e){let n=Kh(t),i=-t.hitchToWork,r=[],a=[],o=[],l=.42,c=.25,h=.72,d=l+.3,f=(u,v,p)=>{let g=p-v-.06,_=bs(s.bone("packer",u,[(v+p)/2,c-.02,h],!0)),M=Math.round(g/.115);_.cyl(c*.78,g,et.iron,[0,0,0],null,22);let y=Ee([[-.028,c*.77],[-.01,c],[.01,c],[.028,c*.77]],26),w=vs(.05,.035,.05,{b:.008});for(let b=0;b<M;b++){let x=(b-(M-1)/2)*g/M;_.add(y,et.steel,[x,0,0]);for(let S=0;S<8;S++){let E=(S/8+b%4/32)*Nn*2;_.add(w,et.worn,[x,Math.cos(E)*c,Math.sin(E)*c],[E,0,0])}}r.push({o:_.obj,R:c,x:(v+p)/2})},m=(u,v,p)=>{let g=(v+p)/2,_=p-v,M=b=>[[b,l-.08,-.3],[b,l+.02,-.33],[b,l+.13,-.2],[b,l+.13,.2],[b,l+.02,.33],[b,l-.08,.3]];u.add(Xe([M(v+.02),M(p-.02)],{crease:.3}),n.body),u.box(_-.06,.12,.14,n.dark,[g,l+.24,.02],null,{b:.02});for(let b=0;b<=3;b++)u.box(.05,.14,.42,n.dark,[v+.08+(_-.16)*b/3,l+.17,0],null,{b:.012});let y=Math.round(_/.25);for(let b=0;b<y;b++)u.cyl(.05,.03,et.iron,[v+.125+b*.25,l+.14,b%2?.1:-.1],[0,0,Nn/2],8);for(let b of[v+.03,p-.03])u.add(fi([[-.42,.03],[.42,.03],[.5,l],[.25,l+.1],[-.3,l+.1],[-.46,l-.12]],.022),n.dark,[b,0,0]),u.add(fi([[.1,l+.02],[h-.02,c+.1],[h+.07,c-.02],[h+.02,c-.1],[.1,l-.12]],.035),n.body,[b,0,0]);u.box(_-.1,.07,.07,n.body,[g,l+.1,h+.3],null,{b:.012});for(let b of[v+.2,p-.2])u.bar([b,l+.1,h+.3],[b,l+.16,.22],[.05,.07],n.body);u.box(_-.1,.16,.025,n.dark,[g,.16,.42],[.12,0,0]);let w=Math.round(_/.12);for(let b=0;b<w;b++)u.box(.055,.17,.016,n.dark,[v+.08+b*(_-.16)/(w-1),l-.03,h+.27],[-.35,0,0],{b:.004});for(let b=0;b<y;b++){let x=bs(s.bone("rotor",u,[v+_*(b+.5)/y,l-.1,0],!0));x.box(.2,.05,.07,et.iron,[0,0,0],null,{b:.012});for(let S of[-1,1])x.box(.07,.38,.018,et.worn,[S*.085,-.2,0],null,{b:.005});a.push({o:x.obj,d:b%2?1:-1})}};m(e,-1.5,1.5),f(e,-1.5,1.5),Bf(e,n,i,-.12,d,{w:.44,top:1.2,back:.2}),e.box(.42,.36,.4,et.chassis,[0,l+.42,-.1],null,{b:.07}),e.cyl(.2,.06,et.iron,[0,l+.42,-.32],[0,Nn/2,0],16),e.bar([-1.3,l+.42,-.02],[1.3,l+.42,-.02],.055,et.black,{seg:12}),e.box(.9,.02,.3,n.hi,[0,l+.34,.34],[.2,0,0]),e.sym(()=>{e.box(.2,.24,.26,n.dark,[1.28,l+.38,0],null,{b:.04}),sr(e,n,1.5,d,[-.2,.2],!1),e.box(.12,.24,.5,n.body,[1.38,l+.17,0],null,{b:.03}),Jh(e,1.12,l+.2,h+.36),e.bar([.36,1.2,i+.16],[1.2,l+.3,.02],[.06,.08],n.body)});for(let u of["R","L"]){let v=t.sections.find(w=>w.id===u),p=v.hinge>0?1:-1,g=s.bone(u,e,[v.hinge,d,0],!0),_=p>0?1.5:-3,M=p>0?3:-1.5;m(g,_,M),f(g,_,M);let y=()=>{sr(g,n,1.5,d,[-.2,.2],!0),g.box(.2,.22,.26,n.dark,[1.78,l+.32,0],null,{b:.04}),g.box(.025,.1,.1,et.amberRef,[2.99,l+.05,.2])};p<0?Of(g,y):y(),s.ram(e,[p*.62,l+.56,.17],g,[p*.42,.14,.17],.72,.045),e.box(.1,.34,.1,n.dark,[p*.62,l+.4,.17],null,{b:.02}),o.push({id:u,o:g.obj,k:p})}return{wings:o,spins:r,rotors:a,lift:.8,tilt:.05,low:[.44,.62,0],top:[0,1.23,.02],pto:[0,l+.42,-.36]}}var Jg={talon16:(s,t,e)=>Kg(s,t,e,!1),leviathan24:(s,t,e)=>Kg(s,t,e,!0),ripsaw10:C2,heritage5:I2,featherbed6:L2},D2={cultivator:"talon16",disc:"ripsaw10",plow:"heritage5",tiller:"featherbed6"},zf=()=>new X,Zh=(s,t,e)=>s<t?t:s>e?e:s,ti=(s,t=0)=>Number.isFinite(s)?s:t;function Hf(s,t){let e=new tr("implement-"+s.id),n=e.bone("frame"),i=(Jg[s.id]??Jg[D2[s.kind]])(e,s,n),r=Yg[t?.id]??Yg.verdant,a=t?.rearAxleToHitch??1.25,o=i.trailed?null:{r:e.link("low",[.06,.1],et.iron,.05),l:e.link("low",[.06,.1],et.iron,.05),t:e.link("top",.032,et.steel,.045),tb:e.link("topb",.048,et.redRef,0),rr:e.link("rod",.024,et.steel,.03),rl:e.link("rod",.024,et.steel,.03)},l=i.pto?e.link("pto",.06,et.black,0):null;e.build();let c=zf(),h=zf(),d=zf(),f={x:0,z:0,c:1,s:0},m=new X(0,0,-1),u=e.lamps,v=i.spins.map((A,D)=>D*.9);u.set(.12,0,0,0);let p=r.top,g=[0,r.top[1]-.46,r.top[2]+.1],_=NaN,M=0,y=0,w=0,b=NaN,x=0,S=0,E=0,T=0,R=0,I=0,C=(A,D,O)=>{let W=A[0]*D,U=A[2];return O.set(f.x+W*f.c+U*f.s,A[1],f.z-W*f.s+U*f.c)},F=(A,D,O)=>e.toGroup(n.obj,O.set(A[0]*D,A[1],-s.hitchToWork+A[2]),O),P={group:e.group,rig:e,drawCalls:e.meshes.length,tris:e.tris,jolt(A,D=0){I-=A,x-=D},update(A,D,O){w+=O;let W=Math.min(O,.033),U=ti(A.x),V=ti(A.z),H=ti(A.yaw),B=ti(D?.v),Z=Zh(ti(A.lower),0,1),it=1-Z,j=0,rt=0;_===_&&(j=-(Math.sin(H)*(U-_)+Math.cos(H)*(V-M)),rt=Math.atan2(Math.sin(H-y),Math.cos(H-y)),Math.hypot(U-_,V-M)>15&&(j=rt=0)),_=U,M=V,y=H;let mt=ti(D?.x)-U,Mt=ti(D?.z)-V,st=Math.cos(H),ot=Math.sin(H),Et=ti(D?.yaw)-H,yt=-(s.hitchToWork+a);f.x=mt*st-Mt*ot,f.z=mt*ot+Mt*st,f.c=Math.cos(Et),f.s=Math.sin(Et),(!D||Math.hypot(f.x,f.z)>s.hitchToWork+a+1)&&(f.x=0,f.z=yt,f.c=1,f.s=0);let zt=0;if(i.roll){let nt=Zh(ti(A.flip,1),0,1),ft=Nn*k(A.side===-1?-1:1,nt);zt=Math.sin(Math.abs(Math.sin(ft))*Nn/2)*i.flipLift,i.roll.rotation.z=ft,i.pend.rotation.z=-ft}let Lt=it*(.65+.35*it*(3-2*it))*i.lift+zt;b!==b||O===0?(b=Lt,x=0):(x+=((Lt-b)*900-x*34)*W,b+=x*W),I+=(-170*R-7*I)*W,R+=I*W;let Ft=A.working?Math.min(1,Math.abs(B)/8):0;n.obj.position.y=Math.max(-.05,b)+(Math.sin(w*47)+Math.sin(w*29.3))*.004*Ft,n.obj.rotation.set(-it*i.tilt+Math.sin(w*37)*.0016*Ft,0,Math.sin(w*23.7)*.0012*Ft+R*(.25+.75*it));for(let nt of i.wings){let ft=A.wings?.[nt.id];ft&&(nt.o.rotation.z=nt.k*ti(ft.ref??ft.angle)+Math.sign(nt.k)*(ti(ft.flex)+Math.sin(w*33+nt.k)*.0018*Ft))}let Bt=Zh(1-it*2.2,0,1);for(let nt=0;nt<i.spins.length;nt++){let ft=i.spins[nt];v[nt]=(v[nt]-(j+rt*ft.x)*(ft.road?1:Bt)/ft.R)%(Nn*2),ft.o.rotation.x=v[nt]}if(i.rotors){T=(T+O*(3+15*Z)*(.3+ti(D?.rpm)*.9))%(Nn*2);for(let nt=0;nt<i.rotors.length;nt++)i.rotors[nt].o.rotation.y=T*i.rotors[nt].d+nt%2*Nn/2}if(i.trailed){let nt=n.obj.position.y;i.axle.rotation.x=Math.asin(Zh((i.axleY+nt-i.wheelR)/i.axleL,-1,1)),c.set(f.x+a*f.s,i.pin,f.z+a*f.c),d.set(i.dbAt[0],i.dbAt[1]+nt,i.dbAt[2]),i.drawbar.quaternion.setFromUnitVectors(m,c.sub(d).normalize())}else{for(let nt=-1;nt<=1;nt+=2)C(r.low,nt,c),F(i.low,nt,h),e.placeLink(nt>0?o.r:o.l,c,h),d.lerpVectors(c,h,.6),C(r.arm,nt,c),e.placeLink(nt>0?o.rr:o.rl,c,d);C(p,1,c),F(i.top,1,h),e.placeLink(o.t,c,h),d.lerpVectors(c,h,.72),c.lerp(h,.24),e.placeLink(o.tb,c,d),l&&(C(g,1,c),e.toGroup(n.obj,h.set(i.pto[0],i.pto[1],i.pto[2]),h),e.placeLink(l,c,h))}if(e.updateRams(),O>0){let nt=(B-S)/Math.max(O,.001);S=B;let ft=Math.abs(B)>.3&&nt*Math.sign(B)<-2.2?1:0;E+=(ft-E)*Math.min(1,O*14),u.x=.12+E*2.4}},dispose(){e.dispose()}};function k(A,D){let O=D*D*(3-2*D);return A>0?1-O:O}return P.update({wings:Object.fromEntries(s.sections.filter(A=>A.hinge!=null).map(A=>[A.id,{angle:A.foldAngle,flex:0}])),lower:0,side:1,flip:1},null,0),_=NaN,P}var rr=12,k2=0,Ho=1,jh=2,N2=0,F2=1,Gf=`
attribute vec4 iA, iB, iC; uniform float uTime; varying vec3 vCol; varying float vA;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
`,U2=Gf+`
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
}`,z2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vCol, vN; varying float vA, vGlow;
void main(){ vec3 n = normalize(vN); float d = dot(n, uSun); vec3 L = uSunCol * (max(d, 0.0) * 0.8 + 0.2 * abs(d)) + mix(uGnd, uSky, n.y * 0.5 + 0.5);
  gl_FragColor = vec4(vCol * (L * 0.3183 + vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,O2=Gf+`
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
}`,B2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying vec2 vUv; varying float vA, vH, vSeed;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float r = length(vUv) * 2.0; if (r > 1.0 || vA <= 0.0) discard; float n = n2(vUv * 5.0 + vSeed * 37.0) * 0.65 + n2(vUv * 11.0 - vSeed * 19.0) * 0.35;
  float a = vA * vH * smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
  gl_FragColor = vec4(vCol * (uSunCol * 0.62 + uSky) * 0.3183, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,H2=`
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
}`,V2=`
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vP; varying float vK, vN;
void main(){ if (vK < 0.022 + 0.03 * vN) discard; vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); if (n.y < 0.0) n = -n;
  vec3 c = mix(vec3(0.050, 0.031, 0.021), vec3(0.30, 0.195, 0.125), smoothstep(0.28, 0.72, vN)) * mix(0.55, 1.12, smoothstep(0.02, 0.2, vK));
  gl_FragColor = vec4(c * (uSunCol * max(dot(n, uSun), 0.0) + mix(uGnd, uSky, n.y * 0.5 + 0.5)) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,G2=Gf+`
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
}`,W2=`
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying float vA, vS;
void main(){ gl_FragColor = vec4(vCol * (uSunCol * 0.85 + uSky) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Vo=class{constructor(t,e,n,i){this.cap=e,this.data=new Float32Array(e*rr),this.buf=new ao(this.data,rr,1),this.buf.setUsage(hi);let r=this.geo=new Hn;r.setAttribute("position",t.attributes.position),t.attributes.normal&&r.setAttribute("normal",t.attributes.normal),t.index&&r.setIndex(t.index),r.setAttribute("iA",new Rn(this.buf,4,0)),r.setAttribute("iB",new Rn(this.buf,4,4)),r.setAttribute("iC",new Rn(this.buf,4,8)),r.instanceCount=0,this.mesh=new me(r,n),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=i,this.mesh.name="fx",this.head=0,this.high=0,this.from=0,this.pending=0,this.dieAt=-1,this.r0={start:0,count:0},this.r1={start:0,count:0},this.clear()}clear(){for(let t=0;t<this.cap;t++)this.data[t*rr+3]=-1e6;this.head=this.high=this.from=this.pending=0,this.dieAt=-1,this.buf.updateRanges.length=0,this.buf.needsUpdate=!0,this.geo.instanceCount=0,this.mesh.visible=!1}add(t,e,n,i,r,a,o,l,c,h,d,f){let m=this.data,u=this.head*rr;m[u]=t,m[u+1]=e,m[u+2]=n,m[u+3]=i,m[u+4]=r,m[u+5]=a,m[u+6]=o,m[u+7]=l,m[u+8]=c,m[u+9]=h,m[u+10]=d,m[u+11]=f,this.head=(this.head+1)%this.cap,this.pending<this.cap&&this.pending++,this.high<this.cap&&this.high++,i+l>this.dieAt&&(this.dieAt=i+l)}flush(t){if(this.pending){let e=this.buf.updateRanges;e.length=0;let n=this.from+this.pending;this.r0.start=this.from*rr,this.r0.count=(Math.min(n,this.cap)-this.from)*rr,e.push(this.r0),n>this.cap&&(this.r1.start=0,this.r1.count=(n-this.cap)*rr,e.push(this.r1)),this.buf.needsUpdate=!0,this.from=this.head,this.pending=0,this.geo.instanceCount=this.high}this.mesh.visible=t<this.dieAt}dispose(){this.geo.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},Vf={v:9,base:.14,gain:.32},X2=()=>{let s=new _e;return s.setAttribute("position",new ee([0,.02,-.42,0,.02,.36,-.62,.08,-.06,-1.25,0,.14,.62,.08,-.06,1.25,0,.14,-.13,0,.62,.13,0,.62],3)),s.setIndex([0,1,2,1,3,2,0,4,1,1,4,5,1,7,6]),s},q2=(s,t,e)=>{let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++)s[i][1]>e!=s[r][1]>e&&t<(s[r][0]-s[i][0])*(e-s[i][1])/(s[r][1]-s[i][1])+s[i][0]&&(n=!n);return n};function tx({scene:s,quality:t="high"}){let e=t!=="low",n=e?1:.45,i=Math.random,r={uTime:{value:0},uWind:{value:new Ut(2.6,1)},uSun:{value:new X(.25,.93,-.27)},uSunCol:{value:new qt(3,2.85,2.6)},uSky:{value:new qt(.75,.85,1)},uGnd:{value:new qt(.4,.3,.2)}},a=new ja(.62,0);{let nt=a.attributes.position;for(let ft=0;ft<nt.count;ft++){let St=nt.getX(ft),vt=nt.getY(ft),_t=nt.getZ(ft);nt.setXYZ(ft,St*(1+vt*.25),vt*(1-St*.3),_t*(1+St*.35))}a.computeVertexNormals()}let o=new Si(1,1),l=X2(),c=new Vo(a,e?4096:1500,new ke({uniforms:r,vertexShader:U2,fragmentShader:z2}),1),h=new Vo(o,e?640:220,new ke({uniforms:r,vertexShader:O2,fragmentShader:B2,transparent:!0,depthWrite:!1}),6),d=new Vo(l,e?48:24,new ke({uniforms:r,vertexShader:G2,fragmentShader:W2,side:ve}),1),f={...r,uPose:{value:new ne(0,0,1,0)},uSeg:{value:new ne},uW:{value:8},uAmp:{value:0},uHeave:{value:0},uRoll:{value:0},uSp:{value:.6},uTurn:{value:0}},m=new Si(2,1,e?260:130,e?9:6);m.translate(0,.5,0);let u=new me(m,new ke({uniforms:f,vertexShader:H2,fragmentShader:V2,side:ve}));u.frustumCulled=!1,u.visible=!1,u.renderOrder=1,u.name="fx-curl",s.add(c.mesh,h.mesh,d.mesh,u);let v=0,p=1/60,g=NaN,_=0,M=0,y=-9,w=0,b=0,x=0,S=0,E=0,T=0,R=0,I=null,C=null,F=0,P=null,k=0,A=0,D=0,O=-9,W=-9,U=0,V=0,H=0,B=0,Z=0,it=8,j=Array.from({length:6},()=>({kind:"",t:0,dur:0,x:0,z:0,carry:0,r:0,a0:0,e:null,poly:null,flocks:0,side:1,yaw:0}));function rt(){F++,s.traverse(nt=>{nt.isDirectionalLight&&(!I||nt.intensity>I.intensity)&&(I=nt),nt.isHemisphereLight&&(C=nt)})}let mt=(nt,ft,St,vt,_t,G,Dt=1,Pt=.35+i()*.4)=>{let Rt=i();c.add(nt,ft,St,v-i()*p,vt,_t,G,Pt,(.028+.075*Rt*Rt*Rt)*Dt,k2,i(),i())},Mt=(nt,ft,St,vt,_t,G,Dt,Pt,Rt=1)=>c.add(nt,ft,St,v-i()*p,vt,_t,G,Pt,(.07+i()*.09)*Rt,Dt,i(),i()),st=(nt,ft,St,vt,_t,G,Dt,Pt,Rt)=>h.add(nt,ft,St,v-i()*p,vt,_t,G,Dt,Pt,N2,i(),Rt),ot=(nt,ft,St,vt,_t)=>{let G=Math.atan2(vt,St)+(i()-.5)*1.3,Dt=6.5+i()*4.5;d.add(nt+(i()-.5)*5,.4,ft+(i()-.5)*5,v+_t+i()*.45,Math.cos(G)*Dt,6.5+i()*5,Math.sin(G)*Dt,4.2+i()*1.6,.62+i()*.16,0,i(),0)},Et=(nt,ft,St,vt,_t,G=0)=>{for(let Dt=0;Dt<_t;Dt++)ot(nt,ft,St,vt,G)},yt=(nt,ft,St,vt)=>{let _t=j[0];for(let G of j)if(G.t>=G.dur){_t=G;break}return _t.kind=nt,_t.t=0,_t.dur=vt,_t.x=ft,_t.z=St,_t.carry=0,_t.flocks=0,_t.e=_t.poly=null,_t},zt=(nt,ft,St,vt,_t)=>{let G=nt+i()*ft;return i()*Math.max(.001,Math.abs(St)+Math.abs(vt)*_t*.5)<=Math.max(0,St+vt*G)?G:nt+i()*ft},Lt=(nt,ft)=>{if(!P)return!0;let St=P.matrixWorldInverse.elements,vt=P.projectionMatrix.elements,_t=-(St[2]*nt+St[10]*ft+St[14]);return _t>5&&Math.abs(vt[0]*(St[0]*nt+St[8]*ft+St[12])-vt[8]*_t)<_t*1.05&&Math.abs(vt[5]*(St[1]*nt+St[9]*ft+St[13])-vt[9]*_t)<_t*1.05};function Ft(nt,ft){let St=nt.t/nt.dur;if(nt.t+=ft,nt.kind==="ring"){nt.carry+=ft*420*n;let vt=Math.min(nt.carry|0,60);for(nt.carry-=nt.carry|0;vt-- >0;){let _t=nt.a0+(i()<.5?-1:1)*Math.PI*Math.min(1,St*1.35)*Math.sqrt(i()),G=nt.r+.1+i()*.9,Dt=Math.cos(_t),Pt=Math.sin(_t),Rt=1.6+i()*1.4;Mt(nt.x+Dt*G,.25,nt.z+Pt*G,Dt*.9-Pt*Rt,3.2+i()*3.6,Pt*.9+Dt*Rt,i()<.7?jh:Ho,1.5+i()*1.1,1.4)}}else if(nt.kind==="edges"){nt.carry+=ft*380*n;let vt=Math.min(nt.carry|0,60);for(nt.carry-=nt.carry|0;vt-- >0;){let _t=nt.e[i()<.5?0:1],G=9*Math.min(1,.12+St*1.2)*Math.sqrt(i());Mt(nt.x+_t[0]*G+(i()-.5)*.5,.2,nt.z+_t[1]*G+(i()-.5)*.5,_t[0]*1.2+(i()-.5)*.7,3+i()*3.4,_t[1]*1.2+(i()-.5)*.7,i()<.7?jh:Ho,1.4+i()*1,1.4)}}else if(nt.kind==="tip"){nt.carry+=ft*170*n;let vt=Math.min(nt.carry|0,40);nt.carry-=nt.carry|0;let _t=Math.cos(H),G=Math.sin(H);for(;vt-- >0;){let Dt=nt.side*(it/2-i()*1.6),Pt=nt.side*(.6+i()*1.6);Mt(U+_t*Dt,.4,V-G*Dt,_t*Pt-G*B*.35,2.8+i()*3.2,-G*Pt-_t*B*.35,i()<.6?jh:Ho,1.2+i()*.8,1.3)}}else{let vt=4+62*St;nt.carry+=ft*950*Math.max(.36,n*n)*(.45+St);let _t=Math.min(nt.carry|0,200);for(nt.carry-=nt.carry|0;_t-- >0;){let G=!1,Dt=0,Pt=0,Rt=0;for(let gt=0;gt<7&&!G;gt++){Dt=i()*6.283;let Ot=i()<.8?vt*(.86+.14*i()):vt*Math.sqrt(i());Pt=nt.x+Math.cos(Dt)*Ot,Rt=nt.z+Math.sin(Dt)*Ot,G=Lt(Pt,Rt)&&(!nt.poly||q2(nt.poly,Pt,Rt))}G&&(Mt(Pt,.2,Rt,Math.cos(Dt)*2.4+.8,3+i()*4.2,Math.sin(Dt)*2.4+.4,i()<.35?jh:Ho,1.6+i()*1.4,1.25),i()<.045&&st(Pt,.5,Rt,Math.cos(Dt)*5,.8,Math.sin(Dt)*5,1.1+i()*.8,2.2+i()*1.6,.3))}for(;nt.flocks<4&&St>nt.flocks*.2;){let G=P?.matrixWorld.elements,Dt=G&&Math.hypot(G[8],G[10])||1,Pt=G?-G[8]/Dt:0,Rt=G?-G[10]/Dt:-1,gt=(nt.flocks%2?1:-1)*(5+9*i()),Ot=22+9*nt.flocks,Ct=P?P.position.x:nt.x,kt=P?P.position.z:nt.z;Et(Ct+Pt*Ot-Rt*gt,kt+Rt*Ot+Pt*gt,Pt-Rt*gt*.05,Rt+Pt*gt*.05,e?10:6),nt.flocks++}}}let Bt={pose(nt,ft,St,vt,_t,G){U=nt,V=ft,H=St,B=vt,Z=_t,it=G.def.width,f.uPose.value.set(nt,ft,Math.cos(St),Math.sin(St)),f.uW.value=it/2,f.uSp.value=Math.max(.4,G.def.furrow.spacing);let Dt=G.flatSegments(),Pt=f.uSeg.value;Dt.length?Pt.set(Dt[0].a,Dt[0].b,Dt.length>1?Dt[1].a:9e3,Dt.length>1?Dt[1].b:9001):Pt.set(9e3,9001,9e3,9001),A=G.working?(Vf.base+Vf.gain*Math.min(1.25,Math.abs(vt)/Vf.v))*(.8+.4*Math.min(1,_t))*(.62+2.6*G.def.furrow.depth):0;let Rt=v-W;if(Rt<.75){let gt=1-Rt/.75;E+=p*it*85*n*gt;let Ot=Math.min(E|0,130);E-=E|0;let Ct=Math.cos(St),kt=Math.sin(St),N=.7+Math.min(.6,Rt*1.3);for(;Ot-- >0;){let L=(i()-.5)*it,J=(i()-.4)*.8;mt(nt+Ct*L+kt*J,N*(.5+.5*i()),ft-kt*L+Ct*J,-kt*vt*.4+(i()-.5)*.7,i()*.9,-Ct*vt*.4+(i()-.5)*.7,2.3,.55+i()*.4),i()<.08&&st(nt+Ct*L,N*.6,ft-kt*L,-kt*vt*.5,-.1,-Ct*vt*.5,1+i()*.8,.8+i()*.6,.3)}}},emitSoil(nt,ft,St,vt,_t,G,Dt=.6){let Pt=-Math.sin(St),Rt=-Math.cos(St),gt=Math.cos(St),Ot=-Math.sin(St),Ct=g===g&&v-y<.25,kt=Ct?(nt-g)*Pt+(ft-_)*Rt:_t*p,N=Ct?Math.atan2(Math.sin(St-M),Math.cos(St-M)):0;Math.abs(kt)>8&&(kt=0,N=0),g=nt,_=ft,M=St,y=v;let L=G?G.length:0,J=Math.min(1.25,Math.abs(_t)/9),lt=(.25+.75*J)*(.8+.4*Math.min(1,Z));if(kt<=0&&N===0)return;f.uRoll.value=(f.uRoll.value+kt*1.5)%512;let Q=Math.max(-.9,Math.min(.9,N*vt*.5/Math.max(.02,Math.abs(kt))));D+=(Q-D)*Math.min(1,p*7);for(let q=0;q<(L||1);q++){let Y=L?G[q].a:-vt/2,K=L?G[q].b:vt/2,at=K-Y,wt=(Y+K)/2,$=Math.max(0,kt+N*wt)*at;w+=$*9*n*lt,b+=$*.62*n*lt*(.35+.65*Dt),x+=$*1.7*n*Dt*lt;let ct=Math.min(w|0,160*n+20);for(w=w>ct+1?0:w-ct;ct-- >0;){let Tt=zt(Y,at,kt,N,vt),It=i()*.5-.1,Nt=i()*kt,Zt=(.9+i()*i()*2.8)*lt,At=(i()-.5)*1.6*lt,ce=_t*(.12+i()*.3);mt(nt+gt*Tt-Pt*(It+Nt),.06+i()*.12,ft+Ot*Tt-Rt*(It+Nt),Pt*ce+gt*At,Zt,Rt*ce+Ot*At)}ct=Math.min(b|0,14),b=b>ct+1?0:b-ct;let bt=(r.uWind.value.x*gt+r.uWind.value.y*Ot)/2.8;for(;ct-- >0;){let Tt=i()*(i()<Math.abs(bt)?.4*i():1),It=bt>0?K-Tt*at:Y+Tt*at,Nt=.6+i()*1+i()*kt,Zt=_t*.12;st(nt+gt*It-Pt*Nt,.15+i()*.2,ft+Ot*It-Rt*Nt,Pt*Zt+(i()-.5)*.6,.35+i()*.5*lt,Rt*Zt+(i()-.5)*.6,1.3+i()*1.5,.9+i()*1.1,(.05+i()*.06)*lt*(1-.5*Math.min(1,Math.abs(D))))}for(ct=Math.min(x|0,60),x=x>ct+1?0:x-ct;ct-- >0;){let Tt=zt(Y,at,kt,N,vt),It=-.5+i()*.5,Nt=_t*(.1+i()*.25);Mt(nt+gt*Tt-Pt*It,.25+i()*.4,ft+Ot*Tt-Rt*It,Pt*Nt+(i()-.5)*1.6,.8+i()*2*lt,Rt*Nt+(i()-.5)*1.6,Ho,.5+i()*.6,.85)}}let xt=Math.abs(D)-.22;if(xt>0&&L){let q=D>0?1:-1,Y=q>0?G[L-1].b:G[0].a;T+=p*420*n*Math.min(1,xt*1.8)*lt;let K=Math.min(T|0,40);for(T-=T|0;K-- >0;){let at=Y-q*i()*i()*2.6,wt=q*(1.2+i()*2.8)*lt,$=_t*(.1+i()*.3),ct=i()*.4;mt(nt+gt*at-Pt*ct,.1,ft+Ot*at-Rt*ct,Pt*$+gt*wt,(2+i()*3)*lt,Rt*$+Ot*wt,2.1,.5+i()*.5),i()<.11&&st(nt+gt*Y-Pt*.5,.2,ft+Ot*Y-Rt*.5,Pt*$+gt*wt*.8,.5+i()*.5,Rt*$+Ot*wt*.8,1.2+i()*1.2,.9+i()*.8,.24+i()*.12)}}},emitExhaust(nt,ft,St,vt=0,_t=1){let G=Math.max(0,vt-R);R+=(vt-R)*Math.min(1,p*2.2);let Dt=Math.min(1,vt*.5*_t+G+.95*Math.exp((O-v)*3.6));S+=p*(6+30*Dt)*(e?1:.6);let Pt=Math.min(S|0,4);for(S-=S|0;Pt-- >0;)h.add(nt+(i()-.5)*.05,ft,St+(i()-.5)*.05,v-i()*p,(i()-.5)*.35,1.2+2.6*Dt+i()*.5,(i()-.5)*.35,.5+.5*i()+.5*Dt,.17+.13*Dt,F2,i(),.035+.27*Dt*Dt)},burst(nt,ft,St,vt){let _t=vt?.yaw??0,G=Math.cos(_t),Dt=-Math.sin(_t),Pt=-Math.sin(_t),Rt=-Math.cos(_t);if(nt==="drop"){O=v;let gt=vt&&vt.width,Ot=gt?vt.width:5,Ct=Math.round((40+Ot*26)*n),kt=Math.round((6+Ot*3.6)*n);for(let N=0;N<Ct;N++){let L=(i()-.5)*Ot,J=i()<.62?-1:1,lt=J*(.6+i()*2.2);mt(ft+G*L,.1,St+Dt*L,Pt*(lt+B*.4)+G*(i()-.5)*1.4,2.2+i()*3.6,Rt*(lt+B*.4)+Dt*(i()-.5)*1.4,1.7,.6+i()*.5)}for(let N=0;N<kt;N++){let L=(i()-.5)*Ot*1.04,J=N&1?-1:1,lt=J*(1.6+i()*2.2);st(ft+G*L+Pt*J*.4,.18,St+Dt*L+Rt*J*.4,Pt*(lt+B*.3),.3+i()*.5,Rt*(lt+B*.3),1+i()*1.1,1.1+i()*1,.42+i()*.22)}}else if(nt==="lift")W=v;else if(nt==="shake"){let gt=vt.b-vt.a,Ot=Math.round(gt*30*n),Ct=Math.round(gt*4.5*n)+2;for(let kt=0;kt<Ot;kt++){let N=vt.a+i()*gt,L=(i()-.5)*.9;mt(ft+G*N+Pt*L,.7+i()*.9,St+Dt*N+Rt*L,(i()-.5)*1.2,i()*1.1-.4,(i()-.5)*1.2,1.3,.55+i()*.4)}for(let kt=0;kt<Ct;kt++){let N=vt.a+i()*gt,L=(i()-.5)*1.2;st(ft+G*N+Pt*L,.5+i()*.6,St+Dt*N+Rt*L,(i()-.5)*1.6,-.25+i()*.3,(i()-.5)*1.6,.9+i()*.9,.9+i()*.8,.42+i()*.2)}}else if(nt==="perfect"){let gt=vt?.tipX??ft,Ot=vt?.tipZ??St,Ct=vt?.side??1;if(vt?.radius){let N=yt("ring",ft,St,.9);N.r=vt.radius,N.a0=Math.atan2(Ot-St,gt-ft)}else vt?.edges&&(yt("edges",ft,St,.8).e=vt.edges);let kt=yt("tip",ft,St,.55);kt.side=Ct,Et(gt+Pt*9+G*Ct*4,Ot+Rt*9+Dt*Ct*4,Pt+G*Ct*.8,Rt+Dt*Ct*.8,e?9:6)}else nt==="complete"&&(yt("field",ft,St,1.7).poly=vt?.polygon??null)},update(nt,ft){P=ft,nt=Math.min(nt,.5),v+=nt,nt>0&&(p=Math.min(nt,.1)),v>2e3&&Bt.reset(),!I&&F<20&&rt(),I&&(r.uSun.value.copy(I.position).sub(I.target.position).normalize(),r.uSunCol.value.copy(I.color).multiplyScalar(I.intensity)),C&&(r.uSky.value.copy(C.color).multiplyScalar(C.intensity),r.uGnd.value.copy(C.groundColor).multiplyScalar(C.intensity));for(let vt of j)vt.t<vt.dur&&Ft(vt,nt);k+=(A-k)*Math.min(1,nt*(A>k?9:14)),A||(D*=Math.exp(-nt*6));let St=v-O;f.uAmp.value=k,f.uTurn.value=D,f.uHeave.value=St<1.4?1*Math.min(1,St/.07+.25)*Math.exp(-Math.max(0,St-.07)*4.2):0,u.visible=k>.012||f.uHeave.value>.02,r.uTime.value=v,c.flush(v),h.flush(v),d.flush(v)},reset(){v=0,g=NaN,y=O=W=-9,k=A=D=0,w=b=x=S=E=T=R=0;for(let nt of j)nt.t=nt.dur=0;c.clear(),h.clear(),d.clear()},stats(){return{solids:c.high,soft:h.high,birds:d.high,drawCalls:4}},dispose(){c.dispose(),h.dispose(),d.dispose(),m.dispose(),u.material.dispose(),u.removeFromParent(),a.dispose(),o.dispose(),l.dispose()}};return Bt}var $2={width:.7,widthFar:.6,dash:1.7,duty:.6,alpha:.95,calm:0,open:.72,cueFrom:2.6,lift:3.2},Xn=$2,Qh=tf,oa=420,Y2=`
attribute vec2 aUv; attribute vec3 aP; uniform float uLift; varying vec2 vUv; varying vec3 vP; varying vec2 vW;
void main(){
  vUv = aUv; vP = aP; vW = position.xz;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mv;
  // same place on screen, a little nearer in depth: reads over 0.6 m of wheat, still hidden by the tractor and towers
  vec4 near = projectionMatrix * vec4(mv.xyz * (1.0 - uLift / max(length(mv.xyz), uLift * 2.0)), 1.0);
  clip.z = near.z / near.w * clip.w;
  gl_Position = clip;
}`,Z2=`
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
}`,la=(s,t,e,n,i)=>s+(t-s)*(1-Math.exp(-e/(t>s?n:i))),Ki=(s,t,e)=>{let n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)};function ex({scene:s,quality:t="high"}){let e=new Float32Array(oa*12),n=new Float32Array(oa*8),i=new Float32Array(oa*12),r=new Uint16Array(oa*6);for(let Z=0;Z<oa;Z++)r.set([Z*4,Z*4+1,Z*4+2,Z*4+2,Z*4+1,Z*4+3],Z*6);let a=new _e,o=new qe(e,3),l=new qe(n,2),c=new qe(i,3);for(let Z of[o,l,c])Z.setUsage(hi);a.setAttribute("position",o),a.setAttribute("aUv",l),a.setAttribute("aP",c),a.setIndex(new qe(r,1));let h=new ke({vertexShader:Y2,fragmentShader:Z2,transparent:!0,depthWrite:!1,side:ve,uniforms:{uAlpha:{value:0},uLift:{value:Xn.lift},uDash:{value:Xn.dash},uDuty:{value:Xn.duty}}}),d=new me(a,h);d.frustumCulled=!1,d.renderOrder=12,d.visible=!1,d.name="guide";let f={x:0,y:18,z:0,on:!1};d.onBeforeRender=(Z,it,j)=>{let rt=j.matrixWorld.elements;f.x=rt[12],f.y=rt[13],f.z=rt[14],f.on=!0},s.add(d);let m=Gm(t==="low"?48:64),u=af(),v=af(),p=Km(),g=72,_=new Float32Array(g),M=new Float32Array(g),y=new Float32Array(g),w=new Float32Array(g),b=new Float32Array(g),x=0,S=0,E=0,T=0,R=0,I=0,C=0,F=0,P=!1,k=!1,A={analog:!1,cap:1,hold:1/0,wait:0},D=(Z,it,j,rt)=>(A.analog=Z,A.cap=it,A.hold=j,A.wait=rt,A),O={x:0,z:0,tx:0,tz:1,on:!1},W={x:0,z:0,r:0,a0:0,on:!1},U=.06;function V(Z,it,j){for(let rt=0;rt+1<Z&&x<oa;rt++){if(w[rt]<=.004&&w[rt+1]<=.004)continue;let mt=x*12,Mt=x*8;for(let st=0;st<2;st++){let ot=rt+st,Et=ot>0?ot-1:ot,yt=ot+1<Z?ot+1:ot,zt=_[yt]-_[Et],Lt=M[yt]-M[Et],Ft=Math.hypot(zt,Lt)||1;zt/=Ft,Lt/=Ft;let Bt=y[ot]*.5,nt=mt+st*6,ft=Mt+st*4;if(f.on){let St=_[ot]-f.x,vt=M[ot]-f.z,_t=St*St+vt*vt,G=_t+f.y*f.y,Dt=_t>1e-6?(-Lt*St+zt*vt)**2/_t:0;Bt/=Math.max(.34,Math.sqrt(Dt*(f.y*f.y/G)+1-Dt))}e[nt]=_[ot]-Lt*Bt,e[nt+1]=U,e[nt+2]=M[ot]+zt*Bt,e[nt+3]=_[ot]+Lt*Bt,e[nt+4]=U,e[nt+5]=M[ot]-zt*Bt,n[ft]=-1,n[ft+1]=b[ot],n[ft+2]=1,n[ft+3]=b[ot],i[nt]=it,i[nt+1]=w[ot],i[nt+2]=j,i[nt+3]=it,i[nt+4]=w[ot],i[nt+5]=j}x++}}function H(Z,it,j){let rt=Z.edge,mt=Z.landX-rt.nx*j,Mt=Z.landZ-rt.nz*j;return it.inside(mt+Z.tx*5,Mt+Z.tz*5)?it.stateAt(mt+Z.tx*4,Mt+Z.tz*4)===1||it.stateAt(mt+Z.tx*11,Mt+Z.tz*11)===1:!1}function B({dt:Z,sim:it,visible:j,raised:rt=!1}){let mt=it.sim||it,Mt=mt.vehicle,st=mt.implement,ot=mt.assist,Et=ot.state,yt=mt._c,zt=mt.field,Lt=Math.min(.1,Math.max(Z,1/240)),Ft=Et.key,Bt=Et.turnIn,nt=Et.kind==="orbit"&&Et.strength>.5,ft=j&&ot.mode!=="off"&&st.unfolded&&(rt||st.targetLower===1)?Ki(.6,2,Mt.v):0;if(S=la(S,ft,Lt,.25,.18),S<.01&&ft===0){d.visible=!1,E=0,T=0,R=0,I=0,C=0,O.on=!1;return}if(Ft===0&&Bt===0&&Math.abs(Mt.steer)<.05&&!nt)if((F&3)===0){let Q=st.def.width*.5;P=of(u,zt,Mt,st,1)&&H(u,zt,Q),k=of(v,zt,Mt,st,-1,u.edge.valid?u.edge:null)&&H(v,zt,Q)}else u.early-=Lt,v.early-=Lt,u.dist=u.early*Mt.v,v.dist=v.early*Mt.v;else P=!1,k=!1;F++;let vt=P!==k?P?u:v:null,_t=Q=>Q.early<Xn.cueFrom&&Q.early>-.4,G=P&&_t(u)||k&&_t(v),Dt=Q=>Q.early<=Qh.cueLead&&Q.early>-.15;Bt===1?Jr(m,Mt,st,ot._tiDir,D(!1,ot._tiLam,Math.max(0,Zm(Mt,st,ot._tiDir,ot._tiLam,ot._tiYaw)),0)):Bt===2?Jr(m,Mt,st,0,D(!1,1,0,0)):Ft!==0&&!nt?Jr(m,Mt,st,Ft,D(!1,1,Qh.react,0)):vt&&_t(vt)?Jr(m,Mt,st,vt.dir,D(!1,1,vt.hold,Math.max(0,vt.early))):Jr(m,Mt,st,yt?yt.steer:0,D(yt?yt.analog:!0,yt?yt.cap:1,1/0,0));let Pt=Et.tracking&&Math.abs(Et.dev)<.35&&Ft===0&&Math.abs(Mt.steer)<.04||nt&&Math.abs(Et.dev)<.6,Rt=Ft!==0||Bt!==0||Math.abs(Mt.steer)>.05,gt=G||Rt&&!nt?Xn.alpha:Pt?Xn.calm:Xn.open;E=la(E,gt,Lt,.18,.45);let Ot=0,Ct=P&&_t(u)&&(!k||u.early<=v.early)?u:k&&_t(v)?v:null;Ct?(O.x=Ct.landX,O.z=Ct.landZ,O.tx=Ct.tx,O.tz=Ct.tz,O.on=!0,Dt(Ct)&&(Ot=1)):O.on&&(Bt!==0||Ft!==0&&T>.3)?Ot=1:O.on&&T<.03&&(O.on=!1),T=la(T,Ot,Lt,.05,.4),R=la(R,O.on&&(Ct||T>.03)?1:0,Lt,.2,.3);let kt=!nt&&Jm(p,zt,Mt,st)&&p.early<Xn.cueFrom&&p.early>-1&&p.off>-2.5&&p.off<4.5;kt&&(W.x=p.x,W.z=p.z,W.r=p.r,W.a0=Math.atan2(st.z-p.z,st.x-p.x),W.on=!0),I=la(I,kt?1:0,Lt,.2,.35),C=la(C,kt&&Et.ring===p.pole?1:0,Lt,.06,.35),I<.02&&(W.on=!1),x=0;let N=-Math.sin(st.yaw),L=-Math.cos(st.yaw),J=m.n,lt=m.s[J-1]||1;for(let Q=0;Q<2&&E>.01;Q++){let xt=Q?m.rx:m.lx,q=Q?m.rz:m.lz,Y=0,K=0;for(let at=0;at<J&&Y<g;at++){let wt=m.s[at],$=at?Math.hypot(xt[at]-xt[at-1],q[at]-q[at-1]):Qh.step;K+=at?$:0;let ct=(xt[at]-st.x)*N+(q[at]-st.z)*L<-.05;_[Y]=xt[at],M[Y]=q[at],b[Y]=K,y[Y]=Xn.width+(Xn.widthFar-Xn.width)*(wt/lt),w[Y]=ct?0:E*Ki(.6,2.2,wt)*(1-Ki(lt*.6,lt,wt))*Ki(.35,.8,$/Qh.step),Y++}V(Y,0,1)}for(let Q=0;Q<2;Q++){let xt=Q?v:u;if(!(Q?k:P)||!_t(xt)||xt.dist<.3)continue;let q=S*Ki(Xn.cueFrom,Xn.cueFrom-.8,xt.early),Y=Math.cos(Mt.yaw),K=-Math.sin(Mt.yaw),at=1.7;_[0]=xt.markX-Y*at,M[0]=xt.markZ-K*at,_[1]=xt.markX+Y*at,M[1]=xt.markZ+K*at,y[0]=y[1]=.6,w[0]=w[1]=q,b[0]=0,b[1]=2*at,V(2,Dt(xt)?1:0,0)}if(O.on&&R>.01){for(let q=0;q<7;q++){let Y=q/6,K=-1.5+Y*15;_[q]=O.x+O.tx*K,M[q]=O.z+O.tz*K,b[q]=K,y[q]=.9-.35*Y,w[q]=S*R*(.4+.6*T)*Ki(0,.12,Y)*(1-Ki(.45,1,Y))}V(7,T,0)}if(W.on&&I>.01){for(let q=0;q<21;q++){let Y=q/20,K=W.a0+(Y-.5)*2.5;_[q]=W.x+Math.cos(K)*W.r,M[q]=W.z+Math.sin(K)*W.r,b[q]=Y*2.5*W.r,y[q]=.6,w[q]=S*I*(.4+.6*C)*Ki(0,.25,Y)*(1-Ki(.75,1,Y))}V(21,C,0)}a.setDrawRange(0,x*6),o.needsUpdate=!0,l.needsUpdate=!0,c.needsUpdate=!0,h.uniforms.uAlpha.value=S,d.visible=x>0}return{update:B,reset(){S=0,E=0,T=0,R=0,I=0,C=0,O.on=!1,W.on=!1,P=k=!1,d.visible=!1},dispose(){s.remove(d),a.dispose(),h.dispose()},get debug(){return{show:S,track:E,gold:T,landA:R,ringA:I,ringGold:C,quads:x,okR:P,okL:k,earlyR:u.early,earlyL:v.early}}}}var nx=`.fm{--cream:#f6ead0;--soil:#211610;--loam:#2d1f17;--ridge:#3a2a20;--gold:#e2ab50;--dim:#c9b594;--paint:#c81e5a;--paint-dark:#6d0f31;--paint-ink:#f6ead0;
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
.s-speed{position:absolute;left:0;bottom:0;width:calc(var(--sw) + env(safe-area-inset-left));padding:52px 0 var(--sb) calc(var(--edge) + 6px);touch-action:none;pointer-events:none;color:var(--cream)}.hud.show .s-speed{pointer-events:auto}
.s-gate{position:relative;width:58px;border-radius:29px;padding:var(--chev) 0;display:flex;flex-direction:column;align-items:center;background:rgba(33,22,16,.6);box-shadow:inset 0 0 0 2px var(--line)}
.s-gate>span,.s-rest>span{width:12px;height:12px;margin:0;opacity:.75}.s-rest>span{margin:7px}.s-gate>span:first-child{margin-bottom:12px}.s-gate>span:last-child{margin-top:12px}.s-gate svg,.s-rest svg{display:block;width:12px}
.s-rail{position:relative;width:4px;height:var(--sh);border-radius:2px;background:rgba(246,234,208,.3);--k:.7;--x:0px;--lo:.28;--n:0}
.s-rail em{position:absolute;inset:0;background:var(--gold);transform-origin:50% 100%;transform:translateY(calc(var(--lo)*-100%)) scaleY(var(--n))}
.s-rail s{position:absolute;width:20px;height:5px;margin-bottom:-2.5px;border-radius:3px;background:rgba(246,234,208,.42)}.s-rail .r{left:2px}.s-rail .l{right:2px}.s-rail .home{background:var(--gold)}
.s-rail u{position:absolute;left:-15px;width:34px;height:2px;bottom:calc(28% - 1px);background:rgba(246,234,208,.42)}
.s-rail i{position:absolute;left:-8px;bottom:-10px;width:20px;height:20px;transform:translateY(calc(var(--k)*var(--sh)*-1))}.s-rail i b{display:block;height:100%;border-radius:50%;background:var(--gold);box-shadow:0 0 0 2px var(--soil);transform:translateX(var(--x));transition:transform .12s var(--out)}.s-rail.slotted i{transition:transform .12s var(--out)}
.on .s-gate{background:rgba(33,22,16,.8)}.on .s-gate{box-shadow:inset 0 0 0 2px var(--line),0 0 0 3px rgba(226,172,76,.7)}.ready .s-gate{box-shadow:inset 0 0 0 2px var(--line),0 0 0 4px var(--gold)}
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
  .simple{--sh:116px;--sb:max(12px,env(safe-area-inset-bottom));--chev:4px}.s-speed{padding-top:20px}.s-gate>span:first-child{margin-bottom:9px}.s-gate>span:last-child{margin-top:9px}
  .three .soil{grid-template-columns:190px 250px 1fr;gap:0 26px;padding-top:24px}.fm .col h1{font-size:24px;margin:0}.col{gap:7px}.btn{min-height:42px}.btn.go{min-height:48px}.setting{gap:3px;margin:0}.seg button{min-height:38px}.keys{gap:6px}
  .finish .soil{grid-template-columns:auto 170px 1fr 190px;gap:0 22px;padding-top:24px}.finish .acts{grid-column:auto;flex-direction:column;flex-wrap:nowrap}.rosette svg{width:88px}.fm .award h1{font-size:22px}.stats div{padding:5px 0}.stats dd{font-size:18px}.finish .btn.go{font-size:16px!important}
}
@media (prefers-reduced-motion:reduce){.fm *,.fm *:before{animation:none!important;transition-duration:.01ms!important}.tick.pop{opacity:1}}
`;function ut(s,t,...e){let n=document.createElement(s);for(let i in t){let r=t[i];r==null||r===!1||(i==="class"?n.className=r:i==="html"?n.innerHTML=r:i.startsWith("on")?n.addEventListener(i.slice(2),r):n.setAttribute(i,r===!0?"":r))}for(let i of e.flat())i!=null&&i!==!1&&n.append(i);return n}function Ue(s,t){s._t!==t&&(s._t=t,s.textContent=t)}function qf(s,t,e){let n=s._a??={};n[t]!==e&&(n[t]=e,e==null?s.removeAttribute(t):s.setAttribute(t,e))}function He(s,t,e){let n=s._c??={};e=!!e,n[t]!==e&&(n[t]=e,s.classList.toggle(t,e))}function ar(s,t,e){let n=s._v??={};n[t]!==e&&(n[t]=e,s.style.setProperty(t,e))}var Wf=s=>s<=.04045?s/12.92:((s+.055)/1.055)**2.4,Xf=s=>{let t=parseInt(s.slice(1),16);return .2126*Wf((t>>16)/255)+.7152*Wf((t>>8&255)/255)+.0722*Wf((t&255)/255)};function tu(s){let t=Xf(s);return(Xf("#f6ead0")+.05)/(t+.05)>(t+.05)/(Xf("#211610")+.05)?"#f6ead0":"#211610"}var ca={get(s,t){try{return JSON.parse(localStorage.getItem("fauramin.ui."+s))??t}catch{return t}},set(s,t){try{localStorage.setItem("fauramin.ui."+s,JSON.stringify(t))}catch{}}},Fn=(s,t,e)=>s<t?t:s>e?e:s;function Go(s,t,...e){let n=ut("div",{class:"bar","aria-hidden":"true"},ut("i",{class:"wing l"}),ut("i",{class:"mid"}),ut("i",{class:"wing r"}));return ut("section",{class:`shelf ${s}`,"aria-label":t},n,ut("div",{class:"soil","data-scroll":!0},...e))}function $f(s,t,e,n="btn"){let i=0,r=ut("button",{type:"button",class:n},s),a=()=>{clearTimeout(i),i=0,r.textContent=s,r.classList.remove("armed")};return r.addEventListener("click",()=>{i?(a(),e()):(r.textContent=t,r.classList.add("armed"),i=setTimeout(a,3500))}),r.addEventListener("blur",()=>i&&a()),r.disarm=a,r}function Wo(s,t,e){let n=ut("div",{class:"seg",role:"radiogroup","aria-label":s}),i=t.map(([a,o])=>{let l=ut("button",{type:"button",role:"radio","data-v":a,onclick:()=>{r(a),e(a)}},o);return n.append(l),l});function r(a){for(let o of i){let l=o.dataset.v===String(a);o.setAttribute("aria-checked",l),o.tabIndex=l?0:-1}}return Yf(n),{el:ut("div",{class:"setting"},ut("span",{class:"setting-name"},s),n),set:r}}function Yf(s){s.addEventListener("keydown",t=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.code];if(!e)return;let n=[...s.querySelectorAll("[role=radio]")],i=n.indexOf(document.activeElement);if(i<0)return;let r=n[(i+e+n.length)%n.length];r.focus(),r.click(),t.preventDefault(),t.stopPropagation()})}var or='xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"',$t=s=>Math.round(s*100)/100,J2=[[24,"M8 72V20A14 14 0 0 1 22 6H27","M-6 34H25"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[42,"M0 30V51A21 21 0 0 0 42 51","M42 30V72"],[23,"M0 51A21 21 0 0 1 21 30H25","M0 30V72"],[42,"M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30","M42 30V72"],[68,"M34 47A17 17 0 0 1 68 47V72","M0 47A17 17 0 0 1 34 47V72","M0 30V72"],[0,"M0 30V72"],[42,"M0 51A21 21 0 0 1 42 51V72","M0 30V72"]];function sx(){let s=16,t="",e="";J2.forEach(([i,...r],a)=>{let o=`transform="translate(${s} 10)"`;t+=`<g ${o}>${r.map(l=>`<path d="${l}" stroke="#211610" stroke-width="27" stroke-linejoin="round" stroke-linecap="square"/>`).join("")}</g>`,e+=`<g ${o}>${r.map(l=>`<path d="${l}" stroke="#f6ead0" stroke-width="17"/><path d="${l}" stroke="#211610" stroke-width="10.4"/><path d="${l}" stroke="#f6ead0" stroke-width="3.8"/>`).join("")}</g>`,a===6&&(t+=`<circle cx="${s}" cy="20" r="14" fill="#211610" stroke="none"/>`,e+=`<circle cx="${s}" cy="20" r="8.5" fill="var(--paint)" stroke="none"/>`),s+=i+26});let n=s-26+16;return`<svg ${or} viewBox="0 0 ${n} 97" fill="none">${t}${e}</svg>`}function rx(s,t){let e={orbit:i=>`M${22+i} 22A${i} ${i} 0 1 1 ${22+i-.01} 21.9`,corner:i=>`M${44-i*2} 42V${44-i*2}H42`,line:i=>`M${i*2-1} 42V2`}[s]??(i=>`M2 ${i*2-1}H42`),n=s==="orbit"?[6,12,18]:s==="corner"?[6,13,20]:[5,11.5,18];return`<svg ${or} viewBox="0 0 44 44" fill="none">${n.map(i=>`<path d="${e(i)}" stroke="#211610" stroke-width="7.5"/>`).join("")}${n.map((i,r)=>`<path class="pass" style="--i:${r}" pathLength="1" d="${e(i)}" stroke="${r<t?"var(--gold)":"rgba(246,234,208,.32)"}" stroke-width="3.6"/>`).join("")}</svg>`}function Zf(s){let t=1e9,e=1e9,n=-1e9,i=-1e9;for(let[r,a]of s.polygon)t=Math.min(t,r),n=Math.max(n,r),e=Math.min(e,a),i=Math.max(i,a);return{minX:t,minZ:e,maxX:n,maxZ:i,w:n-t,h:i-e}}function ax(s){let t=0,e=s.polygon;return e.forEach(([n,i],r)=>{let[a,o]=e[(r+1)%e.length];t+=n*o-a*i}),Math.abs(t)/2/1e4}function ox(s){let t=Zf(s),e=46/Math.max(t.w,t.h),n=o=>$t(32+(o-t.minX-t.w/2)*e),i=o=>$t(27+(o-t.minZ-t.h/2)*e),r=s.polygon.map(([o,l])=>`${n(o)},${i(l)}`).join(" "),a=s.obstacles.map(o=>`<circle cx="${n(o.x)}" cy="${i(o.z)}" r="${Math.max(1.9,$t(o.keepR*e))}" fill="${o.type==="oak"?"#4f7a33":"#f6ead0"}" stroke="#211610" stroke-width="1"/>`).join("");return`<svg ${or} viewBox="0 0 64 54"><polygon points="${r}" fill="var(--gold)" stroke="#f6ead0" stroke-width="1.4" stroke-linejoin="round"/>${a}</svg>`}function lx(s){let n=s.length*7,i=s.colors,r=s.mass/25500,a=s.articulated?6.6:s.drive==="tracks"?6:5.4+r*2.4,o=32-n/2,l=o+a*.95,c=s.wheelbase*7,h=l+c,d=s.articulated?a:a*.72,f=46-a*1.15,m=6+r*3.4,u=10+r*3,v=10+r*2,p=o+n,g=s.articulated?l+c*.42:l-u*.32,_=(w,b)=>`<circle cx="${$t(w)}" cy="${$t(46-b)}" r="${$t(b)}" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${$t(w)}" cy="${$t(46-b)}" r="${$t(b*.46)}" fill="${i.rim}"/>`,M=`<path d="M${$t(l-4)} 46H${$t(h+4)}Q${$t(h+8)} 46 ${$t(h+6)} 41L${$t(h+2)} 37L${$t(l+1)} 33Q${$t(l-5)} 32 ${$t(l-7)} 40Q${$t(l-8)} 46 ${$t(l-4)} 46Z" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${$t(l)}" cy="${46-7.5}" r="3.6" fill="${i.rim}"/><circle cx="${$t(h+2)}" cy="${46-4.5}" r="2.6" fill="${i.rim}"/>`,y=s.articulated?`<path d="M${$t(o+1)} ${$t(f+1)}h${$t(c*.55)}v4h${$t(-c*.55)}z" fill="${i.dark}"/><path d="M${$t(g)} ${$t(f+4)}V${$t(f-m)}H${$t(p-2)}q2 0 2 3V${$t(f+4)}z" fill="${i.body}"/>`:`<path d="M${$t(l-a*.9)} ${$t(f+4)}q1-6 6-6H${$t(g+u)}V${$t(f-m+1)}L${$t(p-3)} ${$t(f-m+2.5)}q3 0 3 4V${$t(f+4)}z" fill="${i.body}"/>`;return`<svg ${or} viewBox="0 0 64 54"><path d="M2 ${46+.5}H62" stroke="#f6ead0" stroke-opacity=".25"/>${y}
    <path d="M${$t(g)} ${$t(f-1)}V${$t(f-m-v+2)}H${$t(g+u-1.5)}L${$t(g+u+1)} ${$t(f-1)}Z" fill="${i.cab}" stroke="${i.body}" stroke-width="1.3"/><path d="M${$t(g-1.4)} ${$t(f-m-v+1.2)}h${$t(u+1.6)}" stroke="${i.body}" stroke-width="2.4"/>
    <path d="M${$t(g+u+3)} ${$t(f-m+2)}v-6" stroke="#15100d" stroke-width="1.5"/><path d="M${$t(g+u+1.5)} ${$t(f-m*.35)}H${$t(p-1)}" stroke="${i.accent}" stroke-width="1.3"/>
    ${s.drive==="tracks"?M:_(l,a)+_(h,d)}</svg>`}function ix(s,t,e,n,i){let r=s.furrow.spacing,a=Math.max(1,Math.round((e-t)/Math.max(r,2.6/n))),o=(e-t)/a,l="";for(let c=0;c<a;c++){let h=$t((t+(c+.5)*o)*n);if(s.kind==="disc")l+=`<ellipse cx="${h}" cy="${i+5}" rx="1" ry="4"/>`;else if(s.kind==="plow"){let d=Math.min(5,o*n*.72);l+=`<path d="M${$t(h-d/2)} ${i}l${$t(d*.3)} 8.5h${$t(d)}l${$t(-d*.5)}-8.5z"/>`}else l+=`<path d="M${h} ${i}v${s.kind==="tiller"?5:7.5}" />`}return`<g class="tines" ${s.kind==="cultivator"||s.kind==="tiller"?'fill="none" stroke="#f6ead0" stroke-opacity=".75" stroke-width="1"':'fill="#f6ead0" fill-opacity=".8"'}>${l}</g>`}function Kf(s,t,e,n){let i=t.a*e,r=(t.b-t.a)*e,a=s.sections.filter(h=>h.parent===t.id).map(h=>Kf(s,h,e,n)).join(""),o=`<rect x="${$t(i)}" y="-3" width="${$t(r)}" height="5.4" rx="1" fill="${s.color}" stroke="#211610" stroke-width=".6"/><path d="M${$t(i+1)} -.3h${$t(r-2)}" stroke="#211610" stroke-opacity=".45" stroke-width=".9"/>`,l=s.kind==="tiller"?`<rect x="${$t(i+.6)}" y="6.6" width="${$t(r-1.2)}" height="3" rx="1.4" fill="#f6ead0" fill-opacity=".5"/>`:"",c=s.reversible?`<g transform="scale(1 -1)">${ix(s,t.a,t.b,e,2.4)}</g>`:"";return`<g${t.hinge!=null?` data-wing="${t.id}" data-hinge="${$t(t.hinge*e)}"`:""}>${ix(s,t.a,t.b,e,2.4)}${c}${o}${l}${t.hinge!=null?`<circle cx="${$t(t.hinge*e)}" cy="0" r="2" fill="#f6ead0" stroke="#211610" stroke-width=".7"/>`:""}${a}</g>`}var cx=s=>s.sections.filter(t=>!t.parent).sort((t,e)=>(t.hinge!=null)-(e.hinge!=null));function hx(s){let t=2.4166666666666665;return`<svg ${or} viewBox="0 0 64 54"><path d="M2 38.5H62" stroke="#f6ead0" stroke-opacity=".25"/><path d="M${$t(32-s.width/2*t)} 41v4M${$t(32+s.width/2*t)} 41v4M${$t(32-s.width/2*t)} 43H${$t(32+s.width/2*t)}" stroke="#f6ead0" stroke-opacity=".5"/><g transform="translate(32 28)">${cx(s).map(e=>Kf(s,e,t)).join("")}<path d="M-3 -3L0 -9L3 -3" fill="none" stroke="${s.color}" stroke-width="1.6"/></g></svg>`}function ux(s,t=188,e=74){let n=Math.max(s.width,10),i=(t-12)/n,r=e-12,a=document.createElement("div");a.className="rig",a.innerHTML=`<svg ${or} viewBox="0 0 ${t} ${e}"><g class="rig-crop" stroke="var(--gold)" stroke-width="1.4">${Array.from({length:Math.floor(t/5)},(m,u)=>`<path d="M${u*5+3} ${r+9}v${-7-u*7%4}"/>`).join("")}</g>
    <rect class="rig-soil" x="${$t(t/2-s.width/2*i)}" y="${r-3}" width="${$t(s.width*i)}" height="13" fill="#5a4334"/><path d="M0 ${r+9.5}H${t}" stroke="#f6ead0" stroke-opacity=".35"/>
    <g class="rig-frame">${cx(s).map(m=>Kf(s,m,i)).join("")}<path d="M-6 -3L0 -13L6 -3" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`;let o=a.querySelector(".rig-frame"),l=a.querySelector(".rig-soil"),c=[...a.querySelectorAll("[data-wing]")].map(m=>({el:m,id:m.dataset.wing,h:Number(m.dataset.hinge),last:""})),h=Object.fromEntries(s.sections.map(m=>[m.id,m])),d="",f="";return{el:a,update(m){let u=m.lower??0,v=r-25+u*17,p=s.reversible?(m.flip??(m.side<0?1:0))*180:0,g=`translate(${t/2} ${$t(v)})${p?` rotate(${Math.round(p)})`:""}`;g!==d&&(d=g,o.setAttribute("transform",g));let _=m.working?"1":"0";_!==f&&(f=_,l.style.opacity=_);for(let M of c){let y=m.wings?.[M.id];if(!y)continue;let w=(Math.abs(y.angle??(1-y.t)*h[M.id].foldAngle)+(y.flex??0))*180/Math.PI*(M.h>0?-1:1),b=`rotate(${Math.round(w*4)/4} ${M.h} 0)`;b!==M.last&&(M.last=b,M.el.setAttribute("transform",b))}}}}function dx(s,t){let e=t?s.color:"#8a6b4c",n=tu(e),i="";for(let r=0;r<20;r++){let a=r/20*360;i+=`<path transform="rotate(${a} 60 56)" d="M52 22Q60 4 68 22L60 56Z" fill="${r%2?"#f6ead0":e}"/>`}return`<svg ${or} viewBox="0 0 120 150"><path d="M44 84L30 146L46 134L56 146L62 88ZM76 84L90 146L74 134L64 146L58 88Z" fill="${s.dark}"/><path d="M50 84L42 138L56 146L62 88Z" fill="${e}"/>${i}<circle cx="60" cy="56" r="29" fill="${e}" stroke="#f6ead0" stroke-width="2.4"/><circle cx="60" cy="56" r="24" fill="none" stroke="${n}" stroke-opacity=".45"/><text x="60" y="${t?66:64}" text-anchor="middle" fill="${n}" class="ros">${["Done","1st","2nd","3rd"][t]}</text></svg>`}var Ms=(s,t)=>s.find(e=>e.id===t)??s[0],ha=(s,t,e,n)=>ut("div",{class:"spec"},ut("dt",{},s),ut("dd",{},ut("span",{class:"meter",style:`--f:${Fn(e,.03,1).toFixed(3)}`},n?ut("i",{style:`--m:${n.toFixed(3)}`,title:"Needed by this implement"}):null),ut("b",{},t))),j2={turbine:["turbine","turbines"],pylon:["pylon","pylons"],oak:["oak","oaks"]},Jf=s=>s.wheelbase/Math.tan(s.maxSteer)*(s.articulated?.8:1);function fx(s,t){let e={fieldId:Ms(s.fields,s.choice?.fieldId).id,tractorId:Ms(s.tractors,s.choice?.tractorId).id,implementId:Ms(s.implements,s.choice?.implementId).id},n=0,i=[],r=Math.max(...s.tractors.map(_=>_.power)),a=Math.max(...s.tractors.map(_=>_.mass)),o=Math.max(...s.implements.map(_=>_.width)),l=Math.max(...s.tractors.map(Jf));function c(_,M,y,w,b){let x=ut("div",{class:"tiles",role:"radiogroup","aria-label":_}),S=ut("h2"),E=ut("div",{class:"more"});for(let C of y)x.append(ut("button",{type:"button",role:"radio",class:"tile","data-id":C.id,"aria-label":`${C.name}. ${C.blurb}`,html:w(C),onclick:()=>I(C.id)}));Yf(x);let T=ut("div",{class:"group"},ut("div",{class:"group-head"},ut("span",{class:"kind"},_),S),x,E),R={el:T,sync(){let C=Ms(y,e[M]);Ue(S,C.name);for(let F of x.children){let P=F.dataset.id===C.id;F.setAttribute("aria-checked",P),F.tabIndex=P?0:-1}E.replaceChildren(...[ut("p",{class:"blurb"},C.blurb),M==="fieldId"?null:ut("p",{class:"blurb short"},u()),b(C)].filter(Boolean)),E.classList.toggle("weak",M!=="fieldId"&&!!u())}};function I(C){for(let F of i)F.el.classList.toggle("open",F===R);e[M]!==C&&(e[M]=C,v(),clearTimeout(n),n=setTimeout(()=>s.preview?.({...e}),260))}return i.push(R),T}let h=ut("p",{class:"warn",role:"status"}),d=ut("button",{type:"button",class:"btn go",onclick:f},"Start");function f(){clearTimeout(n),s.start({...e})}let m=()=>({t:Ms(s.tractors,e.tractorId),i:Ms(s.implements,e.implementId),f:Ms(s.fields,e.fieldId)});function u(){let{t:_,i:M}=m();return _.power<M.minPower?`${_.name} makes ${_.power} kW. ${M.name} likes ${M.minPower}, so it will be slow going.`:""}function v(){for(let _ of i)_.sync();t(m().i),Ue(h,u())}let p=Go("garage","Choose your field and machine",c("Field","fieldId",s.fields,ox,_=>{let M={};for(let y of _.obstacles)M[y.type]=(M[y.type]??0)+1;return ut("dl",{class:"facts"},ut("div",{},ut("dt",{},"Area"),ut("dd",{},`${ax(_).toFixed(1)} ha`)),ut("div",{},ut("dt",{},"Obstacles"),ut("dd",{},Object.entries(M).map(([y,w])=>`${w} ${j2[y]?.[w>1?1:0]??y}`).join(", "))))}),c("Tractor","tractorId",s.tractors,lx,_=>ut("dl",{},ha("Power",`${_.power} kW`,_.power/r,Ms(s.implements,e.implementId).minPower/r),ha("Agility",`${Jf(_).toFixed(1)} m turn`,1.25-Jf(_)/l),ha("Weight",`${(_.mass/1e3).toFixed(1)} t`,_.mass/a))),c("Implement","implementId",s.implements,hx,_=>ut("dl",{},ha("Width",`${_.width} m`,_.width/o),ha("Pull",`${_.minPower} kW`,_.minPower/r),ha("Depth",`${Math.round(_.furrow.depth*100)} cm`,_.furrow.depth/.26))),ut("div",{class:"launch"},d,h));i[2].el.classList.add("open");let g=ut("div",{class:"screen title"},ut("h1",{class:"mark","aria-label":"Fauramin",html:sx()}),p);return g.addEventListener("keydown",_=>{_.code==="Enter"&&!_.repeat&&_.target.getAttribute("role")==="radio"&&(_.preventDefault(),f())}),v(),{el:g,first:d,sync(){Object.assign(e,Object.fromEntries(Object.entries(s.choice??{}).filter(([_,M])=>M&&_ in e))),v()},get choice(){return{...e}},selected:m,stop(){clearTimeout(n)}}}var Q2=[221,170,84],tw=[196,143,66],jf=[48,33,25],Qf=[104,146,66],ua=class{constructor(t,e,n){this.def=t;let i=this.b=Zf(t),r=Math.min(3,window.devicePixelRatio||1);this.k=Math.min(e/i.w,n/i.h),this.pad=7,this.dpr=r,this.S=this.k*r,this.cssW=Math.round(i.w*this.k),this.cssH=Math.round(i.h*this.k),this.W=Math.max(1,Math.round(this.cssW*r)),this.H=Math.max(1,Math.round(this.cssH*r)),this.el=document.createElement("div"),this.el.className="map",this.el.style.cssText=`width:${this.cssW}px;height:${this.cssH}px`,this.ground=this._cv(this.W,this.H,"map-ground",0);let a=this.pad*r;this.top=this._cv(this.W+2*a,this.H+2*a,"map-top",this.pad),this.g=this.ground.getContext("2d",{alpha:!0}),this.t=this.top.getContext("2d"),this.img=this.g.createImageData(this.W,this.H),this.row=0,this.src=null,this.ox=null,this.key=""}_cv(t,e,n,i){let r=document.createElement("canvas");return r.width=t,r.height=e,r.className=n,r.style.cssText=`left:${-i}px;top:${-i}px;width:${this.cssW+2*i}px;height:${this.cssH+2*i}px`,this.el.append(r),r}_bind(t){this.src=t.state;let{b:e,S:n}=this,i=t.cell??.25;this.cx=new Int32Array(this.W+1),this.cz=new Int32Array(this.H+1);for(let r=0;r<=this.W;r++)this.cx[r]=Math.max(0,Math.min(t.nx,Math.round((e.minX+r/n-t.minX)/i)));for(let r=0;r<=this.H;r++)this.cz[r]=Math.max(0,Math.min(t.nz,Math.round((e.minZ+r/n-t.minZ)/i)));this._scan(t,0,0,this.W,this.H),this.g.putImageData(this.img,0,0),this.ox=null,this.key=""}_scan(t,e,n,i,r){let a=t.state,o=t.nx,l=this.img.data;for(let c=n;c<r;c++){let h=this.cz[c],d=Math.max(h+1,this.cz[c+1]);for(let f=e;f<i;f++){let m=this.cx[f],u=Math.max(m+1,this.cx[f+1]),v=0,p=0,g=0,_=0;for(let E=h;E<d&&E<t.nz;E++)for(let T=m;T<u&&T<o;T++){let R=a[E*o+T];v++,R===0?p++:R===2||R===4?g++:(R===3||R===5)&&_++}let M=(c*this.W+f)*4;if(!v||p===v){l[M+3]=0;continue}let y=v-p,w=g/y,b=_/y,x=1-w-b,S=(f+c)%Math.round(5*this.dpr)<this.dpr?tw:Q2;l[M]=S[0]*x+jf[0]*w+Qf[0]*b,l[M+1]=S[1]*x+jf[1]*w+Qf[1]*b,l[M+2]=S[2]*x+jf[2]*w+Qf[2]*b,l[M+3]=255*y/v}}}refresh(t){t?.state&&this._bind(t)}update(t,e,n){if(!t?.state)return;t.state!==this.src&&this._bind(t);let{b:i,S:r}=this,a=n+2,o=this.ox??e.x,l=this.oz??e.z;this.ox=e.x,this.oz=e.z;let c=Math.max(0,Math.floor((Math.min(o,e.x)-a-i.minX)*r)),h=Math.min(this.W,Math.ceil((Math.max(o,e.x)+a-i.minX)*r)),d=Math.max(0,Math.floor((Math.min(l,e.z)-a-i.minZ)*r)),f=Math.min(this.H,Math.ceil((Math.max(l,e.z)+a-i.minZ)*r));e.working&&h>c&&f>d&&(this._scan(t,c,d,h,f),this.g.putImageData(this.img,0,0,c,d,h-c,f-d));let m=Math.max(2,Math.ceil(this.H/60)),u=Math.min(this.H,this.row+m);this._scan(t,0,this.row,this.W,u),this.g.putImageData(this.img,0,0,0,this.row,this.W,u-this.row),this.row=u>=this.H?0:u}passes(t,e){let n=this.g,i=l=>(l.x-this.b.minX)*this.S,r=l=>(l.z-this.b.minZ)*this.S,a=e*this.S;n.save(),n.globalCompositeOperation="source-atop",n.lineJoin="round";let o=[[a,"#8a6a4c"],[a-1.6*this.dpr,"#2d1f17"],[a*.62,"#5d4635"],[a*.62-1.4*this.dpr,"#2d1f17"],[a*.22,"#5d4635"],[a*.22-1.4*this.dpr,"#2d1f17"]].filter(l=>l[0]>.3);for(let l=0;l<t.length-1;l+=5)for(let[c,h]of o){n.beginPath();let d=!1;for(let f=l;f<=Math.min(l+6,t.length-1);f++){let m=t[f];if(!m){d=!1;continue}d?n.lineTo(i(m),r(m)):n.moveTo(i(m),r(m)),d=!0}n.lineWidth=c,n.strokeStyle=h,n.stroke()}n.restore()}markers(t,e,n,i){let r=t?`${Math.round(t.x*this.S*2)},${Math.round(t.z*this.S*2)},${Math.round(t.yaw*40)},${e?.length??0},${e?.length?Math.round(n*12):0}`:"x";if(r===this.key)return;this.key=r;let a=this.t,o=this.dpr,l=this.pad*o,c=d=>l+(d-this.b.minX)*this.S,h=d=>l+(d-this.b.minZ)*this.S;a.clearRect(0,0,this.top.width,this.top.height),a.lineJoin="round",a.beginPath(),this.def.polygon.forEach(([d,f],m)=>m?a.lineTo(c(d),h(f)):a.moveTo(c(d),h(f))),a.closePath(),a.strokeStyle="#211610",a.lineWidth=5*o,a.stroke(),a.strokeStyle="#f6ead0",a.lineWidth=2*o,a.stroke();for(let d of this.def.obstacles)a.beginPath(),a.arc(c(d.x),h(d.z),2.1*o,0,7),a.fillStyle="#f6ead0",a.fill(),a.lineWidth=o,a.strokeStyle="#211610",a.stroke();if(e)for(let d=0;d<Math.min(6,e.length);d++){let f=e[d],m=Math.max(4,Math.sqrt(f.area??4)*this.k*.7)+n*3.5;a.beginPath(),a.arc(c(f.x),h(f.z),m*o,0,7),a.strokeStyle="#211610",a.lineWidth=4*o,a.stroke(),a.strokeStyle="#ffd166",a.lineWidth=2*o,a.stroke()}t&&(a.save(),a.translate(c(t.x),h(t.z)),a.rotate(-t.yaw),a.scale(o,o),a.beginPath(),a.moveTo(0,-8),a.lineTo(5.4,5.5),a.lineTo(0,2.6),a.lineTo(-5.4,5.5),a.closePath(),a.fillStyle=i,a.strokeStyle="#f6ead0",a.lineWidth=3.4,a.stroke(),a.lineWidth=1.2,a.fill(),a.restore())}};var ew=(s,t,e)=>s<t?t:s>e?e:s,ws=[{u:0,side:-1},{u:.2,side:1},{u:.4,side:-1},{u:$i,side:1},{u:.8,side:-1},{u:1,side:1}],lr=3,nw={zero:.28,seg:12,slant:1.3,wait:1.3,glide:1.8,catch:.21},da=nw,cr=da.zero,Ss=s=>s<0?cr*(1+s):cr+(1-cr)*s,eu=s=>ew(s<cr?s/cr-1:(s-cr)/(1-cr),-1,1),nu=class{constructor(){this.reset()}reset(){this.u=$i,this.slot=lr,this.grip=!1,this._wait=0,this._x=this._y=0}get speed(){return this.slot===lr?null:this.slot===null&&Math.abs(this.u)<Qr?0:this.u}get side(){return this.slot===null?0:ws[this.slot].side}grab(t){this.grip=!0,this._x=this._y=0,t!==void 0&&(this.u=t,this.slot=null)}move(t,e,n){if(!this.grip||(this._x+=t,this._y+=e,this.slot===null&&(this.u=eu(Ss(this.u)+e/n)),Math.hypot(this._x,this._y)<da.seg))return!1;let i=this._x,r=this._y,a=Math.abs(i)>da.slant*Math.abs(r);if(this._x=this._y=0,this.slot!==null)return a?i*this.side<0&&(this.slot=null):(this.slot=null,this.u=eu(Ss(this.u)+r/n)),!1;if(!a)return!1;let o=-1;return ws.forEach((l,c)=>{l.side*i>0&&Math.abs(l.u-this.u)<(o<0?da.catch:Math.abs(ws[o].u-this.u))&&(o=c)}),o<0?!1:(this.slot=o,this.u=ws[o].u,!0)}release(){this.grip=!1,this._wait=0}step(t){if(this.grip||this.slot!==null||(this._wait+=t)<da.wait)return;let e=ws[lr].u-this.u,n=da.glide*t;Math.abs(e)<=n?(this.u=ws[lr].u,this.slot=lr):this.u+=Math.sign(e)*n}};var su=92,iu=68,mx=(s,t=su)=>{let e=Fn(Math.abs(s)-3,0,t)/t;return Math.sign(s)*(.42*e+.58*e*e)},gx='xmlns="http://www.w3.org/2000/svg" aria-hidden="true"';function px(s,t,e){let n=null;s.addEventListener("pointerdown",r=>{n===null&&(n=r.pointerId,s.setPointerCapture(n),s.classList.add("on"),t(r),r.preventDefault())});let i=r=>{r.pointerId===n&&(n=null,s.classList.remove("on"),e())};for(let r of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(r,i);return()=>{n=null,s.classList.remove("on")}}function iw(s){let t=s.touch,e=U=>ut("span",{html:`<svg ${gx} viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"><path d="${U}"/></svg>`}),n=ut("i"),i=ut("div",{class:"s-track"},ut("b"),n),r=ut("div",{class:"s-zone","aria-hidden":"true"},i),a=ut("div",{class:"s-rest","aria-hidden":"true"},e("M8 2L4 6l4 4"),ut("i"),e("M4 2l4 4-4 4")),o=null,l=0,c=iu,h=iu,d=U=>{t.steer=U};function f(U){l=U,h=Fn(innerWidth-U-6,18,iu),c=Fn(U-6,18,iu)}function m(U){n.style.transform=`translateX(${U.toFixed(1)}px)`,i.style.setProperty("--l",`${-c}px`),i.style.setProperty("--w",`${c+h}px`)}let u=0,v=0;function p(){let U=E.getBoundingClientRect(),V=v-58;u=V>U.top-16&&V<U.bottom+16?Math.max(0,U.right+4-(l-c-13)):0,i.style.left=`${l+u}px`,i.style.top=`${v}px`}function g(U){o=U.pointerId,r.setPointerCapture(o),f(U.clientX),v=U.clientY,t.held=t.tap=!0,d(0),s.fire("thumb"),p(),m(0),i.classList.add("on"),a.classList.add("off")}function _(U){let V=U.clientX-l,H=V>0?h:c;if(Math.abs(V)>H+3){let B=Math.sign(V);l=U.clientX-B*(H+3),V=B*(H+3),i.style.left=`${l+u}px`}d(mx(V,H)),m(Fn(V,-c,h))}function M(){o=null,t.held=!1,d(0),i.classList.remove("on"),a.classList.remove("off")}let y=10,w=28,b=new nu,x=ut("i",{},ut("b")),S=ut("div",{class:"s-rail"},ut("u"),ws.map((U,V)=>ut("s",{class:`${U.side<0?"l":"r"}${V===lr?" home":""}`,style:`bottom:${(Ss(U.u)*100).toFixed(1)}%`})),ut("em"),x),E=ut("div",{class:"s-gate"},e("M2 8l4-4 4 4"),S,e("M2 4l4 4 4-4")),T=ut("div",{class:"s-speed","aria-hidden":"true"},E),R=null,I=0,C=0,F=!1,P=1;function k(){t.speed=b.speed,t.grip=b.grip,t.slotted=b.slot!==null}function A(U){F=!0,b.grab(U),T.classList.add("on"),k()}function D(U,V){R=U.pointerId,I=U.clientX,C=U.clientY,F=!1;let H=S.getBoundingClientRect();if(P=H.height,!V)return;let B=(H.bottom-C)/P,Z=Math.abs(I-(H.left+H.right)/2)<w&&Math.abs(B-Ss(b.u))>.2;A(Z?eu(B):void 0),t.tap=!0,s.fire("thumb")}function O(U){if(!F){if(Math.abs(U.clientY-C)<y)return;A()}b.move(U.clientX-I,C-U.clientY,P)&&navigator.vibrate?.(10),I=U.clientX,C=U.clientY,k()}function W(){R=null,F=!1,b.release(),T.classList.remove("on"),k()}r.addEventListener("pointerdown",U=>{U.preventDefault(),o===null?g(U):R===null&&(r.setPointerCapture(U.pointerId),D(U,!1))}),T.addEventListener("pointerdown",U=>{U.preventDefault(),R===null&&(T.setPointerCapture(U.pointerId),D(U,!0))});for(let U of[r,T]){U.addEventListener("pointermove",V=>{V.pointerId===o?_(V):V.pointerId===R&&O(V)});for(let V of["pointerup","pointercancel","lostpointercapture"])U.addEventListener(V,H=>{H.pointerId===o?M():H.pointerId===R&&W()})}return{el:ut("div",{class:"simple"},r,a,T),reset(U){M(),W(),U&&b.reset(),k()},update(U,V,H,B){b.step(B),k(),He(T,"ready",!!U?.stalled);let Z=U?tg(V.def,V.v,H):0,it=Ss(0),j=Ss(Z),rt=Math.min(j,it);ar(S,"--k",Ss(b.u).toFixed(3)),ar(S,"--x",`${b.side*15}px`),He(S,"slotted",b.slot!==null),ar(S,"--lo",rt.toFixed(3)),ar(S,"--n",(Math.max(j,it)-rt).toFixed(3))}}}function sw(s){let t=s.touch,e=ut("div",{class:"t-wheel",html:`<svg ${gx} viewBox="0 0 132 132" fill="none"><g class="halo"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><g class="ink"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><path d="M58 12h16" stroke="var(--gold)" stroke-width="7"/><circle cx="66" cy="66" r="11" fill="#f6ead0"/></svg>`}),n=ut("div",{class:"t-zone","aria-hidden":"true"},e),i=null,r=0,a=x=>{t.steer=x,e.firstChild.style.transform=`rotate(${(x*110).toFixed(1)}deg)`};n.addEventListener("pointerdown",x=>{i===null&&(i=x.pointerId,r=x.clientX,n.setPointerCapture(i),e.classList.add("on"),x.preventDefault())}),n.addEventListener("pointermove",x=>{if(x.pointerId!==i)return;let S=x.clientX-r;Math.abs(S)>su+3&&(r=x.clientX-Math.sign(S)*(su+3),S=Math.sign(S)*(su+3)),a(mx(S))});let o=x=>{x&&x.pointerId!==i||(i=null,a(0),e.classList.remove("on"))};for(let x of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(x,o);let l=ut("i"),c=ut("b"),h=ut("div",{class:"t-lever",role:"slider",tabindex:"-1","aria-label":"Throttle","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":"0","aria-orientation":"vertical"},c,l,ut("span",{},"Throttle")),d=null,f=0,m=0,u=0,v=!1;function p(x){u=x<.06?0:x>.94?1:x,v||(t.throttle=u),h.style.setProperty("--v",u.toFixed(3)),h.setAttribute("aria-valuenow",Math.round(u*100))}h.addEventListener("pointerdown",x=>{if(d!==null)return;d=x.pointerId,h.setPointerCapture(d),x.preventDefault();let S=h.getBoundingClientRect(),E=Fn(1-(x.clientY-S.top-24)/(S.height-48),0,1);Math.abs(E-u)>.2&&p(E),f=x.clientY,m=u}),h.addEventListener("pointermove",x=>{x.pointerId===d&&p(Fn(m-(x.clientY-f)/(h.clientHeight-48),0,1))});for(let x of["pointerup","pointercancel","lostpointercapture"])h.addEventListener(x,S=>{S.pointerId===d&&(d=null)});let g=ut("button",{class:"t-btn t-brake",type:"button",tabindex:"-1"},ut("span",{},"Brake")),_=ut("button",{class:"t-btn t-lapse",type:"button",tabindex:"-1"},ut("span",{},"Time",ut("br"),"lapse")),M=ut("button",{class:"t-btn t-lower",type:"button"},ut("span",{},"Lower")),y=ut("button",{class:"t-btn t-fold",type:"button"},ut("span",{},"Unfold")),w=px(g,()=>{v=!0,p(0),t.throttle=-1},()=>{v=!1,t.throttle=0}),b=px(_,()=>{t.boost=!0},()=>{t.boost=!1});for(let[x,S]of[[M,"lower"],[y,"fold"]])x.addEventListener("click",()=>{s.fire(S),navigator.vibrate?.(12)});return{el:ut("div",{class:"full"},n,y,ut("div",{class:"t-right"},ut("div",{class:"t-acts"},_,M),ut("div",{class:"t-pedals"},h,g))),reset(){i!==null&&(i=null,e.classList.remove("on")),v=!1,d=null,w(),b(),a(0),p(0),t.boost=!1},update(x){let S=x.targetUnfold??1,E=x.targetLower??x.lower>.5;Ue(M.firstChild,E?"Lift":"Lower"),Ue(y.firstChild,S?"Fold":"Unfold"),y.hidden=!x.def?.sections?.some(T=>T.hinge!=null),M.classList.toggle("ready",!!S&&!E),y.classList.toggle("ready",!S)}}}function xx(s){let t=iw(s),e=sw(s),n=ut("div",{class:"touch"},t.el,e.el),i=r=>{t.reset(r),e.reset()};return s.on("touchrelease",()=>i()),{el:n,reset:i,update(r,a,o,l,c,h){let d=a!=="full";qf(t.el,"hidden",d?null:""),qf(e.el,"hidden",d?"":null),d?t.update(o,l,c,h):e.update(r)}}}var ru=s=>s===5||s===10||s===25||s>=50&&s%50===0,hr=s=>(s.turns??1)>=.97&&s.label!=="ARC",au=s=>s>=.92?3:s>=.75?2:s>=.5?1:0,vx=s=>(1-s)*jr.lineTol;var _x={25:"A quarter done",50:"Half the field",75:"Three quarters done",90:"Nearly there"},yx={off:"Assist off",soft:"Soft assist",gps:"GPS assist"},rw={keyboard:{drive:"W",unfold:"F",lower:"Space",lapse:"Shift",steer:"A D"},gamepad:{drive:"RT",unfold:"X",lower:"A",lapse:"RB",steer:"Stick"},touch:{}};function bx(s){let t=s.input,e=ut("b",{class:"pct"},"0"),n=ut("span",{class:"left-note"}),i=ut("div",{class:"map-slot"}),r=ut("div",{class:"streak"},ut("span"),ut("b")),a=ut("div",{class:"plan"},ut("div",{class:"progress",role:"img","aria-label":"Field progress"},e,ut("span",{class:"unit"},"%"),ut("span",{class:"tilled"},"tilled")),i,n,r),o=Array.from({length:21},(N,L)=>{let J=10+L*10,lt=L%5===0;return`<path d="M${J} 6v${L===10?0:lt?13:7}"/>`}).join(""),l=ut("div",{class:"gauge",role:"img","aria-label":"Line accuracy",html:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" aria-hidden="true"><rect x="1" y="5" width="218" height="20" rx="2" fill="#f6ead0" stroke="#211610" stroke-width="2"/><rect x="104" y="6" width="12" height="18" fill="var(--gold)"/><g stroke="#211610" stroke-width="1.2">${o}</g></svg><i class="needle"></i>`}),c=ut("div",{class:"gauge-read"}),h=ut("span",{class:"tick","aria-hidden":"true",html:'<svg viewBox="0 0 26 26" fill="none"><path d="M4 14l6 7L22 5" stroke="#211610" stroke-width="8.5"/><path d="M4 14l6 7L22 5" stroke="currentColor" stroke-width="4"/></svg>'});l.append(c,h);function d(N){V=j+.8,U=Math.max(U,V),He(h,"best",N===3),h.classList.remove("pop"),h.offsetWidth,h.classList.add("pop")}let f=ut("div",{class:"say",role:"status","aria-live":"polite"}),m=ut("div",{class:"prompt"}),u=ut("div",{class:"centre"},l,ut("div",{class:"slot"},f,m)),v=ut("b",{class:"num"},"0"),p=ut("span",{class:"lapse","aria-hidden":"true"}),g=ut("div",{class:"rig-slot"}),_=ut("span",{class:"rig-state"}),M=ut("span",{class:"lamp"},"Cruise"),y=ut("span",{class:"lamp on"}),w=ut("div",{class:"dash"},ut("div",{class:"dash-rig"},g,_),ut("div",{class:"dash-row"},ut("span",{class:"speed"},v,ut("small",{},"km/h")),p),ut("div",{class:"dash-row lamps"},y,M)),b=ut("button",{type:"button",class:"icon","aria-label":"Pause",title:"Pause (Esc)",html:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" fill="currentColor"/></svg>',onclick:()=>{b.blur(),s.pause?s.pause():t?.fire("pause")}}),x=t?.touch?xx(t):null,S=ut("i",{html:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 18-9-4.5L3 20z" fill="var(--gold)" stroke="var(--soil)" stroke-width="2.4" stroke-linejoin="round"/></svg>'}),E=ut("b"),T=ut("div",{class:"finder","aria-hidden":"true"},S,E),R=0,I=0,C=ut("div",{class:"screen hud"},a,u,w,b,x?.el,T),F=null,P=null,k=null,A=null,D=0,O=0,W=0,U=0,V=0,H=0,B=!1,Z=ca.get("longest",0),it=ca.get("longest",0),j=0,rt=performance.now(),mt=null,Mt="",st=null,ot=ca.get("learnt",{}),Et=null,yt=0,zt=0,Lt=0,Ft=0,Bt=0;function nt(N){let L=innerWidth<700||innerHeight<520;N.field&&(k!==(N.field.def??N.fieldDef)||L!==st)&&(k=N.field.def??N.fieldDef,F=k?new ua(k,L?96:150,innerHeight<520?118:L?128:196):null,i.replaceChildren(...F?[F.el]:[])),(A!==N.implement.def||L!==st)&&(A=N.implement.def,P=A?ux(A,L?132:188,L?60:74):null,g.replaceChildren(...P?[P.el]:[])),st=L}function ft(N,L="",{rank:J=1,glyph:lt=null,lit:Q=3,ms:xt=1700,perfect:q=!1,small:Y=!1}={}){D>j&&J<W&&j-O<.9||(W=J,O=j,D=j+xt/1e3,f.replaceChildren(ut("div",{class:`decal${q?" perfect":""}${Y?" small":""}`},lt?ut("span",{class:"glyph",html:rx(lt,Q)}):null,ut("span",{class:"words"},ut("strong",{},N),L?ut("span",{class:"sub"},L):null))),He(C,"talking",!0))}let St=()=>{let N=vt?.multiplier;return N>1.01?`${+N.toFixed(1)}\xD7 streak`:""},vt=null,_t=0,G=0,Dt=0,Pt=0;function Rt(N,L,J,lt){let Q=t.touch;return L.finished?null:N.stalled?"stuck":N.started?N.parked?"parked":!L.implement.unfolded||!J&&!Q.grip&&Q.speed!==0?null:(Math.abs(Q.steer)>.15&&(_t+=lt),_t>.8&&Ct("slide"),ot.slide&&!Q.held&&(G+=lt),G>2.5&&Ct("letgo"),Q.grip&&Q.speed!==null&&(Dt+=lt),Dt>.6&&Ct("speed"),Q.slotted&&Q.speed!==null&&Ct("slot"),Q.speed===0&&Q.slotted&&Q.held?"halt":!ot.slot&&Q.grip&&!Q.slotted&&Dt>1.2?"slot":(ot.slide&&L.implement.working&&(Pt+=lt),!ot.slide&&!Q.held?"slide":!ot.letgo&&Q.held&&_t>2.5&&Math.abs(Q.steer)<.15?"letgo":!ot.speed&&ot.letgo&&Q.speed===null&&Pt>5&&Pt<14?"speed":null)):L.implement.def?.sections?.some(xt=>xt.hinge!=null)?"open":"go"}function gt(N,L,J,lt){let Q=L.implement,xt=Q.targetUnfold??1,q=J>4,Y=Q.def?.sections?.some($=>$.hinge!=null);xt&&Y&&Ct("unfold"),(Q.working||Q.targetLower)&&Ct("lower"),q&&(Lt+=lt),Lt>1.5&&Ct("drive"),Q.working&&q&&(zt+=lt),Math.abs(L.vehicle.steer??0)>.08&&q&&(Ft+=lt),Ft>1&&Ct("steer"),t?.sample&&Mt!==""&&(Bt+=lt),Bt>1&&Ct("lapse");let K=Y&&Object.values(Q.wings??{}).some($=>$.t>.002&&$.t<.998),at=N.easy?Rt(N.easy,L,q,lt):K?null:!xt&&Y?ot.unfold&&j<20?null:"unfold":Q.targetLower??Q.working?ot.drive?!ot.steer&&zt>3?"steer":!ot.lapse&&zt>7?"lapse":null:"drive":ot.lower?null:"lower",wt=at&&`${at}/${t?.device??"keyboard"}`;wt!==Et&&(Et=wt,yt=j,kt(at)),He(m,"on",!!at&&j-yt>(at==="slide"?1:.35)&&D<=j)}function Ot(N,L){let J=!!N?.on,lt=T.classList.contains("on");if(He(T,"on",J),!J)return;let Q=innerWidth,xt=innerHeight,q=xt>Q,Y=N.seen?N.sx*Q:Q*(.5+.36*Math.sin(N.angle)),K=N.seen?Math.max(N.sy*xt-34,xt*(q?.31:.16)):xt*(.48-(q?.2:.27)*Math.cos(N.angle)),at=lt?1-Math.exp(-L/.09):1;R+=(Y-R)*at,I+=(K-I)*at,T.style.transform=`translate(${R.toFixed(1)}px,${I.toFixed(1)}px)`,S.style.transform=`rotate(${N.seen?180:(N.angle*57.2958).toFixed(1)}deg)`,Ue(E,`${Math.round(N.dist)} m`)}function Ct(N){ot[N]||(ot[N]=1,ca.set("learnt",ot))}function kt(N){if(!N)return;let L=t?.device??"keyboard",J=rw[L]?.[N],lt=J?J.split(" ").map(q=>ut("kbd",{},q)):[],Q=A?.name??"implement",xt={drive:["Hold "," to pull away","Push the throttle up"],unfold:["Press ",` to unfold the ${Q}`,"Tap Unfold to open the wings"],lower:["Press "," to drop it in","Tap Lower to drop it in"],steer:[J==="Stick"?"":"Tap "," to trim, hold to turn","Slide your left thumb to steer"],lapse:["Hold "," for timelapse","Hold Timelapse to speed up"],open:["","",`Tap to unfold the ${Q}`],go:["","","Tap to set off"],slide:["","","Slide a thumb to steer"],letgo:["","","Let go to run straight"],parked:["","","Tap to drive on"],speed:["","","Slide the lever for speed"],slot:["","","Push it into a slot to keep it"],halt:["","","Slide the lever up to go"],stuck:["","","Pull the lever down"]}[N];m.replaceChildren(...lt.length?[xt[0],...lt,xt[1]]:[xt[2]])}return{el:C,first:null,reset(){F=null,k=null,D=0,f.replaceChildren(),He(C,"talking",!1),zt=Lt=Ft=Bt=_t=G=Dt=Pt=0,Et=null,mt=null,j=0,U=V=0,it=Z,h.classList.remove("pop"),x?.reset(!0)},releaseTouch(){x?.reset()},frame(N){let L=performance.now(),J=Math.min(.25,(L-rt)/1e3);rt=L,j+=J;let{sim:lt}=N;if(!lt)return;nt(lt);let Q=lt.implement,xt=lt.vehicle,q=lt.field.progress??0;vt=lt.score?.stats,Ue(e,lt.finished||q>=.99995?"100":q>.99?(Math.floor(q*1e3)/10).toFixed(1):String(Math.floor(q*100)));let Y=q>.9&&q<1&&!lt.finished?lt.field.remainingPatches?.():null;F?.update(lt.field,Q,(Q.def?.width??8)/2),F?.markers(xt,Y,.5+.5*Math.sin(j*4),A?.color??"#c81e5a"),Ue(n,Y?.length?`${Y.length} ${Y.length===1?"patch":"patches"} left`:"");let K=vt?.streak??0;He(r,"on",K>=2),K>=2&&(Ue(r.firstChild,`${K} in a row`),Ue(r.lastChild,`${+(vt.multiplier??1).toFixed(1)}\xD7`)),P?.update(Q);let at=Q.wings?Object.values(Q.wings):[],wt=at.some(It=>It.t>.002&&It.t<.998),$=Q.targetUnfold??1;Ue(_,wt?$?"Unfolding":"Folding":!$&&at.length?"Folded":Q.working?"Working":Q.targetLower?"Lowered":"Raised"),He(_,"live",Q.working),Ue(v,String(Math.round(N.speedKmh??0)));let ct=N.timeScale??1,bt=ct>1.06?`${ct.toFixed(1)}\xD7`:"";Mt=bt,He(p,"on",!!bt),bt&&Ue(p,bt),He(C,"boosting",ct>1.5),Ue(y,yx[N.assist]??"Assist off"),He(y,"on",N.assist!=="off"),He(M,"on",N.cruise),mt!==null&&mt!==N.assist&&ft(yx[N.assist]??"","",{rank:1,ms:1100,small:!0}),mt=N.assist;let Tt=lt.assist?.state;if(Tt?.tracking&&Q.working&&Math.abs(Tt.dev)<.9){H=U>j?H+(Tt.dev-H)*(1-Math.exp(-J/.07)):Tt.dev,U=Math.max(U,j+.5);let It=Math.round(Math.abs(H)*100);B=It<=(B?4:3),ar(l,"--x",`${Math.round(Fn(Tt.side==="L"?-H:H,-.5,.5)*400)/2}px`),Ue(c,B?"Spot on":`${It} cm ${H>0?"overlap":"gap"}`),He(l,"perfect",B)}He(l,"on",U>j),D&&D<=j&&(D=0,W=0,He(C,"talking",!1)),He(C,"aside",!!N.finale),Ot(N.finder,J),gt(N,lt,N.speedKmh??0,J),He(C,"easy",!!N.easy),x&&x.update(Q,s.touchMode,N.easy,xt,ct,N.real??0)},event(N){let L=Fn(N.quality??0,0,1),J=au(L),lt=J===3&&(N.type==="corner"||N.type==="orbit"&&hr(N));if(N.type==="line"){let Q=N.streak??vt?.streak??0,xt=it>=5&&Q===it+1;(xt||ru(Q))&&(lt=!0,ft(xt?"Your longest streak":`${Q} good lines`,`Last one ${Math.round(vx(L)*100)} cm off, ${St()}`,{rank:2,glyph:"line",lit:J,perfect:J===3})),Q<2&&(it=Z),Q>Z&&ca.set("longest",Z=Q),J>=2&&d(J)}else N.type==="corner"?J===3?ft("Square corner",St(),{rank:3,glyph:"corner",perfect:!0}):ft(J===2?"Tidy corner":"Corner filled","",{rank:1,glyph:"corner",lit:J,small:!0,ms:1300}):N.type==="orbit"?hr(N)?J===3?ft("Perfect orbit",St(),{rank:4,glyph:"orbit",perfect:!0,ms:2300}):ft(J===2?"Clean orbit":J===1?"Orbit closed":"Wide orbit","",{rank:2,glyph:"orbit",lit:J,small:!0,ms:1500}):J>=2&&d(J):N.type==="bump"&&(N.speed??1)>.6?ft("Mind the pole","",{rank:1,ms:1200,small:!0}):N.type==="milestone"&&_x[N.pct]?ft(_x[N.pct],"",{rank:2,ms:1800}):N.type==="complete"&&ft("Field finished","",{rank:9,ms:4e3,perfect:!0});t?.device==="touch"&&(lt||N.type==="wing-down"||N.type==="lower")&&navigator.vibrate?.(lt?[10,40,18]:14)}}}var aw=[["W S","Drive, brake and reverse"],["A D","Steer"],["F","Fold or unfold"],["Space","Lower or lift"],["Shift","Hold for timelapse"],["X","Cruise"],["C","Camera"],["G","Steering assist"],["R","Back to the start"],["M","Sound"]],ow=[["RT LT","Drive, brake and reverse"],["Stick","Steer"],["X","Fold or unfold"],["A","Lower or lift"],["RB","Hold for timelapse"],["B","Cruise"],["Y","Camera"],["Up","Steering assist"],["View","Back to the start"],["L3","Sound"]],lw=[["Left thumb","Slide to steer"],["Throttle","Stays where you leave it"],["Brake","Hold to stop, then reverse"],["Lower","Drop or lift the implement"],["Timelapse","Hold to speed up"]],cw=[["Slide","Steer, from anywhere on the screen"],["Lever","Up for faster, down to stop and reverse"],["Slots","Push the lever sideways to keep a speed"],["Let go","Runs straight at its own speed"],["The till","Drops and lifts by itself"]];function wx(s){let t=ut("button",{type:"button",class:"btn go",onclick:()=>s.resume()},"Resume"),e=$f("Restart field","Lose this field?",()=>s.restart()),n=$f("Change machine","Leave this field?",()=>s.menu()),i=Wo("Steering assist",[["off","Off"],["soft","Soft"],["gps","GPS"]],f=>s.setAssist(f)),r=Wo("Controls",[["simple","Simple"],["full","Full"]],f=>{s.setTouchMode?.(f),d()}),a=Wo("Graphics",[["low","Fast"],["high","Fine"]],f=>{s.setQuality(f),Ue(l,"Graphics change when you next start a field.")}),o=Wo("Sound",[["on","On"],["off","Off"]],f=>s.setMuted(f==="off")),l=ut("p",{class:"note",role:"status"}),c=ut("dl",{class:"keys"}),h=ut("div",{class:"screen pause",role:"dialog","aria-modal":"true","aria-label":"Paused"},Go("three","Paused",ut("div",{class:"col acts"},ut("h1",{},"Paused"),t,e,n),ut("div",{class:"col settings"},r.el,i.el,a.el,o.el,l),ut("div",{class:"col"},ut("h2",{class:"kind"},"How to drive"),c)));function d(){let f=s.input?.device,m=f==="touch"?s.touchMode==="full"?lw:cw:f==="gamepad"?ow:aw;c.replaceChildren(...m.map(([u,v])=>ut("div",{},ut("dt",{},f==="touch"?u:u.split(" ").map(p=>ut("kbd",{},p))),ut("dd",{},v))))}return{el:h,first:t,sync(f){r.el.hidden=s.input?.device!=="touch",r.set(s.touchMode??"simple"),e.disarm(),n.disarm(),i.set(f?.assist??s.assist??"soft"),a.set(s.quality??"high"),this.sound(s.muted),Ue(l,""),d()},sound(f){o.set(f?"off":"on")}}}var Mx=s=>Array.isArray(s)?s.length:typeof s=="object"&&s?s.count??s.n??0:s??0,lu=s=>s==null||!Number.isFinite(s)?null:Fn(s>1.5?s/100:s,0,1),ou=s=>s==null?"n/a":`${Math.round(s*100)}%`,hw=s=>{s=Math.max(0,Math.round(s||0));let t=Math.floor(s/60);return t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`:`${t}:${String(s%60).padStart(2,"0")}`};function uw(s,t){let e=lu(s.lineAccuracy)??.8,n=lu(s.efficiency)??.8,i=[...t.orbits,...t.corners].sort((o,l)=>l-o).slice(0,8),r=i.length?i.reduce((o,l)=>o+l,0)/i.length:e,a=.45*e+.35*n+.2*r;return{score:a,place:a>=.9?1:a>=.8?2:a>=.66?3:0}}function Sx(s){let t=ut("h1"),e=ut("p",{class:"blurb"}),n=ut("div",{class:"rosette"}),i=ut("dl",{class:"stats"}),r=ut("div",{class:"plot"}),a=ut("button",{type:"button",class:"btn go"}),o=ut("button",{type:"button",class:"btn",onclick:()=>s.restart()},"Till again"),l=ut("button",{type:"button",class:"btn",onclick:()=>s.replay()},"Watch timelapse"),c=ut("button",{type:"button",class:"btn quiet",onclick:()=>s.menu()},"Change machine"),h=null;return a.addEventListener("click",()=>s.start({fieldId:h})),{el:ut("div",{class:"screen complete",role:"dialog","aria-label":"Field finished"},Go("finish","Field finished",r,ut("div",{class:"col award"},n,ut("div",{},t,e)),i,ut("div",{class:"col acts"},a,l,o,c))),first:a,sync(f,m){let u=f?.sim,v=m.stats??u?.score?.stats??{},p=u?.implement?.def,g=u?.field?.def??u?.fieldDef??s.fields[0],{place:_}=uw(v,m);n.innerHTML=dx(p??{color:"#c81e5a",dark:"#6d0f31"},_),Ue(t,["Field finished","First prize","Second prize","Third prize"][_]),Ue(e,[`${g.name} is all turned. Straighter lines win ribbons.`,`${g.name}, worked like a champion.`,`${g.name}, very nearly flawless.`,`${g.name}, a good honest job.`][_]);let M=s.fields.findIndex(E=>E.id===g.id),y=s.fields[(M+1)%s.fields.length];h=y.id,Ue(a,`Next: ${y.name}`);let w=[...m.orbits].sort((E,T)=>T-E).slice(0,3),b=Math.max(Mx(v.orbits),m.orbits.length),x=Math.max(Mx(v.corners),m.corners.length),S=[["Time",hw(v.time??u?.time)],["Line accuracy",ou(lu(v.lineAccuracy))],["Efficiency",ou(lu(v.efficiency))],["Overlap",v.overlapArea==null?"n/a":`${(v.overlapArea/1e4).toFixed(2)} ha`],["Corners",String(x)],[w.length?"Best orbits":"Orbits",w.length?[ou(w[0]),...w.slice(1).map(E=>ut("span",{class:"extra"},`  ${ou(E)}`))]:String(b)]];if(i.replaceChildren(...S.map(([E,T])=>ut("div",{},ut("dt",{},E),ut("dd",{},T)))),u?.field?.state){let E=new ua(g,...innerWidth<700?[84,118]:innerHeight<520?[130,190]:[230,210]);E.refresh(u.field),m.track.length>2&&E.passes(m.track,p?.width??8),E.markers(null,null,0,""),r.replaceChildren(E.el)}}}}function Ex(s){let t=ut("button",{type:"button",class:"btn small",onclick:()=>(s.endReplay??s.menu)()},"Skip"),e=ut("i"),n=ut("b"),i=ut("div",{class:"screen replay"},ut("div",{class:"reel"},ut("span",{},"Timelapse "),n,ut("div",{class:"reel-bar"},e)),t),r=-1;return{el:i,first:t,frame(a){let o=Math.round((a.sim?.field?.progress??0)*200)/200;o!==r&&(r=o,e.style.transform=`scaleX(${o})`),Ue(n,`${Math.round(a.timeScale??1)}\xD7`)}}}var Tx={KeyW:"go",ArrowUp:"go",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost"},dw={Space:"lower",KeyF:"fold",KeyX:"cruise",KeyC:"camera",KeyG:"assist",KeyR:"reset",Escape:"pause",KeyP:"pause",KeyM:"mute"},fw=new Set(["pause","mute"]),Ax={0:"lower",2:"fold",3:"camera",1:"cruise",8:"reset",9:"pause",12:"assist",10:"mute"},pw=s=>s<-1?-1:s>1?1:s;function mw(s,t=.09){let e=Math.abs(s);if(e<=t)return 0;let n=Math.min(1,(e-t)/(.97-t));return Math.sign(s)*(.38*n+.62*n*n*n)}function t0(){try{return navigator.getGamepads?.()??[]}catch{return[]}}function gw(s){let t=s.target;return!t||t.nodeType!==1||!t.closest||s.code==="Escape"?!1:t.closest("input,select,textarea,[contenteditable]")?!0:!!t.closest('button,[role="button"],[role="radio"],a[href],summary')&&(s.code==="Space"||s.code==="Enter"||s.code.startsWith("Arrow"))}function Rx(s=window){let t=new Set,e=new Map,n={},i=[],r={steer:0,throttle:0,boost:!1,held:!1,tap:!1,speed:null,grip:!1,slotted:!0},a={throttle:0,steer:0,brake:0,boost:!1,analog:!1,device:matchMedia("(pointer: coarse)").matches?"touch":"keyboard"},o=!0,l=!0,c=!1,h=!0,d=s.document??s.ownerDocument??document,f=d.defaultView??window,m=(b,x)=>{let S=e.get(b);if(S)for(let E of[...S])E(x)},u=(b,x)=>{(o||fw.has(b))&&m(b,x)};function v(b){a.device!==b&&(a.device=b,m("device",b))}let p=b=>{for(let x of t)if(Tx[x]===b)return!0;return!1};function g(){r.steer=r.throttle=0,r.boost=r.held=r.tap=r.grip=!1,r.speed=null,m("touchrelease")}function _(){t.clear(),g(),h=!0,M(!1)}function M(b){b!==c&&(c=b,m("timelapse",b))}let y=(b,x,S,E)=>{b.addEventListener(x,S,E),i.push(()=>b.removeEventListener(x,S,E))};y(s,"keydown",b=>{if(b.ctrlKey||b.metaKey||b.altKey||gw(b))return;let x=Tx[b.code],S=dw[b.code];!x&&!S||(o&&b.preventDefault(),!b.repeat&&(v("keyboard"),x?o&&t.add(b.code):u(S)))}),y(s,"keyup",b=>{t.delete(b.code),b.key==="Shift"&&(t.delete("ShiftLeft"),t.delete("ShiftRight")),b.key==="Meta"&&t.clear()}),y(f,"blur",_),y(d,"visibilitychange",()=>{d.hidden&&_()}),y(s,"wheel",b=>{!o||b.ctrlKey||b.target?.closest?.("[data-scroll]")||(b.preventDefault(),u("zoom",Math.max(-.3,Math.min(.3,b.deltaY*(b.deltaMode===1?33:b.deltaMode===2?400:1)*.001))))},{passive:!1}),y(s,"pointerdown",b=>{b.pointerType==="touch"&&v("touch")},{passive:!0}),y(s,"contextmenu",b=>{o&&b.preventDefault()});function w(){let b=t0(),x=null;for(let F of b)if(F&&F.connected&&(!x||F.mapping==="standard")&&(x=F,F.mapping==="standard"))break;if(!x)return null;let S=F=>x.buttons[F]?.value??0;for(let F in Ax){let P=S(F)>.5;P&&!n[F]&&!h&&(v("gamepad"),u(Ax[F])),n[F]=P}h=!1;let E=mw(x.axes[0]??0),T=S(15)>.5?.22:S(14)>.5?-.22:0,R=S(7),I=S(6),C=Math.abs(x.axes[3]??0)>.25?x.axes[3]:0;return(E||T||R>.05||I>.05)&&v("gamepad"),C&&u("zoom",C*.02),{steer:E||T,throttle:(R>.04?R:0)-(I>.04?I:0),boost:S(5)>.5||S(4)>.5}}return{touch:r,get enabled(){return o},get device(){return a.device},sample(){let b=w();if(!o)return a.throttle=a.steer=a.brake=0,a.boost=!1,a;let x=(p("right")?1:0)-(p("left")?1:0),S=(p("go")?1:0)-(p("back")?1:0),E=l?r:null;return x||p("left")?(a.steer=x,a.analog=!1):b?.steer?(a.steer=b.steer,a.analog=!0):E?.steer?(a.steer=E.steer,a.analog=!0):(a.steer=0,a.analog=a.device!=="keyboard"),a.throttle=pw(S||b?.throttle||E?.throttle||0),a.brake=0,a.boost=p("boost")||!!b?.boost||!!E?.boost,M(a.boost),a},on(b,x){return e.has(b)||e.set(b,new Set),e.get(b).add(x),()=>e.get(b).delete(x)},fire:u,setTouch(b){l=!!b,b||g()},setEnabled(b){b=!!b,b!==o&&(b||_(),o=b,h=!0)},releaseAll:_,dispose(){_();for(let b of i)b();e.clear()}}}function Cx(s,t){let e=0,n=null,i=0,r=l=>!l.disabled&&l.offsetParent!==null&&l.getClientRects().length;function a(l,c){let h=[...s().querySelectorAll("button,a[href]")].filter(r);if(!h.length)return;let d=document.activeElement;if(!h.includes(d)){h[0].focus();return}let f=d.getBoundingClientRect(),m=f.left+f.width/2,u=f.top+f.height/2,v=null,p=1e9;for(let g of h){if(g===d)continue;let _=g.getBoundingClientRect(),M=_.left+_.width/2-m,y=_.top+_.height/2-u,w=M*l+y*c,b=Math.abs(M*c)+Math.abs(y*l);if(w<6)continue;let x=w+b*2.4;x<p&&(p=x,v=g)}v&&(v.focus(),v.scrollIntoView({block:"nearest"}),v.getAttribute("role")==="radio"&&v.parentElement===d.parentElement&&v.click())}function o(l){e=requestAnimationFrame(o);let c=null;for(let u of t0())if(u?.connected){c=u;break}if(!c)return;let h=u=>c.buttons[u]?.pressed,d=(h(15)?1:0)-(h(14)?1:0)||(Math.abs(c.axes[0])>.55?Math.sign(c.axes[0]):0),f=(h(13)?1:0)-(h(12)?1:0)||(Math.abs(c.axes[1])>.55?Math.sign(c.axes[1]):0),m={a:h(0),b:h(1),m:h(9),d:d||f?`${d},${f}`:""};if(n){if(m.a&&!n.a){let u=document.activeElement;u&&s().contains(u)?u.click():a(0,0)}(m.b&&!n.b||m.m&&!n.m)&&t(m.m&&!n.m),m.d&&(m.d!==n.d||l>i)&&(i=l+(m.d!==n.d?380:130),Math.abs(d)>Math.abs(f)||!f?a(d,0):a(0,f))}n=m}return{start(){n=null,e||(e=requestAnimationFrame(o))},stop(){cancelAnimationFrame(e),e=0}}}function Px(s,t){let e=ut("style",{id:"fauramin-ui"});e.textContent=nx,document.getElementById(e.id)||document.head.append(e);let n=ut("div",{class:"fm"});s.append(n);let i=E=>{E&&(n.style.setProperty("--paint",E.color),n.style.setProperty("--paint-dark",E.dark),n.style.setProperty("--paint-ink",tu(E.color)))},r=fx(t,i),a=bx(t),o=wx(t),l=Sx(t),c=Ex(t),h={title:r,hud:a,pause:o,complete:l,replay:c};for(let E in h)h[E].el.inert=!0,n.append(h[E].el);let d=ut("button",{type:"button",class:"icon mute",onclick:()=>{t.setMuted(!t.muted),M()}});r.el.append(d);let f='<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/>',m=null,u=null,v=null,p=g();function g(){return{orbits:[],corners:[],stats:null,track:[]}}function _(E){let T=p.track,R=T[T.length-1];if(!E?.working){R&&T.push(null);return}(!R||Math.hypot(E.x-R.x,E.z-R.z)>1.5)&&T.length<12e3&&T.push({x:E.x,z:E.z})}function M(){let E=!!t.muted;E!==m&&(m=E,d.innerHTML=`${f}${E?'<path d="M13 8l4 4M17 8l-4 4"/>':'<path d="M13 7.4q2 2.6 0 5.2M15.4 5.2q3.6 4.8 0 9.6"/>'}</svg>`,d.setAttribute("aria-label",E?"Turn sound on":"Turn sound off"),o.sound(E))}let y=Cx(()=>h[u].el,E=>{u==="pause"?t.resume():u==="replay"?t.endReplay?.():u==="title"&&E&&r.first.click()}),w=matchMedia("(pointer: coarse)").matches;He(n,"touching",w),t.input?.on?.("device",E=>He(n,"touching",E==="touch")),addEventListener("keydown",E=>{E.code==="Enter"&&!E.repeat&&u&&u!=="hud"&&(!document.activeElement||document.activeElement===document.body)&&(E.preventDefault(),h[u].first?.click())});let b={el:n,get inset(){return h[u]?.el.querySelector(".shelf")?.offsetHeight??0},get screen(){return u},get choice(){return r.choice},show(E){if(!h[E])return;let T=u;u=E,E==="hud"&&(T!=="pause"&&(p=g(),a.reset()),i(v?.sim?.implement?.def??r.selected().i)),T==="hud"&&E!=="hud"&&a.releaseTouch(),E==="title"?r.sync():r.stop(),E==="pause"&&o.sync(v),E==="complete"&&l.sync(v,p);for(let R in h){let I=R===E;h[R].el.classList.toggle("show",I),h[R].el.inert=!I}t.input?.setEnabled?.(E==="hud"),E==="hud"?document.activeElement?.blur?.():h[E].first?.focus({preventScroll:!0}),E==="hud"?y.stop():y.start(),M()},frame(E){v=E,M(),u==="hud"?(E.sim?.implement?.def&&S(E.sim.implement.def),_(E.sim?.implement),a.frame(E)):u==="replay"&&c.frame(E)},event(E){E.type==="orbit"&&hr(E)?p.orbits.push(E.quality??0):E.type==="corner"?p.corners.push(E.quality??0):E.type==="complete"&&(p.stats=E.stats?{...E.stats}:null),u==="hud"&&a.event(E)}},x=null;function S(E){E!==x&&(x=E,i(E))}return b}function cu(s){let t=s>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var e0=(s,t)=>{let e=s.createBuffer(1,t.length,s.sampleRate);return e.copyToChannel(t,0),e};function n0(s,t){let e=0,n=0;for(let r of s)n+=r;n/=s.length;for(let r=0;r<s.length;r++)s[r]-=n,e+=s[r]*s[r];let i=t/Math.sqrt(e/s.length||1);for(let r=0;r<s.length;r++)s[r]*=i;return s}function Ix(s,t,e,n){let i=s.sampleRate,r=cu(n),a=120/t,o=Math.max(4,Math.round(1.7/a)),l=Math.round(o*a*i),c=new Float32Array(l),h=Math.round(.11*i),d=[];for(let v=0;v<6;v++){let p=new Float32Array(h),g=1+(r()-.5)*.07,_=r()*.3,M=0,y=0,w=0;for(let b=0;b<h;b++){let x=b/i,S=1-Math.exp(-x/.0012),E=0;E+=.5*Math.exp(-x/.026)*Math.sin(6.2832*58*g*x+_),E+=(.6+.2*e)*Math.exp(-x/.017)*Math.sin(6.2832*104*g*x),E+=(.75+.5*e)*Math.exp(-x/.0105)*Math.sin(6.2832*193*g*x),E+=(.5+.75*e)*Math.exp(-x/.0075)*Math.sin(6.2832*371*g*x+1),E+=(.16+.5*e)*Math.exp(-x/.0048)*Math.sin(6.2832*720*g*x);let T=r()*2-1;M+=.32*(T-M);let R=2*Math.sin(3.1416*1900/i);y+=R*w,w+=R*(T-y-.35*w),E+=(.5-.1*e)*Math.exp(-x/.0034)*w*.9+(.06+.22*e)*Math.exp(-x/.02)*M,p[b]=E*S}d.push(p)}let f=[1,.9,1.06,.86,1.03,.95],m=o*6,u=l/m;for(let v=0;v<m;v++){let p=f[v%6]*(1+(r()-.5)*(.14-.05*e)),g=Math.round(v*u+(r()-.5)*u*.03+(v%6-2.5)*u*.008),_=d[v*5%6];for(let M=0;M<h;M++){let y=(g+M+l)%l;c[y]+=_[M]*p}}return e0(s,n0(c,.2))}function hu(s,t,e,n){let i=Math.round(t*s.sampleRate),r=Math.round(.12*s.sampleRate),a=cu(n),o=new Float32Array(i+r),l=0,c=0,h=0;for(let f=0;f<i+r;f++){let m=a()*2-1;e==="white"?o[f]=m:e==="brown"?(l=l*.996+m*.06,o[f]=l):(l=.99765*l+m*.099,c=.963*c+m*.2965,h=.57*h+m*1.0527,o[f]=l+c+h+m*.1848)}let d=o.slice(0,i);for(let f=0;f<r;f++){let m=f/r;d[f]=o[f]*Math.sqrt(m)+o[i+f]*Math.sqrt(1-m)}return e0(s,n0(d,.2))}function Lx(s,t,e){let n=s.sampleRate,i=Math.round(t*n),r=cu(e),a=new Float32Array(i);for(let o=0;o<t*330;o++){let l=r()<.09,c=l?130+r()*190:420+r()*r()*2600,h=l?.014+r()*.012:.0015+r()*.005,d=(l?1.5:.75)*r()**1.6,f=Math.floor(r()*i),m=Math.round(h*6*n),u=r();for(let v=0;v<m;v++){let p=v/n;a[(f+v)%i]+=d*Math.exp(-p/h)*(Math.sin(6.2832*c*p)*(1-u*.6)+(r()*2-1)*u)}}return e0(s,n0(a,.2))}function Dx(s){let t=s.sampleRate,e=Math.round(1.5*t),n=s.createBuffer(2,e,t);for(let i=0;i<2;i++){let r=cu(91+i),a=n.getChannelData(i),o=0;for(let l=0;l<e;l++){let c=l/t;o+=(.34-.2*(c/1.5))*(r()*2-1-o),a[l]=c<.012?0:o*Math.exp(-c/.33)*.5}for(let l of[.031,.067,.113])a[Math.round((l+i*.004)*t)]+=.22}return n}var xw=750,vw=2150,Es=[800,1300,2e3],Mn=(s,t=0,e=1)=>s<t?t:s>e?e:s,_w=(s,t,e)=>s+(t-s)*e,yw=[0,2,4,7,9],Di=s=>293.66*2**((yw[(s%5+5)%5]+12*Math.floor(s/5))/12);function kx(s={}){let t=s.ctx??null,e=null,n=!1,i=!1,r=0,a=0,o=0,l=.5,c=0,h=0,d=0,f=0,m=0,u=-1,v=new WeakMap;function p(A,D,O=.06){let W=v.get(A);W!==void 0&&Math.abs(W-D)<Math.max(1e-4,Math.abs(D)*.004)||(v.set(A,D),A.setTargetAtTime(D,t.currentTime,O))}let g=(A,D)=>{let O=t.createGain();return O.gain.value=A,D&&O.connect(D),O},_=(A,D,O,W,U)=>{let V=t.createBiquadFilter();return V.type=A,V.frequency.value=D,V.Q.value=O,U!=null&&(V.gain.value=U),W&&V.connect(W),V},M=(A,D,O=0)=>{let W=t.createBufferSource();return W.buffer=A,W.loop=!0,W.connect(D),W.start(0,O),W};function y(){let A=t.createWaveShaper(),D=new Float32Array(1025);for(let Y=0;Y<=1024;Y++){let K=Y/512-1,at=Math.abs(K);D[Y]=Math.sign(K)*(at<.7?at:.7+.22*Math.tanh((at-.7)/.22))}A.curve=D,A.connect(t.destination);let O=t.createDynamicsCompressor();O.threshold.value=-12,O.knee.value=9,O.ratio.value=10,O.attack.value=.004,O.release.value=.22,O.connect(A);let W=_("highpass",42,.7,O),U=g(0,W),V=t.createConvolver();V.normalize=!1,V.buffer=Dx(t),V.connect(g(.16,U));let H=g(0,U),B=g(1,U),Z=g(1,U),it=g(.62,U),j=g(.42,U),rt=g(1,U);it.connect(g(.35,V)),j.connect(g(.9,V)),H.connect(g(.12,V));let mt=_("lowpass",900,.5,H),Mt=_("peaking",260,.9,mt,4),st=_("lowshelf",110,.7,Mt,0),ot=[];Es.forEach((Y,K)=>{for(let at of[0,1]){let wt=g(0,st);ot.push({r:Y,i:K,L:at,g:wt,s:M(Ix(t,Y,at?.95:.12,11+K*7+at*3),wt,K*.13)})}});let Et=hu(t,2.3,"white",5),yt=hu(t,3.7,"pink",6),zt=hu(t,4.3,"brown",7),Lt=Lx(t,3.1,8),Ft=g(0,H),Bt=t.createOscillator();Bt.type="sine",Bt.connect(Ft),Bt.start();let nt=_("bandpass",2400,9,g(1.4,Ft));M(Et,nt);let ft=g(0,H),St=_("bandpass",700,.8,ft);M(yt,St,1.1);let vt=g(0,B),_t=_("lowpass",130,.8,vt);M(zt,_t);let G=g(0,B),Dt=_("lowpass",1500,.4,_("highpass",170,.4,G)),Pt=M(Lt,Dt),Rt=g(0,B),gt=_("bandpass",620,.7,Rt);M(yt,gt,.6);let Ot=g(0,B),Ct=_("bandpass",4300,.6,Ot);M(Et,Ct,.9);let kt=g(0,Z),N=_("bandpass",520,1.3,kt),L=[1,2.004,3.01].map((Y,K)=>{let at=t.createOscillator();return at.type=K?"triangle":"sawtooth",at.frequency.value=220*Y,at.connect(g([.5,.45,.2][K],N)),at.start(),{o:at,m:Y}}),J=g(0,Z),lt=_("bandpass",2900,1.2,J);M(Et,lt,1.4);let Q=g(0,rt),xt=_("lowpass",420,.3,_("highpass",90,.4,Q));M(yt,xt,2);let q=g(0,rt);M(yt,_("bandpass",2600,.5,q),.3),e={master:U,engine:H,tone:mt,chest:st,layers:ot,whG:Ft,whistle:Bt,whB:nt,intakeG:ft,intake:St,rumG:vt,rum:_t,tearG:G,tear:Dt,crumb:Pt,ripG:Rt,rip:gt,strawG:Ot,pumpG:kt,pumpF:N,pump:L,hissG:J,windG:Q,wind:xt,leafG:q,fx:it,bells:j,amb:rt,white:Et,pink:yt},U.gain.setTargetAtTime(n?0:.56,t.currentTime,.25),o=t.currentTime+1.5}let w=(A,D,O,W,U)=>{A.gain.setValueAtTime(1e-4,D),A.gain.linearRampToValueAtTime(W,D+O),A.gain.exponentialRampToValueAtTime(1e-4,D+O+U)};function b(A,D,O,W,U,{type:V="sine",to:H,a:B=.002,glide:Z=U}={}){let it=t.createOscillator(),j=g(0,A);it.type=V,it.frequency.setValueAtTime(O,D),H&&it.frequency.exponentialRampToValueAtTime(H,D+Z),w(j,D,B,W,U),it.connect(j),it.start(D),it.stop(D+B+U+.05)}function x(A,D,O,W,U,V,H,{to:B,a:Z=.001,src:it=e.white}={}){let j=t.createBufferSource(),rt=g(0,A),mt=_(O,W,U,rt);j.buffer=it,j.loop=!0,B&&(mt.frequency.setValueAtTime(W,D),mt.frequency.exponentialRampToValueAtTime(B,D+H)),w(rt,D,Z,V,H),j.connect(mt),j.start(D,Math.random()*1.5),j.stop(D+Z+H+.05)}let S=(A,D,O=1)=>[187,331,524,811,1290,2070].forEach((W,U)=>b(e.fx,A,W*O*(1+(Math.random()-.5)*.02),D*[.2,.17,.12,.08,.05,.03][U],[.5,.42,.3,.22,.15,.09][U]));function E(A,D=1){b(e.fx,A,128,.85*D,.24,{to:44,glide:.12}),x(e.fx,A,"lowpass",1100,.7,.5*D,.07),S(A,D),x(e.fx,A+.075,"bandpass",1500,2,.13*D,.05),S(A+.082,D*.3,1.13),x(e.fx,A+.15,"bandpass",1900,3,.06*D,.04)}function T(A){b(e.fx,A,86,.95,.3,{to:36,glide:.16}),x(e.fx,A,"lowpass",340,.6,.75,.16,{src:e.pink}),x(e.fx,A+.03,"bandpass",700,.6,.35,.28,{src:e.pink,a:.03}),S(A,.16,.8)}function R(A,D,O=1,W=.7){b(e.bells,A,D,.34*O,W),b(e.bells,A,D*2.001,.07*O,W*1.5,{a:.006}),b(e.bells,A,D*3.93,.1*O,W*.28),b(e.bells,A,D*9.2,.03*O,.05),x(e.bells,A,"bandpass",1300,1.5,.12*O,.018)}function I(A){let D=2+Math.floor(Math.random()*4),O=2500+Math.random()*1900,W=Math.random()>.5,U=.006+Math.random()*.009,V=t.createStereoPanner();V.pan.value=Math.random()*1.6-.8,V.connect(e.amb),C(V,D*.2+1);for(let H=0;H<D;H++)b(V,A+H*(.09+Math.random()*.05),O*(1+.05*H),U,.06+Math.random()*.05,{to:O*(W?1.28:.78),a:.012})}let C=(A,D)=>{s.ctx||setTimeout(()=>A.disconnect(),D*1e3)};function F(A,D){let O=t.currentTime,W=au(D),U=A.type;if(U==="line"&&(r=A.streak??(W>=2?r+1:0)),U==="line"||U==="orbit"&&!hr(A)){if(U==="line"&&ru(r)){[0,2,4].forEach((B,Z)=>R(O+Z*.085,Di(B+2),.75)),R(O+.27,Di(7),.5,1.3);return}W>=2&&O-u>.9&&(u=O,R(O,Di(a++%5),W===3?.26:.17,.4));return}if(!W)return;let V=Math.min(4,Math.floor(r/5)),H=W===3?1:.5;R(O,Di(V),H),W>=2&&R(O+.085,Di(V+2),H),U==="orbit"&&W>=2&&R(O+.18,Di(V+4),H,1),W===3&&R(O+(U==="corner"?.17:.3),Di(V+5),.5,1.3)}function P(A){[[0,4],[.17,3],[.34,2],[.62,4],[.79,5],[.96,7],[1.36,9]].forEach(([D,O],W)=>R(A+D,Di(O),W===6?1.05:.85,W===6?2:.8));for(let[D,O]of[[.05,146.83],[.05,220],[1.36,146.83],[1.36,220],[1.36,369.99]])b(e.bells,A+D,O,.13,D>1?2.6:1.3,{a:.09,type:"triangle"})}let k={get context(){return t},unlock(){if(!t){let A=globalThis.AudioContext??globalThis.webkitAudioContext;if(!A)return;try{t=new A({latencyHint:"interactive"})}catch{return}}e||y(),!i&&t.state==="suspended"&&t.resume&&!s.ctx&&t.resume().catch(()=>{})},frame(A){if(!e||i)return;let D=t.currentTime,O=Mn(D-m,0,.1);if(O<.012)return;m=D;let W=A.mode==="title"||A.mode==="complete",U=A.mode==="complete",V=U?0:Math.abs(A.v||0),H=Mn(((A.timeScale||1)-1)/3),B=A.working&&!U&&V>.15,Z=(Lt,Ft,Bt)=>Lt+(Ft-Lt)*(1-Math.exp(-O/Bt));d=Z(d,U?0:Mn(A.rpm||0),.07),h=Z(h,U?0:Mn(A.load||0,0,1.4),.1),c=Z(c,Mn(d*(.35+.75*h)),h>c?.55:.3),f=Z(f,A.unfolding&&!U?1:0,A.unfolding?.12:.06);let it=_w(xw,vw,d)*(1+.04*H),j=Mn(h),rt=it<=Es[1]?Mn((it-Es[0])/(Es[1]-Es[0])):1+Mn((it-Es[1])/(Es[2]-Es[1]));for(let Lt of e.layers){let Ft=Mn(1-Math.abs(rt-Lt.i)),Bt=Math.sin(Ft*1.5708)*(Lt.L?Math.sin(j*1.5708):Math.cos(j*1.5708));p(Lt.g.gain,Bt,.05),p(Lt.s.playbackRate,it/Lt.r,.04)}let mt=Mn(h-.55,0,.6)*Mn(1.15-d);p(e.engine.gain,(W?.4:1)*(.17+.12*d+.13*j+.03*H)),p(e.tone.frequency,900+700*d+1900*j+600*H),p(e.chest.gain,8*mt-1,.12),p(e.whistle.frequency,1500+2300*c,.08),p(e.whB.frequency,1500+2300*c,.08),p(e.whG.gain,.03*c*c,.08),p(e.intake.frequency,420+700*d),p(e.intakeG.gain,.05+.16*d*(.4+.6*j));let Mt=Mn(V/9.5,0,1.3),st=Math.sqrt(Mn((A.width||10)/16,.2,1.5)),ot=B?Mt**.7*st:0,Et=1+.45*H,yt=W?.45:1;p(e.rumG.gain,yt*((B?.42*ot:.12*Mt)*Et),.09),p(e.rum.frequency,95+70*Mt+40*H),p(e.tearG.gain,yt*.76*ot*Et,.05),p(e.tear.frequency,900+1500*Mt+1600*H),p(e.crumb.playbackRate,.72+.36*Math.min(1,Mt)+.14*H),p(e.ripG.gain,yt*.36*ot*Et,.06),p(e.rip.frequency,420+330*Mt+220*H),p(e.strawG.gain,yt*(.05*ot+.012*Mt)*(1+H),.06);let zt=205+120*d+46*f;for(let Lt of e.pump)p(Lt.o.frequency,zt*Lt.m,.09);p(e.pumpF.frequency,zt*2.3,.09),p(e.pumpG.gain,yt*.26*f,.04),p(e.hissG.gain,yt*.06*f,.04),l+=(Math.random()-.5)*O*.9+(.5-l)*O*.25,l=Mn(l,.1,1),p(e.windG.gain,(.07+.13*l)*(1+.9*H+.3*Mt),.3),p(e.wind.frequency,260+330*l+420*H,.3),p(e.leafG.gain,.012+.02*l*l,.4),D>o&&(o=D+1.8+Math.random()*5.5,H<.3&&I(D+.02))},event(A){if(!e||i||!A)return;let D=t.currentTime,O=Mn(A.quality??0);switch(A.type){case"unfold-start":x(e.fx,D,"bandpass",2300,2,.3,.03),S(D,.22,1.5);break;case"wing-down":E(D,.9+Math.random()*.15);break;case"unfold-done":b(e.fx,D+.05,96,.4,.16,{to:60});break;case"fold-done":E(D,.5);break;case"lower":T(D);break;case"lift":x(e.hissG,D,"bandpass",1800,1,1.6,.3,{a:.05}),b(e.fx,D,190,.07,.38,{to:265,type:"triangle",a:.05}),S(D+.36,.12,.9);break;case"soil-enter":x(e.fx,D,"bandpass",480,.5,.5,.35,{a:.02,src:e.pink}),b(e.fx,D,64,.4,.22,{to:42});break;case"soil-exit":x(e.fx,D,"bandpass",900,.6,.16,.22,{a:.02,to:500,src:e.pink});break;case"line":case"corner":case"orbit":F(A,O);break;case"bump":{r=0;let W=Mn((A.speed??2)/5,.2,1);E(D,.55*W),x(e.fx,D+.02,"bandpass",2700,9,.9*W,.42,{to:1250,a:.03}),x(e.fx,D+.05,"bandpass",3900,14,.6*W,.3,{to:2300,a:.04});break}case"flip":x(e.fx,D,"bandpass",2100,2,.22,.04),E(D+1.45,.6);break;case"milestone":R(D,Di(0),.8,1),R(D+.14,Di(3),.8,1.2);break;case"complete":P(D+.25);break}},setMuted(A){n=!!A,e&&e.master.gain.setTargetAtTime(n?0:.56,t.currentTime,.04)},suspend(){i=!0,t&&!s.ctx&&t.suspend().catch(()=>{})},resume(){i=!1,e&&t&&!s.ctx&&t.resume().catch(()=>{})},dispose(){t&&!s.ctx&&t.close().catch(()=>{}),t=e=null}};if(!s.ctx&&typeof addEventListener=="function"){let A=()=>{if(k.unlock(),t?.state==="running"||e)for(let D of["pointerdown","keydown"])removeEventListener(D,A,!0)};for(let D of["pointerdown","keydown"])addEventListener(D,A,!0)}return k}var qo=Math.PI/180;function bw({vfov:s,horizon:t,line:e,frac:n,aspect:i}){let r=Math.tan(s*qo/2),a=Math.atan((.5-t)*2*r),o=16/(n*2*r*i),l=Math.atan((e-.5)*2*r),c=o/Math.cos(l);return{up:c*Math.sin(a+l),back:c*Math.cos(a+l)+2.4,pitch:a/qo,fov:s}}var Ts=(s,t,e)=>s+(t-s)*e;function Mw(s){let t=Math.min(1,Math.max(0,(s-.6)/.9));return bw({vfov:Ts(110,84,t),horizon:Ts(.2,.17,t),line:.53,frac:Ts(.405,.215,t),aspect:s})}var Xo=[{id:"clip",lag:.055,rig:Mw},{id:"near",lag:.09,rig:()=>({back:15,up:8,fov:68,pitch:24})},{id:"drone",lag:.12,rig:()=>({back:6,up:46,fov:60,pitch:82})}],fa={w:11,zeta:.5,kick:9,max:9},Ji=(s,t,e,n)=>e<=0?t:t+(s-t)*Math.exp(-n/e),i0=s=>Math.atan2(Math.sin(s),Math.cos(s)),uu=class{constructor(t){this.camera=t,this.mode=0,this.zoom=1,this.zoomT=1,this.yaw=0,this.back=20,this.up=17.8,this.fov=110,this.pitch=40,this.kick=0,this.dip=0,this.dipV=0,this.dodge=new Ut,this.t=0,this.obstacles=[],this.cine=0,this.cineT=0,this.reveal=0,this.revealT=0,this.revealGoal=null,this.revealYaw=0,this.bounds=null,this.revealPos=new X,this.revealQ=new Ge,this.e=new cn(0,0,0,"YXZ")}cycle(){return this.mode=(this.mode+1)%Xo.length,Xo[this.mode].id}addZoom(t){this.zoomT=Math.min(1.7,Math.max(.45,this.zoomT*Math.exp(t)))}snap(t){this.yaw=t.yaw;let e=Xo[this.mode].rig(this.aspect??1.6);this.back=e.back,this.up=e.up,this.fov=e.fov,this.pitch=e.pitch,this.zoom=this.zoomT,this.dodge.set(0,0)}setField(t){let e=1/0,n=-1/0,i=1/0,r=-1/0;for(let[a,o]of t)e=Math.min(e,a),n=Math.max(n,a),i=Math.min(i,o),r=Math.max(r,o);this.bounds={x:(e+n)/2,z:(i+r)/2,hx:(n-e)/2,hz:(r-i)/2},this.reveal=this.revealT=0}startReveal(){this.revealT||(this.revealT=1,this.revealGoal=null)}endReveal(t){this.revealT=0,t&&(this.reveal=0)}thump(t){this.dipV=Math.max(-fa.max,this.dipV-t*fa.kick)}update(t,e,{boost:n=0,aspect:i=1,reduced:r=!1,visible:a=1}={}){this.t+=e;let o=this.camera,l=Xo[this.mode].lag;this.aspect=i;let c=Xo[this.mode].rig(i);this.back=Ji(this.back,c.back,.25,e),this.up=Ji(this.up,c.up,.25,e),this.fov=Ji(this.fov,c.fov,.25,e),this.pitch=Ji(this.pitch,c.pitch,.25,e),this.zoom=Ji(this.zoom,this.zoomT,.12,e),this.kick=Ji(this.kick,n,.3,e),this.yaw=this.yaw+i0(t.yaw-this.yaw)*(1-Math.exp(-e/(l/(1+n*3)))),this.cine=Ji(this.cine,this.cineT,.9,e);let h=this.yaw+this.cine*(.6+.22*Math.sin(this.t*.09)),d=Ts(this.back*this.zoom,19,this.cine),f=Ts(this.up*this.zoom,7,this.cine),m=t.x+Math.sin(h)*d,u=t.z+Math.cos(h)*d,v=0,p=0;for(let w of this.obstacles){let b=m-w.x,x=u-w.z,S=Math.hypot(b,x)||.001,E=5;if(S<E){let T=(1-S/E)**2*E,R=Math.cos(h),I=-Math.sin(h),C=b*R+x*I>=0?1:-1;v+=R*C*T,p+=I*C*T}}this.dodge.x=Ji(this.dodge.x,v,.12,e),this.dodge.y=Ji(this.dodge.y,p,.12,e),m+=this.dodge.x,u+=this.dodge.y;for(let w=Math.min(e,.1);w>1e-6;w-=1/120){let b=Math.min(w,.008333333333333333);this.dipV+=(-fa.w*fa.w*this.dip-2*fa.zeta*fa.w*this.dipV)*b,this.dip+=this.dipV*b}let g=r?0:this.dip*(1-this.cine);o.position.set(m,f+g*f/17,u);let _=(Ts(this.pitch,13,this.cine)-g*.9)*qo;o.rotation.set(-_,h,0,"YXZ");let M=Ts(this.fov,i>1?58:74,this.cine)+this.kick*3;this.reveal=this.revealT?Math.min(1,this.reveal+e/(r?.01:3.6)):Math.max(0,this.reveal-e/.9);let y=M;if(this.reveal>0&&this.bounds){let w=this.bounds,b=this.reveal*this.reveal*this.reveal*(this.reveal*(6*this.reveal-15)+10),x=50*qo,S=50,E=Math.tan(S*qo/2),T=(A,D)=>Math.max(A/(E*i)+D*Math.cos(x),D*Math.sin(x)/(E*a)+D*Math.cos(x)*.35)*1.05+6;if(this.revealGoal===null){let A=1e9;for(let D=-2;D<2;D++){let O=D*Math.PI/2+.2,W=Math.abs(D%2)===1,U=(W?T(w.hz,w.hx):T(w.hx,w.hz))+Math.abs(i0(O-this.yaw))*6;U<A&&(A=U,this.revealGoal=O)}}r||(this.revealGoal+=e*.02),this.revealYaw=this.yaw+i0(this.revealGoal-this.yaw);let R=this.revealYaw,I=Math.sin(R),C=Math.cos(R),F=Math.abs(C)*w.hx+Math.abs(I)*w.hz,P=Math.abs(I)*w.hx+Math.abs(C)*w.hz,k=T(F,P);this.revealPos.set(w.x+I*k*Math.cos(x),k*Math.sin(x),w.z+C*k*Math.cos(x)),this.revealQ.setFromEuler(this.e.set(-x,R,0)),o.position.lerp(this.revealPos,b),o.quaternion.slerp(this.revealQ,b),y=Ts(M,S,b)}(Math.abs(o.fov-y)>.001||o.aspect!==i)&&(o.fov=y,o.aspect=i,o.updateProjectionMatrix()),o.updateMatrixWorld()}};var mi=1/120,s0=4,ww=1.25,Sw=.35,Ew=24,As=new URLSearchParams(location.search),du=(s,t)=>s.find(e=>e.id===t)??s[0],ki={get(s,t){try{return JSON.parse(localStorage.getItem("fauramin."+s))??t}catch{return t}},set(s,t){try{localStorage.setItem("fauramin."+s,JSON.stringify(t))}catch{}}},Rs=(s,t,e)=>s+(t-s)*e,Nx=(s,t,e)=>s+Math.atan2(Math.sin(t-s),Math.cos(t-s))*e;function Tw(){let s=document.getElementById("view"),t;try{t=new ih({canvas:s,antialias:!0,powerPreference:"high-performance"})}catch{document.getElementById("fatal").style.display="grid";return}let e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=new Tn(62,1,.5,6e3),i=new uu(n),r=Rx(window),a=kx(),o=As.get("quality")??ki.get("quality",matchMedia("(pointer: coarse)").matches?"low":"high"),l=ki.get("muted",!1),c=ki.get("assist","soft"),h=ki.get("touch","simple"),d=new Th,f=()=>h==="simple"&&r.device==="touch"&&!b&&!x&&!D,m={fieldId:As.get("field")??ki.get("field","windrow"),tractorId:As.get("tractor")??"verdant",implementId:As.get("implement")??"talon16"},u,v,p,g,_,M,y,w,b=null,x=null,S="title",E=0,T=0,R=1,I=!1,C=0,F=60,P=1,k=0,A=!1,D=null,O=0,W=0,U=new X,V={x:0,z:0,yaw:0,v:0},H=-1,B={on:!1,seen:!1,id:null,idle:0,area:0,dist:0,angle:0,sx:.5,sy:.5,p:new X,v:new X};function Z(){for(let q of[p,v,M,y,g,_])q?.dispose?.()}function it(){Z();let q=du(ah,m.fieldId),Y=du(Gd,m.tractorId),K=du(Wd,m.implementId);w=new Co({fieldDef:q,tractorDef:Y,implementDef:K}),w.assist.mode=c,u=new Us,v=Ng({renderer:t,scene:u,fieldDef:q,quality:o}),p=dg({renderer:t,scene:u,fieldSim:w.field,fieldDef:q,quality:o}),g=tx({scene:u,quality:o}),_=ex({scene:u,quality:o}),M=Ff(Y),y=Hf(K,Y),u.add(M.group,y.group),i.obstacles=q.obstacles,i.setField(q.polygon),x=null,H=-1,B.id=null,E=0,d.reset(),ot()}function j(q){H<0||S!=="play"||(H+=q,(A||H>.9)&&i.startReveal(),(A||H>6.4)&&rt())}function rt(){H=-1,i.startReveal(),Et("complete")}let mt=()=>{S==="play"&&H>1.2&&rt()};function Mt(q,Y){let K=q.field,at=q.implement;if(B.on=!1,B.idle=q.score.stats.area>B.area+.001?0:B.idle+Y,B.area=q.score.stats.area,S!=="play"||x||q.finished||K.progress<.9||B.idle<1)return B;let wt=null,$=1e9;for(let bt of K.remainingPatches()){let Tt=(bt.maxX-bt.minX)*(bt.maxZ-bt.minZ),It=Tt<bt.area*3+4,Nt=It?Math.max(bt.minX,Math.min(bt.maxX,at.x)):bt.x,Zt=It?Math.max(bt.minZ,Math.min(bt.maxZ,at.z)):bt.z,At=Math.hypot(Nt-at.x,Zt-at.z)*(B.id&&Math.hypot(bt.x-B.id.x,bt.z-B.id.z)<3?.7:1);At<$&&($=At,wt={x:Nt,z:Zt,id:bt})}if(!wt)return B;B.id={x:wt.id.x,z:wt.id.z},B.dist=Math.hypot(wt.x-at.x,wt.z-at.z),B.on=B.dist>at.def.width*.75,B.p.set(wt.x,1.2,wt.z).project(n),B.v.set(wt.x,1.2,wt.z).applyMatrix4(n.matrixWorldInverse);let ct=B.v.z<0&&Math.abs(B.p.x)<.88&&B.p.y<.62&&B.p.y>-.6;return n.getWorldDirection(B.v),B.angle=Math.atan2(wt.x-V.x,-(wt.z-V.z))-Math.atan2(B.v.x,-B.v.z),B.seen=ct,B.sx=(B.p.x+1)/2,B.sy=(1-B.p.y)/2,B}function st(){return x??w}function ot(){let q=st().vehicle;i.snap({x:q.x,z:q.z,yaw:q.yaw})}function Et(q){S=q,i.cineT=q==="title"?1:0,Bt.show(q==="play"?"hud":q),r.setTouch?.(q==="play"),q==="pause"?a.suspend():a.resume(),Lt(q==="play"||q==="replay")}let yt=null,zt=!1;function Lt(q){zt=q,q?!yt&&navigator.wakeLock&&r.device==="touch"&&!document.hidden&&navigator.wakeLock.request("screen").then(Y=>{if(!zt)return Y.release();yt=Y,Y.addEventListener("release",()=>{yt===Y&&(yt=null)})}).catch(()=>{}):(yt?.release?.().catch(()=>{}),yt=null)}let Ft={tractors:Gd,implements:Wd,fields:ah,input:r,choice:m,get quality(){return o},get muted(){return l},get assist(){return c},get touchMode(){return h},preview(q){m={...m,...q},Ft.choice=m,it(),b=Po(w),i.cine=1},start(q={}){m={...m,...q},Ft.choice=m,ki.set("field",m.fieldId),a.unlock(),it(),b=As.has("auto")?Po(w):null,I=!1,R=1,Et("play"),i.cine=e?0:.7,s.focus?.()},resume(){S==="pause"&&Et("play")},pause(){S==="play"&&Et("pause")},restart(){Ft.start()},menu(){I=!1,Ft.preview({}),Et("title")},setAssist(q){c=q,ki.set("assist",q),w.assist.mode=q},setTouchMode(q){h=q,ki.set("touch",q),r.releaseAll(),w.implement.targetUnfold&&w.vehicle.dist>1&&(d.started=!0)},setQuality(q){o=q,ki.set("quality",q)},setMuted(q){l=q,ki.set("muted",q),a.setMuted(q)},replay(){i.endReveal(!0),x=w.makeReplay(),p.reset(),g.reset(),E=0,ot(),Et("replay")},endReplay(){nt()}},Bt=Px(document.getElementById("ui"),Ft);a.setMuted(l);function nt(){if(x){for(;!x.finished;)x.step(mi),x.strokes.length>2e3&&ft(x,!0);ft(x,!0),p.syncFromSim?.(),x=null,i.startReveal(),Et("complete")}}function ft(q,Y){if(q.strokes.length){if(Y)p.paintMany(q.strokes,{dry:!0});else for(let K of q.strokes)p.paint(K);q.strokes.length=0}}let St=()=>S==="play";r.on("fold",()=>St()&&w.implement.toggleFold()),r.on("lower",()=>St()&&w.implement.toggleLower()),r.on("lower",mt),r.on("thumb",mt),s.addEventListener("pointerdown",mt),addEventListener("keydown",q=>{q.code!=="Enter"||q.repeat||S!=="play"||H<=1.2||(q.preventDefault(),q.stopImmediatePropagation(),mt())}),r.on("cruise",()=>{St()&&(I=!I)}),r.on("camera",()=>{(S==="play"||S==="replay")&&i.cycle()}),r.on("assist",()=>{St()&&Ft.setAssist({off:"soft",soft:"gps",gps:"off"}[c])}),r.on("reset",()=>{St()&&(w.vehicle.reset(w.field.def?.start??du(ah,m.fieldId).start),w.implement.reset(w.vehicle),ot())}),r.on("pause",()=>{S==="play"?Ft.pause():S==="pause"?Ft.resume():S==="replay"&&nt()}),r.on("mute",()=>Ft.setMuted(!l)),r.on("zoom",q=>{(S==="play"||S==="replay")&&i.addZoom(q)}),addEventListener("blur",()=>{S==="play"&&!A&&Ft.pause()});let vt={throttle:0,steer:0,brake:0,boost:!1,analog:!1};function _t(q){if(vt.pilot=!1,D)return Object.assign(vt,{throttle:0,steer:0,brake:0,boost:!1,analog:!1},D);if(b&&!x)return Object.assign(vt,{boost:!1,brake:0,analog:!0},b.controls(q));if(f())return r.sample(),I=!1,Object.assign(vt,d.controls(r.touch,w,q)),r.touch.tap=!1,vt;let Y=r.sample();return Object.assign(vt,Y),I&&(Y.throttle<-.1||Y.brake>.1?I=!1:vt.throttle=1),vt}function G(q){let Y=st(),K=1;if(S==="replay")K=Math.max(6,w.time/Ew);else if(b)K=S==="play"?Number(As.get("speed")??1):1;else if(S==="play"){let wt=_t(q*R);C=Math.abs(wt.steer)>.3&&!w.assist.state.engaged?Sw:C-q,K=f()?d.pace:wt.boost?C>0?ww:s0:1}R=Rs(R,K,1-Math.exp(-q/(K<R?.09:.18))),E+=q*R;let at=Math.min(Math.floor(E/mi),S==="replay"?2400:240);for(E-=at*mi,E>mi*4&&(E=0);at-- >0&&!Y.finished;)x?x.step(mi):(b&&_t(mi),w.step(vt,mi));ft(Y);for(let wt of Y.events)kt(wt,Y);Y.events.length=0,x?.finished&&(i.revealT?i.reveal>=1&&nt():(ft(x,!0),p.syncFromSim?.(),i.startReveal()))}function Dt(q,Y,K){if(q.type==="lower")i.thump(.55*K),M.jolt(.95*K,.42*K);else if(q.type==="lift")i.thump(-.12*K),M.jolt(-.3*K,-.25*K);else if(q.type==="wing-down"){let at=q.section[0]==="R"?1:-1,wt=K*Math.min(1.2,.5+(q.speed??1)*.25);i.thump(.4*wt),M.jolt(.35*wt,0,at*.3*wt),y.jolt(at*.5*wt,.5*wt)}}function Pt(q,Y){let K=Y.implement,at=K.flatSegments(),wt=Math.cos(K.yaw),$=-Math.sin(K.yaw),ct=(q.x-K.x)*wt+(q.z-K.z)*$>=0?1:-1,bt=ct>0?at[at.length-1].b:at[0].a,Tt={yaw:K.yaw,tipX:K.x+wt*bt,tipZ:K.z+$*bt,side:ct,quality:q.quality};if(q.type==="orbit")return Tt.radius=w.fieldDef.obstacles[q.pole].keepR,Tt;let It=w.fieldDef.polygon,Nt=It.findIndex(([Zt,At])=>Math.hypot(Zt-q.x,At-q.z)<.1);return Nt<0||(Tt.edges=[It[(Nt+1)%It.length],It[(Nt+It.length-1)%It.length]].map(([Zt,At])=>{let ce=Math.hypot(Zt-q.x,At-q.z);return[(Zt-q.x)/ce,(At-q.z)/ce]})),Tt}let Rt=1,gt=0,Ot=0;function Ct(q){let Y=q.score.stats,K=Y.area-gt,at=Y.overlapArea-Ot;return gt=Y.area,Ot=Y.overlapArea,K<0||at<0?Rt=1:K+at>0&&(Rt=Rs(Rt,K/(K+at),.3)),Rt}function kt(q,Y){if(S==="title")return;x||(Bt.event(q),a.event(q));let K=Y.implement,at=Math.min(1.25,.55+K.def.width/32);if(x||Dt(q,K,at),q.type==="lower")g.burst("drop",K.x,K.z,{yaw:K.yaw,width:K.def.width});else if(q.type==="lift")g.burst("lift",K.x,K.z);else if(q.type==="wing-down"){let wt=K.def.sections.find($=>$.id===q.section);wt&&g.burst("shake",K.x,K.z,{yaw:K.yaw,a:wt.a,b:wt.b})}else q.type==="bump"?i.thump(Math.min(1,q.speed/6)):(q.type==="corner"||q.type==="orbit")&&q.quality>.85?g.burst("perfect",q.x,q.z,Pt(q,Y)):q.type==="complete"&&!x&&(p.syncFromSim?.(),g.burst("complete",Y.vehicle.x,Y.vehicle.z,{polygon:w.fieldDef.polygon}),p.setHighlight?.(null),H=0)}function N(q){T+=q,j(q),S!=="pause"&&S!=="complete"&&G(q);let Y=st(),K=Y.vehicle,at=Y.implement,wt=Math.min(1,E/mi),$=K.prev??K,ct=at.prev??at;V.x=Rs($.x,K.x,wt),V.z=Rs($.z,K.z,wt),V.yaw=Nx($.yaw,K.yaw,wt),V.v=K.v,M.group.position.set(V.x,0,V.z),M.group.rotation.y=V.yaw;let bt=Rs(ct.x,at.x,wt),Tt=Rs(ct.z,at.z,wt),It=Nx(ct.yaw,at.yaw,wt);y.group.position.set(bt,0,Tt),y.group.rotation.y=It;let Nt=S==="pause"?0:q*R;M.update(K,Nt),y.update(at,K,Nt),i.update(V,q,{boost:Math.min(1,(R-1)/(s0-1)),aspect:n.aspect0??1,reduced:e,visible:1-W/innerHeight}),W=Rs(W,Bt.inset??0,1-Math.exp(-q/.2)),W>1?n.setViewOffset(innerWidth,innerHeight,0,W/2,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset(),g.pose(bt,Tt,It,K.v,K.load,at),at.working&&g.emitSoil(bt,Tt,It,at.def?.width??10,K.v,at.segments(),Ct(Y)),M.exhaustPoint&&(M.exhaustPoint(U),g.emitExhaust(U.x,U.y,U.z,K.load,K.power));let Zt={dt:Nt,time:T,camera:n,focus:V};v.update(Zt),Zt.time=Y.time,p.update(Zt),g.update(Nt,n),_.update({dt:q,sim:Y,visible:S==="play"&&!x&&!b&&R<1.5,raised:f()}),w.field.progress>.9&&!x&&S==="play"&&(O&31)===0&&p.setHighlight?.(w.field.remainingPatches()),Bt.frame({real:S==="play"?q:0,sim:Y,speedKmh:Math.abs(K.v)*3.6,timeScale:R,paused:S==="pause",assist:c,cruise:I,fps:F,mode:S,finale:H>.6,finder:Mt(Y,Nt),easy:f()?d:null}),a.frame({rpm:K.rpm,load:K.load,v:K.v,working:at.working,width:at.def?.width??10,unfolding:Object.values(at.wings).some(At=>At.t>.001&&At.t<.999),timeScale:S==="replay"?Math.min(R,s0):R,mode:S}),t.render(u,n),O++}function L(){let q=innerWidth,Y=innerHeight;n.aspect0=q/Y,P=Math.min(devicePixelRatio||1,o==="low"?1.25:2)*J,t.setPixelRatio(P),t.setSize(q,Y,!1)}let J=1;function lt(q){F=Rs(F,1/Math.max(q,.001),.05),k=F<45?k+q:0,k>2.5&&J>.55&&(J*=.82,k=0,L())}addEventListener("resize",L),Ft.preview({}),Et("title"),L(),(As.has("play")||As.has("auto"))&&Ft.start();let Q=performance.now();function xt(q){if(requestAnimationFrame(xt),A)return;let Y=Math.min(.05,(q-Q)/1e3);Q=q,!document.hidden&&(lt(Y),N(Y))}requestAnimationFrame(xt),window.__game={api:Ft,rig:i,renderer:t,finder:B,easy:d,input:r,get fx(){return g},get sim(){return w},get mode(){return S},get surface(){return p},get guide(){return _},get fps(){return F},get timeScale(){return R},get replaying(){return x},manual(q){A=q,Q=performance.now()},frame:N,setForced(q){D=q},setPilot(q){b=q?Po(w):null},pilotFor:Po,run(q,Y=1/60){for(let K=0;K<q;K+=Y)N(Y)},fastForward(q){for(let Y=0;Y<q/mi&&!w.finished;Y++)_t(mi),w.step(vt,mi),(Y&4095)===0&&ft(w,!0);ft(w,!0);for(let Y of w.events)kt(Y,w);w.events.length=0,ot()}}}Tw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
